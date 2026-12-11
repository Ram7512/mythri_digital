import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Reveal, SectionHeading } from '../../components/SectionLayout'
import { container, surfaceCard, sectionSpace, textLink } from '../../components/sectionStyles'
import billArt from '../../assets/visual-bill-payments.jpg'
import educationArt from '../../assets/visual-education-payments.jpg'
import financeArt from '../../assets/visual-business-finance.jpg'
import localArt from '../../assets/visual-merchant-terminal.jpg'
import transferArt from '../../assets/visual-domestic-transfer.jpg'
import aadhaarArt from '../../assets/visual-aadhaar-banking.jpg'
import { serviceGroups } from '../../data/services'
import { serviceTopics, topicId } from '../../data/navigation'
import type { ServiceGroupKey } from '../../types/services'

const groups: ServiceGroupKey[] = ['primeCustomer', 'businesses']
const artwork: Record<string, string> = {
  'prime-utility-bills': billArt,
  'prime-education-fees': educationArt,
  'prime-loans': financeArt,
  'business-dmt': transferArt,
  'business-micro-atm': localArt,
  'business-aeps': aadhaarArt,
}

const nonFlippingCards = new Set([
  'prime-travel',
  'prime-insurance',
  'prime-wealth',
  'prime-fastag',
  'prime-municipal-tax',
  'business-travel',
  'business-insurance',
  'business-utility-bills',
  'business-credit-card',
  'business-pan',
])

const contentSizedCards = new Set([
  'business-utility-bills',
  'business-credit-card',
  'business-pan',
])

function linkedAudience(): ServiceGroupKey | undefined {
  const hash = window.location.hash
  if (hash.startsWith('#service-business-')) return 'businesses'
  if (hash.startsWith('#service-prime-')) return 'primeCustomer'
}

export default function ServicesSection() {
  const [active, setActive] = useState<ServiceGroupKey>(() => linkedAudience() ?? 'primeCustomer')
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const [pinnedCard, setPinnedCard] = useState<string | null>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    function switchAudience() {
      const group = linkedAudience()
      if (group) setActive(group)
    }

    window.addEventListener('hashchange', switchAudience)
    return () => window.removeEventListener('hashchange', switchAudience)
  }, [])

  useEffect(() => {
    if (linkedAudience() !== active) return
    const target = document.getElementById(window.location.hash.slice(1))
    const disclosure = target?.closest('details')
    if (disclosure) disclosure.open = true
    target?.scrollIntoView({ behavior: 'auto' })
  }, [active])

  return (
    <section id="services" className="ambient-navy">
      <div className={`${container} ${sectionSpace}`}>
        <Reveal className="mb-8 flex flex-col items-center gap-5 sm:mb-10">
          <SectionHeading title="Everyday services for" accent="digital finance" description="Explore payment, banking, travel, insurance, and finance categories for individuals and local businesses." />
          <div aria-label="Service audience" role="tablist" className="inline-flex rounded-full border border-white/12 bg-[#10131c] p-1">
            {groups.map((key, index) => (
              <button
                aria-controls={`services-${key}`}
                aria-selected={active === key}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5 ${active === key ? 'bg-mythri-blue text-white' : 'text-mythri-gray hover:text-white'}`}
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

        {groups.map((key) => {
          const cards = [...serviceGroups[key].services].sort((a, b) => Number(Boolean(artwork[b.id])) - Number(Boolean(artwork[a.id])))
          return (
            <div aria-labelledby={`tab-${key}`} hidden={active !== key} id={`services-${key}`} key={key} role="tabpanel" tabIndex={0}>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
                {cards.map(({ id, title, summary, icon: Icon }, index) => {
                  const flipped = hoveredCard === id || pinnedCard === id
                  const isStaticCard = nonFlippingCards.has(id)
                  const isContentSized = contentSizedCards.has(id)
                  return (
                    <article
                      className={`service-card-perspective ${index === 3 || index === 4 ? 'lg:col-span-3' : 'lg:col-span-2'}`}
                      id={`service-${id}`}
                      key={id}
                      onMouseEnter={() => { if (!isStaticCard) setHoveredCard(id) }}
                      onMouseLeave={() => { if (!isStaticCard) setHoveredCard(null) }}
                    >
                      <button
                        aria-expanded={isStaticCard ? undefined : flipped}
                        aria-label={isStaticCard ? title : `${title}: ${flipped ? 'hide' : 'show'} service details`}
                        className={`service-card-inner block w-full rounded-[1.3rem] text-left ${isStaticCard ? (isContentSized ? 'service-card-content-sized' : 'service-card-static') : `service-card-flippable ${isContentSized ? 'service-card-content-sized' : ''} ${flipped ? 'is-flipped' : ''}`}`}
                        onClick={() => {
                          if (!isStaticCard) setPinnedCard((current) => current === id ? null : id)
                        }}
                        type="button"
                      >
                        <span className={`${surfaceCard} service-card-face service-card-front flex flex-col p-5 sm:p-6`}>
                          {artwork[id] ? (
                            <img alt="" className="mb-5 aspect-[1.75] w-full rounded-xl border border-white/9 object-cover" loading="lazy" src={artwork[id]} />
                          ) : (
                            <span className="mb-3 grid size-11 place-items-center rounded-full bg-mythri-blue/35 text-mythri-link"><Icon aria-hidden="true" className="size-5" /></span>
                          )}
                          <span className={`${title.length > 28 ? 'text-xl leading-tight sm:text-[1.35rem]' : 'text-[1.4rem] leading-tight sm:text-2xl'} font-medium`}>{title}</span>
                          <span className="mt-2 text-[0.95rem] leading-6 text-mythri-gray">{summary}</span>
                          {!isStaticCard && <span className={`mt-3 text-sm ${textLink}`}>View details <ChevronDown aria-hidden="true" className="-rotate-90 size-4" /></span>}
                        </span>
                        {!isStaticCard && (
                          <span className={`${surfaceCard} service-card-face service-card-back flex flex-col p-5 sm:p-6`}>
                            <span className="mb-2 text-base font-semibold leading-tight">{title}</span>
                            <span className="grid gap-1.5 text-xs leading-5 text-mythri-gray">
                              {serviceTopics[id]?.map((topic) => (
                                <span className="rounded-lg bg-white/5 px-2.5 py-1.5" id={`service-${id}--${topicId(topic)}`} key={topic}>{topic}</span>
                              ))}
                            </span>
                          </span>
                        )}
                      </button>
                    </article>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}



