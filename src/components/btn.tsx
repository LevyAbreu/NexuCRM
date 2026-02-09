import { Plus } from 'lucide-react';

interface BtnProps {
  onClick: () => void;
}

export default function Btn({ onClick }: BtnProps) {
  return (
    <button 
      onClick={onClick}
      className="fixed right-8 bottom-10 bg-brand-blue hover:bg-blue-600 text-white px-6 py-4 rounded-2xl font-black flex items-center gap-3 shadow-[0_10px_30px_rgba(0,71,255,0.3)] hover:shadow-[0_15px_40px_rgba(0,71,255,0.4)] transition-all hover:-translate-y-1 active:scale-95 z-50 group hover:cursor-pointer"
    >
      <div className="bg-white/20 p-1 rounded-lg group-hover:rotate-90 transition-transform duration-300">
        <Plus size={20} />
      </div>
      <span className="uppercase tracking-wider text-sm">Novo Cliente</span>
    </button>
  );
}