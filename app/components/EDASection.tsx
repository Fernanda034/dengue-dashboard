'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
} from 'recharts';
import { BarChart2, Activity, Users2, Clock } from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

// ── Data ──────────────────────────────────────────────────────────────────
const symptomData = [
  { name: 'Fiebre', pct: 99.9, tipo: 'básico' },
  { name: 'Mialgias', pct: 80.6, tipo: 'básico' },
  { name: 'Cefalea', pct: 77.9, tipo: 'básico' },
  { name: 'Artralgia', pct: 62.0, tipo: 'básico' },
  { name: 'Dolor retro-ocular', pct: 32.9, tipo: 'básico' },
  { name: 'Erupción', pct: 23.6, tipo: 'básico' },
  { name: 'Dolor abdominal', pct: 19.9, tipo: 'alarma' },
  { name: 'Vómito', pct: 15.4, tipo: 'alarma' },
  { name: 'Diarrea', pct: 12.5, tipo: 'básico' },
  { name: 'Caída plaquetas', pct: 12.3, tipo: 'alarma' },
  { name: 'Somnolencia', pct: 2.1, tipo: 'alarma' },
  { name: 'Hem. mucosa', pct: 2.1, tipo: 'alarma' },
  { name: 'Hipotensión', pct: 1.6, tipo: 'alarma' },
  { name: 'Hepatomegalia', pct: 1.5, tipo: 'alarma' },
];

const classificationData = [
  { name: 'Sin signos de alarma', value: 1731, pct: '64.0%', color: '#38bdf8' },
  { name: 'Con signos de alarma', value: 971, pct: '35.9%', color: '#f97316' },
];

const estratoData = [
  { name: 'E1', n: 366 },
  { name: 'E2', n: 1043 },
  { name: 'E3', n: 754 },
  { name: 'E4', n: 199 },
  { name: 'E5', n: 82 },
  { name: 'E6', n: 28 },
];

const radarData = [
  { symptom: 'Fiebre', conAlarma: 99.9, sinAlarma: 99.9 },
  { symptom: 'Mialgias', conAlarma: 88.5, sinAlarma: 75.8 },
  { symptom: 'Cefalea', conAlarma: 83.2, sinAlarma: 74.5 },
  { symptom: 'Artralgia', conAlarma: 68.3, sinAlarma: 58.2 },
  { symptom: 'D. retro-oc.', conAlarma: 38.1, sinAlarma: 29.6 },
  { symptom: 'Erupción', conAlarma: 26.4, sinAlarma: 22.1 },
  { symptom: 'Diarrea', conAlarma: 16.8, sinAlarma: 10.3 },
];

const kpis = [
  { label: 'Edad mediana', value: '19 años', sub: 'IQR: 9–36', accent: 'border-l-sky-500' },
  { label: 'Demora diagnóstica', value: '3 días', sub: 'media: 3.7 días', accent: 'border-l-emerald-500' },
  { label: 'Hospitalizados', value: '33.8%', sub: '914 pacientes', accent: 'border-l-amber-500' },
  { label: 'Síntomas (mediana)', value: '4', sub: 'Con alarma: 5.7 · Sin: 3.8', accent: 'border-l-violet-500' },
];

// ── Custom Tooltip ─────────────────────────────────────────────────────────
function makeTooltip(unit = '') {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return function ChartTooltip(props: any) {
    const { active, payload, label } = props as {
      active?: boolean;
      payload?: Array<{ name?: string | number; value?: number | string; color?: string; fill?: string }>;
      label?: string | number;
    };
    if (!active || !payload?.length) return null;
    return (
      <div className="rounded-xl border border-slate-200 bg-white/95 backdrop-blur-sm px-3 py-2.5 shadow-xl text-sm min-w-[140px]">
        {label != null && <p className="font-semibold text-slate-700 mb-1">{String(label)}</p>}
        {payload.map((p, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: p.color ?? p.fill ?? '#38bdf8' }} />
            <span className="text-slate-500">{p.name != null ? String(p.name) : 'Valor'}:</span>
            <span className="font-bold text-slate-800">{p.value}{unit}</span>
          </div>
        ))}
      </div>
    );
  };
}
const SymptomTooltip = makeTooltip('%');
const DefaultTooltip = makeTooltip();
const PctTooltip = makeTooltip('%');

// ── Main ────────────────────────────────────────────────────────────────────
export default function EDASection() {
  return (
    <section id="eda" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* header */}
        <div className="mb-12 text-center">
          <Badge className="mb-3 bg-sky-100 text-sky-700 hover:bg-sky-100 border-0 px-3 py-1 text-xs uppercase tracking-widest">
            Análisis Exploratorio
          </Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2">
            El Dengue en Cali · 2022
          </h2>
          <p className="mt-3 text-slate-500 max-w-2xl mx-auto text-sm sm:text-base">
            2.704 casos confirmados. Distribución de síntomas, perfil socioeconómico y carga de
            signos de alarma OMS.
          </p>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {kpis.map((k) => (
            <Card key={k.label} className={`border-l-4 ${k.accent} rounded-xl shadow-sm`}>
              <CardContent className="pt-4 pb-4">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{k.label}</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-800 mt-1">{k.value}</p>
                <p className="text-xs text-slate-400 mt-1">{k.sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Symptom + Classification */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">

          {/* Symptom prevalence — spans 2 cols */}
          <Card className="lg:col-span-2 shadow-sm rounded-xl">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-sky-100 rounded-lg">
                  <BarChart2 className="w-4 h-4 text-sky-700" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold text-slate-800">
                    Prevalencia de síntomas
                  </CardTitle>
                  <CardDescription className="text-xs mt-0.5">
                    % de los 2.704 casos ·
                    <span className="inline-flex items-center gap-1 ml-1">
                      <span className="w-2 h-2 rounded-full bg-sky-400 inline-block" /> básico
                    </span>
                    <span className="inline-flex items-center gap-1 ml-2">
                      <span className="w-2 h-2 rounded-full bg-orange-400 inline-block" /> signo de alarma OMS
                    </span>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={340}>
                <BarChart
                  data={symptomData}
                  layout="vertical"
                  margin={{ top: 0, right: 40, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis
                    type="number"
                    domain={[0, 105]}
                    tickFormatter={(v) => `${v}%`}
                    tick={{ fontSize: 11, fill: '#94a3b8' }}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tick={{ fontSize: 11, fill: '#475569' }}
                    width={120}
                  />
                  <Tooltip content={<SymptomTooltip />} />
                  <Bar dataKey="pct" radius={[0, 6, 6, 0]} maxBarSize={18}>
                    {symptomData.map((entry, i) => (
                      <Cell key={i} fill={entry.tipo === 'básico' ? '#38bdf8' : '#f97316'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Classification donut */}
          <Card className="shadow-sm rounded-xl">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Activity className="w-4 h-4 text-orange-700" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold text-slate-800">Clasificación final</CardTitle>
                  <CardDescription className="text-xs">Distribución del target de predicción</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={classificationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={72}
                    paddingAngle={3}
                    dataKey="value"
                    nameKey="name"
                  >
                    {classificationData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const d = payload[0].payload as typeof classificationData[0];
                      return (
                        <div className="rounded-xl border border-slate-200 bg-white/95 backdrop-blur-sm px-3 py-2.5 shadow-xl text-sm">
                          <p className="font-semibold text-slate-700">{d.name}</p>
                          <p className="text-slate-800 font-bold">{d.value.toLocaleString('es-CO')} casos · {d.pct}</p>
                        </div>
                      );
                    }}
                  />
                  <Legend
                    formatter={(value: string) => (
                      <span className="text-xs text-slate-600">{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-2 mt-3">
                {classificationData.map((d) => (
                  <div key={d.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ background: d.color }} />
                      <span className="text-xs text-slate-600">{d.name}</span>
                    </div>
                    <span className="font-bold text-slate-800 text-sm">{d.pct}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Estrato + Radar */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="shadow-sm rounded-xl">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-violet-100 rounded-lg">
                  <Users2 className="w-4 h-4 text-violet-700" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold text-slate-800">Estrato socioeconómico</CardTitle>
                  <CardDescription className="text-xs">El dengue afecta principalmente estratos 2 y 3</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={210}>
                <BarChart data={estratoData} margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#475569' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <Tooltip content={<DefaultTooltip />} />
                  <Bar dataKey="n" name="Casos" fill="#818cf8" radius={[6, 6, 0, 0]} maxBarSize={50} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-sm rounded-xl">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-teal-100 rounded-lg">
                  <Clock className="w-4 h-4 text-teal-700" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold text-slate-800">Perfil de síntomas por grupo</CardTitle>
                  <CardDescription className="text-xs">
                    Comparativo Con vs Sin signos de alarma
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={210}>
                <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="symptom" tick={{ fontSize: 10, fill: '#475569' }} />
                  <Radar
                    name="Con alarma"
                    dataKey="conAlarma"
                    stroke="#f97316"
                    fill="#f97316"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                  <Radar
                    name="Sin alarma"
                    dataKey="sinAlarma"
                    stroke="#38bdf8"
                    fill="#38bdf8"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                  <Legend formatter={(v: string) => <span className="text-xs text-slate-600">{v}</span>} />
                  <Tooltip content={<PctTooltip />} />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
