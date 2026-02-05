import { motion } from "framer-motion";
import { Activity, Shield, Wifi, Database, Terminal, Clock, Cpu, HardDrive, Globe } from "lucide-react";

// --- Stat Card: Technical Readout Style ---
export function StatCard({ label, value, trend, icon: Icon, color }: { label: string, value: string, trend?: string, icon: any, color: "blue" | "red" | "green" | "purple" }) {
    const colorClasses = {
        blue: "text-cyan-400 border-cyan-500/30 bg-cyan-900/10 shadow-[0_0_20px_rgba(6,182,212,0.1)]",
        red: "text-red-500 border-red-500/30 bg-red-900/10 shadow-[0_0_20px_rgba(239,68,68,0.1)]",
        green: "text-emerald-400 border-emerald-500/30 bg-emerald-900/10 shadow-[0_0_20px_rgba(16,185,129,0.1)]",
        purple: "text-purple-400 border-purple-500/30 bg-purple-900/10 shadow-[0_0_20px_rgba(168,85,247,0.1)]",
    };

    return (
        <motion.div
            whileHover={{ scale: 1.02, backgroundColor: "rgba(15, 23, 42, 0.8)" }}
            className={`relative p-0 rounded-lg border ${colorClasses[color].split(" ")[1]} ${colorClasses[color].split(" ")[2]} overflow-hidden group`}
        >
            {/* Tech Decoration Lines */}
            <div className={`absolute top-0 right-0 p-2 opacity-50`}>
                <div className="flex gap-1">
                    <div className={`w-1 h-1 rounded-full ${colorClasses[color].split(" ")[0]} bg-current`} />
                    <div className={`w-1 h-1 rounded-full ${colorClasses[color].split(" ")[0]} bg-current`} />
                    <div className={`w-1 h-1 rounded-full ${colorClasses[color].split(" ")[0]} bg-current`} />
                </div>
            </div>

            <div className="p-5 flex items-start justify-between relative z-10">
                <div>
                    <div className="flex items-center gap-2 mb-2 opacity-80">
                        <Icon size={16} className={colorClasses[color].split(" ")[0]} />
                        <h3 className="text-slate-400 text-xs font-mono uppercase tracking-widest">{label}</h3>
                    </div>
                    <div className="text-3xl font-bold font-mono text-white tracking-tighter">
                        {value}
                    </div>
                </div>
                {trend && (
                    <div className={`text-xs font-mono px-2 py-1 rounded bg-black/40 border ${colorClasses[color].split(" ")[1]} ${colorClasses[color].split(" ")[0]} mt-auto`}>
                        {trend}
                    </div>
                )}
            </div>

            {/* Scanline Effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000" />

            {/* Bottom Tech Bar */}
            <div className={`absolute bottom-0 left-0 w-full h-1 ${colorClasses[color].split(" ")[2].replace('bg-', 'bg-')}/50`} />
            <div className={`absolute bottom-0 left-0 w-1/3 h-1 ${colorClasses[color].split(" ")[0].replace('text-', 'bg-')}`} />
        </motion.div>
    );
}

// --- Activity Feed: Terminal Log Style ---
export function ActivityFeed() {
    const activities = [
        { id: 1, action: "SCAN_COMPLETE", target: "192.168.1.105", time: "00:02:14", type: "scan" },
        { id: 2, action: "THREAT_DETECTED", target: "WebServer_01", time: "00:15:33", type: "alert" },
        { id: 3, action: "SSH_SESSION_INIT", target: "Gateway_Proxy", time: "01:00:12", type: "info" },
        { id: 4, action: "DB_DUMP_DETECTED", target: "SQL-Prod-DB", time: "02:45:00", type: "alert" },
        { id: 5, action: "USER_AUTH_SUCCESS", target: "Admin_Portal", time: "03:12:45", type: "info" },
    ];

    return (
        <div className="bg-[#0f172a]/80 border border-slate-700/50 rounded-lg p-0 backdrop-blur-md h-full flex flex-col overflow-hidden">
            <div className="bg-slate-900/50 p-3 border-b border-slate-700/50 flex items-center justify-between">
                <h3 className="text-cyan-400 font-mono text-sm uppercase tracking-wider flex items-center gap-2">
                    <Terminal size={14} /> System Logs
                </h3>
                <div className="flex gap-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full" />
                    <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                </div>
            </div>
            <div className="p-4 space-y-2 font-mono text-xs overflow-y-auto custom-scrollbar flex-1">
                {activities.map((item, idx) => (
                    <div key={item.id} className="flex gap-3 hover:bg-white/5 p-1 rounded transition-colors group cursor-pointer">
                        <span className="text-slate-500">[{item.time}]</span>
                        <span className={`font-bold ${item.type === 'scan' ? 'text-blue-400' :
                                item.type === 'alert' ? 'text-red-500' : 'text-emerald-400'
                            }`}>
                            {item.action}
                        </span>
                        <span className="text-slate-400 group-hover:text-white transition-colors">
                            :: {item.target}
                        </span>
                    </div>
                ))}
                <div className="animate-pulse text-cyan-500">_ Awaiting new events...</div>
            </div>
        </div>
    );
}

// --- System Status: Server Rack Style ---
export function SystemStatus() {
    return (
        <div className="bg-[#0f172a]/80 border border-slate-700/50 rounded-lg p-5 backdrop-blur-md">
            <h3 className="text-slate-300 font-mono text-xs uppercase tracking-wider mb-4 flex items-center gap-2 pb-2 border-b border-slate-800">
                <Cpu size={14} className="text-purple-400" /> Resource Monitor
            </h3>
            <div className="space-y-4">
                <StatusItem label="CPU_CORE_0" value={42} color="bg-cyan-500" />
                <StatusItem label="MEM_ALLOC" value={68} color="bg-purple-500" />
                <StatusItem label="NET_THROUGHPUT" value={24} color="bg-emerald-500" />
                <StatusItem label="STORAGE_I/O" value={88} color="bg-red-500" warning />
            </div>
        </div>
    );
}

function StatusItem({ label, value, color, warning }: { label: string, value: number, color: string, warning?: boolean }) {
    return (
        <div>
            <div className="flex justify-between text-[10px] font-mono mb-1 uppercase text-slate-400">
                <span>{label}</span>
                <span className={warning ? "text-red-400 animate-pulse" : "text-cyan-400"}>{value}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-800 rounded-none overflow-hidden flex gap-0.5">
                {Array.from({ length: 20 }).map((_, i) => (
                    <div
                        key={i}
                        className={`flex-1 transition-all duration-300 ${i < (value / 5) ? color : 'bg-transparent'
                            }`}
                        style={{ opacity: i < (value / 5) ? 1 : 0.1 }}
                    />
                ))}
            </div>
        </div>
    );
}
