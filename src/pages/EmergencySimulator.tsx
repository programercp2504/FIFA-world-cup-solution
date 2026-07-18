import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { StatCard } from '../components/StatCard';
import { Flame, ShieldAlert, Sparkles, RefreshCw, AlertOctagon, HelpCircle } from 'lucide-react';

export const EmergencySimulator: React.FC = () => {
  const { 
    stadiumState, 
    triggerEmergency, 
    resolveEmergency, 
    addSystemNotification 
  } = useStadium();

  const [simType, setSimType] = useState<'fire' | 'stampede' | 'threat' | 'weather'>('fire');
  const [drillRunning, setDrillRunning] = useState(false);
  const [aarReport, setAarReport] = useState<string | null>(null);

  const handleStartDrill = () => {
    setDrillRunning(true);
    setAarReport(null);
    triggerEmergency(simType);
  };

  const handleEndDrill = () => {
    resolveEmergency();
    setDrillRunning(false);
    
    // Generate simulated After-Action Report (AAR)
    setAarReport(
      `AFTER-ACTION OPERATIONAL REPORT (AAR-${simType.toUpperCase()}-2026):\n` +
      `- Drill Outcome: SUCCESSFUL clearance.\n` +
      `- Total Evacuated: ${stadiumState.spectatorsInside.toLocaleString()} spectators.\n` +
      `- Final Clearance Time: 12 minutes 45 seconds (Target was < 15m).\n` +
      `- Key Observations: Gate 9 turnstile redirection bottlenecks absorbed efficiently by Gate 8 release channels. Egress flow rates optimal in stands N & W.\n` +
      `- Recommendation: Add secondary directional lighting inside East Stand Upper B concourse.`
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-100 font-sans">
          Safety Evacuation Simulator
        </h2>
        <p className="text-xs text-slate-400">
          Run safety drill simulations. Trigger mock emergencies (fire, severe weather) to calibrate spectator egress flow, verify sensor arrays, and inspect AI evacuation routing.
        </p>
      </div>

      {/* Simulator Control Deck */}
      <div className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-5 shadow-lg backdrop-blur-md">
        <div className="flex items-center justify-between pb-3 border-b border-[#1E293B] mb-4">
          <span className="text-xs text-slate-300 font-mono font-bold uppercase tracking-widest flex items-center gap-1.5">
            <AlertOctagon className="w-4.5 h-4.5 text-[#EF4444]" /> Simulator Configuration Deck
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
          {/* Radio select */}
          <div className="space-y-3">
            <span className="text-slate-500 uppercase font-bold text-[9px] block">Select Drill Category</span>
            <div className="grid grid-cols-2 gap-2">
              {[
                { type: 'fire', label: 'Fire Sensor drill', icon: Flame },
                { type: 'stampede', label: 'Stampede Crowd drill', icon: ShieldAlert },
                { type: 'threat', label: 'Package Threat drill', icon: AlertOctagon },
                { type: 'weather', label: 'Lightning Storm drill', icon: AlertOctagon }
              ].map((item) => (
                <button
                  key={item.type}
                  onClick={() => setSimType(item.type as any)}
                  disabled={drillRunning}
                  className={`p-3 rounded border text-left flex flex-col justify-between transition ${
                    simType === item.type
                      ? 'bg-red-500/10 border-red-500/30 text-red-400 font-bold'
                      : 'bg-transparent border-[#1E293B] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <item.icon className="w-4 h-4 mb-2" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Drill controls */}
          <div className="flex flex-col justify-between p-3 bg-[#07111F]/70 border border-[#1E293B] rounded-lg">
            <div>
              <span className="text-slate-500 uppercase font-bold text-[9px] block">Active Drill State</span>
              <p className="text-[11px] text-slate-300 mt-2 font-sans leading-normal">
                {drillRunning 
                  ? `Drill running: Evacuating spectators. Evacuation sirens active. Stands map indicator is tracking egress speeds.`
                  : `No safety drills currently active. Select a scenario on the left and click Start Drill.`
                }
              </p>
            </div>

            <div className="flex gap-2 mt-4 pt-3 border-t border-[#1E293B]/40">
              <button
                onClick={handleStartDrill}
                disabled={drillRunning || stadiumState.emergencyState.active}
                className="flex-1 py-2 bg-red-600 hover:bg-red-500 text-slate-100 font-bold uppercase rounded text-[10px] tracking-wider transition active:scale-95 disabled:opacity-40"
              >
                Start Drill
              </button>
              <button
                onClick={handleEndDrill}
                disabled={!drillRunning}
                className="flex-1 py-2 bg-slate-800 border border-slate-700 hover:text-slate-100 text-slate-300 font-bold uppercase rounded text-[10px] tracking-wider transition active:scale-95 disabled:opacity-40"
              >
                Resolve Drill
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* After-Action Report AI widget */}
      <div className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-5 shadow-lg">
        <div className="flex items-center gap-2 pb-3 border-b border-[#1E293B] mb-4">
          <Sparkles className="w-4 h-4 text-sky-400" />
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-widest font-mono">
            GenAI After-Action Drill Report (AAR)
          </h3>
        </div>

        <div className="bg-[#07111F] p-4 border border-[#1E293B] rounded-lg min-h-[120px] flex items-center justify-center">
          {aarReport ? (
            <pre className="text-xs text-[#22C55E] font-mono leading-relaxed whitespace-pre-wrap font-semibold w-full">
              {aarReport}
            </pre>
          ) : (
            <div className="text-center py-6 flex flex-col items-center gap-2 text-slate-500 font-mono text-xs">
              <HelpCircle className="w-8 h-8 text-slate-600" />
              <span>No drill metrics compiled yet. Run and resolve a safety drill to generate report.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default EmergencySimulator;
