import Schema from './Schema'
import { faqSchema } from '@/lib/schema'
import type { FAQ } from '@/lib/content/types'

export default function Faq({ faqs, heading, intro, bg = 'paper' }: { faqs: FAQ[]; heading: string; intro?: string; bg?: 'paper' | 'white' }) {
  return (
    <section className={`section ${bg === 'paper' ? 'bg-paper' : 'bg-white'}`} aria-labelledby="faq-heading">
      <Schema data={faqSchema(faqs)} />
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_760px] lg:gap-16">
        <div>
          <span className="rule-red" aria-hidden="true" />
          <h2 id="faq-heading" className="h2 mt-5">{heading}</h2>
          {intro && <p className="mt-4 max-w-md">{intro}</p>}
        </div>
        <div className="border-t border-coal/25">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-coal/25">
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-5">
                <h3 className="font-display text-lg font-semibold leading-snug md:text-xl">{f.q}</h3>
                <span aria-hidden="true" className="mt-1 text-2xl leading-none text-red-dark group-open:hidden">+</span>
                <span aria-hidden="true" className="mt-1 hidden text-2xl leading-none text-red-dark group-open:inline">&minus;</span>
              </summary>
              <p className="pb-6 pr-8">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
