"use client";

import React, { useState } from 'react';
import { BiCaretDown, BiShield, BiLockAlt, BiMessageDetail } from 'react-icons/bi';

const SecurityPage = () => {
    const [showDetails, setShowDetails] = useState(false);

    return (
        <div className="min-h-screen bg-[#020617] text-slate-200 flex items-center justify-center p-4 selection:bg-blue-500/30">
            {/* Background Ambient Glows */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
                <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
            </div>

            <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
                
                {/* Left Side: Info & Regulations */}
                <div className="flex flex-col justify-center space-y-6">
                    <div className="flex items-center gap-4 mb-2">
                        <div className="h-12 w-12 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-[0_0_20px_rgba(37,99,235,0.2)]">
                            <BiShield size={28} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black tracking-tighter text-white uppercase italic">Security Hub</h1>
                            <p className="text-[10px] text-blue-500 font-bold tracking-[0.3em] uppercase">Identity Verification Layer</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-white tracking-tight">Security Verification Required</h2>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            For your protection, please verify your identity before proceeding with withdrawals. 
                            Our multi-layer verification system prevents unauthorized access to your capital.
                        </p>
                    </div>

                    <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-[24px] backdrop-blur-md">
                        <div className="flex items-start gap-4">
                            <BiMessageDetail className="text-blue-500 mt-1" size={20} />
                            <div className="space-y-2">
                                <p className="text-xs font-black uppercase tracking-widest text-slate-500">How to obtain code</p>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                    Contact our customer support team via live chat or email at 
                                    <span className="text-blue-400 font-bold ml-1">support@omnimusk.com </span> to receive your unique 24-hour verification sequence.
                                </p>
                            </div>
                        </div>

                        {/* Collapsible Section */}
                        <div className="mt-6 border-t border-slate-800 pt-4">
                            <button 
                                onClick={() => setShowDetails(!showDetails)}
                                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
                            >
                                Learn about withdrawal security
                                <BiCaretDown className={`transition-transform duration-300 ${showDetails ? 'rotate-180' : ''}`} />
                            </button>
                            
                            {showDetails && (
                                <div className="mt-4 space-y-3 animate-in fade-in slide-in-from-top-2">
                                    {[
                                        "Enhanced security to protect your account from unauthorized access",
                                        "Verification that all withdrawal requests are legitimate",
                                        "Additional layer of protection against fraudulent transactions",
                                        "Compliance with financial security regulations"
                                    ].map((text, i) => (
                                        <div key={i} className="flex items-start gap-2 text-[11px] text-slate-500 italic">
                                            <div className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                                            {text}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Side: Action Card */}
                <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-[40px] shadow-2xl backdrop-blur-xl flex flex-col items-center justify-center text-center relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                         <BiLockAlt size={120} />
                    </div>

                    <div className="w-full space-y-8 relative z-10">
                        <div>
                            <p className="text-xs font-black text-blue-500 uppercase tracking-[0.2em] mb-2">Auth Required</p>
                            <h3 className="text-2xl font-bold text-white tracking-tighter">Enter Withdrawal Code</h3>
                        </div>

                        <div className="relative group">
                            <BiShield className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" size={20} />
                            <input 
                                type="text" 
                                placeholder="ENTER 6-DIGIT CODE" 
                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-center text-lg font-mono tracking-[0.5em] text-blue-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-700 placeholder:tracking-normal placeholder:text-sm"
                            />
                        </div>

                        <div className="space-y-4">
                            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-2xl text-xs uppercase tracking-[0.2em] shadow-[0_10px_30px_rgba(37,99,235,0.3)] transition-all active:scale-95">
                                Verify & Continue
                            </button>
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                                Code provided via secure channel by Support
                            </p>
                        </div>
                    </div>
                    
                    {/* Visual Security Bar */}
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-800">
                        <div className="h-full bg-blue-600 w-1/3 animate-pulse shadow-[0_0_10px_#2563eb]" />
                    </div>
                </div>

            </div>
        </div>
    );
}

export default SecurityPage;