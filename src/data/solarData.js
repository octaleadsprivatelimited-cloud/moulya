export const COMPANY_INFO = {
  name: 'Moulya Solar Energies',
  shortName: 'Moulya Solar',
  tagline: 'PM Surya Ghar Approved Vendor & MNRE Certified Solar Installer',
  phone: '+91 97000 45000',
  phoneHref: 'tel:+919700045000',
  whatsappHref: 'https://wa.me/919700045000?text=Hello%20Moulya%20Solar%2C%20I%20would%20like%20a%20free%20solar%20site%20survey.',
  email: 'info@moulya.in',
  address: '7-59/32, Tirumala Enclave, Dammaiguda, ECIL, Hyderabad, Telangana 500083',
  hours: 'Mon – Fri: 9:00 AM – 6:00 PM | Sat: 9:00 AM – 4:00 PM',
  rating: '4.8',
  reviewCount: '200+',
  languages: ['English', 'Telugu', 'Hindi'],
};

export const TRUST_METRICS = [
  { label: 'MNRE & PM Surya Ghar', value: 'Approved Vendor', sub: 'Direct DBT Subsidy' },
  { label: 'Max Govt. Subsidy', value: '₹78,000', sub: 'For 3kW & Above' },
  { label: 'Panel Warranty', value: '25 Years', sub: 'Tier-1 Mono PERC / Bifacial' },
  { label: 'Customer Rating', value: '4.8 / 5.0', sub: '200+ Verified Reviews' },
];

export const SYSTEM_TYPES = [
  {
    id: 'on-grid',
    name: 'On-Grid Solar System',
    badge: 'Most Popular • Subsidy Eligible',
    idealFor: 'Homes & offices with reliable grid power looking to slash electricity bills by up to 90%.',
    subsidyEligible: true,
    batteryBackup: 'No (Grid-tied with Net Metering)',
    payback: '3 – 4 Years',
    features: [
      'Eligible for up to ₹78,000 PM Surya Ghar subsidy',
      'Exports excess power to DISCOM via Net Metering',
      'Lowest upfront cost & fastest ROI',
      'Zero battery replacement maintenance',
    ],
  },
  {
    id: 'hybrid',
    name: 'Hybrid Solar System',
    badge: 'Power Cut Protection',
    idealFor: 'Areas with frequent power outages needing both net-metering savings and battery backup.',
    subsidyEligible: false,
    batteryBackup: 'Yes (Lithium-ion / Tubular)',
    payback: '4.5 – 5.5 Years',
    features: [
      'Seamless automatic switchover during grid outages',
      'Stores daytime solar energy for night-time use',
      'Exports surplus power once batteries are full',
      'Smart app monitoring for load & battery health',
    ],
  },
  {
    id: 'off-grid',
    name: 'Off-Grid Solar System',
    badge: '100% Grid Independent',
    idealFor: 'Farmhouses, remote sites, and agricultural plots without reliable utility grid access.',
    subsidyEligible: false,
    batteryBackup: 'Yes (High-capacity Bank)',
    payback: '5 – 6 Years',
    features: [
      'Complete energy independence from utility grid',
      'Custom-sized battery bank for multi-day autonomy',
      'Heavy-duty MPPT charge controllers',
      'Ideal for rural & semi-urban installations',
    ],
  },
];

export const SUBSIDY_SLABS = [
  {
    capacity: '1 kW System',
    subsidy: '₹30,000',
    monthlyBill: '₹1,000 – ₹1,500',
    roofArea: '~100 sq. ft.',
    annualGeneration: '~1,400 – 1,500 Units',
  },
  {
    capacity: '2 kW System',
    subsidy: '₹60,000',
    monthlyBill: '₹1,500 – ₹2,800',
    roofArea: '~200 sq. ft.',
    annualGeneration: '~2,800 – 3,000 Units',
  },
  {
    capacity: '3 kW & Above',
    subsidy: '₹78,000 (Max Cap)',
    monthlyBill: '₹3,000+',
    roofArea: '~300+ sq. ft.',
    annualGeneration: '4,200+ Units',
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: '5 kW Residential Bifacial Rooftop',
    location: 'Dammaiguda, Hyderabad',
    state: 'Telangana',
    category: 'Residential',
    capacity: '5 kW',
    systemType: 'On-Grid + Net Metering',
    savings: '₹5,400 / month saved',
    subsidy: '₹78,000 Received',
    description: 'Elevated GI structure allowing full terrace usage with Tier-1 550Wp bifacial panels.',
  },
  {
    id: 2,
    title: '50 kW Commercial Cold Storage Plant',
    location: 'Autonagar, Vijayawada',
    state: 'Andhra Pradesh',
    category: 'Commercial',
    capacity: '50 kW',
    systemType: 'On-Grid Industrial',
    savings: '₹48,000 / month saved',
    subsidy: 'Accelerated Depreciation',
    description: 'High-efficiency string inverter array engineered for daytime peak refrigeration loads.',
  },
  {
    id: 3,
    title: '3 kW PM Surya Ghar Home System',
    location: 'Hanamkonda, Warangal',
    state: 'Telangana',
    category: 'Residential',
    capacity: '3 kW',
    systemType: 'On-Grid',
    savings: '₹3,200 / month saved',
    subsidy: '₹78,000 Received',
    description: 'Complete end-to-end TGNPDCL net metering approval and DBT subsidy credited in 28 days.',
  },
  {
    id: 4,
    title: '25 kW Educational Campus Array',
    location: 'MVP Colony, Visakhapatnam',
    state: 'Andhra Pradesh',
    category: 'Commercial',
    capacity: '25 kW',
    systemType: 'On-Grid',
    savings: '₹24,500 / month saved',
    subsidy: 'Commercial Tax Benefit',
    description: 'Cyclone-rated wind-resistant mounting structure designed for coastal Visakhapatnam.',
  },
  {
    id: 5,
    title: '10 kW Villa Hybrid Backup System',
    location: 'Jubilee Hills, Hyderabad',
    state: 'Telangana',
    category: 'Residential',
    capacity: '10 kW',
    systemType: 'Hybrid + Lithium',
    savings: '₹11,000 / month saved',
    subsidy: 'Custom Hybrid',
    description: 'Seamless whole-home backup with smart load management and mobile app telemetry.',
  },
  {
    id: 6,
    title: '100 kW Textile & Spinning Mill',
    location: 'Guntur Industrial Estate',
    state: 'Andhra Pradesh',
    category: 'Industrial',
    capacity: '100 kW',
    systemType: 'On-Grid HT',
    savings: '₹95,000 / month saved',
    subsidy: '3.2 Yr Payback',
    description: 'HT synchronized solar plant cutting daytime grid dependency by 65%.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Srinivas Rao K.',
    location: 'ECIL, Hyderabad',
    system: '5 kW On-Grid',
    quote:
      'Moulya Solar handled everything—from the free site survey to TGNPDCL net metering and my ₹78,000 PM Surya Ghar subsidy. My monthly bill dropped from ₹6,200 to ₹180.',
  },
  {
    name: 'Lakshmi Narayana P.',
    location: 'Vijayawada, AP',
    system: '3 kW On-Grid',
    quote:
      'Very transparent pricing and neat cabling work. Their engineers explained the panel tilt and earthing clearly, and the subsidy was credited directly to my bank account.',
  },
  {
    name: 'Anitha Reddy M.',
    location: 'Karimnagar, Telangana',
    system: '5 kW Hybrid',
    quote:
      'We used to face frequent voltage fluctuations. The hybrid system installed by Moulya Solar gives us uninterrupted power and huge savings every month.',
  },
  {
    name: 'Venkatesh Goud B.',
    location: 'Guntur, AP',
    system: '10 kW Commercial',
    quote:
      'Our clinic’s daytime AC load was costing us ₹18,000 a month. With Moulya Solar’s 10 kW array, our bill is down by 85% and the ROI is right on track.',
  },
  {
    name: 'Padmavathi Devi S.',
    location: 'MVP Colony, Visakhapatnam',
    system: '3 kW On-Grid',
    quote:
      'Living near the coast, we worried about wind and corrosion. They used heavy-duty galvanized structures and completed net metering without us visiting any office.',
  },
  {
    name: 'Ramesh Babu T.',
    location: 'Hanamkonda, Warangal',
    system: '4 kW On-Grid',
    quote:
      'From the first site survey to the ₹78,000 DBT subsidy hitting my bank account, the team was punctual, polite, and super knowledgeable.',
  },
];

export const SERVICE_AREAS = {
  Telangana: [
    'Hyderabad', 'Secunderabad', 'Rangareddy', 'Medchal-Malkajgiri',
    'Warangal', 'Karimnagar', 'Nizamabad', 'Khammam', 'Nalgonda', 'Mahabubnagar',
  ],
  'Andhra Pradesh': [
    'Vijayawada', 'Visakhapatnam', 'Guntur', 'Tirupati',
    'Rajahmundry', 'Kakinada', 'Nellore', 'Kurnool', 'Anantapur', 'Ongole',
  ],
};

export const FAQS = [
  {
    q: 'How do I get the ₹78,000 PM Surya Ghar subsidy?',
    a: 'As an MNRE-certified & PM Surya Ghar approved vendor, Moulya Solar registers your application on the National Portal, completes the installation with DCR-compliant panels, coordinates DISCOM net-metering inspection, and ensures the subsidy is credited directly to your bank account via DBT.',
  },
  {
    q: 'How much roof space is required for a 3 kW solar system?',
    a: 'A 3 kW rooftop solar system typically requires around 270 to 300 sq. ft. of shadow-free roof area. We also offer elevated structures so you can continue using your terrace.',
  },
  {
    q: 'What is the lifespan and warranty of the solar panels?',
    a: 'We use Tier-1 Monocrystalline PERC and Bifacial panels that come with a 25-year linear performance warranty and 10–12 years product warranty, along with 5–10 years warranty on inverters.',
  },
  {
    q: 'Do you serve all districts in Andhra Pradesh and Telangana?',
    a: 'Yes! Our engineering and installation teams operate across all districts of Telangana (TGSPDCL / TGNPDCL) and Andhra Pradesh (APCPDCL / APEPDCL / APSPDCL).',
  },
];
