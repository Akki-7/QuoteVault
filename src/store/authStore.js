import { create } from 'zustand'
import { supabase } from '../lib/supabase'

export const useAuthStore = create((set) => ({
  user: null,
  loading: true,

  init: () => {
    const session = supabase.auth.getSession()
    session.then(({ data }) => {
      set({ user: data.session?.user || null, loading: false })
    })

    supabase.auth.onAuthStateChange((_event, session) => {
      set({ user: session?.user || null })
    })
  },

  logout: async () => {
    await supabase.auth.signOut()
    set({ user: null })
  }
}))