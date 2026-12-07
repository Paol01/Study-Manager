import { supabase } from '../config/supabase.js'

export function sendMagicLink(email) {
  return supabase.auth.signInWithOtp({
    email,
    options: {
      // In locale: http://localhost:5173/study-manager/
      // Online:    https://TUO_USERNAME.github.io/study-manager/
      emailRedirectTo: window.location.origin + import.meta.env.BASE_URL,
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