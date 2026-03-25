// =============================================================
// ARQUIVO: server/routes.js
// FUNÇÃO: Define os "endereços" (rotas) da nossa API
// RECEBE: Requisições HTTP do frontend (script.js)
// ENVIA: Respostas JSON para o frontend + chama storage.js para salvar
// =============================================================
//
// ANALOGIA: As rotas são como balconistas de uma loja.
// Cada balconista cuida de um tipo de pedido específico.
// O cliente (frontend) chega com um pedido → o balconista (rota)
// processa e devolve uma resposta.
//
// CONEXÕES:
//   ← Recebido por: server.js (que registra estas rotas em /api)
//   → Chama: ./storage.js para salvar os dados no CSV
//   → Retorna JSON para: ../public/script.js
// =============================================================

const express = require('express');

// Router é como um mini-servidor: gerencia rotas de forma organizada
const router = express.Router();

// Importamos as funções de armazenamento do arquivo storage.js
const { salvarLead, buscarLeads } = require('./storage');

// =============================================================
// ROTA: POST /api/leads
// FUNÇÃO: Recebe nome e telefone, valida, sanitiza e salva
// =============================================================
//
// Como chegar aqui: o frontend faz fetch('POST /api/leads', { nome, telefone })
// O que acontece: validação → sanitização → salvamento → resposta
//
router.post('/leads', async (req, res) => {

  // --- 1. RECEBER OS DADOS ---
  // req.body contém os dados enviados pelo frontend em formato JSON
  // Exemplo: { "nome": "João Silva", "telefone": "11987654321" }
  const { nome, telefone } = req.body;

  console.log(`📥 Lead recebido: nome="${nome}", telefone="${telefone}"`);

  // --- 2. VALIDAÇÃO ---
  // Verificamos se os campos existem e não estão vazios
  // SEGURANÇA: nunca confiar cegamente no que o frontend manda
  if (!nome || !telefone) {
    console.log('❌ Validação falhou: campos obrigatórios ausentes');
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Nome e telefone são obrigatórios.'
    });
  }

  // --- 3. SANITIZAÇÃO ---
  // Limpamos os dados para evitar caracteres maliciosos
  // SEGURANÇA: remove tags HTML, espaços extras, etc.
  const nomeLimpo = sanitizarTexto(nome);
  const telefoneLimpo = sanitizarTelefone(telefone);

  // Validação do telefone após sanitização
  if (!telefoneLimpo) {
    console.log('❌ Validação falhou: telefone inválido');
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Telefone inválido. Use apenas números (10 ou 11 dígitos).'
    });
  }

  // Validação do nome após sanitização
  if (nomeLimpo.length < 2 || nomeLimpo.length > 100) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Nome deve ter entre 2 e 100 caracteres.'
    });
  }

  // --- 4. MONTAR O OBJETO DO LEAD ---
  // Criamos um objeto estruturado com todos os dados do lead
  const lead = {
    nome: nomeLimpo,
    telefone: telefoneLimpo,
    dataHora: new Date().toLocaleString('pt-BR'), // data e hora atual formatada
    origem: 'landing_page',                        // de onde veio o lead
    // FUTURO CRM: adicionar campos como: utm_source, utm_campaign, ip, etc.
  };

  // --- 5. SALVAR ---
  // Chamamos a função de armazenamento (storage.js)
  try {
    await salvarLead(lead);
    console.log(`✅ Lead salvo com sucesso: ${nomeLimpo}`);

    // --- 6. RESPONDER AO FRONTEND ---
    // Retornamos sucesso para que o script.js possa liberar o WhatsApp
    return res.status(201).json({
      sucesso: true,
      mensagem: `Obrigado, ${nomeLimpo}! Redirecionando para o WhatsApp...`,
      // FUTURO CRM: retornar ID do lead para rastreamento
    });

  } catch (erro) {
    console.error('❌ Erro ao salvar lead:', erro.message);
    return res.status(500).json({
      sucesso: false,
      mensagem: 'Erro interno. Tente novamente em instantes.'
    });
  }
});

// =============================================================
// ROTA: GET /api/leads
// FUNÇÃO: Retorna todos os leads salvos (uso administrativo)
// SEGURANÇA: Em produção, proteger com autenticação!
// =============================================================
router.get('/leads', async (req, res) => {
  try {
    const leads = await buscarLeads();
    return res.status(200).json({
      sucesso: true,
      total: leads.length,
      dados: leads
    });
  } catch (erro) {
    return res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao buscar leads.'
    });
  }
});

// =============================================================
// ROTA: GET /api/status
// FUNÇÃO: Verifica se a API está funcionando (health check)
// USO: Acesse http://localhost:3000/api/status no navegador
// =============================================================
router.get('/status', (req, res) => {
  res.json({
    status: 'online',
    mensagem: 'API da Distribuidora MVP funcionando!',
    horario: new Date().toLocaleString('pt-BR')
  });
});

// =============================================================
// FUNÇÕES AUXILIARES DE SANITIZAÇÃO
// =============================================================

/**
 * sanitizarTexto
 * ENTRADA: string qualquer (pode conter HTML, scripts maliciosos)
 * PROCESSAMENTO: remove tags HTML e espaços extras
 * SAÍDA: string limpa e segura
 * SEGURANÇA: evita ataques XSS (Cross-Site Scripting)
 */
function sanitizarTexto(texto) {
  return texto
    .trim()                                   // remove espaços nas pontas
    .replace(/<[^>]*>/g, '')                  // remove qualquer tag HTML
    .replace(/[<>"'`]/g, '')                  // remove caracteres perigosos
    .substring(0, 200);                       // limita o tamanho máximo
}

/**
 * sanitizarTelefone
 * ENTRADA: string com telefone (pode ter formatação: (11) 9 8765-4321)
 * PROCESSAMENTO: remove tudo que não é número
 * SAÍDA: apenas dígitos, ou null se inválido
 */
function sanitizarTelefone(telefone) {
  // Remove tudo que não for número
  const apenasNumeros = telefone.replace(/\D/g, '');

  // Telefone brasileiro: 10 dígitos (fixo) ou 11 dígitos (celular)
  if (apenasNumeros.length < 10 || apenasNumeros.length > 11) {
    return null;
  }

  return apenasNumeros;
}

// Exporta o router para ser usado no server.js
module.exports = router;

// =============================================================
// FUTURO CRM: Adicionar rota PATCH /api/leads/:id para atualizar status
// FUTURO CRM: Adicionar rota DELETE /api/leads/:id para remover
// FUTURO AUTENTICAÇÃO: Middleware de verificação de token JWT
// FUTURO ANALYTICS: Registrar source/medium de cada lead (UTM params)
// =============================================================
