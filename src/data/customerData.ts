export type PageId =
  | 'home'
  | 'suites'
  | 'experiences'
  | 'gallery'
  | 'company'
  | 'dashboard'
  | 'location'
  | 'status';

export type CustomerStatus = 'Confirmed' | 'Checked-In' | 'Pending' | 'Checked-Out';
export type CustomerTier = 'Direct Guest' | 'Corporate (Cooltech Rise)' | 'Palace Member';

export interface CustomerRecord {
  id: string;
  bookingRef: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  suiteName: string;
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  totalInr: number;
  status: CustomerStatus;
  tier: CustomerTier;
  specialRequests: string;
  updatedAt: string;
}

export interface SitePageSpec {
  id: PageId;
  numberLabel: string;
  title: string;
  routePath: string;
  category: string;
  photoCount: number;
  status: 'Published' | 'Live & Synced';
  summary: string;
}

export const SITE_PAGES_MANIFEST: SitePageSpec[] = [
  {
    id: 'home',
    numberLabel: '01',
    title: 'Sanctuary Home',
    routePath: '#home',
    category: 'Flagship Landing',
    photoCount: 8,
    status: 'Published',
    summary: 'Editorial lakefront hero, live availability bar, featured residences, experiences preview, and verified guest ledger.',
  },
  {
    id: 'suites',
    numberLabel: '02',
    title: 'Suites & Private Villas',
    routePath: '#suites-catalog',
    category: 'Accommodations',
    photoCount: 6,
    status: 'Published',
    summary: 'Complete 6-residence catalog with category tabs, price sorting, guest capacity matching, and architectural details.',
  },
  {
    id: 'experiences',
    numberLabel: '03',
    title: 'Experiences & Culinary',
    routePath: '#experiences-page',
    category: 'Wellness & Dining',
    photoCount: 3,
    status: 'Published',
    summary: 'Infinity Horizon Pool, Subterranean Ayurvedic Spa, Chef’s 12-Seat Tasting Table, and 24-hour Concierge rituals.',
  },
  {
    id: 'gallery',
    numberLabel: '04',
    title: 'Complete Photo Archive',
    routePath: '#photo-gallery',
    category: 'Visual Archive',
    photoCount: 10,
    status: 'Published',
    summary: 'Full 10-plate architectural photography archive with wing filters and keyboard-accessible fullscreen lightbox.',
  },
  {
    id: 'company',
    numberLabel: '05',
    title: 'Cooltech Rise Dossier',
    routePath: '#cooltech-rise',
    category: 'Corporate Profile',
    photoCount: 1,
    status: 'Published',
    summary: 'Bengaluru & Pune locations, 94.2/100 Overall Score, 4 practice types, Annual Day programme, patents, rewards, and cultural events.',
  },
  {
    id: 'dashboard',
    numberLabel: '06',
    title: 'Customer Management Dashboard',
    routePath: '#customer-dashboard',
    category: 'Operations Console',
    photoCount: 0,
    status: 'Live & Synced',
    summary: 'Full CRUD guest ledger synced with live bookings: search, filter, add/edit customer records, and status workflow.',
  },
  {
    id: 'location',
    numberLabel: '07',
    title: 'Location & Concierge Arrival',
    routePath: '#location-arrival',
    category: 'Arrival & Transfers',
    photoCount: 2,
    status: 'Published',
    summary: 'Lake Pichola coordinates, airport transfer timings, Udaipur & Cooltech Rise travel desk, and arrival request form.',
  },
  {
    id: 'status',
    numberLabel: '08',
    title: 'Website Status & Photo Audit',
    routePath: '#site-status',
    category: 'System Registry',
    photoCount: 10,
    status: 'Live & Synced',
    summary: 'Live 8-page operational matrix, photo asset integrity verification across all 10 plates, and instant page navigation.',
  },
];

export const INITIAL_CUSTOMERS: CustomerRecord[] = [
  {
    id: 'cust-101',
    bookingRef: 'AUR-2026-8419',
    fullName: 'Meera & Vikramaditya Rao',
    email: 'meera.rao@studiomumbai.in',
    phone: '+91 98201 44512',
    city: 'Mumbai',
    suiteName: 'Royal Pool Villa',
    checkIn: '2026-12-04',
    checkOut: '2026-12-08',
    guestsCount: 2,
    totalInr: 420080,
    status: 'Confirmed',
    tier: 'Palace Member',
    specialRequests: 'Early morning courtyard tea at 06:45 and airport sedan pickup.',
    updatedAt: '2026-11-28',
  },
  {
    id: 'cust-102',
    bookingRef: 'AUR-2026-7932',
    fullName: 'Dr. Ananya Deshmukh',
    email: 'ananya.d@cooltechrise.com',
    phone: '+91 98450 31890',
    city: 'Bengaluru',
    suiteName: 'Executive Sanctuary',
    checkIn: '2026-11-27',
    checkOut: '2026-11-30',
    guestsCount: 1,
    totalInr: 164610,
    status: 'Checked-In',
    tier: 'Corporate (Cooltech Rise)',
    specialRequests: 'Quiet walnut study setup with dual-band Ethernet adapter.',
    updatedAt: '2026-11-27',
  },
  {
    id: 'cust-103',
    bookingRef: 'AUR-2026-9104',
    fullName: 'Julian & Claire Vance',
    email: 'j.vance@vancepartners.co.uk',
    phone: '+44 7700 900412',
    city: 'London',
    suiteName: 'Panoramic Skyline Suite',
    checkIn: '2026-12-12',
    checkOut: '2026-12-17',
    guestsCount: 2,
    totalInr: 352230,
    status: 'Confirmed',
    tier: 'Direct Guest',
    specialRequests: 'Chartered sunset shikara boat on Day 2; vegetarian tasting menu.',
    updatedAt: '2026-11-26',
  },
  {
    id: 'cust-104',
    bookingRef: 'AUR-2026-6621',
    fullName: 'Kabir Singhania',
    email: 'kabir@singhaniacapital.in',
    phone: '+91 98111 77402',
    city: 'New Delhi',
    suiteName: 'Presidential Penthouse',
    checkIn: '2026-12-19',
    checkOut: '2026-12-22',
    guestsCount: 5,
    totalInr: 513300,
    status: 'Pending',
    tier: 'Palace Member',
    specialRequests: 'Private chef rooftop dinner for 8 guests on 20 December.',
    updatedAt: '2026-11-28',
  },
  {
    id: 'cust-105',
    bookingRef: 'AUR-2026-5308',
    fullName: 'Rhea Chatterjee',
    email: 'rhea.c@cooltechrise.com',
    phone: '+91 97654 20118',
    city: 'Pune',
    suiteName: 'Garden Courtyard Suite',
    checkIn: '2026-11-24',
    checkOut: '2026-11-27',
    guestsCount: 2,
    totalInr: 134520,
    status: 'Checked-Out',
    tier: 'Corporate (Cooltech Rise)',
    specialRequests: 'Ayurvedic couple spa session scheduled before departure.',
    updatedAt: '2026-11-27',
  },
  {
    id: 'cust-106',
    bookingRef: 'AUR-2026-8840',
    fullName: 'Siddharth & Naina Kapoor',
    email: 'siddharth.kapoor@archstudio.in',
    phone: '+91 98290 66214',
    city: 'Jaipur',
    suiteName: 'Heritage Deluxe Room',
    checkIn: '2026-11-28',
    checkOut: '2026-12-01',
    guestsCount: 2,
    totalInr: 86730,
    status: 'Checked-In',
    tier: 'Direct Guest',
    specialRequests: 'East wing upper-level room overlooking the lotus court.',
    updatedAt: '2026-11-28',
  },
];
