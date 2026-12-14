import logo from '../assets/logo.png'
import { container } from './sectionStyles'
import { m, useReducedMotion } from 'framer-motion'

const footerGroups = [
  {
    title: 'Explore',
    links: [['Services', '/#services'], ['About Mythri', '/#about'], ['Blog', '/#blog'], ['Contact', '/#contact']],
  },
  {
    title: 'Company',
    links: [['Company information', '/#company'], ['Investor relations', '/#investors'], ['Corporate governance', '/#governance'], ['Careers', '/#company-careers']],
  },
  {
    title: 'Help Center',
    links: [['FAQs', '/#faq'], ['Privacy policy', '/#policies-privacy'], ['Refund policy', '/#policies-refunds'], ['Terms and conditions', '/#policies-terms'], ['Disclaimer', '/#policies-disclaimer']],
  },
  {
    title: 'Services',
    links: [
      ['Utility bill payments', '/#service-prime-utility-bills'],
      ['Education fee payments', '/#service-prime-education-fees'],
      ['Domestic money transfer', '/#service-business-dmt'],
      ['Micro ATM', '/#service-business-micro-atm'],
      ['Aadhaar-enabled payments', '/#service-business-aeps'],
    ],
  },
]

const socialIcons = [
  { name: 'Facebook', path: 'M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5H17V4a17 17 0 0 0-2.3-.2C12.4 3.8 11 5.2 11 7.7V10H8.5v3H11v8z' },
  { name: 'Instagram', path: 'M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Zm0 1.7a2.8 2.8 0 0 0-2.8 2.8v9a2.8 2.8 0 0 0 2.8 2.8h9a2.8 2.8 0 0 0 2.8-2.8v-9a2.8 2.8 0 0 0-2.8-2.8Zm4.5 2.7a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2Zm0 1.7a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8Zm4.8-3a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z' },
  { name: 'LinkedIn', path: 'M6.1 8.1a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM4.5 9.5h3.2v10H4.5Zm5.3 0h3.1v1.4h.1a3.4 3.4 0 0 1 3.1-1.7c3.3 0 3.9 2 3.9 4.6v5.7h-3.2v-5c0-1.2 0-2.6-1.7-2.6s-2.1 1.3-2.1 2.5v5.1H9.8Z' },
  { name: 'YouTube', path: 'M21.5 7.8a2.4 2.4 0 0 0-1.7-1.7C18.3 5.7 12 5.7 12 5.7s-6.3 0-7.8.4a2.4 2.4 0 0 0-1.7 1.7A25 25 0 0 0 2 12a25 25 0 0 0 .5 4.2 2.4 2.4 0 0 0 1.7 1.7c1.5.4 7.8.4 7.8.4s6.3 0 7.8-.4a2.4 2.4 0 0 0 1.7-1.7A25 25 0 0 0 22 12a25 25 0 0 0-.5-4.2ZM10 9l5.2 3L10 15z' },
  { name: 'X', path: 'M17.3 4H20l-5.9 6.8L21 20h-5.4l-4.2-5.5L6.6 20H4l6.2-7.2L3.6 4h5.5l3.8 5zm-.9 14.5h1.5L8.3 5.5H6.7z' },
]

const linkClass = 'inline-block rounded text-sm leading-6 text-mythri-gray transition-colors duration-200 hover:text-mythri-blue motion-reduce:transition-none'

export default function Footer() {
  const reducedMotion = useReducedMotion()

  return (
    <m.footer
      className="site-footer border-t border-slate-200 bg-[radial-gradient(ellipse_at_top_left,#eaf2fb_0%,#f8fafc_48%,#ffffff_82%)] text-slate-800"
      initial={reducedMotion ? false : 'hidden'}
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: { opacity: 1, y: 0, transition: { duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1], staggerChildren: reducedMotion ? 0 : 0.1 } },
      }}
      viewport={{ once: true, amount: 0.08 }}
      whileInView={reducedMotion ? undefined : 'visible'}
    >
      <div className={container}>
        <m.div
          className="grid gap-x-10 gap-y-9 pt-12 pb-10 lg:grid-cols-[minmax(12rem,1fr)_3fr] lg:gap-12 lg:pt-16 lg:pb-14"
          variants={{
            hidden: { opacity: 1 },
            visible: { opacity: 1, transition: { staggerChildren: 0.075, delayChildren: 0.12 } },
          }}
        >
          <m.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: 'easeOut' } } }}>
            <a className="inline-flex rounded-xl bg-[#f6f7fb] px-3 py-2" href="/#home">
              <img alt="Mythri DigiTech Solutions Private Limited" className="h-auto w-22" height={585} src={logo} width={859} />
            </a>
            <p className="mt-4 max-w-[28ch] text-sm leading-6 text-mythri-gray">Explore everyday digital banking and payment services.</p>
            <ul aria-label="Social media platforms" className="mt-5 flex flex-wrap gap-2">
              {socialIcons.map(({ name, path }) => (
                <li key={name}>
                  <span
                    aria-label={name}
                    className="grid size-9 place-items-center rounded-full border border-slate-200 bg-white text-mythri-gray transition duration-200 hover:-translate-y-0.5 hover:border-mythri-gold/50 hover:bg-mythri-gold/10 hover:text-mythri-blue motion-reduce:transform-none motion-reduce:transition-none"
                    role="img"
                    title={name}
                  >
                    <svg aria-hidden="true" className="size-[1.05rem]" fill="currentColor" fillRule="evenodd" viewBox="0 0 24 24">
                      <path d={path} />
                    </svg>
                  </span>
                </li>
              ))}
            </ul>
          </m.div>

          <m.div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 sm:gap-x-6" variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: 'easeOut' } } }}>
            {footerGroups.map(({ title, links }) => (
              <nav aria-label={title} className="min-w-0" key={title}>
                <h2 className="mb-3 text-[0.7rem] font-semibold tracking-[0.12em] text-mythri-gold uppercase sm:mb-4">{title}</h2>
                <ul className="space-y-2">
                  {links.map(([label, href]) => (
                    <li key={href}><a className={linkClass} href={href}>{label}</a></li>
                  ))}
                </ul>
              </nav>
            ))}
          </m.div>
        </m.div>

        <m.div className="site-footer__legal grid items-center gap-x-6 gap-y-3 border-t border-mythri-gold py-5 text-sm text-mythri-gray md:grid-cols-3" variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: reducedMotion ? 0 : 0.4 } } }}>
          <p>© {new Date().getFullYear()} Mythri DigiTech Solutions Private Limited</p>
          <p className="text-center">
            Designed by{' '}
            <a className="rounded font-medium text-slate-800 transition-colors duration-200 hover:text-mythri-blue motion-reduce:transition-none" href="https://sunseaz.com" rel="noopener noreferrer" target="_blank">
              sunseaz.com
            </a>
          </p>
        </m.div>
      </div>
    </m.footer>
  )
}
