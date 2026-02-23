import './ResultCard.css'

function ResultCard({ item, isSaved, onToggleSave }) {
  return (
    <div className="result-card">
      <span className={`category-badge category-${item.category.toLowerCase()}`}>
        {item.category}
      </span>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <button
        className={`save-btn ${isSaved ? 'saved' : ''}`}
        onClick={() => onToggleSave(item)}
      >
        {isSaved ? 'Saved' : 'Save'}
      </button>
    </div>
  )
}

export default ResultCard
