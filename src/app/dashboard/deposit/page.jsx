"use client";
import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { SlShield } from "react-icons/sl";
import { BiWalletAlt, BiCopy, BiCloudUpload, BiCaretDown } from "react-icons/bi";
import { MdOutlineSecurity } from "react-icons/md";
import { FiX, FiCheckCircle, FiFileText } from "react-icons/fi";

/**
 * Portal Component to handle modal rendering outside the main DOM tree
 */
const ModalPortal = ({ isOpen, onClose, children }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 backdrop-blur-2xl bg-[#020617]/90 animate-in fade-in duration-300">
      {children}
    </div>,
    document.body
  );
};

const DepositPage = () => {
  const [amount, setAmount] = useState("");
  const [asset, setAsset] = useState("btc");
  const [network, setNetwork] = useState("bitcoin");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [proof, setProof] = useState(null);
  const fileInputRef = useRef(null);

  const walletMap = {
    bitcoin: "bc1q6zla7qw56g448z86tvm79mhk0ytvsyszdm0mge",
    erc20: "0x1f3F3E613C1b079EAa69FDA517bF040994Eb8210",
    doge: "DEBUkmDnxJamhViMBTtfQnF2bgEUGdwhUL",
  };

  const networks = {
    btc: [{ id: "bitcoin", name: "Bitcoin Network" }],
    usdc: [{ id: "erc20", name: "Ethereum (ERC-20)" }],
    usdt: [{ id: "erc20", name: "Ethereum (ERC-20)" }],
    doge: [{ id: "doge", name: "Dogecoin Network" }],
  };

  const quickAmounts = ["100", "500", "1000", "5000"];

  const handleOpenModal = (e) => {
    e.preventDefault();
    if (!amount || amount <= 0) return alert("Please enter a valid amount");
    setIsModalOpen(true);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setProof(e.target.files[0]);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Address copied to secure clipboard.");
  };

  const handleConfirmDeposit = async () => {
  if (!proof) return;

  setLoading(true);

  try {
    const formData = new FormData();
    formData.append("amount", amount);
    formData.append("asset", asset);
    formData.append("network", network);
    formData.append("proof", proof);

    const res = await fetch("/api/deposit", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Deposit failed");
    }

    // success cleanup
    setIsModalOpen(false);
    setProof(null);
    setAmount("");
    alert("Deposit submitted successfully!");
  } catch (err) {
    console.error(err);
    alert(err.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 p-6 md:p-12 selection:bg-blue-500/30 overflow-x-hidden">
      {/* Background Ambient Glows */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <BiWalletAlt size={18} />
            </div>
            <p className="text-[10px] text-blue-500 font-bold tracking-[0.3em] uppercase">
              Capital Management
            </p>
          </div>
          <h1 className="text-4xl font-black tracking-tighter uppercase italic text-white">
            Deposit <span className="text-blue-500">Funds</span>
          </h1>
          <p className="text-slate-500 text-sm font-medium mt-2 max-w-xl">
            Secure node injection to authorize capital deployment within the ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form Section */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleOpenModal}
              className="bg-slate-900/40 border border-slate-800 rounded-[40px] p-8 md:p-12 backdrop-blur-md shadow-2xl relative overflow-hidden"
            >
              {/* Internal Glow Decor */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl pointer-events-none" />

              <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-800">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-white">Financial Portal</h2>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">
                    Transfer Protocol 2.4.0
                  </p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-500 text-[10px] font-black uppercase tracking-widest shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                  <SlShield className="text-sm animate-pulse" /> Secure SSL
                </div>
              </div>

              <div className="space-y-8">
                {/* Quick Selection */}
                <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-4">
                    Quick Amount Select
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {quickAmounts.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setAmount(q)}
                        className={`py-4 rounded-2xl font-mono font-bold transition-all border ${
                          amount === q
                            ? "bg-blue-600 border-blue-400 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] scale-[1.02]"
                            : "bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-600"
                        }`}
                      >
                        ${Number(q).toLocaleString()}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Asset and Network Selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block pl-1">
                      Payment Asset
                    </label>
                    <div className="relative group">
                      <select
                        value={asset}
                        onChange={(e) => {
                          const newAsset = e.target.value;
                          setAsset(newAsset);
                          setNetwork(networks[newAsset][0].id);
                        }}
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 font-bold text-slate-200 outline-none appearance-none cursor-pointer focus:border-blue-500 transition-colors"
                      >
                        <option value="btc">Bitcoin (BTC)</option>
                        <option value="usdc">USDC Stablecoin</option>
                        <option value="usdt">Tether (USDT)</option>
                        <option value="doge">Dogecoin (DOGE)</option>
                      </select>
                      <BiCaretDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block pl-1">
                      Network
                    </label>
                    <div className="relative group">
                      <select
                        value={network}
                        onChange={(e) => setNetwork(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 font-bold text-slate-200 outline-none appearance-none cursor-pointer focus:border-blue-500 transition-colors"
                      >
                        {networks[asset].map((n) => (
                          <option key={n.id} value={n.id}>
                            {n.name}
                          </option>
                        ))}
                      </select>
                      <BiCaretDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Amount Input */}
                <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-3 pl-1">
                    Amount Entry (USD)
                  </label>
                  <div className="relative group">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-500 font-bold">
                      $
                    </span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 pl-10 font-mono font-bold text-2xl text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all placeholder:text-slate-800"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-6 bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-[0.2em] text-xs rounded-2xl shadow-[0_10px_30px_rgba(37,99,235,0.3)] transition-all active:scale-[0.98]"
                >
                  Generate Deposit Details
                </button>
              </div>
            </form>
          </div>

          {/* Sidebar Info Section */}
          <div className="space-y-6">
            <div className="bg-slate-900/40 border border-slate-800 rounded-[40px] p-8 backdrop-blur-md shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <MdOutlineSecurity size={80} />
              </div>
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-white">
                <MdOutlineSecurity className="text-blue-500" /> Security Protocol
              </h3>
              <div className="space-y-8">
                {[
                  {
                    step: "01",
                    title: "Select Asset",
                    text: "Match your crypto asset with its verified network.",
                  },
                  {
                    step: "02",
                    title: "Node Validation",
                    text: "Generate your unique deposit address for this session.",
                  },
                  {
                    step: "03",
                    title: "Proof Injection",
                    text: "Upload transaction logs to finalize capital sync.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <span className="text-blue-500/20 font-black text-3xl font-mono group-hover:text-blue-500 transition-colors duration-500">
                      {item.step}
                    </span>
                    <div>
                      <h4 className="font-bold text-xs text-slate-300 uppercase tracking-widest">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed italic">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-600/5 border border-blue-500/10 rounded-[30px] p-6 shadow-xl relative group">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
                <span className="font-black text-[10px] text-slate-300 uppercase tracking-widest">
                  Vault Status: Active
                </span>
              </div>
              <p className="text-[10px] text-slate-500 leading-relaxed font-medium">
                All transactions are encrypted using AES-256 bank-grade security
                protocols. Verification typically concludes within 12 network
                confirmations.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- CONFIRMATION MODAL PORTAL --- */}
      <ModalPortal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="bg-slate-900 border border-slate-800 w-full max-w-xl rounded-[40px] p-8 md:p-10 relative shadow-[0_20px_50px_rgba(0,0,0,0.5)] animate-in zoom-in-95 duration-300">
          <button
            onClick={() => {
              setIsModalOpen(false);
              setProof(null);
            }}
            className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors"
          >
            <FiX size={24} />
          </button>

          <div className="text-center space-y-6">
            <div className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-[9px] font-black text-blue-500 uppercase tracking-[0.2em] mb-2">
              Action Required
            </div>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">
              Complete <span className="text-blue-500">Deposit</span>
            </h2>

            {/* DYNAMIC QR & ADDRESS SECTION */}
            <div className="flex flex-col md:flex-row gap-6 items-center bg-slate-950 p-6 rounded-[32px] border border-slate-800">
              <div className="bg-white p-3 rounded-2xl w-32 h-32 flex-shrink-0 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${walletMap[network]}`}
                  alt="Network QR Code"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-left space-y-3 w-full">
                <div>
                  <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">
                    Send {asset.toUpperCase()} ({network.toUpperCase()}) to:
                  </p>
                  <div className="flex items-center gap-3 mt-2 bg-slate-900 p-4 rounded-xl border border-slate-800 group hover:border-blue-500/50 transition-colors">
                    <code className="text-[11px] text-blue-400 break-all font-mono flex-1 font-bold">
                      {walletMap[network]}
                    </code>
                    <BiCopy
                      onClick={() => copyToClipboard(walletMap[network])}
                      className="text-slate-500 cursor-pointer hover:text-white transition-colors shrink-0"
                      size={20}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* UPLOAD SECTION */}
            <div className="text-left space-y-3">
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                Upload Proof of Payment
              </p>
              <div
                onClick={() => fileInputRef.current.click()}
                className={`border-2 border-dashed rounded-[32px] p-8 transition-all cursor-pointer flex flex-col items-center justify-center gap-3 ${
                  proof
                    ? "border-emerald-500/50 bg-emerald-500/5"
                    : "border-slate-800 bg-slate-950 hover:bg-slate-900 hover:border-blue-500/30"
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                  accept="image/*,.pdf"
                />

                {proof ? (
                  <>
                    <div className="h-14 w-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                      <FiFileText size={32} />
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-bold text-emerald-500 tracking-tight">
                        {proof.name}
                      </p>
                      <p className="text-[9px] text-slate-500 uppercase mt-1 font-black">
                        Transfer Log Detected
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500">
                      <BiCloudUpload size={28} />
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-bold text-slate-300 tracking-tight">
                        Drop screenshot or browse
                      </p>
                      <p className="text-[9px] text-slate-600 uppercase mt-1 tracking-widest font-black">
                        PNG, JPG or PDF
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="bg-blue-500/5 rounded-2xl p-4 flex items-center gap-3 text-left border border-blue-500/10">
              <FiCheckCircle className="text-blue-500 flex-shrink-0" />
              <p className="text-[10px] text-slate-400 leading-normal font-bold uppercase tracking-wider">
                Amount:{" "}
                <span className="text-white font-mono">
                  ${Number(amount).toLocaleString()}
                </span>{" "}
                — Status: Awaiting Verification
              </p>
            </div>

            <button
              onClick={handleConfirmDeposit}
              disabled={loading || !proof}
              className={`w-full py-5 font-black uppercase tracking-[0.2em] text-xs rounded-2xl transition-all shadow-lg ${
                proof && !loading
                  ? "bg-blue-600 text-white hover:bg-blue-500 shadow-blue-600/20"
                  : "bg-slate-800 text-slate-600 cursor-not-allowed"
              }`}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <div className="h-3 w-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Synchronizing...
                </span>
              ) : (
                "I Have Sent The Payment"
              )}
            </button>
          </div>
        </div>
      </ModalPortal>
    </div>
  );
};

export default DepositPage;