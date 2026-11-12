import Breadcrumbs from '@/components/Breadcrumbs'
import { site } from '@/config/site'
import { pageMeta } from '@/lib/meta'

export const metadata = pageMeta({
  title: 'Accessibility Statement',
  description: 'CTR Pro Coat in Lockport, LA aims for this website to meet WCAG 2.2 Level AA. Here is how to reach us by phone or email if any part of the site is hard to use.',
  path: '/accessibility',
})

export default function AccessibilityPage() {
  return (
    <section className="bg-white">
      <div className="wrap max-w-3xl py-12 md:py-16">
        <Breadcrumbs items={[{ href: '/', label: 'Home' }, { href: '/accessibility', label: 'Accessibility' }]} />
        <h1 className="h1 mt-8">Accessibility Statement</h1>
        <p className="mt-3 font-semibold">Last updated: November 11, 2026</p>
        <div className="prose-copy mt-8">
          <p>{site.name} wants this website to work for everyone, including people who use screen readers, keyboard navigation, magnification or other assistive technology. We aim to meet the <a className="link" href="https://www.w3.org/WAI/WCAG22/quickref/">Web Content Accessibility Guidelines (WCAG) 2.2 Level AA</a>.</p>
          <p>The site uses real text instead of text in images, labeled form fields, visible focus outlines, a skip-to-content link, descriptive alt text on photos, and color combinations checked for contrast.</p>
          <h2 className="h3 mt-10">Report a problem</h2>
          <p>If something on this site is hard to use, call <a className="link" href={site.phoneHref}>{site.phone}</a> or email <a className="link" href={`mailto:${site.email}`}>{site.email}</a>. Tell us the page and what went wrong, and we will work on a fix. We can also take your quote request or booking over the phone.</p>
        </div>
      </div>
    </section>
  )
}
