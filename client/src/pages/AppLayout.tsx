import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Navbar/Sidebar";

// This wraps all authenticated pages with the sidebar layout
const AppLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="app-main">
        {/* Mobile hamburger button — shows only on small screens */}
        <button
          onClick={() => setSidebarOpen(true)}
          style={{
            display: "none",
            position: "fixed",
            top: "14px",
            left: "14px",
            zIndex: 100,
            width: "40px",
            height: "40px",
            background: "var(--bg-secondary)",
            border: "1px solid var(--border-color)",
            borderRadius: "8px",
            cursor: "pointer",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.1rem",
          }}
          className="mobile-menu-btn"
          aria-label="Open menu"
        >
          ☰
        </button>
        <div className="page-content">
          <Outlet />
        </div>
      </main>
      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </div>
  );
};

export default AppLayout;
