"use client";

import { useState } from "react";
import { BsFlask } from "react-icons/bs";
import { 
  FiMail, FiMessageSquare, FiBookOpen, FiSend, 
  FiCheckCircle, FiShield, FiZap 
} from "react-icons/fi";



const SupportPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    category: "general",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    if(submitBtn) submitBtn.disabled = true;

    setTimeout(() => {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 8000);
    }, 800);
  };

  const categories = [
    { id: "general", label: "General Inquiry" },
    { id: "technical", label: "Technical Issue" },
    { id: "billing", label: "Billing & Wallet" },
    { id: "account", label: "Account Verification" },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 p-4 md:p-8 lg:p-12 relative overflow-hidden">
      
      {/* BACKGROUND DECORATIONS */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000">
        
        {/* HEADER SECTION */}
        <div className="border-b border-slate-800 pb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="h-px w-8 bg-blue-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-500">Protocol 7-Delta</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black italic tracking-tighter text-white uppercase leading-none">
              Command <span className="text-slate-700">Center</span>
            </h1>
            <p className="text-slate-500 text-xs mt-4 font-medium uppercase tracking-widest max-w-md">
              Encrypted uplink to core technical nodes. Monitoring response latency in real-time.
            </p>
          </div>

          <button 
            onClick={() => setSubmitted(!submitted)}
            className="group relative px-6 py-2 rounded-full border border-yellow-500/20 bg-yellow-500/5 text-yellow-500 text-[10px] font-black uppercase tracking-widest hover:bg-yellow-500/20 transition-all overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              <BsFlask className="animate-bounce" /> Debug Success UI
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: THE FORM (7 COLUMNS) */}
          <div className="lg:col-span-8 group relative bg-slate-900/40 border border-slate-800 rounded-[40px] p-8 md:p-12 backdrop-blur-xl shadow-2xl transition-all hover:border-slate-700">
            {/* Subtle light bar at top */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />
            
            {submitted ? (
              <div className="py-20 text-center space-y-8 animate-in zoom-in-95 duration-500">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-emerald-500 blur-3xl opacity-20 animate-pulse" />
                  <div className="relative bg-emerald-500/10 border border-emerald-500/20 p-8 rounded-full">
                    <FiCheckCircle className="text-7xl text-emerald-500" />
                  </div>
                </div>
                <div>
                  <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter">Packet Delivered</h2>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.4em] mt-3">Ref ID: TX-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                </div>
                <p className="text-slate-400 text-sm max-w-sm mx-auto font-medium leading-relaxed italic">
                  Synchronization complete. Response window: 12-24h. Monitor your registered neural-link for updates.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3 bg-white text-black font-black uppercase text-[10px] tracking-widest rounded-xl hover:bg-blue-500 hover:text-white transition-all shadow-xl"
                >
                  Return to Console
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-12">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <FiZap className="text-blue-500" />
                    <label className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">Select Inquiry Class</label>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setFormData({...formData, category: cat.id})}
                        className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${
                          formData.category === cat.id 
                          ? "bg-blue-600 border-blue-400 text-white shadow-[0_0_30px_rgba(37,99,235,0.3)]" 
                          : "bg-slate-950 border-slate-800 text-slate-600 hover:border-slate-700 hover:text-slate-300"
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <label className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 ml-1">Transmission Data</label>
                  <div className="relative">
                    <textarea
                      required
                      rows="8"
                      placeholder="Input data payload here..."
                      className="w-full bg-slate-950/80 border-2 border-slate-800 rounded-[32px] px-8 py-8 text-sm focus:outline-none focus:border-blue-500 transition-all text-white resize-none placeholder:text-slate-800 font-mono shadow-inner"
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                    <div className="absolute bottom-6 right-8 text-[9px] font-black text-slate-700 uppercase tracking-widest pointer-events-none">
                      AES-256 Encrypted
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-white hover:bg-blue-600 hover:text-white text-black font-black uppercase tracking-[0.4em] py-6 rounded-[24px] flex items-center justify-center gap-4 shadow-2xl transition-all active:scale-[0.97] group overflow-hidden"
                >
                  <FiSend className="text-xl group-hover:translate-x-20 group-hover:-translate-y-20 transition-all duration-500" /> 
                  <span className="relative z-10">Initialize Transmission</span>
                </button>
              </form>
            )}
          </div>

          {/* RIGHT: CONTACT & STATUS (4 COLUMNS) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* UPLINK CARD */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[40px] p-1 shadow-2xl group transition-transform hover:scale-[1.02]">
              <div className="bg-[#020617] rounded-[38px] p-8 h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl" />
                
                <h4 className="text-blue-500 font-black uppercase tracking-[0.3em] text-[10px] mb-8">Direct Uplink</h4>
                <div className="space-y-6">
                    <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-[28px]">
                      <p className="text-slate-500 text-[9px] font-black uppercase tracking-widest mb-3">Support Core Email</p>
                      <a 
                        href="mailto:support@OMNImusk.com" 
                        className="text-lg font-black italic text-white hover:text-blue-400 transition-colors break-all tracking-tighter"
                      >
                        support@omnimusk.com
                      </a>
                    </div>
                    <p className="text-[10px] text-slate-500 font-medium leading-relaxed italic px-2">
                      Use for critical node failures only. Average response cycle is currently 
                      <span className="text-blue-500 font-black not-italic ml-1">~12.4m</span>
                    </p>
                </div>
              </div>
            </div>

            {/* STATUS MONITOR */}
            <div className="bg-slate-900/40 border border-slate-800 rounded-[40px] p-8 backdrop-blur-md">
              <div className="flex items-center justify-between mb-8">
                <h4 className="text-white font-black uppercase tracking-[0.3em] text-[10px]">Global Nodes</h4>
                <div className="flex gap-1">
                  <div className="w-1 h-3 bg-blue-500 animate-bounce" style={{animationDelay: '0.1s'}} />
                  <div className="w-1 h-3 bg-blue-500 animate-bounce" style={{animationDelay: '0.2s'}} />
                  <div className="w-1 h-3 bg-blue-500 animate-bounce" style={{animationDelay: '0.3s'}} />
                </div>
              </div>
              
              <div className="space-y-4">
                {[
                  { label: "Mainframe", status: "Nominal", color: "text-emerald-500" },
                  { label: "API Mesh", status: "Active", color: "text-emerald-500" },
                  { label: "Sync Latency", status: "42ms", color: "text-blue-500" },
                  { label: "Security Layer", status: "Shielded", color: "text-indigo-500" },
                ].map((s, i) => (
                  <div key={i} className="flex justify-between items-center p-4 bg-slate-950/50 rounded-2xl border border-slate-800/50 group hover:border-slate-700 transition-all">
                    <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{s.label}</span>
                    <span className={`${s.color} text-[10px] font-black uppercase italic tracking-tighter`}>{s.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* SECURITY BADGE */}
            <div className="flex items-center gap-4 px-8 py-6 bg-blue-600/5 border border-blue-500/10 rounded-[30px] opacity-60">
              <FiShield className="text-blue-500 text-2xl shrink-0" />
              <p className="text-[9px] text-slate-500 font-bold uppercase leading-tight tracking-[0.2em]">
                All transmissions are end-to-end encrypted and audited by decentralized security nodes.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;