import { useState } from 'react'
import type { FormEvent } from 'react'
import { Download } from 'lucide-react'
import { OrbitRings, Reveal, SectionHeading } from '../../components/SectionLayout'
import { container, primaryButton, sectionSpace, surfaceCard, textLink } from '../../components/sectionStyles'

const fieldClass = 'mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-500'

export default function ContactSection() {
  const [downloaded, setDownloaded] = useState(false)

  function downloadInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const message = String(fields.get('message') ?? '').trim()
    if (!message) return

    const draft = `Mythri DigiTech inquiry\nTopic: ${fields.get('topic')}\n\n${message}\n`
    const url = URL.createObjectURL(new Blob([draft], { type: 'text/plain' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'mythri-inquiry.txt'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setDownloaded(true)
  }

  return (
    <section className="orbit-field" id="contact">
      <OrbitRings />
      <div className={`${container} ${sectionSpace}`}>
        <Reveal className="mb-8">
          <SectionHeading title="Have a question about" accent="a service?" description="Prepare an inquiry or find answers about payments and assisted banking." />
        </Reveal>
        <div className="mx-auto grid max-w-[62rem] gap-5 lg:grid-cols-[1.3fr_0.7fr]">
          <form className={`${surfaceCard} space-y-5 p-6 sm:p-8`} onChange={() => setDownloaded(false)} onSubmit={downloadInquiry}>
            <div>
              <h3 className="text-xl font-semibold">Prepare an inquiry</h3>
              <p className="mt-2 text-sm leading-6 text-mythri-gray">Download a draft to keep on your device. Leave out passwords, PINs, and account or ID numbers.</p>
            </div>
            <label className="block text-sm font-semibold">Topic
              <select className={fieldClass} name="topic">
                <option>General inquiry</option>
                <option>Bill payments</option>
                <option>Merchant services</option>
                <option>Transaction support</option>
              </select>
            </label>
            <label className="block text-sm font-semibold">Your question
              <textarea className={fieldClass} maxLength={2000} name="message" required rows={4} />
            </label>
            <button className={primaryButton} type="submit"><Download aria-hidden="true" className="size-4" />Download inquiry</button>
            <p className="text-sm text-mythri-gray" role="status">{downloaded ? 'Your inquiry download has started.' : 'Online submission is currently unavailable.'}</p>
          </form>
          <div className={`${surfaceCard} self-start divide-y divide-white/10 p-6 sm:p-8`}>
            <div className="pb-6">
              <h3 className="text-xl font-semibold">Help centre</h3>
              <p className="my-3 text-sm leading-6 text-mythri-gray">For an existing transaction, contact the provider shown on your receipt and keep the reference handy.</p>
              <a className={textLink} href="/#faq">Read the FAQs</a>
            </div>
            <div className="pt-6" id="login">
              <h3 className="text-xl font-semibold">Account access</h3>
              <p className="mt-3 text-sm leading-6 text-mythri-gray">A verified Mythri sign-in link is currently unavailable.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
