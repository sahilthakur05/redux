import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Counter from './pages/Counter'
import Search from './pages/Search'
import Saved from './pages/Saved'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/counter" element={<Counter />} />
      <Route path="/search" element={<Search />} />
      <Route path="/search/saved" element={<Saved />} />
    </Routes>
  );
}

export default App
