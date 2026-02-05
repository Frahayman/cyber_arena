import React, { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Terminal, Activity, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

interface ToolLayoutProps {
    title: string;
    icon?: React.ElementType;
    children: ReactNode;
    status?: 'idle' | 'running' | 'completed' | 'error';
}

const ToolLayout: React.FC<ToolLayoutProps> = ({ title, icon: Icon, children, status = 'idle' }) => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#0f172a] text-slate-300 font-sans flex flex-col relative overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

            <header className="bg-[#1e293b]/50 backdrop-blur-md border-b border-slate-800 p-4 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('/')}
                            className="bg-slate-800/50 hover:bg-slate-700/50 p-2 rounded-lg transition-colors border border-slate-700"
                        >
                            <ArrowLeft size={20} />
                        </button>
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${title.includes('Red') ? 'bg-red-500/10 text-red-400' :
                                    title.includes('Blue') ? 'bg-blue-500/10 text-blue-400' :
                                        'bg-cyan-500/10 text-cyan-400'
                                }`}>
                                {Icon ? <Icon size={24} /> : <Terminal size={24} />}
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-white tracking-tight">{title}</h1>
                                <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                    SYSTEM_READY
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className={`px-3 py-1 rounded-full border text-xs font-mono flex items-center gap-2 ${status === 'running' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' :
                                status === 'completed' ? 'bg-green-500/10 border-green-500/20 text-green-400' :
                                    status === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-400' :
                                        'bg-slate-800/50 border-slate-700 text-slate-400'
                            }`}>
                            <Activity size={14} />
                            {status === 'running' ? 'PROCESS_ACTIVE' :
                                status === 'completed' ? 'TASK_COMPLETED' :
                                    status === 'error' ? 'SYSTEM_ERROR' : 'IDLE'}
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-1 max-w-7xl mx-auto w-full p-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="h-full flex flex-col"
                >
                    {children}
                </motion.div>
            </main>
        </div>
    );
};

export default ToolLayout;
