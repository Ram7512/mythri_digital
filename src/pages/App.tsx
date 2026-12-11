import { useEffect } from 'react'
import { LazyMotion } from 'framer-motion'
import BackToTop from '../components/BackToTop'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Home from './Home'

const loadMotionFeatures = () => import('../components/motionFeatures').then((module) => module.default)

export default function App() {
  useEffect(() => {
    function showSection() {
      const target = document.getElementById(window.location.hash.slice(1))
      if (!target) return

      const disclosure = target.closest('details')
      if (disclosure) disclosure.open = true
      if (target.getClientRects().length) target.scrollIntoView({ behavior: 'auto' })
    }

    showSection()
    window.addEventListener('hashchange', showSection)
    return () => window.removeEventListener('hashchange', showSection)
  }, [])

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-3 focus:text-black" href="#main-content">Skip to content</a>
      <Header />
      <LazyMotion features={loadMotionFeatures} strict>
        <main id="main-content" tabIndex={-1}>
          <Home />
        </main>
      </LazyMotion>
      <Footer />
      <BackToTop />
    </>
  )
}

