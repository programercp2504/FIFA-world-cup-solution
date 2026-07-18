import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { Sparkles, CheckCircle2, ShieldAlert, ArrowRight, UserCheck } from 'lucide-react';

interface Directive {
  id: string;
  title: string;
  category: 'gate' | 'staff' | 'parking' | 'emergency';
  priority: 'low' | 'medium' | 'high' | 'critical';
  reason: string;
  impact: string;
  risk: string;
  requiredApproval: boolean;
  estimatedResult: string;
  actionText: string;
  actionPayload: () => void;
}

export const AIOperationsCommander: React.FC = () => {
  const { 
    stadiumState, 
    toggleGateStatus, 
    allocateStaffToGate,
    allocateStaffToZone,
    triggerEmergency,
    addSystemNotification
  } = useStadium();

  const [executingId, setExecutingId] = useState<string | null>(null);
  const [approvedList, setApprovedList] = useState<string[]>([]);

  // List of AI-generated directives
  const directives: Directive[] = [
    {
      id: 'DIR-001',
      title: 'Deploy Volunteer Corridor at Gate 9 Plaza',
      category: 'staff',
      priority: 'high',
      reason: 'Crowd density ratio at Gate 9 ticket checks exceeds safe queue limits (wait time > 25m).',
      impact: 'Will decrease local congestion and optimize ticket queuing lines.',
      risk: 'Diverts volunteers from South Sector concessions plaza.',
      requiredApproval: false,
      estimatedResult: 'Queue wait times reduced by 35% in 8 minutes.',
      actionText: 'Deploy Staff',
      actionPayload: () => {
        allocateStaffToGate(9, 4);
        allocateStaffToZone('ZN-CON1', 'Volunteer', -4);
      }
    },
    {
      id: 'DIR-002',
      title: 'Redirect Parking flow to Lot D',
      category: 'parking',
      priority: 'medium',
      reason: 'Parking Lot C occupancy has reached 95% capacity limits. Entrance gridlock developing.',
      impact: 'Reroutes incoming spectator vehicles to under-utilized Lot D (65% occupied).',
      risk: 'Slightly longer walking path (5 mins additional) for spectators entering South Gate.',
      requiredApproval: false,
      estimatedResult: 'Prevents Lot C gridlock and balances parking lot saturation.',
      actionText: 'Redirect Traffic',
      actionPayload: () => {
        addSystemNotification('AI Traffic rerouting signal broadcasted to MetLife highway warning boards.', 'info');
      }
    },
    {
      id: 'DIR-003',
      title: 'Activate Bypass Turnstile Gate 14',
      category: 'gate',
      priority: 'high',
      reason: 'Crowd pressure building on East Lower Stands. Auxiliary entry rate insufficient.',
      impact: 'Opens adjacent Gate 14 bypass channels to distribute pre-match rush.',
      risk: 'Requires allocating 2 gate operators from reserve staff pool.',
      requiredApproval: true,
      estimatedResult: 'Reduces Gate 10 check-in bottleneck by 400 entries per minute.',
      actionText: 'Open Gate 14',
      actionPayload: () => {
        toggleGateStatus(14);
        allocateStaffToGate(14, 2);
      }
    },
    {
      id: 'DIR-004',
      title: 'Initialize Evacuation Protocol - Sector East',
      category: 'emergency',
      priority: 'critical',
      reason: 'Fire safety sensor threshold exceeded at Concourse Section East.',
      impact: 'Triggers emergency evacuation alarms and exits routes routing for East Upper stands.',
      risk: 'Halts match operations. High probability of spectator panic.',
      requiredApproval: true,
      estimatedResult: 'Safely exits 11,400 spectators from threat zone in under 5 minutes.',
      actionText: 'TRIGGER EMERGENCY EVAC',
      actionPayload: () => {
        triggerEmergency('fire');
      }
    }
  ];

  const handleExecute = (id: string, payload: () => void, requiresApproval: boolean) => {
    if (requiresApproval && !approvedList.includes(id)) {
      addSystemNotification('ACTION SHIELD: High-risk AI recommendation requires manual approval authorization first.', 'warning');
      return;
    }

    setExecutingId(id);
    setTimeout(() => {
      payload();
      addSystemNotification(`AI DIRECTIVE EXECUTION: ${directives.find(d => d.id === id)?.title} completed.`, 'info');
      setExecutingId(null);
    }, 1200);
  };

  const toggleApprove = (id: string) => {
    if (approvedList.includes(id)) {
      setApprovedList(prev => prev.filter(item => item !== id));
    } else {
      setApprovedList(prev => [...prev, id]);
      addSystemNotification(`Directives approval code signed for ${id}`, 'info');
    }
  };

  const getPriorityBadge = (prio: string) => {
    switch (prio) {
      case 'critical':
        return 'bg-red-500/10 border border-red-500/30 text-[#EF4444] animate-pulse';
      case 'high':
        return 'bg-amber-500/10 border border-amber-500/30 text-[#F59E0B]';
      case 'medium':
        return 'bg-yellow-500/10 border border-yellow-500/30 text-yellow-400';
      case 'low':
      default:
        return 'bg-blue-500/10 border border-blue-500/30 text-sky-400';
    }
  };

  return (
    <div className="bg-[#111F33]/85 border border-[#1E293B] rounded-xl p-5 shadow-lg relative backdrop-blur-md">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#1E293B]">
        <Sparkles className="w-4 h-4 text-sky-400 animate-spin" style={{ animationDuration: '6s' }} />
        <h3 className="text-sm font-bold text-slate-200 uppercase tracking-widest font-mono">
          AI Operations Commander Dashboard
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {directives.map((dir) => {
          const isApproved = approvedList.includes(dir.id);
          const isExecuting = executingId === dir.id;
          
          return (
            <div
              key={dir.id}
              className={`bg-[#07111F]/70 border rounded-lg p-4 flex flex-col justify-between transition-all hover:border-slate-700 ${
                dir.priority === 'critical' ? 'border-red-500/20' : 'border-[#1E293B]'
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded ${getPriorityBadge(dir.priority)}`}>
                      {dir.priority}
                    </span>
                    <h4 className="text-xs font-bold text-slate-200 mt-2 font-mono">{dir.title}</h4>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">{dir.id}</span>
                </div>

                {/* Directives breakdown info */}
                <div className="mt-3 space-y-2 text-[11px] leading-relaxed">
                  <p className="text-slate-300">
                    <strong className="text-slate-500 font-mono uppercase text-[9px] block">Trigger reason</strong>
                    {dir.reason}
                  </p>
                  <p className="text-slate-400">
                    <strong className="text-slate-500 font-mono uppercase text-[9px] block">Projected Impact</strong>
                    {dir.impact}
                  </p>
                  <div className="grid grid-cols-2 gap-3 pt-1 border-t border-[#1E293B]/40 text-[10px] font-mono text-slate-500">
                    <div>
                      <span className="block uppercase text-[8px]">Est outcome</span>
                      <span className="text-emerald-400 font-medium">{dir.estimatedResult}</span>
                    </div>
                    <div>
                      <span className="block uppercase text-[8px]">Safety Risk</span>
                      <span className="text-red-400 font-medium truncate block">{dir.risk}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons panel */}
              <div className="mt-4 pt-3 border-t border-[#1E293B]/40 flex items-center justify-between gap-3 flex-wrap">
                {dir.requiredApproval ? (
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isApproved}
                      onChange={() => toggleApprove(dir.id)}
                      className="rounded bg-[#111F33] border-[#1E293B] text-sky-500 focus:ring-sky-500 w-3.5 h-3.5"
                    />
                    <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">
                      Supervisor Sign-off
                    </span>
                  </label>
                ) : (
                  <span className="text-[9px] text-[#22C55E] bg-[#22C55E]/10 border border-[#22C55E]/20 px-2 py-0.5 rounded font-mono font-bold uppercase">
                    Auto-Signed
                  </span>
                )}

                <button
                  onClick={() => handleExecute(dir.id, dir.actionPayload, dir.requiredApproval)}
                  disabled={isExecuting || (dir.requiredApproval && !isApproved)}
                  className={`px-3 py-1.5 rounded font-mono font-bold text-xs uppercase tracking-wider transition ${
                    isExecuting
                      ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                      : dir.priority === 'critical'
                      ? 'bg-[#EF4444] text-slate-100 hover:bg-red-500 active:scale-95'
                      : 'bg-sky-500/15 border border-sky-500/30 text-sky-400 hover:bg-sky-500/25 active:scale-95'
                  } ${
                    dir.requiredApproval && !isApproved ? 'opacity-40 cursor-not-allowed' : ''
                  }`}
                >
                  {isExecuting ? 'Executing...' : dir.actionText}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default AIOperationsCommander;
