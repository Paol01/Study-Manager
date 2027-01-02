// Plugin Obsidian "Study Manager": collega note e cheatsheet del vault agli argomenti del programma.
// I collegamenti stanno in program_items.obsidian_path e nella tabella program_notes.
// Tiene anche aggiornati gli argomenti del piano di studio (plan_notes) con le note del vault.
import { Plugin, PluginSettingTab, Setting, Notice, FuzzySuggestModal, Modal, Platform, TFile, TFolder, loadPdfJs } from 'obsidian'
import { createClient } from '@supabase/supabase-js'
import { matchNotes, unlinkedItems } from './auto-link.js'
import { classifyPdf, pdfChanges } from './course-pdf.js'
import { pageText, readExam, weightChanges } from './exam-weights.js'
import { openCards } from './flashcards.js'
import { classify, noteTitle, planChanges, readNote, subjectOfFolder } from './plan-notes.js'
import { newSubjectFolders } from './subject-folders.js'
import { readDeck, topicCardChanges } from './topic-cards.js'
import { programLinks } from '../src/utils/plan-program.js'

// Mini PC di casa, raggiungibile solo con Tailscale
const SUPABASE_URL = 'https://fujitsu-server.tail0b1286.ts.net'
// Chiave pubblica (la stessa del sito): i dati sono protetti dalle policy RLS e dal login.
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzk4OTAwMDY5LCJleHAiOjIxMTQzODA4MDB9.lmGdQw6bCuZKt0h0-hNnns6J7nu7Y4j19HiEcWF8AX0'
const SITE_URL = 'https://fujitsu-server.tail0b1286.ts.net/Study-Manager/'

const SUPPORTED_EXTENSIONS = new Set(['md', 'pdf'])
const FOLDER_RENAME_TTL_MS = 5000
const FOLDER_DEBOUNCE_MS = 50
// Il piano si aggiorna poco dopo l'avvio (OneDrive finisce di scaricare) e quando si smette di scrivere
const PLAN_START_MS = 60 * 1000
const PLAN_QUIET_MS = 2 * 60 * 1000
// Al ritorno su Obsidian si cercano argomenti nuovi scritti sul sito, non più spesso di così
const PLAN_FOCUS_MS = 10 * 60 * 1000
const PLAN_PAGE = 1000
const PLAN_COLUMNS = 'id,subject_id,kind,title,chapter,vault_path,words,sections,minutes_done,position,cards,exam_weight,needs,topic_cards'
// Temi d'esame già letti: stanno in questo PC, non nel vault. Un PDF si rilegge solo se cambia
const EXAMS_KEY = 'study-manager-temi'
const AUTH_KEY = 'study-manager-accesso-'
// Un PDF più lungo è una raccolta, non un tema
const MAX_EXAM_PAGES = 40

const STATUS_LABELS = {
  not_started: 'Non iniziato',
  in_progress: 'In corso',
  studied: 'Studiato',
  to_consolidate: 'Da consolidare',
  mastered: 'Padroneggiato',
}

function isSupportedFile(file) {
  return !!file && SUPPORTED_EXTENSIONS.has(file.extension?.toLowerCase())
}

function baseName(path) {
  return String(path || '')
    .split('/')
    .pop()
    .replace(/\.[^.]+$/, '')
}

function stripCheatsheet(name) {
  return name.replace(/ - Cheatsheet$/i, '')
}

function nextNoteTitle(row, oldBase, newBase) {
  if (oldBase === newBase) return undefined
  if (row.title === oldBase) return newBase
  if (row.kind === 'cheatsheet' && row.title === stripCheatsheet(oldBase)) {
    return stripCheatsheet(newBase)
  }
  return undefined
}

function escapeLike(prefix) {
  return prefix.replace(/[\\%_]/g, '\\$&')
}

function withTrailingSlash(path) {
  return path.endsWith('/') ? path : `${path}/`
}

function formatRowCounts(itemsCount, notesCount) {
  const parts = []
  if (itemsCount > 0) parts.push(`${itemsCount} ${itemsCount === 1 ? 'argomento' : 'argomenti'}`)
  if (notesCount > 0) parts.push(`${notesCount} ${notesCount === 1 ? 'nota/cheatsheet' : 'note/cheatsheet'}`)
  return parts.join(' e ')
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export default class StudyManagerPlugin extends Plugin {
  async onload() {
    this.data = Object.assign({ autoPlan: true, autoLink: true, autoLinked: [], autoPdfs: [], autoFolders: true, foldersMade: [], foldersStarted: [], planFolders: {} }, await this.loadData())
    this.items = []
    this.subjects = new Map()
    this.recentFolderRenames = []

    // L'accesso resta in questo PC (mai la password): il data.json lo copia OneDrive e due PC con la
    // stessa sessione si fanno uscire a vicenda
    if (this.data.auth) {
      delete this.data.auth
      await this.saveData(this.data)
    }
    const storage = {
      getItem: (k) => window.localStorage.getItem(`${AUTH_KEY}${k}`),
      setItem: (k, v) => window.localStorage.setItem(`${AUTH_KEY}${k}`, v),
      removeItem: (k) => window.localStorage.removeItem(`${AUTH_KEY}${k}`),
    }
    this.db = createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { storage, persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
    })

    this.addSettingTab(new StudyManagerSettingTab(this.app, this))

    this.addCommand({
      id: 'collega-nota',
      name: 'Collega questa nota a un argomento',
      checkCallback: (checking) => this.withNote(checking, (file) => this.linkNote(file)),
    })
    this.addCommand({
      id: 'collega-nota-cheatsheet',
      name: 'Collega questo file come nota o cheatsheet',
      checkCallback: (checking) => this.withSupportedFile(checking, (file) => this.linkProgramNote(file)),
    })
    this.addCommand({
      id: 'scollega-nota',
      name: 'Scollega questa nota',
      checkCallback: (checking) => this.withSupportedFile(checking, (file) => this.unlinkNote(file)),
    })
    this.addCommand({
      id: 'apri-sul-sito',
      name: "Apri l'argomento su Study Manager",
      checkCallback: (checking) => this.withSupportedFile(checking, (file) => this.openOnSite(file)),
    })
    this.addCommand({
      id: 'aggiorna',
      name: 'Aggiorna i dati da Study Manager',
      callback: async () => {
        if (await this.refresh()) new Notice(`Study Manager: ${this.items.length} argomenti caricati`)
      },
    })
    this.addCommand({
      id: 'controlla-collegamenti-rotti',
      name: 'Controlla i collegamenti rotti',
      callback: () => this.checkBrokenLinks(),
    })
    this.addCommand({
      id: 'aggiorna-piano',
      name: 'Aggiorna gli argomenti del Piano',
      callback: () => this.syncPlan({ manual: true }),
    })
    const reviewNote = (file) => this.openReview({ materia: file.path.split('/')[0], note: file.basename })
    this.addCommand({
      id: 'ripassa-carte-nota',
      name: 'Ripassa le flashcard di questa nota',
      checkCallback: (checking) => this.withNote(checking, reviewNote),
    })
    this.addRibbonIcon('gallery-vertical-end', 'Ripassa le flashcard di questa nota', () => {
      if (!this.withNote(false, reviewNote)) new Notice('Apri prima una nota')
    })
    // Il sito apre le carte di un ripasso con obsidian://study-manager-carte?materia=…&note=1.1|1.2
    this.registerObsidianProtocolHandler('study-manager-carte', (params) => this.openReview(params))
    this.register(() => clearTimeout(this.planTimer))
    this.app.workspace.onLayoutReady(() => this.watchPlanNotes())

    // Se una nota, un PDF o una cartella viene rinominata o spostata, aggiorna i percorsi sul sito
    this.registerEvent(
      this.app.vault.on('rename', (file, oldPath) => {
        if (file instanceof TFolder) this.onFolderRename(file, oldPath)
        else if (file instanceof TFile) this.onRename(file, oldPath)
      })
    )
  }

  // Da solo soltanto su PC: sul telefono il vault può essere scaricato a metà
  watchPlanNotes() {
    if (!Platform.isDesktopApp) return
    this.schedulePlanSync(PLAN_START_MS)
    const onChange = (file) => {
      if (file instanceof TFile && (classify(file.path) || classifyPdf(file.path))) this.schedulePlanSync(PLAN_QUIET_MS)
    }
    for (const event of ['create', 'modify', 'rename']) this.registerEvent(this.app.vault.on(event, onChange))
    this.registerDomEvent(window, 'focus', () => {
      if (this.data.autoPlan && Date.now() - (this.lastPlanSync || Date.now()) > PLAN_FOCUS_MS) this.syncPlan()
    })
  }

  schedulePlanSync(delay) {
    clearTimeout(this.planTimer)
    if (this.data.autoPlan) this.planTimer = setTimeout(() => this.syncPlan(), delay)
  }

  // Legge una tabella intera, a pagine
  async loadRows(table, columns) {
    const rows = []
    for (let from = 0; ; from += PLAN_PAGE) {
      const { data, error } = await this.db
        .from(table)
        .select(columns)
        .order('id')
        .range(from, from + PLAN_PAGE - 1)
      if (error) throw error
      rows.push(...data)
      if (data.length < PLAN_PAGE) return rows
    }
  }

  // Carte di ogni nota nei mazzi di flashcard: Map «cartella della materia/nome della nota» → carte
  async readCards() {
    const cards = new Map()
    for (const file of this.app.vault.getMarkdownFiles()) {
      if (/^[_.]/.test(file.path) || !this.app.metadataCache.getFileCache(file)?.tags?.some((t) => /^#flashcards(\/|$)/.test(t.tag))) continue
      const folder = file.path.split('/')[0]
      for (const card of readDeck(await this.app.vault.cachedRead(file))) {
        const key = `${folder}/${card.note}`
        cards.set(key, [...(cards.get(key) || []), card])
      }
    }
    return cards
  }

  async openReview({ materia, note, carte, mescola, solo }) {
    const notes = String(note || '').split('|').filter(Boolean)
    if (!materia || !notes.length) return
    const message = await openCards(this.app, {
      folder: materia,
      notes,
      keys: String(solo || '').split('|').filter(Boolean),
      limit: Number.parseInt(carte, 10) || 0,
      mix: mescola === '1',
      onEnd: (count) => new Notice(`Ripasso finito: ${count === 1 ? '1 carta' : `${count} carte`}. Segnalo sul sito e scegli com'è andata.`, 10000),
    }).catch((e) => {
      console.error('Study Manager: carte non aperte', e)
      return 'non riesco ad aprire le carte'
    })
    if (message) new Notice(`Study Manager: ${message}`, 8000)
  }

  async readPlanFiles(cards) {
    const files = []
    for (const file of this.app.vault.getMarkdownFiles()) {
      const info = classify(file.path)
      if (!info) continue
      const text = await this.app.vault.cachedRead(file)
      files.push({ path: file.path, ...info, ...readNote(info.name, text), text, cards: cards.get(`${info.folder}/${info.name}`)?.length || 0 })
    }
    return files
  }

  // Porta nel piano del sito le note nuove e quelle cambiate. Livello, difficoltà, minuti fatti e
  // spunte «so già» restano; una nota sparita dal vault si toglie solo a mano, dalla finestra.
  async syncPlan({ manual = false } = {}) {
    if (this.planSyncing) {
      if (manual) new Notice('Study Manager: aggiornamento del Piano già in corso')
      return
    }
    this.planSyncing = true
    try {
      if (!(manual ? await this.requireLogin() : await this.isLoggedIn())) return
      const decks = await this.readCards()
      const [subjects, rows, files] = await Promise.all([
        this.db.from('subjects').select('id,name').order('created_at'),
        this.loadRows('plan_notes', PLAN_COLUMNS),
        this.readPlanFiles(decks),
      ])
      if (subjects.error) throw subjects.error
      if (this.data.autoFolders) await this.makeSubjectFolders(subjects.data, rows)
      const changes = planChanges({ files, rows, subjects: subjects.data, folders: this.data.planFolders })
      await this.savePlanChanges(changes)
      const names = new Map(subjects.data.map((s) => [s.id, s.name]))
      await this.weighChapters(changes.inserts.length ? await this.loadRows('plan_notes', PLAN_COLUMNS) : rows, files, {
        rows,
        subjects: subjects.data,
        folders: this.data.planFolders,
      }, names)
      // Gli argomenti servono ai collegamenti e alle flashcard
      const items = await this.loadRows('program_items', 'id,subject_id,parent_id,title,position,obsidian_path')
      items.sort((a, b) => a.position - b.position)
      if (this.data.autoLink) {
        await this.linkProgram(items, [...rows, ...changes.inserts], files, names)
        await this.linkPdfs(items, { rows, subjects: subjects.data, folders: this.data.planFolders }, names)
      }
      await this.linkCards(items, decks)
      this.lastPlanSync = Date.now()
      if (manual) new PlanSyncModal(this, changes, names).open()
      else this.notifyPlanChanges(changes, names)
    } catch (e) {
      // Da solo riprova alla prossima modifica o al prossimo avvio: un avviso ogni volta sarebbe di troppo
      if (manual) new Notice(`Study Manager: aggiornamento del Piano non riuscito (${e.message})`)
      else console.warn('Study Manager: aggiornamento del Piano non riuscito', e)
    } finally {
      this.planSyncing = false
    }
  }

  // Prepara le cartelle delle materie aggiunte sul sito. Crea soltanto: non sposta e non riscrive niente
  async makeSubjectFolders(subjects, rows) {
    if (!Platform.isDesktopApp) return
    const { vault } = this.app
    const roots = vault
      .getRoot()
      .children.filter((f) => f instanceof TFolder && !/^[_.]/.test(f.name))
      .map((f) => ({ name: f.name, children: f.children.filter((c) => c instanceof TFolder).map((c) => c.name) }))
    const { planFolders, foldersMade, foldersStarted } = this.data
    const found = newSubjectFolders({ roots, subjects, rows, folders: planFolders, made: foldersMade, started: foldersStarted })
    for (const { id, name, folder, folders, index } of found) {
      planFolders[folder] = id
      if (!foldersStarted.includes(id)) foldersStarted.push(id)
      await this.saveData(this.data)
      try {
        for (const path of folders) if (!(await vault.adapter.exists(path))) await vault.createFolder(path)
        if (!(await vault.adapter.exists(index.path))) await vault.create(index.path, index.text)
      } catch (e) {
        // Il Piano si aggiorna lo stesso; le cartelle mancanti si creano la prossima volta
        console.warn(`Study Manager: cartelle di ${name} non create`, e)
        new Notice(`Study Manager: non riesco a creare le cartelle di ${name} (${e.message})`)
        continue
      }
      foldersMade.push(id)
      await this.saveData(this.data)
      new Notice(`Study Manager: ho preparato le cartelle di ${name} in «${folder}».`, 10000)
    }
  }

  // Tema d'esame letto da un PDF; senza quesiti se è una scansione o una raccolta
  async loadExam(file) {
    const pdfjs = await loadPdfJs()
    const task = pdfjs.getDocument({ data: new Uint8Array(await this.app.vault.readBinary(file)) })
    try {
      const doc = await task.promise
      let text = ''
      for (let n = 1; doc.numPages <= MAX_EXAM_PAGES && n <= doc.numPages; n++) {
        const page = await doc.getPage(n)
        text += `${pageText((await page.getTextContent()).items)}\n`
      }
      return readExam(file.path, text)
    } finally {
      await task.destroy()
    }
  }

  // Temi d'esame del vault: Map cartella della materia → temi
  async readExams() {
    let saved = {}
    try {
      saved = JSON.parse(window.localStorage.getItem(EXAMS_KEY)) || {}
    } catch {
      // Copia rovinata: si rileggono tutti
    }
    const kept = {}
    const byFolder = new Map()
    for (const file of this.app.vault.getFiles()) {
      const info = classifyPdf(file.path)
      if (info?.category !== 'esami') continue
      const version = `${file.stat.mtime}-${file.stat.size}`
      let entry = saved[file.path]
      if (entry?.version !== version) {
        try {
          entry = { version, exam: await this.loadExam(file) }
        } catch (e) {
          console.warn(`Study Manager: tema d'esame non letto (${file.path})`, e)
          continue
        }
      }
      kept[file.path] = entry
      byFolder.set(info.folder, [...(byFolder.get(info.folder) || []), entry.exam])
    }
    try {
      window.localStorage.setItem(EXAMS_KEY, JSON.stringify(kept))
    } catch {
      // Senza spazio si rileggono la prossima volta
    }
    return byFolder
  }

  // Scrive nel piano quanto pesa ogni capitolo nei temi d'esame e quali capitoli servono prima
  async weighChapters(rows, files, plan, names) {
    if (!Platform.isDesktopApp) return
    const byPath = new Map(files.map((f) => [f.path, f]))
    const bySubject = new Map()
    for (const [folder, exams] of await this.readExams()) {
      const subjectId = subjectOfFolder(folder, plan)
      if (subjectId) bySubject.set(subjectId, [...(bySubject.get(subjectId) || []), ...exams])
    }
    for (const subjectId of new Set(rows.map((r) => r.subject_id))) {
      const own = rows.filter((r) => r.subject_id === subjectId)
      const { updates, exams } = weightChanges(own, byPath, bySubject.get(subjectId) || [])
      // Le note di un capitolo hanno lo stesso peso: una richiesta sola
      const groups = new Map()
      for (const { id, patch } of updates) {
        const key = JSON.stringify(patch)
        groups.set(key, [...(groups.get(key) || []), id])
      }
      for (const [patch, ids] of groups) {
        const { error } = await this.db.from('plan_notes').update(JSON.parse(patch)).in('id', ids)
        if (error) throw error
      }
      if (exams && own.every((r) => r.exam_weight === null)) {
        new Notice(`Study Manager: ${names.get(subjectId) || 'una materia'}, peso degli argomenti calcolato da ${exams} temi d'esame.`, 10000)
      }
    }
  }

  // Collega gli argomenti del Programma senza nota alla nota di teoria più adatta della loro materia.
  // I collegamenti già fatti non cambiano; quelli incerti restano da fare a mano.
  async linkProgram(items, rows, files, names) {
    const programNotes = await this.loadRows('program_notes', 'id,program_item_id,kind')
    const linked = programNotes.filter((n) => n.kind === 'nota' && n.program_item_id)
    const open = unlinkedItems(items, linked, new Set(this.data.autoLinked))
    const byPath = new Map(files.map((f) => [f.path, f]))
    for (const subjectId of new Set(open.map((i) => i.subject_id))) {
      const inSubject = (x) => x.subject_id === subjectId
      const notes = rows
        .filter((r) => inSubject(r) && r.kind === 'teoria' && byPath.has(r.vault_path))
        .map((r) => byPath.get(r.vault_path))
      const matches = matchNotes(items.filter(inSubject), open.filter(inSubject), notes)
      let count = 0
      for (const path of new Set(matches.map((m) => m.path))) {
        const ids = matches.filter((m) => m.path === path).map((m) => m.id)
        // Se intanto è stato collegato a mano vale quello
        const { data, error } = await this.db
          .from('program_items')
          .update({ obsidian_path: path })
          .in('id', ids)
          .is('obsidian_path', null)
          .select('id')
        if (error) throw error
        this.data.autoLinked.push(...ids)
        await this.saveData(this.data)
        for (const i of [...this.items, ...items]) if (data.some((d) => d.id === i.id)) i.obsidian_path = path
        count += data.length
      }
      if (count) {
        const left = open.filter(inSubject).length - matches.length
        const rest = left ? ` Da collegare a mano: ${left}.` : ''
        new Notice(
          `Study Manager: ${count === 1 ? '1 argomento collegato' : `${count} argomenti collegati`} alle note di ${names.get(subjectId) || 'una materia'}.${rest}`,
          10000
        )
      }
    }
  }

  // Scrive nel piano le flashcard di ogni argomento del Programma (plan_notes.topic_cards)
  async linkCards(items, decks) {
    const [rows, programNotes] = await Promise.all([
      this.loadRows('plan_notes', PLAN_COLUMNS),
      this.loadRows('program_notes', 'id,program_item_id,kind,vault_path'),
    ])
    await this.savePlanChanges({ inserts: [], updates: topicCardChanges(rows, programLinks(rows, items, programNotes), decks) })
  }

  // Aggiunge al sito i PDF nuovi di «Materiale del corso»: le lezioni sul loro argomento, gli altri
  // nel Materiale d'esame. Quelli già collegati, anche con un link OneDrive, non cambiano.
  async linkPdfs(items, plan, names) {
    const saved = await this.loadRows('program_files', 'id,subject_id,program_item_id,url,vault_path')
    const bySubject = new Map()
    for (const { path } of this.app.vault.getFiles()) {
      const info = classifyPdf(path)
      const subjectId = info && subjectOfFolder(info.folder, plan)
      if (subjectId) bySubject.set(subjectId, [...(bySubject.get(subjectId) || []), { path, ...info }])
    }
    for (const [subjectId, files] of bySubject) {
      const inSubject = (x) => x.subject_id === subjectId
      const { inserts, moves } = pdfChanges({
        subjectId,
        files,
        rows: saved.filter(inSubject),
        items: items.filter(inSubject),
        skip: new Set(this.data.autoPdfs),
      })
      if (inserts.length) {
        const { error } = await this.db.from('program_files').insert(inserts)
        if (error) throw error
        this.data.autoPdfs.push(...inserts.map((f) => f.vault_path))
        await this.saveData(this.data)
      }
      for (const { id, program_item_id } of moves) {
        const { error } = await this.db.from('program_files').update({ program_item_id }).eq('id', id)
        if (error) throw error
      }
      const lessons = inserts.filter((f) => f.program_item_id).length + moves.length
      const others = inserts.filter((f) => !f.program_item_id).length
      const parts = []
      if (lessons) parts.push(`${lessons} nelle lezioni`)
      if (others) parts.push(`${others} nel Materiale d'esame`)
      if (parts.length) new Notice(`Study Manager: PDF di ${names.get(subjectId) || 'una materia'} collegati: ${parts.join(' e ')}.`, 10000)
    }
  }

  async savePlanChanges({ inserts, updates }) {
    if (inserts.length) {
      // Se un altro PC l'ha già aggiunta, resta la sua riga
      const { error } = await this.db
        .from('plan_notes')
        .upsert(inserts, { onConflict: 'user_id,vault_path', ignoreDuplicates: true })
      if (error) throw error
    }
    for (const { id, patch } of updates) {
      const { error } = await this.db.from('plan_notes').update(patch).eq('id', id)
      if (error) throw error
    }
  }

  notifyPlanChanges({ inserts, unknown }, names) {
    for (const line of insertedLines(inserts, names)) new Notice(`Study Manager: nel Piano ${line}`)
    const fresh = unknown.filter((folder) => !this.warnedFolders?.has(folder))
    this.warnedFolders = new Set(unknown)
    for (const folder of fresh) {
      new Notice(
        `Study Manager: «${folder}» non corrisponde a nessuna materia del sito. Per scegliere la materia usa il comando «Aggiorna gli argomenti del Piano».`,
        10000
      )
    }
  }

  withNote(checking, action) {
    const file = this.app.workspace.getActiveFile()
    if (!file || file.extension?.toLowerCase() !== 'md') return false
    if (!checking) action(file)
    return true
  }

  withSupportedFile(checking, action) {
    const file = this.app.workspace.getActiveFile()
    if (!isSupportedFile(file)) return false
    if (!checking) action(file)
    return true
  }

  notifySaveError(error) {
    new Notice(`Study Manager: salvataggio non riuscito (${error.message})`)
  }

  pruneFolderRenames() {
    const now = Date.now()
    this.recentFolderRenames = this.recentFolderRenames.filter((r) => r.expiresAt > now)
  }

  isFromFolderRename(newPath, oldPath) {
    this.pruneFolderRenames()
    return this.recentFolderRenames.some(
      (r) => oldPath.startsWith(r.oldPrefix) && newPath === r.newPrefix + oldPath.slice(r.oldPrefix.length)
    )
  }

  async isLoggedIn() {
    const { data } = await this.db.auth.getSession()
    return !!data.session
  }

  async requireLogin() {
    if (await this.isLoggedIn()) return true
    new Notice('Study Manager: accedi prima da Impostazioni → Study Manager')
    return false
  }

  // Carica materie e argomenti (solo i campi che servono)
  async refresh() {
    if (!(await this.requireLogin())) return false
    try {
      const [subj, items] = await Promise.all([
        this.db.from('subjects').select('id,name'),
        this.db
          .from('program_items')
          .select('id,subject_id,parent_id,title,status,obsidian_path')
          .order('position')
          .order('created_at'),
      ])
      if (subj.error) throw subj.error
      if (items.error) throw items.error
      this.subjects = new Map(subj.data.map((s) => [s.id, s.name]))
      this.items = items.data
      return true
    } catch (e) {
      new Notice(`Study Manager: errore nel caricamento (${e.message})`)
      return false
    }
  }

  label(item) {
    const byId = new Map(this.items.map((i) => [i.id, i]))
    const parts = [item.title]
    let p = byId.get(item.parent_id)
    let guard = 10
    while (p && guard-- > 0) {
      parts.unshift(p.title)
      p = byId.get(p.parent_id)
    }
    parts.unshift(this.subjects.get(item.subject_id) || '?')
    return parts.join(' › ')
  }

  async setPath(ids, path) {
    if (!ids.length) return true
    const { error } = await this.db.from('program_items').update({ obsidian_path: path }).in('id', ids)
    if (error) {
      this.notifySaveError(error)
      return false
    }
    for (const i of this.items) if (ids.includes(i.id)) i.obsidian_path = path
    return true
  }

  async linkNote(file) {
    if (!(await this.refresh())) return
    new ItemSuggestModal(this, file, async (item) => {
      if (await this.setPath([item.id], file.path)) {
        new Notice(`Collegata a: ${this.label(item)} (1 riga aggiornata)`)
      }
    }).open()
  }

  async linkProgramNote(file) {
    if (!(await this.refresh())) return
    const kind = file.extension.toLowerCase() === 'pdf' ? 'cheatsheet' : 'nota'
    new ItemSuggestModal(this, file, async (item) => {
      const { data: existing, error: checkErr } = await this.db
        .from('program_notes')
        .select('id')
        .eq('program_item_id', item.id)
        .eq('kind', kind)
        .eq('vault_path', file.path)
        .limit(1)
      if (checkErr) return this.notifySaveError(checkErr)
      if (existing.length) {
        new Notice(`Study Manager: già collegato (${kind}) a ${this.label(item)}`)
        return
      }
      const { error } = await this.db.from('program_notes').insert({
        subject_id: item.subject_id,
        program_item_id: item.id,
        kind,
        title: file.basename,
        vault_path: file.path,
        position: 0,
      })
      if (error) return this.notifySaveError(error)
      new Notice(`Study Manager: 1 riga aggiunta (${kind}) a ${this.label(item)}`)
    }).open()
  }

  async unlinkNote(file) {
    if (!(await this.refresh())) return
    const itemIds = this.items.filter((i) => i.obsidian_path === file.path).map((i) => i.id)
    const [itemsOk, notesRes] = await Promise.all([
      itemIds.length ? this.setPath(itemIds, null) : Promise.resolve(true),
      this.db.from('program_notes').delete().eq('vault_path', file.path).select('id'),
    ])
    if (!itemsOk) return
    if (notesRes.error) return this.notifySaveError(notesRes.error)
    const notesCount = notesRes.data.length
    const total = itemIds.length + notesCount
    if (!total) return new Notice('Questo file non è collegato a nessun argomento')
    new Notice(
      `Study Manager: ${total === 1 ? '1 riga aggiornata' : `${total} righe aggiornate`} — scollegato (${formatRowCounts(itemIds.length, notesCount)})`
    )
  }

  async openOnSite(file) {
    if (!(await this.refresh())) return
    const { data: noteRows, error } = await this.db
      .from('program_notes')
      .select('id,subject_id,program_item_id,title')
      .eq('vault_path', file.path)
      .order('position')
      .order('created_at')
    if (error) return new Notice(`Study Manager: errore nel caricamento (${error.message})`)

    const byId = new Map(this.items.map((i) => [i.id, i]))
    const places = []
    const seenKeys = new Set()
    const addPlace = (key, subjectId, label) => {
      if (!subjectId || seenKeys.has(key)) return
      seenKeys.add(key)
      places.push({ subjectId, label })
    }

    for (const item of this.items) {
      if (item.obsidian_path === file.path) {
        addPlace(`item:${item.id}`, item.subject_id, this.label(item))
      }
    }
    for (const row of noteRows) {
      const item = row.program_item_id ? byId.get(row.program_item_id) : null
      if (item) {
        addPlace(`item:${item.id}`, row.subject_id || item.subject_id, this.label(item))
      } else {
        const subj = this.subjects.get(row.subject_id) || '?'
        addPlace(`note:${row.id}`, row.subject_id, `${subj} › Materiale d'esame (${row.title})`)
      }
    }

    if (!places.length) {
      return new Notice('Questo file non è collegato: usa uno dei comandi "Collega" di Study Manager')
    }
    const first = places[0]
    if (places.length > 1) {
      new Notice(`Study Manager: collegato in ${places.length} posti, apro ${first.label}`)
    }
    window.open(`${SITE_URL}#programma/${first.subjectId}`)
  }

  async updateRenamedNotes(noteRows, oldPath, newPath) {
    const oldBase = baseName(oldPath)
    const newBase = baseName(newPath)
    // Raggruppa gli id per nuovo titolo (undefined = titolo invariato, aggiorna solo vault_path)
    const groups = new Map()
    for (const row of noteRows) {
      const title = nextNoteTitle(row, oldBase, newBase)
      if (!groups.has(title)) groups.set(title, [])
      groups.get(title).push(row.id)
    }
    const results = await Promise.all(
      [...groups.entries()].map(([title, ids]) => {
        const patch = title === undefined ? { vault_path: newPath } : { vault_path: newPath, title }
        return this.db.from('program_notes').update(patch).in('id', ids)
      })
    )
    const err = results.find((r) => r.error)?.error
    if (err) {
      this.notifySaveError(err)
      return false
    }
    return true
  }

  async renameFolderRows(table, col, rows, oldPrefix, newPrefix) {
    return Promise.all(
      rows.map((r) => {
        const nextPath = newPrefix + r[col].slice(oldPrefix.length)
        return this.db
          .from(table)
          .update({ [col]: nextPath })
          .eq('id', r.id)
          .then((res) => ({ id: r.id, nextPath, error: res.error }))
      })
    )
  }

  async onFolderRename(folder, oldPath) {
    if (!oldPath || oldPath === '/' || !folder.path || folder.path === '/') return
    const oldPrefix = withTrailingSlash(oldPath)
    const newPrefix = withTrailingSlash(folder.path)
    if (oldPrefix === newPrefix) return
    if (this.isFromFolderRename(folder.path, oldPath)) return

    // Registra subito prima di ogni await per bloccare gli eventi dei singoli file figli
    this.recentFolderRenames.push({ oldPrefix, newPrefix, expiresAt: Date.now() + FOLDER_RENAME_TTL_MS })
    // La cartella di una materia resta della sua materia anche con un altro nome
    const { planFolders } = this.data
    if (planFolders[oldPath]) {
      planFolders[folder.path] = planFolders[oldPath]
      delete planFolders[oldPath]
      await this.saveData(this.data)
    }
    if (!(await this.isLoggedIn())) return

    const pattern = `${escapeLike(oldPrefix)}%`
    const [itemsRes, notesRes, planRes, filesRes] = await Promise.all([
      this.db.from('program_items').select('id,obsidian_path').like('obsidian_path', pattern),
      this.db.from('program_notes').select('id,vault_path').like('vault_path', pattern),
      this.db.from('plan_notes').select('id,vault_path').like('vault_path', pattern),
      this.db.from('program_files').select('id,vault_path').like('vault_path', pattern),
    ])
    const loadError = itemsRes.error || notesRes.error || planRes.error || filesRes.error
    if (loadError) return this.notifySaveError(loadError)

    const itemRows = itemsRes.data.filter((r) => r.obsidian_path?.startsWith(oldPrefix))
    const noteRows = notesRes.data.filter((r) => r.vault_path?.startsWith(oldPrefix))
    const planRows = planRes.data.filter((r) => r.vault_path.startsWith(oldPrefix))
    const fileRows = filesRes.data.filter((r) => r.vault_path?.startsWith(oldPrefix))
    if (!itemRows.length && !noteRows.length && !planRows.length && !fileRows.length) return

    const [itemResults, noteResults, planResults, fileResults] = await Promise.all([
      this.renameFolderRows('program_items', 'obsidian_path', itemRows, oldPrefix, newPrefix),
      this.renameFolderRows('program_notes', 'vault_path', noteRows, oldPrefix, newPrefix),
      this.renameFolderRows('plan_notes', 'vault_path', planRows, oldPrefix, newPrefix),
      this.renameFolderRows('program_files', 'vault_path', fileRows, oldPrefix, newPrefix),
    ])

    const updatedById = new Map(itemResults.filter((r) => !r.error).map((r) => [r.id, r.nextPath]))
    for (const i of this.items) if (updatedById.has(i.id)) i.obsidian_path = updatedById.get(i.id)

    const err = [...itemResults, ...noteResults, ...planResults, ...fileResults].find((r) => r.error)?.error
    if (err) return this.notifySaveError(err)

    const total = itemResults.length + noteResults.length
    if (!total) return
    new Notice(
      `Study Manager: ${total === 1 ? '1 riga aggiornata' : `${total} righe aggiornate`} (${formatRowCounts(itemResults.length, noteResults.length)})`
    )
  }

  async onRename(file, oldPath) {
    // Breve attesa: se Obsidian invia i singoli file prima della cartella, evita doppi aggiornamenti
    await sleep(FOLDER_DEBOUNCE_MS)
    if (this.isFromFolderRename(file.path, oldPath)) return
    if (!(await this.isLoggedIn())) return

    const [itemsRes, notesRes, planRes, filesRes] = await Promise.all([
      this.db.from('program_items').select('id').eq('obsidian_path', oldPath),
      this.db.from('program_notes').select('id,kind,title').eq('vault_path', oldPath),
      // Nel piano il titolo è sempre il nome del file
      this.db
        .from('plan_notes')
        .update({ vault_path: file.path, title: noteTitle(baseName(file.path)) })
        .eq('vault_path', oldPath),
      this.db.from('program_files').update({ vault_path: file.path }).eq('vault_path', oldPath),
    ])
    const loadError = itemsRes.error || notesRes.error || planRes.error || filesRes.error
    if (loadError) return this.notifySaveError(loadError)

    const itemIds = itemsRes.data.map((r) => r.id)
    const noteRows = notesRes.data
    if (!itemIds.length && !noteRows.length) return

    if (itemIds.length && !(await this.setPath(itemIds, file.path))) return
    if (noteRows.length && !(await this.updateRenamedNotes(noteRows, oldPath, file.path))) return

    const total = itemIds.length + noteRows.length
    new Notice(
      `Study Manager: ${total === 1 ? '1 riga aggiornata' : `${total} righe aggiornate`} (${formatRowCounts(itemIds.length, noteRows.length)})`
    )
  }

  // Legge tutti i percorsi da program_items.obsidian_path e program_notes.vault_path e verifica quali file mancano nel vault
  async checkBrokenLinks() {
    if (!(await this.refresh())) return

    const { data: noteRows, error } = await this.db
      .from('program_notes')
      .select('id,subject_id,program_item_id,kind,title,vault_path,group_label')
      .order('position')
      .order('created_at')
    if (error) return new Notice(`Study Manager: errore nel caricamento (${error.message})`)
    const { data: fileRows, error: filesError } = await this.db
      .from('program_files')
      .select('id,subject_id,program_item_id,title,vault_path')
      .is('url', null)
    if (filesError) return new Notice(`Study Manager: errore nel caricamento (${filesError.message})`)

    const itemsById = new Map(this.items.map((i) => [i.id, i]))
    const entries = []

    for (const item of this.items) {
      if (!item.obsidian_path) continue
      entries.push({
        source: 'program_items',
        id: item.id,
        subjectId: item.subject_id,
        subjectName: this.subjects.get(item.subject_id) || 'Materia sconosciuta',
        argomento: this.label(item),
        tipo: 'nota',
        path: item.obsidian_path,
      })
    }

    for (const note of noteRows) {
      if (!note.vault_path) continue
      const subjectName = this.subjects.get(note.subject_id) || 'Materia sconosciuta'
      let argomento
      let tipo
      if (note.program_item_id) {
        const item = itemsById.get(note.program_item_id)
        argomento = item ? this.label(item) : `${subjectName} › ${note.title}`
        tipo = note.kind === 'cheatsheet' ? 'cheatsheet' : 'nota'
      } else {
        argomento = note.group_label ? `${note.group_label} › ${note.title}` : note.title
        tipo = 'nota di studio'
      }
      entries.push({
        source: 'program_notes',
        id: note.id,
        subjectId: note.subject_id,
        subjectName,
        argomento,
        noteTitle: note.program_item_id ? note.title : null,
        tipo,
        path: note.vault_path,
      })
    }

    // Solo i PDF senza link OneDrive: gli altri si aprono anche se il file non è più nel vault
    for (const file of fileRows) {
      const item = itemsById.get(file.program_item_id)
      entries.push({
        source: 'program_files',
        id: file.id,
        subjectId: file.subject_id,
        subjectName: this.subjects.get(file.subject_id) || 'Materia sconosciuta',
        argomento: item ? this.label(item) : `Materiale d'esame › ${file.title}`,
        noteTitle: item ? file.title : null,
        tipo: 'PDF',
        path: file.vault_path,
      })
    }

    // Indicizza i file del vault per nome (con estensione) per suggerire spostamenti in un'altra cartella
    const filesByName = new Map()
    for (const f of this.app.vault.getFiles()) {
      const list = filesByName.get(f.name) || []
      list.push(f)
      filesByName.set(f.name, list)
    }

    const missing = []
    for (const entry of entries) {
      const found = this.app.vault.getAbstractFileByPath(entry.path)
      if (found instanceof TFile) continue

      const fileName = entry.path.split(/[\\/]/).pop()
      const candidates = fileName
        ? (filesByName.get(fileName) || []).filter((f) => f.path !== entry.path)
        : []
      entry.suggestion = candidates.length === 1 ? candidates[0].path : null
      missing.push(entry)
    }

    new BrokenLinksModal(this, entries.length, missing).open()
  }

  async updateBrokenEntryPath(entry, newPath) {
    if (entry.source === 'program_items') {
      return this.setPath([entry.id], newPath)
    }
    const { error } = await this.db.from(entry.source).update({ vault_path: newPath }).eq('id', entry.id)
    if (error) {
      this.notifySaveError(error)
      return false
    }
    return true
  }

  async unlinkBrokenEntry(entry) {
    if (entry.source === 'program_items') {
      return this.setPath([entry.id], null)
    }
    const { error } = await this.db.from(entry.source).delete().eq('id', entry.id)
    if (error) {
      this.notifySaveError(error)
      return false
    }
    return true
  }
}

// «3 argomenti nuovi in Fisica», una riga per materia
function insertedLines(inserts, names) {
  const counts = new Map()
  for (const row of inserts) counts.set(row.subject_id, (counts.get(row.subject_id) || 0) + 1)
  return [...counts].map(
    ([id, n]) => `${n === 1 ? '1 argomento nuovo' : `${n} argomenti nuovi`} in ${names.get(id) || 'una materia'}`
  )
}

// Risultato dell'aggiornamento a mano: cosa è cambiato e cosa resta da decidere
class PlanSyncModal extends Modal {
  constructor(plugin, changes, names) {
    super(plugin.app)
    this.plugin = plugin
    this.changes = changes
    this.names = names
  }

  onOpen() {
    const { contentEl } = this
    const { inserts, updates, missing, unknown } = this.changes
    contentEl.createEl('h2', { text: 'Argomenti del Piano' })
    const lines = insertedLines(inserts, this.names)
    if (updates.length) lines.push(updates.length === 1 ? '1 argomento aggiornato' : `${updates.length} argomenti aggiornati`)
    if (!lines.length) lines.push('Gli argomenti sono già aggiornati')
    for (const text of lines) contentEl.createEl('p', { text })

    if (unknown.length) {
      contentEl.createEl('h3', { text: 'Cartelle senza materia' })
      for (const folder of unknown) {
        new Setting(contentEl)
          .setName(folder)
          .setDesc('Nessuna materia del sito ha questo nome.')
          .addDropdown((d) => {
            d.addOption('', 'Scegli la materia')
            for (const [id, name] of this.names) d.addOption(id, name)
            d.onChange((id) => id && this.chooseSubject(folder, id))
          })
      }
    }
    if (missing.length) {
      contentEl.createEl('h3', { text: 'Note che non ci sono più nel vault' })
      for (const row of missing) this.renderMissing(contentEl, row)
    }
  }

  onClose() {
    this.contentEl.empty()
  }

  async chooseSubject(folder, id) {
    this.plugin.data.planFolders[folder] = id
    await this.plugin.saveData(this.plugin.data)
    this.close()
    await this.plugin.syncPlan({ manual: true })
  }

  renderMissing(container, row) {
    const setting = new Setting(container).setName(row.title).setDesc(row.vault_path)
    let sure = false
    setting.addButton((b) =>
      b.setButtonText('Togli dal piano').onClick(async () => {
        // Con la riga si perdono anche i minuti fatti: serve un secondo clic
        if (!sure) {
          sure = true
          b.setButtonText('Conferma').setWarning()
          return
        }
        const { error } = await this.plugin.db.from('plan_notes').delete().eq('id', row.id)
        if (error) return this.plugin.notifySaveError(error)
        setting.settingEl.remove()
      })
    )
  }
}

class BrokenLinksModal extends Modal {
  constructor(plugin, total, missing) {
    super(plugin.app)
    this.plugin = plugin
    this.total = total
    this.missing = [...missing]
  }

  onOpen() {
    this.render()
  }

  onClose() {
    this.contentEl.empty()
  }

  render() {
    const { contentEl } = this
    contentEl.empty()

    contentEl.createEl('h2', { text: 'Controllo collegamenti rotti' })

    if (!this.missing.length) {
      contentEl.createEl('p', {
        text: `Controllati ${this.total} collegamenti · 0 mancanti`,
      }).style.color = 'var(--text-muted)'
      const okEl = contentEl.createEl('p', { text: 'Tutti i collegamenti funzionano' })
      okEl.style.fontWeight = '600'
      return
    }

    const mancantiLabel = this.missing.length === 1 ? '1 mancante' : `${this.missing.length} mancanti`
    const summary = contentEl.createEl('p', {
      text: `Controllati ${this.total} collegamenti · ${mancantiLabel}`,
    })
    summary.style.color = 'var(--text-muted)'

    const bySubject = new Map()
    for (const entry of this.missing) {
      const list = bySubject.get(entry.subjectName) || []
      list.push(entry)
      bySubject.set(entry.subjectName, list)
    }

    const sortedSubjects = [...bySubject.entries()].sort(([a], [b]) => a.localeCompare(b, 'it'))

    for (const [subjectName, rows] of sortedSubjects) {
      const section = contentEl.createDiv()
      section.style.marginTop = '16px'
      section.createEl('h3', { text: `${subjectName} (${rows.length})` })

      for (const entry of rows) {
        this.renderRow(section, entry)
      }
    }
  }

  renderRow(container, entry) {
    const card = container.createDiv()
    card.style.border = '1px solid var(--background-modifier-border)'
    card.style.borderRadius = '6px'
    card.style.padding = '10px 12px'
    card.style.marginBottom = '8px'

    const header = card.createDiv()
    header.style.display = 'flex'
    header.style.justifyContent = 'space-between'
    header.style.alignItems = 'baseline'
    header.style.gap = '8px'
    header.style.flexWrap = 'wrap'

    const titleEl = header.createEl('strong', { text: entry.argomento })
    titleEl.style.wordBreak = 'break-word'

    const typeBadge = header.createEl('span', { text: entry.tipo })
    typeBadge.style.fontSize = '0.8em'
    typeBadge.style.padding = '2px 6px'
    typeBadge.style.borderRadius = '4px'
    typeBadge.style.background = 'var(--background-modifier-hover)'
    typeBadge.style.color = 'var(--text-muted)'

    if (entry.noteTitle) {
      const noteTitleEl = card.createDiv({ text: `Titolo: ${entry.noteTitle}` })
      noteTitleEl.style.fontSize = '0.85em'
      noteTitleEl.style.color = 'var(--text-muted)'
      noteTitleEl.style.marginTop = '4px'
    }

    const pathRow = card.createDiv()
    pathRow.style.fontSize = '0.85em'
    pathRow.style.marginTop = '6px'
    pathRow.style.wordBreak = 'break-all'
    pathRow.createSpan({ text: 'Percorso: ' }).style.color = 'var(--text-muted)'
    pathRow.createEl('code', { text: entry.path })

    if (entry.suggestion) {
      const suggRow = card.createDiv()
      suggRow.style.fontSize = '0.85em'
      suggRow.style.marginTop = '4px'
      suggRow.style.wordBreak = 'break-all'
      suggRow.createSpan({ text: 'Trovato in: ' }).style.color = 'var(--text-accent)'
      suggRow.createEl('code', { text: entry.suggestion })
    }

    const actions = card.createDiv()
    actions.style.display = 'flex'
    actions.style.gap = '8px'
    actions.style.marginTop = '10px'
    actions.style.flexWrap = 'wrap'

    if (entry.suggestion) {
      const useBtn = actions.createEl('button', { text: 'Usa questo', cls: 'mod-cta' })
      useBtn.addEventListener('click', async () => {
        useBtn.disabled = true
        const ok = await this.plugin.updateBrokenEntryPath(entry, entry.suggestion)
        if (!ok) {
          useBtn.disabled = false
          return
        }
        new Notice('Study Manager: collegamento aggiornato')
        this.missing = this.missing.filter((m) => m !== entry)
        this.render()
      })
    }

    const unlinkBtn = actions.createEl('button', { text: 'Scollega', cls: 'mod-warning' })
    unlinkBtn.addEventListener('click', () => {
      new ConfirmUnlinkModal(this.app, entry, async () => {
        unlinkBtn.disabled = true
        const ok = await this.plugin.unlinkBrokenEntry(entry)
        if (!ok) {
          unlinkBtn.disabled = false
          return
        }
        new Notice('Study Manager: collegamento rimosso')
        this.missing = this.missing.filter((m) => m !== entry)
        this.render()
      }).open()
    })
  }
}

class ConfirmUnlinkModal extends Modal {
  constructor(app, entry, onConfirm) {
    super(app)
    this.entry = entry
    this.onConfirm = onConfirm
  }

  onOpen() {
    const { contentEl } = this
    contentEl.empty()

    contentEl.createEl('h3', { text: 'Conferma scollegamento' })
    const desc =
      this.entry.source === 'program_notes'
        ? 'Vuoi davvero rimuovere questo collegamento da Study Manager? Il file nel vault non viene toccato.'
        : "Vuoi davvero scollegare questa nota dall'argomento? Il file nel vault non viene toccato."
    contentEl.createEl('p', { text: desc })

    const details = contentEl.createDiv()
    details.style.fontSize = '0.85em'
    details.style.color = 'var(--text-muted)'
    details.style.marginBottom = '16px'
    details.style.wordBreak = 'break-all'
    details.createDiv({ text: `${this.entry.argomento} (${this.entry.tipo})` })
    details.createEl('code', { text: this.entry.path })

    const buttons = contentEl.createDiv()
    buttons.style.display = 'flex'
    buttons.style.justifyContent = 'flex-end'
    buttons.style.gap = '8px'

    const cancelBtn = buttons.createEl('button', { text: 'Annulla' })
    cancelBtn.addEventListener('click', () => this.close())

    const confirmBtn = buttons.createEl('button', { text: 'Scollega', cls: 'mod-warning' })
    confirmBtn.addEventListener('click', async () => {
      confirmBtn.disabled = true
      this.close()
      await this.onConfirm()
    })
  }

  onClose() {
    this.contentEl.empty()
  }
}

class ItemSuggestModal extends FuzzySuggestModal {
  constructor(plugin, file, onPick) {
    super(plugin.app)
    this.plugin = plugin
    this.file = file
    this.onPick = onPick
    this.setPlaceholder(`Collega "${file.basename}" a un argomento…`)
  }

  getItems() {
    return this.plugin.items
  }

  getItemText(item) {
    const status = STATUS_LABELS[item.status] || ''
    let extra = ''
    if (item.obsidian_path === this.file.path) extra = ' · già collegato qui'
    else if (item.obsidian_path) extra = ` · ora: ${item.obsidian_path.replace(/\.md$/, '')}`
    return `${this.plugin.label(item)} (${status})${extra}`
  }

  onChooseItem(item) {
    this.onPick(item)
  }
}

class StudyManagerSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin)
    this.plugin = plugin
    this.email = ''
    this.password = ''
  }

  async display() {
    const { containerEl } = this
    containerEl.empty()
    const { data } = await this.plugin.db.auth.getSession()
    const session = data.session

    if (session) {
      new Setting(containerEl)
        .setName('Connesso a Study Manager')
        .setDesc(`Account: ${session.user.email}`)
        .addButton((b) =>
          b.setButtonText('Esci').onClick(async () => {
            await this.plugin.db.auth.signOut()
            this.display()
          })
        )
      new Setting(containerEl)
        .setName('Aggiorna da solo gli argomenti del Piano')
        .setDesc('Le note nuove o cambiate di teoria, esercizi, quesiti e simulazioni arrivano sul sito. Solo su PC.')
        .addToggle((t) =>
          t.setValue(this.plugin.data.autoPlan).onChange(async (value) => {
            this.plugin.data.autoPlan = value
            await this.plugin.saveData(this.plugin.data)
            this.plugin.schedulePlanSync(PLAN_QUIET_MS)
          })
        )
      new Setting(containerEl)
        .setName('Prepara le cartelle delle materie nuove')
        .setDesc('Una materia aggiunta sul sito riceve la sua cartella con le sottocartelle per note e materiale. Quelle già organizzate non cambiano. Solo su PC.')
        .addToggle((t) =>
          t.setValue(this.plugin.data.autoFolders).onChange(async (value) => {
            this.plugin.data.autoFolders = value
            await this.plugin.saveData(this.plugin.data)
          })
        )
      new Setting(containerEl)
        .setName('Collega da solo note e PDF al Programma')
        .setDesc('Insieme al Piano: gli argomenti senza nota ricevono la nota di teoria più adatta e i PDF di «Materiale del corso» vanno sulla loro lezione. Quelli già collegati non cambiano.')
        .addToggle((t) =>
          t.setValue(this.plugin.data.autoLink).onChange(async (value) => {
            this.plugin.data.autoLink = value
            await this.plugin.saveData(this.plugin.data)
          })
        )
      return
    }

    containerEl.createEl('p', {
      text: 'Accedi con email e password del sito. La password non viene salvata.',
    })
    new Setting(containerEl).setName('Email').addText((t) => t.setValue(this.email).onChange((v) => (this.email = v.trim())))
    new Setting(containerEl).setName('Password').addText((t) => {
      t.inputEl.type = 'password'
      t.onChange((v) => (this.password = v))
    })
    new Setting(containerEl).addButton((b) =>
      b
        .setButtonText('Accedi')
        .setCta()
        .onClick(async () => {
          const { error } = await this.plugin.db.auth.signInWithPassword({
            email: this.email,
            password: this.password,
          })
          this.password = ''
          if (error) return new Notice(`Accesso non riuscito: ${error.message}`)
          new Notice('Study Manager: accesso eseguito')
          // Appena entrati si aggiorna il Piano, senza aspettare la prossima modifica
          if (Platform.isDesktopApp) this.plugin.schedulePlanSync(0)
          this.display()
        })
    )
  }
}
