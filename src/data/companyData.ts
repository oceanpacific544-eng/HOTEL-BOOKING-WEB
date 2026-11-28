export type DivisionType =
  | 'Thermal Systems'
  | 'Edge Telemetry'
  | 'Precision Automation'
  | 'Enterprise Platforms';

export interface CompanyDivision {
  id: string;
  indexLabel: string;
  type: DivisionType;
  summary: string;
  headcount: number;
  activeDeployments: number;
  flagshipOffering: string;
}

export interface PatentRecord {
  id: string;
  patentNumber: string;
  title: string;
  division: DivisionType;
  filingYear: number;
  jurisdiction: string;
  status: 'Granted' | 'Published';
  abstract: string;
}

export interface RewardRecord {
  id: string;
  year: number;
  title: string;
  category: string;
  issuingBody: string;
  recipientUnit: string;
}

export interface CulturalEventItem {
  id: string;
  title: string;
  category: 'Annual Flagship' | 'Arts & Heritage' | 'Community';
  dateLabel: string;
  venue: string;
  attendance: string;
  description: string;
}

export interface ScoreBreakdownItem {
  pillar: string;
  score: number;
  maxScore: number;
  benchmarkNote: string;
}

export const COOLTECH_PROFILE = {
  name: 'Cooltech Rise',
  founded: 2016,
  tagline: 'Applied thermal engineering, industrial telemetry, and sustainable automation systems.',
  headquarters: {
    city: 'Bengaluru, Karnataka',
    address: 'Plot 42, Ecospace Innovation Corridor, Bellandur, Bengaluru 560103',
    secondaryCampus: 'Phase II R&D Lab, Hinjewadi, Pune 411057',
    coordinates: '12.9279° N, 77.6810° E',
  },
  annualDay: {
    edition: '10th Annual Foundation & Engineering Day',
    date: '18 December 2026',
    time: '16:00 – 21:30 IST',
    venue: 'Main Atrium & Courtyard Amphitheatre, Bengaluru Campus',
    theme: 'Decade of Precision & Quiet Resilience',
    highlights: [
      'Keynote & Patent Laureate Felicitations',
      'Live Prototype & Hardware Exhibition',
      'Long-Service & Innovation Honors',
      'Evening Acoustic Ensemble & Courtyard Dinner',
    ],
  },
  overallScore: {
    composite: 94.2,
    outOf: 100,
    auditCycle: 'FY 2026 Annual Audit',
    ratingLabel: 'Tier-1 Engineering Benchmark',
    pillars: [
      {
        pillar: 'Patent Velocity & IP Quality',
        score: 96.0,
        maxScore: 100,
        benchmarkNote: '18 granted filings across IN, US, and EP jurisdictions',
      },
      {
        pillar: 'Delivery Reliability & Uptime',
        score: 95.4,
        maxScore: 100,
        benchmarkNote: '99.94% field availability across 140+ industrial sites',
      },
      {
        pillar: 'Thermal & Energy Efficiency',
        score: 93.8,
        maxScore: 100,
        benchmarkNote: '31% average cooling load reduction year-over-year',
      },
      {
        pillar: 'Workplace Culture & Retention',
        score: 91.6,
        maxScore: 100,
        benchmarkNote: '94% annual engineering retention across Bengaluru & Pune',
      },
    ] as ScoreBreakdownItem[],
  },
  divisions: [
    {
      id: 'div-thermal',
      indexLabel: '01',
      type: 'Thermal Systems',
      summary:
        'Closed-loop liquid cooling manifolds and passive phase-change heat exchangers for high-density compute and cleanrooms.',
      headcount: 148,
      activeDeployments: 64,
      flagshipOffering: 'CryoPlate HX-400 Series',
    },
    {
      id: 'div-telemetry',
      indexLabel: '02',
      type: 'Edge Telemetry',
      summary:
        'Sub-millisecond acoustic and thermal sensor arrays providing predictive fault signatures directly at the factory floor.',
      headcount: 112,
      activeDeployments: 92,
      flagshipOffering: 'PulseNode S8 Gateway',
    },
    {
      id: 'div-automation',
      indexLabel: '03',
      type: 'Precision Automation',
      summary:
        'Servo-calibrated micro-assembly cells and cleanroom robotics designed for semiconductor and medical diagnostics.',
      headcount: 96,
      activeDeployments: 38,
      flagshipOffering: 'AxisCraft Linear Stage',
    },
    {
      id: 'div-platforms',
      indexLabel: '04',
      type: 'Enterprise Platforms',
      summary:
        'Unified plant energy digital twins and automated compliance ledgers engineered for multi-site manufacturing groups.',
      headcount: 124,
      activeDeployments: 51,
      flagshipOffering: 'RiseCore Telemetry OS',
    },
  ] as CompanyDivision[],
  patents: [
    {
      id: 'pat-1',
      patentNumber: 'IN-419882-B',
      title: 'Bi-Phase Microchannel Heat Sink with Dynamic Flow Balancing',
      division: 'Thermal Systems',
      filingYear: 2024,
      jurisdiction: 'India & USPTO',
      status: 'Granted',
      abstract:
        'Self-regulating capillary manifold geometry that eliminates localized hot spots under variable thermal loads without active valves.',
    },
    {
      id: 'pat-2',
      patentNumber: 'US-11842903-B2',
      title: 'Zero-Drift Acoustic Vibration Fingerprinting for Rotary Chillers',
      division: 'Edge Telemetry',
      filingYear: 2023,
      jurisdiction: 'United States',
      status: 'Granted',
      abstract:
        'Edge wavelet compression method isolating bearing wear harmonics 400 operating hours prior to conventional threshold alarms.',
    },
    {
      id: 'pat-3',
      patentNumber: 'EP-4029114-A1',
      title: 'Optical Sub-Micron Alignment Stage with Thermal Compensation',
      division: 'Precision Automation',
      filingYear: 2025,
      jurisdiction: 'European Patent Office',
      status: 'Published',
      abstract:
        'Real-time invar-frame interferometric correction loop maintaining ±0.4 µm repeatability across 15°C ambient shifts.',
    },
    {
      id: 'pat-4',
      patentNumber: 'IN-438210-B',
      title: 'Distributed Carbon-Intensity Scheduling for Industrial Chiller Banks',
      division: 'Enterprise Platforms',
      filingYear: 2025,
      jurisdiction: 'India',
      status: 'Granted',
      abstract:
        'Predictive load-shifting engine coordinating thermal ice storage with regional renewable grid tariff windows.',
    },
  ] as PatentRecord[],
  rewards: [
    {
      id: 'rew-1',
      year: 2026,
      title: 'National Industrial Sustainability Honor',
      category: 'Energy & Clean Tech',
      issuingBody: 'Confederation of Indian Engineering',
      recipientUnit: 'Thermal Systems Division',
    },
    {
      id: 'rew-2',
      year: 2025,
      title: 'Best Deep-Tech Patent Portfolio (Mid-Market)',
      category: 'Intellectual Property',
      issuingBody: 'Asia-Pacific IP Summit',
      recipientUnit: 'Cooltech Rise R&D Lab',
    },
    {
      id: 'rew-3',
      year: 2025,
      title: 'Gold Distinction — Edge Telemetry Architecture',
      category: 'Industrial Automation',
      issuingBody: 'Global Manufacturing Forum',
      recipientUnit: 'Edge Telemetry Group',
    },
    {
      id: 'rew-4',
      year: 2024,
      title: 'Exemplary Engineering Workplace Award',
      category: 'People & Culture',
      issuingBody: 'Karnataka Technology Council',
      recipientUnit: 'All Campuses',
    },
  ] as RewardRecord[],
  culturalEvents: [
    {
      id: 'cul-1',
      title: 'Tarang — Annual Cultural & Acoustic Evening',
      category: 'Annual Flagship',
      dateLabel: '18 December 2026 · 19:00 IST',
      venue: 'Bengaluru Courtyard Amphitheatre',
      attendance: '650+ Employees & Families',
      description:
        'Classical fusion performances by employee ensembles, regional culinary pavilions, and the yearly photographic archive exhibition.',
    },
    {
      id: 'cul-2',
      title: 'Craft & Makers Heritage Week',
      category: 'Arts & Heritage',
      dateLabel: '14–18 January 2027',
      venue: 'Pune & Bengaluru Atriums',
      attendance: 'Open Campus Exhibition',
      description:
        'Five days uniting traditional Karnataka woodcraft and handloom artisans with industrial designers for collaborative studio workshops.',
    },
    {
      id: 'cul-3',
      title: 'Monsoon Design & Film Salon',
      category: 'Arts & Heritage',
      dateLabel: '22 August 2026 (Archive / Recurring)',
      venue: 'Library Lecture Hall, Bengaluru',
      attendance: '180 Seats',
      description:
        'Curated independent documentary screenings followed by open conversations on architecture, urban ecology, and craft.',
    },
    {
      id: 'cul-4',
      title: 'Lakeside Civic & Robotics Mentorship Day',
      category: 'Community',
      dateLabel: '07 February 2027',
      venue: 'Bellandur Civic Science Center',
      attendance: '120 Student Fellows',
      description:
        'Cooltech Rise engineers host local high-school STEM teams for hands-on thermal physics kits and clean-water sensor builds.',
    },
  ] as CulturalEventItem[],
};
