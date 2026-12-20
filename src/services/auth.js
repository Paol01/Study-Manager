import { supabase } from '../config/supabase.js'

export function sendMagicLink(email) {
  return supabase.auth.signInWithOtp({
    email,
    options: {
      // Torna al sito da cui si è chiesto il link (in locale o su GitHub Pages)
      emailRedirectTo: window.location.origin + import.meta.env.BASE_URL,
      // Il link serve solo per entrare in un account che esiste già: chi scrive
      // un'email qualsiasi non deve poter creare un nuovo account sul progetto.
      shouldCreateUser: false,
    },
  })
}

export function signOut() {
  return supabase.auth.signOut()
}

export function onAuthChange(callback) {
  return supabase.auth.onAuthStateChange((_event, session) => callback(session))
}

export function signInWithPassword(email, password) {
  return supabase.auth.signInWithPassword({ email, password })
}