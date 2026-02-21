import { useState, useEffect } from 'react'
import './App.css'
import QuoteCard from './components/QuoteCard'
import MoodButtons from './components/MoodButtons'
import FavoritesList from './components/FavoritesList'

const MOODS = {
  productive: {
    label: 'Productive',
    color: '#4A90D9',
    apiTag: 'work',
    fallbackQuotes: [
      { text: 'The secret of getting ahead is getting started.', author: 'Mark Twain' },
      { text: 'Focus on being productive instead of busy.', author: 'Tim Ferriss' },
      { text: 'Amateurs sit and wait for inspiration, the rest of us just get up and go to work.', author: 'Stephen King' },
      { text: 'Action is the foundational key to all success.', author: 'Pablo Picasso' },
      { text: 'Productivity is never an accident. It is always the result of a commitment to excellence.', author: 'Paul J. Meyer' },
      { text: 'Don\'t watch the clock; do what it does. Keep going.', author: 'Sam Levenson' },
      { text: 'Either you run the day or the day runs you.', author: 'Jim Rohn' },
      { text: 'The way to get started is to quit talking and begin doing.', author: 'Walt Disney' },
    ],
  },
  relaxed: {
    label: 'Relaxed',
    color: '#27AE60',
    apiTag: 'wisdom',
    fallbackQuotes: [
      { text: 'Almost everything will work again if you unplug it for a few minutes, including you.', author: 'Anne Lamott' },
      { text: 'Nature does not hurry, yet everything is accomplished.', author: 'Lao Tzu' },
      { text: 'The time to relax is when you don\'t have time for it.', author: 'Sydney J. Harris' },
      { text: 'Tension is who you think you should be. Relaxation is who you are.', author: 'Chinese Proverb' },
      { text: 'In the middle of difficulty lies opportunity.', author: 'Albert Einstein' },
      { text: 'Smile, breathe, and go slowly.', author: 'Thich Nhat Hanh' },
      { text: 'The greatest weapon against stress is our ability to choose one thought over another.', author: 'William James' },
      { text: 'Peace is the result of retraining your mind to process life as it is, rather than as you think it should be.', author: 'Wayne Dyer' },
    ],
  },
  hype: {
    label: 'Hype',
    color: '#E67E22',
    apiTag: 'motivational',
    fallbackQuotes: [
      { text: 'Go big or go home. Because it\'s true. What do you have to lose?', author: 'Eliza Dushku' },
      { text: 'Dream big and dare to fail.', author: 'Norman Vaughan' },
      { text: 'Energy and persistence conquer all things.', author: 'Benjamin Franklin' },
      { text: 'The only impossible journey is the one you never begin.', author: 'Tony Robbins' },
      { text: 'You are never too old to set another goal or to dream a new dream.', author: 'C.S. Lewis' },
      { text: 'It always seems impossible until it\'s done.', author: 'Nelson Mandela' },
      { text: 'What lies behind us and what lies before us are tiny matters compared to what lies within us.', author: 'Ralph Waldo Emerson' },
      { text: 'Your limitation—it\'s only your imagination.', author: 'Unknown' },
    ],
  },
  inspirational: {
    label: 'Inspirational',
    color: '#18eed9ff',
    apiTag: 'inspirational',
    fallbackQuotes: [
      { text: 'The best way to predict the future is to create it.', author: 'Abraham Lincoln' },
      { text: 'In the middle of every difficulty lies opportunity.', author: 'Albert Einstein' },
      { text: 'What you get by achieving your goals is not as important as what you become by achieving your goals.', author: 'Zig Ziglar' },
      { text: 'Believe you can and you\'re halfway there.', author: 'Theodore Roosevelt' },
      { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
      { text: 'Life is what happens when you\'re busy making other plans.', author: 'John Lennon' },
      { text: 'Strive not to be a success, but rather to be of value.', author: 'Albert Einstein' },
      { text: 'The purpose of our lives is to be happy.', author: 'Dalai Lama' },
    ],
  },
}

function App() {
  const [quote, setQuote] = useState({ text: '', author: '' })
  const [themeColor, setThemeColor] = useState(MOODS.productive.color)
  const [currentMood, setCurrentMood] = useState('productive')
  const [loading, setLoading] = useState(false)
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('favorites')) || []
    } catch {
      return []
    }
  })
  const [heartPop, setHeartPop] = useState(false)

  const fetchQuote = async (mood) => {
    const moodConfig = MOODS[mood]
    setLoading(true)
    try {
      const response = await fetch(
        `https://api.quotable.io/random?tags=${moodConfig.apiTag}`
      )
      if (!response.ok) throw new Error('API error')
      const data = await response.json()
      setQuote({ text: data.content, author: data.author })
    } catch {
      const fallback = moodConfig.fallbackQuotes
      const randomQuote = fallback[Math.floor(Math.random() * fallback.length)]
      setQuote(randomQuote)
    } finally {
      setLoading(false)
    }
  }

  const handleMoodClick = (mood) => {
    setCurrentMood(mood)
    setThemeColor(MOODS[mood].color)
    fetchQuote(mood)
  }

  const isFavorited = favorites.some((fav) => fav.text === quote.text)

  const addFavorite = () => {
    if (!quote.text || isFavorited) return
    setFavorites((prev) => [...prev, { text: quote.text, author: quote.author }])
    setHeartPop(true)
    setTimeout(() => setHeartPop(false), 400)
  }

  const removeFavorite = (text) => {
    setFavorites((prev) => prev.filter((fav) => fav.text !== text))
  }

  useEffect(() => {
    fetchQuote('productive')
  }, [])

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  return (
    <div className="app-wrapper" style={{ backgroundColor: themeColor }}>
      <QuoteCard
        quote={quote}
        loading={loading}
        isFavorited={isFavorited}
        heartPop={heartPop}
        onNewQuote={() => fetchQuote(currentMood)}
        onAddFavorite={addFavorite}
      >
        <MoodButtons
          moods={MOODS}
          currentMood={currentMood}
          onMoodClick={handleMoodClick}
        />
      </QuoteCard>
      <FavoritesList
        favorites={favorites}
        onRemoveFavorite={removeFavorite}
      />
    </div>
  )
}

export default App
