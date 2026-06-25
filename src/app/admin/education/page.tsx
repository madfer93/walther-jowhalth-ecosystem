"use client";
import { useState } from "react";

export default function EducationManager() {
  const [courses, setCourses] = useState([
    { id: 1, title: "Liderazgo y Gestión Educativa", category: "Ruta de Aprendizaje", status: "Publicado" },
    { id: 2, title: "Análisis de Datos Públicos", category: "Cápsula", status: "Borrador" }
  ]);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Gestor de Educación</h1>
        <button style={{ backgroundColor: "#059669", color: "white", padding: "0.75rem 1.5rem", borderRadius: "6px", border: "none", cursor: "pointer", fontWeight: "600" }}>
          + Nuevo Recurso
        </button>
      </div>
      
      <div style={{ backgroundColor: "#1e293b", borderRadius: "12px", border: "1px solid #334155", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#0f172a", borderBottom: "1px solid #334155", textAlign: "left" }}>
              <th style={{ padding: "1rem", color: "#94a3b8", fontWeight: "600" }}>Título</th>
              <th style={{ padding: "1rem", color: "#94a3b8", fontWeight: "600" }}>Tipo</th>
              <th style={{ padding: "1rem", color: "#94a3b8", fontWeight: "600" }}>Estado</th>
              <th style={{ padding: "1rem", color: "#94a3b8", fontWeight: "600", textAlign: "right" }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {courses.map(course => (
              <tr key={course.id} style={{ borderBottom: "1px solid #334155" }}>
                <td style={{ padding: "1rem", color: "#f8fafc", fontWeight: "500" }}>{course.title}</td>
                <td style={{ padding: "1rem", color: "#cbd5e1" }}>
                  <span style={{ backgroundColor: "#334155", padding: "4px 8px", borderRadius: "4px", fontSize: "0.8rem" }}>{course.category}</span>
                </td>
                <td style={{ padding: "1rem" }}>
                  <span style={{ 
                    backgroundColor: course.status === "Publicado" ? "rgba(16, 185, 129, 0.2)" : "rgba(245, 158, 11, 0.2)", 
                    color: course.status === "Publicado" ? "#34d399" : "#fbbf24", 
                    padding: "4px 8px", 
                    borderRadius: "4px", 
                    fontSize: "0.8rem" 
                  }}>
                    {course.status}
                  </span>
                </td>
                <td style={{ padding: "1rem", textAlign: "right" }}>
                  <button style={{ background: "transparent", border: "1px solid #475569", color: "#cbd5e1", padding: "0.4rem 0.8rem", borderRadius: "4px", cursor: "pointer", marginRight: "0.5rem" }}>Editar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
