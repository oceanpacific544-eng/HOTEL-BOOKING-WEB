export type RoomCategory = 'Rooms' | 'Suites' | 'Villas';

export interface SuiteItem {
  id: string;
  name: string;
  category: RoomCategory;
  wing: string;
  sizeSqFt: number;
  maxOccupancy: number;
  bedConfig: string;
  viewLabel: string;
  nightlyRateInr: number;
  image?: string;
  imageAlt: string;
  shortDescription: string;
  editorialNote: string;
  inclusions: string[];
  architecturalHighlights: string[];
  featuredRank: number;
  availableUnits: number;
}

export interface BookingAddon {
  id: string;
  name: string;
  description: string;
  priceInr: number;
}

export interface ExperienceItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  timing: string;
  description: string;
  highlights: string[];
  image?: string;
  motif: 'spa' | 'pool' | 'dining' | 'concierge';
}

export type GalleryCategory = 'Grounds & Campus' | 'Suites & Villas' | 'Dining & Wellness';

export interface GalleryItem {
  id: string;
  title: string;
  wing: string;
  category: GalleryCategory;
  resolutionNote: string;
  caption: string;
  image: string;
  aspect: 'wide' | 'square' | 'tall';
}

export interface ReviewItem {
  id: string;
  guestName: string;
  origin: string;
  stayCategory: string;
  nights: number;
  rating: number;
  dateLabel: string;
  quote: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_aurelia_palace_1795882500226.jpg';
export const COOLTECH_CAMPUS_IMAGE = '/src/assets/images/cooltech_campus_lab_1795883144701.jpg';

export const SUITES_DATA: SuiteItem[] = [
  {
    id: 'heritage-deluxe',
    name: 'Heritage Deluxe Room',
    category: 'Rooms',
    wing: 'East Sandstone Wing',
    sizeSqFt: 520,
    maxOccupancy: 2,
    bedConfig: 'Carved Teak King',
    viewLabel: 'Inner Lotus Courtyard',
    nightlyRateInr: 24500,
    image: '/src/assets/images/suite_heritage_deluxe_1795882500435.jpg',
    imageAlt: 'Heritage Deluxe Room with carved teak four-poster bed and arched courtyard window',
    shortDescription:
      'Hand-troweled lime plaster walls, carved teak four-poster framing, and morning sunlight across the inner courtyard.',
    editorialNote:
      'Rooted in classic Mewari proportion, each Heritage Deluxe Room pairs quiet craftsmanship with modern acoustic stillness—honed travertine tables, brushed brass sconces, and custom 400-thread-count organic cotton.',
    inclusions: ['Artisanal Breakfast', 'High-Speed Wi-Fi', 'Evening Turndown', 'Courtyard Tea'],
    architecturalHighlights: [
      'Hand-carved Burma teak four-poster bed',
      'Arched jharokha window overlooking bougainvillea court',
      'Rain shower in honed Udaipur green marble',
    ],
    featuredRank: 1,
    availableUnits: 6,
  },
  {
    id: 'garden-courtyard-suite',
    name: 'Garden Courtyard Suite',
    category: 'Suites',
    wing: 'Jasmine Terrace Wing',
    sizeSqFt: 780,
    maxOccupancy: 3,
    bedConfig: 'King + Veranda Daybed',
    viewLabel: 'Private Frangipani Garden',
    nightlyRateInr: 38000,
    image: '/src/assets/images/suite_garden_courtyard_1795882500980.jpg',
    imageAlt: 'Garden Courtyard Suite opening onto a private sandstone veranda and frangipani trees',
    shortDescription:
      'Folding teak doors open straight onto a walled sandstone veranda shaded by mature frangipani and night-blooming jasmine.',
    editorialNote:
      'Designed for unhurried mornings indoors and out, the Garden Courtyard Suite features a vaulted plaster ceiling, hand-knotted silk-wool carpet, and an intimate private dining veranda.',
    inclusions: ['Artisanal Breakfast', 'High-Speed Wi-Fi', 'Private Veranda', 'Pressing Service'],
    architecturalHighlights: [
      'Private 210 sq. ft. walled sandstone garden terrace',
      'Vaulted lime-plaster acoustic ceiling',
      'Deep soaking limestone tub with courtyard skylight',
    ],
    featuredRank: 2,
    availableUnits: 4,
  },
  {
    id: 'executive-sanctuary',
    name: 'Executive Sanctuary',
    category: 'Suites',
    wing: 'Library & Study Pavilion',
    sizeSqFt: 940,
    maxOccupancy: 3,
    bedConfig: 'King Salon + Private Study',
    viewLabel: 'West Colonnade & Hills',
    nightlyRateInr: 46500,
    image: '/src/assets/images/executive_sanctuary_suite_1795883145248.jpg',
    imageAlt: 'Executive Sanctuary walnut-lined private study and reading salon with arched courtyard window',
    shortDescription:
      'A serene two-bay residence separating a dedicated walnut-lined study and salon from the quiet sleeping quarters.',
    editorialNote:
      'Tailored for extended stays and focused retreat, the Executive Sanctuary pairs a private library alcove and espresso bar with a dressing gallery and dual-vanity limestone bath.',
    inclusions: ['Artisanal Breakfast', 'High-Speed Wi-Fi', 'Private Study', 'Butler Pantry'],
    architecturalHighlights: [
      'Dedicated sound-insulated study with custom walnut desk',
      'Walk-through cedar dressing gallery',
      'Dual-aspect colonnade balcony facing the Aravalli ridge',
    ],
    featuredRank: 3,
    availableUnits: 3,
  },
  {
    id: 'panoramic-skyline-suite',
    name: 'Panoramic Skyline Suite',
    category: 'Suites',
    wing: 'Upper Lakefront Crest',
    sizeSqFt: 1180,
    maxOccupancy: 4,
    bedConfig: 'King + Curved Salon Lounge',
    viewLabel: '180° Lake Pichola Panorama',
    nightlyRateInr: 58000,
    image: '/src/assets/images/suite_panoramic_skyline_1795882501233.jpg',
    imageAlt: 'Panoramic Skyline Suite salon with arched windows overlooking the lake at dusk',
    shortDescription:
      'Triple-arched floor-to-ceiling windows frame unbroken views across Lake Pichola and the twilight Aravalli horizon.',
    editorialNote:
      'Elevated on the upper crest of the palace, the Panoramic Skyline Suite centers on an expansive curved bouclé salon anchored by travertine stonework and soft cove illumination.',
    inclusions: ['Artisanal Breakfast', 'High-Speed Wi-Fi', 'Private Balcony', 'Chauffeur Drop'],
    architecturalHighlights: [
      'Triple-arched glass gallery overlooking Lake Pichola',
      'Bespoke curved bouclé salon with travertine centerpiece',
      'Private sunset aperitif service on the lake loggia',
    ],
    featuredRank: 4,
    availableUnits: 3,
  },
  {
    id: 'royal-pool-villa',
    name: 'Royal Pool Villa',
    category: 'Villas',
    wing: 'Sovereign Water Gardens',
    sizeSqFt: 1850,
    maxOccupancy: 4,
    bedConfig: 'Master King + Pool Pavilion',
    viewLabel: 'Private Heated Plunge Pool',
    nightlyRateInr: 89000,
    image: '/src/assets/images/suite_royal_pool_villa_1795882502206.jpg',
    imageAlt: 'Royal Pool Villa private courtyard with heated limestone plunge pool and sandstone walls',
    shortDescription:
      'A secluded walled estate featuring a temperature-controlled limestone plunge pool, carved sandstone pavilion, and 24-hour butler.',
    editorialNote:
      'Entered through heavy antique brass-studded doors, the Royal Pool Villa is an entirely self-contained sanctuary with outdoor rain shower, private pool deck, and lantern-lit dining alcove.',
    inclusions: ['Floating or In-Villa Breakfast', 'High-Speed Wi-Fi', 'Private Plunge Pool', 'Dedicated Butler'],
    architecturalHighlights: [
      '28-foot temperature-controlled limestone plunge pool',
      'Carved Jaisalmer sandstone privacy walls',
      '24-hour dedicated palace butler and garment care',
    ],
    featuredRank: 5,
    availableUnits: 2,
  },
  {
    id: 'presidential-penthouse',
    name: 'Presidential Penthouse',
    category: 'Villas',
    wing: 'Crown Rooftop Residence',
    sizeSqFt: 3200,
    maxOccupancy: 6,
    bedConfig: '2 Master Kings + Dining Terrace',
    viewLabel: '360° Palace & City Skyline',
    nightlyRateInr: 145000,
    image: '/src/assets/images/suite_presidential_penthouse_1795882501953.jpg',
    imageAlt: 'Presidential Penthouse dining salon and panoramic rooftop terrace at twilight',
    shortDescription:
      'The Aurelia’s crowning two-bedroom residence with a formal ten-seat walnut dining salon and expansive rooftop terrace.',
    editorialNote:
      'Spanning the entire top tier of the residence wing, the Presidential Penthouse offers private elevator access, an open-air sky terrace for bespoke chef dinners, and round-trip luxury airport transfers.',
    inclusions: ['Private Chef Breakfast', 'High-Speed Wi-Fi', 'Rooftop Terrace', 'Maybach Airport Transfer'],
    architecturalHighlights: [
      '1,100 sq. ft. landscaped rooftop terrace for private dining',
      'Formal walnut library & dining salon for ten guests',
      'Private wellness treatment room and steam suite',
    ],
    featuredRank: 6,
    availableUnits: 1,
  },
];

export const BOOKING_ADDONS: BookingAddon[] = [
  {
    id: 'chauffeur',
    name: 'Airport Chauffeur Transfer',
    description: 'Private sedan pickup & departure from Maharana Pratap Airport with chilled towels.',
    priceInr: 4500,
  },
  {
    id: 'spa-credit',
    name: 'Couple Ayurvedic Spa Credit',
    description: 'Two 75-minute warm herbal abhyanga rituals plus private thermal bath access.',
    priceInr: 12000,
  },
  {
    id: 'sunset-boat',
    name: 'Private Sunset Lake Boat',
    description: '60-minute chartered wooden shikara glide on Lake Pichola with champagne & canapés.',
    priceInr: 8500,
  },
];

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: 'infinity-pool',
    indexLabel: '01',
    title: 'Infinity Horizon Pool',
    subtitle: 'Heated Lakefront Cantilever',
    timing: '06:30 – 21:00 Daily',
    description:
      'Suspended seamlessly above the calm waters of Lake Pichola, our granite-lined horizon pool shifts from cool morning clarity to golden lantern reflection at dusk.',
    highlights: ['Temperature-controlled 29°C water', 'Lakeside linen cabanas', 'Artisanal sorbet & towel service'],
    image: HERO_IMAGE,
    motif: 'pool',
  },
  {
    id: 'ayurvedic-spa',
    indexLabel: '02',
    title: 'Ayurvedic & Thermal Spa',
    subtitle: 'Subterranean Stone Sanctuary',
    timing: '08:00 – 22:00 By Appointment',
    description:
      'Carved beneath the old palace cisterns, six vaulted treatment chambers unite classical Kerala Panchakarma therapies with cedar steam rooms and cool mineral plunge baths.',
    highlights: ['Resident Vaidya consultations', 'Hand-pressed saffron & vetiver oils', 'Private couple thermal suites'],
    image: '/src/assets/images/experience_thermal_spa_1795883144890.jpg',
    motif: 'spa',
  },
  {
    id: 'tasting-table',
    indexLabel: '03',
    title: "Chef's Tasting Table",
    subtitle: 'Seven-Course Mewari & Contemporary Menu',
    timing: '19:30 & 21:15 Seatings',
    description:
      'An intimate twelve-seat limestone counter overlooking the wood-fired hearth, celebrating heirloom desert grains, wild foraged greens, and coastal seafood.',
    highlights: ['Seasonal micro-terroir pairings', 'Single-estate Indian tea flights', 'Open hearth culinary theatre'],
    image: '/src/assets/images/experience_tasting_table_1795883144560.jpg',
    motif: 'dining',
  },
  {
    id: 'private-concierge',
    indexLabel: '04',
    title: 'Private Concierge & Estates',
    subtitle: 'Curated Cultural Access',
    timing: '24-Hour Palace Desk',
    description:
      'From dawn private viewings of miniature painting ateliers to bespoke vintage car excursions through the Aravalli passes, every itinerary is paced around your curiosity.',
    highlights: ['Master craftsperson studio visits', 'Private dawn heritage walks', 'Helicopter charter coordination'],
    motif: 'concierge',
  },
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Twilight Colonnade & Reflecting Pool',
    wing: 'Lakefront Promenade',
    category: 'Grounds & Campus',
    resolutionNote: '16:9 Architectural Hero',
    caption: 'Warm sandstone arches reflected in the granite infinity basin as dusk settles over Lake Pichola.',
    image: HERO_IMAGE,
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Carved Teak & Lime Plaster',
    wing: 'East Sandstone Wing',
    category: 'Suites & Villas',
    resolutionNote: '4:3 Interior Plate',
    caption: 'Heritage Deluxe sleeping chamber bathed in quiet morning light.',
    image: '/src/assets/images/suite_heritage_deluxe_1795882500435.jpg',
    aspect: 'square',
  },
  {
    id: 'gal-3',
    title: 'Jasmine Veranda',
    wing: 'Garden Courtyard Wing',
    category: 'Suites & Villas',
    resolutionNote: '4:3 Interior Plate',
    caption: 'Private shaded timber daybed framed by frangipani blossoms.',
    image: '/src/assets/images/suite_garden_courtyard_1795882500980.jpg',
    aspect: 'square',
  },
  {
    id: 'gal-4',
    title: 'Executive Library & Study',
    wing: 'Library & Study Pavilion',
    category: 'Suites & Villas',
    resolutionNote: '4:3 Interior Plate',
    caption: 'Walnut-lined reading room with cognac leather chair and sunlit courtyard view.',
    image: '/src/assets/images/executive_sanctuary_suite_1795883145248.jpg',
    aspect: 'square',
  },
  {
    id: 'gal-5',
    title: 'Twilight Arched Salon',
    wing: 'Upper Lakefront Crest',
    category: 'Suites & Villas',
    resolutionNote: '4:3 Interior Plate',
    caption: 'Panoramic Skyline Suite overlooking the Aravalli foothills at blue hour.',
    image: '/src/assets/images/suite_panoramic_skyline_1795882501233.jpg',
    aspect: 'square',
  },
  {
    id: 'gal-6',
    title: 'Sovereign Plunge Pool',
    wing: 'Royal Pool Villas',
    category: 'Suites & Villas',
    resolutionNote: '4:3 Exterior Plate',
    caption: 'Hand-dressed Jaisalmer stone courtyard with heated private pool.',
    image: '/src/assets/images/suite_royal_pool_villa_1795882502206.jpg',
    aspect: 'square',
  },
  {
    id: 'gal-7',
    title: 'Rooftop Dining Salon',
    wing: 'Presidential Penthouse',
    category: 'Suites & Villas',
    resolutionNote: '4:3 Architectural Plate',
    caption: 'Candlelit terrace dining above the palace rooftops.',
    image: '/src/assets/images/suite_presidential_penthouse_1795882501953.jpg',
    aspect: 'wide',
  },
  {
    id: 'gal-8',
    title: 'Subterranean Thermal Sanctuary',
    wing: 'Vaulted Cistern Wing',
    category: 'Dining & Wellness',
    resolutionNote: '4:3 Wellness Plate',
    caption: 'Candlelit mineral pool beneath hand-dressed sandstone vaults.',
    image: '/src/assets/images/experience_thermal_spa_1795883144890.jpg',
    aspect: 'square',
  },
  {
    id: 'gal-9',
    title: "Chef's Limestone Counter",
    wing: 'Hearth Dining Room',
    category: 'Dining & Wellness',
    resolutionNote: '4:3 Culinary Plate',
    caption: 'Twelve-seat limestone chef’s counter beside the open wood-fired hearth.',
    image: '/src/assets/images/experience_tasting_table_1795883144560.jpg',
    aspect: 'square',
  },
  {
    id: 'gal-10',
    title: 'Cooltech Rise Engineering Campus',
    wing: 'Bellandur, Bengaluru',
    category: 'Grounds & Campus',
    resolutionNote: '16:9 Corporate Plate',
    caption: 'Warm limestone research wings surrounding the shaded innovation courtyard.',
    image: COOLTECH_CAMPUS_IMAGE,
    aspect: 'wide',
  },
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    guestName: 'Meera & Vikramaditya Rao',
    origin: 'Mumbai, India',
    stayCategory: 'Royal Pool Villa',
    nights: 4,
    rating: 5,
    dateLabel: 'October 2026',
    quote:
      'Every architectural proportion feels unhurried. Returning from the lake to a lantern-lit sandstone courtyard and our warm plunge pool made this the most restorative week we have spent in Rajasthan.',
  },
  {
    id: 'rev-2',
    guestName: 'Dr. Ananya Deshmukh',
    origin: 'Bengaluru, India',
    stayCategory: 'Executive Sanctuary',
    nights: 3,
    rating: 5,
    dateLabel: 'September 2026',
    quote:
      'Having a dedicated walnut study separate from the bedroom meant I could finish my keynote in complete quiet before heading downstairs for the seven-course tasting table. Thoughtful luxury without theatre.',
  },
  {
    id: 'rev-3',
    guestName: 'Julian & Claire Vance',
    origin: 'London, United Kingdom',
    stayCategory: 'Panoramic Skyline Suite',
    nights: 5,
    rating: 5,
    dateLabel: 'November 2026',
    quote:
      'Waking up to mist drifting across Lake Pichola through those triple sandstone arches is unforgettable. The concierge arranged a private dawn miniature-painting studio visit we will treasure for years.',
  },
  {
    id: 'rev-4',
    guestName: 'Kabir Singhania',
    origin: 'New Delhi, India',
    stayCategory: 'Presidential Penthouse',
    nights: 2,
    rating: 5,
    dateLabel: 'November 2026',
    quote:
      'We hosted an intimate family anniversary dinner on the penthouse terrace overlooking the water. Impeccable pacing from the butler team and zero pretension.',
  },
];

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
