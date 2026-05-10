'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, RadialBarChart, RadialBar, PolarAngleAxis,
} from 'recharts';
import {
  Trophy, ShieldAlert, Target, Brain, TrendingUp, Users, Hospital,
  AlertCircle, CheckCircle2, ArrowRight,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Progress, ProgressTrack, ProgressIndicator, ProgressLabel,
} from '@/components/ui/progress';

// ── Data ──────────────────────────────────────────────────────────────────
const modelResults = [
  { name: 'LightGBM', rocAuc: 0.754, f1: 0.608, precision: 0.649, recall: 0.572, winner: true },
  { name: 'XGBoost', rocAuc: 0.7536, f1: 0.582, precision: 0.624, recall: 0.546, winner: false },
  { name: 'Random Forest', rocAuc: 0.743, f1: 0.549, precision: 0.685, recall: 0.459, winner: false },
  { name: 'Decision Tree', rocAuc: 0.725, f1: 0.544, precision: 0.557, recall: 0.531, winner: false },
  { name: 'SVM', rocAuc: 0.716, f1: 0.544, precision: 0.779, recall: 0.418, winner: false },
  { name: 'Log. Regression', rocAuc: 0.706, f1: 0.544, precision: 0.779, recall: 0.418, winner: false },
];

const confusionData = [
  { label: 'Verdadero Negativo', value: 288, pct: 83, color: '#0ea5e9', desc: 'Sin alarma → predicho Sin alarma' },
  { label: 'Falso Positivo', value: 59, pct: 17, color: '#fbbf24', desc: 'Sin alarma → predicho Con alarma' },
  { label: 'Falso Negativo', value: 83, pct: 43, color: '#f97316', desc: 'Con alarma → NO detectado ⚠️' },
  { label: 'Verdadero Positivo', value: 111, pct: 57, color: '#10b981', desc: 'Con alarma → detectado correctamente ✓' },
];

const gaugeData = [{ name: 'AUC', value: 75.4, fill: '#10b981' }];

const winnerMetrics = [
  { label: 'ROC-AUC', value: 0.754, pct: 75.4, color: 'bg-emerald-500', desc: 'Capacidad discriminativa global' },
  { label: 'F1-Score', value: 0.608, pct: 60.8, color: 'bg-sky-500', desc: 'Balance precisión/recall (clase 1)' },
  { label: 'Precisión', value: 0.649, pct: 64.9, color: 'bg-violet-500', desc: 'Precisión de la clase positiva (con alarma)' },
  { label: 'Recall', value: 0.572, pct: 57.2, color: 'bg-amber-500', desc: 'Detección de casos con alarma' },
];

// ── Tooltip ────────────────────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ChartTooltip(props: any) {
  const { active, payload, label } = props as {
    active?: boolean;
    payload?: Array<{ name?: string | number; value?: number | string; fill?: string }>;
    label?: string | number;
  };
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 backdrop-blur-sm px-3 py-2.5 shadow-xl text-sm min-w-[160px]">
      {label != null && <p className="font-semibold text-slate-700 mb-1.5">{String(label)}</p>}
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ background: p.fill ?? '#10b981' }} />
          <span className="text-slate-500">{p.name != null ? String(p.name) : ''}:</span>
          <span className="font-bold text-slate-800">{Number(p.value).toFixed(3)}</span>
        </div>
      ))}
    </div>
  );
}

// ── Narrative card ─────────────────────────────────────────────────────────
function NarrativePoint({
  icon: Icon,
  color,
  title,
  children,
}: {
  icon: React.ElementType;
  color: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`rounded-2xl border p-5 flex gap-4 ${color}`}>
      <div className="shrink-0 mt-0.5">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="font-semibold text-sm mb-1">{title}</p>
        <p className="text-xs leading-relaxed opacity-90">{children}</p>
      </div>
    </div>
  );
}

// ── Main ────────────────────────────────────────────────────────────────────
export default function MLSection() {
  return (
    <section id="ml" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* header */}
        <div className="mb-12 text-center">
          <Badge className="mb-3 bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-0 px-3 py-1 text-xs uppercase tracking-widest">
            Machine Learning
          </Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2">
            Modelo de Predicción IA
          </h2>
          <p className="mt-3 text-slate-500 max-w-2xl mx-auto text-sm sm:text-base">
            6 modelos entrenados con validación cruzada estratificada (5-fold). El ganador detecta
            signos de alarma del dengue usando solo información clínica básica de la primera consulta.
          </p>
        </div>

        {/* ── Winner banner ── */}
        <div className="mb-8 bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-600 rounded-3xl p-7 md:p-8 text-white shadow-2xl shadow-emerald-900/25 overflow-hidden relative">
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />
          <div className="relative z-10 flex flex-col lg:flex-row items-start gap-8">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-3">
                <Trophy className="w-6 h-6 text-yellow-300 shrink-0" />
                <Badge className="bg-white/15 text-white hover:bg-white/20 border-0 text-xs tracking-widest uppercase">
                  Modelo ganador
                </Badge>
              </div>
              <h3 className="text-4xl md:text-5xl font-extrabold mb-3 tracking-tight">LightGBM</h3>
              <p className="text-emerald-100 text-sm leading-relaxed max-w-xl mb-5">
                Light Gradient Boosting Machine con{' '}
                <strong className="text-white">class_weight=balanced</strong>, 208 estimadores y
                147 hojas — optimizado para maximizar ROC-AUC en validación estratificada. Supera a
                XGBoost en F1 y Recall, las métricas más críticas para reducir falsos negativos en
                un sistema de triaje médico.
              </p>
              {/* metric chips */}
              <div className="flex flex-wrap gap-2.5">
                {[
                  { label: 'CV Best', value: '0.7305' },
                  { label: 'n_estimators', value: '208' },
                  { label: 'num_leaves', value: '147' },
                  { label: 'learning_rate', value: '0.026' },
                  { label: 'class_weight', value: 'balanced' },
                ].map((p) => (
                  <div
                    key={p.label}
                    className="bg-white/10 border border-white/20 rounded-xl px-3 py-1.5 text-xs"
                  >
                    <span className="text-emerald-200">{p.label}:</span>{' '}
                    <span className="font-bold">{p.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gauge + test metrics */}
            <div className="shrink-0 flex flex-col items-center">
              <div className="relative">
                <ResponsiveContainer width={160} height={120}>
                  <RadialBarChart
                    innerRadius={50}
                    outerRadius={72}
                    startAngle={180}
                    endAngle={0}
                    data={gaugeData}
                  >
                    <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                    <RadialBar dataKey="value" cornerRadius={8} background={{ fill: 'rgba(255,255,255,0.15)' }} />
                  </RadialBarChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-end pb-2 pointer-events-none">
                  <span className="text-3xl font-extrabold">75.4%</span>
                  <span className="text-xs text-emerald-200">ROC-AUC</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4 w-full">
                {[
                  { k: 'F1', v: '0.608' }, { k: 'Precisión', v: '0.649' },
                  { k: 'Recall', v: '57.2%' }, { k: 'Accuracy', v: '74.0%' },
                ].map((m) => (
                  <div key={m.k} className="bg-white/10 rounded-xl px-3 py-2.5 text-center">
                    <p className="text-base font-extrabold">{m.v}</p>
                    <p className="text-xs text-emerald-200">{m.k}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Metric progress bars (shadcn) ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {winnerMetrics.map((m) => (
            <Card key={m.label} className="shadow-sm rounded-xl">
              <CardContent className="pt-5 pb-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-700">{m.label}</p>
                    <p className="text-xs text-slate-400 mt-0.5 leading-tight">{m.desc}</p>
                  </div>
                  <span className="text-2xl font-extrabold text-slate-900">{m.value.toFixed(3)}</span>
                </div>
                <Progress value={m.pct} className="gap-1.5">
                  <ProgressLabel className="sr-only">{m.label}</ProgressLabel>
                  <ProgressTrack className="h-2 rounded-full bg-slate-100">
                    <ProgressIndicator className={`rounded-full ${m.color}`} />
                  </ProgressTrack>
                </Progress>
                <p className="text-xs text-slate-400 mt-1 text-right">{m.pct}%</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ── Comparison + Confusion ── */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">

          {/* Model comparison */}
          <Card className="shadow-sm rounded-xl">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-emerald-100 rounded-lg shrink-0">
                  <Trophy className="w-4 h-4 text-emerald-700" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold text-slate-800">Comparación de modelos</CardTitle>
                  <CardDescription className="text-xs">ROC-AUC, F1 y Recall en test set</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart
                  data={[...modelResults].reverse()}
                  layout="vertical"
                  margin={{ top: 0, right: 55, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis
                    type="number"
                    domain={[0.4, 0.8]}
                    tickFormatter={(v) => v.toFixed(2)}
                    tick={{ fontSize: 11, fill: '#94a3b8' }}
                  />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} width={100} />
                  <Tooltip content={(p) => <ChartTooltip {...p} />} />
                  <Bar dataKey="rocAuc" name="ROC-AUC" radius={[0, 4, 4, 0]} maxBarSize={10}>
                    {[...modelResults].reverse().map((entry, i) => (
                      <Cell key={i} fill={entry.winner ? '#10b981' : '#38bdf8'} />
                    ))}
                  </Bar>
                  <Bar dataKey="f1" name="F1" radius={[0, 4, 4, 0]} maxBarSize={10}>
                    {[...modelResults].reverse().map((entry, i) => (
                      <Cell key={i} fill={entry.winner ? '#6ee7b7' : '#bae6fd'} />
                    ))}
                  </Bar>
                  <Bar dataKey="recall" name="Recall" radius={[0, 4, 4, 0]} maxBarSize={10}>
                    {[...modelResults].reverse().map((entry, i) => (
                      <Cell key={i} fill={entry.winner ? '#fbbf24' : '#fde68a'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="flex items-center gap-4 mt-2 justify-center text-xs text-slate-500">
                {[
                  { color: '#10b981', label: 'ROC-AUC (ganador)' },
                  { color: '#38bdf8', label: 'ROC-AUC (otros)' },
                  { color: '#6ee7b7', label: 'F1' },
                  { color: '#fbbf24', label: 'Recall' },
                ].map((l) => (
                  <div key={l.label} className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: l.color }} />
                    {l.label}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Confusion matrix */}
          <Card className="shadow-sm rounded-xl">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-orange-100 rounded-lg shrink-0">
                  <ShieldAlert className="w-4 h-4 text-orange-700" />
                </div>
                <div>
                  <CardTitle className="text-base font-bold text-slate-800">Matriz de confusión — LightGBM</CardTitle>
                  <CardDescription className="text-xs">Test set: 541 casos (347 sin alarma · 194 con alarma)</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {confusionData.map((d) => (
                  <div
                    key={d.label}
                    className="rounded-xl border p-4"
                    style={{ borderColor: d.color + '50', background: d.color + '12' }}
                  >
                    <p className="text-2xl font-extrabold" style={{ color: d.color }}>{d.value}</p>
                    <div className="flex items-center justify-between mt-1 mb-2">
                      <p className="text-xs font-semibold text-slate-700 leading-tight">{d.label}</p>
                      <span className="text-xs font-bold" style={{ color: d.color }}>{d.pct}%</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-snug">{d.desc}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-start gap-2.5 bg-orange-50 border border-orange-200 rounded-xl p-3.5">
                <AlertCircle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <div className="text-xs text-orange-800 leading-relaxed">
                  <strong>83 falsos negativos</strong> — casos con alarma no detectados. El objetivo clínico
                  principal es reducir este número priorizando Recall sobre Precision en el triaje de primera línea.
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* ── Classification report per class ── */}
        <Card className="shadow-sm rounded-xl mb-8">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-sky-100 rounded-lg shrink-0">
                <Target className="w-4 h-4 text-sky-700" />
              </div>
              <div>
                <CardTitle className="text-base font-bold text-slate-800">Reporte por clase — test set</CardTitle>
                <CardDescription className="text-xs">Precision, Recall y F1 desglosados por clase de predicción</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  label: 'Sin signos de alarma', badge: 'Clase 0', color: '#38bdf8',
                  metrics: [
                    { k: 'Precision', v: 0.78, pct: 78 },
                    { k: 'Recall', v: 0.83, pct: 83 },
                    { k: 'F1-Score', v: 0.80, pct: 80 },
                  ],
                  support: 347,
                  barColor: 'bg-sky-500',
                },
                {
                  label: 'Con signos de alarma', badge: 'Clase 1', color: '#f97316',
                  metrics: [
                    { k: 'Precision', v: 0.65, pct: 65 },
                    { k: 'Recall', v: 0.57, pct: 57 },
                    { k: 'F1-Score', v: 0.61, pct: 61 },
                  ],
                  support: 194,
                  barColor: 'bg-orange-500',
                },
              ].map((cls) => (
                <div
                  key={cls.label}
                  className="rounded-2xl border bg-slate-50 p-5"
                  style={{ borderColor: cls.color + '40' }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="font-bold text-slate-800 text-sm">{cls.label}</p>
                      <p className="text-xs text-slate-500 mt-0.5">Support: {cls.support} casos</p>
                    </div>
                    <Badge
                      className="border-0 text-xs font-bold"
                      style={{ background: cls.color + '20', color: cls.color }}
                    >
                      {cls.badge}
                    </Badge>
                  </div>
                  <div className="flex flex-col gap-3">
                    {cls.metrics.map((m) => (
                      <Progress key={m.k} value={m.pct} className="gap-1">
                        <ProgressLabel className="text-xs text-slate-600 font-medium">{m.k}</ProgressLabel>
                        <span className="ml-auto text-xs font-bold text-slate-800 tabular-nums">{m.v.toFixed(2)}</span>
                        <ProgressTrack className="h-2 rounded-full bg-slate-200">
                          <ProgressIndicator className={`rounded-full ${cls.barColor}`} />
                        </ProgressTrack>
                      </Progress>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 bg-slate-100 rounded-xl px-4 py-3">
              <CheckCircle2 className="w-4 h-4 text-slate-500 shrink-0" />
              <p className="text-xs text-slate-600">
                <strong>Accuracy global: 74.0%</strong> · Macro F1: 0.70 · Weighted F1: 0.73
              </p>
            </div>
          </CardContent>
        </Card>

        {/* ── Narrative: ¿Por qué este modelo importa? ── */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-slate-200" />
            <h3 className="text-xl font-extrabold text-slate-900 text-center px-2 shrink-0">
              ¿Por qué este modelo importa?
            </h3>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {/* Story block */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-7 md:p-10 text-white mb-6 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 bg-emerald-500/20 border border-emerald-500/30 rounded-xl">
                  <Hospital className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="font-bold text-lg text-white leading-tight">La Secretaría de Salud de Cali · Desafío real</p>
                  <p className="text-slate-400 text-sm">Temporada de dengue · Recursos limitados · Decisiones en tiempo real</p>
                </div>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-5 max-w-3xl">
                En una temporada de dengue, Cali puede registrar cientos de consultas diarias. Los equipos de triaje
                deben decidir en minutos si un paciente requiere hospitalización inmediata, observación o puede ser
                manejado de forma ambulatoria. Sin apoyo algorítmico, esa decisión depende únicamente de la
                experiencia clínica del médico de turno.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 mb-6">
                {[
                  {
                    icon: Users,
                    color: 'bg-sky-500/15 border-sky-500/30',
                    iconColor: 'text-sky-400',
                    value: '2.704',
                    label: 'consultas / año en Cali (2022)',
                  },
                  {
                    icon: AlertCircle,
                    color: 'bg-orange-500/15 border-orange-500/30',
                    iconColor: 'text-orange-400',
                    value: '971',
                    label: 'casos con signos de alarma reales',
                  },
                  {
                    icon: TrendingUp,
                    color: 'bg-emerald-500/15 border-emerald-500/30',
                    iconColor: 'text-emerald-400',
                    value: '~555',
                    label: 'de esos casos, detectables con el modelo',
                  },
                ].map((s) => (
                  <div key={s.label} className={`rounded-2xl border ${s.color} p-4`}>
                    <s.icon className={`w-5 h-5 ${s.iconColor} mb-2`} />
                    <p className={`text-2xl font-extrabold ${s.iconColor}`}>{s.value}</p>
                    <p className="text-xs text-slate-400 mt-1 leading-snug">{s.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-3 text-sm">
                <ArrowRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-slate-300 leading-relaxed">
                  El modelo actúa como una <strong className="text-white">primera línea de alerta</strong>: al inicio
                  de la consulta, con solo la ficha de síntomas básicos, genera una <em>probabilidad de alarma</em>.
                  El médico no reemplaza su criterio — recibe una señal adicional que prioriza qué pacientes
                  requieren atención urgente o laboratorio completo (hemograma).
                </p>
              </div>
            </div>
          </div>

          {/* 4 narrative cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            <NarrativePoint
              icon={ShieldAlert}
              color="bg-orange-50 border border-orange-200 text-orange-800"
              title="Reducir falsos negativos salva vidas"
            >
              Un falso negativo — dejar ir a casa a un paciente con signos de alarma — puede derivar en
              choque hipovolémico o daño orgánico. El modelo identifica el 57% de estos casos con solo
              síntomas básicos, sin esperar resultados de laboratorio que toman horas.
            </NarrativePoint>

            <NarrativePoint
              icon={Target}
              color="bg-sky-50 border border-sky-200 text-sky-800"
              title="Precisión del 65%: racionar camas sin riesgo"
            >
              Por cada 3 pacientes señalados como posibles alarmas, ~2 realmente lo son. Eso es más
              eficiente que hospitalizar a todos los febriles, que saturaba urgencias y encarecía la
              atención. La Secretaría puede segmentar entre observación y hospitalización formal.
            </NarrativePoint>

            <NarrativePoint
              icon={Brain}
              color="bg-violet-50 border border-violet-200 text-violet-800"
              title="ROC-AUC 0.754 con zero laboratorio"
            >
              El modelo no requiere hemograma ni plaquetas — solo información capturada en el ingreso.
              Eso lo hace aplicable en puestos de salud sin laboratorio en comunas periféricas de Cali
              (E1-E2), donde la brecha diagnóstica es mayor y los recursos, menores.
            </NarrativePoint>

            <NarrativePoint
              icon={TrendingUp}
              color="bg-emerald-50 border border-emerald-200 text-emerald-800"
              title="Techo claro · Hoja de ruta para mejorarlo"
            >
              El rendimiento actual (~0.75 AUC) es el techo de los síntomas básicos. Para la próxima
              temporada, integrar hematocrito o recuento plaquetario en la primera hora permitiría
              superar 0.85 AUC — un objetivo realizable con el sistema SIVIGILA ya operando.
            </NarrativePoint>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Features grid */}
        <Card className="shadow-sm rounded-xl">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-violet-100 rounded-lg shrink-0">
                <Brain className="w-4 h-4 text-violet-700" />
              </div>
              <div>
                <CardTitle className="text-base font-bold text-slate-800">Features del modelo (15 variables)</CardTitle>
                <CardDescription className="text-xs">
                  Ninguna es un signo de alarma OMS — excluidas para evitar data leakage y garantizar
                  aplicabilidad en triaje real
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'fiebre', group: 'síntoma' },
                { label: 'cefalea', group: 'síntoma' },
                { label: 'dolor retro-ocular', group: 'síntoma' },
                { label: 'mialgias', group: 'síntoma' },
                { label: 'artralgia', group: 'síntoma' },
                { label: 'erupción', group: 'síntoma' },
                { label: 'diarrea', group: 'síntoma' },
                { label: 'edad', group: 'demo' },
                { label: 'demora_dias', group: 'demo' },
                { label: 'n_sintomas', group: 'demo' },
                { label: 'estrato_num', group: 'demo' },
                { label: 'sexo_bin', group: 'demo' },
                { label: 'afrodescendiente', group: 'demo' },
                { label: 'seg_Otro', group: 'demo' },
                { label: 'seg_Subsidiado', group: 'demo' },
              ].map(({ label, group }) => (
                <Badge
                  key={label}
                  variant="outline"
                  className={`text-xs font-medium border ${
                    group === 'síntoma'
                      ? 'border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100'
                      : 'border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100'
                  }`}
                >
                  {label}
                </Badge>
              ))}
            </div>
            <div className="flex gap-5 mt-4">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="w-3 h-3 rounded-full bg-sky-300 shrink-0" /> Síntomas básicos
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="w-3 h-3 rounded-full bg-violet-300 shrink-0" /> Demográficas / Socioeconómicas
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </section>
  );
}
