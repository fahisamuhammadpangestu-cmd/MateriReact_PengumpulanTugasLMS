import { Routes, Route } from 'react-router' 
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Team from './pages/Team'
import Contact from './pages/Contact'

function App() {
  return (
    <div>
      <Navbar /> 
      <main>
        <Routes> 
          <Route index element={<Home />} /> 
          <Route path="team" element={<Team />} /> 
          <Route path="contact" element={<Contact />} /> 
        </Routes>
      </main>
      <footer className="text-center py-4 bg-light mt-5">
        <p className="mb-0 text-muted">&copy; 2026 Fahisa Muhammad Pangetsu. Built with React Router.</p>
      </footer>
    </div>
  )
}

export default App