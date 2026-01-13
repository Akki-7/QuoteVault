import React from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native'

import { useAuthStore } from '../store/authStore'
import { useQuoteStore } from '../store/quoteStore'
import { getDailyQuote } from '../lib/dailyQuote'
import { scheduleDailyQuote } from '../lib/notifications'

export default function Settings() {
  const logout = useAuthStore(state => state.logout)
  const quotes = useQuoteStore(state => state.quotes)

  const enableNotification = () => {
    const dailyQuote = getDailyQuote(quotes)
    if (!dailyQuote) return

    // Default: 9:00 AM
    scheduleDailyQuote(dailyQuote, 9, 0)
    alert('Daily quote notification enabled!')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Settings</Text>

      {/* Notifications */}
      <TouchableOpacity style={styles.item} onPress={enableNotification}>
        <Text style={styles.itemText}>🔔 Enable Daily Quote Notification</Text>
      </TouchableOpacity>

      {/* Theme Placeholder */}
      <View style={styles.item}>
        <Text style={styles.itemText}>🎨 Theme: Light (extendable)</Text>
      </View>

      {/* Font Size Placeholder */}
      <View style={styles.item}>
        <Text style={styles.itemText}>🔠 Font Size: Medium</Text>
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logout} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24
  },
  item: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: '#e5e7eb'
  },
  itemText: {
    fontSize: 16
  },
  logout: {
    marginTop: 40,
    backgroundColor: '#dc2626',
    padding: 14,
    borderRadius: 10
  },
  logoutText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  }
})