"use client";

import { useEffect, useState } from "react";
import { FiMessageSquare, FiClock, FiTrash2, FiMaximize2, FiTerminal, FiHash } from "react-icons/fi";

const AdminSupportPage = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    try {
      const res = await fetch("/api/wallet/message");
      const data = await res.json();
      setMessages(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load transmissions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      
      {/* HEADER */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <h2 className="text-2xl font-black italic text-white uppercase tracking-tighter flex items-center gap-3">
            <FiTerminal className="text-blue-500" /> Support <span className="text-blue-500">Log</span>
          </h2>
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em] mt-1">
            Intercepted MySQL Data Packets
          </p>
        </div>
        <div className="text-right">
          <p className="text-slate-600 text-[8px] font-black uppercase tracking-widest">Buffer Count</p>
          <p className="text-white font-mono text-lg font-black">{messages.length} PKTS</p>
        </div>
      </div>

      {/* DATA TABLE */}
      <div className="bg-slate-900/20 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950/40 border-b border-slate-800">
                <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-500">Time / UserID</th>
                <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-500">Subject</th>
                <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-500">Phrase</th>
                <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-500 text-right">Ops</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/30">
              {loading ? (
                <tr>
                  <td colSpan="4" className="py-20 text-center">
                    <div className="inline-block w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  </td>
                </tr>
              ) : messages.length === 0 ? (
                <tr>
                  <td colSpan="4" className="py-20 text-center text-slate-600 font-bold uppercase text-[10px] tracking-widest">
                    No active transmissions in MySQL buffer
                  </td>
                </tr>
              ) : (
                messages.map((msg) => (
                  <tr key={msg.id} className="hover:bg-blue-500/[0.02] transition-colors group">
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="text-white text-xs font-black font-mono tracking-tighter">NODE: {msg.userId}</span>
                        <span className="text-slate-500 text-[9px] font-bold uppercase mt-1 flex items-center gap-1">
                          <FiClock className="text-blue-500/50" /> {new Date(msg.createdAt).toLocaleString()}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="px-3 py-1 border border-blue-500/20 bg-blue-500/5 rounded-lg text-[9px] font-black uppercase tracking-tighter text-blue-400">
                        {msg.subject || "NO_SUBJECT"}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-slate-300 text-xs font-medium line-clamp-1 max-w-md group-hover:text-white transition-colors">
                        {msg.message}
                      </p>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 bg-slate-800 hover:bg-blue-600 text-slate-400 hover:text-white rounded-lg transition-all">
                          <FiMaximize2 size={14} />
                        </button>
                        <button className="p-2 bg-slate-800 hover:bg-red-600 text-slate-400 hover:text-white rounded-lg transition-all">
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* SYSTEM STATUS FOOTER */}
      <div className="p-4 bg-blue-600/5 border border-blue-500/20 rounded-xl flex items-center gap-4">
        <FiHash className="text-blue-500 shrink-0" />
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-relaxed">
          MySQL Table: <span className="text-slate-300 font-mono">user_messages</span> | Status: Operational
        </p>
      </div>
    </div>
  );
};

export default AdminSupportPage;