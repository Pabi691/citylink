import blogPostsRaw from './blogPosts.json';
import pagesDataRaw from './pagesData.json';

export interface ServicePricingRow {
  item: string;
  price: string;
}

export interface ServiceStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceDetail {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  longIntro: string[];
  whatIsTitle: string;
  whatIsBody: string[];
  highlightStat: { value: string; label: string };
  basePrice: number;
  priceTag: string;
  vehicle: string;
  image: string;
  iconName:
    | 'Home'
    | 'Sofa'
    | 'Building2'
    | 'Music'
    | 'Warehouse'
    | 'Briefcase'
    | 'Package'
    | 'Truck';
  steps: ServiceStep[];
  included: { title: string; description: string }[];
  pricingRows: ServicePricingRow[];
  pricingNote: string;
  considerations: { title: string; description: string }[];
}

export interface AreaDetail {
  slug: string;
  name: string;
  postcodes: string;
  headline: string;
  subheadline: string;
  intro: string[];
  localChallenges: string;
  sections: { title: string; body: string; tip: string }[];
  image: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  initial: string;
  rating: number;
  route: string;
  service: string;
  quote: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  image: string;
  imageAlt: string;
  category: string;
  readTime: string;
  excerpt: string;
  contentHtml: string;
}

export interface PageRecord {
  slug: string;
  name: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  bannerImage: string;
  bannerAlt: string;
  contentHtml: string;
}

export const BUSINESS_INFO = {
  name: 'Citylink Movers',
  tagline: 'We Do Intercity Removals',
  phoneDisplay: '07915 177785',
  phoneCompact: '07915177785',
  phoneHref: 'tel:+447915177785',
  whatsappHref: 'https://wa.me/+447915177785',
  email: 'citylinkmovers78@gmail.com',
  address: '60 Clovenstone Park, Edinburgh, EH14 3EY, UK',
  shortAddress: '60 Clovenstone Park, Edinburgh EH14 3EY',
  hours: 'Monday – Sunday: 8:00 am – 10:00 pm',
  bookingUrl: 'https://booking.citylinkmovers.co.uk/',
  googleReviewsUrl:
    'https://www.google.com/maps/place/CityLink+Movers/@55.9111588,-3.2724068,15z/data=!4m6!3m5!1s0x4887c746ca98ae6b:0xb45a196719c6ea28!8m2!3d55.9111588!4d-3.2724068!16s%2Fg%2F11ss8h1v9b',
  mapsShareUrl: 'https://maps.app.goo.gl/j2mkijNwSbLyXasZA',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7465.661051658172!2d-3.2724068!3d55.9111588!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4887c746ca98ae6b%3A0xb45a196719c6ea28!2sCityLink%20Movers%20Edinburgh%20Removals%20Service!5e1!3m2!1sen!2sin!4v1778664417845!5m2!1sen!2sin',
  social: {
    facebook: 'https://www.facebook.com/citylinkmovers',
    twitter: 'https://twitter.com/CitylinkMovers',
    linkedin: 'https://www.linkedin.com/in/citylinkmovers/',
  },
  companyReg: '06837274',
  insuranceLabel: 'Goods-in-Transit & £5M Public Liability Insured',
};

export const SERVICES_CATALOG: ServiceDetail[] = [
  {
    id: 'home',
    slug: '/residential-removals',
    name: 'Home / Residential Removals',
    shortName: 'Residential Removals',
    tagline: 'Stress-free house & flat removals across Edinburgh, Scotland & the UK',
    summary:
      'From 1-bed tenement flats to 4-bed family homes — fixed prices, free packing materials, dismantling & full insurance.',
    longIntro: [
      'Citylink Movers provides house removals across every Edinburgh postcode from EH1 to EH17, plus the surrounding Lothians, Fife, the Borders, and full UK intercity relocations.',
      'We handle one-bed tenement flats in Marchmont, Victorian terraces in Stockbridge, Georgian flats in the New Town, modern Quartermile builds, and family homes in Cramond, Murrayfield, Trinity and Corstorphine.',
    ],
    whatIsTitle: 'What are house removals?',
    whatIsBody: [
      'House removals are the professional packing, transport and unloading of a household’s contents from one property to another.',
      'A typical Citylink residential removal includes a trained crew of 2 to 4 movers, a dedicated Luton van or 7.5-tonne lorry, packing materials, furniture dismantling and full Goods-in-Transit insurance.',
    ],
    highlightStat: { value: '5,000+', label: 'Successful Moves Completed' },
    basePrice: 280,
    priceTag: 'From £200',
    vehicle: 'Luton Van + 2–4 Movers',
    image: '/images/ablft1.png',
    iconName: 'Home',
    steps: [
      {
        step: '01',
        title: 'Free Quote',
        description: 'Share your move details by phone, WhatsApp or our instant calculator.',
      },
      {
        step: '02',
        title: 'Fixed Price',
        description: 'Receive a clear written quote covering van size, crew and fuel.',
      },
      {
        step: '03',
        title: 'Preparation',
        description: 'Free moving boxes, tape and protective covers delivered before move day.',
      },
      {
        step: '04',
        title: 'Move Day & Setup',
        description: 'Floors protected, safe loading, and furniture reassembled in your rooms.',
      },
    ],
    included: [
      {
        title: 'Trained Moving Crew',
        description: '2 movers for flats and 3–4 experienced movers for larger family houses.',
      },
      {
        title: 'Right Van Size',
        description: 'Luton vans, 7.5-tonne trucks and larger vehicles matched to your inventory.',
      },
      {
        title: 'Free Packing Supplies',
        description: 'Moving boxes, tape, wardrobe cartons and bubble wrap available on request.',
      },
      {
        title: 'Furniture Protection',
        description: 'Sofa covers, mattress protectors and padded TV blankets as standard.',
      },
      {
        title: 'Dismantling & Reassembly',
        description: 'Full bed, wardrobe and dining table dismantling & reassembly included.',
      },
      {
        title: 'Fully Insured',
        description: 'Goods-in-Transit and £5m Public Liability insurance for complete peace of mind.',
      },
    ],
    pricingRows: [
      { item: '1-Bedroom Flat Within Edinburgh', price: '£200 – £350' },
      { item: '2-Bedroom Flat or Small House', price: '£350 – £600' },
      { item: '3-Bedroom House', price: '£500 – £900' },
      { item: '4-Bedroom+ House (With Survey)', price: 'From £800' },
    ],
    pricingNote:
      'Pricing depends on volume, distance, stair access and move date. Mid-week dates outside peak periods are typically lower.',
    considerations: [
      {
        title: 'Tenement Stair Access',
        description:
          'Top-floor walk-ups in EH3, EH8 and EH9 are handled effortlessly with sack trucks and shoulder straps.',
      },
      {
        title: 'Parking Suspensions',
        description:
          'We advise on and coordinate Edinburgh Council short-stay parking bays where required.',
      },
      {
        title: 'Scottish Settlement Dates',
        description:
          'Fridays are busiest for completions; we also offer short-term storage for exchange-to-entry gaps.',
      },
      {
        title: 'UK Intercity Relocations',
        description:
          'Dedicated direct runs from Edinburgh to Glasgow, London, Manchester, Birmingham, Leeds & Bristol.',
      },
    ],
  },
  {
    id: 'furniture',
    slug: '/furniture-removals',
    name: 'Furniture Removals',
    shortName: 'Furniture Removals',
    tagline: 'Same-day sofas, wardrobes, IKEA Loanhead & Gumtree pickups',
    summary:
      'Safe wrapping, stair carry, dismantle & reassemble included for individual items or multi-piece furniture loads.',
    longIntro: [
      'Citylink Movers handles furniture removals across every Edinburgh postcode and UK intercity corridor — from sofas and wardrobes that won’t fit up a tenement stair, to IKEA flat-pack runs from Loanhead, to Gumtree and Facebook Marketplace pickups.',
      'We work with antique and reproduction furniture, modern flat-packs, white goods, garden furniture and gym equipment. Every move includes padded blankets, corner protectors and careful dismantle-reassemble service.',
    ],
    whatIsTitle: 'What are furniture removals?',
    whatIsBody: [
      'Furniture removals are the professional pickup, transport and delivery of individual furniture items or small room sets — typically priced as a fixed fee per job rather than an open-ended hourly clock.',
      'Our crew measures before lifting, brings Allen keys and labelled hardware bags for exact reassembly, and protects door frames and stairwells at both addresses.',
    ],
    highlightStat: { value: '5,000+', label: 'Furniture Jobs Completed' },
    basePrice: 120,
    priceTag: 'From £40',
    vehicle: 'LWB Van + 2 Movers',
    image: '/images/service2.png',
    iconName: 'Sofa',
    steps: [
      {
        step: '01',
        title: 'Send Photos',
        description: 'Share a quick photo of the item, both postcodes, and floor levels.',
      },
      {
        step: '02',
        title: 'Fixed Quote',
        description: 'Receive a fixed-price quote for the complete job within minutes.',
      },
      {
        step: '03',
        title: 'Book Slot',
        description: 'Confirm via WhatsApp or phone to lock in your same-day or next-day slot.',
      },
      {
        step: '04',
        title: 'Delivery & Setup',
        description: 'We dismantle, transport, reassemble and position everything in your room.',
      },
    ],
    included: [
      {
        title: 'Trained Crew',
        description: '1 or 2 uniformed movers tailored to item weight and tenement stairs.',
      },
      {
        title: 'Correct Van Size',
        description: 'Medium transit vans and tail-lift Luton vans for oversized pieces.',
      },
      {
        title: 'Protective Equipment',
        description: 'Quilted blankets, ratchet straps, corner guards and sack trucks.',
      },
      {
        title: 'Dismantle & Reassemble',
        description: 'Full tool kit and labelled screw bags for wardrobes, beds and sofas.',
      },
      {
        title: 'Property Protection',
        description: 'Floor runners and door-frame protection at pickup and drop-off.',
      },
      {
        title: 'Licensed Disposal Option',
        description: 'Responsible recycling of unwanted furniture through licensed facilities.',
      },
    ],
    pricingRows: [
      { item: 'Single Item Ground Floor', price: '£40 – £70' },
      { item: 'Single Item With Stairs', price: '£60 – £100' },
      { item: 'IKEA Loanhead Pickup & Delivery', price: '£60 – £120' },
      { item: 'Multi-Item Job (3–6 Pieces)', price: 'From £120' },
    ],
    pricingNote: 'Fixed pricing agreed upfront with zero hidden stair or fuel surcharges.',
    considerations: [
      {
        title: 'Tenement Doorway Widths',
        description:
          'Older Edinburgh tenement doorways can be narrow — our crew assesses and dismantles cleanly when needed.',
      },
      {
        title: 'Tight Stair Turns',
        description:
          'Stair landings in EH3, EH8 and EH9 often require mid-move disassembly and padded wrapping.',
      },
      {
        title: 'IKEA Loanhead Click & Collect',
        description:
          'Fast same-day pickup and room-of-choice delivery for flat-packs and oversized boxes.',
      },
      {
        title: 'Marketplace Collections',
        description:
          'Reliable Gumtree & Facebook Marketplace collections with direct delivery to your door.',
      },
    ],
  },
  {
    id: 'office',
    slug: '/office-removals',
    name: 'Office Removals',
    shortName: 'Office Removals',
    tagline: 'Minimal downtime evening & weekend office relocations',
    summary:
      'Project-managed workspace moves with IT anti-static protection, crate hire, and out-of-hours scheduling.',
    longIntro: [
      'Citylink Movers handles office removals across Edinburgh and UK business hubs — from 4-desk creative studios in Leith Walk to 40+ desk relocations between George Street, Quartermile, Edinburgh Park and Edinburgh BioQuarter.',
      'We move solicitors, accountants, design agencies, software firms, dental and medical clinics. Every relocation is project-managed by a single named lead from survey to Monday-morning readiness.',
    ],
    whatIsTitle: 'What are office removals?',
    whatIsBody: [
      'Office removals are the project-managed relocation of desks, ergonomic chairs, monitors, servers, filing systems and confidential archives between business premises.',
      'Most moves take place between Friday 6pm and Sunday evening so your team walks into a fully set-up workspace on Monday morning with zero lost trading hours.',
    ],
    highlightStat: { value: '0 Days', label: 'Trading Downtime Target' },
    basePrice: 450,
    priceTag: 'From £600',
    vehicle: '2x Luton Vans + 4 Movers',
    image: '/images/delivery-man-2.jpg',
    iconName: 'Building2',
    steps: [
      {
        step: '01',
        title: 'Free On-Site Survey',
        description: 'We inspect both buildings, goods lifts, staircases and loading bays.',
      },
      {
        step: '02',
        title: 'Project Plan',
        description: 'Written schedule covering timing, crate count, vehicles and IT safety.',
      },
      {
        step: '03',
        title: 'Pre-Move Crates',
        description: 'Reusable lidded crates delivered and colour-coded by department.',
      },
      {
        step: '04',
        title: 'Out-of-Hours Move',
        description: 'Friday evening or weekend move and floor-plan desk placement.',
      },
    ],
    included: [
      {
        title: 'Free On-Site Survey',
        description: 'Full access, lift and loading assessment at origin and destination.',
      },
      {
        title: 'Dedicated Project Lead',
        description: 'Single point of contact coordinating crew, concierge and IT.',
      },
      {
        title: 'Anti-Static IT Wrapping',
        description: 'Dedicated padded sleeves and crates for screens, PCs and servers.',
      },
      {
        title: 'Reusable Moving Crates',
        description: 'Delivered in advance and labelled by desk number for rapid unpacking.',
      },
      {
        title: 'Out-of-Hours Flexibility',
        description: 'Evenings, weekends and bank holidays at transparent fixed rates.',
      },
      {
        title: '£5M Public Liability',
        description: 'Full commercial Goods-in-Transit and £5m Public Liability cover.',
      },
    ],
    pricingRows: [
      { item: 'Small Office (5–10 Desks)', price: '£600 – £1,500' },
      { item: 'Medium Office (10–20 Desks)', price: '£1,500 – £3,000' },
      { item: 'Large Office (20–40 Desks)', price: '£3,000 – £6,000' },
      { item: '40+ Desks Or Multi-Floor', price: 'From £6,000 (with survey)' },
    ],
    pricingNote: 'Fixed written quotations following a complimentary site survey.',
    considerations: [
      {
        title: 'New Town Georgian Buildings',
        description:
          'Narrow stone stairs and absence of lifts handled with extra crew and careful wall protection.',
      },
      {
        title: 'Quartermile & BioQuarter Access',
        description:
          'We coordinate advance goods-lift bookings and building concierge sign-offs.',
      },
      {
        title: 'Edinburgh Park & Business Parks',
        description:
          'Direct loading-bay access for 7.5-tonne trucks speeds up high-volume moves.',
      },
      {
        title: 'August Festival Logistics',
        description:
          'Overnight city-centre windows prevent Festival traffic delays.',
      },
    ],
  },
  {
    id: 'piano',
    slug: '/piano-removals',
    name: 'Piano Removals',
    shortName: 'Piano Removals',
    tagline: 'Specialist upright, baby grand & grand piano movers',
    summary:
      'Dedicated piano boards, stair-climbing dollies, quilted covers & specialist Goods-in-Transit cover up to £25,000.',
    longIntro: [
      'Citylink Movers provides specialist piano removals across Edinburgh, Scotland and the wider UK network. We move upright, baby grand, grand and digital stage pianos every week.',
      'From Bechstein and Steinway uprights in EH3 and EH9 tenements to Yamaha grands in Cramond and Murrayfield, our trained specialists protect both your instrument’s soundboard and your property’s woodwork.',
    ],
    whatIsTitle: 'What are piano removals?',
    whatIsBody: [
      'Piano removals require purpose-built piano skids, heavy-duty strapping, stair-climbing dollies and specialist lifting techniques to protect the cast-iron frame, soundboard and action.',
      'Unlike general couriers, our dedicated piano crew checks doorway widths and stair turns in advance and insures instruments up to £25,000 per move.',
    ],
    highlightStat: { value: '£25,000', label: 'Cover Per Piano Move' },
    basePrice: 240,
    priceTag: 'From £120',
    vehicle: 'Tail-Lift Van + 3 Specialists',
    image: '/images/pre-serv1.png',
    iconName: 'Music',
    steps: [
      {
        step: '01',
        title: 'Send Piano Photos',
        description: 'Share front/side photos of the piano, postcodes and floor levels.',
      },
      {
        step: '02',
        title: 'Fixed Quote',
        description: 'Written fixed quote within 1 hour for uprights or survey for grands.',
      },
      {
        step: '03',
        title: 'Schedule Window',
        description: 'Pick a convenient arrival slot 7 days a week.',
      },
      {
        step: '04',
        title: 'Specialist Transit',
        description: 'Crew arrives with piano boards, quilted covers and floor protection.',
      },
    ],
    included: [
      {
        title: 'Specialist 2–3 Person Crew',
        description: 'Experienced piano handlers trained in weight distribution & stair carries.',
      },
      {
        title: 'Dedicated Piano Equipment',
        description: 'Piano boards, neoprene-wheeled skates and heavy-duty ratchet straps.',
      },
      {
        title: 'Quilted Piano Covers',
        description: 'Full padded casework covers plus banister and door-frame guards.',
      },
      {
        title: 'Tenement Stair Expertise',
        description: 'Safe navigation of curved Victorian landings and narrow turns.',
      },
      {
        title: '£25,000 Specialist Cover',
        description: 'Dedicated Goods-in-Transit cover plus £5m Public Liability.',
      },
      {
        title: 'Post-Move Tuning Guidance',
        description: 'Advice on settling time and trusted local Edinburgh piano tuners.',
      },
    ],
    pricingRows: [
      { item: 'Upright, Ground Floor to Ground Floor', price: '£120 – £180' },
      { item: 'Upright, 1–3 Floors Stair Access', price: '£180 – £280' },
      { item: 'Baby Grand Within Edinburgh', price: '£350 – £500' },
      { item: 'Grand Piano Within Edinburgh', price: '£500 – £800' },
      { item: 'Long-Distance UK Piano Moves', price: 'Quoted on application' },
    ],
    pricingNote: 'All Edinburgh and central Scotland quotes include VAT and fuel.',
    considerations: [
      {
        title: 'Tenement Stair Access',
        description:
          'Narrow Victorian landings are measured beforehand to ensure safe clearance.',
      },
      {
        title: 'Grand Piano Leg Removal',
        description:
          'For baby grands and grands, legs and lyre are carefully removed and wrapped on a skid.',
      },
      {
        title: 'Post-Move Settling',
        description:
          'We recommend scheduling tuning 2–3 weeks after delivery once the instrument acclimatises.',
      },
      {
        title: 'Intercity Concert & Home Moves',
        description:
          'Climate-protected transit across Scotland and down to London or Manchester.',
      },
    ],
  },
  {
    id: 'storage',
    slug: '/storage',
    name: 'Storage',
    shortName: 'Secure Storage',
    tagline: 'Clean, dry, 24/7 CCTV-monitored self storage with free collection',
    summary:
      'Flexible short and long-term units from 25 sq ft to 150+ sq ft — ideal for completion gaps, renovations & student breaks.',
    longIntro: [
      'Citylink Movers operates secure self storage in Edinburgh for household and business goods, with single-storey loading-bay access and unit sizes from 25 sq ft to 150+ sq ft.',
      'Most Edinburgh storage demand comes from house moves where Scottish conveyancing leaves a gap between exchange and entry. Using Citylink to both move and store your goods means one chain of custody, one crew, and free collection when paired with our removal service.',
    ],
    whatIsTitle: 'What is self storage?',
    whatIsBody: [
      'Self storage is the rental of a private, lockable unit within a secure, alarmed facility where you hold the key and store household furniture or business inventory for weeks or months.',
      'Every unit is dry, clean, climate-controlled and protected by 24/7 CCTV and perimeter alarms.',
    ],
    highlightStat: { value: '250K+ sq ft', label: 'Trusted Storage Capacity' },
    basePrice: 95,
    priceTag: 'From £45 / wk',
    vehicle: 'Collection Van + Secure Vault',
    image: '/images/about2.jpg',
    iconName: 'Warehouse',
    steps: [
      {
        step: '01',
        title: 'Share Inventory',
        description: 'Tell us your rough volume and whether you need short- or long-term storage.',
      },
      {
        step: '02',
        title: 'Unit Recommendation',
        description: 'Receive an exact unit size match and fixed weekly price within an hour.',
      },
      {
        step: '03',
        title: 'Move In Effortlessly',
        description: 'Drop off yourself or enjoy free collection with our removals crew.',
      },
      {
        step: '04',
        title: 'Redeliver On Demand',
        description: 'We deliver straight to your new address as soon as your keys arrive.',
      },
    ],
    included: [
      {
        title: 'Clean & Dry Interiors',
        description: 'Climate-controlled storage keeping upholstery, wood and paperwork dry.',
      },
      {
        title: '24/7 CCTV & Alarms',
        description: 'Continuous digital surveillance, perimeter alarms and fire protection.',
      },
      {
        title: 'You Hold the Only Key',
        description: 'Private padlocked units accessible by prior appointment.',
      },
      {
        title: 'Single-Storey Loading Bay',
        description: 'Ground-level loading means zero narrow lifts or awkward corridors.',
      },
      {
        title: 'Free Collection Option',
        description: 'Complimentary pickup when bundled with a Citylink home or office move.',
      },
      {
        title: 'No Minimum Lock-In',
        description: 'Pay only for the weeks you need — scale unit size up or down anytime.',
      },
    ],
    pricingRows: [
      { item: 'Small (25 sq ft) — Studio / Boxes', price: 'From £45 / week' },
      { item: 'Medium (50 sq ft) — 1–2 Bed Flat', price: 'From £65 / week' },
      { item: 'Large (100 sq ft) — 3-Bed House', price: 'From £85 / week' },
      { item: 'Extra Large (150+ sq ft) — 4-Bed+', price: 'Price on application' },
    ],
    pricingNote: 'Discounts available for long-term and student summer storage.',
    considerations: [
      {
        title: 'Scottish Settlement Gaps',
        description:
          'Bridge the typical 5–10 day gap between selling and getting keys seamlessly.',
      },
      {
        title: 'Student Summer Storage',
        description:
          'High demand in June & August for Edinburgh University students — reserve early.',
      },
      {
        title: 'August Festival Equipment',
        description:
          'Flexible short-term storage for performers, venues and festival production teams.',
      },
      {
        title: 'Business & Archive Stock',
        description:
          'Billed monthly for seasonal retail stock, office furniture overflow & files.',
      },
    ],
  },
  {
    id: 'commercial',
    slug: '/commercial-removals',
    name: 'Commercial Removals',
    shortName: 'Commercial Removals',
    tagline: 'Retail, warehouse, hospitality & clinic relocations across the UK',
    summary:
      'Overnight and Sunday commercial moves with pallet trucks, anti-static crates, method statements & £5m cover.',
    longIntro: [
      'Citylink Movers handles commercial removals across Edinburgh and UK commercial corridors for retail shops on Princes Street and George Street, cafés and restaurants in Leith and Bruntsfield, warehouses at Sighthill, gyms, salons and clinics.',
      'Every commercial project starts with a free site survey at both premises, producing a written method statement for landlords and insurers.',
    ],
    whatIsTitle: 'What are commercial removals?',
    whatIsBody: [
      'Commercial removals cover the end-to-end relocation of trading premises — stock, display racking, catering or gym machinery, EPOS tills and palletised inventory.',
      'Moves are scheduled outside trading hours (overnight or Sunday) so you reopen on time without losing customers.',
    ],
    highlightStat: { value: '2,500+', label: 'Commercial Moves Completed' },
    basePrice: 520,
    priceTag: 'From £800',
    vehicle: '7.5t Box Truck + 4 Crew',
    image: '/images/City-Link-lory.jpg',
    iconName: 'Briefcase',
    steps: [
      {
        step: '01',
        title: 'Free Site Survey',
        description: 'On-site access audit, method statement and parking permit planning.',
      },
      {
        step: '02',
        title: 'Pre-Move Planning',
        description: 'Crates delivered early and non-essential stock packed ahead of shift.',
      },
      {
        step: '03',
        title: 'Overnight Move',
        description: 'Full crew on-site after close-of-trade with pallet trucks and dollies.',
      },
      {
        step: '04',
        title: 'Next-Day Reopen',
        description: 'Fixtures rebuilt and stock positioned so you resume trading on schedule.',
      },
    ],
    included: [
      {
        title: 'Named Project Manager',
        description: 'Dedicated point of contact coordinating every phase of the move.',
      },
      {
        title: 'Heavy Lifting Gear',
        description: 'Pallet trucks, stair-climbing dollies and tail-lift 7.5t lorries.',
      },
      {
        title: 'Anti-Static EPOS Crates',
        description: 'Secure protective crates for tills, terminals and clinical electronics.',
      },
      {
        title: 'Display & Stock Protection',
        description: 'Blankets and corner protectors for glass cabinets, shelving and stock.',
      },
      {
        title: 'Contractor Coordination',
        description: 'Seamless alignment with electricians, plumbers and shopfitters.',
      },
      {
        title: 'Full Commercial Insurance',
        description: 'Goods-in-Transit and £5m Public Liability documentation for landlords.',
      },
    ],
    pricingRows: [
      { item: 'Small Shop or Café', price: '£800 – £2,000' },
      { item: 'Medium Retail or Restaurant', price: '£2,000 – £5,000' },
      { item: 'Warehouse with Pallet Stock', price: '£3,000 – £8,000' },
      { item: 'Multi-Site or Specialist Clinic', price: 'From £5,000' },
    ],
    pricingNote: 'Fixed-price commercial quotes supplied after a free site survey.',
    considerations: [
      {
        title: 'Princes Street & Royal Mile',
        description:
          'Strictly timed early-morning and late-evening loading windows managed seamlessly.',
      },
      {
        title: 'Listed & Heritage Premises',
        description:
          'Full wall, lift and stonework protection meeting Old Town & New Town landlord standards.',
      },
      {
        title: 'Industrial Estates',
        description:
          'Sighthill and West Edinburgh warehouses served by 7.5t lorries and articulated runs.',
      },
      {
        title: 'Intercity B2B Logistics',
        description:
          'Direct store-to-store and warehouse transfers across Scotland and England.',
      },
    ],
  },
  {
    id: 'single-item',
    slug: '/single-item-removals',
    name: 'Single Item Removals',
    shortName: 'Single Item Removals',
    tagline: 'Fast door-to-door transport for sofas, appliances & bulky items',
    summary:
      'Fixed price from £40 with no minimum hourly trap — same-day slots for sofas, beds, fridges, washers & desks.',
    longIntro: [
      'Citylink Movers handles single item removals across every Edinburgh postcode and beyond — sofas, beds with mattresses, fridge-freezers, washing machines, wardrobes, desks, dining tables and exercise equipment.',
      'We run nimble vans for Old Town streets, sack trucks and shoulder straps for EH3/EH9 tenements, and a 2-man option for heavy appliances that won’t travel solo.',
    ],
    whatIsTitle: 'What are single item removals?',
    whatIsBody: [
      'Single item removals are the dedicated pickup, transit and room-of-choice delivery of one bulky item or appliance between two addresses for a fixed per-job price.',
      'It is the fastest, safest alternative to hiring a van yourself or risking damage with an uninsured courier.',
    ],
    highlightStat: { value: 'Same Day', label: 'Slots Usually Available' },
    basePrice: 75,
    priceTag: 'From £40',
    vehicle: 'MWB Transit Van + 1–2 Movers',
    image: '/images/delivery-man-1.jpg',
    iconName: 'Package',
    steps: [
      {
        step: '01',
        title: 'Send a Photo',
        description: 'WhatsApp us a photo of the item, both postcodes and floor access.',
      },
      {
        step: '02',
        title: 'Instant Fixed Quote',
        description: 'Get a fixed per-job price and arrival window in minutes.',
      },
      {
        step: '03',
        title: 'Confirm Booking',
        description: 'Lock in your slot with no upfront deposit on standard local jobs.',
      },
      {
        step: '04',
        title: 'Room-of-Choice Delivery',
        description: 'Blanketed transit and placement directly inside your chosen room.',
      },
    ],
    included: [
      {
        title: '1 or 2 Movers',
        description: 'Crew matched to item weight and tenement stair carry requirements.',
      },
      {
        title: 'Right Van Size',
        description: 'MWB vans and Lutons fitted with tie-down rails and tail lifts.',
      },
      {
        title: 'Blankets & Straps',
        description: 'Full transit padding and heavy-duty sack trucks on board.',
      },
      {
        title: 'White Goods Care',
        description: 'Upright fridge-freezer transport and basic appliance disconnection.',
      },
      {
        title: 'Inside Room Placement',
        description: 'Never left on the kerb — carried cleanly into your room.',
      },
      {
        title: 'Full Insurance',
        description: 'Covered by Goods-in-Transit and £5m Public Liability.',
      },
    ],
    pricingRows: [
      { item: 'Single Item, Ground Floor to Ground Floor', price: '£40 – £60' },
      { item: 'Single Item, 1–2 Flights of Stairs', price: '£60 – £90' },
      { item: 'Heavy Appliance (Fridge / Washing Machine)', price: '£70 – £110' },
      { item: 'East / West Lothian or Fife Delivery', price: 'From £80' },
    ],
    pricingNote: 'Fixed price per job — send a photo on WhatsApp for an exact quote.',
    considerations: [
      {
        title: 'Tenement Stair Carries',
        description: 'Top-floor walk-ups handled cleanly with 2-man teams and lifting harnesses.',
      },
      {
        title: 'Resident Parking Zones',
        description: 'Experienced city drivers working efficiently within loading bays.',
      },
      {
        title: 'IKEA Loanhead Pickups',
        description: 'Same-day pickup and room delivery for single bulky store orders.',
      },
      {
        title: 'Licensed Recycling',
        description: 'Need your old sofa or appliance cleared? We dispose responsibly.',
      },
    ],
  },
  {
    id: 'man-van',
    slug: '/man-with-a-van-service',
    name: 'Man with a Van Service',
    shortName: 'Man with a Van',
    tagline: 'Flexible, affordable hourly or fixed-rate van & crew from £44/hr',
    summary:
      'Ideal for student moves, 1-bed flats, IKEA runs and intercity part-loads — 7 days a week across Edinburgh & the UK.',
    longIntro: [
      'Citylink Movers operates a responsive Man with a Van service across every Edinburgh postcode — Leith (EH6), Stockbridge (EH3), Morningside (EH10), Newington (EH8/EH9), Portobello (EH15), Corstorphine (EH12) and Gorgie (EH11) — plus direct UK intercity runs.',
      'You get the exact same trained, insured crew and padded Luton vans as our full house removals, at an honest rate with zero hidden surprises.',
    ],
    whatIsTitle: 'What is a man with a van service?',
    whatIsBody: [
      'A man with a van service pairs 1 or 2 strong, uniformed movers with a clean removals van on a flexible hourly or fixed-route basis.',
      'It is the ideal value option for student halls (Pollock Halls, Murano Street, Holyrood), studio & 1-bed flat moves, and marketplace pickups.',
    ],
    highlightStat: { value: 'From £44/hr', label: 'Transparent Hourly Rates' },
    basePrice: 85,
    priceTag: 'From £44 / hr',
    vehicle: 'Luton Van + 1–2 Movers',
    image: '/images/delivery-man-3.jpg',
    iconName: 'Truck',
    steps: [
      {
        step: '01',
        title: 'Send Details',
        description: 'Message postcodes, item photos and preferred date on WhatsApp.',
      },
      {
        step: '02',
        title: 'Fast Quote',
        description: 'Receive hourly rate or fixed intercity price within 15 minutes.',
      },
      {
        step: '03',
        title: 'Confirm Slot',
        description: 'Lock in your booking 7 days a week with zero hidden extras.',
      },
      {
        step: '04',
        title: 'Load & Go',
        description: 'Crew arrives with blankets, straps and sack truck ready to lift.',
      },
    ],
    included: [
      {
        title: '1 or 2 Trained Movers',
        description: 'Choose self-load assistance or a full 2-man lifting crew.',
      },
      {
        title: 'Medium, Luton or 7.5t Vans',
        description: 'Clean, modern vans equipped with tail lifts and tie rails.',
      },
      {
        title: 'Full Transit Protection',
        description: 'Furniture blankets, straps and corner protectors on every van.',
      },
      {
        title: 'Loading & Placement',
        description: 'Careful loading, safe driving and unloading into your new rooms.',
      },
      {
        title: 'Stair Carry Gear',
        description: 'Sack trucks and shoulder dollies for walk-up tenements.',
      },
      {
        title: 'Goods-in-Transit Insured',
        description: 'Full insurance cover included as standard on every trip.',
      },
    ],
    pricingRows: [
      { item: '1 Man + Medium Van (Single Items, IKEA)', price: 'From £44 / hour' },
      { item: '1 Man + Luton Van (Small Flat Moves)', price: 'From £55 / hour' },
      { item: '2 Men + Luton Van (Most 1-Bed Flats)', price: 'From £70 / hour' },
      { item: 'Intercity Man & Van (Edinburgh ↔ UK)', price: 'Fixed Route Quote' },
    ],
    pricingNote: 'Minimum 1-hour booking locally; fixed-price quotes for intercity routes.',
    considerations: [
      {
        title: 'Student Hall Moves',
        description: 'Regular pickups at Pollock Halls, Murano Street and private halls.',
      },
      {
        title: 'Top-Floor Tenements',
        description: 'Experienced crews used to 3rd and 4th floor stairs across Edinburgh.',
      },
      {
        title: 'Old Town Bus Gates',
        description: 'Local drivers who know Edinburgh restrictions and loading zones.',
      },
      {
        title: '7-Day Availability',
        description: 'Operating 8am–10pm Monday to Sunday, including same-day dispatch.',
      },
    ],
  },
];

export const AREAS_COVERED: AreaDetail[] = [
  {
    slug: '/leith',
    name: 'Leith',
    postcodes: 'EH6 · The Shore, Leith Walk, Easter Road',
    headline: 'Removals in Leith, Edinburgh — Citylink Movers',
    subheadline:
      'Trusted local & intercity removals across Leith Walk, The Shore, Easter Road & Duke Street.',
    intro: [
      'Leith is one of Edinburgh’s most vibrant neighbourhoods, blending Victorian tenements, converted dockside warehouses and growing commercial hubs. Moving here demands knowledge of narrow streets around The Shore, stairwell turns along Easter Road and Great Junction Street, and controlled parking zones.',
      'Our Leith crews handle everything from single-item deliveries and student moves to full family homes and direct intercity relocations from Leith to Glasgow, London, Manchester, Birmingham and Leeds.',
    ],
    localChallenges:
      'Victorian tenement stairs, dockside apartment lift bookings, Leith Walk tram/bus lanes and short-stay permit loading.',
    sections: [
      {
        title: 'Residential & Flat Removals in Leith',
        body: 'Complete house and flat moving from pre-move packing supplies to safe unloading and furniture reassembly in your new home.',
        tip: 'Our team disassembles and reassembles modular beds and wardrobes on request.',
      },
      {
        title: 'Office & Commercial Moves Around The Shore',
        body: 'Dedicated evening and weekend moves for creative studios, agencies and retail premises along Leith Walk and The Shore with zero lost trading hours.',
        tip: 'Out-of-hours scheduling available 7 days a week.',
      },
      {
        title: 'Intercity Removals From Leith',
        body: 'One company, one quote, one seamless journey from EH6 to any UK city — 10 miles or 400 miles.',
        tip: 'Dedicated Luton vans and 7.5t lorries equipped for long-distance transit.',
      },
    ],
    image: '/images/City-Link-lory.jpg',
  },
  {
    slug: '/fountainbridge',
    name: 'Fountainbridge',
    postcodes: 'EH3 / EH11 · Union Canal, Tollcross, West End',
    headline: 'Removals in Fountainbridge, Edinburgh — Citylink Movers',
    subheadline:
      'Fast, insured apartment, townhouse, office & student removals around Fountainbridge & Tollcross.',
    intro: [
      'Fountainbridge sits at the heart of central Edinburgh, connecting modern canal-side apartments, historic stone tenements, student residences and bustling commercial offices.',
      'Our team navigates city-centre loading bays, concierge goods lifts and tight residential streets smoothly, offering both local Edinburgh moves and UK-wide intercity relocations.',
    ],
    localChallenges:
      'Central city traffic timing, apartment concierge lift reservations, Tollcross loading zones and basement/upper-floor tenement carries.',
    sections: [
      {
        title: 'Apartment & Tenement Moves',
        body: 'Whether moving into a new canal-side apartment or a fourth-floor flat near Tollcross, our crew protects floors, lifts and communal stairs at every step.',
        tip: 'Free mattress protectors and sofa covers included.',
      },
      {
        title: 'Office & Tech Hub Relocations',
        body: 'Project-managed workspace moves around Lothian Road, Exchange District and Fountainbridge with anti-static IT handling.',
        tip: 'Evening and weekend move windows keep your team productive.',
      },
      {
        title: 'Student & Single-Item Van Runs',
        body: 'Flexible Man with a Van and single-item delivery options for quick moves in and out of central EH3/EH11 flats.',
        tip: 'Instant quotes via WhatsApp in minutes.',
      },
    ],
    image: '/images/ablft1.png',
  },
  {
    slug: '/morningside',
    name: 'Morningside',
    postcodes: 'EH10 · Merchiston, Bruntsfield, Greenhill',
    headline: 'Removals in Morningside, Edinburgh — Citylink Movers',
    subheadline:
      'White-glove family home, villa, piano & antique furniture removals across Morningside & EH10.',
    intro: [
      'Morningside is renowned for its spacious Victorian villas, sandstone tenements and family homes along Morningside Road, Merchiston and Greenhill. Moves here frequently involve grand pianos, heirloom furniture and full multi-bedroom households.',
      'Citylink Movers provides tailored packing, specialist piano boards, careful stair handling and full UK intercity removals from EH10.',
    ],
    localChallenges:
      'Multi-storey Victorian villas, delicate period woodwork, upright and grand piano access, and residential parking permits.',
    sections: [
      {
        title: 'Family Home & Villa Removals',
        body: 'Full packing, wardrobe cartons, padded furniture wrapping and room-by-room placement tailored to large EH10 properties.',
        tip: 'We supply free boxes and tape before move day.',
      },
      {
        title: 'Specialist Piano & Antique Care',
        body: 'Dedicated piano skids, quilted covers and £25,000 specialist transit cover for uprights and baby grands.',
        tip: 'We measure tight doorways and landings before quoting.',
      },
      {
        title: 'Storage for Sale Chains',
        body: 'Seamless bridge storage when Scottish settlement dates leave a gap between leaving your old home and getting new keys.',
        tip: 'Free collection when bundled with your removal.',
      },
    ],
    image: '/images/delivery-man-1.jpg',
  },
  {
    slug: '/stockbridge',
    name: 'Stockbridge',
    postcodes: 'EH3 / EH4 · Comely Bank, Dean Village, New Town',
    headline: 'Removals in Stockbridge, Edinburgh — Citylink Movers',
    subheadline:
      'Expert removals for Stockbridge colonies, Georgian townhouses & New Town flats.',
    intro: [
      'Stockbridge combines iconic colony flats, Georgian townhouses, boutique shops and steep cobbled streets down to Dean Village. Moving smoothly in EH3 and EH4 requires experienced local drivers and crews.',
      'From delicate boutique stock and antique dining sets to full house relocations to London or Manchester, Citylink Movers delivers calm, punctual service every day of the week.',
    ],
    localChallenges:
      'Stockbridge colony steps, Georgian basement staircases, narrow cobbled streets and weekend market congestion.',
    sections: [
      {
        title: 'Colony Flat & Georgian Townhouse Moves',
        body: 'Our crews handle external colony steps and tall Georgian stairwells every week with protective floor runners and banister padding.',
        tip: 'Early-morning slots avoid Stockbridge weekend traffic.',
      },
      {
        title: 'Boutique Retail & Studio Removals',
        body: 'Careful transport for independent shops, galleries and cafés around Raeburn Place and St Stephen Street.',
        tip: 'Fully insured up to £5m Public Liability.',
      },
      {
        title: 'Furniture & Single Item Deliveries',
        body: 'Fast fixed-price transport for sofas, tables and Marketplace finds straight into your Stockbridge home.',
        tip: 'Same-day availability 7 days a week.',
      },
    ],
    image: '/images/about2.jpg',
  },
];

export const UK_INTERCITY_HUBS = [
  { city: 'Edinburgh', region: 'HQ · EH1–EH17', routeNote: 'Local & HQ Dispatch' },
  { city: 'Glasgow', region: 'Central Belt', routeNote: 'Daily Express Runs' },
  { city: 'London', region: 'Greater London', routeNote: 'Direct Overnight & Same-Week' },
  { city: 'Manchester', region: 'North West', routeNote: 'Direct Intercity Corridor' },
  { city: 'Birmingham', region: 'West Midlands', routeNote: 'Full & Part-Load Fleet' },
  { city: 'Leeds', region: 'Yorkshire', routeNote: 'Regular A1/M1 Route' },
  { city: 'Bristol', region: 'South West', routeNote: 'Dedicated Home & Office' },
  { city: 'Oxford & Cambridge', region: 'South East', routeNote: 'Student & Academic Moves' },
  { city: 'Fife & Lothians', region: 'Scotland', routeNote: 'Same-Day Local & Regional' },
];

export const WHY_CHOOSE_FEATURES = [
  {
    title: 'Quality & Satisfaction',
    description:
      'We understand the need to ensure your goods are safe. Trust our trained uniformed crew to handle your prized possessions with utmost care.',
    badge: '99.4% Damage-Free',
  },
  {
    title: 'Security & Reliability',
    description:
      'Every move is backed by Goods-in-Transit cover and £5m Public Liability insurance, with punctuality and clear communication from start to finish.',
    badge: 'Fully Insured',
  },
  {
    title: 'Flexibility & Advice',
    description:
      'Operating 7 days a week from 8am to 10pm with evenings, weekends and short-notice slots tailored around your exact schedule.',
    badge: '7 Days a Week',
  },
  {
    title: 'Transparent Fixed Quotes',
    description:
      'We make the most of existing UK intercity journeys and empty return space so you never overpay for a full journey — no hidden fees.',
    badge: 'Price Match Value',
  },
];

export const COMPANY_STATS = [
  { value: 38000, suffix: '+', label: 'Families Moved' },
  { value: 250, suffix: 'K+', label: 'Secure Storage Sq Ft' },
  { value: 5000, suffix: '+', label: 'Furniture & Piano Jobs' },
  { value: 99.4, suffix: '%', decimals: 1, label: 'Damage-Free Rate' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    author: 'Georgia Maynard',
    initial: 'G',
    rating: 5,
    route: 'Edinburgh Residential Move',
    service: 'Residential Removals',
    quote:
      "Absolutely amazing! Moving can be such a stressful process, Sufyan was spectacular. A kind hearted, good and honest person. He was so helpful and made this a smooth move. Responsive and prompt, effective and productive. I can't recommend this service enough — if I ever need to move again, I know who I'll be calling.",
  },
  {
    id: 't2',
    author: 'Shira Love',
    initial: 'S',
    rating: 5,
    route: 'Edinburgh City Move',
    service: 'Home Removals',
    quote:
      'Sufyan is incredible. Highly recommend. The best mover in all of Edinburgh. You will feel completely safe and taken care of. Amazing service.',
  },
  {
    id: 't3',
    author: 'Duncan Chapple',
    initial: 'D',
    rating: 5,
    route: 'Edinburgh & Lothians',
    service: 'Full Home Move',
    quote:
      'Excellent first experience with these guys after a recommendation from another removals specialist. Perfect communication. Helpful. Instantly trustworthy.',
  },
  {
    id: 't4',
    author: 'Scott Lawrie',
    initial: 'S',
    rating: 5,
    route: 'Multi-Drop Edinburgh Move',
    service: 'Furniture & Flat Move',
    quote:
      'Lovely chap — and a great service. Mine was a complicated move with a fair bit to do across numerous locations and Sufyan was a great help. Did everything with a smile. Well worth it.',
  },
  {
    id: 't5',
    author: 'Cherylin Taylor',
    initial: 'C',
    rating: 5,
    route: 'Edinburgh Repeat Client',
    service: 'Residential Removals',
    quote:
      "These guys are fantastic. They work so hard, they don't stop until they are finished, punctual and methodical. I have used them a few times now and would highly recommend.",
  },
  {
    id: 't6',
    author: 'Qais Dokhan',
    initial: 'Q',
    rating: 5,
    route: '3-Floor Tenement Move',
    service: 'Home Removals',
    quote:
      'Sufyan and the crew were excellent. Our move was delayed by several hours and having the team keeping our belongings safe was really reassuring. They were in good humour despite moving our stuff down 3 flights of stairs.',
  },
  {
    id: 't7',
    author: 'Saje Benhaloum',
    initial: 'S',
    rating: 5,
    route: 'Edinburgh Flat Move',
    service: 'Man with a Van',
    quote:
      'Extremely satisfied with the quality of work from Citylink Movers. They arrived right on time, did loading, driving and unloading without taking a break. Overall excellent professionals and highly recommended.',
  },
  {
    id: 't8',
    author: 'Gabriella Thijs',
    initial: 'G',
    rating: 5,
    route: 'Student Storage Pickup',
    service: 'Storage & Removals',
    quote:
      'Very efficient — managed to get my boxes picked up and delivered to my student storage unit on the same day. Life saver as it was a last-minute booking. Will be using again.',
  },
];

export const FAQS = [
  {
    q: 'How quickly can I get a fixed removal quote?',
    a: 'Use our Instant Price Calculator in the hero section for an immediate estimate, or send photos and both postcodes on WhatsApp (07915 177785) for a confirmed fixed written quote within minutes.',
  },
  {
    q: 'Do you handle Edinburgh tenement stairs and narrow doorways?',
    a: 'Yes — every day. Our crews bring sack trucks, shoulder lifting straps, floor runners, and tools to dismantle and reassemble sofas, wardrobes and beds cleanly around tight EH1–EH17 stairwells.',
  },
  {
    q: 'Are my belongings fully insured during transit and loading?',
    a: 'Yes. All moves include Goods-in-Transit insurance (with specialist upright and grand piano cover up to £25,000) plus £5 million Public Liability protection.',
  },
  {
    q: 'Do you only cover Edinburgh, or do you do UK intercity moves?',
    a: 'We are based in Edinburgh (60 Clovenstone Park, EH14 3EY) and specialise in both local Edinburgh/Scotland moves and long-distance UK intercity removals to Glasgow, London, Manchester, Birmingham, Leeds, Bristol and beyond.',
  },
  {
    q: 'What happens if there is a delay getting keys on completion day?',
    a: 'We understand Scottish settlement gaps. We can hold your belongings securely on our vehicles or transfer them directly into our 24/7 CCTV-monitored Edinburgh storage units with free collection.',
  },
  {
    q: 'Do you provide packing materials or full packing services?',
    a: 'Yes — free moving boxes, tape and protective sofa/mattress covers are available with residential moves, or our crew can handle full pre-move packing for you.',
  },
];

export const BLOG_POSTS: BlogPost[] = blogPostsRaw as BlogPost[];
export const PAGES_DATA: PageRecord[] = pagesDataRaw as PageRecord[];

export function findPageRecord(slug: string): PageRecord | undefined {
  const clean = slug.replace(/^\/+|\/+$/g, '').toLowerCase();
  return PAGES_DATA.find((p) => p.slug.toLowerCase() === clean);
}

export function findBlogPost(slug: string): BlogPost | undefined {
  const clean = slug.replace(/^\/+|\/+$/g, '').toLowerCase();
  return BLOG_POSTS.find((b) => b.slug.toLowerCase() === clean);
}

export function findServiceBySlug(slug: string): ServiceDetail | undefined {
  const clean = '/' + slug.replace(/^\/+|\/+$/g, '').toLowerCase();
  return SERVICES_CATALOG.find((s) => s.slug.toLowerCase() === clean);
}

export function findAreaBySlug(slug: string): AreaDetail | undefined {
  const clean = '/' + slug.replace(/^\/+|\/+$/g, '').toLowerCase();
  return AREAS_COVERED.find((a) => a.slug.toLowerCase() === clean);
}
