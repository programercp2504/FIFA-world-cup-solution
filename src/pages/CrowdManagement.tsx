import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { CrowdHeatmap } from '../components/CrowdHeatmap';
import { CrowdChart } from '../components/CrowdChart';
import { MultilingualAnnouncement } from '../components/MultilingualAnnouncement';
import { StatCard } from '../components/StatCard';
import { Sparkles, AlertTriangle, Play, RefreshCw, Volume2 } from 'lucide-react';

export const CrowdManagement: React.FC = () => {
  const { stadiumState, triggerEmergency, addSystemNotification } = useStadium();
  const [loadingForecast, setLoadingForecast] = useState(false);
  const [forecastReport, setForecastReport] = useState<string | null>(null);

  const handleRunForecast = () => {
    setLoadingForecast(true);
    setForecastReport(null);
    setTimeout(() => {
      setForecastReport(
        `AI FORECAST [15M / 30M]:\n- East Stand Upper (ZN-E02) is predicted to reach 98% saturation by 14:50 (High Risk of Bottleneck).\n- Gate 9 and Gate 10 queue waiting times are forecasted to spike to 38 minutes as kickoff approaches.\n- Recommended mitigation: Dispatch 5 auxiliary volunteers to East Concourse restrooms and open adjacent Gate 8 entry lanes immediately.`
      );
      setLoadingForecast(false);
      addSystemNotification('AI Crowd Forecast generated for pre-match kickoff slot.', 'info');
    }, 9000); // WaitMsBeforeAsync or simulation duration
  };

  const getRiskColor = (score: number) => {
    if (score > 75) return 'text-[#EF4444] border-l-[#EF4444]';
    if (score > 40) return 'text-[#F59E0B] border-l-[#F59E0B]';
    return 'text-[#22C55E] border-l-[#22C55E]';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-100">Live Crowd & Safety Control Room</h2>
        <p className="text-xs text-slate-400">Heatmaps, entry flow rates, evacuation generators, and AI predictive risk indexes.</p>
      </div>

      {/* Top gauges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Risk meter */}
        <div className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-5 shadow-lg backdrop-blur-md flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono font-bold uppercase tracking-wider">
            <span>Stadium Risk Index</span>
            <AlertTriangle className="w-4 h-4 text-sky-400" />
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <h3 className={`text-3xl font-extrabold font-mono ${
              stadiumState.riskScore > 75 ? 'text-[#EF4444]' : stadiumState.riskScore > 40 ? 'text-[#F59E0B]' : 'text-[#22C55E]'
            }`}>
              {stadiumState.riskScore}%
            </h3>
            <span className="text-[10px] font-mono text-slate-500 uppercase">
              {stadiumState.riskScore > 75 ? 'CRITICAL' : stadiumState.riskScore > 40 ? 'HIGH WARNING' : 'NORMAL'}
            </span>
          </div>
          <div className="h-1.5 w-full bg-[#07111F] rounded-full overflow-hidden mt-3">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${
                stadiumState.riskScore > 75 ? 'bg-[#EF4444]' : stadiumState.riskScore > 40 ? 'bg-[#F59E0B]' : 'bg-[#22C55E]'
              }`}
              style={{ width: `${stadiumState.riskScore}%` }}
            ></div>
          </div>
        </div>

        {/* Prediction telemetry */}
        <div className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-5 shadow-lg backdrop-blur-md flex flex-col justify-between col-span-2">
          <div className="flex items-center justify-between pb-2 border-b border-[#1E293B]/40">
            <span className="text-xs text-slate-400 font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-sky-400" /> AI Flow & Congestion Prediction
            </span>
            <button
              onClick={handleRunForecast}
              disabled={loadingForecast}
              className="px-3 py-1 bg-sky-500/10 border border-sky-500/30 text-sky-400 hover:bg-sky-500/25 rounded text-[10px] font-bold font-mono uppercase tracking-wider transition"
            >
              {loadingForecast ? 'Running...' : 'Run Simulation'}
            </button>
          </div>

          <div className="mt-3 min-h-[50px] flex items-center justify-center">
            {loadingForecast && (
              <div className="flex items-center gap-2 text-sky-400 text-xs font-mono">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Running neural crowd density forecast nodes...</span>
              </div>
            )}
            {!loadingForecast && !forecastReport && (
              <span className="text-slate-500 font-mono text-xs italic">Click Run Simulation to load 15m/30m forecast analysis.</span>
            )}
            {!loadingForecast && forecastReport && (
              <p className="text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed">
                {forecastReport}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Heatmap Grid */}
      <CrowdHeatmap />

      {/* Graph telemetry layout */}
      <CrowdChart />

      {/* Multilingual Announcement writer */}
      <MultilingualAnnouncement />
    </div>
  );
};
export default CrowdManagement;
