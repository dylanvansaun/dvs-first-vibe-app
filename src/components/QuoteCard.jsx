function QuoteCard({ quote, loading, isFavorited, heartPop, onNewQuote, onAddFavorite, children }) {
  return (
    <div className="quote-card">
      <div className="quote-content" key={quote.text}>
        <p className="quote-text">
          {loading ? 'Loading...' : `"${quote.text}"`}
        </p>
        <p className="quote-author">
          {loading ? '' : `— ${quote.author}`}
        </p>
      </div>

      <div className="quote-actions">
        <button className="new-quote-btn" onClick={onNewQuote}>
          New Quote
        </button>
        <button
          className={`heart-btn ${isFavorited ? 'hearted' : ''} ${heartPop ? 'pop' : ''}`}
          onClick={onAddFavorite}
          title={isFavorited ? 'Already in favorites' : 'Add to favorites'}
        >
          {isFavorited ? '♥' : '♡'}
        </button>
      </div>

      {children}
    </div>
  )
}

export default QuoteCard
