import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { m, useInView, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { container } from '../../components/sectionStyles'
import bankingImage from '../../assets/assisted-digital-banking.jpg'
import { whyChooseUsContent as content } from '../../data/whyChooseUs'
import '../../css/WhyChooseUsExperience.css'

gsap.registerPlugin(ScrollTrigger)

function measuredLines(element: HTMLElement, text: string) {
  const textNode = element.firstChild
  if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return [text]

  const words = [...text.matchAll(/\S+/g)]
  if (!words.length) return [text]

  const lines: string[] = []
  let previousEnd = 0
  let currentTop: number | null = null

  words.forEach((word) => {
    const start = word.index ?? 0
    const range = document.createRange()
    range.setStart(textNode, start)
    range.setEnd(textNode, start + word[0].length)
    const rects = range.getClientRects()
    const top = Math.round(rects[rects.length - 1]?.top ?? range.getBoundingClientRect().top)
    const onNewLine = currentTop === null || Math.abs(top - currentTop) > 1

    if (onNewLine) {
      lines.push(word[0])
      currentTop = top
    } else {
      lines[lines.length - 1] += `${text.slice(previousEnd, start)}${word[0]}`
    }
    previousEnd = start + word[0].length
  })

  return lines
}

function LineReveal({ text, className = '', reducedMotion = false, delay = 0, accentWord }: {
  text: string
  className?: string
  reducedMotion?: boolean
  delay?: number
  accentWord?: string
}) {
  const measureRef = useRef<HTMLSpanElement | null>(null)
  const [lines, setLines] = useState<string[] | null>(null)
  const inView = useInView(measureRef, { once: true, amount: 0.25 })

  useLayoutEffect(() => {
    const element = measureRef.current
    if (!element) return

    let disposed = false
    let frame = 0
    const measure = () => {
      if (disposed) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (disposed) return
        const nextLines = measuredLines(element, text)
        setLines((current) => current?.join('\n') === nextLines.join('\n') ? current : nextLines)
      })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    document.fonts?.ready.then(measure)

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [text])

  return (
    <span className={`why-line-reveal ${className}`}>
      <span aria-hidden="true" className="why-line-reveal__measure" ref={measureRef}>{text}</span>
      <span className="why-line-reveal__lines">
        {(lines ?? [text]).map((line, index) => (
          <span className="why-line-reveal__mask" key={`${index}-${line}`}>
            <m.span
              animate={reducedMotion ? { opacity: 1, y: 0 } : inView ? { opacity: 1, y: 0 } : { opacity: 0, y: '105%' }}
              className="why-line-reveal__line"
              initial={reducedMotion ? false : { opacity: 0, y: '105%' }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.58, delay: delay + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {accentWord ? line.split(accentWord).map((part, partIndex, parts) => (
                <span key={`${part}-${partIndex}`}>
                  {part}{partIndex < parts.length - 1 && <span className="why-line-reveal__gold-word">{accentWord}</span>}
                </span>
              )) : line}
            </m.span>
          </span>
        ))}
      </span>
    </span>
  )
}

const problemHighlights = [
  { label: 'ACCESS POINTS', detail: 'Micro ATMs + AePS' },
  { label: 'BANKING ACCESS', detail: 'Across villages' },
  { label: 'WEALTH BUILDING', detail: 'More local options' },
  { label: 'LOCAL SHOPS', detail: 'Income opportunities' },
]

export default function WhyChooseUsExperience() {
  const root = useRef<HTMLElement | null>(null)
  const reducedMotion = useReducedMotion() ?? false

  useEffect(() => {
    if (reducedMotion || !root.current) return

    const context = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      })
        .fromTo(root.current, { opacity: 0.88 }, { opacity: 1, duration: 0.2, ease: 'none' })
        .to(root.current, { opacity: 0.88, duration: 0.18, ease: 'none' }, 0.82)

      const cards = gsap.utils.toArray<HTMLElement>('[data-problem-card]', root.current!)

      cards.forEach((card) => {
        const media = card.querySelector<HTMLElement>('.why-problem-card__media')
        const content = card.querySelector<HTMLElement>('.why-problem-card__content')
        if (!media || !content) return

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
            once: true,
          },
        })

        timeline
          .fromTo(media, { autoAlpha: 0, x: -34 }, { autoAlpha: 1, x: 0, duration: 0.72, ease: 'power3.out' })
          .fromTo(content, { autoAlpha: 0, x: 34 }, { autoAlpha: 1, x: 0, duration: 0.72, ease: 'power3.out' }, '<+0.06')
      })
    }, root)

    return () => context.revert()
  }, [reducedMotion])

  return (
    <section
      className={`why-choose-us-experience${reducedMotion ? ' why-choose-us-experience--reduced' : ''}`}
      id="why-choose-us"
      ref={root}
    >
      <div className={`${container} pt-8 pb-2 sm:pt-12 sm:pb-4 lg:pt-14 lg:pb-6`}>
        <header className="why-choose-us__header">
          <div className="why-choose-us__heading-block">
            <span className="why-choose-us__overline"><i /> LOCAL FINANCIAL ACCESS</span>
            <h2><LineReveal accentWord="Choose" delay={0.16} reducedMotion={reducedMotion} text="Why Choose Us" /></h2>
          </div>
          <p><LineReveal delay={0.38} reducedMotion={reducedMotion} text={content.intro} /></p>
        </header>

        <div className="why-choose-us__problems-heading">
          <span>01 <i /></span>
          <h3><LineReveal accentWord="Problems" delay={0.2} reducedMotion={reducedMotion} text={content.problemsHeading} /></h3>
        </div>

        <div className="why-choose-us__stack">
          {content.problems.map((problem, index) => (
            <m.article
              className="why-problem-card"
              data-problem-card
              key={problem.id}
              style={{ '--card-index': index } as CSSProperties & { '--card-index': number }}
              whileHover={reducedMotion ? undefined : { y: -6, transition: { duration: 0.24 } }}
              whileTap={reducedMotion ? undefined : { scale: 0.995 }}
            >
              <div className={`why-problem-card__media${index % 2 === 1 ? ' why-problem-card__media--alternate' : ''}`}>
                <m.img
                  alt={problem.imageAlt}
                  className="why-problem-card__image"
                  loading="lazy"
                  src={problem.imageSrc}
                  animate={reducedMotion ? undefined : { y: [0, -5, 0], scale: [1, 1.025, 1] }}
                  transition={reducedMotion ? undefined : { duration: 9, repeat: Infinity, ease: 'easeInOut', delay: index * 0.45 }}
                  whileHover={reducedMotion ? undefined : { scale: 1.055, transition: { duration: 0.55, ease: 'easeOut' } }}
                />
                <span className="why-problem-card__image-shade" />
                <span className="why-problem-card__image-index">{String(index + 1).padStart(2, '0')} <i /> 04</span>
                <m.aside
                  aria-label={`${problemHighlights[index].label}: ${problemHighlights[index].detail}`}
                  className="why-problem-card__highlight"
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  transition={reducedMotion ? { duration: 0 } : {
                    opacity: { duration: 0.48, delay: 0.25 + index * 0.12 },
                    y: { duration: 4.2, delay: 0.25 + index * 0.12, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  viewport={{ once: true, amount: 0.5 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: [0, -5, 0] }}
                >
                  <span className="why-problem-card__highlight-dot" />
                  <span>
                    <small>{problemHighlights[index].label}</small>
                    <strong>{problemHighlights[index].detail}</strong>
                  </span>
                </m.aside>
              </div>

              <div className={`why-problem-card__content${index % 2 === 1 ? ' why-problem-card__content--alternate' : ''}`}>
                <span className="why-problem-card__eyebrow">A CHALLENGE WE ADDRESS</span>
                <h3 className="why-problem-card__title"><LineReveal delay={0.16} reducedMotion={reducedMotion} text={problem.title} /></h3>
                <p className="why-problem-card__description"><LineReveal delay={0.34} reducedMotion={reducedMotion} text={problem.description} /></p>
                <span aria-hidden="true" className="why-problem-card__rule" />
              </div>
            </m.article>
          ))}
        </div>

        <div className="why-choose-us__solutions">
          <div className="why-solutions__content">
            <span className="why-choose-us__overline"><i /> LOCAL-FIRST SUPPORT</span>
            <h3><LineReveal delay={0.2} reducedMotion={reducedMotion} text="How We Solve It" /></h3>
            <p className="why-solutions__intro"><LineReveal delay={0.36} reducedMotion={reducedMotion} text={content.solutionsIntro} /></p>
            <div className="why-solutions__list">
              {content.solutions.map(({ id, title, description, icon: Icon }, index) => (
                <m.details
                  className="why-solutions__item"
                  key={id}
                  open={index === 0}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={reducedMotion ? { duration: 0 } : { duration: 0.55, delay: 0.12 + index * 0.14, ease: [0.22, 1, 0.36, 1] }}
                >
                  <summary>
                    <Icon aria-hidden="true" />
                    <span><LineReveal delay={0.12 + index * 0.1} reducedMotion={reducedMotion} text={title} /></span>
                    <ChevronDown aria-hidden="true" className="why-solutions__chevron" />
                  </summary>
                  <p><LineReveal delay={0.24 + index * 0.1} reducedMotion={reducedMotion} text={description} /></p>
                </m.details>
              ))}
            </div>
          </div>
          <div className="why-solutions__visual">
            <m.img
              alt="A customer using a contactless payment terminal with assistance"
              src={bankingImage}
              loading="lazy"
              whileHover={reducedMotion ? undefined : { scale: 1.04 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            />
            <span className="why-solutions__visual-tag"><i /> FINANCE, CLOSER TO HOME</span>
            <span aria-hidden="true" className="why-solutions__visual-mark">M</span>
          </div>
        </div>
      </div>
    </section>
  )
}

