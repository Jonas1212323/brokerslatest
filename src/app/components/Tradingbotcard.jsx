import Link from 'next/link';
import React from 'react'
import { BsArrowRight } from 'react-icons/bs';
import { RiRobot2Line } from "react-icons/ri";

const Tradingbotcard = ({ bot }) => {
    return (
        <div className='flex flex-col border border-gray-800 rounded-2xl p-5 sm:p-8 gap-5 w-full max-w-md mx-auto h-full bg-slate-900/50 backdrop-blur-sm'>
            
            {/* Header */}
            <div className='flex flex-col xs:flex-row justify-between items-start gap-4'>
                <div className='flex gap-3 items-center'>
                    <div className='rounded-xl sm:rounded-2xl border border-white/10 p-3 sm:p-4 bg-blue-600 shadow-lg shadow-blue-600/20'>
                        <RiRobot2Line className="text-3xl sm:text-4xl text-white" />
                    </div>

                    <div className='min-w-0'>
                        <h3 className='font-bold text-lg sm:text-xl text-white truncate'>{bot.name}</h3>
                        <p className='text-xs sm:text-sm text-gray-400 font-medium'>{bot["market-type"]}</p>
                    </div>
                </div>

                <div className='flex h-fit items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full self-end xs:self-start'>
                    <div className='w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse' />
                    <p className='font-bold text-[10px] sm:text-xs text-emerald-400 whitespace-nowrap'>{bot["win-rate"]} Success</p>
                </div>
            </div>

            {/* Description */}
            <div className='min-h-[3rem]'>
                <p className='text-gray-400 text-xs sm:text-sm leading-relaxed'>
                    {bot.description.split(' ').length > 20 
                        ? bot.description.split(' ').slice(0, 20).join(' ') + '...' 
                        : bot.description}
                </p>
            </div>

            {/* Stats Grid */}
            <div className='flex justify-between gap-3'>
                <div className='flex flex-col items-center flex-1 bg-white/[0.03] border border-white/5 rounded-xl py-3'>
                    <p className='font-black text-lg sm:text-xl text-white'>{bot["daily-profit-range"]}</p>
                    <p className='text-gray-500 text-[10px] sm:text-xs uppercase tracking-widest font-bold'>Daily Profit</p>
                </div>

                <div className='flex flex-col items-center flex-1 bg-white/[0.03] border border-white/5 rounded-xl py-3'>
                    <p className='font-black text-lg sm:text-xl text-white'>{bot.duration}d</p>
                    <p className='text-gray-500 text-[10px] sm:text-xs uppercase tracking-widest font-bold'>Duration</p>
                </div>
            </div>

            {/* Investment Range */}
            <div className='flex justify-between items-center py-1'>
                <p className='text-gray-500 text-xs font-bold uppercase tracking-wider'>Investment:</p>
                <p className='font-mono font-bold text-xs sm:text-sm text-blue-400'>
                    ${bot["min-investment"]} — ${bot["max-investment"]}
                </p>
            </div>

            {/* Trading Pairs */}
            <div className='flex flex-col gap-2'>
                <p className='text-gray-500 text-[10px] font-black uppercase tracking-widest'>Active Pairs</p>

                <div className='flex gap-1.5 flex-wrap'>
                    {bot["trading-pairs"].slice(0, 3).map((pair, index) => (
                        <span key={index} className='bg-slate-800 text-[10px] sm:text-xs text-gray-300 rounded-md px-2.5 py-1 border border-white/5'>
                            {pair}
                        </span>
                    ))}

                    {bot["trading-pairs"].length > 3 && (
                        <span className='bg-slate-700/50 text-[10px] sm:text-xs text-gray-400 rounded-md px-2.5 py-1'>
                            +{bot["trading-pairs"].length - 3}
                        </span>
                    )}
                </div>
            </div>

            {/* Action Button */}
            <Link href={`/dashboard/tradingbots/${bot.id}`} className="mt-auto">
                <div className='font-bold text-sm sm:text-base justify-center items-center gap-2 hover:bg-blue-500 cursor-pointer transition-all duration-200 text-white bg-blue-600 rounded-xl px-6 py-3 flex active:scale-95 shadow-lg shadow-blue-600/10'>
                    Deploy Protocol <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
                </div>
            </Link>
        </div>
    )
}

export default Tradingbotcard