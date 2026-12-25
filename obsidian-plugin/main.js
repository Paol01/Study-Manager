// Plugin Obsidian "Study Manager": collega note e cheatsheet del vault agli argomenti del programma.
// I collegamenti stanno in program_items.obsidian_path e nella tabella program_notes.
import { Plugin, PluginSettingTab, Setting, Notice, FuzzySuggestModal, TFile, TFolder } from 'obsidian'
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://brqlquwxasnpxfpwvjeu.supabase.co'
// Chiave pubblica (la stessa del sito): i dati sono protetti dalle policy RLS e dal login.
const SUPABASE_KEY = 'sb_publishable_NMmQcpgmOSO-mcxF57d7PA_70ROi_Vj'
const SITE_URL = 'https://paol01.github.io/Study-Manager/'

const SUPPORTED_EXTENSIONS = new Set(['md', 'pdf'])
const FOLDER_RENAME_TTL_MS = 5000
const FOLDER_DEBOUNCE_MS = 50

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
    this.data = Object.assign({ auth: {} }, await this.loadData())
    this.items = []
    this.subjects = new Map()
    this.recentFolderRenames = []

    // La sessione di Supabase si salva nel data.json del plugin (mai la password)
    const storage = {
      getItem: (k) => this.data.auth[k] ?? null,
      setItem: async (k, v) => {
        this.data.auth[k] = v
        await this.saveData(this.data)
      },
      removeItem: async (k) => {
        delete this.data.auth[k]
        await this.saveData(this.data)
      },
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

    // Se una nota, un PDF o una cartella viene rinominata o spostata, aggiorna i percorsi sul sito
    this.registerEvent(
      this.app.vault.on('rename', (file, oldPath) => {
        if (file instanceof TFolder) this.onFolderRename(file, oldPath)
        else if (file instanceof TFile) this.onRename(file, oldPath)
      })
    )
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
    if (!(await this.isLoggedIn())) return

    const pattern = `${escapeLike(oldPrefix)}%`
    const [itemsRes, notesRes] = await Promise.all([
      this.db.from('program_items').select('id,obsidian_path').like('obsidian_path', pattern),
      this.db.from('program_notes').select('id,vault_path').like('vault_path', pattern),
    ])
    if (itemsRes.error) return this.notifySaveError(itemsRes.error)
    if (notesRes.error) return this.notifySaveError(notesRes.error)

    const itemRows = itemsRes.data.filter((r) => r.obsidian_path?.startsWith(oldPrefix))
    const noteRows = notesRes.data.filter((r) => r.vault_path?.startsWith(oldPrefix))
    if (!itemRows.length && !noteRows.length) return

    const [itemResults, noteResults] = await Promise.all([
      this.renameFolderRows('program_items', 'obsidian_path', itemRows, oldPrefix, newPrefix),
      this.renameFolderRows('program_notes', 'vault_path', noteRows, oldPrefix, newPrefix),
    ])

    const updatedById = new Map(itemResults.filter((r) => !r.error).map((r) => [r.id, r.nextPath]))
    for (const i of this.items) if (updatedById.has(i.id)) i.obsidian_path = updatedById.get(i.id)

    const err = itemResults.find((r) => r.error)?.error || noteResults.find((r) => r.error)?.error
    if (err) return this.notifySaveError(err)

    const total = itemResults.length + noteResults.length
    new Notice(
      `Study Manager: ${total === 1 ? '1 riga aggiornata' : `${total} righe aggiornate`} (${formatRowCounts(itemResults.length, noteResults.length)})`
    )
  }

  async onRename(file, oldPath) {
    // Breve attesa: se Obsidian invia i singoli file prima della cartella, evita doppi aggiornamenti
    await sleep(FOLDER_DEBOUNCE_MS)
    if (this.isFromFolderRename(file.path, oldPath)) return
    if (!(await this.isLoggedIn())) return

    const [itemsRes, notesRes] = await Promise.all([
      this.db.from('program_items').select('id').eq('obsidian_path', oldPath),
      this.db.from('program_notes').select('id,kind,title').eq('vault_path', oldPath),
    ])
    if (itemsRes.error) return this.notifySaveError(itemsRes.error)
    if (notesRes.error) return this.notifySaveError(notesRes.error)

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
          this.display()
        })
    )
  }
}
