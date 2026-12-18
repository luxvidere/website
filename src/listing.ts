export const photos = [
  {
    id: 'skyline',
    src: '/photos/skyline.jpg',
    webp: '/photos/skyline.webp',
    width: 1572,
    height: 810,
    alt: 'City skyline at sunset: old town, cathedral and Kirchberg skyline',
    caption: 'City skyline at sunset',
  },
  {
    id: 'loggia',
    src: '/photos/loggia.jpg',
    webp: '/photos/loggia.webp',
    width: 792,
    height: 810,
    alt: 'Covered wrap-around loggia with lounge seating',
    caption: 'Covered wrap-around loggia',
  },
  {
    id: 'living',
    src: '/photos/living.jpg',
    webp: '/photos/living.webp',
    width: 687,
    height: 360,
    alt: 'Living and dining room, open kitchen',
    caption: 'Living and dining room, open kitchen',
  },
  {
    id: 'sunrise',
    src: '/photos/sunrise.jpg',
    webp: '/photos/sunrise.webp',
    width: 684,
    height: 360,
    alt: 'Sunrise from the loggia',
    caption: 'Sunrise from the loggia',
  },
  {
    id: 'pool',
    src: '/photos/pool.jpg',
    webp: '/photos/pool.webp',
    width: 687,
    height: 360,
    alt: "Residents' indoor pool",
    caption: "Residents' indoor pool",
  },
] as const

export type Photo = (typeof photos)[number]

export const highlights = [
  {
    title: 'The view.',
    text: 'Old town, cathedral and Kirchberg skyline from the living room and the loggia.',
  },
  {
    title: 'Shopping by elevator.',
    text: "Cloche d'Or Shopping Center below: 100+ shops, restaurants, Auchan.",
  },
  {
    title: 'Tram at the door.',
    text: 'T1 from Lycée Vauban: central station ≈ 11 min, city centre ≈ 17 min, airport direct.',
  },
  {
    title: 'Pool and fitness.',
    text: "Residents' indoor pool, gym and terraces at the base of the towers.",
  },
  {
    title: 'Park and schools.',
    text: 'Parc de Gasperich (16.6 ha) and the French Lycée Vauban next door.',
  },
  {
    title: 'Parking and storage.',
    text: 'Two indoor parking spaces and two cellars on level −2.',
  },
  {
    title: 'Comfort.',
    text: 'Underfloor heating, cooling, triple glazing, home automation, electric blinds.',
  },
] as const

export const facts = [
  { label: 'Address', value: '23, bd F.W. Raiffeisen, L-2411 Luxembourg' },
  { label: 'Floor', value: '11th of Tour 2 (15th in the deed)' },
  { label: 'Living area', value: '170.89 m²' },
  { label: 'Loggia', value: '49.9 m², covered' },
  { label: 'Living/kitchen', value: '79.9 m², open plan' },
  { label: 'Bedrooms', value: '3 (15 to 18 m² each)' },
  { label: 'Shower rooms', value: '2, plus guest WC' },
  { label: 'Parking', value: '2 indoor, level −2' },
  { label: 'Cellars', value: '2 (8.5 m² each)' },
  { label: 'Delivered', value: '2021' },
  { label: 'Energy class', value: 'AAA (building spec.)' },
  { label: 'Charges', value: '≈ €1,220 / month' },
] as const

export const viewingMailto =
  'mailto:juljen@luxvidere.com?subject=Zenith%2C%2011th%20floor%20%E2%80%94%20Viewing%20enquiry'
