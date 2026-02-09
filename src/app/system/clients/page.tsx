'use client';

import { useState } from 'react';
import Btn from '@/components/btn';
import Cards from '@/components/clientcard';
import Datainput from '@/components/datainput';
import Filterinput from '@/components/filteriput';
import Filters from '@/components/filters';
import Searchbox from '@/components/searchbox';
import ClientModal from '@/components/clientModal';
import { clients, ClientData } from '@/utils/mockData';
type StatusType = 'Em Consulta' | 'Em Proposta' | 'Contratado';

export default function ClientsDashboard() {
  const [selectedClient, setSelectedClient] = useState<ClientData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const sections: StatusType[] = ['Em Consulta', 'Em Proposta', 'Contratado'];

  const handleClientClick = (client: ClientData) => {
    setSelectedClient(client);
    setIsModalOpen(true);
  };

  const handleAddClient = () => {
    const newClient: ClientData = {
      id: 0,
      name: '',
      status: 'Em Consulta',
      dataContato: new Date().toLocaleDateString('pt-BR'),
      servico: '',
      telefone: '',
      cpf: '',
      origem: 'Outro',
      objetivo: '',
      valorConsulta: 0,
      comissaoConsulta: 0,
      posVenda: {
        atualizacaoCadastral: false,
        cadastroPositivo: false,
        conexaoBancaria: false,
        envioCartilha: false,
        entregaResultado: false
      }
    };
    setSelectedClient(newClient);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6 md:space-y-10">
      {/* Header Responsivo */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Clientes<span className="text-gray-500 font-medium ml-2 text-xl">({clients.length})</span>
          </h1>
        </div>
        <div className="flex w-full md:w-auto justify-between items-center gap-4">
          {/* Botão visível no topo apenas no Mobile */}
          <div className="md:hidden flex-1">
             <Btn onClick={handleAddClient} isMobileTop />
          </div>
          <Filters />
        </div>
      </div>

      {/* Filtros e Busca Responsivos */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex gap-2 md:gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <Datainput />
          <Filterinput />
        </div>
        <div className="relative w-full md:w-80">
          <Searchbox />
        </div>
      </div>

      {/* Listagem de Clientes */}
      <div className="space-y-8 md:space-y-12">
        {sections.map((section) => (
          <div key={section} className="space-y-4 md:space-y-6">
            <h2 className="text-base md:text-lg font-bold text-white flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${
                section === 'Em Consulta' ? 'bg-brand-yelow' : 
                section === 'Em Proposta' ? 'bg-brand-blue' : 'bg-brand-green'
              }`} />
              {section}
            </h2>
            
            {/* Grid: 2 colunas mobile, expansivo em desktop */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-5">
              {clients
                .filter((c) => c.status === section)
                .map((client) => (
                  <Cards 
                    key={client.id} 
                    client={client}
                    onClick={() => handleClientClick(client)} 
                  />
                ))}
            </div>
            <div className="h-[1px] bg-halli-border w-full mt-4 md:mt-8 opacity-50" />
          </div>
        ))}
      </div>

      <ClientModal 
        isOpen={isModalOpen} 
        client={selectedClient} 
        onClose={() => {
          setIsModalOpen(false);
          setSelectedClient(null);
        }} 
      />

      {/* Botão flutuante apenas em Desktop */}
      <div className="hidden md:block fixed bottom-10 right-10 z-50">
        <Btn onClick={handleAddClient} />
      </div>
    </div>
  );
}