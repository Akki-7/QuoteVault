import React, { useEffect, useState } from 'react'
import { View, FlatList, Text } from 'react-native'
import { supabase } from '../lib/supabase'
import { useAuthStore } from '../store/authStore'
import QuoteCard from '../components/QuoteCard'

export default function Favorites() {
  const user = useAuthStore(state => state.user)
  const [quotes, setQuotes] = useState([])

  useEffect(() => {
    loadFavorites()
  }, [])

  const loadFavorites = async () => {
    const { data } = await supabase
      .from('favorites')
      .select('quotes(*)')
      .eq('user_id', user.id)

    setQuotes(data.map(item => item.quotes))
  }

  return (
    <View style={{ padding: 16 }}>
      <FlatList
        data={quotes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <QuoteCard quote={item} />}
        ListEmptyComponent={<Text>No favorites yet</Text>}
      />
    </View>
  )
}