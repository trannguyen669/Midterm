import React from 'react'
import QuoteCard from './components/QuoteCard'
import FavoritesList from './components/FavoritesList'

function App() {
  const [showFavorites, setShowFavorites] = React.useState(false)

  return (
    <div>
      {showFavorites ? (
        <FavoritesList key="favorites" onBack={() => setShowFavorites(false)} />
      ) : (
        <QuoteCard key="quote" onShowFavorites={() => setShowFavorites(true)} />
      )}
    </div>
  )
}

export default App
