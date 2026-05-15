"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaUserCircle, FaStar, FaShieldAlt, FaBriefcase } from "react-icons/fa";
import { MdVerified, MdOutlineAnalytics, MdTrendingUp, MdOutlineAutoGraph, MdPieChart } from "react-icons/md";
import { FiX } from "react-icons/fi";
import { HiLightningBolt } from "react-icons/hi";

const ExpertTraderCard = ({ expert }) => {
  const router = useRouter();
  const {
    id,
    name,
    expertise,
    market_type,
    experience,
    followers,
    ratings,
    trading_info,
    min_investment
  } = expert;

  const [amount, setAmount] = useState(min_investment);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const formatCurrency = (val) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0
    }).format(val);

  const handleCopyTrade = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemType: "earlybirds", itemId: id, amount: Number(amount) })
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.redirect) {
          setMessage("Insufficient funds. Redirecting to deposit...");
          setTimeout(() => {
            router.push(data.redirect);
          }, 1500);
          return;
        }
        throw new Error(data.error || "Protocol Synchronization failed.");
      }

      setMessage("Strategy Synchronized Successfully.");
      window.dispatchEvent(new Event("wallet-update"));
      setTimeout(() => setIsModalOpen(false), 2000);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const isAmountValid = amount >= min_investment;

  return (
    <>
      <div className="group relative bg-slate-900 border border-white/5 rounded-[32px] md:rounded-[40px] overflow-hidden transition-all duration-700 hover:border-blue-800 border-2 md:border-4">
        
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/[0.03] blur-[100px] group-hover:bg-blue-500/[0.07] transition-colors duration-700" />

        <div className="p-6 md:p-8 pb-0">
          <div className="flex flex-col xs:flex-row justify-between items-start gap-4">
            <div className="flex gap-4">
              <div className="relative flex-shrink-0">
                <FaUserCircle className="text-4xl md:text-5xl text-slate-800 group-hover:text-blue-500/50 transition-colors" />
                <MdVerified className="absolute -bottom-1 -right-1 text-blue-500 text-lg md:text-xl bg-[#080808] rounded-full" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl md:text-2xl font-serif font-black text-neutral-300 italic tracking-tight uppercase leading-tight">
                  {name}
                </h3>
                <div className="flex items-center gap-1.5 text-blue-500 font-bold text-[9px] md:text-[10px] uppercase tracking-[0.2em]">
                  <HiLightningBolt className="animate-pulse" />
                  <span>{expertise} • {experience} Tenure</span>
                </div>
              </div>
            </div>
            <div className="flex flex-row xs:flex-col items-center xs:items-end gap-2 xs:gap-1 w-full xs:w-auto">
              <div className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-[10px] font-black border border-blue-500/20 uppercase tracking-tighter flex items-center gap-1">
                <FaStar className="mb-0.5" /> {ratings.toFixed(1)}
              </div>
              <span className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">{followers} Clients</span>
            </div>
          </div>

          <div className="mt-6 md:mt-8 flex items-baseline gap-2">
            <span className="text-4xl md:text-5xl font-black text-neutral-300 font-mono tracking-tighter">
              {trading_info.win_rate}
            </span>
            <span className="text-slate-600 text-[9px] md:text-[10px] font-black uppercase tracking-widest leading-tight max-w-[80px]">Historical Win Rate</span>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Market", val: market_type, icon: MdPieChart },
              { label: "Equity", val: trading_info.equity, icon: MdOutlineAnalytics },
              { label: "Return", val: trading_info.total_return, icon: MdTrendingUp },
              { label: "Volume", val: trading_info.total_trades, icon: FaBriefcase },
            ].map((stat, i) => (
              <div key={i} className="bg-white/[0.02] border border-white/5 p-3 md:p-4 rounded-xl md:rounded-2xl group-hover:bg-blue-500/[0.01] transition-colors flex items-center gap-2 md:gap-3">
                <stat.icon className="text-slate-700 text-base md:text-lg flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[7px] md:text-[8px] uppercase tracking-[0.2em] font-black text-slate-600 truncate">{stat.label}</p>
                  <p className="text-[10px] md:text-xs font-bold text-slate-200 uppercase truncate">{stat.val}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4 md:space-y-5 bg-black/40 p-4 md:p-6 rounded-[24px] md:rounded-[30px] border border-white/5 shadow-inner">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                Mirror Capital
              </label>
              <div className="relative flex items-center w-full sm:w-auto">
                <span className="absolute left-3 text-blue-500 font-bold">$</span>
                <input
                  type="number"
                  value={amount === 0 ? "" : amount}
                  placeholder="0"
                  onChange={(e) => {
                    const val = e.target.value;
                    setAmount(val === "" ? 0 : Number(val));
                  }}
                  className="bg-gray-900 border border-blue-500/30 rounded-xl py-2 pl-7 pr-3 font-bold text-lg md:text-xl text-neutral-300 w-full sm:w-36 focus:outline-none focus:border-blue-500 transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
              </div>
            </div>

            <input
              type="range"
              min={min_investment}
              max={100000}
              step={100}
              value={amount || 0}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />

            <div className="pt-4 flex justify-between items-center border-t border-white/5">
              <span className="text-[9px] md:text-[10px] font-black text-slate-600 uppercase">Min. Requirement</span>
              <span className="text-[10px] md:text-[11px] font-black text-neutral-300 font-mono">
                {formatCurrency(min_investment)}
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            disabled={!isAmountValid}
            className={`w-full py-4 md:py-5 rounded-xl md:rounded-2xl transition-all active:scale-[0.98] shadow-lg uppercase tracking-[0.2em] text-[10px] md:text-[11px] font-black flex items-center justify-center gap-2 ${isAmountValid
                ? "bg-gradient-to-br from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-black shadow-blue-600/10"
                : "bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5"
              }`}
          >
            {isAmountValid ? "Deploy Strategy Sync" : `Min ${formatCurrency(min_investment)}`}
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-3xl bg-black/80 animate-in fade-in duration-300">
          <div className="bg-[#0b0b0b] border border-blue-500/20 w-full max-w-lg rounded-[32px] md:rounded-[45px] p-6 md:p-12 relative shadow-2xl overflow-y-auto max-h-[90vh] animate-in zoom-in-95">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 via-blue-400 to-blue-600" />

            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 md:top-10 md:right-10 text-slate-600 hover:text-neutral-300 transition-colors">
              <FiX size={24} />
            </button>

            <div className="text-center space-y-6 md:space-y-9">
              <div className="inline-flex p-4 md:p-6 bg-blue-500/10 rounded-full text-blue-500 border border-blue-500/20">
                <FaShieldAlt className="text-3xl md:text-5xl animate-pulse" />
              </div>

              <div className="space-y-1.5">
                <h2 className="text-3xl md:text-4xl font-serif font-black text-neutral-300 tracking-tighter italic">Authorize Mirror</h2>
                <p className="text-[9px] md:text-xs text-blue-500 font-bold tracking-[0.25em] uppercase opacity-60 px-2">Strategy: {name} • {expertise}</p>
              </div>

              <div className="bg-black/60 rounded-[24px] md:rounded-[35px] border border-white/5 p-6 md:p-9 space-y-4 text-left shadow-inner">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-[9px] md:text-[10px] font-black uppercase">Capital Sync</span>
                  <span className="text-neutral-300 font-black font-mono text-xl md:text-2xl tracking-tighter">{formatCurrency(amount)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-[9px] md:text-[10px] font-black uppercase">Asset Class</span>
                  <span className="text-slate-200 font-bold text-xs md:text-sm uppercase italic tracking-wider">{market_type}</span>
                </div>
                <div className="pt-4 md:pt-6 border-t border-white/5 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-emerald-500">
                    <MdOutlineAutoGraph />
                    <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest">Secured Node</span>
                  </div>
                  <div className="text-right">
                    <p className="text-[8px] md:text-[9px] text-slate-500 font-bold uppercase">Expected Yield</p>
                    <p className="text-xl md:text-2xl font-black text-neutral-300 font-mono">{trading_info.total_return}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCopyTrade}
                disabled={loading}
                className="w-full py-4 md:py-5 bg-white text-slate-950 font-black rounded-[18px] md:rounded-[24px] hover:bg-slate-200 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:bg-slate-800 disabled:text-slate-500"
              >
                {loading ? "Establishing Protocol..." : "Initiate Strategy Sync"}
              </button>

              {message && (
                <div className={`p-4 rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-widest border animate-in slide-in-from-top-2 ${message.includes('Successfully') ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
                  {message}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ExpertTraderCard;