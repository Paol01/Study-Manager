// Plugin Obsidian "Study Manager": collega le note del vault agli argomenti del programma.
// Il collegamento sta nella colonna program_items.obsidian_path (percorso della nota nel vault).
import { Plugin, PluginSettingTab, Setting, Notice, FuzzySuggestModal, TFile } from 'obsidian'
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://brqlquwxasnpxfpwvjeu.supabase.co'
// Chiave pubblica (la stessa del sito): i dati sono protetti dalle policy RLS e dal login.
const SUPABASE_KEY = 'sb_publishable_NMmQcpgmOSO-mcxF57d7PA_70ROi_Vj'
const SITE_URL = 'https://paol01.github.io/Study-Manager/'

const STATUS_LABELS = {
  not_started: 'Non iniziato',
  in_progress: 'In corso',
  studied: 'Studiato',
  to_consolidate: 'Da consolidare',
  mastered: 'Padroneggiato',
}

export default class StudyManagerPlugin extends Plugin {
  async onload() {
    this.data = Object.assign({ auth: {} }, await this.loadData())
    this.items = []
    this.subjects = new Map()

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
      id: 'scollega-nota',
      name: 'Scollega questa nota',
      checkCallback: (checking) => this.withNote(checking, (file) => this.unlinkNote(file)),
    })
    this.addCommand({
      id: 'apri-sul-sito',
      name: "Apri l'argomento su Study Manager",
      checkCallback: (checking) => this.withNote(checking, (file) => this.openOnSite(file)),
    })
    this.addCommand({
      id: 'aggiorna',
      name: 'Aggiorna i dati da Study Manager',
      callback: async () => {
        if (await this.refresh()) new Notice(`Study Manager: ${this.items.length} argomenti caricati`)
      },
    })

    // Se una nota collegata viene rinominata o spostata, aggiorna il percorso sul sito
    this.registerEvent(
      this.app.vault.on('rename', (file, oldPath) => {
        if (file instanceof TFile) this.onRename(file, oldPath)
      })
    )
  }

  withNote(checking, action) {
    const file = this.app.workspace.getActiveFile()
    if (!file || file.extension !== 'md') return false
    if (!checking) action(file)
    return true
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
      new Notice(`Study Manager: salvataggio non riuscito (${error.message})`)
      return false
    }
    for (const i of this.items) if (ids.includes(i.id)) i.obsidian_path = path
    return true
  }

  async linkNote(file) {
    if (!(await this.refresh())) return
    new ItemSuggestModal(this, file, async (item) => {
      if (await this.setPath([item.id], file.path)) {
        new Notice(`Collegata a: ${this.label(item)}`)
      }
    }).open()
  }

  async unlinkNote(file) {
    if (!(await this.refresh())) return
    const ids = this.items.filter((i) => i.obsidian_path === file.path).map((i) => i.id)
    if (!ids.length) return new Notice('Questa nota non è collegata a nessun argomento')
    if (await this.setPath(ids, null)) new Notice(`Scollegata da ${ids.length} argomento/i`)
  }

  async openOnSite(file) {
    if (!(await this.refresh())) return
    const item = this.items.find((i) => i.obsidian_path === file.path)
    if (!item) return new Notice('Questa nota non è collegata: usa "Collega questa nota a un argomento"')
    window.open(`${SITE_URL}#programma/${item.subject_id}`)
  }

  async onRename(file, oldPath) {
    if (!(await this.isLoggedIn())) return
    const { data, error } = await this.db.from('program_items').select('id').eq('obsidian_path', oldPath)
    if (error || !data.length) return
    if (await this.setPath(data.map((r) => r.id), file.path)) {
      new Notice(`Study Manager: percorso aggiornato per ${data.length} argomento/i`)
    }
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
