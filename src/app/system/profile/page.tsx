'use client';

import { useState } from 'react';
import { 
  User as UserIcon, Mail, Camera, 
  Save, Shield, LogOut, Loader2 
} from 'lucide-react';
import { User, StatisticsData, clients } from '@/utils/mockData'; 

export default function ProfilePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('pessoal');

  const currentUser = User[0];
  const totalClients = clients.length;
  const contratados = clients.filter(c => c.status === 'Contratado').length;
  const conversaoReal = ((contratados / totalClients) * 100).toFixed(1);

  const handleSave = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-10 font-sans text-white pb-24 md:pb-10">
      <div className="max-w-5xl mx-auto space-y-6 md:space-y-8">
        
        {/* Header do Perfil Responsivo */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 bg-panel/40 backdrop-blur-xl p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-white/5 shadow-2xl">
          <div className="relative group">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-brand-blue/20 ring-4 ring-black/20">
              <img 
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop" 
                alt="Profile" 
                className="w-full h-full object-cover transition-transform group-hover:scale-110"
              />
            </div>
            <button className="absolute bottom-1 right-1 bg-brand-blue p-2 rounded-full border-4 border-background hover:scale-110 transition-all cursor-pointer">
              <Camera size={16} />
            </button>
          </div>

          <div className="flex-1 text-center md:text-left space-y-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-black">{currentUser.username}</h2>
              <p className="text-brand-blue font-bold text-sm uppercase tracking-widest">{currentUser.role}</p>
            </div>
            
            {/* Stats Rápidas - 3 colunas no mobile */}
            <div className="grid grid-cols-3 gap-2 md:gap-6 pt-2">
              <div className="bg-white/5 p-3 md:p-4 rounded-2xl border border-white/5">
                <p className="text-[8px] md:text-[10px] text-gray-500 font-bold uppercase">Leads</p>
                <p className="text-sm md:text-xl font-black">{totalClients}</p>
              </div>
              <div className="bg-white/5 p-3 md:p-4 rounded-2xl border border-white/5">
                <p className="text-[8px] md:text-[10px] text-gray-500 font-bold uppercase">Vendas</p>
                <p className="text-sm md:text-xl font-black text-brand-green">{contratados}</p>
              </div>
              <div className="bg-white/5 p-3 md:p-4 rounded-2xl border border-white/5">
                <p className="text-[8px] md:text-[10px] text-gray-500 font-bold uppercase">Conv.</p>
                <p className="text-sm md:text-xl font-black text-brand-blue">{conversaoReal}%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {/* Navegação por Abas - Scroll Horizontal no Mobile */}
          <div className="md:col-span-4 flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 no-scrollbar">
            {[
              { id: 'pessoal', label: 'Dados Pessoais', icon: <UserIcon size={18} /> },
              { id: 'segurança', label: 'Segurança', icon: <Shield size={18} /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-bold text-sm transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id 
                  ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20' 
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
            <button className="md:mt-4 flex items-center gap-3 px-6 py-4 rounded-2xl font-bold text-sm text-red-400 hover:bg-red-400/10 transition-all whitespace-nowrap cursor-pointer">
              <LogOut size={18} />
              Sair da Conta
            </button>
          </div>

          {/* Área do Formulário */}
          <div className="md:col-span-8 bg-panel/20 backdrop-blur-md p-6 md:p-8 rounded-[2rem] border border-white/5">
            {activeTab === 'pessoal' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Nome Completo</label>
                    <input 
                      type="text" 
                      defaultValue={currentUser.username}
                      className="w-full bg-background/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-brand-blue outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">E-mail</label>
                    <input 
                      type="email" 
                      defaultValue={currentUser.email}
                      className="w-full bg-background/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-brand-blue outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={handleSave}
                    disabled={isLoading}
                    className="w-full md:w-auto bg-brand-blue hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                  >
                    {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                    Salvar Alterações
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'segurança' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                <div className="flex flex-col sm:flex-row items-start gap-4 p-4 bg-brand-blue/10 border border-brand-blue/20 rounded-xl">
                  <Shield className="text-brand-blue shrink-0" />
                  <div className="flex-1">
                    <h4 className="font-bold text-sm">Autenticação de Dois Fatores</h4>
                    <p className="text-xs text-text-muted mt-1">Adicione uma camada extra de segurança.</p>
                  </div>
                  <button className="text-xs font-bold text-brand-blue uppercase hover:underline mt-2 sm:mt-0 cursor-pointer">Configurar</button>
                </div>
                <button className="w-full text-left p-4 rounded-xl border border-white/5 hover:bg-white/5 transition-all flex justify-between items-center group cursor-pointer">
                  <span className="text-sm font-bold">Alterar Senha</span>
                  <span className="text-brand-blue group-hover:translate-x-2 transition-transform">→</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}