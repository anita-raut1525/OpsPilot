
import { useEffect, useState } from "react";
import {
  LayoutDashboard, Server, Cloud, Boxes, Activity,
  GitBranch, ShieldCheck, Settings, Search, Bell,
  Menu, Cpu, HardDrive, CheckCircle2, AlertTriangle,
  ArrowUpRight, MoreHorizontal, Globe, Zap
} from "lucide-react";

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar
} from "recharts";

import "./App.css";

const chartData = [
  { time: "09:00", cpu: 28, memory: 48 },
  { time: "10:00", cpu: 42, memory: 55 },
  { time: "11:00", cpu: 35, memory: 52 },
  { time: "12:00", cpu: 58, memory: 64 },
  { time: "13:00", cpu: 45, memory: 59 },
  { time: "14:00", cpu: 62, memory: 68 },
  { time: "15:00", cpu: 38, memory: 57 },
  { time: "16:00", cpu: 35, memory: 60 },
];

const deploymentData = [
  { day: "Mon", deployments: 12 },
  { day: "Tue", deployments: 18 },
  { day: "Wed", deployments: 10 },
  { day: "Thu", deployments: 22 },
  { day: "Fri", deployments: 16 },
  { day: "Sat", deployments: 8 },
  { day: "Sun", deployments: 14 },
];

const services = [
  { name: "Frontend", detail: "React + Nginx", status: "Operational", uptime: "99.9%" },
  { name: "Backend API", detail: "FastAPI + Uvicorn", status: "Operational", uptime: "99.8%" },
  { name: "Database", detail: "PostgreSQL", status: "Operational", uptime: "99.9%" },
  { name: "Kubernetes", detail: "AWS EKS (demo)", status: "Warning", uptime: "98.5%" },
];

const deployments = [
  { name: "frontend", version: "v1.4.2", env: "Production", time: "10 min ago", status: "Success" },
  { name: "backend-api", version: "v1.3.8", env: "Staging", time: "35 min ago", status: "Success" },
  { name: "monitoring", version: "v1.2.1", env: "Development", time: "1 hour ago", status: "Success" },
];

const navigation = [
  { title: "OVERVIEW", items: [{ label: "Dashboard", icon: LayoutDashboard }, { label: "Infrastructure", icon: Server }, { label: "Cloud Resources", icon: Cloud }, { label: "Kubernetes", icon: Boxes }] },
  { title: "OPERATIONS", items: [{ label: "Deployments", icon: GitBranch }, { label: "Monitoring", icon: Activity }, { label: "Incidents", icon: AlertTriangle }, { label: "Logs", icon: HardDrive }] },
  { title: "MANAGEMENT", items: [{ label: "Security", icon: ShieldCheck }, { label: "Settings", icon: Settings }] },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [environment, setEnvironment] = useState("Production");
  const [menuOpen, setMenuOpen] = useState(false);

  const [dashboardData, setDashboardData] = useState(null);
const [apiStatus, setApiStatus] = useState("Connecting...");

useEffect(() => {
  fetch("http://localhost:8001/api/dashboard")
    .then((response) => {
      if (!response.ok) {
        throw new Error("API request failed");
      }
      return response.json();
    })
    .then((data) => {
      setDashboardData(data);
      setApiStatus("Connected");
    })
    .catch((error) => {
      console.error("Backend API Error:", error);
      setApiStatus("Disconnected");
    });
}, []);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Zap size={22} /></div>
          <div><h2>OpsPilot</h2><span>Cloud Operations</span></div>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace">
          <div className="workspace-avatar">OP</div>
          <div><strong>OpsPilot Team</strong><small>Enterprise Workspace</small></div>
          <MoreHorizontal size={18} />
        </div>

        {navigation.map((group) => (
          <div className="nav-group" key={group.title}>
            <p>{group.title}</p>
            {group.items.map(({ label, icon: Icon }) => (
              <button
                className={`nav-item ${activePage === label ? "active" : ""}`}
                key={label}
                onClick={() => { setActivePage(label); setMenuOpen(false); }}
              >
                <Icon size={18} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        ))}

        <div className="sidebar-bottom">
          <div className="cloud-status"><span className="live-dot" /> All systems operational</div>
          <div className="profile">
            <div className="profile-avatar">A</div>
            <div><strong>Admin User</strong><small>Cloud Administrator</small></div>
            <MoreHorizontal size={18} />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}><Menu /></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>{activePage}</strong></div>
          <div className="top-actions">
            <div className="search-box"><Search size={17} /><input placeholder="Search resources..." /></div>
            <button className="icon-button"><Bell size={19} /><i /></button>
            <div className="top-avatar">A</div>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="page-heading">
            <div>
              <div className="eyebrow">
  <span className="live-dot" />
  API {apiStatus.toUpperCase()}
</div>
              <h1>Cloud Operations Dashboard</h1>
              <p>Monitor your infrastructure, deployments and system health.</p>
            </div>
            <select value={environment} onChange={(e) => setEnvironment(e.target.value)}>
              <option>Production</option>
              <option>Staging</option>
              <option>QA</option>
              <option>Development</option>
            </select>
          </section>

          <section className="welcome-banner">
            <div>
              <span>OPS PILOT CONTROL CENTER</span>
              <h2>Your infrastructure at a glance.</h2>
              <p>Monitor performance and keep your cloud operations healthy.</p>
            </div>
            <div className="banner-art"><Globe size={76} strokeWidth={1} /></div>
          </section>

          <section className="section-heading">
            <div><h2>System Overview</h2><p>Key performance indicators for {environment.toLowerCase()}.</p></div>
            <span className="updated-label">Updated just now</span>
          </section>

          <section className="metrics-grid">
           
           <Metric
  title="CPU Usage"
  value={dashboardData?.cpu_usage ?? "Loading..."}
  change="Backend API data"
  icon={Cpu}
  tone="blue"
  progress={Number.parseInt(dashboardData?.cpu_usage ?? "0", 10)}
/>
<Metric
  title="Deployment Status"
  value={dashboardData?.deployment_status ?? "Loading..."}
  change="Backend API data"
  icon={GitBranch}
  tone="orange"
  progress={dashboardData?.deployment_status === "Successful" ? 100 : 0}
/>
            <Metric title="Active Services" value="4 / 4" change="All services running" icon={Server} tone="green" progress={100} />
            <Metric title="Deployments" value="14" change="This week (demo)" icon={GitBranch} tone="orange" progress={70} />
          </section>

          <section className="charts-grid">
            <div className="panel performance-panel">
              <div className="panel-heading">
                <div><h3>Resource Utilization</h3><p>CPU and memory performance</p></div>
                <button className="period-button">Last 8 hours⌄</button>
              </div>
              <div className="chart-legend"><span className="legend-cpu" /> CPU Usage <span className="legend-memory" /> Memory Usage</div>
              <div className="chart-area">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="cpuFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3985f7" stopOpacity={0.25} /><stop offset="95%" stopColor="#3985f7" stopOpacity={0} /></linearGradient>
                      <linearGradient id="memoryFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9b78ed" stopOpacity={0.2} /><stop offset="95%" stopColor="#9b78ed" stopOpacity={0} /></linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#273449" />
                    <XAxis dataKey="time" stroke="#8290a5" tickLine={false} axisLine={false} />
                    <YAxis stroke="#8290a5" tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ background: "#172338", border: "1px solid #34445d", borderRadius: 8 }} />
                    <Area type="monotone" dataKey="cpu" stroke="#3985f7" fill="url(#cpuFill)" strokeWidth={2.5} />
                    <Area type="monotone" dataKey="memory" stroke="#9b78ed" fill="url(#memoryFill)" strokeWidth={2.5} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="panel deployment-panel">
              <div className="panel-heading"><div><h3>Deployment Activity</h3><p>Weekly deployment frequency</p></div><MoreHorizontal /></div>
              <div className="deployment-total"><strong>100</strong><span>deployments this week (demo)</span></div>
              <div className="chart-area">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={deploymentData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#273449" />
                    <XAxis dataKey="day" stroke="#8290a5" tickLine={false} axisLine={false} />
                    <YAxis hide />
                    <Tooltip contentStyle={{ background: "#172338", border: "1px solid #34445d", borderRadius: 8 }} />
                    <Bar dataKey="deployments" fill="#3985f7" radius={[5, 5, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          <section className="bottom-grid">
            <div className="panel">
              <div className="panel-heading"><div><h3>Service Health</h3><p>Current infrastructure status</p></div><button className="text-button">View all <ArrowUpRight size={14} /></button></div>
              <div className="service-list">
                {services.map((service) => (
                  <div className="service-row" key={service.name}>
                    <div className="service-icon"><Server size={18} /></div>
                    <div className="service-name"><strong>{service.name}</strong><small>{service.detail}</small></div>
                    <span className={`status ${service.status === "Warning" ? "warning" : ""}`}>{service.status === "Warning" ? <AlertTriangle size={13} /> : <CheckCircle2 size={13} />}{service.status}</span>
                    <strong className="uptime">{service.uptime}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel">
              <div className="panel-heading"><div><h3>Recent Deployments</h3><p>Latest release activity (demo)</p></div><MoreHorizontal /></div>
              <div className="recent-list">
                {deployments.map((deployment) => (
                  <div className="recent-row" key={deployment.name}>
                    <div className="deployment-icon"><GitBranch size={17} /></div>
                    <div className="deployment-info"><strong>{deployment.name} <span>{deployment.version}</span></strong><small>{deployment.env} · {deployment.time}</small></div>
                    <span className="success-tag"><CheckCircle2 size={13} />{deployment.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <footer>OpsPilot Cloud Operations <span>·</span> Dashboard data is currently sample/demo data</footer>
        </div>
      </main>
    </div>
  );
}

function Metric({ title, value, change, icon: Icon, tone, progress }) {
  return (
    <div className="metric-card">
      <div className="metric-top"><span>{title}</span><div className={`metric-icon ${tone}`}><Icon size={19} /></div></div>
      <div className="metric-value">{value}</div>
      <div className="metric-change"><CheckCircle2 size={14} />{change}</div>
      <div className="progress-track"><div className={`progress-fill ${tone}`} style={{ width: `${progress}%` }} /></div>
    </div>
  );
}

export default App;