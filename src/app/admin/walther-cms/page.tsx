"use client";
import { useState, useEffect } from "react";

export default function WaltherCMS() {
  const [heroTitle, setHeroTitle] = useState("José Walther");
  const [heroSubtitle, setHeroSubtitle] = useState("Parrado Corredor");
  const [heroDescription, setHeroDescription] = useState("Consultor en gerencia educativa, director institucional y especialista en modelos pedagógicos en Sincelejo, Sucre. Más de 22 años liderando la transformación pedagógica.");
  
  // API & GitHub Configuration State
  const [groqKey, setGroqKey] = useState("");
  const [githubUser, setGithubUser] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setGroqKey(localStorage.getItem("walther_groq_key") || "");
      setGithubUser(localStorage.getItem("walther_github_user") || "");
    }
  }, []);

  const handleSaveConfig = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("walther_groq_key", groqKey);
      localStorage.setItem("walther_github_user", githubUser);
      alert("Configuración de APIs y GitHub guardada con éxito.");
    }
  };
  
  // Medios Regionales Mockup State
  const [mediaLogos, setMediaLogos] = useState([
    { id: 1, name: "El Heraldo", src: "/EL-HERALDO.webp" },
    { id: 2, name: "El Sucreño", src: "/PERIODICO-EL-SUCRENO.webp" },
    { id: 3, name: "El Meridiano de Sucre", src: "/periodico-el-meridiano-de-sucre.webp" },
  ]);

  const handleUpdateMedia = (id: number, field: string, value: string) => {
    setMediaLogos(mediaLogos.map(media => media.id === id ? { ...media, [field]: value } : media));
  };

  const handleRemoveMedia = (id: number) => {
    setMediaLogos(mediaLogos.filter(media => media.id !== id));
  };

  const handleAddMedia = () => {
    const newId = mediaLogos.length > 0 ? Math.max(...mediaLogos.map(m => m.id)) + 1 : 1;
    setMediaLogos([...mediaLogos, { id: newId, name: "Nuevo Medio", src: "/ruta-imagen.webp" }]);
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h1 style={{ fontSize: "2.2rem", fontWeight: "bold", marginBottom: "2rem" }}>Gestor de Contenido (CMS) - Walther</h1>
      
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))", 
        gap: "2rem", 
        maxWidth: "1600px",
        alignItems: "start"
      }}>
        {/* HERO SECTION CMS */}
        <div style={{ backgroundColor: "#1e293b", padding: "2rem", borderRadius: "12px", border: "1px solid #334155" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: "bold", marginBottom: "1.5rem", color: "#38bdf8", borderBottom: "1px solid #334155", paddingBottom: "0.5rem" }}>Sección Hero (Principal)</h2>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", color: "#cbd5e1", fontSize: "0.9rem" }}>Título Principal</label>
              <input 
                type="text" 
                value={heroTitle}
                onChange={(e) => setHeroTitle(e.target.value)}
                style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", backgroundColor: "#0f172a", border: "1px solid #475569", color: "white" }}
              />
            </div>
            
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", color: "#cbd5e1", fontSize: "0.9rem" }}>Subtítulo (Resaltado)</label>
              <input 
                type="text" 
                value={heroSubtitle}
                onChange={(e) => setHeroSubtitle(e.target.value)}
                style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", backgroundColor: "#0f172a", border: "1px solid #475569", color: "white" }}
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", color: "#cbd5e1", fontSize: "0.9rem" }}>Descripción corta</label>
              <textarea 
                value={heroDescription}
                onChange={(e) => setHeroDescription(e.target.value)}
                rows={4}
                style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", backgroundColor: "#0f172a", border: "1px solid #475569", color: "white", resize: "vertical" }}
              />
            </div>

            <button style={{ backgroundColor: "#0284c7", color: "white", padding: "0.75rem 1.5rem", borderRadius: "6px", border: "none", cursor: "pointer", alignSelf: "flex-start", fontWeight: "600" }}>
              Guardar Hero
            </button>
          </div>
        </div>

        {/* MEDIA SECTION CMS */}
        <div style={{ backgroundColor: "#1e293b", padding: "2rem", borderRadius: "12px", border: "1px solid #334155" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", borderBottom: "1px solid #334155", paddingBottom: "0.5rem" }}>
            <h2 style={{ fontSize: "1.2rem", fontWeight: "bold", color: "#38bdf8", margin: 0 }}>Medios Regionales</h2>
            <button 
              onClick={handleAddMedia}
              style={{ backgroundColor: "#10b981", color: "white", padding: "0.4rem 0.8rem", borderRadius: "4px", border: "none", cursor: "pointer", fontSize: "0.85rem", fontWeight: "600" }}
            >
              + Agregar Medio
            </button>
          </div>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {mediaLogos.map((media) => (
              <div key={media.id} style={{ display: "flex", gap: "1rem", alignItems: "center", backgroundColor: "#0f172a", padding: "1rem", borderRadius: "8px", border: "1px solid #475569" }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: "block", marginBottom: "0.25rem", color: "#94a3b8", fontSize: "0.75rem" }}>Nombre del Medio</label>
                  <input 
                    type="text" 
                    value={media.name}
                    onChange={(e) => handleUpdateMedia(media.id, "name", e.target.value)}
                    style={{ width: "100%", padding: "0.5rem", borderRadius: "4px", backgroundColor: "#1e293b", border: "1px solid #334155", color: "white", fontSize: "0.9rem" }}
                  />
                </div>
                <div style={{ flex: 1.5 }}>
                  <label style={{ display: "block", marginBottom: "0.25rem", color: "#94a3b8", fontSize: "0.75rem" }}>Ruta de la Imagen (URL o path)</label>
                  <input 
                    type="text" 
                    value={media.src}
                    onChange={(e) => handleUpdateMedia(media.id, "src", e.target.value)}
                    style={{ width: "100%", padding: "0.5rem", borderRadius: "4px", backgroundColor: "#1e293b", border: "1px solid #334155", color: "white", fontSize: "0.9rem" }}
                  />
                </div>
                <button 
                  onClick={() => handleRemoveMedia(media.id)}
                  style={{ backgroundColor: "transparent", color: "#ef4444", padding: "0.5rem", marginTop: "1.25rem", borderRadius: "4px", border: "1px solid #ef4444", cursor: "pointer", fontSize: "0.85rem", fontWeight: "600" }}
                >
                  Eliminar
                </button>
              </div>
            ))}
            
            {mediaLogos.length === 0 && (
              <p style={{ color: "#64748b", textAlign: "center", padding: "2rem 0" }}>No hay medios agregados.</p>
            )}

            <button style={{ backgroundColor: "#0284c7", color: "white", padding: "0.75rem 1.5rem", borderRadius: "6px", border: "none", cursor: "pointer", alignSelf: "flex-start", fontWeight: "600", marginTop: "1rem" }}>
              Guardar Medios
            </button>
          </div>
        </div>

        {/* API & GITHUB CONFIGURATION CMS */}
        <div style={{ backgroundColor: "#1e293b", padding: "2rem", borderRadius: "12px", border: "1px solid #334155" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: "bold", marginBottom: "1.5rem", color: "#38bdf8", borderBottom: "1px solid #334155", paddingBottom: "0.5rem" }}>Configuración de APIs y GitHub</h2>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", color: "#cbd5e1", fontSize: "0.9rem" }}>Groq API Key</label>
              <input 
                type="password" 
                placeholder="gsk_..."
                value={groqKey}
                onChange={(e) => setGroqKey(e.target.value)}
                style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", backgroundColor: "#0f172a", border: "1px solid #475569", color: "white", fontFamily: "monospace" }}
              />
              <span style={{ fontSize: "0.75rem", color: "#64748b", marginTop: "4px", display: "block" }}>
                Clave de API de Groq para habilitar el análisis y chat conversacional con IA en los proyectos.
              </span>
            </div>
            
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", color: "#cbd5e1", fontSize: "0.9rem" }}>Usuario de GitHub (Sr. Walter)</label>
              <input 
                type="text" 
                placeholder="Ej: jowhalth"
                value={githubUser}
                onChange={(e) => setGithubUser(e.target.value)}
                style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", backgroundColor: "#0f172a", border: "1px solid #475569", color: "white" }}
              />
              <span style={{ fontSize: "0.75rem", color: "#64748b", marginTop: "4px", display: "block" }}>
                Usuario de GitHub donde se realizarán los forks de las plantillas. Los enlaces del portafolio se reescribirán automáticamente hacia esta cuenta.
              </span>
            </div>

            <button 
              onClick={handleSaveConfig}
              style={{ backgroundColor: "#10b981", color: "white", padding: "0.75rem 1.5rem", borderRadius: "6px", border: "none", cursor: "pointer", alignSelf: "flex-start", fontWeight: "600" }}
            >
              Guardar Configuración
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
