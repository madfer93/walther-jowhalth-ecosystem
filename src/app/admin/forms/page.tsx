"use client";
import Link from "next/link";

export default function FormsList() {
  const forms = [
    { id: "1", title: "Cualificación: ¿Estás listo para escalar tu negocio?", responses: 45, status: "Activo" }
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Formularios</h1>
        <Link href="/admin/forms/builder" style={{ backgroundColor: "#9333ea", color: "white", padding: "0.75rem 1.5rem", borderRadius: "6px", textDecoration: "none", fontWeight: "600" }}>
          + Crear Formulario
        </Link>
      </div>
      
      <div style={{ backgroundColor: "#1e293b", borderRadius: "12px", border: "1px solid #334155", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#0f172a", borderBottom: "1px solid #334155", textAlign: "left" }}>
              <th style={{ padding: "1rem", color: "#94a3b8", fontWeight: "600" }}>Título</th>
              <th style={{ padding: "1rem", color: "#94a3b8", fontWeight: "600" }}>Respuestas</th>
              <th style={{ padding: "1rem", color: "#94a3b8", fontWeight: "600" }}>Estado</th>
              <th style={{ padding: "1rem", color: "#94a3b8", fontWeight: "600", textAlign: "right" }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {forms.map(form => (
              <tr key={form.id} style={{ borderBottom: "1px solid #334155" }}>
                <td style={{ padding: "1rem", color: "#f8fafc", fontWeight: "500" }}>{form.title}</td>
                <td style={{ padding: "1rem", color: "#cbd5e1" }}>{form.responses}</td>
                <td style={{ padding: "1rem" }}>
                  <span style={{ 
                    backgroundColor: "rgba(16, 185, 129, 0.2)", 
                    color: "#34d399", 
                    padding: "4px 8px", 
                    borderRadius: "4px", 
                    fontSize: "0.8rem" 
                  }}>
                    {form.status}
                  </span>
                </td>
                <td style={{ padding: "1rem", textAlign: "right" }}>
                  <button style={{ background: "transparent", border: "1px solid #475569", color: "#cbd5e1", padding: "0.4rem 0.8rem", borderRadius: "4px", cursor: "pointer", marginRight: "0.5rem" }}>Ver Respuestas</button>
                  <button style={{ background: "transparent", border: "1px solid #9333ea", color: "#c084fc", padding: "0.4rem 0.8rem", borderRadius: "4px", cursor: "pointer" }}>Copiar Link</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
