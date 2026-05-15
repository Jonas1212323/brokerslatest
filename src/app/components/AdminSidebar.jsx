"use client";

import { 
  BiSolidCategoryAlt, BiWallet, BiShieldQuarter, 
  BiTransferAlt, BiUserCircle, BiCheckShield 
} from "react-icons/bi";
import { BsBank, BsGearWideConnected, BsWallet } from "react-icons/bs";
import { GrDocumentConfig } from "react-icons/gr";
import { LuUsers, LuActivity, LuLayoutDashboard } from "react-icons/lu";
import { FaRobot, FaUserSecret } from "react-icons/fa";
import { RiListSettingsFill } from "react-icons/ri";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User2, Users } from "lucide-react";

const AdminSidebar = ({ closeSidebar }) => {
  const pathname = usePathname();
  const isActive = (path) => pathname === path;

  return (
    <div className="flex flex-col h-full p-6 overflow-y-auto custom-scrollbar bg-[#020617]">
      
    
      {/* PROTOCOL MANAGEMENT */}
      <div className="flex flex-col gap-1 mt-10 pb-12">
        <h2 className="text-[9px] text-slate-600 font-black tracking-[0.3em] uppercase mb-3 flex items-center gap-2 px-2">
          <BsGearWideConnected className="text-blue-500" /> Protocols
        </h2>
        <SidebarLink href="/dashboard/admin/users" icon={<Users />} label="Users" active={isActive("/dashboard/admin/users")} onClick={closeSidebar} />
        <SidebarLink href="/dashboard/admin" icon={<FaRobot />} label="Deposits" active={isActive("/dashboard/admin")} onClick={closeSidebar} />
        <SidebarLink href="/dashboard/admin/messages" icon={<BsWallet />} label="Wallets" active={isActive("/dashboard/admin/messages")} onClick={closeSidebar} />
      </div>

      {/* ADMIN IDENTITY FOOTER */}
      <div className="mt-auto border-t border-slate-800/60 pt-6 px-2">
        <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500">
                <GrDocumentConfig />
            </div>
            <div>
                <p className="text-[10px] font-black text-white uppercase tracking-tighter">Super Admin</p>
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Clearance: Lvl 5</p>
            </div>
        </div>
      </div>
    </div>
  );
};

function SidebarLink({ href, icon, label, active = false, onClick }) {
  return (
    <Link 
      href={href} 
      onClick={onClick}
      className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
        active 
        ? "bg-red-500/5 border border-red-500/20 text-white" 
        : "text-slate-400 hover:bg-slate-800/40 hover:text-slate-200"
      }`}
    >
      <span className={`text-xl ${active ? "text-red-500" : "text-slate-500 group-hover:text-red-400"}`}>
        {icon}
      </span>
      <p className={`text-[10px] font-black uppercase tracking-widest ${active ? "text-white" : ""}`}>
        {label}
      </p>
    </Link>
  );
}

export default AdminSidebar;