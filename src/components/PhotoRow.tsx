import Image from 'next/image'
import { photos, type PhotoKey } from '@/lib/images'

/** Row of real square job photos, never wider than ~300px each (sources are 414px). */
export default function PhotoRow({ keys, heading, dark = false }: { keys: PhotoKey[]; heading?: string; dark?: boolean }) {
  if (!keys.length) return null
  return (
    <section className={`${dark ? 'on-dark bg-ink text-white' : 'bg-white'} py-14 md:py-16`} aria-label={heading ?? 'Recent work'}>
      <div className="wrap">
        {heading && <h2 className="h3 mb-6">{heading}</h2>}
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {keys.slice(0, 8).map((k) => (
            <li key={k} className="max-w-[300px]">
              <Image src={photos[k].src} alt={photos[k].alt} width={414} height={414} sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw" className={`photo ${dark ? '' : 'border border-coal/10'}`} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
