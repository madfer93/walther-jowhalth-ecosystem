'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { label: 'Dashboard', href: '/admin' },
    { label: 'Walther CMS', href: '/admin/walther-cms' },
    { label: 'Educación', href: '/admin/education' },
    { label: 'Formularios', href: '/admin/forms' },
    { label: 'Citas Agendadas', href: '/admin/appointments' },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#0f172a] text-[#f8fafc] font-sans">
      {/* Mobile Top Header */}
      <header className="flex items-center justify-between px-6 h-16 bg-[#1e293b] border-b border-[#334155] md:hidden sticky top-0 z-40">
        <div>
          <h2 className="text-sm font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            ADMIN PANEL
          </h2>
          <p className="text-[10px] text-slate-400 font-medium">Walther-Jowhalth</p>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex flex-col justify-center items-center w-9 h-9 rounded-lg border border-slate-700 bg-slate-800/80 text-slate-300 hover:text-white transition-all focus:outline-none"
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`} />
          <span className={`block w-5 h-0.5 bg-current transition-all duration-300 my-0.5 ${isOpen ? 'opacity-0' : 'opacity-100'}`} />
          <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`} />
        </button>
      </header>

      {/* Backdrop for Mobile Sidebar */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      {/* Sidebar (Responsive Layout) */}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-[#1e293b] border-r border-[#334155] p-6 flex flex-col gap-8 z-50 transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:h-screen md:flex md:flex-shrink-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Brand Header */}
        <div className="hidden md:block">
          <h2 className="text-lg font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            Admin Panel
          </h2>
          <p className="text-xs text-slate-400 mt-0.5 font-medium">Walther-Jowhalth</p>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex flex-col gap-1.5 flex-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={handleLinkClick}
                className={`flex items-center px-4 py-3 rounded-lg text-sm transition-all border-l-4 ${
                  isActive
                    ? 'bg-blue-600/10 text-blue-400 border-blue-500 font-semibold'
                    : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          
          <Link
            href="/admin/voice"
            onClick={handleLinkClick}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-lg text-sm transition-all border-l-4 ${
              pathname === '/admin/voice'
                ? 'bg-blue-600/10 text-blue-400 border-blue-500 font-semibold'
                : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/>
            </svg>
            Estudio de Voz AI
          </Link>
        </nav>

        {/* Sidebar Footer brand logo link */}
        <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-[10px] text-slate-500">
          <span>v1.0.0</span>
          <Link href="/waltherparrado" className="hover:text-slate-300 transition-colors">Ver Portal</Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto w-full">
        {children}
      </main>
    </div>
  );
}
