import InvestmentCard from "@/app/components/EarlyBirds";
import investments from "../json/earlybirds.json";
import { FiTrendingUp, FiShield, FiGlobe, FiAlertTriangle, FiZap, FiCpu, FiNavigation } from "react-icons/fi";
import { SiSpacex } from "react-icons/si";



const page = async () => {
    const plan = investments;

    return (
        /* The background is now a deeper 'Space' black with a subtle scanline effect */
        <div className="min-h-screen bg-[#050505] text-white p-4 md:p-8 lg:p-12 relative overflow-hidden font-sans selection:bg-blue-500/30">
            
            {/* SpaceX-style Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

            <div className="relative z-10 max-w-7xl mx-auto space-y-16 md:space-y-32">

                {/* --- 1. INTRO SECTION --- */}
                <section className="flex flex-col lg:flex-row justify-between items-start gap-12 border-b border-white/5 pb-20">
                    <div className="max-w-3xl space-y-8">
                        <div className="flex items-center gap-3">
                            <SiSpacex className="text-4xl text-white mb-2" />
                            <div className="h-8 w-[1px] bg-white/20 mx-2 rotate-[20deg]" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-blue-400">
                                Mission Profile // Falcon-9.V3
                            </span>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase leading-[0.85]">
                            Space X<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/20">Early Birds</span>
                        </h1>

                        <p className="text-slate-400 text-base md:text-xl leading-relaxed font-light max-w-2xl border-l border-blue-500/50 pl-6">
                            Be among the early pioneers exploring the future of space-focused investing. 
                            Step in early and position yourself at the frontier of multi-planetary growth 
                            and orbital opportunity.
                        </p>

                        <div className="flex flex-wrap gap-3 pt-4">
                            <Badge icon={<FiShield />} text="Encrypted Link" />
                            <Badge icon={<FiNavigation />} text="Orbital Trajectory" />
                            <Badge icon={<FiCpu />} text="Neural Processing" />
                        </div>
                    </div>

                    {/* Mission Control Box */}
                    <div className="w-full lg:w-96 bg-black/40 backdrop-blur-xl p-1 border border-white/10 rounded-sm shadow-2xl">
                        <div className="border border-white/5 p-8 bg-gradient-to-br from-white/[0.02] to-transparent">
                            <div className="flex justify-between items-start mb-10">
                                <div>
                                    <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-1">Telemetry Status</p>
                                    <h3 className="text-xl font-bold tracking-tight uppercase">Nominal</h3>
                                </div>
                                <FiTrendingUp className="text-blue-500 animate-pulse" size={24} />
                            </div>

                            <div className="space-y-5">
                                <StatusItem label="Market Volatility" value="Optimal" color="text-emerald-400" />
                                <StatusItem label="API Latency" value="14.2ms" color="text-white" />
                                <StatusItem label="Uplink" value="Secure" color="text-blue-400" />
                                
                                {/* Progress bar simulation */}
                                <div className="pt-4">
                                    <div className="flex justify-between text-[9px] uppercase tracking-tighter text-slate-500 mb-1 font-bold">
                                        <span>Syncing Data Stream</span>
                                        <span>98%</span>
                                    </div>
                                    <div className="h-[2px] w-full bg-white/5">
                                        <div className="h-full bg-blue-600 w-[98%] shadow-[0_0_8px_#2563eb]" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- 2. INVESTMENT PLANS GRID --- */}
                <section className="space-y-12">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="space-y-2">
                            <h2 className="text-4xl font-bold tracking-tighter uppercase">
                                Available <span className="text-blue-600">Payloads</span>
                            </h2>
                            <div className="flex items-center gap-2">
                                <span className="h-1 w-1 bg-blue-500 rounded-full" />
                                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.4em]">
                                    Select orbital destination // Ready for ignition
                                </p>
                            </div>
                        </div>
                        <div className="hidden md:block text-right">
                            <span className="text-[40px] font-black text-white/5 select-none">ORBITAL_ASSETS</span>
                        </div>
                    </div>

                    {/* Grid with SpaceX aesthetic: Sharp edges or very slight rounding */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
                        {plan.map((investment) => (
                            <div key={investment.id} className="group relative bg-white/[0.02] border border-white/5 p-1 hover:border-blue-500/50 transition-all duration-700">
                                <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors pointer-events-none" />
                                <InvestmentCard plan={investment} />
                            </div>
                        ))}
                    </div>
                </section>

                {/* --- 3. SYSTEM DISCLAIMER --- */}
                <footer className="pt-32 pb-16">
                    <div className="max-w-6xl mx-auto border-t border-white/10 pt-12">
                        <div className="flex items-center gap-3 mb-8">
                            <FiAlertTriangle className="text-blue-600 text-xl" />
                            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-white">Regulatory Protocol & Risk Vectors</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-[11px] leading-relaxed text-slate-500 font-medium uppercase tracking-tight">
                            <p className="border-l border-white/10 pl-6">
                                Trading and investing in digital assets, algorithmic protocols, and financial nodes involve significant risk of capital loss. Performance metrics displayed are based on historical data; they do not guarantee future orbital success. High-volatility market conditions may impact execution speeds.
                            </p>
                            <p className="border-l border-white/10 pl-6">
                                SpaceX Early Birds operates as a decentralized interface; we do not hold custody of assets. Ensure your local jurisdiction permits the use of distributed ledger technologies before initializing launch sequences.
                            </p>
                        </div>

                        <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-6 opacity-40">
                            <div className="flex items-center gap-6">
                                <p className="text-[10px] font-mono tracking-tighter">
                                    REG_ID: {Math.random().toString(36).substr(2, 12).toUpperCase()}
                                </p>
                                <p className="text-[10px] font-mono tracking-tighter">
                                    LATENCY: 14MS // GLOBAL_AVG
                                </p>
                            </div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.5em]">
                                © 2026 X_CORP_FINANCIAL
                            </p>
                        </div>
                    </div>
                </footer>

            </div>
        </div>
    );
};

/* --- Updated Helper Components --- */

function Badge({ icon, text }) {
    return (
        <div className="flex items-center gap-2 text-[10px] font-bold text-white uppercase tracking-widest bg-white/5 px-5 py-2 border border-white/10 hover:border-blue-500/50 transition-all cursor-default">
            <span className="text-blue-500">{icon}</span> {text}
        </div>
    );
}

function StatusItem({ label, value, color }) {
    return (
        <div className="flex justify-between items-center group/item border-b border-white/[0.03] pb-2">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest group-hover/item:text-white transition-colors">{label}</span>
            <span className={`text-[11px] font-mono font-bold ${color}`}>{value}</span>
        </div>
    );
}

export default page;