'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const defaultBlogPosts = [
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

export default function BlogContent() {
  const [blogPosts, setBlogPosts] = useState(defaultBlogPosts);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedBlog = localStorage.getItem('walther_blog_data');
      if (savedBlog) {
        try {
          const parsed = JSON.parse(savedBlog);
          if (Array.isArray(parsed)) {
            setBlogPosts(parsed);
          }
        } catch (e) {
          console.error('Error parsing blog data from localStorage', e);
        }
      }
    }
  }, []);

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
              El propio de <span className="gradient-text-gold">Sincelejo</span>
            </h2>
          </div>
        </div>

        {/* Blog grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {blogPosts.map((post) => (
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
                  src={post.image || '/Portada-colunmnas-2.webp'}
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
