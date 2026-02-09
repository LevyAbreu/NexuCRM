'use client';

import React from 'react';
import { BarChart3, Target, Calendar, Trophy, Medal, User } from 'lucide-react';
import { StatisticsData } from '@/utils/mockData';
import RankingList from '@/components/RankingList';

export default function Statistics() {
  const { user, team, rankings } = StatisticsData;

  return (
    <main className="p-8 space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-black text-white uppercase flex items-center gap-3">
            <BarChart3 className="text-brand-blue" />
            Estatísticas
          </h1>
        </div>
        <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-2 text-xs font-bold text-gray-400">
          <Calendar size={14} />
          {new Date().toLocaleDateString('pt-BR')}
        </div>
      </div>

      <section className="bg-panel border border-halli-border rounded-[2.5rem] overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          
          {/* PROGRESSO INDIVIDUAL */}
          <div className="p-10 border-b lg:border-b-0 lg:border-r border-halli-border bg-gradient-to-br from-brand-blue/5 to-transparent">
            <div className="flex justify-between items-start mb-8">
              <h3 className="text-brand-blue font-black uppercase text-xs tracking-widest flex items-center gap-2">
                <User size={16} /> Meu Progresso Individual
              </h3>
              <div className="text-right">
                <p className="text-gray-500 text-[10px] font-bold uppercase">Total Acumulado</p>
                <p className="text-xl font-black text-white">{user.totalAtendidos}</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase text-gray-400">
                  <span>Consultas (Seg-Sáb)</span>
                  <span className="text-white">{user.atendidosSemana} Atendimentos</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-blue w-[65%]" />
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase">
                  <span className="text-brand-green">Meta de Contratos</span>
                  <span className="text-white">{user.contratosSemana} / {user.metaContratosIndividual}</span>
                </div>
                <div className="h-3 bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className="h-full bg-brand-green transition-all duration-1000 shadow-[0_0_15px_rgba(34,197,94,0.3)]" 
                    style={{ width: `${(user.contratosSemana / user.metaContratosIndividual) * 100}%` }}
                  />
                </div>
                <p className="text-[10px] text-gray-500 italic">
                  Faltam {user.metaContratosIndividual - user.contratosSemana} contratos para bater sua meta!
                </p>
              </div>
            </div>
          </div>

          {/* METAS DO GRUPO */}
          <div className="p-10 space-y-8 bg-white/[0.01]">
            <h3 className="text-brand-yellow font-black uppercase text-xs tracking-widest flex items-center gap-2">
              <Target size={16} /> Metas do Grupo (Semanal)
            </h3>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase text-gray-400">
                  <span>Consultas da Equipe</span>
                  <span className="text-white">{team.consultasSemana} / {team.metaConsultas}</span>
                </div>
                <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-brand-blue/60 transition-all" 
                    style={{ width: `${(team.consultasSemana / team.metaConsultas) * 100}%` }}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase text-gray-400">
                  <span>Contratos da Equipe</span>
                  <span className="text-white">{team.contratosSemana} / {team.metaContratos}</span>
                </div>
                <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-brand-green/60 transition-all" 
                    style={{ width: `${(team.contratosSemana / team.metaContratos) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RANKINGS CONSUMINDO O COMPONENTE SEPARADO */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <RankingList 
          title="Ranking de Contratos" 
          icon={<Trophy className="text-brand-yellow" size={18} />}
          data={rankings.contratos}
          unit="Contratos"
        />
        <RankingList 
          title="Ranking de Consultas" 
          icon={<Medal className="text-brand-blue" size={18} />}
          data={rankings.consultas}
          unit="Consultas"
        />
      </section>
    </main>
  );
}