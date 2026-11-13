// Real CTR Pro Coat job photos (Facebook-saved, 414x414). Every alt describes what is
// actually in frame (checked on an EXIF-corrected contact sheet, 2026-11-11).
// Display rule: never render one of these wider than ~420 CSS px.
export type Photo = { src: string; alt: string }

const p = (file: string, alt: string): Photo => ({ src: `/images/work/${file}.jpg`, alt })

export const photos = {
  ctrVan: p('ctr-pro-coat-wrapped-van', 'CTR Pro Coat work van with the red and black ceramic coating wrap'),
  corvetteHex: p('red-corvette-c8-hex-bay', 'Red C8 Corvette under the hexagon light ceiling at CTR Pro Coat in Lockport'),
  corvetteOutdoor: p('red-corvette-c8-front-outdoor', 'Front of a red C8 Corvette parked outside the CTR Pro Coat shop'),
  mustangHex: p('blue-mustang-gt-hex-bay', 'Blue Ford Mustang GT in the CTR Pro Coat bay with the honeycomb lights reflected in the paint'),
  mustangHood: p('blue-mustang-hood-honeycomb', 'Close view of a blue Mustang hood reflecting the hexagon ceiling lights'),
  cadillacGrille: p('black-cadillac-ct5-grille', 'Front grille of a black Cadillac CT5 sedan inside the CTR Pro Coat shop'),
  cadillacRear: p('black-cadillac-ct5-rear', 'Rear view of a black Cadillac CT5 with glossy paint under the shop lights'),
  blackFender: p('black-wheel-fender-gloss', 'Glossy black front fender and wheel with honeycomb light reflections'),
  f250Front: p('black-f250-front-hex', 'Front of a black Ford F-250 Super Duty reflecting the hexagon light ceiling'),
  f250Side: p('black-f250-side-hex', 'Black Ford F-250 Super Duty on the checkered shop floor at CTR Pro Coat'),
  blackHood: p('black-hood-honeycomb-reflection', 'Black hood with a full honeycomb reflection from the shop light ceiling'),
  redHood: p('red-hood-honeycomb-reflection', 'Red hood showing a sharp hexagon light reflection after coating'),
  silveradoFront: p('white-silverado-hd-front', 'Front grille of a white Chevrolet Silverado HD in the CTR Pro Coat bay'),
  silveradoOutdoor: p('white-silverado-hd-outdoor', 'White Chevrolet Silverado HD parked outside the shop on LA-1'),
  redSilverado: p('red-silverado-outdoor', 'Red Chevrolet Silverado pickup parked outside the CTR Pro Coat building'),
  yukonHex: p('grey-yukon-hex-bay', 'Grey GMC Yukon under the hexagon lights at CTR Pro Coat'),
  tahoeHex: p('grey-suburban-hex-bay', 'Grey Chevrolet SUV with honeycomb reflections across the hood and windshield'),
  blueTruck: p('blue-truck-front-reflection', 'Dark blue Ford with the honeycomb ceiling reflected across the paint'),
  blueHood: p('blue-hood-closeup-reflection', 'Close view of deep blue paint reflecting the hexagon shop lights'),
  blackDoor: p('black-door-panel-reflection', 'Black door panel and mirror reflecting the hexagon light ceiling'),
  whitePanel: p('white-panel-reflection', 'White hood and fender with the honeycomb light pattern reflected in the clear coat'),
  porscheRear: p('white-porsche-rear-quarter', 'Rear quarter of a white Porsche Panamera in the CTR Pro Coat bay'),
  porscheSide: p('white-porsche-panamera-side', 'Side of a white Porsche Panamera under the hexagon lights'),
  redPorsche: p('red-porsche-hex-bay', 'Red Porsche in the CTR Pro Coat shop with honeycomb reflections on the fender'),
  rangeRover: p('white-range-rover-hex-bay', 'White Range Rover Sport inside the CTR Pro Coat shop'),
  tesla: p('red-tesla-hex-bay', 'Red Tesla Model Y in the CTR Pro Coat bay with hexagon reflections on the hood'),
  challenger: p('red-challenger-hex-bay', 'Red Dodge Challenger on the checkered shop floor at CTR Pro Coat'),
  challengerFront: p('red-challenger-front', 'Front of a red Dodge Challenger with the honeycomb ceiling reflected on the hood'),
  lincoln: p('white-lincoln-hex-bay', 'White Lincoln SUV in the CTR Pro Coat bay'),
  cadillacSuv: p('black-escalade-hex-bay', 'Black Cadillac SUV with glossy paint under the hexagon ceiling'),
  bmw: p('red-bmw-hex-bay', 'Front of a red BMW M car inside the CTR Pro Coat shop'),
  utv: p('red-utv-outside-shop', 'Red CFMoto UTV parked outside the CTR Pro Coat shop'),
  blackSuvOutdoor: p('black-suv-outdoor', 'Black SUV photographed outside the shop on a clear day'),
  blackSuvSide: p('black-suv-side-outdoor', 'Black SUV side profile outside the CTR Pro Coat building'),
  blackSuvGlass: p('black-suv-side-glass', 'Side glass and roofline of a black SUV reflecting the sky'),
  silverSuvGlass: p('silver-suv-side-glass', 'Side glass and door of a silver SUV outside the shop'),
  // Marine
  bulletWide: p('bass-boat-outside-shop-wide', 'Bullet bass boat on its trailer in front of the CTR Pro Coat shop in Lockport'),
  bulletOutside: p('bullet-bass-boat-outside-shop', 'Bullet bass boat bow outside the CTR Pro Coat building'),
  bulletTrailer: p('bullet-bass-boat-trailer', 'Silver and blue Bullet bass boat on a trailer inside the shop'),
  bulletDecal: p('bullet-bass-boat-metalflake-decal', 'Close view of blue metal-flake gelcoat and the Bullet logo on a bass boat'),
  seacatHull: p('seacat-hull-black-gelcoat', 'Black gelcoat hull of a Sea Cat boat on its trailer'),
  seacatStern: p('seacat-stern-gelcoat', 'Stern of a Sea Cat boat with glossy gelcoat inside the shop'),
  blackjackHull: p('blackjack-256-teal-hull', 'Teal Blackjack 256 center console with a glossy hull'),
  blackjackConsole: p('blackjack-256-console', 'Console and T-top of a Blackjack 256 bay boat'),
  sportsmanHull: p('sportsman-hull-blue-gelcoat', 'Light blue gelcoat hull of a Sportsman boat outside the shop'),
  mercury: p('mercury-outboard-cowling', 'Black Mercury outboard cowling with a deep gloss finish'),
  yamaha: p('yamaha-outboard-cowling', 'White Yamaha outboard cowling after cleaning and coating'),
  tracker: p('tracker-boat-in-bay', 'Red Tracker fishing boat on a trailer under the hexagon lights'),
  centerConsole: p('center-console-hull-shop', 'Center console hull reflecting the inside of the CTR Pro Coat shop'),
  // Interiors / heavy trucks
  truckFloor: p('truck-interior-floor-detail', 'Truck cab with the seats removed for a deep interior cleaning'),
  genesisInterior: p('genesis-interior-tan-leather', 'Tan leather seats and console of a Genesis SUV after interior detailing'),
  tanSeats: p('tan-leather-rear-seats', 'Clean tan leather rear seats in a full-size truck'),
  escaladeInterior: p('escalade-rear-seat-interior', 'Rear seats and screens of a full-size SUV after an interior detail'),
  dashSeats: p('interior-dash-and-seats', 'Front seats and dashboard of a newer SUV after interior cleaning'),
  semiChrome: p('black-semi-chrome-polish', 'Black semi truck with polished chrome outside the shop'),
  semiWheel: p('semi-wheel-chrome-polish', 'Polished aluminum wheels and fenders on a semi truck'),
  peterbilt: p('peterbilt-semi-outside-shop', 'Purple Peterbilt semi truck parked beside the shop'),
  kenworth: p('white-kenworth-truck', 'White Kenworth work truck parked outside'),
  superDuty: p('white-super-duty-lifted-hex-bay', 'Grey Ford Super Duty with honeycomb reflections across the doors in the CTR Pro Coat bay'),
  semiWheelsRed: p('semi-polished-wheels-red-hubs', 'Polished aluminum semi truck wheels with red hub covers outside the shop'),
  tankerSide: p('polished-tanker-side', 'Side of a polished aluminum tanker trailer parked outside the shop'),
  tanker: p('polished-aluminum-tanker', 'Polished aluminum tank trailer on a truck outside the shop'),
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof photos

/** Per-page photo sets. Order = render order. No page repeats a photo inside its own set. */
export const pagePhotos: Record<string, PhotoKey[]> = {
  home: ['corvetteHex', 'blackHood', 'bulletWide', 'mustangHex', 'redHood', 'blackjackHull', 'f250Front', 'semiChrome', 'porscheSide'],
  'ceramic-coating': ['redHood', 'f250Front', 'mustangHood', 'cadillacGrille', 'yukonHex', 'porscheRear'],
  'ceramic-coating-houma-la': ['silveradoFront', 'blackFender', 'rangeRover', 'challengerFront', 'cadillacSuv'],
  'ceramic-coating-thibodaux-la': ['redSilverado', 'tahoeHex', 'whitePanel', 'tesla', 'superDuty'],
  'window-tinting': ['blackSuvGlass', 'cadillacSuv', 'blackSuvSide', 'lincoln'],
  'window-tinting-houma-la': ['blackSuvOutdoor', 'cadillacRear', 'silverSuvGlass', 'yukonHex', 'rangeRover'],
  'window-tinting-thibodaux-la': ['blackDoor', 'silveradoOutdoor', 'bmw', 'tahoeHex', 'porscheSide'],
  'paint-correction': ['blueHood', 'blueTruck', 'blackDoor', 'whitePanel', 'redPorsche'],
  'auto-detailing': ['truckFloor', 'genesisInterior', 'escaladeInterior', 'tanSeats', 'dashSeats', 'semiWheel'],
  'boat-ceramic-coating': ['bulletDecal', 'blackjackHull', 'seacatHull', 'mercury', 'sportsmanHull', 'tracker', 'yamaha'],
  'overspray-removal-louisiana': ['whitePanel', 'f250Side', 'challenger', 'blackFender', 'corvetteOutdoor'],
  'emergency-oil-overspray-removal-louisiana': ['tankerSide', 'kenworth', 'semiChrome', 'peterbilt', 'semiWheel'],
}

export const galleryPhotos: PhotoKey[] = [
  'corvetteHex', 'mustangHex', 'blackHood', 'bulletWide', 'f250Front', 'redHood', 'blackjackHull', 'porscheSide',
  'cadillacGrille', 'semiChrome', 'yukonHex', 'bulletDecal', 'challengerFront', 'genesisInterior', 'rangeRover',
  'seacatHull', 'blueTruck', 'tesla', 'mercury', 'lincoln', 'peterbilt', 'redPorsche', 'tanker', 'sportsmanHull',
  'silveradoFront', 'tahoeHex', 'escaladeInterior', 'yamaha', 'bmw', 'cadillacSuv', 'semiWheel', 'blackjackConsole',
  'corvetteOutdoor', 'tracker', 'whitePanel', 'utv',
]
