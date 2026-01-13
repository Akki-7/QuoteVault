import React, { useEffect } from 'react'
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  RefreshControl
} from 'react-native'

import QuoteCard from '../components/QuoteCard'
import { useQuoteStore } from '../store/quoteStore'
import { useFavoriteStore } from '../store/favoriteStore'
import { useAuthStore } from '../store/authStore'
import { getDailyQuote } from '../lib/dailyQuote'

const categories = ['All', 'Motivation', 'Love', 'Success', 'Wisdom', 'Humor']

export default function Home() {
  const user = useAuthStore(state => state.user)

  const {
    quotes,
    loading,
    fetchQuotes,
    setCategory,
    setSearch
  } = useQuoteStore()

  const fetchFavorites = useFavoriteStore(state => state.fetchFavorites)

  useEffect(() => {
    fetchQuotes(true)
    if (user) fetchFavorites(user.id)
  }, [])

  const dailyQuote = getDailyQuote(quotes)

  return (
    <View style={styles.container}>
      <Text style={styles.header}>QuoteVault</Text>

      {/* Quote of the Day */}
      {dailyQuote && (
        <View style={styles.dailyCard}>
          <Text style={styles.dailyTitle}>🌟 Quote of the Day</Text>
          <Text style={styles.dailyText}>
            "{dailyQuote.text}"
          </Text>
          <Text style={styles.dailyAuthor}>
            — {dailyQuote.author}
          </Text>
        </View>
      )}

      {/* Search */}
      <TextInput
        placeholder="Search quotes or authors..."
        style={styles.search}
        onChangeText={setSearch}
      />

      {/* Categories */}
      <View style={styles.categories}>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat}
            onPress={() => setCategory(cat)}
            style={styles.categoryBtn}
          >
            <Text>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Quotes List */}
      <FlatList
        data={quotes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <QuoteCard quote={item} />}
        onEndReached={() => fetchQuotes(false)}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={() => fetchQuotes(true)}
          />
        }
        ListEmptyComponent={
          !loading && (
            <Text style={styles.empty}>No quotes found</Text>
          )
        }
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 12
  },
  dailyCard: {
    backgroundColor: '#fef3c7',
    padding: 16,
    borderRadius: 14,
    marginBottom: 16
  },
  dailyTitle: {
    fontWeight: 'bold',
    marginBottom: 6
  },
  dailyText: {
    fontSize: 16,
    marginBottom: 4
  },
  dailyAuthor: {
    textAlign: 'right',
    fontSize: 13,
    color: '#555'
  },
  search: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10
  },
  categoryBtn: {
    backgroundColor: '#e5e7eb',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    color: '#666'
  }
})