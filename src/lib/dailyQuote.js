export const getDailyQuote = (quotes) => {
  if (!quotes || quotes.length === 0) return null

  const day = new Date().getDate()
  const index = day % quotes.length

  return quotes[index]
}