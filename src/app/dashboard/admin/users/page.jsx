import { User, Wallet } from "@/app/models/index.js";
import { getUser } from "@/app/api/lib/auth.js";
import { FiUsers, FiDollarSign, FiSearch, FiEdit2, FiArrowLeft } from "react-icons/fi";
import Link from "next/link";

export default async function AdminUsersPage() {
  const admin = await getUser();
  
  if (!admin || admin.role !== "admin") {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-white font-black uppercase">
        Access Denied
      </div>
    );
  }

  const allUsers = await User.findAll({
    include: [{ model: Wallet, as: "wallet" }],
    order: [["name", "ASC"]],
  });

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* NAVIGATION HEADER */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-8">
        <div>
          <Link 
            href="/dashboard/admin" 
            className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest mb-4"
          >
            <FiArrowLeft /> Back to Audits
          </Link>
          <h1 className="text-4xl font-black italic tracking-tighter text-white uppercase">
            User <span className="text-blue-500">Capital</span> Management
          </h1>
          <p className="text-slate-500 text-xs mt-2 uppercase tracking-wide">
            Adjusting global liquidity across user base.
          </p>
        </div>

        <div className="hidden md:flex gap-4">
           <div className="bg-slate-900 border border-slate-800 px-6 py-3 rounded-2xl">
             <p className="text-[10px] font-black text-slate-500 uppercase">Total Accounts</p>
             <p className="text-xl font-black text-white">{allUsers.length}</p>
           </div>
        </div>
      </div>

      {/* SEARCH / FILTERS (Mockup UI) */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
           <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
           <input 
             type="text" 
             placeholder="FILTER BY NAME, EMAIL, OR REGION..."
             className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-[10px] font-black text-white placeholder:text-slate-700 uppercase tracking-widest focus:border-blue-500 outline-none transition-all"
           />
        </div>
      </div>

      {/* USER TABLE */}
      <div className="bg-slate-900/20 border border-slate-800 rounded-[32px] overflow-hidden backdrop-blur-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-900/50 border-b border-slate-800">
            <tr className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
              <th className="px-8 py-5">User Identity</th>
              <th className="px-8 py-5">Location</th>
              <th className="px-8 py-5">Current Balance</th>
              <th className="px-8 py-5 text-right">Adjustment Protocol</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {allUsers.map((u) => (
              <tr key={u.id} className="group hover:bg-blue-500/[0.03] transition-colors">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-blue-500">
                      <FiUsers />
                    </div>
                    <div>
                      <p className="text-sm font-black text-white uppercase italic">{u.name}</p>
                      <p className="text-[10px] font-mono text-slate-500">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{u.country}</span>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-1 text-emerald-400 font-black text-lg">
                    <FiDollarSign size={14} />
                    <span>{parseFloat(u.wallet?.balance || 0).toLocaleString()}</span>
                  </div>
                  <p className="text-[9px] font-bold text-slate-600 uppercase tracking-tighter">
                    {u.wallet?.currency || "USD"} Base
                  </p>
                </td>
                <td className="px-8 py-6 text-right">
                  <form action="/api/admin/update-balance" method="POST" className="inline-flex items-center gap-2">
                    <input type="hidden" name="userId" value={u.id} />
                    <div className="relative">
                      <input 
                        type="number" 
                        name="newBalance"
                        step="0.01"
                        placeholder="SET AMOUNT"
                        className="w-32 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white focus:border-blue-500 outline-none"
                        required
                      />
                    </div>
                    <button 
                      type="submit"
                      className="p-2.5 bg-blue-500/10 border border-blue-500/20 text-blue-500 rounded-xl hover:bg-blue-500 hover:text-white transition-all"
                    >
                      <FiEdit2 size={14} />
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}