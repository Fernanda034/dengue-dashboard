'use client';
import { Activity } from 'lucide-react';

const links = [
  { href: '#hero', label: 'Inicio' },
  { href: '#eda', label: 'Epidemiología' },
  { href: '#ml', label: 'Modelo IA' },
];

export default function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#hero" className="flex items-center gap-2 text-sky-700 font-bold text-lg">
          <Activity className="w-5 h-5" />
          DengueAI
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-600 hover:text-sky-700 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
        <span className="text-xs text-slate-400 hidden md:block">Cali, Colombia · 2022</span>
      </div>
    </nav>
  );
}
