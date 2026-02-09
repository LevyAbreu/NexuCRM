'use client';

import { CheckCircle2, MoreVertical } from 'lucide-react';
import { ClientData } from '@/utils/mockData';

interface CardProps {
  client: ClientData;
  onClick: () => void;
}

export default function Cards({ client, onClick }: CardProps) {
  const statusStyles: Record<string, { text: string; dot: string }> = {
    'Em Consulta': { text: 'text-brand-yelow', dot: 'bg-brand-yelow' },
    'Em Proposta': { text: 'text-brand-blue', dot: 'bg-brand-blue' },
    'Contratado': { text: 'text-brand-green', dot: 'bg-brand-green' },
  };

  const currentStyle = statusStyles[client.status] || statusStyles['Em Consulta'];

  return (
    <div 
      onClick={onClick}
      className="bg-card-bg border border-halli-border rounded-2xl p-3 md:p-6 min-h-[140px] md:h-45 flex flex-col justify-between group hover:border-white/20 transition-all cursor-pointer shadow-lg relative active:scale-[0.98]"
    >
      <div className="flex justify-between items-start">
        <CheckCircle2 size={18} className={`${currentStyle.text} md:w-[22px] md:h-[22px]`} />
        <MoreVertical size={16} className="text-gray-600 group-hover:text-white md:w-[20px] md:h-[20px]" />
      </div>
      
      <div className="space-y-0.5 md:space-y-1">
        <p className="text-[8px] md:text-[10px] font-bold text-gray-500 uppercase tracking-widest">
          Cliente
        </p>
        <p className="text-xs md:text-sm font-black text-white uppercase truncate">
          {client.name}
        </p>
        <div className="flex flex-col gap-1 mt-1">
          <span className="text-[8px] md:text-[10px] font-bold py-0.5 px-1.5 bg-white/5 rounded-md w-fit text-brand-blue">
            {client.servico}
          </span>
        </div>
      </div>
    </div>
  );
}