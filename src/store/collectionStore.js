import { create } from 'zustand'
import { supabase } from '../lib/supabase'

export const useCollectionStore = create((set) => ({
  collections: [],

  fetchCollections: async (userId) => {
    const { data } = await supabase
      .from('collections')
      .select('*')
      .eq('user_id', userId)

    set({ collections: data || [] })
  },

  createCollection: async (userId, name) => {
    await supabase.from('collections').insert({
      user_id: userId,
      name
    })
  },

  addToCollection: async (collectionId, quoteId) => {
    await supabase.from('collection_quotes').insert({
      collection_id: collectionId,
      quote_id: quoteId
    })
  }
}))