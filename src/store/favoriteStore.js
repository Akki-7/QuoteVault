import { create } from 'zustand'
import { supabase } from '../lib/supabase'

export const useFavoriteStore = create((set) => ({
  favorites: [],

  fetchFavorites: async (userId) => {
    const { data } = await supabase
      .from('favorites')
      .select('quote_id')
      .eq('user_id', userId)

    set({ favorites: data?.map(f => f.quote_id) || [] })
  },

  addFavorite: async (userId, quoteId) => {
    await supabase.from('favorites').insert({
      user_id: userId,
      quote_id: quoteId
    })
  },

  removeFavorite: async (userId, quoteId) => {
    await supabase
      .from('favorites')
      .delete()
      .eq('user_id', userId)
      .eq('quote_id', quoteId)
  }
}))