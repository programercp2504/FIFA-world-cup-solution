import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, DoorOpen, Info, Layers, Map, Radio, Users } from 'lucide-react';
import { Stadium3D } from '../components/Stadium3D';
import { StadiumMap } from '../components/StadiumMap';
import { useStadium } from '../context/StadiumContext';

export const DigitalTwin: React.FC = () => {
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const [selectedZoneId, setSelectedZoneId] = useState('ZN-E02');
  const { zones, gates } = useStadium();

  const selectedZone = zones.find((zone) => zone.id === selectedZoneId) ?? zones[0];
  const occupancy = Math.round((selectedZone.crowdCount / selectedZone.capacity) * 100);

  const relatedGates = useMemo(() => {
    const gateNumbers = selectedZone.exits
      .map((exit) => Number(exit.match(/\d+/)?.[0]))
      .filter((value) => Number.isFinite(value));
    const matches = gates.filter((gate) => gateNumbers.includes(gate.id));
    return matches.length ? matches : gates.slice(0, 4);
  }, [gates, selectedZone]);

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-sky-400">
            <Radio className="h-4 w-4 animate-pulse" /> Live GIS telemetry
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-100">Interactive Stadium Digital Twin</h2>
          <p className="mt-1 text-xs text-slate-400">
            Click any stadium sector to inspect occupancy, risk, exits and nearby gate status.
          </p>
        </div>

        <div className="flex gap-1 rounded-lg border border-[#1E293B] bg-[#0B1728] p-1 font-mono text-xs">
          <button
            type="button"
            onClick={() => setViewMode('2d')}
            className={`flex items-center gap-1.5 rounded px-3.5 py-2 font-bold uppercase transition ${
              viewMode === '2d'
                ? 'border border-sky-500/30 bg-sky-500/10 text-sky-400'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Map className="h-4 w-4" /> 2D Map
          </button>
          <button
            type="button"
            onClick={() => setViewMode('3d')}
            className={`flex items-center gap-1.5 rounded px-3.5 py-2 font-bold uppercase transition ${
              viewMode === '3d'
                ? 'border border-sky-500/30 bg-sky-500/10 text-sky-400'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="h-4 w-4" /> 3D Model
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border border-[#1E293B] bg-[#111F33]/80 p-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Selected sector</p>
          <p className="mt-2 truncate text-sm font-bold text-slate-100">{selectedZone.name}</p>
        </div>
        <div className="rounded-xl border border-[#1E293B] bg-[#111F33]/80 p-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Occupancy</p>
          <p className={`mt-2 text-2xl font-black ${occupancy >= 90 ? 'text-amber-400' : 'text-emerald-400'}`}>{occupancy}%</p>
        </div>
        <div className="rounded-xl border border-[#1E293B] bg-[#111F33]/80 p-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Spectators</p>
          <p className="mt-2 flex items-center gap-2 text-xl font-black text-slate-100"><Users className="h-5 w-5 text-sky-400" />{selectedZone.crowdCount.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-[#1E293B] bg-[#111F33]/80 p-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">AI risk index</p>
          <p className={`mt-2 text-2xl font-black ${selectedZone.riskScore >= 40 ? 'text-amber-400' : 'text-emerald-400'}`}>{selectedZone.riskScore}%</p>
        </div>
      </div>

      {viewMode === '2d' ? (
        <div className="animate-fadeIn">
          <StadiumMap selectedZoneId={selectedZoneId} onSelectZoneId={setSelectedZoneId} />
        </div>
      ) : (
        <div className="animate-fadeIn">
          <Stadium3D />
        </div>
      )}

      <section className="rounded-xl border border-[#1E293B] bg-[#111F33]/65 p-5">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-200">
              <DoorOpen className="h-4 w-4 text-sky-400" /> Nearby gate status
            </h3>
            <p className="mt-1 text-[10px] text-slate-500">Gate telemetry linked to {selectedZone.name}.</p>
          </div>
          <span className="text-[10px] font-mono text-slate-500">Primary exits: {selectedZone.exits.join(', ')}</span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          {relatedGates.map((gate) => {
            const congested = gate.queueLength >= 100;
            return (
              <div key={gate.id} className={`rounded-lg border p-4 ${congested ? 'border-amber-500/30 bg-amber-500/5' : 'border-[#1E293B] bg-[#07111F]/70'}`}>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-slate-100">{gate.name}</p>
                  {gate.status === 'open' ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <AlertTriangle className="h-4 w-4 text-red-400" />}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] font-mono">
                  <div><span className="block text-slate-500">STATUS</span><span className={gate.status === 'open' ? 'text-emerald-400' : 'text-red-400'}>{gate.status.toUpperCase()}</span></div>
                  <div><span className="block text-slate-500">QUEUE</span><span className={congested ? 'text-amber-400' : 'text-slate-200'}>{gate.queueLength}</span></div>
                  <div><span className="block text-slate-500">WAIT</span><span className="text-slate-200">{gate.waitTime} min</span></div>
                  <div><span className="block text-slate-500">FLOW</span><span className="text-sky-400">{gate.throughput}/min</span></div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="flex items-start gap-3 rounded-xl border border-[#1E293B] bg-[#111F33]/60 p-4 text-xs leading-normal text-slate-400">
        <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-sky-400" />
        <div>
          <span className="mb-1 block font-bold text-slate-200">Digital twin synchronization</span>
          Crowd cameras, turnstile scanners, staff positions and gate queues are mapped into one operational view. Select a sector and use the action controls to reroute flow or dispatch staff.
        </div>
      </div>
    </div>
  );
};

export default DigitalTwin;
