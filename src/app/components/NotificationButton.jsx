"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FiBell } from "react-icons/fi";

const NotificationButton = () => {
  const [unreadCount, setUnreadCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    updateCount();

    // Poll for the unread count every 60 seconds
    const interval = setInterval(updateCount, 60000);
    return () => clearInterval(interval);
  }, []);

  const updateCount = async () => {
    try {
      const res = await fetch("/api/notifications");
      const data = await res.json();
      setUnreadCount(data.unreadCount || 0);
    } catch (err) {
      // Silently fail to avoid UI flickering
    }
  };

  if (!mounted) return (
    <div className="p-2.5 rounded-xl bg-slate-900/50 border border-slate-800 text-slate-500">
      <FiBell size={20} />
    </div>
  );

  return (
    <Link 
      href="/dashboard/notifications" 
      className="relative p-2.5 rounded-xl bg-slate-900/50 border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-300 group"
    >
      <FiBell size={20} className="group-hover:scale-110 transition-transform" />
      
      {unreadCount > 0 && (
        <>
          {/* Main Badge */}
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[9px] font-bold text-white shadow-lg shadow-blue-900/40">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
          
          {/* Ping Animation - Only for small counts to keep it clean */}
          <span className="absolute -top-1 -right-1 animate-ping inline-flex h-4 w-4 rounded-full bg-blue-400 opacity-40"></span>
        </>
      )}
    </Link>
  );
};

export default NotificationButton;