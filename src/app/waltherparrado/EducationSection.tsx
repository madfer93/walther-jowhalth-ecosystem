"use client";

import { useState, useEffect } from "react";

const defaultEducationResources = [
  {
    id: "liderazgo-educativo",
    title: "Gerencia y Liderazgo Educativo",
    type: "Ruta de Aprendizaje",
    description: "Desarrolla las habilidades necesarias para liderar con propósito en instituciones y proyectos educativos modernos.",
    modules: 4,
    level: "Intermedio",
    icon: "🎯",
    videoPreview: "https://customer-54owv81v3950naxm.cloudflarestream.com/5f80fbc1401a35565576dfa1c7c1bb48/iframe",
    syllabus: [
      { title: "Módulo 1: Fundamentos de la gestión educativa moderna", time: "15:20" },
      { title: "Módulo 2: Diseño de Modelos Pedagógicos Innovadores", time: "22:10" },
      { title: "Módulo 3: Ética en la administración escolar", time: "18:45" }
    ]
  },
  {
    id: "acreditacion-institucional",
    title: "Evaluación y Acreditación de Calidad",
    type: "Cápsula",
    description: "Aprende los estándares de calidad y metodologías para liderar procesos de acreditación y autoevaluación ante el MEN.",
    duration: "45 min",
    level: "Básico",
    icon: "📊",
    videoPreview: "https://customer-54owv81v3950naxm.cloudflarestream.com/5f80fbc1401a35565576dfa1c7c1bb48/iframe",
    syllabus: [
      { title: "Lección 1: Indicadores de Calidad del MEN", time: "10:00" },
      { title: "Lección 2: Autoevaluación y planes de mejoramiento", time: "20:30" }
    ]
  },
  {
    id: "comunicacion-academica",
    title: "Comunicación Estratégica para Docentes",
    type: "Ruta de Aprendizaje",
    description: "Técnicas de oratoria, debate pedagógico y construcción de mensaje para directivos y líderes educativos.",
    modules: 6,
    level: "Avanzado",
    icon: "🎙️",
    videoPreview: "https://customer-54owv81v3950naxm.cloudflarestream.com/5f80fbc1401a35565576dfa1c7c1bb48/iframe",
    syllabus: [
      { title: "Módulo 1: Controlando el pánico escénico en el aula", time: "12:15" },
      { title: "Módulo 2: Estructura de discursos pedagógicos persuasivos", time: "25:00" },
      { title: "Módulo 3: Manejo de comunicación en crisis institucionales", time: "30:45" }
    ]
  }
];

export default function EducationSection() {
  const [educationResources, setEducationResources] = useState<any[]>(defaultEducationResources);
  const [activeCourse, setActiveCourse] = useState<any>(null);
  const [expandedModule, setExpandedModule] = useState<number | null>(0);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedEducation = localStorage.getItem('walther_education_data');
      if (savedEducation) {
        try {
          const parsed = JSON.parse(savedEducation);
          if (Array.isArray(parsed)) {
            setEducationResources(parsed);
          }
        } catch (e) {
          console.error('Error parsing education data from localStorage', e);
        }
      }
    }
  }, []);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (activeCourse) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activeCourse]);

  return (
    <section
      id="educacion"
      style={{
        padding: "7rem 1.5rem",
        background: "rgba(37, 99, 235, 0.03)",
        borderTop: "1px solid rgba(37, 99, 235, 0.1)",
        position: "relative",
      }}
    >
      {/* --- COURSE MODAL (Interactive Interaction inspired by Platzi/30x) --- */}
      {activeCourse && (
        <div style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1rem",
          background: "rgba(10, 15, 30, 0.8)",
          backdropFilter: "blur(15px)"
        }}>
          {/* Modal Overlay to close */}
          <div 
            style={{ position: "absolute", inset: 0, cursor: "pointer" }} 
            onClick={() => setActiveCourse(null)}
          />
          
          {/* Modal Content */}
          <div 
            className="animate-fade-up"
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "900px",
              maxHeight: "90vh",
              background: "#0a0f1e",
              border: "1px solid rgba(37, 99, 235, 0.3)",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7)",
              display: "flex",
              flexDirection: "column"
            }}
          >
            {/* Close Button */}
            <button 
              onClick={() => setActiveCourse(null)}
              style={{
                position: "absolute",
                top: "15px",
                right: "15px",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.1)",
                border: "none",
                color: "white",
                fontSize: "1.2rem",
                cursor: "pointer",
                zIndex: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              ×
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px]">
              {/* Left Column: Video & Info */}
              <div className="border-b lg:border-b-0 lg:border-r border-blue-500/20 flex flex-col">
                {/* Video Player Placeholder */}
                <div style={{ width: "100%", aspectRatio: "16/9", background: "#000", position: "relative" }}>
                  <iframe
                    src={activeCourse.videoPreview}
                    style={{ border: "none", position: "absolute", top: 0, left: 0, height: "100%", width: "100%" }}
                    allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
                    allowFullScreen
                  />
                </div>
                
                {/* Course Details */}
                <div style={{ padding: "2rem", overflowY: "auto", flex: 1 }}>
                  <div style={{ display: "inline-flex", padding: "4px 10px", borderRadius: "100px", backgroundColor: activeCourse.type === "Ruta de Aprendizaje" ? "rgba(59, 130, 246, 0.1)" : "rgba(16, 185, 129, 0.1)", color: activeCourse.type === "Ruta de Aprendizaje" ? "#60a5fa" : "#34d399", fontSize: "0.75rem", fontWeight: "700", marginBottom: "1rem" }}>
                    {activeCourse.type}
                  </div>
                  <h2 style={{ fontSize: "1.8rem", fontWeight: "800", color: "white", marginBottom: "0.5rem" }}>{activeCourse.title}</h2>
                  <p style={{ color: "#94a3b8", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "1.5rem" }}>{activeCourse.description}</p>
                  
                  {/* High-conversion CTA like 30x */}
                  <div style={{ background: "linear-gradient(135deg, rgba(212, 168, 67, 0.1), rgba(212, 168, 67, 0.05))", border: "1px solid rgba(212, 168, 67, 0.3)", borderRadius: "12px", padding: "1.5rem", textAlign: "center" }}>
                    <p style={{ color: "#d4a843", fontWeight: "700", marginBottom: "1rem" }}>¿Listo para transformar tu liderazgo?</p>
                    <button className="btn-gold" style={{ width: "100%", justifyContent: "center", fontSize: "1.05rem" }}>
                      Inscribirse al programa completo
                    </button>
                    <p style={{ color: "#64748b", fontSize: "0.7rem", marginTop: "0.8rem" }}>Acceso de por vida • Certificado incluido</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Syllabus Accordion (Platzi Style) */}
              <div style={{ background: "rgba(13, 21, 48, 0.5)", overflowY: "auto", maxHeight: "90vh", padding: "1.5rem" }}>
                <h3 style={{ color: "white", fontSize: "1.2rem", fontWeight: "700", marginBottom: "1.5rem" }}>Temario del curso</h3>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {activeCourse.syllabus?.map((item: any, idx: number) => (
                    <div 
                      key={idx} 
                      style={{ border: "1px solid rgba(37, 99, 235, 0.2)", borderRadius: "10px", overflow: "hidden" }}
                    >
                      {/* Accordion Header */}
                      <div 
                        onClick={() => setExpandedModule(expandedModule === idx ? null : idx)}
                        style={{ padding: "1rem", background: expandedModule === idx ? "rgba(37, 99, 235, 0.1)" : "rgba(10, 15, 30, 0.6)", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <span style={{ color: expandedModule === idx ? "#60a5fa" : "#64748b", fontSize: "1.2rem" }}>
                            {expandedModule === idx ? "🔽" : "▶️"}
                          </span>
                          <span style={{ color: expandedModule === idx ? "white" : "#cbd5e1", fontWeight: "600", fontSize: "0.9rem" }}>{item.title}</span>
                        </div>
                        <span style={{ color: "#64748b", fontSize: "0.8rem" }}>{item.time}</span>
                      </div>
                      
                      {/* Accordion Content */}
                      {expandedModule === idx && (
                        <div style={{ padding: "1rem", background: "rgba(10, 15, 30, 0.4)", borderTop: "1px solid rgba(37, 99, 235, 0.1)" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#94a3b8", fontSize: "0.85rem", cursor: "not-allowed", opacity: 0.7 }}>
                            <span>🔒</span> Videolección bloqueada
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span
            style={{
              display: "inline-block",
              padding: "4px 14px",
              background: "rgba(16, 185, 129, 0.1)",
              border: "1px solid rgba(16, 185, 129, 0.25)",
              borderRadius: "100px",
              color: "#34d399",
              fontSize: "0.7rem",
              fontWeight: "700",
              letterSpacing: "0.1em",
              marginBottom: "1rem",
            }}
          >
            ACADEMIA & RECURSOS
          </span>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: "800",
              color: "#f0f4ff",
              marginBottom: "1rem",
            }}
          >
            Aprende a <span style={{ color: "#34d399" }}>liderar y transformar</span>
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "1.05rem", maxWidth: "600px", margin: "0 auto" }}>
            Cursos interactivos, cápsulas de conocimiento y rutas de aprendizaje diseñadas para potenciar tu impacto en la sociedad.
          </p>
        </div>

        {/* Resources Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {educationResources.map((resource) => (
            <div
              key={resource.id}
              className="glass-card-hover"
              style={{
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                borderTop: resource.type === "Ruta de Aprendizaje" ? "3px solid #3b82f6" : "3px solid #10b981",
                position: "relative",
                overflow: "hidden"
              }}
            >
              {/* Play Icon Overlay Hover Effect (Interaction inspired by Torrenegra) */}
              <div style={{ position: "absolute", top: "1.5rem", right: "1.5rem", width: "40px", height: "40px", borderRadius: "50%", background: "rgba(37, 99, 235, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#60a5fa", fontSize: "1.2rem", opacity: 0.8, cursor: "pointer", transition: "all 0.3s ease" }} onClick={() => setActiveCourse(resource)}>
                ▶
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span style={{ fontSize: "2rem" }}>{resource.icon}</span>
                <span style={{ 
                  fontSize: "0.7rem", 
                  fontWeight: "600", 
                  padding: "4px 10px", 
                  borderRadius: "100px",
                  backgroundColor: resource.type === "Ruta de Aprendizaje" ? "rgba(59, 130, 246, 0.1)" : "rgba(16, 185, 129, 0.1)",
                  color: resource.type === "Ruta de Aprendizaje" ? "#60a5fa" : "#34d399",
                }}>
                  {resource.type}
                </span>
              </div>
              
              <h3 style={{ fontSize: "1.2rem", fontWeight: "700", color: "#f8fafc", marginTop: "0.5rem" }}>
                {resource.title}
              </h3>
              
              <p style={{ color: "#94a3b8", fontSize: "0.9rem", lineHeight: 1.6, flex: 1 }}>
                {resource.description}
              </p>
              
              <div style={{ display: "flex", gap: "1rem", marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "0.7rem", color: "#64748b" }}>Nivel</span>
                  <span style={{ fontSize: "0.85rem", color: "#e2e8f0", fontWeight: "500" }}>{resource.level}</span>
                </div>
                {resource.modules && (
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: "0.7rem", color: "#64748b" }}>Módulos</span>
                    <span style={{ fontSize: "0.85rem", color: "#e2e8f0", fontWeight: "500" }}>{resource.modules} lecciones</span>
                  </div>
                )}
                {resource.duration && (
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: "0.7rem", color: "#64748b" }}>Duración</span>
                    <span style={{ fontSize: "0.85rem", color: "#e2e8f0", fontWeight: "500" }}>{resource.duration}</span>
                  </div>
                )}
              </div>
              
              <button 
                onClick={() => setActiveCourse(resource)}
                className="btn-primary" 
                style={{ width: "100%", justifyContent: "center", marginTop: "1rem", background: resource.type === "Ruta de Aprendizaje" ? "" : "linear-gradient(135deg, #10b981, #059669)" }}
              >
                Ver Programa
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
