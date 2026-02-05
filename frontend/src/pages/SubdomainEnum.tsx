import React, { useState } from 'react';
import { Search, Globe, Database, Server } from 'lucide-react';
import ToolLayout from '../components/layout/ToolLayout';

const SubdomainEnum: React.FC = () => {
    const [target, setTarget] = useState('');
    const [subdomains, setSubdomains] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    const startEnum = async () => {
        if (!target) return;
        setLoading(true);
        try {
            const response = await fetch('http://127.0.0.1:8000/api/subdomains', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: target })
            });
            const data = await response.json();
            if (data.status === 'success') {
                setSubdomains(data.subdomains);
            }
        } catch (error) {
            alert("Enumeration failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ToolLayout title="Subdomain Reconnaissance" icon={Globe} status={loading ? 'running' : 'idle'}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">

                {/* Control Panel */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-[#1e293b]/50 backdrop-blur border border-slate-700 p-6 rounded-2xl shadow-xl">
                        <label className="text-xs font-mono text-cyan-400 uppercase mb-2 block">Parent Domain</label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="example.com"
                                value={target}
                                onChange={(e) => setTarget(e.target.value)}
                                className="w-full bg-[#0f172a] border border-slate-600 rounded-lg p-3 text-white font-mono focus:border-cyan-500 transition-all outline-none"
                            />
                        </div>
                        <button
                            onClick={startEnum}
                            disabled={loading}
                            className="w-full mt-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded-lg shadow-lg active:scale-95 transition-all"
                        >
                            {loading ? "SEARCHING..." : "ENUMERATE ASSETS"}
                        </button>
                    </div>

                    <div className="bg-[#1e293b]/30 p-6 rounded-2xl border border-slate-800 text-sm text-slate-400">
                        <h4 className="font-bold text-white mb-2 flex items-center gap-2"><Database size={16} /> Asset Inventory</h4>
                        <p>Discover hidden subdomains to expand your attack surface. This tool queries public records and DNS entries.</p>
                    </div>
                </div>

                {/* Results Panel */}
                <div className="lg:col-span-2 bg-[#1e293b]/50 backdrop-blur border border-slate-700 rounded-2xl p-6 flex flex-col shadow-xl">
                    <div className="flex justify-between items-center mb-6 border-b border-slate-700 pb-4">
                        <h3 className="font-bold text-white text-lg">Discovered Assets</h3>
                        <span className="font-mono text-cyan-400 text-sm">{subdomains.length} Found</span>
                    </div>

                    <div className="flex-1 overflow-y-auto">
                        {subdomains.length > 0 ? (
                            <div className="grid gap-2">
                                {subdomains.map((sub, index) => (
                                    <div key={index} className="bg-[#0f172a] p-4 rounded-lg border border-slate-800 flex items-center gap-4 hover:border-cyan-500/50 transition-colors group">
                                        <div className="w-2 h-2 rounded-full bg-cyan-500 group-hover:shadow-[0_0_10px_cyan]" />
                                        <span className="font-mono text-slate-300 group-hover:text-white">{sub}</span>
                                        <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Server size={14} className="text-slate-500" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center opacity-30">
                                <Search size={64} className="mb-4" />
                                <p>No assets discovered yet.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </ToolLayout>
    );
};

export default SubdomainEnum;
