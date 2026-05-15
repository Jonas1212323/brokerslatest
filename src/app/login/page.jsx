"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FiMail, FiLock, FiArrowRight, FiShield } from "react-icons/fi";
import Link from "next/link";

export default function Login() {
  const [form, setForm] = useState({ 
    email: "", 
    password: "", 
    rememberMe: false 
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        // We call a simple check endpoint to see if the cookie is valid
        const res = await fetch("/api/check");
        if (res.ok) {
          router.push("/dashboard");
        }
      } catch (err) {
        // No session or error, stay on login page
      }
    };
    checkSession();
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        body: JSON.stringify(form),
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();

      if (res.ok) {
        router.push("/dashboard");
      } else {
        setError(data.error || "Authentication failed.");
        setLoading(false);
      }
    } catch (err) {
      setError("Terminal connection error.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden text-slate-200">
      {/* Background Accents */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
             <div className="p-3 bg-blue-600/20 rounded-2xl border border-blue-500/30">
                <FiShield className="text-blue-500 text-3xl" />
             </div>
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-white uppercase italic">
            OMNI<span className="text-blue-500">Muskx</span>
          </h1>
          <p className="text-[10px] text-slate-500 font-bold tracking-[0.4em] uppercase mt-2">Institutional Access Terminal</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-slate-900/40 border border-slate-800 p-8 rounded-[32px] shadow-2xl backdrop-blur-xl space-y-5">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Security Login</h2>
            <p className="text-xs text-slate-500 italic">Verify credentials to access node.</p>
          </div>

          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-[10px] font-black uppercase text-center animate-pulse">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input required className="w-full bg-slate-950/50 border border-slate-800 p-4 pl-12 rounded-2xl text-white text-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-600" placeholder="Corporate Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>

            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input required className="w-full bg-slate-950/50 border border-slate-800 p-4 pl-12 rounded-2xl text-white text-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-600" placeholder="Access Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
          </div>

          <div className="flex items-center justify-between px-1">
            <label className="flex items-center gap-2 cursor-pointer group">
               <input 
                 type="checkbox" 
                 checked={form.rememberMe}
                 onChange={(e) => setForm({ ...form, rememberMe: e.target.checked })}
                 className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-blue-600 focus:ring-0 focus:ring-offset-0" 
               />
               <span className="text-[10px] text-slate-500 uppercase font-bold group-hover:text-slate-300 transition-colors">Remember Node</span>
            </label>
            <Link href="#" className="text-[10px] text-blue-500 uppercase font-bold hover:text-blue-400">Recovery</Link>
          </div>

          <button disabled={loading} type="submit" className={`w-full font-black py-4 rounded-2xl text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${loading ? "bg-slate-800 text-slate-500" : "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_10px_30px_rgba(37,99,235,0.3)]"}`}>
            {loading ? "Decrypting..." : <>Initiate Session <FiArrowRight /></>}
          </button>

          <p className="text-center text-[10px] text-slate-500 mt-6 uppercase tracking-widest">
            New operative? <Link href="/register" className="text-blue-500 font-black hover:underline">Establish Account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}