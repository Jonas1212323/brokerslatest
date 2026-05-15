"use client";
import { useState } from "react";
import Tradingbotcard from "@/app/components/Tradingbotcard";
import bots from "../json/bots.json";
import { FiCpu, FiShield, FiAlertTriangle, FiInfo, FiActivity, FiChevronLeft, FiChevronRight } from "react-icons/fi";



const TradingBotsPage = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6; 

    const totalPages = Math.ceil(bots.length / itemsPerPage);
    const indexOfLastBot = currentPage * itemsPerPage;
    const indexOfFirstBot = indexOfLastBot - itemsPerPage;
    const currentBots = bots.slice(indexOfFirstBot, indexOfLastBot);

    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-[#020617] text-slate-200 p-4 sm:p-8 lg:p-12 relative overflow-hidden selection:bg-blue-500/30">
            {/* Background Ambient Glows */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
                <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto space-y-12">
                
                {/* 1. HEADER SECTION */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-slate-800 pb-12">
                    <div className="w-full md:w-auto">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="h-10 w-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-[0_0_15px_rgba(37,99,235,0.2)]">
                                <FiCpu className="animate-pulse" size={20} />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500">Neural Network Hub</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-black italic tracking-tighter text-white uppercase leading-none">
                            Trading <span className="text-slate-600">Systems</span>
                        </h1>
                        <p className="text-slate-500 text-sm font-medium mt-4 tracking-wide max-w-xl leading-relaxed italic">
                            Select and deploy proprietary algorithmic nodes. Each bot is calibrated for specific market conditions and risk-to-reward parameters.
                        </p>
                    </div>

                    {/* System Status Indicators */}
                    <div className="flex w-full md:w-auto justify-between sm:justify-start gap-4 sm:gap-8 border border-slate-800 bg-slate-900/40 backdrop-blur-md p-5 rounded-[24px] shadow-xl">
                        <StatusIndicator label="API Status" value="Online" color="text-emerald-400" />
                        <div className="w-[1px] bg-slate-800 h-10 hidden sm:block" />
                        <StatusIndicator label="Latency" value="12ms" color="text-blue-400" />
                        <div className="w-[1px] bg-slate-800 h-10 hidden sm:block" />
                        <StatusIndicator label="Total Nodes" value={bots.length.toString().padStart(2, '0')} color="text-white" />
                    </div>
                </header>

                {/* 2. BOT GRID SECTION */}
                <section className="space-y-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <FiActivity className="text-blue-500" />
                            <h2 className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">Available Protocol Payloads</h2>
                        </div>
                        <div className="h-px bg-slate-800 flex-1 ml-6 hidden md:block" />
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {currentBots.map((bot, index) => (
                            <div key={index} className="group relative">
                                {/* Subtle hover glow behind the card */}
                                <div className="absolute inset-0 bg-blue-600/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[40px]" />
                                <div className="relative transform transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
                                    <Tradingbotcard bot={bot} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* PAGINATION CONTROLS */}
                    {totalPages > 1 && (
                        <div className="mt-16 flex flex-col items-center gap-6">
                            <div className="flex items-center gap-3 bg-slate-900/50 p-2 rounded-[22px] border border-slate-800 backdrop-blur-sm">
                                <button 
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-500 disabled:opacity-10 transition-all hover:text-white hover:border-slate-600"
                                >
                                    <FiChevronLeft size={20} />
                                </button>

                                <div className="flex gap-2">
                                    {[...Array(totalPages)].map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handlePageChange(i + 1)}
                                            className={`w-11 h-11 rounded-xl text-[10px] font-black transition-all border ${
                                                currentPage === i + 1 
                                                ? "bg-blue-600 border-blue-400 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]" 
                                                : "bg-slate-950 border-slate-800 text-slate-600 hover:text-slate-300 hover:border-slate-700"
                                            }`}
                                        >
                                            {(i + 1).toString().padStart(2, '0')}
                                        </button>
                                    ))}
                                </div>

                                <button 
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-500 disabled:opacity-10 transition-all hover:text-white hover:border-slate-600"
                                >
                                    <FiChevronRight size={20} />
                                </button>
                            </div>
                            <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] italic">
                                Sequence Index: {currentPage} / {totalPages}
                            </span>
                        </div>
                    )}
                </section>

                {/* 3. PROFESSIONAL DISCLAIMER SECTION */}
                <footer className="mt-24 pt-12 border-t border-slate-800/50">
                    <div className="bg-slate-900/20 border border-slate-800/60 rounded-[32px] p-8 md:p-10 backdrop-blur-xl relative overflow-hidden">
                        {/* Interior accent line */}
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-600/50 to-transparent" />
                        
                        <div className="flex items-center gap-3 mb-6 text-amber-500/80">
                            <FiAlertTriangle size={18} className="animate-pulse" />
                            <h3 className="text-[11px] font-black uppercase tracking-[0.3em]">Institutional Risk Disclosure</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[11px] leading-relaxed text-slate-500 font-medium italic">
                            <p>
                                Trading automated financial instruments involves a high level of risk and may not be suitable for all investors. 
                                The high degree of leverage can work against you as well as for you.
                            </p>
                            <p>
                                Past performance is not indicative of future results. No representation is being made that any account will 
                                or is likely to achieve profits or losses similar to those discussed on this platform.
                            </p>
                        </div>

                        <div className="mt-8 pt-8 border-t border-slate-800/40 flex flex-col md:flex-row justify-between items-center gap-6">
                            <div className="flex items-center gap-3 opacity-60">
                                <FiShield className="text-blue-500" />
                                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">End-to-End Encrypted Deployment</span>
                            </div>
                            <div className="flex items-center gap-3 px-5 py-2.5 bg-slate-950 rounded-full border border-slate-800 shadow-inner">
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse shadow-[0_0_8px_#3b82f6]" />
                                <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] italic">OMNI Terminal v4.2 Active</span>
                            </div>
                        </div>
                    </div>
                    <p className="text-center mt-10 text-[9px] font-black uppercase tracking-[0.5em] text-slate-700 opacity-30">
                        Authorized Access Only • Secure Algorithmic Environment
                    </p>
                </footer>
            </div>
        </div>
    );
};

function StatusIndicator({ label, value, color }) {
    return (
        <div className="flex flex-col gap-1">
            <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{label}</span>
            <span className={`text-sm font-mono font-bold uppercase tracking-tighter ${color}`}>{value}</span>
        </div>
    );
}

export default TradingBotsPage;