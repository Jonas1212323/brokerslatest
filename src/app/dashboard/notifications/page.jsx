"use client";

import { useState, useEffect } from "react";
import { 
  FiBell, FiCheckCircle, FiInfo, FiShield, 
  FiDollarSign, FiClock, FiActivity, FiCheck,
  FiChevronLeft, FiChevronRight
} from "react-icons/fi";



const NotificationInbox = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    setMounted(true);
    fetchNotifications();

    const interval = setInterval(() => {
      fetchNotifications(false);
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async (showLoader = true) => {
    if (showLoader) setLoading(true);
    try {
      const res = await fetch("/api/notifications");
      const data = await res.json();
      setNotifications(Array.isArray(data.notifications) ? data.notifications : []);
      setUnreadCount(data.unreadCount || 0);
    } catch (err) {
      console.error("Failed to load notifications");
    } finally {
      setLoading(false);
    }
  };

  const markAllAsRead = async () => {
    try {
      const res = await fetch("/api/notifications", { method: "PUT" });
      if (res.ok) {
        setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
        setUnreadCount(0);
      }
    } catch (err) {
      console.error("Failed to update notifications");
    }
  };

  // Pagination Logic
  const totalPages = Math.ceil(notifications.length / itemsPerPage);
  const currentItems = notifications.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getIcon = (type) => {
    switch (type) {
      case "investment": return <FiDollarSign className="text-emerald-400" />;
      case "transaction": return <FiCheckCircle className="text-blue-400" />;
      case "security": return <FiShield className="text-red-400" />;
      default: return <FiInfo className="text-slate-400" />;
    }
  };

  if (!mounted) return null;

  if (loading) {
    return (
      <div className="w-full max-w-2xl mx-auto my-6 sm:my-10 p-10 sm:p-20 text-center bg-[#0f172a] rounded-[24px] sm:rounded-[32px] border border-slate-800 text-slate-500 animate-pulse">
        <FiActivity className="mx-auto mb-4 animate-spin text-blue-500" size={24} />
        <span className="text-xs uppercase tracking-widest font-bold">Syncing Secure Feed...</span>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto my-4 sm:my-10 p-4 sm:p-8 bg-[#0f172a] border border-slate-800 rounded-[24px] sm:rounded-[32px] shadow-2xl">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 px-1">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-3">
            <FiBell className="text-blue-500" /> Inbox
            {unreadCount > 0 && (
              <span className="bg-blue-600 text-white text-[10px] px-2.5 py-0.5 rounded-full animate-pulse">
                {unreadCount}
              </span>
            )}
          </h2>
          <p className="text-[9px] uppercase tracking-[0.2em] text-slate-500 font-bold mt-1">
            System Protocol Alerts
          </p>
        </div>
        
        <div className="flex items-center gap-2 self-end sm:self-auto">
          {unreadCount > 0 && (
            <button 
              onClick={markAllAsRead}
              className="flex items-center gap-1.5 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-blue-400 bg-blue-500/5 hover:bg-blue-500/10 rounded-xl transition-all border border-blue-500/10"
            >
              <FiCheck /> Mark All Read
            </button>
          )}
          <button 
            onClick={() => fetchNotifications()}
            className="p-2.5 hover:bg-slate-800 rounded-xl text-slate-400 transition-colors border border-slate-800"
          >
            <FiActivity size={16} />
          </button>
        </div>
      </div>

      {/* NOTIFICATIONS LIST */}
      <div className="space-y-3 min-h-[300px]">
        {currentItems.length > 0 ? (
          currentItems.map((n) => (
            <div 
              key={n.id}
              className={`p-4 sm:p-5 rounded-2xl border transition-all duration-300 ${
                n.isRead 
                  ? 'bg-transparent border-slate-800/40 opacity-60' 
                  : 'bg-slate-900/40 border-blue-500/20 shadow-lg shadow-blue-500/5'
              }`}
            >
              <div className="flex gap-4">
                <div className="mt-1 p-2 sm:p-2.5 rounded-xl bg-slate-950 border border-white/5 h-fit">
                  {getIcon(n.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className={`text-sm font-bold truncate ${n.isRead ? 'text-slate-400' : 'text-white'}`}>
                      {n.title}
                    </h4>
                    <span className="text-[9px] font-mono text-slate-500 flex items-center gap-1 shrink-0">
                      <FiClock size={10} /> 
                      <span suppressHydrationWarning>
                        {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed break-words">
                    {n.message}
                  </p>
                  
                  {n.actionUrl && !n.isRead && (
                    <a 
                      href={n.actionUrl}
                      className="inline-flex items-center gap-1 mt-3 text-[10px] font-black text-blue-500 hover:text-blue-400 uppercase tracking-tighter"
                    >
                      Process Protocol <FiChevronRight />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="py-20 text-center border-2 border-dashed border-slate-800 rounded-[24px] text-slate-500">
            <FiBell className="mx-auto mb-3 opacity-20" size={30} />
            <p className="text-xs uppercase tracking-widest font-bold">Encrypted Archive Empty</p>
          </div>
        )}
      </div>

      {/* PAGINATION CONTROLS */}
      {totalPages > 1 && (
        <div className="mt-8 pt-6 border-t border-slate-800/50 flex items-center justify-between">
          <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">
            Showing {currentItems.length} of {notifications.length}
          </p>
          
          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
              className="p-2 rounded-lg border border-slate-800 bg-slate-900/50 text-slate-400 disabled:opacity-20 transition-all hover:bg-slate-800"
            >
              <FiChevronLeft />
            </button>
            
            <div className="flex gap-1">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-7 h-7 rounded-lg text-[9px] font-black transition-all ${
                    currentPage === i + 1 
                      ? "bg-blue-600 text-white" 
                      : "text-slate-500 hover:text-white"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
              className="p-2 rounded-lg border border-slate-800 bg-slate-900/50 text-slate-400 disabled:opacity-20 transition-all hover:bg-slate-800"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationInbox;