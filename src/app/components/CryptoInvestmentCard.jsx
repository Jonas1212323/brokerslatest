"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { MdTrendingUp, MdOutlineAccountBalanceWallet } from "react-icons/md";
import { FaWallet } from "react-icons/fa";
import { FiX, FiActivity, FiShield } from "react-icons/fi";

const InvestmentCard = ({ plan }) => {
  const router = useRouter();
  const {
    id,
    name,
    expected_return,
    min_investment,
    max_investment,
    return_rate,
    duration,
  } = plan;

  const [amount, setAmount] = useState(min_investment);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [mounted, setMounted] = useState(false);

  // Handle Portal mounting and scroll locking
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
      minimumFractionDigits: 0,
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
          itemType: "investments",
          itemId: id,
          amount: Number(amount),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        // Handle Insufficient Funds Redirect
        if (data.redirect) {
          setMessage("Insufficient funds. Redirecting to deposit...");
          setTimeout(() => {
            router.push(data.redirect);
          }, 1500);
          return;
        }
        throw new Error(data.error || "Transaction synchronization failed.");
      }

      setMessage("Investment successful!");
      
      // Update global wallet state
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
    setLoading(false);
  };

  // Prevent SSR mismatch for Portal
  if (!mounted) return null;

  return (
    <>
      {/* --- MAIN CARD UI --- */}
      <div className="group relative bg-[#0f172a] border border-slate-800 rounded-3xl overflow-hidden transition-all duration-300 hover:border-blue-500/40 hover:shadow-[0_0_40px_-10px_rgba(59,130,246,0.2)]">
        <div className="flex justify-between items-center px-6 py-3 bg-blue-500/5 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Active Market</span>
          </div>
          <FiActivity size={12} className="text-slate-500 opacity-50" />
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-tight">{name}</h3>
              <div className="flex items-center gap-1.5 text-blue-400 mt-1">
                <MdTrendingUp />
                <span className="text-[10px] font-semibold uppercase tracking-wider">{return_rate} Return</span>
              </div>
            </div>
            <div className="bg-blue-600 text-white px-2 py-1 rounded-lg text-[10px] font-black tracking-tighter">
              {expected_return}% ROI
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-8">
            <div className="bg-slate-900/50 p-3 rounded-2xl border border-slate-800">
              <p className="text-[9px] uppercase font-bold text-slate-500 mb-1">Duration</p>
              <p className="text-xs font-bold text-slate-200">{duration}</p>
            </div>
            <div className="bg-slate-900/50 p-3 rounded-2xl border border-slate-800">
              <p className="text-[9px] uppercase font-bold text-slate-500 mb-1">Risk Level</p>
              <p className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <FiShield size={10} /> Low
              </p>
            </div>
          </div>

          <div className="space-y-4 bg-slate-950/40 p-4 rounded-2xl border border-slate-800">
            <div className="flex justify-between items-baseline">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Amount</label>
              <div className="text-lg font-bold text-white">{formatCurrency(amount)}</div>
            </div>
            <input
              type="range"
              min={min_investment}
              max={max_investment}
              step={100}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-full appearance-none cursor-pointer accent-blue-500"
            />
            <div className="pt-2 flex justify-between items-center border-t border-slate-800/30">
              <span className="text-[10px] text-slate-500 uppercase font-bold">Est. Profit</span>
              <span className="text-sm font-bold text-emerald-400">+{formatCurrency(calculatedReturn)}</span>
            </div>
          </div>

          <button
            onClick={openModal}
            className="w-full mt-6 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl transition-all active:scale-[0.98] uppercase tracking-widest text-[10px]"
          >
            Invest Now
          </button>
        </div>
      </div>

      {/* --- TELEPORTED MODAL --- */}
      {isModalOpen && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity animate-in fade-in duration-300" 
            onClick={closeModal}
          />
          
          <div className="relative bg-[#0f172a] border border-slate-800 w-full max-w-md rounded-[32px] p-6 sm:p-8 shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)] animate-in zoom-in-95 fade-in duration-200">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-emerald-500" />
            
            <button 
              onClick={closeModal} 
              className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors z-10"
            >
              <FiX size={20} />
            </button>

            <div className="text-center space-y-6">
              <div className="inline-flex p-4 bg-blue-500/10 rounded-2xl text-blue-500 border border-blue-500/20">
                <FaWallet size={32} />
              </div>
              
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-white tracking-tight">Confirm Investment</h2>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Transaction Summary</p>
              </div>

              <div className="bg-slate-950/50 rounded-2xl border border-slate-800 p-5 space-y-4 text-left">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-[10px] font-bold uppercase">Principal</span>
                  <span className="text-white font-bold">{formatCurrency(amount)}</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-slate-800/50">
                  <div className="text-left">
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Total Payout</p>
                    <p className="text-xl font-black text-white tracking-tighter">{formatCurrency(amount + calculatedReturn)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Term</p>
                    <p className="text-xs text-slate-300 font-bold">{duration}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handlePayment} 
                  disabled={loading}
                  className="w-full py-4 bg-white text-slate-950 font-black rounded-2xl hover:bg-slate-200 transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:bg-slate-800 disabled:text-slate-500 uppercase tracking-widest text-[10px]"
                >
                  {loading ? "Processing..." : "Confirm & Invest"}
                </button>
                <div className="flex gap-2 items-center justify-center text-slate-600">
                    <FiShield size={12}/>
                    <p className="text-[9px] font-bold uppercase tracking-widest">Secure Protocol Enabled</p>
                </div>
              </div>

              {message && (
                <div className={`p-4 rounded-xl text-[10px] font-bold uppercase tracking-widest border animate-in slide-in-from-top-2 duration-300 ${message.includes('successful') ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
                  {message}
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export default InvestmentCard;