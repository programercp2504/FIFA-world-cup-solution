import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { GeminiAssistant } from '../components/GeminiAssistant';
import { CommandCenterWall } from '../components/CommandCenterWall';
import { EmergencyAlert } from '../components/EmergencyAlert';
import { useStadium } from '../context/StadiumContext';
import { Play, Pause, FastForward, Settings } from 'lucide-react';

export const DashboardLayout: React.FC = () => {
  const { stadiumState, setSimulationSpeed } = useStadium();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [isWallMode, setIsWallMode] = useState(false);

  if (isWallMode) {
    return <CommandCenterWall onClose={() => setIsWallMode(false)} />;
  }

  return (
    <div className="flex h-screen w-screen bg-[#07111F] text-slate-100 overflow-hidden relative">
      {/* Sidebar Navigation */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Main Panel Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        
        {/* Persistent Top Header Controls */}
        <Header
          isCopilotOpen={isCopilotOpen}
          onToggleCopilot={() => setIsCopilotOpen(!isCopilotOpen)}
          isWallMode={isWallMode}
          onToggleWallMode={() => setIsWallMode(!isWallMode)}
        />

        {/* Global Emergency banner warning */}
        <div className="px-6 overflow-y-auto flex-1 flex flex-col justify-between">
          <div>
            <EmergencyAlert />
            
            {/* View Outlet Page content */}
            <main className="py-6 min-h-[calc(100vh-120px)]">
              <Outlet />
            </main>
          </div>

          {/* Bottom Persistent Simulation Control Bar */}
          <footer className="h-10 border-t border-[#1E293B] bg-[#0B1728]/80 flex items-center justify-between px-6 z-20 flex-shrink-0 select-none text-[10px] font-mono text-slate-500">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-ping"></span>
              <span>SYSTEM SIMULATOR CONSOLE:</span>
              <strong className="text-slate-300 font-bold uppercase">{stadiumState.simulationSpeed}</strong>
            </div>

            {/* Simulation speed select tray */}
            <div className="flex items-center gap-1.5 bg-[#07111F] border border-[#1E293B] rounded p-0.5">
              <button
                onClick={() => setSimulationSpeed('paused')}
                className={`px-2 py-0.5 rounded transition ${
                  stadiumState.simulationSpeed === 'paused'
                    ? 'bg-[#EF4444]/20 border border-red-500/20 text-[#EF4444]'
                    : 'hover:text-slate-200'
                }`}
                title="Pause Simulator"
              >
                <Pause className="w-3 h-3" />
              </button>
              <button
                onClick={() => setSimulationSpeed('1x')}
                className={`px-2 py-0.5 rounded transition ${
                  stadiumState.simulationSpeed === '1x'
                    ? 'bg-sky-500/20 border border-sky-500/20 text-sky-400 font-bold'
                    : 'hover:text-slate-200'
                }`}
              >
                1x
              </button>
              <button
                onClick={() => setSimulationSpeed('2x')}
                className={`px-2 py-0.5 rounded transition ${
                  stadiumState.simulationSpeed === '2x'
                    ? 'bg-sky-500/20 border border-sky-500/20 text-sky-400 font-bold'
                    : 'hover:text-slate-200'
                }`}
              >
                2x
              </button>
              <button
                onClick={() => setSimulationSpeed('5x')}
                className={`px-2 py-0.5 rounded transition ${
                  stadiumState.simulationSpeed === '5x'
                    ? 'bg-sky-500/20 border border-sky-500/20 text-sky-400 font-bold'
                    : 'hover:text-slate-200'
                }`}
              >
                5x
              </button>
            </div>

            <div className="hidden sm:block">
              <span>MetLife Arena Twin v1.0.0</span>
            </div>
          </footer>
        </div>
      </div>

      {/* Floating Operations Copilot Drawer */}
      <GeminiAssistant isOpen={isCopilotOpen} onClose={() => setIsCopilotOpen(false)} />
    </div>
  );
};
export default DashboardLayout;
