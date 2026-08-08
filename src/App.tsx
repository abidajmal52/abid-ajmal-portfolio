import About from './components/sections/About'
import EngineeringStack from './components/sections/EngineeringStack'
import Hero from './components/sections/Hero'
import Education from './components/sections/Education'
import FeaturedProjects from './components/sections/FeaturedProjects'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
function App() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--text-primary)]">
      <Navbar />

      <Hero />
      <About />
      <EngineeringStack />
      <Education />
      <FeaturedProjects />
      <Contact />
      <Footer />
    </main>
  )
}

export default App