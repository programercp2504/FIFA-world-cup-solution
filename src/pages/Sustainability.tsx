import React, { useState, useEffect } from 'react';
import { useStadium } from '../context/StadiumContext';
import { StatCard } from '../components/StatCard';
import { Leaf, Sparkles, Droplets, Trash2, ShieldCheck, Sun } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export const Sustainability: React.FC = () => {
  const { sustainability } = useStadium();
  const [aiTip, setAiTip] = useState('Generating environmental optimization recommendations...');
  const [loading, setLoading] = useState(false);

  const solarPct = Math.round((sustainability.solarContributionKw / sustainability.energyUsageKw) * 100);

  const chartData = [
    { name: 'Solar Arrays (Clean)', value: sustainability.solarContributionKw, color: '#22C55E' },
    { name: 'Main Power Grid', value: sustainability.energyUsageKw - sustainability.solarContributionKw, color: '#38BDF8' }
  ];

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setAiTip(
        `AI ENVIRONMENTAL DIRECTIVE [CARBON OFFSET ${sustainability.recyclingRatePct}%]:\n` +
        `1. Solar Array arrays are operating at peak efficiency (${solarPct}% of total stadium load).\n` +
        `2. HVAC Smart Optimization: Dynamic temperature scheduling based on spectator stands density stands to save 120kW energy in the next hour.\n` +
        `3. Concourse waste containers recycling sorting rate is high, reducing projected landfill footprint by 45%.`
      );
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [sustainability]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-100 font-sans">
          Environmental Sustainability Monitor
        </h2>
        <p className="text-xs text-slate-400">
          Monitor stadium solar contributions, water usage, recycling rates, and carbon emissions. Apply AI energy-saving directives.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Green Energy Share"
          value={`${solarPct}%`}
          changeText={`${sustainability.solarContributionKw} kW Solar`}
          status="safe"
          tooltipText="Percentage of current energy load met by stadium rooftop solar panel arrays."
        />
        <StatCard
          title="Recycling Sorter Rate"
          value={`${sustainability.recyclingRatePct}%`}
          status="safe"
          tooltipText="Ratio of waste sorted correctly into recycling streams at concessions plazas."
        />
        <StatCard
          title="Carbon Footprint Offset"
          value={`${sustainability.carbonEmissionsKg} Kg CO2`}
          status="safe"
          tooltipText="Stadium carbon emissions rate offset by solar and recycling initiatives."
        />
      </div>

      {/* Visual layouts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Energy breakdown Pie chart */}
        <div className="bg-[#111F33]/85 border border-[#1E293B] rounded-xl p-5 shadow-lg backdrop-blur-md xl:col-span-2 flex flex-col justify-between">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono mb-4 flex items-center gap-1.5">
            <Sun className="w-4 h-4 text-[#F59E0B]" /> Dynamic Stadium Energy Source Ratio
          </h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0B1728', borderColor: '#1E293B' }} />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: 10, fontFamily: 'monospace' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Recommendations panel */}
        <div className="bg-[#111F33]/85 border border-[#1E293B] rounded-xl p-5 shadow-lg flex flex-col justify-between">
          <div>
            <div className="pb-3 border-b border-[#1E293B] flex items-center gap-2 mb-4">
              <Sparkles className="w-4.5 h-4.5 text-sky-400" />
              <h4 className="text-xs font-bold text-slate-200 font-mono uppercase">AI Climate Advisor</h4>
            </div>

            <div className="bg-[#07111F] p-4 border border-sky-500/20 rounded-lg min-h-[140px] flex items-center justify-center">
              {loading ? (
                <div className="text-center text-xs text-sky-400 font-mono flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping"></span>
                  <span>Analyzing environmental telemetry...</span>
                </div>
              ) : (
                <p className="text-xs text-slate-300 font-mono whitespace-pre-wrap leading-relaxed">
                  {aiTip}
                </p>
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#1E293B]/40 text-[10px] text-slate-500 font-mono">
            Directives automatically sync with HVAC smart thermostats and LED canopy controls.
          </div>
        </div>

      </div>
    </div>
  );
};
export default Sustainability;
