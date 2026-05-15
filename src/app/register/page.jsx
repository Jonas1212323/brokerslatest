"use client";

import { useState, useEffect } from "react";
import { FiUser, FiMail, FiLock, FiArrowRight, FiPhone, FiGlobe, FiCheck, FiX } from "react-icons/fi";
import Link from "next/link";
import { parsePhoneNumberFromString, AsYouType } from 'libphonenumber-js';
import countryData from "../dashboard/json/countries.json";

export default function Register() {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    password: "",
    confirmPassword: "", 
    phone: "",
    country: ""
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Password Requirement States
  const [requirements, setRequirements] = useState({
    length: false,
    number: false,
    special: false,
    uppercase: false,
  });

  useEffect(() => {
    setRequirements({
      length: form.password.length >= 8,
      number: /\d/.test(form.password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(form.password),
      uppercase: /[A-Z]/.test(form.password),
    });
  }, [form.password]);

  const isPasswordValid = Object.values(requirements).every(Boolean);

  // Auto-format phone number as the user types
  const handlePhoneChange = (value) => {
    const selected = countryData.find(c => c.name === form.country);
    // This helper formats the number live based on the country code
    const formatter = new AsYouType(selected?.code || 'US');
    const formatted = formatter.input(value);
    setForm({ ...form, phone: formatted });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!isPasswordValid) {
      setError("Security protocols not met.");
      setLoading(false);
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    const selectedCountry = countryData.find(c => c.name === form.country);
    const phoneNumber = parsePhoneNumberFromString(form.phone, selectedCountry?.code);

    if (!phoneNumber || !phoneNumber.isValid()) {
      setError(`Verification failed: Invalid ${form.country} sequence.`);
      setLoading(false);
      return;
    }

    try {
      const { confirmPassword, ...submitData } = form;
      const res = await fetch("/api/register", {
        method: "POST",
        body: JSON.stringify({
          ...submitData,
          phone: phoneNumber.formatInternational()
        }),
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");

      window.location.href = "/login?registered=true";
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const Requirement = ({ met, text }) => (
    <div className={`flex items-center gap-2 text-[10px] transition-colors ${met ? 'text-emerald-400' : 'text-slate-500'}`}>
      {met ? <FiCheck className="shrink-0" /> : <FiX className="shrink-0" />}
      <span className="uppercase tracking-widest">{text}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden text-slate-200">
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black tracking-tighter text-white uppercase italic">
            OMNI<span className="text-blue-500">Muskx</span>
          </h1>
          <p className="text-[10px] text-slate-500 font-bold tracking-[0.4em] uppercase mt-2">Institutional Trading Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-slate-900/40 border border-slate-800 p-8 rounded-[32px] shadow-2xl backdrop-blur-xl space-y-4">
          <h2 className="text-xl font-bold text-white tracking-tight">Access Initialization</h2>

          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-[10px] font-black uppercase text-center">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input required className="w-full bg-slate-950/50 border border-slate-800 p-4 pl-12 rounded-2xl text-white text-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-600" placeholder="Full Identity Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>

            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input required type="email" className="w-full bg-slate-950/50 border border-slate-800 p-4 pl-12 rounded-2xl text-white text-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-600" placeholder="Corporate Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>

            <div className="relative">
              <FiGlobe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 z-10" />
              <select required className="w-full bg-slate-950/50 border border-slate-800 p-4 pl-12 rounded-2xl text-white text-sm focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value, phone: "" })}>
                <option value="" disabled className="bg-slate-900">Select Country</option>
                {countryData.map((c) => (
                  <option key={c.code} value={c.name} className="bg-slate-900">{c.name}</option>
                ))}
              </select>
            </div>

            <div className="relative">
              <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input 
                required 
                type="tel" 
                className="w-full bg-slate-950/50 border border-slate-800 p-4 pl-12 rounded-2xl text-white text-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-600" 
                placeholder="Secure Line Number" 
                value={form.phone} 
                onChange={(e) => handlePhoneChange(e.target.value)} 
              />
            </div>

            <div className="space-y-3">
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input required type="password" className="w-full bg-slate-950/50 border border-slate-800 p-4 pl-12 rounded-2xl text-white text-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-600" placeholder="Master Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              </div>

              <div className="grid grid-cols-2 gap-2 px-2">
                <Requirement met={requirements.length} text="8+ Characters" />
                <Requirement met={requirements.uppercase} text="Uppercase" />
                <Requirement met={requirements.number} text="One Number" />
                <Requirement met={requirements.special} text="Special Char" />
              </div>

              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input required type="password" className="w-full bg-slate-950/50 border border-slate-800 p-4 pl-12 rounded-2xl text-white text-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-600" placeholder="Re-enter Password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} />
              </div>
            </div>
          </div>

          <button 
            disabled={loading || !isPasswordValid} 
            type="submit" 
            className={`w-full font-black py-4 rounded-2xl text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 mt-6 ${
              isPasswordValid 
              ? "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_10px_30px_rgba(37,99,235,0.3)]" 
              : "bg-slate-800 text-slate-500 cursor-not-allowed"
            }`}
          >
            {loading ? "Establishing..." : "Authorize Account"}
          </button>

          <p className="text-center text-[10px] text-slate-500 mt-6 uppercase tracking-widest">
            Member already? <Link href="/login" className="text-blue-500 font-black hover:underline">Sign In</Link>
          </p>
        </form>
      </div>
    </div>
  );
}