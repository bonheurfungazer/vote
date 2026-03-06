import Link from 'next/link';
import { Home, BarChart2, Settings } from 'lucide-react';

export function Navigation() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0a0f16]/80 backdrop-blur-md border-t border-slate-800 p-4">
      <div className="max-w-md mx-auto flex justify-around items-center">
        <Link href="/" className="flex flex-col items-center text-slate-400 hover:text-blue-500 transition-colors">
          <Home size={24} />
          <span className="text-[10px] mt-1 font-medium uppercase tracking-wider">Accueil</span>
        </Link>
        <Link href="/vote" className="flex flex-col items-center text-slate-400 hover:text-green-500 transition-colors">
          <BarChart2 size={24} />
          <span className="text-[10px] mt-1 font-medium uppercase tracking-wider">Voter</span>
        </Link>
        <Link href="/admin" className="flex flex-col items-center text-slate-400 hover:text-red-500 transition-colors">
          <Settings size={24} />
          <span className="text-[10px] mt-1 font-medium uppercase tracking-wider">Admin</span>
        </Link>
      </div>
    </div>
  );
}