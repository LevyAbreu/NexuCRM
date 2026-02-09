'use client';

import { X, Pencil, Save } from 'lucide-react';
import { ClientData } from '@/utils/mockData';

interface HeaderProps {
  formData: ClientData;
  isEditing: boolean;
  setIsEditing: (v: boolean) => void;
  setFormData: (data: ClientData) => void;
  onClose: () => void;
  onSave: () => void;
  hasError: boolean;
}

export default function Header({ formData, isEditing, setIsEditing, setFormData, onClose, onSave, hasError }: HeaderProps) {
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Contratado': return 'bg-brand-green/20 text-brand-green border-brand-green/30';
      case 'Em Proposta': return 'bg-brand-blue/20 text-brand-blue border-brand-blue/30';
      default: return 'bg-white/5 text-gray-400 border-white/10';
    }
  };

  return (
    <div className="sticky top-0 bg-card-bg/95 p-8 border-b border-halli-border flex justify-between items-center z-10 backdrop-blur-sm">
      <div className="flex-1">
        {isEditing ? (
          <div className="relative">
            <input 
              className={`bg-white/5 border text-2xl font-black text-white uppercase rounded-lg px-2 w-full focus:outline-none transition-all ${
                hasError ? 'border-red-500 bg-red-500/10' : 'border-white/10 focus:border-brand-blue'
              }`}
              value={formData.name}
              placeholder="Nome Completo"
              autoFocus
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            {hasError && (
              <span className="text-red-500 text-[10px] font-bold absolute -bottom-5 left-2 uppercase animate-pulse">
                Preencha o campo
              </span>
            )}
          </div>
        ) : (
          <h2 className="text-2xl font-black text-white uppercase leading-none">
            {formData.name || "Sem Nome"}
          </h2>
        )}
        
        <div className={`mt-2 transition-all ${hasError ? 'pt-2' : ''}`}>
          <span className={`text-[10px] font-bold px-3 py-1 rounded-full border uppercase inline-block transition-colors duration-500 ${getStatusColor(formData.status)}`}>
            {formData.status}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button 
          onClick={() => isEditing ? onSave() : setIsEditing(true)}
          className={`p-3 rounded-full transition-all ${
            isEditing 
            ? 'bg-brand-green text-black scale-110 shadow-lg shadow-brand-green/40' 
            : 'hover:bg-white/5 text-gray-400'
          }`}
          title={isEditing ? "Salvar alterações e Status" : "Editar"}
        >
          {isEditing ? <Save size={22} /> : <Pencil size={22} />}
        </button>
        <button onClick={onClose} className="p-3 hover:bg-white/5 rounded-full text-gray-400 transition-colors">
          <X size={24} />
        </button>
      </div>
    </div>
  );
}