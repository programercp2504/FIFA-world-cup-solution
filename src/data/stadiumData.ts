export interface Zone {
  id: string;
  name: string;
  capacity: number;
  crowdCount: number;
  riskScore: number; // 0 to 100
  status: 'normal' | 'moderate' | 'high' | 'critical';
  type: 'stand' | 'vip' | 'medical' | 'security' | 'concession' | 'restroom' | 'checkpoint';
  assignedStaff: number;
  exits: string[];
}

export interface Gate {
  id: number;
  name: string;
  status: 'open' | 'closed';
  queueLength: number;
  waitTime: number; // in minutes
  throughput: number; // people per minute
  scannerHealth: number; // percentage
  staffAllocated: number;
  crowdPressure: 'low' | 'medium' | 'high' | 'critical';
}

export interface Incident {
  id: string;
  category: 'Crowd Congestion' | 'Medical Emergency' | 'Suspicious Object' | 'Unauthorized Access' | 'Fight' | 'Scanner Malfunction' | 'Fire Sensor Alert' | 'Lost Child' | 'Blocked Exit' | 'Power Failure';
  location: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'active' | 'responding' | 'resolved';
  assignedTeam: string;
  cctvRef?: string;
  timestamp: string;
  description: string;
  aiAdvisory?: string;
  resolutionReport?: string;
}

export interface Match {
  id: string;
  stage: string;
  teamA: { name: string; flag: string; code: string };
  teamB: { name: string; flag: string; code: string };
  kickoff: string;
  status: 'scheduled' | 'first-half' | 'half-time' | 'second-half' | 'completed';
  score: { a: number; b: number };
  attendance: { expected: number; actual: number };
  referee: string;
  officials: string[];
  preparationStatus: 'ready' | 'in-progress' | 'pending';
}

export interface ParkingZone {
  id: string;
  name: string;
  type: 'VIP' | 'Bus' | 'Public' | 'Accessible' | 'Staff' | 'Team Bus';
  capacity: number;
  occupied: number;
  entryRate: number; // vehicles per minute
  exitRate: number;
  predictedFullTime: number; // minutes from now
  status: 'normal' | 'moderately-congested' | 'full';
}

export interface StaffCategory {
  role: 'Security' | 'Volunteer' | 'Medical' | 'Cleaning' | 'Maintenance' | 'Gate Operator' | 'Supervisor';
  total: number;
  onDuty: number;
  assigned: number;
  shortage: number;
}

export interface MaintenanceItem {
  id: string;
  name: string;
  location: string;
  health: number; // percentage
  status: 'operational' | 'degraded' | 'offline';
  lastInspection: string;
  predictedFailureDays: number;
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: 'Floodlights' | 'Water Systems' | 'Fire Sensors' | 'PA Systems' | 'Elevators/Escalators' | 'Ticket Scanners' | 'CCTV' | 'Generators' | 'Wi-Fi' | 'Electrical';
}

export interface VIPMovement {
  id: string;
  name: string;
  type: 'Team Bus A' | 'Team Bus B' | 'Referees' | 'FIFA VIP' | 'Media Convoy';
  eta: string; // HH:MM or "Arrived"
  status: 'en-route' | 'arriving' | 'arrived' | 'delayed';
  entrance: string;
  escortTeam: string;
  routeStatus: 'clear' | 'congested' | 'blocked';
}

export interface SustainabilityMetrics {
  energyUsageKw: number;
  solarContributionKw: number;
  waterUsageLiters: number;
  wasteGeneratedKg: number;
  recyclingRatePct: number;
  carbonEmissionsKg: number;
}

export interface StadiumState {
  capacity: number;
  spectatorsInside: number;
  healthScore: number;
  riskScore: number;
  simulationSpeed: 'paused' | '1x' | '2x' | '5x' | 'emergency';
  emergencyState: {
    active: boolean;
    type: 'fire' | 'stampede' | 'weather' | 'threat' | 'none';
    affectedZones: string[];
    recommendedExits: string[];
    estimatedEvacuationTime: number; // minutes
    protocolCode: string;
  };
  weather: {
    temp: number;
    humidity: number;
    condition: string;
    windSpeed: number;
  };
}

export const initialStadiumState: StadiumState = {
  capacity: 82500,
  spectatorsInside: 71284,
  healthScore: 92,
  riskScore: 12,
  simulationSpeed: '1x',
  emergencyState: {
    active: false,
    type: 'none',
    affectedZones: [],
    recommendedExits: [],
    estimatedEvacuationTime: 0,
    protocolCode: '',
  },
  weather: {
    temp: 24,
    humidity: 62,
    condition: 'Clear Sky',
    windSpeed: 12,
  },
};

export const initialZones: Zone[] = [
  // Stands
  { id: 'ZN-N01', name: 'North Stand Lower A', capacity: 6000, crowdCount: 5200, riskScore: 14, status: 'normal', type: 'stand', assignedStaff: 42, exits: ['Gate 1', 'Gate 2'] },
  { id: 'ZN-N02', name: 'North Stand Upper B', capacity: 8000, crowdCount: 7100, riskScore: 18, status: 'normal', type: 'stand', assignedStaff: 48, exits: ['Gate 3', 'Gate 4'] },
  { id: 'ZN-E01', name: 'East Stand Lower A', capacity: 10000, crowdCount: 9200, riskScore: 28, status: 'moderate', type: 'stand', assignedStaff: 65, exits: ['Gate 6', 'Gate 7', 'Gate 8'] },
  { id: 'ZN-E02', name: 'East Stand Upper B', capacity: 12000, crowdCount: 11400, riskScore: 42, status: 'high', type: 'stand', assignedStaff: 75, exits: ['Gate 9', 'Gate 10'] },
  { id: 'ZN-S01', name: 'South Stand Lower A', capacity: 6000, crowdCount: 4800, riskScore: 10, status: 'normal', type: 'stand', assignedStaff: 38, exits: ['Gate 11', 'Gate 12'] },
  { id: 'ZN-S02', name: 'South Stand Upper B', capacity: 8000, crowdCount: 6200, riskScore: 12, status: 'normal', type: 'stand', assignedStaff: 40, exits: ['Gate 13', 'Gate 14'] },
  { id: 'ZN-W01', name: 'West Stand Lower A', capacity: 10000, crowdCount: 8800, riskScore: 15, status: 'normal', type: 'stand', assignedStaff: 60, exits: ['Gate 16', 'Gate 17', 'Gate 18'] },
  { id: 'ZN-W02', name: 'West Stand Upper B', capacity: 12000, crowdCount: 9900, riskScore: 16, status: 'normal', type: 'stand', assignedStaff: 68, exits: ['Gate 19', 'Gate 20'] },
  
  // VIP Sections
  { id: 'ZN-VIP1', name: 'Presidential Suite', capacity: 500, crowdCount: 380, riskScore: 5, status: 'normal', type: 'vip', assignedStaff: 25, exits: ['VIP Private Exit'] },
  { id: 'ZN-VIP2', name: 'FIFA Council Lounge', capacity: 1500, crowdCount: 1250, riskScore: 8, status: 'normal', type: 'vip', assignedStaff: 50, exits: ['Gate 5 VIP'] },
  
  // Service Areas
  { id: 'ZN-MED1', name: 'Main Medical Center East', capacity: 50, crowdCount: 8, riskScore: 3, status: 'normal', type: 'medical', assignedStaff: 12, exits: ['Emergency Lane East'] },
  { id: 'ZN-MED2', name: 'Medical Station West', capacity: 20, crowdCount: 4, riskScore: 2, status: 'normal', type: 'medical', assignedStaff: 6, exits: ['Emergency Lane West'] },
  { id: 'ZN-SEC1', name: 'Security Command HQ', capacity: 100, crowdCount: 45, riskScore: 1, status: 'normal', type: 'security', assignedStaff: 45, exits: ['Command Tunnel'] },
  
  // Public Hubs
  { id: 'ZN-CON1', name: 'Concourse Food Court North', capacity: 3000, crowdCount: 2600, riskScore: 35, status: 'moderate', type: 'concession', assignedStaff: 20, exits: ['Gate 2', 'Gate 3'] },
  { id: 'ZN-CON2', name: 'Concourse Plaza South', capacity: 5000, crowdCount: 1200, riskScore: 11, status: 'normal', type: 'concession', assignedStaff: 15, exits: ['Gate 12', 'Gate 13'] },
  { id: 'ZN-REST1', name: 'Restrooms East Concourse', capacity: 200, crowdCount: 180, riskScore: 40, status: 'high', type: 'restroom', assignedStaff: 4, exits: ['Concourse East'] },
  { id: 'ZN-REST2', name: 'Restrooms West Concourse', capacity: 200, crowdCount: 60, riskScore: 8, status: 'normal', type: 'restroom', assignedStaff: 4, exits: ['Concourse West'] }
];

export const initialGates: Gate[] = Array.from({ length: 22 }, (_, idx) => {
  const id = idx + 1;
  let status: 'open' | 'closed' = 'open';
  let queueLength = Math.floor(Math.random() * 80) + 10;
  let throughput = Math.floor(Math.random() * 40) + 15;
  let scannerHealth = Math.floor(Math.random() * 15) + 85; // 85% to 100%
  let staffAllocated = Math.floor(Math.random() * 5) + 6;

  // Make some gates closed or crowded
  if (id === 5 || id === 15) {
    status = 'closed';
    queueLength = 0;
    throughput = 0;
    staffAllocated = 2;
  } else if (id === 9 || id === 10) {
    queueLength = Math.floor(Math.random() * 100) + 120; // Very busy
    throughput = Math.floor(Math.random() * 20) + 15; // Slow scanner
    scannerHealth = Math.floor(Math.random() * 10) + 60; // Degraded scanner
    staffAllocated = 12;
  }

  const waitTime = Math.ceil(queueLength / (throughput || 1));
  let crowdPressure: 'low' | 'medium' | 'high' | 'critical' = 'low';
  if (queueLength > 180) crowdPressure = 'critical';
  else if (queueLength > 100) crowdPressure = 'high';
  else if (queueLength > 50) crowdPressure = 'medium';

  return {
    id,
    name: id === 5 ? 'Gate 5 (VIP)' : id === 15 ? 'Gate 15 (Press/Media)' : `Gate ${id}`,
    status,
    queueLength,
    waitTime,
    throughput,
    scannerHealth,
    staffAllocated,
    crowdPressure
  };
});

export const initialIncidents: Incident[] = [
  {
    id: 'INC-2026-081',
    category: 'Fight',
    location: 'East Stand Upper B - Row 24',
    severity: 'high',
    status: 'responding',
    assignedTeam: 'Security Team Gamma',
    cctvRef: 'CAM-E-204',
    timestamp: '18:10',
    description: 'Minor altercation between opposing fans in Row 24. Tactical responders have arrived and are de-escalating.',
    aiAdvisory: 'Deploy containment personnel to block adjacent stairwells. Dispatch local supervisor to verify fan IDs. Link camera CAM-E-204 directly to Central Monitor Room.'
  },
  {
    id: 'INC-2026-082',
    category: 'Medical Emergency',
    location: 'Gate 9 Ticket Plaza',
    severity: 'medium',
    status: 'active',
    assignedTeam: 'Medical Response Team 3',
    cctvRef: 'CAM-G9-01',
    timestamp: '18:18',
    description: 'Heat exhaustion and collapse reported at the ticket queue line for Gate 9. Crowd density causing delay in medical access.',
    aiAdvisory: 'Instruct Gate 9 stewards to create a physical security corridor for the medical stretcher. AI recommends temporarily opening adjacent bypass Gate 8 to relieve queue pressures.'
  },
  {
    id: 'INC-2026-083',
    category: 'Scanner Malfunction',
    location: 'Gate 10 Turnstiles',
    severity: 'low',
    status: 'active',
    assignedTeam: 'Maintenance Unit Echo',
    cctvRef: 'CAM-G10-04',
    timestamp: '18:20',
    description: 'Two ticket scanners offline due to local server handshake timeout. Queue length growing quickly.',
    aiAdvisory: 'Reroute incoming spectators from Gate 10 toward the VIP access lane or Gate 11. Instruct operators to switch scanners to offline buffering mode.'
  }
];

export const initialMatches: Match[] = [
  {
    id: 'M-104',
    stage: 'FIFA World Cup Final 2026',
    teamA: { name: 'Spain', flag: '🇪🇸', code: 'ESP' },
    teamB: { name: 'Argentina', flag: '🇦🇷', code: 'ARG' },
    kickoff: 'July 19, 2026 15:00',
    status: 'scheduled',
    score: { a: 0, b: 0 },
    attendance: { expected: 82500, actual: 0 },
    referee: 'Clément Turpin (France)',
    officials: ['Nicolas Danos (FRA)', 'Benjamin Pages (FRA)', 'François Letexier (FRA)'],
    preparationStatus: 'in-progress'
  },
  {
    id: 'M-103',
    stage: 'Third Place Match',
    teamA: { name: 'United States', flag: '🇺🇸', code: 'USA' },
    teamB: { name: 'France', flag: '🇫🇷', code: 'FRA' },
    kickoff: 'July 18, 2026 16:00',
    status: 'scheduled',
    score: { a: 0, b: 0 },
    attendance: { expected: 81200, actual: 0 },
    referee: 'Wilmar Roldán (Colombia)',
    officials: ['Alexander Guzmán (COL)', 'Miguel Roldán (COL)', 'Jared Gillett (AUS)'],
    preparationStatus: 'ready'
  },
  {
    id: 'M-102',
    stage: 'Semi-Final 2 (Live Mock Match)',
    teamA: { name: 'Argentina', flag: '🇦🇷', code: 'ARG' },
    teamB: { name: 'France', flag: '🇫🇷', code: 'FRA' },
    kickoff: 'July 15, 2026 20:00',
    status: 'completed',
    score: { a: 3, b: 2 },
    attendance: { expected: 82500, actual: 82412 },
    referee: 'Danny Makkelie (Netherlands)',
    officials: ['Hessel Steegstra (NED)', 'Jan de Vries (NED)', 'Serdar Gözübüyük (NED)'],
    preparationStatus: 'ready'
  }
];

export const initialParkingZones: ParkingZone[] = [
  { id: 'PK-A', name: 'Lot A (VIP & Delegates)', type: 'VIP', capacity: 500, occupied: 452, entryRate: 2, exitRate: 0, predictedFullTime: 12, status: 'normal' },
  { id: 'PK-B', name: 'Lot B (Broadcast & Team Buses)', type: 'Team Bus', capacity: 100, occupied: 82, entryRate: 1, exitRate: 0, predictedFullTime: 18, status: 'normal' },
  { id: 'PK-C', name: 'Lot C (North Public Sector)', type: 'Public', capacity: 4000, occupied: 3790, entryRate: 45, exitRate: 5, predictedFullTime: 5, status: 'full' },
  { id: 'PK-D', name: 'Lot D (South Public Sector)', type: 'Public', capacity: 5000, occupied: 3245, entryRate: 30, exitRate: 8, predictedFullTime: 35, status: 'normal' },
  { id: 'PK-E', name: 'Lot E (Staff & Volunteers)', type: 'Staff', capacity: 1200, occupied: 1110, entryRate: 5, exitRate: 2, predictedFullTime: 15, status: 'normal' },
  { id: 'PK-ACC', name: 'Lot Accessible (West Gate)', type: 'Accessible', capacity: 400, occupied: 380, entryRate: 4, exitRate: 1, predictedFullTime: 5, status: 'full' }
];

export const initialStaff: StaffCategory[] = [
  { role: 'Security', total: 600, onDuty: 540, assigned: 520, shortage: 0 },
  { role: 'Volunteer', total: 400, onDuty: 350, assigned: 330, shortage: 10 },
  { role: 'Medical', total: 80, onDuty: 72, assigned: 68, shortage: 0 },
  { role: 'Cleaning', total: 150, onDuty: 120, assigned: 100, shortage: 5 },
  { role: 'Maintenance', total: 60, onDuty: 45, assigned: 42, shortage: 3 },
  { role: 'Gate Operator', total: 120, onDuty: 110, assigned: 108, shortage: 0 },
  { role: 'Supervisor', total: 40, onDuty: 35, assigned: 35, shortage: 0 }
];

export const initialMaintenanceItems: MaintenanceItem[] = [
  { id: 'MNT-FL-02', name: 'Floodlight Rig Northeast', location: 'Pitch Canopy NE', health: 96, status: 'operational', lastInspection: '2026-07-12', predictedFailureDays: 120, priority: 'low', category: 'Floodlights' },
  { id: 'MNT-CCTV-48', name: 'Security Camera CAM-E-204', location: 'East Stand Upper B', health: 48, status: 'degraded', lastInspection: '2026-06-30', predictedFailureDays: 3, priority: 'high', category: 'CCTV' },
  { id: 'MNT-TRN-10', name: 'Turnstile Scanner Gate 10-A', location: 'Gate 10 Entrance', health: 22, status: 'offline', lastInspection: '2026-07-01', predictedFailureDays: 0, priority: 'critical', category: 'Ticket Scanners' },
  { id: 'MNT-EL-04', name: 'Escalator South-East Access', location: 'South Concourse E', health: 85, status: 'operational', lastInspection: '2026-07-10', predictedFailureDays: 24, priority: 'medium', category: 'Elevators/Escalators' },
  { id: 'MNT-PA-01', name: 'Main PA Sector North', location: 'North Canopy', health: 100, status: 'operational', lastInspection: '2026-07-15', predictedFailureDays: 360, priority: 'low', category: 'PA Systems' },
  { id: 'MNT-GEN-03', name: 'Emergency Backup Generator 3', location: 'Sub-level South', health: 74, status: 'degraded', lastInspection: '2026-06-15', predictedFailureDays: 14, priority: 'medium', category: 'Generators' }
];

export const initialVIPMovements: VIPMovement[] = [
  { id: 'VIP-BUS-A', name: 'Spain National Team Bus', type: 'Team Bus A', eta: '13:30', status: 'en-route', entrance: 'North Media Tunnel', escortTeam: 'Security Escort Alpha', routeStatus: 'clear' },
  { id: 'VIP-BUS-B', name: 'Argentina National Team Bus', type: 'Team Bus B', eta: '13:35', status: 'en-route', entrance: 'North Media Tunnel', escortTeam: 'Security Escort Beta', routeStatus: 'clear' },
  { id: 'VIP-REF', name: 'Match Officials Team Convoy', type: 'Referees', eta: '13:10', status: 'arrived', entrance: 'Official Tunnel', escortTeam: 'Security Unit 4', routeStatus: 'clear' },
  { id: 'VIP-PRES', name: 'FIFA President & Council Delegates', type: 'FIFA VIP', eta: '14:00', status: 'delayed', entrance: 'VIP Executive Entrance', escortTeam: 'Elite Security Detail', routeStatus: 'congested' }
];

export const initialSustainabilityMetrics: SustainabilityMetrics = {
  energyUsageKw: 1420,
  solarContributionKw: 480, // ~34% green solar energy contribution
  waterUsageLiters: 18500,
  wasteGeneratedKg: 850,
  recyclingRatePct: 78,
  carbonEmissionsKg: 342
};

export const cctvCameraList = [
  { id: 'CAM-E-204', name: 'East Upper Stand B (Row 20-30)', sector: 'East Stand', status: 'active', aiTags: ['Fight Detected (92% Confidence)'] },
  { id: 'CAM-G9-01', name: 'Gate 9 Ticket Queue Line', sector: 'Gate 9 Plaza', status: 'active', aiTags: ['Crowd Overload (88% Confidence)', 'Heat Collapse Alert'] },
  { id: 'CAM-G10-04', name: 'Gate 10 Entrance Turnstiles', sector: 'Gate 10 Plaza', status: 'active', aiTags: ['Scanner Degraded', 'Queue Wait Time > 20m'] },
  { id: 'CAM-N-101', name: 'North Stand Lower A', sector: 'North Stand', status: 'active', aiTags: ['Normal Flow'] },
  { id: 'CAM-S-105', name: 'South Concourse Food Plaza', sector: 'South Stand', status: 'active', aiTags: ['Moderate Flow'] },
  { id: 'CAM-W-302', name: 'West Gate 18 Exit Corridor', sector: 'West Stand', status: 'active', aiTags: ['Obstruction Detected (Door blocked)'] },
  { id: 'CAM-VIP-01', name: 'VIP Presidential Suite Entrance', sector: 'VIP Section', status: 'active', aiTags: ['Secure Zone Clear'] },
  { id: 'CAM-PK-C1', name: 'Parking Lot C Grid A', sector: 'Parking Lots', status: 'active', aiTags: ['Zone Full'] }
];
