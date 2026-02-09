import { Plus } from 'lucide-react';

interface BtnProps {
  onClick: () => void;
  isMobileTop?: boolean;
}

export default function Btn({ onClick, isMobileTop = false }: BtnProps) {
  if (isMobileTop) {
    return (
      <button 
        onClick={onClick}
        className="w-full bg-brand-blue hover:bg-blue-600 text-white px-4 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 cursor-pointer"
      >
        <Plus size={18} />
        <span className="uppercase tracking-wider text-xs">Novo Cliente</span>
      </button>
    );
  }

  return (
    <button 
      onClick={onClick}
      className="bg-brand-blue hover:bg-blue-600 text-white px-6 py-4 rounded-2xl font-black flex items-center gap-3 shadow-[0_10px_30px_rgba(0,71,255,0.3)] hover:shadow-[0_15px_40px_rgba(0,71,255,0.4)] transition-all hover:-translate-y-1 active:scale-95 z-50 group cursor-pointer"
    >
      <div className="bg-white/20 p-1 rounded-lg group-hover:rotate-90 transition-transform duration-300">
        <Plus size={20} />
      </div>
      <span className="uppercase tracking-wider text-sm">Novo Cliente</span>
    </button>
  );
}