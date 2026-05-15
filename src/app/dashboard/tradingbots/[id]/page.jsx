// app/dashboard/tradingbots/[id]/page.js
import Link from 'next/link';
import data from '../../json/bots.json';
import { notFound } from 'next/navigation';
import { CgArrowLeft } from 'react-icons/cg';
import TradingBotClient from './TradingBotClient';


export default async function ProductPage({ params }) {
  const { id } = await params;
  const bot = data.find(item => item.id === parseInt(id));

  if (!bot) notFound();

  return (
    <main className="min-h-screen bg-[#020617] text-slate-200 p-4 sm:p-8 lg:p-12 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto space-y-6">
        <div className="group">
          <Link 
            href="/dashboard/tradingbots" 
            className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 hover:text-blue-500 transition-colors"
          >
            <CgArrowLeft className="mr-2 text-lg" /> 
            Back to bots
          </Link>
        </div>
        
        <TradingBotClient bot={bot} />
      </div>
    </main>
  );
}