import React from 'react';
import { Rocket, Shield, Globe, ArrowRight, Star, Menu, Zap, ChevronRight, Activity } from 'lucide-react';
import Head from 'next/head';
// Placeholder for SiTesla icon
const SiTesla = () => <Zap className="w-6 h-6 fill-current" />;

// Placeholder clients for demonstration. Replace these URLs with real client images.
const clientImages = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop", // Male, Professional
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop", // Female, Tech
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop", // Male, Finance
];




export default function OMNIMuskLanding() {
  const caseStudies = [
    { 
      name: "Marcus Thorne", 
      role: "Founder, Thorne Dynamics", 
      text: "OMNIMusk's v4.2 predictive analysis optimized our corporate treasury allocation. We saw a 14% higher yield than our previous traditional firm, with near-zero latency on execution.",
      image: clientImages[0],
      stats: "+14.2% Yield"
    },
    { 
      name: "Elara Croft", 
      role: "Venture Lead, Nova Capital", 
      text: "The global mesh interface gives us unprecedented access to satellite markets. OMNIMusk is not a platform; it’s an operational edge.",
      image: clientImages[1],
      stats: "Sub-ms Execution"
    },
    { 
      name: "David Chen", 
      role: "Strategic Analyst", 
      text: "The Titanium Security protocol on OMNIMusk is the best I've seen. Knowing our high-volume assets are secured by aerospace-grade encryption is priceless.",
      image: clientImages[2],
      stats: "Institutional Grade"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/30 font-sans antialiased">
      <Head>
        <title>OMNIMUSK - Autonomous Capital Deployment</title>
        <meta name="description" content="Experience the future of investment management with OMNIMUSK. Our v4.2 engine offers autonomous capital deployment, global market access, and institutional-grade security." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      {/* Navigation */}
      <nav className="fixed w-full z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* OMNIMUSK Branding */}
          <div className="flex gap-2 md:gap-3 md:border-r border-slate-800 md:pr-6">
            <div className="text-blue-500">
              <div className="text-xl md:text-3xl font-black italic tracking-tighter flex items-center gap-1 md:gap-2">
                <SiTesla /> <span className="hidden xs:inline">OMNIMUSK</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <p className="font-black text-xs md:text-sm uppercase tracking-[0.2em] text-white leading-none">Muskx</p>
              <p className="text-[7px] md:text-[8px] text-slate-500 font-bold uppercase tracking-[0.3em] mt-1">v4.2</p>
            </div>
          </div>

          {/* Nav Links - Restricted to Login/Register only */}
          <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em]">
            <a href="/login" className="text-slate-400 hover:text-white transition-colors">Login</a>
            <a 
              href="/register" 
              className="px-6 py-2 border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white transition-all italic"
            >
              Register
            </a>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <header className="relative pt-48 pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-blue-500/20 bg-blue-500/5 text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-10 italic">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
              Orbital Engine v4.2 Online
            </div>
            
            <h1 className="text-6xl md:text-[10rem] font-black uppercase tracking-tighter leading-[0.8] mb-10">
              Future <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-slate-100 italic">Velocity.</span>
            </h1>
            
            <p className="text-lg md:text-2xl text-slate-400 mb-12 max-w-2xl leading-relaxed font-light">
              Autonomous capital deployment via the OMNIMUSK engine. 
              The most powerful investment interface ever engineered.
            </p>

            <div className="flex flex-col sm:flex-row gap-5">
              <a href="/register" className="group px-12 py-5 bg-blue-600 text-white font-black uppercase tracking-[0.2em] italic hover:bg-blue-400 transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-600/10">
                Initialize Account <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="/login" className="px-12 py-5 border border-white/10 hover:border-white/40 text-white font-black uppercase tracking-[0.2em] italic transition-all text-center">
                Access Terminal
              </a>
            </div>
          </div>
          
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent opacity-50 pointer-events-none"></div>
        </header>

        {/* Technical Stats Strip */}
        <section className="border-y border-white/5 bg-slate-900/20 py-10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'Network Latency', val: '0.0004s' },
                { label: 'Daily Liquidity', val: '$840.2B' },
                { label: 'Active Relays', val: '12,042' },
                { label: 'Security Tier', val: 'Level 5' },
              ].map((s, i) => (
                <div key={i} className="border-l border-blue-500/30 pl-6">
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">{s.label}</p>
                  <p className="text-xl font-black text-white italic">{s.val}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Testimony Section (REWRITTEN) */}
        <section className="py-32 px-6 bg-slate-900/10 border-b border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter italic">Client Case Studies</h2>
                <p className="text-slate-500 uppercase tracking-widest text-[11px] mt-2 font-light">Real-World Operational Results from v4.2 Fleet</p>
              </div>
              <a href="/register" className="group text-blue-500 font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:text-white transition-colors">
                Achieve similar results <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {caseStudies.map((t, i) => (
                <div key={i} className="border border-white/5 bg-slate-950/50 p-10 hover:border-blue-500/30 hover:bg-slate-950 transition-all duration-300 group relative">
                  
                  {/* Performance Badge */}
                  <div className="absolute top-10 right-10 flex items-center gap-2 px-3 py-1 bg-blue-600 text-white font-black text-[9px] uppercase tracking-widest italic rounded-full shadow-lg shadow-blue-600/10">
                    <Activity className="w-3.5 h-3.5" />
                    {t.stats}
                  </div>

                  <p className="text-xl md:text-2xl text-slate-200 font-light italic leading-relaxed mb-10 group-hover:text-white transition-colors duration-300">
                    "{t.text}"
                  </p>

                  <div className="flex items-center gap-5 border-t border-white/5 pt-8">
                    {/* CLIENT PICTURE LOCATION */}
                    <img 
                      src={t.image} 
                      alt={t.name}
                      // Key styling for modern client pictures
                      className="w-14 h-14 rounded-full border-2 border-slate-800 object-cover group-hover:border-blue-500/50 transition-colors duration-300" 
                    />
                    <div>
                      <h4 className="font-black text-xs uppercase tracking-[0.2em]">{t.name}</h4>
                      <p className="text-slate-500 text-[10px] uppercase font-medium mt-1 tracking-widest leading-tight">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-1px bg-white/5 border border-white/5">
            {[
              { title: "Titanium Security", desc: "Military-grade encryption protocols inspired by aerospace flight systems.", icon: Shield },
              { title: "Global Mesh", desc: "Sub-millisecond execution across every major terrestrial exchange.", icon: Globe },
              { title: "Auto-Trajectory", desc: "Our v4.2 AI adjusts your portfolio based on global market turbulence.", icon: Rocket },
            ].map((f, i) => (
              <div key={i} className="bg-slate-950 p-12 hover:bg-slate-900 transition-all group">
                <f.icon className="w-8 h-8 text-blue-500 mb-8 group-hover:scale-110 transition-transform" />
                <h3 className="text-sm font-black uppercase tracking-[0.2em] mb-4">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="py-24 px-6 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-blue-500 mb-10 flex justify-center">
            <SiTesla />
          </div>
          <p className="text-[9px] text-slate-700 uppercase tracking-[0.6em] max-w-3xl mx-auto leading-loose mb-12 antialiased font-light">
            The OMNIMUSK Protocol is a decentralized investment platform. 
            v4.2 Software Release. All Rights Reserved. 2026 Space-Ex Financial.
          </p>
          <div className="flex justify-center gap-x-12">
            <a href="/login" className="text-[10px] font-black text-slate-500 hover:text-blue-500 uppercase tracking-[0.2em] transition-colors italic">
              Login
            </a>
            <a href="/register" className="text-[10px] font-black text-slate-500 hover:text-blue-500 uppercase tracking-[0.2em] transition-colors italic">
              Register
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}