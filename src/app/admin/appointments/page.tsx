"use client";
import { useState } from "react";

export default function AppointmentsAdmin() {
  const [appointments, setAppointments] = useState([
    { id: 1, name: "Carlos Mendoza", email: "carlos.m@example.com", date: "2026-06-25", time: "09:00 AM", status: "Pendiente" },
    { id: 2, name: "Laura Sánchez", email: "laura.sanchez@example.com", date: "2026-06-25", time: "11:00 AM", status: "Confirmada" },
    { id: 3, name: "Juan Pablo Torres", email: "juan.torres@example.com", date: "2026-06-26", time: "02:00 PM", status: "Confirmada" },
  ]);

  const toggleStatus = (id: number) => {
    setAppointments(appointments.map(app => {
      if (app.id === id) {
        return { ...app, status: app.status === "Pendiente" ? "Confirmada" : "Pendiente" };
      }
      return app;
    }));
  };

  const deleteAppointment = (id: number) => {
    setAppointments(appointments.filter(app => app.id !== id));
  };

  return (
    <div>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>Gestor de Citas Agendadas</h1>
      <p style={{ color: "#94a3b8", marginBottom: "2rem" }}>Revisa y administra las solicitudes de consultoría y espacios agendados desde el portal público.</p>

      <div style={{ backgroundColor: "#1e293b", borderRadius: "12px", border: "1px solid #334155", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#0f172a", borderBottom: "1px solid #334155" }}>
              <th style={{ padding: "1rem", textAlign: "left", color: "#cbd5e1", fontWeight: "600" }}>Paciente / Contacto</th>
              <th style={{ padding: "1rem", textAlign: "left", color: "#cbd5e1", fontWeight: "600" }}>Fecha y Hora</th>
              <th style={{ padding: "1rem", textAlign: "left", color: "#cbd5e1", fontWeight: "600" }}>Estado</th>
              <th style={{ padding: "1rem", textAlign: "right", color: "#cbd5e1", fontWeight: "600" }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map(app => (
              <tr key={app.id} style={{ borderBottom: "1px solid #334155" }}>
                <td style={{ padding: "1rem" }}>
                  <p style={{ color: "white", fontWeight: "600", margin: 0 }}>{app.name}</p>
                  <p style={{ color: "#64748b", fontSize: "0.85rem", margin: 0 }}>{app.email}</p>
                </td>
                <td style={{ padding: "1rem", color: "#cbd5e1" }}>
                  {new Date(app.date).toLocaleDateString("es-CO", { month: 'short', day: 'numeric' })} - {app.time}
                </td>
                <td style={{ padding: "1rem" }}>
                  <span style={{ 
                    padding: "0.25rem 0.75rem", 
                    borderRadius: "100px", 
                    fontSize: "0.8rem", 
                    fontWeight: "600",
                    backgroundColor: app.status === "Confirmada" ? "rgba(16, 185, 129, 0.2)" : "rgba(245, 158, 11, 0.2)",
                    color: app.status === "Confirmada" ? "#34d399" : "#fbbf24"
                  }}>
                    {app.status}
                  </span>
                </td>
                <td style={{ padding: "1rem", textAlign: "right" }}>
                  <button 
                    onClick={() => toggleStatus(app.id)}
                    style={{ backgroundColor: "transparent", color: "#38bdf8", border: "1px solid #38bdf8", padding: "0.4rem 0.8rem", borderRadius: "6px", cursor: "pointer", marginRight: "0.5rem", fontSize: "0.8rem" }}
                  >
                    Alternar
                  </button>
                  <button 
                    onClick={() => deleteAppointment(app.id)}
                    style={{ backgroundColor: "rgba(239, 68, 68, 0.1)", color: "#ef4444", border: "1px solid rgba(239, 68, 68, 0.3)", padding: "0.4rem 0.8rem", borderRadius: "6px", cursor: "pointer", fontSize: "0.8rem" }}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
            {appointments.length === 0 && (
              <tr>
                <td colSpan={4} style={{ padding: "2rem", textAlign: "center", color: "#64748b" }}>No hay citas agendadas.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
