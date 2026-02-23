import { useLocation, Link } from 'react-router-dom'
import ResultCard from '../components/ResultCard'
import './Saved.css'

function Saved() {
  const location = useLocation()
  const savedItems = location.state?.savedItems || []

  return (
    <div className="saved-page">
      <Link to="/search" className="back-link">&larr; Back to Search</Link>
      <h1>Saved Items</h1>
      {savedItems.length === 0 ? (
        <p className="no-saved">No saved items yet. Go back and save some!</p>
      ) : (
        <div className="saved-grid">
          {savedItems.map((item) => (
            <ResultCard
              key={item.id}
              item={item}
              isSaved={true}
              onToggleSave={() => {}}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Saved
