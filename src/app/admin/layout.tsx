export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#0f172a", color: "#f8fafc", fontFamily: "sans-serif" }}>
      {/* Sidebar */}
      <aside style={{ width: "260px", backgroundColor: "#1e293b", borderRight: "1px solid #334155", padding: "1.5rem", display: "flex", flexDirection: "column", gap: "2rem" }}>
        <div>
          <h2 style={{ fontSize: "1.2rem", fontWeight: "bold", color: "#38bdf8" }}>Admin Panel</h2>
          <p style={{ fontSize: "0.8rem", color: "#94a3b8" }}>Walther-Jowhalth</p>
        </div>
        
        <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <a href="/admin" style={{ padding: "0.75rem 1rem", borderRadius: "8px", textDecoration: "none", color: "#cbd5e1", backgroundColor: "transparent", transition: "background 0.2s" }} className="admin-nav-link">
            Dashboard
          </a>
          <a href="/admin/walther-cms" style={{ padding: "0.75rem 1rem", borderRadius: "8px", textDecoration: "none", color: "#cbd5e1", backgroundColor: "transparent", transition: "background 0.2s" }} className="admin-nav-link">
            Walther CMS
          </a>
          <a href="/admin/education" style={{ padding: "0.75rem 1rem", borderRadius: "8px", textDecoration: "none", color: "#cbd5e1", backgroundColor: "transparent", transition: "background 0.2s" }} className="admin-nav-link">
            Educación
          </a>
          <a href="/admin/forms" style={{ padding: "0.75rem 1rem", borderRadius: "8px", textDecoration: "none", color: "#cbd5e1", backgroundColor: "transparent", transition: "background 0.2s" }} className="admin-nav-link">
            Formularios
          </a>
          <a href="/admin/appointments" style={{ padding: "0.75rem 1rem", borderRadius: "8px", textDecoration: "none", color: "#cbd5e1", backgroundColor: "transparent", transition: "background 0.2s" }} className="admin-nav-link">
            Citas Agendadas
          </a>
          <a href="/admin/voice" style={{ padding: "0.75rem 1rem", borderRadius: "8px", textDecoration: "none", color: "#cbd5e1", backgroundColor: "transparent", transition: "background 0.2s", display: "flex", alignItems: "center", gap: "0.5rem" }} className="admin-nav-link">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></svg>
            Estudio de Voz AI
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "2rem", overflowY: "auto" }}>
        {children}
      </main>
    </div>
  );
}
