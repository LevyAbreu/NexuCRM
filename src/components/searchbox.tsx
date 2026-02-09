import { Search } from 'lucide-react';

export default function Searchbox() {
  return (
    <div className="relative group w-full">
      <Search 
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-brand-blue group-hover:text-gray-300 transition-colors" 
        size={18} 
      />
      <input
        type="text"
        placeholder="search"
        className="w-full bg-card-bg border border-halli-border rounded-lg py-2 px-4 pr-10 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-brand-blue focus:border-brand-blue hover:bg-[#262F3C] hover:border-white/20 transition-all duration-200 shadow-sm outline-none" 
      />
    </div>
  );
}