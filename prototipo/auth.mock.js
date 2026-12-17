/* global location, setTimeout */
// Prototipo: utente finto, nessun login
const session = { user: { id: 'demo-user', email: 'demo@example.com' } }
export const sendMagicLink = async () => ({})
export const signInWithPassword = async () => ({})
export const signOut = async () => location.reload()
export function onAuthChange(callback) {
  setTimeout(() => callback(session), 0)
  return { data: { subscription: { unsubscribe() {} } } }
}
