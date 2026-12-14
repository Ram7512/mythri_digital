import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import mythriLogo from '../assets/logo.png'
import { navigationItems } from '../data/navigation'
import type { NavigationItem } from '../data/navigation'

const itemClass = 'header-nav-item relative flex min-h-11 w-full items-center justify-between gap-1.5 rounded-lg px-3 text-[15px] font-medium whitespace-nowrap text-slate-700 transition-colors hover:text-mythri-gold focus-visible:outline-offset-1 active:bg-slate-100 active:text-slate-900 motion-reduce:transition-none min-[1120px]:w-auto min-[1120px]:justify-center min-[1120px]:px-1 min-[1120px]:text-sm min-[1280px]:px-1.5 min-[1280px]:text-[15px]'

type MenuItemProps = {
  item: NavigationItem
  path: number[]
  openPath: number[]
  onToggle: (path: number[]) => void
}

function MenuItem({ item, path, openPath, onToggle }: MenuItemProps) {
  const nested = path.length > 1
  const expanded = path.every((index, depth) => openPath[depth] === index)
  const panelId = `nav-menu-${path.join('-')}`
  const className = nested
    ? 'flex min-h-10 w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-[15px] leading-snug text-slate-700 transition-colors hover:bg-slate-100 hover:text-mythri-gold active:bg-slate-200 motion-reduce:transition-none min-[1120px]:text-sm min-[1280px]:text-[15px]'
    : itemClass

  return (
    <li className="relative min-w-0">
      {item.children ? (
        <>
          <button
            aria-controls={panelId}
            aria-expanded={expanded}
            className={`${className} ${expanded ? 'text-slate-900' : ''}`}
            id={`${panelId}-trigger`}
            onClick={() => onToggle(path)}
            type="button"
          >
            {item.label}
            <ChevronDown aria-hidden="true" className={`size-3.5 shrink-0 opacity-75 transition-transform duration-200 motion-reduce:transition-none ${expanded ? 'rotate-180' : ''}`} />
          </button>
          <ul
            aria-labelledby={`${panelId}-trigger`}
            aria-hidden={!expanded}
            className={`header-dropdown grid list-none ${expanded ? 'is-open' : ''} ${nested ? 'is-nested' : ''} ${nested
              ? 'ml-3 border-l border-white/12 pl-1.5'
              : `mt-1 gap-0.5 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10 min-[1120px]:absolute min-[1120px]:top-full min-[1120px]:max-h-[calc(100dvh-7rem)] min-[1120px]:w-72 min-[1120px]:overscroll-contain ${path[0] >= 6 ? 'right-0' : 'left-0'}`}`}
            inert={!expanded}
            id={panelId}
          >
            {item.children.map((child, index) => (
              <MenuItem item={child} key={child.label} onToggle={onToggle} openPath={openPath} path={[...path, index]} />
            ))}
          </ul>
        </>
      ) : (
        <button aria-disabled="true" className={className} tabIndex={-1} type="button">{item.label}</button>
      )}
    </li>
  )
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openPath, setOpenPath] = useState<number[]>([])
  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const mobileToggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const updateScrollState = () => {
      const next = window.scrollY > 8
      setIsScrolled((current) => current === next ? current : next)
    }
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  function closeNavigation() {
    setMobileOpen(false)
    setOpenPath([])
  }

  function togglePath(path: number[]) {
    setOpenPath((current) =>
      path.every((index, depth) => current[depth] === index) ? path.slice(0, -1) : path,
    )
  }

  useEffect(() => {
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        closeNavigation()
      }
    }

    document.addEventListener('pointerdown', dismissOutside)
    return () => document.removeEventListener('pointerdown', dismissOutside)
  }, [])

  return (
    <header
      className={`site-header text-slate-900${isScrolled ? ' is-scrolled' : ''}`}
      id="home"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeNavigation()
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || (!mobileOpen && !openPath.length)) return
        event.preventDefault()

        if (openPath.length) {
          document.getElementById(`nav-menu-${openPath.join('-')}-trigger`)?.focus({ preventScroll: true })
          setOpenPath(openPath.slice(0, -1))
        } else {
          setMobileOpen(false)
          mobileToggle.current?.focus({ preventScroll: true })
        }
      }}
      ref={headerRef}
    >
      <div className={`mx-auto flex min-h-[76px] max-w-[1600px] items-center gap-2.5 px-4 py-3 sm:px-6 min-[1120px]:min-h-[88px] min-[1120px]:gap-4 min-[1440px]:gap-7 min-[1440px]:px-8`}>
        <div className="shrink-0 rounded-lg bg-[#f6f7fb] px-2 py-1">
          <img alt="Mythri DigiTech Solutions Private Limited" className="block h-auto w-[74px] sm:w-[84px]" height={585} src={mythriLogo} width={859} />
        </div>

        <button
          aria-controls="primary-navigation"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          className={`ml-auto grid size-10 shrink-0 place-items-center rounded-xl border border-slate-300 bg-slate-100 transition-colors hover:bg-slate-200 min-[1120px]:hidden`}
          onClick={() => { setMobileOpen(!mobileOpen); setOpenPath([]) }}
          ref={mobileToggle}
          type="button"
        >
          {mobileOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>

        <nav
          aria-label="Main navigation"
          className={`absolute inset-x-0 top-full max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white shadow-xl shadow-slate-900/10 ${mobileOpen ? 'block' : 'hidden'} min-[1120px]:static min-[1120px]:block min-[1120px]:max-h-none min-[1120px]:min-w-0 min-[1120px]:flex-1 min-[1120px]:overflow-visible min-[1120px]:border-0 min-[1120px]:bg-transparent min-[1120px]:shadow-none`}
          id="primary-navigation"
        >
          <ul className={`grid list-none gap-0.5 px-3 py-3 sm:px-5 min-[1120px]:flex min-[1120px]:items-center min-[1120px]:justify-center min-[1120px]:gap-0.5 min-[1120px]:p-0 min-[1280px]:gap-1.5 min-[1440px]:gap-3`}>
            {navigationItems.map((item, index) => (
              <MenuItem item={item} key={item.label} onToggle={togglePath} openPath={openPath} path={[index]} />
            ))}
          </ul>
        </nav>

        <button
          aria-disabled="true"
          className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#bd8313] bg-[#f4c64c] px-3.5 text-sm font-bold text-[#1c1b16] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#9f6908] hover:bg-[#e5ad2c] hover:shadow-md active:translate-y-0 active:brightness-95 motion-reduce:transform-none motion-reduce:transition-none sm:min-h-11 sm:px-5"
          tabIndex={-1}
          type="button"
        >
          Login <ArrowUpRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </header>
  )
}





