import PurchaseTable from "@/app/components/PurchaseTable";
import { getUserPurchases } from "../../api/lib/getUserPurchases";
import { FiDatabase, FiActivity, FiShield, FiCpu, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Link from "next/link";



const page = async ({ searchParams }) => {
  const data = await getUserPurchases();
  const purchases = data ? JSON.parse(JSON.stringify(data)) : [];

  const currentPage = Number((await searchParams).page) || 1;
  const itemsPerPage = 8;
  const totalPages = Math.ceil(purchases.length / itemsPerPage);
  
  const paginatedPurchases = purchases.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalActive = purchases.length;
  const totalVolume = purchases.reduce((acc, curr) => acc + parseFloat(curr.amount || 0), 0);

  return (
    <div className="min-h-screen bg-[#020617] p-4 md:p-8 lg:p-12 relative overflow-x-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-[-5%] right-[-5%] w-[400px] h-[400px] bg-blue-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-indigo-600/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <header className="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-8 border-b border-slate-800/60 pb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500">System Registry</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter text-white uppercase leading-none">
              Asset <span className="text-slate-700">Inventory</span>
            </h1>
            <p className="text-slate-500 text-xs font-medium mt-4 italic max-w-md">
              Encrypted record of all active nodes, capital commitments, and historical performance metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full xl:w-auto">
            <HeaderStat icon={<FiCpu className="text-blue-500" />} label="Active Nodes" value={totalActive.toString().padStart(2, '0')} />
            <HeaderStat icon={<FiActivity className="text-emerald-500" />} label="Committed Capital" value={`$${totalVolume.toLocaleString()}`} />
          </div>
        </header>

        {/* Main Table Section */}
        <section className="bg-slate-900/20 border border-slate-800/60 rounded-[32px] overflow-hidden shadow-2xl backdrop-blur-xl relative">
          {/* Subtle Scanline Overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />

          <div className="p-5 md:px-8 border-b border-slate-800/60 flex items-center justify-between bg-slate-950/40">
            <div className="flex items-center gap-3">
              <FiDatabase className="text-slate-500" />
              <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Database Entry: <span className="text-blue-500/80">PURCH_HISTORY_v4.2</span></h2>
            </div>
            <div className="hidden sm:block h-1.5 w-24 bg-slate-800 rounded-full overflow-hidden">
               <div className="h-full w-2/3 bg-blue-600/40 animate-pulse" />
            </div>
          </div>

          <div className="p-2 md:p-6">
            <PurchaseTable initialPurchases={paginatedPurchases} />
          </div>

          {/* SERVER-SIDE PAGINATION CONTROLS */}
          <div className="p-6 border-t border-slate-800/60 bg-slate-950/40 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
               <div className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Index: {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, totalActive)}
               </div>
               <p className="text-[9px] font-bold text-slate-600 uppercase tracking-[0.2em]">
                 Total Assets Discovered: {totalActive}
               </p>
            </div>
            
            <div className="flex items-center gap-3">
              <Link
                href={`?page=${Math.max(1, currentPage - 1)}`}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-800 bg-slate-950 transition-all text-[10px] font-black uppercase tracking-widest ${currentPage <= 1 ? 'opacity-10 pointer-events-none' : 'hover:border-slate-500 hover:text-white text-slate-400'}`}
              >
                <FiChevronLeft /> Prev
              </Link>

              <div className="flex items-center gap-2 px-4">
                <span className="text-[11px] font-black text-blue-500 font-mono">
                  {currentPage.toString().padStart(2, '0')}
                </span>
                <span className="text-[9px] font-black text-slate-700 uppercase">/</span>
                <span className="text-[11px] font-black text-slate-500 font-mono">
                  {totalPages.toString().padStart(2, '0')}
                </span>
              </div>

              <Link
                href={`?page=${Math.min(totalPages, currentPage + 1)}`}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-800 bg-slate-950 transition-all text-[10px] font-black uppercase tracking-widest ${currentPage >= totalPages ? 'opacity-10 pointer-events-none' : 'hover:border-slate-500 hover:text-white text-slate-400'}`}
              >
                Next <FiChevronRight />
              </Link>
            </div>
          </div>
        </section>

        <footer className="flex flex-col items-center gap-4 pt-10 border-t border-slate-900">
          <div className="flex items-center gap-3 opacity-40">
            <FiShield className="text-blue-500" size={14} />
            <p className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-500">
              End-to-end encrypted session. Neural Node ID: {Math.random().toString(16).slice(2, 10).toUpperCase()}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

function HeaderStat({ icon, label, value }) {
  return (
    <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl min-w-[200px] shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-1 h-full bg-slate-800 group-hover:bg-blue-600 transition-colors" />
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 group-hover:border-blue-500/30 transition-all">
          {icon}
        </div>
        <span className="text-[8px] font-black text-slate-600 uppercase tracking-[0.2em] group-hover:text-slate-400 transition-colors">{label}</span>
      </div>
      <p className="text-2xl font-black text-white italic tracking-tighter ml-1">{value}</p>
    </div>
  );
}

export default page;