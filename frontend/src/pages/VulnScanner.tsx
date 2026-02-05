import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle, Info, Play, Search, AlertOctagon } from 'lucide-react';
import ToolLayout from '../components/layout/ToolLayout';

const VulnScanner: React.FC = () => {
    const [target, setTarget] = useState('');
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const startScan = async () => {
        if (!target) return alert("Please enter a target URL");
        setLoading(true);
        try {
            const response = await fetch('http://127.0.0.1:8000/api/vuln-scan', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: target })
            });
            const data = await response.json();
            if (data.status === 'success') {
                setResults(data.vulnerabilities);
            }
        } catch (error) {
            alert("Scan failed. Backend might be down.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ToolLayout title="Vulnerability Assessor" icon={ShieldAlert} status={loading ? 'running' : 'idle'}>
            <div className="max-w-5xl mx-auto flex flex-col gap-8 h-full">

                {/* Search Header */}
                <div className="flex gap-4 items-center">
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                        <input
                            type="text"
                            placeholder="Enter target URL to audit (e.g. http://vulnerable-app.com)"
                            value={target}
                            onChange={(e) => setTarget(e.target.value)}
                            className="w-full bg-[#1e293b]/80 border border-slate-700 p-4 pl-12 rounded-xl text-lg text-white font-mono shadow-lg focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 outline-none transition-all"
                        />
                    </div>
                    <button
                        onClick={startScan}
                        disabled={loading}
                        className="bg-red-600 hover:bg-red-500 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-red-900/30 active:scale-95 transition-all flex items-center gap-2"
                    >
                        {loading ? <AlertOctagon className="animate-pulse" /> : <Play fill="currentColor" />}
                        {loading ? "AUDITING..." : "START AUDIT"}
                    </button>
                </div>

                {/* Results Grid */}
                <div className="grid grid-cols-1 gap-4">
                    {results.length > 0 ? results.map((vuln, index) => (
                        <div
                            key={index}
                            className="bg-[#1e293b]/50 backdrop-blur border border-slate-800 p-6 rounded-xl hover:border-slate-600 transition-all group relative overflow-hidden"
                        >
                            <div className={`absolute left-0 top-0 bottom-0 w-1 ${vuln.severity === 'High' ? 'bg-red-500' :
                                    vuln.severity === 'Medium' ? 'bg-orange-500' :
                                        'bg-blue-500'
                                }`} />

                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-3">
                                    {vuln.severity === 'High' ? <AlertTriangle className="text-red-500" /> :
                                        vuln.severity === 'Medium' ? <AlertOctagon className="text-orange-500" /> :
                                            <Info className="text-blue-500" />}
                                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">{vuln.name}</h3>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${vuln.severity === 'High' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                                        vuln.severity === 'Medium' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' :
                                            'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                    }`}>
                                    {vuln.severity} Risk
                                </span>
                            </div>

                            <p className="text-slate-400 mb-4 pl-9">{vuln.description}</p>

                            <div className="pl-9">
                                <code className="bg-[#0f172a] px-3 py-1.5 rounded text-sm font-mono text-cyan-500 border border-slate-800">
                                    {vuln.path}
                                </code>
                            </div>
                        </div>
                    )) : (
                        !loading && (
                            <div className="text-center py-20 opacity-30">
                                <ShieldAlert size={80} className="mx-auto mb-4" />
                                <p className="text-xl">System ready. Awaiting target to initiate vulnerability assessment.</p>
                            </div>
                        )
                    )}
                </div>
            </div>
        </ToolLayout>
    );
};

export default VulnScanner;
