import Image from 'next/image'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import Reviews from '@/components/Reviews'
import { pageReviews } from '@/lib/reviews'
import Schema from '@/components/Schema'
import Faq from '@/components/Faq'
import CtaBand from '@/components/CtaBand'
import { site } from '@/config/site'
import { pageMeta } from '@/lib/meta'
import { ids, personSchema } from '@/lib/schema'
import { photos } from '@/lib/images'

export const metadata = pageMeta({
  title: 'About Our Coating Shop in Lockport, LA',
  description: 'CTR Pro Coat is an owner-operated ceramic coating, tint and detailing shop on LA-1 in Lockport, LA, run by Colin Richard alongside Elite Custom Automotive.',
  path: '/about',
})

const faqs = [
  { q: 'Who owns CTR Pro Coat?', a: 'CTR Pro Coat is owned by Colin Richard. Colin also owns Elite Custom Automotive, which works out of the same building on LA-1 in Lockport.' },
  { q: 'Is CTR Pro Coat the same business as Elite Custom Automotive?', a: 'They are two businesses with the same owner and the same address. CTR Pro Coat handles ceramic coating, window tinting, paint correction, detailing and overspray removal. Elite Custom Automotive handles tires, oil changes, lift kits and repairs.' },
  { q: 'Do I need an appointment?', a: 'Call (985) 258-1414 before you come by. Coating, correction and tint jobs are scheduled so the vehicle has a bay ready, and a quick call lets us look at your vehicle when we have time to talk.' },
]

export default function AboutPage() {
  return (
    <>
      <Schema data={[{ '@context': 'https://schema.org', '@type': 'AboutPage', url: `${site.url}/about`, name: 'About CTR Pro Coat', about: { '@id': ids.business } }, personSchema]} />
      <section className="bg-paper">
        <div className="wrap py-12 md:py-16">
          <Breadcrumbs items={[{ href: '/', label: 'Home' }, { href: '/about', label: 'About' }]} />
          <h1 className="h1 mt-8">About CTR Pro Coat in Lockport, LA</h1>
          <p className="mt-5 max-w-2xl text-lg">An owner-operated ceramic coating, tint and detailing shop at 5609 LA-1 in Lockport, Louisiana.</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_336px] lg:gap-16">
          <div className="prose-copy max-w-3xl">
            <h2 className="h2">The shop on LA-1</h2>
            <p className="mt-5">CTR Pro Coat is a coating and appearance shop in Lockport, on the stretch of LA-1 that runs along Bayou Lafourche. Colin Richard owns and runs CTR Pro Coat out of the same building as Elite Custom Automotive.</p>
            <p>The bay inside has black walls, a checkered floor and a full hexagon LED ceiling. Those lights show every swirl mark, scratch and high spot in a finish, which is what you want while you are correcting and coating paint. The honeycomb reflection you see in our photos is that ceiling, sitting in clear coat that has been polished flat.</p>
            <p>The vehicles are the ones you see on LA-1 every day: pickups that haul a boat on weekends, SUVs that sit in the sun all summer, work trucks with mud in the carpet. We also coat bass boats, bay boats and center consoles, and polish and detail semi trucks and tankers.</p>
            <h2 className="h2 mt-12">What we work on</h2>
            <p className="mt-5">Ceramic coating is the center of the business. Car coating starts at $1,499 for a new small sedan with the glass, trim and wheel faces included. Car, truck and SUV coatings carry a lifetime warranty with yearly maintenance. Call for RV pricing and coverage. Around it we do window tinting to Louisiana law, paint correction, full interior and exterior detailing, and marine ceramic coating.</p>
            <p>We also remove overspray. That covers the paint mist from a neighbor&apos;s house job, concrete splatter from a road crew, and the larger calls, like the refinery incident where roughly 100 employee vehicles were sprayed with oil and we spent about a month cleaning them.</p>
            <h2 className="h2 mt-12">The other business in the building</h2>
            <p className="mt-5">Colin also owns <a href={site.sister.url} className="link">Elite Custom Automotive</a>, in the same building. Elite Custom Automotive handles tires, oil changes, lift kits and repairs. CTR handles coating, tint and detailing, so the building works as a one-stop shop. If your truck is in for work at Elite, ask about coating or tint while it is there.</p>
          </div>
          <div className="space-y-4 self-start">
            <Image src={photos.bulletWide.src} alt={photos.bulletWide.alt} width={414} height={414} sizes="336px" className="photo border border-coal/10" />
            <Image src={photos.blackHood.src} alt={photos.blackHood.alt} width={414} height={414} sizes="336px" className="photo border border-coal/10" />
            <div className="border-t-2 border-coal pt-5">
              <h2 className="h3">Find us</h2>
              <address className="mt-2 not-italic">{site.address.street}<br />{site.address.city}, {site.address.state} {site.address.zip}</address>
              <p className="mt-2">Call for shop hours</p>
              <p className="mt-2"><a href={site.phoneHref} className="link font-bold">{site.phone}</a></p>
              <p className="mt-4"><Link href="/services" className="link">See our services</Link></p>
            </div>
          </div>
        </div>
      </section>

      <Reviews items={pageReviews.about} />
      <Faq faqs={faqs} heading="About the shop" />
      <CtaBand heading="Bring your vehicle by the shop" body="Call (985) 258-1414 with what you drive and what you want done, and we will give you a price and a day." />
    </>
  )
}
