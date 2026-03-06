import Link from 'next/link';
import { ChevronLeft, ChevronRight, Zap, Activity, Terminal, Server } from 'lucide-react';

export default function Home() {
  return (
    <div className="max-w-md mx-auto p-4 flex flex-col gap-6">
      {/* Header */}
      <header className="flex justify-between items-center py-2">
        <div className="flex items-center gap-2 text-slate-300">
          <div className="flex items-center bg-slate-800/50 rounded-md px-1 py-1">
            <ChevronLeft size={16} />
            <ChevronRight size={16} />
          </div>
          <span className="font-semibold text-lg tracking-tight">L&apos;API Unifiée</span>
        </div>
        <button className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
          Connexion
        </button>
      </header>

      {/* Main Hero Card */}
      <div className="relative rounded-3xl bg-slate-900/40 border border-slate-800 p-6 flex flex-col items-center text-center overflow-hidden">
        {/* Background grid effect */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        
        <div className="relative z-10 flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-widest uppercase">
            <Zap size={12} className="fill-emerald-400" />
            Latence record : &lt; 50ms
          </div>

          <h1 className="text-[28px] font-bold leading-[1.15] tracking-tight mt-2">
            Accédez aux derniers modèles Claude, Gemini et ChatGPT <span className="text-blue-400">via API</span> à <span className="text-blue-400">-80%</span> du prix officiel
          </h1>

          <Link href="/vote" className="w-full mt-2">
            <button className="w-full py-4 rounded-2xl bg-blue-500 hover:bg-blue-600 text-white font-semibold text-lg transition-all glow-blue">
              Commencer gratuitement
            </button>
          </Link>

          {/* Logos */}
          <div className="flex justify-center gap-6 mt-4">
            <div className="w-14 h-14 rounded-2xl border border-blue-500/30 bg-blue-500/10 flex items-center justify-center glow-blue">
              <span className="text-2xl font-bold text-blue-400 font-serif">A\</span>
            </div>
            <div className="w-14 h-14 rounded-2xl border border-red-500/30 bg-red-500/10 flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.3)]">
              <span className="text-2xl font-bold text-red-400">G</span>
            </div>
            <div className="w-14 h-14 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center glow-green">
              <div className="w-6 h-6 border-2 border-emerald-400 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Votes Count */}
      <div className="flex flex-col items-center justify-center py-6">
        <span className="text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase mb-2">Votes enregistrés</span>
        <div className="text-6xl font-black tracking-tighter">
          12 458
        </div>
        <div className="w-12 h-1 bg-blue-500 rounded-full mt-4 glow-blue"></div>
      </div>

      {/* Recent Activities */}
      <div className="flex flex-col gap-4 mt-2">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold">Dernières activités</h2>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-widest uppercase">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
            En direct
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {/* Activity Item 1 */}
          <div className="flex gap-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-800/60">
            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">
              <Terminal size={18} className="text-blue-400" />
            </div>
            <div className="flex flex-col flex-1">
              <div className="flex justify-between items-start">
                <span className="font-semibold text-sm">Nouveau modèle ajouté</span>
                <span className="text-[10px] text-slate-500">À l&apos;instant</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Claude 3.5 Sonnet est maintenant disponible via l&apos;API standard.
              </p>
            </div>
          </div>

          {/* Activity Item 2 */}
          <div className="flex gap-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-800/60">
            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">
              <Activity size={18} className="text-emerald-400" />
            </div>
            <div className="flex flex-col flex-1">
              <div className="flex justify-between items-start">
                <span className="font-semibold text-sm">Mise à jour réseau</span>
                <span className="text-[10px] text-slate-500">Il y a 12 min</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Latence globale réduite de 15% sur le cluster européen.
              </p>
            </div>
          </div>

          {/* Activity Item 3 */}
          <div className="flex gap-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-800/60">
            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">
              <Server size={18} className="text-purple-400" />
            </div>
            <div className="flex flex-col flex-1">
              <div className="flex justify-between items-start">
                <span className="font-semibold text-sm">Nouveau endpoint</span>
                <span className="text-[10px] text-slate-500">Il y a 1h</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Support natif pour les embeddings text-embedding-3-large.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}