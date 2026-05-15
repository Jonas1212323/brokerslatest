"use client"
import { useState } from "react";
import ExpertTraderCard from "@/app/components/ExpertTraderCard";
import traders from "../../json/tradingexperts.json"
import { GoDot } from "react-icons/go";
import { BiShield, BiInfoCircle, BiChevronLeft, BiChevronRight } from "react-icons/bi";
import { CgChart, CgArrowLeft } from "react-icons/cg";
import { useRouter } from "next/navigation";
const Page = () => {
  const router = useRouter();
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; 
  
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTraders = traders.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(traders.length / itemsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 p-4 sm:p-8 lg:p-12 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-10">
        
        {/* HEADER SECTION */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-slate-800 pb-10">
          <div className="w-full md:w-auto">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500">Signal Intelligence</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black italic tracking-tighter text-white uppercase leading-none">
              Expert <span className="text-slate-600">Traders</span>
            </h1>
            <p className="text-slate-500 text-xs font-medium mt-3 tracking-wide max-w-xl leading-relaxed italic">
              Select a verified professional to synchronize your portfolio. Each expert is evaluated based on multi-quarter profitability and risk management.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="flex items-center gap-6 border border-slate-800 bg-slate-900/40 backdrop-blur-md px-6 py-3 rounded-2xl shadow-xl">
               <div className="flex flex-col">
                  <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Active Pool</span>
                  <span className="text-sm font-bold text-white uppercase tracking-tight">{traders.length} Pro Nodes</span>
               </div>
               <div className="w-[1px] bg-slate-800 h-8" />
               <div className="flex flex-col">
                  <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Global Status</span>
                  <span className="text-sm font-bold text-emerald-400 uppercase tracking-tight">Sync Ready</span>
               </div>
            </div>
            
            <button
              onClick={() => router.back()}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-950 border border-slate-800 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white hover:border-slate-600 transition-all active:scale-95"
            >
              <CgArrowLeft className="text-lg" />
              Terminal
            </button>
          </div>
        </header>

        {/* VERIFICATION BAR */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-12 py-2">
          <div className="flex items-center gap-3 text-blue-500/80">
            <BiShield className="text-xl" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Institutional Verification Active</span>
          </div>
          <div className="flex items-center gap-3 text-emerald-500/80">
            <CgChart className="text-xl" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Historical Audit Confirmed</span>
          </div>
        </div>

        {/* GRID SECTION */}
        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentTraders.map((expert) => (
              <div key={expert.id} className="group relative">
                <div className="absolute inset-0 bg-blue-600/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[40px]" />
                <div className="relative transform transition-all duration-500 group-hover:-translate-y-2">
                  <ExpertTraderCard expert={expert} />
                </div>
              </div>
            ))}
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="mt-16 flex flex-col items-center gap-6">
              <div className="flex items-center gap-3 bg-slate-900/50 p-2 rounded-[22px] border border-slate-800 backdrop-blur-sm">
                <button
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-500 disabled:opacity-10 transition-all hover:text-white hover:border-slate-600"
                >
                  <BiChevronLeft size={24} />
                </button>

                <div className="flex gap-2">
                  {[...Array(totalPages)].map((_, index) => (
                    <button
                      key={index + 1}
                      onClick={() => paginate(index + 1)}
                      className={`w-11 h-11 rounded-xl text-[10px] font-black transition-all border ${
                        currentPage === index + 1
                          ? "bg-blue-600 border-blue-400 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]"
                          : "bg-slate-950 border-slate-800 text-slate-600 hover:text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      {(index + 1).toString().padStart(2, '0')}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-500 disabled:opacity-10 transition-all hover:text-white hover:border-slate-600"
                >
                  <BiChevronRight size={24} />
                </button>
              </div>
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] italic">
                Registry Index: {currentPage} / {totalPages}
              </span>
            </div>
          )}
        </section>

        {/* FOOTER DISCLAIMER */}
        <footer className="mt-24 pt-12 border-t border-slate-800/50">
          <div className="bg-slate-900/20 border border-slate-800/60 rounded-[32px] p-8 md:p-10 backdrop-blur-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-600/50 to-transparent" />
            
            <div className="flex items-start gap-5">
              <BiInfoCircle className="text-blue-500 text-2xl flex-shrink-0" />
              <div className="space-y-6">
                <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-white">
                  Risk Disclosure & Regulatory Notice
                </h4>
                <p className="text-[11px] leading-relaxed text-slate-500 font-medium italic">
                  Trading in financial markets involves significant risk. The "Experts" listed above are verified based on historical performance data. 
                  Synchronizing with these accounts does not guarantee profit. Past performance is not indicative of future results. 
                  Deploy capital responsibly within your defined risk tolerance.
                </p>
                <div className="flex flex-wrap gap-y-4 gap-x-10">
                   <div className="flex flex-col gap-1">
                      <span className="text-[8px] font-black text-slate-700 uppercase tracking-widest">Reference ID</span>
                      <span className="text-[9px] font-bold text-slate-500 font-mono uppercase tracking-widest">TR-EXPERT-PR-2026</span>
                   </div>
                   <div className="flex flex-col gap-1">
                      <span className="text-[8px] font-black text-slate-700 uppercase tracking-widest">Node Status</span>
                      <span className="text-[9px] font-bold text-slate-500 font-mono uppercase tracking-widest">Secure Transmission</span>
                   </div>
                   <div className="flex flex-col gap-1">
                      <span className="text-[8px] font-black text-slate-700 uppercase tracking-widest">Terminal Version</span>
                      <span className="text-[9px] font-bold text-slate-500 font-mono uppercase tracking-widest">4.2.0-STABLE</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
          <p className="text-center mt-10 text-[9px] font-black uppercase tracking-[0.5em] text-slate-700 opacity-30">
            End-to-End Encrypted Deployment • Neural Signal Network
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Page;