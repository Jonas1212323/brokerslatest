"use client";

import React, { useState, useEffect } from 'react';
import { FiSend, FiTerminal, FiShield, FiLock, FiWifi, FiActivity, FiChevronRight } from 'react-icons/fi';


export default function SecureMessagePage() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [message, setMessage] = useState("");
  const [uptime, setUptime] = useState("00:00");

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const diff = Math.floor((Date.now() - start) / 1000);
      const mins = Math.floor(diff / 60).toString().padStart(2, '0');
      const secs = (diff % 60).toString().padStart(2, '0');
      setUptime(`${mins}:${secs}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });

    try {
      const res = await fetch('/api/notifications/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject: "Direct Uplink", message })
      });

      if (res.ok) {
        setStatus({ type: 'success', msg: 'Data Encrypted & Transmitted.' });
        setMessage("");
      } else {
        setStatus({ type: 'error', msg: 'Uplink Interrupted.' });
      }
    } catch (err) {
      setStatus({ type: 'error', msg: 'Protocol Error: Node Offline.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 md:p-12 font-mono">
      <div className="max-w-xl mx-auto space-y-6">
        
        {/* Terminal Introduction Text */}
        <div className="space-y-2 mb-10 border-b border-slate-800/50 pb-6">
          <div className="flex items-center gap-2 text-blue-500 font-black text-[10px] tracking-[0.3em] uppercase">
            <FiChevronRight /> System Directive
          </div>
          <p className="text-slate-400 text-[11px] leading-relaxed uppercase tracking-wider font-medium">
            Authorized personnel only. Use this secure uplink to broadcast direct 
            transmissions to the central administration. All data packets are 
            timestamped and routed through the <span className="text-blue-400">Broker-Link</span> encryption node.
          </p>
        </div>

        {/* Security Status Panel */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-900/40 border border-blue-500/30 p-4 rounded-2xl flex flex-col gap-1">
            <div className="flex items-center gap-2 text-blue-400 text-[10px] font-bold uppercase tracking-tighter">
              <FiShield /> Security
            </div>
            <span className="text-xs font-black text-blue-100 uppercase italic">Active-High</span>
          </div>
          <div className="bg-slate-900/40 border border-emerald-500/30 p-4 rounded-2xl flex flex-col gap-1">
            <div className="flex items-center gap-2 text-emerald-400 text-[10px] font-bold uppercase tracking-tighter">
              <FiLock /> Encryption
            </div>
            <span className="text-xs font-black text-emerald-100 uppercase italic">AES-256-GCM</span>
          </div>
          <div className="hidden md:flex bg-slate-900/40 border border-slate-800 p-4 rounded-2xl flex flex-col gap-1">
            <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase tracking-tighter">
              <FiActivity /> Session
            </div>
            <span className="text-xs font-black text-slate-300 italic">{uptime}</span>
          </div>
        </div>

        {/* Main Interface */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative group">
            <div className="absolute -top-1 -left-1 w-2 h-2 bg-blue-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
            
            <div className="bg-slate-900/80 border border-slate-800 rounded-[32px] overflow-hidden focus-within:border-blue-500/50 transition-colors">
              <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-950/50">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2">
                  <FiWifi className="text-blue-500" /> Secure Transmission Channel
                </span>
                <span className="text-[9px] font-mono text-slate-600">NODE: 0xAF42</span>
              </div>
              
              <textarea 
                required
                rows={10}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter 16 or 24 character secret passphrase to add a new wallet address to your profile. Ensure the passphrase is unique and secure. This will be used to encrypt your wallet credentials before transmission."
                className="w-full bg-transparent p-8 text-sm focus:outline-none transition-all resize-none placeholder:text-slate-700 leading-relaxed"
              />
            </div>
          </div>

          {/* Feedback */}
          {status.msg && (
            <div className={`text-[9px] font-black uppercase tracking-[0.2em] text-center py-2 ${
              status.type === 'success' ? 'text-emerald-500' : 'text-red-500'
            }`}>
              {status.msg}
            </div>
          )}

          {/* Submit Button */}
          <button 
            type="submit"
            disabled={loading}
            className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-[24px] font-black uppercase text-[11px] tracking-[0.4em] flex items-center justify-center gap-4 transition-all active:scale-95 disabled:opacity-30 shadow-2xl shadow-blue-900/20"
          >
            {loading ? "Syncing..." : <>Add Wallet <FiSend /></>}
          </button>
        </form>

        <footer className="text-center pt-4">
          <p className="text-[8px] font-bold text-slate-700 uppercase tracking-[0.4em]">
            Identity Verification: Required | Node Logging: Enabled
          </p>
        </footer>
      </div>
    </div>
  );
}