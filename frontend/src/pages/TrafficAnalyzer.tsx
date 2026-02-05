import React, { useState, useEffect } from 'react';
import { Activity, Play, RefreshCw, Wifi, ArrowDown, ArrowUp, Layers } from 'lucide-react';
import ToolLayout from '../components/layout/ToolLayout';

interface Packet {
    id: number;
    protocol: string;
    source: string;
    destination: string;
    length: number;
    info: string;
}

const TrafficAnalyzer: React.FC = () => {
    const [packets, setPackets] = useState<Packet[]>([]);
    const [loading, setLoading] = useState(false);
    const [capturing, setCapturing] = useState(false);

    const loadTraffic = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://127.0.0.1:8000/api/analyze');
            const data = await response.json();

            if (data.status === 'success') {
                setPackets(data.data);
            }
        } catch (error) {
            console.error("Failed to load traffic data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadTraffic();
    }, []);

    return (
        <ToolLayout title="Network Traffic Analyzer" icon={Wifi} status={capturing ? 'running' : 'idle'}>
            <div className="flex flex-col h-full gap-6">

                {/* Traffic Visualizer (Top) */}
                <div className="h-48 bg-[#1e293b]/50 backdrop-blur border border-slate-700 rounded-2xl p-6 relative overflow-hidden flex items-end gap-2">
                    <div className="absolute top-4 left-6 text-xs font-mono text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <Activity size={14} className="text-purple-400" /> Live Bandwidth Usage
                    </div>
                    {/* Fake Bars Visualization */}
                    {Array.from({ length: 40 }).map((_, i) => (
                        <div
                            key={i}
                            className="flex-1 bg-gradient-to-t from-purple-500/20 to-cyan-500/80 rounded-t-sm transition-all duration-500 ease-in-out"
                            style={{
                                height: `${Math.random() * 100}%`,
                                opacity: Math.random() > 0.3 ? 0.8 : 0.2
                            }}
                        />
                    ))}
                </div>

                {/* Controls & Table */}
                <div className="flex-1 bg-[#1e293b]/50 backdrop-blur border border-slate-700 rounded-2xl overflow-hidden flex flex-col shadow-xl">
                    {/* Toolbar */}
                    <div className="p-4 border-b border-slate-700 bg-slate-800/50 flex justify-between items-center">
                        <div className="flex gap-2">
                            <button
                                onClick={() => setCapturing(!capturing)}
                                className={`px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-all ${capturing
                                        ? 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20'
                                        : 'bg-green-500/10 text-green-400 border border-green-500/20 hover:bg-green-500/20'
                                    }`}
                            >
                                <Play size={16} className={capturing ? 'hidden' : 'block'} />
                                <div className={`w-3 h-3 bg-red-500 rounded-full animate-pulse ${capturing ? 'block' : 'hidden'}`} />
                                {capturing ? 'STOP CAPTURE' : 'START CAPTURE'}
                            </button>
                            <button
                                onClick={loadTraffic}
                                className="px-4 py-2 bg-slate-700/50 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium border border-slate-600 flex items-center gap-2"
                            >
                                <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Refresh
                            </button>
                        </div>
                        <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
                            <span className="flex items-center gap-1"><ArrowDown size={12} /> 12.4 MB</span>
                            <span className="flex items-center gap-1"><ArrowUp size={12} /> 2.1 MB</span>
                            <span className="flex items-center gap-1"><Layers size={12} /> {packets.length} Packets</span>
                        </div>
                    </div>

                    {/* Data Table */}
                    <div className="flex-1 overflow-auto bg-[#0f172a]/80">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-[#0f172a] text-slate-500 font-mono text-xs uppercase sticky top-0 z-10">
                                <tr>
                                    <th className="p-3 border-b border-slate-700 w-20">No.</th>
                                    <th className="p-3 border-b border-slate-700 w-32">Time</th>
                                    <th className="p-3 border-b border-slate-700 w-40">Source</th>
                                    <th className="p-3 border-b border-slate-700 w-40">Destination</th>
                                    <th className="p-3 border-b border-slate-700 w-24">Proto</th>
                                    <th className="p-3 border-b border-slate-700 w-24">Len</th>
                                    <th className="p-3 border-b border-slate-700">Info</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800 font-mono text-xs">
                                {loading && packets.length === 0 && (
                                    <tr><td colSpan={7} className="p-10 text-center text-slate-500">Initializing packet capture interfaces...</td></tr>
                                )}
                                {packets.map((pkt) => (
                                    <tr key={pkt.id} className="hover:bg-slate-800/50 transition-colors group cursor-pointer selection:bg-cyan-500/30">
                                        <td className="p-3 text-slate-500 border-r border-slate-800">{pkt.id}</td>
                                        <td className="p-3 text-slate-500 border-r border-slate-800">0.00{pkt.id}</td>
                                        <td className="p-3 text-cyan-400 border-r border-slate-800">{pkt.source}</td>
                                        <td className="p-3 text-purple-400 border-r border-slate-800">{pkt.destination}</td>
                                        <td className="p-3 border-r border-slate-800">
                                            <span className={`px-1.5 py-0.5 rounded font-bold ${pkt.protocol === 'TCP' ? 'bg-green-500/20 text-green-400' :
                                                    pkt.protocol === 'UDP' ? 'bg-orange-500/20 text-orange-400' :
                                                        pkt.protocol === 'HTTP' ? 'bg-purple-500/20 text-purple-400' :
                                                            'bg-slate-700 text-slate-300'
                                                }`}>
                                                {pkt.protocol}
                                            </span>
                                        </td>
                                        <td className="p-3 text-slate-400 border-r border-slate-800">{pkt.length}</td>
                                        <td className="p-3 text-slate-300 truncate max-w-md group-hover:text-white">{pkt.info}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </ToolLayout>
    );
};

export default TrafficAnalyzer;
