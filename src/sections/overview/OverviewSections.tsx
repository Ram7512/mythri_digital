import { ArrowRight, Check, ClipboardCheck, CreditCard, Landmark, Store, WalletCards, Wifi } from 'lucide-react'
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import appImage from '../../assets/visual-mobile-banking.jpg'
import merchantImage from '../../assets/visual-merchant-terminal.jpg'
import reachImage from '../../assets/reach-banking-banner.jpg'
import reachWideImage from '../../assets/reach-banking-wide.jpg'
import transferImage from '../../assets/visual-domestic-transfer.jpg'
import { ActionLink, Reveal, SectionHeading } from '../../components/SectionLayout'
import { container, surfaceCard, sectionSpace } from '../../components/sectionStyles'
import '../../css/GuideSection.css'

const milestones = [
  ['Local access', 'Neighborhood service points can reduce the distance people need to travel for everyday financial tasks.'],
  ['Assisted banking', 'Merchant-operated devices can help customers access supported cash and account services.'],
  ['Everyday services', 'Digital channels can bring payments, travel, insurance, and finance into one place.'],
]

const guideSteps = [
  { title: 'Find a service', body: 'Browse the categories for individuals or businesses and check which option fits your needs.', icon: Store },
  { title: 'Review the details', body: 'Confirm the provider, information required, fees, and any limits before going ahead.', icon: CreditCard },
  { title: 'Keep the reference', body: 'Save the receipt or reference and use it to check the status or follow up with the provider.', icon: ClipboardCheck },
]

function JourneyCard({ title, copy, index, progress }: {
  title: string
  copy: string
  index: number
  progress: MotionValue<number>
}) {
  const reducedMotion = useReducedMotion()
  const relativePosition = (value: number) => ((index - value + 4.5) % 3) - 1.5
  const distance = useTransform(progress, (value) => Math.abs(relativePosition(value)))
  const activeAmount = useTransform(distance, (value) => Math.max(0, 1 - value))
  const x = useTransform(progress, (value) => `${relativePosition(value) * 76}%`)
  const y = useTransform(activeAmount, (value) => (1 - value) * 16)
  const scale = useTransform(activeAmount, (value) => 0.9 + value * 0.18)
  const opacity = useTransform(distance, (value) => {
    const sideVisibility = Math.max(0, Math.min(1, (1.5 - value) / 0.5))
    const active = Math.max(0, 1 - value)
    return sideVisibility * (0.28 + active * 0.72)
  })
  const contentOpacity = useTransform(progress, (value) => Number(Math.round(value) === index))
  const borderColor = useTransform(progress, (value) =>
    Math.round(value) % 3 === index ? '#f0aa2f' : '#75bfff66',
  )
  const zIndex = useTransform(distance, (value) => Math.round(10 - value))

  return (
    <m.li
      aria-label={`Journey milestone ${index + 1}: ${title}`}
      className="journey-card-motion absolute left-1/2 top-1/2 h-[220px] w-[min(76vw,22rem)] -translate-x-1/2 -translate-y-1/2 sm:h-[250px] sm:w-[min(90vw,420px)]"
      style={{
        x,
        y: reducedMotion ? 0 : y,
        scale: reducedMotion ? 1 : scale,
        opacity,
        zIndex,
      }}
    >
      <m.div className="journey-atm-card h-full w-full overflow-hidden rounded-[1.4rem] border-2 border-[#75bfff66] p-3.5 text-left shadow-[0_24px_70px_#0009] sm:p-6" style={{ borderColor }}>
        <m.div className="flex h-full flex-col" style={{ opacity: contentOpacity }}>
          <div className="flex items-start justify-between gap-3">
            <span aria-hidden="true" className="journey-card-chip"><span /></span>
            <span className="text-right text-[0.6rem] font-semibold tracking-[0.18em] text-white/55">MYTHRI<br />DIGITAL ACCESS</span>
          </div>
          <div className="mt-3 sm:mt-4">
            <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-mythri-link">0{index + 1} / OUR JOURNEY</p>
            <h3 className="mt-2 text-lg font-semibold tracking-tight text-white sm:text-2xl">{title}</h3>
            <p className="mt-2 text-xs leading-4 text-white/70 sm:text-sm sm:leading-5">{copy}</p>
          </div>
          <div className="mt-auto flex items-center justify-between pt-2 sm:pt-3">
            <span className="text-[0.6rem] font-medium tracking-[0.2em] text-white/45">MYTHRI • ACCESS FOR ALL</span>
            <span aria-hidden="true" className="flex -space-x-2">
              <span className="size-5 rounded-full bg-mythri-gold/90" />
              <span className="size-5 rounded-full border border-white/35 bg-mythri-blue/90" />
            </span>
          </div>
        </m.div>
      </m.div>
    </m.li>
  )
}

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const journeyProgress = useTransform(scrollYProgress, (value) => Math.max(0, Math.min(2, value * 3 - 0.5)))

  return (
    <section className="ambient-indigo journey-story min-h-[300svh]" id="journey" ref={sectionRef}>
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div className={`${container} journey-sticky-content w-full py-2 sm:py-8`}>
          <Reveal className="journey-section-heading mb-2 sm:mb-8"><SectionHeading title="Our journey toward" accent="local access" description="Neighborhood merchants and digital tools help make essential financial services easier to reach." /></Reveal>
          <ol aria-label="Our journey milestones" className="journey-card-stage relative mx-auto h-[250px] max-w-[1080px] list-none sm:h-[300px]">
            {milestones.map(([title, copy], index) => (
              <JourneyCard copy={copy} index={index} key={title} progress={journeyProgress} title={title} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function AppSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section className={`${container} ${sectionSpace}`} id="app">
      <Reveal className="mb-8"><SectionHeading title="Explore a simpler" accent="digital experience" description="See how a single digital experience can organize bill payments, transfers, and other essentials for individuals and businesses." /></Reveal>
      <m.figure
        className="lit-panel relative mx-auto grid max-w-[1090px] overflow-hidden rounded-[1.3rem] border border-[#f0aa2f70] md:grid-cols-[0.8fr_1.2fr]"
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.3 }}
        whileHover={reducedMotion ? undefined : { y: -4, borderColor: '#f0aa2f' }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <div className="self-center p-6 sm:p-9">
          <p className="text-sm font-medium text-mythri-link">Illustrative app concept</p>
          <h3 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">Everyday finance in one place</h3>
          <p className="mt-3 mb-6 text-sm leading-6 text-mythri-gray">Browse services by need and keep payment details and references together.</p>
          <ActionLink href="#guide">See how it works</ActionLink>
        </div>
        <img alt="Abstract banking interface with layered mobile screens" className="aspect-[16/10] h-full max-h-[400px] w-full object-cover" loading="lazy" src={appImage} />
      </m.figure>
    </section>
  )
}

export function GuideSection() {
  const viewport = useRef<HTMLDivElement>(null)
  const [centeredCard, setCenteredCard] = useState<number>()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const frame = viewport.current
    if (!frame || reducedMotion) return

    const cards = Array.from(frame.querySelectorAll('li'))
    let timer: number | undefined
    let lastCentered: number | undefined

    function updateCenter() {
      if (!frame) return
      const bounds = frame.getBoundingClientRect()
      const center = bounds.left + bounds.width / 2
      let closest = 0
      let shortestDistance = Infinity

      cards.forEach((card, index) => {
        const cardBounds = card.getBoundingClientRect()
        const distance = Math.abs(cardBounds.left + cardBounds.width / 2 - center)
        if (distance < shortestDistance) {
          closest = index
          shortestDistance = distance
        }
      })

      if (closest !== lastCentered) {
        lastCentered = closest
        setCenteredCard(closest)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer)
      if (entry.isIntersecting) {
        updateCenter()
        timer = window.setInterval(updateCenter, 50)
      }
    })
    observer.observe(frame)

    return () => {
      observer.disconnect()
      window.clearInterval(timer)
    }
  }, [reducedMotion])

  return (
    <section className={`${container} ${sectionSpace}`} id="guide">
      <Reveal className="mb-10"><SectionHeading title="How to use" accent="digital services" /></Reveal>
      <div className="overflow-hidden" ref={viewport}>
        <div className="flex w-max motion-safe:animate-[guide-card-loop_30s_linear_infinite] md:w-[200%] motion-reduce:w-full">
          {[false, true].map((duplicate) => (
            <ol
              aria-hidden={duplicate || undefined}
              className={`grid shrink-0 grid-cols-[repeat(3,min(68vw,17rem))] gap-4 pr-4 md:w-1/2 md:grid-cols-3 motion-reduce:w-full motion-reduce:grid-cols-1 motion-reduce:pr-0 motion-reduce:md:grid-cols-3 ${duplicate ? 'motion-reduce:hidden' : ''}`}
              key={String(duplicate)}
            >
              {guideSteps.map(({ title, body, icon: Icon }, index) => (
                <li className={`${surfaceCard} p-4 transition-colors duration-300 motion-reduce:transition-none sm:p-5 md:p-7 ${!reducedMotion && centeredCard === index + (duplicate ? guideSteps.length : 0) ? 'border-mythri-blue!' : 'border-mythri-gold/60!'}`} key={title}>
                  <span className="mb-4 grid size-10 place-items-center rounded-full bg-mythri-blue/45 text-mythri-link sm:size-11 md:size-12"><Icon aria-hidden="true" className="size-5" /></span>
                  <h3 className="text-lg font-medium tracking-tight sm:text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-5 text-mythri-gray sm:mt-3 sm:leading-6">{body}</p>
                </li>
              ))}
            </ol>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ReachSection() {
  return (
    <section className={`${container} py-13 sm:py-19`} id="metrics">
      <div className="relative isolate flex items-center overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#101624]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-20 w-[76%] overflow-hidden md:w-[64%]">
          <img alt="" className="absolute inset-0 size-full scale-125 object-cover object-right opacity-60 blur-2xl" loading="lazy" src={reachWideImage} />
          <picture>
            <source media="(min-width: 768px)" srcSet={reachWideImage} />
            <img alt="" className="absolute inset-y-0 right-0 h-full w-auto max-w-full object-contain object-right [mask-image:linear-gradient(to_right,transparent,#000_18%)]" loading="lazy" src={reachImage} />
          </picture>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,#101624_24%,#101624f2_40%,#101624a6_64%,#1016241a_100%)] md:bg-[linear-gradient(90deg,#101624_36%,#101624e8_43%,#10162470_57%,#10162400_79%)]" />
        <div className="w-[76%] py-7 pl-5 sm:w-[66%] sm:py-10 sm:pl-9 md:w-[52%] lg:pl-13">
          <SectionHeading title="Reach and" accent="impact" align="left" description="Merchant reach, transaction figures, and reporting periods are pending verification." />
        </div>
      </div>
    </section>
  )
}

function AssistedBankingVisual() {
  return (
    <div aria-hidden="true" className="group/art relative isolate h-56 overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#090f1e] sm:h-68">
      <img alt="" className="absolute inset-0 size-full object-cover object-[50%_56%] opacity-90 transition-transform duration-700 motion-safe:group-hover/art:scale-105 motion-reduce:transition-none" loading="lazy" src={merchantImage} />
      <div className="absolute inset-0 bg-linear-to-t from-[#080d19] via-transparent to-black/25" />
      <div className="absolute top-4 left-4 grid size-10 place-items-center rounded-xl border border-mythri-link/30 bg-[#0a1326]/90 text-mythri-link sm:top-5 sm:left-5">
        <Store className="size-5" />
      </div>
      <div className="absolute right-4 bottom-4 flex items-center gap-3 sm:right-6 sm:bottom-5">
        <div className="relative grid size-9 place-items-center text-mythri-link">
          <m.span
            className="absolute inset-0 rounded-full border border-mythri-link/55"
            variants={{ hidden: { opacity: 0, scale: 0.65 }, visible: { opacity: [0, 0.85, 0], scale: [0.65, 1, 1.65], transition: { duration: 1.05, delay: 0.45, repeat: 1 } } }}
          />
          <Wifi className="size-5 rotate-90" />
        </div>
        <m.div variants={{ hidden: { x: 25, y: 9, opacity: 0 }, visible: { x: 0, y: 0, opacity: 1, transition: { duration: 0.75, delay: 0.2, ease: 'easeOut' } } }}>
          <div className="flex h-15 w-24 -rotate-6 flex-col justify-between rounded-xl border border-mythri-link/45 bg-linear-to-br from-[#203f66] to-[#111a2e] p-2.5 text-mythri-link shadow-[0_8px_24px_#0009] transition-transform duration-500 motion-safe:group-hover/art:-translate-x-2 motion-safe:group-hover/art:-translate-y-1 motion-safe:group-hover/art:rotate-0 motion-reduce:transition-none sm:h-17 sm:w-28">
            <CreditCard className="size-4" />
            <span className="h-1 w-9 rounded-full bg-mythri-link/40" />
          </div>
        </m.div>
      </div>
    </div>
  )
}

function DigitalTransactionsVisual() {
  return (
    <div aria-hidden="true" className="group/art relative isolate grid h-56 items-center overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#090f1e] px-3 sm:h-68 sm:px-6">
      <img alt="" className="absolute inset-0 -z-20 size-full object-cover opacity-35" loading="lazy" src={transferImage} />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,#13274666,transparent_64%),linear-gradient(0deg,#080d19,transparent)]" />
      <div className="mx-auto flex w-full max-w-96 items-center justify-center">
        <div className="grid w-[34%] shrink-0 gap-3 rounded-xl border border-mythri-link/35 bg-[#101b30] p-2.5 shadow-[0_10px_30px_#0008] transition-transform duration-500 motion-safe:group-hover/art:-translate-y-1.5 motion-reduce:transition-none sm:p-3.5">
          <WalletCards className="size-5 text-mythri-link sm:size-6" />
          <div className="grid gap-1.5"><span className="h-1 w-3/4 rounded-full bg-mythri-link/45" /><span className="h-1 w-1/2 rounded-full bg-white/15" /></div>
        </div>
        <div className="relative h-px min-w-9 flex-1 bg-linear-to-r from-mythri-link/60 to-mythri-gold/60">
          <ArrowRight className="absolute left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#12223d] text-mythri-link" />
          <m.span
            className="absolute top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mythri-gold shadow-[0_0_14px_#f0aa2f] motion-reduce:hidden"
            variants={{ hidden: { left: '0%', opacity: 0 }, visible: { left: ['0%', '100%'], opacity: [0, 1, 1, 0], transition: { duration: 1.2, delay: 0.4, ease: 'easeInOut' } } }}
          />
        </div>
        <div className="relative grid w-[34%] shrink-0 gap-3 rounded-xl border border-mythri-gold/35 bg-[#151d2b] p-2.5 shadow-[0_10px_30px_#0008] transition-transform duration-500 motion-safe:group-hover/art:translate-y-1.5 motion-reduce:transition-none sm:p-3.5">
          <Landmark className="size-5 text-mythri-gold sm:size-6" />
          <div className="grid gap-1.5"><span className="h-1 w-2/3 rounded-full bg-mythri-gold/45" /><span className="h-1 w-1/2 rounded-full bg-white/15" /></div>
          <m.span
            className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full border border-mythri-gold/60 bg-[#232016] text-mythri-gold transition-shadow group-hover/art:shadow-[0_0_16px_#f0aa2f50]"
            variants={{ hidden: { opacity: 0, scale: 0.7 }, visible: { opacity: 1, scale: [0.7, 1.1, 1], transition: { duration: 0.3, delay: 1.45 } } }}
          >
            <Check className="size-3.5" />
          </m.span>
        </div>
      </div>
    </div>
  )
}

const bankingCards = [
  {
    title: 'Assisted banking',
    description: 'Explore how a local service point can help with a banking or payment task.',
    Visual: AssistedBankingVisual,
  },
  {
    title: 'Digital transactions',
    description: 'Get familiar with payments, transfers, and checking transaction references.',
    Visual: DigitalTransactionsVisual,
  },
]

export function AboutSection() {
  const reducedMotion = useReducedMotion()
  const [selectedCard, setSelectedCard] = useState<string>()

  return (
    <section id="about">
      <div className={`${container} ${sectionSpace}`}>
        <Reveal className="mb-9 sm:mb-12"><SectionHeading title="Banking that fits into" accent="everyday life" description="Digital banking makes it possible to check an account, send money, or pay a bill through a digital channel or with help at a local service point." /></Reveal>
        <div className="mx-auto grid max-w-[1080px] gap-5 md:grid-cols-2 md:gap-7">
          {bankingCards.map(({ title, description, Visual }, index) => (
            <m.div
              className="min-w-0"
              initial={reducedMotion ? false : 'hidden'}
              key={title}
              variants={{
                hidden: { opacity: 0.35, y: 22 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.58, delay: index * 0.12, ease: 'easeOut', delayChildren: index * 0.12 } },
              }}
              viewport={{ once: true, amount: 0.25 }}
              whileInView={reducedMotion ? undefined : 'visible'}
            >
              <article
                aria-pressed={selectedCard === title}
                className={`h-full cursor-pointer rounded-[1.65rem] border bg-linear-to-br from-[#151e30] via-[#101624] to-[#0b0e16] p-3 shadow-[0_16px_40px_-24px_#000] transition-[border-color,box-shadow,translate] duration-300 hover:border-mythri-gold hover:shadow-[0_24px_48px_-24px_#005eb975] motion-safe:hover:-translate-y-1 motion-reduce:transition-none sm:p-4 ${selectedCard === title ? 'border-mythri-gold/60' : 'border-white/10'}`}
                onClick={() => setSelectedCard(title)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setSelectedCard(title)
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <Visual />
                <div className="px-3 pt-5 pb-4 sm:px-5 sm:pt-6 sm:pb-5">
                  <h3 className="text-2xl leading-tight font-medium tracking-tight sm:text-[1.7rem]">{title}</h3>
                  <p className="mt-2 max-w-[43ch] text-sm leading-6 text-mythri-gray sm:text-base sm:leading-7">{description}</p>
                </div>
              </article>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  )
}


