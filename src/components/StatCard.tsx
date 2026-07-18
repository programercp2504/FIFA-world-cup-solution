import React from 'react';
import { ArrowUpRight, ArrowDownRight, Info } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  previousValue?: string | number;
  changeText?: string;
  trend?: 'up' | 'down' | 'neutral';
  status?: 'safe' | 'warning' | 'critical' | 'info';
  target?: string;
  tooltipText?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  previousValue,
  changeText,
  trend = 'neutral',
  status = 'info',
  target,
  tooltipText
}) => {
  const getStatusColor = () => {
    switch (status) {
      case 'safe':
        return 'border-l-4 border-l-[#22C55E]';
      case 'warning':
        return 'border-l-4 border-l-[#F59E0B]';
      case 'critical':
        return 'border-l-4 border-l-[#EF4444]';
      case 'info':
      default:
        return 'border-l-4 border-l-[#38BDF8]';
    }
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'text-[#22C55E] bg-[#22C55E]/10';
    if (trend === 'down') return 'text-[#EF4444] bg-[#EF4444]/10';
    return 'text-slate-400 bg-slate-800';
  };

  return (
    <div
      className={`bg-[#111F33]/90 border border-[#1E293B] rounded-xl p-4 flex flex-col justify-between transition-all duration-300 hover:border-[#38BDF8]/40 hover:-translate-y-0.5 relative group ${getStatusColor()}`}
      style={{
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
        backdropFilter: 'blur(10px)'
      }}
    >
      {/* Title & Info Icon */}
      <div className="flex items-center justify-between text-xs text-slate-400 font-medium tracking-wider uppercase font-mono">
        <span>{title}</span>
        {tooltipText && (
          <div className="relative group/tooltip flex items-center">
            <Info className="w-3.5 h-3.5 cursor-help hover:text-slate-200 transition-colors" />
            <span className="absolute bottom-6 right-0 w-48 bg-[#0B1728] border border-[#1E293B] text-slate-200 text-[10px] p-2 rounded-lg opacity-0 pointer-events-none group-hover/tooltip:opacity-100 transition-opacity z-50 normal-case tracking-normal shadow-xl">
              {tooltipText}
            </span>
          </div>
        )}
      </div>

      {/* Main Metric Value */}
      <div className="flex items-baseline justify-between mt-2">
        <h3 className="text-2xl font-bold font-sans tracking-tight text-slate-100 transition-all duration-300">
          {typeof value === 'number' ? value.toLocaleString() : value}
        </h3>

        {/* Change Badge */}
        {changeText && (
          <div className={`flex items-center gap-0.5 px-2 py-0.5 rounded text-xs font-mono font-semibold ${getTrendColor()}`}>
            {trend === 'up' && <ArrowUpRight className="w-3 h-3" />}
            {trend === 'down' && <ArrowDownRight className="w-3 h-3" />}
            <span>{changeText}</span>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#1E293B]/40 text-[10px] text-slate-400 font-mono">
        <div>
          {previousValue && (
            <span>Prev: <strong className="text-slate-300">{previousValue}</strong></span>
          )}
        </div>
        <div>
          {target && (
            <span>Goal: <strong className="text-sky-400">{target}</strong></span>
          )}
        </div>
      </div>
    </div>
  );
};
export default StatCard;
