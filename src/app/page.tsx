import React from 'react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-900 text-white p-8">
      <div className="max-w-2xl text-center space-y-8">
        <div className="space-y-3">
          <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded-full text-xs font-semibold tracking-wider">
            Ecosistema Digital - Entorno Local
          </span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">
            Ecosistema Walther Parrado & Jowhalth
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed max-w-lg mx-auto">
            Este proyecto está configurado para responder dinámicamente según el dominio que lo solicite. En local, simula el direccionamiento añadiendo las siguientes líneas a tu archivo de hosts (`C:\Windows\System32\drivers\etc\hosts`):
          </p>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl text-left font-mono text-xs text-indigo-300 max-w-md mx-auto border border-white/5 space-y-1">
          <p>127.0.0.1  local.waltherparrado.com</p>
          <p>127.0.0.1  local.jowhalthacademy.com</p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <div className="flex flex-col gap-2">
            <a
              href="http://local.waltherparrado.com:3000"
              className="px-6 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-all border border-white/5 flex flex-col items-center gap-1 shadow-lg"
            >
              <span>Sitio Personal (Hosts)</span>
              <span className="text-[9px] text-gray-500 font-normal">local.waltherparrado.com</span>
            </a>
            <a
              href="/waltherparrado"
              className="text-xs text-indigo-400 hover:text-indigo-300 underline font-semibold transition-all"
            >
              👁️ Previsualizar Directo (Sin Hosts)
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <a
              href="http://local.jowhalthacademy.com:3000"
              className="px-6 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 shadow-lg shadow-indigo-600/20"
            >
              <span>Academia LMS (Hosts)</span>
              <span className="text-[9px] text-indigo-200 font-normal">local.jowhalthacademy.com</span>
            </a>
            <a
              href="/jowhalthacademy"
              className="text-xs text-emerald-400 hover:text-emerald-300 underline font-semibold transition-all"
            >
              👁️ Previsualizar Directo (Sin Hosts)
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}


