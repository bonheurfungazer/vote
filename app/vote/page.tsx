'use client';

import Link from 'next/link';
import { ChevronLeft, CheckCircle2, TrendingDown, Info } from 'lucide-react';
import { useState } from 'react';

export default function VotePage() {
  const [intensity, setIntensity] = useState(8);

  return (
    <div className="max-w-md mx-auto p-4 flex flex-col gap-6">
      {/* Header */}
      <header className="flex items-center py-2 relative">
        <Link href="/" className="absolute left-0 text-slate-300 hover:text-white p-1">
          <ChevronLeft size={24} />
        </Link>
        <span className="font-semibold text-lg tracking-tight w-full text-center">Vote & Comparatif</span>
      </header>

      {/* Title Section */}
      <div className="text-center mt-2">
        <h1 className="text-3xl font-bold tracking-tight mb-3">Votez le prochain LLM</h1>
        <p className="text-slate-400 text-sm px-4">
          Aidez-nous à choisir le prochain modèle à intégrer à notre API unifiée à -80%.
        </p>
      </div>

      {/* Form Card */}
      <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-6 flex flex-col gap-6">
        {/* Country Select */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Pays de résidence</label>
          <div className="relative">
            <select className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 appearance-none text-white focus:outline-none focus:border-blue-500 transition-colors">
              <option>🇫🇷 France</option>
              <option>🇺🇸 États-Unis</option>
              <option>🇨🇦 Canada</option>
              <option>🇧🇪 Belgique</option>
              <option>🇨🇭 Suisse</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
        </div>

        {/* Model Select */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Modèle souhaité</label>
          <div className="relative">
            <select className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 pl-12 appearance-none text-white focus:outline-none focus:border-blue-500 transition-colors">
              <option>Claude 3.5 Sonnet</option>
              <option>GPT-4o</option>
              <option>Gemini 1.5 Pro</option>
              <option>Llama 3 70B</option>
            </select>
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-orange-400 font-serif font-bold text-lg">
              A\
            </div>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
        </div>

        {/* Intensity Slider */}
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Intensité d&apos;utilisation prévue</label>
            <span className="text-emerald-400 font-bold text-sm bg-emerald-500/10 px-2 py-0.5 rounded-md">{intensity}/10</span>
          </div>
          <div className="relative h-2 bg-slate-800 rounded-full">
            <div 
              className="absolute top-0 left-0 h-full bg-emerald-400 rounded-full glow-green"
              style={{ width: `${(intensity / 10) * 100}%` }}
            ></div>
            <input 
              type="range" 
              min="1" 
              max="10" 
              value={intensity}
              onChange={(e) => setIntensity(parseInt(e.target.value))}
              className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full shadow-lg pointer-events-none border-2 border-emerald-400"
              style={{ left: `calc(${(intensity / 10) * 100}% - 10px)` }}
            ></div>
          </div>
        </div>

        {/* Use Case */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Cas d&apos;usage (Optionnel)</label>
          <textarea 
            className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none h-24"
            placeholder="Ex: Développement d'applications mobiles, automatisation de mails..."
          ></textarea>
        </div>

        {/* Notification */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Me prévenir du lancement</label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 font-bold">
              @
            </div>
            <input 
              type="text" 
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 pl-10 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Email ou n° WhatsApp"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button className="w-full py-4 rounded-2xl bg-blue-500 hover:bg-blue-600 text-white font-semibold text-lg transition-all glow-blue flex items-center justify-center gap-2 mt-2">
          Soumettre mon vote
          <CheckCircle2 size={20} className="fill-white text-blue-500" />
        </button>
      </div>

      {/* Comparison Section */}
      <div className="mt-4 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold leading-tight w-1/2">Comparatif des prix API</h2>
          <div className="bg-emerald-400 text-emerald-950 font-bold text-xs px-3 py-1.5 rounded-full glow-green">
            JUSQU&apos;À<br/>-80%
          </div>
        </div>

        {/* GPT-4o Card */}
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-800/60">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <div className="w-6 h-6 border-2 border-emerald-400 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
            </div>
          </div>
          <div className="flex flex-col flex-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg">GPT-4o</span>
              <span className="text-[9px] font-bold bg-white text-black px-1.5 py-0.5 rounded uppercase">Fast</span>
            </div>
            <span className="text-xs text-slate-400">Pour 1M tokens (moyenne)</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-slate-500 line-through">Prix officiel : $15.00</span>
            <div className="flex items-center gap-1">
              <span className="text-2xl font-bold text-blue-400">$3.00</span>
              <TrendingDown size={14} className="text-emerald-400" />
            </div>
          </div>
        </div>

        {/* Claude 3.5 Sonnet Card */}
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-800/60">
          <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center shrink-0">
            <span className="text-2xl font-bold text-orange-400 font-serif">A\</span>
          </div>
          <div className="flex flex-col flex-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg leading-tight">Claude 3.5<br/>Sonnet</span>
              <span className="text-[9px] font-bold bg-orange-500 text-white px-1.5 py-0.5 rounded uppercase">New</span>
            </div>
            <span className="text-xs text-slate-400 mt-0.5">Pour 1M tokens (moyenne)</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-slate-500 line-through">Prix officiel : $9.00</span>
            <div className="flex items-center gap-1">
              <span className="text-2xl font-bold text-blue-400">$1.80</span>
              <TrendingDown size={14} className="text-emerald-400" />
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-2 p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50 text-sm text-slate-300 leading-relaxed text-center">
          La facturation sera de tel sorte que pour <span className="text-blue-400 font-semibold">1 800 XAF</span> on bénéficie de <span className="text-blue-400 font-semibold">10$</span> d&apos;API pour n&apos;importe quel modèle et pour <span className="text-blue-400 font-semibold">14 000 XAF</span> on bénéficie de <span className="text-blue-400 font-semibold">100$</span>.
        </div>
      </div>
    </div>
  );
}