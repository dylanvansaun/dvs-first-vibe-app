function MoodButtons({ moods, currentMood, onMoodClick }) {
  return (
    <div className="mood-buttons">
      {Object.entries(moods).map(([key, mood]) => (
        <button
          key={key}
          className={`mood-btn ${currentMood === key ? 'active' : ''}`}
          style={{ backgroundColor: mood.color }}
          onClick={() => onMoodClick(key)}
        >
          {mood.label}
        </button>
      ))}
    </div>
  )
}

export default MoodButtons
