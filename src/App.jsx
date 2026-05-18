import { useLenis, use3DEffects } from './hooks'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Founder from './components/Founder'
import WhyChooseUs from './components/WhyChooseUs'
import Services from './components/Services'
import Process from './components/Process'
import Gallery from './components/Gallery'
import Impact from './components/Impact'
import Partners from './components/Partners'
import CTA from './components/CTA'
import Contact from './components/Contact'
import './App.css'

function App() {
  useLenis()
  use3DEffects()

  return (
    <div className="w-full">
      <Navigation />
      <Hero />
      <About />
      <Founder />
      <WhyChooseUs />
      <Services />
      <Process />
      <Gallery />
      <Impact />
      <Partners />
      <CTA />
      <Contact />
    </div>
  )
}

export default App
