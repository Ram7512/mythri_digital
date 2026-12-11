import { ChevronDown } from 'lucide-react'
import { Reveal, SectionHeading } from '../../components/SectionLayout'
import { container, sectionSpace, surfaceCard, textLink } from '../../components/sectionStyles'
import { siteDirectories } from '../../data/navigation'

export default function CompanySection() {
  return (
    <section className="ambient-navy" aria-label="Company information">
      <div className={`${container} ${sectionSpace}`}>
        <Reveal className="mb-8">
          <SectionHeading title="Company information" description="Mythri’s company, investor, governance, and policy information in one place." />
        </Reveal>
        <div className="grid items-start gap-4 sm:grid-cols-2">
          {Object.entries(siteDirectories).map(([directory, { title, entries }]) => (
            <details className={`${surfaceCard} group p-5 sm:p-6`} id={directory} key={directory}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg text-xl font-semibold [&::-webkit-details-marker]:hidden">
                {title}<ChevronDown aria-hidden="true" className="size-5 shrink-0 text-mythri-link group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-6 text-mythri-gray">Verified documents and disclosures are pending.</p>
              <ul className="mt-4 space-y-1 text-sm text-mythri-gray">
                {entries.map(([id, label]) => (
                  <li className="rounded-lg px-3 py-2 target:bg-mythri-blue/30 target:text-white" id={`${directory}-${id}`} key={id}>
                    {id === 'about' && directory === 'company'
                      ? <a className={textLink} href="/#about">{label}</a>
                      : label}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
