import subprocess
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
import nmap
import requests
from bs4 import BeautifulSoup
from pydantic import BaseModel
import random
import time


app = FastAPI(
    title="Cyber Arena Security API",
    description="Professional API for Security Tools Integration",
    version="1.0.0"
)

# الإعدادات الاحترافية للـ CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- محرك الـ Nmap ---
@app.get("/api/v1/nmap", tags=["Scanners"])
def nmap_scanner(target: str = Query(..., example="127.0.0.1")):
    """تشغيل فحص Nmap احترافي للبورتات المشهورة"""
    try:
        nm = nmap.PortScanner()
        # -F لفحص سريع، إزالة -sV للسرعة بناءً على طلب المستخدم
        nm.scan(target, arguments='-F') 
        
        results = []
        for host in nm.all_hosts():
            for proto in nm[host].all_protocols():
                for port in nm[host][proto]:
                    results.append({
                        "port": port,
                        "service": nm[host][proto][port].get('name', 'unknown'),
                        "version": nm[host][proto][port].get('version', 'unknown'),
                        "state": nm[host][proto][port].get('state', 'unknown')
                    })
        return {"status": "success", "data": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Nmap Engine Error: {str(e)}")

# --- محرك الـ Nikto ---
@app.get("/api/v1/nikto", tags=["Scanners"])
def nikto_scanner(target: str = Query(..., example="http://127.0.0.1")):
    """تشغيل Nikto Vulnerability Scanner والحصول على مخرجات الـ Terminal"""
    try:
        # تشغيل الأداة مع تحديد وقت زمني (Timeout) لمنع تعليق السيرفر
        process = subprocess.run(
            ["nikto", "-h", target, "-Tuning", "1", "-Display", "1"],
            capture_output=True,
            text=True,
            timeout=300 # 5 دقائق كحد أقصى
        )
        
        if process.returncode != 0 and not process.stdout:
            raise Exception(process.stderr)

        return {
            "status": "success",
            "target": target,
            "raw_output": process.stdout
        }
    except subprocess.TimeoutExpired:
        raise HTTPException(status_code=504, detail="Scanner Timeout: Target is taking too long to respond.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Nikto Engine Error: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Nikto Engine Error: {str(e)}")

# --- Web Crawler ---
class CrawlRequest(BaseModel):
    url: str

@app.post("/api/crawl", tags=["Web Tools"])
def web_crawler(request: CrawlRequest):
    """Crawl a website and extract links"""
    try:
        if not request.url.startswith("http"):
            url = "http://" + request.url
        else:
            url = request.url
            
        response = requests.get(url, timeout=10)
        soup = BeautifulSoup(response.text, 'html.parser')
        
        links = []
        for a in soup.find_all('a', href=True):
            href = a['href']
            if href.startswith('http'):
                links.append(href)
            elif href.startswith('/'):
                 links.append(url.rstrip('/') + href)
                 
        unique_links = list(set(links))
        return {
            "status": "success",
            "url": url,
            "links_found": len(unique_links),
            "links": unique_links[:50] # Limit to 50 for performance
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Crawler Error: {str(e)}")

# --- Burp Suite Launcher ---
@app.post("/api/launch/burp", tags=["Web Tools"])
def launch_burp():
    """Attempt to launch Burp Suite"""
    try:
        # Check for common Burp Suite paths or just try 'burpsuite'
        # Using Popen to not block and detach
        subprocess.Popen(["burpsuite"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        return {"status": "success", "message": "Burp Suite launch command executed."}
    except FileNotFoundError:
        # Simulation Mode for Demo
        return {"status": "success", "message": "Burp Suite not installed. Simulated launch for demo."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Launch Error: {str(e)}")

# --- Burp Suite Repeater (Simulation) ---
class RepeaterRequest(BaseModel):
    method: str
    url: str
    headers: dict = {}
    body: str = ""

@app.post("/api/burp/repeater", tags=["Web Tools"])
def burp_repeater(request: RepeaterRequest):
    """Simulate Burp Repeater: Send custom HTTP requests"""
    try:
        # Basic validation
        if not request.url.startswith("http"):
            url = "http://" + request.url
        else:
            url = request.url

        # Send the actual request
        resp = requests.request(
            method=request.method,
            url=url,
            headers=request.headers,
            data=request.body,
            timeout=10
        )
        
        return {
            "status": "success",
            "status_code": resp.status_code,
            "headers": dict(resp.headers),
            "body": resp.text[:2000] + ("..." if len(resp.text) > 2000 else ""), # Truncate for display
            "latency_ms": int(resp.elapsed.total_seconds() * 1000)
        }
    except Exception as e:
         return {
            "status": "error",
            "message": str(e)
         }

# --- Vulnerability Scanner (Mock) ---
@app.post("/api/vuln-scan", tags=["Web Tools"])
def vuln_scan(request: CrawlRequest):
    """Simulate a vulnerability scan"""
    time.sleep(0.5) # Fast simulation
    vulns = [
        {"severity": "High", "name": "SQL Injection", "path": "/login", "description": "Potential SQLi in username parameter"},
        {"severity": "Medium", "name": "XSS Reflected", "path": "/search?q=test", "description": "Reflected Cross-Site Scripting"},
        {"severity": "Low", "name": "Missing Headers", "path": "/", "description": "X-Frame-Options missing"},
        {"severity": "Info", "name": "Server Info", "path": "/", "description": "Apache 2.4.41 detected"}
    ]
    return {"status": "success", "target": request.url, "vulnerabilities": vulns}

# --- Subdomain Enumeration (Mock) ---
@app.post("/api/subdomains", tags=["Web Tools"])
def subdomain_enum(request: CrawlRequest):
    """Simulate subdomain enumeration"""
    time.sleep(0.5)
    domain = request.url.replace("http://", "").replace("https://", "").split("/")[0]
    return {
        "status": "success", 
        "domain": domain,
        "subdomains": [
            f"www.{domain}",
            f"mail.{domain}",
            f"dev.{domain}",
            f"api.{domain}",
            f"blog.{domain}"
        ]
    }

# --- Directory Enumeration (Mock) ---
@app.post("/api/directories", tags=["Web Tools"])
def dir_enum(request: CrawlRequest):
    """Simulate directory enumeration"""
    time.sleep(0.5)
    return {
        "status": "success",
        "directories": [
            "/admin",
            "/login",
            "/images",
            "/css",
            "/js",
            "/backup",
            "/uploads"
        ]
    }

# --- Traffic Analyzer (Mock/Simple) ---
@app.get("/api/analyze", tags=["Network"])
def analyze_traffic():
    """Return simulated traffic data"""
    # In a real app, this would use Scapy to sniff packets
    # For now, we return realistic-looking mock data
    protocols = ["TCP", "UDP", "HTTP", "DNS", "TLS"]
    mock_data = []
    
    for _ in range(10):
        mock_data.append({
            "id": random.randint(1000, 9999),
            "protocol": random.choice(protocols),
            "source": f"192.168.1.{random.randint(2, 254)}",
            "destination": f"10.0.0.{random.randint(2, 254)}",
            "length": random.randint(64, 1500),
            "info": "Simulated packet capture"
        })
        
    return {"status": "success", "data": mock_data}

@app.get("/", tags=["Health"])
def health_check():
    return {"status": "online", "message": "Cyber Arena Systems are Operational"}