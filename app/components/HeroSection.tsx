import { AlertTriangle, Users, Calendar, TrendingUp } from 'lucide-react';

const stats = [
  { icon: Users, value: '2.704', label: 'Casos notificados', color: 'text-sky-600' },
  { icon: Calendar, value: '2022', label: 'Año de análisis', color: 'text-emerald-600' },
  { icon: AlertTriangle, value: '35.9%', label: 'Con signos de alarma', color: 'text-amber-600' },
  { icon: TrendingUp, value: '75.4%', label: 'ROC-AUC del modelo IA', color: 'text-violet-600' },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-gradient-to-br from-sky-950 via-sky-800 to-teal-700 pt-16"
    >
      {/* decorative grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-white/90 text-sm font-medium">Proyecto de Salud Pública · ICESI / UVA</span>
        </div>

        {/* headline */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight max-w-4xl">
          Predicción Temprana de{' '}
          <span className="text-emerald-300">Signos de Alarma</span> en Dengue
        </h1>

        <p className="mt-6 text-lg md:text-xl text-sky-100 max-w-3xl leading-relaxed">
          Cada año el dengue desafía los sistemas de salud de Colombia. En Cali, 2022, se notificaron
          más de{' '}
          <strong className="text-white">2.700 casos</strong> — casi el{' '}
          <strong className="text-white">36 % presentó signos de alarma OMS</strong> que, detectados
          tarde, elevan hospitalizaciones, costos y mortalidad.
        </p>

        <p className="mt-4 text-base text-sky-200 max-w-2xl leading-relaxed">
          Este dashboard combina análisis epidemiológico (EDA) con modelos de Machine Learning
          entrenados sobre síntomas básicos y variables demográficas, para identificar qué pacientes
          necesitan atención prioritaria <em>antes</em> de que el cuadro se agrave.
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#eda"
            className="inline-flex items-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-bold px-6 py-3 rounded-xl transition-colors shadow-lg shadow-emerald-900/30"
          >
            Ver análisis epidemiológico
          </a>
          <a
            href="#ml"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Explorar modelo IA
          </a>
        </div>

        {/* stat cards */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ icon: Icon, value, label, color }) => (
            <div
              key={label}
              className="bg-white/10 backdrop-blur border border-white/15 rounded-2xl p-5 flex flex-col gap-3"
            >
              <Icon className={`w-6 h-6 ${color}`} />
              <p className="text-3xl font-extrabold text-white">{value}</p>
              <p className="text-sm text-sky-200 leading-snug">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* wave divider */}
      <div className="relative z-10 mt-auto">
        <svg viewBox="0 0 1440 80" className="w-full fill-slate-50" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
