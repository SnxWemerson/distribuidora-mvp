// =============================================================
// ARQUIVO: server/server.js
// FUNÇÃO: Ponto de entrada do servidor backend
// RECEBE: Nada (é o arquivo inicial)
// ENVIA: Inicializa o servidor e conecta todas as peças
// =============================================================
// 
// ANALOGIA: Se o projeto fosse uma loja física, o server.js
// seria a PORTA DE ENTRADA — ele organiza tudo antes de abrir.
//
// CONEXÕES:
//   → Importa as rotas de: ./routes.js
//   → Serve os arquivos estáticos de: ../public/
//   → Escuta requisições na porta 3000
// =============================================================

// --- IMPORTAÇÕES ---
// 'express' é o framework que facilita criar servidores em Node.js
const express = require('express');

// 'path' é um módulo nativo do Node.js que lida com caminhos de arquivos
const path = require('path');

// 'cors' permite que o frontend (rodando em outro endereço) fale com o backend
const cors = require('cors');

// Importamos as rotas que criamos em routes.js
// (as rotas são como "endereços internos" da nossa API)
const routes = require('./routes');

// --- CONFIGURAÇÃO DO SERVIDOR ---
// Criamos a "aplicação" express — o servidor em si
const app = express();

// Definimos a porta onde o servidor vai escutar
// process.env.PORT permite usar uma porta definida pelo sistema (para deploy futuro)
const PORT = process.env.PORT || 3000;

// --- MIDDLEWARES ---
// Middlewares são funções que "processam" as requisições antes de chegarem nas rotas
// Pense neles como seguranças na porta da loja que verificam o que entra

// Habilita CORS: permite que o frontend fale com o backend
app.use(cors());

// Permite que o Express leia dados JSON enviados pelo frontend
app.use(express.json());

// Permite leitura de dados enviados via formulários HTML tradicionais
app.use(express.urlencoded({ extended: true }));

// --- ARQUIVOS ESTÁTICOS ---
// Diz ao Express para servir os arquivos da pasta /public (HTML, CSS, JS do frontend)
// Quando o usuário acessa http://localhost:3000, ele recebe o index.html de /public
app.use(express.static(path.join(__dirname, '..', 'public')));

// --- ROTAS DA API ---
// Todas as rotas que começam com /api serão tratadas pelo arquivo routes.js
// Exemplo: POST /api/leads vai para routes.js
app.use('/api', routes);

// --- INICIALIZAÇÃO ---
// O servidor começa a "escutar" conexões na porta definida
app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log(`🚀 Servidor rodando em: http://localhost:${PORT}`);
  console.log(`📁 Servindo arquivos de: /public`);
  console.log(`🔌 API disponível em: http://localhost:${PORT}/api`);
  console.log('='.repeat(50));
  console.log('✅ Projeto iniciado! Abra o navegador no endereço acima.');
});

// =============================================================
// FUTURO DEPLOY: Para colocar online (ex: Railway, Render, Heroku)
// basta garantir que process.env.PORT está sendo usado — já está!
// =============================================================
