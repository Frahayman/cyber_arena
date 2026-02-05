import Sidebar from "../components/layout/Sidebar";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, ShieldAlert, Target, Wifi, Zap, Lock, Globe, Server, Crosshair } from "lucide-react";
import { StatCard, ActivityFeed, SystemStatus } from "../components/dashboard/DashboardWidgets";

export default function Dashboard() {
    const navigate = useNavigate();

    return (
        <div className="flex h-screen bg-[#050a10] text-slate-300 font-sans overflow-hidden">
            <Sidebar />

            <div className="flex-1 flex flex-col relative overflow-hidden">
                {/* --- Cyber-Industrial Background --- */}
                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:100%_2px,40px_40px,40px_40px] pointer-events-none" />

                {/* Faint World Map / Geo Data Overlay */}
                <div className="absolute right-0 top-0 w-2/3 h-full opacity-5 pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-no-repeat bg-contain bg-right" />

                <main className="flex-1 overflow-y-auto p-8 relative z-10 custom-scrollbar">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-[1600px] mx-auto space-y-6"
                    >
                        {/* Header Section */}
                        <div className="flex items-end justify-between mb-8 border-b border-slate-800/50 pb-4">
                            <div>
                                <h1 className="text-4xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                                    <Globe size={32} className="text-cyan-500" />
                                    Command Center_
                                </h1>
                                <p className="text-slate-500 font-mono text-sm mt-1">
                                    OPERATOR: ADMIN // SESSION_ID: <span className="text-cyan-500">CYB-9982</span>
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="font-mono text-xs text-slate-500 uppercase">System Status</span>
                                <div className="flex items-center gap-2 bg-emerald-900/10 border border-emerald-500/20 px-3 py-1 rounded">
                                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                    <span className="text-sm font-bold text-emerald-500 tracking-wide">ONLINE</span>
                                </div>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <StatCard icon={Target} label="Active Targets" value="12" trend="+3 NEW" color="red" />
                            <StatCard icon={ShieldAlert} label="Vuln. Detected" value="84" trend="12 CRITICAL" color="blue" />
                            <StatCard icon={Wifi} label="Net Traffic" value="1.2 TB" trend="STABLE" color="green" />
                            <StatCard icon={Zap} label="Threat Level" value="HIGH" color="purple" />
                        </div>

                        {/* Main Operations & Layout Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[550px]">

                            {/* Operations Panels (Left - Span 8) */}
                            <div className="lg:col-span-8 grid grid-rows-2 gap-4 h-full">
                                {/* Red Team Operation Panel */}
                                <motion.div
                                    whileHover={{ scale: 1.005 }}
                                    onClick={() => navigate('/pentest')}
                                    className="relative group cursor-pointer bg-[#0f172a]/40 border border-slate-700/50 hover:border-red-500/50 rounded-lg overflow-hidden transition-all duration-300"
                                >
                                    <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    {/* Icon Background */}
                                    <Target className="absolute -right-10 -bottom-10 text-red-500/10 w-64 h-64 -rotate-12 transition-transform group-hover:scale-110" />

                                    <div className="absolute top-4 right-4 text-xs font-mono text-red-500 border border-red-500/30 px-2 py-0.5 rounded">
                                        OFFENSIVE_OPS
                                    </div>

                                    <div className="p-8 h-full flex flex-col justify-center relative z-10">
                                        <div className="w-16 h-16 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center justify-center mb-4 group-hover:shadow-[0_0_20px_rgba(239,68,68,0.3)] transition-shadow">
                                            <Crosshair size={32} className="text-red-500" />
                                        </div>
                                        <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-2">Red Team</h2>
                                        <p className="text-slate-400 max-w-md font-mono text-sm border-l-2 border-red-500/30 pl-3">
                                            Manage adversarial simulations, pentest campaigns, and exploit delivery systems.
                                        </p>
                                    </div>
                                </motion.div>

                                {/* Blue Team Operation Panel */}
                                <motion.div
                                    whileHover={{ scale: 1.005 }}
                                    onClick={() => navigate('/soc')}
                                    className="relative group cursor-pointer bg-[#0f172a]/40 border border-slate-700/50 hover:border-blue-500/50 rounded-lg overflow-hidden transition-all duration-300"
                                >
                                    <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <Shield className="absolute -right-10 -bottom-10 text-blue-500/10 w-64 h-64 -rotate-12 transition-transform group-hover:scale-110" />

                                    <div className="absolute top-4 right-4 text-xs font-mono text-blue-500 border border-blue-500/30 px-2 py-0.5 rounded">
                                        DEFENSIVE_OPS
                                    </div>

                                    <div className="p-8 h-full flex flex-col justify-center relative z-10">
                                        <div className="w-16 h-16 bg-blue-500/10 border border-blue-500/30 rounded-lg flex items-center justify-center mb-4 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-shadow">
                                            <Lock size={32} className="text-blue-500" />
                                        </div>
                                        <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-2">Blue Team</h2>
                                        <p className="text-slate-400 max-w-md font-mono text-sm border-l-2 border-blue-500/30 pl-3">
                                            Monitor security events, analyze logs, and manage incident response protocols.
                                        </p>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Sidebar Column (Right - Span 4) */}
                            <div className="lg:col-span-4 flex flex-col gap-4 h-full bg-[#0b101a]/50 p-4 border border-slate-800/50 rounded-lg">
                                <div className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                                    <Server size={12} /> Live Telemetry
                                </div>
                                <div className="flex-1 min-h-0">
                                    <ActivityFeed />
                                </div>
                                <div>
                                    <SystemStatus />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </main>
            </div>
        </div>
    );
}
