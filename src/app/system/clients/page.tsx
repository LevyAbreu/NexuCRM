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
    <div className="space-y-10">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-white">
            Clientes<span className="text-gray-500 font-medium ml-2">({clients.length})</span>
          </h1>
        </div>
        <Filters />
      </div>

      <div className="flex justify-between items-center">
        <div className="flex gap-3">
          <Datainput />
          <Filterinput />
        </div>
        <div className="relative w-80">
          <Searchbox />
        </div>
      </div>

      <div className="space-y-12">
        {sections.map((section) => (
          <div key={section} className="space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${
                section === 'Em Consulta' ? 'bg-brand-yelow' : 
                section === 'Em Proposta' ? 'bg-brand-blue' : 'bg-brand-green'
              }`} />
              {section}
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 xl:grid-cols-6 gap-5">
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
            <div className="h-[1px] bg-halli-border w-full mt-8 opacity-50" />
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

      <div className="fixed bottom-10 right-10 z-50">
        <Btn onClick={handleAddClient} />
      </div>
    </div>
  );
}