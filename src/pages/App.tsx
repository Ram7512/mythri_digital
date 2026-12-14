import { useLayoutEffect } from 'react'
import { LazyMotion } from 'framer-motion'
import BackToTop from '../components/BackToTop'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Home from './Home'

const loadMotionFeatures = () => import('../components/motionFeatures').then((module) => module.default)

export default function App() {
  useLayoutEffect(() => {
    const isHome = window.location.pathname === '/' || window.location.pathname.endsWith('/index.html')

    if (isHome) {
      // Treat a refreshed homepage as a fresh entry, even when its prior URL had a section hash.
      if (window.location.hash) {
        window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}`)
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }

    function showSection() {
      const target = document.getElementById(window.location.hash.slice(1))
      if (!target) return

      const disclosure = target.closest('details')
      if (disclosure) disclosure.open = true
      if (target.getClientRects().length) target.scrollIntoView({ behavior: 'auto' })
    }

    window.addEventListener('hashchange', showSection)
    const returnHomeToTop = () => {
      if ((window.location.pathname === '/' || window.location.pathname.endsWith('/index.html')) && !window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      }
    }
    const restoreHomeToTop = (event: PageTransitionEvent) => {
      if (event.persisted && isHome) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }

    window.addEventListener('popstate', returnHomeToTop)
    window.addEventListener('pageshow', restoreHomeToTop)
    return () => {
      window.removeEventListener('hashchange', showSection)
      window.removeEventListener('popstate', returnHomeToTop)
      window.removeEventListener('pageshow', restoreHomeToTop)
    }
  }, [])

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-3 focus:text-black" href="#main-content">Skip to content</a>
      <Header />
      <LazyMotion features={loadMotionFeatures} strict>
        <main id="main-content" tabIndex={-1}>
          <Home />
        </main>
        <Footer />
      </LazyMotion>
      <BackToTop />
    </>
  )
}

