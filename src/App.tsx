import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import LpSublimeBatel from './pages/LpSublimeBatel'
import LpRiio from './pages/LpRiio'
import LpJardimHipica from './pages/LpJardimHipica'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lp-sublime-batel" element={<LpSublimeBatel />} />
        <Route path="/lp-riio" element={<LpRiio />} />
        <Route path="/lp-jardim-hipica" element={<LpJardimHipica />} />
      </Routes>
    </Router>
  )
}

export default App
