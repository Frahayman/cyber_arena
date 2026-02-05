import { useNavigate, useLocation } from "react-router-dom";
import {
    Home,
    Shield,
    ShieldAlert,
    MessageSquare,
    User,
    Info,
    LogOut,
    Zap
} from "lucide-react";
import { motion } from "framer-motion";

export default function Sidebar() {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <aside className="w-64 flex-shrink-0 flex flex-col bg-[#1a222c]/95 backdrop-blur-md border-r border-slate-700/50 relative overflow-hidden">
            {/* Ambient Background Gradient */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-cyan-500/5 via-transparent to-red-500/5 pointer-events-none" />

            <div className="pt-24 pb-4 flex-1 flex flex-col px-4 space-y-2 relative z-10">
                <nav className="space-y-1">
                    <NavItem
                        icon={<Home size={20} />}
                        label="Dashboard"
                        onClick={() => navigate('/')}
                        active={location.pathname === '/'}
                    />

                    <div className="pt-4 pb-2 text-xs font-mono text-slate-500 uppercase tracking-widest px-4">Operations</div>

                    <NavItem
                        icon={<Shield size={20} />}
                        label="Red Team"
                        onClick={() => navigate('/pentest')}
                        active={location.pathname === '/pentest'}
                        color="red"
                    />
                    <NavItem
                        icon={<ShieldAlert size={20} />}
                        label="Blue Team"
                        onClick={() => navigate('/soc')}
                        active={location.pathname === '/soc'}
                        color="blue"
                    />
                    <NavItem
                        icon={<Zap size={20} />}
                        label="Active Tools"
                        onClick={() => navigate('/tools')}
                        active={location.pathname.startsWith('/tools')}
                        color="yellow"
                    />

                    <div className="pt-4 pb-2 text-xs font-mono text-slate-500 uppercase tracking-widest px-4">System</div>
                    <NavItem icon={<MessageSquare size={20} />} label="Encrypted Chat" />
                    <NavItem icon={<Info size={20} />} label="Documentation" />
                </nav>

                <div className="mt-auto pt-4 border-t border-slate-700/50 space-y-1">
                    <NavItem icon={<User size={20} />} label="Profile Settings" />
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300">
                        <LogOut size={20} />
                        <span>Disconnect</span>
                    </button>
                </div>
            </div>
        </aside>
    );
}

function NavItem({ icon, label, active = false, onClick, color = 'cyan' }: { icon: React.ReactNode; label: string; active?: boolean, onClick?: () => void, color?: 'cyan' | 'red' | 'blue' | 'yellow' }) {
    const activeColors = {
        cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.2)]",
        red: "bg-red-500/10 text-red-400 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]",
        blue: "bg-blue-500/10 text-blue-400 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]",
        yellow: "bg-yellow-500/10 text-yellow-400 border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.2)]"
    };

    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-sm font-medium group border border-transparent
            ${active
                    ? `${activeColors[color]} font-bold`
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
        >
            <span className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>
                {icon}
            </span>
            <span>{label}</span>
            {active && (
                <motion.div
                    layoutId="activePill"
                    className={`ml-auto w-1.5 h-1.5 rounded-full ${color === 'red' ? 'bg-red-500' :
                            color === 'blue' ? 'bg-blue-500' :
                                color === 'yellow' ? 'bg-yellow-500' :
                                    'bg-cyan-400'
                        }`}
                />
            )}
        </button>
    );
}
