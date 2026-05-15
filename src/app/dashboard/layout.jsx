"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { SiTesla } from "react-icons/si";
import { BsLightningChargeFill } from "react-icons/bs";
import { GoDotFill } from "react-icons/go";
import { RxCaretDown, RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import { FiArrowUpCircle, FiArrowDownCircle } from "react-icons/fi";
import UserProfileMenu from "../components/UserProfileMenu";
import Sidebar from "../components/Sidebar";
import AdminSidebar from "../components/AdminSidebar";

const Layout = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false); // Mobile state
  const dropdownRef = useRef(null);
  const router = useRouter();

  const fetchUserData = async () => {
    try {
      const profileRes = await fetch("/api/profile");
      const authRes = await fetch("/api/check");

      if (profileRes.status === 401 || authRes.status === 401) {
        router.push("/login");
        return;
      }

      const profileData = await profileRes.json();
      const authData = await authRes.json();

      setUser({
        ...profileData,
        role: authData.user?.role
      });
    } catch (error) {
      router.push("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
    window.addEventListener("wallet-update", fetchUserData);

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("wallet-update", fetchUserData);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close sidebar when route changes
  useEffect(() => {
    setIsMobileSidebarOpen(false);
  }, [router.asPath]);

  const isAdmin = user?.role === "admin";

  return (
    <div className="h-screen flex flex-col bg-[#020617] text-slate-200 overflow-hidden font-sans selection:bg-blue-500/30">
      
      {/* GLOBAL BACKGROUND GLOWS */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-600/5 blur-[120px] rounded-full" />
      </div>

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-4 md:px-8 py-4 bg-slate-950/60 border-b border-slate-800 backdrop-blur-xl sticky top-0 z-50 gap-4 md:gap-8">
        
        {/* BRANDING & MOBILE TOGGLE */}
        <div className="flex items-center gap-3 md:gap-6 shrink-0">
          <button 
            onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors"
          >
            {isMobileSidebarOpen ? <RxCross2 size={24} /> : <RxHamburgerMenu size={24} />}
          </button>

          <div className="flex gap-2 md:gap-3 md:border-r border-slate-800 md:pr-6">
            <div className="text-blue-500">
              <p className="text-xl md:text-3xl font-black italic tracking-tighter flex items-center gap-1 md:gap-2">
                <SiTesla /> <span className="hidden xs:inline">OMNI</span>
                {isAdmin && (
                   <span className="text-[8px] md:text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded italic ml-1 md:ml-2 tracking-normal font-bold">
                     ADMIN
                   </span>
                )}
              </p>
            </div>
            <div className="hidden sm:block">
              <p className="font-black text-xs md:text-sm uppercase tracking-[0.2em] text-white leading-none">Muskx</p>
              <p className="text-[7px] md:text-[8px] text-slate-500 font-bold uppercase tracking-[0.3em] mt-1">v4.2</p>
            </div>
          </div>
        </div>

        {/* TICKER AREA (Hidden on small and medium screens) */}
        <div className="hidden xl:block flex-1 max-w-[600px] h-[60px] overflow-hidden rounded-xl border border-slate-800/40 bg-slate-900/10">
          <iframe 
            src="https://s.tradingview.com/embed-widget/ticker-tape/?locale=en#%7B%22symbols%22%3A%5B%7B%22proName%22%3A%22BITSTAMP%3ABTCUSD%22%2C%22title%22%3A%22BTC%2FUSD%22%7D%2C%7B%22proName%22%3A%22BITSTAMP%3AETHUSD%22%2C%22title%22%3A%22ETH%2FUSD%22%7D%2C%7B%22description%22%3A%22SOL%2FUSD%22%2C%22proName%22%3A%22COINBASE%3ASOLUSD%22%7D%5D%2C%22showSymbolLogo%22%3Atrue%2C%22colorTheme%22%3A%22dark%22%2C%22isTransparent%22%3Atrue%2C%22displayMode%22%3A%22adaptive%22%7D"
            width="100%" height="100%" frameBorder="0" scrolling="no" allowtransparency="true"
          />
        </div>

        {/* ACCOUNT & ACTIONS */}
        <div className="flex items-center gap-3 md:gap-8 shrink-0">
          <div className="flex flex-col items-end">
            <p className="hidden xs:block text-slate-500 tracking-[0.2em] text-[7px] md:text-[8px] font-bold uppercase text-right">Capital</p>
            <span className="text-white text-sm md:text-lg font-black italic tracking-tight">
              ${parseFloat(user?.wallet?.balance || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>

          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white p-2 md:px-5 md:py-2.5 rounded-lg md:rounded-xl transition-all shadow-lg shadow-blue-600/20 text-[9px] md:text-[10px] font-black uppercase tracking-widest active:scale-95"
            >
              <BsLightningChargeFill className="text-sm md:text-base" />
              <span className="hidden sm:inline">Actions</span>
              <RxCaretDown className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-3 w-44 md:w-52 bg-slate-900 border border-slate-800 rounded-xl md:rounded-2xl shadow-2xl py-2 z-[60] backdrop-blur-xl">
                <button onClick={() => { setIsDropdownOpen(false); router.push("/dashboard/deposit"); }} className="w-full flex items-center gap-3 px-4 py-3 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-slate-300 hover:bg-blue-600 hover:text-white transition-colors text-left">
                  <FiArrowDownCircle className="text-emerald-400" size={16} /> Deposit
                </button>
                <button onClick={() => { setIsDropdownOpen(false); router.push("/dashboard/withdrawal"); }} className="w-full flex items-center gap-3 px-4 py-3 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-slate-300 hover:bg-red-600 hover:text-white transition-colors text-left">
                  <FiArrowUpCircle className="text-red-400" size={16} /> Withdraw
                </button>
              </div>
            )}
          </div>

          <UserProfileMenu user={user} />
        </div>
      </nav>

      {/* MAIN CONTENT AREA */}
      <div className="flex flex-1 overflow-hidden relative z-10">
        
        {/* SIDEBAR: Slide-in on Mobile, Fixed on Desktop */}
        <aside className={`
          absolute lg:relative inset-y-0 left-0 z-40 w-72 transform transition-transform duration-300 ease-in-out
          ${isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          h-full border-r border-slate-800 bg-slate-950 lg:bg-slate-950/20 backdrop-blur-2xl lg:backdrop-blur-none
        `}>
          {!loading && (
            isAdmin ? 
            <AdminSidebar closeSidebar={() => setIsMobileSidebarOpen(false)} /> : 
            <Sidebar closeSidebar={() => setIsMobileSidebarOpen(false)} />
          )}
        </aside>

        {/* OVERLAY for Mobile Sidebar */}
        {isMobileSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
        )}

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1600px] mx-auto p-4 md:p-8  bg-black">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;