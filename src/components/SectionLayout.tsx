import type { ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'
import { m, useReducedMotion } from 'framer-motion'
import { headingClass, primaryButton } from './sectionStyles'

export function SectionHeading({ label, title, accent, description, align = 'center' }: {
  label?: string
  title: string
  accent?: string
  description?: string
  align?: 'center' | 'left'
}) {
  return (
    <div className={`max-w-[760px] ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {label && <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-mythri-blue/20 bg-blue-50 px-3.5 py-1.5 text-xs font-medium text-mythri-link"><span aria-hidden="true" className="size-1.5 rounded-full bg-mythri-gold" />{label}</p>}
      <h2 className={headingClass}>{title}{accent && <> <span className={`gradient-title ${align === "center" ? "block" : ""}`}>{accent}</span></>}</h2>
      {description && <p className={`mt-4 max-w-[53ch] text-pretty text-base leading-7 text-mythri-gray ${align === 'center' ? 'mx-auto' : ''}`}>{description}</p>}
    </div>
  )
}

export function OrbitRings() {
  return <div aria-hidden="true" className="orbit-rings"><span /><span /><span /></div>
}

export function ActionLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className={`${primaryButton} group pl-1.5`} href={href}>
      <span className="grid size-8 place-items-center rounded-full bg-white text-black transition group-hover:bg-mythri-gold">
        <ChevronRight aria-hidden="true" className="size-4" />
      </span>
      {children}
    </a>
  )
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reducedMotion = useReducedMotion()
  return (
    <m.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0.35, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  )
}


