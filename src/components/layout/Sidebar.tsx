"use client";

import { usePathname, useRouter } from "next/navigation";
import { logout } from "@/services/api";

// ── Key harus sama persis dengan nama folder di src/app/
const TEAMS = [
  { name: "Rekayasa Aplikasi",           key: "rekayasaaplikasi" },
  { name: "Integrasi-Interoperabilitas", key: "integrasiinteroperabilitas" },
  { name: "Pengelolaan Aplikasi",        key: "pengelolaanaplikasi" },
  { name: "SIDEBAR Jabar",               key: "sidebarjabar" },
  { name: "SMART Jabar",                 key: "smartjabar" },
  { name: "SADAjabar",                   key: "sadajabar" },
];

function AptikaLogo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <circle cx="22" cy="22" r="22" fill="white" fillOpacity="0.15" />
      <circle cx="22" cy="22" r="6" fill="white" />
      <circle cx="22" cy="8"  r="3.5" fill="white" fillOpacity="0.8" />
      <circle cx="36" cy="15" r="3.5" fill="white" fillOpacity="0.8" />
      <circle cx="36" cy="29" r="3.5" fill="white" fillOpacity="0.8" />
      <circle cx="22" cy="36" r="3.5" fill="white" fillOpacity="0.8" />
      <circle cx="8"  cy="29" r="3.5" fill="white" fillOpacity="0.8" />
      <circle cx="8"  cy="15" r="3.5" fill="white" fillOpacity="0.8" />
      <line x1="22" y1="22" x2="22" y2="11" stroke="white" strokeWidth="1.5" strokeOpacity="0.55" />
      <line x1="22" y1="22" x2="33" y2="17" stroke="white" strokeWidth="1.5" strokeOpacity="0.55" />
      <line x1="22" y1="22" x2="33" y2="27" stroke="white" strokeWidth="1.5" strokeOpacity="0.55" />
      <line x1="22" y1="22" x2="22" y2="33" stroke="white" strokeWidth="1.5" strokeOpacity="0.55" />
      <line x1="22" y1="22" x2="11" y2="27" stroke="white" strokeWidth="1.5" strokeOpacity="0.55" />
      <line x1="22" y1="22" x2="11" y2="17" stroke="white" strokeWidth="1.5" strokeOpacity="0.55" />
    </svg>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  // Ambil segment pertama URL: /rekayasaaplikasi/dashboard → "rekayasaaplikasi"
  const activeTeam = pathname.split("/")[1] || "rekayasaaplikasi";

  const handleTeamClick = (key: string) => {
    router.push(`/${key}/dashboard`);
  };

  const handleLogout = async () => {
    try { await logout(); } catch {}
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .sidebar-wrap {
          font-family: 'Plus Jakarta Sans', sans-serif;
          width: 235px;
          height: 100vh;
          position: sticky;
          top: 0;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          background: linear-gradient(175deg, #0f2540 0%, #1a3a6e 50%, #1d4ed8 100%);
          overflow-y: auto;
          overflow-x: hidden;
        }
        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 22px 18px 18px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .sidebar-logo-name { font-size: 14px; font-weight: 800; color: white; letter-spacing: 1px; line-height: 1.2; }
        .sidebar-logo-sub  { font-size: 10px; color: rgba(255,255,255,0.5); margin-top: 2px; letter-spacing: 0.3px; }
        .sidebar-section   { padding: 14px 14px 4px; }
        .sidebar-section-label {
          font-size: 10px; font-weight: 700; color: rgba(255,255,255,0.35);
          letter-spacing: 1.2px; text-transform: uppercase;
          padding: 0 6px; margin-bottom: 6px;
        }
        .sidebar-item {
          display: flex; align-items: center; width: 100%;
          padding: 9px 12px; border-radius: 8px; border: none;
          cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13px; font-weight: 400;
          color: rgba(255,255,255,0.75); background: transparent;
          text-align: left; transition: all 0.15s ease;
          margin-bottom: 1px; gap: 10px;
        }
        .sidebar-item:hover { background: rgba(255,255,255,0.08); color: white; }
        .sidebar-item.active {
          background: rgba(255,255,255,0.15); color: white;
          font-weight: 600; border-left: 2px solid #38bdf8;
        }
        .sidebar-item-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: rgba(255,255,255,0.3); flex-shrink: 0;
        }
        .sidebar-item.active .sidebar-item-dot {
          background: #38bdf8;
          box-shadow: 0 0 6px rgba(56,189,248,0.8);
        }
        .sidebar-spacer { flex: 1; }
        .sidebar-footer {
          padding: 8px 14px 20px;
          border-top: 1px solid rgba(255,255,255,0.08);
        }
        .sidebar-logout {
          display: flex; align-items: center; gap: 10px; width: 100%;
          padding: 9px 12px; border-radius: 8px; border: none; cursor: pointer;
          font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px;
          font-weight: 400; color: rgba(255,255,255,0.5); background: transparent;
          text-align: left; transition: all 0.15s ease;
        }
        .sidebar-logout:hover { background: rgba(255,100,100,0.12); color: #fca5a5; }
      `}</style>

      <div className="sidebar-wrap">

        {/* LOGO */}
        <div className="sidebar-logo">
          <AptikaLogo size={32} />
          <div>
            <div className="sidebar-logo-name">APTIKA Tools</div>
            <div className="sidebar-logo-sub">Rekap Data Aptika</div>
          </div>
        </div>

        {/* TEAMS */}
        <div className="sidebar-section">
          <div className="sidebar-section-label">Tim</div>
          {TEAMS.map((team) => (
            <button
              key={team.key}
              className={`sidebar-item ${activeTeam === team.key ? "active" : ""}`}
              onClick={() => handleTeamClick(team.key)}
            >
              <span className="sidebar-item-dot" />
              {team.name}
            </button>
          ))}
        </div>

        <div className="sidebar-spacer" />

        {/* LOGOUT */}
        <div className="sidebar-footer">
          <button className="sidebar-logout" onClick={handleLogout}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Logout
          </button>
        </div>

      </div>
    </>
  );
}