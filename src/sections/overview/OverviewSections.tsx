import { ArrowRight, ClipboardCheck, CreditCard, Play, Store, X } from 'lucide-react'
import { AnimatePresence, m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import atmCardThumbnail from '../../assets/video-thumbnails/atm-card.jpg'
import digitalBankingThumbnail from '../../assets/video-thumbnails/digital-banking.jpg'
import digitalPaymentsThumbnail from '../../assets/video-thumbnails/upi-payments.jpg'
import modernBankingThumbnail from '../../assets/video-thumbnails/modern-banking.jpg'
import secureTransactionsThumbnail from '../../assets/video-thumbnails/secure-transactions.jpg'
import merchantPhoto from '../../assets/merchant-assisted-payments.jpg'
import bankingPhoto from '../../assets/assisted-digital-banking.jpg'
import paymentGuidePhoto from '../../assets/digital-payments-guide.jpg'
import transferGuidePhoto from '../../assets/visual-domestic-transfer.jpg'
import financeGuidePhoto from '../../assets/visual-finance-guide.jpg'
import reachImage from '../../assets/reach-banking-banner.jpg'
import reachWideImage from '../../assets/reach-banking-wide.jpg'
import { SectionHeading } from '../../components/SectionLayout'
import { container, headingClass, sectionSpace } from '../../components/sectionStyles'
import '../../css/GuideSection.css'
import '../../css/JourneySection.css'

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

const guideVisualSets = [
  [merchantPhoto, bankingPhoto],
  [paymentGuidePhoto, transferGuidePhoto],
  [financeGuidePhoto, paymentGuidePhoto],
]

function ScrollSectionIntro({ title, accent, description, className = '' }: {
  title: string
  accent: string
  description: string
  className?: string
}) {
  const reducedMotion = useReducedMotion() ?? false
  const reveal = (delay: number) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: {
      duration: reducedMotion ? 0 : 0.58,
      delay: reducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  })

  return (
    <div className={`mx-auto max-w-[760px] text-center ${className}`}>
      <h2 className={headingClass}>
        <m.span className="inline-block" {...reveal(0.08)}>{title}</m.span>
        {' '}
        <m.span className="gradient-title block" {...reveal(0.2)}>{accent}</m.span>
      </h2>
      <m.p
        className="mx-auto mt-4 max-w-[53ch] text-pretty text-base leading-7 text-mythri-gray"
        {...reveal(0.38)}
      >
        {description}
      </m.p>
    </div>
  )
}

function JourneyCard({ title, copy, index, progress }: {
  title: string
  copy: string
  index: number
  progress: MotionValue<number>
}) {
  const reducedMotion = useReducedMotion() ?? false
  const relativePosition = (value: number) => ((index - value + 4.5) % 3) - 1.5
  const distance = useTransform(progress, (value) => Math.abs(relativePosition(value)))
  const activeAmount = useTransform(distance, (value) => Math.max(0, 1 - value))
  const x = useTransform(progress, (value) => `${relativePosition(value) * 76}%`)
  const y = useTransform(activeAmount, (value) => (1 - value) * 16)
  const scale = useTransform(activeAmount, (value) => 0.9 + value * 0.18)
  const opacity = useTransform(distance, (value) => {
    const sideVisibility = Math.max(0, Math.min(1, (1.5 - value) / 0.5))
    const active = Math.max(0, 1 - value)
    return sideVisibility * (0.12 + active * 0.88)
  })
  const contentOpacity = useTransform(progress, (value) => Number(Math.round(value) === index))
  const borderColor = useTransform(progress, (value) =>
    Math.round(value) % 3 === index ? '#bd8a12' : '#c6d4e4',
  )
  const zIndex = useTransform(distance, (value) => Math.round(10 - value))

  return (
    <m.li
      aria-label={`Journey milestone ${index + 1}: ${title}`}
      className="journey-card-motion absolute left-1/2 top-1/2 h-[380px] w-[min(76vw,18rem)] -translate-x-1/2 -translate-y-1/2 sm:h-[250px] sm:w-[min(90vw,420px)]"
      style={{
        x,
        y: reducedMotion ? 0 : y,
        scale: reducedMotion ? 1 : scale,
        opacity,
        zIndex,
      }}
    >
      <m.div
        className="journey-atm-card h-full w-full overflow-hidden rounded-[1.4rem] border-2 border-[#75bfff66] p-3.5 text-left shadow-[0_24px_70px_#0009] sm:p-6"
        style={{ borderColor }}
        transition={{ duration: reducedMotion ? 0 : 0.24, ease: 'easeOut' }}
        whileHover={reducedMotion ? undefined : { y: -2, scale: 1.012 }}
      >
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
  const reducedMotion = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const journeyProgress = useTransform(scrollYProgress, (value) => Math.max(0, Math.min(2, value * 3 - 0.5)))

  useEffect(() => {
    const section = sectionRef.current
    if (!section || reducedMotion) return

    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      const glows = section.querySelectorAll<HTMLElement>('[data-journey-glow]')
      const hubs = section.querySelectorAll<SVGCircleElement>('[data-journey-hub]')
      const ambient = gsap.timeline({ paused: true, repeat: -1, yoyo: true })
      ambient
        .to(glows[0], { x: 54, y: 36, scale: 1.18, duration: 7.5, ease: 'sine.inOut' }, 0)
        .to(glows[1], { x: -46, y: -28, scale: 1.12, duration: 9, ease: 'sine.inOut' }, 0.6)
        .to(glows[2], { x: 28, y: -42, scale: 1.2, duration: 8.2, ease: 'sine.inOut' }, 1.1)

      const routeFlow = gsap.to(section.querySelectorAll('[data-journey-route-flow]'), {
        strokeDashoffset: -120,
        duration: 7.5,
        ease: 'none',
        repeat: -1,
        paused: true,
        stagger: 1.25,
      })
      const hubPulse = gsap.to(hubs, {
        opacity: 0.78,
        duration: 1.7,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        paused: true,
        stagger: 0.55,
      })
      const playAmbient = () => { ambient.play(); routeFlow.play(); hubPulse.play() }
      const pauseAmbient = () => { ambient.pause(); routeFlow.pause(); hubPulse.pause() }

      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onEnter: playAmbient,
        onEnterBack: playAmbient,
        onLeave: pauseAmbient,
        onLeaveBack: pauseAmbient,
      })

      const bounds = section.getBoundingClientRect()
      if (bounds.top < window.innerHeight && bounds.bottom > 0) playAmbient()
    }, section)

    return () => context.revert()
  }, [reducedMotion])

  return (
    <section className={`ambient-indigo journey-story min-h-[300svh] ${reducedMotion ? 'journey-story--reduced' : ''}`} id="journey" ref={sectionRef}>
      <div className="journey-stage-viewport sticky top-0 flex h-svh items-center overflow-hidden">
        <div aria-hidden="true" className="journey-ambient">
          <span className="journey-ambient__glow journey-ambient__glow--blue" data-journey-glow />
          <span className="journey-ambient__glow journey-ambient__glow--gold" data-journey-glow />
          <span className="journey-ambient__glow journey-ambient__glow--sky" data-journey-glow />
          <span className="journey-ambient__orbit journey-ambient__orbit--outer" />
          <span className="journey-ambient__orbit journey-ambient__orbit--inner" />
          <svg aria-hidden="true" className="journey-ambient__network" preserveAspectRatio="none" viewBox="0 0 1200 600">
            <defs>
              <linearGradient id="journey-network-gradient" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#2478bd" stopOpacity="0.15" />
                <stop offset="48%" stopColor="#bd8a12" stopOpacity="0.56" />
                <stop offset="100%" stopColor="#2478bd" stopOpacity="0.15" />
              </linearGradient>
            </defs>
            <path className="journey-ambient__route-base" d="M0 188 C120 125 235 126 330 164" />
            <path className="journey-ambient__route-flow" data-journey-route-flow d="M0 188 C120 125 235 126 330 164" />
            <path className="journey-ambient__route-base" d="M870 164 C970 204 1080 268 1200 188" />
            <path className="journey-ambient__route-flow" data-journey-route-flow d="M870 164 C970 204 1080 268 1200 188" />
            <path className="journey-ambient__route-base" d="M0 414 C130 462 240 460 330 425" />
            <path className="journey-ambient__route-flow" data-journey-route-flow d="M0 414 C130 462 240 460 330 425" />
            <path className="journey-ambient__route-base" d="M870 425 C990 380 1100 354 1200 414" />
            <path className="journey-ambient__route-flow" data-journey-route-flow d="M870 425 C990 380 1100 354 1200 414" />
            <circle className="journey-ambient__hub" cx="90" cy="166" data-journey-hub r="7" />
            <circle className="journey-ambient__hub" cx="1110" cy="201" data-journey-hub r="7" />
            <circle className="journey-ambient__hub" cx="98" cy="418" data-journey-hub r="7" />
            <circle className="journey-ambient__hub" cx="1102" cy="405" data-journey-hub r="7" />
          </svg>
        </div>
        <div className={`${container} journey-sticky-content relative z-10 w-full py-2 sm:py-8`}>
          <ScrollSectionIntro className="journey-section-heading mb-2 sm:mb-8" title="Our journey toward" accent="local access" description="Neighborhood merchants and digital tools help make essential financial services easier to reach." />
          <ol aria-label="Our journey milestones" className="journey-card-stage relative mx-auto h-[410px] max-w-[1080px] list-none sm:h-[300px]">
            {milestones.map(([title, copy], index) => (
              <JourneyCard copy={copy} index={index} key={title} progress={journeyProgress} title={title} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function GuideSection() {
  const reducedMotion = useReducedMotion()
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section className="guide-section" id="guide">
      <div className={`${container} ${sectionSpace}`}>
        <div className="guide-section__layout">
          <m.div
            className="guide-section__heading"
            initial={reducedMotion ? false : { opacity: 0, x: 24 }}
            transition={{ duration: reducedMotion ? 0 : 0.52, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.18 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <SectionHeading title="How to use" accent="digital services" />
          </m.div>

          <ol aria-label="Steps for using digital services" className="guide-section__steps">
            {guideSteps.map(({ title, body, icon: Icon }, index) => (
              <m.li
                className="guide-section__step"
                initial={reducedMotion ? false : { opacity: 0, x: -24 }}
                key={title}
                transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, amount: 0.18 }}
                whileInView={{ opacity: 1, x: 0 }}
              >
                <button
                  aria-controls={`guide-step-copy-${index}`}
                  aria-expanded={activeStep === index}
                  className={`guide-section__step-trigger${activeStep === index ? ' is-active' : ''}`}
                  onClick={() => setActiveStep(index)}
                  type="button"
                >
                  <span className="guide-section__step-number">0{index + 1}</span>
                  <span className="guide-section__step-icon"><Icon aria-hidden="true" /></span>
                  <span className="guide-section__step-title">{title}</span>
                  <span aria-hidden="true" className="guide-section__step-arrow"><ArrowRight /></span>
                </button>
                <m.div
                  animate={{ height: activeStep === index ? 'auto' : 0, opacity: activeStep === index ? 1 : 0 }}
                  className="guide-section__step-copy-wrap"
                  id={`guide-step-copy-${index}`}
                  initial={false}
                  transition={{ duration: reducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="guide-section__step-copy">{body}</p>
                </m.div>
              </m.li>
            ))}
          </ol>

          <div className="guide-section__visuals">
            {guideVisualSets[activeStep].map((image, index) => (
              <div className="guide-section__visual-slot" key={`guide-visual-slot-${index}`}>
                <AnimatePresence initial={false} mode="wait">
                  <m.div
                    animate={{ opacity: 1, y: 0 }}
                    className="guide-section__visual-swap"
                    exit={reducedMotion ? undefined : { opacity: 0, y: -18 }}
                    initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                    key={`${activeStep}-${index}`}
                    transition={{ duration: reducedMotion ? 0 : 0.42, delay: reducedMotion ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <GuideImageCard
                      image={image}
                      index={index}
                      reducedMotion={Boolean(reducedMotion)}
                      title={guideSteps[(activeStep + index) % guideSteps.length].title}
                    />
                  </m.div>
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function GuideImageCard({ image, index, reducedMotion, title }: {
  image: string
  index: number
  reducedMotion: boolean
  title: string
}) {
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rawScale = useMotionValue(1)
  const rotateX = useSpring(rawRotateX, { stiffness: 190, damping: 24, mass: 0.45 })
  const rotateY = useSpring(rawRotateY, { stiffness: 190, damping: 24, mass: 0.45 })
  const scale = useSpring(rawScale, { stiffness: 190, damping: 24, mass: 0.45 })

  function tiltImage(event: ReactPointerEvent<HTMLElement>) {
    if (reducedMotion || event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    rawRotateX.set(-y * 5)
    rawRotateY.set(x * 6)
    rawScale.set(1.025)
  }

  function resetImage() {
    rawRotateX.set(0)
    rawRotateY.set(0)
    rawScale.set(1)
  }

  return (
    <m.div
      className="guide-section__visual-reveal"
      initial={reducedMotion ? false : { opacity: 0, x: 28 }}
      transition={{ duration: reducedMotion ? 0 : 0.58, delay: reducedMotion ? 0 : index * 0.13, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.2 }}
      whileInView={{ opacity: 1, x: 0 }}
    >
      <m.article
        className="guide-section__visual-card"
        onPointerLeave={resetImage}
        onPointerMove={tiltImage}
        style={{ rotateX, rotateY, scale, transformPerspective: 900 }}
      >
        <img alt="" className="guide-section__visual-image" loading="lazy" src={image} />
        <span aria-hidden="true" className="guide-section__visual-shade" />
        <span className="guide-section__visual-caption">{title}</span>
        <span aria-hidden="true" className="guide-section__visual-arrow"><ArrowRight /></span>
      </m.article>
    </m.div>
  )
}

export function ReachSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section className={`${container} py-13 sm:py-19`} id="metrics">
      <m.div
        className="relative isolate flex items-center overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_20px_52px_-38px_#17324d60]"
        initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.985 }}
        transition={{ duration: reducedMotion ? 0 : 0.62, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.2 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-20 w-[76%] overflow-hidden md:w-[64%]">
          <img alt="" className="absolute inset-0 size-full scale-125 object-cover object-right opacity-60 blur-2xl" loading="lazy" src={reachWideImage} />
          <picture>
            <source media="(min-width: 768px)" srcSet={reachWideImage} />
            <img alt="" className="absolute inset-y-0 right-0 h-full w-auto max-w-full object-contain object-right [mask-image:linear-gradient(to_right,transparent,#000_18%)]" loading="lazy" src={reachImage} />
          </picture>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,#f8fafcf5_24%,#f8fafce8_44%,#f8fafc90_68%,#f8fafc12_100%)] md:bg-[linear-gradient(90deg,#f8fafcf5_34%,#f8fafce8_45%,#f8fafc70_63%,#f8fafc00_82%)]" />
        <div className="w-[76%] py-7 pl-5 sm:w-[66%] sm:py-10 sm:pl-9 md:w-[52%] lg:pl-13">
          <SectionHeading title="Reach and" accent="impact" align="left" description="Merchant reach, transaction figures, and reporting periods are pending verification." />
        </div>
      </m.div>
    </section>
  )
}

const bankingVideos = [
  {
    id: 'JnODd-RNlO0',
    title: 'Digital banking, made simple',
    description: 'See how mobile banking brings balances, transfers, bills, and everyday services together.',
    thumbnail: digitalBankingThumbnail,
  },
  {
    id: '-CBI55n6YVM',
    title: 'ATM and card services',
    description: 'Follow the steps for activating a new ATM card through OnlineSBI.',
    thumbnail: atmCardThumbnail,
  },
  {
    id: 'sZYCPJo-L6A',
    title: 'Secure online transactions',
    description: 'RBI guidance for safer digital banking and payment habits.',
    thumbnail: secureTransactionsThumbnail,
  },
  {
    id: 'NpM0QovHKRI',
    title: 'Everyday digital payments',
    description: 'Explore how UPI supports everyday payments, bills, and merchant transactions.',
    thumbnail: digitalPaymentsThumbnail,
  },
  {
    id: 'iiwC2NBtr0E',
    title: 'Modern banking on mobile',
    description: 'A guided look at mobile banking and digital wallet services.',
    thumbnail: modernBankingThumbnail,
  },
]

function VideoBlogCard({
  video,
  index,
  reducedMotion,
  playingVideo,
  setPlayingVideo,
  isDuplicate = false,
}: {
  video: (typeof bankingVideos)[number]
  index: number
  reducedMotion: boolean
  playingVideo: string | null
  setPlayingVideo: (id: string | null) => void
  isDuplicate?: boolean
}) {
  const isPlaying = !isDuplicate && playingVideo === video.id

  return (
    <m.article
      className="banking-video-showcase__card"
      initial={reducedMotion ? false : { opacity: 0, y: 42, scale: 0.97 }}
      transition={{ duration: reducedMotion ? 0 : 0.62, delay: reducedMotion ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.22 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
    >
      {isPlaying ? (
        <div className="banking-video-showcase__player">
          <iframe
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
          />
          <button
            aria-label={`Close ${video.title} video`}
            className="banking-video-showcase__close"
            onClick={() => setPlayingVideo(null)}
            type="button"
          >
            <X aria-hidden="true" />
          </button>
        </div>
      ) : (
        <button
          aria-label={`Play video: ${video.title}`}
          className="banking-video-showcase__thumbnail"
          onClick={() => setPlayingVideo(video.id)}
          tabIndex={isDuplicate ? -1 : undefined}
          type="button"
        >
          <img alt="" className="banking-video-showcase__youtube-thumbnail" loading="lazy" src={video.thumbnail} />
          <span aria-hidden="true" className="banking-video-showcase__shade" />
          <span aria-hidden="true" className="banking-video-showcase__play"><Play fill="currentColor" /></span>
          <span className="banking-video-showcase__copy">
            <strong>{video.title}</strong>
            <span>{video.description}</span>
          </span>
        </button>
      )}
    </m.article>
  )
}

export function AboutSection() {
  const reducedMotion = useReducedMotion()
  const [playingVideo, setPlayingVideo] = useState<string | null>(null)

  return (
    <section className={`banking-everyday banking-video-showcase${playingVideo ? ' is-video-playing' : ''}`} id="about">
      <div className={`${container} ${sectionSpace}`}>
        <ScrollSectionIntro className="mb-9 sm:mb-12" title="Banking that fits into" accent="everyday life" description="Digital banking makes it possible to check an account, send money, or pay a bill through a digital channel or with help at a local service point." />
        <div aria-label="Banking and digital finance video blogs" className="banking-video-showcase__viewport">
          <div className={`banking-video-showcase__track${reducedMotion ? ' is-static' : ''}`}>
            {[false, true].map((isDuplicate) => (
              <div aria-hidden={isDuplicate || undefined} className="banking-video-showcase__group" key={String(isDuplicate)}>
                {bankingVideos.map((video, index) => (
                  <VideoBlogCard
                    index={index}
                    isDuplicate={isDuplicate}
                    key={`${video.id}-${isDuplicate ? 'clone' : 'original'}`}
                    playingVideo={playingVideo}
                    reducedMotion={Boolean(reducedMotion)}
                    setPlayingVideo={setPlayingVideo}
                    video={video}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


