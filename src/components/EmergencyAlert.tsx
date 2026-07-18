import React from 'react';
import { useStadium } from '../context/StadiumContext';
import { AlertOctagon, ShieldAlert, Navigation, Clock, ShieldCheck } from 'lucide-react';

export const EmergencyAlert: React.FC = () => {
  const { stadiumState, resolveEmergency, addSystemNotification } = useStadium();

  if (!stadiumState.emergencyState.active) return null;

  const { type, affectedZones, recommendedExits, estimatedEvacuationTime, protocolCode } = stadiumState.emergencyState;

  const handleEscalate = () => {
    addSystemNotification(`CRITICAL ESCALATION: Emergency protocol ${protocolCode} escalated to Municipal Fire & Rescue services.`, 'critical');
  };

  const handleAcknowledge = () => {
    addSystemNotification(`Emergency protocol ${protocolCode} acknowledged by Stadium Operations Commander.`, 'info');
  };

  return (
    <div 
      className="bg-red-950/90 border-2 border-[#EF4444] rounded-xl p-5 shadow-2xl relative overflow-hidden my-4"
      style={{
        animation: 'critical-pulse 3s infinite',
        backdropFilter: 'blur(10px)'
      }}
    >
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 z-10 relative">
        {/* Siren Alert Indicator */}
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#EF4444]/20 border border-[#EF4444]/40 text-[#EF4444] rounded-full animate-bounce">
            <AlertOctagon className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100 font-mono tracking-wider flex items-center gap-2">
              CRITICAL EMERGENCY ALARM ACTIVE
              <span className="text-xs bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/40 py-0.5 px-2 rounded-full animate-pulse uppercase">
                {type}
              </span>
            </h2>
            <p className="text-xs text-red-200 mt-1 font-sans">
              Stadium operations halted. All entry gates have transitioned to emergency evacuation exit conduits.
            </p>
          </div>
        </div>

        {/* Action Panel Buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleAcknowledge}
            className="px-3.5 py-1.5 bg-slate-900 border border-slate-700 text-slate-300 rounded font-semibold text-xs font-mono uppercase tracking-wider hover:bg-slate-800 transition"
          >
            Acknowledge
          </button>
          <button
            onClick={handleEscalate}
            className="px-3.5 py-1.5 bg-[#F59E0B]/20 border border-[#F59E0B]/40 text-[#F59E0B] rounded font-semibold text-xs font-mono uppercase tracking-wider hover:bg-[#F59E0B]/30 transition"
          >
            Escalate Command
          </button>
          <button
            onClick={resolveEmergency}
            className="px-3.5 py-1.5 bg-[#22C55E] border border-[#22C55E]/40 text-slate-900 rounded font-bold text-xs font-mono uppercase tracking-wider hover:bg-emerald-400 transition"
          >
            Resolve Alarm
          </button>
        </div>
      </div>

      {/* Evacuation Telemetry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-5 border-t border-red-500/20">
        <div className="bg-black/40 border border-red-500/20 rounded-lg p-3 flex gap-3 items-center">
          <ShieldAlert className="w-5 h-5 text-red-400 flex-shrink-0" />
          <div>
            <span className="text-[10px] text-red-300 font-mono block uppercase">Affected Sectors</span>
            <span className="text-xs font-mono font-bold text-slate-200">{affectedZones.join(', ')}</span>
          </div>
        </div>

        <div className="bg-black/40 border border-red-500/20 rounded-lg p-3 flex gap-3 items-center">
          <Navigation className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <div>
            <span className="text-[10px] text-emerald-300 font-mono block uppercase">Recommended Exits</span>
            <span className="text-xs font-mono font-bold text-slate-200">{recommendedExits.join(', ')}</span>
          </div>
        </div>

        <div className="bg-black/40 border border-red-500/20 rounded-lg p-3 flex gap-3 items-center">
          <Clock className="w-5 h-5 text-[#38BDF8] flex-shrink-0" />
          <div>
            <span className="text-[10px] text-sky-300 font-mono block uppercase">Evac Clearance ETA</span>
            <span className="text-xs font-mono font-bold text-slate-200">
              {estimatedEvacuationTime} mins ({stadiumState.spectatorsInside.toLocaleString()} remaining)
            </span>
          </div>
        </div>
      </div>

      {/* AI Emergency Protocol Guidance */}
      <div className="mt-4 p-3 bg-black/50 border border-red-500/30 rounded-lg">
        <span className="text-[9px] font-bold text-red-400 uppercase tracking-widest font-mono block mb-1">
          ✓ AI Emergency Protocol Broadcast (ID: {protocolCode})
        </span>
        <p className="text-xs text-red-200 leading-relaxed font-sans">
          Central speaker PA loops are activated in English, Spanish, and French. Digital signage maps inside affected corridors {affectedZones.join(', ')} have switched to green arrow evacuation lanes pointing to {recommendedExits.join(', ')}. Emergency gates are opened with physical release locks disengaged.
        </p>
      </div>
    </div>
  );
};
export default EmergencyAlert;
