import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EducationSection from "./EducationSection";
import SchedulingSection from "./SchedulingSection";
import InteractiveParticles from "./InteractiveParticles";

export const metadata: Metadata = {
  title: "Dr. Walther Parrado — Consultor en Gerencia & Gestión Educativa | Sincelejo",
  description:
    "José Walther Parrado Corredor. Doctor en Gerencia Educativa, Magíster en Educación. Asesor, conferencista y especialista en dirección institucional y modelos pedagógicos en Colombia.",
  openGraph: {
    title: "Dr. Walther Parrado — Liderazgo y Gestión Educativa",
    description: "Doctor en Gerencia Educativa, Magíster en Educación y Consultor Institucional.",
    images: [{ url: "/foto-de-perfil-de-walther-parrado.webp" }],
  },
};

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────
const blogPosts = [
  {
    id: "retos-gestion-educativa",
    title: "Retos de la gestión educativa regional",
    excerpt:
      "Una mirada profunda sobre las dinámicas de financiamiento educativo, infraestructura y cobertura escolar en el departamento de Sucre.",
    category: "Educación",
    date: "Mayo 2023",
    image: "/Portada-colunmnas-2.webp",
    readTime: "7 min",
  },
  {
    id: "impulsando-el-desarrollo-de-sincelejo",
    title: "Impulsando el desarrollo educativo de Sincelejo",
    excerpt:
      "Propuestas concretas y reflexiones sobre cómo transformar la capital del Sucre en un referente de educación y desarrollo sostenible para el Caribe.",
    category: "Desarrollo",
    date: "Junio 2023",
    image: "/mpulsando-el-desarrollo-de-Sincelejo.webp",
    readTime: "5 min",
  },
  {
    id: "el-propio-de-sincelejo",
    title: "Gestión educativa en Sincelejo",
    excerpt:
      "Una mirada local sobre la actualidad pedagógica. Análisis semanal de la calidad educativa en la educación media colombiana.",
    category: "Calidad",
    date: "Julio 2023",
    image: "/Portada-colunmnas-2.webp",
    readTime: "4 min",
  },
];

const mediaLogos = [
  { name: "El Heraldo", src: "/EL-HERALDO.webp" },
  { name: "El Sucreño", src: "/PERIODICO-EL-SUCRENO.webp" },
  { name: "El Meridiano de Sucre", src: "/periodico-el-meridiano-de-sucre.webp" },
];

const stats = [
  { value: "10+", label: "Años de trayectoria", icon: "📅" },
  { value: "50+", label: "Columnas publicadas", icon: "✍️" },
  { value: "3", label: "Medios de comunicación", icon: "📰" },
  { value: "1K+", label: "Lectores mensuales", icon: "👥" },
];

// ─────────────────────────────────────────────
// COMPONENTS
// ─────────────────────────────────────────────
function NavBar() {
  return (
    <nav
      id="navbar-walther"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: "rgba(10, 15, 30, 0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(37, 99, 235, 0.15)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem",
          height: "70px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link
          href="/waltherparrado"
          id="nav-logo"
          style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}
        >
          <div
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
              fontWeight: "800",
              color: "#fff",
              boxShadow: "0 4px 12px rgba(37, 99, 235, 0.4)",
            }}
          >
            W
          </div>
          <div>
            <p style={{ color: "#f0f4ff", fontWeight: "700", fontSize: "0.95rem", lineHeight: 1.1 }}>
              Walther Parrado
            </p>
            <p style={{ color: "#64748b", fontSize: "0.65rem", letterSpacing: "0.08em" }}>
              EL PROPIO DE SINCELEJO
            </p>
          </div>
        </Link>

        {/* Nav links */}
        <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
          {[
            { label: "Inicio", href: "#hero" },
            { label: "Sobre mí", href: "#sobre-mi" },
            { label: "Blog", href: "#blog" },
            { label: "Educación", href: "#educacion" },
            { label: "Contacto", href: "#contacto" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              id={`nav-${item.label.toLowerCase().replace(/ /g, "-")}`}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
          <a
            id="nav-whatsapp"
            href="https://api.whatsapp.com/send?phone=573133296509&text=Hola%20Dr.%20Walther%2C%20me%20comunico%20desde%20su%20sitio%20web."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: "9px 20px", fontSize: "0.8rem" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0a0f1e 0%, #0d1530 40%, #0f1e42 70%, #0a0f1e 100%)",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: "70px",
      }}
    >
      <InteractiveParticles />
      {/* Background decorative elements */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          right: "5%",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(37, 99, 235, 0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          left: "0%",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(212, 168, 67, 0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      {/* Grid pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(37, 99, 235, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(37, 99, 235, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "4rem 1.5rem",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
          width: "100%",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Left — Text */}
        <div className="animate-slide-left" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {/* Badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", width: "fit-content" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 14px",
                background: "rgba(37, 99, 235, 0.15)",
                border: "1px solid rgba(37, 99, 235, 0.3)",
                borderRadius: "100px",
                color: "#93c5fd",
                fontSize: "0.75rem",
                fontWeight: "600",
                letterSpacing: "0.08em",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#3b82f6",
                  animation: "pulse 2s infinite",
                }}
              />
              SINCELEJO · SUCRE · COLOMBIA
            </span>
          </div>

          {/* Pre-heading */}
          <p
            style={{
              fontSize: "1.1rem",
              fontWeight: "600",
              color: "#94a3b8",
              letterSpacing: "0.05em",
              marginBottom: "-0.5rem"
            }}
          >
            Hola, Yo Soy
          </p>

          {/* Heading */}
          <h1
            style={{
              fontSize: "clamp(3rem, 6vw, 4.5rem)",
              fontWeight: "900",
              lineHeight: 1.05,
              color: "#f0f4ff",
              letterSpacing: "-0.03em",
            }}
          >
            Walther
            <span style={{ color: "#22d3ee" }}>Parrado</span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: "1.2rem",
              color: "#e2e8f0",
              lineHeight: 1.7,
              maxWidth: "520px",
            }}
          >
            Soy <strong style={{ color: "#ffffff" }}>Ingeniero Electrónico</strong>, Doctor en Gerencia 
            Educativa, y Consultor Institucional con más de 22 años de experiencia liderando la 
            transformación de modelos educativos en Colombia.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", paddingTop: "0.5rem" }}>
            <a
              id="hero-cta-whatsapp"
              href="https://api.whatsapp.com/send?phone=573133296509&text=Hola%20Dr.%20Walther%2C%20me%20comunico%20desde%20su%20sitio%20web."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{
                background: "linear-gradient(135deg, #06b6d4, #0891b2)", // Celeste / Cyan
                boxShadow: "0 4px 15px rgba(6, 182, 212, 0.4)",
                color: "#0a0f1e",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                padding: "14px 32px"
              }}
            >
              Escríbeme
            </a>
            <a
              id="hero-cta-cv"
              href="/HOJA-DE-VIDA-WALTHER-PARRADO-CORREDOR-2.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{
                borderColor: "rgba(34, 211, 238, 0.4)",
                color: "#22d3ee",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                padding: "13px 31px"
              }}
            >
              Mi Hoja de Vida
            </a>
          </div>

          {/* Stats row */}
          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              paddingTop: "1rem",
              borderTop: "1px solid rgba(37, 99, 235, 0.15)",
              flexWrap: "wrap",
            }}
          >
            {stats.map((stat) => (
              <div key={stat.label} style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: "1.4rem",
                    fontWeight: "800",
                    color: "#60a5fa",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </span>
                <span style={{ fontSize: "0.7rem", color: "#64748b", marginTop: "2px" }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Photo */}
        <div
          className="animate-slide-right"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
          }}
        >
          {/* Glow ring */}
          <div
            className="animate-pulse-glow"
            style={{
              position: "absolute",
              width: "420px",
              height: "420px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(37, 99, 235, 0.15) 0%, transparent 70%)",
            }}
          />
          {/* Photo container */}
          <div
            style={{
              position: "relative",
              width: "380px",
              height: "460px",
              borderRadius: "24px",
              overflow: "hidden",
              border: "1px solid rgba(37, 99, 235, 0.25)",
              boxShadow: "0 40px 80px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(37,99,235,0.1)",
            }}
          >
            <Image
              src="/foto-de-perfil-de-walther-parrado.webp"
              alt="Dr. José Walther Parrado Corredor — Columnista de Sincelejo"
              fill
              style={{ objectFit: "cover", objectPosition: "top center" }}
              priority
              sizes="(max-width: 768px) 100vw, 380px"
            />
            {/* Bottom gradient overlay */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "35%",
                background: "linear-gradient(to top, rgba(10, 15, 30, 0.95), transparent)",
              }}
            />
            {/* Name tag overlay */}
            <div
              style={{
                position: "absolute",
                bottom: "20px",
                left: "20px",
                right: "20px",
              }}
            >
              <p style={{ color: "#f0f4ff", fontWeight: "700", fontSize: "1rem" }}>
                Dr. Walther Parrado
              </p>
              <p style={{ color: "#64748b", fontSize: "0.75rem" }}>
                Columnista · Sincelejo, Sucre
              </p>
            </div>
          </div>

          {/* Floating badge */}
          <div
            className="animate-float"
            style={{
              position: "absolute",
              top: "20px",
              right: "-10px",
              padding: "10px 16px",
              background: "rgba(13, 21, 48, 0.95)",
              border: "1px solid rgba(212, 168, 67, 0.3)",
              borderRadius: "12px",
              backdropFilter: "blur(10px)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
            }}
          >
            <p style={{ color: "#d4a843", fontSize: "0.7rem", fontWeight: "700", letterSpacing: "0.06em" }}>
              ✍️ COLUMNISTA
            </p>
            <p style={{ color: "#94a3b8", fontSize: "0.65rem" }}>El propio de Sincelejo</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id="sobre-mi"
      style={{
        padding: "7rem 1.5rem",
        background: "linear-gradient(180deg, #0a0f1e 0%, #0d1530 50%, #0a0f1e 100%)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Section header */}
        <div style={{ marginBottom: "4rem", textAlign: "center" }}>
          <span
            style={{
              display: "inline-block",
              padding: "4px 14px",
              background: "rgba(37, 99, 235, 0.12)",
              border: "1px solid rgba(37, 99, 235, 0.25)",
              borderRadius: "100px",
              color: "#93c5fd",
              fontSize: "0.7rem",
              fontWeight: "700",
              letterSpacing: "0.1em",
              marginBottom: "1rem",
            }}
          >
            SOBRE MÍ
          </span>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: "800",
              color: "#f0f4ff",
              marginBottom: "1rem",
            }}
          >
            Una voz desde{" "}
            <span className="gradient-text-gold">el corazón de Sucre</span>
          </h2>
          <div className="section-divider" style={{ margin: "0 auto" }} />
        </div>

        {/* Content grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.2fr",
            gap: "5rem",
            alignItems: "center",
          }}
        >
          {/* Left — Photo alternate */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                borderRadius: "20px",
                overflow: "hidden",
                border: "1px solid rgba(37, 99, 235, 0.2)",
                boxShadow: "0 30px 60px rgba(0, 0, 0, 0.5)",
                position: "relative",
                height: "500px",
              }}
            >
              <Image
                src="/walther-7.webp"
                alt="Dr. Walther Parrado — Trabajando"
                fill
                style={{ objectFit: "cover", objectPosition: "center top" }}
                sizes="(max-width: 768px) 100vw, 500px"
              />
            </div>
            {/* Decorative corner accent */}
            <div
              style={{
                position: "absolute",
                top: "-15px",
                left: "-15px",
                width: "80px",
                height: "80px",
                border: "2px solid rgba(212, 168, 67, 0.3)",
                borderRadius: "12px",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "-15px",
                right: "-15px",
                width: "60px",
                height: "60px",
                border: "2px solid rgba(37, 99, 235, 0.3)",
                borderRadius: "10px",
                pointerEvents: "none",
              }}
            />
          </div>

          {/* Right — Text */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.8rem" }}>
            <p style={{ color: "#94a3b8", fontSize: "1.05rem", lineHeight: 1.8 }}>
              Soy <strong style={{ color: "#f0f4ff" }}>José Walther Parrado Corredor</strong>,
              profesional en Ingeniería Electrónica con título de <strong style={{ color: "#38bdf8" }}>Doctor en Gerencia Educativa</strong> y <strong style={{ color: "#38bdf8" }}>Magíster en Educación</strong>. Con más de 22 años de experiencia en el sector educativo y administrativo en Colombia.
            </p>

            <p style={{ color: "#94a3b8", fontSize: "1.05rem", lineHeight: 1.8 }}>
              Desde junio de 2004, me desempeño como <strong style={{ color: "#f0f4ff" }}>Director General de FUNDETEC</strong>, donde lidero la formulación de proyectos, desarrollo empresarial, innovación y fortalecimiento institucional bajo estándares de calidad ISO 9001 y NTC.
            </p>

            {/* Feature cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "0.5rem" }}>
              {[
                {
                  icon: "🚀",
                  title: "Formulación de Proyectos",
                  desc: "Proyección institucional a nivel Nacional e Internacional y cumplimiento de objetivos estratégicos.",
                },
                {
                  icon: "💼",
                  title: "Desarrollo Empresarial",
                  desc: "Creación de programas técnicos e innovación tecnológica beneficiando múltiples comunidades.",
                },
                {
                  icon: "📊",
                  title: "Innovación y Sostenibilidad",
                  desc: "Implementación de modelos de gestión bajo normas ISO 9001 y NTC.",
                },
                {
                  icon: "✍️",
                  title: "Líder de opinión",
                  desc: "Voz propositiva en debates y articulista en principales medios de la región Caribe.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="glass-card-hover"
                  style={{ padding: "1.2rem 1.5rem", display: "flex", gap: "1rem", alignItems: "flex-start" }}
                >
                  <span style={{ fontSize: "1.5rem", flexShrink: 0 }}>{item.icon}</span>
                  <div>
                    <p style={{ color: "#f0f4ff", fontWeight: "600", fontSize: "0.9rem", marginBottom: "3px" }}>
                      {item.title}
                    </p>
                    <p style={{ color: "#64748b", fontSize: "0.83rem", lineHeight: 1.5 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CV link */}
            <a
              id="about-cv-link"
              href="/HOJA-DE-VIDA-WALTHER-PARRADO.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{ width: "fit-content" }}
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              Ver Hoja de Vida
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function MediaSection() {
  return (
    <section
      id="medios"
      style={{
        padding: "5rem 1.5rem",
        background: "rgba(37, 99, 235, 0.04)",
        borderTop: "1px solid rgba(37, 99, 235, 0.1)",
        borderBottom: "1px solid rgba(37, 99, 235, 0.1)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
        <p
          style={{
            color: "#475569",
            fontSize: "0.75rem",
            fontWeight: "700",
            letterSpacing: "0.12em",
            marginBottom: "2.5rem",
            textTransform: "uppercase",
          }}
        >
          Publicado en los principales medios regionales
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "3rem",
            flexWrap: "wrap",
          }}
        >
          {mediaLogos.map((media) => (
            <div
              key={media.name}
              className="media-logo-wrapper"
              style={{ position: "relative" }}
            >
              <Image
                src={media.src}
                alt={media.name}
                fill
                style={{ objectFit: "contain" }}
                sizes="160px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogSection() {
  return (
    <section
      id="blog"
      style={{
        padding: "7rem 1.5rem",
        background: "linear-gradient(180deg, #0a0f1e 0%, #0d1530 100%)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "3.5rem",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
            <span
              style={{
                display: "inline-block",
                padding: "4px 14px",
                background: "rgba(212, 168, 67, 0.1)",
                border: "1px solid rgba(212, 168, 67, 0.25)",
                borderRadius: "100px",
                color: "#d4a843",
                fontSize: "0.7rem",
                fontWeight: "700",
                letterSpacing: "0.1em",
                marginBottom: "1rem",
              }}
            >
              COLUMNAS DE OPINIÓN
            </span>
            <h2
              style={{
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                fontWeight: "800",
                color: "#f0f4ff",
              }}
            >
              El propio de{" "}
              <span className="gradient-text-gold">Sincelejo</span>
            </h2>
          </div>
          <a
            id="blog-view-all"
            href="#blog"
            className="btn-outline"
            style={{ flexShrink: 0 }}
          >
            Ver todas las columnas
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Blog grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {blogPosts.map((post, idx) => (
            <article
              key={post.id}
              id={`blog-card-${post.id}`}
              className="glass-card-hover"
              style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}
            >
              {/* Cover image */}
              <div
                style={{
                  position: "relative",
                  height: "220px",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  style={{ objectFit: "cover", transition: "transform 0.4s ease" }}
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                {/* Category badge */}
                <div
                  style={{
                    position: "absolute",
                    top: "16px",
                    left: "16px",
                    padding: "4px 12px",
                    background: "rgba(10, 15, 30, 0.85)",
                    border: "1px solid rgba(37, 99, 235, 0.4)",
                    borderRadius: "100px",
                    color: "#93c5fd",
                    fontSize: "0.68rem",
                    fontWeight: "700",
                    letterSpacing: "0.08em",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  {post.category}
                </div>
                {/* Read time */}
                <div
                  style={{
                    position: "absolute",
                    top: "16px",
                    right: "16px",
                    padding: "4px 12px",
                    background: "rgba(10, 15, 30, 0.85)",
                    borderRadius: "100px",
                    color: "#94a3b8",
                    fontSize: "0.68rem",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  {post.readTime}
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.8rem", flex: 1 }}>
                <p style={{ color: "#475569", fontSize: "0.72rem", fontWeight: "600", letterSpacing: "0.06em" }}>
                  {post.date}
                </p>
                <h3
                  style={{
                    color: "#f0f4ff",
                    fontWeight: "700",
                    fontSize: "1.05rem",
                    lineHeight: 1.3,
                  }}
                >
                  {post.title}
                </h3>
                <p style={{ color: "#64748b", fontSize: "0.85rem", lineHeight: 1.7, flex: 1 }}>
                  {post.excerpt}
                </p>
                <a
                  id={`blog-read-${post.id}`}
                  href={`#${post.id}`}
                  className="blog-read-link"
                >
                  Leer columna completa
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


function ContactSection() {
  return (
    <section
      id="contacto"
      style={{
        padding: "7rem 1.5rem",
        background: "linear-gradient(180deg, #0d1530 0%, #0a0f1e 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "400px",
          background: "radial-gradient(ellipse, rgba(37, 99, 235, 0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 2 }}>
        {/* Label */}
        <span
          style={{
            display: "inline-block",
            padding: "4px 14px",
            background: "rgba(37, 99, 235, 0.12)",
            border: "1px solid rgba(37, 99, 235, 0.25)",
            borderRadius: "100px",
            color: "#93c5fd",
            fontSize: "0.7rem",
            fontWeight: "700",
            letterSpacing: "0.1em",
            marginBottom: "1.5rem",
          }}
        >
          CONTACTO
        </span>

        <h2
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: "800",
            color: "#f0f4ff",
            marginBottom: "1.2rem",
            lineHeight: 1.15,
          }}
        >
          ¿Tienes algo que{" "}
          <span className="gradient-text-blue">quieras compartir?</span>
        </h2>

        <p
          style={{
            color: "#64748b",
            fontSize: "1rem",
            lineHeight: 1.7,
            marginBottom: "3rem",
            maxWidth: "500px",
            margin: "0 auto 3rem",
          }}
        >
          Me interesa conocer las metas y desafíos de tu institución. Escríbeme
          directamente por WhatsApp o déjanos un mensaje para agendar una sesión exploratoria.
        </p>

        {/* Contact cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1rem",
            marginBottom: "2.5rem",
            textAlign: "left",
          }}
        >
          {[
            {
              icon: "📱",
              title: "WhatsApp",
              value: "+57 313 329 6509",
              href: "https://api.whatsapp.com/send?phone=573133296509&text=Hola%20Dr.%20Walther%2C%20me%20comunico%20desde%20su%20sitio%20web.",
              id: "contact-whatsapp",
            },
            {
              icon: "📍",
              title: "Ubicación (Bogotá)",
              value: "WeWork Calle 81 (Calle 81 #11-08)",
              href: "https://maps.google.com/?q=Calle+81+%2311-08,+Bogota,+Colombia",
              id: "contact-location-bogota",
            },
          ].map((item) => (
            <a
              key={item.title}
              id={item.id}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="glass-card-hover"
              style={{
                padding: "1.5rem",
                display: "flex",
                gap: "1rem",
                alignItems: "center",
                textDecoration: "none",
              }}
            >
              <span
                style={{
                  fontSize: "1.8rem",
                  width: "48px",
                  height: "48px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(37, 99, 235, 0.1)",
                  borderRadius: "12px",
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </span>
              <div>
                <p style={{ color: "#64748b", fontSize: "0.7rem", fontWeight: "600", marginBottom: "3px" }}>
                  {item.title}
                </p>
                <p style={{ color: "#f0f4ff", fontSize: "0.85rem", fontWeight: "600" }}>
                  {item.value}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Main CTA */}
        <a
          id="contact-cta-whatsapp"
          href="https://api.whatsapp.com/send?phone=573133296509&text=Hola%20Dr.%20Walther%2C%20me%20gustar%C3%ADa%20compartir%20algo%20con%20usted."
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
          style={{ fontSize: "1rem", padding: "16px 40px" }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Escribir por WhatsApp
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      id="footer-walther"
      style={{
        padding: "2.5rem 1.5rem",
        background: "#080c18",
        borderTop: "1px solid rgba(37, 99, 235, 0.1)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <div>
          <p style={{ color: "#f0f4ff", fontWeight: "700", fontSize: "0.9rem" }}>
            Dr. José Walther Parrado Corredor
          </p>
          <p style={{ color: "#334155", fontSize: "0.75rem", marginTop: "2px" }}>
            Columnista · Sincelejo, Sucre, Colombia
          </p>
        </div>
        <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
          <a
            id="footer-whatsapp"
            href="https://api.whatsapp.com/send?phone=573133296509"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link-item"
          >
            WhatsApp
          </a>
          <span style={{ color: "#1e293b" }}>·</span>
          <a
            id="footer-blog"
            href="#blog"
            className="footer-link-item"
          >
            Columnas
          </a>
          <span style={{ color: "#1e293b" }}>·</span>
          <p style={{ color: "#1e293b", fontSize: "0.75rem" }}>
            © 2024 Walther Parrado. Desarrollado por{" "}
            <a
              href="https://jymtechsolutions.online"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#334155", textDecoration: "none" }}
            >
              J&M Tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────
// NEW SECTIONS: AWARDS, ECOSYSTEM, PROJECTS, PUBLICATIONS
// ─────────────────────────────────────────────

function AwardsSection() {
  const awards = [
    { title: "Doctorado en Gerencia Educativa", entity: "Mención Cum Laude", year: "2019" },
    { title: "Reconocimiento a la Innovación", entity: "Ministerio TIC", year: "2021" },
    { title: "Premio Liderazgo Regional", entity: "Gobernación de Sucre", year: "2023" }
  ];

  return (
    <section id="reconocimientos" style={{ padding: "5rem 1.5rem", background: "#080c18" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "800", color: "#f0f4ff", marginBottom: "3rem", textAlign: "center" }}>
          Premios y <span className="gradient-text-gold">Reconocimientos</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
          {awards.map((award, i) => (
            <div key={i} className="glass-card-hover" style={{ padding: "2rem", textAlign: "center", borderTop: "3px solid #d4a843" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🏆</div>
              <h3 style={{ color: "#f0f4ff", fontSize: "1.2rem", fontWeight: "700", marginBottom: "0.5rem" }}>{award.title}</h3>
              <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>{award.entity} · {award.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FundetecCloudSection() {
  return (
    <section id="proyectos" style={{ padding: "7rem 1.5rem", background: "linear-gradient(180deg, #0a0f1e 0%, #0f172a 100%)", borderTop: "1px solid rgba(37,99,235,0.1)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span style={{ display: "inline-block", padding: "4px 14px", background: "rgba(37, 99, 235, 0.12)", border: "1px solid rgba(37, 99, 235, 0.25)", borderRadius: "100px", color: "#93c5fd", fontSize: "0.7rem", fontWeight: "700", letterSpacing: "0.1em", marginBottom: "1rem" }}>
            INNOVACIÓN Y DESARROLLO DIGITAL
          </span>
          <h2 style={{ fontSize: "2.5rem", fontWeight: "800", color: "#f0f4ff", marginBottom: "1.5rem" }}>
            Fundetec <span style={{ color: "#38bdf8" }}>Cloud</span> & Open Source
          </h2>
          <p style={{ color: "#94a3b8", maxWidth: "700px", margin: "0 auto", fontSize: "1.05rem" }}>
            Construimos ecosistemas digitales avanzados y modelos de Inteligencia Artificial que automatizan procesos, gestionan datos de forma inteligente y conectan la educación técnica con las necesidades de la industria moderna.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2rem", marginBottom: "4rem" }}>
          <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: "2rem", borderRadius: "16px", border: "1px solid rgba(37,99,235,0.2)", textAlign: "center" }}>
            <p style={{ fontSize: "3rem", fontWeight: "900", color: "#38bdf8", lineHeight: 1 }}>+470</p>
            <p style={{ color: "#cbd5e1", fontSize: "0.85rem", fontWeight: "600", marginTop: "0.5rem" }}>PROYECTOS OPEN SOURCE</p>
          </div>
          <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: "2rem", borderRadius: "16px", border: "1px solid rgba(37,99,235,0.2)", textAlign: "center" }}>
            <p style={{ fontSize: "3rem", fontWeight: "900", color: "#a855f7", lineHeight: 1 }}>5</p>
            <p style={{ color: "#cbd5e1", fontSize: "0.85rem", fontWeight: "600", marginTop: "0.5rem" }}>MODELOS DE IA PROPIOS</p>
          </div>
          <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: "2rem", borderRadius: "16px", border: "1px solid rgba(37,99,235,0.2)", textAlign: "center" }}>
            <p style={{ fontSize: "3rem", fontWeight: "900", color: "#10b981", lineHeight: 1 }}>100%</p>
            <p style={{ color: "#cbd5e1", fontSize: "0.85rem", fontWeight: "600", marginTop: "0.5rem" }}>EFICIENCIA LEGALTECH</p>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
          <Link href="/waltherparrado/projects" className="btn-primary" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            <span>📂</span>
            Abrir Projects Explorer
          </Link>
          <a href="https://github.com/madfer93" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
            Ver GitHub General
          </a>
        </div>
      </div>
    </section>
  );
}

function EcosystemSection() {
  const links = [
    { name: "Medios en Red", url: "https://mediosenred.gov.co/", color: "#3b82f6" },
    { name: "Fundetec Virtual", url: "https://virtual.fundetec.edu.co/", color: "#10b981" },
    { name: "Fundetec GO", url: "https://go.fundetec.edu.co/", color: "#f59e0b" },
    { name: "Jowhalth Academy", url: "https://jowhalthacademy.com/", color: "#8b5cf6" },
    { name: "Avanzatec", url: "https://www.avanzatec.gov.co/portal/", color: "#ef4444" },
    { name: "MPS Strategy", url: "https://www.mpsstrategy.com/", color: "#64748b" },
    { name: "Becas Propias (Telegram)", url: "#", color: "#0088cc" }
  ];

  return (
    <section id="ecosistema" style={{ padding: "5rem 1.5rem", background: "#0f172a", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "800", color: "#f0f4ff", marginBottom: "2rem" }}>
          Mi <span style={{ color: "#3b82f6" }}>Ecosistema Digital</span>
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem" }}>
          {links.map((link, i) => (
            <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" style={{ padding: "0.8rem 1.5rem", background: "rgba(255,255,255,0.03)", border: `1px solid ${link.color}40`, borderRadius: "100px", color: "#cbd5e1", textDecoration: "none", fontWeight: "600", transition: "all 0.3s" }} className="ecosystem-link hover:bg-white/10 hover:text-white">
              <span style={{ display: "inline-block", width: "8px", height: "8px", borderRadius: "50%", background: link.color, marginRight: "8px" }}></span>
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function PublicationsSection() {
  return (
    <section id="publicaciones" style={{ padding: "6rem 1.5rem", background: "#080c18" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "4rem" }}>
        {/* Book */}
        <div style={{ display: "flex", gap: "2rem", alignItems: "center", background: "rgba(37,99,235,0.05)", padding: "2rem", borderRadius: "24px", border: "1px solid rgba(37,99,235,0.15)" }}>
          <div style={{ width: "120px", height: "180px", background: "#1e293b", borderRadius: "8px", border: "1px solid #334155", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", position: "relative" }}>
             <Image src="/book-cover-mock.jpg" alt="Liderazgo Educativo" fill style={{objectFit: "cover"}} />
             <span style={{ color: "#94a3b8", fontSize: "0.8rem", textAlign: "center", padding: "0.5rem" }}>Portada de Libro</span>
          </div>
          <div>
            <h3 style={{ color: "#f0f4ff", fontSize: "1.3rem", fontWeight: "700", marginBottom: "0.5rem" }}>Liderazgo educativo en tiempos convulsivos</h3>
            <p style={{ color: "#94a3b8", fontSize: "0.9rem", marginBottom: "1.5rem" }}>Una obra fundamental para entender los retos de la educación moderna y la gestión institucional.</p>
            <button className="btn-primary" style={{ background: "#d4a843", borderColor: "#d4a843", color: "#000", padding: "0.6rem 1.2rem" }}>
              Adquirir e-Book Oficial
            </button>
          </div>
        </div>
        
        {/* Podcasts */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "1rem" }}>
          <h3 style={{ color: "#f0f4ff", fontSize: "1.8rem", fontWeight: "800", marginBottom: "0.5rem" }}>Escucha mi <span style={{ color: "#a855f7" }}>Podcast</span></h3>
          <p style={{ color: "#94a3b8", fontSize: "1rem", marginBottom: "1rem" }}>Reflexiones en audio sobre gerencia institucional, innovación pedagógica y liderazgo educativo en Colombia.</p>
          <div style={{ display: "flex", gap: "1rem" }}>
            <a href="https://open.spotify.com/show/27Muc9kplYkdUm4gEEZbbg" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ display: "flex", alignItems: "center", gap: "0.5rem", borderColor: "#1db954", color: "#1db954" }}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.48.659.24 1.02h.061zm1.44-3.3c-.3.54-.9.66-1.38.36-3.24-1.98-8.159-2.58-11.939-1.38-.54.18-1.08-.12-1.26-.66-.18-.54.12-1.08.66-1.26 4.32-1.38 9.72-.72 13.5 1.56.54.3.66.9.42 1.38zm.12-3.48c-3.9-2.28-10.32-2.52-14.04-1.38-.66.18-1.38-.18-1.56-.84-.18-.66.18-1.38.84-1.56 4.38-1.32 11.4-.96 16.02 1.68.6.36.78 1.14.48 1.68-.36.66-1.14.78-1.74.42z"/></svg>
              Spotify
            </a>
            <a href="https://podcasts.apple.com/us/podcast/walther-parrado/id1523681772" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ display: "flex", alignItems: "center", gap: "0.5rem", borderColor: "#a855f7", color: "#a855f7" }}>
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12.87 9.877c0 1.258-.696 2.378-1.741 3.011-.478.293-1.042.448-1.638.448-1.663 0-3.018-1.355-3.018-3.018s1.355-3.018 3.018-3.018c.596 0 1.16.155 1.638.448 1.045.633 1.741 1.753 1.741 3.011l.03 1.171h2.247c1.378 0 2.503-1.125 2.503-2.503S16.525 6.924 15.147 6.924H8.384C5.23 6.924 2.662 9.492 2.662 12.646s2.568 5.722 5.722 5.722h6.763c3.154 0 5.722-2.568 5.722-5.722s-2.568-5.722-5.722-5.722H14.15V9.11h.997c1.996 0 3.619 1.623 3.619 3.619s-1.623 3.619-3.619 3.619H8.384c-2.482 0-4.502-2.02-4.502-4.502s2.02-4.502 4.502-4.502h5.795c-.328-.517-.899-.861-1.554-.861-1.026 0-1.859.833-1.859 1.859 0 .61.309 1.15.787 1.474.331.221.729.351 1.157.351.528 0 1.014-.202 1.381-.532l.06-.06.721 1.25zM12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"/></svg>
              Apple Podcasts
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────

// PAGE
// ─────────────────────────────────────────────
export default function WaltherParradoHomePage() {
  return (
    <main
      id="main-walther"
      style={{
        background: "#0a0f1e",
        minHeight: "100vh",
        color: "#f0f4ff",
        fontFamily: "'Outfit', 'Inter', sans-serif",
      }}
    >
      <NavBar />
      <HeroSection />
      <MediaSection />
      <AboutSection />
      <AwardsSection />
      <FundetecCloudSection />
      <EcosystemSection />
      <PublicationsSection />
      <BlogSection />
      <EducationSection />
      <SchedulingSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
