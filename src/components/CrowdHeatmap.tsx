import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { Flame, ShieldAlert, Sparkles, Filter } from 'lucide-react';

export const CrowdHeatmap: React.FC = () => {
  const { zones } = useStadium();
  const [filterType, setFilterType] = useState<'all' | 'stand' | 'vip' | 'concession'>('all');

  const filteredZones = zones.filter((z) => {
    if (filterType === 'all') return true;
    return z.type === filterType;
  });

  const getDensityBadge = (status: string) => {
    switch (status) {
      case 'critical':
        return 'bg-red-500/10 border border-red-500/30 text-[#EF4444]';
      case 'high':
        return 'bg-amber-500/10 border border-amber-500/30 text-[#F59E0B]';
      case 'moderate':
        return 'bg-yellow-500/10 border border-yellow-500/30 text-yellow-400';
      case 'normal':
      default:
        return 'bg-emerald-500/10 border border-emerald-500/30 text-[#22C55E]';
    }
  };

  const getProgressBarColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-[#EF4444]';
      case 'high': return 'bg-[#F59E0B]';
      case 'moderate': return 'bg-yellow-500';
      case 'normal':
      default:
        return 'bg-[#22C55E]';
    }
  };

  return (
    <div className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-5 shadow-lg relative backdrop-blur-md">
      {/* Title & Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#1E293B]">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-sky-400" />
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-widest font-mono">
            Crowd Density Heat Grid
          </h3>
        </div>
        
        {/* Toggle Filter Pills */}
        <div className="flex flex-wrap gap-1">
          {['all', 'stand', 'vip', 'concession'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type as any)}
              className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider font-mono rounded border transition ${
                filterType === type
                  ? 'bg-sky-500/10 border-sky-500/30 text-sky-400'
                  : 'bg-transparent border-[#1E293B] text-slate-400 hover:text-slate-100'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Sector Cells */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
        {filteredZones.map((zone) => {
          const fillRatio = Math.round((zone.crowdCount / zone.capacity) * 100);
          return (
            <div
              key={zone.id}
              className="bg-[#07111F]/70 border border-[#1E293B] rounded-lg p-3 hover:border-slate-700 transition relative flex flex-col justify-between"
            >
              <div>
                {/* Sector header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="overflow-hidden">
                    <h4 className="text-xs font-bold text-slate-200 truncate uppercase font-mono">{zone.name}</h4>
                    <span className="text-[9px] text-slate-500 font-mono">ID: {zone.id}</span>
                  </div>
                  <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded ${getDensityBadge(zone.status)}`}>
                    {zone.status}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="mt-3">
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-1">
                    <span>Occupancy</span>
                    <span className="font-bold text-slate-300">{fillRatio}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#111F33] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${getProgressBarColor(zone.status)}`}
                      style={{ width: `${Math.min(100, fillRatio)}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Footer risk/staff count */}
              <div className="flex justify-between items-center mt-3 pt-2 border-t border-[#1E293B]/40 text-[10px] font-mono text-slate-500">
                <span>Staff: <strong className="text-slate-300">{zone.assignedStaff}</strong></span>
                <span className="flex items-center gap-1">
                  Risk: 
                  <strong className={
                    zone.riskScore > 70 ? 'text-[#EF4444]' : zone.riskScore > 40 ? 'text-[#F59E0B]' : 'text-slate-300'
                  }>
                    {zone.riskScore}%
                  </strong>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default CrowdHeatmap;
