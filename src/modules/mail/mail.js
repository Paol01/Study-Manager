import {
  deleteMailRule,
  getMailState,
  listMail,
  listMailRules,
  refreshMail,
  setMailRule,
  updateMail,
} from '../../services/database.js'
import { askConfirm } from '../../utils/confirm.js'
import { daysBetween, todayISO } from '../../utils/daily.js'
import { MESI, localDate } from '../../utils/dates.js'
import { esc } from '../../utils/html.js'
import { bySender, buildSummary, gmailUrl, isImportant, sortImportant } from '../../utils/mail.js'

// Il mini PC esegue le richieste entro pochi secondi, poi si rilegge
const RELOAD_MS = 60000
const WAIT_MS = 4000
const TRASH_DAYS = 30
const RULE_LABELS = { trash: 'Cestina sempre', keep: 'Tieni sempre', important: 'Sempre importante' }

export async function renderMail(root) {
  root.innerHTML = `
    <main class="ml-page">
      <div class="bento-grid">
        <section class="card bento-hero">
          <div class="bento-hero-inner">
            <div class="bento-hero-left">
              <h1 class="bento-date-badge">Mail</h1>
              <div class="bento-hero-sub"><span id="ml-status" class="muted" role="status">Caricamento…</span></div>
            </div>
            <button type="button" class="ghost" id="ml-refresh" hidden>Aggiorna ora</button>
          </div>
        </section>
        <div id="ml-body" class="bento-main-split" hidden>
          <div class="bento-col">
            <section class="card" id="ml-important"></section>
            <section class="card" id="ml-proposed"></section>
          </div>
          <div class="bento-col">
            <section class="card" id="ml-summary"></section>
            <section class="card" id="ml-other"></section>
            <section class="card" id="ml-trashed"></section>
            <section class="card" id="ml-rules"></section>
          </div>
        </div>
      </div>
    </main>
  `
  const page = root.querySelector('.ml-page')
  const state = { mails: [], rules: [], link: null, error: '', open: new Set(), timer: null, busy: false }
  bind(page, state)
  await load(page, state)
}

// Rilegge tutto e programma la lettura successiva finché la pagina resta aperta
async function load(page, state) {
  clearTimeout(state.timer)
  try {
    const [mails, rules, link] = await Promise.all([listMail(), listMailRules(), getMailState()])
    Object.assign(state, { mails, rules, link })
  } catch (err) {
    state.error = 'Errore: ' + err.message
  }
  if (!page.isConnected) return
  // Si ridisegna solo se è cambiato qualcosa: la lettura automatica non deve spostare niente
  const shown = JSON.stringify([state.mails, state.rules, state.link, state.error, todayISO(), new Date().getHours()])
  if (shown !== state.shown) draw(page, state)
  state.shown = shown
  const waiting = state.link?.refresh || state.mails.some((m) => m.action)
  state.timer = setTimeout(() => page.isConnected && load(page, state), waiting ? WAIT_MS : RELOAD_MS)
}

/* --- Testi --- */

function dayLabel(iso) {
  const days = daysBetween(iso, todayISO())
  if (days === 0) return 'oggi'
  if (days === 1) return 'ieri'
  const [, m, d] = iso.split('-').map(Number)
  return `${d} ${MESI[m - 1].slice(0, 3).toLowerCase()}`
}

function timeLabel(value) {
  return new Date(value).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })
}

const whenLabel = (value) => `${dayLabel(localDate(value))} ${timeLabel(value)}`

function dueBadge(mail) {
  if (!mail.due_on) return ''
  const days = daysBetween(todayISO(), mail.due_on)
  const [, m, d] = mail.due_on.split('-').map(Number)
  const text = days < 0 ? 'scaduta' : days === 0 ? 'scade oggi' : days === 1 ? 'scade domani' : `entro il ${d} ${MESI[m - 1].toLowerCase()}`
  return `<span class="badge${days <= 1 ? ' badge-late' : ''}">${text}</span>`
}

function statusText(state) {
  if (state.error) return state.error
  const { link } = state
  if (!link?.connected) return 'Gmail non è ancora collegata'
  if (link.error) return link.error
  if (link.refresh) return 'Controllo la posta…'
  const n = state.mails.filter(isImportant).length
  const head = n ? `${n} ${n === 1 ? 'mail importante' : 'mail importanti'}` : 'Niente di importante in sospeso'
  return link.checked_at ? `${head} · controllata ${whenLabel(link.checked_at)}` : head
}

/* --- Riquadri --- */

function titleHTML(mail) {
  return `<a href="${gmailUrl(mail)}" target="_blank" rel="noopener noreferrer" title="Apri in Gmail">${esc(mail.subject)}</a>`
}

function rowHTML(mail, actions = '') {
  return `
    <div class="ml-row" data-mail="${mail.id}">
      <div class="ml-text">
        <span>${titleHTML(mail)}</span>
        <small class="muted">${esc(mail.sender_name || mail.sender_email)} · ${whenLabel(mail.received_at)}</small>
        ${mail.snippet ? `<small class="ml-snippet">${esc(mail.snippet)}</small>` : ''}
        <span class="ml-tags">${dueBadge(mail)}${mail.reason ? `<small class="${mail.warn ? 'ml-warn' : 'muted'}">${esc(mail.reason)}</small>` : ''}</span>
      </div>
      <div class="ml-acts">${mail.action ? '<small class="muted">Un attimo…</small>' : actions}</div>
    </div>
  `
}

const button = (act, label, ghost = true) =>
  `<button type="button" class="${ghost ? 'ghost' : ''}" data-act="${act}">${label}</button>`

function importantHTML(state) {
  const mails = sortImportant(state.mails.filter(isImportant))
  return `
    <h2>Importanti</h2>
    <p class="muted ml-desc">Scadenze, documenti, pagamenti, università e persone a cui scrivi.</p>
    ${mails.map((m) => rowHTML(m, button('handled', 'Fatto') + button('trash', 'Cestina'))).join('') || '<p class="muted">Niente in sospeso.</p>'}
  `
}

function proposedHTML(state) {
  const groups = bySender(state.mails.filter((m) => m.section === 'proposed'))
  const ready = groups.filter((g) => !g.mails.some((m) => m.action))
  return `
    <div class="ml-head">
      <h2>Possibili indesiderate</h2>
      ${ready.length > 1 ? button('trash-all', 'Cestina tutte') : ''}
    </div>
    <p class="muted ml-desc">Scegli una volta per mittente: dalla prossima mail fa tutto da solo.</p>
    ${
      groups
        .map(
          (g) => `
        <div class="ml-row" data-sender="${esc(g.sender)}">
          <div class="ml-text">
            <strong>${esc(g.name)}${g.mails.length > 1 ? ` <span class="muted">(${g.mails.length})</span>` : ''}</strong>
            <small class="muted">${esc(g.sender)}</small>
            ${g.mails.slice(0, 3).map((m) => `<small>${titleHTML(m)}</small>`).join('')}
            <small class="muted">${esc(g.mails[0].reason)}</small>
          </div>
          <div class="ml-acts">${
            g.mails.some((m) => m.action)
              ? '<small class="muted">Un attimo…</small>'
              : button('always-trash', 'Cestina sempre', false) + button('always-keep', 'Tieni sempre') + button('trash-group', g.mails.length > 1 ? 'Cestina solo queste' : 'Cestina solo questa')
          }</div>
        </div>`
        )
        .join('') || '<p class="muted">Niente da decidere.</p>'
    }
  `
}

function summaryPartHTML(title, part) {
  return `
    <div class="ml-sum">
      <h3>${title}</h3>
      <p>${part.text}</p>
      ${
        part.mails.length
          ? `<ul>${part.mails.map((m) => `<li><b>${esc(m.sender_name || m.sender_email)}</b>: ${titleHTML(m)} ${dueBadge(m)}</li>`).join('')}</ul>`
          : ''
      }
      ${part.ads ? `<p class="muted ml-desc">Pubblicità e avvisi: ${esc(part.ads)}</p>` : ''}
    </div>
  `
}

function summaryHTML(state) {
  const { day, morning, since } = buildSummary(state.mails)
  return `
    <h2>Riassunto</h2>
    ${since.total ? summaryPartHTML(`Dalle 8 di ${dayLabel(day)} a adesso`, since) : ''}
    ${summaryPartHTML(`Alle 8 di ${dayLabel(day)}`, morning)}
  `
}

function foldHTML(state, id, title, desc, rows) {
  return `
    <details data-fold="${id}" ${state.open.has(id) ? 'open' : ''}>
      <summary>${title} (${rows.length})</summary>
      <p class="muted ml-desc">${desc}</p>
      ${rows.join('') || '<p class="muted">Ancora niente.</p>'}
    </details>
  `
}

function otherHTML(state) {
  const mails = state.mails.filter((m) => m.section === 'other' || (m.section === 'important' && !isImportant(m)))
  const rows = mails.map((m) => rowHTML(m, (m.handled ? button('reopen', 'Rimetti fra le importanti') : '') + button('trash', 'Cestina')))
  return foldHTML(state, 'other', 'Altre mail', 'Ordini, codici, mittenti che tieni e importanti già sistemate. Restano in Gmail.', rows)
}

function trashedHTML(state) {
  const mails = state.mails
    .filter((m) => m.section === 'trashed')
    .sort((a, b) => (b.trashed_at || '').localeCompare(a.trashed_at || ''))
  const rows = mails.map((m) => rowHTML(m, button('restore', 'Recupera')))
  return foldHTML(state, 'trashed', 'Nel cestino', `Gmail le elimina dopo ${TRASH_DAYS} giorni: fino ad allora si recuperano da qui.`, rows)
}

function rulesHTML(state) {
  const rows = state.rules.map(
    (r) => `
      <div class="ml-row" data-rule="${r.id}">
        <div class="ml-text">
          <span>${esc(r.sender)}</span>
          <small class="muted">${RULE_LABELS[r.action]}${r.subject ? ` se l’oggetto contiene «${esc(r.subject)}»` : ''}</small>
        </div>
        <div class="ml-acts">${button('rule-del', 'Togli')}</div>
      </div>`
  )
  return foldHTML(state, 'rules', 'Regole', 'Cosa fa da solo con ogni mittente. Togliendo una regola, le sue mail tornano fra quelle da decidere.', rows)
}

function draw(page, state) {
  page.querySelector('#ml-status').textContent = statusText(state)
  page.querySelector('#ml-refresh').hidden = !state.link?.connected
  page.querySelector('#ml-refresh').disabled = Boolean(state.link?.refresh)
  page.querySelector('#ml-body').hidden = !state.link?.connected && !state.mails.length
  const parts = { important: importantHTML, proposed: proposedHTML, summary: summaryHTML, other: otherHTML, trashed: trashedHTML, rules: rulesHTML }
  for (const [id, html] of Object.entries(parts)) page.querySelector(`#ml-${id}`).innerHTML = html(state)
}

/* --- Azioni --- */

async function run(page, state, action) {
  if (state.busy) return
  state.busy = true
  state.error = ''
  try {
    await action()
  } catch (err) {
    state.error = 'Errore: ' + err.message
  }
  state.busy = false
  await load(page, state)
}

function bind(page, state) {
  const idsOf = (sender) => state.mails.filter((m) => m.section === 'proposed' && (!sender || m.sender_email === sender)).map((m) => m.id)

  const actions = {
    handled: ({ mail }) => updateMail([mail], { handled: true }),
    reopen: ({ mail }) => updateMail([mail], { handled: false }),
    trash: ({ mail }) => updateMail([mail], { action: 'trash' }),
    restore: ({ mail }) => updateMail([mail], { action: 'restore' }),
    'trash-group': ({ sender }) => updateMail(idsOf(sender), { action: 'trash' }),
    'trash-all': () => updateMail(idsOf(), { action: 'trash' }),
    'always-trash': async ({ sender }) => {
      await setMailRule(sender, 'trash')
      await updateMail(idsOf(sender), { action: 'trash' })
    },
    'always-keep': async ({ sender }) => {
      await setMailRule(sender, 'keep')
      await updateMail(idsOf(sender), { section: 'other', kept: true })
    },
    'rule-del': ({ rule }) => deleteMailRule(rule),
  }

  page.addEventListener('click', async (e) => {
    const btn = e.target.closest('button')
    if (btn?.id === 'ml-refresh') return run(page, state, refreshMail)
    const act = btn?.dataset.act
    if (!act) return
    const data = { ...btn.closest('.ml-row')?.dataset }
    if (act === 'trash-all' && !(await askConfirm(`Spostare nel cestino ${idsOf().length} mail? Si recuperano entro ${TRASH_DAYS} giorni.`, { ok: 'Cestina' }))) return
    run(page, state, () => actions[act](data))
  })

  // "toggle" non risale il DOM: va ascoltato in cattura
  page.addEventListener(
    'toggle',
    (e) => {
      const id = e.target.dataset?.fold
      if (id) state.open[e.target.open ? 'add' : 'delete'](id)
    },
    true
  )
}
