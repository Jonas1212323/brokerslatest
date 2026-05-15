import Link from 'next/link';
import React from 'react';
import { HiUsers } from "react-icons/hi";
import { FaShieldAlt, FaChartLine } from "react-icons/fa";
import { MdOutlineRefresh, MdSearch } from "react-icons/md";
import { LuCopy } from "react-icons/lu";
import { FiActivity, FiCpu } from "react-icons/fi";

const CopyTradePage = () => {
    return (
        <div className="min-h-screen bg-[#020617] text-slate-200 p-4 sm:p-8 lg:p-12 relative overflow-hidden">
            {/* Background Ambient Glows */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
                <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto space-y-10">
                
                {/* Header Section */}
                <div className='flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-slate-800 pb-10'>
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <div className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500">Portfolio Mirroring</span>
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-black italic tracking-tighter text-white uppercase leading-none">
                            Copy <span className="text-slate-600">Trading</span>
                        </h1>
                        <p className="text-slate-500 text-xs font-medium mt-3 tracking-wide max-w-xl leading-relaxed italic">
                            Monitor your synchronized positions and track the real-time performance of your selected expert nodes.
                        </p>
                    </div>

                    <div className="flex flex-col xs:flex-row w-full sm:w-auto gap-4">
                        <Link href="/dashboard/copytrade/trading-experts" 
                            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-[0_10px_30px_rgba(37,99,235,0.2)] flex items-center justify-center gap-2 transition-all active:scale-95">
                            <HiUsers className="text-lg" /> Browse Experts
                        </Link>
                        <Link href="/dashboard/copytrade" 
                            className="bg-slate-950 hover:bg-slate-900 text-slate-400 border border-slate-800 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all">
                            <MdOutlineRefresh size={18} /> Refresh Hub
                        </Link>
                    </div>
                </div>

                {/* Stats Overview Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard title="Active Copies" value="00" subtitle="Synced Nodes" icon={<FiCpu />} />
                    <StatCard title="Total Invested" value="$0.00" subtitle="Deployed Capital" icon={<span className="font-mono">$</span>} />
                    <StatCard title="Current Value" value="$0.00" subtitle="Mark-to-Market" icon={<FiActivity />} />
                    <StatCard title="Total P&L" value="+$0.00" subtitle="0% Net Yield" icon={<FaChartLine />} trend />
                </div>

                {/* Empty State / Get Started Area */}
                <div className="bg-slate-900/40 border border-slate-800 rounded-[40px] p-8 sm:p-20 text-center relative overflow-hidden backdrop-blur-xl shadow-2xl">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-600/50 to-transparent opacity-50" />
                    
                    <div className="relative z-10 flex flex-col items-center">
                        <div className="w-20 h-20 bg-blue-600/10 border border-blue-500/20 rounded-[28px] flex items-center justify-center text-blue-500 mb-8 shadow-[0_0_40px_rgba(59,130,246,0.1)] group hover:scale-110 transition-transform duration-500">
                            <LuCopy size={36} className="animate-pulse" />
                        </div>
                        
                        <h2 className="text-3xl font-black italic text-white uppercase tracking-tighter mb-4">Start <span className="text-slate-600">Sequence</span></h2>
                        <p className="text-slate-500 max-w-lg mx-auto leading-relaxed mb-12 text-xs font-medium italic">
                            No active signal synchronization detected. Secure a connection to an expert node to begin automated portfolio mirroring.
                        </p>

                        {/* Feature Highlights */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl mb-16">
                            <FeatureItem 
                                icon={<HiUsers />} 
                                title="Expert Tier" 
                                desc="Verified professionals with institutional track records." 
                            />
                            <FeatureItem 
                                icon={<FaChartLine />} 
                                title="Auto-Sync" 
                                desc="Instant execution mirroring via low-latency neural API." 
                            />
                            <FeatureItem 
                                icon={<FaShieldAlt />} 
                                title="Mitigation" 
                                desc="Define stop-loss thresholds and allocation caps per node." 
                            />
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
                            <Link href="/dashboard/copytrade/trading-experts" 
                                className="bg-white text-slate-950 px-10 py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all active:scale-95 shadow-xl">
                                <MdSearch size={20} /> Deploy Mirroring
                            </Link>
                            <Link href="/dashboard/how-it-works" 
                                className="bg-slate-950 hover:bg-slate-900 text-slate-400 border border-slate-800 px-10 py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all">
                                Protocol Docs
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* Helper Components */

const StatCard = ({ title, value, subtitle, icon, trend }) => (
    <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-[32px] flex justify-between items-start hover:border-blue-500/30 transition-all group backdrop-blur-md relative overflow-hidden">
        <div className="relative z-10">
            <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.3em] mb-3">{title}</p>
            <h2 className={`text-2xl sm:text-3xl font-black italic tracking-tighter ${trend ? 'text-emerald-400' : 'text-white'}`}>{value}</h2>
            <p className="text-slate-600 text-[10px] mt-2 font-bold uppercase tracking-widest">{subtitle}</p>
        </div>
        <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl text-blue-500 group-hover:text-white group-hover:bg-blue-600 transition-all duration-500 shadow-inner">
            {icon}
        </div>
    </div>
);

const FeatureItem = ({ icon, title, desc }) => (
    <div className="bg-slate-950/40 border border-slate-800 p-8 rounded-[32px] hover:border-slate-700 transition-all group text-center">
        <div className="bg-slate-900 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 mx-auto text-blue-500 border border-slate-800 group-hover:border-blue-500/50 group-hover:text-blue-400 transition-all shadow-xl">
            {icon}
        </div>
        <h3 className="font-black text-xs uppercase tracking-[0.2em] text-white mb-3 italic">{title}</h3>
        <p className="text-slate-500 text-[11px] font-medium leading-relaxed italic">{desc}</p>
    </div>
);

export default CopyTradePage;