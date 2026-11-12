import Breadcrumbs from '@/components/Breadcrumbs'
import { site } from '@/config/site'
import { pageMeta } from '@/lib/meta'

export const metadata = pageMeta({
  title: 'Privacy Policy',
  description: 'How CTR Pro Coat in Lockport, LA collects and uses information from its website, quote form and online booking, and who to contact with privacy questions.',
  path: '/privacy',
})

const UPDATED = 'November 11, 2026'

export default function PrivacyPage() {
  return (
    <section className="bg-white">
      <div className="wrap max-w-3xl py-12 md:py-16">
        <Breadcrumbs items={[{ href: '/', label: 'Home' }, { href: '/privacy', label: 'Privacy Policy' }]} />
        <h1 className="h1 mt-8">Privacy Policy</h1>
        <p className="mt-3 font-semibold">Last updated: {UPDATED}</p>
        <div className="prose-copy mt-8">
          <p>This policy explains what information {site.legalName} (&quot;CTR Pro Coat,&quot; &quot;we&quot;) collects through {site.url.replace('https://', '')} and how we use it.</p>
          <h2 className="h3 mt-10">Information you give us</h2>
          <p>When you send our quote form, we receive the details you enter: your name, phone number, email address, the service you are interested in, your vehicle or boat, and your message. When you call or email us, we receive your phone number or email address and whatever you tell us.</p>
          <h2 className="h3 mt-10">Information collected automatically</h2>
          <p>Our hosting provider keeps standard server logs, which can include your IP address, browser type, the pages you request and the time of the request. We use these logs to keep the site running and secure.</p>
          <h2 className="h3 mt-10">Third-party services</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li><strong>Formspree</strong> receives quote form submissions and delivers them to our email inbox.</li>
            <li><strong>OrbisX</strong> runs our online booking page. If you book through it, the information you enter there is handled under OrbisX&apos;s own privacy policy.</li>
            <li><strong>Vercel</strong> hosts this website and processes the server logs described above.</li>
            <li><strong>Google Fonts</strong> supplies the typefaces on this site. Fonts are bundled with the site at build time, so your browser does not request them from Google.</li>
            <li><strong>Google Maps</strong> opens when you choose a directions link. Google handles that request under its own policy.</li>
            <li><strong>Facebook</strong> is linked from the site. We do not run Facebook tracking pixels here.</li>
          </ul>
          <h2 className="h3 mt-10">How we use your information</h2>
          <p>We use what you send us to answer your request, quote and schedule work, and follow up on a job. We do not sell your personal information, and we do not share it with anyone except the services above that help us run the site and our scheduling.</p>
          <h2 className="h3 mt-10">Cookies</h2>
          <p>This site does not use advertising or analytics cookies. The OrbisX booking page may set its own cookies when you use it.</p>
          <h2 className="h3 mt-10">Your choices</h2>
          <p>You can ask us what information we have from you, or ask us to delete it, by contacting us below. We keep quote requests only as long as we need them for the work or our records.</p>
          <h2 className="h3 mt-10">Children</h2>
          <p>This site is not directed to children under 13, and we do not knowingly collect information from them.</p>
          <h2 className="h3 mt-10">Contact</h2>
          <p>{site.legalName}<br />{site.address.street}, {site.address.city}, {site.address.state} {site.address.zip}<br /><a className="link" href={site.phoneHref}>{site.phone}</a> · <a className="link" href={`mailto:${site.email}`}>{site.email}</a></p>
          <p>If we change this policy, we will update the date at the top of this page.</p>
        </div>
      </div>
    </section>
  )
}
