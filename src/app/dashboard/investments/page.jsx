import InvestmentCard from "@/app/components/InvestmentCard";
import investments from "../json/investments.json";
import { FiTrendingUp, FiShield, FiGlobe, FiAlertTriangle, FiZap } from "react-icons/fi";


const page = async () => {
  const plan = investments;

  return (
    <div className="min-h-screen bg-[#020617] text-white p-4 md:p-8 lg:p-12 relative overflow-hidden">
      {/* Background Ambience - Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-blue-600/5 blur-[120px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-16 md:space-y-24">
        
        {/* --- 1. INTRO SECTION --- */}
        <section className="flex flex-col lg:flex-row justify-between items-start gap-12 border-b border-slate-800/60 pb-16">
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500/80">
                Capital Management Portal // v3.1
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-[0.9]">
              Strategic <br />
              <span className="text-slate-600">Growth Nodes</span>
            </h1>
            
            <p className="text-slate-400 text-sm md:text-lg leading-relaxed font-medium max-w-xl">
              Initialize institutional-grade algorithms and high-yield yield protocols. 
              Our distributed network provides encrypted access to Tier-1 liquidity 
              and automated trading strategies.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Badge icon={<FiShield className="text-blue-500" />} text="AES-256 Protected" />
              <Badge icon={<FiGlobe className="text-emerald-500" />} text="Global Nodes Active" />
              <Badge icon={<FiZap className="text-amber-500" />} text="Instant Deployment" />
            </div>
          </div>

          {/* Quick Info Box / Market Snapshot */}
          <div className="w-full lg:w-80 bg-slate-900/30 backdrop-blur-md p-8 rounded-[2.5rem] border border-slate-800/50 shadow-2xl relative overflow-hidden group">
             <div className="absolute -right-6 -top-6 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-700">
                <FiTrendingUp size={160} />
             </div>
             
             <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-6 border-l-2 border-blue-500 pl-3">
               System Status
             </p>
             
             <div className="space-y-4">
                <StatusItem label="Market Volatility" value="Optimal" color="text-emerald-500" />
                <StatusItem label="API Latency" value="14.2ms" color="text-blue-400" />
                <StatusItem label="Encryption" value="Active" color="text-slate-400" />
             </div>
          </div>
        </section>

        {/* --- 2. INVESTMENT PLANS GRID --- */}
        <section className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-black italic tracking-tight uppercase">
                Available <span className="text-blue-500">Protocols</span>
              </h2>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mt-2">
                Deployment Ready // Select Asset Class
              </p>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-slate-800 to-transparent hidden md:block mb-3 ml-8" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8">
            {plan.map((investment) => (
              <div key={investment.id} className="group transition-all duration-500 hover:-translate-y-3">
                <InvestmentCard plan={investment} />
              </div>
            ))}
          </div>
        </section>

        {/* --- 3. SYSTEM DISCLAIMER --- */}
        <footer className="pt-20 pb-12">
          <div className="max-w-5xl mx-auto bg-slate-950/40 rounded-[2rem] p-8 md:p-10 border border-slate-900/80 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-500/10 rounded-lg">
                <FiAlertTriangle className="text-amber-500 text-sm" />
              </div>
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">Risk Disclosure & Regulatory Notice</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[10px] leading-relaxed text-slate-500 font-medium uppercase tracking-tighter">
              <p>
                Trading and investing in digital assets, algorithmic protocols, and financial nodes involve significant risk of capital loss. Performance metrics displayed are based on historical data and protocol backtesting; they do not guarantee future profitability. High-volatility market conditions may impact execution speeds and yield generation.
              </p>
              <p>
                By initializing a deployment, you confirm that you have read the protocol parameters. ForexPulse Pro V3 operates as a decentralized interface; we do not hold custody of assets nor provide specific financial advice. Ensure your local jurisdiction permits the use of distributed ledger technologies.
              </p>
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
               <p className="text-slate-700 text-[9px] font-mono">
                 REG_ID: {Math.random().toString(36).substr(2, 12).toUpperCase()} // AUTH_SIG: 0x882...F21
               </p>
               <p className="text-slate-800 text-[9px] font-bold uppercase tracking-widest">
                 © 2026 QUANTUM_LEDGER_SYSTEMS
               </p>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
};

/* --- Helper Components for Clean Code --- */

function Badge({ icon, text }) {
  return (
    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-900/40 px-4 py-2 rounded-xl border border-slate-800/50 backdrop-blur-sm transition-colors hover:border-slate-700">
      {icon} {text}
    </div>
  );
}

function StatusItem({ label, value, color }) {
  return (
    <div className="flex justify-between items-center group/item">
       <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tight group-hover/item:text-slate-400 transition-colors">{label}</span>
       <span className={`text-xs font-mono font-black ${color}`}>{value}</span>
    </div>
  );
}

export default page;