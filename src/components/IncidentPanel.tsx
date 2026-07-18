import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { Incident } from '../data/stadiumData';
import { 
  ShieldAlert, 
  Clock, 
  Video, 
  UserCheck, 
  Sparkles, 
  CheckCircle,
  HelpCircle
} from 'lucide-react';

export const IncidentPanel: React.FC = () => {
  const { 
    incidents, 
    respondToIncident, 
    resolveIncident, 
    generateAIAdvisory,
    stadiumState
  } = useStadium();

  const [filterSeverity, setFilterSeverity] = useState<'all' | 'low' | 'medium' | 'high' | 'critical'>('all');
  const [loadingAdvisory, setLoadingAdvisory] = useState<string | null>(null);
  const [selectedIncidentId, setSelectedIncidentId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'active' | 'resolved'>('active');

  const filteredIncidents = incidents.filter((inc) => {
    const matchesSeverity = filterSeverity === 'all' || inc.severity === filterSeverity;
    const matchesTab = activeTab === 'active' 
      ? inc.status === 'active' || inc.status === 'responding'
      : inc.status === 'resolved';
    return matchesSeverity && matchesTab;
  });

  const getSeverityBadge = (sev: string) => {
    switch (sev) {
      case 'critical':
        return 'bg-red-500/10 border border-red-500/30 text-[#EF4444]';
      case 'high':
        return 'bg-amber-500/10 border border-amber-500/30 text-[#F59E0B]';
      case 'medium':
        return 'bg-yellow-500/10 border border-yellow-500/30 text-yellow-400';
      case 'low':
      default:
        return 'bg-blue-500/10 border border-blue-500/30 text-sky-400';
    }
  };

  const handleAIAdvisory = async (id: string) => {
    setLoadingAdvisory(id);
    setSelectedIncidentId(id);
    await generateAIAdvisory(id);
    setLoadingAdvisory(null);
  };

  const handleDispatch = (id: string, category: string) => {
    let team = 'Security Unit Alpha';
    if (category === 'Medical Emergency') team = 'Medical Team Emergency';
    if (category === 'Scanner Malfunction') team = 'IT Maintenance Unit';
    respondToIncident(id, team);
  };

  const handleResolve = (id: string) => {
    resolveIncident(id, 'Incident resolved. Operations restored to normal capacity thresholds.');
  };

  return (
    <div className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-5 shadow-lg backdrop-blur-md flex flex-col xl:flex-row gap-6">
      
      {/* List Section */}
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#1E293B]">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#EF4444]" />
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-widest font-mono">
              Live Incident Operations Room
            </h3>
          </div>

          {/* Tab Selection */}
          <div className="flex gap-2 bg-[#07111F] p-1 rounded-lg border border-[#1E293B]">
            <button
              onClick={() => setActiveTab('active')}
              className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider font-mono rounded ${
                activeTab === 'active' ? 'bg-[#111F33] text-slate-100' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              Active ({incidents.filter(i => i.status !== 'resolved').length})
            </button>
            <button
              onClick={() => setActiveTab('resolved')}
              className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider font-mono rounded ${
                activeTab === 'resolved' ? 'bg-[#111F33] text-slate-100' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              Resolved ({incidents.filter(i => i.status === 'resolved').length})
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 mt-4 text-xs font-mono">
          <span className="text-slate-500">Filter Severity:</span>
          {['all', 'low', 'medium', 'high', 'critical'].map((sev) => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev as any)}
              className={`px-2.5 py-0.5 rounded border uppercase text-[9px] font-bold tracking-wider transition ${
                filterSeverity === sev
                  ? 'bg-red-500/10 border-red-500/30 text-red-400'
                  : 'bg-[#07111F] border-[#1E293B] text-slate-400 hover:text-slate-100'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>

        {/* Incidents Stack */}
        <div className="mt-4 space-y-3 max-h-[380px] overflow-y-auto pr-1">
          {filteredIncidents.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500 font-mono">
              No active incidents under current filters. MetLife secure.
            </div>
          ) : (
            filteredIncidents.map((inc) => (
              <div
                key={inc.id}
                onClick={() => setSelectedIncidentId(inc.id)}
                className={`bg-[#07111F]/70 border rounded-lg p-4 cursor-pointer transition-all hover:border-slate-600 ${
                  selectedIncidentId === inc.id ? 'border-sky-500/70 bg-[#0B1728]/50 shadow-md shadow-sky-500/5' : 'border-[#1E293B]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded ${getSeverityBadge(inc.severity)}`}>
                        {inc.severity}
                      </span>
                      <span className="text-xs font-bold text-slate-200">{inc.category}</span>
                      <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {inc.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-2 font-mono">{inc.location}</p>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed font-sans">{inc.description}</p>
                  </div>
                  <div className="text-[10px] font-mono text-slate-500 text-right">
                    <span>ID: {inc.id}</span>
                  </div>
                </div>

                {/* Info and action button grid */}
                <div className="mt-3 pt-3 border-t border-[#1E293B]/40 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex gap-4 text-[10px] font-mono text-slate-400">
                    <span className="flex items-center gap-1">
                      <Video className="w-3.5 h-3.5 text-slate-500" /> {inc.cctvRef}
                    </span>
                    <span className="flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5 text-slate-500" /> Status: 
                      <strong className={
                        inc.status === 'responding' ? 'text-sky-400' : inc.status === 'resolved' ? 'text-[#22C55E]' : 'text-[#EF4444]'
                      }>{inc.status.toUpperCase()}</strong>
                    </span>
                  </div>

                  {inc.status !== 'resolved' && (
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAIAdvisory(inc.id);
                        }}
                        disabled={loadingAdvisory === inc.id}
                        className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider bg-sky-500/10 border border-sky-500/30 text-sky-400 rounded hover:bg-sky-500/20 active:scale-95 transition"
                      >
                        {loadingAdvisory === inc.id ? 'Loading...' : 'AI Advice'}
                      </button>
                      {inc.status === 'active' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDispatch(inc.id, inc.category);
                          }}
                          className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] rounded hover:bg-[#22C55E]/20 active:scale-95 transition"
                        >
                          Dispatch Team
                        </button>
                      )}
                      {inc.status === 'responding' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleResolve(inc.id);
                          }}
                          className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 rounded hover:bg-indigo-500/20 active:scale-95 transition"
                        >
                          Resolve
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Advisory Inspector Drawer Panel */}
      <div className="w-full xl:w-80 bg-[#07111F]/80 border border-[#1E293B] rounded-lg p-4 flex flex-col justify-between">
        {selectedIncidentId && incidents.find(i => i.id === selectedIncidentId) ? (() => {
          const activeInc = incidents.find(i => i.id === selectedIncidentId)!;
          return (
            <div>
              <div className="pb-3 border-b border-[#1E293B] flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-200 font-mono uppercase">AI Command Advisory</h4>
                  <p className="text-[10px] text-slate-500 font-mono">Telemetry link: {activeInc.id}</p>
                </div>
                <Sparkles className="w-4 h-4 text-sky-400" />
              </div>

              <div className="mt-4 bg-[#111F33] border border-sky-500/25 rounded-lg p-3">
                {activeInc.aiAdvisory ? (
                  <p className="text-xs text-slate-200 leading-relaxed font-mono whitespace-pre-wrap">
                    {activeInc.aiAdvisory}
                  </p>
                ) : (
                  <div className="text-center py-6 flex flex-col items-center gap-2">
                    <HelpCircle className="w-8 h-8 text-slate-600" />
                    <span className="text-[10px] text-slate-500 font-mono">No AI Advisor recommendations loaded</span>
                    <button
                      onClick={() => handleAIAdvisory(activeInc.id)}
                      className="mt-2 px-3 py-1 bg-sky-500/15 border border-sky-500/30 text-sky-400 rounded text-[10px] font-bold tracking-wider font-mono hover:bg-sky-500/25 transition"
                    >
                      Request AI Assist
                    </button>
                  </div>
                )}
              </div>

              {activeInc.resolutionReport && (
                <div className="mt-4 p-3 bg-[#22C55E]/5 border border-[#22C55E]/20 rounded-lg">
                  <span className="text-[9px] font-bold text-[#22C55E] uppercase tracking-wider font-mono block mb-1">
                    ✓ Resolution Report
                  </span>
                  <p className="text-[10px] text-slate-300 font-mono">
                    {activeInc.resolutionReport}
                  </p>
                </div>
              )}
            </div>
          );
        })() : (
          <div className="h-full flex items-center justify-center text-slate-500 font-mono text-xs text-center py-10">
            Select an incident from the operations room log to view AI recommendations
          </div>
        )}
      </div>
    </div>
  );
};
export default IncidentPanel;
