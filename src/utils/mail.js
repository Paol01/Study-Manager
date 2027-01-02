import { toISO } from './dates.js'

// Ora del riassunto del mattino
export const SUMMARY_HOUR = 8

const nameOf = (m) => m.sender_name || m.sender_email

export function gmailUrl(mail) {
  return `https://mail.google.com/mail/u/0/#all/${BigInt(mail.gm_id).toString(16)}`
}

// Una riga per mittente: si decide una volta per tutte le sue mail
export function bySender(mails) {
  const groups = new Map()
  for (const m of mails) {
    if (!groups.has(m.sender_email)) groups.set(m.sender_email, { sender: m.sender_email, name: nameOf(m), mails: [] })
    groups.get(m.sender_email).mails.push(m)
  }
  return [...groups.values()].sort((a, b) => b.mails.length - a.mails.length)
}

export const isImportant = (m) => m.section === 'important' && !m.handled && !m.action

// Prima quelle con una scadenza vicina, poi le più recenti
export function sortImportant(mails) {
  return [...mails].sort(
    (a, b) => (a.due_on || '9999').localeCompare(b.due_on || '9999') || b.received_at.localeCompare(a.received_at)
  )
}

function countSenders(mails) {
  return bySender(mails)
    .map((g) => (g.mails.length > 1 ? `${g.name} (${g.mails.length})` : g.name))
    .join(', ')
}

function describe(mails) {
  const important = sortImportant(mails.filter((m) => m.section === 'important'))
  const other = mails.filter((m) => m.section === 'other')
  const proposed = mails.filter((m) => m.section === 'proposed')
  const trashed = mails.filter((m) => m.section === 'trashed')
  const parts = [
    important.length && `${important.length} ${important.length === 1 ? 'importante' : 'importanti'}`,
    other.length && `${other.length} da sapere`,
    proposed.length && `${proposed.length} da decidere`,
    trashed.length && `${trashed.length} nel cestino`,
  ].filter(Boolean)
  return {
    total: mails.length,
    text: mails.length
      ? `${mails.length === 1 ? 'È arrivata 1 mail' : `Sono arrivate ${mails.length} mail`}: ${parts.join(', ')}.`
      : 'Nessuna mail nuova.',
    mails: [...important, ...other],
    ads: countSenders([...proposed, ...trashed]),
  }
}

// Il riassunto delle 8 (le 24 ore prima) e quello che è arrivato dopo. Prima delle 8 vale ancora quello di ieri.
export function buildSummary(mails, now = new Date()) {
  const start = new Date(now)
  start.setHours(SUMMARY_HOUR, 0, 0, 0)
  if (now < start) start.setDate(start.getDate() - 1)
  const before = new Date(start)
  before.setDate(before.getDate() - 1)
  const between = (from, to) =>
    mails.filter((m) => {
      const t = new Date(m.received_at)
      return t >= from && t < to
    })
  return {
    day: toISO(start.getFullYear(), start.getMonth(), start.getDate()),
    morning: describe(between(before, start)),
    since: describe(between(start, new Date(now.getTime() + 60000))),
  }
}
