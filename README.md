# Sistema de Doações - Frontend React

Frontend completo em React para o sistema de doações, com comunicação com a API backend.

## Estrutura do Projeto

O projeto está organizado seguindo as melhores práticas:

### Componentes
- Componentes base reutilizáveis em `src/components/`:
  - `Button/` - Botões com diferentes variantes
  - `Input/` - Campos de entrada de texto
  - `Textarea/` - Áreas de texto
  - `Select/` - Seletores dropdown
  - `FileInput/` - Upload de arquivos
  - `LoginForm/` - Formulário de login
  - `SignupForm/` - Formulário de cadastro
  - `DoacaoForm/` - Formulário de doação
  - `Navbar/` - Barra de navegação
  - `ProtectedRoute/` - Proteção de rotas

### Páginas
- Páginas em `src/pages/`:
  - `Login/` - Página de login
  - `Signup/` - Página de cadastro
  - `Home/` - Página inicial
  - `Doacoes/` - Listagem de doações disponíveis
  - `NovaDoacao/` - Criar nova doação
  - `MinhasDoacoes/` - Gerenciar minhas doações
  - `EditarDoacao/` - Editar doação
  - `SolicitarDoacao/` - Solicitar uma doação
  - `Solicitacoes/` - Histórico de solicitações
  - `Perfil/` - Perfil do usuário

### Serviços
- `src/services/api.js` - Serviço de comunicação com a API

### Contextos
- `src/contexts/AuthContext.js` - Context de autenticação

## Instalação

1. Instale as dependências:
```bash
npm install
```

2. Configure a variável de ambiente:
```bash
cp .env.example .env
```

Edite o arquivo `.env` e configure a URL da API:
```
REACT_APP_API_URL=http://localhost:3000
```

## Executando o Projeto

Para executar o frontend em modo de desenvolvimento:
```bash
npm run dev
```

O projeto estará disponível em `http://localhost:3000` (ou outra porta se 3000 estiver em uso).

## Build para Produção

Para criar uma build de produção:
```bash
npm run build
```

## Funcionalidades

- ✅ Autenticação (Login/Cadastro)
- ✅ Gerenciamento de perfil
- ✅ Cadastro de doações com upload de imagens
- ✅ Listagem e filtragem de doações
- ✅ Edição e exclusão de doações
- ✅ Solicitação de doações
- ✅ Histórico de solicitações
- ✅ Interface responsiva e moderna

## Tecnologias Utilizadas

- React 18
- React Router DOM 6
- CSS Modules
- Context API para gerenciamento de estado

