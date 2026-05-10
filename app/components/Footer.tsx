import { Activity } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-white font-bold">
          <Activity className="w-5 h-5 text-emerald-400" />
          DengueAI
        </div>
        <p className="text-sm text-center">
          Dataset: Secretaría de Salud de Cali · 2022 · 2.704 casos notificados
        </p>
        <p className="text-xs">
          Modelo: LightGBM · ROC-AUC 0.754 · Validación cruzada 5-fold
        </p>
      </div>
    </footer>
  );
}
