import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { AnimatePresence, m, useReducedMotion, type Variants } from 'framer-motion'
import { gsap } from 'gsap'
import { Reveal } from '../../components/SectionLayout'
import { container, headingClass, sectionSpace } from '../../components/sectionStyles'
import utilityPayment from '../../assets/service-cards/utility-payment.jpg'
import educationStudent from '../../assets/service-cards/education-student.jpg'
import personalTravel from '../../assets/service-cards/personal-travel.jpg'
import familyFinance from '../../assets/service-cards/family-finance.jpg'
import taxPaperwork from '../../assets/service-cards/tax-paperwork.jpg'
import moneyTransfer from '../../assets/service-cards/money-transfer.jpg'
import cardReader from '../../assets/service-cards/card-reader.jpg'
import mobileCommerceMan from '../../assets/service-cards/mobile-commerce-man.jpg'
import fastagToll from '../../assets/service-cards/fastag-toll.jpg'
import healthInsurance from '../../assets/service-cards/health-insurance.jpg'
import municipalHall from '../../assets/service-cards/municipal-hall.jpg'
import merchantPayment from '../../assets/service-cards/merchant-payment.jpg'
import paymentTerminal from '../../assets/service-cards/payment-terminal.jpg'
import boardingPass from '../../assets/service-cards/boarding-pass.jpg'
import flightGate from '../../assets/service-cards/flight-gate.jpg'
import identityDocument from '../../assets/service-cards/identity-document.jpg'
import { serviceGroups } from '../../data/services'
import { serviceTopics, topicId } from '../../data/navigation'
import type { ServiceGroupKey } from '../../types/services'
import '../../css/ServicesSection.css'

const groups: ServiceGroupKey[] = ['primeCustomer', 'businesses']
const artwork: Record<string, string> = {
  'prime-utility-bills': utilityPayment,
  'prime-education-fees': educationStudent,
  'prime-travel': personalTravel,
  'prime-loans': familyFinance,
  'prime-insurance': healthInsurance,
  'prime-wealth': taxPaperwork,
  'prime-fastag': fastagToll,
  'prime-municipal-tax': municipalHall,
  'business-dmt': moneyTransfer,
  'business-micro-atm': cardReader,
  'business-aeps': paymentTerminal,
  'business-travel': flightGate,
  'business-insurance': identityDocument,
  'business-utility-bills': merchantPayment,
  'business-credit-card': mobileCommerceMan,
  'business-pan': boardingPass,
}

const serviceFeatures: Record<string, string[]> = {
  'prime-utility-bills': ['Electricity', 'Water', 'Gas', 'Mobile recharge'],
  'prime-education-fees': ['Admission fees', 'Tuition fees', 'Transport fees', 'Uniform fees'],
  'prime-travel': ['Flight booking', 'Bus tickets', 'Hotel booking', 'Travel packages'],
  'prime-loans': ['Personal loans', 'Business loans', 'MSME financing', 'Gold loans'],
  'prime-insurance': ['Life insurance', 'Health insurance', 'Motor insurance', 'Travel insurance'],
  'prime-wealth': ['Equity', 'Mutual funds', 'Exchange-traded funds', 'Systematic investment plans'],
  'prime-fastag': ['New FASTag', 'FASTag recharge', 'Toll payments', 'Toll transaction history'],
  'prime-municipal-tax': ['Local tax bills', 'Property tax dues', 'Property assessment lookup', 'Municipal payments'],
  'business-dmt': ['Domestic remittances', 'Assisted money transfers', 'Beneficiary registration', 'Remittance status'],
  'business-micro-atm': ['Cash withdrawal', 'Balance enquiry', 'Mini statement', 'Transaction receipt'],
  'business-aeps': ['Cash withdrawal', 'Cash deposit', 'Balance enquiry', 'Mini statement'],
  'business-travel': ['Flight booking', 'Bus tickets', 'Hotel booking', 'Travel packages'],
  'business-insurance': ['Life insurance', 'Health insurance', 'Motor insurance', 'Travel insurance'],
  'business-utility-bills': ['Electricity bills', 'Water bills', 'FASTag payments', 'Mobile recharge'],
  'business-credit-card': ['Credit card dues', 'Payment reference', 'Statement balance', 'Minimum due'],
  'business-pan': ['PAN application', 'PAN updates', 'Document checklist', 'Correction guidance'],
}

function ScrollRevealText({
  text,
  reducedMotion,
  direction = 'up',
  delay = 0.08,
}: {
  text: string
  reducedMotion: boolean
  direction?: 'up' | 'down'
  delay?: number
}) {
  if (reducedMotion) return <>{text}</>

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { delayChildren: delay, staggerChildren: 0.04 } },
  }
  const wordVariants: Variants = {
    hidden: { backgroundSize: '0% 100%' },
    visible: {
      backgroundSize: ['0% 100%', '100% 100%', '0% 100%'],
      transition: {
        backgroundSize: { duration: 0.48, ease: 'easeOut' },
        staggerChildren: 0.012,
      },
    },
  }
  const characterVariants: Variants = {
    hidden: { opacity: 0, y: direction === 'up' ? 8 : -7 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.2, ease: 'easeOut' } },
  }

  return (
    <m.span
      aria-label={text}
      className="services-showcase__text-reveal"
      initial="hidden"
      role="text"
      variants={containerVariants}
      viewport={{ once: true, amount: 0.65 }}
      whileInView="visible"
    >
      {text.split(/(\s+)/).map((token, tokenIndex) => {
        if (/^\s+$/.test(token)) return token
        return (
          <m.span
            aria-hidden="true"
            className="services-showcase__reveal-word"
            key={`${token}-${tokenIndex}`}
            variants={wordVariants}
          >
            {Array.from(token).map((character, characterIndex) => (
              <m.span
                aria-hidden="true"
                key={`${character}-${characterIndex}`}
                variants={characterVariants}
              >
                {character}
              </m.span>
            ))}
          </m.span>
        )
      })}
    </m.span>
  )
}

function ServicesIntroText({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="mx-auto max-w-[760px] text-center">
      <h2 className={headingClass}>
        <ScrollRevealText reducedMotion={reducedMotion} text="Everyday services for" />{' '}
        <span className="gradient-title block">
          <ScrollRevealText reducedMotion={reducedMotion} text="digital finance" />
        </span>
      </h2>
      <p className="mx-auto mt-4 max-w-[53ch] text-pretty text-base leading-7 text-mythri-gray">
        <ScrollRevealText
          delay={0.28}
          direction="down"
          reducedMotion={reducedMotion}
          text="Explore payment, banking, travel, insurance, and finance categories for individuals and local businesses."
        />
      </p>
    </div>
  )
}

function linkedAudience(): ServiceGroupKey | undefined {
  const hash = window.location.hash
  if (hash.startsWith('#service-business-')) return 'businesses'
  if (hash.startsWith('#service-prime-')) return 'primeCustomer'
}

function linkedFeatureServiceId(): string | null {
  return window.location.hash.slice(1).match(/^service-(.+?)--/)?.[1] ?? null
}

export default function ServicesSection() {
  const [active, setActive] = useState<ServiceGroupKey>(() => linkedAudience() ?? 'primeCustomer')
  const [activeFeatureId, setActiveFeatureId] = useState<string | null>(() => linkedFeatureServiceId())
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const reducedMotion = useReducedMotion()
  const mediaRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const featureRefs = useRef<Record<string, HTMLUListElement | null>>({})
  const overviewButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const focusAfterSwitch = useRef<{ id: string; panel: 'features' | 'overview' } | null>(null)

  useEffect(() => {
    const media = serviceGroups[active].services
      .map(({ id }) => mediaRefs.current[id])
      .filter((node): node is HTMLDivElement => Boolean(node))
    if (reducedMotion || !media.length) return

    const effects = media.map((element) => {
      const image = element.querySelector('img')
      if (!image) return null
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        gsap.to(image, { scale: 1, clipPath: 'inset(0% 0% 0% 0% round 0.95rem)', duration: 1.05, ease: 'power3.out' })
        observer.disconnect()
      }, { threshold: 0.15 })
      const context = gsap.context(() => {
        gsap.set(image, { scale: 1.1, clipPath: 'inset(5% 4% 0 4% round 0.95rem)' })
        observer.observe(element)
      }, element)
      return { context, observer }
    })
    return () => effects.forEach((effect) => { effect?.observer.disconnect(); effect?.context.revert() })
  }, [active, reducedMotion])

  useEffect(() => {
    if (!activeFeatureId || reducedMotion) return
    const list = featureRefs.current[activeFeatureId]
    if (!list) return
    const context = gsap.context(() => {
      gsap.fromTo(list.querySelectorAll('a'), { y: 14, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.3,
        stagger: 0.18,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }, list)
    return () => context.revert()
  }, [activeFeatureId, reducedMotion])

  useEffect(() => {
    const request = focusAfterSwitch.current
    if (!request) return
    if (request.panel === 'features' && activeFeatureId !== request.id) return
    if (request.panel === 'overview' && activeFeatureId !== null) return
    requestAnimationFrame(() => {
      const target = request.panel === 'features'
        ? featureRefs.current[request.id]?.querySelector('a')
        : overviewButtonRefs.current[request.id]
      target?.focus()
    })
    focusAfterSwitch.current = null
  }, [activeFeatureId])

  useEffect(() => {
    function switchAudience() {
      const group = linkedAudience()
      if (group) setActive(group)
      const featureServiceId = linkedFeatureServiceId()
      setActiveFeatureId(featureServiceId)
      if (featureServiceId) {
        requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'auto' }))
      }
    }

    window.addEventListener('hashchange', switchAudience)
    return () => window.removeEventListener('hashchange', switchAudience)
  }, [])

  useEffect(() => {
    if (linkedAudience() !== active) return
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'auto' })
  }, [active])

  return (
    <section id="services" className="ambient-navy services-showcase">
      <div className={`${container} ${sectionSpace}`}>
        <Reveal className="services-showcase__intro mb-8 flex flex-col items-center gap-5 sm:mb-10">
          <ServicesIntroText reducedMotion={Boolean(reducedMotion)} />
          <div aria-label="Service audience" role="tablist" className="services-showcase__tabs inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
            {groups.map((key, index) => (
              <button
                aria-controls={`services-${key}`}
                aria-selected={active === key}
                className={`services-showcase__tab rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5 ${active === key ? 'is-active' : ''}`}
                id={`tab-${key}`}
                key={key}
                onClick={() => setActive(key)}
                onKeyDown={(event) => {
                  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
                  event.preventDefault()
                  const next = event.key === 'Home' ? 0 : event.key === 'End' ? groups.length - 1 : 1 - index
                  setActive(groups[next])
                  tabs.current[next]?.focus()
                }}
                ref={(node) => { tabs.current[index] = node }}
                role="tab"
                tabIndex={active === key ? 0 : -1}
                type="button"
              >
                {serviceGroups[key].label}
              </button>
            ))}
          </div>
        </Reveal>

        {groups.map((key) => (
          <div aria-labelledby={`tab-${key}`} hidden={active !== key} id={`services-${key}`} key={key} role="tabpanel" tabIndex={0}>
            <div className="services-showcase__grid">
              {serviceGroups[key].services.map(({ id, title, summary, icon: Icon }, index) => {
                const features = serviceFeatures[id] ?? serviceTopics[id] ?? []
                const featuresVisible = activeFeatureId === id
                const animateImage = (scale: number) => {
                  if (reducedMotion) return
                  const image = mediaRefs.current[id]?.querySelector('img')
                  if (image) gsap.to(image, { scale, duration: 0.65, ease: 'power2.out', overwrite: 'auto' })
                }

                return (
                  <m.article
                    aria-label={title}
                    className="service-showcase__card"
                    id={`service-${id}`}
                    initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.94 }}
                    key={id}
                    onHoverStart={() => { animateImage(1.055); setActiveFeatureId(id) }}
                    onHoverEnd={(event) => {
                      animateImage(1)
                      const card = event.currentTarget as HTMLElement | null
                      const activeElement = document.activeElement as HTMLElement
                      const focusedFeature = activeElement.matches(':focus-visible') && card?.querySelector('.service-showcase__features')?.contains(activeElement)
                      if (!focusedFeature) setActiveFeatureId(null)
                    }}
                    transition={{ duration: reducedMotion ? 0 : 0.48, delay: reducedMotion ? 0 : index * 0.045, ease: [0.22, 1, 0.36, 1] }}
                    viewport={{ once: true, amount: 0.1 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={reducedMotion ? undefined : { y: -7, scale: 1.012, transition: { duration: 0.24 } }}
                    whileTap={reducedMotion ? undefined : { scale: 0.992 }}
                  >
                    <div className="service-showcase__frame">
                      <div className="service-showcase__media" ref={(node) => { mediaRefs.current[id] = node }}>
                        <img alt="" className="service-showcase__image" decoding="async" loading="lazy" src={artwork[id]} />
                        <span className="service-showcase__image-shade" />
                        <span className="service-showcase__image-label">{String(index + 1).padStart(2, '0')} <i /> {serviceGroups[key].label}</span>
                        <span aria-hidden="true" className="service-showcase__image-mark"><ArrowUpRight /></span>
                      </div>
                      <div className="service-showcase__content">
                        <AnimatePresence initial={false} mode="sync">
                          {featuresVisible ? (
                            <m.div
                              aria-hidden={!featuresVisible}
                              className="service-showcase__feature-panel"
                              key="features"
                              initial={reducedMotion ? false : { opacity: 0, x: 12 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={reducedMotion ? undefined : { opacity: 0, x: -10 }}
                              onBlurCapture={(event) => {
                                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setActiveFeatureId(null)
                              }}
                              transition={{ duration: reducedMotion ? 0 : 0.22, ease: 'easeOut' }}
                            >
                              <span className="service-showcase__feature-label">SERVICE FEATURES</span>
                              <ul aria-label={`${title} features`} className="service-showcase__features" ref={(node) => { featureRefs.current[id] = node }}>
                                {features.map((feature) => (
                                  <li key={feature}>
                                    <a href={`#service-${id}--${topicId(feature)}`} id={`service-${id}--${topicId(feature)}`} tabIndex={featuresVisible ? 0 : -1}><span aria-hidden="true" />{feature}</a>
                                  </li>
                                ))}
                              </ul>
                              <button
                                aria-label={`Back to ${title} overview`}
                                className="service-showcase__action service-showcase__action--back"
                                disabled={!featuresVisible}
                                onClick={(event) => {
                                  if (event.currentTarget.matches(':focus-visible')) focusAfterSwitch.current = { id, panel: 'overview' }
                                  setActiveFeatureId(null)
                                }}
                                type="button"
                              >
                                <ArrowUpRight aria-hidden="true" className="-rotate-45 size-4" /><span>Back to overview</span>
                              </button>
                            </m.div>
                          ) : (
                            <m.div
                              aria-hidden={featuresVisible}
                              className="service-showcase__overview"
                              key="overview"
                              initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={reducedMotion ? undefined : { opacity: 0, x: 10 }}
                              transition={{ duration: reducedMotion ? 0 : 0.22, ease: 'easeOut' }}
                            >
                              <span className="service-showcase__eyebrow"><Icon aria-hidden="true" className="size-4" /> <span>MYTHRI DIGITECH</span></span>
                              <h3 className="service-showcase__title">
                                <ScrollRevealText reducedMotion={Boolean(reducedMotion)} text={title} />
                              </h3>
                              <p className="service-showcase__summary">
                                <ScrollRevealText delay={0.25} direction="down" reducedMotion={Boolean(reducedMotion)} text={summary} />
                              </p>
                              <button
                                aria-expanded={false}
                                className="service-showcase__action"
                                disabled={featuresVisible}
                                onClick={(event) => {
                                  if (event.currentTarget.matches(':focus-visible')) focusAfterSwitch.current = { id, panel: 'features' }
                                  setActiveFeatureId(id)
                                }}
                                ref={(node) => { overviewButtonRefs.current[id] = node }}
                                type="button"
                              >
                                <span>Explore features</span><ArrowUpRight aria-hidden="true" className="size-4" />
                              </button>
                            </m.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </m.article>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
