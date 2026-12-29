import { site, services } from '@/config/site'
import type { FAQ } from '@/lib/content/types'

export const ids = {
  business: `${site.url}/#business`,
  person: `${site.url}/#colin-richard`,
  website: `${site.url}/#website`,
}

export const ogImage = { url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'CTR Pro Coat ceramic coating and window tinting in Lockport, Louisiana' }

export const address = {
  '@type': 'PostalAddress',
  streetAddress: site.address.street,
  addressLocality: site.address.city,
  addressRegion: site.address.state,
  postalCode: site.address.zip,
  addressCountry: 'US',
}

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['AutomotiveBusiness', 'LocalBusiness'],
  '@id': ids.business,
  name: site.name,
  legalName: site.legalName,
  description: site.description,
  url: site.url,
  telephone: site.phoneRaw,
  email: site.email,
  image: `${site.url}/images/og-image.jpg`,
  logo: `${site.url}/images/brand/ctr-mark-512.png`,
  priceRange: '$$',
  address,
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('CTR Pro Coat 5609 LA-1 Lockport LA 70374')}`,
  areaServed: [
    { '@type': 'City', name: 'Lockport, LA' },
    { '@type': 'City', name: 'Houma, LA' },
    { '@type': 'City', name: 'Thibodaux, LA' },
    { '@type': 'City', name: 'Larose, LA' },
    { '@type': 'City', name: 'Cut Off, LA' },
    { '@type': 'City', name: 'Galliano, LA' },
    { '@type': 'City', name: 'Raceland, LA' },
    { '@type': 'AdministrativeArea', name: 'Lafourche Parish' },
    { '@type': 'AdministrativeArea', name: 'Terrebonne Parish' },
    { '@type': 'State', name: 'Louisiana' },
  ],
  knowsAbout: ['Ceramic coating', 'Window tinting', 'Residential and commercial window tinting', 'Semi truck detailing and aluminum tanker polishing', 'Paint correction', 'Auto detailing', 'Marine ceramic coating', 'Overspray removal', 'Industrial fallout removal'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'CTR Pro Coat services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.nav, url: `${site.url}${s.href}` },
      ...(s.key === 'ceramic-coating'
        ? { description: 'Ceramic coating from $1,499 for a new small sedan. Car, truck and SUV lifetime warranty with yearly maintenance. Call for RV pricing and coverage.', priceSpecification: { '@type': 'PriceSpecification', minPrice: site.ceramic.startingAt, priceCurrency: 'USD' } }
        : {}),
    })),
  },
  sameAs: [site.social.facebook],
  founder: { '@id': ids.person },
  employee: { '@id': ids.person },
  // No aggregateRating/Review: self-serving review markup is ineligible (Google, Dec 2025).
}

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': ids.person,
  name: site.owner,
  jobTitle: 'Owner',
  worksFor: { '@id': ids.business },
  url: `${site.url}/about`,
  address: { '@type': 'PostalAddress', addressLocality: 'Lockport', addressRegion: 'LA', addressCountry: 'US' },
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': ids.website,
  url: site.url,
  name: site.name,
  publisher: { '@id': ids.business },
  inLanguage: 'en-US',
}

export function breadcrumbSchema(items: { href: string; label: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: `${site.url}${item.href === '/' ? '' : item.href}`,
    })),
  }
}

export function faqSchema(faqs: FAQ[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}

export function serviceSchema(opts: { name: string; serviceType: string; url: string; description: string; areaServed: object[]; price?: number }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    serviceType: opts.serviceType,
    url: `${site.url}${opts.url}`,
    description: opts.description,
    provider: { '@id': ids.business },
    areaServed: opts.areaServed,
    ...(opts.price
      ? { offers: { '@type': 'Offer', priceCurrency: 'USD', price: opts.price, priceSpecification: { '@type': 'PriceSpecification', minPrice: opts.price, priceCurrency: 'USD' }, description: 'Ceramic coating from $1,499 for a new small sedan. Car, truck and SUV lifetime warranty with yearly maintenance. Call for RV pricing and coverage.' } }
      : {}),
  }
}
