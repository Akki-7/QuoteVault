import React, { useRef, useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native'
import { captureRef } from 'react-native-view-shot'
import Share from 'react-native-share'

import { useAuthStore } from '../store/authStore'
import { useFavoriteStore } from '../store/favoriteStore'
import ShareCard from './ShareCard'

export default function QuoteCard({ quote }) {
  const user = useAuthStore(state => state.user)
  const { favorites, addFavorite, removeFavorite } = useFavoriteStore()

  const viewRef = useRef(null)
  const [styleType, setStyleType] = useState(1)

  const isFav = favorites.includes(quote.id)

  /* ---------- FAVORITE ---------- */
  const toggleFavorite = async () => {
    if (!user) return
    if (isFav) {
      await removeFavorite(user.id, quote.id)
    } else {
      await addFavorite(user.id, quote.id)
    }
  }

  /* ---------- SHARE TEXT ---------- */
  const shareText = async () => {
    try {
      await Share.open({
        message: `"${quote.text}" — ${quote.author}`
      })
    } catch (e) {}
  }

  /* ---------- SHARE IMAGE ---------- */
  const shareImage = async () => {
    try {
      const uri = await captureRef(viewRef, {
        format: 'png',
        quality: 0.9
      })

      await Share.open({
        url: uri,
        type: 'image/png'
      })
    } catch (e) {
      console.log('Share error:', e)
    }
  }

  /* ---------- CHANGE STYLE ---------- */
  const changeStyle = () => {
    setStyleType(prev => (prev === 3 ? 1 : prev + 1))
  }

  return (
    <View style={styles.card}>
      {/* Favorite */}
      <TouchableOpacity style={styles.heart} onPress={toggleFavorite}>
        <Text style={styles.heartText}>{isFav ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>

      {/* Quote */}
      <Text style={styles.text}>"{quote.text}"</Text>
      <Text style={styles.author}>— {quote.author}</Text>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity onPress={shareText}>
          <Text style={styles.action}>📤 Text</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={shareImage}>
          <Text style={styles.action}>🖼️ Image</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={changeStyle}>
          <Text style={styles.action}>🎨 Style</Text>
        </TouchableOpacity>
      </View>

      {/* Hidden Share Card (Image Capture) */}
      <View style={styles.hidden}>
        <View ref={viewRef}>
          <ShareCard quote={quote} styleType={styleType} />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    elevation: 3
  },
  heart: {
    position: 'absolute',
    top: 12,
    right: 12
  },
  heartText: {
    fontSize: 20
  },
  text: {
    fontSize: 16,
    marginBottom: 10,
    color: '#111'
  },
  author: {
    textAlign: 'right',
    color: '#555',
    marginBottom: 12
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  action: {
    fontSize: 14,
    color: '#2563eb'
  },
  hidden: {
    position: 'absolute',
    left: -1000,
    top: 0
  }
})