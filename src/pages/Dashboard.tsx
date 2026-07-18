import React from 'react';
import { useStadium } from '../context/StadiumContext';
import { StatCard } from '../components/StatCard';
import { StadiumHealthScore } from '../components/StadiumHealthScore';
import { StadiumMap } from '../components/StadiumMap';
import { AIOperationsCommander } from '../components/AIOperationsCommander';
import { 
  Users, 
  LogIn, 
  ShieldAlert, 
  ShieldCheck, 
  SquareParking, 
  HeartPulse, 
  Flame 
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { stadiumState, gates, parkingZones, staff, incidents } = useStadium();

  const activeIncidents = incidents.filter(i => i.status !== 'resolved').length;
  const criticalIncidents = incidents.filter(i => i.severity === 'critical' && i.status !== 'resolved').length;
  const activeMedical = staff.find(s => s.role === 'Medical')?.onDuty || 8;
  const staffOnDuty = staff.reduce((acc, curr) => acc + curr.onDuty, 0);
  const openGates = gates.filter(g => g.status === 'open').length;
  const availableParking = parkingZones.reduce((acc, curr) => acc + (curr.capacity - curr.occupied), 0);

  const occupancyPct = Math.round((stadiumState.spectatorsInside / stadiumState.capacity) * 100);

  return (
    <div className="space-y-6">
      {/* Top Welcome Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-100">
            Operations Control Dashboard
          </h2>
          <p className="text-xs text-slate-400">
            Real-time telemetry and Generative AI command center for MetLife Stadium, FIFA World Cup 2026.
          </p>
        </div>
      </div>

      {/* Radial health breakdown gauge */}
      <StadiumHealthScore />

      {/* Metrics Row Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Spectators Inside"
          value={stadiumState.spectatorsInside}
          previousValue={stadiumState.spectatorsInside - 350}
          changeText={`${occupancyPct}% Occ`}
          trend="up"
          status={occupancyPct > 95 ? 'critical' : occupancyPct > 85 ? 'warning' : 'safe'}
          target="82,500 Max"
          tooltipText="Total scanned attendees currently checked in inside the ticket gates."
        />
        <StatCard
          title="Security Incidents"
          value={activeIncidents}
          changeText={criticalIncidents > 0 ? `${criticalIncidents} Critical` : undefined}
          trend={activeIncidents > 0 ? 'down' : 'neutral'}
          status={activeIncidents > 3 ? 'critical' : activeIncidents > 0 ? 'warning' : 'safe'}
          tooltipText="Unresolved security or medical events active in the control room log."
        />
        <StatCard
          title="Gate Entry Rate"
          value={`${openGates} / 22 Open`}
          target="20 Target"
          status={openGates < 15 ? 'warning' : 'safe'}
          tooltipText="Ratio of entry turnstiles open and actively processing spectator tickets."
        />
        <StatCard
          title="Available Parking"
          value={availableParking}
          status={availableParking < 1000 ? 'warning' : 'safe'}
          tooltipText="Aggregate parking slots remaining vacant across lots A to E."
        />
      </div>

      {/* Interactive Map Section */}
      <div className="space-y-3">
        <span className="text-[10px] font-mono text-slate-500 uppercase font-bold tracking-wider block">
          Venue Spatial Intelligence
        </span>
        <StadiumMap />
      </div>

      {/* AI Commander Directives */}
      <div className="space-y-3">
        <span className="text-[10px] font-mono text-slate-500 uppercase font-bold tracking-wider block">
          AI Decisions Directives Panel
        </span>
        <AIOperationsCommander />
      </div>
    </div>
  );
};
export default Dashboard;
