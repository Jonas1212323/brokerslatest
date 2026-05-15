"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { 
  FiActivity, FiShield, FiCpu, FiArrowUpRight, FiArrowDownRight, 
  FiClock, FiTerminal, FiExternalLink, FiPlus 
} from "react-icons/fi";


export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [purchases, setPurchases] = useState([]);
  const [liveData, setLiveData] = useState({});
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState([]);
  const [currentTime, setCurrentTime] = useState("");
  const router = useRouter();

  // 1. Fetch Profile and Purchases
  useEffect(() => {
    const initDashboard = async () => {
      try {
        const [profileRes, purchaseRes] = await Promise.all([
          fetch("/api/profile"),
          fetch("/api/user-purchases")
        ]);

        if (profileRes.status === 401) return router.push("/login");

        const profileData = await profileRes.json();
        const purchaseData = await purchaseRes.json();

        setUser(profileData);
        setPurchases(purchaseData || []);
        setLoading(false);
        
        setLogs([
          { id: 1, time: "09:41:02", msg: "Encrypted handshake established.", type: "system" },
          { id: 2, time: "09:41:05", msg: "Node synchronization 100% complete.", type: "success" },
          { id: 3, time: "09:41:08", msg: "Fetching active protocol payloads...", type: "info" }
        ]);
      } catch (err) {
        router.push("/login");
      }
    };

    initDashboard();
  }, [router]);


  
  // 2. Real-time Engines
  useEffect(() => {
    const clockInterval = setInterval(() => {
      setCurrentTime(new Date().toUTCString().replace("GMT", "UTC"));
    }, 1000);

    const updateInterval = setInterval(() => {
      if (purchases.length > 0) {
        const updates = {};
        purchases.forEach((p) => {
          const principal = parseFloat(p.amount);
          const start = new Date(p.startDate).getTime();
          const end = new Date(p.endDate).getTime();
          const now = Date.now();
          const secondsElapsed = Math.max((now - start) / 1000, 0);
          const totalDuration = (end - start) / 1000;
          const progress = Math.min((secondsElapsed / totalDuration) * 100, 100);

          const rates = { bots: 0.008, investments: 0.003, copytrades: 0.005, default: 0.004 };
          const dailyRate = rates[p.itemType] || rates.default;
          const ratePerSecond = dailyRate / 86400;

          const timeProfit = principal * (ratePerSecond * secondsElapsed);
          const wiggle = (Math.random() - 0.5) * (principal * 0.00005);

          updates[p.id] = {
            currentValue: principal + timeProfit + wiggle,
            pnl: timeProfit + wiggle,
            progress
          };
        });
        setLiveData(updates);
      }

      if (Math.random() > 0.9) {
        const logTypes = ["YIELD", "SECURITY", "NETWORK", "NODE"];
        const type = logTypes[Math.floor(Math.random() * logTypes.length)];
        const newLog = {
          id: Date.now(),
          time: new Date().toLocaleTimeString(),
          msg: `[${type}] Routine audit successful. Stability at 99.9%.`,
          type: "info"
        };
        setLogs(prev => [...prev.slice(-15), newLog]);
      }
    }, 1000);

    return () => {
      clearInterval(updateInterval);
      clearInterval(clockInterval);
    };
  }, [purchases]);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="text-blue-500 animate-pulse font-black tracking-widest uppercase text-[10px]">
          Synchronizing Node...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 flex flex-col overflow-x-hidden font-sans">
      
      {/* 1. Header Navigation Bar */}
      <header className="h-16 border-b border-slate-800 bg-slate-950/50 backdrop-blur-xl flex items-center justify-between px-4 md:px-6 sticky top-0 z-20">
        <div className="flex items-center gap-3 md:gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.4)]">
              <FiShield className="text-white" />
            </div>
            <span className="font-black tracking-tighter text-sm md:text-lg italic">QUANTUM_V2</span>
          </div>
          <div className="hidden lg:flex items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> System: Stable</span>
            <span className="flex items-center gap-1.5"><FiClock className="text-blue-500" /> {currentTime}</span>
          </div>
        </div>
        {/* <div className="flex items-center gap-4">
          <button className="bg-blue-600 hover:bg-blue-500 text-white text-[9px] md:text-[10px] font-black px-3 md:px-4 py-2 rounded-lg transition-all flex items-center gap-2">
            <FiPlus /> <span className="hidden sm:inline">DEPLOY ASSET</span><span className="sm:hidden">DEPLOY</span>
          </button>
        </div> */}
      </header>

      <main className="flex-1 p-4 md:p-6 lg:p-8 relative max-w-[1800px] mx-auto w-full">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full md:w-[800px] h-[400px] bg-blue-600/5 blur-[120px] pointer-events-none" />

        {/* 2. Top Summary Stats - Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 relative z-10">
          <StatCard label="Account Status" value="Operational" color="text-emerald-400" />
          <StatCard label="Live Yield Protocols" value={purchases.length} color="text-blue-400" />
          <StatCard label="Node Network" value="Standard Tier" color="text-slate-400" />
          <StatCard label="Estimated 24H Yield" value={`+$${(Object.values(liveData).reduce((a, b) => a + b.pnl, 0) * 0.1).toFixed(2)}`} color="text-emerald-400" />
        </div>

        {/* 3. TradingView Ticker Tape */}
        <div className="mb-6 h-[46px] w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl relative z-10">
          <iframe 
             src="https://s.tradingview.com/embed-widget/ticker-tape/?locale=en#%7B%22symbols%22%3A%5B%7B%22proName%22%3A%22BITSTAMP%3ABTCUSD%22%2C%22title%22%3A%22BTC%2FUSD%22%7D%2C%7B%22proName%22%3A%22BITSTAMP%3AETHUSD%22%2C%22title%22%3A%22ETH%2FUSD%22%7D%2C%7B%22description%22%3A%22SOL%2FUSD%22%2C%22proName%22%3A%22COINBASE%3ASOLUSD%22%7D%2C%7B%22description%22%3A%22BNB%2FUSD%22%2C%22proName%22%3A%22BINANCE%3ABNBUSDT%22%7D%2C%7B%22description%22%3A%22XRP%2FUSD%22%2C%22proName%22%3A%22BITSTAMP%3AXRPUSD%22%7D%5D%2C%22showSymbolLogo%22%3Atrue%2C%22colorTheme%22%3A%22dark%22%2C%22isTransparent%22%3Atrue%2C%22displayMode%22%3A%22adaptive%22%7D"
             width="100%" height="46" frameBorder="0" allowtransparency="true" scrolling="no"
          />
        </div>

        {/* 4. Main Workspace Grid - Stacks on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
          
          {/* Left Column (Charts & Console) */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            <div className="bg-slate-900/40 border border-slate-800 rounded-[24px] md:rounded-[32px] overflow-hidden shadow-2xl backdrop-blur-sm h-[400px] md:h-[550px] flex flex-col">
              <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                <div className="flex items-center gap-3">
                  <FiActivity className="text-blue-500" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Surveillance: BTC/USD</span>
                </div>
              </div>
              <div className="flex-1 w-full bg-slate-950">
                 <iframe 
                   src="https://s.tradingview.com/widgetembed/?symbol=BITSTAMP:BTCUSD&interval=D&hidesidetoolbar=1&hidetoptoolbar=1&theme=dark&style=1&timezone=Etc%2FUTC"
                   width="100%" height="100%" frameBorder="0" allowtransparency="true" scrolling="no"
                 />
              </div>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-[24px] md:rounded-[32px] p-4 md:p-6 h-[200px] flex flex-col shadow-2xl">
              <div className="flex items-center gap-2 mb-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                <FiTerminal className="text-blue-500" /> Console Log
              </div>
              <div className="flex-1 overflow-y-auto font-mono text-[10px] md:text-[11px] space-y-1 custom-scrollbar">
                {logs.map((log) => (
                  <div key={log.id} className="flex gap-2 md:gap-4 opacity-70 hover:opacity-100">
                    <span className="text-slate-600 shrink-0">[{log.time}]</span>
                    <span className={log.type === "success" ? "text-emerald-400" : log.type === "system" ? "text-blue-400" : "text-slate-300"}>
                      {log.msg}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (Node Status) - Stacks below on mobile */}
          <div className="lg:col-span-4 xl:col-span-3 bg-slate-900/40 border border-slate-800 rounded-[24px] md:rounded-[32px] p-6 shadow-2xl backdrop-blur-sm flex flex-col h-auto lg:h-[776px]">
            <div className="flex items-center justify-between mb-6 border-b border-slate-800 pb-4">
               <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white flex items-center gap-2">
                 <FiShield className="text-blue-500" /> Node Status
               </h3>
            </div>
            <div className="space-y-3 overflow-y-auto max-h-[400px] lg:max-h-full flex-1 pr-2 custom-scrollbar">
              {purchases.length > 0 ? (
                purchases.map((p) => {
                  const data = liveData[p.id] || { currentValue: parseFloat(p.amount), pnl: 0, progress: 0 };
                  return (
                    <div key={p.id} className="p-4 bg-slate-950/50 border border-slate-800 rounded-2xl hover:border-blue-500/40 transition-all cursor-pointer">
                      <div className="flex justify-between items-start mb-2">
                        <p className="text-[8px] text-slate-500 font-bold uppercase">{p.itemType}</p>
                        <FiExternalLink className="text-slate-700" size={10} />
                      </div>
                      <p className="text-[11px] text-white font-black truncate mb-2 uppercase tracking-tight">{p.description}</p>
                      <div className="flex justify-between items-end">
                        <span className="text-lg font-black text-blue-400 italic tracking-tighter">${data.currentValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                        <div className={`text-[10px] font-bold ${data.pnl >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {data.pnl >= 0 ? '+' : ''}{((data.pnl / parseFloat(p.amount)) * 100).toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-10 text-slate-600 text-[10px] font-bold uppercase tracking-widest">
                  No active protocols
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div className="bg-slate-900/50 border border-slate-800 p-4 md:p-5 rounded-2xl md:rounded-3xl shadow-inner backdrop-blur-md">
      <p className="text-[8px] text-slate-500 uppercase font-bold tracking-[0.2em] mb-1">{label}</p>
      <p className={`text-base md:text-lg font-black uppercase tracking-tight ${color}`}>{value}</p>
    </div>
  );
}