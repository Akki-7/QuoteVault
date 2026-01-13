import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity
} from 'react-native'
import { useAuthStore } from '../store/authStore'
import { useCollectionStore } from '../store/collectionStore'

export default function Collections() {
  const user = useAuthStore(state => state.user)
  const {
    collections,
    fetchCollections,
    createCollection
  } = useCollectionStore()

  const [name, setName] = useState('')

  useEffect(() => {
    fetchCollections(user.id)
  }, [])

  const handleCreate = async () => {
    if (!name) return
    await createCollection(user.id, name)
    setName('')
    fetchCollections(user.id)
  }

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Collections</Text>

      <TextInput
        placeholder="New collection name"
        value={name}
        onChangeText={setName}
        style={{
          borderWidth: 1,
          padding: 10,
          marginVertical: 12
        }}
      />

      <TouchableOpacity onPress={handleCreate}>
        <Text style={{ color: 'blue' }}>Create Collection</Text>
      </TouchableOpacity>

      <FlatList
        data={collections}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Text style={{ padding: 10 }}>{item.name}</Text>
        )}
        ListEmptyComponent={<Text>No collections yet</Text>}
      />
    </View>
  )
}