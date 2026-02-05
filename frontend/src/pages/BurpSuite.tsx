import React, { useState } from 'react';

const BurpSuite: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'dashboard' | 'proxy' | 'repeater'>('dashboard');

    // Repeater State
    const [method, setMethod] = useState('GET');
    const [url, setUrl] = useState('http://httpbin.org/get');
    const [reqBody, setReqBody] = useState('');
    const [response, setResponse] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const sendRequest = async () => {
        setLoading(true);
        setResponse(null);
        try {
            const res = await fetch('http://127.0.0.1:8000/api/burp/repeater', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    method,
                    url,
                    headers: {},
                    body: reqBody
                })
            });
            const data = await res.json();
            setResponse(data);
        } catch (error) {
            setResponse({ status: "error", message: "Failed to connect to backend" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#1e1e1e] text-orange-50 font-sans flex flex-col">
            {/* Toolbar */}
            <div className="bg-[#2b2b2b] border-b border-[#3e3e3e] px-4 py-2 flex items-center gap-2 shadow-md">
                <span className="text-orange-500 font-bold mr-4 text-lg">Burp Suite Professional</span>
                {['dashboard', 'proxy', 'repeater'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        className={`px-4 py-1.5 rounded text-sm font-medium transition-colors ${activeTab === tab
                                ? 'bg-[#ff6633] text-white shadow-sm'
                                : 'text-gray-400 hover:text-white hover:bg-[#3e3e3e]'
                            }`}
                    >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="flex-1 p-4 overflow-hidden flex flex-col">

                {/* DASHBOARD TAB */}
                {activeTab === 'dashboard' && (
                    <div className="grid grid-cols-2 gap-4 h-full">
                        <div className="bg-[#2b2b2b] p-6 rounded border border-[#3e3e3e]">
                            <h3 className="text-white font-bold mb-4 border-b border-[#3e3e3e] pb-2">Tasks</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center bg-[#1e1e1e] p-3 rounded border-l-4 border-green-500">
                                    <span>Live Passive Crawl</span>
                                    <span className="text-xs bg-green-900 text-green-300 px-2 py-1 rounded">Running</span>
                                </div>
                                <div className="flex justify-between items-center bg-[#1e1e1e] p-3 rounded border-l-4 border-gray-600 opacity-50">
                                    <span>Live Audit</span>
                                    <span className="text-xs bg-gray-700 text-gray-400 px-2 py-1 rounded">Paused</span>
                                </div>
                            </div>
                        </div>
                        <div className="bg-[#2b2b2b] p-6 rounded border border-[#3e3e3e]">
                            <h3 className="text-white font-bold mb-4 border-b border-[#3e3e3e] pb-2">Event Log</h3>
                            <div className="font-mono text-xs text-gray-400 space-y-1">
                                <p>[Info] Proxy service started on 127.0.0.1:8080</p>
                                <p>[Info] Loaded extension: Cyber Arena Bridge</p>
                                <p>[Info] Project loaded successfully</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* PROXY TAB */}
                {activeTab === 'proxy' && (
                    <div className="bg-[#2b2b2b] rounded border border-[#3e3e3e] flex-1 flex flex-col">
                        <div className="p-2 border-b border-[#3e3e3e] bg-[#333] flex gap-2">
                            <button className="bg-[#ff6633] text-white px-3 py-1 rounded text-xs font-bold">Intercept is On</button>
                            <button className="bg-[#4a4a4a] text-gray-300 px-3 py-1 rounded text-xs">HTTP History</button>
                        </div>
                        <div className="flex-1 overflow-auto">
                            <table className="w-full text-left text-xs font-mono">
                                <thead className="bg-[#1e1e1e] text-gray-500 sticky top-0">
                                    <tr className="border-b border-[#3e3e3e]">
                                        <th className="p-2 w-16">#</th>
                                        <th className="p-2 w-16">Method</th>
                                        <th className="p-2">URL</th>
                                        <th className="p-2 w-24">Status</th>
                                        <th className="p-2 w-24">Length</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#3e3e3e] text-gray-300">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <tr key={i} className="hover:bg-[#3e3e3e]">
                                            <td className="p-2 text-gray-500">{i}</td>
                                            <td className="p-2">GET</td>
                                            <td className="p-2 text-blue-400">http://example.com/api/v1/user/{i}</td>
                                            <td className="p-2 text-green-400">200 OK</td>
                                            <td className="p-2 text-gray-500">1,24{i}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* REPEATER TAB */}
                {activeTab === 'repeater' && (
                    <div className="flex flex-col h-full gap-4">
                        {/* Request Controls */}
                        <div className="flex gap-2">
                            <select
                                value={method}
                                onChange={(e) => setMethod(e.target.value)}
                                className="bg-[#1e1e1e] border border-[#3e3e3e] rounded px-3 py-2 font-bold text-orange-500 focus:outline-none"
                            >
                                <option>GET</option>
                                <option>POST</option>
                                <option>PUT</option>
                                <option>DELETE</option>
                            </select>
                            <input
                                type="text"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                className="flex-1 bg-[#1e1e1e] border border-[#3e3e3e] rounded px-3 py-2 font-mono text-sm focus:border-orange-500 focus:outline-none transition"
                            />
                            <button
                                onClick={sendRequest}
                                disabled={loading}
                                className="bg-[#ff6633] hover:bg-[#ff855c] text-white px-6 py-2 rounded font-bold shadow-lg shadow-orange-900/20 active:translate-y-0.5 transition-all"
                            >
                                {loading ? 'Sending...' : 'Send'}
                            </button>
                        </div>

                        {/* Panels */}
                        <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
                            {/* Request Panel */}
                            <div className="bg-[#2b2b2b] rounded border border-[#3e3e3e] flex flex-col">
                                <div className="px-3 py-1 bg-[#333] border-b border-[#3e3e3e] text-xs font-bold text-gray-400">Request</div>
                                <textarea
                                    value={reqBody}
                                    onChange={(e) => setReqBody(e.target.value)}
                                    placeholder="Request Body (JSON, XML, etc.)"
                                    className="flex-1 bg-[#1e1e1e] text-gray-300 p-4 font-mono text-sm resize-none focus:outline-none"
                                />
                            </div>

                            {/* Response Panel */}
                            <div className="bg-[#2b2b2b] rounded border border-[#3e3e3e] flex flex-col overflow-hidden">
                                <div className="px-3 py-1 bg-[#333] border-b border-[#3e3e3e] text-xs font-bold text-gray-400 flex justify-between">
                                    <span>Response</span>
                                    {response && response.status_code && (
                                        <span className={response.status_code >= 400 ? 'text-red-400' : 'text-green-400'}>
                                            Status: {response.status_code}
                                        </span>
                                    )}
                                </div>
                                <div className="flex-1 bg-[#1e1e1e] p-4 overflow-auto">
                                    {response ? (
                                        <pre className="font-mono text-sm text-green-300 whitespace-pre-wrap">
                                            {response.status === 'error' ? (
                                                <span className="text-red-400">{response.message}</span>
                                            ) : (
                                                <>
                                                    {Object.entries(response.headers).map(([k, v]) => `${k}: ${v}`).join('\n')}

                                                    {response.body}
                                                </>
                                            )}
                                        </pre>
                                    ) : (
                                        <div className="h-full flex items-center justify-center text-gray-600 text-sm">
                                            No response yet
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BurpSuite;
