import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import {
  StadiumState,
  Zone,
  Gate,
  Incident,
  Match,
  ParkingZone,
  StaffCategory,
  MaintenanceItem,
  VIPMovement,
  SustainabilityMetrics,
  initialStadiumState,
  initialZones,
  initialGates,
  initialIncidents,
  initialMatches,
  initialParkingZones,
  initialStaff,
  initialMaintenanceItems,
  initialVIPMovements,
  initialSustainabilityMetrics,
  cctvCameraList
} from '../data/stadiumData';

interface StadiumContextType {
  stadiumState: StadiumState;
  zones: Zone[];
  gates: Gate[];
  incidents: Incident[];
  matches: Match[];
  parkingZones: ParkingZone[];
  staff: StaffCategory[];
  maintenanceItems: MaintenanceItem[];
  vipMovements: VIPMovement[];
  sustainability: SustainabilityMetrics;
  cctvCameras: typeof cctvCameraList;
  mockAiMode: boolean;
  simulationSpeed: 'paused' | '1x' | '2x' | '5x' | 'emergency';
  
  // Controls
  setSimulationSpeed: (speed: 'paused' | '1x' | '2x' | '5x' | 'emergency') => void;
  toggleGateStatus: (gateId: number) => void;
  allocateStaffToGate: (gateId: number, count: number) => void;
  allocateStaffToZone: (zoneId: string, role: string, count: number) => void;
  triggerEmergency: (type: 'fire' | 'stampede' | 'weather' | 'threat') => void;
  resolveEmergency: () => void;
  logIncident: (incident: Omit<Incident, 'id' | 'timestamp' | 'status'>) => void;
  respondToIncident: (incidentId: string, team: string) => void;
  resolveIncident: (incidentId: string, report: string) => void;
  generateAIAdvisory: (incidentId: string) => Promise<string>;
  updateSustainabilitySettings: (settings: Partial<SustainabilityMetrics>) => void;
  setMockAiMode: (mode: boolean) => void;
  triggerMaintenance: (itemId: string) => void;
  resolveMaintenance: (itemId: string) => void;
  addSystemNotification: (message: string, type: 'info' | 'warning' | 'critical') => void;
  notifications: Array<{ id: string; message: string; type: 'info' | 'warning' | 'critical'; timestamp: string; read: boolean }>;
  clearNotifications: () => void;
  markNotificationsRead: () => void;
}

const StadiumContext = createContext<StadiumContextType | undefined>(undefined);

export const StadiumProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stadiumState, setStadiumState] = useState<StadiumState>(initialStadiumState);
  const [zones, setZones] = useState<Zone[]>(initialZones);
  const [gates, setGates] = useState<Gate[]>(initialGates);
  const [incidents, setIncidents] = useState<Incident[]>(initialIncidents);
  const [matches, setMatches] = useState<Match[]>(initialMatches);
  const [parkingZones, setParkingZones] = useState<ParkingZone[]>(initialParkingZones);
  const [staff, setStaff] = useState<StaffCategory[]>(initialStaff);
  const [maintenanceItems, setMaintenanceItems] = useState<MaintenanceItem[]>(initialMaintenanceItems);
  const [vipMovements, setVipMovements] = useState<VIPMovement[]>(initialVIPMovements);
  const [sustainability, setSustainability] = useState<SustainabilityMetrics>(initialSustainabilityMetrics);
  const [cctvCameras, setCctvCameras] = useState(cctvCameraList);
  type Notification = { id: string; message: string; type: 'info' | 'warning' | 'critical'; timestamp: string; read: boolean };
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // API Config
  const [mockAiMode, setMockAiModeLocal] = useState(() => localStorage.getItem('mock_ai_mode') !== 'false');

  const setMockAiMode = (mode: boolean) => {
    setMockAiModeLocal(mode);
    localStorage.setItem('mock_ai_mode', String(mode));
  };

  // Helper for adding notifications
  const addSystemNotification = (message: string, type: 'info' | 'warning' | 'critical') => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setNotifications((prev) => [
      { id: crypto.randomUUID(), message: message.slice(0, 240), type, timestamp: time, read: false },
      ...prev.slice(0, 49) // Keep last 50
    ]);
  };

  const clearNotifications = () => setNotifications([]);
  const markNotificationsRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const setSimulationSpeed = (speed: 'paused' | '1x' | '2x' | '5x' | 'emergency') => {
    setStadiumState((prev) => ({
      ...prev,
      simulationSpeed: speed
    }));
    addSystemNotification(`Simulation speed set to: ${speed.toUpperCase()}`, 'info');
  };

  // Turnstiles & Gates Control
  const toggleGateStatus = (gateId: number) => {
    setGates((prev) =>
      prev.map((g) => {
        if (g.id === gateId) {
          const newStatus = g.status === 'open' ? 'closed' : 'open';
          addSystemNotification(`${g.name} has been ${newStatus.toUpperCase()}`, newStatus === 'open' ? 'info' : 'warning');
          return {
            ...g,
            status: newStatus,
            throughput: newStatus === 'open' ? Math.floor(Math.random() * 30) + 15 : 0,
            queueLength: newStatus === 'open' ? g.queueLength : 0,
            waitTime: 0
          };
        }
        return g;
      })
    );
  };

  const allocateStaffToGate = (gateId: number, count: number) => {
    setGates((prev) =>
      prev.map((g) => {
        if (g.id === gateId) {
          const actualAllocated = Math.max(1, g.staffAllocated + count);
          return {
            ...g,
            staffAllocated: actualAllocated,
            // Staff increases scanner capability/throughput
            throughput: g.status === 'open' ? Math.floor(actualAllocated * 3.5) + 5 : 0
          };
        }
        return g;
      })
    );
    // Deduct/Add to Staff state
    setStaff((prev) =>
      prev.map((s) => {
        if (s.role === 'Gate Operator') {
          return { ...s, assigned: Math.min(s.onDuty, s.assigned + count) };
        }
        return s;
      })
    );
  };

  const allocateStaffToZone = (zoneId: string, role: string, count: number) => {
    setZones((prev) =>
      prev.map((z) => {
        if (z.id === zoneId) {
          return { ...z, assignedStaff: Math.max(0, z.assignedStaff + count) };
        }
        return z;
      })
    );
    setStaff((prev) =>
      prev.map((s) => {
        if (s.role.toLowerCase() === role.toLowerCase()) {
          return { ...s, assigned: Math.min(s.onDuty, s.assigned + count) };
        }
        return s;
      })
    );
  };

  // Emergency Management
  const triggerEmergency = (type: 'fire' | 'stampede' | 'weather' | 'threat') => {
    let affected: string[] = [];
    let exits: string[] = [];
    let message = '';

    if (type === 'fire') {
      affected = ['ZN-E02', 'ZN-CON1', 'ZN-REST1'];
      exits = ['Gate 6', 'Gate 7', 'Gate 8', 'Gate 9', 'Gate 10'];
      message = 'CRITICAL: Smoke & Fire detected in East Stand Upper B concourse. Initiating evacuation protocol.';
    } else if (type === 'stampede') {
      affected = ['ZN-E01', 'ZN-E02'];
      exits = ['Gate 6', 'Gate 7', 'Gate 8'];
      message = 'CRITICAL: Severe crowd pressure alert in East stands. Opening all emergency release gates.';
    } else if (type === 'weather') {
      affected = ['ZN-N02', 'ZN-E02', 'ZN-S02', 'ZN-W02'];
      exits = ['All Concourse Tunnels'];
      message = 'WARNING: Lightning storm warnings. Spectators advised to move to covered concourses.';
    } else if (type === 'threat') {
      affected = ['ZN-SEC1', 'ZN-N01'];
      exits = ['Gate 1', 'Gate 22'];
      message = 'CRITICAL: Unidentified package security threat detected near Gate 1. Evacuating Sector North.';
    }

    setStadiumState((prev) => ({
      ...prev,
      simulationSpeed: 'emergency',
      emergencyState: {
        active: true,
        type,
        affectedZones: affected,
        recommendedExits: exits,
        estimatedEvacuationTime: Math.ceil(stadiumState.spectatorsInside / 4500), // exit rate multiplier
        protocolCode: `EVAC-${type.toUpperCase()}-2026`
      }
    }));

    // Update affected zones risk status
    setZones((prev) =>
      prev.map((z) => {
        if (affected.includes(z.id)) {
          return { ...z, status: 'critical', riskScore: 95 };
        }
        return z;
      })
    );

    addSystemNotification(message, 'critical');
    
    // Log Incident
    logIncident({
      category: type === 'fire' ? 'Fire Sensor Alert' : type === 'stampede' ? 'Crowd Congestion' : 'Suspicious Object',
      location: affected.join(', '),
      severity: 'critical',
      description: message,
      assignedTeam: 'Emergency Response Taskforce'
    });
  };

  const resolveEmergency = () => {
    setStadiumState((prev) => ({
      ...prev,
      simulationSpeed: '1x',
      emergencyState: {
        active: false,
        type: 'none',
        affectedZones: [],
        recommendedExits: [],
        estimatedEvacuationTime: 0,
        protocolCode: ''
      }
    }));

    setZones((prev) =>
      prev.map((z) => ({
        ...z,
        status: z.crowdCount > z.capacity * 0.9 ? 'high' : z.crowdCount > z.capacity * 0.7 ? 'moderate' : 'normal',
        riskScore: Math.floor(Math.random() * 20) + 10
      }))
    );

    addSystemNotification('Emergency state resolved. Re-calibrating stadium operations.', 'info');
  };

  // Incidents Logs
  const logIncident = (incident: Omit<Incident, 'id' | 'timestamp' | 'status'>) => {
    const id = `INC-2026-${Math.floor(Math.random() * 900) + 100}`;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newIncident: Incident = {
      ...incident,
      id,
      timestamp,
      status: 'active'
    };

    setIncidents((prev) => [newIncident, ...prev]);
    addSystemNotification(`NEW INCIDENT: ${incident.category} at ${incident.location}`, incident.severity === 'critical' ? 'critical' : 'warning');
  };

  const respondToIncident = (incidentId: string, team: string) => {
    setIncidents((prev) =>
      prev.map((inc) => {
        if (inc.id === incidentId) {
          addSystemNotification(`Responder team ${team} dispatched to incident ${incidentId}`, 'info');
          return { ...inc, status: 'responding', assignedTeam: team };
        }
        return inc;
      })
    );
  };

  const resolveIncident = (incidentId: string, report: string) => {
    setIncidents((prev) =>
      prev.map((inc) => {
        if (inc.id === incidentId) {
          addSystemNotification(`Incident ${incidentId} has been RESOLVED`, 'info');
          return { ...inc, status: 'resolved', resolutionReport: report };
        }
        return inc;
      })
    );
  };

  const generateAIAdvisory = async (incidentId: string): Promise<string> => {
    // Generate simulated advice or query Gemini API
    const incident = incidents.find(i => i.id === incidentId);
    if (!incident) return 'Incident not found.';

    // High fidelity response fallback based on category
    const adviceMap: Record<string, string> = {
      'Fight': `AI RECOMMENDATION [CONFIDENCE 96%]:\n1. Dispatch Security Team Gamma (nearest, 25m away).\n2. Isolate Row 24 by blocking East Concourse stairs E3.\n3. Request local police support at Gate 9 perimeter.\n4. Monitor continuously on CAM-E-204.\nEstimated Resolution Time: 6 mins.`,
      'Medical Emergency': `AI RECOMMENDATION [CONFIDENCE 94%]:\n1. Instruct stewards at Gate 9 to clear a 2-meter evacuation lane.\n2. Medical Team 3 en route, ETA 3 mins. Use the VIP Access corridor.\n3. Dispatch volunteer team to distribute water bottles to adjacent queues.\nEstimated Resolution Time: 12 mins.`,
      'Scanner Malfunction': `AI RECOMMENDATION [CONFIDENCE 89%]:\n1. Redirect 35% of incoming queue flow from Gate 10 to Gate 11 (Wait time: 2 mins).\n2. Dispatch technician from Maintenance Unit Echo.\n3. Switch scanner terminals to cache/offline authentication mode.\nEstimated Resolution Time: 15 mins.`,
      'Crowd Congestion': `AI RECOMMENDATION [CONFIDENCE 92%]:\n1. Crowd pressure at East Lower Stand A critical. Open escape doors S1 and S2.\n2. Halt ticket entries temporarily at Gate 9.\n3. Utilize main PA system to broadcast flow direction instructions in ENG/ESP.\nEstimated Resolution Time: 8 mins.`
    };

    const advice = adviceMap[incident.category] || `AI RECOMMENDATION [CONFIDENCE 85%]:\n1. Deploy nearby personnel immediately to ${incident.location}.\n2. Monitor closely using nearest CCTV sensors.\n3. Keep main command center updated on status.\nEstimated Resolution Time: 10 mins.`;

    setIncidents(prev => prev.map(i => i.id === incidentId ? { ...i, aiAdvisory: advice } : i));
    return advice;
  };

  const updateSustainabilitySettings = (settings: Partial<SustainabilityMetrics>) => {
    setSustainability((prev) => ({ ...prev, ...settings }));
  };

  // Diagnostics & Maintenance
  const triggerMaintenance = (itemId: string) => {
    setMaintenanceItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          addSystemNotification(`Maintenance work dispatched for ${item.name}`, 'info');
          return { ...item, status: 'degraded', health: Math.max(10, item.health - 20) };
        }
        return item;
      })
    );
  };

  const resolveMaintenance = (itemId: string) => {
    setMaintenanceItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          addSystemNotification(`Repair complete: ${item.name} is now operational`, 'info');
          return { ...item, status: 'operational', health: 100 };
        }
        return item;
      })
    );
  };

  // SIMULATION ENGINE TICK LOOP
  useEffect(() => {
    if (stadiumState.simulationSpeed === 'paused') return;

    let intervalMs = 3000;
    if (stadiumState.simulationSpeed === '2x') intervalMs = 1500;
    if (stadiumState.simulationSpeed === '5x') intervalMs = 600;
    if (stadiumState.simulationSpeed === 'emergency') intervalMs = 1000;

    const interval = setInterval(() => {
      const isEmergency = stadiumState.emergencyState.active;

      // 1. Update Spectators Inside
      setStadiumState((prev) => {
        let inside = prev.spectatorsInside;
        if (isEmergency) {
          // Evacuate
          inside = Math.max(0, inside - (Math.floor(Math.random() * 1200) + 1500));
          if (inside === 0 && prev.emergencyState.active) {
            // All evacuated! Auto-resolve
            setTimeout(() => resolveEmergency(), 500);
          }
        } else {
          // Fill Stadium
          if (inside < 82000) {
            inside += Math.floor(Math.random() * 120) + 80;
          }
        }

        // Calculate risk score based on density and incidents
        const activeCount = incidents.filter(i => i.status !== 'resolved').length;
        const criticalCount = incidents.filter(i => i.severity === 'critical' && i.status !== 'resolved').length;
        
        let calculatedRisk = 10;
        if (isEmergency) {
          calculatedRisk = 85;
        } else {
          calculatedRisk = Math.min(100, Math.floor((inside / prev.capacity) * 20) + (activeCount * 8) + (criticalCount * 25));
        }

        // Dynamic health score calculation
        let calculatedHealth = 100;
        if (isEmergency) {
          calculatedHealth = 35;
        } else {
          calculatedHealth = Math.max(0, 100 - (activeCount * 5) - (criticalCount * 15) - (gates.filter(g => g.status === 'closed').length * 2));
        }

        return {
          ...prev,
          spectatorsInside: inside,
          riskScore: calculatedRisk,
          healthScore: calculatedHealth
        };
      });

      // 2. Update Zones Crowd Counts & Risk Levels
      setZones((prevZones) =>
        prevZones.map((z) => {
          if (isEmergency) {
            const decrease = Math.floor(z.crowdCount * 0.15) + 50;
            return {
              ...z,
              crowdCount: Math.max(0, z.crowdCount - decrease),
              status: z.crowdCount === 0 ? 'normal' : 'critical',
              riskScore: z.crowdCount === 0 ? 0 : 80
            };
          }

          // normal tick: fluctuate crowd slightly or fill to capacity
          let count = z.crowdCount;
          if (count < z.capacity && z.type === 'stand') {
            count += Math.floor(Math.random() * 40) + 10;
          }
          
          let status: Zone['status'] = 'normal';
          const occupancy = count / z.capacity;
          if (occupancy > 0.95) status = 'critical';
          else if (occupancy > 0.85) status = 'high';
          else if (occupancy > 0.65) status = 'moderate';

          // Simulate random sensor variations
          const baseRisk = Math.floor(occupancy * 40);
          const hazardRisk = incidents.some(i => i.location.includes(z.name) && i.status !== 'resolved') ? 40 : 0;
          const riskScore = Math.min(100, baseRisk + hazardRisk + (z.type === 'restroom' && occupancy > 0.8 ? 20 : 0));

          return {
            ...z,
            crowdCount: Math.min(z.capacity, count),
            status,
            riskScore
          };
        })
      );

      // 3. Update Gates & Queue Lengths
      setGates((prevGates) =>
        prevGates.map((g) => {
          if (isEmergency) {
            // Halting incoming gate queues, converting gates to massive outflows
            return {
              ...g,
              queueLength: 0,
              waitTime: 0,
              throughput: g.status === 'open' ? 250 : 0, // Massive escape flow
              crowdPressure: 'low'
            };
          }

          if (g.status === 'closed') {
            return {
              ...g,
              queueLength: 0,
              waitTime: 0,
              throughput: 0,
              crowdPressure: 'low'
            };
          }

          // Flow dynamics: new arrivals vs scanners scanning
          const arrivals = Math.floor(Math.random() * 20) + 5;
          // If nearby Gate 9 or 10 is slow, divert arrivals
          let adjustedArrivals = arrivals;
          if (g.id === 9 || g.id === 10) {
            adjustedArrivals += 12; // Crowd congestion buildup
          }

          const scanned = g.throughput;
          const newQueue = Math.max(0, g.queueLength + adjustedArrivals - scanned);
          const newWait = Math.ceil(newQueue / (g.throughput || 1));

          let crowdPressure: Gate['crowdPressure'] = 'low';
          if (newQueue > 150) crowdPressure = 'critical';
          else if (newQueue > 80) crowdPressure = 'high';
          else if (newQueue > 40) crowdPressure = 'medium';

          // Random scanner health degradation
          const scannerHealthChange = Math.random() > 0.95 ? -Math.floor(Math.random() * 15) : 0;
          const newScannerHealth = Math.max(20, g.scannerHealth + scannerHealthChange);

          if (newScannerHealth < 60 && scannerHealthChange !== 0) {
            addSystemNotification(`CRITICAL DEGRADATION: ${g.name} scanner health at ${newScannerHealth}%`, 'warning');
          }

          return {
            ...g,
            queueLength: newQueue,
            waitTime: newWait,
            scannerHealth: newScannerHealth,
            crowdPressure
          };
        })
      );

      // 4. Update Parking lots
      setParkingZones((prevLots) =>
        prevLots.map((lot) => {
          if (isEmergency) {
            // Rapid evacuation outflow
            const leave = Math.floor(lot.occupied * 0.1);
            return {
              ...lot,
              occupied: Math.max(0, lot.occupied - leave),
              entryRate: 0,
              exitRate: 15,
              predictedFullTime: 999,
              status: 'normal'
            };
          }

          const fillRate = lot.entryRate;
          const newOccupied = Math.min(lot.capacity, lot.occupied + fillRate);
          const capacityLeft = lot.capacity - newOccupied;
          const predictedFull = fillRate > 0 ? Math.ceil(capacityLeft / fillRate) : 999;
          
          let status: ParkingZone['status'] = 'normal';
          if (newOccupied >= lot.capacity * 0.95) status = 'full';
          else if (newOccupied >= lot.capacity * 0.8) status = 'moderately-congested';

          return {
            ...lot,
            occupied: newOccupied,
            predictedFullTime: predictedFull,
            status
          };
        })
      );

      // 5. Update Sustainability metrics
      setSustainability((prev) => {
        const generation = Math.floor(Math.random() * 5) - 2;
        const wasteChange = isEmergency ? 100 : Math.floor(Math.random() * 20) + 10;
        return {
          ...prev,
          energyUsageKw: Math.max(1000, prev.energyUsageKw + generation * 10),
          waterUsageLiters: prev.waterUsageLiters + (isEmergency ? 1500 : 50),
          wasteGeneratedKg: prev.wasteGeneratedKg + wasteChange
        };
      });

      // 6. Random Maintenance degradation
      setMaintenanceItems((prev) =>
        prev.map((m) => {
          if (m.status === 'operational' && Math.random() > 0.98) {
            addSystemNotification(`DIAGNOSTIC WARNING: ${m.name} status degraded to 70%`, 'info');
            return { ...m, health: 70, status: 'degraded', predictedFailureDays: 2 };
          }
          return m;
        })
      );

    }, intervalMs);

    return () => clearInterval(interval);
  }, [stadiumState, gates, incidents, zones, parkingZones]);

  return (
    <StadiumContext.Provider
      value={{
        stadiumState,
        zones,
        gates,
        incidents,
        matches,
        parkingZones,
        staff,
        maintenanceItems,
        vipMovements,
        sustainability,
        cctvCameras,
        mockAiMode,
        simulationSpeed: stadiumState.simulationSpeed,
        setSimulationSpeed,
        toggleGateStatus,
        allocateStaffToGate,
        allocateStaffToZone,
        triggerEmergency,
        resolveEmergency,
        logIncident,
        respondToIncident,
        resolveIncident,
        generateAIAdvisory,
        updateSustainabilitySettings,
        setMockAiMode,
        triggerMaintenance,
        resolveMaintenance,
        addSystemNotification,
        notifications,
        clearNotifications,
        markNotificationsRead
      }}
    >
      {children}
    </StadiumContext.Provider>
  );
};

export const useStadium = () => {
  const context = useContext(StadiumContext);
  if (context === undefined) {
    throw new Error('useStadium must be used within a StadiumProvider');
  }
  return context;
};
