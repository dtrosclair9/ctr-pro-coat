// Single source of truth for NAP + URLs. Every canonical, OG url, sitemap entry and
// schema @id reads from site.url. Confirmed by Colin Richard 2026-11-11 (iMessage).
export const site = {
  name: 'CTR Pro Coat',
  legalName: 'CTR Pro Coat LLC',
  url: 'https://ctrprocoat.com',
  owner: 'Colin Richard',
  phone: '(985) 258-1414',
  phoneRaw: '+19852581414',
  phoneHref: 'tel:+19852581414',
  email: 'ctrprocoat@gmail.com',
  // Test recipient until launch (CLAUDE.md): swap to site.email before go-live.
  formRecipientNote: 'daynetrosclair@icloud.com (testing)',
  address: {
    street: '5609 LA-1',
    city: 'Lockport',
    state: 'LA',
    zip: '70374',
    parish: 'Lafourche Parish',
  },
  geo: { lat: 29.6446, lng: -90.5414 },
  // UNCONFIRMED — do not render until Colin confirms
  hours: { days: 'Monday to Friday', open: '07:30', close: '17:00', display: 'Mon to Fri, 7:30 AM to 5:00 PM' },
  // OrbisX online booking (from CTR's Facebook page, fbclid stripped). Dayne 2026-11-11.
  booking: 'https://orbisx.ca/app/booknow/VSSpn',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=CTR%20Pro%20Coat%2C%205609%20LA-1%2C%20Lockport%2C%20LA%2070374',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100063679146650',
  },
  sister: { name: 'Elite Custom Automotive', url: 'https://elitecustomauto.co' },
  description:
    'CTR Pro Coat is a ceramic coating, window tinting and auto detailing shop on LA-1 in Lockport, Louisiana. It also offers on-site home and business window tint across Lafourche and Terrebonne, car waxing, RV and marine ceramic coating, semi truck and aluminum tanker detailing and polishing, paint correction, overspray removal, and emergency oil and industrial fallout cleanup.',
  // Colin 2026-12-01 call: never name the coating brand. Price includes glass, trim and wheel faces.
  ceramic: { startingAt: 1499, includes: 'paint, glass, trim and wheel faces', warranty: 'Lifetime warranty with yearly maintenance' },
}

export type ServiceKey =
  | 'ceramic-coating'
  | 'window-tinting'
  | 'residential-commercial-window-tinting'
  | 'semi-truck-detailing-aluminum-polishing'
  | 'paint-correction'
  | 'auto-detailing'
  | 'boat-ceramic-coating'
  | 'overspray-removal-louisiana'
  | 'emergency-oil-overspray-removal-louisiana'

export const services: { key: ServiceKey; nav: string; short: string; href: string }[] = [
  { key: 'ceramic-coating', nav: 'Ceramic Coating', short: 'Ceramic coating for cars, trucks, SUVs and RVs', href: '/services/ceramic-coating' },
  { key: 'window-tinting', nav: 'Window Tinting', short: 'Car, truck and SUV tint installed to Louisiana law', href: '/services/window-tinting' },
  { key: 'residential-commercial-window-tinting', nav: 'Residential & Commercial Tint', short: 'Home and business window film installed on site', href: '/services/residential-commercial-window-tinting' },
  { key: 'paint-correction', nav: 'Paint Correction', short: 'Swirl and scratch removal that brings back the gloss', href: '/services/paint-correction' },
  { key: 'auto-detailing', nav: 'Auto Detailing', short: 'Full interior and exterior detailing, plus car waxing', href: '/services/auto-detailing' },
  { key: 'boat-ceramic-coating', nav: 'Marine Ceramic Coating', short: 'Gelcoat protection for marine vessels', href: '/services/boat-ceramic-coating' },
  { key: 'semi-truck-detailing-aluminum-polishing', nav: 'Semi Truck & Tanker Polishing', short: 'Semi truck and aluminum tanker detailing and polishing', href: '/services/semi-truck-detailing-aluminum-polishing' },
  { key: 'overspray-removal-louisiana', nav: 'Overspray Removal', short: 'Paint, concrete and tar overspray off your vehicle', href: '/services/overspray-removal-louisiana' },
  { key: 'emergency-oil-overspray-removal-louisiana', nav: 'Emergency Oil & Fallout Removal', short: 'Emergency oil overspray and industrial fallout removal for plant lots', href: '/services/emergency-oil-overspray-removal-louisiana' },
]

export const cityPages = [
  { slug: 'ceramic-coating-houma-la', service: 'ceramic-coating' as ServiceKey, city: 'Houma', parish: 'Terrebonne Parish' },
  { slug: 'ceramic-coating-thibodaux-la', service: 'ceramic-coating' as ServiceKey, city: 'Thibodaux', parish: 'Lafourche Parish' },
  { slug: 'window-tinting-houma-la', service: 'window-tinting' as ServiceKey, city: 'Houma', parish: 'Terrebonne Parish' },
  { slug: 'window-tinting-thibodaux-la', service: 'window-tinting' as ServiceKey, city: 'Thibodaux', parish: 'Lafourche Parish' },
]

export const serviceAreaTowns = [
  'Lockport', 'Larose', 'Cut Off', 'Galliano', 'Golden Meadow', 'Raceland', 'Mathews',
  'Thibodaux', 'Houma', 'Gray', 'Bayou Blue', 'Des Allemands',
]
