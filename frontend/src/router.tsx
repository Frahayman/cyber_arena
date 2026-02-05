import { BrowserRouter, Routes, Route } from "react-router-dom";
import Tools from "./pages/Tools";
import Dashboard from "./pages/Dashboard";
import Scanner from "./pages/Scanner";
import Nikto from "./pages/Nikto";
import WebCrawler from "./pages/WebCrawler";
import BurpSuite from "./pages/BurpSuite";
import TrafficAnalyzer from "./pages/TrafficAnalyzer";
import VulnScanner from "./pages/VulnScanner";
import SubdomainEnum from "./pages/SubdomainEnum";
import DirEnum from "./pages/DirEnum";
import Landing from "./pages/Landing";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/dashboard" element={<Dashboard />} />

                {/* دي المسارات اللي الزراير بتروح لها */}
                <Route path="/pentest" element={<Tools team="Red" />} />
                <Route path="/soc" element={<Tools team="Blue" />} />

                {/* الأدوات المنفصلة */}
                <Route path="/tools/nmap-scanner" element={<Scanner />} />
                <Route path="/tools/nikto" element={<Nikto />} />
                <Route path="/tools/web-crawler" element={<WebCrawler />} />
                <Route path="/tools/burp-suite" element={<BurpSuite />} />
                <Route path="/tools/analyzer" element={<TrafficAnalyzer />} />
                <Route path="/tools/vuln-scanner" element={<VulnScanner />} />
                <Route path="/tools/subdomain-enum" element={<SubdomainEnum />} />
                <Route path="/tools/dir-enum" element={<DirEnum />} />

                {/* لو دخل مسار غلط يرجعه للرئيسية */}
                <Route path="*" element={<Dashboard />} />
            </Routes>
        </BrowserRouter>
    );
}