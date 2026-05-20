import { useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import SignatureDishes from './components/SignatureDishes'
import ChefSpecial from './components/ChefSpecial'
import Experience from './components/Experience'
import Reservation from './components/Reservation'
import Testimonials from './components/Testimonials'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    if (!isLoaded) return

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    // Connect Lenis scroll updates to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    // Run Lenis in the GSAP ticker
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    // Hero background image smooth parallax
    gsap.to('.hero-bg', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: 'section', // targets the first section (Hero)
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    })

    // Scroll reveal headers
    const sectionHeaders = document.querySelectorAll('h2')
    sectionHeaders.forEach((header) => {
      gsap.fromTo(header,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    return () => {
      lenis.destroy()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [isLoaded])

  return (
    <>
      <Loader onComplete={() => setIsLoaded(true)} />
      
      {isLoaded && (
        <div className="min-h-screen bg-luxury-black text-luxury-cream overflow-hidden">
          <Navbar />
          <Hero />
          <About />
          <SignatureDishes />
          <ChefSpecial />
          <Experience />
          <Reservation />
          <Testimonials />
          <Gallery />
          <Contact />
          <Footer />
        </div>
      )}
    </>
  )
}

export default App
