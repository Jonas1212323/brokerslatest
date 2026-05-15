"use client";

import { BiMinusCircle, BiPlusCircle, BiSolidCategoryAlt, BiWallet } from "react-icons/bi";
import { BsBank, BsWallet2 } from "react-icons/bs";
import { GrTransaction } from "react-icons/gr";
import { LuChartPie, LuChartNoAxesCombined } from "react-icons/lu";
import { MdOutlineShowChart } from "react-icons/md";
import { FaRobot, FaChartBar } from "react-icons/fa";
import { IoIosCopy } from "react-icons/io";
import { RiProfileLine } from "react-icons/ri";
import Link from "next/link";
import { usePathname } from "next/navigation";
import InvestmentDropdown from "./InvestmentDropdown";

const Sidebar = ({ closeSidebar }) => {
  const pathname = usePathname();
  const isActive = (path) => pathname === path;

  return (
    <div className="flex flex-col h-full p-6 overflow-y-auto custom-scrollbar">
      
      {/* OVERVIEW SECTION */}
      <div className="flex flex-col gap-1 mt-4">
        <h2 className="text-[10px] text-slate-500 font-black tracking-[0.3em] uppercase mb-4 flex items-center gap-2 px-2">
          <BiSolidCategoryAlt className="text-blue-500" /> Overview
        </h2>
        <SidebarLink 
          href="/dashboard" 
          icon={<BiSolidCategoryAlt />} 
          label="Terminal Home" 
          active={isActive("/dashboard")}
          onClick={closeSidebar}
        />
        <SidebarLink 
          href="/dashboard/transactions" 
          icon={<GrTransaction />} 
          label="Ledger History" 
          active={isActive("/dashboard/transactions")}
          onClick={closeSidebar}
        />
      </div>

      {/* STRATEGIC ASSETS */}
      <div className="flex flex-col gap-1 mt-10">
        <h2 className="text-[10px] text-slate-500 font-black tracking-[0.3em] uppercase mb-4 flex items-center gap-2 px-2">
          <BsBank className="text-blue-500" /> Strategic Assets
        </h2>
        <SidebarLink href="/dashboard/my-investments" icon={<LuChartPie />} label="My Portfolio" onClick={closeSidebar} />
        <InvestmentDropdown />
        <SidebarLink href="/dashboard/performance" icon={<MdOutlineShowChart />} label="Performance" onClick={closeSidebar} />
      </div>

      {/* SURVEILLANCE */}
      <div className="flex flex-col gap-1 mt-10">
        <h2 className="text-[10px] text-slate-500 font-black tracking-[0.3em] uppercase mb-4 flex items-center gap-2 px-2">
          <LuChartNoAxesCombined className="text-blue-500" /> Surveillance
        </h2>
        <SidebarLink href="/dashboard/copytrade" icon={<IoIosCopy />} label="Mirror Trading" active={isActive("/dashboard/copytrade")} onClick={closeSidebar} />
        <SidebarLink href="/dashboard/tradingbots" icon={<FaRobot />} label="Neural Bots" active={isActive("/dashboard/tradingbots")} onClick={closeSidebar} />
      </div>

      {/* WALLET */}
      <div className="flex flex-col gap-1 mt-10 pb-12">
        <h2 className="text-[10px] text-slate-500 font-black tracking-[0.3em] uppercase mb-4 flex items-center gap-2 px-2">
          <BiWallet className="text-blue-500" /> Wallet
        </h2>
        <SidebarLink href="/dashboard/deposit" icon={<BiPlusCircle />} label="Deposit" active={isActive("/dashboard/deposit")} onClick={closeSidebar} />
        <SidebarLink href="/dashboard/withdrawal" icon={<BiMinusCircle />} label="Withdraw" active={isActive("/dashboard/withdrawal")} onClick={closeSidebar} />
        <SidebarLink href="/dashboard/add-wallet" icon={<BsWallet2 />} label="Wallet" active={isActive("/dashboard/wallet")} onClick={closeSidebar} />
      </div>
    </div>
  );
};

function SidebarLink({ href, icon, label, active = false, onClick }) {
  return (
    <Link 
      href={href} 
      onClick={onClick}
      className={`flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200 group ${
        active 
        ? "bg-blue-600/10 border border-blue-500/20 text-white" 
        : "text-slate-400 hover:bg-slate-800/40 hover:text-slate-200"
      }`}
    >
      <span className={`text-xl ${active ? "text-blue-500" : "text-slate-500 group-hover:text-blue-400"}`}>
        {icon}
      </span>
      <p className={`text-[11px] font-bold uppercase tracking-wider ${active ? "text-white" : ""}`}>
        {label}
      </p>
    </Link>
  );
}

export default Sidebar;