/**
 * ================================================================
 * script.js — Lá Ele Distribuidora
 * Responsável por:
 *   1. Configuração (WhatsApp, produtos)
 *   2. Renderização do catálogo e categorias
 *   3. Countdown da promoção
 *   4. Scroll reveal (animação ao entrar na tela)
 *   5. Header scroll (adiciona classe .scrolled)
 *   6. Atualização do ano no footer
 * ================================================================
 */

'use strict';

/* ================================================================
   ⚠️  CONFIGURAÇÃO — ALTERE AQUI
   ================================================================ */

/**
 * NÚMERO DO WHATSAPP
 * Formato: código do país + DDD + número, sem espaços ou símbolos
 * Exemplo Brasil: 55 + 62 + 999999999 → '5562999999999'
 */
const WA_NUMBER = '556200000000'; // ⚠️ TROQUE pelo número real

/**
 * MENSAGEM PADRÃO enviada ao abrir o WhatsApp
 * Será codificada automaticamente para URL
 */
const WA_MSG_DEFAULT = 'Olá, quero pedir bebidas. Pode me ajudar?';

/**
 * Gera a mensagem de pedido de um produto específico
 * @param {string} nome  — nome do produto
 * @param {string} preco — preço formatado (ex: "12,90")
 * @returns {string}
 */
const WA_MSG_PRODUTO = (nome, preco) =>
  `Olá! Vim pelo site e quero pedir:\n\n🍺 *${nome}* — R$ ${preco}\n\nPode confirmar disponibilidade?`;


/* ================================================================
   ⚠️  PRODUTOS — ADICIONE, REMOVA OU EDITE AQUI
   Cada produto tem:
     - id       : número único (não repita)
     - cat      : categoria ('cervejas' | 'refrigerantes' | 'destilados' | 'promocoes')
     - nome     : nome exibido no card
     - desc     : linha de detalhe (ex: volume, unidade)
     - preco    : preço atual (string, ex: '4,50')
     - precoAnt : preço antigo para tachar (null = não exibe)
     - emoji    : representação visual do produto (substitua por <img> se quiser foto)
     - promo    : true/false — exibe badge "🔥 PROMO"
   ================================================================ */
const PRODUCTS = [
  /* ─── CERVEJAS ─── */
  {
    id: 1, cat: 'cervejas',
    nome: 'Brahma Lata 350ml', desc: 'Unidade · Pilsen',
    preco: '4,50', precoAnt: null,
    emoji: '🍺', promo: false,
  },
  {
    id: 2, cat: 'cervejas',
    nome: 'Skol Lata 350ml', desc: 'Unidade · Pilsen',
    preco: '3,99', precoAnt: null,
    emoji: '🍺', promo: false,
  },
  {
    id: 3, cat: 'cervejas',
    nome: 'Heineken 330ml', desc: 'Long Neck · Lager',
    preco: '7,90', precoAnt: null,
    emoji: '🍻', promo: false,
  },
  {
    id: 4, cat: 'cervejas',
    nome: 'Budweiser 350ml', desc: 'Unidade · Lager',
    preco: '5,49', precoAnt: null,
    emoji: '🍺', promo: false,
  },

  /* ─── REFRIGERANTES ─── */
  {
    id: 5, cat: 'refrigerantes',
    nome: 'Coca-Cola 350ml', desc: 'Lata',
    preco: '4,00', precoAnt: null,
    emoji: '🥤', promo: false,
  },
  {
    id: 6, cat: 'refrigerantes',
    nome: 'Coca-Cola 2L', desc: 'Garrafa',
    preco: '8,90', precoAnt: null,
    emoji: '🥤', promo: false,
  },
  {
    id: 7, cat: 'refrigerantes',
    nome: 'Guaraná Antarctica 350ml', desc: 'Lata',
    preco: '3,50', precoAnt: null,
    emoji: '🥤', promo: false,
  },
  {
    id: 8, cat: 'refrigerantes',
    nome: 'RedBull Energy 250ml', desc: 'Lata · Energy Drink',
    preco: '12,90', precoAnt: null,
    emoji: '⚡', promo: false,
  },

  /* ─── DESTILADOS ─── */
  {
    id: 9, cat: 'destilados',
    nome: 'Vodka Smirnoff 600ml', desc: 'Garrafa',
    preco: '34,90', precoAnt: null,
    emoji: '🥃', promo: false,
  },
  {
    id: 10, cat: 'destilados',
    nome: 'Cachaça Ypióca 700ml', desc: 'Garrafa',
    preco: '22,90', precoAnt: null,
    emoji: '🍶', promo: false,
  },
  {
    id: 11, cat: 'destilados',
    nome: "Jack Daniel's 375ml", desc: 'Garrafa · Whisky',
    preco: '89,90', precoAnt: null,
    emoji: '🥃', promo: false,
  },

  /* ─── PROMOÇÕES ─── */
  {
    id: 12, cat: 'promocoes',
    nome: 'Fardo Skol 350ml', desc: '12 unidades',
    preco: '44,90', precoAnt: '56,00',
    emoji: '🍺', promo: true,
  },
  {
    id: 13, cat: 'promocoes',
    nome: 'Combo Heineken ×6', desc: '6× Long Neck 330ml',
    preco: '42,90', precoAnt: '52,00',
    emoji: '🍻', promo: true,
  },
  {
    id: 14, cat: 'promocoes',
    nome: 'Kit Churrasco', desc: 'Cerveja + 2 Gelos',
    preco: '69,90', precoAnt: '89,90',
    emoji: '🎉', promo: true,
  },
];


/* ================================================================
   ⚠️  CATEGORIAS — altere labels e ícones se necessário
   ================================================================ */
const CATEGORIES = [
  { key: 'todos',         label: 'Todos',        icon: 'fas fa-th'          },
  { key: 'cervejas',      label: 'Cervejas',     icon: 'fas fa-beer'        },
  { key: 'refrigerantes', label: 'Refrigerantes',icon: 'fas fa-glass-water' },
  { key: 'destilados',    label: 'Destilados',   icon: 'fas fa-wine-bottle' },
  { key: 'promocoes',     label: '🔥 Promos',    icon: ''                   },
];


/* ================================================================
   HELPERS
   ================================================================ */

/**
 * Monta link de WhatsApp
 * @param {string} msg — mensagem a ser enviada
 * @returns {string}   — URL completa do wa.me
 */
function waLink(msg) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

/**
 * Cria elemento HTML a partir de string
 * @param {string} html
 * @returns {HTMLElement}
 */
function el(html) {
  const div = document.createElement('div');
  div.innerHTML = html.trim();
  return div.firstElementChild;
}

/**
 * Seleciona elemento ou lança erro descritivo
 * @param {string} selector
 * @returns {HTMLElement}
 */
function qs(selector) {
  const found = document.querySelector(selector);
  if (!found) console.warn(`[script.js] Elemento não encontrado: "${selector}"`);
  return found;
}


/* ================================================================
   CATÁLOGO — renderização de abas e cards
   ================================================================ */

/** Estado da categoria ativa */
let activeCategory = 'todos';

/**
 * Renderiza as abas de categoria no DOM
 * @param {string} activeCat — chave da categoria ativa
 */
function renderTabs(activeCat) {
  const container = qs('#catalogTabs');
  if (!container) return;

  container.innerHTML = '';

  CATEGORIES.forEach(({ key, label, icon }) => {
    const btn = document.createElement('button');
    btn.className  = `catalog__tab${key === activeCat ? ' is-active' : ''}`;
    btn.role       = 'tab';
    btn.setAttribute('aria-selected', key === activeCat);
    btn.dataset.cat = key;
    btn.innerHTML  = `
      ${icon ? `<i class="${icon}" aria-hidden="true"></i>` : ''}
      ${label}
    `;

    btn.addEventListener('click', () => {
      activeCategory = key;
      renderTabs(key);
      renderProducts(key);
    });

    container.appendChild(btn);
  });
}

/**
 * Renderiza os cards de produtos filtrados por categoria
 * @param {string} cat — chave da categoria
 */
function renderProducts(cat) {
  const grid = qs('#catalogGrid');
  if (!grid) return;

  const list = cat === 'todos'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.cat === cat);

  // Estado vazio
  if (!list.length) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--color-text-3);">
        <i class="fas fa-box-open" style="font-size:2.5rem;display:block;margin-bottom:14px;"></i>
        Nenhum produto nesta categoria ainda.
      </div>
    `;
    return;
  }

  grid.innerHTML = '';

  list.forEach(product => {
    const card = el(`
      <div
        class="product-card${product.promo ? ' product-card--promo' : ''} reveal"
        role="listitem"
      >
        <div class="product-card__img">
          <span class="product-card__emoji" aria-hidden="true">${product.emoji}</span>
        </div>
        <div class="product-card__body">
          <p class="product-card__name" title="${product.nome}">${product.nome}</p>
          <p class="product-card__desc">${product.desc}</p>
          <div class="product-card__footer">
            <div class="product-card__price-wrap">
              ${product.precoAnt
                ? `<span class="product-card__price-old">R$ ${product.precoAnt}</span>`
                : ''}
              <span class="product-card__price">R$&nbsp;${product.preco}</span>
            </div>
            <a
              href="${waLink(WA_MSG_PRODUTO(product.nome, product.preco))}"
              class="product-card__btn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pedir ${product.nome} pelo WhatsApp"
            >
              <i class="fab fa-whatsapp" aria-hidden="true"></i>
              Pedir
            </a>
          </div>
        </div>
      </div>
    `);

    grid.appendChild(card);
  });

  // Ativa observer nos novos cards
  observeReveal();
}


/* ================================================================
   COUNTDOWN — regressivo até meia-noite de hoje
   ================================================================ */

/**
 * Inicializa o contador regressivo
 * Atualiza a cada segundo os elementos #cdHours, #cdMins, #cdSecs
 */
function initCountdown() {
  const elH = qs('#cdHours');
  const elM = qs('#cdMins');
  const elS = qs('#cdSecs');

  if (!elH || !elM || !elS) return;

  function tick() {
    const now = new Date();

    // Calcula próxima meia-noite
    const midnight = new Date(now);
    midnight.setHours(23, 59, 59, 999);

    const diff = midnight - now;

    if (diff <= 0) {
      // Promoção acabou — reinicia para o dia seguinte
      elH.textContent = '00';
      elM.textContent = '00';
      elS.textContent = '00';
      return;
    }

    const h = Math.floor(diff / 3_600_000);
    const m = Math.floor((diff % 3_600_000) / 60_000);
    const s = Math.floor((diff % 60_000) / 1_000);

    elH.textContent = String(h).padStart(2, '0');
    elM.textContent = String(m).padStart(2, '0');
    elS.textContent = String(s).padStart(2, '0');
  }

  tick(); // executa imediatamente para evitar flash "--"
  setInterval(tick, 1000);
}


/* ================================================================
   SCROLL REVEAL — animação ao entrar na viewport
   ================================================================ */

/**
 * IntersectionObserver reutilizável
 * Adiciona .is-visible aos elementos com .reveal quando ficam visíveis
 */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target); // observa só uma vez
      }
    });
  },
  { threshold: 0.1 }
);

/**
 * Registra todos os elementos .reveal que ainda não foram observados
 * (chamado novamente após renderizar cards dinâmicos)
 */
function observeReveal() {
  document.querySelectorAll('.reveal:not([data-observed])').forEach(el => {
    el.dataset.observed = '1';
    revealObserver.observe(el);
  });
}


/* ================================================================
   HEADER SCROLL — adiciona .scrolled ao fazer scroll
   ================================================================ */
function initHeaderScroll() {
  const header = qs('#header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // aplica estado inicial
}


/* ================================================================
   BARRA DE PROGRESSO DE LEITURA (sutil, no topo)
   ================================================================ */
function initReadingProgress() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    height: 2px;
    width: 0%;
    background: linear-gradient(90deg, var(--color-wa), var(--color-accent));
    z-index: 999;
    transition: width .1s linear;
    pointer-events: none;
  `;
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const max  = document.body.scrollHeight - window.innerHeight;
    const pct  = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = `${pct}%`;
  }, { passive: true });
}


/* ================================================================
   ANO NO FOOTER — atualiza automaticamente
   ================================================================ */
function initYear() {
  const el = qs('#year');
  if (el) el.textContent = new Date().getFullYear();
}


/* ================================================================
   INICIALIZAÇÃO — aguarda o DOM estar pronto
   ================================================================ */
document.addEventListener('DOMContentLoaded', () => {

  // Catálogo
  renderTabs('todos');
  renderProducts('todos');

  // Countdown
  initCountdown();

  // Reveal nos elementos estáticos do HTML
  observeReveal();

  // Header dinâmico
  initHeaderScroll();

  // Barra de progresso de leitura
  initReadingProgress();

  // Ano no footer
  initYear();

  console.log('%c🍺 Lá Ele Distribuidora', 'color:#FFC107;font-size:1.2rem;font-weight:bold;');
  console.log('%c✅ Site carregado. Boa sorte nas vendas!', 'color:#25D366;');
});
