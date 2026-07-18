import React, { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  BarChart3,
  Car,
  ShieldAlert,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useStadium } from '../context/StadiumContext';
import { StatCard } from '../components/StatCard';

const crowdTrendData = [
  { time: '12:00', actual: 4200, predicted: 5000 },
  { time: '13:00', actual: 16800, predicted: 17500 },
  { time: '14:00', actual: 38600, predicted: 40200 },
  { time: '15:00', actual: 58400, predicted: 60300 },
  { time: '16:00', actual: 71284, predicted: 73000 },
  { time: '17:00', actual: 78100, predicted: 79500 },
  { time: '18:00', actual: 81100, predicted: 82000 },
];

const securityTrendData = [
  { hour: '12:00', incidents: 1, resolved: 1 },
  { hour: '13:00', incidents: 2, resolved: 1 },
  { hour: '14:00', incidents: 1, resolved: 1 },
  { hour: '15:00', incidents: 4, resolved: 2 },
  { hour: '16:00', incidents: 3, resolved: 2 },
  { hour: '17:00', incidents: 5, resolved: 4 },
  { hour: '18:00', incidents: 3, resolved: 1 },
];

const gateFlowData = [
  { gate: 'G7', throughput: 46, queue: 48 },
  { gate: 'G8', throughput: 52, queue: 39 },
  { gate: 'G9', throughput: 24, queue: 164 },
  { gate: 'G10', throughput: 21, queue: 188 },
  { gate: 'G11', throughput: 43, queue: 54 },
  { gate: 'G12', throughput: 49, queue: 34 },
];

const tooltipStyle = {
  backgroundColor: '#07111F',
  border: '1px solid #1E293B',
  borderRadius: '10px',
  color: '#E2E8F0',
  fontSize: '12px',
};

const chartCardClass =
  'bg-[#111F33]/85 border border-[#1E293B] rounded-xl p-5 shadow-lg backdrop-blur-md';

export const Analytics: React.FC = () => {
  const { stadiumState, parkingZones, incidents, gates } = useStadium();

  const parkingData = useMemo(
    () =>
      parkingZones.map((lot) => ({
        name: lot.name.replace('Parking ', '').replace('Lot ', 'Lot '),
        utilization: Math.round((lot.occupied / lot.capacity) * 100),
        available: lot.capacity - lot.occupied,
      })),
    [parkingZones],
  );

  const parkingPie = useMemo(() => {
    const capacity = parkingZones.reduce((total, lot) => total + lot.capacity, 0);
    const occupied = parkingZones.reduce((total, lot) => total + lot.occupied, 0);
    return [
      { name: 'Occupied', value: occupied },
      { name: 'Available', value: Math.max(0, capacity - occupied) },
    ];
  }, [parkingZones]);

  const activeIncidents = incidents.filter((incident) => incident.status !== 'resolved').length;
  const congestedGates = gates.filter((gate) => gate.queueLength >= 100).length;
  const occupancy = Math.round((stadiumState.spectatorsInside / stadiumState.capacity) * 100);

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-sky-400">
            <BarChart3 className="h-4 w-4" /> Tournament intelligence
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-100">
            Live Operations Analytics
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Crowd forecasting, security incidents, gate throughput and parking utilization in one command view.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
          <Activity className="h-3.5 w-3.5 animate-pulse" /> Live telemetry synchronized
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Current Occupancy" value={`${occupancy}%`} target={`${stadiumState.spectatorsInside.toLocaleString()} Inside`} status={occupancy > 92 ? 'warning' : 'safe'} />
        <StatCard title="Active Incidents" value={String(activeIncidents)} target="0 Target" status={activeIncidents > 3 ? 'warning' : 'safe'} />
        <StatCard title="Congested Gates" value={String(congestedGates)} target="Queue > 100" status={congestedGates > 0 ? 'warning' : 'safe'} />
        <StatCard title="AI Forecast Confidence" value="94.6%" target="Live Model" status="safe" />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className={chartCardClass}>
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-200">
                <Users className="h-4 w-4 text-sky-400" /> Crowd trend and prediction
              </h3>
              <p className="mt-1 text-[10px] text-slate-500">Actual entry count compared with AI forecast.</p>
            </div>
            <span className="rounded-md bg-sky-500/10 px-2 py-1 text-[10px] font-bold text-sky-400">+12.4K / HR</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={crowdTrendData} margin={{ top: 8, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="crowdFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#38BDF8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#1E293B" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="time" stroke="#64748B" fontSize={10} />
                <YAxis stroke="#64748B" fontSize={10} tickFormatter={(value) => `${Math.round(value / 1000)}k`} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Area type="monotone" dataKey="actual" name="Actual crowd" stroke="#38BDF8" strokeWidth={2.5} fill="url(#crowdFill)" />
                <Line type="monotone" dataKey="predicted" name="AI prediction" stroke="#A78BFA" strokeWidth={2} strokeDasharray="6 5" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className={chartCardClass}>
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-200">
                <ShieldAlert className="h-4 w-4 text-amber-400" /> Security incident activity
              </h3>
              <p className="mt-1 text-[10px] text-slate-500">Reported incidents versus incidents resolved per hour.</p>
            </div>
            <span className="rounded-md bg-amber-500/10 px-2 py-1 text-[10px] font-bold text-amber-400">Response 95 sec</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={securityTrendData} margin={{ top: 8, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid stroke="#1E293B" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="hour" stroke="#64748B" fontSize={10} />
                <YAxis stroke="#64748B" fontSize={10} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey="incidents" name="Reported" fill="#F59E0B" radius={[5, 5, 0, 0]} />
                <Bar dataKey="resolved" name="Resolved" fill="#22C55E" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className={chartCardClass}>
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-200">
                <Car className="h-4 w-4 text-emerald-400" /> Parking utilization
              </h3>
              <p className="mt-1 text-[10px] text-slate-500">Real-time occupancy percentage across every parking zone.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_180px]">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={parkingData} layout="vertical" margin={{ top: 8, right: 25, left: 20, bottom: 0 }}>
                  <CartesianGrid stroke="#1E293B" strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} stroke="#64748B" fontSize={10} tickFormatter={(value) => `${value}%`} />
                  <YAxis type="category" dataKey="name" stroke="#94A3B8" fontSize={10} width={72} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, 'Utilization']} />
                  <Bar dataKey="utilization" radius={[0, 5, 5, 0]}>
                    {parkingData.map((entry) => (
                      <Cell key={entry.name} fill={entry.utilization >= 90 ? '#EF4444' : entry.utilization >= 75 ? '#F59E0B' : '#22C55E'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="h-64 self-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={parkingPie} dataKey="value" nameKey="name" innerRadius={48} outerRadius={72} paddingAngle={4}>
                    <Cell fill="#38BDF8" />
                    <Cell fill="#1E293B" />
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: 10 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className={chartCardClass}>
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-200">
                <TrendingUp className="h-4 w-4 text-violet-400" /> Gate throughput vs queue
              </h3>
              <p className="mt-1 text-[10px] text-slate-500">Identify underperforming gates before queues become critical.</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={gateFlowData} margin={{ top: 8, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid stroke="#1E293B" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="gate" stroke="#64748B" fontSize={10} />
                <YAxis stroke="#64748B" fontSize={10} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="throughput" name="People/min" stroke="#22C55E" strokeWidth={2.5} />
                <Line type="monotone" dataKey="queue" name="Queue length" stroke="#EF4444" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Analytics;
