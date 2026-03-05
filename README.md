# Sign App - Frontend

Interface web para gerenciamento e assinatura de documentos, construída com Next.js.

## Estrutura

```
app/
  ├── globals.css         # Estilos globais
  ├── layout.tsx          # Layout raiz
  └── page.tsx            # Página inicial
components/
  ├── DocumentForm.tsx    # Formulário de documentos
  └── DocumentList.tsx    # Lista de documentos
services/
  └── api.ts              # Cliente HTTP para a API
types/
  └── document.ts         # Tipos TypeScript
```

## Dependências Principais

- **Next.js 16**: Framework React com SSR e otimizações
- **React 19**: Biblioteca de UI
- **TypeScript**: Tipagem estática
- **Tailwind CSS 4**: Estilização utilitária
- **Sonner**: Notificações toast

## Pré-requisitos

- Node.js 20.19.0+
- pnpm 9.0.0+
- Backend rodando em `http://localhost:3333` (veja [Sign App - Backend](https://github.com/VetVictor33/sign-app-backend))

## Setup

### Instalação

```bash
# Instalar dependências
pnpm install
```

### Configuração

Certifique-se de que o backend está rodando em `http://localhost:3333`:

```bash
# No repositório do backend
git clone https://github.com/VetVictor33/sign-app-backend
# Execute as instruções presentes no README.md
# Será acessível em http://localhost:3333
```

## Execução

```bash
# Desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Iniciar servidor de produção
pnpm start
```

A aplicação rodará em `http://localhost:3000` por padrão.

## Funcionalidades

- ✅ Criar novos documentos
- ✅ Visualizar lista de documentos
- ✅ Atualizar status de documentos
- ✅ Notificações em tempo real (toast)

## Variáveis de Ambiente

O frontend se conecta automaticamente à API do backend em `http://localhost:3333`. Se você precisar alterar essa URL, edite o arquivo `services/api.ts`.

## Integração com o Backend

Todas as requisições HTTP são feitas através do cliente API configurado em `services/api.ts`, que utiliza o base URL do backend.

Endpoints disponíveis:

- `POST /documents` - Criar documento
- `GET /documents` - Listar documentos
- `PATCH /documents/:id` - Atualizar status

Para mais detalhes, consulte o [README do backend](https://github.com/VetVictor33/sign-app-backend/blob/main/README.md).

## Desenvolvimento

```bash
# Rodar aplicação em modo desenvolvimento com hot reload
pnpm dev

# Executar linter
pnpm lint
```

## Build e Deploy

```bash
# Criar build otimizado para produção
pnpm build

# Testar ambiente de produção localmente
pnpm start
```
