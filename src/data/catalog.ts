export type CakeCategory =
  | 'all'
  | 'chocolate'
  | 'strawberry'
  | 'red-velvet'
  | 'birthday'
  | 'wedding'
  | 'designer';

export type PastryCategory =
  | 'all'
  | 'croissants'
  | 'chocolate'
  | 'cream'
  | 'fruit'
  | 'designer';

export type CookieCategory =
  | 'all'
  | 'chocolate-chip'
  | 'butter'
  | 'double-chocolate'
  | 'assorted'
  | 'special';

export interface BakeryProduct {
  id: string;
  name: string;
  subtitle: string;
  section: 'cakes' | 'pastries' | 'cookies';
  categories: string[];
  categoryLabel: string;
  pricePkr: number;
  servingInfo: string;
  description: string;
  image?: string;
  isPlaceholderPhoto?: boolean;
  placeholderLabel?: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  occasion: string;
  rating: number;
  quote: string;
}

// Placeholder WhatsApp number — replace with your official Maison Royale WhatsApp number (country code + digits)
export const WHATSAPP_NUMBER = '923000000000';
export const WHATSAPP_DISPLAY = '+92 300 0000000 (Placeholder)';
export const INSTAGRAM_HANDLE = '@maisonroyale.patisserie';
export const INSTAGRAM_URL = 'https://instagram.com/';
export const BUSINESS_LOCATION = 'Flagship Patisserie Lounge — Location Placeholder, Lahore / Karachi / Islamabad';
export const HERO_BAKERY_IMAGE =
  '/assets/aistudio/IMG_7f36782c-cb1c-48bc-b0f3-28a5becd048e_947fe03f.jpg';

export function formatPkr(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}

export function buildProductWhatsAppUrl(productName: string, pricePkr?: number): string {
  const priceNote = pricePkr ? ` (${formatPkr(pricePkr)})` : '';
  const message = `Assalam-o-Alaikum Maison Royale! I would like to order "${productName}"${priceNote}. Please share availability and customization details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const CAKE_FILTERS: { id: CakeCategory; label: string }[] = [
  { id: 'all', label: 'All Cakes' },
  { id: 'chocolate', label: 'Chocolate Cake' },
  { id: 'strawberry', label: 'Strawberry Cake' },
  { id: 'red-velvet', label: 'Red Velvet Cake' },
  { id: 'birthday', label: 'Birthday Cake' },
  { id: 'wedding', label: 'Wedding Cake' },
  { id: 'designer', label: 'Premium Designer Cake' },
];

export const PASTRY_FILTERS: { id: PastryCategory; label: string }[] = [
  { id: 'all', label: 'All Pastries' },
  { id: 'croissants', label: 'Croissants' },
  { id: 'chocolate', label: 'Chocolate Pastries' },
  { id: 'cream', label: 'Cream Pastries' },
  { id: 'fruit', label: 'Fresh Fruit Pastries' },
  { id: 'designer', label: 'Special Designer Pastries' },
];

export const COOKIE_FILTERS: { id: CookieCategory; label: string }[] = [
  { id: 'all', label: 'All Cookies' },
  { id: 'chocolate-chip', label: 'Chocolate Chip Cookies' },
  { id: 'butter', label: 'Butter Cookies' },
  { id: 'double-chocolate', label: 'Double Chocolate Cookies' },
  { id: 'assorted', label: 'Premium Assorted Cookies' },
  { id: 'special', label: 'Special Cookies' },
];

export const CAKES_CATALOG: BakeryProduct[] = [
  {
    id: 'cake-triple-ganache',
    name: 'Le Royal Belgian Chocolate Cake',
    subtitle: '70% Dark Belgian Chocolate · Silky Ganache',
    section: 'cakes',
    categories: ['chocolate'],
    categoryLabel: 'Chocolate Cake',
    pricePkr: 6200,
    servingInfo: '2 lbs · 8–10 Guests',
    description:
      'Three rich cocoa sponge layers filled with whipped Belgian chocolate mousse and coated in glossy dark ganache.',
    image: '/assets/aistudio/IMG_a5657f79-1b65-4fdb-af73-0adc7d90a4de_19b3b2dc.jpg',
  },
  {
    id: 'cake-couture-pearl',
    name: 'Couronne Noir & Gold Pearl Cake',
    subtitle: 'Chocolate Drip · Edible Gold Accents',
    section: 'cakes',
    categories: ['chocolate', 'birthday', 'designer'],
    categoryLabel: 'Birthday · Designer Cake',
    pricePkr: 8500,
    servingInfo: '3 lbs · 12–14 Guests',
    description:
      'Velvety chocolate and champagne cream cake dressed with chocolate shards, golden pearls, and bespoke birthday script.',
    image: '/assets/aistudio/IMG_7f36782c-cb1c-48bc-b0f3-28a5becd048e_947fe03f.jpg',
  },
  {
    id: 'cake-ferrero-drip',
    name: 'Grand Ferrero Praline Drip Cake',
    subtitle: 'Hazelnut Praline · Gold Leaf Truffles',
    section: 'cakes',
    categories: ['chocolate', 'birthday', 'designer'],
    categoryLabel: 'Chocolate · Birthday Cake',
    pricePkr: 9200,
    servingInfo: '3 lbs · 12–15 Guests',
    description:
      'Hazelnut chocolate sponge topped with chocolate ganache drip, dipped éclairs, Ferrero truffles, and a golden topper.',
    image: '/assets/aistudio/IMG_4393eef3-03a1-4e5b-9a07-1411ff1223ac_caa21e30.jpg',
  },
  {
    id: 'cake-praline-celebration',
    name: 'Maison Chocolate Bar Celebration Cake',
    subtitle: 'Whipped Cocoa Cream · Belgian Bars',
    section: 'cakes',
    categories: ['chocolate', 'birthday'],
    categoryLabel: 'Chocolate · Birthday Cake',
    pricePkr: 7400,
    servingInfo: '2.5 lbs · 10–12 Guests',
    description:
      'Moist dark chocolate sponge finished in satin cocoa buttercream, chocolate ganache drip, and hand-crafted chocolate bars.',
    image: '/assets/aistudio/IMG_24cf4f0a-51b3-4d71-937f-bf9d14474173_73ebcb3b.jpg',
  },
  {
    id: 'cake-blush-rose',
    name: 'Blush Rose Ivory Celebration Cake',
    subtitle: 'Hand-Piped Buttercream Roses · Pearl Trim',
    section: 'cakes',
    categories: ['birthday', 'wedding', 'designer'],
    categoryLabel: 'Birthday · Designer Cake',
    pricePkr: 7800,
    servingInfo: '2.5 lbs · 10–12 Guests',
    description:
      'Delicate vanilla bean sponge veiled in ivory Swiss meringue buttercream with hand-piped blush pink roses and pearl accents.',
    image: '/assets/aistudio/IMG_f5d52230-0dfc-494e-bda7-e6f9f2dc7168_caa74919.jpg',
  },
  {
    id: 'cake-crimson-rose',
    name: 'Duchesse Crimson & Blush Rose Cake',
    subtitle: 'Custom Name Board · Floral Cascade',
    section: 'cakes',
    categories: ['birthday', 'designer', 'red-velvet'],
    categoryLabel: 'Birthday · Red Velvet Option',
    pricePkr: 8400,
    servingInfo: '3 lbs · 12–14 Guests',
    description:
      'Sculpted ivory buttercream adorned with crimson and blush-pink roses, gold calligraphy topper, and bespoke board lettering.',
    image: '/assets/aistudio/IMG_ba790eec-ab24-4edf-8c9b-3259ff59aab6_878f4735.jpg',
  },
  {
    id: 'cake-chateau-roses',
    name: 'Château Rose Cascade Designer Cake',
    subtitle: 'Ivory & Blush Buttercream Florals',
    section: 'cakes',
    categories: ['wedding', 'birthday', 'designer'],
    categoryLabel: 'Wedding · Designer Cake',
    pricePkr: 9500,
    servingInfo: '3.5 lbs · 14–18 Guests',
    description:
      'Signature patisserie sponge wrapped in champagne-ivory buttercream and crowned with a romantic cascade of sculpted garden roses.',
    image: '/assets/aistudio/IMG_4786847a-aaf8-4bdb-bfdb-2cc05d9187fc_d507f5aa.jpg',
  },
  {
    id: 'cake-bridal-botanical',
    name: 'Jardin de Blanc Botanical Wedding Cake',
    subtitle: 'Heirloom Bridal Centrepiece · Blush Roses',
    section: 'cakes',
    categories: ['wedding', 'designer'],
    categoryLabel: 'Wedding Cake',
    pricePkr: 10000,
    servingInfo: '4 lbs · 18–22 Guests',
    description:
      'Timeless ivory bridal cake adorned with trailing sage botanical leaves, delicate white blossoms, and blush-pink roses.',
    image: '/assets/aistudio/IMG_f769bc16-2ec9-496b-a8e2-a60931076b5d_cf4800ea.jpg',
  },
  {
    id: 'cake-soleil-fruit',
    name: 'Soleil d’Or Fresh Cream Gateau',
    subtitle: 'Light Vanilla Sponge · Whipped Dairy Cream',
    section: 'cakes',
    categories: ['birthday', 'strawberry'],
    categoryLabel: 'Fresh Cream · Celebration',
    pricePkr: 5500,
    servingInfo: '2 lbs · 8–10 Guests',
    description:
      'Airy golden sponge layered with fresh Chantilly cream and delicate orchard fruit—light, silky, and refined.',
    image: '/assets/aistudio/IMG_5902688e-be05-4893-b561-4cc7448040f4_07a67ed3.jpg',
  },
  {
    id: 'cake-strawberry-placeholder',
    name: 'Royal Strawberry Chantilly Cake',
    subtitle: 'Fresh Strawberry Compote · Whipped Cream',
    section: 'cakes',
    categories: ['strawberry'],
    categoryLabel: 'Strawberry Cake',
    pricePkr: 5800,
    servingInfo: '2 lbs · 8–10 Guests',
    description:
      'Tender Madagascar vanilla sponge layered with fresh strawberry reduction and lightly sweetened Chantilly cream.',
    isPlaceholderPhoto: true,
    placeholderLabel: 'Temporary Placeholder — Upload Your Strawberry Cake Photograph',
  },
  {
    id: 'cake-red-velvet-placeholder',
    name: 'Velours Rouge — Classic Red Velvet Cake',
    subtitle: 'Crimson Cocoa Sponge · Cream Cheese Frosting',
    section: 'cakes',
    categories: ['red-velvet'],
    categoryLabel: 'Red Velvet Cake',
    pricePkr: 6400,
    servingInfo: '2 lbs · 8–10 Guests',
    description:
      'Velvety crimson cocoa sponge balanced with whipped cream cheese frosting and a subtle hint of pure vanilla bean.',
    isPlaceholderPhoto: true,
    placeholderLabel: 'Temporary Placeholder — Upload Your Red Velvet Cake Photograph',
  },
];

export const PASTRIES_CATALOG: BakeryProduct[] = [
  {
    id: 'pastry-croissant-swirl',
    name: 'Pain aux Pépites Croissant Swirl',
    subtitle: 'Cultured French Butter · Chocolate Chips',
    section: 'pastries',
    categories: ['croissants'],
    categoryLabel: 'Croissants',
    pricePkr: 650,
    servingInfo: 'Single Pastry / Box Available',
    description:
      'Flaky golden laminated croissant swirl studded with dark chocolate chips, baked crisp every morning.',
    image: '/assets/aistudio/2020_06_09T08_20_04_mrs_ImageRecipes_32090lrg_c528fd3c.jpg',
  },
  {
    id: 'pastry-chocolate-fudge',
    name: 'Valrhona Chocolate Ganache Pastry',
    subtitle: 'Rich Cocoa Sponge · Satin Fudge Frosting',
    section: 'pastries',
    categories: ['chocolate'],
    categoryLabel: 'Chocolate Pastries',
    pricePkr: 850,
    servingInfo: 'Individual Patisserie Slice',
    description:
      'Moist single-origin cocoa pastry topped with a generous layer of velvety milk-and-dark chocolate fudge.',
    image: '/assets/aistudio/IMG_0b3d73bb-cc6d-4da2-9442-ca3f1e33335f_1d4c260b.jpg',
  },
  {
    id: 'pastry-cream-cherry',
    name: 'Crème Chantilly & Orchard Fruit Pastry',
    subtitle: 'Three-Layer Sponge · Fresh Cream',
    section: 'pastries',
    categories: ['cream', 'fruit'],
    categoryLabel: 'Cream · Fresh Fruit Pastries',
    pricePkr: 780,
    servingInfo: 'Individual Patisserie Slice',
    description:
      'Delicate layered sponge frosted in light whipped dairy cream with sweet orchard fruit and a glazed cherry.',
    image: '/assets/aistudio/IMG_90df7f97-4814-4da4-8c68-ba775973348c_0d4507f1.jpg',
  },
  {
    id: 'pastry-caramel-mille',
    name: 'Caramelised Fruit & Mascarpone Designer Pastry',
    subtitle: '3-Tier Patisserie Slice · Caramelised Tuiles',
    section: 'pastries',
    categories: ['fruit', 'cream', 'designer'],
    categoryLabel: 'Special Designer Pastries',
    pricePkr: 1450,
    servingInfo: 'Artisan Designer Slice',
    description:
      'Architectural three-layer vanilla sponge with slow-simmered fruit compote, whipped mascarpone, and caramelised crisps.',
    image: '/assets/aistudio/IMG_0069_b994ab01.jpg',
  },
  {
    id: 'pastry-designer-trio',
    name: 'Patisserie Tasting Trio — Caramelised Gold',
    subtitle: 'Curated 3-Piece Designer Pastry Box',
    section: 'pastries',
    categories: ['designer', 'cream', 'fruit'],
    categoryLabel: 'Special Designer Pastries',
    pricePkr: 1950,
    servingInfo: 'Box of 3 Designer Slices',
    description:
      'A curated tasting trio of our signature caramelised fruit and Chantilly cream layer pastries, boxed for gifting.',
    image: '/assets/aistudio/IMG_007832a9-687b-4fbb-ad57-1f386ae17fbc_8844aa3e.jpg',
  },
  {
    id: 'pastry-triple-chocolate-slice',
    name: 'Noir Triple-Layer Mousse Pastry',
    subtitle: 'Dark Ganache · Chocolate Diplomat Cream',
    section: 'pastries',
    categories: ['chocolate', 'designer'],
    categoryLabel: 'Chocolate Pastries',
    pricePkr: 1150,
    servingInfo: 'Individual Couture Slice',
    description:
      'Three decadent chocolate textures—soft cocoa sponge, whipped chocolate mousse, and mirror dark ganache.',
    image: '/assets/aistudio/IMG_a5657f79-1b65-4fdb-af73-0adc7d90a4de_19b3b2dc.jpg',
  },
];

export const COOKIES_CATALOG: BakeryProduct[] = [
  {
    id: 'cookie-choc-chip',
    name: 'Royal Brown-Butter Chocolate Chip Cookies',
    subtitle: 'Golden Crisp Edges · Gooey Dark Chunks',
    section: 'cookies',
    categories: ['chocolate-chip'],
    categoryLabel: 'Chocolate Chip Cookies',
    pricePkr: 650,
    servingInfo: 'Box of 4 Cookies',
    description:
      'Baked with browned French butter and generous semi-sweet dark chocolate chunks for a crisp edge and soft centre.',
    image: '/assets/aistudio/IMG_b1c1e7dc-fbf8-452b-a694-846543509b1d_30468269.jpg',
  },
  {
    id: 'cookie-double-choc',
    name: 'Fleur de Sel Double Chocolate Chunk Cookies',
    subtitle: '72% Dark Couverture · Sea Salt Finish',
    section: 'cookies',
    categories: ['double-chocolate', 'chocolate-chip'],
    categoryLabel: 'Double Chocolate Cookies',
    pricePkr: 850,
    servingInfo: 'Box of 4 Thick Cookies',
    description:
      'Thick patisserie cookies layered with ribbons of melted 72% dark couverture chocolate and a whisper of sea salt.',
    image: '/assets/aistudio/IMG_c269cedf-e591-4325-a13c-f6c32c2f357b_123713e4.jpg',
  },
  {
    id: 'cookie-butter-sable',
    name: 'Heritage French Butter & Spiced Sablés',
    subtitle: 'Ribbon-Tied Stacks · Pure Cultured Butter',
    section: 'cookies',
    categories: ['butter', 'special'],
    categoryLabel: 'Butter · Special Cookies',
    pricePkr: 950,
    servingInfo: '10-Piece Ribbon Bundle',
    description:
      'Melt-in-the-mouth butter cookies and warmly spiced cinnamon chocolate-flecked biscuits tied in satin patisserie ribbon.',
    image: '/assets/aistudio/IMG_439a6a5a-39ac-42fc-bf1e-6891d7c529f7_b8a84c1e.jpg',
  },
  {
    id: 'cookie-assorted-coffret',
    name: 'Le Coffret Royal — Premium Assorted Cookies',
    subtitle: 'Gold-Striped Gift Box · Assorted Classics',
    section: 'cookies',
    categories: ['assorted', 'special', 'butter'],
    categoryLabel: 'Premium Assorted Cookies',
    pricePkr: 1200,
    servingInfo: 'Luxury Gift Box',
    description:
      'Our signature gold-striped Maison Royale keepsake box filled with butter cookies, spiced biscuits, and dark chocolate bites.',
    image: '/assets/aistudio/IMG_36a7ada6-0f19-4562-ad50-3f100a6b4328_8a4296aa.jpg',
  },
];

// 10 Sample Review Cards (clearly identified in the UI as sample preview content until replaced)
export const SAMPLE_REVIEWS: CustomerReview[] = [
  {
    id: 'sample-rev-1',
    name: 'Ayesha Khan',
    occasion: 'Wedding Cake Inquiry',
    rating: 5,
    quote:
      'The botanical ivory buttercream looked breathtaking on our stage, and every guest complimented the light vanilla sponge.',
  },
  {
    id: 'sample-rev-2',
    name: 'Zainab Tariq',
    occasion: 'Birthday Cake Order',
    rating: 5,
    quote:
      'Ordered the chocolate gold pearl birthday cake via WhatsApp—beautiful detailing, rich Belgian cocoa, and smooth delivery.',
  },
  {
    id: 'sample-rev-3',
    name: 'Hamza Siddiqui',
    occasion: 'Ferrero Praline Cake',
    rating: 5,
    quote:
      'Authentic roasted hazelnut crunch with real chocolate ganache. Nothing overly sweet—just pure luxury patisserie taste.',
  },
  {
    id: 'sample-rev-4',
    name: 'Mahira Raza',
    occasion: 'Assorted Cookie Gift Box',
    rating: 5,
    quote:
      'Sent the Maison Royale ribbon gift coffret for Eid gifting. The gold-striped box and butter cookies felt truly regal.',
  },
  {
    id: 'sample-rev-5',
    name: 'Dr. Saad Malik',
    occasion: 'Belgian Chocolate Cake',
    rating: 5,
    quote:
      'Silky triple-layer chocolate mousse and balanced bitterness. Easily our family’s favourite celebration dessert.',
  },
  {
    id: 'sample-rev-6',
    name: 'Hira & Omar Farooq',
    occasion: 'Anniversary Dinner',
    rating: 5,
    quote:
      'The blush rose piping was delicate and refined. Ordering through WhatsApp made customizing the message effortless.',
  },
  {
    id: 'sample-rev-7',
    name: 'Fatima Javed',
    occasion: 'Croissant Swirls & Pastries',
    rating: 5,
    quote:
      'Crisp, buttery flaky layers on the chocolate-chip croissant swirls—paired wonderfully with morning coffee.',
  },
  {
    id: 'sample-rev-8',
    name: 'Bilal Ahmed',
    occasion: 'Double Chocolate Cookies',
    rating: 5,
    quote:
      'Thick, chewy centre with rich dark couverture chunks and sea salt. Freshly baked and neatly packed.',
  },
  {
    id: 'sample-rev-9',
    name: 'Noor-ul-Ain',
    occasion: 'Designer Pastry Trio',
    rating: 5,
    quote:
      'Every slice looked like a French boutique display. Light cream, tender sponge, and refined presentation.',
  },
  {
    id: 'sample-rev-10',
    name: 'Sana & Daniyal Sheikh',
    occasion: 'Family Gathering',
    rating: 5,
    quote:
      'From the champagne-gold packaging to the fresh fruit cream gateau, every single bite felt royal.',
  },
];
