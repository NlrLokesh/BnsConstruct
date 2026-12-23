export interface CompanyObjectItem {
  id: number;
  code: string;
  title: string;
  shortTitle: string;
  category: 'Civil & Industrial' | 'Fuel & Energy EPC' | 'Site, MEP & Materials' | 'PMC, JV & Labour';
  summary: string;
  verbatimObject: string;
  deliverables: string[];
  highlightMetric?: string;
}

export interface FuelHotspot {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  x: number;
  y: number;
  objectRef: string;
  details: string[];
}

export interface PortfolioDivision {
  id: string;
  code: string;
  title: string;
  category: 'Fuel & EV EPC' | 'Commercial & Residential' | 'Industrial & Warehousing' | 'Roads, Walls & MEP';
  status: 'Completed Track Record' | 'Ongoing Execution';
  completedCount: number;
  ongoingCount: number;
  corridor: string;
  image: string;
  summary: string;
  scopeTags: string[];
}

export interface RegionalHub {
  id: 'hyderabad' | 'bangalore';
  city: string;
  state: string;
  coordinates: string;
  role: string;
  corridors: string[];
  focusAreas: string[];
  activeSitesNote: string;
}

export const COMPANY_INFO = {
  name: 'Bhuwaneshwari NS Constructions',
  shortName: 'BNS Constructions',
  tagline: 'Turnkey Fuel & Energy EPC · Civil Infrastructure · Pan-India Execution',
  establishedYear: 2026,
  completedProjects: 50,
  ongoingProjects: 9,
  totalObjects: 11,
  email: 'Bhuvaneshwarinsconstructions@gmail.com',
  phones: [
    { display: '+91 94947 50748', raw: '+919494750748' },
    { display: '+91 95020 20052', raw: '+919502020052' },
  ],
  locations: ['Hyderabad', 'Bangalore'],
  githubRepo: 'https://github.com/BNSConstructons/BNSConstructions.git',
};

export const COMPANY_OBJECTS: CompanyObjectItem[] = [
  {
    id: 1,
    code: 'OBJ-01',
    title: 'Civil Construction & Infrastructure Development',
    shortTitle: 'Civil & Infrastructure',
    category: 'Civil & Industrial',
    summary:
      'End-to-end civil execution for residential houses, multi-story apartments, commercial complexes, office buildings, industrial sheds, warehouses, and factories for private, corporate, and government clients across India.',
    verbatimObject:
      'To carry on the business of civil construction and infrastructure development including construction of residential houses, apartments, commercial complexes, office buildings, industrial sheds, warehouses, factories and all types of buildings for private, corporate and government clients across India.',
    deliverables: [
      'Residential & Multi-Story Apartments',
      'Commercial & Office Complexes',
      'Industrial Sheds, Warehouses & Factories',
      'Private, Corporate & Government Works',
    ],
    highlightMetric: 'Pan-India Execution',
  },
  {
    id: 2,
    code: 'OBJ-02',
    title: 'Turnkey Fuel, CNG, LPG & EV Retail Outlets (EPC)',
    shortTitle: 'Turnkey Fuel & EV EPC',
    category: 'Fuel & Energy EPC',
    summary:
      'Complete turnkey EPC delivery—construction, structural fabrication, installation, and commissioning of petrol, diesel, CNG, LPG, and EV charging retail stations for Oil Marketing Companies (OMCs) and petroleum enterprises.',
    verbatimObject:
      'To undertake construction, fabrication, installation and commissioning of petrol stations, diesel stations, CNG stations, LPG stations, EV charging stations and fuel retail outlets for oil marketing companies and other petroleum companies on turnkey / EPC basis.',
    deliverables: [
      'Petrol & Diesel Retail Outlets',
      'CNG & LPG Dispensing Stations',
      'EV Fast-Charging Infrastructure',
      'OMC Turnkey / EPC Commissioning',
    ],
    highlightMetric: 'Turnkey EPC Specialists',
  },
  {
    id: 3,
    code: 'OBJ-03',
    title: 'Boundary, Compound & Retaining Structures',
    shortTitle: 'Compound & Retaining Walls',
    category: 'Civil & Industrial',
    summary:
      'Precision engineered compound walls, boundary walls, earth-retaining walls, security fencing, heavy gate pillars, and peripheral works for fuel outlets, residential, commercial, industrial, and agricultural estates.',
    verbatimObject:
      'To carry on the business of construction of compound walls, boundary walls, retaining walls, fencing structures, gate pillars and allied peripheral structures for fuel stations, residential, commercial, industrial and agricultural properties.',
    deliverables: [
      'RCC & Masonry Compound Walls',
      'Heavy-Load Retaining Walls',
      'Industrial Fencing & Gate Pillars',
      'Fuel Station & Estate Perimeters',
    ],
  },
  {
    id: 4,
    code: 'OBJ-04',
    title: 'Fuel Tanks, Pipelines, Canopies & PESO / Fire Approvals',
    shortTitle: 'Storage, Canopies & PESO',
    category: 'Fuel & Energy EPC',
    summary:
      'Installation of underground and above-ground fuel storage tanks, pressure pipelines, dispensing units, structural steel canopies, and full regulatory liaison with PESO, Fire Department, and statutory authorities.',
    verbatimObject:
      'To carry on the business of construction and installation of underground/above ground fuel storage tanks, pipelines, fuel dispensing units, canopy structures and to obtain necessary approvals from PESO, Fire Department and other statutory authorities on behalf of clients.',
    deliverables: [
      'Underground & Above-Ground Tanks',
      'Fuel Piping & Dispensing Units',
      'Architectural Steel Canopy Structures',
      'PESO & Fire Dept. Statutory Clearances',
    ],
    highlightMetric: 'PESO & Fire Liaison',
  },
  {
    id: 5,
    code: 'OBJ-05',
    title: 'Renovation, Retrofitting & Structural Maintenance',
    shortTitle: 'Retrofitting & Maintenance',
    category: 'Civil & Industrial',
    summary:
      'Structural strengthening, modernization, rebranding retrofits, repair, and lifecycle maintenance for existing buildings, active fuel stations, compound walls, and industrial facilities.',
    verbatimObject:
      'To undertake renovation, retrofitting, repair and maintenance of existing buildings, fuel stations, compound walls and all types of structures.',
    deliverables: [
      'Fuel Station Modernization & Upgrades',
      'Building Structural Retrofitting',
      'Perimeter & Facade Restoration',
      'Preventive Civil Maintenance',
    ],
  },
  {
    id: 6,
    code: 'OBJ-06',
    title: 'Road Works, Forecourt Paving, Drainage & MEP',
    shortTitle: 'Roads, Paving & MEP',
    category: 'Site, MEP & Materials',
    summary:
      'Integrated site development encompassing heavy-duty concrete/asphalt roads, forecourt pavement, parking bays, stormwater & oil-water separator drainage, landscaping, and Mechanical, Electrical & Plumbing (MEP) systems.',
    verbatimObject:
      'To undertake road works, pavement, parking area development, drainage, landscaping, MEP (Mechanical, Electrical & Plumbing) works and all site development activities for construction projects.',
    deliverables: [
      'Heavy-Duty Roads & Paver Forecourts',
      'Parking Lots & Site Grading',
      'Stormwater Drainage & Landscaping',
      'Full Mechanical, Electrical & Plumbing',
    ],
  },
  {
    id: 7,
    code: 'OBJ-07',
    title: 'Building Materials, Equipment & Machinery Trading',
    shortTitle: 'Materials & Machinery',
    category: 'Site, MEP & Materials',
    summary:
      'Procurement, sale, import, export, and supply chain management of structural steel, cement, aggregates, specialized construction equipment, and heavy machinery.',
    verbatimObject:
      'To purchase, sell, import, export and deal in building materials, cement, steel, construction equipment, machinery and all allied materials required for construction activities.',
    deliverables: [
      'Cement, Steel & Bulk Aggregates',
      'Construction Equipment & Machinery',
      'Import & Export Supply Chain',
      'Direct Site Material Logistics',
    ],
  },
  {
    id: 8,
    code: 'OBJ-08',
    title: 'PMC, Structural Design, Estimation & Supervision',
    shortTitle: 'PMC & Structural Design',
    category: 'PMC, JV & Labour',
    summary:
      'Technical consultancy spanning structural engineering design, BOQ cost estimation, third-party quality supervision, project management consultancy (PMC), subcontracting, and specialized manpower deployment.',
    verbatimObject:
      'To undertake project management, consultancy, structural designing, estimation and supervision services and to carry on subcontracting and supply of manpower for construction works.',
    deliverables: [
      'Project Management Consultancy (PMC)',
      'Structural Engineering & CAD Design',
      'BOQ Estimation & Cost Control',
      'Site Supervision & Subcontracting',
    ],
  },
  {
    id: 9,
    code: 'OBJ-09',
    title: 'Joint Ventures, OMC Collaborations & Project Financing',
    shortTitle: 'JVs & Strategic Alliances',
    category: 'PMC, JV & Labour',
    summary:
      'Strategic joint ventures and consortium partnerships with Oil Marketing Companies, real estate builders, and EPC contractors, backed by institutional banking relationships for large-scale project execution.',
    verbatimObject:
      'To enter into joint ventures and collaborations with oil marketing companies, builders, contractors and other entities and to borrow funds from banks and financial institutions for furtherance of the business.',
    deliverables: [
      'OMC & Contractor Joint Ventures',
      'Consortium Infrastructure Bidding',
      'Institutional Banking & Credit Lines',
      'Scalable Capital Execution',
    ],
  },
  {
    id: 10,
    code: 'OBJ-10',
    title: 'Allied & Incidental Engineering Solutions',
    shortTitle: 'Allied Execution',
    category: 'PMC, JV & Labour',
    summary:
      'Comprehensive ancillary engineering, statutory coordination, safety audits, and turnkey site-readiness deliverables incidental and conducive to seamless project handover.',
    verbatimObject:
      'To do all such other acts, deeds and things as may be incidental or conducive to the attainment of the above objects.',
    deliverables: [
      'Integrated Turnkey Handover',
      'Statutory & Safety Documentation',
      'Ancillary Site Readiness Works',
      'Custom Client Engineering Support',
    ],
  },
  {
    id: 11,
    code: 'OBJ-11',
    title: 'Dedicated Skilled & Technical Labour Contracts',
    shortTitle: 'Labour Contracts',
    category: 'PMC, JV & Labour',
    summary:
      'Reliable mobilization and management of certified masons, bar-benders, structural welders, pipe fitters, MEP technicians, and civil site workforce under compliant labour contracts.',
    verbatimObject:
      'Labour contracts.',
    deliverables: [
      'Certified Civil & Structural Crews',
      'Pipeline, Tank & Canopy Welders',
      'MEP & Commissioning Technicians',
      'Pan-India Workforce Mobilization',
    ],
    highlightMetric: 'Rapid Mobilization',
  },
];

export const FUEL_EPC_HOTSPOTS: FuelHotspot[] = [
  {
    id: 'canopy',
    code: 'EPC-01',
    title: 'Cantilevered Canopy & Structural Steel',
    subtitle: 'Custom fabrication, fascia cladding & LED illumination',
    x: 46,
    y: 26,
    objectRef: 'Object 02 & 04',
    details: [
      'Wind-load engineered steel truss & column fabrication',
      'Weather-resistant ACP fascia & high-bay LED lighting',
      'Lightning arrestors & earthing grid integration',
    ],
  },
  {
    id: 'tanks',
    code: 'EPC-02',
    title: 'Underground / Above-Ground Storage Tanks',
    subtitle: 'PESO-compliant tank pits, saddle foundations & leak containment',
    x: 22,
    y: 72,
    objectRef: 'Object 04',
    details: [
      'RCC tank pit excavation, anti-floatation & sand/gravel bedding',
      'Pressure testing, calibration & double-wall / coated tank installation',
      'Interconnecting suction, vent & fill pipelines',
    ],
  },
  {
    id: 'dispensers',
    code: 'EPC-03',
    title: 'Multi-Fuel Dispensers & EV Charging Bays',
    subtitle: 'Petrol, Diesel, CNG, LPG & EV fast-charging islands',
    x: 50,
    y: 55,
    objectRef: 'Object 02 & 06',
    details: [
      'Dispenser islands with crash-guard bollards & sump chambers',
      'Dedicated high-voltage MEP conduit routing for EV chargers',
      'Full commissioning & calibration handover',
    ],
  },
  {
    id: 'peso',
    code: 'EPC-04',
    title: 'PESO, Fire Dept. & Statutory Approvals',
    subtitle: 'End-to-end regulatory drawings, NOCs & final explosive licensing',
    x: 78,
    y: 34,
    objectRef: 'Object 04 & 08',
    details: [
      'PESO layout submission, safety distance verification & approvals',
      'Fire Department NOC, hydrant / extinguisher compliance',
      'District & municipal statutory authority coordination',
    ],
  },
  {
    id: 'forecourt',
    code: 'EPC-05',
    title: 'Forecourt Pavement, Drainage & Boundary Walls',
    subtitle: 'Heavy-axle concrete aprons, oil-water separators & perimeter security',
    x: 74,
    y: 75,
    objectRef: 'Object 03 & 06',
    details: [
      'M40/interlocking heavy-duty forecourt paving for tanker loads',
      'Stormwater & oil-water separator drainage systems',
      'Compound walls, retaining walls & entry/exit gate pillars',
    ],
  },
];

export const PORTFOLIO_DIVISIONS: PortfolioDivision[] = [
  {
    id: 'fuel-epc-div',
    code: 'DIV-A1',
    title: 'OMC Turnkey Fuel, CNG & EV Retail Stations',
    category: 'Fuel & EV EPC',
    status: 'Completed Track Record',
    completedCount: 18,
    ongoingCount: 4,
    corridor: 'Telangana, Karnataka & Pan-India Highways',
    image: './images/fuel-epc-station.jpg',
    summary:
      'Turnkey execution covering tank farms, fuel piping, canopy erection, forecourt concrete paving, compound walls, and statutory PESO & Fire Department clearances.',
    scopeTags: ['Turnkey EPC', 'PESO & Fire NOC', 'Canopy & Tanks', 'EV & CNG Bays'],
  },
  {
    id: 'commercial-res-div',
    code: 'DIV-B2',
    title: 'Commercial Complexes, Offices & Apartments',
    category: 'Commercial & Residential',
    status: 'Completed Track Record',
    completedCount: 14,
    ongoingCount: 2,
    corridor: 'Hyderabad & Bengaluru Urban Corridors',
    image: './images/commercial-residential.jpg',
    summary:
      'Structural RCC framing, architectural facade glazing, MEP systems, parking development, and complete interior/exterior civil finishes for private and corporate developments.',
    scopeTags: ['RCC Structures', 'MEP Integration', 'PMC & Design', 'Turnkey Handover'],
  },
  {
    id: 'industrial-div',
    code: 'DIV-C3',
    title: 'Pre-Engineered Industrial Sheds & Warehouses',
    category: 'Industrial & Warehousing',
    status: 'Ongoing Execution',
    completedCount: 10,
    ongoingCount: 2,
    corridor: 'Bengaluru Industrial Belt & Hyderabad Pharma/Logistics Hubs',
    image: './images/industrial-warehouse.jpg',
    summary:
      'High-span structural steel industrial sheds, factory floors, logistics aprons, heavy retaining walls, and material procurement for manufacturing & storage clients.',
    scopeTags: ['PEB & Steel Trusses', 'Industrial Flooring', 'Retaining Walls', 'Labour Contracts'],
  },
  {
    id: 'site-infra-div',
    code: 'DIV-D4',
    title: 'Site Development, Compound Walls, Roads & Retrofits',
    category: 'Roads, Walls & MEP',
    status: 'Ongoing Execution',
    completedCount: 8,
    ongoingCount: 1,
    corridor: 'Pan-India Private, Corporate & Government Sites',
    image: './images/hero-infrastructure.jpg',
    summary:
      'Perimeter boundary walls, internal road networks, drainage engineering, structural retrofitting, and maintenance contracts executed with dedicated skilled labour teams.',
    scopeTags: ['Roads & Drainage', 'Boundary Walls', 'Retrofitting', 'Skilled Manpower'],
  },
];

export const REGIONAL_HUBS: RegionalHub[] = [
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    coordinates: '17.3850° N · 78.4867° E',
    role: 'Deccan Infrastructure & OMC EPC Hub',
    corridors: ['Outer Ring Road & Pharma/Logistics Corridors', 'Telangana & Andhra Pradesh Highway Fuel Outlets', 'Telangana Industrial & Government Civil Works'],
    focusAreas: [
      'Turnkey Petrol, Diesel, CNG & EV Stations',
      'Commercial Complexes & Residential Apartments',
      'Warehouses, Compound Walls & Road Infrastructure',
    ],
    activeSitesNote: 'Active civil, OMC fuel retail & industrial site execution across Telangana corridors.',
  },
  {
    id: 'bangalore',
    city: 'Bangalore',
    state: 'Karnataka',
    coordinates: '12.9716° N · 77.5946° E',
    role: 'South India Commercial, Tech-Park & Energy Hub',
    corridors: ['Bengaluru Industrial & Peenya/Hosur/Devanahalli Belts', 'Karnataka National Highway Fuel & EV Network', 'Corporate Office & Urban Mixed-Use Builds'],
    focusAreas: [
      'Corporate Offices, Apartments & Retrofitting',
      'EV Charging & Multi-Fuel Station Commissioning',
      'MEP Engineering, PMC & Skilled Labour Deployment',
    ],
    activeSitesNote: 'Ongoing turnkey MEP, commercial builds & energy outlet projects across Karnataka.',
  },
];
