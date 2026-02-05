import { useState } from 'react';
import { Radar, Play, Server, Shield, Activity, Terminal as TerminalIcon } from 'lucide-react';
import ToolLayout from '../components/layout/ToolLayout';

const Scanner = () => {
  const [target, setTarget] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState<string[]>([]);

  const addToConsole = (msg: string) => {
    setConsoleOutput(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const handleScan = async () => {
    if (!target) {
      addToConsole("Error: No target specified.");
      return;
    }

    setLoading(true);
    setResults([]);
    setConsoleOutput([]);
    addToConsole(`Initializing Nmap engine...`);
    addToConsole(`Target set to: ${target}`);
    addToConsole(`Starting rapid port scan (-F)...`);

    try {
      const response = await fetch(`http://127.0.0.1:8000/api/v1/nmap?target=${target}`);

      if (!response.ok) throw new Error("Server error");

      const data = await response.json();
      setResults(data.data || []);

      addToConsole(`Scan completed successfully.`);
      addToConsole(`Found ${data.data?.length || 0} open ports.`);
    } catch (error) {
      addToConsole(`CRITICAL ERROR: Connection to backend failed.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolLayout title="Nmap Network Scanner" icon={Radar} status={loading ? 'running' : 'idle'}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">

        {/* Left Control Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#1e293b]/50 backdrop-blur border border-slate-700 p-6 rounded-2xl shadow-xl">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <TargetInputIcon /> Target Configuration
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-mono text-slate-400 uppercase mb-1 block">Target IP / Hostname</label>
                <input
                  type="text"
                  placeholder="e.g. 192.168.1.1"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-600 rounded-lg p-3 text-cyan-400 font-mono focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all outline-none"
                />
              </div>

              <button
                onClick={handleScan}
                disabled={loading}
                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${loading
                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-lg shadow-cyan-900/20 active:scale-95'
                  }`}
              >
                {loading ? <Activity className="animate-spin" /> : <Play size={20} />}
                {loading ? 'SCANNING...' : 'EXECUTE SCAN'}
              </button>
            </div>
          </div>

          {/* Console Output */}
          <div className="bg-[#0f172a] border border-slate-800 p-4 rounded-2xl h-[300px] overflow-hidden flex flex-col font-mono text-sm relative">
            <div className="absolute top-0 left-0 right-0 bg-slate-800/50 p-2 text-xs text-slate-400 border-b border-slate-700 flex items-center gap-2">
              <TerminalIcon size={12} /> SYSTEM LOG
            </div>
            <div className="mt-8 flex-1 overflow-y-auto space-y-1 text-slate-300">
              <div className="text-green-500">root@cyber_arena:~/tools/nmap# _</div>
              {consoleOutput.map((log, i) => (
                <div key={i} className="opacity-80 border-l-2 border-slate-700 pl-2">{log}</div>
              ))}
              {loading && <div className="animate-pulse text-cyan-500">_ Awaiting response...</div>}
            </div>
          </div>
        </div>

        {/* Right Results Panel */}
        <div className="lg:col-span-2">
          <div className="bg-[#1e293b]/50 backdrop-blur border border-slate-700 rounded-2xl overflow-hidden shadow-xl min-h-[500px] flex flex-col">
            <div className="bg-slate-800/50 p-4 border-b border-slate-700 flex justify-between items-center">
              <h3 className="text-white font-bold flex items-center gap-2">
                <Server size={18} className="text-cyan-400" /> Scan Results
              </h3>
              <div className="flex gap-2 text-xs">
                <span className="px-2 py-1 rounded bg-green-500/10 text-green-400 border border-green-500/20">TCP CONNECT</span>
                <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">-F FAST</span>
              </div>
            </div>

            <div className="flex-1 p-0 overflow-auto">
              {results.length > 0 ? (
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#0f172a] text-slate-400 font-mono text-xs uppercase sticky top-0">
                    <tr>
                      <th className="p-4 border-b border-slate-700">Port</th>
                      <th className="p-4 border-b border-slate-700">State</th>
                      <th className="p-4 border-b border-slate-700">Service</th>
                      <th className="p-4 border-b border-slate-700 w-24">Risk</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/50">
                    {results.map((res, index) => (
                      <tr key={index} className="hover:bg-slate-700/30 transition-colors font-mono text-sm group">
                        <td className="p-4 text-cyan-400 font-bold">{res.port}</td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${res.state === 'open' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                            }`}>
                            {res.state}
                          </span>
                        </td>
                        <td className="p-4 text-slate-300">{res.service}</td>
                        <td className="p-4">
                          <Shield size={16} className="text-slate-600 group-hover:text-yellow-500 transition-colors" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-4">
                  <div className="w-20 h-20 rounded-full bg-slate-800/50 flex items-center justify-center animate-pulse">
                    <Radar size={40} className="opacity-50" />
                  </div>
                  <p>Target acquisition pending. Initiate scan.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

const TargetInputIcon = () => (
  <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

export default Scanner;