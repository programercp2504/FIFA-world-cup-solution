import { useState } from 'react';
import { Cpu, ShieldCheck, ServerCog } from 'lucide-react';
import { useStadium } from '../context/StadiumContext';

export default function SettingsPage() {
  const { mockAiMode, setMockAiMode, addSystemNotification } = useStadium();
  const [safetyThreshold, setSafetyThreshold] = useState(85);
  const [queueThreshold, setQueueThreshold] = useState(100);
  const backendConfigured = Boolean(import.meta.env.VITE_API_BASE_URL);

  const saveThresholds = () => {
    addSystemNotification(`Thresholds updated: risk ${safetyThreshold}%, queue ${queueThreshold}.`, 'info');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-100">Control Center Settings</h2>
        <p className="text-xs text-slate-400">Secure AI mode and operational alert thresholds.</p>
      </div>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className="rounded-xl border border-[#1E293B] bg-[#111F33]/80 p-5 xl:col-span-2">
          <div className="mb-4 flex items-center gap-2 border-b border-[#1E293B] pb-3">
            <ServerCog className="h-5 w-5 text-sky-400" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-200">AI service</h3>
          </div>
          <div className="rounded-lg border border-[#1E293B] bg-[#07111F] p-4 text-sm text-slate-300">
            <p className="font-semibold">Backend status: <span className={backendConfigured ? 'text-emerald-400' : 'text-amber-400'}>{backendConfigured ? 'Configured' : 'Offline fallback only'}</span></p>
            <p className="mt-2 text-xs text-slate-500">API secrets are never stored in the browser. Configure Gemini or Vertex AI only on the backend and expose its URL through <code>VITE_API_BASE_URL</code>.</p>
          </div>
          <label className="mt-4 flex items-center justify-between rounded-lg border border-[#1E293B] bg-[#07111F]/70 p-3">
            <span><strong className="block text-sm text-slate-300">Offline AI fallback</strong><small className="text-slate-500">Keep enabled for reliable demos without network access.</small></span>
            <input aria-label="Offline AI fallback" type="checkbox" checked={mockAiMode} onChange={(e) => setMockAiMode(e.target.checked)} className="h-4 w-4 accent-sky-500" />
          </label>
        </section>
        <section className="rounded-xl border border-[#1E293B] bg-[#111F33]/80 p-5">
          <div className="mb-4 flex items-center gap-2 border-b border-[#1E293B] pb-3"><Cpu className="h-5 w-5 text-sky-400" /><h3 className="text-sm font-bold uppercase tracking-widest text-slate-200">Thresholds</h3></div>
          <label className="mb-4 block text-xs text-slate-400">Safety risk: {safetyThreshold}%<input aria-label="Safety risk threshold" className="mt-2 w-full accent-sky-400" type="range" min="50" max="95" value={safetyThreshold} onChange={(e) => setSafetyThreshold(Number(e.target.value))} /></label>
          <label className="block text-xs text-slate-400">Gate queue: {queueThreshold}<input aria-label="Gate queue threshold" className="mt-2 w-full accent-sky-400" type="range" min="50" max="200" value={queueThreshold} onChange={(e) => setQueueThreshold(Number(e.target.value))} /></label>
          <button type="button" onClick={saveThresholds} className="mt-5 w-full rounded bg-sky-500 px-4 py-2 text-xs font-bold uppercase text-slate-950">Save thresholds</button>
          <p className="mt-4 flex gap-2 text-[10px] text-slate-500"><ShieldCheck className="h-4 w-4 shrink-0" />Changes affect simulation alerts only; physical actions require command authorization.</p>
        </section>
      </div>
    </div>
  );
}
