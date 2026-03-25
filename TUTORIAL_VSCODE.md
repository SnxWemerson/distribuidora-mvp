# 🛠️ TUTORIAL: Rodando o Projeto no VS Code

> **Nível:** Iniciante absoluto
> **Tempo estimado:** 15 a 30 minutos
> **Sistema:** Funciona em Windows, macOS e Linux

---

## ✅ O Que Você Vai Precisar

- [ ] Computador com internet
- [ ] VS Code instalado (ou vamos instalar agora)
- [ ] Node.js instalado (ou vamos instalar agora)
- [ ] Os arquivos do projeto

---

## PASSO 1: Instalar o Node.js

O Node.js é o programa que roda JavaScript fora do navegador — é ele que vai executar nosso backend.

### Windows:

1. Acesse: **https://nodejs.org**
2. Clique em **"LTS"** (versão estável recomendada — a da esquerda)
3. Baixe o arquivo `.msi`
4. Execute o instalador → clique "Next" em tudo → "Install"
5. **IMPORTANTE:** Marque a opção *"Add to PATH"* se aparecer

### macOS:

**Opção 1 — Site oficial:**
1. Acesse: **https://nodejs.org**
2. Baixe a versão LTS para macOS
3. Execute o `.pkg` e siga as instruções

**Opção 2 — Terminal (recomendado):**
```bash
# Instale o Homebrew primeiro (se não tiver):
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Depois instale o Node.js:
brew install node
```

### Linux (Ubuntu/Debian):
```bash
# No terminal:
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### ✅ Verificar se funcionou:

Abra o **Terminal** (Windows: pressione `Win + R`, digite `cmd`, Enter) e digite:

```bash
node --version
```

Deve aparecer algo como: `v20.11.0`

```bash
npm --version
```

Deve aparecer algo como: `10.2.4`

Se apareceu os números → **Node.js instalado com sucesso!** 🎉

---

## PASSO 2: Instalar o VS Code (se ainda não tiver)

1. Acesse: **https://code.visualstudio.com**
2. Clique em **"Download"** para seu sistema operacional
3. Execute o instalador
4. Durante a instalação, marque:
   - ✅ *"Add to PATH"*
   - ✅ *"Open with Code"* (no menu do botão direito)

### Extensões recomendadas (instale depois de abrir o VS Code):

Pressione `Ctrl + Shift + X` e pesquise:
- **"Prettier"** — formata o código automaticamente
- **"ESLint"** — encontra erros no JavaScript
- **"REST Client"** — testa a API dentro do VS Code

---

## PASSO 3: Abrir o Projeto no VS Code

### Opção A — Pelo VS Code:
1. Abra o VS Code
2. Vá em **File → Open Folder** (ou `Ctrl + K, Ctrl + O`)
3. Navegue até a pasta do projeto `distribuidora-mvp`
4. Clique em **"Selecionar Pasta"** (Windows) ou **"Open"** (macOS)

### Opção B — Pelo Terminal:
```bash
# Navegue até onde está o projeto
cd caminho/para/distribuidora-mvp

# Abre o VS Code nessa pasta
code .
```

### O que você deve ver na barra lateral esquerda:
```
distribuidora-mvp/
├── 📁 public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── 📁 server/
│   ├── server.js
│   ├── routes.js
│   └── storage.js
├── package.json
├── README.md
├── DOCUMENTACAO.md
└── TUTORIAL_VSCODE.md
```

Se está assim → **projeto aberto corretamente!** ✅

---

## PASSO 4: Instalar as Dependências

As "dependências" são as bibliotecas externas que o projeto usa (como Express).
Elas ficam listadas no `package.json` mas precisam ser baixadas.

### Abrir o Terminal Integrado do VS Code:

- Menu: **Terminal → New Terminal**
- Atalho: `Ctrl + `` ` (Ctrl + acento grave)

Um terminal vai aparecer na parte de baixo do VS Code.

### Verificar se está na pasta certa:

```bash
# O terminal deve mostrar algo como:
# PS C:\Users\Você\distribuidora-mvp>   (Windows)
# você@computador:~/distribuidora-mvp$  (Linux/Mac)

# Se não estiver na pasta certa, navegue até ela:
cd distribuidora-mvp
```

### Instalar as dependências:

```bash
npm install
```

Você vai ver um monte de texto rolando. Isso é normal — o npm está baixando as bibliotecas da internet.

Ao final, deve aparecer algo como:
```
added 87 packages in 3s
```

Também vai aparecer uma pasta `node_modules/` no projeto. Essa pasta tem as bibliotecas baixadas. **Não edite nada dentro dela.**

---

## PASSO 5: Configurar o Número do WhatsApp

Antes de rodar, você precisa colocar o número real da sua distribuidora.

1. Abra o arquivo `public/script.js` no VS Code
2. Encontre a linha (linha ~18):
   ```javascript
   const WHATSAPP_NUMERO = '5511999999999';
   ```
3. Substitua `5511999999999` pelo número real:
   - `55` = código do Brasil (não mude)
   - `11` = DDD da sua cidade
   - Resto = número do WhatsApp Business

**Exemplo:** Se o número for `(47) 9 8765-4321`, coloque:
```javascript
const WHATSAPP_NUMERO = '5547987654321';
```

---

## PASSO 6: Rodar o Projeto

No terminal integrado do VS Code:

```bash
npm start
```

Você deve ver:
```
==================================================
🚀 Servidor rodando em: http://localhost:3000
📁 Servindo arquivos de: /public
🔌 API disponível em: http://localhost:3000/api
==================================================
✅ Projeto iniciado! Abra o navegador no endereço acima.
```

Se apareceu isso → **servidor funcionando!** 🎉

### Diferença entre `npm start` e `npm run dev`:

| Comando | Quando usar | O que faz |
|---------|-------------|-----------|
| `npm start` | Para testar normalmente | Inicia o servidor |
| `npm run dev` | Durante desenvolvimento | Reinicia automaticamente quando você salva um arquivo |

Para usar `npm run dev`, primeiro instale o nodemon:
```bash
npm install -g nodemon
```

---

## PASSO 7: Acessar no Navegador

1. Abra seu navegador favorito (Chrome recomendado)
2. Na barra de endereços, digite:

```
http://localhost:3000
```

3. Pressione Enter

Você deve ver a landing page da distribuidora! 🎊

### O que significa `localhost:3000`?

- **localhost** = "este computador" (não é um site na internet, é na sua máquina)
- **3000** = a porta onde o servidor está escutando (como um ramal de telefone)

---

## PASSO 8: Testar o Formulário

1. Na página, clique no botão verde **"Pedir Cotação pelo WhatsApp"**
2. Um modal (janela flutuante) deve aparecer
3. Preencha:
   - Nome: `João Teste`
   - Telefone: `(11) 9 8765-4321`
4. Clique em **"Ir para o WhatsApp Agora"**

### O que deve acontecer:
- ✅ O modal fecha
- ✅ Uma nova aba abre com o WhatsApp
- ✅ A mensagem já está preenchida com seu nome

### Verificar no terminal do VS Code:

No terminal onde o servidor está rodando, você deve ver:
```
📥 Lead recebido: nome="João Teste", telefone="11987654321"
✅ Lead salvo com sucesso: João Teste
💾 Lead salvo no CSV: João Teste - 11987654321
```

---

## PASSO 9: Verificar se os Dados Foram Salvos

Após enviar o formulário, um arquivo `leads.csv` deve ter sido criado na raiz do projeto.

### Via VS Code:
1. Olhe a barra lateral esquerda
2. Clique em `leads.csv` para abrir
3. Você deve ver:
```
nome,telefone,dataHora,origem
"João Teste","11987654321","15/01/2025 10:30:00","landing_page"
```

### Via API (pelo navegador):
Abra uma nova aba e acesse:
```
http://localhost:3000/api/leads
```

Deve aparecer:
```json
{
  "sucesso": true,
  "total": 1,
  "dados": [
    {
      "nome": "João Teste",
      "telefone": "11987654321",
      "dataHora": "15/01/2025 10:30:00",
      "origem": "landing_page"
    }
  ]
}
```

### Verificar status da API:
```
http://localhost:3000/api/status
```

Deve aparecer:
```json
{
  "status": "online",
  "mensagem": "API da Distribuidora MVP funcionando!",
  "horario": "15/01/2025 10:30:00"
}
```

---

## PASSO 10: Parar o Servidor

Para parar o servidor, no terminal pressione:
```
Ctrl + C
```

Para reiniciar:
```
npm start
```

---

## 🚨 SEÇÃO DE ERROS COMUNS

### ❌ Erro 1: `'node' is not recognized`

**Mensagem:**
```
'node' is not recognized as an internal or external command
```

**Causa:** Node.js não foi instalado corretamente ou não está no PATH.

**Solução:**
1. Reinstale o Node.js do site oficial: https://nodejs.org
2. **IMPORTANTE:** Durante a instalação, marque *"Add to PATH"*
3. **Feche e reabra** o terminal (o PATH só atualiza em novas janelas)
4. Tente de novo: `node --version`

---

### ❌ Erro 2: Porta já está em uso

**Mensagem:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Causa:** Outro programa (ou outra instância do seu projeto) já está usando a porta 3000.

**Solução A — Matar o processo na porta 3000:**

Windows:
```bash
# Encontra o processo
netstat -ano | findstr :3000

# Mata o processo (substitua XXXX pelo número encontrado)
taskkill /PID XXXX /F
```

macOS/Linux:
```bash
# Encontra e mata o processo
kill -9 $(lsof -ti:3000)
```

**Solução B — Usar outra porta:**
No arquivo `server/server.js`, mude a linha:
```javascript
const PORT = process.env.PORT || 3001; // mudou de 3000 para 3001
```

Depois acesse: `http://localhost:3001`

---

### ❌ Erro 3: Módulo não encontrado

**Mensagem:**
```
Cannot find module 'express'
Error: Cannot find module 'cors'
```

**Causa:** As dependências não foram instaladas.

**Solução:**
```bash
# Certifique-se de estar na pasta do projeto
cd distribuidora-mvp

# Instale as dependências
npm install

# Se ainda der erro, apague a pasta node_modules e reinstale
rm -rf node_modules    # Linux/macOS
rmdir /s node_modules  # Windows

npm install
```

---

### ❌ Erro 4: CORS Error no console do navegador

**Mensagem no Console (F12):**
```
Access to fetch at 'http://localhost:3000/api/leads' has been blocked by CORS policy
```

**Causa:** O frontend está sendo aberto direto como arquivo (file://) em vez de pelo servidor.

**Solução:** Não abra o `index.html` diretamente pelo Windows Explorer/Finder. Sempre acesse pelo navegador via `http://localhost:3000`.

---

### ❌ Erro 5: `npm` não reconhecido

**Mensagem:**
```
'npm' is not recognized
```

**Causa:** Mesma causa do erro 1 — Node.js não está no PATH.

**Solução:** Igual ao Erro 1 acima.

---

### ❌ Erro 6: Arquivo leads.csv não criado

**Possíveis causas:**
1. O formulário não foi enviado com sucesso
2. Erro de permissão (o programa não pode criar arquivos na pasta)

**Verificar:**
1. Abra o console do navegador (F12 → Console)
2. Clique no botão e preencha o formulário
3. Observe se aparecem erros em vermelho

**Se aparecer erro de CORS** → veja Erro 4 acima
**Se aparecer "Sem conexão com servidor"** → verifique se o servidor está rodando (`npm start`)

---

### ❌ Erro 7: `nodemon: command not found`

**Mensagem:**
```
sh: nodemon: command not found
```

**Causa:** O nodemon não foi instalado globalmente.

**Solução:**
```bash
npm install -g nodemon
```

Se ainda não funcionar no Windows, tente:
```bash
npx nodemon server/server.js
```

---

## 💡 Dicas de Desenvolvimento

### Abrir o Console do Navegador (DevTools):
- **Chrome/Firefox:** Pressione `F12`
- Vá na aba **"Console"** para ver erros JavaScript
- Vá na aba **"Network"** para ver as chamadas à API

### Ver os erros do servidor:
Os erros do backend aparecem no **terminal do VS Code** (onde você rodou `npm start`).

### Testar a API diretamente:
Você pode testar a API sem o frontend usando o navegador ou ferramentas como:
- **Thunder Client** (extensão do VS Code)
- **Insomnia** (app gratuito)
- **Postman** (app gratuito)

---

## 🎓 Próximos Passos

Depois de tudo funcionando, explore:

1. **Personalizar o site:** Mude textos, cores e logo em `index.html` e `style.css`
2. **Adicionar produtos:** Crie uma seção de produtos/categorias no HTML
3. **Entender o localStorage:** Abra o DevTools (F12) → Application → Local Storage → `http://localhost:3000`
4. **Ver os leads:** Acesse `http://localhost:3000/api/leads` no navegador
5. **Estudar o CSV:** Abra `leads.csv` no Excel/Google Sheets

---

*Se tiver dúvidas, releia os comentários nos arquivos — cada linha importante está explicada!*
