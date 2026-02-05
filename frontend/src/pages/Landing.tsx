import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Lock, Terminal, Globe, ChevronRight, Fingerprint } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Landing() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [authStep, setAuthStep] = useState(0);

    const handleLogin = () => {
        setLoading(true);
        // Simulate auth sequence
        setTimeout(() => setAuthStep(1), 500); // Connecting
        setTimeout(() => setAuthStep(2), 1500); // Verifying
        setTimeout(() => setAuthStep(3), 2500); // Success
        setTimeout(() => navigate('/dashboard'), 3200);
    };

    return (
        <div className="h-screen bg-[#020617] text-white overflow-hidden relative font-sans selection:bg-cyan-500/30 selection:text-cyan-400">

            {/* --- Animated Background --- */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:100%_2px,60px_60px,60px_60px] pointer-events-none opacity-40" />
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />

            {/* Matrix/Code Rain Effect (Simulated with simple repeating logic for perf) */}
            <div className="absolute left-10 top-0 h-full w-px bg-gradient-to-b from-transparent via-cyan-500/20 to-transparent opacity-50" />
            <div className="absolute right-10 top-0 h-full w-px bg-gradient-to-b from-transparent via-purple-500/20 to-transparent opacity-50" />

            <main className="relative z-10 h-full flex flex-col items-center justify-center p-6">

                <AnimatePresence mode="wait">
                    {!loading ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="text-center max-w-4xl"
                        >
                            {/* Logo */}
                            <div className="mb-8 flex justify-center">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-cyan-500 blur-2xl opacity-20 animate-pulse" />
                                    <Shield size={80} className="text-cyan-400 relative z-10" />
                                    <Lock size={30} className="text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20" />
                                </div>
                            </div>

                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-slate-400">
                                CYBER <span className="text-cyan-500">ARENA</span>
                            </h1>

                            <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto font-mono leading-relaxed">
                                Advanced Security Operations Platform. <br />
                                <span className="text-cyan-500/70">Pentesting</span> // <span className="text-purple-500/70">SOC Analysis</span> // <span className="text-emerald-500/70">Network Forensics</span>
                            </p>

                            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                                <button
                                    onClick={handleLogin}
                                    className="group relative px-8 py-4 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-bold text-lg tracking-wide overflow-hidden transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_40px_rgba(6,182,212,0.5)] active:scale-95"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                                    <span className="relative flex items-center gap-3">
                                        <Fingerprint /> ACCESS TERMINAL
                                    </span>
                                </button>

                                <button className="px-8 py-4 border border-slate-700 hover:border-slate-500 text-slate-300 rounded-lg font-medium flex items-center gap-2 hover:bg-white/5 transition-all">
                                    <Globe size={18} /> Documentation
                                </button>
                            </div>

                            {/* Footer Stats */}
                            <div className="mt-20 grid grid-cols-3 gap-8 text-center border-t border-slate-800/50 pt-8 max-w-2xl mx-auto">
                                <div className="space-y-1">
                                    <div className="text-2xl font-bold font-mono text-white">v2.4</div>
                                    <div className="text-xs text-slate-500 uppercase tracking-widest">Version</div>
                                </div>
                                <div className="space-y-1">
                                    <div className="text-2xl font-bold font-mono text-emerald-400">ONLINE</div>
                                    <div className="text-xs text-slate-500 uppercase tracking-widest">System Status</div>
                                </div>
                                <div className="space-y-1">
                                    <div className="text-2xl font-bold font-mono text-cyan-400">SECURE</div>
                                    <div className="text-xs text-slate-500 uppercase tracking-widest">Connection</div>
                                </div>
                            </div>

                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="bg-[#0f172a] border border-cyan-500/30 p-10 rounded-xl shadow-2xl max-w-md w-full relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-scanline" />

                            <div className="flex flex-col items-center gap-6">
                                <div className="w-16 h-16 rounded-full border-2 border-cyan-500/30 border-t-cyan-500 animate-spin" />

                                <div className="space-y-2 text-center">
                                    <h3 className="text-xl font-bold text-white uppercase tracking-widest">Authenticating</h3>
                                    <div className="h-6 font-mono text-cyan-400 text-sm">
                                        {authStep === 1 && "> Establishing Secure Handshake..."}
                                        {authStep === 2 && "> Verifying Credentials..."}
                                        {authStep === 3 && "> ACCESS GRANTED. WELCOME."}
                                    </div>
                                </div>

                                <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: authStep === 3 ? "100%" : `${authStep * 33}%` }}
                                        className="h-full bg-cyan-500"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
}
