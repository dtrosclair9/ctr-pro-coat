export type FAQ = { q: string; a: string }

export type Section = {
  h2: string
  /** Paragraphs. Plain text, no markdown. First sentence after a question H2 must answer it directly. */
  body: string[]
  bullets?: string[]
  links?: { href: string; label: string }[]
  subsections?: { h3: string; body: string }[]
}

export type ServicePageContent = {
  /** route segment after /services/ */
  slug: string
  kind: 'hub' | 'statewide' | 'city'
  service: string
  city?: { name: string; parish: string }
  /** Title tag WITHOUT brand (layout template appends " | CTR Pro Coat", 15 chars). Keep <= 45 chars unless absoluteTitle. */
  metaTitle: string
  /** If true, metaTitle is used as-is (include brand yourself, <= 60 chars). */
  absoluteTitle?: boolean
  /** 140–160 chars. */
  metaDescription: string
  h1: string
  eyebrow: string
  /** 2–3 sentences, names the city/area naturally. */
  intro: string
  /** Only confirmed prices. Omit otherwise. */
  price?: { amount: string; label: string; note?: string }
  /** Short scannable facts shown in the hero strip, e.g. "From $1,499 for a new small sedan". 3–4 items, confirmed facts only. */
  heroFacts: string[]
  sections: Section[]
  included: { h2: string; items: string[] }
  process: { h2: string; steps: { name: string; text: string }[] }
  /** City pages only: 200–300 words of genuinely local copy (roads, neighborhoods, industries, weather). */
  localContext?: { h2: string; body: string[] }
  /** Statewide pages only. */
  whereWeRespond?: { h2: string; body: string[]; places: string[] }
  serviceArea: { h2: string; body: string }
  faqs: FAQ[]
  /** slugs of related service/city pages (route segment after /services/) */
  related: string[]
  ctaMode?: 'call-first' | 'emergency'
  cta: { h2: string; body: string }
}

export type GuideContent = {
  slug: string
  metaTitle: string
  metaDescription: string
  h1: string
  eyebrow: string
  intro: string
  /** ISO date the facts were last verified */
  updated: string
  sections: Section[]
  /** Quick reference table rows */
  table: { h2: string; rows: { window: string; rule: string }[]; note: string }
  faqs: FAQ[]
  sources: { label: string; url: string }[]
  related: string[]
  cta: { h2: string; body: string }
}
