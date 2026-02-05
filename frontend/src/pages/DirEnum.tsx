import React, { useState } from 'react';
import { Folder, Search, FileText, Lock } from 'lucide-react';
import ToolLayout from '../components/layout/ToolLayout';

const DirEnum: React.FC = () => {
    const [target, setTarget] = useState('');
    const [dirs, setDirs] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    const startBrute = async () => {
        if (!target) return;
        setLoading(true);
        try {
            const response = await fetch('http://127.0.0.1:8000/api/directories', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: target })
            });
            const data = await response.json();
            if (data.status === 'success') {
                setDirs(data.directories);
            }
        } catch (error) {
            alert("Directory brute-force failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ToolLayout title="Directory Brute Force" icon={Folder} status={loading ? 'running' : 'idle'}>
            <div className="flex flex-col h-full gap-6">
                {/* Header Input */}
                <div className="bg-[#1e293b]/50 backdrop-blur border border-slate-700 p-6 rounded-2xl flex gap-4 items-center shadow-lg">
                    <div className="p-3 bg-yellow-500/10 rounded-lg text-yellow-500">
                        <Folder size={24} />
                    </div>
                    <input
                        type="text"
                        placeholder="Target URL (e.g. http://example.com)"
                        value={target}
                        onChange={(e) => setTarget(e.target.value)}
                        className="flex-1 bg-transparent border-none text-xl font-mono text-white placeholder-slate-600 focus:ring-0 outline-none"
                    />
                    <button
                        onClick={startBrute}
                        disabled={loading}
                        className="bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-3 px-8 rounded-lg shadow-lg active:scale-95 transition-all"
                    >
                        {loading ? "BRUTEFORCING..." : "START ATTACK"}
                    </button>
                </div>

                {/* Grid Results */}
                <div className="flex-1 overflow-y-auto">
                    {dirs.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {dirs.map((dir, index) => (
                                <div key={index} className="bg-[#0f172a] border border-slate-800 p-6 rounded-xl flex flex-col items-center justify-center gap-3 hover:bg-[#1e293b] hover:border-yellow-500/50 hover:-translate-y-1 transition-all shadow-lg group cursor-pointer">
                                    {dir.includes('admin') || dir.includes('login') ?
                                        <Lock className="text-red-400 group-hover:text-red-300" size={32} /> :
                                        <Folder className="text-yellow-500/50 group-hover:text-yellow-400" size={32} />
                                    }
                                    <span className="font-mono text-sm text-slate-300 group-hover:text-white font-bold">{dir}</span>
                                    <span className="text-[10px] text-slate-500 uppercase tracking-widest group-hover:text-yellow-500/50">200 OK</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center opacity-20">
                            <FileText size={100} />
                            <p className="mt-4 text-xl">Directory listing empty.</p>
                        </div>
                    )}
                </div>
            </div>
        </ToolLayout>
    );
};

export default DirEnum;
