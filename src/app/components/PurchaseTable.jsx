"use client";
import { useState, useEffect } from "react";
import { 
  FiTrendingUp, FiClock, FiActivity, 
  FiArrowUpRight, FiArrowDownRight, FiCpu 
} from "react-icons/fi";

export default function PurchaseTable({ initialPurchases }) {
  const [filter, setFilter] = useState("all");
  const [liveData, setLiveData] = useState({});

  useEffect(() => {
    const calculateLiveValues = () => {
      const updates = {};
      initialPurchases.forEach((p) => {
        if (["investments", "cryptoinvestments", "bots", "copytrades"].includes(p.itemType)) {
          const principal = parseFloat(p.amount);
          const start = new Date(p.startDate).getTime();
          const end = new Date(p.endDate).getTime();
          const now = Date.now();
          
          const secondsElapsed = Math.max((now - start) / 1000, 0);
          const totalDuration = (end - start) / 1000;
          const progress = Math.min((secondsElapsed / totalDuration) * 100, 100);

          const rates = { bots: 0.008, investments: 0.003, copytrades: 0.005, default: 0.004 };
          const dailyRate = rates[p.itemType] || rates.default;
          const ratePerSecond = dailyRate / 86400;

          const timeProfit = principal * (ratePerSecond * secondsElapsed);
          const wiggle = (Math.random() - 0.5) * (principal * 0.00005);

          updates[p.id] = {
            currentValue: principal + timeProfit + wiggle,
            progress: progress,
            pnl: timeProfit + wiggle
          };
        }
      });
      setLiveData(updates);
    };

    calculateLiveValues();
    const interval = setInterval(calculateLiveValues, 1000);
    return () => clearInterval(interval);
  }, [initialPurchases]);

  const filteredPurchases = filter === "all" 
    ? initialPurchases 
    : initialPurchases.filter(p => p.itemType === filter);

  return (
    <div className="space-y-6">
      {/* Category Navigation - Responsive Wrapping */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex gap-1.5 bg-slate-900/80 p-1 rounded-2xl border border-slate-800 overflow-x-auto no-scrollbar">
          {["all", "investments", "bots", "copytrades"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                filter === cat 
                  ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]" 
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-2 self-start md:self-auto px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-tighter">Live Market Feed</span>
        </div>
      </div>

      {/* DESKTOP TABLE VIEW (Visible on LG screens+) */}
      <div className="hidden lg:block bg-[#0f172a] rounded-[32px] border border-slate-800 overflow-hidden shadow-2xl">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-slate-800/50">
              <th className="px-8 py-6 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Asset & Protocol</th>
              <th className="px-8 py-6 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Principal</th>
              <th className="px-8 py-6 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Live Valuation</th>
              <th className="px-8 py-6 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Performance</th>
              <th className="px-8 py-6 text-right text-[10px] font-black text-slate-500 uppercase tracking-widest">Maturity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/30">
            {filteredPurchases.map((p) => (
              <DesktopRow key={p.id} p={p} data={liveData[p.id]} />
            ))}
          </tbody>
        </table>
      </div>

      {/* MOBILE/TABLET CARD VIEW (Visible below LG screens) */}
      <div className="lg:hidden space-y-4">
        {filteredPurchases.length > 0 ? (
          filteredPurchases.map((p) => (
            <MobileCard key={p.id} p={p} data={liveData[p.id]} />
          ))
        ) : (
          <div className="px-8 py-20 text-center text-slate-600 uppercase font-black tracking-widest text-xs opacity-50 border border-dashed border-slate-800 rounded-3xl">
            Secure storage empty
          </div>
        )}
      </div>
    </div>
  );
}

/* --- Sub-components for cleaner structure --- */

function DesktopRow({ p, data }) {
  const live = data || { currentValue: parseFloat(p.amount), progress: 0, pnl: 0 };
  const isProfit = live.pnl >= 0;

  return (
    <tr className="group hover:bg-blue-600/[0.03] transition-colors">
      <td className="px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-800/50 border border-slate-700 flex items-center justify-center text-blue-500 group-hover:border-blue-500/50 group-hover:bg-blue-500/10 transition-all shrink-0">
            <FiCpu size={20} />
          </div>
          <div>
            <p className="font-bold text-white text-base tracking-tight">{p.description}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[9px] font-bold text-slate-400 uppercase tracking-tighter border border-slate-700">
                {p.itemType}
              </span>
              <span className="text-[10px] font-mono text-slate-600">#{p.id.toString().slice(-4)}</span>
            </div>
          </div>
        </div>
      </td>
      <td className="px-8 py-6">
        <p className="text-slate-300 font-bold text-base">${parseFloat(p.amount).toLocaleString()}</p>
        <p className="text-[10px] text-slate-600 font-bold uppercase tracking-tighter mt-1">Entry Capital</p>
      </td>
      <td className="px-8 py-6">
        <div className="font-mono font-black text-blue-400 text-lg tracking-tighter">
          ${live.currentValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
        <div className={`flex items-center gap-1 text-[11px] font-bold mt-1 ${isProfit ? 'text-emerald-500' : 'text-red-500'}`}>
          {isProfit ? <FiArrowUpRight /> : <FiArrowDownRight />}
          ${Math.abs(live.pnl).toFixed(2)}
        </div>
      </td>
      <td className="px-8 py-6">
        <div className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-black ${isProfit ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
          {isProfit ? '+' : ''}{((live.pnl / parseFloat(p.amount)) * 100).toFixed(2)}%
        </div>
      </td>
      <td className="px-8 py-6 text-right">
        <div className="w-32 ml-auto space-y-2">
          <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-tighter">
            <span>{Math.round(live.progress)}%</span>
            <span>Maturity</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden p-[1px]">
            <div 
              className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-1000" 
              style={{ width: `${live.progress}%` }}
            />
          </div>
        </div>
      </td>
    </tr>
  );
}

function MobileCard({ p, data }) {
  const live = data || { currentValue: parseFloat(p.amount), progress: 0, pnl: 0 };
  const isProfit = live.pnl >= 0;

  return (
    <div className="bg-[#0f172a] border border-slate-800 rounded-3xl p-5 space-y-4">
      {/* Header Info */}
      <div className="flex items-start justify-between">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-800/50 border border-slate-700 flex items-center justify-center text-blue-500">
            <FiCpu size={18} />
          </div>
          <div>
            <p className="font-bold text-white text-sm tracking-tight leading-none mb-1">{p.description}</p>
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{p.itemType}</span>
          </div>
        </div>
        <div className={`px-2 py-1 rounded-md text-[10px] font-black ${isProfit ? 'text-emerald-500' : 'text-red-500'}`}>
          {isProfit ? '+' : ''}{((live.pnl / parseFloat(p.amount)) * 100).toFixed(2)}%
        </div>
      </div>

      {/* Financials Row */}
      <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-800/50">
        <div>
          <p className="text-[9px] text-slate-600 font-bold uppercase mb-1">Entry Capital</p>
          <p className="text-slate-300 font-bold text-sm">${parseFloat(p.amount).toLocaleString()}</p>
        </div>
        <div>
          <p className="text-[9px] text-slate-600 font-bold uppercase mb-1 text-right">Live Valuation</p>
          <p className="text-blue-400 font-black font-mono text-sm text-right">
            ${live.currentValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-[9px] font-black text-slate-500 uppercase tracking-widest">
          <span>{Math.round(live.progress)}% Protocol Complete</span>
          <span className={`${isProfit ? 'text-emerald-500' : 'text-red-500'} flex items-center gap-1`}>
             {isProfit ? '+' : '-'}${Math.abs(live.pnl).toFixed(2)}
          </span>
        </div>
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden p-[1.5px]">
          <div 
            className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full shadow-[0_0_8px_rgba(37,99,235,0.4)]" 
            style={{ width: `${live.progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}