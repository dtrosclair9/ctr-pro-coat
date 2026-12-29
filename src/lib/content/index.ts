import type { ServicePageContent } from './types'
import { residentialCommercialWindowTinting } from './residential-commercial-window-tinting'
import { semiTruckDetailing } from './semi-truck-detailing-aluminum-polishing'
import { ceramicCoating } from './ceramic-coating'
import { paintCorrection } from './paint-correction'
import { boatCeramicCoating } from './boat-ceramic-coating'
import { autoDetailing } from './auto-detailing'
import { windowTinting } from './window-tinting'
import { windowTintingHouma } from './window-tinting-houma'
import { windowTintingThibodaux } from './window-tinting-thibodaux'
import { oversprayRemoval } from './overspray-removal'
import { emergencyOilOverspray } from './emergency-oil-overspray'
import { ceramicCoatingHouma } from './ceramic-coating-houma'
import { ceramicCoatingThibodaux } from './ceramic-coating-thibodaux'

export const servicePages: ServicePageContent[] = [
  ceramicCoating,
  windowTinting,
  residentialCommercialWindowTinting,
  paintCorrection,
  autoDetailing,
  boatCeramicCoating,
  semiTruckDetailing,
  oversprayRemoval,
  emergencyOilOverspray,
  ceramicCoatingHouma,
  ceramicCoatingThibodaux,
  windowTintingHouma,
  windowTintingThibodaux,
]

export const getServicePage = (slug: string) => servicePages.find((p) => p.slug === slug)

const TITLES: Record<string, string> = {
  'ceramic-coating': 'Ceramic Coating',
  'window-tinting': 'Window Tinting',
  'residential-commercial-window-tinting': 'Residential & Commercial Window Tinting',
  'semi-truck-detailing-aluminum-polishing': 'Semi Truck & Tanker Polishing',
  'paint-correction': 'Paint Correction',
  'auto-detailing': 'Auto Detailing',
  'boat-ceramic-coating': 'Marine Ceramic Coating',
  'overspray-removal-louisiana': 'Overspray Removal',
  'emergency-oil-overspray-removal-louisiana': 'Emergency Oil & Fallout Removal',
  'ceramic-coating-houma-la': 'Ceramic Coating in Houma',
  'ceramic-coating-thibodaux-la': 'Ceramic Coating in Thibodaux',
  'window-tinting-houma-la': 'Window Tinting in Houma',
  'window-tinting-thibodaux-la': 'Window Tinting in Thibodaux',
  'louisiana-window-tint-law': 'Louisiana Window Tint Law',
}

export const titleFor = (slug: string) => TITLES[slug] ?? slug
export const hrefFor = (slug: string) => (slug === 'louisiana-window-tint-law' ? '/louisiana-window-tint-law' : `/services/${slug}`)
