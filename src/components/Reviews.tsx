import { GOOGLE_REVIEWS_URL, type Review } from '@/lib/reviews'

export default function Reviews({ items }: { items: Review[] }) {
  return (
    <section className="section bg-paper" aria-labelledby="reviews-h">
      <div className="wrap">
        <span className="rule-red" aria-hidden="true" />
        <h2 id="reviews-h" className="h2 mt-5">What customers say on Google</h2>
        <ul className={`mt-10 grid gap-10 ${items.length > 2 ? 'lg:grid-cols-3' : 'max-w-3xl'}`}>
          {items.map((r) => (
            <li key={r.name} className="border-t-2 border-coal pt-5">
              <figure>
                <p role="img" aria-label="5 out of 5 stars" className="text-lg tracking-[3px] text-red-dark">★★★★★</p>
                <blockquote className="mt-3">{r.text}</blockquote>
                <figcaption className="mt-4 font-bold">{r.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-10"><a href={GOOGLE_REVIEWS_URL} className="link font-semibold" target="_blank" rel="noopener">Read all of our Google reviews<span className="sr-only"> (opens in a new tab)</span></a></p>
      </div>
    </section>
  )
}
