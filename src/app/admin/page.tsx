export default function AdminDashboard() {
  return (
    <div>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1.5rem" }}>Dashboard</h1>
      <p style={{ color: "#94a3b8", marginBottom: "2rem" }}>
        Bienvenido al panel de administración del ecosistema Walther-Jowhalth.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
        {/* Walther Stats */}
        <div style={{ backgroundColor: "#1e293b", padding: "1.5rem", borderRadius: "12px", border: "1px solid #334155" }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "0.5rem", color: "#38bdf8" }}>Walther CMS</h3>
          <p style={{ color: "#cbd5e1", fontSize: "0.9rem", marginBottom: "1rem" }}>Visitas de hoy: 154</p>
          <a href="/admin/walther-cms" style={{ display: "inline-block", backgroundColor: "#0284c7", color: "white", padding: "0.5rem 1rem", borderRadius: "6px", textDecoration: "none", fontSize: "0.85rem" }}>Editar página</a>
        </div>

        {/* Education Stats */}
        <div style={{ backgroundColor: "#1e293b", padding: "1.5rem", borderRadius: "12px", border: "1px solid #334155" }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "0.5rem", color: "#34d399" }}>Educación</h3>
          <p style={{ color: "#cbd5e1", fontSize: "0.9rem", marginBottom: "1rem" }}>Cursos/Cápsulas activas: 3</p>
          <a href="/admin/education" style={{ display: "inline-block", backgroundColor: "#059669", color: "white", padding: "0.5rem 1rem", borderRadius: "6px", textDecoration: "none", fontSize: "0.85rem" }}>Gestionar contenido</a>
        </div>

        {/* Forms Stats */}
        <div style={{ backgroundColor: "#1e293b", padding: "1.5rem", borderRadius: "12px", border: "1px solid #334155" }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "0.5rem", color: "#c084fc" }}>Formularios</h3>
          <p style={{ color: "#cbd5e1", fontSize: "0.9rem", marginBottom: "1rem" }}>Respuestas nuevas: 12</p>
          <a href="/admin/forms" style={{ display: "inline-block", backgroundColor: "#9333ea", color: "white", padding: "0.5rem 1rem", borderRadius: "6px", textDecoration: "none", fontSize: "0.85rem" }}>Ver formularios</a>
        </div>

        {/* Voice Studio Stats */}
        <div style={{ backgroundColor: "#1e293b", padding: "1.5rem", borderRadius: "12px", border: "1px solid #334155" }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "0.5rem", color: "#fb7185" }}>Estudio de Voz AI</h3>
          <p style={{ color: "#cbd5e1", fontSize: "0.9rem", marginBottom: "1rem" }}>Llamadas contestadas hoy: 8 | Podcasts: 12</p>
          <a href="/admin/voice" style={{ display: "inline-block", backgroundColor: "#e11d48", color: "white", padding: "0.5rem 1rem", borderRadius: "6px", textDecoration: "none", fontSize: "0.85rem" }}>Abrir Estudio de Voz</a>
        </div>
      </div>
    </div>
  );
}
