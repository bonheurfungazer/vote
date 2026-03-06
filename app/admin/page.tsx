'use client';

import { Shield, Activity, Users, Globe, ChevronRight, BarChart3, PieChart } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '0', real: 400, generated: 240 },
  { name: '1', real: 800, generated: 300 },
  { name: '2', real: 1200, generated: 500 },
  { name: '3', real: 1600, generated: 700 },
  { name: '4', real: 2100, generated: 900 },
  { name: '5', real: 2600, generated: 1100 },
  { name: 'Auj', real: 3000, generated: 1400 },
];

export default function AdminPage() {
  return (
    <div className="max-w-md mx-auto p-4 flex flex-col gap-4">
      {/* Header */}
      <header className="flex justify-between items-center py-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center border border-red-500/30">
            <Shield size={16} className="text-red-400" />
          </div>
          <span className="font-bold tracking-widest text-sm">ADMIN CONSOLE</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-widest uppercase">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
          SYS_ONLINE
        </div>
      </header>

      {/* Total Votes Card */}
      <div className="relative rounded-3xl bg-slate-900/60 border border-slate-800 p-6 flex flex-col items-center text-center overflow-hidden">
        {/* Background grid effect */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:20px_20px] opacity-30"></div>
        
        <div className="relative z-10 flex flex-col items-center gap-2 w-full">
          <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold tracking-widest uppercase">
            <BarChart3 size={12} />
            Total Votes
          </div>
          <div className="text-6xl font-black tracking-tighter text-emerald-400 text-glow-green">
            14,285
          </div>
          <div className="flex items-center gap-1 text-emerald-400 text-xs font-semibold mt-1">
            <TrendingUpIcon size={14} />
            +12% vs last 24h
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Conv Rate */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold tracking-widest uppercase">
            <PieChart size={12} />
            Taux Conv.
          </div>
          <div className="text-3xl font-bold">8.4%</div>
          <div className="text-xs text-slate-500">Visites: 170k</div>
        </div>

        {/* Active Users */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold tracking-widest uppercase">
            <Users size={12} />
            Usagers Actifs
          </div>
          <div className="text-3xl font-bold text-blue-400">3,402</div>
          <div className="text-xs text-slate-500">En temps réel</div>
        </div>
      </div>

      {/* Chart Card */}
      <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-6 flex flex-col gap-6">
        <div className="flex items-center gap-2 text-slate-300 text-xs font-bold tracking-widest uppercase">
          <BarChart3 size={14} className="text-blue-400" />
          Analyse des votes
        </div>
        
        <div className="h-48 w-full -ml-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorReal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorGen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
              <XAxis dataKey="name" stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#4b5563" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111827', borderColor: '#1f2937', borderRadius: '8px' }}
                itemStyle={{ fontSize: '12px' }}
                labelStyle={{ display: 'none' }}
              />
              <Area type="monotone" dataKey="real" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorReal)" />
              <Area type="monotone" dataKey="generated" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorGen)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flex justify-center gap-6 text-xs font-medium">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 glow-green"></div>
            <span>Réels (68%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500 glow-blue"></div>
            <span>Générés (32%)</span>
          </div>
        </div>
      </div>

      {/* Country Distribution */}
      <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-6 flex flex-col gap-5">
        <div className="flex items-center gap-2 text-slate-300 text-xs font-bold tracking-widest uppercase">
          <Globe size={14} className="text-emerald-400" />
          Répartition par pays
        </div>

        <div className="flex flex-col gap-4">
          <CountryRow flag="🇫🇷" name="France" votes="4 210" percentage={80} />
          <CountryRow flag="🇺🇸" name="États-Unis" votes="3 105" percentage={60} />
          <CountryRow flag="🇯🇵" name="Japon" votes="1 840" percentage={35} />
          <CountryRow flag="🇩🇪" name="Allemagne" votes="1 200" percentage={25} />
        </div>
      </div>

      {/* Live Votes */}
      <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-6 flex flex-col gap-5 mb-6">
        <div className="flex items-center gap-2 text-slate-300 text-xs font-bold tracking-widest uppercase">
          <Activity size={14} className="text-slate-400" />
          Derniers votes (Live)
        </div>

        <div className="flex flex-col gap-4">
          <LiveVoteRow 
            flag="🇫🇷" 
            user="usr_8f92a" 
            type="RÉEL" 
            time="-12s" 
            vote="Claude 3 Opus" 
            votePrefix="A\"
            color="emerald"
          />
          <LiveVoteRow 
            flag="🇺🇸" 
            user="bot_mk7" 
            type="GÉNÉRÉ" 
            time="-45s" 
            vote="API GraphQL" 
            votePrefix="⚙️"
            color="blue"
          />
          <LiveVoteRow 
            flag="🇯🇵" 
            user="usr_2c41d" 
            type="RÉEL" 
            time="-2m" 
            vote="Intégration Notion" 
            votePrefix="N"
            color="emerald"
          />
        </div>
      </div>
    </div>
  );
}

function TrendingUpIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
      <polyline points="16 7 22 7 22 13"></polyline>
    </svg>
  );
}

function CountryRow({ flag, name, votes, percentage }: { flag: string, name: string, votes: string, percentage: number }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center text-sm">
        <div className="flex items-center gap-2">
          <span>{flag}</span>
          <span className="font-medium">{name}</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-400 text-xs">
          <Globe size={12} />
          {votes} votes
        </div>
      </div>
      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
        <div className="h-full bg-emerald-400 glow-green rounded-full" style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}

function LiveVoteRow({ flag, user, type, time, vote, votePrefix, color }: { flag: string, user: string, type: string, time: string, vote: string, votePrefix: string, color: 'emerald' | 'blue' }) {
  const isReal = type === 'RÉEL';
  const badgeColor = isReal ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20';
  const barColor = isReal ? 'bg-emerald-400 glow-green' : 'bg-blue-500 glow-blue';

  return (
    <div className="flex flex-col gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/30">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span>{flag}</span>
          <span className="font-bold text-sm">{user}</span>
          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${badgeColor}`}>
            {type}
          </span>
        </div>
        <span className="text-xs text-slate-500 font-mono">{time}</span>
      </div>
      
      <div className="flex items-center gap-2 text-sm text-slate-300 ml-1">
        <ChevronRight size={14} className="text-slate-500" />
        <span>Vote pour:</span>
        <span className={`font-serif font-bold ${isReal ? 'text-orange-400' : 'text-slate-300'}`}>{votePrefix}</span>
        <span className="font-medium">{vote}</span>
      </div>

      <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden mt-1">
        <div className={`h-full rounded-full ${barColor}`} style={{ width: isReal ? '70%' : '100%' }}></div>
      </div>
    </div>
  );
}