export type DivisionId = 'plumbing' | 'electrical' | 'building' | 'safety';

export interface Division {
  id: DivisionId;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  accentHex: string;
  tintHex: string;
  textAccentHex: string;
  image: string;
  imageAlt: string;
  specs: string[];
  skuPrefix: string;
}

export interface CatalogueItem {
  id: string;
  sku: string;
  name: string;
  division: DivisionId;
  spec: string;
  unit: string;
  image: string;
  availability: string;
  application: string;
}

export const COMPANY_INFO = {
  name: 'Emac Tools (Pvt) Ltd',
  displayName: 'EMAC TOOLS PVT LTD',
  address: '12 Edison Sithole, Paulington, Mutare, Zimbabwe',
  streetAddress: '12 Edison Sithole, Paulington',
  city: 'Mutare, Zimbabwe',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=12+Edison+Sithole+Paulington+Mutare+Zimbabwe',
  phones: [
    {
      display: '0777 038 035',
      tel: '0777038035',
      whatsapp: '263777038035',
      label: 'Primary Counter & WhatsApp',
    },
    {
      display: '0775 288 993',
      tel: '0775288993',
      whatsapp: '263775288993',
      label: 'Direct Trade Dispatch',
    },
  ],
};

export const IMAGES = {
  heroTools: '/src/assets/images/emac_hero_tools_1797682602528.jpg',
  plumbing: '/src/assets/images/emac_div_plumbing_1797682602983.jpg',
  electrical: '/src/assets/images/emac_div_electrical_1797682603811.jpg',
  building: '/src/assets/images/emac_div_building_1797682602853.jpg',
  safety: '/src/assets/images/emac_div_safety_1797682604051.jpg',
  tradeCounter: '/src/assets/images/emac_trade_counter_1797682604743.jpg',
};

export const MARQUEE_ITEMS = [
  'BRASS COMPRESSION VALVES',
  'ARMOURED COPPER CABLING',
  'MCB SWITCHGEAR',
  'STRUCTURAL FASTENERS',
  'CERTIFIED ABS HARD HATS',
  'STEEL-TOE SAFETY BOOTS',
  'HEAVY-DUTY PIPE WRENCHES',
  'GALVANIZED PIPE FITTINGS',
  'LED SITE FLOODLIGHTS',
  'DIAMOND CUTTING DISCS',
  'HI-VIS REFLECTIVE VESTS',
  'DISTRIBUTION BOARDS',
];

export const DIVISIONS: Division[] = [
  {
    id: 'plumbing',
    index: '01',
    title: 'Plumbing & Pipework',
    shortTitle: 'Plumbing',
    summary:
      'Commercial-grade brass isolation valves, copper and galvanized fittings, geyser components, and heavy pipe tools.',
    accentHex: '#0284C7',
    tintHex: '#E0F2FE',
    textAccentHex: '#0284C7',
    image: IMAGES.plumbing,
    imageAlt: 'Brass compression valves, copper elbows, galvanized fittings, pressure gauge, and pipe wrench',
    specs: [
      'Brass compression valves & tees',
      'PVC & galvanized pipe fittings',
      'Geyser thermostats & elements',
      'Heavy-duty wrenches & gauges',
    ],
    skuPrefix: 'EM-PLB',
  },
  {
    id: 'electrical',
    index: '02',
    title: 'Electrical & Switchgear',
    shortTitle: 'Electrical',
    summary:
      'Site power cabling, DIN-rail protection switchgear, galvanized and PVC conduits, and outdoor floodlighting.',
    accentHex: '#F38121',
    tintHex: '#FFF4EB',
    textAccentHex: '#C85A08',
    image: IMAGES.electrical,
    imageAlt: 'Armoured copper cable coils, DIN-rail MCB switchgear, steel conduit couplings, and LED floodlight',
    specs: [
      'Armoured & twin-earth cabling',
      'MCB switchgear & isolators',
      'Distribution boards & conduits',
      'IP65 LED site floodlights',
    ],
    skuPrefix: 'EM-ELC',
  },
  {
    id: 'building',
    index: '03',
    title: 'Building Materials',
    shortTitle: 'Building',
    summary:
      'Structural fasteners, masonry and carpentry hand tools, cutting discs, site security locks, and roofing hardware.',
    accentHex: '#334155',
    tintHex: '#F1F5F9',
    textAccentHex: '#334155',
    image: IMAGES.building,
    imageAlt: 'Structural hex bolts, diamond masonry cutting disc, mortise lock cylinder, framing square, and trowel',
    specs: [
      'Structural bolts & anchor kits',
      'Diamond cutting & grinding discs',
      'Mortise & security locksets',
      'Masonry & roofing hardware',
    ],
    skuPrefix: 'EM-BLD',
  },
  {
    id: 'safety',
    index: '04',
    title: 'Safety Equipment (PPE)',
    shortTitle: 'Safety PPE',
    summary:
      'Certified site protection built for construction crews, fabrication shops, electrical teams, and industrial yards.',
    accentHex: '#15803D',
    tintHex: '#DCFCE7',
    textAccentHex: '#15803D',
    image: IMAGES.safety,
    imageAlt: 'Vented ABS hard hats, leather steel-toe safety boots, hi-vis reflective vest, rigger gloves, and goggles',
    specs: [
      'ABS vented hard hats & shields',
      'Steel-toe leather safety boots',
      'Hi-vis vests & safety harnesses',
      'Heavy-duty rigger work gloves',
    ],
    skuPrefix: 'EM-PPE',
  },
];

export const CATALOGUE_ITEMS: CatalogueItem[] = [
  // Plumbing (3)
  {
    id: 'plb-01',
    sku: 'EM-PLB-104',
    name: '22mm Brass Compression Ball Valve',
    division: 'plumbing',
    spec: 'DZR Forged Brass · Full Bore · PN25 Rated',
    unit: 'Each',
    image: '/src/assets/images/cat_brass_valve_1797683305814.jpg',
    availability: 'Counter Stock',
    application: 'Mainline shutoff & geyser isolation',
  },
  {
    id: 'plb-02',
    sku: 'EM-PLB-218',
    name: 'Galvanized Malleable Elbow 90° (25mm)',
    division: 'plumbing',
    spec: 'Hot-Dip Galv · BSP Threaded · Heavy Wall',
    unit: 'Box (10)',
    image: '/src/assets/images/cat_galv_elbow_1797683305906.jpg',
    availability: 'Bulk Ready',
    application: 'Industrial water lines & reticulation',
  },
  {
    id: 'plb-03',
    sku: 'EM-PLB-309',
    name: '18" Heavy-Duty Cast Iron Pipe Wrench',
    division: 'plumbing',
    spec: 'Drop-Forged Jaws · 60mm Capacity · I-Beam Handle',
    unit: 'Each',
    image: '/src/assets/images/cat_pipe_wrench.jpg',
    availability: 'Counter Stock',
    application: 'Steel pipe installation & maintenance',
  },

  // Electrical (3)
  {
    id: 'elc-01',
    sku: 'EM-ELC-112',
    name: '4mm² Twin & Earth Copper Cable',
    division: 'electrical',
    spec: 'PVC Insulated · Flat Grey Sheath · Annealed Copper',
    unit: '100m Roll',
    image: '/src/assets/images/cat_twin_earth_cable_1797683307081.jpg',
    availability: 'Counter Stock',
    application: 'Commercial & domestic power circuits',
  },
  {
    id: 'elc-02',
    sku: 'EM-ELC-240',
    name: '63A Double-Pole MCB Circuit Breaker',
    division: 'electrical',
    spec: '6kA Breaking · C-Curve · DIN-Rail Mount',
    unit: 'Each',
    image: '/src/assets/images/cat_mcb_breaker.jpg',
    availability: 'Counter Stock',
    application: 'Distribution board incomer protection',
  },
  {
    id: 'elc-03',
    sku: 'EM-ELC-385',
    name: '100W IP65 LED Site Floodlight',
    division: 'electrical',
    spec: 'Die-Cast Aluminium · 6500K Daylight · Weatherproof',
    unit: 'Each',
    image: '/src/assets/images/cat_led_floodlight_1797683307693.jpg',
    availability: 'Bulk Ready',
    application: 'Perimeter, warehouse & night site lighting',
  },

  // Building Materials (3)
  {
    id: 'bld-01',
    sku: 'EM-BLD-107',
    name: 'M12 × 120mm Galvanized Hex Anchor Bolts',
    division: 'building',
    spec: 'Grade 8.8 Steel · Complete with Nut & Washer',
    unit: 'Box (25)',
    image: '/src/assets/images/cat_hex_bolts.jpg',
    availability: 'Bulk Ready',
    application: 'Structural steel & concrete base fixing',
  },
  {
    id: 'bld-02',
    sku: 'EM-BLD-214',
    name: '230mm Segmented Diamond Cutting Disc',
    division: 'building',
    spec: '22.2mm Bore · Dry/Wet Concrete & Masonry',
    unit: 'Each',
    image: '/src/assets/images/cat_diamond_disc_1797683307056.jpg',
    availability: 'Counter Stock',
    application: 'Brick, block, paver & concrete cutting',
  },
  {
    id: 'bld-03',
    sku: 'EM-BLD-331',
    name: 'Heavy-Duty Euro Cylinder Mortise Lockset',
    division: 'building',
    spec: 'Hardened Deadbolt · 3 Keys · Brushed Steel',
    unit: 'Set',
    image: '/src/assets/images/cat_mortise_lock_1797683307383.jpg',
    availability: 'Counter Stock',
    application: 'Workshop, storeroom & external doors',
  },

  // Safety Equipment (3)
  {
    id: 'ppe-01',
    sku: 'EM-PPE-101',
    name: 'ABS Vented Site Hard Hat (6-Point Harness)',
    division: 'safety',
    spec: 'Ratchet Adjust · White / Safety Orange · Impact Rated',
    unit: 'Each',
    image: '/src/assets/images/cat_hard_hats_v2.jpg',
    availability: 'Bulk Ready',
    application: 'General construction & industrial yards',
  },
  {
    id: 'ppe-02',
    sku: 'EM-PPE-208',
    name: 'Full-Grain Leather Steel-Toe Safety Boots',
    division: 'safety',
    spec: '200J Toe Cap · Oil-Resistant Dual-Density Sole',
    unit: 'Pair',
    image: '/src/assets/images/cat_safety_boots.jpg',
    availability: 'Counter Stock',
    application: 'Heavy engineering & building sites',
  },
  {
    id: 'ppe-03',
    sku: 'EM-PPE-315',
    name: 'Hi-Vis Reflective Vest & Rigger Glove Kit',
    division: 'safety',
    spec: 'EN-Style Reflective Tape · Split-Leather Palm Gloves',
    unit: 'Pack (5 Sets)',
    image: '/src/assets/images/cat_hivis_vest_v2.jpg',
    availability: 'Bulk Ready',
    application: 'Road crews, rigging & warehouse dispatch',
  },
];

export const DIVISION_MAP: Record<DivisionId, Division> = DIVISIONS.reduce(
  (acc, div) => {
    acc[div.id] = div;
    return acc;
  },
  {} as Record<DivisionId, Division>,
);
