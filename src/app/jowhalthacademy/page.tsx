import React from 'react';

export default function JowhalthAcademyHomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-indigo-950 text-white p-8">
      <div className="max-w-xl text-center space-y-6">
        <span className="px-3 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full text-xs font-semibold tracking-wider">
          Academia LMS & Embudo MPS
        </span>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight font-sans">
          Jowhalth Academy
        </h1>
        <p className="text-gray-400 text-sm leading-relaxed">
          Plataforma educativa profesional. Cursos prácticos, reproductor seguro anti-copia (Cloudflare Stream), pasarela de pagos integrada y emisión de facturación electrónica automática.
        </p>
        <div className="flex justify-center gap-4">
          <button className="px-6 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-pink-600/30">
            Explorar Cursos
          </button>
        </div>
      </div>
    </main>
  );
}
