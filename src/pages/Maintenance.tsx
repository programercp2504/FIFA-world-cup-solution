import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { MaintenanceItem } from '../data/stadiumData';
import { StatCard } from '../components/StatCard';
import { Wrench, Sparkles, AlertTriangle, CheckCircle2, ShieldCheck, Power } from 'lucide-react';

export const Maintenance: React.FC = () => {
  const { 
    maintenanceItems, 
    triggerMaintenance, 
    resolveMaintenance, 
    addSystemNotification 
  } = useStadium();

  const [filterStatus, setFilterStatus] = useState<'all' | 'operational' | 'degraded' | 'offline'>('all');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const filteredItems = maintenanceItems.filter((m) => {
    if (filterStatus === 'all') return true;
    return m.status === filterStatus;
  });

  const getStatusColor = (status: MaintenanceItem['status']) => {
    if (status === 'offline') return 'text-[#EF4444] border-l-[#EF4444]';
    if (status === 'degraded') return 'text-[#F59E0B] border-l-[#F59E0B]';
    return 'text-[#22C55E] border-l-[#22C55E]';
  };

  const getPriorityBadge = (prio: string) => {
    if (prio === 'critical') return 'bg-red-500/10 text-[#EF4444] border border-red-500/30';
    if (prio === 'high') return 'bg-amber-500/10 text-[#F59E0B] border border-amber-500/30';
    return 'bg-blue-500/10 text-sky-400 border border-sky-500/30';
  };

  // Stats summaries
  const offlineCount = maintenanceItems.filter(m => m.status === 'offline').length;
  const degradedCount = maintenanceItems.filter(m => m.status === 'degraded').length;
  const avgHealth = Math.round(maintenanceItems.reduce((acc, curr) => acc + curr.health, 0) / maintenanceItems.length);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-100 font-sans">
          Stadium Infrastructure Diagnostics
        </h2>
        <p className="text-xs text-slate-400">
          Monitor ticket scanners, Wi-Fi nodes, floodlights, public announcement speakers, backup generators, and fire sensors.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Average Systems Health"
          value={`${avgHealth}%`}
          status={avgHealth < 85 ? 'warning' : 'safe'}
          tooltipText="Aggregate health score of all tracked physical devices."
        />
        <StatCard
          title="Offline Assets"
          value={`${offlineCount} Assets`}
          status={offlineCount > 0 ? 'critical' : 'safe'}
          tooltipText="Total facilities currently completely offline and requiring repair."
        />
        <StatCard
          title="Degraded Systems"
          value={`${degradedCount} Assets`}
          status={degradedCount > 0 ? 'warning' : 'safe'}
          tooltipText="Facilities operating under degraded capacity or sensor anomalies."
        />
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap gap-1 pb-4 border-b border-[#1E293B]">
        {['all', 'operational', 'degraded', 'offline'].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status as any)}
            className={`px-3 py-1.5 text-[10px] font-bold font-mono uppercase tracking-wider rounded border transition ${
              filterStatus === status
                ? 'bg-sky-500/10 border-sky-500/30 text-sky-400'
                : 'bg-transparent border-[#1E293B] text-slate-400 hover:text-slate-100'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Assets List */}
        <div className="xl:col-span-2 space-y-3 max-h-[500px] overflow-y-auto pr-1">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItemId(item.id)}
              className={`bg-[#111F33]/80 border rounded-xl p-4 cursor-pointer transition ${
                selectedItemId === item.id ? 'border-sky-500/80 bg-[#0B1728]/50' : 'border-[#1E293B] hover:border-slate-700'
              } ${getStatusColor(item.status)}`}
            >
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-slate-200">{item.name}</span>
                    <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded ${getPriorityBadge(item.priority)}`}>
                      {item.priority}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono block mt-1">ID: {item.id} | Location: {item.location}</span>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono">
                  <div>
                    <span className="text-slate-500 text-[9px] block">Health Integrity</span>
                    <span className="text-slate-300 font-semibold">{item.health}%</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[9px] block">Failure ETA</span>
                    <span className="text-slate-300 font-semibold">
                      {item.predictedFailureDays === 0 ? 'Urgent' : `${item.predictedFailureDays} days`}
                    </span>
                  </div>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                    item.status === 'offline' ? 'bg-red-500/10 text-[#EF4444]' : item.status === 'degraded' ? 'bg-[#F59E0B]/10 text-[#F59E0B]' : 'bg-[#22C55E]/10 text-[#22C55E]'
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Asset Controls */}
        <div className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-5 shadow-lg relative flex flex-col justify-between min-h-[300px]">
          {selectedItemId && maintenanceItems.find(m => m.id === selectedItemId) ? (() => {
            const item = maintenanceItems.find(m => m.id === selectedItemId)!;
            return (
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-[#1E293B]">
                  <div>
                    <h3 className="text-sm font-bold text-slate-200 font-mono uppercase">{item.name}</h3>
                    <p className="text-[10px] text-slate-500 font-mono">Asset telemetry link</p>
                  </div>
                </div>

                {/* Diagnostics Data */}
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between text-slate-400">
                    <span>Category:</span>
                    <span className="text-slate-200">{item.category}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Last Inspection:</span>
                    <span className="text-slate-200">{item.lastInspection}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Sensor Status:</span>
                    <span className={item.status === 'offline' ? 'text-[#EF4444]' : 'text-slate-200'}>
                      {item.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* AI Troubleshooting advisory */}
                <div className="bg-[#07111F] p-3 border border-sky-500/25 rounded-lg">
                  <span className="text-[9px] font-bold text-sky-400 tracking-wider flex items-center gap-1.5 uppercase mb-1 font-mono">
                    <Sparkles className="w-3.5 h-3.5" /> AI Diagnostic Advisory
                  </span>
                  <p className="text-[11px] text-slate-300 leading-normal font-sans">
                    {item.status === 'offline' 
                      ? 'CRITICAL outage: Turnstile handshake failed. Run remote cache sync or dispatch Maintenance Unit Echo for terminal replacement.'
                      : item.status === 'degraded'
                      ? 'Sensor health degraded. Recommend lens cleaning and firmware calibration at next shift window.'
                      : 'Asset operating within normal capacity limits. No maintenance required.'
                    }
                  </p>
                </div>

                {/* Action buttons */}
                <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-[#1E293B]/40">
                  <button
                    onClick={() => triggerMaintenance(item.id)}
                    className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] rounded hover:bg-[#F59E0B]/20 transition"
                  >
                    Run Diagnostics
                  </button>
                  <button
                    onClick={() => resolveMaintenance(item.id)}
                    className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] rounded hover:bg-[#22C55E]/20 transition"
                  >
                    Execute Repair
                  </button>
                </div>
              </div>
            );
          })() : (
            <div className="h-full flex items-center justify-center text-slate-500 font-mono text-xs text-center py-10">
              Select an infrastructure asset from the diagnostics list to view troubleshooting tools
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
export default Maintenance;
