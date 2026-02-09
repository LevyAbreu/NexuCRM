'use client';

import React from 'react';

interface RankingItem {
  name: string;
  value: number;
  active?: boolean;
}

interface RankingListProps {
  title: string;
  icon: React.ReactNode;
  data: RankingItem[];
  unit: string;
}

export default function RankingList({ title, icon, data, unit }: RankingListProps) {
  return (
    <div className="bg-panel border border-halli-border rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-8">
      <div className="flex items-center gap-3 mb-5 md:mb-6">
        {icon}
        <h3 className="text-white font-black uppercase text-xs md:text-sm tracking-tight">{title}</h3>
      </div>
      <div className="space-y-3 md:space-y-4">
        {data.map((item, idx) => (
          <div 
            key={idx} 
            className={`flex items-center justify-between p-3 md:p-4 rounded-xl md:rounded-2xl border transition-all ${
              item.active 
                ? 'bg-brand-blue/10 border-brand-blue/30 scale-[1.01] md:scale-[1.02]' 
                : 'bg-white/5 border-transparent'
            }`}
          >
            <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
              <span className={`text-[10px] md:text-xs font-black w-5 ${
                idx === 0 ? 'text-brand-yellow' : 
                idx === 1 ? 'text-gray-300' : 
                idx === 2 ? 'text-orange-400' : 'text-gray-500'
              }`}>
                {idx + 1}º
              </span>
              <span className={`text-xs md:text-sm font-bold truncate ${item.active ? 'text-white' : 'text-gray-300'}`}>
                {item.name} {item.active && <span className="text-[9px] text-brand-blue ml-1 hidden sm:inline">(Você)</span>}
              </span>
            </div>
            <div className="text-right shrink-0">
              <span className="text-white font-black text-xs md:text-base">{item.value}</span>
              <span className="text-[8px] md:text-[10px] text-gray-500 font-bold uppercase ml-1 md:ml-2">{unit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}