'use client';

import React, { useState, useEffect } from 'react';

export default function WaltherCMSPage() {
  const [activeTab, setActiveTab] = useState('inicio');

  // --- TAB 1: INICIO (HERO & GENERAL) ---
  const [heroTitle, setHeroTitle] = useState('Walther');
  const [heroHighlight, setHeroHighlight] = useState('Parrado');
  const [heroDesc, setHeroDesc] = useState(
    'Soy Ingeniero Electrónico, Doctor en Gerencia Educativa, y Consultor Institucional con más de 22 años de experiencia liderando la transformación de modelos educativos en Colombia.'
  );
  const [phone, setPhone] = useState('+57 313 329 6509');
  const [location, setLocation] = useState('WeWork Calle 81 (Calle 81 #11-08)');

  // --- TAB 2: SOBRE MÍ (BIO & AWARDS) ---
  const [bio1, setBio1] = useState(
    'Soy José Walther Parrado Corredor, profesional en Ingeniería Electrónica con título de Doctor en Gerencia Educativa y Magíster en Educación. Con más de 22 años de experiencia en el sector educativo y administrativo en Colombia.'
  );
  const [bio2, setBio2] = useState(
    'Desde junio de 2004, me desempeño como Director General de FUNDETEC, donde lidero la formulación de proyectos, desarrollo empresarial, innovación y fortalecimiento institucional bajo estándares de calidad ISO 9001 y NTC.'
  );
  const [awards, setAwards] = useState([
    { title: 'Doctorado en Gerencia Educativa', entity: 'Mención Cum Laude', year: '2019' },
    { title: 'Reconocimiento a la Innovación', entity: 'Ministerio TIC', year: '2021' },
    { title: 'Premio Liderazgo Regional', entity: 'Gobernación de Sucre', year: '2023' }
  ]);

  // --- TAB 3: BLOG (COLUMNAS) ---
  const [blogPosts, setBlogPosts] = useState([
    {
      id: 'retos-gestion-educativa',
      title: 'Retos de la gestión educativa regional',
      excerpt: 'Una mirada profunda sobre las dinámicas de financiamiento educativo, infraestructura y cobertura escolar en el departamento de Sucre.',
      category: 'Educación',
      date: 'Mayo 2023',
      image: '/Portada-colunmnas-2.webp',
      readTime: '7 min',
    },
    {
      id: 'impulsando-el-desarrollo-de-sincelejo',
      title: 'Impulsando el desarrollo educativo de Sincelejo',
      excerpt: 'Propuestas concretas y reflexiones sobre cómo transformar la capital del Sucre en un referente de educación y desarrollo sostenible para el Caribe.',
      category: 'Desarrollo',
      date: 'Junio 2023',
      image: '/mpulsando-el-desarrollo-de-Sincelejo.webp',
      readTime: '5 min',
    },
    {
      id: 'el-propio-de-sincelejo',
      title: 'Gestión educativa en Sincelejo',
      excerpt: 'Una mirada local sobre la actualidad pedagógica. Análisis semanal de la calidad educativa en la educación media colombiana.',
      category: 'Calidad',
      date: 'Julio 2023',
      image: '/Portada-colunmnas-2.webp',
      readTime: '4 min',
    }
  ]);

  // --- TAB 4: EDUCACIÓN (CURSOS) ---
  const [courses, setCourses] = useState<any[]>([
    {
      id: 'liderazgo-educativo',
      title: 'Gerencia y Liderazgo Educativo',
      type: 'Ruta de Aprendizaje',
      description: 'Desarrolla las habilidades necesarias para liderar con propósito en instituciones y proyectos educativos modernos.',
      modules: 4,
      level: 'Intermedio',
      icon: '🎯',
      videoPreview: 'https://customer-54owv81v3950naxm.cloudflarestream.com/5f80fbc1401a35565576dfa1c7c1bb48/iframe',
      syllabus: [
        { title: 'Módulo 1: Fundamentos de la gestión educativa moderna', time: '15:20' },
        { title: 'Módulo 2: Diseño de Modelos Pedagógicos Innovadores', time: '22:10' },
        { title: 'Módulo 3: Ética en la administración escolar', time: '18:45' }
      ]
    },
    {
      id: 'acreditacion-institucional',
      title: 'Evaluación y Acreditación de Calidad',
      type: 'Cápsula',
      description: 'Aprende los estándares de calidad y metodologías para liderar procesos de acreditación y autoevaluación ante el MEN.',
      duration: '45 min',
      level: 'Básico',
      icon: '📊',
      videoPreview: 'https://customer-54owv81v3950naxm.cloudflarestream.com/5f80fbc1401a35565576dfa1c7c1bb48/iframe',
      syllabus: [
        { title: 'Lección 1: Indicadores de Calidad del MEN', time: '10:00' },
        { title: 'Lección 2: Autoevaluación y planes de mejoramiento', time: '20:30' }
      ]
    },
    {
      id: 'comunicacion-academica',
      title: 'Comunicación Estratégica para Docentes',
      type: 'Ruta de Aprendizaje',
      description: 'Técnicas de oratoria, debate pedagógico y construcción de mensaje para directivos y líderes educativos.',
      modules: 6,
      level: 'Avanzado',
      icon: '🎙️',
      videoPreview: 'https://customer-54owv81v3950naxm.cloudflarestream.com/5f80fbc1401a35565576dfa1c7c1bb48/iframe',
      syllabus: [
        { title: 'Módulo 1: Controlando el pánico escénico en el aula', time: '12:15' },
        { title: 'Módulo 2: Estructura de discursos pedagógicos persuasivos', time: '25:00' },
        { title: 'Módulo 3: Manejo de comunicación en crisis institucionales', time: '30:45' }
      ]
    }
  ]);

  // --- TAB 5: CONFIGURACIÓN (KEYS & GITHUB) ---
  const [groqKey, setGroqKey] = useState('');
  const [githubUser, setGithubUser] = useState('');

  // --- LOAD FROM LOCALSTORAGE ON MOUNT ---
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Keys
      setGroqKey(localStorage.getItem('walther_groq_key') || '');
      setGithubUser(localStorage.getItem('walther_github_user') || '');

      // Home data
      const savedHome = localStorage.getItem('walther_home_data');
      if (savedHome) {
        try {
          const parsed = JSON.parse(savedHome);
          if (parsed.heroTitle) setHeroTitle(parsed.heroTitle);
          if (parsed.heroHighlight) setHeroHighlight(parsed.heroHighlight);
          if (parsed.heroDesc) setHeroDesc(parsed.heroDesc);
          if (parsed.phone) setPhone(parsed.phone);
          if (parsed.location) setLocation(parsed.location);
        } catch (e) {
          console.error('Error parsing home data', e);
        }
      }

      // About & Awards
      const savedAbout = localStorage.getItem('walther_about_data');
      if (savedAbout) {
        try {
          const parsed = JSON.parse(savedAbout);
          if (parsed.bio1) setBio1(parsed.bio1);
          if (parsed.bio2) setBio2(parsed.bio2);
          if (parsed.awards) setAwards(parsed.awards);
        } catch (e) {
          console.error('Error parsing about data', e);
        }
      }

      // Blog data
      const savedBlog = localStorage.getItem('walther_blog_data');
      if (savedBlog) {
        try {
          setBlogPosts(JSON.parse(savedBlog));
        } catch (e) {
          console.error('Error parsing blog data', e);
        }
      }

      // Education data
      const savedEducation = localStorage.getItem('walther_education_data');
      if (savedEducation) {
        try {
          setCourses(JSON.parse(savedEducation));
        } catch (e) {
          console.error('Error parsing education data', e);
        }
      }
    }
  }, []);

  // --- SAVE ACTIONS ---
  const saveHomeData = () => {
    localStorage.setItem(
      'walther_home_data',
      JSON.stringify({ heroTitle, heroHighlight, heroDesc, phone, location })
    );
    alert('Página de Inicio guardada con éxito.');
  };

  const saveAboutData = () => {
    localStorage.setItem(
      'walther_about_data',
      JSON.stringify({ bio1, bio2, awards })
    );
    alert('Biografía y Reconocimientos guardados con éxito.');
  };

  const saveBlogData = () => {
    localStorage.setItem('walther_blog_data', JSON.stringify(blogPosts));
    alert('Columnas del Blog guardadas con éxito.');
  };

  const saveEducationData = () => {
    localStorage.setItem('walther_education_data', JSON.stringify(courses));
    alert('Recursos de Educación guardados con éxito.');
  };

  const saveKeysConfig = () => {
    localStorage.setItem('walther_groq_key', groqKey);
    localStorage.setItem('walther_github_user', githubUser);
    alert('Configuración de Claves y APIs guardada.');
  };

  // --- ITEM MANAGERS (Awards, Blog, Courses) ---
  // Awards
  const handleAddAward = () => {
    setAwards([...awards, { title: 'Nuevo Reconocimiento', entity: 'Entidad emisora', year: '2026' }]);
  };
  const handleUpdateAward = (index: number, field: string, val: string) => {
    const updated = [...awards];
    updated[index] = { ...updated[index], [field]: val };
    setAwards(updated);
  };
  const handleRemoveAward = (index: number) => {
    setAwards(awards.filter((_, i) => i !== index));
  };

  // Blog
  const handleAddBlogPost = () => {
    const newId = `columna-${Date.now()}`;
    setBlogPosts([
      ...blogPosts,
      {
        id: newId,
        title: 'Nueva columna de opinión',
        excerpt: 'Resumen o extracto corto de la columna que aparecerá en las tarjetas de previsualización.',
        category: 'Educación',
        date: 'Junio 2026',
        image: '/Portada-colunmnas-2.webp',
        readTime: '5 min',
      },
    ]);
  };
  const handleUpdateBlogPost = (index: number, field: string, val: string) => {
    const updated = [...blogPosts];
    updated[index] = { ...updated[index], [field]: val };
    setBlogPosts(updated);
  };
  const handleRemoveBlogPost = (index: number) => {
    setBlogPosts(blogPosts.filter((_, i) => i !== index));
  };

  // Courses
  const handleAddCourse = () => {
    const newId = `curso-${Date.now()}`;
    setCourses([
      ...courses,
      {
        id: newId,
        title: 'Nuevo Curso Académico',
        type: 'Ruta de Aprendizaje',
        description: 'Breve descripción del programa educativo y sus objetivos.',
        level: 'Básico',
        icon: '🎯',
        videoPreview: 'https://customer-54owv81v3950naxm.cloudflarestream.com/5f80fbc1401a35565576dfa1c7c1bb48/iframe',
        syllabus: [{ title: 'Módulo 1: Introducción', time: '10:00' }],
      },
    ]);
  };
  const handleUpdateCourse = (index: number, field: string, val: any) => {
    const updated = [...courses];
    updated[index] = { ...updated[index], [field]: val };
    setCourses(updated);
  };
  const handleRemoveCourse = (index: number) => {
    setCourses(courses.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            CMS Admin Panel — Walther Parrado
          </h1>
          <p className="text-slate-400 text-sm mt-2">
            Gestiona en tiempo real todo el contenido de la landing principal y las subpáginas de tu portal web.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
          {[
            { id: 'inicio', label: '🏠 Página de Inicio' },
            { id: 'sobremi', label: '👤 Sobre Mí' },
            { id: 'blog', label: '✍️ Blog (Columnas)' },
            { id: 'educacion', label: '🎯 Educación' },
            { id: 'config', label: '⚙️ Configuración' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10'
                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* --- TAB CONTENT AREA --- */}
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 md:p-8">
          {/* TAB 1: INICIO */}
          {activeTab === 'inicio' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-cyan-400 border-b border-slate-800 pb-2">Editar Página de Inicio</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Nombre Principal Hero</label>
                  <input
                    type="text"
                    value={heroTitle}
                    onChange={(e) => setHeroTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Apellido Resaltado Hero</label>
                  <input
                    type="text"
                    value={heroHighlight}
                    onChange={(e) => setHeroHighlight(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Descripción de Presentación (Hero)</label>
                <textarea
                  value={heroDesc}
                  onChange={(e) => setHeroDesc(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-800/40">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Teléfono de Contacto</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Dirección de Consultoría</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <button
                onClick={saveHomeData}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs md:text-sm transition-all cursor-pointer"
              >
                Guardar Página de Inicio
              </button>
            </div>
          )}

          {/* TAB 2: SOBRE MÍ */}
          {activeTab === 'sobremi' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-cyan-400 border-b border-slate-800 pb-2">Editar Sobre Mí (Biografía)</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Párrafo Biográfico 1</label>
                  <textarea
                    value={bio1}
                    onChange={(e) => setBio1(e.target.value)}
                    rows={3}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500 resize-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Párrafo Biográfico 2</label>
                  <textarea
                    value={bio2}
                    onChange={(e) => setBio2(e.target.value)}
                    rows={3}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500 resize-none"
                  />
                </div>
              </div>

              {/* Awards Management */}
              <div className="pt-6 border-t border-slate-800/80 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Lista de Reconocimientos</h3>
                  <button
                    onClick={handleAddAward}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded cursor-pointer"
                  >
                    + Añadir Premio
                  </button>
                </div>

                <div className="space-y-3">
                  {awards.map((award, idx) => (
                    <div key={idx} className="flex flex-col md:flex-row gap-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800/60 items-end">
                      <div className="flex-1 w-full">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Premio / Reconocimiento</label>
                        <input
                          type="text"
                          value={award.title}
                          onChange={(e) => handleUpdateAward(idx, 'title', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                        />
                      </div>
                      <div className="flex-1 w-full">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Entidad Emisora</label>
                        <input
                          type="text"
                          value={award.entity}
                          onChange={(e) => handleUpdateAward(idx, 'entity', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                        />
                      </div>
                      <div className="w-full md:w-[100px]">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Año</label>
                        <input
                          type="text"
                          value={award.year}
                          onChange={(e) => handleUpdateAward(idx, 'year', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none text-center"
                        />
                      </div>
                      <button
                        onClick={() => handleRemoveAward(idx)}
                        className="px-3 py-2 bg-red-600/10 hover:bg-red-600/25 border border-red-500/20 text-red-400 text-xs font-bold rounded cursor-pointer w-full md:w-auto text-center"
                      >
                        Borrar
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={saveAboutData}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs md:text-sm transition-all cursor-pointer"
              >
                Guardar Sobre Mí y Premios
              </button>
            </div>
          )}

          {/* TAB 3: BLOG */}
          {activeTab === 'blog' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <h2 className="text-xl font-bold text-cyan-400">Columnas de Opinión</h2>
                <button
                  onClick={handleAddBlogPost}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded cursor-pointer"
                >
                  + Nueva Columna
                </button>
              </div>

              <div className="space-y-4">
                {blogPosts.map((post, idx) => (
                  <div key={post.id} className="bg-slate-950/60 border border-slate-800/80 p-5 rounded-xl space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Título de la Columna</label>
                        <input
                          type="text"
                          value={post.title}
                          onChange={(e) => handleUpdateBlogPost(idx, 'title', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Categoría</label>
                        <input
                          type="text"
                          value={post.category}
                          onChange={(e) => handleUpdateBlogPost(idx, 'category', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Fecha de Publicación</label>
                        <input
                          type="text"
                          value={post.date}
                          onChange={(e) => handleUpdateBlogPost(idx, 'date', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Extracto / Resumen Corto</label>
                      <textarea
                        value={post.excerpt}
                        onChange={(e) => handleUpdateBlogPost(idx, 'excerpt', e.target.value)}
                        rows={2}
                        className="w-full bg-slate-900 border border-slate-800 rounded p-3 text-xs text-slate-200 focus:outline-none resize-none"
                      />
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <span className="text-[10px] text-slate-600 font-mono">ID: {post.id}</span>
                      <button
                        onClick={() => handleRemoveBlogPost(idx)}
                        className="px-3 py-1.5 bg-red-600/10 hover:bg-red-600/25 border border-red-500/20 text-red-400 text-xs font-bold rounded cursor-pointer"
                      >
                        Eliminar Columna
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={saveBlogData}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs md:text-sm transition-all cursor-pointer"
              >
                Guardar Todas las Columnas
              </button>
            </div>
          )}

          {/* TAB 4: EDUCACIÓN */}
          {activeTab === 'educacion' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <h2 className="text-xl font-bold text-cyan-400">Recursos y Cursos Académicos</h2>
                <button
                  onClick={handleAddCourse}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded cursor-pointer"
                >
                  + Nuevo Recurso
                </button>
              </div>

              <div className="space-y-4">
                {courses.map((course, idx) => (
                  <div key={course.id} className="bg-slate-950/60 border border-slate-800/80 p-5 rounded-xl space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Nombre del Programa</label>
                        <input
                          type="text"
                          value={course.title}
                          onChange={(e) => handleUpdateCourse(idx, 'title', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Tipo (Ruta o Cápsula)</label>
                        <input
                          type="text"
                          value={course.type}
                          onChange={(e) => handleUpdateCourse(idx, 'type', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Nivel</label>
                        <input
                          type="text"
                          value={course.level}
                          onChange={(e) => handleUpdateCourse(idx, 'level', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Icono (Emoji)</label>
                        <input
                          type="text"
                          value={course.icon}
                          onChange={(e) => handleUpdateCourse(idx, 'icon', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none text-center"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Enlace iframe Video (Cloudflare Stream/YouTube)</label>
                        <input
                          type="text"
                          value={course.videoPreview}
                          onChange={(e) => handleUpdateCourse(idx, 'videoPreview', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Descripción del Cuestionario</label>
                      <textarea
                        value={course.description}
                        onChange={(e) => handleUpdateCourse(idx, 'description', e.target.value)}
                        rows={2}
                        className="w-full bg-slate-900 border border-slate-800 rounded p-3 text-xs text-slate-200 focus:outline-none resize-none"
                      />
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <span className="text-[10px] text-slate-600 font-mono">ID: {course.id}</span>
                      <button
                        onClick={() => handleRemoveCourse(idx)}
                        className="px-3 py-1.5 bg-red-600/10 hover:bg-red-600/25 border border-red-500/20 text-red-400 text-xs font-bold rounded cursor-pointer"
                      >
                        Eliminar Recurso
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={saveEducationData}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs md:text-sm transition-all cursor-pointer"
              >
                Guardar Configuración de Educación
              </button>
            </div>
          )}

          {/* TAB 5: CONFIGURACIÓN */}
          {activeTab === 'config' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-cyan-400 border-b border-slate-800 pb-2">Claves de APIs y GitHub</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Usuario de GitHub (Para reescritor de forks)</label>
                  <input
                    type="text"
                    placeholder="Ej: jowhalth"
                    value={githubUser}
                    onChange={(e) => setGithubUser(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                  <span className="text-xs text-slate-500 mt-1 block">
                    Todos los enlaces a código fuente redirigirán al perfil ingresado aquí automáticamente.
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Groq API Key (IA Conversacional)</label>
                  <input
                    type="password"
                    placeholder="gsk_..."
                    value={groqKey}
                    onChange={(e) => setGroqKey(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-100 focus:outline-none focus:border-blue-500 font-mono"
                  />
                  <span className="text-xs text-slate-500 mt-1 block">
                    Permite habilitar el análisis de repositorios y chat conversacional de IA.
                  </span>
                </div>
              </div>

              <button
                onClick={saveKeysConfig}
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs md:text-sm transition-all cursor-pointer"
              >
                Guardar Claves de APIs
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
