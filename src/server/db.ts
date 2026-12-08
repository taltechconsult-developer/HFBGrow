import {
  User,
  Vendor,
  Product,
  Category,
  Order,
  PaymentRecord,
  CommissionRecord,
  Review,
  PlatformSettings,
} from '../types';

export interface DatabaseState {
  users: User[];
  vendors: Vendor[];
  categories: Category[];
  products: Product[];
  orders: Order[];
  payments: PaymentRecord[];
  commissions: CommissionRecord[];
  reviews: Review[];
  settings: PlatformSettings;
}

const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-sofas',
    name: 'Sofas & Sectionals',
    slug: 'sofas',
    description: 'Deep seating, tailored Italian bouclé, and plush leather sectional sofas.',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
    productCount: 4,
    featured: true,
  },
  {
    id: 'cat-beds',
    name: 'Beds & Headboards',
    slug: 'beds',
    description: 'Solid walnut platform beds, upholstered winged headboards, and mattress suites.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80',
    productCount: 3,
    featured: true,
  },
  {
    id: 'cat-dining',
    name: 'Dining Tables',
    slug: 'dining-tables',
    description: 'Calacatta marble tops, fluted oak pillars, and solid timber extendable tables.',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80',
    productCount: 3,
    featured: true,
  },
  {
    id: 'cat-chairs',
    name: 'Chairs & Armchairs',
    slug: 'chairs',
    description: 'Sculptural lounge armchairs, curved dining seats, and ergonomic velvet stools.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
    productCount: 3,
    featured: true,
  },
  {
    id: 'cat-wardrobes',
    name: 'Wardrobes & Storage',
    slug: 'wardrobes',
    description: 'Floor-to-ceiling modular wardrobes, fluted credenzas, and cane armoires.',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
    productCount: 2,
    featured: true,
  },
  {
    id: 'cat-office',
    name: 'Office Furniture',
    slug: 'office-furniture',
    description: 'Executive walnut writing desks, leather task chairs, and minimal credenzas.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=80',
    productCount: 2,
    featured: true,
  },
  {
    id: 'cat-tv',
    name: 'TV Stands & Media Units',
    slug: 'tv-stands',
    description: 'Floating travertine TV consoles, slat oak media sideboards, and cable management.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    productCount: 2,
    featured: true,
  },
  {
    id: 'cat-outdoor',
    name: 'Outdoor Furniture',
    slug: 'outdoor-furniture',
    description: 'All-weather teak daybeds, powder-coated aluminum sets, and sun loungers.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
    productCount: 2,
    featured: true,
  },
];

const INITIAL_VENDORS: Vendor[] = [
  {
    id: 'vendor-1',
    userId: 'user-vendor-1',
    businessName: 'Nordic Timber & Stone',
    slug: 'nordic-timber-stone',
    description: 'Scandinavian minimalist furniture handcrafted from sustainably harvested FSC certified oak, ash, and honed marble.',
    email: 'vendor@nordictimber.com',
    phone: '+2348039281720',
    whatsappNumber: '+2348039281720',
    logo: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    address: '14 Admiralty Way, Lekki Phase 1',
    city: 'Lagos',
    state: 'Lagos State',
    rating: 4.9,
    reviewsCount: 84,
    productCount: 6,
    status: 'approved',
    bankDetails: {
      accountName: 'Nordic Timber Ltd',
      accountNumber: '0123456789',
      bankName: 'Zenith Bank',
    },
    totalSales: 4580000,
    totalEarnings: 4351000,
    commissionPaid: 229000,
    joinedDate: '2025-04-10',
  },
  {
    id: 'vendor-2',
    userId: 'user-vendor-2',
    businessName: 'Artisan Woodcraft Co.',
    slug: 'artisan-woodcraft',
    description: 'Master woodworkers specializing in heirloom-quality solid mahogany, teak, and brass-inlaid dining and bedroom furniture.',
    email: 'vendor@artisanwood.com',
    phone: '+2348028734911',
    whatsappNumber: '+2348028734911',
    logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80',
    address: '88 Akin Adesola Street, Victoria Island',
    city: 'Lagos',
    state: 'Lagos State',
    rating: 4.8,
    reviewsCount: 62,
    productCount: 5,
    status: 'approved',
    bankDetails: {
      accountName: 'Artisan Woodcraft Nig',
      accountNumber: '2093847291',
      bankName: 'GTBank',
    },
    totalSales: 3820000,
    totalEarnings: 3629000,
    commissionPaid: 191000,
    joinedDate: '2025-05-18',
  },
  {
    id: 'vendor-3',
    userId: 'user-vendor-3',
    businessName: 'Velvet & Brass Studio',
    slug: 'velvet-and-brass',
    description: 'Contemporary European glamour. Statement accent chairs, plush velvet modular lounges, and architectural lighting fixtures.',
    email: 'hello@velvetandbrass.com',
    phone: '+2348098124433',
    whatsappNumber: '+2348098124433',
    logo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    address: '22 Gana Street, Maitama',
    city: 'Abuja',
    state: 'FCT',
    rating: 4.95,
    reviewsCount: 45,
    productCount: 4,
    status: 'approved',
    bankDetails: {
      accountName: 'Velvet Brass Studio Ltd',
      accountNumber: '1029384756',
      bankName: 'Access Bank',
    },
    totalSales: 2940000,
    totalEarnings: 2793000,
    commissionPaid: 147000,
    joinedDate: '2025-07-02',
  },
  {
    id: 'vendor-4',
    userId: 'user-vendor-4',
    businessName: 'ErgoForm Workspaces',
    slug: 'ergoform-workspaces',
    description: 'Ergonomic task seating and height-adjustable executive desks engineered for posture, focus, and modern productivity.',
    email: 'sales@ergoform.ng',
    phone: '+2348149922001',
    whatsappNumber: '+2348149922001',
    logo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    address: '45 Commercial Avenue, Yaba',
    city: 'Lagos',
    state: 'Lagos State',
    rating: 4.7,
    reviewsCount: 38,
    productCount: 3,
    status: 'approved',
    bankDetails: {
      accountName: 'ErgoForm Integrated',
      accountNumber: '0239485721',
      bankName: 'First Bank of Nigeria',
    },
    totalSales: 2150000,
    totalEarnings: 2042500,
    commissionPaid: 107500,
    joinedDate: '2025-08-11',
  },
  {
    id: 'vendor-5',
    userId: 'user-vendor-5',
    businessName: 'Solana Outdoor Living',
    slug: 'solana-outdoor',
    description: 'Resort-grade weather-resistant patio furniture crafted with Sunbrella fabrics, marine teak, and rustproof aluminum.',
    email: 'info@solanaoutdoor.com',
    phone: '+2348037719283',
    whatsappNumber: '+2348037719283',
    logo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    address: 'Plot 12 Bishop Aboyade Cole, Victoria Island',
    city: 'Lagos',
    state: 'Lagos State',
    rating: 4.85,
    reviewsCount: 29,
    productCount: 2,
    status: 'approved',
    bankDetails: {
      accountName: 'Solana Ventures Ltd',
      accountNumber: '5039281726',
      bankName: 'Stanbic IBTC',
    },
    totalSales: 1890000,
    totalEarnings: 1795500,
    commissionPaid: 94500,
    joinedDate: '2025-09-01',
  },
];

const INITIAL_USERS: User[] = [
  {
    id: 'user-admin',
    name: 'Admin FurniHub',
    email: 'admin@furnihub.com',
    role: 'admin',
    phone: '+2348003876448',
    address: 'FurniHub Towers, Victoria Island',
    city: 'Lagos',
    state: 'Lagos State',
    country: 'Nigeria',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    status: 'active',
    createdAt: '2025-01-01',
  },
  {
    id: 'user-vendor-1',
    name: 'Lars Thorne (Nordic Timber)',
    email: 'vendor@nordictimber.com',
    role: 'vendor',
    phone: '+2348039281720',
    address: '14 Admiralty Way, Lekki',
    city: 'Lagos',
    state: 'Lagos State',
    country: 'Nigeria',
    avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=200&q=80',
    status: 'active',
    createdAt: '2025-04-10',
    vendorId: 'vendor-1',
  },
  {
    id: 'user-vendor-2',
    name: 'David Adeleke (Artisan Woodcraft)',
    email: 'vendor@artisanwood.com',
    role: 'vendor',
    phone: '+2348028734911',
    address: '88 Akin Adesola Street',
    city: 'Lagos',
    state: 'Lagos State',
    country: 'Nigeria',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    status: 'active',
    createdAt: '2025-05-18',
    vendorId: 'vendor-2',
  },
  {
    id: 'user-customer-1',
    name: 'Chidi Okafor',
    email: 'customer@gmail.com',
    role: 'customer',
    phone: '+2348034567890',
    address: '24 Bourdillon Road, Ikoyi',
    city: 'Lagos',
    state: 'Lagos State',
    country: 'Nigeria',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    status: 'active',
    createdAt: '2025-06-01',
  },
  {
    id: 'user-customer-2',
    name: 'Amara Johnson',
    email: 'amara@furnihub.com',
    role: 'customer',
    phone: '+2348091122334',
    address: 'Plot 43 Mississippi Street, Maitama',
    city: 'Abuja',
    state: 'FCT',
    country: 'Nigeria',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    status: 'active',
    createdAt: '2025-07-15',
  },
];

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Malmö Cloud Bouclé 3-Piece Modular Sectional',
    slug: 'malmo-cloud-boucle-sectional',
    description: 'Experience unparalleled luxury with the Malmö Modular Sectional. Featuring Italian ivory bouclé upholstery over multi-density foam and feather blend cushioning. Built upon a kiln-dried European birch hardwood frame.',
    price: 480000,
    discountPrice: 432000,
    category: 'Sofas & Sectionals',
    categoryId: 'cat-sofas',
    vendorId: 'vendor-1',
    vendorName: 'Nordic Timber & Stone',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540518614846-7ede433c4570?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 8,
    sku: 'NTS-SOF-001',
    material: 'Italian Bouclé & Kiln-Dried Birch',
    colour: 'Ivory Cream',
    dimensions: '290cm (W) x 165cm (D) x 78cm (H)',
    weight: '72kg',
    rating: 4.9,
    reviewsCount: 34,
    featured: true,
    availability: 'in_stock',
    createdAt: '2025-06-10',
    updatedAt: '2025-08-20',
  },
  {
    id: 'prod-2',
    name: 'Kensington Cognac Hand-Burnished Leather Chesterfield',
    slug: 'kensington-cognac-leather-chesterfield',
    description: 'Classic British silhouette reimagined for high-end modern living. Top-grain aniline leather hand-tufted with deep buttons and solid antique brass nailhead accents.',
    price: 650000,
    discountPrice: 590000,
    category: 'Sofas & Sectionals',
    categoryId: 'cat-sofas',
    vendorId: 'vendor-2',
    vendorName: 'Artisan Woodcraft Co.',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 5,
    sku: 'AWC-SOF-002',
    material: 'Top-Grain Aniline Leather & Solid Teak',
    colour: 'Cognac Brown',
    dimensions: '225cm (W) x 96cm (D) x 82cm (H)',
    weight: '68kg',
    rating: 4.8,
    reviewsCount: 19,
    featured: true,
    availability: 'in_stock',
    createdAt: '2025-06-15',
    updatedAt: '2025-08-21',
  },
  {
    id: 'prod-3',
    name: 'Sorrento Velvet Curve Chaise Lounge',
    slug: 'sorrento-velvet-curve-chaise-lounge',
    description: 'An organic kidney-shaped silhouette with deep jewel-toned velvet fabric and brushed champagne gold stainless steel plinth base. A showstopper for formal salons.',
    price: 380000,
    discountPrice: 345000,
    category: 'Sofas & Sectionals',
    categoryId: 'cat-sofas',
    vendorId: 'vendor-3',
    vendorName: 'Velvet & Brass Studio',
    images: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 6,
    sku: 'VBS-SOF-003',
    material: 'Performance Velvet & Brushed Gold Steel',
    colour: 'Forest Emerald',
    dimensions: '195cm (W) x 90cm (D) x 76cm (H)',
    weight: '44kg',
    rating: 5.0,
    reviewsCount: 14,
    featured: false,
    availability: 'in_stock',
    createdAt: '2025-07-01',
    updatedAt: '2025-08-15',
  },
  {
    id: 'prod-4',
    name: 'Kyoto Floating Walnut King Platform Bed',
    slug: 'kyoto-floating-walnut-platform-bed',
    description: 'Minimalist Japanese joinery meets solid American black walnut. Features integrated floating cantilever bedside nightstands with ambient underbed LED channel readying.',
    price: 520000,
    discountPrice: 475000,
    category: 'Beds & Headboards',
    categoryId: 'cat-beds',
    vendorId: 'vendor-1',
    vendorName: 'Nordic Timber & Stone',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540518614846-7ede433c4570?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 4,
    sku: 'NTS-BED-001',
    material: 'FSC Solid Black Walnut & Natural Wax Finish',
    colour: 'Rich Walnut',
    dimensions: '220cm (L) x 210cm (W) x 85cm (H)',
    weight: '88kg',
    rating: 4.95,
    reviewsCount: 22,
    featured: true,
    availability: 'in_stock',
    createdAt: '2025-06-20',
    updatedAt: '2025-08-25',
  },
  {
    id: 'prod-5',
    name: 'Savoy Winged Bouclé King Bed with Tufted Headboard',
    slug: 'savoy-winged-boucle-king-bed',
    description: 'Imposing 140cm high upholstered headboard framed by architectural side wings. Soft textured sand bouclé fabric over silent sprung slatted timber foundation.',
    price: 450000,
    discountPrice: 410000,
    category: 'Beds & Headboards',
    categoryId: 'cat-beds',
    vendorId: 'vendor-3',
    vendorName: 'Velvet & Brass Studio',
    images: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 7,
    sku: 'VBS-BED-002',
    material: 'Textured Bouclé Fabric & Solid Birch',
    colour: 'Oatmeal Sand',
    dimensions: '215cm (L) x 205cm (W) x 140cm (H)',
    weight: '75kg',
    rating: 4.85,
    reviewsCount: 16,
    featured: false,
    availability: 'in_stock',
    createdAt: '2025-07-05',
    updatedAt: '2025-08-28',
  },
  {
    id: 'prod-6',
    name: 'Carrara Fluted Pillar 8-Seater Dining Table',
    slug: 'carrara-fluted-pillar-dining-table',
    description: 'Showcasing a 30mm thick honed Italian Carrara marble boat-shaped tabletop perched atop twin solid fluted natural white oak cylindrical monolithic pillars.',
    price: 780000,
    discountPrice: 720000,
    category: 'Dining Tables',
    categoryId: 'cat-dining',
    vendorId: 'vendor-1',
    vendorName: 'Nordic Timber & Stone',
    images: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 3,
    sku: 'NTS-DIN-001',
    material: 'Natural Italian Carrara Marble & White Oak',
    colour: 'Honed White & Natural Oak',
    dimensions: '240cm (L) x 110cm (W) x 76cm (H)',
    weight: '145kg',
    rating: 5.0,
    reviewsCount: 28,
    featured: true,
    availability: 'in_stock',
    createdAt: '2025-06-25',
    updatedAt: '2025-08-30',
  },
  {
    id: 'prod-7',
    name: 'Iroko Live Edge Hand-Carved Dining Table',
    slug: 'iroko-live-edge-dining-table',
    description: 'Sustainably sourced single-slab seasoned African Iroko hardwood preserving natural bark contours. Sealed with organic tung oil and supported by matte charcoal steel trestles.',
    price: 620000,
    discountPrice: 580000,
    category: 'Dining Tables',
    categoryId: 'cat-dining',
    vendorId: 'vendor-2',
    vendorName: 'Artisan Woodcraft Co.',
    images: [
      'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 4,
    sku: 'AWC-DIN-002',
    material: 'Solid Iroko Wood & Matte Powder Steel',
    colour: 'Deep Golden Honey',
    dimensions: '220cm (L) x 100cm (W) x 76cm (H)',
    weight: '110kg',
    rating: 4.9,
    reviewsCount: 15,
    featured: false,
    availability: 'in_stock',
    createdAt: '2025-07-10',
    updatedAt: '2025-09-01',
  },
  {
    id: 'prod-8',
    name: 'Acapulco Sculptural Sheepskin Accent Chair',
    slug: 'acapulco-sculptural-sheepskin-chair',
    description: 'Iconic curved silhouette draped in ultra-tactile Australian curly sheepskin wool with sculptural solid blackened ash tripod legs.',
    price: 260000,
    discountPrice: 235000,
    category: 'Chairs & Armchairs',
    categoryId: 'cat-chairs',
    vendorId: 'vendor-3',
    vendorName: 'Velvet & Brass Studio',
    images: [
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580481077195-c22ae224b171?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 12,
    sku: 'VBS-CHA-001',
    material: 'Curly Faux Sheepskin & Black Ash Timber',
    colour: 'Warm Chalk White',
    dimensions: '82cm (W) x 84cm (D) x 78cm (H)',
    weight: '18kg',
    rating: 4.9,
    reviewsCount: 31,
    featured: true,
    availability: 'in_stock',
    createdAt: '2025-06-28',
    updatedAt: '2025-09-02',
  },
  {
    id: 'prod-9',
    name: 'Oslo Natural Cane & Solid Oak Dining Chairs (Set of 2)',
    slug: 'oslo-cane-oak-dining-chairs-set',
    description: 'Mid-century Danish inspired dining chairs featuring hand-woven octagonal rattan cane backrests and high-resilience upholstered linen padded cushions.',
    price: 210000,
    discountPrice: 195000,
    category: 'Chairs & Armchairs',
    categoryId: 'cat-chairs',
    vendorId: 'vendor-1',
    vendorName: 'Nordic Timber & Stone',
    images: [
      'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519947486508-4e8992a71f76?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 10,
    sku: 'NTS-CHA-002',
    material: 'Natural Rattan Cane & Solid White Oak',
    colour: 'Natural Oak / Light Flax',
    dimensions: '54cm (W) x 56cm (D) x 82cm (H)',
    weight: '14kg (Pair)',
    rating: 4.75,
    reviewsCount: 20,
    featured: false,
    availability: 'in_stock',
    createdAt: '2025-07-12',
    updatedAt: '2025-09-03',
  },
  {
    id: 'prod-10',
    name: 'Stockholm Slatted Tambour Credenza & Wardrobe',
    slug: 'stockholm-slatted-tambour-credenza',
    description: 'Continuous slatted tambour doors that slide seamlessly along hidden tracks. Houses soft-close interior drawers, adjustable shelving, and brass clothing rail.',
    price: 490000,
    discountPrice: 440000,
    category: 'Wardrobes & Storage',
    categoryId: 'cat-wardrobes',
    vendorId: 'vendor-2',
    vendorName: 'Artisan Woodcraft Co.',
    images: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 5,
    sku: 'AWC-WAR-001',
    material: 'Solid American Walnut & Brushed Brass',
    colour: 'Smoked Walnut',
    dimensions: '180cm (W) x 50cm (D) x 190cm (H)',
    weight: '82kg',
    rating: 4.85,
    reviewsCount: 18,
    featured: true,
    availability: 'in_stock',
    createdAt: '2025-07-18',
    updatedAt: '2025-09-05',
  },
  {
    id: 'prod-11',
    name: 'Apex Dual-Motor Solid Walnut Executive Standing Desk',
    slug: 'apex-dual-motor-walnut-standing-desk',
    description: 'Electric height-adjustable desk featuring ultra-quiet German motors, four memory presets, anti-collision sensor, and a continuous 160cm solid walnut timber desktop with wire tray.',
    price: 395000,
    discountPrice: 360000,
    category: 'Office Furniture',
    categoryId: 'cat-office',
    vendorId: 'vendor-4',
    vendorName: 'ErgoForm Workspaces',
    images: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 9,
    sku: 'EFW-OFF-001',
    material: 'Solid Walnut Top & Heavy-Gauge Steel Frame',
    colour: 'Natural Walnut & Matte Black',
    dimensions: '160cm (W) x 80cm (D) x 62-128cm (H)',
    weight: '52kg',
    rating: 4.9,
    reviewsCount: 27,
    featured: true,
    availability: 'in_stock',
    createdAt: '2025-07-22',
    updatedAt: '2025-09-06',
  },
  {
    id: 'prod-12',
    name: 'ErgoTask Pro High-Back Breathable Mesh Chair',
    slug: 'ergotask-pro-mesh-chair',
    description: 'Certified ergonomic chair with dynamic lumbar feedback, 4D adjustable armrests, synchronized recline with lock, and Italian breathable elastomeric mesh.',
    price: 185000,
    discountPrice: 165000,
    category: 'Office Furniture',
    categoryId: 'cat-office',
    vendorId: 'vendor-4',
    vendorName: 'ErgoForm Workspaces',
    images: [
      'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1580481077195-c22ae224b171?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 15,
    sku: 'EFW-OFF-002',
    material: 'Cast Aluminum & Engineered Breathable Mesh',
    colour: 'Graphite Shadow',
    dimensions: '68cm (W) x 66cm (D) x 115-125cm (H)',
    weight: '21kg',
    rating: 4.8,
    reviewsCount: 33,
    featured: false,
    availability: 'in_stock',
    createdAt: '2025-07-25',
    updatedAt: '2025-09-08',
  },
  {
    id: 'prod-13',
    name: 'Verona Travertine & Fluted Oak 200cm TV Console',
    slug: 'verona-travertine-fluted-oak-tv-console',
    description: 'Sublime architectural media console showcasing a honed Italian Roman travertine top surface, tambour slatted oak cabinet fronts, and cord pass-through portals.',
    price: 360000,
    discountPrice: 325000,
    category: 'TV Stands & Media Units',
    categoryId: 'cat-tv',
    vendorId: 'vendor-1',
    vendorName: 'Nordic Timber & Stone',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 7,
    sku: 'NTS-TVS-001',
    material: 'Natural Roman Travertine & Solid Oak',
    colour: 'Beige Travertine & Bleached Oak',
    dimensions: '200cm (W) x 45cm (D) x 52cm (H)',
    weight: '62kg',
    rating: 4.95,
    reviewsCount: 25,
    featured: true,
    availability: 'in_stock',
    createdAt: '2025-07-30',
    updatedAt: '2025-09-10',
  },
  {
    id: 'prod-14',
    name: 'Santorini Grade-A Teak Outdoor Sofa & Table Lounge Set',
    slug: 'santorini-teak-outdoor-lounge-set',
    description: 'Complete luxury patio ensemble including a 3-seater teak sofa, two deep club armchairs, and a low slatted coffee table. Cushioned in water-repellent, fade-proof Sunbrella fabric.',
    price: 890000,
    discountPrice: 820000,
    category: 'Outdoor Furniture',
    categoryId: 'cat-outdoor',
    vendorId: 'vendor-5',
    vendorName: 'Solana Outdoor Living',
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 3,
    sku: 'SOL-OUT-001',
    material: 'Sustainably Farmed Grade-A Teak & Sunbrella Fabric',
    colour: 'Natural Golden Teak / Crisp Sand',
    dimensions: 'Sofa: 220cm x 88cm x 72cm | Table: 130cm x 70cm',
    weight: '115kg Set',
    rating: 5.0,
    reviewsCount: 19,
    featured: true,
    availability: 'in_stock',
    createdAt: '2025-08-01',
    updatedAt: '2025-09-12',
  },
  {
    id: 'prod-15',
    name: 'Balboa All-Weather Woven Wicker Sun Lounger with Wheels',
    slug: 'balboa-woven-wicker-sun-lounger',
    description: 'Hand-woven synthetic rattan resistant to UV and chlorine over a powder-coated rustproof aluminum frame. 5 reclining positions with concealed rubber-tread wheels.',
    price: 240000,
    discountPrice: 215000,
    category: 'Outdoor Furniture',
    categoryId: 'cat-outdoor',
    vendorId: 'vendor-5',
    vendorName: 'Solana Outdoor Living',
    images: [
      'https://images.unsplash.com/photo-1519974719765-e6559eac2575?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 8,
    sku: 'SOL-OUT-002',
    material: 'High-Density Polyethylene Rattan & Aluminum',
    colour: 'Muted Driftwood Grey',
    dimensions: '205cm (L) x 72cm (W) x 34cm (H)',
    weight: '22kg',
    rating: 4.8,
    reviewsCount: 12,
    featured: false,
    availability: 'in_stock',
    createdAt: '2025-08-05',
    updatedAt: '2025-09-14',
  },
  {
    id: 'prod-16',
    name: 'Geneva Fluted Glass & Matte Brass Display Cabinet',
    slug: 'geneva-fluted-glass-display-cabinet',
    description: 'Tall dual-door curio display case with reeded fluted tempered safety glass, integrated warm interior downlighting, and electroplated satin brass handles.',
    price: 430000,
    discountPrice: 395000,
    category: 'Wardrobes & Storage',
    categoryId: 'cat-wardrobes',
    vendorId: 'vendor-2',
    vendorName: 'Artisan Woodcraft Co.',
    images: [
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80',
    ],
    stockQuantity: 4,
    sku: 'AWC-WAR-002',
    material: 'Tempered Reeded Glass & Solid Stained Oak',
    colour: 'Black Charcoal Stained Oak',
    dimensions: '100cm (W) x 42cm (D) x 195cm (H)',
    weight: '64kg',
    rating: 4.9,
    reviewsCount: 11,
    featured: false,
    availability: 'in_stock',
    createdAt: '2025-08-10',
    updatedAt: '2025-09-15',
  },
];

const INITIAL_SETTINGS: PlatformSettings = {
  marketplaceName: 'FurniHub',
  commissionPercentage: 5, // 5% configurable platform fee
  supportWhatsApp: '+2348003876448',
  supportEmail: 'concierge@furnihub.com',
  supportPhone: '+234 1 800 FURNI (38764)',
  currencySymbol: '₦',
  deliveryFee: 15000,
  freeDeliveryThreshold: 500000,
  heroBannerTitle: 'Exceptional Furniture from Africa’s Finest Artisan Ateliers',
  heroBannerSubtitle: 'Discover curated collections of solid hardwoods, bouclé modulars, and bespoke craftsmanship delivered directly from verified master workshops.',
  promoAnnouncement: 'Complimentary white-glove delivery across Lagos and Abuja on orders over ₦500,000 · Use code FURNI10 for 10% off',
  allowVendorRegistration: true,
};

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    orderNumber: 'FH-2026-1001',
    customerId: 'user-customer-1',
    customerName: 'Chidi Okafor',
    customerEmail: 'customer@gmail.com',
    customerPhone: '+2348034567890',
    items: [
      {
        productId: 'prod-1',
        productName: 'Malmö Cloud Bouclé 3-Piece Modular Sectional',
        productImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
        price: 432000,
        quantity: 1,
        vendorId: 'vendor-1',
        vendorName: 'Nordic Timber & Stone',
        commissionRate: 5,
        commissionAmount: 21600,
        vendorEarnings: 410400,
      },
    ],
    subtotal: 432000,
    deliveryFee: 15000,
    discount: 0,
    totalAmount: 447000,
    totalCommission: 21600,
    totalVendorEarnings: 410400,
    deliveryInfo: {
      customerName: 'Chidi Okafor',
      phone: '+2348034567890',
      email: 'customer@gmail.com',
      deliveryAddress: '24 Bourdillon Road, Ikoyi',
      city: 'Lagos',
      state: 'Lagos State',
      country: 'Nigeria',
      additionalInstructions: 'Call upon arrival at the security gate.',
    },
    paymentReference: 'T_PAYSTACK_89217364501',
    paymentMethod: 'Paystack',
    paymentStatus: 'success',
    orderStatus: 'Delivered',
    statusHistory: [
      { status: 'Pending Payment', timestamp: '2026-02-10T10:00:00Z' },
      { status: 'Paid', timestamp: '2026-02-10T10:05:00Z', note: 'Paystack verified ref T_PAYSTACK_89217364501' },
      { status: 'Processing', timestamp: '2026-02-11T09:30:00Z', note: 'Vendor inspected & packed' },
      { status: 'Shipped', timestamp: '2026-02-13T14:00:00Z', note: 'In transit via GIG Logistics' },
      { status: 'Delivered', timestamp: '2026-02-15T16:20:00Z', note: 'Signed by Chidi Okafor' },
    ],
    createdAt: '2026-02-10T10:00:00Z',
    updatedAt: '2026-02-15T16:20:00Z',
  },
  {
    id: 'ord-1002',
    orderNumber: 'FH-2026-1002',
    customerId: 'user-customer-2',
    customerName: 'Amara Johnson',
    customerEmail: 'amara@furnihub.com',
    customerPhone: '+2348091122334',
    items: [
      {
        productId: 'prod-8',
        productName: 'Acapulco Sculptural Sheepskin Accent Chair',
        productImage: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=600&q=80',
        price: 235000,
        quantity: 2,
        vendorId: 'vendor-3',
        vendorName: 'Velvet & Brass Studio',
        commissionRate: 5,
        commissionAmount: 23500,
        vendorEarnings: 446500,
      },
    ],
    subtotal: 470000,
    deliveryFee: 15000,
    discount: 0,
    totalAmount: 485000,
    totalCommission: 23500,
    totalVendorEarnings: 446500,
    deliveryInfo: {
      customerName: 'Amara Johnson',
      phone: '+2348091122334',
      email: 'amara@furnihub.com',
      deliveryAddress: 'Plot 43 Mississippi Street, Maitama',
      city: 'Abuja',
      state: 'FCT',
      country: 'Nigeria',
      additionalInstructions: 'Ground floor residence.',
    },
    paymentReference: 'T_PAYSTACK_99182374650',
    paymentMethod: 'Paystack',
    paymentStatus: 'success',
    orderStatus: 'Shipped',
    statusHistory: [
      { status: 'Pending Payment', timestamp: '2026-03-01T11:20:00Z' },
      { status: 'Paid', timestamp: '2026-03-01T11:24:00Z' },
      { status: 'Processing', timestamp: '2026-03-02T10:00:00Z' },
      { status: 'Shipped', timestamp: '2026-03-04T08:45:00Z', note: 'Dispatched to Abuja Hub' },
    ],
    createdAt: '2026-03-01T11:20:00Z',
    updatedAt: '2026-03-04T08:45:00Z',
  },
];

const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: 'pay-1',
    orderId: 'ord-1001',
    orderNumber: 'FH-2026-1001',
    reference: 'T_PAYSTACK_89217364501',
    amount: 447000,
    currency: 'NGN',
    customerEmail: 'customer@gmail.com',
    status: 'success',
    channel: 'card',
    paidAt: '2026-02-10T10:05:00Z',
  },
  {
    id: 'pay-2',
    orderId: 'ord-1002',
    orderNumber: 'FH-2026-1002',
    reference: 'T_PAYSTACK_99182374650',
    amount: 485000,
    currency: 'NGN',
    customerEmail: 'amara@furnihub.com',
    status: 'success',
    channel: 'card',
    paidAt: '2026-03-01T11:24:00Z',
  },
];

const INITIAL_COMMISSIONS: CommissionRecord[] = [
  {
    id: 'comm-1',
    orderId: 'ord-1001',
    orderNumber: 'FH-2026-1001',
    vendorId: 'vendor-1',
    vendorName: 'Nordic Timber & Stone',
    grossAmount: 432000,
    commissionRate: 5,
    commissionAmount: 21600,
    vendorAmount: 410400,
    status: 'settled',
    createdAt: '2026-02-10T10:05:00Z',
  },
  {
    id: 'comm-2',
    orderId: 'ord-1002',
    orderNumber: 'FH-2026-1002',
    vendorId: 'vendor-3',
    vendorName: 'Velvet & Brass Studio',
    grossAmount: 470000,
    commissionRate: 5,
    commissionAmount: 23500,
    vendorAmount: 446500,
    status: 'recorded',
    createdAt: '2026-03-01T11:24:00Z',
  },
];

const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    userId: 'user-customer-1',
    userName: 'Chidi Okafor',
    rating: 5,
    comment: 'The quality of this Malmö modular is sublime! The bouclé fabric is so dense and rich, and the craftsmanship from Nordic Timber is equal to the top furniture houses in Milan. Delivered right to Ikoyi on time.',
    date: '2026-02-18',
  },
  {
    id: 'rev-2',
    productId: 'prod-8',
    userId: 'user-customer-2',
    userName: 'Amara Johnson',
    rating: 5,
    comment: 'Absolutely stunning sculptural chairs. Guests in my Abuja living room cannot stop touching the sheepskin fabric. Great communication via WhatsApp with Velvet & Brass Studio.',
    date: '2026-03-05',
  },
];

// Singleton Database Engine
class Database {
  private state: DatabaseState;

  constructor() {
    this.state = {
      users: [...INITIAL_USERS],
      vendors: [...INITIAL_VENDORS],
      categories: [...INITIAL_CATEGORIES],
      products: [...INITIAL_PRODUCTS],
      orders: [...INITIAL_ORDERS],
      payments: [...INITIAL_PAYMENTS],
      commissions: [...INITIAL_COMMISSIONS],
      reviews: [...INITIAL_REVIEWS],
      settings: { ...INITIAL_SETTINGS },
    };
  }

  // Getters
  getUsers() { return this.state.users; }
  getVendors() { return this.state.vendors; }
  getCategories() { return this.state.categories; }
  getProducts() { return this.state.products; }
  getOrders() { return this.state.orders; }
  getPayments() { return this.state.payments; }
  getCommissions() { return this.state.commissions; }
  getReviews() { return this.state.reviews; }
  getSettings() { return this.state.settings; }

  // User methods
  findUserById(id: string) { return this.state.users.find(u => u.id === id); }
  findUserByEmail(email: string) {
    return this.state.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }
  addUser(user: User) {
    this.state.users.push(user);
    return user;
  }
  updateUser(id: string, updates: Partial<User>) {
    const idx = this.state.users.findIndex(u => u.id === id);
    if (idx !== -1) {
      this.state.users[idx] = { ...this.state.users[idx], ...updates };
      return this.state.users[idx];
    }
    return null;
  }

  // Vendor methods
  findVendorById(id: string) { return this.state.vendors.find(v => v.id === id); }
  findVendorByUserId(userId: string) { return this.state.vendors.find(v => v.userId === userId); }
  findVendorBySlug(slug: string) { return this.state.vendors.find(v => v.slug === slug); }
  addVendor(vendor: Vendor) {
    this.state.vendors.push(vendor);
    return vendor;
  }
  updateVendor(id: string, updates: Partial<Vendor>) {
    const idx = this.state.vendors.findIndex(v => v.id === id);
    if (idx !== -1) {
      this.state.vendors[idx] = { ...this.state.vendors[idx], ...updates };
      return this.state.vendors[idx];
    }
    return null;
  }

  // Product methods
  findProductById(id: string) { return this.state.products.find(p => p.id === id); }
  findProductBySlug(slug: string) { return this.state.products.find(p => p.slug === slug); }
  addProduct(product: Product) {
    this.state.products.push(product);
    // update category productCount
    const cat = this.state.categories.find(c => c.id === product.categoryId || c.name === product.category);
    if (cat) cat.productCount++;
    // update vendor productCount
    const v = this.state.vendors.find(vend => vend.id === product.vendorId);
    if (v) v.productCount++;
    return product;
  }
  updateProduct(id: string, updates: Partial<Product>) {
    const idx = this.state.products.findIndex(p => p.id === id);
    if (idx !== -1) {
      this.state.products[idx] = { ...this.state.products[idx], ...updates, updatedAt: new Date().toISOString() };
      return this.state.products[idx];
    }
    return null;
  }
  deleteProduct(id: string) {
    const idx = this.state.products.findIndex(p => p.id === id);
    if (idx !== -1) {
      const deleted = this.state.products.splice(idx, 1)[0];
      const cat = this.state.categories.find(c => c.id === deleted.categoryId || c.name === deleted.category);
      if (cat && cat.productCount > 0) cat.productCount--;
      const v = this.state.vendors.find(vend => vend.id === deleted.vendorId);
      if (v && v.productCount > 0) v.productCount--;
      return deleted;
    }
    return null;
  }

  // Categories methods
  findCategoryById(id: string) { return this.state.categories.find(c => c.id === id); }
  addCategory(category: Category) {
    this.state.categories.push(category);
    return category;
  }
  updateCategory(id: string, updates: Partial<Category>) {
    const idx = this.state.categories.findIndex(c => c.id === id);
    if (idx !== -1) {
      this.state.categories[idx] = { ...this.state.categories[idx], ...updates };
      return this.state.categories[idx];
    }
    return null;
  }
  deleteCategory(id: string) {
    const idx = this.state.categories.findIndex(c => c.id === id);
    if (idx !== -1) {
      return this.state.categories.splice(idx, 1)[0];
    }
    return null;
  }

  // Order methods
  findOrderById(id: string) { return this.state.orders.find(o => o.id === id); }
  findOrderByNumber(num: string) { return this.state.orders.find(o => o.orderNumber === num); }
  findOrderByPaymentRef(ref: string) { return this.state.orders.find(o => o.paymentReference === ref); }
  addOrder(order: Order) {
    this.state.orders.unshift(order);
    return order;
  }
  updateOrder(id: string, updates: Partial<Order>) {
    const idx = this.state.orders.findIndex(o => o.id === id);
    if (idx !== -1) {
      this.state.orders[idx] = { ...this.state.orders[idx], ...updates, updatedAt: new Date().toISOString() };
      return this.state.orders[idx];
    }
    return null;
  }

  // Payment methods
  addPayment(payment: PaymentRecord) {
    this.state.payments.unshift(payment);
    return payment;
  }

  // Commission methods
  addCommission(comm: CommissionRecord) {
    this.state.commissions.unshift(comm);
    return comm;
  }

  // Review methods
  addReview(review: Review) {
    this.state.reviews.unshift(review);
    // recalculate product rating
    const prodReviews = this.state.reviews.filter(r => r.productId === review.productId);
    const avg = prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length;
    this.updateProduct(review.productId, {
      rating: parseFloat(avg.toFixed(1)),
      reviewsCount: prodReviews.length,
    });
    return review;
  }

  // Settings
  updateSettings(updates: Partial<PlatformSettings>) {
    this.state.settings = { ...this.state.settings, ...updates };
    return this.state.settings;
  }

  // Seed / Reset helper
  resetToDefault() {
    this.state = {
      users: [...INITIAL_USERS],
      vendors: [...INITIAL_VENDORS],
      categories: [...INITIAL_CATEGORIES],
      products: [...INITIAL_PRODUCTS],
      orders: [...INITIAL_ORDERS],
      payments: [...INITIAL_PAYMENTS],
      commissions: [...INITIAL_COMMISSIONS],
      reviews: [...INITIAL_REVIEWS],
      settings: { ...INITIAL_SETTINGS },
    };
    return true;
  }
}

export const db = new Database();
