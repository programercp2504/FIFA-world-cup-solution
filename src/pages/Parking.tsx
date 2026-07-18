import React from 'react';
import { useStadium } from '../context/StadiumContext';
import { ParkingZone } from '../data/stadiumData';
import { StatCard } from '../components/StatCard';
import { SquareParking, Sparkles, Navigation, AlertTriangle, TrendingUp } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

export const Parking: React.FC = () => {
  const { parkingZones, addSystemNotification } = useStadium();

  const handleParkingReroute = (lotId: string) => {
    addSystemNotification(`AI PARKING ROUTING: Diverting inbound traffic from Lot ${lotId} to secondary access highways.`, 'info');
  };

  // Aggregates
  const totalSlots = parkingZones.reduce((acc, curr) => acc + curr.capacity, 0);
  const totalOccupied = parkingZones.reduce((acc, curr) => acc + curr.occupied, 0);
  const totalAvailable = totalSlots - totalOccupied;
  const globalOccupancy = Math.round((totalOccupied / totalSlots) * 100);

  const getStatusColor = (status: ParkingZone['status']) => {
    if (status === 'full') return 'text-[#EF4444] border-l-[#EF4444]';
    if (status === 'moderately-congested') return 'text-[#F59E0B] border-l-[#F59E0B]';
    return 'text-[#22C55E] border-l-[#22C55E]';
  };

  // Recharts payload formatting
  const chartData = parkingZones.map(lot => ({
    name: lot.name.replace(' (VIP & Delegates)', '').replace(' (Broadcast & Team Buses)', '').replace(' Public Sector', '').replace(' Access', ''),
    Occupied: lot.occupied,
    Capacity: lot.capacity - lot.occupied,
  }));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-100 font-sans">
          Parking & Traffic Logistics
        </h2>
        <p className="text-xs text-slate-400">
          Monitor parking Lot A to Lot E capacity. AI maps vehicle check-in inflow velocities to predict lot saturation bounds.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Total Parking Occupancy"
          value={`${totalOccupied} / ${totalSlots}`}
          changeText={`${globalOccupancy}% Saturated`}
          trend={globalOccupancy > 80 ? 'down' : 'neutral'}
          status={globalOccupancy > 90 ? 'critical' : globalOccupancy > 75 ? 'warning' : 'safe'}
          tooltipText="Percentage of total stadium parking slots currently occupied."
        />
        <StatCard
          title="Available Slots"
          value={totalAvailable}
          status={totalAvailable < 500 ? 'warning' : 'safe'}
          tooltipText="Vacancy headroom remaining for incoming spectator vehicles."
        />
        <StatCard
          title="Average Inflow Velocity"
          value={`${parkingZones.reduce((acc, curr) => acc + curr.entryRate, 0)} Cars/min`}
          status="info"
          tooltipText="Aggregate velocity of cars entering the check-in gates."
        />
      </div>

      {/* Recharts Bar graph */}
      <div className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-5 shadow-lg backdrop-blur-md">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono mb-4">
          Individual Parking Lot Saturation Graph
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="name" stroke="#64748B" fontSize={10} fontStyle="mono" />
              <YAxis stroke="#64748B" fontSize={10} fontStyle="mono" />
              <Tooltip
                contentStyle={{ backgroundColor: '#0B1728', borderColor: '#1E293B' }}
                labelClassName="font-mono text-slate-400 text-xs"
                itemStyle={{ color: '#F8FAFC', fontSize: 12 }}
              />
              <Bar dataKey="Occupied" stackId="a" fill="#38BDF8" />
              <Bar dataKey="Capacity" stackId="a" fill="#1E293B" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Lot Status Grid cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {parkingZones.map((lot) => {
          const occupancy = Math.round((lot.occupied / lot.capacity) * 100);
          return (
            <div
              key={lot.id}
              className={`bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-4 flex flex-col justify-between transition-all hover:border-slate-700 ${getStatusColor(lot.status)}`}
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 font-mono uppercase">{lot.name}</h4>
                    <span className="text-[9px] text-slate-500 font-mono">Lot ID: {lot.id} | Type: {lot.type}</span>
                  </div>
                  <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded ${
                    lot.status === 'full' ? 'bg-red-500/10 text-[#EF4444]' : lot.status === 'moderately-congested' ? 'bg-[#F59E0B]/10 text-[#F59E0B]' : 'bg-[#22C55E]/10 text-[#22C55E]'
                  }`}>
                    {lot.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Filled Slots:</span>
                    <span className="text-slate-300 font-semibold">{lot.occupied} / {lot.capacity} ({occupancy}%)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Entry / Exit rate:</span>
                    <span className="text-slate-300">{lot.entryRate} in | {lot.exitRate} out /min</span>
                  </div>
                  <div className="flex justify-between text-[#38BDF8]">
                    <span>AI Predicted Saturated Time:</span>
                    <span>{lot.predictedFullTime === 999 ? 'Stable' : `${lot.predictedFullTime} mins`}</span>
                  </div>
                </div>
              </div>

              {/* Reroute triggers */}
              {lot.status !== 'normal' && (
                <div className="mt-4 pt-3 border-t border-[#1E293B]/40 flex justify-between items-center gap-2">
                  <span className="text-[9px] text-[#F59E0B] font-mono flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> High Settle Load
                  </span>
                  <button
                    onClick={() => handleParkingReroute(lot.id)}
                    className="px-2 py-1 bg-sky-500/10 border border-sky-500/30 text-sky-400 font-mono text-[9px] uppercase font-bold tracking-wider rounded hover:bg-sky-500/25 transition"
                  >
                    Reroute
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Parking;
