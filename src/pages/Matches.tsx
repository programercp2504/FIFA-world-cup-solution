import React from 'react';
import { useStadium } from '../context/StadiumContext';
import { Match, VIPMovement } from '../data/stadiumData';
import { Trophy, Calendar, Thermometer, Droplets, Wind, ShieldCheck, Clock, Bus } from 'lucide-react';

export const Matches: React.FC = () => {
  const { matches, vipMovements, stadiumState } = useStadium();

  const getStatusBadge = (status: Match['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-slate-800 text-slate-400 border-slate-700';
      case 'first-half':
      case 'second-half':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 animate-pulse';
      case 'half-time':
        return 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/30';
      case 'scheduled':
      default:
        return 'bg-sky-500/10 text-sky-400 border-sky-500/30';
    }
  };

  const getRouteStatusColor = (route: VIPMovement['routeStatus']) => {
    if (route === 'clear') return 'text-[#22C55E] bg-[#22C55E]/10';
    if (route === 'congested') return 'text-[#F59E0B] bg-[#F59E0B]/10';
    return 'text-[#EF4444] bg-[#EF4444]/10';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-100">Tournament Match Management</h2>
        <p className="text-xs text-slate-400">Match fixture logs, referee details, pitch conditions, and official delegation transits.</p>
      </div>

      {/* Climate Conditions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-4 backdrop-blur-md font-mono text-xs">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-sky-500/10 border border-sky-500/30 text-sky-400 rounded-lg">
            <Thermometer className="w-5 h-5" />
          </div>
          <div>
            <span className="text-slate-500 block uppercase font-bold text-[10px]">Pitch Temperature</span>
            <span className="text-slate-200 font-bold">{stadiumState.weather.temp}°C | Ambient Air</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] rounded-lg">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <span className="text-slate-500 block uppercase font-bold text-[10px]">Grass Turf Moisture</span>
            <span className="text-slate-200 font-bold">{stadiumState.weather.humidity}% | Automatic irrigation</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#F59E0B] rounded-lg">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <span className="text-slate-500 block uppercase font-bold text-[10px]">Wind Velocity</span>
            <span className="text-slate-200 font-bold">{stadiumState.weather.windSpeed} km/h | Northwest</span>
          </div>
        </div>
      </div>

      {/* Match Fixture Cards */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {matches.map((match) => (
          <div key={match.id} className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-5 shadow-lg relative flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#1E293B]">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <Trophy className="w-4 h-4 text-sky-400" />
                  <span className="text-slate-400 font-bold">{match.id}</span>
                </div>
                <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${getStatusBadge(match.status)}`}>
                  {match.status}
                </span>
              </div>

              {/* Match Teams and Score */}
              <div className="flex items-center justify-center gap-8 py-6">
                <div className="flex flex-col items-center gap-1.5 w-24">
                  <span className="text-3xl">{match.teamA.flag}</span>
                  <span className="text-sm font-bold text-slate-100 font-mono text-center">{match.teamA.name}</span>
                </div>
                <div className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-xl font-extrabold font-mono text-emerald-400">
                  {match.score.a} - {match.score.b}
                </div>
                <div className="flex flex-col items-center gap-1.5 w-24">
                  <span className="text-3xl">{match.teamB.flag}</span>
                  <span className="text-sm font-bold text-slate-100 font-mono text-center">{match.teamB.name}</span>
                </div>
              </div>

              {/* Match details table info */}
              <div className="space-y-2 border-t border-[#1E293B]/40 pt-4 text-xs font-mono">
                <div className="flex justify-between text-slate-400">
                  <span>Kickoff Time:</span>
                  <span className="text-slate-200">{match.kickoff}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Match Referee:</span>
                  <span className="text-slate-200">{match.referee}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>FIFA Officials:</span>
                  <span className="text-slate-300 truncate max-w-xs">{match.officials.join(', ')}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Expected Capacity:</span>
                  <span className="text-slate-200">{match.attendance.expected.toLocaleString()} spectators</span>
                </div>
              </div>
            </div>

            {/* Preparation status */}
            <div className="mt-4 pt-3 border-t border-[#1E293B]/40 flex justify-between items-center text-[10px] font-mono">
              <span className="text-slate-500">Preparation Check:</span>
              <span className={`uppercase font-bold ${
                match.preparationStatus === 'ready' ? 'text-[#22C55E]' : 'text-[#F59E0B]'
              }`}>{match.preparationStatus}</span>
            </div>
          </div>
        ))}
      </div>

      {/* VIP & Teams Transit Grid */}
      <div className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-5 shadow-lg">
        <div className="flex items-center gap-2 pb-3 border-b border-[#1E293B] mb-4">
          <Bus className="w-4 h-4 text-sky-400" />
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-widest font-mono">
            Official Delegations Security Escort logs
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {vipMovements.map((vip) => (
            <div key={vip.id} className="bg-[#07111F]/70 border border-[#1E293B] rounded-lg p-3 text-xs font-mono">
              <div className="flex justify-between font-bold text-slate-200 border-b border-[#1E293B]/40 pb-2 mb-2">
                <span className="truncate w-32">{vip.name}</span>
                <span className="text-sky-400">{vip.eta}</span>
              </div>
              <div className="space-y-1.5 text-[10px] text-slate-400">
                <div className="flex justify-between">
                  <span>Route:</span>
                  <span className={`px-1.5 rounded ${getRouteStatusColor(vip.routeStatus)}`}>
                    {vip.routeStatus.toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Gate Entrance:</span>
                  <span className="text-slate-300">{vip.entrance}</span>
                </div>
                <div className="flex justify-between">
                  <span>Escort Detail:</span>
                  <span className="text-slate-300">{vip.escortTeam}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Matches;
