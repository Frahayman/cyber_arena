export interface Tool {
    id: string;
    name: string;
    category: string;
    team: "Red" | "Blue";
    level: string;
    description: string;
    use_cases: string[];
    actionLabel?: string;
    icon?: string;
    path: string; // [مهم جداً] لربط الكارت بالصفحة
}

export const tools: Tool[] = [
    {
        id: "nmap-scanner",
        name: "Nmap Scanner",
        category: "Network",
        team: "Red",
        level: "Beginner",
        description: "Scan ports and discover services on a target host to identify potential entry points.",
        use_cases: ["Port Scanning", "Network Discovery", "Service Identification"],
        actionLabel: "Start Scan",
        icon: "📡",
        path: "/tools/nmap-scanner",
    },
    {
        id: "nikto-scanner",
        name: "Nikto Web Scan",
        category: "Web Security",
        team: "Red",
        level: "Intermediate",
        description: "Comprehensive web server scanner to find dangerous files and outdated software vulnerabilities.",
        use_cases: ["Vulnerability Assessment", "Server Auditing", "Config Analysis"],
        actionLabel: "Execute Nikto",
        icon: "🕸️",
        path: "/tools/nikto",
    },
    {
        id: "burp-suite",
        name: "Burp Suite",
        category: "Web Security",
        team: "Red",
        level: "Beginner",
        description: "Intercept and analyze HTTP traffic between your browser and the target application.",
        use_cases: ["Web testing", "Session analysis"],
        actionLabel: "Learn More",
        icon: "🛡️",
        path: "/tools/burp-suite",
    },
    {
        id: "web-crawler",
        name: "Web Crawler",
        category: "Web Tools",
        team: "Red",
        level: "Intermediate",
        description: "Crawl and map website structure, discovering hidden pages and resources.",
        use_cases: ["Reconnaissance", "Site Mapping"],
        actionLabel: "Start Crawling",
        icon: "🕷️",
        path: "/tools/web-crawler",
    },
    {
        id: "vuln-scanner",
        name: "Vulnerability Scanner",
        category: "Web Tools",
        team: "Red",
        level: "Advanced",
        description: "Scan web applications for common vulnerabilities like XSS and misconfigurations.",
        use_cases: ["Automated Scanning", "Vulnerability Assessment"],
        actionLabel: "Start Scan",
        icon: "⚔️",
        path: "/tools/vuln-scanner",
    },
    {
        id: "subdomain-enum",
        name: "Subdomains Enumeration",
        category: "Web Tools",
        team: "Red",
        level: "Intermediate",
        description: "Discover subdomains associated with a target domain to expand attack surface.",
        use_cases: ["Reconnaissance", "Asset Discovery"],
        actionLabel: "Find Subdomains",
        icon: "🔍",
        path: "/tools/subdomain-enum",
    },
    {
        id: "dir-enum",
        name: "Directory Enumeration",
        category: "Web Tools",
        team: "Red",
        level: "Intermediate",
        description: "Discover hidden directories and files on web servers using brute-force.",
        use_cases: ["Reconnaissance", "Content Discovery"],
        actionLabel: "Start Enumeration",
        icon: "📂",
        path: "/tools/dir-enum",
    },
    {
        id: "traffic-analyzer",
        name: "Traffic Analyzer",
        category: "Blue Team",
        team: "Blue",
        level: "Intermediate",
        description: "Analyze network packets to detect suspicious activities and potential threats.",
        use_cases: ["Packet Sniffing", "Threat Hunting"],
        actionLabel: "Analyze Traffic",
        icon: "🛡️",
        path: "/tools/analyzer",
    }
];