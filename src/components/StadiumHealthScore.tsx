import React, { useState, useEffect } from 'react';
import { useStadium } from '../context/StadiumContext';
import { Shield, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';

export const StadiumHealthScore: React.FC = () => {
  const { stadiumState, incidents, gates, parkingZones } = useStadium();
  const [aiExplanation, setAiExplanation] = useState('Analyzing stadium conditions...');
  const [loading, setLoading] = useState(false);

  // Dynamic breakdown categories
  const activeIncidents = incidents.filter(i => i.status !== 'resolved');
  const closedGates = gates.filter(g => g.status === 'closed').length;
  const fullParking = parkingZones.filter(p => p.status === 'full').length;

  const safetyScore = stadiumState.emergencyState.active ? 20 : Math.max(40, 100 - activeIncidents.filter(i => i.category === 'Crowd Congestion').length * 20);
  const securityScore = Math.max(30, 100 - activeIncidents.length * 8);
  const parkingScore = Math.max(50, 100 - fullParking * 15);
  const gateScore = Math.max(40, 100 - closedGates * 12);
  const infrastructureScore = Math.max(60, 100 - activeIncidents.filter(i => i.category === 'Scanner Malfunction' || i.category === 'Power Failure').length * 25);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      let explanation = '';
      if (stadiumState.emergencyState.active) {
        explanation = `AI DIAGNOSTIC [CRITICAL RISK]: Stadium Health is severely degraded to ${stadiumState.healthScore}% due to an active ${stadiumState.emergencyState.type.toUpperCase()} evacuation. Stand gates have been re-calibrated as high-volume emergency exits. Evacuation route protocols (Code: ${stadiumState.emergencyState.protocolCode}) are actively streaming to spectators' mobile companion apps to avoid stampede hotspots in the affected zones: ${stadiumState.emergencyState.affectedZones.join(', ')}.`;
      } else {
        const issues = [];
        if (activeIncidents.length > 0) issues.push(`${activeIncidents.length} active incidents (specifically ${activeIncidents[0].category})`);
        if (closedGates > 0) issues.push(`${closedGates} closed access gates`);
        if (fullParking > 0) issues.push(`${fullParking} saturated parking lots`);

        if (issues.length > 0) {
          explanation = `AI DIAGNOSTIC [HEALTH ${stadiumState.healthScore}%]: Operations are currently stable but face moderate pressure from ${issues.join(', and ')}. Ticket scanner throughput at Gate 10 is degraded. Suggest redirecting spectator inflow from Sector East to adjacent Gate 12. Carbon footprint is stable at ${stadiumState.healthScore > 90 ? 'optimal' : 'marginal'} levels.`;
        } else {
          explanation = `AI DIAGNOSTIC [HEALTH 100% - OPTIMAL]: All systems reporting green. Incident logs are empty, and entry gates are operating under normal crowd pressure constraints. Solar array generating 480kW (34% carbon footprint offset). No operations bottleneck predicted for the next 30 minutes.`;
        }
      }
      setAiExplanation(explanation);
      setLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [stadiumState.healthScore, incidents, gates, parkingZones]);

  return (
    <div className="bg-[#111F33] border border-[#1E293B] rounded-xl p-5 shadow-lg relative overflow-hidden backdrop-blur-md">
      {/* Glow Effect */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#38BDF8]/5 rounded-full blur-2xl pointer-events-none"></div>

      <div className="flex flex-col lg:flex-row gap-6 items-center">
        {/* Radial Meter */}
        <div className="relative w-32 h-32 flex items-center justify-center flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Trail */}
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="transparent"
              stroke="#1E293B"
              strokeWidth="6"
            />
            {/* Value stroke */}
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="transparent"
              stroke={stadiumState.healthScore >= 90 ? '#22C55E' : stadiumState.healthScore >= 70 ? '#F59E0B' : '#EF4444'}
              strokeWidth="6"
              strokeDasharray="264"
              strokeDashoffset={264 - (264 * stadiumState.healthScore) / 100}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-3xl font-extrabold font-mono text-slate-100">{stadiumState.healthScore}</span>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Health</span>
          </div>
        </div>

        {/* Breakdown Breakdown */}
        <div className="flex-1 w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { label: 'Crowd Safety', value: safetyScore },
            { label: 'Security', value: securityScore },
            { label: 'Parking lot', value: parkingScore },
            { label: 'Gates & Entry', value: gateScore },
            { label: 'Infrastructure', value: infrastructureScore }
          ].map((item) => (
            <div key={item.label} className="bg-[#07111F]/60 border border-[#1E293B] rounded-lg p-2.5 flex flex-col justify-between">
              <span className="text-[10px] text-slate-400 font-mono font-medium truncate uppercase">{item.label}</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-sm font-bold font-mono text-slate-200">{item.value}/100</span>
                <span className={`w-1.5 h-1.5 rounded-full ${
                  item.value >= 90 ? 'bg-[#22C55E]' : item.value >= 70 ? 'bg-[#F59E0B]' : 'bg-[#EF4444]'
                }`}></span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Explanation Box */}
      <div className="mt-4 bg-[#07111F]/90 border border-sky-500/25 rounded-lg p-3 flex gap-3 items-start">
        <div className="flex-shrink-0 p-1 bg-sky-500/10 border border-sky-500/30 text-sky-400 rounded-md mt-0.5">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-0.5">
            <span className="text-[10px] text-sky-400 font-bold tracking-widest uppercase font-mono">Stadium Copilot Insight</span>
            {loading && (
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping"></span>
            )}
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium">
            {aiExplanation}
          </p>
        </div>
      </div>
    </div>
  );
};
export default StadiumHealthScore;
