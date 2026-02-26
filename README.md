# 💰 Controle Financeiro - Web

Uma aplicação web moderna para gerenciar suas finanças pessoais com dashboard intuitivo, gráficos interativos e controle de transações.

## 🎯 Sobre o Projeto

O Controle Financeiro é uma plataforma completa para acompanhar receitas e despesas, visualizar relatórios e manter suas finanças organizadas. Desenvolvido com tecnologias modernas e práticas atuais de desenvolvimento web.

### Funcionalidades Principais

- ✅ **Autenticação Segura**: Sistema de login e cadastro de usuários
- 📊 **Dashboard Inteligente**: Visualização em tempo real de receitas, despesas e saldo
- 📈 **Gráficos Interativos**: Análise visual de despesas e fluxo financeiro com Recharts
- 💳 **Gerenciamento de Transações**: Criar, visualizar e organizar transações
- 👨‍💼 **Painel Administrativo**: Dashboard exclusivo para administradores
- 📱 **Design Responsivo**: Interface moderna com Tailwind CSS
- 🔐 **Autenticação Persistente**: Token-based com LocalStorage

## 🛠️ Tecnologias Utilizadas

- **Frontend Framework**: [React 19](https://react.dev) com TypeScript
- **Build Tool**: [Vite 7](https://vitejs.dev)
- **Roteamento**: [React Router 7](https://reactrouter.com)
- **Estilização**: [Tailwind CSS 4](https://tailwindcss.com)
- **Gráficos**: [Recharts 3](https://recharts.org)
- **HTTP Client**: [Axios](https://axios-http.com)
- **Validação**: [Zod 4](https://zod.dev)
- **Ícones**: [Lucide React](https://lucide.dev)

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── AppLayout.tsx     # Layout para usuários autenticados
│   ├── AuthLayout.tsx    # Layout para páginas de autenticação
│   ├── Button.tsx        # Componente de botão
│   ├── ExpenseChart.tsx  # Gráfico de despesas
│   ├── FinanceBarChat.tsx # Gráfico de barras financeiro
│   ├── Header.tsx        # Cabeçalho padrão
│   ├── HeaderAdmin.tsx   # Cabeçalho administrativo
│   ├── Input.tsx         # Componente de input
│   ├── Select.tsx        # Componente de select
│   ├── TransactionItem.tsx      # Item de transação
│   └── TransactionItemAdmin.tsx # Item de transação (admin)
├── pages/               # Páginas da aplicação
│   ├── SignIn.tsx       # Página de login
│   ├── SignUp.tsx       # Página de cadastro
│   ├── Dashboard.tsx    # Dashboard de usuário
│   ├── DashboardAdmin.tsx # Dashboard administrativo
│   ├── Transaction.tsx  # Listagem de transações
│   └── CreateTransaction.tsx # Criar nova transação
├── routes/              # Configuração de rotas
│   ├── index.tsx        # Router principal
│   ├── AuthRoutes.tsx   # Rotas públicas (autenticação)
│   ├── DashboardRoutes.tsx     # Rotas do usuário
│   └── DashboardAdminRoutes.tsx # Rotas do admin
├── context/             # React Context
│   └── AuthContext.tsx  # Contexto de autenticação
├── hooks/               # React Hooks customizados
│   └── auth.ts         # Hook de autenticação
├── services/            # Serviços e Client HTTP
│   └── api.ts          # Configuração do Axios
├── dtos/                # Definições de tipos
│   ├── transaction.d.ts # Tipos de transação
│   └── user.d.ts       # Tipos de usuário
├── utils/               # Funções utilitárias
│   └── format.ts       # Formatação de valores
├── assets/              # Arquivos estáticos
├── index.css            # Estilos globais
├── main.tsx             # Entrada da aplicação
└── App.tsx              # Componente raiz
```

## 🚀 Como Iniciar

### Pré-requisitos

- Node.js >= 18.x
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd controle-financeiro/web
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
```

3. Configure as variáveis de ambiente (se necessário):
Crie um arquivo `.env` na raiz do projeto com as configurações necessárias.

### Scripts Disponíveis

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Visualizar build em desenvolvimento
npm run preview
```

## 🔌 API Integration

A aplicação se conecta a um backend API através de requisições HTTP. O cliente está configurado em `src/services/api.ts` usando Axios.

### Endpoints Principais

- `POST /auth/signin` - Login de usuário
- `POST /auth/signup` - Cadastro de usuário
- `GET /transactions/dashboard` - Dados do dashboard
- `GET /transactions` - Listagem de transações
- `POST /transactions` - Criar transação
- `GET /admin/dashboard` - Dashboard administrativo

## 🔐 Autenticação

A autenticação é gerenciada através de:

- **Token Bearer**: Armazenado em LocalStorage
- **AuthContext**: Gerencia estado global de autenticação
- **Protected Routes**: Rotas privadas na aplicação
- **Persistent Session**: Sessão mantida entre recarregamentos

## 📊 Componentes Principais

### Dashboard
Página inicial que exibe:
- Resumo de receitas, despesas e saldo
- Gráfico de distribuição de despesas
- Gráfico de fluxo financeiro
- Filtros por mês e ano

### Gerenciamento de Transações
- Listar todas as transações
- Criar novas transações
- Visualizar transações por categoria
- Filtrar por período

### Painel Administrativo
- Visualização geral do sistema
- Gerenciamento de usuários/transações
- Relatórios consolidados

## 🎨 Design

- **UI Framework**: Tailwind CSS para estilização rápida e consistente
- **Componentes**: Construção modular e reutilizável
- **Responsividade**: Design mobile-first
- **Ícones**: Material design com Lucide React

## 📦 Build e Deploy

### Build para Produção

```bash
npm run build
```

Este comando:
1. Verifica tipos TypeScript
2. Bundla a aplicação com Vite
3. Gera pasta `dist/` pronta para deploy

### Deploy

O conteúdo da pasta `dist/` pode ser deployado em:
- Vercel
- Netlify
- GitHub Pages
- Qualquer server estático

## 📝 Licença

ISC

## 👨‍💻 Autor

Lucas Vinícius
