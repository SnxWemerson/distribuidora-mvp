# 📦 Distribuidora MVP

Sistema completo de landing page para distribuidora com captura de leads e integração WhatsApp.

> Projeto didático — construído para ser ensinado, não apenas executado.

---

## 🚀 Quick Start

```bash
# 1. Instale as dependências
npm install

# 2. Configure seu número do WhatsApp
# Edite a linha 18 de public/script.js

# 3. Inicie o servidor
npm start

# 4. Acesse no navegador
# http://localhost:3000
```

---

## 📁 Estrutura do Projeto

```
distribuidora-mvp/
├── 📁 public/              ← FRONTEND (roda no navegador)
│   ├── index.html          ← Estrutura da landing page
│   ├── style.css           ← Estilo visual e responsividade
│   └── script.js           ← Lógica: formulário, API, localStorage, WhatsApp
│
├── 📁 server/              ← BACKEND (roda no servidor)
│   ├── server.js           ← Ponto de entrada, inicializa o servidor Express
│   ├── routes.js           ← Endpoints da API (/api/leads, /api/status)
│   └── storage.js          ← Salva e lê dados do CSV
│
├── package.json            ← Configuração do projeto e dependências
├── leads.csv               ← Criado automaticamente ao salvar o 1º lead
│
├── 📄 DOCUMENTACAO.md      ← Guia didático completo do projeto
├── 📄 TUTORIAL_VSCODE.md   ← Passo a passo para rodar o projeto
└── 📄 README.md            ← Este arquivo
```

---

## ✨ Funcionalidades

- ✅ Landing page de conversão otimizada para Google Ads
- ✅ Modal de captura de nome e telefone
- ✅ Integração com WhatsApp via link `wa.me`
- ✅ Mensagem personalizada com nome do usuário
- ✅ localStorage para não pedir dados na segunda visita
- ✅ Backend com validação e sanitização de dados
- ✅ Armazenamento em CSV (base para evoluir)
- ✅ API REST com status e listagem de leads
- ✅ Design responsivo (mobile-first)
- ✅ Código 100% comentado para aprendizado

---

## 🛣️ Roadmap de Evolução

| Fase | Status | Tecnologia |
|------|--------|------------|
| 1 — CSV Local | ✅ Atual | Node.js + fs |
| 2 — Google Sheets | 📝 Comentado | googleapis |
| 3 — Banco de Dados | 📝 Comentado | SQLite / PostgreSQL |
| 4 — CRM Completo | 📋 Planejado | React + Dashboard |

---

## 📚 Documentação

- **[DOCUMENTACAO.md](./DOCUMENTACAO.md)** — Entenda como tudo funciona (para iniciantes)
- **[TUTORIAL_VSCODE.md](./TUTORIAL_VSCODE.md)** — Passo a passo para rodar o projeto

---

## 🔧 Configuração Essencial

Antes de usar, edite `public/script.js` linha 18:

```javascript
// Troque pelo seu número real de WhatsApp Business
const WHATSAPP_NUMERO = '5511999999999';
//                       ^^            = código do Brasil
//                         ^^          = DDD da cidade
//                           ^^^^^^^^^= número sem formatação
```

---

## 📡 Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/status` | Status da API |
| `POST` | `/api/leads` | Salvar novo lead |
| `GET` | `/api/leads` | Listar todos os leads |

---

## 🛡️ Segurança

- Validação de campos no backend (não só no frontend)
- Sanitização de inputs (remoção de HTML/scripts)
- Validação de tamanho e formato do telefone
- CORS configurado para ambiente local

---

## 📋 Requisitos

- Node.js v18+ (LTS recomendado)
- npm v9+
- Navegador moderno

---

*Projeto construído com foco em clareza e aprendizado progressivo.*
