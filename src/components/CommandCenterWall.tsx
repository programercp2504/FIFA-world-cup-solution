import React from 'react';
import { useStadium } from '../context/StadiumContext';
import { StadiumHealthScore } from './StadiumHealthScore';
import { StadiumMap } from './StadiumMap';
import { IncidentPanel } from './IncidentPanel';
import { Gate } from '../data/stadiumData';
import { 
  Tv, 
  Terminal, 
  Settings, 
  Sparkles,
  Shield,
  Activity,
  Maximize2
} from 'lucide-react';

interface CommandCenterWallProps {
  onClose: () => void;
}

export const CommandCenterWall: React.FC<CommandCenterWallProps> = ({ onClose }) => {
  const { 
    stadiumState, 
    gates, 
    parkingZones, 
    staff, 
    matches,
    incidents
  } = useStadium();

  const activeIncidents = incidents.filter(i => i.status !== 'resolved');
  const liveMatch = matches.find(m => m.status !== 'completed') || matches[0];

  return (
    <div className="fixed inset-0 w-screen h-screen bg-[#07111F] z-50 overflow-y-auto p-4 flex flex-col gap-4 font-mono select-none">
      
      {/* Top command status bar */}
      <div className="flex items-center justify-between pb-3 border-b border-[#1E293B] bg-[#0B1728] px-4 py-2 rounded-lg">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
            <span className="text-xs font-bold text-slate-100 uppercase tracking-widest">
              NASA METLIFE OPS COMMAND WALL
            </span>
          </div>
          <span className="text-[10px] text-[#38BDF8] border border-sky-500/20 px-2 py-0.5 rounded bg-sky-500/5">
            GRID ACTIVE - TOURNAMENT SCALE
          </span>
        </div>

        {/* Info panel */}
        <div className="flex items-center gap-4 text-[10px]">
          <span>SPEED: <strong className="text-sky-400">{stadiumState.simulationSpeed.toUpperCase()}</strong></span>
          <span>CAPACITY: <strong className="text-emerald-400">{stadiumState.spectatorsInside} / {stadiumState.capacity}</strong></span>
          
          <button
            onClick={onClose}
            className="flex items-center gap-1 text-slate-400 hover:text-slate-100 bg-[#111F33] px-3 py-1 rounded border border-[#1E293B] hover:border-slate-600 transition text-[10px] uppercase font-bold"
          >
            Exit Wall Mode
          </button>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 flex-1">
        
        {/* Left Column: Metrics & Incidents */}
        <div className="xl:col-span-1 flex flex-col gap-4">
          {/* Health widget */}
          <div className="bg-[#111F33] border border-[#1E293B] p-4 rounded-lg">
            <span className="text-[10px] text-slate-500 block uppercase font-bold mb-2">Venue Health Index</span>
            <div className="flex justify-between items-center mb-3">
              <span className="text-3xl font-extrabold text-slate-100">{stadiumState.healthScore}%</span>
              <Activity className="w-8 h-8 text-[#22C55E]" />
            </div>
            <div className="space-y-2 text-[10px] text-slate-400">
              <div className="flex justify-between">
                <span>Active Incidents:</span>
                <span className={activeIncidents.length > 0 ? 'text-[#EF4444]' : 'text-slate-300'}>
                  {activeIncidents.length}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Inflow pressure:</span>
                <span className="text-slate-300">MEDIUM</span>
              </div>
            </div>
          </div>

          {/* CCTV logs panel */}
          <div className="bg-[#111F33] border border-[#1E293B] p-4 rounded-lg flex-1 flex flex-col justify-between">
            <div>
              <span className="text-[10px] text-slate-500 block uppercase font-bold mb-3">Active Alerts Room</span>
              <div className="space-y-3 max-h-[300px] overflow-y-auto">
                {activeIncidents.length === 0 ? (
                  <p className="text-[10px] text-slate-600 text-center py-8">No warnings logged</p>
                ) : (
                  activeIncidents.map(inc => (
                    <div key={inc.id} className="p-2.5 bg-[#07111F] rounded border border-red-500/20 text-[10px]">
                      <div className="flex justify-between font-bold text-slate-300 mb-1">
                        <span className="text-red-400">{inc.category}</span>
                        <span>{inc.timestamp}</span>
                      </div>
                      <p className="text-slate-400 font-sans leading-normal">{inc.description}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Center: Live Digital Twin map */}
        <div className="xl:col-span-2 flex flex-col gap-4">
          <div className="bg-[#111F33] border border-[#1E293B] p-3 rounded-lg flex-1">
            <StadiumMap />
          </div>
        </div>

        {/* Right Column: Gate & Parking telemetry */}
        <div className="xl:col-span-1 flex flex-col gap-4">
          {/* Live Gates status list */}
          <div className="bg-[#111F33] border border-[#1E293B] p-4 rounded-lg flex-1">
            <span className="text-[10px] text-slate-500 block uppercase font-bold mb-3">Gates Entry Pressures</span>
            <div className="space-y-2 max-h-[320px] overflow-y-auto">
              {gates.slice(0, 10).map((gate) => (
                <div key={gate.id} className="flex justify-between items-center text-[10px] p-1.5 bg-[#07111F] rounded border border-[#1E293B]">
                  <span className="font-bold text-slate-300">{gate.name}</span>
                  <div className="flex items-center gap-3">
                    <span>Q: {gate.queueLength}</span>
                    <span>Wait: {gate.waitTime}m</span>
                    <span className={`w-2 h-2 rounded-full ${
                      gate.status === 'closed' ? 'bg-[#EF4444]' : gate.queueLength > 100 ? 'bg-[#F59E0B]' : 'bg-[#22C55E]'
                    }`}></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Parking occupancy details */}
          <div className="bg-[#111F33] border border-[#1E293B] p-4 rounded-lg">
            <span className="text-[10px] text-slate-500 block uppercase font-bold mb-3">Parking lots Slices</span>
            <div className="space-y-2">
              {parkingZones.slice(0, 4).map((lot) => {
                const occupancy = Math.round(lot.occupied / lot.capacity * 100);
                return (
                  <div key={lot.id} className="text-[10px] p-2 bg-[#07111F] border border-[#1E293B] rounded">
                    <div className="flex justify-between mb-1 text-slate-300">
                      <span>{lot.name}</span>
                      <span>{occupancy}%</span>
                    </div>
                    <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${occupancy > 90 ? 'bg-[#EF4444]' : 'bg-sky-400'}`}
                        style={{ width: `${occupancy}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
export default CommandCenterWall;
