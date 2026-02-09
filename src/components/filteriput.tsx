import { ChevronDown } from 'lucide-react';

export default function Filterinput() {
  return (
    <button className="bg-panel border border-halli-border px-4 py-2 rounded-lg text-sm flex items-center gap-8 text-gray-300 font-bold cursor-pointer hover:bg-[#262F3C] hover:text-white hover:border-white/20 transition-all duration-200 shadow-sm active:scale-95">
      All <ChevronDown size={14} />
    </button>
  )
}