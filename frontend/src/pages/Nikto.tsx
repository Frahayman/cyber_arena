import React, { useState } from 'react';
import { Terminal, Shield, Play } from 'lucide-react';
import ToolLayout from '../components/layout/ToolLayout';

const Nikto: React.FC = () => {
    const [target, setTarget] = useState('');
    const [output, setOutput] = useState<string>('');
    const [loading, setLoading] = useState(false);

    const startScan = async () => {
        if (!target) return;

        setLoading(true);
        setOutput(">$ Initializing Nikto Engine...\n>$ Target: " + target + "\n>$ Please wait, scanning web vulnerabilities...\n");

        try {
            const response = await fetch(`http://127.0.0.1:8000/api/v1/nikto?target=${target}`);
            const data = await response.json();

            if (response.ok) {
                setOutput(data.raw_output || "Scan completed. No major issues found.");
            } else {
                setOutput(`[ERROR]: ${data.detail || "Something went wrong"}`);
            }
        } catch (error) {
            setOutput("[FATAL ERROR]: Could not connect to Backend API. Make sure your Python server is running.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ToolLayout title="Nikto Web Scanner" icon={Shield} status={loading ? 'running' : 'idle'}>
            <div className="flex flex-col h-full gap-6">
                {/* Header */}
                <div className="flex gap-4">
                    <input
                        type="text"
                        placeholder="Target IP / Hostname (e.g. 127.0.0.1)"
                        value={target}
                        onChange={(e) => setTarget(e.target.value)}
                        className="flex-1 bg-[#1e293b]/50 border border-slate-700 rounded-lg p-4 font-mono text-green-400 focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all outline-none"
                    />
                    <button
                        onClick={startScan}
                        disabled={loading}
                        className="bg-green-600 hover:bg-green-500 text-black font-bold px-8 rounded-lg shadow-lg active:scale-95 transition-all flex items-center gap-2"
                    >
                        <Play size={18} fill="currentColor" /> {loading ? "SCANNING..." : "EXECUTE"}
                    </button>
                </div>

                {/* Hacking Terminal */}
                <div className="flex-1 bg-black rounded-lg border border-slate-800 shadow-2xl p-6 relative overflow-hidden flex flex-col font-mono text-sm">
                    {/* Retro CRT Effect Overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 pointer-events-none bg-[length:100%_2px,3px_100%] opacity-20" />

                    <div className="flex items-center gap-2 mb-4 opacity-50 border-b border-white/10 pb-2">
                        <Terminal size={14} className="text-green-500" />
                        <span className="text-green-500 uppercase tracking-widest text-xs">Term_Output_v1.0</span>
                    </div>

                    <pre className="flex-1 overflow-y-auto text-green-500 leading-relaxed whitespace-pre-wrap custom-scrollbar z-0 p-2">
                        {output || <span className="animate-pulse">_ Awaiting command input...</span>}
                    </pre>

                </div>
            </div>
        </ToolLayout>
    );
};

export default Nikto;