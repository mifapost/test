import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Portfolio from './components/Portfolio'
import AudioPlayer from './components/AudioPlayer'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <Hero />
      <About />
      <Portfolio />
      <AudioPlayer />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
