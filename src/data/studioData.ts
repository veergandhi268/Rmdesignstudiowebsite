import manifestRaw from './projectAssetsManifest.json';
import type {
  InteriorCraftPlate,
  MaterialSwatch,
  ProjectDocumentItem,
  ProjectItem,
  ProjectMediaItem,
  ProjectVideoItem,
} from '../types';

export interface ProjectManifestBundle {
  sitePhotos: ProjectMediaItem[];
  renders: ProjectMediaItem[];
  siteProcess: ProjectMediaItem[];
  videos: ProjectVideoItem[];
  documents: ProjectDocumentItem[];
}

const MANIFEST = manifestRaw as Record<ProjectItem['manifestKey'], ProjectManifestBundle>;

export function getProjectAssets(key: ProjectItem['manifestKey']): ProjectManifestBundle {
  return MANIFEST[key];
}

const RAW_PROJECTS: ProjectItem[] = [
  {
    id: 'divya-jyoti-santacruz',
    slug: 'divya-jyoti-residence',
    manifestKey: 'divya-jyoti',
    index: '01',
    title: 'Divya Jyoti Residence',
    subtitle: 'Santacruz Private Residence',
    category: 'RESIDENTIAL',
    location: 'Santacruz',
    area: '2,400 sq. ft.',
    timeline: '5 Months',
    year: '2026',
    scope: 'Full Residential Interior Architecture, Custom Millwork & Turnkey Execution',
    materialFocus: 'Fluted Lime Plaster, Calacatta Marble, Terracotta & Sage Velvet',
    summary:
      'A sunlit multi-generational family residence where fluted wall mouldings, soft sculptural plaster curves and tactile mineral textiles give each suite its own quiet emotional register.',
    architecturalNote:
      'From the terracotta banquette in the dining alcove to the undulating backlit headboard wall in the primary suite, rooms flow through warm natural light and tailored joinery.',
    coverImage: '/projects/divya-jyoti/renders/living-room-1.jpg',
    secondaryImage: '/projects/divya-jyoti/renders/living-room-2.jpg',
    heroImage: '/projects/divya-jyoti/renders/parent-s-bedroom.jpg',
    gallery: [
      {
        image: '/projects/divya-jyoti/renders/living-room-1.jpg',
        room: 'Main Living Room',
        phase: 'DESIGN RENDER',
        caption:
          'Oatmeal linen sectional paired with terracotta velvet accents, fluted wall panelling and a round Calacatta marble coffee table.',
      },
      {
        image: '/projects/divya-jyoti/renders/living-room-2.jpg',
        room: 'Dining Alcove & Fluted Partition',
        phase: 'DESIGN RENDER',
        caption:
          'Custom burnt-terracotta corner banquette over fluted oak millwork beneath a sculpted linear light and sliding ribbed-glass door.',
      },
      {
        image: '/projects/divya-jyoti/renders/parent-s-bedroom.jpg',
        room: 'Primary Suite',
        phase: 'DESIGN RENDER',
        caption:
          'Hand-sculpted wavy plaster wall illuminated by concealed perimeter coves, flanked by twin brass alabaster globe pendants.',
      },
      {
        image: '/projects/divya-jyoti/renders/rea-room-1.jpg',
        room: 'Sage Suite — Bed Wall',
        phase: 'DESIGN RENDER',
        caption:
          'Full-height scalloped sage-green upholstered headboard paired with arched fluted wardrobe doors and illuminated wall niches.',
      },
      {
        image: '/projects/divya-jyoti/renders/rea-room-2.jpg',
        room: 'Sage Suite — Study & Millwork',
        phase: 'DESIGN RENDER',
        caption:
          'Minimalist floating oak desk framed by geometric backlit shelving and pale sage fluted joinery.',
      },
      {
        image: '/projects/divya-jyoti/renders/dadi-room-2.jpg',
        room: 'Blush & Ivory Suite — Bed Wall',
        phase: 'DESIGN RENDER',
        caption:
          'Backlit botanical fresco panel above a tailored blush-rose headboard with warm brushed brass wall sconces.',
      },
      {
        image: '/projects/divya-jyoti/renders/dadi-room-1.jpg',
        room: 'Blush & Ivory Suite — Console Elevation',
        phase: 'DESIGN RENDER',
        caption:
          'Rounded taupe credenza, fluted rose-taupe wardrobe doors and vertical botanical wall niche.',
      },
    ],
  },
  {
    id: 'three-solutions',
    slug: '3-solutions-workspace',
    manifestKey: 'three-solutions',
    index: '02',
    title: '3 Solutions Workspace',
    subtitle: 'Executive Financial & Advisory Studio',
    category: 'COMMERCIAL',
    location: 'Commercial Office',
    area: '1,250 sq. ft.',
    timeline: '3 Months',
    year: '2026',
    scope: 'Turnkey Commercial Interior Design, Civil & Execution',
    materialFocus: 'Curved Lime Plaster, Honed Marble, Warm Teak & Ribbed Glass',
    summary:
      'An executive advisory headquarters built around tactile hospitality rather than corporate sterility—uniting curved backlit plaster walls, fluted oak cladding and bespoke metallic wall reliefs.',
    architecturalNote:
      'Documented from design renders through finished site realization, warm linear ceiling tracks and ribbed glass partitions bring quiet poise to open workstations and private cabins.',
    coverImage: '/projects/three-solutions/sitePhotos/22.jpg',
    secondaryImage: '/projects/three-solutions/sitePhotos/12.jpg',
    heroImage: '/projects/three-solutions/sitePhotos/13.jpg',
    gallery: [
      {
        image: '/projects/three-solutions/sitePhotos/22.jpg',
        room: 'Principal Cabin (Built)',
        phase: 'EXECUTED PHOTO',
        caption:
          'Curved backlit textured lime-plaster feature wall behind a veined marble executive desk and ribbed-glass display vitrine.',
      },
      {
        image: '/projects/three-solutions/sitePhotos/13.jpg',
        room: 'Workstations & Brass Numeral Relief (Built)',
        phase: 'EXECUTED PHOTO',
        caption:
          'Bespoke sculptural typographic mural above continuous warm oak workstations with integrated brass lighting channels.',
      },
      {
        image: '/projects/three-solutions/sitePhotos/12.jpg',
        room: 'Collaboration Lounge (Built)',
        phase: 'EXECUTED PHOTO',
        caption:
          'Fluted ivory acoustic wall panelling framing a cognac leather and herringbone lounge corner beside the open studio.',
      },
      {
        image: '/projects/three-solutions/sitePhotos/5.jpg',
        room: 'Oak & Fluted Glass Passage (Built)',
        phase: 'EXECUTED PHOTO',
        caption:
          'Continuous timber wall panelling and translucent fluted glass inserts balancing acoustic privacy with daylight.',
      },
      {
        image: '/projects/three-solutions/sitePhotos/19.jpg',
        room: 'Partner Suite & Folding Partition (Built)',
        phase: 'EXECUTED PHOTO',
        caption:
          'Timber-framed acoustic glass partition opening between the workstation bay and sculpted wave-lit meeting table.',
      },
      {
        image: '/projects/three-solutions/sitePhotos/1.jpg',
        room: 'Reception Threshold (Built)',
        phase: 'EXECUTED PHOTO',
        caption:
          'Curved oak and solid-surface reception counter viewed through a brushed brass threshold and backlit niches.',
      },
    ],
  },
  {
    id: 'deval-ben-office',
    slug: 'triptastic-studio',
    manifestKey: 'deval-ben-office',
    index: '03',
    title: 'Triptastic Studio',
    subtitle: 'Deval Ben Office — Two-Level Boutique Agency',
    category: 'COMMERCIAL',
    location: 'Commercial Studio',
    area: '950 sq. ft.',
    timeline: '2.5 Months',
    year: '2025',
    scope: 'Spatial Planning, Custom Graphics & Turnkey Execution',
    materialFocus: 'Architectural Linear Light, Turquoise Velvet, Parquet Oak & Mural Art',
    summary:
      'A compact two-level travel and hospitality studio transformed with geometric ceiling light frames, crisp glass enclosures and a bold turquoise welcome lounge rising into a sunlit mezzanine workspace.',
    architecturalNote:
      'Custom architectural storytelling anchors every wall—from the typographic world-map cabin downstairs to the hand-sketched watercolor city skyline wrapping the mezzanine floor.',
    coverImage: '/projects/deval-ben-office/sitePhotos/kcp-4808.jpg',
    secondaryImage: '/projects/deval-ben-office/sitePhotos/kcp-4835.jpg',
    heroImage: '/projects/deval-ben-office/sitePhotos/kcp-4797.jpg',
    gallery: [
      {
        image: '/projects/deval-ben-office/sitePhotos/kcp-4808.jpg',
        room: 'Reception Lounge (Built)',
        phase: 'EXECUTED PHOTO',
        caption:
          'Deep turquoise fluted velvet sofa framed beneath a recessed square perimeter light coffer and frameless glass partition.',
      },
      {
        image: '/projects/deval-ben-office/sitePhotos/kcp-4797.jpg',
        room: 'Storefront & Timber Staircase (Built)',
        phase: 'EXECUTED PHOTO',
        caption:
          'Full-height glass facade revealing both the reception lounge and the warm striped-oak stair rising to the mezzanine.',
      },
      {
        image: '/projects/deval-ben-office/sitePhotos/kcp-4820.jpg',
        room: 'Principal Consultation Suite (Built)',
        phase: 'EXECUTED PHOTO',
        caption:
          'Taupe-greige panelling with fine brass inlay strips, matte stone consultation table and dual square ceiling light frames.',
      },
      {
        image: '/projects/deval-ben-office/sitePhotos/kcp-4835.jpg',
        room: 'Mezzanine Studio & Skyline Mural (Built)',
        phase: 'EXECUTED PHOTO',
        caption:
          'Hand-illustrated architectural city skyline in charcoal linework and pastel washes wrapping above herringbone wood flooring.',
      },
    ],
  },
  {
    id: 'ekta-terrace',
    slug: 'ekta-terrace',
    index: '04',
    title: 'Ekta Terrace Residence',
    subtitle: 'Warm Multi-Suite Family Home',
    category: 'RESIDENTIAL',
    location: 'Mumbai',
    area: '2,800 sq. ft.',
    timeline: '6 Months',
    year: '2025',
    scope: 'Full Residential Architecture, Custom Joinery & Turnkey Styling',
    materialFocus: 'Warm Veneers, Fluted Panelling, Marble & Soft Brass Accents',
    summary:
      'A spacious family residence crafted around warm timber veneers, serene bedroom suites, a dedicated mandir sanctuary and tailored stone surfaces.',
    architecturalNote:
      'Each room balances quiet warmth with practical daily storage, uniting fluted panelling, soft indirect lighting and natural stone.',
    coverImage: '/projects/ekta-terrace/sitePhotos/final-images-living-room-dsc00825.jpg',
    secondaryImage: '/projects/ekta-terrace/sitePhotos/final-images-living-room-dsc00886.jpg',
    heroImage: '/projects/ekta-terrace/sitePhotos/final-images-living-room-dsc00860.jpg',
    manifestKey: 'ekta-terrace',
    gallery: [
      {
        image: '/projects/ekta-terrace/sitePhotos/final-images-living-room-dsc00825.jpg',
        room: 'Living Room Suite',
        phase: 'EXECUTED PHOTO',
        caption: 'Terracotta seating against custom botanical wall panelling and warm fluted timber.',
      },
      {
        image: '/projects/ekta-terrace/sitePhotos/final-images-living-room-dsc00860.jpg',
        room: 'Living & Dining Perspective',
        phase: 'EXECUTED PHOTO',
        caption: 'Open-plan living room flowing cleanly into the dining pavilion.',
      },
    ],
  },
  {
    id: 'hubtown-shikhar-lobby',
    slug: 'hubtown-shikhar-lobby',
    index: '05',
    title: 'Hubtown Shikhar Lobby',
    subtitle: 'Architectural Entrance & Reception Lobby',
    category: 'COMMERCIAL',
    location: 'Mumbai',
    area: '3,200 sq. ft.',
    timeline: '4 Months',
    year: '2026',
    scope: 'Lobby Architecture, Stone Cladding & Lighting Integration',
    materialFocus: 'Veined Stone, Architectural Lighting & Custom Metalwork',
    summary:
      'A grand entrance lobby designed with honed stone surfaces, crisp linear lighting and refined material transitions that establish a calm architectural arrival.',
    architecturalNote:
      'Durable, high-traffic stone finishes paired with warm recessed lighting create a welcoming yet composed commercial threshold.',
    coverImage: '/projects/hubtown-shikhar-lobby/sitePhotos/site-pics-img20261102171251.jpg',
    secondaryImage: '/projects/hubtown-shikhar-lobby/sitePhotos/site-pics-img20261102171316.jpg',
    heroImage: '/projects/hubtown-shikhar-lobby/sitePhotos/site-pics-img20261102171307.jpg',
    manifestKey: 'hubtown-shikhar-lobby',
    gallery: [
      {
        image: '/projects/hubtown-shikhar-lobby/sitePhotos/site-pics-img20261102171251.jpg',
        room: 'Main Entrance Lobby',
        phase: 'EXECUTED PHOTO',
        caption: 'Double-height stone-clad arrival lobby with recessed ceiling linear lighting.',
      },
      {
        image: '/projects/hubtown-shikhar-lobby/sitePhotos/site-pics-img20261102171307.jpg',
        room: 'Lift Foyer & Corridor',
        phase: 'EXECUTED PHOTO',
        caption: 'Seamless beige marble walls, warm wood millwork and linear ceiling lights.',
      },
    ],
  },
  {
    id: 'nikunj-bhai-ahmedabad',
    slug: 'nikunj-bhai-ahmedabad',
    index: '06',
    title: 'Nikunj Residence, Ahmedabad',
    subtitle: 'Bespoke Contemporary Home',
    category: 'RESIDENTIAL',
    location: 'Ahmedabad',
    area: '2,600 sq. ft.',
    timeline: '5 Months',
    year: '2025',
    scope: 'Interior Architecture, Bespoke Millwork & Turnkey Execution',
    materialFocus: 'Natural Timber, Textured Plaster, Stone & Warm Lighting',
    summary:
      'A contemporary Ahmedabad residence shaped with calm neutral tones, custom woodwork and sunlit living spaces tailored for everyday family comfort.',
    architecturalNote:
      'Restrained material transitions and warm indirect lighting anchor the home with timeless clarity.',
    coverImage: '/projects/nikunj-bhai-ahmedabad/sitePhotos/reel-and-photoshoot-thefilmatix-2337.jpg',
    secondaryImage: '/projects/nikunj-bhai-ahmedabad/sitePhotos/living-room-main.jpg',
    heroImage: '/projects/nikunj-bhai-ahmedabad/sitePhotos/reel-and-photoshoot-thefilmatix-2338.jpg',
    manifestKey: 'nikunj-bhai-ahmedabad',
    gallery: [
      {
        image: '/projects/nikunj-bhai-ahmedabad/sitePhotos/living-room-main.jpg',
        room: 'Living Room Suite',
        phase: 'EXECUTED PHOTO',
        caption: 'Navy tailored seating, brass coffee table and walnut media wall.',
      },
      {
        image: '/projects/nikunj-bhai-ahmedabad/sitePhotos/reel-and-photoshoot-thefilmatix-2338.jpg',
        room: 'Master Bedroom Suite',
        phase: 'EXECUTED PHOTO',
        caption: 'Warm walnut framing, patterned upholstery and soft indirect drapery.',
      },
    ],
  },
];

// Always keep all Residential projects sequentially first, followed by Commercial projects.
const CATEGORY_SEQUENCE: Array<ProjectItem['category']> = ['RESIDENTIAL', 'COMMERCIAL'];

export const PROJECTS: ProjectItem[] = CATEGORY_SEQUENCE.flatMap((category) =>
  RAW_PROJECTS.filter((project) => project.category === category)
).map((project, idx) => ({
  ...project,
  index: String(idx + 1).padStart(2, '0'),
}));

export const INTERIOR_CRAFT_PLATES: InteriorCraftPlate[] = [
  {
    id: 'sculpted-plaster',
    name: 'Sculpted Plaster & Cove Light',
    discipline: 'Divya Jyoti Residence',
    material: 'Undulating Lime Plaster & Alabaster Brass Pendants',
    detail: 'Concealed indirect headboard glow across bespoke wavy panelling',
    image: '/projects/divya-jyoti/renders/parent-s-bedroom.jpg',
  },
  {
    id: 'curved-stone-joinery',
    name: 'Backlit Lime & Veined Marble',
    discipline: '3 Solutions Workspace',
    material: 'Textured Mineral Wall, Calacatta Stone & Ribbed Glass',
    detail: 'Curved illuminated niche anchoring the executive suite',
    image: '/projects/three-solutions/sitePhotos/22.jpg',
  },
  {
    id: 'hand-illustrated-walls',
    name: 'Architectural Mural & Timber',
    discipline: 'Triptastic Studio',
    material: 'Hand-Sketched Skyline Wash, Parquet Oak & Linear LED',
    detail: 'Custom spatial storytelling across compact two-level volume',
    image: '/projects/deval-ben-office/sitePhotos/kcp-4835.jpg',
  },
];

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    id: 'textured-lime-plaster',
    name: 'Textured Lime Plaster',
    origin: 'Hand-Trowelled & Sculpted Wall Finish',
    hex: '#DDD4C5',
    secondaryHex: '#EFEAE1',
    notes: 'Used across undulating bedroom headboards and curved backlit cabin alcoves to soften light and acoustic sharpness.',
  },
  {
    id: 'calacatta-travertine',
    name: 'Calacatta & Travertine',
    origin: 'Honed Quarry Slabs',
    hex: '#E6DFD3',
    secondaryHex: '#C5B8A5',
    notes: 'Warm veined marble dining tables, monolith executive desks and floor-to-ceiling travertine powder rooms.',
  },
  {
    id: 'warm-teak-oak',
    name: 'Fluted Oak & Warm Teak',
    origin: 'Architectural Millwork',
    hex: '#A77D54',
    secondaryHex: '#7A5636',
    notes: 'Full-height corridor panelling, custom reception desks and ribbed-glass door frames across both commercial studios.',
  },
  {
    id: 'sage-blush-velvet',
    name: 'Sage & Dusty Blush Velvet',
    origin: 'Custom Suite Upholstery',
    hex: '#98ACA1',
    secondaryHex: '#C79B9B',
    notes: 'Soft tailored mineral tones paired with arched fluted millwork across the private bedrooms at Divya Jyoti.',
  },
  {
    id: 'terracotta-teal',
    name: 'Terracotta & Ocean Accents',
    origin: 'Signature Focal Seating',
    hex: '#9E4B2D',
    secondaryHex: '#0F7A94',
    notes: 'Deliberate saturated contrast—from warm terracotta dining banquettes to jewel-toned turquoise hospitality seating.',
  },
];

export const STUDIO_PILLARS = [
  {
    code: 'I',
    title: 'Spatial Fluidity',
    description:
      'Curved plaster walls, fluted-glass partitions and linear ceiling coffers choreograph movement through light rather than rigid boxes.',
  },
  {
    code: 'II',
    title: 'Material Discipline',
    description:
      'Every project balances cool veined stone with warm fluted oak, textured lime plaster and tactile upholstered textiles.',
  },
  {
    code: 'III',
    title: 'Concept to Execution',
    description:
      'From initial architectural 3D visualizations to turnkey civil execution, custom millwork and final styling on site.',
  },
];

export const DESIGN_PROCESS = [
  {
    step: '01',
    title: 'Spatial Architecture & Concept',
    description:
      'Structural layouts, circulation lines, curved ceiling volumes and daylight studies tailored to the architecture of the site.',
  },
  {
    step: '02',
    title: 'Material Palette & Stone Curation',
    description:
      'Selection of natural quarry stone, smoked timbers, architectural hardware and woven textiles unified for every room.',
  },
  {
    step: '03',
    title: 'Custom Millwork & Lighting Design',
    description:
      'Bespoke cabinetry, stone consoles, acoustic glass partitions and concealed architectural lighting detailed to millimetre precision.',
  },
  {
    step: '04',
    title: 'Site Realisation & Styling',
    description:
      'End-to-end execution alongside master artisans, finishing with custom furnishings, curated art and final atmospheric calibration.',
  },
];

export const STUDIO_CONTACT = {
  phone: '+91 98200 32572',
  phoneHref: 'tel:+919820032572',
  whatsappNumber: '919820032572',
  whatsappHref:
    'https://wa.me/919820032572?text=Hello%20RM%20Design%20Studio%2C%20I%20would%20like%20to%20enquire%20about%20an%20interior%20design%20project.',
  email: 'rishamdesignstudio@gmail.com',
  emailHref: 'mailto:rishamdesignstudio@gmail.com',
  addressLines: [
    '8 / Jal, Indraprastha C.H.S. Ltd.,',
    'Satya Nagar, Sai Baba Road,',
    'Borivali (West), Mumbai — 400 092',
  ],
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=8%20%2F%20Jal%2C%20Indraprastha%20C.H.S.%20Ltd.%2C%20Satya%20Nagar%2C%20Sai%20Baba%20Road%2C%20Borivali%20(West)%2C%20Mumbai%20-%20400092',
  instagramHandle: '@officialrmds',
  instagramUrl: 'https://www.instagram.com/officialrmds/',
  facebookLabel: 'RM Design Studio',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61596779266005',
} as const;
