import { create } from 'zustand'
import { supabase } from '../lib/supabase'

export const useQuoteStore = create((set, get) => ({
  quotes: [],
  loading: false,
  page: 0,
  hasMore: true,
  category: 'All',
  search: '',

  fetchQuotes: async (refresh = false) => {
    if (get().loading) return

    set({ loading: true })

    const pageSize = 20
    const from = refresh ? 0 : get().page * pageSize
    const to = from + pageSize - 1

    let query = supabase.from('quotes').select('*')

    if (get().category !== 'All') {
      query = query.eq('category', get().category)
    }

    if (get().search) {
      query = query.ilike('text', `%${get().search}%`)
    }

    const { data, error } = await query.range(from, to)

    if (!error) {
      set({
        quotes: refresh ? data : [...get().quotes, ...data],
        page: refresh ? 1 : get().page + 1,
        hasMore: data.length === pageSize
      })
    }

    set({ loading: false })
  },

  setCategory: (category) => {
    set({ category, page: 0, quotes: [] })
    get().fetchQuotes(true)
  },

  setSearch: (search) => {
    set({ search, page: 0, quotes: [] })
    get().fetchQuotes(true)
  }
}))