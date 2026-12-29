import Image from 'next/image'
import Link from 'next/link'
import { site, services, cityPages } from '@/config/site'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="on-dark bg-ink text-white border-t border-silver/60">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/images/brand/ctr-coating-tint.png" alt="CTR Pro Coat logo" width={1400} height={325} className="h-auto w-[250px]" />
          <p className="mt-5 text-muted">
            Ceramic coating, window tinting, paint correction, detailing and overspray removal on LA-1 in Lockport.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold">Services</h2>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.key}><Link href={s.href} className="inline-block py-1 text-muted hover:text-white hover:underline">{s.nav}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold">Nearby</h2>
          <ul className="mt-4 space-y-2">
            {cityPages.map((c) => (
              <li key={c.slug}>
                <Link href={`/services/${c.slug}`} className="inline-block py-1 text-muted hover:text-white hover:underline">
                  {c.service === 'ceramic-coating' ? 'Ceramic Coating' : 'Window Tinting'} in {c.city}
                </Link>
              </li>
            ))}
            <li><Link href="/louisiana-window-tint-law" className="inline-block py-1 text-muted hover:text-white hover:underline">Louisiana Tint Law</Link></li>
            <li><Link href="/gallery" className="inline-block py-1 text-muted hover:text-white hover:underline">Gallery</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold">Visit the shop</h2>
          <address className="mt-4 not-italic text-muted">
            {site.legalName}<br />
            {site.address.street}<br />
            {site.address.city}, {site.address.state} {site.address.zip}
          </address>
          <p className="mt-3"><a href={site.phoneHref} className="font-bold text-white hover:underline">{site.phone}</a></p>
          <p className="mt-1"><a href={`mailto:${site.email}`} className="text-muted hover:text-white hover:underline">{site.email}</a></p>
          <p className="mt-3 text-muted">Call <a href={site.phoneHref} className="link">{site.phone}</a> for shop hours</p>
          <p className="mt-3"><a href={site.social.facebook} className="text-muted hover:text-white hover:underline" rel="noopener">Facebook</a></p>
        </div>
      </div>
      <div className="border-t border-ink-surface2">
        <div className="wrap flex flex-col gap-3 py-5 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>&copy; {year} {site.legalName}. Lockport, Louisiana.</p>
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-white hover:underline">Privacy Policy</Link>
            <Link href="/accessibility" className="hover:text-white hover:underline">Accessibility</Link>
            <a href={site.sister.url} className="hover:text-white hover:underline">Sister shop: {site.sister.name}</a>
            <a href="https://strykora.com" className="hover:text-white hover:underline">Website by Strykora</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
