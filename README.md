<img src="https://capsule-render.vercel.app/api?type=waving&color=1D2EC3&height=200&section=header&text=NexuCRM%20&fontSize=40&fontColor=fff&animation=fadeIn&fontAlignY=35"/>

# NexuCRM

**NexuCRM** é um sistema avançado de **Gestão de Relacionamento com o Cliente (CRM)** e pipeline de vendas especializado em **consultoria financeira e reestruturação de crédito**. Projetado para consultores que buscam alta performance, organização de leads e acompanhamento de metas em tempo real.

**Acesse aqui:** [NexuCRM Online](https://health-hub-app.vercel.app/)

---

## Badges

![Status](https://img.shields.io/badge/Status-In%20Development-1D2EC3?style=for-the-badge)  
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=fff&style=for-the-badge)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=fff&style=for-the-badge)
![Lucide](https://img.shields.io/badge/Lucide_Icons-F7DF1E?logo=lucide&logoColor=000&style=for-the-badge)

---

## Features ✨

O NexuCRM oferece ferramentas robustas para o ciclo de vida completo do cliente:

* **Gestão de Leads/Clientes**: Adição e edição detalhada de dados com validação em tempo real.
* **Pipeline de Vendas Inteligente**: Acompanhamento dinâmico através dos status:
    * `Em Consulta`, `Em Proposta`, `Contratado`, `Pós-Venda` e `Finalizado`.
* **Dashboard de Estatísticas**:
    * **Performance Individual**: Acompanhamento de metas semanais.
    * **Performance do Grupo**: Visão coletiva com progresso de consultas e fechamentos.
    * **Rankings Dinâmicos**: Rankings de contratos e consultas para gamificação da equipe.
* **Sistema de Mensagens (Chat)**: Comunicação direta integrada com histórico de mensagens e status online.
* **Resumo Financeiro**: Cálculo automático de comissões (Consulta e Entrada) e valor total recebido.
* **Design Premium**: Interface moderna com Dark Mode, efeitos de Glassmorphism e totalmente responsiva.

---

## Tecnologias Usadas 🛠️

<div align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,ts,tailwind,react,vercel" />
</div>

* **Next.js 16 (App Router)**: Framework principal com renderização otimizada e Turbopack.
* **TypeScript**: Tipagem estática para maior segurança e escalabilidade do código.
* **Tailwind CSS**: Estilização baseada em utilitários para uma interface rápida e consistente.
* **Lucide React**: Biblioteca de ícones modernos e leves.
* **Framer Motion**: Animações fluidas de entrada e transição de estados.

---

## Project Preview

<div align="center">
  <h3>Login</h3>
  <img src="./docs/img/login.png" width="600" alt="Preview da tela de Login do NexuCRM"/>
  <h3>ClientManager</h3>
  <img src="./docs/img/dashboard.png" width="600" alt="Preview da tela de Clientes do NexuCRM"/>
  <h3>Statistics</h3>
  <img src="./docs/img/statistics.png" width="600" alt="Preview da tela de estatísticas do NexuCRM"/>
</div>

---

## Estrutura do Projeto

```text
src/
├── app/                          # Rotas e Páginas (Next.js App Router)
│   ├── system/                   # Grupo de rotas do sistema
│   │   ├── chat/                 # Rota do Chat
│   │   │   └── page.tsx          # Página principal do Chat
│   │   ├── clients/              # Rota de Gestão de Clientes
│   │   │   └── page.tsx          # Página de listagem/gestão
│   │   ├── mail/                 # Rota de E-mail
│   │   │   └── page.tsx          
│   │   ├── notifications/        # Rota de Notificações
│   │   │   └── page.tsx          
│   │   ├── statistcs/            # Rota de Estatísticas e Performance
│   │   │   └── page.tsx          
│   │   ├── layout.tsx            # Layout específico do sistema
│   │   └── page.tsx              # Dashboard principal
│   ├── favicon.ico               
│   ├── globals.css               # Estilos globais e Tailwind
│   ├── layout.tsx                # Layout raiz da aplicação
│   └── page.tsx                  # Página de entrada/Login
│
├── components/                   # Componentes reutilizáveis
│   ├── chat/                     # Componentes internos do módulo de chat
│   │   ├── header.tsx            
│   │   ├── input.tsx             
│   │   └── list.tsx              
│   ├── clientModal/              # Componentes internos do Modal de Cliente
│   │   ├── consult.tsx           # Dados de consulta
│   │   ├── contract.tsx          # Dados de contrato
│   │   ├── finance.tsx           # Resumo financeiro
│   │   ├── functions.tsx         # Campos editáveis e badges
│   │   ├── header.tsx            # Cabeçalho do modal com ações
│   │   └── posvenda.tsx          # Checklist de pós-venda
│   ├── ui/                       # Componentes de interface genéricos
│   │   ├── header.tsx            
│   │   └── sidebar.tsx           
│   ├── btn.tsx                   
│   ├── clientcard.tsx            # Cartão de exibição do cliente na lista
│   ├── clientModal.tsx           # Componente principal do Modal
│   ├── datainput.tsx             
│   ├── filteriput.tsx            
│   ├── filters.tsx               # Filtros da listagem
│   ├── RankingList.tsx           # Lista de ranking de performance
│   └── searchbox.tsx             # Caixa de busca
│
├── hooks/                        # Hooks customizados do React
├── lib/                          # Configurações de bibliotecas externas
├── store/                        # Gerenciamento de estado (Ex: Redux/Zustand)
├── types/                        # Definições de tipos TypeScript globais
└── utils/                        # Funções auxiliares e dados fictícios
    └── mockData.ts               # Interfaces e mocks do HealthHubApp
```


---

## Status do Projeto

**Em desenvolvimento** 🚀 – As funcionalidades de CRM, Estatísticas e Chat já estão operacionais com dados simulados. Os próximos passos incluem a integração com Firebase para autenticação e banco de dados em tempo real.

---

## Autor

Desenvolvido por **[Levy Abreu](https://github.com/LevyAbreu)**


<img src="https://capsule-render.vercel.app/api?type=waving&color=1D2EC3&height=120&section=footer"/>