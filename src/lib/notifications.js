import notifee, { AndroidImportance } from '@notifee/react-native'
import { TriggerType, RepeatFrequency } from '@notifee/react-native'

export async function setupNotifications() {
  await notifee.requestPermission()

  await notifee.createChannel({
    id: 'daily',
    name: 'Daily Quotes',
    importance: AndroidImportance.HIGH
  })
}

export async function scheduleDailyQuote(quote, hour = 9, minute = 0) {
  const trigger = {
    type: TriggerType.TIMESTAMP,
    timestamp: getNextTriggerTime(hour, minute),
    repeatFrequency: RepeatFrequency.DAILY
  }

  await notifee.createTriggerNotification(
    {
      title: 'Quote of the Day 🌅',
      body: `"${quote.text}" — ${quote.author}`,
      android: {
        channelId: 'daily'
      }
    },
    trigger
  )
}

function getNextTriggerTime(hour, minute) {
  const now = new Date()
  const date = new Date()

  date.setHours(hour)
  date.setMinutes(minute)
  date.setSeconds(0)

  if (date <= now) {
    date.setDate(date.getDate() + 1)
  }

  return date.getTime()
}