import { Minus, Plus } from 'lucide-react'
import { m, useReducedMotion } from 'framer-motion'
import { ActionLink, Reveal, SectionHeading } from '../../components/SectionLayout'
import { container, surfaceCard, sectionSpace } from '../../components/sectionStyles'
import { articles, faqs } from '../../data/resources'

const articleRows = [articles.slice(0, 2), articles.slice(2)]

function ArticleGrid() {
  const reducedMotion = useReducedMotion()

  return (
    <div className="relative isolate space-y-5">
      {articleRows.map((row, rowIndex) => (
        <div
          className={`grid gap-5 sm:grid-cols-2 ${rowIndex === 0 ? 'relative z-0 motion-safe:sm:sticky motion-safe:sm:top-6' : 'relative z-10'}`}
          key={row[0].id}
        >
          {row.map((article, index) => (
            <m.div
              className="min-w-0"
              initial={reducedMotion ? false : { opacity: 0.45, y: 22 }}
              key={article.id}
              transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.18 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <article className={`${surfaceCard} group h-full overflow-hidden border-mythri-gold/60! transition-[border-color,box-shadow,translate] duration-300 hover:shadow-[0_18px_40px_-22px_#005eb977] motion-safe:hover:-translate-y-1 motion-reduce:transition-none`} id={`article-${article.id}`}>
                <div className="overflow-hidden">
                  <img alt="" className="aspect-[16/9] w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.035] motion-reduce:transition-none" loading="lazy" src={article.image} />
                </div>
                <div className="p-6 sm:p-7">
                  <p className="text-xs font-semibold text-mythri-link">{article.category}</p>
                  <h3 className="mt-2 text-xl leading-tight font-semibold tracking-tight">{article.title}</h3>
                  <p className="my-3 text-sm leading-6 text-mythri-gray">{article.summary}</p>
                </div>
              </article>
            </m.div>
          ))}
        </div>
      ))}
    </div>
  )
}

export function BlogSection() {
  return (
    <section className={`${container} ${sectionSpace}`} id="blog">
      <Reveal className="mb-8">
        <SectionHeading title="Practical guides to" accent="digital finance" description="Explore practical reads on payments, banking, and business finance." />
      </Reveal>
      <ArticleGrid />
    </section>
  )
}

export function FAQSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section className="faq-section" id="faq">
      <div className={`${container} ${sectionSpace} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-18`}>
        <Reveal><SectionHeading title="Frequently asked" accent="questions" description="Answers about everyday payments, assisted banking, and merchant services." align="left" /><div className="mt-7"><ActionLink href="/#contact">Get help</ActionLink></div></Reveal>
        <div className="faq-section__list divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_16px_40px_-32px_#17324d55]">
          {faqs.map(([question, answer], index) => (
            <m.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              key={question}
              transition={{ duration: reducedMotion ? 0 : 0.42, delay: reducedMotion ? 0 : index * 0.07, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.16 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
            <details className="faq-section__item group" name="help-faq">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-5 text-lg font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                {question}<Plus aria-hidden="true" className="size-5 shrink-0 text-mythri-link group-open:hidden" /><Minus aria-hidden="true" className="hidden size-5 shrink-0 text-mythri-gold group-open:block" />
              </summary>
              <p className="faq-section__answer px-5 pb-5 text-sm leading-6 text-mythri-gray">{answer}</p>
            </details>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  )
}




