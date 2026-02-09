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
      className="bg-card-bg border border-halli-border rounded-[1.5rem] p-6 h-45 flex flex-col justify-between group hover:border-white/20 transition-all cursor-pointer shadow-lg relative active:scale-[0.98]"
    >
      <div className="flex justify-between items-start">
        <CheckCircle2 size={22} className={currentStyle.text} />
        <MoreVertical size={20} className="text-gray-600 group-hover:text-white transition-colors" />
      </div>
      
      <div className="space-y-1">
        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
          Cliente
        </p>
        <p className="text-sm font-black text-white uppercase truncate">
          {client.name}
        </p>
        <div className="flex flex-col gap-1 mt-2">
           <p className="text-[10px] text-text-muted italic">
            Início: {client.dataContato}
          </p>
          <span className="text-[10px] font-bold py-1 px-2 bg-white/5 rounded-md w-fit text-brand-blue">
            {client.servico}
          </span>
        </div>
      </div>

    </div>
  );
}