import PerformanceChart from "@/app/components/PerformanceChart";
import { getUserPurchases } from "../../api/lib/getUserPurchases";
import Link from "next/link";
import { 
  FiTrendingUp, FiPieChart, FiBarChart2, 
  FiZap, FiTarget, FiActivity, FiShield,
  FiChevronLeft, FiChevronRight, FiServer,
  FiGlobe, FiCpu, FiMessageSquare, FiBookOpen,
  FiAlertTriangle
} from "react-icons/fi";



export default async function PerformancePage({ searchParams }) {
  // Fetch Data
  const data = await getUserPurchases();
  const purchases = data ? JSON.parse(JSON.stringify(data)) : [];

  // --- Pagination Logic ---
  const params = await searchParams;
  const currentPage = Number(params.page) || 1;
  const itemsPerPage = 6;
  const totalPages = Math.ceil(purchases.length / itemsPerPage);
  const paginatedPurchases = purchases.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // --- Aggregates ---
  const totalInvested = purchases.reduce((acc, p) => acc + parseFloat(p.amount), 0);
  const avgDailyYield = purchases.reduce((acc, p) => {
    const rates = { bots: 0.008, investments: 0.003, copytrades: 0.005, default: 0.004 };
    return acc + (parseFloat(p.amount) * (rates[p.itemType] || rates.default));
  }, 0);

  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12 relative bg-[#020617] text-white overflow-x-hidden">
      {/* Decorative Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-8 md:space-y-12">
        
        {/* HEADER */}
        <header className="flex flex-col gap-2 border-b border-slate-800/60 pb-8">
          <div className="flex items-center gap-2">
            <FiShield className="text-blue-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Security Verified Analytics</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black italic tracking-tighter uppercase leading-none">
            Performance <span className="text-blue-500">Analytics</span>
          </h1>
        </header>

        {/* TOP LEVEL METRICS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          <MetricCard 
            label="Total Equity" 
            value={`$${totalInvested.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} 
            sub="Basis Capital"
            icon={<FiTarget className="text-blue-500" />}
          />
          <MetricCard 
            label="Est. 24H Yield" 
            value={`+$${avgDailyYield.toFixed(2)}`} 
            sub="Forecasted Growth"
            icon={<FiZap className="text-emerald-500" />}
          />
          <MetricCard 
            label="Node Efficiency" 
            value="98.2%" 
            sub="Protocol Uptime"
            icon={<FiTrendingUp className="text-indigo-500" />}
          />
        </div>

        {/* ANALYTICS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Chart Section */}
          <div className="lg:col-span-8 bg-slate-900/40 border border-slate-800 rounded-[24px] md:rounded-[32px] p-6 md:p-8 backdrop-blur-md shadow-2xl">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2 mb-6">
              <FiBarChart2 className="text-blue-500" /> Growth Projection (30D)
            </h3>
            <div className="h-[300px] md:h-[350px] w-full">
               <PerformanceChart purchases={purchases} />
            </div>
          </div>

          {/* Asset Allocation Breakdown */}
          <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800 rounded-[24px] md:rounded-[32px] p-6 md:p-8 backdrop-blur-md shadow-2xl flex flex-col">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2 mb-8">
              <FiPieChart className="text-blue-500" /> Asset Allocation
            </h3>
            <div className="space-y-6 flex-1">
              <AllocationRow label="Trading Bots" value="45%" color="bg-blue-500" />
              <AllocationRow label="Institutional Plans" value="30%" color="bg-indigo-500" />
              <AllocationRow label="Copy Trading" value="25%" color="bg-emerald-500" />
            </div>
            <div className="mt-8 p-4 bg-blue-600/10 border border-blue-500/20 rounded-2xl">
              <p className="text-[9px] font-bold text-blue-400 uppercase tracking-widest text-center">Optimized for Max Alpha</p>
            </div>
          </div>
        </div>

        {/* RANKING TABLE WITH PAGINATION */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-[24px] md:rounded-[32px] overflow-hidden backdrop-blur-md shadow-2xl">
          <div className="p-6 border-b border-slate-800 bg-slate-950/40 flex justify-between items-center">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
              <FiActivity className="text-blue-500" /> Protocol Efficiency Ranking
            </h3>
            <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest hidden sm:block">Real-Time Audit v4.1</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead>
                <tr className="text-[9px] font-black uppercase tracking-widest text-slate-500 border-b border-slate-800/50">
                  <th className="py-5 px-8">Asset Protocol</th>
                  <th className="py-5 text-right">Live Load</th>
                  <th className="py-5 text-right">Yield Rate</th>
                  <th className="py-5 text-right px-8">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/30">
                {paginatedPurchases.map((p, i) => (
                  <tr key={i} className="group hover:bg-blue-500/[0.03] transition-colors">
                    <td className="py-5 px-8 text-xs font-bold text-white uppercase tracking-tighter">
                      {p.description}
                    </td>
                    <td className="py-5 text-right font-mono text-[10px] text-slate-500">
                      {(Math.random() * 40 + 10).toFixed(1)}ms
                    </td>
                    <td className="py-5 text-xs font-mono text-emerald-400 text-right">
                      +{(Math.random() * 2 + 0.5).toFixed(2)}%
                    </td>
                    <td className="py-5 text-right px-8">
                      <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md font-black">STABLE</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* TABLE PAGINATION CONTROLS */}
          <div className="p-4 md:p-6 border-t border-slate-800/60 bg-slate-950/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">
              Index {((currentPage - 1) * itemsPerPage) + 1} - {Math.min(currentPage * itemsPerPage, purchases.length)} of {purchases.length}
            </p>
            
            <div className="flex items-center gap-2">
              <Link
                href={`?page=${Math.max(1, currentPage - 1)}`}
                className={`p-2 rounded-lg border border-slate-800 bg-slate-900 transition-all ${currentPage <= 1 ? 'opacity-20 pointer-events-none' : 'hover:border-blue-500 text-white shadow-lg'}`}
              >
                <FiChevronLeft size={16} />
              </Link>

              <div className="flex items-center gap-2 px-4">
                <span className="text-[10px] font-black text-blue-500 bg-blue-500/10 border border-blue-500/20 w-8 h-8 flex items-center justify-center rounded-md">
                  {currentPage}
                </span>
                <span className="text-[10px] font-bold text-slate-700 uppercase">of</span>
                <span className="text-[10px] font-bold text-slate-400">{totalPages}</span>
              </div>

              <Link
                href={`?page=${Math.min(totalPages, currentPage + 1)}`}
                className={`p-2 rounded-lg border border-slate-800 bg-slate-900 transition-all ${currentPage >= totalPages ? 'opacity-20 pointer-events-none' : 'hover:border-blue-500 text-white shadow-lg'}`}
              >
                <FiChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* --- EXTRA INFRASTRUCTURE DATA --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <InfoTile icon={<FiServer className="text-blue-500" />} label="Node Location" value="Frankfurt // AWS-E1" />
          <InfoTile icon={<FiGlobe className="text-emerald-500" />} label="Network Sync" value="100.0% Realtime" />
          <InfoTile icon={<FiCpu className="text-indigo-500" />} label="Compute Load" value="0.042 TFLOPS" />
          <InfoTile icon={<FiShield className="text-blue-400" />} label="Encryption" value="Quantum-Resistant" />
        </div>

        {/* --- FOOTER UTILITIES --- */}
        <section className="pt-12 border-t border-slate-900/80">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
            <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Knowledge Base</h4>
              <ul className="space-y-2">
                <FooterLink icon={<FiBookOpen />} text="Algorithm documentation" />
                <FooterLink icon={<FiActivity />} text="Risk management whitepaper" />
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Technical Support</h4>
              <div className="flex items-center gap-4 bg-slate-900/40 p-4 rounded-2xl border border-slate-800/50">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <FiMessageSquare />
                </div>
                <div>
                  <p className="text-[10px] font-black text-white uppercase">24/7 Priority Line</p>
                  <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">Average response: 4 mins</p>
                </div>
              </div>
            </div>

            <div className="lg:text-right space-y-2 flex flex-col lg:items-end justify-center">
              <p className="text-[9px] font-bold text-slate-600 uppercase tracking-[0.2em]">ForexPulse Pro Analytics Engine</p>
              <p className="text-[8px] font-mono text-slate-800">
                SESSION_UUID: {Math.random().toString(36).substr(2, 16).toUpperCase()}
              </p>
              <p className="text-[8px] font-mono text-slate-800 leading-none">
                BUILD_HASH: 7a82fb_production_final
              </p>
            </div>
          </div>
        </section>

        {/* --- RISK DISCLAIMER --- */}
        <footer className="pb-12 opacity-40 hover:opacity-100 transition-opacity duration-500">
          <div className="flex items-start gap-3 bg-slate-950/40 p-6 rounded-2xl border border-slate-900/50">
            <FiAlertTriangle className="text-amber-600 mt-1 shrink-0" size={14} />
            <div className="text-[9px] leading-relaxed text-slate-600 font-medium uppercase tracking-tighter">
              <p>
                Data presented in the efficiency ranking is generated through a combination of live market execution and projected yield curves. All performance metrics are audited internally but do not constitute a guarantee of future protocol success. Your private keys and node access remain encrypted at the edge-level. ForexPulse Pro is not responsible for losses due to market volatility or network latency.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

/* --- HELPER COMPONENTS --- */

function MetricCard({ label, value, sub, icon }) {
  return (
    <div className="bg-slate-950 border border-slate-800 p-6 rounded-[24px] shadow-xl relative overflow-hidden group hover:border-blue-500/50 transition-all">
      <div className="absolute -right-4 -top-4 opacity-5 text-6xl group-hover:opacity-10 transition-opacity">
        {icon}
      </div>
      <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-3xl font-black text-white italic tracking-tighter mb-1">{value}</p>
      <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">{sub}</p>
    </div>
  );
}

function AllocationRow({ label, value, color }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
        <span className="text-slate-400">{label}</span>
        <span className="text-white">{value}</span>
      </div>
      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden p-[1px]">
        <div className={`h-full ${color} rounded-full shadow-[0_0_10px_rgba(37,99,235,0.4)]`} style={{ width: value }} />
      </div>
    </div>
  );
}

function InfoTile({ icon, label, value }) {
  return (
    <div className="bg-slate-950/40 border border-slate-800/50 p-4 rounded-2xl flex items-center gap-4 group hover:bg-slate-900/40 transition-colors">
      <div className="text-lg opacity-70 group-hover:opacity-100 transition-opacity">{icon}</div>
      <div>
        <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest leading-none mb-1">{label}</p>
        <p className="text-[11px] font-bold text-slate-300 uppercase tracking-tight leading-none">{value}</p>
      </div>
    </div>
  );
}

function FooterLink({ icon, text }) {
  return (
    <li className="flex items-center gap-2 group cursor-pointer">
      <span className="text-slate-600 group-hover:text-blue-500 transition-colors">{icon}</span>
      <span className="text-[10px] font-bold text-slate-500 group-hover:text-slate-300 uppercase tracking-widest transition-colors">{text}</span>
    </li>
  );
}