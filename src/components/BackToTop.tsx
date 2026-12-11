import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function updateVisibility() {
      setVisible(window.scrollY > 240)
    }

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  function scrollToTop() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
  }

  return (
    <button
      aria-label="Back to top"
      className={`fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 grid size-11 place-items-center rounded-full border border-mythri-blue bg-mythri-background text-mythri-gold shadow-lg shadow-black/50 transition duration-200 hover:-translate-y-0.5 hover:border-mythri-gold hover:bg-mythri-blue hover:text-white motion-reduce:transform-none motion-reduce:transition-none sm:right-[max(1.5rem,env(safe-area-inset-right))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:size-12 ${visible ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'}`}
      onClick={scrollToTop}
      type="button"
    >
      <ArrowUp aria-hidden="true" className="size-5" />
    </button>
  )
}
