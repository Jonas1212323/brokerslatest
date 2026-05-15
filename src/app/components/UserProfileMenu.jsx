"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { 
  FiUser, FiList, FiHeadphones, FiLogOut, FiChevronDown 
} from "react-icons/fi";
import NotificationButton from "./NotificationButton";

export default function UserProfileMenu({ user }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
  try {
    const res = await fetch("/api/logout", { method: "POST" });
    
    if (res.ok) {
      // CLEAR EVERYTHING: localStorage and hard redirect
      localStorage.clear();
      sessionStorage.clear();
      
      // Hard refresh to login page
      window.location.href = "/login";
    }
  } catch (err) {
    console.error("Logout failed", err);
  }
};

  const menuItems = [
    { label: "Profile Settings", icon: <FiUser />, href: "/dashboard/profile" },
    { label: "Transaction History", icon: <FiList />, href: "/dashboard/transactions" },
    { label: "Support Center", icon: <FiHeadphones />, href: "/dashboard/support" },
  ];

  return (
    <div className="flex items-center gap-6 relative" ref={menuRef}>
      <NotificationButton />

      {/* Trigger */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        disabled={isLoggingOut}
        className="flex gap-4 items-center cursor-pointer group outline-none"
      >
        <div className="h-10 w-10 rounded-xl flex items-center justify-center font-black bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)] text-white transition-transform group-hover:scale-105">
          {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
        </div>
        
        <div className="hidden md:block text-left leading-tight">
          <p className="font-bold text-white text-sm tracking-tight">
            {user?.name || "Member User"}
          </p>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">
            {isLoggingOut ? "Ending Session..." : "Trading Account"}
          </p>
        </div>

        <FiChevronDown 
          className={`text-slate-500 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} 
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-4 w-64 bg-[#0f172a] border border-slate-800 rounded-2xl shadow-2xl py-2 z-50 backdrop-blur-xl bg-opacity-95 animate-in fade-in slide-in-from-top-2">
          <div className="px-4 py-3 border-b border-slate-800/50 mb-1">
             <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest text-blue-500">Account Management</p>
          </div>

          {menuItems.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-300 hover:bg-blue-600/10 hover:text-blue-400 transition-colors"
            >
              <span className="text-lg opacity-70">{item.icon}</span>
              {item.label}
            </Link>
          ))}

          <div className="mt-2 pt-2 border-t border-slate-800/50">
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-500/10 transition-colors disabled:opacity-50"
            >
              <FiLogOut className={`text-lg ${isLoggingOut ? "animate-spin" : ""}`} />
              {isLoggingOut ? "Processing..." : "Sign Out"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}