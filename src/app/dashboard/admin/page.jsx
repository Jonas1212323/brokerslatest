// src/app/dashboard/admin/page.jsx
import Transaction from "@/app/models/Transaction.js";
import { User } from "@/app/models/index.js";
import { getUser } from "../../api/lib/auth.js";
import { 
  FiShield, FiActivity, FiUser, 
  FiCheckCircle, FiXCircle, FiClock, FiDollarSign 
} from "react-icons/fi";

export default async function AdminPage() {
  const user = await getUser();
  
  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center p-8 bg-red-500/5 border border-red-500/20 rounded-[32px]">
          <FiShield size={48} className="text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-black text-white uppercase tracking-tighter">Access Denied</h2>
          <p className="text-slate-500 text-xs mt-2 uppercase tracking-widest">Insufficient Clearance Level</p>
        </div>
      </div>
    );
  }

  const pending = await Transaction.findAll({
    where: { status: "pending" },
    include: [{ model: User, as: "user", attributes: ["name", "email"] }],
    order: [["createdAt", "DESC"]],
  });

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      
      {/* HEADER COMMAND BAR */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <FiActivity className="text-red-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">System Surveillance</span>
          </div>
          <h1 className="text-4xl font-black italic tracking-tighter text-white uppercase">
            Inbound <span className="text-slate-500">Audits</span>
          </h1>
          <p className="text-slate-500 text-xs font-medium mt-2 tracking-wide max-w-md">
            Reviewing pending asset injections. Ensure blockchain confirmation or wire receipt before final protocol approval.
          </p>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 px-6 py-4 rounded-2xl flex items-center gap-6">
            <div className="text-center">
                <p className="text-[10px] font-black text-slate-500 uppercase">Pending Queue</p>
                <p className="text-xl font-black text-white">{pending.length}</p>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div className="text-center text-red-500">
                <FiClock className="mx-auto" />
                <p className="text-[10px] font-black uppercase mt-1">High Priority</p>
            </div>
        </div>
      </header>

      {/* TRANSACTION QUEUE */}
      <div className="space-y-4">
        {pending.length === 0 ? (
          <div className="py-20 text-center bg-slate-900/20 border-2 border-dashed border-slate-800 rounded-[32px]">
            <FiCheckCircle className="mx-auto text-slate-700 mb-4" size={40} />
            <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">All Protocols Synchronized</p>
            <p className="text-slate-600 text-[10px] mt-1">No pending deposits in the queue.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {/* Table Header (Hidden on Mobile) */}
            <div className="hidden lg:grid grid-cols-5 px-8 py-4 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">
              <div className="col-span-1">Operator / ID</div>
              <div className="col-span-1">Asset Volume</div>
              <div className="col-span-2">Transmission Details</div>
              <div className="col-span-1 text-right">Clearance</div>
            </div>

            {/* List Items */}
            {pending.map((t) => (
              <div 
                key={t.id}
                className="group relative bg-slate-900/40 border border-slate-800 hover:border-red-500/30 rounded-[24px] p-6 lg:px-8 lg:py-5 transition-all duration-300 backdrop-blur-sm"
              >
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-center">
                  
                  {/* User Info */}
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-blue-500">
                        <FiUser />
                    </div>
                    <div className="min-w-0">
                        <p className="text-sm font-black text-white truncate uppercase italic">{t.user.name}</p>
                        <p className="text-[9px] font-mono text-slate-500 uppercase tracking-tighter">ID: #{t.id}</p>
                    </div>
                  </div>

                  {/* Amount */}
                  <div>
                    <div className="flex items-center gap-1 text-emerald-400 font-black text-lg">
                        <FiDollarSign size={14} />
                        <span>{t.amount.toLocaleString()}</span>
                    </div>
                    <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">USD Equivalent</p>
                  </div>

                  {/* Description */}
                  <div className="lg:col-span-2">
                    <div className="bg-slate-950/50 border border-white/5 rounded-xl p-3">
                        <p className="text-xs text-slate-400 italic">"{t.description}"</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-end gap-3">
                    <form action="/api/admin/approve" method="post">
                      <input type="hidden" name="transactionId" value={t.id} />
                      <button 
                        type="submit"
                        className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all"
                      >
                        <FiCheckCircle /> Approve
                      </button>
                    </form>
                    
                    <form action="/api/admin/reject" method="post">
                      <input type="hidden" name="transactionId" value={t.id} />
                      <button 
                        type="submit"
                        className="flex items-center gap-2 px-5 py-2.5 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all"
                      >
                        <FiXCircle /> Reject
                      </button>
                    </form>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}