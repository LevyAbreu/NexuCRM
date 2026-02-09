import { ChevronDown } from 'lucide-react';

export default function Dataimput() {
  return (
    <button className="bg-card-bg border border-halli-border px-4 py-2 rounded-lg text-sm flex items-center gap-4 text-gray-300 cursor-pointer hover:bg-[#262F3C] hover:text-white hover:border-white/20 transition-all duration-200 shadow-sm active:scale-95">
      01.12.25 / 07.12.25 <ChevronDown size={14} className="text-muted" />
    </button>
  );
}