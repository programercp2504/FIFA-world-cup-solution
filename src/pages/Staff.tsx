import React, { useState } from 'react';
import { useStadium } from '../context/StadiumContext';
import { StaffCategory } from '../data/stadiumData';
import { StatCard } from '../components/StatCard';
import { UserCheck, Sparkles, AlertTriangle, RefreshCw, CheckCircle2 } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

export const Staff: React.FC = () => {
  const { staff, allocateStaffToZone, addSystemNotification } = useStadium();
  const [reallocating, setReallocating] = useState(false);
  const [reallocateReport, setReallocateReport] = useState<string | null>(null);

  const totalDuty = staff.reduce((acc, curr) => acc + curr.onDuty, 0);
  const totalAssigned = staff.reduce((acc, curr) => acc + curr.assigned, 0);
  const totalVolunteers = staff.find(s => s.role === 'Volunteer')?.onDuty || 0;
  const totalSecurity = staff.find(s => s.role === 'Security')?.onDuty || 0;

  const handleAIReallocate = () => {
    setReallocating(true);
    setReallocateReport(null);
    setTimeout(() => {
      // Simulate moving security guards to East stand
      allocateStaffToZone('ZN-E02', 'Security', 15);
      allocateStaffToZone('ZN-CON1', 'Volunteer', -5);
      allocateStaffToZone('ZN-E01', 'Volunteer', 5);

      setReallocateReport(
        `AI REALLOCATION DIRECTIVE COMPLETED:\n- Moved 15 Security Responders from Command HQ reserve to East Stand Upper B (ZN-E02).\n- Moved 5 Volunteers from Concourse North food plaza to East Stand Lower A check-ins.\nStaff coverage ratio in sector East optimized to 96% (was 82%).`
      );
      setReallocating(false);
      addSystemNotification('AI Staff reallocation executed successfully.', 'info');
    }, 1500);
  };

  const chartData = staff.map(s => ({
    role: s.role,
    'On Duty': s.onDuty,
    'Assigned': s.assigned,
  }));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-100 font-sans">
          Workforce & Volunteer Management
        </h2>
        <p className="text-xs text-slate-400">
          Coordinate shifts and sector allocations for security, medical teams, cleaning staff, supervisors, and tournament volunteers.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Total Staff On Duty"
          value={totalDuty}
          changeText={`${Math.round((totalAssigned / totalDuty) * 100)}% Alloc`}
          status="safe"
          tooltipText="Total workforce checked in and active on shifts today."
        />
        <StatCard
          title="Active Security Detail"
          value={totalSecurity}
          status="info"
          tooltipText="Total security and crowd containment officers checked in."
        />
        <StatCard
          title="Tournament Volunteers"
          value={totalVolunteers}
          status="safe"
          tooltipText="FIFA World Cup support volunteers deployed."
        />
      </div>

      {/* AI Reallocation Panel */}
      <div className="bg-[#111F33]/80 border border-sky-500/25 rounded-xl p-5 shadow-lg relative backdrop-blur-md">
        <div className="flex items-center justify-between pb-3 border-b border-[#1E293B] mb-4">
          <span className="text-xs text-sky-400 font-mono font-bold uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-sky-400" /> AI Workforce Reallocation Coordinator
          </span>
          <button
            onClick={handleAIReallocate}
            disabled={reallocating}
            className="px-3 py-1.5 bg-sky-500/10 border border-sky-500/30 text-sky-400 hover:bg-sky-500/25 text-[10px] font-bold font-mono uppercase tracking-wider rounded transition"
          >
            {reallocating ? 'Processing...' : 'Optimize Deployment'}
          </button>
        </div>

        <div className="min-h-[50px] flex items-center justify-center">
          {reallocating && (
            <div className="flex items-center gap-2 text-sky-400 text-xs font-mono">
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Analyzing stand crowd logs and security checkpoints coverage indexes...</span>
            </div>
          )}
          {!reallocating && !reallocateReport && (
            <span className="text-slate-500 font-mono text-xs italic">
              Click Optimize Deployment to let the AI balance staffing levels based on live crowd congestion parameters.
            </span>
          )}
          {!reallocating && reallocateReport && (
            <p className="text-xs font-mono text-[#22C55E] whitespace-pre-wrap leading-relaxed">
              {reallocateReport}
            </p>
          )}
        </div>
      </div>

      {/* Recharts chart */}
      <div className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-5 shadow-lg backdrop-blur-md">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono mb-4">
          Staff Deployment vs Duty Allocations
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="role" stroke="#64748B" fontSize={10} fontStyle="mono" />
              <YAxis stroke="#64748B" fontSize={10} fontStyle="mono" />
              <Tooltip
                contentStyle={{ backgroundColor: '#0B1728', borderColor: '#1E293B' }}
                labelClassName="font-mono text-slate-400 text-xs"
                itemStyle={{ color: '#F8FAFC', fontSize: 12 }}
              />
              <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: 10, fontFamily: 'monospace' }} />
              <Bar dataKey="On Duty" fill="#38BDF8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Assigned" fill="#22C55E" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Roles Checklist */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {staff.map((s) => (
          <div key={s.role} className="bg-[#111F33]/80 border border-[#1E293B] rounded-xl p-4 font-mono text-xs">
            <div className="flex justify-between items-center pb-2 border-b border-[#1E293B]/40 mb-3">
              <span className="text-slate-200 font-bold">{s.role}s</span>
              <span className="text-[#38BDF8] bg-sky-500/10 border border-sky-500/20 px-2 py-0.5 rounded text-[10px]">
                {s.onDuty} On Shift
              </span>
            </div>
            <div className="space-y-1.5 text-slate-400">
              <div className="flex justify-between">
                <span>Total Pool:</span>
                <span className="text-slate-300">{s.total}</span>
              </div>
              <div className="flex justify-between">
                <span>Active Assignments:</span>
                <span className="text-slate-300">{s.assigned}</span>
              </div>
              <div className="flex justify-between text-[#EF4444]">
                <span>Shortage Deficit:</span>
                <span>{s.shortage > 0 ? `${s.shortage} units` : 'None'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Staff;
