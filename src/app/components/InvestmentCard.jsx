"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom"; // Essential for the modal fix
import { MdOutlineShowChart, MdTrendingUp } from "react-icons/md";
import { FaWallet } from "react-icons/fa";
import { useRouter } from "next/navigation";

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
          itemType: "investments",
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
        throw new Error(data.error || "Protocol Synchronization failed.");
      }

      setMessage("Payment successful!");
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
      {/* --- Main Card UI --- */}
      <div className="group relative bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden transition-all duration-300 hover:border-blue-500/50 hover:shadow-[0_0_30px_-10px_rgba(59,130,246,0.3)]">
        
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/10 blur-[80px] group-hover:bg-blue-600/20 transition-colors" />

        <div className="p-6 pb-0">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white tracking-tight">{name}</h3>
              <div className="flex items-center gap-1.5 text-blue-400 font-medium text-sm">
                <MdTrendingUp />
                <span>{return_rate} Return</span>
              </div>
            </div>
            <div className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-xs font-bold border border-blue-500/20 uppercase tracking-wider">
              {expected_return}% ROI
            </div>
          </div>

          <div className="mt-6 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-white">
              {formatCurrency(min_investment)}
            </span>
            <span className="text-slate-500 text-sm font-medium">starting</span>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Limit", val: formatCurrency(max_investment) },
              { label: "Term", val: duration },
            ].map((stat, i) => (
              <div key={i} className="bg-slate-800/40 border border-slate-700/50 p-3 rounded-2xl">
                <p className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">{stat.label}</p>
                <p className="text-sm font-semibold text-slate-200">{stat.val}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4 bg-slate-950/50 p-4 rounded-2xl border border-slate-800">
            <div className="flex justify-between items-end">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Set Investment</label>
              <div className="text-blue-400 font-mono font-bold">{formatCurrency(amount)}</div>
            </div>
            
            <input
              type="range"
              min={min_investment}
              max={max_investment}
              step={100}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />

            <div className="pt-2 flex justify-between items-center border-t border-slate-800/50">
              <span className="text-xs text-slate-500">Est. Profit</span>
              <span className="text-lg font-bold text-green-400">+{formatCurrency(calculatedReturn)}</span>
            </div>
          </div>

          <button
            onClick={openModal}
            className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl transition-all active:scale-[0.98] shadow-lg shadow-blue-600/20"
          >
            Invest Now
          </button>
        </div>
      </div>

      {/* --- TELEPORTED MODAL --- */}
      {isModalOpen && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity animate-in fade-in duration-300" 
            onClick={closeModal}
          />
          
          {/* Modal Content */}
          <div className="relative bg-slate-900 border border-slate-800 w-full max-w-md rounded-[32px] p-8 shadow-2xl overflow-hidden animate-in zoom-in-95 fade-in duration-200">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-emerald-500" />
            
            <button 
              onClick={closeModal}
              className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors z-10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="text-center space-y-6">
              <div className="inline-flex p-4 bg-blue-500/10 rounded-full text-blue-500 border border-blue-500/20">
                <FaWallet size={32} />
              </div>
              
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white tracking-tight">Confirm Investment</h2>
                <p className="text-slate-400 text-sm">Review your plan details before proceeding.</p>
              </div>

              <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5 space-y-3 text-left">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Plan</span>
                  <span className="text-slate-200 font-medium">{name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Principal</span>
                  <span className="text-slate-200 font-medium">{formatCurrency(amount)}</span>
                </div>
                <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
                  <span className="text-slate-500 font-bold">Total Expected</span>
                  <span className="text-xl font-black text-white">{formatCurrency(amount + calculatedReturn)}</span>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handlePayment}
                  disabled={loading}
                  className="w-full py-4 bg-white text-slate-950 font-black rounded-2xl hover:bg-slate-200 transition-all active:scale-[0.98] disabled:bg-slate-700 disabled:text-slate-500 flex items-center justify-center gap-2"
                >
                  {loading ? "Processing..." : "Authorize Transaction"}
                </button>
              </div>

              {message && (
                <div className={`p-4 rounded-xl text-sm font-medium border animate-in slide-in-from-top-2 ${message.includes('successful') ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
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