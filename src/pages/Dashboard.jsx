import { Link } from 'react-router-dom'
import './Dashboard.css'

const projects = [
  { title: 'Redux Counter', description: 'A counter app built with Redux Toolkit', path: '/counter' },
  { title: 'Search App', description: 'Search and save items with mock data and Redux state management', path: '/search' },
]

function Dashboard() {
  return (
    <div className="dashboard">
      <h1>My Projects</h1>
      <div className="projects-grid">
        {projects.map((project) => (
          <Link to={project.path} key={project.path} className="project-card">
            <h2>{project.title}</h2>
            <p>{project.description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Dashboard
