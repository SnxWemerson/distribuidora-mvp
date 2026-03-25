// =============================================================
// ARQUIVO: public/script.js
// FUNÇÃO: Toda a lógica interativa do frontend
// RECEBE: Ações do usuário (cliques, preenchimento de formulário)
// ENVIA: Dados para a API backend (POST /api/leads)
// =============================================================
//
// ANALOGIA: Se o HTML é o esqueleto e o CSS é a roupa,
// o script.js é o CÉREBRO do frontend — ele faz as coisas acontecerem.
//
// CONEXÕES:
//   ← Carregado por: index.html (última tag <script>)
//   → Faz chamadas para: API backend em /api/leads
//   ↔ Usa: localStorage do navegador para lembrar o usuário
//   → Redireciona para: WhatsApp via link wa.me
//
// FLUXO PRINCIPAL:
//   1. Usuário clica no botão
//   2. Verificar se já preencheu antes (localStorage)
//   3. Se não → abre formulário (modal)
//   4. Usuário preenche nome + telefone
//   5. Enviar para a API → salvar no CSV
//   6. Salvar no localStorage
//   7. Abrir WhatsApp com mensagem personalizada
// =============================================================

// --- CONFIGURAÇÕES ---
// PERSONALIZE: troque pelo número real do WhatsApp da sua distribuidora
// Formato: código do país + DDD + número (sem +, -, espaços, parênteses)
const WHATSAPP_NUMERO = '5562991817811'; // Exemplo: 55 (Brasil) + 11 (DDD) + número

// Mensagem padrão enviada quando o usuário abre o WhatsApp
// {nome} será substituído pelo nome real do usuário
const WHATSAPP_MENSAGEM_PADRAO = 'Olá! Meu nome é {nome} e gostaria de receber uma cotação.';

// Chave usada para salvar/ler dados no localStorage
// Use nomes únicos para evitar conflitos com outros sites
const LOCALSTORAGE_CHAVE = 'distribuidora_lead_v1';

// URL da API backend
const API_URL = '/api/leads';

// =============================================================
// FUNÇÃO PRINCIPAL: abrirFormularioOuWhatsApp
// Chamada por: onclick dos botões no index.html
// =============================================================
//
// ENTRADA: nenhuma (dispara pelo clique)
// PROCESSAMENTO:
//   - Verifica se o lead já foi registrado no localStorage
//   - Se sim: abre WhatsApp diretamente
//   - Se não: abre o formulário modal
// SAÍDA: nenhuma (efeito colateral: abre modal ou abre WhatsApp)
//
function abrirFormularioOuWhatsApp() {

  // Tenta ler os dados do localStorage
  const leadSalvo = obterLeadLocal();

  if (leadSalvo) {
    // Usuário já preencheu antes → vai direto para o WhatsApp!
    console.log('✅ Lead já registrado, abrindo WhatsApp...');
    abrirWhatsApp(leadSalvo.nome);
  } else {
    // Primeira visita → mostra o formulário
    console.log('🆕 Primeiro acesso, abrindo formulário...');
    abrirModal();
  }
}

// =============================================================
// FUNÇÃO: enviarFormulario
// Chamada por: onsubmit do formulário no index.html
// =============================================================
//
// ENTRADA: event (objeto do evento submit do formulário)
// PROCESSAMENTO:
//   1. Impede o comportamento padrão (recarregar a página)
//   2. Lê os valores dos campos
//   3. Envia para a API
//   4. Salva no localStorage
//   5. Abre o WhatsApp
// SAÍDA: nenhuma (efeitos colaterais: chamada à API, localStorage, WhatsApp)
//
async function enviarFormulario(event) {
  // Impede o comportamento padrão do formulário (que seria recarregar a página)
  event.preventDefault();

  // Lê os valores dos campos do formulário
  const nome = document.getElementById('campoNome').value.trim();
  const telefone = document.getElementById('campoTelefone').value.trim();

  // Validação simples no frontend (o backend valida de novo por segurança)
  if (!nome || nome.length < 2) {
    mostrarErro('Por favor, informe seu nome completo.');
    return;
  }

  if (!telefone || telefone.replace(/\D/g, '').length < 10) {
    mostrarErro('Por favor, informe um telefone válido com DDD.');
    return;
  }

  // Esconde erro anterior (se houver)
  esconderErro();

  // Ativa estado de loading no botão
  definirLoadingBotao(true);

  try {
    // --- ENVIAR PARA A API ---
    // Faz uma requisição POST para o backend com os dados do lead
    console.log(`📤 Enviando lead: nome="${nome}", telefone="${telefone}"`);

    const resposta = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json' // diz ao backend que estamos enviando JSON
      },
      body: JSON.stringify({ nome, telefone }) // converte o objeto JavaScript para string JSON
    });

    // Converte a resposta do backend de JSON para objeto JavaScript
    const dados = await resposta.json();

    if (dados.sucesso) {
      // --- SUCESSO! ---
      console.log('✅ Lead salvo com sucesso!');

      // Salva os dados no localStorage para não pedir de novo
      salvarLeadLocal({ nome, telefone });

      // Fecha o formulário
      fecharModalDireto();

      // Pequena pausa para o usuário ver a tela e depois abre o WhatsApp
      setTimeout(() => {
        abrirWhatsApp(nome);
      }, 500);

    } else {
      // Backend retornou erro de validação
      mostrarErro(dados.mensagem || 'Erro ao enviar. Tente novamente.');
    }

  } catch (erro) {
    // Erro de rede (servidor offline, sem internet, etc.)
    console.error('❌ Erro de rede:', erro);
    mostrarErro('Sem conexão com o servidor. Verifique sua internet.');

    // FALLBACK: mesmo com erro, tenta abrir o WhatsApp
    // (não queremos perder o lead por causa de um erro técnico!)
    console.log('🔄 Fallback: abrindo WhatsApp mesmo com erro...');
    setTimeout(() => {
      fecharModalDireto();
      abrirWhatsApp(nome);
    }, 2000);

  } finally {
    // 'finally' sempre executa, com sucesso ou erro
    definirLoadingBotao(false);
  }
}

// =============================================================
// FUNÇÃO: abrirWhatsApp
// =============================================================
//
// ENTRADA: nome (string) — nome do usuário para personalizar a mensagem
// PROCESSAMENTO: monta o link do WhatsApp com número e mensagem codificada
// SAÍDA: abre nova aba com o WhatsApp
//
function abrirWhatsApp(nome) {
  // Personaliza a mensagem com o nome do usuário
  const mensagem = WHATSAPP_MENSAGEM_PADRAO.replace('{nome}', nome || 'cliente');

  // encodeURIComponent: converte caracteres especiais para URL
  // Exemplo: "Olá João!" → "Ol%C3%A1%20Jo%C3%A3o!"
  const mensagemCodificada = encodeURIComponent(mensagem);

  // Monta o link do WhatsApp
  // wa.me é o link oficial do WhatsApp para chats diretos
  const linkWhatsApp = `https://wa.me/${WHATSAPP_NUMERO}?text=${mensagemCodificada}`;

  console.log(`📱 Abrindo WhatsApp: ${linkWhatsApp}`);

  // Abre em nova aba para não fechar o site
  window.open(linkWhatsApp, '_blank');

  // FUTURO ANALYTICS: registrar evento de conversão aqui
  // gtag('event', 'whatsapp_click', { event_category: 'lead', event_label: 'landing_page' });
}

// =============================================================
// FUNÇÕES DE CONTROLE DO MODAL
// =============================================================

/**
 * abrirModal
 * ENTRADA: nenhuma
 * PROCESSAMENTO: adiciona classe 'ativo' ao overlay
 * SAÍDA: modal aparece na tela
 */
function abrirModal() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.add('ativo');

  // Coloca o foco no primeiro campo para facilitar preenchimento
  setTimeout(() => {
    document.getElementById('campoNome').focus();
  }, 300);

  // Impede scroll da página atrás do modal
  document.body.style.overflow = 'hidden';
}

/**
 * fecharModalDireto
 * ENTRADA: nenhuma
 * PROCESSAMENTO: remove classe 'ativo'
 * SAÍDA: modal desaparece
 */
function fecharModalDireto() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('ativo');
  document.body.style.overflow = ''; // restaura scroll
}

/**
 * fecharModal
 * ENTRADA: event (clique no overlay)
 * PROCESSAMENTO: fecha apenas se o clique foi no fundo (não no modal em si)
 * SAÍDA: modal fecha se clicou fora dele
 */
function fecharModal(event) {
  // Verifica se o clique foi diretamente no overlay (fundo escuro)
  // e não em algum elemento filho (o modal em si)
  if (event.target === document.getElementById('modalOverlay')) {
    fecharModalDireto();
  }
}

// Fecha o modal ao pressionar Escape
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    fecharModalDireto();
  }
});

// =============================================================
// FUNÇÕES DE LOCALSTORAGE
// Usamos localStorage para lembrar que o usuário já preencheu o formulário
// Assim não pedimos os dados toda vez que ele clica
// =============================================================

/**
 * salvarLeadLocal
 * ENTRADA: objeto { nome, telefone }
 * PROCESSAMENTO: serializa para JSON e salva no localStorage
 * SAÍDA: nenhuma (salva no navegador do usuário)
 */
function salvarLeadLocal(lead) {
  const dadosParaSalvar = {
    ...lead, // spread: copia todas as propriedades do objeto lead
    dataRegistro: new Date().toISOString() // ISO format: "2025-01-15T10:30:00.000Z"
  };

  // JSON.stringify: converte objeto para string (localStorage só aceita strings)
  localStorage.setItem(LOCALSTORAGE_CHAVE, JSON.stringify(dadosParaSalvar));
  console.log('💾 Lead salvo no localStorage:', dadosParaSalvar);
}

/**
 * obterLeadLocal
 * ENTRADA: nenhuma
 * PROCESSAMENTO: lê do localStorage e converte de JSON para objeto
 * SAÍDA: objeto { nome, telefone, dataRegistro } ou null se não existir
 */
function obterLeadLocal() {
  const dadosBrutos = localStorage.getItem(LOCALSTORAGE_CHAVE);

  if (!dadosBrutos) {
    return null; // não tem nada salvo
  }

  try {
    // JSON.parse: converte string para objeto JavaScript
    return JSON.parse(dadosBrutos);
  } catch (erro) {
    // Se o dado estiver corrompido, remove e retorna null
    console.warn('⚠️ Dados corrompidos no localStorage, removendo...');
    localStorage.removeItem(LOCALSTORAGE_CHAVE);
    return null;
  }
}

// =============================================================
// FUNÇÕES DE UI (interface)
// =============================================================

/**
 * mostrarErro
 * ENTRADA: mensagem (string)
 * PROCESSAMENTO: exibe a div de erro com a mensagem
 * SAÍDA: erro visível na tela
 */
function mostrarErro(mensagem) {
  const divErro = document.getElementById('mensagemErro');
  divErro.textContent = mensagem;
  divErro.style.display = 'block';
}

/**
 * esconderErro
 * ENTRADA: nenhuma
 * PROCESSAMENTO: esconde a div de erro
 * SAÍDA: erro some da tela
 */
function esconderErro() {
  const divErro = document.getElementById('mensagemErro');
  divErro.style.display = 'none';
}

/**
 * definirLoadingBotao
 * ENTRADA: ativo (boolean) — true = mostra loading, false = mostra texto normal
 * PROCESSAMENTO: alterna entre texto normal e spinner de loading
 * SAÍDA: botão de enviar muda de aparência
 */
function definirLoadingBotao(ativo) {
  const botao = document.getElementById('btnEnviar');
  const textoNormal = document.getElementById('btnEnviarTexto');
  const textoLoading = document.getElementById('btnEnviarLoading');

  botao.disabled = ativo;
  textoNormal.style.display = ativo ? 'none' : 'inline-flex';
  textoLoading.style.display = ativo ? 'inline' : 'none';
}

// =============================================================
// INICIALIZAÇÃO
// Roda quando a página carrega completamente
// =============================================================
document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 Script da Distribuidora carregado!');

  // Formata o campo de telefone enquanto o usuário digita
  const campoTelefone = document.getElementById('campoTelefone');
  if (campoTelefone) {
    campoTelefone.addEventListener('input', formatarTelefone);
  }

  // Debug: mostra se já tem lead no localStorage
  const leadExistente = obterLeadLocal();
  if (leadExistente) {
    console.log(`ℹ️ Lead existente encontrado: ${leadExistente.nome}`);
  }
});

/**
 * formatarTelefone
 * ENTRADA: event (input do usuário no campo de telefone)
 * PROCESSAMENTO: aplica máscara (11) 9 8765-4321 enquanto digita
 * SAÍDA: campo formatado visualmente
 */
function formatarTelefone(event) {
  let valor = event.target.value.replace(/\D/g, ''); // remove não-dígitos

  // Aplica formatação progressiva
  if (valor.length <= 10) {
    // Telefone fixo: (11) 8765-4321
    valor = valor.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
  } else {
    // Celular: (11) 9 8765-4321
    valor = valor.replace(/(\d{2})(\d{1})(\d{4})(\d{0,4})/, '($1) $2 $3-$4');
  }

  event.target.value = valor;
}

// =============================================================
// FUTURO ANALYTICS:
// Adicionar rastreamento de eventos:
// - Clique no botão (funil de conversão)
// - Abertura do modal
// - Início do preenchimento
// - Abandono do formulário
// - Conversão completa
//
// FUTURO AUTOMAÇÃO:
// Após salvar o lead, disparar:
// - Email de confirmação ao usuário
// - Notificação ao vendedor (Telegram bot)
// - Entrada no pipeline do CRM
//
// FUTURO A/B TEST:
// Testar diferentes headlines e CTAs
// para otimizar taxa de conversão
// =============================================================
