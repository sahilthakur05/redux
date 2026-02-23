import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Counter from './pages/Counter'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/counter" element={<Counter />} />
    </Routes>
  );
}

export default App
