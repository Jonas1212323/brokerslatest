"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom"; // Essential for the modal fix
import { MdOutlineShowChart, MdTrendingUp } from "react-icons/md";
import { FaWallet, FaSatelliteDish } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { FiX, FiCheckCircle, FiAlertCircle, FiRadio } from "react-icons/fi";

const InvestmentCard = ({ plan }) => {
  const router = useRouter();
  const {
    id,
    name,
    expected_return,
    min_investment,
    max_investment,
    return_rate,
    duration
  } = plan;

  const [amount, setAmount] = useState(min_investment);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [mounted, setMounted] = useState(false);

  // Initialize mounting and handle body scroll lock
  useEffect(() => {
    setMounted(true);
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0
    }).format(value);

  const calculatedReturn = amount * (expected_return / 100);

  const handlePayment = async () => {
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          itemType: "earlybirds",
          itemId: id,
          amount: Number(amount)
        })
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
        throw new Error(data.error || "Uplink synchronization failed.");
      }

      setMessage("Asset Acquired Successfully.");
      window.dispatchEvent(new Event("wallet-update"));

      setTimeout(() => {
        closeModal();
        router.refresh();
      }, 2000);

    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    setMessage("");
  };

  if (!mounted) return null;

  return (
    <>
      {/* --- Main Card UI - SpaceX Style --- */}
      {/* Sharp edges (rounded-sm), minimalist border, industrial hover effect */}
      <div className="group relative bg-[#080808] border border-white/5 rounded-sm overflow-hidden transition-all duration-500 hover:border-blue-500/50 hover:bg-black font-sans">
        
        {/* Subtle geometric grid background on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:20px_20px]" />

        <div className="p-6 pb-0 relative z-10">
          <div className="flex justify-between items-start gap-4">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white tracking-tight uppercase">{name}</h3>
              <div className="flex items-center gap-2 text-blue-400 font-bold text-[11px] uppercase tracking-wider">
                <FiRadio className="animate-pulse" />
                <span>{return_rate} / Cycle</span>
              </div>
            </div>
            {/* ROI Badge - stark contrast */}
            <div className="bg-white text-black px-3 py-1 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 shadow-[0_0_10px_rgba(255,255,255,0.1)]">
              <MdOutlineShowChart className="text-xs" />
              {expected_return}% Yield
            </div>
          </div>

          <div className="mt-8 mb-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">Minimum Investment</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-extrabold text-white tracking-tighter">
                {formatCurrency(min_investment)}
              </span>
            </div>
          </div>
        </div>

        <div className="p-6 pt-2 space-y-6 relative z-10 border-t border-white/[0.03] mt-4">
          <div className="grid grid-cols-2 gap-1">
            {[
              { label: "Asset Limit", val: formatCurrency(max_investment) },
              { label: "Cycle Term", val: duration },
            ].map((stat, i) => (
              <div key={i} className="bg-black/30 border border-white/5 p-3 px-4 rounded-sm">
                <p className="text-[9px] uppercase tracking-[0.2em] text-slate-600 font-bold mb-1">{stat.label}</p>
                <p className="text-xs font-mono font-bold text-slate-200">{stat.val}</p>
              </div>
            ))}
          </div>

          {/* Precision Input Area */}
          <div className="space-y-4 bg-black/60 p-5 rounded-sm border border-white/[0.03]">
            <div className="flex justify-between items-end border-b border-white/[0.03] pb-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Allocate Capital</label>
              <div className="text-blue-400 font-mono font-bold text-lg">{formatCurrency(amount)}</div>
            </div>
            
            {/* Custom styled range input for SpaceX theme */}
            <div className="relative flex items-center h-4">
              <input
                type="range"
                min={min_investment}
                max={max_investment}
                step={100}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full h-[2px] bg-white/10 rounded-full appearance-none cursor-pointer accent-blue-600 slider-thumb:w-3 slider-thumb:h-3"
              />
            </div>

            <div className="pt-3 flex justify-between items-center border-t border-white/[0.03]">
              <span className="text-[10px] text-slate-600 uppercase font-bold tracking-widest">Est. Cycle Gain</span>
              <span className="text-lg font-bold text-white tracking-tight">+{formatCurrency(calculatedReturn)}</span>
            </div>
          </div>

          {/* Stark Action Button */}
          <button
            onClick={openModal}
            className="w-full py-4 bg-white text-black hover:bg-blue-600 hover:text-white text-xs font-black uppercase tracking-[0.3em] rounded-sm transition-all duration-300 active:scale-[0.99]"
          >
            Aquire Payload
          </button>
        </div>
      </div>

      {/* --- TELEPORTED MODAL - SpaceX Style --- */}
      {isModalOpen && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 font-sans">
          {/* Starker Backdrop */}
          <div 
            className="fixed inset-0 bg-black/95 backdrop-blur-sm transition-opacity animate-in fade-in duration-500" 
            onClick={closeModal}
          />
          
          {/* Modal Content - Industrial look, sharp edges */}
          <div className="relative bg-[#0a0a0a] border border-white/10 w-full max-w-lg rounded-sm p-10 shadow-[0_0_60px_-15px_rgba(37,99,235,0.15)] overflow-hidden animate-in zoom-in-95 fade-in duration-300">
            
            {/* Technical top bar */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-600 via-white to-blue-600" />
            
            <button 
              onClick={closeModal}
              className="absolute top-6 right-6 text-slate-700 hover:text-white transition-colors z-10 p-1 border border-transparent hover:border-white/10"
            >
              <FiX size={18} />
            </button>

            <div className="text-center space-y-8">
              <div className="inline-flex p-5 bg-white text-black border border-white/10">
                <FaSatelliteDish size={28} />
              </div>
              
              <div className="space-y-2">
                <h2 className="text-3xl font-bold text-white tracking-tighter uppercase">Confirm Acquisition</h2>
                <p className="text-slate-500 text-[11px] font-bold uppercase tracking-widest max-w-xs mx-auto">Verify telemetry before uplink ignition.</p>
              </div>

              {/* Technical Data Overview */}
              <div className="bg-black rounded-sm border border-white/[0.03] p-6 space-y-4 text-left font-mono text-xs">
                <div className="flex justify-between border-b border-white/[0.03] pb-2">
                  <span className="text-slate-600 uppercase font-bold tracking-widest">Mission</span>
                  <span className="text-white font-bold">{name}</span>
                </div>
                <div className="flex justify-between border-b border-white/[0.03] pb-2">
                  <span className="text-slate-600 uppercase font-bold tracking-widest">Principal</span>
                  <span className="text-white font-bold">{formatCurrency(amount)}</span>
                </div>
                <div className="pt-4 flex justify-between items-center">
                  <span className="text-[10px] text-slate-500 uppercase font-black tracking-[0.2em]">Total Maturation Value</span>
                  <span className="text-2xl font-black text-white tracking-tighter">{formatCurrency(amount + calculatedReturn)}</span>
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <button
                  onClick={handlePayment}
                  disabled={loading}
                  className="w-full py-5 bg-blue-600 text-white font-black text-xs uppercase tracking-[0.4em] rounded-sm hover:bg-blue-500 transition-all active:scale-[0.98] disabled:bg-slate-800 disabled:text-slate-600 flex items-center justify-center gap-3 border border-blue-500"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Synchronizing...
                    </>
                  ) : "Authorize Launch"}
                </button>
              </div>

              {message && (
                <div className={`p-4 rounded-sm text-[10px] font-bold uppercase tracking-widest border animate-in slide-in-from-top-2 flex items-center gap-3 text-left ${message.includes('Acquired') ? 'bg-emerald-950/50 text-emerald-400 border-emerald-500/20' : 'bg-red-950/50 text-red-400 border-red-500/20'}`}>
                  {message.includes('Acquired') ? <FiCheckCircle className="text-lg flex-shrink-0" /> : <FiAlertCircle className="text-lg flex-shrink-0" />}
                  <span>{message}</span>
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Basic thumb styling for the range input */}
      <style jsx global>{`
        input[type=range]::-webkit-slider-thumb {
          appearance: none;
          height: 12px;
          width: 12px;
          border-radius: 0px; 
          background: #ffffff;
          cursor: pointer;
          margin-top: -5px;
          border: 2px solid #2563eb;
          box-shadow: 0 0 10px rgba(37, 99, 235, 0.5);
        }
        input[type=range]::-moz-range-thumb {
          height: 12px;
          width: 12px;
          border-radius: 0px;
          background: #ffffff;
          cursor: pointer;
          border: 2px solid #2563eb;
        }
      `}</style>
    </>
  );
};

export default InvestmentCard;