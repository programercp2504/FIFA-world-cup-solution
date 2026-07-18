import React from 'react';
import { useStadium } from '../context/StadiumContext';
import { VideoIntelligencePanel } from '../components/VideoIntelligencePanel';
import { IncidentPanel } from '../components/IncidentPanel';
import { ShieldAlert, AlertOctagon, Flame, CloudSun } from 'lucide-react';

export const Security: React.FC = () => {
  const { triggerEmergency, stadiumState, resolveEmergency } = useStadium();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-100 font-sans">
          Security Command Center
        </h2>
        <p className="text-xs text-slate-400">
          Monitor video analytics stream feeds, view telemetry overlays, coordinate response officers, and trigger manual evacuation sirens.
        </p>
      </div>

      {/* Manual Emergency Alarm Trigger panel */}
      <div className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-5 shadow-lg relative overflow-hidden">
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#1E293B]">
          <AlertOctagon className="w-4.5 h-4.5 text-[#EF4444] animate-pulse" />
          <span className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
            Emergency Siren Command Console
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => triggerEmergency('fire')}
            disabled={stadiumState.emergencyState.active}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#EF4444]/15 border border-[#EF4444]/30 hover:bg-[#EF4444]/35 text-[#EF4444] rounded-lg font-bold font-mono text-xs uppercase tracking-wider transition active:scale-95 disabled:opacity-40"
          >
            <Flame className="w-4 h-4" /> Trigger Fire Alarm
          </button>

          <button
            onClick={() => triggerEmergency('stampede')}
            disabled={stadiumState.emergencyState.active}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#F59E0B]/15 border border-[#F59E0B]/30 hover:bg-[#F59E0B]/35 text-[#F59E0B] rounded-lg font-bold font-mono text-xs uppercase tracking-wider transition active:scale-95 disabled:opacity-40"
          >
            <ShieldAlert className="w-4 h-4" /> Trigger Crowd Release
          </button>

          <button
            onClick={() => triggerEmergency('threat')}
            disabled={stadiumState.emergencyState.active}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-500/15 border border-indigo-500/30 hover:bg-indigo-500/35 text-indigo-400 rounded-lg font-bold font-mono text-xs uppercase tracking-wider transition active:scale-95 disabled:opacity-40"
          >
            <AlertOctagon className="w-4 h-4" /> Package Threat
          </button>

          {stadiumState.emergencyState.active && (
            <button
              onClick={resolveEmergency}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#22C55E] border border-[#22C55E]/40 text-slate-900 rounded-lg font-extrabold font-mono text-xs uppercase tracking-wider transition active:scale-95"
            >
              Resolve Evacuation
            </button>
          )}
        </div>
      </div>

      {/* Video feeds CCTV */}
      <div className="space-y-3">
        <span className="text-[10px] font-mono text-slate-500 uppercase font-bold tracking-wider block">
          AI CCTV Analytics stream
        </span>
        <VideoIntelligencePanel />
      </div>

      {/* Incidents room list */}
      <div className="space-y-3">
        <span className="text-[10px] font-mono text-slate-500 uppercase font-bold tracking-wider block">
          Control Room Dispatch Incident log
        </span>
        <IncidentPanel />
      </div>
    </div>
  );
};
export default Security;
