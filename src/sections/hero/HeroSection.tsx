import { useRef, useState } from 'react'
import { WalletCards } from 'lucide-react'
import { m, useReducedMotion } from 'framer-motion'
import type { Swiper as SwiperInstance } from 'swiper'
import { A11y, Autoplay, EffectFade } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-fade'
import '../../css/Hero.css'
import { ActionLink, OrbitRings } from '../../components/SectionLayout'
import { heroSlides } from '../../data/heroSlides'

export default function HeroSection() {
  const swiper = useRef<SwiperInstance | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const reducedMotion = Boolean(useReducedMotion())

  return (
    <section
      aria-label="Featured digital financial services"
      aria-roledescription="carousel"
      className="hero-section orbit-field px-5 text-center"
    >
      <OrbitRings />
      <span aria-hidden="true" className="hero-orb hero-orb-gold" />
      <span aria-hidden="true" className="hero-orb hero-orb-blue" />
      <div className="hero-main mx-auto w-full min-w-0 max-w-[940px]">
        <m.p
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#253659] bg-[#122142]/85 py-1.5 pr-3.5 pl-1.5 text-xs text-[#d0dcfa] sm:text-sm"
          initial={reducedMotion ? false : { opacity: 0, y: -12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="grid size-6 place-items-center rounded-full bg-mythri-blue text-white"><WalletCards aria-hidden="true" className="size-3.5" /></span>
          Mythri DigiTech Solutions
        </m.p>
        <Swiper
          a11y={{ enabled: true, wrapperLiveRegion: false }}
          autoplay={reducedMotion ? false : { delay: 2800, disableOnInteraction: false, pauseOnMouseEnter: false }}
          autoHeight
          className="hero-swiper mt-5"
          effect="fade"
          fadeEffect={{ crossFade: true }}
          loop
          modules={[A11y, Autoplay, EffectFade]}
          onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
          onSwiper={(instance) => { swiper.current = instance }}
          speed={reducedMotion ? 0 : 260}
        >
          {heroSlides.map((slide) => (
            <SwiperSlide key={slide.id}>
              {({ isActive }) => (
                <m.div
                  animate={isActive ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 14, scale: 0.985 }}
                  aria-hidden={!isActive}
                  className="mx-auto grid min-h-[236px] content-start justify-items-center sm:min-h-[260px]"
                  inert={!isActive}
                  initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.985 }}
                  transition={{ duration: reducedMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <m.h1
                    animate={isActive ? { opacity: 1, y: 0, letterSpacing: '-0.03em' } : { opacity: 0, y: 10 }}
                    className="max-w-[20ch] text-balance text-[clamp(2.65rem,6.65vw,5.125rem)] leading-[1.1] font-medium tracking-[-0.03em]"
                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                    transition={{ delay: reducedMotion || !isActive ? 0 : 0.04, duration: reducedMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {slide.title.slice(0, -slide.accent.length).trimEnd()}{' '}
                    <span className="gradient-title block">{slide.accent}</span>
                  </m.h1>
                  <m.p
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    className="mt-5 max-w-[53ch] text-pretty text-base leading-6 text-mythri-gray sm:mt-8"
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    transition={{ delay: reducedMotion || !isActive ? 0 : 0.08, duration: reducedMotion ? 0 : 0.25 }}
                  >
                    {slide.summary}
                  </m.p>
                  <m.div
                    animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    className="mt-5 sm:mt-7"
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    transition={{ delay: reducedMotion || !isActive ? 0 : 0.12, duration: reducedMotion ? 0 : 0.25 }}
                  >
                    <ActionLink href="#services">Explore services</ActionLink>
                  </m.div>
                </m.div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="hero-indicators mx-auto mt-4 max-w-3xl pb-6 sm:mt-6 sm:pb-8">
        <p className="mx-auto flex max-w-lg items-center justify-center gap-3 text-sm font-medium text-white/85 before:h-px before:flex-1 before:bg-white/20 after:h-px after:flex-1 after:bg-white/20">Explore digital financial services</p>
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
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white/55 transition-[width,background-color] group-hover:bg-white group-aria-current:w-5 group-aria-current:bg-mythri-gold" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}


