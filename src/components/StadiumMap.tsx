import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { 
  Users, 
  ShieldAlert, 
  Sparkles, 
  MapPin, 
  ArrowRight,
  Shield,
  Activity,
  HeartHandshake
} from 'lucide-react';

interface StadiumMapProps {
  onSelectZoneId?: (id: string) => void;
  selectedZoneId?: string;
}

export const StadiumMap: React.FC<StadiumMapProps> = ({ onSelectZoneId, selectedZoneId }) => {
  const { 
    zones, 
    allocateStaffToZone, 
    triggerEmergency, 
    stadiumState,
    logIncident 
  } = useStadium();

  const [activeZoneId, setActiveZoneId] = useState<string | null>(selectedZoneId || 'ZN-E02');
  const [aiActionReport, setAiActionReport] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const selectedZone = zones.find(z => z.id === activeZoneId) || zones[2];

  const handleZoneClick = (id: string) => {
    setActiveZoneId(id);
    setAiActionReport(null);
    if (onSelectZoneId) {
      onSelectZoneId(id);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical':
        return '#EF4444'; // Red
      case 'high':
        return '#F59E0B'; // Orange / Warning Amber
      case 'moderate':
        return '#eab308'; // Yellow
      case 'normal':
      default:
        return '#22C55E'; // Green
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'critical':
        return 'rgba(239, 68, 68, 0.1)';
      case 'high':
        return 'rgba(245, 158, 11, 0.1)';
      case 'moderate':
        return 'rgba(234, 179, 8, 0.1)';
      case 'normal':
      default:
        return 'rgba(34, 197, 94, 0.1)';
    }
  };

  const handleAIAction = (actionType: string) => {
    setLoadingAi(true);
    setAiActionReport(null);

    setTimeout(() => {
      let report = '';
      if (actionType === 'reroute') {
        report = `AI ACTION LOG [SUCCESS]: Rerouted 45% of inflow from ${selectedZone.name} towards ${selectedZone.exits[0]}. Mobile app directions refreshed. Volunteers redirected to exit stairs.`;
        // Move staff to help
        allocateStaffToZone(selectedZone.id, 'Volunteer', 5);
      } else if (actionType === 'dispatch') {
        report = `AI ACTION LOG [SUCCESS]: Dispatched 3 Security Responders to ${selectedZone.name}. Estimated arrival: 90 seconds. Target area coordinates sent to team tablets.`;
        allocateStaffToZone(selectedZone.id, 'Security', 3);
        logIncident({
          category: 'Unauthorized Access',
          location: selectedZone.name,
          severity: 'medium',
          description: `AI Dispatch initiated: Security reinforcements allocated to ${selectedZone.name} for crowd flow management.`,
          assignedTeam: 'Security Team Alpha'
        });
      } else if (actionType === 'medical') {
        report = `AI ACTION LOG [SUCCESS]: First Aid Mobile Unit dispatched to ${selectedZone.name}. Access route cleared via inner pitch corridor.`;
        allocateStaffToZone(selectedZone.id, 'Medical', 2);
      } else if (actionType === 'evacuate') {
        triggerEmergency('fire');
        report = `AI ACTION LOG [CRITICAL INITIALIZED]: Evacuation sirens triggered for ${selectedZone.name}. Public announcers activated.`;
      }
      setAiActionReport(report);
      setLoadingAi(false);
    }, 800);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 bg-[#111F33]/40 border border-[#1E293B] rounded-xl p-5 backdrop-blur-md">
      {/* SVG Interactive Digital Twin */}
      <div className="xl:col-span-2 flex flex-col justify-between bg-[#07111F]/80 border border-[#1E293B] rounded-lg p-4 min-h-[400px] relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8] animate-pulse"></span>
            <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-widest">
              Live 2D Digital Twin Layout
            </span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">
            Click on stadium sectors to inspect
          </span>
        </div>

        {/* Vector SVG Stadium */}
        <div className="flex-1 flex items-center justify-center p-2">
          <svg className="w-full max-w-[420px] aspect-square" viewBox="0 0 200 200">
            {/* Outer Pitch Border */}
            <rect x="15" y="15" width="170" height="170" rx="30" fill="transparent" stroke="#1E293B" strokeWidth="2" />
            
            {/* Inner Pitch Ground */}
            <rect x="65" y="65" width="70" height="70" rx="4" fill="#0c1e30" stroke="#1E293B" strokeWidth="2" />
            <line x1="100" y1="65" x2="100" y2="135" stroke="#1E293B" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="12" fill="transparent" stroke="#1E293B" strokeWidth="1.5" />

            {/* SECTORS (Stands) - Colored dynamically */}
            
            {/* North Stand Upper */}
            <path
              d="M 45,20 L 155,20 L 140,40 L 60,40 Z"
              fill={getStatusBgColor(zones.find(z => z.id === 'ZN-N02')?.status || 'normal')}
              stroke={activeZoneId === 'ZN-N02' ? '#38BDF8' : getStatusColor(zones.find(z => z.id === 'ZN-N02')?.status || 'normal')}
              strokeWidth={activeZoneId === 'ZN-N02' ? '3' : '1.5'}
              className="cursor-pointer transition-all duration-300 hover:opacity-80"
              onClick={() => handleZoneClick('ZN-N02')}
            />
            {/* North Stand Lower */}
            <path
              d="M 60,42 L 140,42 L 130,55 L 70,55 Z"
              fill={getStatusBgColor(zones.find(z => z.id === 'ZN-N01')?.status || 'normal')}
              stroke={activeZoneId === 'ZN-N01' ? '#38BDF8' : getStatusColor(zones.find(z => z.id === 'ZN-N01')?.status || 'normal')}
              strokeWidth={activeZoneId === 'ZN-N01' ? '3' : '1.5'}
              className="cursor-pointer transition-all duration-300 hover:opacity-80"
              onClick={() => handleZoneClick('ZN-N01')}
            />

            {/* East Stand Upper */}
            <path
              d="M 180,45 L 180,155 L 160,140 L 160,60 Z"
              fill={getStatusBgColor(zones.find(z => z.id === 'ZN-E02')?.status || 'normal')}
              stroke={activeZoneId === 'ZN-E02' ? '#38BDF8' : getStatusColor(zones.find(z => z.id === 'ZN-E02')?.status || 'normal')}
              strokeWidth={activeZoneId === 'ZN-E02' ? '3' : '1.5'}
              className="cursor-pointer transition-all duration-300 hover:opacity-80"
              onClick={() => handleZoneClick('ZN-E02')}
            />
            {/* East Stand Lower */}
            <path
              d="M 158,60 L 158,140 L 145,130 L 145,70 Z"
              fill={getStatusBgColor(zones.find(z => z.id === 'ZN-E01')?.status || 'normal')}
              stroke={activeZoneId === 'ZN-E01' ? '#38BDF8' : getStatusColor(zones.find(z => z.id === 'ZN-E01')?.status || 'normal')}
              strokeWidth={activeZoneId === 'ZN-E01' ? '3' : '1.5'}
              className="cursor-pointer transition-all duration-300 hover:opacity-80"
              onClick={() => handleZoneClick('ZN-E01')}
            />

            {/* South Stand Upper */}
            <path
              d="M 45,180 L 155,180 L 140,160 L 60,160 Z"
              fill={getStatusBgColor(zones.find(z => z.id === 'ZN-S02')?.status || 'normal')}
              stroke={activeZoneId === 'ZN-S02' ? '#38BDF8' : getStatusColor(zones.find(z => z.id === 'ZN-S02')?.status || 'normal')}
              strokeWidth={activeZoneId === 'ZN-S02' ? '3' : '1.5'}
              className="cursor-pointer transition-all duration-300 hover:opacity-80"
              onClick={() => handleZoneClick('ZN-S02')}
            />
            {/* South Stand Lower */}
            <path
              d="M 60,158 L 140,158 L 130,145 L 70,145 Z"
              fill={getStatusBgColor(zones.find(z => z.id === 'ZN-S01')?.status || 'normal')}
              stroke={activeZoneId === 'ZN-S01' ? '#38BDF8' : getStatusColor(zones.find(z => z.id === 'ZN-S01')?.status || 'normal')}
              strokeWidth={activeZoneId === 'ZN-S01' ? '3' : '1.5'}
              className="cursor-pointer transition-all duration-300 hover:opacity-80"
              onClick={() => handleZoneClick('ZN-S01')}
            />

            {/* West Stand Upper */}
            <path
              d="M 20,45 L 20,155 L 40,140 L 40,60 Z"
              fill={getStatusBgColor(zones.find(z => z.id === 'ZN-W02')?.status || 'normal')}
              stroke={activeZoneId === 'ZN-W02' ? '#38BDF8' : getStatusColor(zones.find(z => z.id === 'ZN-W02')?.status || 'normal')}
              strokeWidth={activeZoneId === 'ZN-W02' ? '3' : '1.5'}
              className="cursor-pointer transition-all duration-300 hover:opacity-80"
              onClick={() => handleZoneClick('ZN-W02')}
            />
            {/* West Stand Lower */}
            <path
              d="M 42,60 L 42,140 L 55,130 L 55,70 Z"
              fill={getStatusBgColor(zones.find(z => z.id === 'ZN-W01')?.status || 'normal')}
              stroke={activeZoneId === 'ZN-W01' ? '#38BDF8' : getStatusColor(zones.find(z => z.id === 'ZN-W01')?.status || 'normal')}
              strokeWidth={activeZoneId === 'ZN-W01' ? '3' : '1.5'}
              className="cursor-pointer transition-all duration-300 hover:opacity-80"
              onClick={() => handleZoneClick('ZN-W01')}
            />

            {/* VIP & Council Box North-West corner */}
            <rect
              x="25" y="25" width="18" height="18" rx="2"
              fill={getStatusBgColor(zones.find(z => z.id === 'ZN-VIP1')?.status || 'normal')}
              stroke={activeZoneId === 'ZN-VIP1' ? '#38BDF8' : getStatusColor(zones.find(z => z.id === 'ZN-VIP1')?.status || 'normal')}
              strokeWidth={activeZoneId === 'ZN-VIP1' ? '2.5' : '1'}
              className="cursor-pointer transition-all duration-300 hover:opacity-85"
              onClick={() => handleZoneClick('ZN-VIP1')}
            />

            {/* VIP Council Lounge South-East corner */}
            <rect
              x="157" y="157" width="18" height="18" rx="2"
              fill={getStatusBgColor(zones.find(z => z.id === 'ZN-VIP2')?.status || 'normal')}
              stroke={activeZoneId === 'ZN-VIP2' ? '#38BDF8' : getStatusColor(zones.find(z => z.id === 'ZN-VIP2')?.status || 'normal')}
              strokeWidth={activeZoneId === 'ZN-VIP2' ? '2.5' : '1'}
              className="cursor-pointer transition-all duration-300 hover:opacity-85"
              onClick={() => handleZoneClick('ZN-VIP2')}
            />

            {/* Labels overlay */}
            <text x="100" y="32" fill="#94A3B8" fontSize="6" fontWeight="bold" textAnchor="middle">NORTH STAND</text>
            <text x="170" y="100" fill="#94A3B8" fontSize="6" fontWeight="bold" textAnchor="middle" transform="rotate(90 170 100)">EAST STAND</text>
            <text x="100" y="173" fill="#94A3B8" fontSize="6" fontWeight="bold" textAnchor="middle">SOUTH STAND</text>
            <text x="30" y="100" fill="#94A3B8" fontSize="6" fontWeight="bold" textAnchor="middle" transform="rotate(-90 30 100)">WEST STAND</text>
          </svg>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-5 mt-4 pt-2 border-t border-[#1E293B]/40 text-[10px] font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]"></span>
            <span className="text-slate-400">Normal</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
            <span className="text-slate-400">Moderate</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span>
            <span className="text-slate-400">High Density</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]"></span>
            <span className="text-slate-400">Critical</span>
          </div>
        </div>
      </div>

      {/* Inspector Details & GenAI Commander Action Panel */}
      <div className="bg-[#07111F]/80 border border-[#1E293B] rounded-lg p-4 flex flex-col justify-between relative">
        {selectedZone ? (
          <>
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#1E293B]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-sky-400" />
                  <span className="text-sm font-bold text-slate-200 uppercase font-mono tracking-wide">
                    {selectedZone.name}
                  </span>
                </div>
                <span className="text-[10px] bg-slate-800 text-slate-400 font-mono px-2 py-0.5 rounded uppercase font-semibold">
                  {selectedZone.type}
                </span>
              </div>

              {/* Occupancy stats details */}
              <div className="space-y-3 mt-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-mono flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-slate-500" /> Capacity Limit
                  </span>
                  <span className="font-mono font-semibold text-slate-200">{selectedZone.capacity.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-mono flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-slate-500" /> Live Spectators
                  </span>
                  <span className="font-mono font-semibold text-slate-200">{selectedZone.crowdCount.toLocaleString()}</span>
                </div>

                {/* Progress bar */}
                <div>
                  <div className="flex justify-between text-[10px] font-mono mb-1">
                    <span className="text-slate-500">Density Ratio</span>
                    <span className="font-bold text-slate-300">
                      {Math.round((selectedZone.crowdCount / selectedZone.capacity) * 100)}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#111F33] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${(selectedZone.crowdCount / selectedZone.capacity) * 100}%`,
                        backgroundColor: getStatusColor(selectedZone.status)
                      }}
                    ></div>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs pt-2">
                  <span className="text-slate-400 font-mono flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-slate-500" /> AI Risk Index
                  </span>
                  <span className={`font-mono font-bold ${
                    selectedZone.riskScore > 75 ? 'text-[#EF4444]' : selectedZone.riskScore > 40 ? 'text-[#F59E0B]' : 'text-[#22C55E]'
                  }`}>
                    {selectedZone.riskScore}%
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-mono flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-slate-500" /> Assigned Personnel
                  </span>
                  <span className="font-mono font-semibold text-slate-200">{selectedZone.assignedStaff}</span>
                </div>

                <div className="flex justify-between items-start text-xs">
                  <span className="text-slate-400 font-mono flex items-center gap-1.5 flex-shrink-0 mt-0.5">
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" /> Primary Exits
                  </span>
                  <span className="font-mono text-slate-300 text-right">{selectedZone.exits.join(', ')}</span>
                </div>
              </div>
            </div>

            {/* AI Control Center Actions Box */}
            <div className="mt-6 pt-4 border-t border-[#1E293B]">
              <div className="flex items-center gap-1.5 mb-3">
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-bold text-sky-400 uppercase tracking-widest font-mono">
                  Stadium Copilot Commander
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleAIAction('reroute')}
                  disabled={loadingAi}
                  className="px-2.5 py-2 text-[10px] font-bold uppercase tracking-wider bg-sky-500/10 border border-sky-500/30 text-sky-400 rounded-lg hover:bg-sky-500/20 active:scale-95 transition-all text-center flex items-center justify-center gap-1"
                >
                  Reroute Flow
                </button>
                <button
                  onClick={() => handleAIAction('dispatch')}
                  disabled={loadingAi}
                  className="px-2.5 py-2 text-[10px] font-bold uppercase tracking-wider bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] rounded-lg hover:bg-[#22C55E]/20 active:scale-95 transition-all text-center flex items-center justify-center gap-1"
                >
                  <Shield className="w-3 h-3" /> Staff Guard
                </button>
                <button
                  onClick={() => handleAIAction('medical')}
                  disabled={loadingAi}
                  className="px-2.5 py-2 text-[10px] font-bold uppercase tracking-wider bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] rounded-lg hover:bg-[#F59E0B]/20 active:scale-95 transition-all text-center flex items-center justify-center gap-1"
                >
                  <HeartHandshake className="w-3 h-3" /> Medical Aid
                </button>
                <button
                  onClick={() => handleAIAction('evacuate')}
                  disabled={loadingAi || stadiumState.emergencyState.active}
                  className="px-2.5 py-2 text-[10px] font-bold uppercase tracking-wider bg-[#EF4444]/10 border border-[#EF4444]/30 text-[#EF4444] rounded-lg hover:bg-[#EF4444]/20 active:scale-95 transition-all text-center flex items-center justify-center gap-1"
                >
                  <ShieldAlert className="w-3 h-3" /> Trigger Evac
                </button>
              </div>

              {/* Action output message box */}
              {loadingAi && (
                <div className="mt-3 p-3 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping"></span>
                  <span className="text-[10px] text-sky-400 font-mono font-semibold uppercase tracking-wider">
                    Generating protocol...
                  </span>
                </div>
              )}

              {aiActionReport && !loadingAi && (
                <div className="mt-3 p-3 bg-slate-900 border border-slate-700 rounded-lg animate-fadeIn">
                  <p className="text-[11px] font-mono text-slate-300 leading-relaxed">
                    {aiActionReport}
                  </p>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-500 font-mono text-xs">
            Select a sector map zone to view metrics
          </div>
        )}
      </div>
    </div>
  );
};
export default StadiumMap;
