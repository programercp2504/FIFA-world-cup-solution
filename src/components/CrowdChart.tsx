import React from 'react';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

// Mock chart timeline representing peak spectator check-ins
const checkInData = [
  { time: '12:00', actual: 4200, predicted: 4000, inflow: 350, outflow: 20 },
  { time: '12:30', actual: 9500, predicted: 10000, inflow: 780, outflow: 35 },
  { time: '13:00', actual: 18000, predicted: 19000, inflow: 1420, outflow: 80 },
  { time: '13:30', actual: 34000, predicted: 32000, inflow: 2600, outflow: 110 },
  { time: '14:00', actual: 58000, predicted: 55000, inflow: 4100, outflow: 150 },
  { time: '14:30', actual: 71284, predicted: 70000, inflow: 3200, outflow: 220 }, // Current Time (around 14:30)
  { time: '15:00', actual: null, predicted: 82500, inflow: 1200, outflow: 300 }, // Kickoff peak
  { time: '15:30', actual: null, predicted: 82500, inflow: 100, outflow: 50 },
  { time: '16:00', actual: null, predicted: 82500, inflow: 50, outflow: 80 }
];

export const CrowdChart: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Chart 1: Spectator Entry Accumulation */}
      <div className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-5 shadow-lg relative backdrop-blur-md">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono mb-4">
          Actual vs AI Predicted Spectator Entry Curve
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={checkInData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#38BDF8" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#94A3B8" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#94A3B8" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="time" stroke="#64748B" fontSize={10} fontStyle="mono" />
              <YAxis stroke="#64748B" fontSize={10} fontStyle="mono" />
              <Tooltip
                contentStyle={{ backgroundColor: '#0B1728', borderColor: '#1E293B' }}
                labelClassName="font-mono text-slate-400 text-xs"
                itemStyle={{ color: '#F8FAFC', fontSize: 12 }}
              />
              <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: 10, fontFamily: 'monospace' }} />
              <Area 
                name="Actual Influx" 
                type="monotone" 
                dataKey="actual" 
                stroke="#38BDF8" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorActual)" 
              />
              <Area 
                name="AI Prediction Target" 
                type="monotone" 
                dataKey="predicted" 
                stroke="#64748B" 
                strokeWidth={1.5}
                strokeDasharray="4 4"
                fillOpacity={1} 
                fill="url(#colorPredicted)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Direct Flow Rate Inflow vs Outflow */}
      <div className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-5 shadow-lg relative backdrop-blur-md">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono mb-4">
          Real-time Flow Rate (Spectators / Min)
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={checkInData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="time" stroke="#64748B" fontSize={10} fontStyle="mono" />
              <YAxis stroke="#64748B" fontSize={10} fontStyle="mono" />
              <Tooltip
                contentStyle={{ backgroundColor: '#0B1728', borderColor: '#1E293B' }}
                labelClassName="font-mono text-slate-400 text-xs"
                itemStyle={{ color: '#F8FAFC', fontSize: 12 }}
              />
              <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: 10, fontFamily: 'monospace' }} />
              <Line 
                name="Inflow (Gate entries)" 
                type="monotone" 
                dataKey="inflow" 
                stroke="#22C55E" 
                strokeWidth={2} 
                dot={{ r: 3 }}
                activeDot={{ r: 5 }} 
              />
              <Line 
                name="Outflow (Stair clearance)" 
                type="monotone" 
                dataKey="outflow" 
                stroke="#EF4444" 
                strokeWidth={1.5} 
                dot={{ r: 2 }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
export default CrowdChart;
