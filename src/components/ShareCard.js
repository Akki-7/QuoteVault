import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

export default function ShareCard({ quote, styleType = 1 }) {
  const background =
    styleType === 1 ? '#1e293b' :
    styleType === 2 ? '#0f766e' :
    '#7c2d12'

  return (
    <View style={[styles.card, { backgroundColor: background }]}>
      <Text style={styles.text}>"{quote.text}"</Text>
      <Text style={styles.author}>— {quote.author}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    width: 300,
    padding: 24,
    borderRadius: 16
  },
  text: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 16
  },
  author: {
    color: '#e5e7eb',
    textAlign: 'right',
    fontSize: 14
  }
})