"use client";

import React, { useState, useEffect } from 'react';
import { 
  FiUser, FiMail, FiLock, FiCamera, FiGlobe, 
  FiShield, FiCheck, FiSave, FiSmartphone, FiAlertCircle, FiTerminal
} from 'react-icons/fi';



export default function ProfileSettings() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "United States"
  });

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await fetch('/api/profile');
      if (res.ok) {
        const data = await res.json();
        setFormData({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          country: data.country || "United States"
        });
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch("/api/profile/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Update failed");

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError("Dossier failure: Critical synchronization timeout.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-4 sm:p-6 md:p-12 relative overflow-hidden font-sans">
      
      {/* GLOBAL BACKGROUND GLOWS & GRID */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-600/5 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.02]" />
      </div>

      <div className="max-w-5xl mx-auto space-y-6 sm:space-y-10 relative z-10">
        
        {/* Header Section */}
        <header className="flex flex-col gap-2 border-b border-slate-800 pb-8 sm:pb-10">
          <div className="flex items-center gap-2">
            <FiTerminal className="text-blue-500 text-sm sm:text-base" />
            <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Personnel Dossier v4.2</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black italic tracking-tighter text-white uppercase">
            Account <span className="text-slate-500">Identity</span>
          </h1>
          <p className="text-slate-500 text-[10px] sm:text-xs font-medium mt-1 sm:mt-2 tracking-wide max-w-lg leading-relaxed">
            Manage your global operator identity. Ensure biographical data matches documentation to prevent protocol clearance delays.
          </p>
        </header>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 p-4 sm:p-5 rounded-2xl flex items-center gap-3 sm:gap-4 text-red-400 text-[10px] sm:text-xs font-bold uppercase tracking-widest shadow-lg">
            <FiAlertCircle size={18} className="text-red-500 shrink-0" /> {error}
          </div>
        )}

        <form onSubmit={handleUpdate} className="space-y-6 sm:space-y-8">
          
          {/* 1. Personnel Biometrics */}
          <GlassSection title="Biographical Data" icon={<FiUser />}>
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center lg:items-start">
              
              {/* Avatar Dossier Look */}
              <div className="relative shrink-0 text-center">
                <div className="h-32 w-32 sm:h-40 sm:w-40 rounded-full bg-slate-950 border border-slate-800 p-2 shadow-2xl relative">
                   <div className="absolute inset-0 rounded-full border border-blue-600/10 animate-pulse" />
                   <div className="h-full w-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden border border-slate-800">
                     <FiUser size={48} className="text-blue-500/20 sm:text-6xl" />
                   </div>
                   {/* Online Status Ring */}
                   <div className="absolute bottom-2 right-2 h-5 w-5 sm:h-6 sm:w-6 bg-slate-950 rounded-full border border-slate-800 flex items-center justify-center">
                     <div className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-emerald-500 animate-pulse" />
                   </div>
                </div>
                <button type="button" className="text-[9px] sm:text-[10px] bg-slate-800 border border-slate-700 px-4 py-1.5 rounded-full font-black text-slate-400 uppercase mt-4 sm:mt-5 text-center tracking-widest hover:border-blue-500 hover:text-white transition-all">
                  <FiCamera className="inline mr-1" /> Update Photo
                </button>
              </div>

              {/* Basic Info Grid */}
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 sm:gap-y-6 w-full">
                <InputGroup label="Full Operator Name" icon={<FiUser />} name="name" value={formData.name} onChange={handleChange} placeholder="Legal Name" />
                <InputGroup label="Primary Comms" icon={<FiMail />} name="email" value={formData.email} onChange={handleChange} placeholder="auth@domain.com" type="email" />
                <InputGroup label="Cellular Link" icon={<FiSmartphone />} name="phone" value={formData.phone} onChange={handleChange} placeholder="+1..." />
                
                <div className="space-y-2">
                  <label className="text-[9px] sm:text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Assigned Region</label>
                  <div className="relative">
                    <FiGlobe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                    <select 
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full bg-slate-950/70 border border-slate-800 rounded-xl sm:rounded-2xl py-3 sm:py-3.5 pl-12 pr-4 text-xs sm:text-sm font-medium text-white focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer"
                    >
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Nigeria</option>
                      <option>Germany</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </GlassSection>

          {/* 2. Security Protocol */}
          <GlassSection title="Clearance Keys" icon={<FiShield />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 sm:gap-y-6">
              <InputGroup label="Current Verification Key" icon={<FiLock />} name="currentPassword" placeholder="•••••••••" type="password" />
              <InputGroup label="New Clearance Key" icon={<FiLock />} name="newPassword" placeholder="Min 12 Chars" type="password" />
            </div>
          </GlassSection>

          {/* Action Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between bg-slate-950/60 p-5 sm:p-6 rounded-2xl sm:rounded-[28px] border border-slate-800 shadow-2xl backdrop-blur-md gap-6">
            <p className="text-[9px] sm:text-[10px] font-bold text-slate-600 uppercase text-center sm:text-left max-w-[300px] leading-relaxed">
              Verify biographical data before synchronization. clearance protocols are irreversible.
            </p>
            
            <button 
              type="submit"
              disabled={loading}
              className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 sm:px-10 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-black uppercase text-[10px] sm:text-xs tracking-widest transition-all duration-300 ${
                success 
                ? 'bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]' 
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 active:scale-95'
              }`}
            >
              {loading ? (
                <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : success ? (
                <><FiCheck size={16} /> Synced</>
              ) : (
                <><FiSave size={16} /> Sync Dossier</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function GlassSection({ title, icon, children }) {
  return (
    <section className="bg-slate-900/40 border border-slate-800 rounded-2xl sm:rounded-[32px] overflow-hidden backdrop-blur-md relative shadow-2xl">
      <div className="absolute top-0 left-0 w-full h-1 bg-blue-600/20" />
      
      <div className="p-4 sm:p-6 border-b border-slate-800 flex items-center gap-3 bg-slate-950/40">
        <div className="text-blue-500">{icon}</div>
        <h3 className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{title}</h3>
      </div>
      <div className="p-5 sm:p-8">
        {children}
      </div>
    </section>
  );
}

function InputGroup({ label, icon, ...props }) {
  return (
    <div className="space-y-1.5 sm:space-y-2">
      <label className="text-[9px] sm:text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{label}</label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600">{icon}</span>
        <input 
          {...props}
          className="w-full bg-slate-950/70 border border-slate-800 rounded-xl sm:rounded-2xl py-3 sm:py-3.5 pl-12 pr-4 text-xs sm:text-sm font-medium text-white focus:border-blue-500 outline-none transition-all placeholder:text-slate-700"
        />
      </div>
    </div>
  );
}