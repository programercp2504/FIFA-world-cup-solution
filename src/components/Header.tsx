import React, { useState, useEffect } from 'react';
import { useStadium } from '../context/StadiumContext';
import { 
  Bell, 
  Tv, 
  Brain, 
  Activity, 
  Maximize2, 
  Minimize2, 
  CloudSun,
  Flame,
  AlertTriangle
} from 'lucide-react';

interface HeaderProps {
  onToggleCopilot: () => void;
  isCopilotOpen: boolean;
  onToggleWallMode: () => void;
  isWallMode: boolean;
}

export const Header: React.FC<HeaderProps> = ({ 
  onToggleCopilot, 
  isCopilotOpen, 
  onToggleWallMode, 
  isWallMode 
}) => {
  const { 
    stadiumState, 
    matches, 
    notifications, 
    markNotificationsRead, 
    clearNotifications 
  } = useStadium();
  const [time, setTime] = useState(new Date());
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const liveMatch = matches.find(m => m.status !== 'completed') || matches[0];
  const unreadNotifications = notifications.filter(n => !n.read).length;

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
    if (!showNotifications) {
      markNotificationsRead();
    }
  };

  const getHealthColor = (score: number) => {
    if (score >= 90) return 'text-[#22C55E] border-[#22C55E]/30 bg-[#22C55E]/5';
    if (score >= 70) return 'text-[#F59E0B] border-[#F59E0B]/30 bg-[#F59E0B]/5';
    return 'text-[#EF4444] border-[#EF4444]/30 bg-[#EF4444]/5';
  };

  return (
    <header className="h-16 border-b border-[#1E293B] bg-[#0B1728]/95 backdrop-blur-md flex items-center justify-between px-6 z-30 sticky top-0">
      {/* Title & Metadata */}
      <div className="flex items-center gap-6">
        <div>
          <h1 className="text-base font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
            MetLife Stadium NY NJ
            <span className="text-[10px] bg-sky-500/10 border border-sky-500/30 text-sky-400 font-mono py-0.5 px-1.5 rounded uppercase tracking-wider">
              Host Venue
            </span>
          </h1>
          <p className="text-xs text-slate-400 font-mono hidden sm:block">
            {time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} | {time.toLocaleTimeString()} (SIM: {stadiumState.simulationSpeed})
          </p>
        </div>
      </div>

      {/* Live Match Ticker */}
      {liveMatch && (
        <div className="hidden lg:flex items-center gap-4 bg-[#111F33]/80 border border-[#1E293B] px-4 py-1.5 rounded-lg text-sm">
          <span className="text-[10px] uppercase font-bold text-sky-400 font-mono flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping"></span> Live Match
          </span>
          <div className="flex items-center gap-2 font-semibold">
            <span>{liveMatch.teamA.flag} {liveMatch.teamA.code}</span>
            <span className="bg-slate-900 border border-slate-700 px-2 py-0.5 rounded font-mono text-emerald-400 text-xs">
              {liveMatch.score.a} - {liveMatch.score.b}
            </span>
            <span>{liveMatch.teamB.code} {liveMatch.teamB.flag}</span>
          </div>
          <span className="text-xs text-[#94A3B8] font-mono border-l border-slate-700 pl-3">
            {liveMatch.stage}
          </span>
        </div>
      )}

      {/* Action Tray */}
      <div className="flex items-center gap-3">
        {/* Weather Indicator */}
        <div className="hidden md:flex items-center gap-2 text-xs font-mono text-slate-400 bg-[#111F33]/40 border border-[#1E293B] px-3 py-1.5 rounded-lg">
          <CloudSun className="w-4 h-4 text-[#38BDF8]" />
          <span>{stadiumState.weather.temp}°C</span>
          <span className="text-slate-600">|</span>
          <span>{stadiumState.weather.condition}</span>
        </div>

        {/* Stadium Health Score Badge */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono ${getHealthColor(stadiumState.healthScore)}`}>
          <Activity className="w-4 h-4" />
          <span>HEALTH: {stadiumState.healthScore}%</span>
        </div>

        {/* Emergency Siren Indicator */}
        {stadiumState.emergencyState.active && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-[#EF4444] animate-pulse font-mono text-xs font-bold uppercase">
            <AlertTriangle className="w-4 h-4" />
            <span>EVAC IN PROGRESS</span>
          </div>
        )}

        {/* Notifications Icon & Menu */}
        <div className="relative">
          <button
            onClick={toggleNotifications}
            className={`p-2 rounded-lg border transition-all duration-150 relative ${
              showNotifications
                ? 'bg-slate-800 text-slate-100 border-slate-700'
                : 'bg-[#111F33]/80 text-slate-400 border-[#1E293B] hover:text-slate-100'
            }`}
          >
            <Bell className="w-4 h-4" />
            {unreadNotifications > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#EF4444] border border-[#07111F] text-slate-100 text-[10px] rounded-full flex items-center justify-center font-bold">
                {unreadNotifications}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-[#111F33] border border-[#1E293B] rounded-lg shadow-2xl z-50 flex flex-col max-h-96 overflow-hidden">
              <div className="p-3 border-b border-[#1E293B] bg-[#0B1728] flex justify-between items-center">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono">System Events</span>
                <div className="flex gap-2">
                  <button 
                    onClick={clearNotifications}
                    className="text-[10px] text-slate-400 hover:text-slate-200 hover:underline font-mono"
                  >
                    Clear All
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-[#1E293B]/50">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-500 font-mono">
                    No active events log
                  </div>
                ) : (
                  notifications.map((item) => (
                    <div key={item.id} className="p-3 hover:bg-[#1C2C45] transition-all">
                      <div className="flex items-start gap-2 justify-between">
                        <span className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded ${
                          item.type === 'critical' 
                            ? 'bg-red-500/10 border border-red-500/20 text-[#EF4444]' 
                            : item.type === 'warning' 
                            ? 'bg-amber-500/10 border border-amber-500/20 text-[#F59E0B]' 
                            : 'bg-blue-500/10 border border-blue-500/20 text-[#38BDF8]'
                        }`}>
                          {item.type}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">{item.timestamp}</span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1 font-sans">{item.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Command Center Mode Toggle */}
        <button
          onClick={onToggleWallMode}
          title="Toggle NASA Command Wall Mode"
          className={`p-2 rounded-lg border transition-all duration-150 ${
            isWallMode
              ? 'bg-sky-500/20 border-sky-500/50 text-sky-400'
              : 'bg-[#111F33]/80 text-slate-400 border-[#1E293B] hover:text-slate-100'
          }`}
        >
          {isWallMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>

        {/* Gemini Copilot Toggle */}
        <button
          onClick={onToggleCopilot}
          className={`px-3 py-1.5 rounded-lg border font-semibold flex items-center gap-2 text-xs transition-all duration-150 ${
            isCopilotOpen
              ? 'bg-[#38BDF8]/20 border-[#38BDF8]/50 text-[#38BDF8] shadow-lg shadow-sky-500/10'
              : 'bg-emerald-500/10 border-emerald-500/30 text-[#22C55E] hover:bg-emerald-500/20'
          }`}
        >
          <Brain className={`w-4 h-4 ${isCopilotOpen ? 'animate-pulse' : ''}`} />
          <span className="hidden sm:inline">AI Copilot</span>
        </button>
      </div>
    </header>
  );
};
