
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';

import './App.css';

function App() {
  return (
    <div className="portfolio">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <footer className="site-footer">
  <p>
    © {new Date().getFullYear()} Divyanshu.
    Built with React.
  </p>
  <a href="#home">Back to top ↑</a>
</footer>
    </div>
  );
}

export default App;
