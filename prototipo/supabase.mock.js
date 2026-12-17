// Prototipo: client Supabase finto (alcune pagine leggono la sessione direttamente)
export const supabase = {
  auth: { getSession: async () => ({ data: { session: { user: { id: 'demo-user' } } } }) },
}
