import './App.css'
import Navbar from './components/Navbar';
import Home from './components/Home';
import Team from './components/Team';
import Contact from './components/Contact';

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Home />
        <Team />
        <Contact />
      </main>
      <footer className="text-center py-4 bg-light">
        <p className="mb-0 text-muted">&copy; 2026 Fahisa Muhammad Pangetsu. Built with React & Bootstrap.</p>
      </footer>
    </div>
  );
}

export default App;