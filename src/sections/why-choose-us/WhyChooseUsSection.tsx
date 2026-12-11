import { useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Autoplay, EffectCoverflow } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import type { Swiper as SwiperInstance } from 'swiper'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import bankingImage from '../../assets/assisted-digital-banking.jpg'
import { Reveal, SectionHeading } from '../../components/SectionLayout'
import { container, surfaceCard, sectionSpace } from '../../components/sectionStyles'
import { whyChooseUsContent as content } from '../../data/whyChooseUs'

const problemSlides = [...content.problems, ...content.problems]
function ProblemCard({ problem, onHover }: {
  problem: (typeof content.problems)[number]
  onHover?: (hovered: boolean) => void
}) {
  return (
    <article
      className={`${surfaceCard} h-full overflow-hidden border-mythri-gold/25! p-4 sm:p-5 motion-safe:group-[.swiper-slide:not(.swiper-slide-active)]:opacity-55 motion-safe:group-[.swiper-slide]:transition-[opacity,border-color,box-shadow,scale] motion-safe:group-[.swiper-slide]:delay-[1.4s] motion-safe:group-[.swiper-slide]:duration-700 group-[.swiper-slide-active]:z-10 group-[.swiper-slide-active]:border-mythri-gold/75! group-[.swiper-slide-active]:opacity-100 group-[.swiper-slide-active]:shadow-[0_0_22px_#f0aa2f28,inset_0_1px_0_#f0aa2f35] motion-safe:group-[.swiper-slide-active]:scale-[1.025]`}
      onMouseEnter={() => onHover?.(true)}
      onMouseLeave={() => onHover?.(false)}
    >
      <img
        alt={problem.imageAlt}
        className="aspect-[16/10] w-full rounded-xl border border-white/8 bg-[#0b101b] object-contain"
        loading="lazy"
        src={problem.imageSrc}
      />
      <h3 className="mt-5 text-lg font-semibold tracking-tight sm:text-xl">{problem.title}</h3>
      <p className="mt-2 text-sm leading-6 text-mythri-gray">{problem.description}</p>
    </article>
  )
}

function ProblemsCoverflow() {
  const reducedMotion = useReducedMotion()
  const slider = useRef<SwiperInstance | null>(null)
  const cardHovered = useRef(false)
  const pausedAnimations = useRef(new Set<Animation>())

  function pauseTransitions(instance: SwiperInstance) {
    if (!cardHovered.current) return

    // Keep the current visual position and the original transition target.
    for (const animation of instance.wrapperEl.getAnimations({ subtree: true })) {
      if (animation.playState === 'running' || animation.pending) {
        animation.pause()
        pausedAnimations.current.add(animation)
      }
    }
  }

  function resumeAutoplay(instance: SwiperInstance) {
    if (!cardHovered.current && !instance.animating && !instance.autoplay.running) {
      instance.autoplay.start()
    }
  }

  function onCardHover(hovered: boolean) {
    const instance = slider.current
    if (!instance || instance.destroyed || hovered === cardHovered.current) return
    cardHovered.current = hovered

    if (hovered) {
      instance.autoplay.stop()
      pauseTransitions(instance)
      return
    }

    for (const animation of pausedAnimations.current) {
      if (animation.playState === 'paused' || animation.pending) animation.play()
    }
    pausedAnimations.current.clear()
    resumeAutoplay(instance)
  }

  if (reducedMotion) {
    return (
      <div className="grid gap-5 sm:grid-cols-2">
        {content.problems.map((problem) => <ProblemCard key={problem.id} problem={problem} />)}
      </div>
    )
  }

  return (
    <div aria-label="What problems do we solve" aria-roledescription="carousel" role="region">
      <Swiper
        allowTouchMove={false}
        autoplay={{ delay: 0, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 2.15 },
          1024: { slidesPerView: 3 },
        }}
        centeredSlides
        className="py-4! [&_.swiper-slide]:ease-linear! [&_.swiper-wrapper]:ease-linear!"
        coverflowEffect={{ rotate: 0, stretch: 0, depth: 65, scale: 0.86, slideShadows: false }}
        effect="coverflow"
        initialSlide={content.problems.length}
        loop
        modules={[Autoplay, EffectCoverflow]}
        onSwiper={(instance) => { slider.current = instance }}
        onBeforeTransitionStart={pauseTransitions}
        onTransitionEnd={resumeAutoplay}
        slidesPerView={1.28}
        spaceBetween={14}
        speed={3500}
      >
        {problemSlides.map((problem, index) => (
          <SwiperSlide aria-hidden={index >= content.problems.length || undefined} className="group h-auto!" key={`${problem.id}-${index}`}>
            <ProblemCard onHover={onCardHover} problem={problem} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default function WhyChooseUsSection() {
  return (
    <section className="ambient-indigo" id="why-choose-us">
      <div className={`${container} ${sectionSpace}`}>
        <Reveal className="mb-11"><SectionHeading title="What problems" accent="do we solve?" description={content.intro} /></Reveal>
        <ProblemsCoverflow />
        <div className="mt-16 grid gap-7 lg:mt-23 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <Reveal className="relative isolate aspect-[5/4] max-h-80 w-full overflow-hidden rounded-2xl border border-mythri-gold/60 bg-mythri-background sm:max-h-[21rem] lg:aspect-auto lg:max-h-none">
            <img alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full scale-110 object-cover opacity-45 blur-2xl" loading="lazy" src={bankingImage} />
            <img alt="A banking agent helps a customer make a contactless payment by phone" className="absolute inset-0 size-full object-contain" loading="lazy" src={bankingImage} />
          </Reveal>
          <div className="min-w-0">
            <Reveal><SectionHeading title="How we" accent="solve it" description={content.solutionsIntro} align="left" /></Reveal>
            <div className="mt-6 divide-y divide-white/13 border-y border-white/13">
              {content.solutions.map(({ id, title, description, icon: Icon }, index) => (
                <details className="group open:bg-white/4" key={id} name="service-solutions" open={index === 0}>
                  <summary className="flex cursor-pointer list-none items-center gap-3 px-3 py-4 text-base font-semibold [&::-webkit-details-marker]:hidden sm:px-4">
                    <Icon aria-hidden="true" className="size-5 shrink-0 text-mythri-link" />
                    <span className="flex-1">{title}</span>
                    <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-mythri-gold transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                  </summary>
                  <p className="px-4 pb-5 text-sm leading-6 text-mythri-gray sm:pl-12">{description}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}




