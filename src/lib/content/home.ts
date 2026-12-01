import type { FAQ } from './types'

// Homepage copy. Confirmed facts only (see research/03-architecture-LOCK.md).
export const home = {
  metaTitle: 'Ceramic Coating & Window Tint in Lockport, LA | CTR Pro Coat',
  metaDescription:
    'Ceramic coating from $1,499, car window tinting, auto detailing, marine ceramic coating and emergency oil overspray removal at our shop on LA-1 in Lockport, LA.',
  eyebrow: 'Lockport, Louisiana · LA-1',
  h1: 'Ceramic Coating & Window Tinting in Lockport, LA',
  // Colin 2026-12-01: hero = plain list of the core services + location + number, no story.
  heroServices: ['Ceramic coating', 'Window tinting', 'Automotive detailing'],
  heroVisit: 'Visit our shop on LA-1 in Lockport.',
  trust: [
    'Ceramic coating from $1,499',
    'Glass, trim and wheel faces included',
    'Lifetime coating warranty with yearly maintenance',
    'Cars, trucks, boats and big rigs',
  ],
  services: {
    h2: 'What we do at the Lockport shop',
    body:
      'Most of our work is protection: a ceramic coating on the paint, tint on the glass, and the polishing it takes to get a finish ready for both. The rest is cleanup, from a full interior detail to pulling paint, concrete or oil overspray off a vehicle that got caught near a job site or a plant.',
  },
  process: {
    h2: 'How a ceramic coating job goes',
    intro: 'Here is the order a ceramic coating job runs in at our Lockport shop.',
    steps: [
      { name: 'Wash and decontaminate', text: 'The exterior gets a full hand wash, then iron and tar removal and a clay bar so the paint is clean down to the clear coat.' },
      { name: 'Inspect the paint', text: 'With the exterior clean, we bring the vehicle into the shop under the LED lights and check the condition of the paint for swirls, scratches and water spots.' },
      { name: 'Correct the finish', text: 'Machine polishing takes out the swirls and haze the coating would otherwise lock in.' },
      { name: 'Apply the coating', text: 'The coating goes on the paint, glass, trim and wheel faces. The yearly maintenance visit keeps the lifetime warranty active.' },
    ],
  },
  why: {
    h2: 'Why people bring their vehicles to CTR Pro Coat',
    items: [
      { h3: 'A bay lit for paint work', body: 'Our bay has a full hexagon LED ceiling. Every swirl and scratch shows under it, so we can see exactly what the paint needs before it gets corrected and coated.' },
      { h3: 'A posted starting price', body: 'Our ceramic coating services start at $1,499. That includes the glass, trim and wheel faces.' },
      { h3: 'Built for South Louisiana weather', body: 'Lovebug season, live oak sap, salt air from the Gulf and summer sun all go after clear coat. A coated finish rinses off easier and holds up better between washes.' },
      { h3: 'Boats and big rigs welcome', body: 'We coat bass boats, bay boats and center consoles, and we polish and detail semi trucks and tankers. Give the shop a call first on anything oversized so there is room for it.' },
    ],
  },
  boats: {
    h2: 'Boat ceramic coating for bayou and Gulf boats',
    body: 'Chalky gelcoat and brown waterline stains come with running out of Leeville, Fourchon and Grand Isle. We compound oxidized gelcoat back to a shine and coat it, so the next round of salt and sun has a harder time getting a grip. Bass boats with metal-flake finishes get the same care.',
  },
  about: {
    label: 'Owner-operated in Lockport',
    h2: 'One stop on LA-1 for coating, tint and repair',
    body: 'Colin Richard owns CTR Pro Coat and Elite Custom Automotive, and both are in the same building at 5609 LA-1 in Lockport. Together they work as a one-stop shop: CTR details, coats and tints your vehicle, and Elite handles tires, oil changes, lift kits and repairs. The shop sits on the bayou between Larose and Raceland, an easy drive from most of Lafourche Parish and from Houma.',
  },
  area: {
    h2: 'Serving Lafourche and Terrebonne from Lockport',
    body: 'The shop is at 5609 LA-1, right on Bayou Lafourche. Thibodaux and Houma are each about 20 miles away, and South Lafourche from Larose to Golden Meadow is a short drive down the bayou. For overspray and emergency oil cleanup we take calls from across South Louisiana.',
  },
  faqs: [
    { q: 'How much does ceramic coating cost in Lockport?', a: 'Ceramic coating at CTR Pro Coat starts at $1,499 for a new small sedan, and that includes the glass, trim and wheel faces. Larger vehicles cost more because there is more surface to coat. Call (985) 258-1414 with your year, make and model for a price.' },
    { q: 'What does a ceramic coating include at CTR Pro Coat?', a: 'Every ceramic coating job covers the paint, the glass, the trim and the wheel faces. The exterior is washed, decontaminated and corrected before the coating goes on, and it comes with a lifetime warranty when you keep up with the yearly maintenance visit.' },
    { q: 'What does the lifetime ceramic coating warranty require?', a: 'The lifetime warranty stays active as long as the vehicle comes back once a year for its maintenance service. Call the shop and we can explain the coverage before you book.' },
    { q: 'Do I need paint correction before a ceramic coating?', a: 'Most vehicles need some correction before coating. A coating locks in whatever is on the paint, so swirls and haze get polished out first. We also do paint correction on its own if you just want the gloss back.' },
    { q: 'How dark can I tint my windows in Louisiana?', a: 'Louisiana allows 25 percent light transmission on the front side windows, 25 percent on the rear side windows and 12 percent on the back glass, measured with the factory glass included. The windshield can only have a strip across the top. Our Louisiana tint law page has the full details.' },
    { q: 'Do you tint trucks and SUVs?', a: 'Yes. We tint cars, pickups and SUVs at the Lockport shop. Call or send a quote request with the vehicle and which windows you want done.' },
    { q: 'Can you coat a boat?', a: 'Yes. We coat bass boats, bay boats and center consoles, usually after compounding any oxidized gelcoat. Trailer it to the shop and we will look at the hull and quote it.' },
    { q: 'What should a plant do when employee vehicles get hit with oil overspray?', a: 'Call us before anyone tries to wipe it off or run the vehicles through a car wash, since scrubbing can grind the residue into the paint. Take photos of the vehicles where they sit. We can talk through the vehicle count, scheduling and where the work can be done.' },
    { q: 'Can paint or concrete overspray be removed without repainting?', a: 'Most paint and concrete overspray comes off the clear coat without repainting, using clay, polishing and the right cleaners for the material. Some textured plastic trim and soft materials are harder to save, and we point those out when we look the vehicle over.' },
    { q: 'Where is CTR Pro Coat located?', a: 'We are at 5609 LA-1 in Lockport, Louisiana, open Monday to Friday from 7:30 AM to 5:00 PM. The shop shares a building with Elite Custom Automotive. Call (985) 258-1414 before you head over.' },
  ] satisfies FAQ[],
  cta: { h2: 'Get a quote on your vehicle or boat', body: 'Use the quote form or call the shop and tell us what you are after.' },
}
