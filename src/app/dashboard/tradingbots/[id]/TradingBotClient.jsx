"use client";

import { useState } from "react";
import { GoDotFill } from "react-icons/go";
import { FiTarget, FiX, FiCheckCircle, FiCpu, FiTrendingUp } from "react-icons/fi";
import { FaRegClock, FaShieldAlt } from "react-icons/fa";
import { MdShowChart } from "react-icons/md";

export default function TradingBotClient({ bot }) {
  const [amount, setAmount] = useState(bot["min-investment"] || 0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemType: "bots",
          itemId: bot.id,
          amount: Number(amount),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Transaction failed");
      setPurchaseSuccess(true);
      window.dispatchEvent(new Event("wallet-update"));
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* HEADER SECTION */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between gap-6 items-start md:items-end border-b border-slate-800 pb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
               <div className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
               <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500">Node Configuration</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black italic tracking-tighter text-white uppercase leading-none">
              {bot.name.split(' ')[0]} <span className="text-slate-600">{bot.name.split(' ').slice(1).join(' ')}</span>
            </h1>
          </div>
          <div className="flex items-center bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.05)]">
            <GoDotFill className="text-emerald-500 text-xl animate-pulse mr-2" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500">Live Status: Optimized</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-4">
                <p className="text-slate-500 text-sm font-medium leading-relaxed italic max-w-3xl">
                  {bot.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {bot["trading-pairs"].map((pair, index) => (
                    <span key={index} className="text-[9px] font-black text-blue-400 bg-blue-500/5 border border-blue-500/10 px-3 py-1 rounded-lg uppercase tracking-widest">
                      {pair}
                    </span>
                  ))}
                </div>
            </div>
        </div>
      </div>

      {/* GRID LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* PERFORMANCE & STRATEGY */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Performance Grid */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-[32px] overflow-hidden backdrop-blur-md shadow-2xl">
            <div className="p-6 border-b border-slate-800 bg-slate-950/20">
              <div className="flex items-center gap-2">
                <FiTrendingUp className="text-blue-500" />
                <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">Backtested Performance Logs</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-slate-800">
              <StatBox value={`${bot["win-rate"]}%`} label="Success Rate" />
              <StatBox value={bot["total-trades"]} label="Network Trades" />
              <StatBox value={`$0`} label="User Profit" />
              <StatBox value={`${bot["expected-return"]}%`} label="Est. Yield" isGreen />
            </div>
          </div>

          {/* Strategy Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[32px] backdrop-blur-md group hover:border-blue-500/30 transition-colors">
               <div className="h-10 w-10 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-500 mb-6">
                  <FiTarget size={20} />
               </div>
               <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">Strategy Architecture</h4>
               <p className="text-white font-bold text-lg leading-tight uppercase italic tracking-tight">Advanced AI Neural Trading</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[32px] backdrop-blur-md group hover:border-blue-500/30 transition-colors">
               <div className="h-10 w-10 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500 mb-6">
                  <FaRegClock size={20} />
               </div>
               <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">Execution Frequency</h4>
               <p className="text-white font-bold text-lg leading-tight uppercase italic tracking-tight">High-Frequency Injection</p>
            </div>
          </div>
        </div>

        {/* INVESTMENT SIDEBAR */}
        <div className="lg:col-span-1">
          <div className="bg-slate-900/60 border border-slate-800 rounded-[40px] p-8 backdrop-blur-xl shadow-2xl sticky top-6 relative overflow-hidden">
            {/* Top accent line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-600 to-transparent opacity-50" />
            
            <div className="space-y-8">
              <div className="flex items-center gap-2">
                <FiCpu className="text-blue-500" />
                <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-white">Injection Parameters</h3>
              </div>
              
              <div className="space-y-4">
                <DetailRow label="Min. Allocation" value={`$${bot["min-investment"]?.toLocaleString()}`} />
                <DetailRow label="Max. Allocation" value={`$${bot["max-investment"]?.toLocaleString()}`} />
                <DetailRow label="Target ROI" value={`${bot["expected-return"]}%`} isGreen />
                <DetailRow label="Risk Rating" value={`${bot["risk-rate"]}%`} isRed />
              </div>

              <div className="pt-6 border-t border-slate-800 space-y-4">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] block">Capital Deployment (USD)</label>
                <div className="relative group">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-500 font-bold">$</span>
                  <input 
                    type="number" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 pl-10 font-mono font-bold text-xl text-white outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/10 transition-all" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
              </div>

              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full py-6 bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-[0.2em] text-xs rounded-2xl shadow-[0_10px_30px_rgba(37,99,235,0.3)] transition-all active:scale-[0.98] flex items-center justify-center gap-3"
              >
                <MdShowChart size={20} /> Deploy Protocol
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-2xl bg-[#020617]/95 animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-[40px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-blue-600 shadow-[0_0_15px_#3b82f6]" />
            
            <div className="p-8 sm:p-12 space-y-8">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-3xl font-black italic tracking-tighter text-white uppercase italic">Authorize <span className="text-blue-500">Node</span></h2>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mt-1">{bot.name}</p>
                </div>
                {!loading && <button onClick={() => setIsModalOpen(false)} className="text-slate-600 hover:text-white transition-colors"><FiX size={28} /></button>}
              </div>

              {purchaseSuccess ? (
                <div className="py-10 text-center space-y-6">
                  <div className="inline-flex p-6 bg-emerald-500/10 text-emerald-500 rounded-3xl border border-emerald-500/20 animate-bounce">
                    <FiCheckCircle size={56} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white uppercase italic tracking-tight">Sequence Initiated</h3>
                    <p className="text-slate-500 text-xs mt-2 font-medium italic">Algorithm is now live and executing trades within the network.</p>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="px-8 py-3 bg-slate-800 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-700 transition-all">Close Terminal</button>
                </div>
              ) : (
                <>
                  <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 space-y-6">
                    <div className="flex justify-between items-end border-b border-slate-800/50 pb-4">
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Allocation</span>
                        <span className="text-white font-mono text-2xl font-bold italic tracking-tighter">${Number(amount).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-end border-b border-slate-800/50 pb-4">
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Est. ROI</span>
                        <span className="text-emerald-400 font-mono text-xl font-bold">+{bot["expected-return"]}%</span>
                    </div>
                    <div className="flex justify-between items-end">
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Protocol Cycle</span>
                        <span className="text-slate-200 font-mono text-xl font-bold">{bot.duration} Days</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-blue-500/5 border border-blue-500/10 text-blue-300/80 p-5 rounded-2xl text-[11px] leading-relaxed italic">
                    <FaShieldAlt className="text-xl mt-0.5 flex-shrink-0 text-blue-500" />
                    <p>Deployment includes real-time risk mitigation protocols. By confirming, you authorize capital allocation within the defined algorithmic parameters.</p>
                  </div>

                  {message && <p className="text-red-400 text-center text-[10px] font-black bg-red-400/10 py-3 rounded-xl border border-red-400/20 uppercase tracking-widest">{message}</p>}

                  <div className="flex flex-col sm:flex-row gap-4 pt-2">
                    <button 
                      onClick={handlePayment} 
                      disabled={loading}
                      className="order-1 sm:order-2 flex-[2] bg-white text-slate-950 py-5 rounded-2xl font-black uppercase tracking-widest text-xs active:scale-95 disabled:bg-slate-700 transition-all flex justify-center items-center shadow-xl"
                    >
                      {loading ? <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" /> : "Deploy Protocol"}
                    </button>
                    <button onClick={() => setIsModalOpen(false)} className="order-2 sm:order-1 flex-1 py-5 text-slate-500 font-black text-[10px] uppercase tracking-widest hover:text-white transition-colors">Abort</button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatBox({ value, label, isGreen }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-transparent hover:bg-slate-800/20 transition-colors">
      <p className={`font-black text-2xl sm:text-3xl tracking-tighter italic ${isGreen ? 'text-emerald-400' : 'text-white'}`}>{value}</p>
      <p className="text-slate-600 text-[9px] font-black uppercase tracking-[0.2em] mt-1">{label}</p>
    </div>
  );
}

function DetailRow({ label, value, isGreen, isRed }) {
  return (
    <div className="flex justify-between items-center group">
      <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest group-hover:text-slate-400 transition-colors">{label}</p>
      <p className={`font-mono font-bold text-base italic ${isGreen ? 'text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.1)]' : isRed ? 'text-red-400' : 'text-slate-200'}`}>
        {value}
      </p>
    </div>
  );
}