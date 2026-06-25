'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import projectsData from '../../../data/projects.json';

interface Project {
  id: string;
  title: string;
  description: string;
  extendedDescription: string;
  category: string;
  stack: string[];
  githubUrl: string;
  demoUrl?: string;
  author: string;
}

export default function ProjectsExplorerPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('TODAS');
  const [selectedStack, setSelectedStack] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Cast projects JSON data
  const projects = projectsData as Project[];

  // Get all unique categories
  const categories = useMemo(() => {
    const cats = projects.map((p) => p.category.toUpperCase());
    return ['TODAS', ...Array.from(new Set(cats))];
  }, [projects]);

  // Get all unique stacks/technologies
  const allStacks = useMemo(() => {
    const stacks = projects.flatMap((p) => p.stack);
    return Array.from(new Set(stacks)).sort();
  }, [projects]);

  // Filter projects based on search, category and stack
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.extendedDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.stack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory =
        selectedCategory === 'TODAS' ||
        project.category.toUpperCase() === selectedCategory;

      const matchesStack =
        !selectedStack || project.stack.includes(selectedStack);

      return matchesSearch && matchesCategory && matchesStack;
    });
  }, [projects, searchQuery, selectedCategory, selectedStack]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('TODAS');
    setSelectedStack(null);
  };

  return (
    <main
      className="noise-overlay min-h-screen text-white relative"
      style={{
        background: 'linear-gradient(135deg, #0a0f1e 0%, #0d1530 50%, #0a0f1e 100%)',
        fontFamily: "'Outfit', 'Inter', sans-serif",
      }}
    >
      {/* Dynamic Background Glows */}
      <div
        className="absolute top-[10%] left-[5%] w-[400px] height-[400px] pointer-events-none rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.08) 0%, transparent 70%)',
          width: '500px',
          height: '500px',
        }}
      />
      <div
        className="absolute bottom-[20%] right-[5%] w-[500px] height-[500px] pointer-events-none rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(212, 168, 67, 0.04) 0%, transparent 70%)',
          width: '500px',
          height: '500px',
        }}
      />

      {/* NAVBAR */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: 'rgba(10, 15, 30, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(37, 99, 235, 0.15)',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 h-[70px] flex items-center justify-between">
          <Link href="/waltherparrado" className="flex items-center gap-3 no-underline">
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px',
                fontWeight: '800',
                color: '#fff',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)',
              }}
            >
              W
            </div>
            <div>
              <p style={{ color: '#f0f4ff', fontWeight: '700', fontSize: '0.95rem', lineHeight: 1.1 }}>
                Walther Parrado
              </p>
              <p style={{ color: '#64748b', fontSize: '0.65rem', letterSpacing: '0.08em' }}>
                EL PROPIO DE SINCELEJO
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/waltherparrado" className="nav-link">
              Volver al Inicio
            </Link>
            <a
              href="https://github.com/madfer93/walther-jowhalth-ecosystem"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ padding: '9px 18px', fontSize: '0.8rem' }}
            >
              GitHub Repo
            </a>
          </div>
        </div>
      </nav>

      {/* HEADER SECTION */}
      <section className="pt-[140px] pb-[40px] px-6 relative z-10">
        <div className="max-w-[1200px] mx-auto text-center space-y-4">
          <span
            style={{
              display: 'inline-block',
              padding: '6px 16px',
              background: 'rgba(37, 99, 235, 0.12)',
              border: '1px solid rgba(37, 99, 235, 0.25)',
              borderRadius: '100px',
              color: '#93c5fd',
              fontSize: '0.75rem',
              fontWeight: '700',
              letterSpacing: '0.12em',
            }}
          >
            PROJECTS.MATRIX
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            PROJECTS <span className="gradient-text-blue">EXPLORER</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Explora {projects.length} proyectos open-source. Filtra por stack o categoría para conocer nuestras integraciones de IA, SaaS, Legaltech y herramientas de automatización.
          </p>
        </div>
      </section>

      {/* EXPLORER INTERFACE */}
      <section className="pb-[100px] px-6 relative z-10">
        <div className="max-w-[1200px] mx-auto space-y-8">
          {/* Controls Bar: Search & Categories */}
          <div className="glass-card p-6 md:p-8 space-y-6">
            {/* Search Input */}
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">▶</span>
              <input
                type="text"
                placeholder="Buscar por IA, legaltech, modelos, agentes, bots, tecnologías..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-12 pr-4 py-4 text-sm font-mono text-cyan-400 placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-500 hover:text-white transition-colors"
                >
                  [BORRAR]
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div className="space-y-2">
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Categoría:</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setSelectedStack(null); // Reset stack filter when changing categories to prevent empty states
                    }}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide border transition-all ${
                      selectedCategory === cat
                        ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20'
                        : 'bg-slate-900/60 border-slate-800 text-gray-400 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Stack Tags */}
            <div className="space-y-2">
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Filtrar por Stack:</p>
              <div className="flex flex-wrap gap-1.5">
                {allStacks.map((tech) => (
                  <button
                    key={tech}
                    onClick={() => setSelectedStack(selectedStack === tech ? null : tech)}
                    className={`px-3 py-1.5 rounded-md text-[11px] font-mono transition-all border ${
                      selectedStack === tech
                        ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400 shadow-md shadow-cyan-500/5'
                        : 'bg-slate-950/40 border-slate-900 text-gray-500 hover:border-slate-800 hover:text-gray-300'
                    }`}
                  >
                    {tech}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter Summary & Reset */}
            {(searchQuery || selectedCategory !== 'TODAS' || selectedStack) && (
              <div className="flex items-center justify-between pt-4 border-t border-slate-900 text-xs">
                <p className="text-gray-400">
                  Mostrando <strong className="text-cyan-400 font-mono">{filteredProjects.length}</strong> resultados
                </p>
                <button
                  onClick={handleResetFilters}
                  className="text-amber-500 hover:text-amber-400 font-bold hover:underline transition-colors"
                >
                  [Restablecer Filtros]
                </button>
              </div>
            )}
          </div>

          {/* Grid Layout */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="glass-card-hover flex flex-col justify-between overflow-hidden relative group p-6"
                  style={{ minHeight: '260px' }}
                >
                  {/* Category & Author Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] tracking-wider px-2 py-1 rounded bg-slate-900 border border-slate-800 font-bold text-gray-400 group-hover:text-blue-400 transition-colors">
                      {project.category}
                    </span>
                    <span className="text-[10px] text-gray-500 font-semibold font-mono">
                      @{project.author.split(' ')[0].toLowerCase()}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2 flex-grow">
                    <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Footer (Stack & Action) */}
                  <div className="mt-6 pt-4 border-t border-slate-900/60 space-y-4">
                    <div className="flex flex-wrap gap-1">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[9px] font-mono bg-slate-950/80 text-gray-500 border border-slate-900"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 3 && (
                        <span className="text-[9px] font-mono text-gray-600 pl-1">
                          +{project.stack.length - 3} más
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => setActiveProject(project)}
                      className="w-full text-center py-2.5 rounded-lg bg-slate-950 hover:bg-slate-900 text-xs font-bold text-slate-300 hover:text-cyan-400 transition-all border border-slate-900 hover:border-cyan-500/20"
                    >
                      Ver Detalle / Expansión IA
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card p-12 text-center space-y-4 max-w-lg mx-auto">
              <span className="text-3xl">🔍</span>
              <h3 className="text-lg font-bold text-white">No se encontraron proyectos</h3>
              <p className="text-xs text-gray-400 max-w-sm mx-auto">
                No hay resultados que coincidan con tu búsqueda actual. Prueba buscando otro término o restableciendo los filtros.
              </p>
              <button
                onClick={handleResetFilters}
                className="btn-primary text-xs"
                style={{ padding: '8px 16px' }}
              >
                Restablecer Filtros
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="relative z-10 py-10 px-6"
        style={{
          background: '#080c18',
          borderTop: '1px solid rgba(37, 99, 235, 0.1)',
        }}
      >
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <p className="text-white font-bold text-sm">Dr. José Walther Parrado Corredor</p>
            <p className="text-gray-600 text-xs mt-1">Ecosistema Digital · Sincelejo, Sucre, Colombia</p>
          </div>
          <div className="flex flex-wrap gap-6 items-center text-xs">
            <Link href="/waltherparrado" className="footer-link-item">
              Inicio
            </Link>
            <span className="text-slate-800">·</span>
            <Link href="/waltherparrado#contacto" className="footer-link-item">
              Contacto
            </Link>
            <span className="text-slate-800">·</span>
            <p className="text-gray-600">
              © {new Date().getFullYear()} Walther Parrado. Desarrollado por{' '}
              <a
                href="https://www.jymtechsolutions.online/es"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white transition-colors"
              >
                J&M Tech Solutions
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* EXPANDED PROJECT MODAL (AI EXPANSION) */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="glass-card w-full max-w-2xl overflow-hidden relative border-blue-500/30 shadow-2xl shadow-blue-900/30">
            {/* Colored top line */}
            <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-cyan-400 to-amber-500" />

            {/* Modal Header */}
            <div className="p-6 md:p-8 pb-4 flex justify-between items-start">
              <div>
                <span className="text-[10px] tracking-widest px-2.5 py-1 rounded bg-blue-500/10 border border-blue-500/30 font-bold text-blue-400 uppercase font-mono">
                  {activeProject.category}
                </span>
                <h2 className="text-2xl font-black mt-3 text-slate-100">{activeProject.title}</h2>
                <p className="text-xs text-gray-500 mt-1 font-mono">
                  Desarrollado por: <span className="text-gray-300 font-semibold">{activeProject.author}</span>
                </p>
              </div>
              <button
                onClick={() => setActiveProject(null)}
                className="p-1 text-gray-500 hover:text-white font-bold transition-colors text-sm font-mono"
              >
                [CERRAR ✕]
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 md:p-8 py-0 space-y-6 max-h-[60vh] overflow-y-auto">
              <div className="space-y-2">
                <p className="text-xs text-cyan-400 font-mono uppercase tracking-wider font-bold">Resumen:</p>
                <p className="text-slate-300 text-sm leading-relaxed">{activeProject.description}</p>
              </div>

              <div className="space-y-2 bg-slate-950/40 p-4 rounded-xl border border-slate-900">
                <p className="text-xs text-amber-500 font-mono uppercase tracking-wider font-bold">Expansión IA / Funcionamiento:</p>
                <p className="text-gray-400 text-sm leading-relaxed">{activeProject.extendedDescription}</p>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-gray-500 font-mono uppercase tracking-wider font-bold">Stack Tecnológico:</p>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-950 text-gray-400 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-6 md:p-8 pt-6 border-t border-slate-900/60 flex flex-col sm:flex-row justify-end gap-3 bg-slate-950/20">
              {activeProject.demoUrl && (
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-center text-xs"
                  style={{ padding: '10px 20px' }}
                >
                  Visitar Demo en Vivo
                </a>
              )}
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-center text-xs"
                style={{ padding: '10px 24px' }}
              >
                Ver Código en GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
