"use client";

import { useState, useEffect, useMemo } from "react";
import { 
  FiArrowUpRight, FiArrowDownLeft, FiSearch, 
  FiDownload, FiClock, FiShield, FiChevronLeft, FiChevronRight 
} from "react-icons/fi";


export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await fetch("/api/transactions");
        const data = await res.json();
        setTransactions(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to load transactions");
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case "success": return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "failed": return "bg-red-500/10 text-red-500 border-red-500/20";
      default: return "bg-amber-500/10 text-amber-500 border-amber-500/20";
    }
  };

  // 1. Filter data based on search
  const filteredData = useMemo(() => {
    return transactions.filter(t => 
      t.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.referenceId?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [transactions, searchTerm]);

  // 2. Calculate pagination slices
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [filteredData, currentPage, itemsPerPage]);

  // Reset to page 1 when searching
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, itemsPerPage]);

  if (loading) return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center text-slate-500 font-black tracking-widest uppercase text-xs">
      Decrypting Ledger...
    </div>
  );

  return (
    <div className="min-h-screen bg-[#020617] p-4 md:p-10 text-white">
      <div className="max-w-6xl mx-auto space-y-6 md:space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tighter">TRANSACTION HISTORY</h1>
            <p className="text-slate-500 text-[9px] md:text-[10px] uppercase font-bold tracking-[0.3em] mt-1">
              Internal Ledger // Verified Node Activity
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="relative flex-1 md:flex-none">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input 
                type="text"
                placeholder="Search..."
                className="bg-slate-900/50 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs focus:border-blue-500 outline-none transition-all w-full md:w-64"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="p-2.5 bg-slate-900/50 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors shrink-0">
              <FiDownload />
            </button>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block bg-slate-900/40 border border-slate-800 rounded-[32px] overflow-hidden backdrop-blur-md">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800/50 bg-slate-900/20">
                <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Date & Time</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Description</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Reference ID</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/30">
              {paginatedData.length > 0 ? (
                paginatedData.map((t) => (
                  <TableRow key={t.id} t={t} getStatusStyle={getStatusStyle} />
                ))
              ) : <EmptyState colSpan={5} />}
            </tbody>
          </table>
        </div>

        {/* Mobile/Tablet Card View */}
        <div className="lg:hidden space-y-4">
          {paginatedData.length > 0 ? (
            paginatedData.map((t) => (
              <div key={t.id} className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 backdrop-blur-md">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${t.type === 'credit' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                      {t.type === 'credit' ? <FiArrowDownLeft size={16} /> : <FiArrowUpRight size={16} />}
                    </div>
                    <div>
                      <p className="text-xs font-black text-white uppercase tracking-tight">{t.description}</p>
                      <p className="text-[10px] text-slate-500 font-mono">
                        {new Date(t.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border ${getStatusStyle(t.status)}`}>
                    {t.status}
                  </span>
                </div>
                <div className="flex items-end justify-between pt-4 border-t border-slate-800/50">
                   <code className="text-[10px] text-slate-500 font-mono">{t.referenceId || "N/A"}</code>
                   <p className={`text-lg font-black font-mono ${t.type === 'credit' ? 'text-emerald-400' : 'text-slate-200'}`}>
                    {t.type === 'credit' ? '+' : '-'}${parseFloat(t.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
            ))
          ) : <EmptyState />}
        </div>

        {/* PAGINATION CONTROLS */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-950/40 p-4 rounded-2xl border border-slate-800/50">
          <div className="flex items-center gap-4 order-2 md:order-1">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Show</p>
            <select 
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
              className="bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-bold px-2 py-1 outline-none focus:border-blue-500"
            >
              {[10, 20, 50].map(size => <option key={size} value={size}>{size}</option>)}
            </select>
          </div>

          <div className="flex items-center gap-2 order-1 md:order-2">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 disabled:opacity-20 hover:text-white transition-all"
            >
              <FiChevronLeft />
            </button>
            
            <div className="flex items-center gap-1">
              <span className="text-[10px] font-black text-blue-500 px-3 py-1 bg-blue-500/10 rounded-md border border-blue-500/20">
                {currentPage}
              </span>
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest px-1">of</span>
              <span className="text-[10px] font-black text-slate-400">
                {totalPages || 1}
              </span>
            </div>

            <button 
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage(p => p + 1)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 disabled:opacity-20 hover:text-white transition-all"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
        
        {/* Footer Note */}
        <div className="pt-4 flex items-center justify-center gap-2 text-slate-600">
          <FiShield className="text-[10px]" />
          <p className="text-[9px] font-bold uppercase tracking-tighter text-center">
            End-to-End Encrypted Financial Logs // v3.1.0
          </p>
        </div>
      </div>
    </div>
  );
}

/* Helper Components */
function TableRow({ t, getStatusStyle }) {
  return (
    <tr className="group hover:bg-blue-600/[0.02] transition-colors">
      <td className="px-6 py-6">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${t.type === 'credit' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
            {t.type === 'credit' ? <FiArrowDownLeft size={16} /> : <FiArrowUpRight size={16} />}
          </div>
          <div>
            <p className="text-xs font-bold text-slate-200">{new Date(t.createdAt).toLocaleDateString()}</p>
            <p className="text-[10px] text-slate-500 font-mono">
              {new Date(t.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>
      </td>
      <td className="px-6 py-6">
        <p className="text-xs font-black text-white tracking-tight uppercase">{t.description}</p>
      </td>
      <td className="px-6 py-6 font-mono text-[10px] text-slate-400">{t.referenceId || "N/A"}</td>
      <td className="px-6 py-6">
        <span className={`px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-widest border ${getStatusStyle(t.status)}`}>
          {t.status}
        </span>
      </td>
      <td className="px-6 py-6 text-right">
        <p className={`text-sm font-black font-mono ${t.type === 'credit' ? 'text-emerald-400' : 'text-slate-200'}`}>
          {t.type === 'credit' ? '+' : '-'}${parseFloat(t.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </p>
      </td>
    </tr>
  );
}

function EmptyState({ colSpan }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-6 py-20 text-center">
        <div className="flex flex-col items-center opacity-30">
          <FiClock size={40} className="mb-4" />
          <p className="text-xs font-black tracking-widest uppercase">No Records Found</p>
        </div>
      </td>
    </tr>
  );
}