import React from 'react';
import { useStadium } from '../context/StadiumContext';
import { VIPMovement } from '../data/stadiumData';
import { StatCard } from '../components/StatCard';
import { Bus, UserCheck, Clock, ShieldAlert, CheckCircle2, Lock } from 'lucide-react';

export const VIPMovementPage: React.FC = () => {
  const { vipMovements, addSystemNotification } = useStadium();

  const handleRouteOverride = (vipId: string) => {
    addSystemNotification(`VIP TRANSIT ROUTE OVERRIDE: VIP corridor cleared for ${vipId}. Adjacent highway signals set to priority flow.`, 'warning');
  };

  const getRouteColor = (status: VIPMovement['routeStatus']) => {
    if (status === 'clear') return 'text-[#22C55E] bg-[#22C55E]/10 border-[#22C55E]/20';
    if (status === 'congested') return 'text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/20';
    return 'text-[#EF4444] bg-[#EF4444]/10 border-[#EF4444]/20';
  };

  const getStatusBadge = (status: VIPMovement['status']) => {
    if (status === 'arrived') return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
    if (status === 'delayed') return 'bg-red-500/10 text-red-400 border border-red-500/20';
    return 'bg-sky-500/10 text-sky-400 border border-sky-500/20';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-100 font-sans">
          VIP & Team Logistics Dispatch
        </h2>
        <p className="text-xs text-slate-400">
          Track official team transits, match referees, FIFA Council delegates, and VIP dignitaries. Enable private route security override controls.
        </p>
      </div>

      {/* Transit timeline grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {vipMovements.map((vip) => (
          <div key={vip.id} className="bg-[#111F33]/85 border border-[#1E293B] rounded-xl p-5 shadow-lg flex flex-col justify-between font-mono text-xs">
            <div>
              {/* Header */}
              <div className="flex justify-between items-start pb-3 border-b border-[#1E293B] mb-4 flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <Bus className="w-4 h-4 text-sky-400" />
                  <span className="font-bold text-slate-200 uppercase">{vip.name}</span>
                </div>
                <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded ${getStatusBadge(vip.status)}`}>
                  {vip.status}
                </span>
              </div>

              {/* Parameters details */}
              <div className="space-y-2 text-slate-400">
                <div className="flex justify-between">
                  <span>Transport Category:</span>
                  <span className="text-slate-300 font-semibold">{vip.type}</span>
                </div>
                <div className="flex justify-between">
                  <span>Entrance checkpoint:</span>
                  <span className="text-slate-300">{vip.entrance}</span>
                </div>
                <div className="flex justify-between">
                  <span>Assigned Escort Detail:</span>
                  <span className="text-slate-300">{vip.escortTeam}</span>
                </div>
                <div className="flex justify-between">
                  <span>ETA timeline:</span>
                  <span className="text-slate-200 font-bold">{vip.eta}</span>
                </div>
                <div className="flex justify-between items-center pt-1 border-t border-[#1E293B]/40 mt-2">
                  <span>Logistics Route Status:</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getRouteColor(vip.routeStatus)}`}>
                    {vip.routeStatus}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions button */}
            {vip.status !== 'arrived' && (
              <div className="mt-4 pt-3 border-t border-[#1E293B]/40 flex justify-end gap-2">
                {vip.routeStatus === 'congested' && (
                  <span className="text-[10px] text-[#F59E0B] font-bold uppercase flex items-center gap-1.5 mr-auto">
                    <ShieldAlert className="w-3.5 h-3.5 animate-pulse" /> Delay Warning
                  </span>
                )}
                <button
                  onClick={() => handleRouteOverride(vip.id)}
                  className="px-3 py-1.5 bg-sky-500/10 border border-sky-500/30 text-sky-400 hover:bg-sky-500/25 rounded text-[10px] uppercase font-bold tracking-wider transition flex items-center gap-1"
                >
                  <Lock className="w-3 h-3" /> Clear Corridor
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
export default VIPMovementPage;
