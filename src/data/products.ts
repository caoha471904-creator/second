export type CategoryKey = 'all' | 'bifold' | 'vertical' | 'womens' | 'cardholder';

export interface WalletColor {
  id: string;
  name: string;
  hex: string;
  filter: string;
}

export interface WalletProduct {
  id: string;
  name: string;
  category: Exclude<CategoryKey, 'all'>;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  tag?: string;
  image: string;
  imageClass?: string;
  shortDesc: string;
  description: string;
  material: string;
  dimensions: string;
  capacity: string;
  craftNote: string;
  colors: WalletColor[];
  defaultColorId: string;
}

export interface CartItem {
  productId: string;
  colorId: string;
  colorName: string;
  colorHex: string;
  colorFilter: string;
  name: string;
  categoryLabel: string;
  image: string;
  imageClass?: string;
  price: number;
  quantity: number;
}

export interface CustomerReview {
  id: string;
  author: string;
  city: string;
  productName: string;
  rating: number;
  date: string;
  comment: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_leather_wallet_1797870059122.jpg';
export const BRAND_STORY_IMAGE = '/src/assets/images/brand_story_artisan_1797870060276.jpg';

const IMG_BIFOLD = '/src/assets/images/wallet_bifold_classic_1797870057086.jpg';
const IMG_VERTICAL = '/src/assets/images/wallet_vertical_slim_1797870059787.jpg';
const IMG_WOMENS = '/src/assets/images/wallet_womens_long_1797870059883.jpg';
const IMG_CARDHOLDER = '/src/assets/images/wallet_cardholder_minimal_1797870058801.jpg';

export const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'bifold', label: 'Bifold' },
  { key: 'vertical', label: 'Vertical' },
  { key: 'womens', label: 'Women’s' },
  { key: 'cardholder', label: 'Cardholder' },
];

export const PRODUCTS: WalletProduct[] = [
  {
    id: 'velo-siena-bifold',
    name: 'Siena Classic Bifold',
    category: 'bifold',
    categoryLabel: 'Bifold',
    price: 55,
    originalPrice: 65,
    rating: 4.9,
    reviewCount: 142,
    tag: 'Bestseller',
    image: IMG_BIFOLD,
    shortDesc: 'Full-grain Italian veg-tan leather, hand saddle-stitched.',
    description:
      'Our signature horizontal bifold combines a slim, tailored silhouette with a supple lambskin interior. Every seam is stitched by hand using waxed French linen thread for lasting strength and a rich patina that deepens with age.',
    material: 'Tuscan Veg-Tan Full-Grain Leather',
    dimensions: '11.2 × 9.0 × 1.2 cm',
    capacity: '6 card slots · 2 bill compartments · 2 slip pockets',
    craftNote: '14 hours of hand-finishing in our atelier',
    defaultColorId: 'cognac',
    colors: [
      { id: 'cognac', name: 'Cognac Brown', hex: '#8B5A2B', filter: 'none' },
      { id: 'espresso', name: 'Espresso', hex: '#3D2618', filter: 'brightness(0.84) contrast(1.12) saturate(0.72)' },
      { id: 'obsidian', name: 'Obsidian Black', hex: '#1F1D1B', filter: 'grayscale(0.95) brightness(0.88) contrast(1.14)' },
      { id: 'tan', name: 'Honey Tan', hex: '#B47D48', filter: 'brightness(1.06) saturate(1.15) sepia(0.14)' },
    ],
  },
  {
    id: 'velo-nocturne-vertical',
    name: 'Nocturne Pebble Vertical',
    category: 'vertical',
    categoryLabel: 'Vertical',
    price: 59,
    rating: 4.9,
    reviewCount: 98,
    tag: 'New Arrival',
    image: IMG_VERTICAL,
    shortDesc: 'Scratch-resistant pebbled calfskin designed for coat pockets.',
    description:
      'A slender portrait bifold cut from naturally textured German calfskin that resists daily scuffs. Every edge is hand-painted and burnished across four coats of heated beeswax for a crisp, enduring finish.',
    material: 'German Pebbled Calfskin',
    dimensions: '9.4 × 11.8 × 1.1 cm',
    capacity: '8 card slots · 2 full-length bill pockets · 1 ID window',
    craftNote: 'Four-coat hand-burnished beeswax edges',
    defaultColorId: 'espresso',
    colors: [
      { id: 'espresso', name: 'Roasted Espresso', hex: '#3C2A21', filter: 'none' },
      { id: 'charcoal', name: 'Obsidian Ash', hex: '#2B2B29', filter: 'grayscale(0.86) contrast(1.08) brightness(0.95)' },
      { id: 'chestnut', name: 'Chestnut', hex: '#6E4427', filter: 'sepia(0.28) saturate(1.25) brightness(1.03)' },
    ],
  },
  {
    id: 'velo-claire-long',
    name: 'Claire Continental Wallet',
    category: 'womens',
    categoryLabel: 'Women’s',
    price: 79,
    originalPrice: 92,
    rating: 5.0,
    reviewCount: 116,
    tag: 'Bestseller',
    image: IMG_WOMENS,
    shortDesc: 'Long flap silhouette with brushed brass clasp; fits a phone.',
    description:
      'Smooth French calfskin meets a minimalist solid-brass clasp. Inside, thoughtfully divided compartments keep flat bills, passport, cards, and a standard smartphone neatly organized from desk to evening.',
    material: 'Smooth French Nappa Calfskin',
    dimensions: '19.5 × 9.8 × 2.0 cm',
    capacity: '12 card slots · 3 bill compartments · 1 zip coin pocket',
    craftNote: 'Anti-tarnish brushed solid brass hardware',
    defaultColorId: 'oxblood',
    colors: [
      { id: 'oxblood', name: 'Oxblood Cognac', hex: '#7A3B26', filter: 'none' },
      { id: 'noir', name: 'Classic Noir', hex: '#1C1917', filter: 'grayscale(0.96) brightness(0.86) contrast(1.16)' },
      { id: 'caramel', name: 'Warm Caramel', hex: '#A66C3E', filter: 'brightness(1.06) sepia(0.2) saturate(1.18)' },
    ],
  },
  {
    id: 'velo-arc-cardholder',
    name: 'Arc Minimal Cardholder',
    category: 'cardholder',
    categoryLabel: 'Cardholder',
    price: 29,
    rating: 4.8,
    reviewCount: 204,
    image: IMG_CARDHOLDER,
    shortDesc: 'Ultra-thin 4mm profile with curved quick-draw card slots.',
    description:
      'Built for effortless everyday carry. Gently arched, hand-beveled pockets let you slide out essential cards with one thumb while disappearing cleanly into a front pocket without adding bulk.',
    material: 'Drum-Dyed Full-Grain Cowhide',
    dimensions: '10.2 × 7.2 × 0.4 cm',
    capacity: '4 card slots · 1 center pocket for folded notes',
    craftNote: 'Featherweight construction at just 28 grams',
    defaultColorId: 'obsidian',
    colors: [
      { id: 'obsidian', name: 'Matte Obsidian', hex: '#1C1917', filter: 'none' },
      { id: 'ash', name: 'Warm Ash', hex: '#57534E', filter: 'brightness(1.14) contrast(0.94)' },
      { id: 'walnut', name: 'Smoked Walnut', hex: '#5C3A21', filter: 'sepia(0.55) saturate(1.35) brightness(1.04)' },
    ],
  },
  {
    id: 'velo-atelier-bifold',
    name: 'Atelier Noir Bifold',
    category: 'bifold',
    categoryLabel: 'Bifold',
    price: 62,
    rating: 4.9,
    reviewCount: 74,
    tag: 'Limited Run',
    image: IMG_BIFOLD,
    imageClass: '-scale-x-100 scale-[1.06]',
    shortDesc: 'Obsidian finish with discreet integrated RFID shielding.',
    description:
      'A refined evolution of our classic bifold, engineered 18% slimmer for modern carry. An invisible RFID-blocking lining safeguards contactless cards while preserving the soft hand-feel of pull-up Italian leather.',
    material: 'Italian Pull-Up Leather & RFID Shield Lining',
    dimensions: '11.0 × 8.8 × 1.0 cm',
    capacity: '6 card slots · 2 bill pockets · RFID protected',
    craftNote: 'Delivered in a custom pine gift box',
    defaultColorId: 'obsidian',
    colors: [
      { id: 'obsidian', name: 'Obsidian Black', hex: '#1C1917', filter: 'grayscale(0.94) brightness(0.86) contrast(1.15)' },
      { id: 'cognac', name: 'Saddle Cognac', hex: '#8B5A2B', filter: 'none' },
      { id: 'taupe', name: 'Smoke Taupe', hex: '#6B6056', filter: 'grayscale(0.65) brightness(0.98) contrast(1.03)' },
    ],
  },
  {
    id: 'velo-verona-vertical',
    name: 'Verona Chestnut Vertical',
    category: 'vertical',
    categoryLabel: 'Vertical',
    price: 64,
    rating: 4.8,
    reviewCount: 63,
    image: IMG_VERTICAL,
    imageClass: 'scale-[1.09] object-[50%_46%]',
    shortDesc: 'Warm chestnut grain with a structured, slim-fold profile.',
    description:
      'Tailored for admirers of rich heritage browns in a clean vertical layout. The supple pebbled hide holds its crisp architectural posture through years of daily travel and pocket wear.',
    material: 'European Pebbled Calfskin',
    dimensions: '9.2 × 11.5 × 1.0 cm',
    capacity: '7 card slots · 2 full bill pockets · 1 receipt slot',
    craftNote: 'Complimentary lifetime leather conditioning in-store',
    defaultColorId: 'chestnut',
    colors: [
      { id: 'chestnut', name: 'Chestnut Brown', hex: '#6E4427', filter: 'sepia(0.32) saturate(1.45) brightness(1.06)' },
      { id: 'espresso', name: 'Dark Espresso', hex: '#3C2A21', filter: 'none' },
      { id: 'slate', name: 'Graphite Slate', hex: '#3F3F3D', filter: 'grayscale(0.9) contrast(1.06) brightness(0.96)' },
    ],
  },
  {
    id: 'velo-elise-clutch',
    name: 'Elise Heritage Clutch',
    category: 'womens',
    categoryLabel: 'Women’s',
    price: 85,
    rating: 4.9,
    reviewCount: 89,
    tag: 'Limited Run',
    image: IMG_WOMENS,
    imageClass: 'scale-[1.08] object-[50%_54%]',
    shortDesc: 'Classic noir box calfskin crafted for effortless elegance.',
    description:
      'Designed for timeless poise from morning meetings to dinner reservations. A tailored front flap seals smoothly over the antique brass clasp, keeping essentials protected inside a velvety suede-lined interior.',
    material: 'Full-Grain Box Calf Leather',
    dimensions: '19.5 × 9.8 × 1.9 cm',
    capacity: '12 card slots · 3 bill compartments · 1 zip coin pouch',
    craftNote: 'Soft suede lining shields phone screens from scratches',
    defaultColorId: 'noir',
    colors: [
      { id: 'noir', name: 'Heritage Noir', hex: '#1C1917', filter: 'grayscale(0.96) brightness(0.84) contrast(1.18)' },
      { id: 'oxblood', name: 'Oxblood Cognac', hex: '#7A3B26', filter: 'none' },
      { id: 'sand', name: 'Warm Sand', hex: '#B08968', filter: 'brightness(1.1) sepia(0.28) saturate(0.88)' },
    ],
  },
  {
    id: 'velo-solis-cardholder',
    name: 'Solis Espresso Cardholder',
    category: 'cardholder',
    categoryLabel: 'Cardholder',
    price: 34,
    originalPrice: 39,
    rating: 4.9,
    reviewCount: 158,
    image: IMG_CARDHOLDER,
    imageClass: 'scale-[1.08] object-[50%_52%]',
    shortDesc: 'Smoked walnut waxed hide with five smart everyday slots.',
    description:
      'Compact, tactile, and unmistakably handcrafted. The Solis pairs richly oiled pull-up leather with crisp saddle stitching to organize daily cards, ID, and folded cash with quiet refinement.',
    material: 'Waxed Crazy Horse Full-Grain Leather',
    dimensions: '10.3 × 7.4 × 0.5 cm',
    capacity: '4 card slots · 1 deep center pocket',
    craftNote: '100% hand-sewn with 0.55mm waxed linen cord',
    defaultColorId: 'walnut',
    colors: [
      { id: 'walnut', name: 'Smoked Walnut', hex: '#5C3A21', filter: 'sepia(0.58) saturate(1.42) brightness(1.06)' },
      { id: 'obsidian', name: 'Obsidian Black', hex: '#1C1917', filter: 'none' },
      { id: 'charcoal', name: 'Warm Ash', hex: '#57534E', filter: 'brightness(1.14) contrast(0.95)' },
    ],
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Daniel Nguyen',
    city: 'Ho Chi Minh City',
    productName: 'Siena Classic Bifold',
    rating: 5,
    date: 'November 2026',
    comment:
      'You notice the weight and aroma of real full-grain hide the moment you unbox it. Six months in, the leather has softened beautifully into a deep honey patina and every stitch still looks immaculate.',
  },
  {
    id: 'rev-2',
    author: 'Hannah Tran',
    city: 'Singapore',
    productName: 'Claire Continental Wallet',
    rating: 5,
    date: 'December 2026',
    comment:
      'The oxblood cognac looks even richer in person than in photos. The brass clasp clicks shut with real confidence, and it comfortably holds my phone and cards so it doubles as an evening clutch.',
  },
  {
    id: 'rev-3',
    author: 'Marcus Bennett',
    city: 'Melbourne',
    productName: 'Arc Minimal Cardholder',
    rating: 5,
    date: 'October 2026',
    comment:
      'Thin, purposeful, and beautifully edged. It arrived in a solid wooden presentation box with a cotton dust bag and care card. I ordered a second one a week later as a birthday gift for my brother.',
  },
];

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
