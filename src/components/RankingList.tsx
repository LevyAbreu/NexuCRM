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
    <div className="bg-panel border border-halli-border rounded-[2rem] p-8">
      <div className="flex items-center gap-3 mb-6">
        {icon}
        <h3 className="text-white font-black uppercase text-sm tracking-tight">{title}</h3>
      </div>
      <div className="space-y-4">
        {data.map((item, idx) => (
          <div 
            key={idx} 
            className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
              item.active ? 'bg-brand-blue/10 border-brand-blue/30 scale-[1.02]' : 'bg-white/5 border-transparent'
            }`}
          >
            <div className="flex items-center gap-4">
              <span className={`text-xs font-black ${idx === 0 ? 'text-brand-yellow' : 'text-gray-500'}`}>
                {idx + 1}º
              </span>
              <span className={`text-sm font-bold ${item.active ? 'text-white' : 'text-gray-300'}`}>
                {item.name} {item.active && "(Você)"}
              </span>
            </div>
            <div className="text-right">
              <span className="text-white font-black">{item.value}</span>
              <span className="text-[10px] text-gray-500 font-bold uppercase ml-2">{unit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}