// =============================================================
// ARQUIVO: server/storage.js
// FUNÇÃO: Responsável por SALVAR e LER os dados dos leads
// RECEBE: Objeto lead de routes.js
// ENVIA: Dados persistidos no arquivo leads.csv
// =============================================================
//
// ANALOGIA: O storage.js é o ARQUIVO FÍSICO da loja —
// o lugar onde ficam guardadas todas as fichas dos clientes.
//
// FASE ATUAL: Salva em CSV (arquivo de texto simples)
// FASE 2: Google Sheets (comentado abaixo)
// FASE 3: Banco de dados / CRM (comentado abaixo)
//
// CONEXÕES:
//   ← Chamado por: ./routes.js
//   → Grava em: ../leads.csv (criado automaticamente)
// =============================================================

// 'fs' (File System) é o módulo nativo do Node.js para ler/escrever arquivos
const fs = require('fs');

// 'path' resolve caminhos de arquivo de forma segura (funciona no Windows e Linux)
const path = require('path');

// --- CONFIGURAÇÃO DO ARQUIVO CSV ---
// O arquivo leads.csv fica na raiz do projeto (um nível acima de /server)
const CAMINHO_CSV = path.join(__dirname, '..', 'leads.csv');

// Cabeçalho do CSV: define as colunas que teremos
const CABECALHO_CSV = 'nome,telefone,dataHora,origem\n';

// =============================================================
// FASE 1: ARMAZENAMENTO EM CSV
// =============================================================

/**
 * salvarLead
 * ENTRADA: objeto lead { nome, telefone, dataHora, origem }
 * PROCESSAMENTO: converte para linha CSV e appenda no arquivo
 * SAÍDA: Promise (resolve = sucesso, reject = erro)
 */
async function salvarLead(lead) {

  // --- CRIAR ARQUIVO COM CABEÇALHO (se ainda não existir) ---
  if (!fs.existsSync(CAMINHO_CSV)) {
    fs.writeFileSync(CAMINHO_CSV, CABECALHO_CSV, 'utf8');
    console.log(`📄 Arquivo CSV criado em: ${CAMINHO_CSV}`);
  }

  // --- FORMATAR A LINHA DO CSV ---
  // Envolvemos campos em aspas duplas para lidar com vírgulas nos dados
  // Exemplo de linha: "João Silva","11987654321","23/03/2025 10:30","landing_page"
  const linhaCsv = `"${lead.nome}","${lead.telefone}","${lead.dataHora}","${lead.origem}"\n`;

  // --- ESCREVER NO ARQUIVO ---
  // 'a' = append (adiciona no final sem apagar o que existe)
  return new Promise((resolve, reject) => {
    fs.appendFile(CAMINHO_CSV, linhaCsv, 'utf8', (erro) => {
      if (erro) {
        reject(erro);
      } else {
        console.log(`💾 Lead salvo no CSV: ${lead.nome} - ${lead.telefone}`);
        resolve();
      }
    });
  });
}

/**
 * buscarLeads
 * ENTRADA: nenhuma
 * PROCESSAMENTO: lê o CSV e converte para array de objetos
 * SAÍDA: Promise com array de leads [{ nome, telefone, dataHora, origem }]
 */
async function buscarLeads() {

  // Se o arquivo não existe, retorna lista vazia
  if (!fs.existsSync(CAMINHO_CSV)) {
    return [];
  }

  return new Promise((resolve, reject) => {
    fs.readFile(CAMINHO_CSV, 'utf8', (erro, conteudo) => {
      if (erro) {
        reject(erro);
        return;
      }

      // Divide o arquivo em linhas
      const linhas = conteudo.trim().split('\n');

      // Remove o cabeçalho (primeira linha)
      const linhasDados = linhas.slice(1);

      // Converte cada linha CSV em um objeto JavaScript
      const leads = linhasDados
        .filter(linha => linha.trim() !== '') // ignora linhas vazias
        .map(parsearLinhaCSV);

      resolve(leads);
    });
  });
}

/**
 * parsearLinhaCSV
 * ENTRADA: string de uma linha CSV (ex: '"João","11987654321","01/01/2024","landing_page"')
 * PROCESSAMENTO: divide a linha respeitando as aspas
 * SAÍDA: objeto { nome, telefone, dataHora, origem }
 */
function parsearLinhaCSV(linha) {
  // Remove as aspas duplas e divide por vírgula
  const campos = linha
    .split('","')
    .map(campo => campo.replace(/^"|"$/g, '').trim());

  return {
    nome: campos[0] || '',
    telefone: campos[1] || '',
    dataHora: campos[2] || '',
    origem: campos[3] || ''
  };
}

// Exporta as funções para serem usadas em routes.js
module.exports = { salvarLead, buscarLeads };


// =============================================================
// FUTURO GOOGLE SHEETS: FASE 2
// =============================================================
//
// Para usar Google Sheets como banco de dados:
//
// 1. Instalar: npm install googleapis
//
// 2. Criar credenciais no Google Cloud Console
//
// 3. Substituir a função salvarLead por:
//
// const { google } = require('googleapis');
//
// async function salvarLeadSheets(lead) {
//   const auth = new google.auth.GoogleAuth({
//     keyFile: 'credenciais.json',
//     scopes: ['https://www.googleapis.com/auth/spreadsheets'],
//   });
//   const sheets = google.sheets({ version: 'v4', auth });
//   await sheets.spreadsheets.values.append({
//     spreadsheetId: 'SEU_SPREADSHEET_ID',
//     range: 'Leads!A:D',
//     valueInputOption: 'USER_ENTERED',
//     resource: {
//       values: [[lead.nome, lead.telefone, lead.dataHora, lead.origem]]
//     }
//   });
// }
//
// FUTURO GOOGLE SHEETS: FIM DA FASE 2
// =============================================================


// =============================================================
// FUTURO BANCO DE DADOS: FASE 3
// =============================================================
//
// Para usar um banco de dados real (SQLite → PostgreSQL):
//
// 1. SQLite (simples, sem servidor):
//    npm install better-sqlite3
//
//    const db = require('better-sqlite3')('leads.db');
//    db.exec(`CREATE TABLE IF NOT EXISTS leads (
//      id INTEGER PRIMARY KEY AUTOINCREMENT,
//      nome TEXT NOT NULL,
//      telefone TEXT NOT NULL,
//      dataHora TEXT,
//      origem TEXT
//    )`);
//    const stmt = db.prepare('INSERT INTO leads VALUES (?,?,?,?)');
//    stmt.run(lead.nome, lead.telefone, lead.dataHora, lead.origem);
//
// 2. PostgreSQL (produção real):
//    npm install pg
//    (requer servidor PostgreSQL rodando)
//
// FUTURO BANCO DE DADOS: FIM DA FASE 3
// =============================================================


// =============================================================
// FUTURO CRM: FASE 4
// =============================================================
//
// Para evoluir para um CRM completo:
//
// ESTRUTURA DE DADOS ADICIONAL:
// - status: 'novo' | 'contatado' | 'negociando' | 'fechado' | 'perdido'
// - responsavel: nome do vendedor
// - anotacoes: histórico de contatos
// - valor: valor da negociação
// - dataCriacao, dataAtualizacao
//
// INTEGRAÇÕES:
// - Webhook para notificar vendedores (Slack, Telegram)
// - Email automático de boas-vindas (Nodemailer)
// - Dashboard de métricas (Chart.js)
// - Exportação para Excel (xlsx)
//
// FUTURO CRM: FIM DA FASE 4
// =============================================================
