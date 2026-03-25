# 📚 DOCUMENTAÇÃO DIDÁTICA — Distribuidora MVP

> **Para quem é este documento?**
> Para quem está aprendendo desenvolvimento web e quer entender como as peças se conectam.
> Aqui explicamos o **porquê** de cada decisão, não apenas o **como**.

---

## 🗺️ Visão Geral do Projeto

```
USUÁRIO (navegador)
      ↓ acessa o site
  FRONTEND (HTML + CSS + JS)
      ↓ envia dados
  BACKEND (Node.js + Express)
      ↓ processa e salva
  ARMAZENAMENTO (CSV)
      ↓ retorna confirmação
  BACKEND → FRONTEND → WHATSAPP
```

---

## 1. 🎨 O Que é Frontend e Backend Nesse Projeto?

### Frontend = Tudo que o usuário VÊ e TOCA

São os arquivos na pasta `/public`:

| Arquivo | Função | Analogia |
|---------|--------|----------|
| `index.html` | Estrutura da página | O esqueleto de um corpo |
| `style.css` | Visual e cores | A roupa e a maquiagem |
| `script.js` | Comportamento e lógica | O cérebro e os reflexos |

O frontend roda **no navegador do usuário** (Chrome, Firefox, Safari...). Isso significa que o usuário pode "ver" o código — é público por natureza.

### Backend = Tudo que acontece "atrás das câmeras"

São os arquivos na pasta `/server`:

| Arquivo | Função | Analogia |
|---------|--------|----------|
| `server.js` | Liga tudo e inicializa | O gerente que abre a loja |
| `routes.js` | Define os endpoints da API | Os balconistas especializados |
| `storage.js` | Salva e lê os dados | O arquivo físico da loja |

O backend roda **no servidor** (seu computador, por enquanto). O usuário não tem acesso direto a esses arquivos. É onde ficam as regras de negócio e os dados sensíveis.

### 💡 Resumo em uma frase:
> **Frontend** é o que o usuário vê. **Backend** é o que o usuário não vê.

---

## 2. 🔗 Como os Arquivos se Conectam?

```
index.html
    ├── importa style.css        (estilo visual)
    ├── importa script.js        (comportamento)
    └── script.js
            └── chama /api/leads (HTTP POST)
                        └── server.js
                                  ├── usa routes.js     (define o que /api/leads faz)
                                  └── routes.js
                                            └── usa storage.js  (salva no CSV)
```

### O Caminho dos Dados (passo a passo):

1. **Usuário digita nome e telefone** no formulário (index.html)
2. **script.js lê os campos** e faz uma chamada `fetch()` para `/api/leads`
3. **server.js recebe** a requisição e encaminha para routes.js
4. **routes.js valida** os dados (são válidos? têm todos os campos?)
5. **routes.js chama** `salvarLead()` do storage.js
6. **storage.js escreve** uma linha no arquivo `leads.csv`
7. **storage.js confirma** para routes.js (deu certo!)
8. **routes.js responde** `{ sucesso: true }` para o frontend
9. **script.js recebe** a confirmação e abre o WhatsApp

---

## 3. 📊 Fluxo Completo dos Dados

### Do Usuário até o Armazenamento:

```
[USUÁRIO]
  Nome: "João Silva"
  Telefone: "(11) 9 8765-4321"
          ↓
[FRONTEND - script.js]
  Remove formatação do telefone: "11987654321"
  Monta JSON: { "nome": "João Silva", "telefone": "11987654321" }
  Faz POST para /api/leads
          ↓
[BACKEND - routes.js]
  Recebe o JSON
  Valida: nome tem mínimo 2 chars? ✅
  Valida: telefone tem 10-11 dígitos? ✅
  Sanitiza: remove tags HTML perigosas
  Monta objeto: { nome, telefone, dataHora, origem }
          ↓
[ARMAZENAMENTO - storage.js]
  Converte para linha CSV:
  "João Silva","11987654321","15/01/2025 10:30","landing_page"
  Adiciona ao final do arquivo leads.csv
          ↓
[RESPOSTA]
  { "sucesso": true, "mensagem": "Obrigado, João!" }
          ↓
[FRONTEND - script.js]
  Salva no localStorage
  Fecha o modal
  Abre WhatsApp com mensagem personalizada
```

---

## 4. 🔌 O Que é API e Como Está Sendo Usada?

### API = Application Programming Interface

**Analogia:** Imagine um restaurante. Você (o cliente/frontend) não vai até a cozinha (backend) preparar sua comida. Você faz um **pedido** ao garçom (API), e o garçom leva para a cozinha e traz a resposta.

A API define:
- **Qual endereço chamar** (ex: `/api/leads`)
- **Qual método usar** (GET = buscar, POST = enviar, PUT = atualizar, DELETE = remover)
- **O que enviar** (ex: `{ nome, telefone }`)
- **O que receber** (ex: `{ sucesso: true }`)

### Nossa API tem 3 endpoints:

| Método | Endpoint | O que faz |
|--------|----------|-----------|
| `POST` | `/api/leads` | Salva um novo lead |
| `GET` | `/api/leads` | Lista todos os leads |
| `GET` | `/api/status` | Verifica se a API está funcionando |

### Como o Frontend Chama a API:

```javascript
// script.js usa a função fetch() nativa do JavaScript
const resposta = await fetch('/api/leads', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nome: 'João', telefone: '11987654321' })
});

const dados = await resposta.json(); // { sucesso: true, mensagem: "..." }
```

**Por que `await`?** Porque a chamada à API é assíncrona — pode demorar (internet lenta, servidor ocupado). O `await` "pausa" o código e espera a resposta antes de continuar.

---

## 5. 💾 O Que é localStorage e Por Que Usamos?

### localStorage = Memória do Navegador

**Analogia:** É como um bloquinho de notas que o navegador guarda no seu computador. Cada site pode ter o seu, e os dados ficam salvos mesmo depois de fechar o navegador.

### Por Que Usamos?

Para **não pedir os dados do usuário toda vez** que ele clicar no botão. Sem o localStorage:

```
1ª vez: usuário clica → formulário aparece → preenche → WhatsApp ✅
2ª vez: usuário clica → formulário aparece de NOVO 😡 → preenche de novo...
```

Com o localStorage:

```
1ª vez: usuário clica → formulário aparece → preenche → WhatsApp ✅ → dados salvos
2ª vez: usuário clica → vai direto para o WhatsApp ✅ (sem formulário!)
```

### Como Funciona no Código:

```javascript
// SALVAR
localStorage.setItem('distribuidora_lead', JSON.stringify({ nome, telefone }));

// LER
const dados = JSON.parse(localStorage.getItem('distribuidora_lead'));

// APAGAR
localStorage.removeItem('distribuidora_lead');
```

### Limitações do localStorage:
- ❌ Dados ficam **apenas no dispositivo do usuário** (não sincronizam)
- ❌ O usuário pode limpar manualmente
- ❌ Não serve para guardar dados importantes do negócio
- ✅ É excelente para **experiência do usuário** (UX)

---

## 6. 📱 Como o WhatsApp é Integrado?

Usamos a **API oficial do WhatsApp** via link especial: `wa.me`

### Formato do Link:

```
https://wa.me/NUMERO?text=MENSAGEM_CODIFICADA
```

### Exemplo Real:

```javascript
const numero = '5511999999999';         // 55 = Brasil, 11 = DDD, resto = número
const mensagem = 'Olá, quero cotação!'; // mensagem pré-preenchida
const link = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

window.open(link, '_blank'); // abre em nova aba
```

### Por que `encodeURIComponent`?

Porque URLs não aceitam caracteres especiais direto. Por exemplo:
- `ã` → `%C3%A3`
- espaço → `%20`
- `!` → `%21`

### O Que Acontece:

1. Usuário clica no botão
2. script.js monta o link com o número + mensagem personalizada
3. Abre nova aba com o app do WhatsApp (web ou mobile)
4. A conversa já começa com a mensagem preenchida!

---

## 7. 🚀 Como Este Projeto Pode Evoluir?

### FASE 1 (ATUAL): CSV Local

```
Lead → API → Arquivo leads.csv no servidor
```

✅ Vantagens: simples, sem dependências externas
❌ Desvantagens: não escala, difícil de compartilhar, sem backup automático

---

### FASE 2: Google Sheets

```
Lead → API → Google Sheets (planilha online)
```

Por que migrar? A equipe de vendas pode ver os leads em tempo real, de qualquer lugar, sem precisar de acesso ao servidor.

**Como fazer:**
1. Criar projeto no [Google Cloud Console](https://console.cloud.google.com)
2. Ativar a "Google Sheets API"
3. Criar credenciais (chave de serviço)
4. Instalar: `npm install googleapis`
5. Substituir as funções em `storage.js` (o código comentado está lá!)

---

### FASE 3: Banco de Dados

```
Lead → API → Banco de Dados (SQLite / PostgreSQL / MongoDB)
```

Por que migrar do CSV para banco de dados?

| CSV | Banco de Dados |
|-----|----------------|
| Linha por linha | Registros indexados |
| Difícil filtrar | `SELECT * WHERE status='novo'` |
| Sem transações | ACID (dados sempre consistentes) |
| Um arquivo simples | Milhões de registros |

**Caminho recomendado:**
1. **SQLite** (iniciante): arquivo local, sem servidor, perfeito para escalar o CSV
2. **PostgreSQL** (produção): servidor dedicado, suporta milhões de registros
3. **MongoDB** (flexível): documentos JSON, ótimo para dados variáveis

---

### FASE 4: CRM Completo

```
Lead → Pipeline de Vendas → Histórico → Métricas → Dashboard
```

Um CRM (Customer Relationship Management) adiciona:

- **Status do lead**: novo → contatado → negociando → fechado/perdido
- **Histórico de contatos**: quem ligou, quando, o que foi dito
- **Dashboard**: quantos leads por dia, taxa de conversão, vendas do mês
- **Automações**: notificar vendedor quando chega lead, lembrete de follow-up
- **Segmentação**: leads por produto, região, valor estimado

**Ferramentas para considerar:**
- Construir do zero com Node.js + React (controle total)
- Integrar com RD Station, HubSpot, ou Pipedrive via API
- Usar Supabase ou Firebase como backend gerenciado

---

## 📋 Resumo das Tecnologias

| Tecnologia | Função | Onde Fica |
|------------|--------|-----------|
| HTML | Estrutura da página | `/public/index.html` |
| CSS | Estilo visual | `/public/style.css` |
| JavaScript | Lógica do frontend | `/public/script.js` |
| Node.js | Ambiente para rodar JS no servidor | Instalado no sistema |
| Express | Framework HTTP do backend | `/server/server.js` |
| CORS | Permite frontend ↔ backend | Configurado no server.js |
| CSV | Armazenamento simples | `leads.csv` (criado automaticamente) |
| localStorage | Memória do navegador | No dispositivo do usuário |
| WhatsApp API | Integração de mensagens | Link `wa.me` |

---

*Este projeto foi construído com foco em aprendizado. Cada arquivo tem comentários explicando cada linha importante.*
