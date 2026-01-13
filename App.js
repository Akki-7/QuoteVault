import React, { useEffect } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Login from './src/screens/Login'
import Signup from './src/screens/Signup'
import Home from './src/screens/Home'
import { useAuthStore } from './src/store/authStore'
import { setupNotifications } from './src/lib/notifications'

const Stack = createNativeStackNavigator()

export default function App() {
  const { user, init } = useAuthStore()

  useEffect(() => {
    init()
  }, [])

  useEffect(() => {
    setupNotifications()
  }, [])

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <Stack.Screen name="Home" component={Home} />
        ) : (
          <>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Signup" component={Signup} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  )
}