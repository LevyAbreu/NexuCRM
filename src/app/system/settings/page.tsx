'use client';

import { useState } from 'react';
import { 
  Settings, Bell, Moon, Sun, Shield, 
  Globe, Database, CreditCard, HelpCircle,
  ChevronRight, Check, Loader2
} from 'lucide-react';

export default function SettingsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    browser: false,
    whatsapp: true
  });

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-10 font-sans text-white pb-24 md:pb-10">
      <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
        
        {/* Header Responsivo */}
        <div className="flex items-center gap-4 mb-6 md:mb-10">
          <div className="p-2.5 md:p-3 bg-brand-blue/20 rounded-2xl border border-brand-blue/30 shrink-0">
            <Settings 
              className="text-brand-blue w-6 h-6 md:w-7 md:h-7" 
            />
          </div>
          <div>
            <h1 className="text-2xl md:text-4xl font-black tracking-tight">Configurações</h1>
            <p className="text-text-muted text-xs md:text-sm">Gerencie as preferências do seu HealthHubApp</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:gap-8">
          
          {/* Notificações */}
          <section className="bg-panel/40 backdrop-blur-xl rounded-[1.5rem] md:rounded-[2rem] border border-white/5 overflow-hidden shadow-xl">
            <div className="p-5 md:p-6 border-b border-white/5 flex items-center gap-3 bg-white/[0.02]">
              <Bell size={20} className="text-brand-blue" />
              <h2 className="font-bold text-base md:text-lg">Notificações</h2>
            </div>
            
            <div className="divide-y divide-white/5">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="p-5 md:p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                  <div>
                    <p className="font-bold text-sm md:text-base capitalize">{key}</p>
                    <p className="text-[10px] md:text-xs text-text-muted mt-0.5">Receber atualizações importantes via {key}</p>
                  </div>
                  <button 
                    onClick={() => toggleNotification(key as keyof typeof notifications)}
                    className={`w-12 h-6 md:w-14 md:h-7 rounded-full relative transition-all cursor-pointer ${value ? 'bg-brand-blue' : 'bg-white/10'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 md:w-5 md:h-5 bg-white rounded-full transition-all ${value ? 'left-7 md:left-8' : 'left-1'}`} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Dados e Exportação - Grid em Mobile */}
          <section className="bg-panel/40 backdrop-blur-xl rounded-[1.5rem] md:rounded-[2rem] border border-white/5 overflow-hidden shadow-xl">
            <div className="p-5 md:p-6 border-b border-white/5 flex items-center gap-3 bg-white/[0.02]">
              <Database size={20} className="text-brand-blue" />
              <h2 className="font-bold text-base md:text-lg">Dados e Exportação</h2>
            </div>
            
            <div className="p-5 md:p-6 flex flex-col sm:flex-row gap-3 md:gap-4">
              <button className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 py-3.5 md:py-3 rounded-xl text-xs md:text-sm font-bold transition-all cursor-pointer active:scale-95">
                Exportar CSV (Leads)
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 py-3.5 md:py-3 rounded-xl text-xs md:text-sm font-bold transition-all cursor-pointer active:scale-95">
                Gerar Backup SQL
              </button>
            </div>
          </section>

          {/* Footer de Ações Responsivo */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-2">
            <p className="text-[10px] md:text-xs text-text-muted italic order-2 md:order-1">Versão do Nexu: 2.0.4-stable</p>
            <button className="w-full md:w-auto bg-brand-blue px-10 py-4 md:py-3 rounded-xl font-bold shadow-lg shadow-brand-blue/20 hover:bg-blue-600 transition-all active:scale-95 cursor-pointer order-1 md:order-2">
              Salvar Configurações
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}