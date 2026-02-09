export const User = [{
  id: 1,
  username: 'Levy Abreu',
  email: 'email@example.com',
  senha: '0000',
}];

export const StatisticsData = {
  user: {
    totalAtendidos: 158,
    atendidosSemana: 14,
    contratosSemana: 4,
    metaContratosIndividual: 7,
  },
  team: {
    consultasSemana: 42,
    metaConsultas: 60,
    contratosSemana: 18,
    metaContratos: 30
  },
  rankings: {
    contratos: [
      { name: "Você", value: 18, active: true },
      { name: "Ana Silva", value: 15 },
      { name: "Carlos Melo", value: 12 },
    ],
    consultas: [
      { name: "Carlos Melo", value: 22 },
      { name: "Você", value: 20, active: true },
      { name: "Ana Silva", value: 19 },
    ]
  }
};


export type StatusType = 'Em Consulta' | 'Em Proposta' | 'Contratado' | 'Pós venda' | 'Finalizado';

export interface ClientData {
  id: number;
  name: string;
  status: StatusType;
  dataContato: string;
  servico: string;
  telefone: string;
  cpf: string;
  cnpj?: string;
  razaoSocial?: string;
  origem: 'Instagram' | 'Facebook' | 'Site' | 'Indicação' | 'Outro';
  objetivo: string;
  valorConsulta: number;
  
  valorProposta?: number;
  dataEntrada?: string;
  parcelas?: string;
  pagamento?: string;
  formaPagamento?: string;

  posVenda: {
    atualizacaoCadastral: boolean;
    cadastroPositivo: boolean;
    conexaoBancaria: boolean;
    envioCartilha: boolean;
    entregaResultado: boolean;
  };

  comissaoConsulta: number;
}

export const clients: ClientData[] = [
  // --- EM CONSULTA ---
  { 
    id: 1, 
    name: 'Loren Ipsum Silva', 
    status: 'Em Consulta', 
    dataContato: '14/10/2025', 
    servico: 'Limpa Nome',
    telefone: '(99) 99999-9999',
    cpf: '000.000.000-00',
    cnpj: '---',
    razaoSocial: '---',
    origem: 'Instagram',
    objetivo: 'Comprar um carro',
    valorConsulta: 59.90,
    comissaoConsulta: 29.90,
    posVenda: { atualizacaoCadastral: false, cadastroPositivo: false, conexaoBancaria: false, envioCartilha: false, entregaResultado: false }
  },
  { 
    id: 3, 
    name: 'Mariana Costa', 
    status: 'Em Consulta', 
    dataContato: '01/02/2026', 
    servico: 'Rating',
    telefone: '(11) 98765-4321',
    cpf: '222.333.444-55',
    cnpj: '---',
    razaoSocial: '---',
    origem: 'Site',
    objetivo: 'Financiamento Imobiliário',
    valorConsulta: 59.90,
    comissaoConsulta: 29.90,
    posVenda: { atualizacaoCadastral: false, cadastroPositivo: false, conexaoBancaria: false, envioCartilha: false, entregaResultado: false }
  },
  { 
    id: 4, 
    name: 'Roberto Alencar', 
    status: 'Em Consulta', 
    dataContato: '03/02/2026', 
    servico: 'Limpa Nome',
    telefone: '(21) 97777-8888',
    cpf: '333.444.555-66',
    cnpj: '12.345.678/0001-99',
    razaoSocial: 'Alencar ME',
    origem: 'Indicação',
    objetivo: 'Cartão de Crédito Alta Renda',
    valorConsulta: 59.90,
    comissaoConsulta: 29.90,
    posVenda: { atualizacaoCadastral: false, cadastroPositivo: false, conexaoBancaria: false, envioCartilha: false, entregaResultado: false }
  },
  { 
    id: 5, 
    name: 'Carla Souza', 
    status: 'Em Consulta', 
    dataContato: '04/02/2026', 
    servico: 'Rating',
    telefone: '(31) 96666-5555',
    cpf: '444.555.666-77',
    cnpj: '---',
    razaoSocial: '---',
    origem: 'Instagram',
    objetivo: 'Empréstimo Empresarial',
    valorConsulta: 59.90,
    comissaoConsulta: 29.90,
    posVenda: { atualizacaoCadastral: false, cadastroPositivo: false, conexaoBancaria: false, envioCartilha: false, entregaResultado: false }
  },

  // --- EM PROPOSTA ---
  { 
    id: 2, 
    name: 'João Silva', 
    status: 'Em Proposta', 
    dataContato: '20/10/2025', 
    servico: 'Rating',
    telefone: '(85) 98888-7777',
    cpf: '111.222.333-44',
    cnpj: '---',
    razaoSocial: '---',
    origem: 'Facebook',
    objetivo: 'Aumento de Score',
    valorConsulta: 59.90,
    valorProposta: 1200.00,
    comissaoConsulta: 29.90,
    posVenda: { atualizacaoCadastral: false, cadastroPositivo: false, conexaoBancaria: false, envioCartilha: false, entregaResultado: false }
  },
  { 
    id: 6, 
    name: 'Fernando Mendes', 
    status: 'Em Proposta', 
    dataContato: '25/01/2026', 
    servico: 'Limpa Nome',
    telefone: '(41) 95555-4444',
    cpf: '555.666.777-88',
    cnpj: '---',
    razaoSocial: '---',
    origem: 'Site',
    objetivo: 'Remover restrições',
    valorConsulta: 59.90,
    valorProposta: 2100.00,
    comissaoConsulta: 29.90,
    posVenda: { atualizacaoCadastral: true, cadastroPositivo: false, conexaoBancaria: false, envioCartilha: false, entregaResultado: false }
  },
  { 
    id: 7, 
    name: 'Luciana Braga', 
    status: 'Em Proposta', 
    dataContato: '28/01/2026', 
    servico: 'Rating',
    telefone: '(71) 94444-3333',
    cpf: '666.777.888-99',
    cnpj: '---',
    razaoSocial: '---',
    origem: 'Instagram',
    objetivo: 'Crédito Imobiliário',
    valorConsulta: 59.90,
    valorProposta: 1800.00,
    comissaoConsulta: 29.90,
    posVenda: { atualizacaoCadastral: true, cadastroPositivo: true, conexaoBancaria: false, envioCartilha: false, entregaResultado: false }
  },
  { 
    id: 8, 
    name: 'Ricardo Gomes', 
    status: 'Em Proposta', 
    dataContato: '30/01/2026', 
    servico: 'Limpa Nome',
    telefone: '(81) 93333-2222',
    cpf: '777.888.999-00',
    cnpj: '22.333.444/0001-55',
    razaoSocial: 'Gomes Transportes',
    origem: 'Outro',
    objetivo: 'Limpar nome empresa',
    valorConsulta: 59.90,
    valorProposta: 3500.00,
    comissaoConsulta: 29.90,
    posVenda: { atualizacaoCadastral: false, cadastroPositivo: false, conexaoBancaria: false, envioCartilha: false, entregaResultado: false }
  },
  { 
    id: 9, 
    name: 'Beatriz Nunes', 
    status: 'Em Proposta', 
    dataContato: '02/02/2026', 
    servico: 'Rating',
    telefone: '(19) 92222-1111',
    cpf: '888.999.000-11',
    cnpj: '---',
    razaoSocial: '---',
    origem: 'Facebook',
    objetivo: 'Score para carro',
    valorConsulta: 59.90,
    valorProposta: 1300.00,
    comissaoConsulta: 29.90,
    posVenda: { atualizacaoCadastral: true, cadastroPositivo: false, conexaoBancaria: false, envioCartilha: true, entregaResultado: false }
  },

  // --- CONTRATADO ---
  { 
    id: 10, 
    name: 'Gustavo Lima', 
    status: 'Contratado', 
    dataContato: '10/01/2026', 
    servico: 'Limpa Nome',
    telefone: '(62) 91111-0000',
    cpf: '999.000.111-22',
    cnpj: '---',
    razaoSocial: '---',
    origem: 'Instagram',
    objetivo: 'Comprar Casa',
    valorConsulta: 59.90,
    valorProposta: 2500.00,
    dataEntrada: '15/01/2026',
    pagamento: 'Pix',
    formaPagamento: 'à vista',
    comissaoConsulta: 29.90,
    posVenda: { atualizacaoCadastral: true, cadastroPositivo: true, conexaoBancaria: true, envioCartilha: true, entregaResultado: false }
  },
  { 
    id: 11, 
    name: 'Patrícia Amaral', 
    status: 'Contratado', 
    dataContato: '12/01/2026', 
    servico: 'Rating',
    telefone: '(48) 90000-9999',
    cpf: '000.111.222-33',
    cnpj: '---',
    razaoSocial: '---',
    origem: 'Site',
    objetivo: 'Consórcio',
    valorConsulta: 59.90,
    valorProposta: 1400.00,
    dataEntrada: '20/01/2026',
    parcelas: '3',
    pagamento: 'Cartão',
    formaPagamento: 'parcelado',
    comissaoConsulta: 29.90,
    posVenda: { atualizacaoCadastral: true, cadastroPositivo: true, conexaoBancaria: true, envioCartilha: true, entregaResultado: true }
  },
  { 
    id: 12, 
    name: 'Sérgio Reis', 
    status: 'Contratado', 
    dataContato: '05/01/2026', 
    servico: 'Limpa Nome',
    telefone: '(67) 98888-1111',
    cpf: '111.333.555-77',
    cnpj: '33.444.555/0001-66',
    razaoSocial: 'Reis Agro',
    origem: 'Indicação',
    objetivo: 'Financiamento Trator',
    valorConsulta: 59.90,
    valorProposta: 5000.00,
    dataEntrada: '08/01/2026',
    pagamento: 'Boleto',
    formaPagamento: 'à vista',
    comissaoConsulta: 29.90,
    posVenda: { atualizacaoCadastral: true, cadastroPositivo: true, conexaoBancaria: false, envioCartilha: true, entregaResultado: false }
  },
  { 
    id: 13, 
    name: 'Helena Rocha', 
    status: 'Contratado', 
    dataContato: '18/01/2026', 
    servico: 'Rating',
    telefone: '(92) 97777-2222',
    cpf: '222.444.666-88',
    cnpj: '---',
    razaoSocial: '---',
    origem: 'Instagram',
    objetivo: 'Upgrade de Cartão',
    valorConsulta: 59.90,
    valorProposta: 900.00,
    dataEntrada: '22/01/2026',
    pagamento: 'Pix',
    formaPagamento: 'à vista',
    comissaoConsulta: 29.90,
    posVenda: { atualizacaoCadastral: true, cadastroPositivo: true, conexaoBancaria: true, envioCartilha: true, entregaResultado: true }
  },
  { 
    id: 14, 
    name: 'Marcos Vinícius', 
    status: 'Contratado', 
    dataContato: '20/01/2026', 
    servico: 'Limpa Nome',
    telefone: '(84) 96666-3333',
    cpf: '333.555.777-99',
    cnpj: '---',
    razaoSocial: '---',
    origem: 'Facebook',
    objetivo: 'Zerar Dívidas Bank',
    valorConsulta: 59.90,
    valorProposta: 2800.00,
    dataEntrada: '25/01/2026',
    parcelas: '5',
    pagamento: 'Cartão',
    formaPagamento: 'parcelado',
    comissaoConsulta: 29.90,
    posVenda: { atualizacaoCadastral: true, cadastroPositivo: false, conexaoBancaria: false, envioCartilha: true, entregaResultado: false }
  },
  { 
    id: 15, 
    name: 'Cláudia Abreu', 
    status: 'Contratado', 
    dataContato: '22/01/2026', 
    servico: 'Rating',
    telefone: '(11) 95555-0000',
    cpf: '444.666.888-00',
    cnpj: '---',
    razaoSocial: '---',
    origem: 'Site',
    objetivo: 'Crédito Educativo',
    valorConsulta: 59.90,
    valorProposta: 1100.00,
    dataEntrada: '28/01/2026',
    pagamento: 'Pix',
    formaPagamento: 'à vista',
    comissaoConsulta: 29.90,
    posVenda: { atualizacaoCadastral: true, cadastroPositivo: true, conexaoBancaria: true, envioCartilha: true, entregaResultado: true }
  }
];

export interface Message {
  id: number;
  text: string;
  sender: 'me' | 'client';
  timestamp: string;
}

export interface Chat {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  unread?: number;
  online: boolean;
  avatar: string;
  messages: Message[];
}

export const ChatMock: Chat[] = [
  {
    id: 1,
    name: "João Silva",
    lastMessage: "Pode me enviar o contrato atualizado?",
    time: "14:20",
    unread: 2,
    online: true,
    avatar: "https://ui-avatars.com/api/?name=Joao+Silva&background=1D2EC3&color=fff",
    messages: [
      { id: 1, text: "Olá, boa tarde!", sender: "client", timestamp: "14:15" },
      { id: 2, text: "Boa tarde, João! Como posso ajudar?", sender: "me", timestamp: "14:16" },
      { id: 3, text: "Pode me enviar o contrato atualizado?", sender: "client", timestamp: "14:20" },
    ]
  },
  {
    id: 2,
    name: "Maria Oliveira",
    lastMessage: "Obrigada pela consulta hoje!",
    time: "Ontem",
    online: false,
    avatar: "https://ui-avatars.com/api/?name=Maria+Oliveira&background=10b981&color=fff",
    messages: []
  }
];