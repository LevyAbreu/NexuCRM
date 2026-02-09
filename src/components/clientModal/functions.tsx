import { CheckCircle2, Circle } from "lucide-react";

export function EditField({ 
  isEditing, label, value, type = "text", onChange, hasError 
}: { 
  isEditing: boolean, label: string, value: string, type?: string, onChange: (v: string) => void, hasError?: boolean 
}) {
  return (
    <div className="relative">
      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter mb-1">{label}</p>
      {isEditing ? (
        <>
          <input 
            type={type}
            className={`w-full bg-white/5 border rounded px-2 py-1 text-sm text-white focus:outline-none transition-all ${
              hasError 
                ? 'border-red-500 bg-red-500/10 shadow-[0_0_10px_rgba(239,68,68,0.1)]' 
                : 'border-white/10 focus:border-brand-blue'
            }`}
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
          {hasError && (
            <span className="text-[9px] text-red-500 font-bold uppercase absolute -bottom-4 left-0 animate-in fade-in duration-300">
              Campo Obrigatório
            </span>
          )}
        </>
      ) : (
        <p className="text-sm text-white font-medium">{value || '---'}</p>
      )}
    </div>
  );
}

export function StatusBadge({ label, active, isEditing, onClick }: { label: string, active: boolean, isEditing: boolean, onClick: () => void }) {
  return (
    <button 
      disabled={!isEditing}
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
        active 
          ? 'border-brand-green/30 bg-brand-green/10 text-brand-green' 
          : 'border-white/5 bg-white/5 text-gray-500'
      } ${isEditing ? 'cursor-pointer hover:scale-105 active:scale-95' : 'cursor-default'}`}
    >
      {active ? <CheckCircle2 size={14} /> : <Circle size={14} />}
      <span className="text-[11px] font-bold uppercase">{label}</span>
    </button>
  );
}

export function FinanceItem({ label, value, highlight = false }: { label: string, value: string, highlight?: boolean }) {
  return (
    <div className={`p-4 rounded-2xl ${highlight ? 'bg-brand-green/10 border border-brand-green/20' : 'bg-white/5 border border-white/5'}`}>
      <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">{label}</p>
      <p className={`text-lg font-black ${highlight ? 'text-brand-green' : 'text-white'}`}>{value}</p>
    </div>
  );
}