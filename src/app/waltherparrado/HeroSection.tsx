'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import InteractiveParticles from './InteractiveParticles';

const defaultStats = [
  { value: "10+", label: "Años de trayectoria", icon: "📅" },
  { value: "50+", label: "Columnas publicadas", icon: "✍️" },
  { value: "3", label: "Medios de comunicación", icon: "📰" },
  { value: "1K+", label: "Lectores mensuales", icon: "👥" },
];

export default function HeroSection() {
  const [heroTitle, setHeroTitle] = useState('Walther');
  const [heroHighlight, setHeroHighlight] = useState('Parrado');
  const [heroDesc, setHeroDesc] = useState(
    'Soy Ingeniero Electrónico, Doctor en Gerencia Educativa, y Consultor Institucional con más de 22 años de experiencia liderando la transformación de modelos educativos en Colombia.'
  );

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedHome = localStorage.getItem('walther_home_data');
      if (savedHome) {
        try {
          const parsed = JSON.parse(savedHome);
          if (parsed.heroTitle) setHeroTitle(parsed.heroTitle);
          if (parsed.heroHighlight) setHeroHighlight(parsed.heroHighlight);
          if (parsed.heroDesc) setHeroDesc(parsed.heroDesc);
        } catch (e) {
          console.error('Error parsing hero data from localStorage', e);
        }
      }
    }
  }, []);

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
        className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center w-full relative z-10"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "4rem 1.5rem",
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
              fontSize: "clamp(2.4rem, 8vw, 4.5rem)",
              fontWeight: "900",
              lineHeight: 1.05,
              color: "#f0f4ff",
              letterSpacing: "-0.03em",
            }}
          >
            {heroTitle} <br className="md:hidden" />
            <span style={{ color: "#22d3ee" }}>{heroHighlight}</span>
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
            {heroDesc}
          </p>

          {/* CTA Buttons */}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", paddingTop: "0.5rem" }}>
            <a
              id="hero-cta-whatsapp"
              href="https://api.whatsapp.com/send?phone=573133296509&text=Hola%20Dr.%20Walther%2C%20me%20comunico%20desde%20su%20sitio%20web."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto text-center justify-center"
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
              className="btn-outline w-full sm:w-auto text-center justify-center"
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
            {defaultStats.map((stat) => (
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
          className="animate-slide-right w-full flex justify-center items-center relative py-8 md:py-0"
        >
          {/* Glow ring */}
          <div
            className="absolute w-[90%] md:w-[420px] aspect-square rounded-full animate-pulse-glow"
            style={{
              background: "radial-gradient(circle, rgba(37, 99, 235, 0.15) 0%, transparent 70%)",
            }}
          />
          {/* Photo container */}
          <div
            className="relative w-full max-w-[340px] md:max-w-[380px] aspect-[380/460] rounded-3xl overflow-hidden border border-blue-500/25"
            style={{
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
            className="animate-float absolute top-[10px] right-[5%] md:right-[-10px] bg-[#0d1530]/95 border border-amber-500/30 rounded-xl"
            style={{
              padding: "10px 16px",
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
