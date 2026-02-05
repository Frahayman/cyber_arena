import React, { useState } from 'react';
import { Globe, Search, Link as LinkIcon, ExternalLink, Activity, Network } from 'lucide-react';
import ToolLayout from '../components/layout/ToolLayout';

const WebCrawler: React.FC = () => {
    const [url, setUrl] = useState('');
    const [results, setResults] = useState<{ links_found: number, links: string[], url: string } | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const startCrawl = async () => {
        if (!url) return;

        setLoading(true);
        setError('');
        setResults(null);

        try {
            const response = await fetch('http://127.0.0.1:8000/api/crawl', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url })
            });
            const data = await response.json();

            if (response.ok) {
                setResults(data);
            } else {
                setError(data.detail || "Crawl failed");
            }
        } catch (err) {
            setError("Could not connect to backend server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ToolLayout title="Deep Web Crawler" icon={Globe} status={loading ? 'running' : 'idle'}>
            <div className="flex flex-col gap-6 h-full">

                {/* Input Panel */}
                <div className="bg-[#1e293b]/50 backdrop-blur border border-slate-700 p-6 rounded-2xl shadow-xl flex gap-4 items-end">
                    <div className="flex-1">
                        <label className="text-xs font-mono text-slate-400 uppercase mb-2 block flex items-center gap-2">
                            <Search size={12} /> Target URL
                        </label>
                        <input
                            type="text"
                            placeholder="https://example.com"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            className="w-full bg-[#0f172a] border border-slate-600 rounded-lg p-3 text-cyan-400 font-mono focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all outline-none"
                        />
                    </div>
                    <button
                        onClick={startCrawl}
                        disabled={loading}
                        className={`px-8 py-3.5 rounded-xl font-bold flex items-center gap-2 transition-all h-[50px] ${loading
                                ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20 active:scale-95'
                            }`}
                    >
                        {loading ? <Activity className="animate-spin" /> : <Network size={20} />}
                        {loading ? "CRAWLING..." : "START MAPPING"}
                    </button>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        {error}
                    </div>
                )}

                {/* Results Area */}
                <div className="flex-1 bg-[#1e293b]/50 backdrop-blur border border-slate-700 rounded-2xl overflow-hidden shadow-xl flex flex-col min-h-0">
                    <div className="bg-slate-800/50 p-4 border-b border-slate-700 flex justify-between items-center">
                        <h3 className="text-white font-bold flex items-center gap-2">
                            <LinkIcon size={18} className="text-blue-400" /> Discovered Endpoints
                        </h3>
                        {results && (
                            <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-mono">
                                Total: {results.links_found}
                            </span>
                        )}
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                        {results ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                {results.links.map((link, index) => (
                                    <a
                                        key={index}
                                        href={link}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="bg-[#0f172a]/50 p-3 rounded-lg border border-slate-800 hover:border-blue-500/50 hover:bg-[#0f172a] transition-all group flex items-start gap-3"
                                    >
                                        <div className="mt-1 min-w-[16px]">
                                            <ExternalLink size={14} className="text-slate-600 group-hover:text-blue-400 transition-colors" />
                                        </div>
                                        <span className="text-sm font-mono text-slate-400 group-hover:text-blue-300 break-all leading-tight">
                                            {link}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-4 opacity-50">
                                <Globe size={48} />
                                <p>Ready to map target infrastructure.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </ToolLayout>
    );
};

export default WebCrawler;
