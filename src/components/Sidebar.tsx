import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Calendar,
  Users,
  Map,
  LogIn,
  Shield,
  SquareParking,
  UserCheck,
  Wrench,
  Flame,
  BarChart3,
  Leaf,
  Settings,
  Activity
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const navItems = [
    { path: '/', label: 'Overview', icon: LayoutDashboard },
    { path: '/matches', label: 'Matches', icon: Calendar },
    { path: '/crowd-control', label: 'Crowd Control', icon: Users },
    { path: '/digital-twin', label: 'Digital Twin', icon: Map },
    { path: '/gates', label: 'Gate Operations', icon: LogIn },
    { path: '/security', label: 'Security', icon: Shield },
    { path: '/parking', label: 'Parking', icon: SquareParking },
    { path: '/staff', label: 'Staff', icon: UserCheck },
    { path: '/maintenance', label: 'Maintenance', icon: Wrench },
    { path: '/emergency-simulator', label: 'Emergency Simulator', icon: Flame },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/sustainability', label: 'Sustainability', icon: Leaf },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside
      className={`fixed md:sticky top-0 left-0 h-screen z-40 flex flex-col transition-transform duration-300 ease-in-out bg-[#0B1728] border-r border-[#1E293B] ${
        isOpen ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0 md:w-20'
      }`}
      style={{
        boxShadow: '10px 0 30px rgba(0, 0, 0, 0.3)',
        flexShrink: 0
      }}
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-[#1E293B]">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E]">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <span className={`text-sm font-bold tracking-wider text-slate-100 uppercase transition-opacity duration-200 whitespace-nowrap ${
            isOpen ? 'opacity-100' : 'opacity-0 md:hidden'
          }`}>
            FIFA 2026 Ops
          </span>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 rounded-md text-slate-400 hover:text-slate-100 hover:bg-slate-800 md:block hidden"
        >
          <span className="text-xs font-mono">{isOpen ? '◄' : '►'}</span>
        </button>
      </div>

      {/* Nav Link Items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-3 py-3 rounded-lg text-sm font-medium tracking-wide transition-all duration-150 ${
                isActive
                  ? 'bg-sky-500/10 border border-sky-500/30 text-sky-400 font-semibold'
                  : 'text-slate-400 hover:bg-[#111F33] hover:text-slate-100 border border-transparent'
              }`
            }
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            <span className={`transition-opacity duration-200 whitespace-nowrap ${
              isOpen ? 'opacity-100' : 'opacity-0 md:hidden'
            }`}>
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-[#1E293B] bg-[#07111F]/50">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center font-bold text-xs text-[#38BDF8]">
            HQ
          </div>
          <div className={`transition-opacity duration-200 overflow-hidden ${
            isOpen ? 'opacity-100' : 'opacity-0 md:hidden'
          }`}>
            <p className="text-xs font-semibold text-slate-200 truncate">MetLife Control</p>
            <p className="text-[10px] text-[#22C55E] flex items-center gap-1 font-mono uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] inline-block animate-ping"></span> Live
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
