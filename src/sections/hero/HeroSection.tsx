import { useCallback, useEffect, useRef, useState } from 'react'
import { WalletCards } from 'lucide-react'
import { m, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import type { Swiper as SwiperInstance } from 'swiper'
import { A11y, EffectFade } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-fade'
import '../../css/Hero.css'
import { ActionLink } from '../../components/SectionLayout'
import { heroSlides } from '../../data/heroSlides'

export default function HeroSection() {
  const swiper = useRef<SwiperInstance | null>(null)
  const typingTimer = useRef<number | null>(null)
  const atmCardRef = useRef<HTMLDivElement | null>(null)
  const atmCardBackRef = useRef<HTMLDivElement | null>(null)
  const atmRupeeCoinRef = useRef<HTMLDivElement | null>(null)
  const atmDollarCoinRef = useRef<HTMLDivElement | null>(null)
  const atmSheenRef = useRef<HTMLSpanElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [animationTrigger, setAnimationTrigger] = useState({ index: 0, cycle: 0 })
  const [typedCount, setTypedCount] = useState(0)
  const [introComplete, setIntroComplete] = useState(false)
  const [heroContentReady, setHeroContentReady] = useState(false)
  const reducedMotion = Boolean(useReducedMotion())

  const clearTypingTimer = useCallback(() => {
    if (typingTimer.current !== null) {
      window.clearTimeout(typingTimer.current)
      typingTimer.current = null
    }
  }, [])

  useEffect(() => {
    const card = atmCardRef.current
    const cardBack = atmCardBackRef.current
    const rupeeCoin = atmRupeeCoinRef.current
    const dollarCoin = atmDollarCoinRef.current
    const sheen = atmSheenRef.current
    if (!card || !cardBack || !rupeeCoin || !dollarCoin || !sheen) return

    const context = gsap.context(() => {
      const pieces = [cardBack, card, rupeeCoin, dollarCoin]
      const isTablet = window.innerWidth <= 900 && window.innerWidth > 520
      const settlesAt = (desktop: number, tablet: number) => (window.innerWidth <= 900 && window.innerWidth > 520 ? tablet : desktop)

      if (reducedMotion) {
        const isMobile = window.innerWidth <= 520
        gsap.set(cardBack, { autoAlpha: isMobile ? 0.72 : isTablet ? 0.14 : 0.18, scale: isTablet ? 0.6 : 0.75, rotationX: 8, rotationY: -18, rotationZ: 7, x: 30, y: isTablet ? 40 : 62 })
        gsap.set(card, { autoAlpha: isMobile ? 0.92 : isTablet ? 0.19 : 0.24, scale: isTablet ? 0.56 : 0.74, rotationX: 5, rotationY: -10, rotationZ: -5, x: -16, y: isTablet ? 64 : 72 })
        gsap.set(rupeeCoin, { autoAlpha: isMobile ? 0.94 : isTablet ? 0.18 : 0.24, scale: isTablet ? 0.7 : 0.76, rotationX: 4, rotationY: -20, rotationZ: -16, x: -8, y: isTablet ? 65 : 58 })
        gsap.set(dollarCoin, { autoAlpha: isMobile ? 0.9 : isTablet ? 0.16 : 0.22, scale: isTablet ? 0.68 : 0.74, rotationX: 5, rotationY: 20, rotationZ: 13, x: 12, y: isMobile ? -30 : isTablet ? -6 : 44 })
        setIntroComplete(true)
        return
      }

      gsap.set(pieces, {
        autoAlpha: 0,
        filter: 'blur(14px)',
        transformPerspective: 1500,
      })
      gsap.set(cardBack, { x: () => Math.min(138, window.innerWidth * 0.1), y: -78, z: -260, scale: 0.72, rotationX: 34, rotationY: -42, rotationZ: 16 })
      gsap.set(card, { x: () => -Math.min(132, window.innerWidth * 0.12), y: 106, z: -320, scale: 0.62, rotationX: -40, rotationY: 34, rotationZ: -18 })
      gsap.set(rupeeCoin, { x: () => -Math.min(176, window.innerWidth * 0.16), y: 100, z: -300, scale: 0.36, rotationX: 30, rotationY: 210, rotationZ: -50 })
      gsap.set(dollarCoin, { x: () => Math.min(184, window.innerWidth * 0.16), y: 108, z: -350, scale: 0.32, rotationX: -26, rotationY: -230, rotationZ: 46 })
      gsap.set(sheen, { xPercent: -170, autoAlpha: 0 })

      const idle = gsap.timeline({ repeat: -1, yoyo: true, paused: true, defaults: { ease: 'sine.inOut' } })
        .to(card, { y: '-=8', rotationY: '+=3', rotationZ: '+=1', duration: 4.4 }, 0)
        .to(cardBack, { y: '+=6', rotationY: '-=2', rotationZ: '-=1', duration: 5.2 }, 0)
        .to(rupeeCoin, { x: '-=5', y: '-=10', rotationZ: '+=3', rotationY: '+=26', duration: 4.1 }, 0)
        .to(dollarCoin, { x: '+=7', y: '+=9', rotationZ: '-=3', rotationY: '-=26', duration: 4.8 }, 0)
      const lightSweep = gsap.to(sheen, {
        xPercent: 570,
        autoAlpha: 0.9,
        duration: 1.35,
        ease: 'power2.inOut',
        repeat: -1,
        repeatDelay: 5.2,
        paused: true,
        onRepeat: () => gsap.set(sheen, { xPercent: -170, autoAlpha: 0 }),
      })

      gsap.timeline({ defaults: { overwrite: 'auto' } })
        .to(cardBack, {
          autoAlpha: 0.78,
          x: 30,
          y: -6,
          z: 0,
          scale: 1,
          rotationX: 8,
          rotationY: -18,
          rotationZ: 7,
          filter: 'blur(0px)',
          duration: 1.15,
          ease: 'power3.out',
        })
        .to(card, {
          autoAlpha: 0.88,
          x: -16,
          y: 4,
          z: 40,
          scale: 1.06,
          rotationX: 5,
          rotationY: -20,
          rotationZ: -5,
          filter: 'blur(0px)',
          duration: 1.28,
          ease: 'power4.out',
        }, '<0.16')
        .to(rupeeCoin, {
          autoAlpha: 0.92,
          x: -8,
          y: 6,
          z: 110,
          scale: 1,
          rotationX: 4,
          rotationY: -10,
          rotationZ: -16,
          filter: 'blur(0px)',
          duration: 1.2,
          ease: 'back.out(1.65)',
        }, '<0.28')
        .to(dollarCoin, {
          autoAlpha: 0.88,
          x: 12,
          y: -4,
          z: 150,
          scale: 0.96,
          rotationX: 5,
          rotationY: 20,
          rotationZ: 13,
          filter: 'blur(0px)',
          duration: 1.24,
          ease: 'back.out(1.55)',
        }, '<0.18')
        .to(card, { rotationY: -2, rotationZ: -2, scale: 1.09, duration: 0.36, ease: 'power2.out' }, '+=0.12')
        .to(card, { rotationY: -10, rotationZ: -5, scale: 1.06, duration: 0.42, ease: 'sine.inOut' })
        .to(cardBack, { autoAlpha: () => window.innerWidth <= 520 ? 0.72 : settlesAt(0.18, 0.14), scale: () => settlesAt(0.75, 0.6), x: 26, y: () => settlesAt(62, 40), duration: 0.8, ease: 'power3.inOut' }, '<')
        .to(card, { autoAlpha: () => window.innerWidth <= 520 ? 0.92 : settlesAt(0.24, 0.19), scale: () => settlesAt(0.74, 0.56), x: -12, y: () => settlesAt(72, 64), duration: 0.8, ease: 'power3.inOut' }, '<')
        .to(rupeeCoin, { autoAlpha: () => window.innerWidth <= 520 ? 0.94 : settlesAt(0.26, 0.2), scale: () => settlesAt(0.76, 0.7), x: -7, y: () => settlesAt(58, 65), duration: 0.8, ease: 'power3.inOut' }, '<')
        .to(dollarCoin, { autoAlpha: () => window.innerWidth <= 520 ? 0.9 : settlesAt(0.22, 0.18), scale: () => settlesAt(0.74, 0.68), x: 10, y: () => window.innerWidth <= 520 ? -30 : settlesAt(44, -6), duration: 0.8, ease: 'power3.inOut' }, '<')
        .call(() => {
          setIntroComplete(true)
          idle.play()
          lightSweep.play()
        })
    }, card)

    return () => context.revert()
  }, [reducedMotion])

  useEffect(() => {
    if (!introComplete) return

    const revealTimer = window.setTimeout(() => setHeroContentReady(true), reducedMotion ? 0 : 560)
    return () => window.clearTimeout(revealTimer)
  }, [introComplete, reducedMotion])

  useEffect(() => {
    if (!heroContentReady) return
    const slide = heroSlides[animationTrigger.index]
    if (!slide) return
    clearTypingTimer()

    if (reducedMotion) {
      const reducedMotionTimer = window.setTimeout(() => setTypedCount(slide.title.length), 0)
      return () => window.clearTimeout(reducedMotionTimer)
    }

    let nextCount = 0

    const typeNextCharacter = () => {
      nextCount += 1
      setTypedCount(nextCount)

      if (nextCount >= slide.title.length) {
        typingTimer.current = window.setTimeout(() => {
          typingTimer.current = null
          swiper.current?.slideNext()
        }, 1350)
        return
      }

      typingTimer.current = window.setTimeout(typeNextCharacter, 38)
    }

    typingTimer.current = window.setTimeout(() => {
      setTypedCount(0)
      typingTimer.current = window.setTimeout(typeNextCharacter, 100)
    }, 0)

    return () => {
      if (typingTimer.current !== null) {
        window.clearTimeout(typingTimer.current)
        typingTimer.current = null
      }
    }
  }, [animationTrigger, clearTypingTimer, heroContentReady, reducedMotion])

  return (
    <section
      aria-label="Featured digital financial services"
      aria-roledescription="carousel"
      className="hero-section px-5 text-center"
    >
      <div aria-hidden="true" className="hero-atm-card-scene">
        <m.div
          animate={{ opacity: 1, scale: 1 }}
          className="hero-atm-visual-stage"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          transition={{ delay: reducedMotion ? 0 : 0.16, duration: reducedMotion ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-atm-composition">
            <div className="hero-atm-card hero-atm-card-back" ref={atmCardBackRef}>
              <span className="hero-atm-card-inlay" />
              <span className="hero-atm-card-back-brand">MYTHRI · DIGITAL BANKING</span>
              <span className="hero-atm-card-back-mark">M</span>
              <span className="hero-atm-card-edge" />
            </div>
            <div className="hero-atm-card hero-atm-card-front" ref={atmCardRef}>
              <span aria-hidden="true" className="hero-atm-card-orbit" />
              <span aria-hidden="true" className="hero-atm-card-watermark">M</span>
              <div className="hero-atm-card-brand">
                <span className="hero-atm-emblem">M</span>
                <span>MYTHRI DIGI TECH</span>
              </div>
              <div className="hero-atm-card-chip" aria-hidden="true"><i /><b /><em /></div>
              <span aria-hidden="true" className="hero-atm-card-contactless"><i /><i /><i /></span>
              <span aria-hidden="true" className="hero-atm-card-number"><i /><i /><i /><i /></span>
              <span aria-hidden="true" className="hero-atm-card-detail" />
              <span aria-hidden="true" className="hero-atm-card-sheen" ref={atmSheenRef} />
            </div>
            <div className="hero-atm-coin hero-atm-coin-rupee" ref={atmRupeeCoinRef}><span>₹</span></div>
            <div className="hero-atm-coin hero-atm-coin-dollar" ref={atmDollarCoinRef}><span>$</span></div>
            <span aria-hidden="true" className="hero-atm-spark hero-atm-spark-one" />
            <span aria-hidden="true" className="hero-atm-spark hero-atm-spark-two" />
            <span aria-hidden="true" className="hero-atm-spark hero-atm-spark-three" />
          </div>
        </m.div>
      </div>

      <div
        aria-hidden={!introComplete}
        className={`hero-main mx-auto w-full min-w-0 max-w-[1180px] ${introComplete ? 'hero-main-intro-visible' : 'hero-main-intro-hidden'}`}
        inert={!introComplete}
      >
        <m.p
          animate={heroContentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
          className="inline-flex items-center gap-2 rounded-full border border-mythri-blue/20 bg-white/85 py-1.5 pr-3.5 pl-1.5 text-xs text-[#23415f] shadow-sm sm:text-sm"
          initial={reducedMotion ? false : { opacity: 0, y: -12 }}
          transition={{ delay: reducedMotion ? 0 : 0.02, duration: reducedMotion ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="grid size-6 place-items-center rounded-full bg-mythri-blue text-white"><WalletCards aria-hidden="true" className="size-3.5" /></span>
          Mythri DigiTech Solutions
        </m.p>
        <Swiper
          a11y={{ enabled: true, wrapperLiveRegion: false }}
          autoHeight
          className="hero-swiper mt-5"
          effect="fade"
          fadeEffect={{ crossFade: true }}
          loop
          modules={[A11y, EffectFade]}
          onSlideChange={(instance) => {
            const nextIndex = instance.realIndex
            clearTypingTimer()
            setTypedCount(0)
            setActiveIndex(nextIndex)
            setAnimationTrigger((current) => ({
              index: nextIndex,
              cycle: current.cycle + 1,
            }))
          }}
          onSwiper={(instance) => {
            swiper.current = instance
            const initialIndex = instance.realIndex
            setActiveIndex(initialIndex)
            setAnimationTrigger((current) => current.index === initialIndex
              ? current
              : { index: initialIndex, cycle: current.cycle + 1 })
          }}
          speed={reducedMotion ? 0 : 550}
        >
          {heroSlides.map((slide) => {
            const titlePrefix = slide.title.slice(0, -slide.accent.length).trimEnd()

            return (
              <SwiperSlide key={slide.id}>
                {({ isActive }) => {
                  const visibleTitle = slide.title.slice(0, isActive ? typedCount : 0)
                  const visiblePrefix = visibleTitle.slice(0, titlePrefix.length)
                  const accentStart = titlePrefix.length + 1
                  const visibleAccent = visibleTitle.length > accentStart ? visibleTitle.slice(accentStart) : ''
                  const cursorAtPrefix = typedCount <= accentStart
                  const isHeadingComplete = isActive && typedCount >= slide.title.length

                  return (
                    <m.div
                      animate={isActive && heroContentReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 14, scale: 0.985 }}
                      aria-hidden={!isActive}
                      className="mx-auto grid min-h-[236px] content-start justify-items-center sm:min-h-[260px]"
                      inert={!isActive}
                      initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.985 }}
                      transition={{ duration: reducedMotion ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <m.h1
                        aria-label={slide.title}
                        animate={isActive && heroContentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                        className="max-w-[22ch] text-balance text-[clamp(3rem,8vw,7rem)] leading-[1.02] font-medium tracking-[-0.04em]"
                        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                        transition={{ delay: reducedMotion || !heroContentReady ? 0 : 0.08, duration: reducedMotion ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <span aria-hidden="true" className="hero-heading-reserve">
                          {titlePrefix}<span className="block">{slide.accent}</span>
                        </span>
                        <span aria-hidden="true" className="hero-heading-copy">
                          {visiblePrefix}
                          {isActive && cursorAtPrefix && !reducedMotion && typedCount < slide.title.length && <span className="hero-typewriter-cursor" />}
                          <span className="gradient-title block">
                            {visibleAccent}
                            {isActive && !cursorAtPrefix && !reducedMotion && typedCount < slide.title.length && <span className="hero-typewriter-cursor" />}
                          </span>
                        </span>
                      </m.h1>
                      <m.p
                        animate={isHeadingComplete && heroContentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                        className="mt-5 max-w-[60ch] text-pretty text-lg leading-7 text-mythri-gray sm:mt-8 sm:text-xl sm:leading-8"
                        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                        transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {slide.summary}
                      </m.p>
                      <m.div
                        animate={isHeadingComplete && heroContentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
                        className="hero-cta-contrast mt-5 sm:mt-7"
                        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                        transition={{ delay: reducedMotion || !isHeadingComplete ? 0 : 0.44, duration: reducedMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <ActionLink href="#services">Explore services</ActionLink>
                      </m.div>
                    </m.div>
                  )
                }}
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>

      <div
        aria-hidden={!introComplete}
        className={`hero-indicators mx-auto mt-4 max-w-3xl pb-6 sm:mt-6 sm:pb-8 ${introComplete ? 'hero-indicators-intro-visible' : 'hero-indicators-intro-hidden'}`}
        inert={!introComplete}
      >
        <p className="mx-auto flex max-w-lg items-center justify-center gap-3 text-sm font-medium text-slate-600 before:h-px before:flex-1 before:bg-slate-300 after:h-px after:flex-1 after:bg-slate-300">Explore digital financial services</p>
        <div aria-label="Choose a featured service" className="mt-4 inline-flex" role="group">
          {heroSlides.map((slide, index) => (
            <button
              aria-current={activeIndex === index ? 'true' : undefined}
              aria-label={`Show ${slide.title} slide`}
              className="group grid h-10 min-w-8 place-items-center rounded-full px-2"
              key={slide.id}
              onClick={() => swiper.current?.slideToLoop(index)}
              type="button"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-slate-400 transition-[width,background-color] group-hover:bg-mythri-blue group-aria-current:w-5 group-aria-current:bg-mythri-gold" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}


