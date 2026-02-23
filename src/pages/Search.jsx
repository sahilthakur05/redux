import { useState } from 'react'
import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import ResultCard from '../components/ResultCard'
import './Search.css'

const mockData = [
  { id: 1, title: "React Fundamentals", description: "Learn the core concepts of React including components, props, and state management.", category: "Frontend" },
  { id: 2, title: "Redux Toolkit Guide", description: "Master Redux Toolkit for efficient state management in React applications.", category: "State" },
  { id: 3, title: "Node.js Basics", description: "Build server-side applications with Node.js and Express framework.", category: "Backend" },
  { id: 4, title: "CSS Grid Layout", description: "Create complex responsive layouts with CSS Grid and Flexbox techniques.", category: "Frontend" },
  { id: 5, title: "TypeScript Essentials", description: "Add type safety to your JavaScript projects with TypeScript.", category: "Language" },
  { id: 6, title: "MongoDB Crash Course", description: "Learn NoSQL database design and CRUD operations with MongoDB.", category: "Database" },
  { id: 7, title: "GraphQL API Design", description: "Design flexible APIs using GraphQL queries, mutations, and subscriptions.", category: "Backend" },
  { id: 8, title: "Docker for Developers", description: "Containerize your applications with Docker and Docker Compose.", category: "DevOps" },
  { id: 9, title: "Testing with Jest", description: "Write unit and integration tests for JavaScript applications using Jest.", category: "Testing" },
  { id: 10, title: "Next.js Full Stack", description: "Build full-stack web applications with Next.js and server-side rendering.", category: "Frontend" },
  { id: 11, title: "PostgreSQL Deep Dive", description: "Advanced SQL queries, indexing, and performance tuning with PostgreSQL.", category: "Database" },
  { id: 12, title: "CI/CD Pipelines", description: "Automate your deployment workflow with GitHub Actions and CI/CD pipelines.", category: "DevOps" },
  { id: 13, title: "Vue.js 3 Composition API", description: "Build reactive UIs with Vue.js 3 and the Composition API pattern.", category: "Frontend" },
  { id: 14, title: "Python for Data Science", description: "Analyze and visualize data using Python, Pandas, and Matplotlib.", category: "Language" },
  { id: 15, title: "AWS Cloud Fundamentals", description: "Deploy and scale applications on Amazon Web Services cloud platform.", category: "DevOps" },
]

function Search() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [savedItems, setSavedItems] = useState([])

  const handleSearch = (input) => {
    setQuery(input)
    if (!input) {
      setResults([])
      return
    }
    const q = input.toLowerCase()
    setResults(
      mockData.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      )
    )
  }

  const handleToggleSave = (item) => {
    if (savedItems.some((s) => s.id === item.id)) {
      setSavedItems(savedItems.filter((s) => s.id !== item.id))
    } else {
      setSavedItems([...savedItems, item])
    }
  }

  return (
    <div className="search-page">
      <Link to="/" className="back-link">&larr; Back to Dashboard</Link>
      <h1>Search App</h1>
      <SearchBar onSearch={handleSearch} />
      {savedItems.length > 0 && (
        <Link to="/search/saved" state={{ savedItems }} className="saved-link">
          View Saved Items ({savedItems.length})
        </Link>
      )}
      {query && results.length === 0 && (
        <p className="no-results">No results found for "{query}"</p>
      )}
      {results.length > 0 && (
        <div className="results-grid">
          {results.map((item) => (
            <ResultCard
              key={item.id}
              item={item}
              isSaved={savedItems.some((s) => s.id === item.id)}
              onToggleSave={handleToggleSave}
            />
          ))}
        </div>
      )}
      {!query && (
        <p className="search-hint">Type a query and press Search to find items</p>
      )}
    </div>
  )
}

export default Search
