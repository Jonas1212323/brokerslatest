import investments from "../json/cryptoinvestments.json";
import CryptoInvestmentCard from "@/app/components/CryptoInvestmentCard";
import { FiCpu, FiShield, FiGlobe, FiAlertTriangle, FiArrowUpRight } from "react-icons/fi";

const page = () => {
  const plan = investments;

  return (
    <div className="min-h-screen bg-[#020617] text-white p-4 md:p-8 lg:p-12 relative overflow-hidden">
      {/* Background Neon Ambience */}
      <div className="absolute top-0 left-1/4 w-full max-w-3xl h-[400px] bg-blue-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-full max-w-3xl h-[400px] bg-indigo-600/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-12 md:space-y-20">
        
        {/* --- 1. INTRO SECTION --- */}
        <section className="flex flex-col lg:flex-row justify-between items-start gap-10 border-b border-slate-800/60 pb-12">
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500/80">
                Digital Asset Protocols // v3.0
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-[0.85]">
              Crypto <br />
              <span className="text-slate-600">Liquidity Nodes</span>
            </h1>
            
            <p className="text-slate-400 text-sm md:text-lg leading-relaxed font-medium max-w-xl">
              Access decentralized yield-bearing strategies and automated liquidity 
              provisioning. Deploy capital into high-integrity crypto protocols 
              verified by our proprietary risk-engine.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <StatusBadge icon={<FiShield className="text-blue-500" />} text="Multi-Sig Verified" />
              <StatusBadge icon={<FiGlobe className="text-emerald-500" />} text="Cross-Chain Active" />
              <StatusBadge icon={<FiCpu className="text-amber-500" />} text="Auto-Compounding" />
            </div>
          </div>

          {/* Institutional Note */}
          <div className="w-full lg:w-72 bg-slate-900/30 backdrop-blur-sm p-6 rounded-[2rem] border border-slate-800/50 shadow-2xl">
             <div className="flex justify-between items-start mb-4">
                <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Market Context</p>
                <FiArrowUpRight className="text-slate-500" />
             </div>
             <div className="space-y-3">
                <div className="flex justify-between border-b border-slate-800/50 pb-2">
                   <span className="text-[10px] text-slate-500 font-bold uppercase">BTC Dominance</span>
                   <span className="text-[10px] text-white font-mono">52.4%</span>
                </div>
                <div className="flex justify-between">
                   <span className="text-[10px] text-slate-500 font-bold uppercase">Gas Avg</span>
                   <span className="text-[10px] text-emerald-400 font-mono italic">Optimal</span>
                </div>
             </div>
          </div>
        </section>

        {/* --- 2. INVESTMENT PLANS GRID --- */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black italic tracking-tight uppercase">
                Active <span className="text-blue-500">Vaults</span>
              </h2>
              <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.3em] mt-1">
                Select a vault to view smart contract parameters
              </p>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-slate-800 to-transparent hidden md:block mb-2 ml-6" />
          </div>

          {/* THE RESPONSIVE GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8">
            {plan.map((investment) => (
              <div key={investment.id} className="transition-all duration-300 hover:-translate-y-2">
                <CryptoInvestmentCard plan={investment} />
              </div>
            ))}
          </div>
        </section>

        {/* --- 3. SYSTEM DISCLAIMER --- */}
        <footer className="pt-20 pb-10">
          <div className="max-w-4xl mx-auto bg-slate-950/40 rounded-2xl p-6 border border-slate-900/50 backdrop-blur-md">
            <div className="flex items-center gap-2 mb-4">
              <FiAlertTriangle className="text-amber-500 text-xs" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Crypto Asset Risk Disclosure</span>
            </div>
            
            <div className="space-y-4 text-[9px] md:text-[10px] leading-relaxed text-slate-600 font-medium uppercase tracking-tighter">
              <p>
                Interacting with decentralized protocols involves significant technical and financial risk. Smart contract vulnerabilities, oracle failures, and extreme market volatility can lead to total loss of capital. APY figures are dynamic and calculated based on current protocol load. 
              </p>
              <p>
                This interface does not constitute financial advice. All crypto-asset deployments are executed via non-custodial smart contracts. Ensure you have verified the contract addresses before initializing any transaction.
              </p>
              <p className="text-slate-800 pt-2 border-t border-slate-900">
                REG_TOKEN: {Math.random().toString(36).substr(2, 10).toUpperCase()} // NODE_LATENCY: 18ms // PROTOCOL: V3_FINAL
              </p>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
};

/* --- Helper Component --- */
function StatusBadge({ icon, text }) {
  return (
    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-900/40 px-3 py-1.5 rounded-lg border border-slate-800/60">
      {icon} {text}
    </div>
  );
}

export default page;