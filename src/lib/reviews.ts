// Real Google reviews, copied word for word from the CTR Pro Coat profile on
// 2027-01-01. Never edit the wording or add one that isn't there.
export type Review = { name: string; text: string }

export const GOOGLE_REVIEWS_URL = 'https://search.google.com/local/reviews?placeid=ChIJG2FiWp3jIIYRiMfcUKo7NOk'

const paige: Review = { name: 'Paige Sevin', text: 'Colin’s knowledge of materials and commitment to quality set him apart. He took an after-hours call for an emergency interior detail and had it done first thing the next morning. The results spoke for themselves! Afterwards I had him come back to detail and wax a boat and clean/treat a car hauler with salt corrosion. His professionalism, efficiency, and pride in his work make him highly recommendable.' }
const paul: Review = { name: 'Paul Babin', text: 'Got my wife’s windows tinted they did a great job. Good price and friendly people.' }
const luis: Review = { name: 'Luis Guevara', text: 'Best coating installer  in Lockport ! after checking around I find that the extra money I paid was worth it .' }
const mitzi: Review = { name: 'Mitzi Chauvin', text: 'Very pleased with the staff and very professional and by far the best detailed I ever had. I will be back. Thank you all' }
const bubba: Review = { name: 'Bubba King', text: 'You pay for what you get. Great professional service, if you need a professional cleaning then this is your place. Highly recommended!' }
const hooka: Review = { name: 'Hooka Mania', text: 'Took care of me last minute, and did an excellent detail on my truck shoutout to these guys' }

/** Reviews by page slug. */
export const pageReviews: Record<string, Review[]> = {
  home: [luis, paul, mitzi],
  about: [paige],
  'ceramic-coating': [luis],
  'ceramic-coating-houma-la': [luis],
  'ceramic-coating-thibodaux-la': [luis],
  'window-tinting': [paul],
  'window-tinting-houma-la': [paul],
  'window-tinting-thibodaux-la': [paul],
  'auto-detailing': [mitzi, hooka, bubba],
  'boat-ceramic-coating': [paige],
}
