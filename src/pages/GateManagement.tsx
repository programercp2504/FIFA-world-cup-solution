import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { Gate } from '../data/stadiumData';
import { 
  LogIn, 
  Settings, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  Shield,
  Wrench,
  Volume2
} from 'lucide-react';
import { StatCard } from '../components/StatCard';

export const GateManagement: React.FC = () => {
  const { 
    gates, 
    toggleGateStatus, 
    allocateStaffToGate, 
    triggerMaintenance,
    addSystemNotification 
  } = useStadium();

  const [filterMode, setFilterMode] = useState<'all' | 'open' | 'closed' | 'congested'>('all');
  const [selectedGateId, setSelectedGateId] = useState<number | null>(null);

  const filteredGates = gates.filter((g) => {
    if (filterMode === 'open') return g.status === 'open';
    if (filterMode === 'closed') return g.status === 'closed';
    if (filterMode === 'congested') return g.queueLength > 80;
    return true;
  });

  const getPressureColor = (pressure: Gate['crowdPressure']) => {
    if (pressure === 'critical') return 'text-[#EF4444] bg-[#EF4444]/10';
    if (pressure === 'high') return 'text-[#F59E0B] bg-[#F59E0B]/10';
    if (pressure === 'medium') return 'text-yellow-400 bg-yellow-500/10';
    return 'text-[#22C55E] bg-[#22C55E]/10';
  };

  const handleReroute = (gateId: number) => {
    addSystemNotification(`AI ACTION: Gate ${gateId} traffic diverted to adjacent corridors.`, 'info');
  };

  const handleAnnouncement = (gateId: number) => {
    addSystemNotification(`AI PA broadcast queueing alert for Gate ${gateId}.`, 'info');
  };

  // Stats summaries
  const avgWait = Math.round(gates.filter(g => g.status === 'open').reduce((acc, curr) => acc + curr.waitTime, 0) / (gates.filter(g => g.status === 'open').length || 1));
  const scannerAvg = Math.round(gates.reduce((acc, curr) => acc + curr.scannerHealth, 0) / gates.length);
  const totalInflow = gates.reduce((acc, curr) => acc + curr.throughput, 0);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-100 font-sans">
          Access Gate & Turnstile Operations
        </h2>
        <p className="text-xs text-slate-400">
          Monitor ticket checkpoints 1 to 22. Deploy staff to alleviate queuing, clear scanner delays, and manage crowd pressures.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Average Wait Time"
          value={`${avgWait} Mins`}
          status={avgWait > 15 ? 'warning' : 'safe'}
          tooltipText="Estimated average queue time for incoming spectators inside active lines."
        />
        <StatCard
          title="Scanner Integrity"
          value={`${scannerAvg}%`}
          status={scannerAvg < 85 ? 'warning' : 'safe'}
          tooltipText="Average health of RFID barcode scanners across all turnstiles."
        />
        <StatCard
          title="Total Check-in Flow"
          value={`${totalInflow} Spectators / Min`}
          status="info"
          tooltipText="Aggregate number of spectators scanned inside per minute."
        />
      </div>

      {/* Control filters bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#1E293B]">
        <div className="flex flex-wrap gap-1">
          {['all', 'open', 'closed', 'congested'].map((mode) => (
            <button
              key={mode}
              onClick={() => setFilterMode(mode as any)}
              className={`px-3 py-1.5 text-[10px] font-bold font-mono uppercase tracking-wider rounded border transition ${
                filterMode === mode
                  ? 'bg-sky-500/10 border-sky-500/30 text-sky-400'
                  : 'bg-transparent border-[#1E293B] text-slate-400 hover:text-slate-100'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Gates Layout Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Gates List */}
        <div className="xl:col-span-2 space-y-3 max-h-[500px] overflow-y-auto pr-1">
          {filteredGates.map((gate) => (
            <div
              key={gate.id}
              onClick={() => setSelectedGateId(gate.id)}
              className={`bg-[#111F33]/80 border rounded-xl p-4 cursor-pointer transition ${
                selectedGateId === gate.id ? 'border-sky-500/80 bg-[#0B1728]/50' : 'border-[#1E293B] hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full ${gate.status === 'open' ? 'bg-[#22C55E]' : 'bg-[#EF4444]'}`}></span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 font-mono uppercase">{gate.name}</h4>
                    <span className="text-[10px] text-slate-500 font-mono">Turnstiles Status: {gate.status.toUpperCase()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono">
                  <div>
                    <span className="text-slate-500 text-[9px] block">Queue Lines</span>
                    <span className="text-slate-300 font-semibold">{gate.queueLength} people</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[9px] block">Check-in Wait</span>
                    <span className="text-slate-300 font-semibold">{gate.waitTime} mins</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[9px] block">Throughput</span>
                    <span className="text-slate-300 font-semibold">{gate.throughput}/min</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded font-bold uppercase text-[9px] ${getPressureColor(gate.crowdPressure)}`}>
                    {gate.crowdPressure}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Gate Control Inspector Panel */}
        <div className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-5 shadow-lg relative flex flex-col justify-between min-h-[300px]">
          {selectedGateId && gates.find(g => g.id === selectedGateId) ? (() => {
            const gate = gates.find(g => g.id === selectedGateId)!;
            return (
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-[#1E293B]">
                  <div>
                    <h3 className="text-sm font-bold text-slate-200 font-mono uppercase">{gate.name} Controls</h3>
                    <p className="text-[10px] text-slate-500 font-mono">Terminal diagnostics link</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded font-mono font-bold text-[9px] ${
                    gate.status === 'open' ? 'text-[#22C55E] bg-[#22C55E]/10' : 'text-[#EF4444] bg-[#EF4444]/10'
                  }`}>
                    {gate.status.toUpperCase()}
                  </span>
                </div>

                {/* Turnstile diagnostics info */}
                <div className="space-y-3 font-mono text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Scanner Health status:</span>
                    <span className={`font-bold ${
                      gate.scannerHealth > 85 ? 'text-[#22C55E]' : gate.scannerHealth > 60 ? 'text-[#F59E0B]' : 'text-[#EF4444]'
                    }`}>{gate.scannerHealth}%</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Assigned personnel stewards:</span>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => allocateStaffToGate(gate.id, -1)}
                        className="w-5 h-5 bg-slate-800 border border-slate-700 hover:text-slate-100 flex items-center justify-center rounded text-[10px]"
                      >
                        -
                      </button>
                      <span className="text-slate-200 font-bold">{gate.staffAllocated}</span>
                      <button 
                        onClick={() => allocateStaffToGate(gate.id, 1)}
                        className="w-5 h-5 bg-slate-800 border border-slate-700 hover:text-slate-100 flex items-center justify-center rounded text-[10px]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* AI Controller Assist */}
                <div className="bg-[#07111F] p-3 rounded-lg border border-sky-500/25">
                  <span className="text-[9px] font-bold text-sky-400 tracking-wider flex items-center gap-1.5 uppercase mb-1">
                    <Sparkles className="w-3.5 h-3.5" /> AI Operations Copilot suggestion
                  </span>
                  <p className="text-[11px] text-slate-300 leading-normal font-sans">
                    {gate.status === 'closed' 
                      ? 'AI recommends opening this gate to absorb adjacent queue congestions.'
                      : gate.queueLength > 100 
                      ? 'AI recommends allocating 2 more gate operators and rerouting traffic to Gate 8.'
                      : 'AI assesses checkpoint flow as optimal. No routing action required.'
                    }
                  </p>
                </div>

                {/* Action buttons */}
                <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-[#1E293B]/40">
                  <button
                    onClick={() => toggleGateStatus(gate.id)}
                    className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider bg-slate-800 border border-slate-700 hover:text-slate-100 rounded transition"
                  >
                    {gate.status === 'open' ? 'Close Gate' : 'Open Gate'}
                  </button>
                  <button
                    onClick={() => handleReroute(gate.id)}
                    className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider bg-sky-500/10 border border-sky-500/30 text-sky-400 rounded hover:bg-sky-500/20 transition"
                  >
                    <ArrowRight className="w-3 h-3 inline mr-1" /> Reroute Flow
                  </button>
                  <button
                    onClick={() => handleAnnouncement(gate.id)}
                    className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] rounded hover:bg-[#22C55E]/20 transition"
                  >
                    <Volume2 className="w-3 h-3 inline mr-1" /> Call PA
                  </button>
                  <button
                    onClick={() => triggerMaintenance('MNT-TRN-10')}
                    className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] rounded hover:bg-[#F59E0B]/20 transition"
                  >
                    <Wrench className="w-3 h-3 inline mr-1" /> Tech Assist
                  </button>
                </div>
              </div>
            );
          })() : (
            <div className="h-full flex items-center justify-center text-slate-500 font-mono text-xs text-center py-10">
              Select an access gate from the list to view turnstile controls
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
export default GateManagement;
