/* T&A Aromas · v1: vitrine + pedido via WhatsApp */

const WHATSAPP_NUMBER = "5561995315307";
/* Embalagem para entrega (Uber Flash / 99 Entregas): adicional fixo. */
const PACKAGING_PRICE = 500;

const FAMILY_LABELS = {
  amadeirado: "Amadeirado",
  floral: "Floral",
  adocicado: "Adocicado",
  citrico: "Cítrico",
  herbal: "Herbal",
};

const SENSATION_LABELS = {
  relaxamento: "Relaxamento",
  foco: "Foco",
  aconchego: "Aconchego",
  energia: "Energia",
};

const SENSATION_HINTS = {
  relaxamento: "Desacelerar, dormir melhor, baixar o ritmo.",
  foco: "Trabalhar, ler, manter a cabeça limpa.",
  aconchego: "Sala quente, casa cheia, fim de tarde.",
  energia: "Acordar, receber, começar o dia.",
};

/* Cada essência traz família, sensações, intensidade (1–5), notas e descrição. */
const SCENTS = [
  {
    id: "scent-cha-branco",
    name: "Chá Branco",
    family: "floral",
    sensations: ["relaxamento", "aconchego"],
    topNotes: ["Bergamota", "Pera de água"],
    heartNotes: ["Chá branco", "Jasmim"],
    baseNotes: ["Algodão", "Musgo branco"],
    intensity: 3,
    description: "Limpo e luminoso, como roupa de linho secando ao sol da manhã.",
  },
  {
    id: "scent-bambu",
    name: "Bambu",
    family: "amadeirado",
    sensations: ["foco", "energia"],
    topNotes: ["Folha verde", "Lima"],
    heartNotes: ["Bambu", "Vetiver suave"],
    baseNotes: ["Cedro claro", "Musgo"],
    intensity: 3,
    description: "Verde, vertical e silencioso. O aroma de uma casa em ordem.",
  },
  {
    id: "scent-flor-de-algodao",
    name: "Flor de Algodão",
    family: "floral",
    sensations: ["aconchego", "relaxamento"],
    topNotes: ["Pera", "Flor de laranjeira"],
    heartNotes: ["Algodão", "Lavanda suave"],
    baseNotes: ["Baunilha branca", "Almíscar"],
    intensity: 2,
    description: "Aconchego de lençóis limpos. Suave o bastante para o quarto.",
  },
  {
    id: "scent-baunilha",
    name: "Baunilha",
    family: "adocicado",
    sensations: ["aconchego", "relaxamento"],
    topNotes: ["Caramelo claro"],
    heartNotes: ["Baunilha bourbon", "Tonka"],
    baseNotes: ["Benjoim", "Sândalo"],
    intensity: 4,
    description: "Doce sem ser infantil. Calor de cozinha ao fim da tarde.",
  },
  {
    id: "scent-cafe",
    name: "Café & Baunilha",
    family: "adocicado",
    sensations: ["energia", "foco"],
    topNotes: ["Grão torrado", "Cardamomo"],
    heartNotes: ["Café coado", "Cacau amargo"],
    baseNotes: ["Tonka", "Patchouli"],
    intensity: 4,
    description: "Torra fresca e cacau. Para começar o dia com intenção.",
  },
  {
    id: "scent-black-amber",
    name: "Black Amber",
    family: "amadeirado",
    sensations: ["aconchego"],
    topNotes: ["Pimenta rosa", "Bergamota"],
    heartNotes: ["Âmbar negro", "Incenso"],
    baseNotes: ["Oud", "Baunilha negra"],
    intensity: 5,
    description: "Escuro, resinoso, noturno. O aroma que fica na sala depois da visita.",
  },
  {
    id: "scent-patchouli",
    name: "Patchouli",
    family: "amadeirado",
    sensations: ["relaxamento", "foco"],
    topNotes: ["Laranja amarga"],
    heartNotes: ["Patchouli", "Gerânio"],
    baseNotes: ["Vetiver", "Musgo de carvalho"],
    intensity: 5,
    description: "Terroso e profundo. Ancora ambientes grandes e portas abertas.",
  },
  {
    id: "scent-morango-champagne",
    name: "Morango & Champagne",
    family: "adocicado",
    sensations: ["energia"],
    topNotes: ["Morango fresco", "Framboesa"],
    heartNotes: ["Champagne", "Peônia"],
    baseNotes: ["Almíscar", "Açúcar mascavo"],
    intensity: 3,
    description: "Efervescente e alegre. Para dias que pedem celebração.",
  },
  {
    id: "scent-baby",
    name: "Baby",
    family: "adocicado",
    sensations: ["aconchego", "relaxamento"],
    topNotes: ["Bergamota", "Pera"],
    heartNotes: ["Íris", "Rosa branca"],
    baseNotes: ["Baunilha", "Almíscar"],
    intensity: 3,
    description: "Pó de arroz, íris e baunilha. Cheiro de pele limpa, doce sem infantilizar.",
  },
  {
    id: "scent-mel",
    name: "Mel",
    family: "adocicado",
    sensations: ["aconchego", "relaxamento"],
    topNotes: [],
    heartNotes: [],
    baseNotes: [],
    intensity: 3,
    description: "Doçura dourada e macia, como mel morno no fim da tarde.",
  },
  {
    id: "scent-lavanda-baby",
    name: "Lavanda Baby",
    family: "floral",
    sensations: ["relaxamento", "aconchego"],
    topNotes: [],
    heartNotes: [],
    baseNotes: [],
    intensity: 2,
    description: "Lavanda suave em versão delicada, feita para desacelerar.",
  },
  {
    id: "scent-majestic",
    name: "Majhestic & Baunilha",
    family: "floral",
    sensations: ["aconchego", "relaxamento"],
    topNotes: ["Framboesa", "Pera"],
    heartNotes: ["Jasmim", "Rosa"],
    baseNotes: ["Âmbar", "Baunilha"],
    intensity: 4,
    description: "Floral opulento com fundo de âmbar. Para quando a casa recebe visita.",
  },
];

const SCENT_NAMES = SCENTS.map((scent) => scent.name);

/* Velas aromáticas: dois tamanhos medidos pelo copo. */
const CANDLE_SIZES = [
  { id: "150ml", label: "Copo de 150 ml", price: 3000 },
  { id: "265ml", label: "Copo de 265 ml", price: 4000 },
];

/* Kit Celebração: 3 itens (vela + home spray + difusor) ou 2 à escolha,
   com aroma escolhido separadamente para cada item. */
const KIT_CELEBRACAO = {
  id: "prod-kit-natal",
    spec: "Monte com 3 ou 2 itens",
    imageAlt: "Kit Celebração em saquinho de organza ao lado de sacola de presente",
  priceFull: 8900,
  priceDuo: 5900,
  items: {
    vela: { label: "Vela Aromática no copo de 265 ml", scentLabel: "Aroma da vela" },
    "home-spray": { label: "Home Spray 200ml", scentLabel: "Aroma do home spray" },
    difusor: { label: "Difusor de Varetas 250ml", scentLabel: "Aroma do difusor" },
  },
  order: ["vela", "home-spray", "difusor"],
};

const PRODUCTS = [
  {
    id: "prod-vela-180",
    spec: "Cera de coco cremosa · copos de 150 ml e 265 ml",
    imageAlt: "Vela Chá Branco com flor de cera e tampa de madeira",
    name: "Vela Aromática",
    category: "Vela",
    group: "velas",
    price: 3000,
    sizes: CANDLE_SIZES,
    image: "assets/images/vela-cha-branco.webp",
    badge: "Mais vendida",
    description: "Cera de coco cremosa, flor esculpida e tampa de madeira. Escolha o copo de 150 ml ou de 265 ml.",
  },
  {
    id: "prod-vela-escultural",
    spec: "Cera de coco cremosa · copos de 150 ml e 265 ml",
    imageAlt: "Vela com flor de cera esculpida à mão",
    name: "Vela Escultural Flor",
    category: "Vela",
    group: "velas",
    price: 3000,
    sizes: CANDLE_SIZES,
    image: "assets/images/vela-escultural.webp",
    badge: "Feita à mão",
    description: "Flor de cera de coco cremosa esculpida à mão. Escolha o copo de 150 ml ou de 265 ml.",
  },
  {
    id: "prod-vela-nossa-senhora",
    spec: "Cristal gel · somente no copo de 265 ml",
    imageAlt: "Vela de cristal gel Nossa Senhora Aparecida com flocos dourados e tampa dourada",
    name: "Vela Nossa Senhora",
    category: "Vela",
    group: "velas",
    price: 5000,
    fixedSize: { id: "265ml", label: "Copo de 265 ml", price: 5000 },
    image: "assets/images/vela-nossa-senhora.webp",
    badge: null,
    description: "Cera cristal gel com imagem de Nossa Senhora e glitter dourado. Feita somente no copo de 265 ml.",
  },
  {
    id: "prod-vela-vinho",
    spec: "Cera de coco cremosa · copos de 150 ml e 265 ml",
    imageAlt: "Vela cor de vinho com rosa de cera esculpida",
    name: "Vela Vinho",
    category: "Vela",
    group: "velas",
    price: 3000,
    sizes: CANDLE_SIZES,
    image: "assets/images/vela-vinho.webp",
    badge: "Edição limitada",
    description: "Cera de coco cremosa cor de vinho em copo de vidro, com pavio de madeira. Tamanhos de 150 ml ou 265 ml.",
  },
  {
    id: "prod-difusor-250",
    spec: "250 ml · perfuma por até 90 dias",
    imageAlt: "Difusor de varetas com borla prateada",
    name: "Difusor de Varetas",
    category: "Difusor · 250 ml",
    group: "difusores",
    price: 3000,
    image: "assets/images/difusor-250.webp",
    badge: null,
    description: "Varetas de rattan e base alcoólica suave. Perfuma por até 90 dias.",
  },
  {
    id: "prod-home-spray-200",
    spec: "200 ml · têxtil e ambiente",
    name: "Home Spray",
    category: "Home spray · 200 ml",
    group: "home-sprays",
    price: 3500,
    outOfStock: true,
    image: "assets/images/home-spray-200.webp",
    badge: null,
    description: "Têxtil e ambiente. Borrife em almofadas, cortinas e roupa de cama.",
  },
  {
    id: "prod-kit-cha-branco",
    spec: "Vela no copo de 265 ml + sacola e cartão",
    name: "Kit Presente Chá Branco",
    category: "Kit",
    group: "kits",
    price: 5500,
    image: "assets/images/kit-presente-cha-branco.webp",
    badge: "Pronto para presentear",
    description: "Vela aromática no copo de 265 ml, sacola, laço e cartão escrito à mão.",
  },
  {
    id: "prod-kit-mini",
    spec: "Mini vela + mini difusor",
    name: "Kit Mini Aromas",
    category: "Kit",
    group: "kits",
    price: 4500,
    image: "assets/images/kit-mini-aromas.webp",
    badge: null,
    description: "Mini vela e mini difusor em saquinho de organza.",
  },
  {
    id: "prod-kit-natal",
    name: "Kit Celebração",
    category: "Kit",
    group: "kits",
    price: 8900,
    image: "assets/images/kit-celebracao.webp",
    badge: "Monte do seu jeito",
    description:
      "Vela no copo de 265 ml, home spray e difusor em sacola de presente. Escolha 3 ou 2 itens e o aroma de cada um.",
  },
];

const GROUPS = {
  velas: {
    label: "Velas",
    heading: "Velas do ateliê",
    ids: ["prod-vela-180", "prod-vela-escultural", "prod-vela-vinho", "prod-vela-nossa-senhora"],
  },
  difusores: {
    label: "Difusores",
    heading: "Difusores do ateliê",
    ids: ["prod-difusor-250"],
  },
  "home-sprays": {
    label: "Home Sprays",
    heading: "Home Sprays do ateliê",
    ids: ["prod-home-spray-200"],
  },
  kits: {
    label: "Kits",
    heading: "Kits do ateliê",
    ids: ["prod-kit-cha-branco", "prod-kit-mini", "prod-kit-natal"],
  },
};

/* Navegação por ocasião (estudo de conversão: Zen & Estilo / Ilumine
   organizam por ocasião além de categoria). Só produtos existentes. */
const OCCASIONS = {
  presentear: {
    label: "Para presentear",
    heading: "Para presentear",
    ids: ["prod-kit-natal", "prod-kit-cha-branco", "prod-kit-mini", "prod-vela-escultural", "prod-vela-nossa-senhora"],
  },
  relaxar: {
    label: "Para relaxar",
    heading: "Para relaxar",
    ids: ["prod-vela-180", "prod-vela-vinho", "prod-difusor-250", "prod-home-spray-200"],
  },
  casa: {
    label: "Para a casa toda",
    heading: "Para a casa toda",
    ids: ["prod-difusor-250", "prod-home-spray-200", "prod-vela-180"],
  },
};

const DEFAULT_FAVORITES = ["prod-vela-180", "prod-difusor-250", "prod-kit-natal"];

const byId = new Map(PRODUCTS.map((product) => [product.id, product]));
const grid = document.querySelector("#product-grid");
const gridEmpty = document.querySelector("#grid-empty");
const favoritesTitle = document.querySelector("#favorites-title");
const productCount = document.querySelector("#product-count");
const showAllButton = document.querySelector("[data-show-all]");
const dialog = document.querySelector("#order-dialog");
const scentFieldset = document.querySelector("#scent-fieldset");
const sizeFieldset = document.querySelector("#size-fieldset");
const sizeGrid = document.querySelector("#size-grid");
const sizeLegend = document.querySelector("#size-legend");
const scentGrid = document.querySelector("#scent-grid");
const kitBuilder = document.querySelector("#kit-builder");
const kitSizeGrid = document.querySelector("#kit-size-grid");
const kitPickFieldset = document.querySelector("#kit-pick-fieldset");
const kitItemGrid = document.querySelector("#kit-item-grid");
const kitScents = document.querySelector("#kit-scents");
const dialogPrice = document.querySelector("#dialog-price");
const kitHint = document.querySelector("#kit-hint");
const qtyValue = document.querySelector("#qty-value");
const dialogSubmit = document.querySelector("#dialog-submit");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let currentFilter = null;
let currentOccasion = null;
let showAll = false;
let activeProduct = null;
let quantity = 1;
let selectedScent = SCENT_NAMES[0];
let selectedSize = null;
let kitSize = 3;
let kitItems = [...KIT_CELEBRACAO.order];
let kitScentsByItem = {};

const scentFilter = { sensation: null, family: null };

const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/* --------------------------------------------------------------------------
   Intensidade
   -------------------------------------------------------------------------- */

function intensityDots(value) {
  const wrap = document.createElement("span");
  wrap.className = "intensity";
  wrap.setAttribute("role", "img");
  wrap.setAttribute("aria-label", `Intensidade ${value} de 5`);
  for (let index = 0; index < 5; index += 1) {
    const dot = document.createElement("span");
    dot.className = index < value ? "intensity-dot is-on" : "intensity-dot";
    wrap.append(dot);
  }
  return wrap;
}

/* --------------------------------------------------------------------------
   Guia das essências
   -------------------------------------------------------------------------- */

const sensationChips = document.querySelector("#sensation-chips");
const familyChips = document.querySelector("#family-chips");
const scentCatalog = document.querySelector("#scent-catalog");
const scentEmpty = document.querySelector("#scent-empty");

function createChip(label, type, value) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "filter-chip";
  button.dataset.filterType = type;
  button.dataset.filterValue = value;
  button.textContent = label;
  return button;
}

function buildScentFilters() {
  if (!sensationChips || !familyChips) return;

  sensationChips.replaceChildren(
    createChip("Todas", "sensation", ""),
    ...Object.keys(SENSATION_LABELS).map((key) =>
      createChip(SENSATION_LABELS[key], "sensation", key),
    ),
  );

  const families = [...new Set(SCENTS.map((scent) => scent.family))];
  familyChips.replaceChildren(
    createChip("Todas", "family", ""),
    ...families.map((key) => (() => { const c = createChip(FAMILY_LABELS[key] || key, "family", key); c.classList.add(`chip--${key}`); return c; })()),
  );
}

function syncScentFilters() {
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    const active = (scentFilter[chip.dataset.filterType] || "") === chip.dataset.filterValue;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
}

function notesRow(label, notes) {
  const row = document.createElement("div");
  row.className = "scent-notes-row";
  const term = document.createElement("dt");
  term.textContent = label;
  const detail = document.createElement("dd");
  detail.textContent = notes.join(", ");
  row.append(term, detail);
  return row;
}

function scentCatalogCard(scent) {
  const card = document.createElement("article");
  card.className = `scent-card scent-card--${scent.family}`;

  const head = document.createElement("div");
  head.className = "scent-card-head";
  const name = document.createElement("h3");
  name.textContent = scent.name;
  const family = document.createElement("span");
  family.className = "scent-family";
  family.textContent = FAMILY_LABELS[scent.family] || scent.family;
  head.append(name, family);

  const intensity = document.createElement("p");
  intensity.className = "scent-intensity";
  const intensityLabel = document.createElement("span");
  intensityLabel.textContent = `Intensidade ${scent.intensity}/5`;
  intensity.append(intensityDots(scent.intensity), intensityLabel);

  const sensations = document.createElement("p");
  sensations.className = "scent-sensations";
  const sensationNames = scent.sensations.map((key) => SENSATION_LABELS[key] || key).join(" · ");
  sensations.innerHTML = `<span class="scent-card-label">Sensação</span>${sensationNames}`;

  const description = document.createElement("p");
  description.className = "scent-description";
  description.textContent = scent.description;

  const details = document.createElement("details");
  details.className = "scent-notes";
  const summary = document.createElement("summary");
  summary.textContent = "Ver notas olfativas";
  const list = document.createElement("dl");
  list.className = "scent-notes-list";
  list.append(
    notesRow("Saída", scent.topNotes),
    notesRow("Corpo", scent.heartNotes),
    notesRow("Fundo", scent.baseNotes),
  );
  details.append(summary, list);

  const hasNotes =
    scent.topNotes.length + scent.heartNotes.length + scent.baseNotes.length > 0;
  card.append(head, intensity, sensations, description, ...(hasNotes ? [details] : []));
  return card;
}

function renderScentCatalog() {
  if (!scentCatalog) return;

  const filtered = SCENTS.filter((scent) => {
    const bySensation =
      !scentFilter.sensation || scent.sensations.includes(scentFilter.sensation);
    const byFamily = !scentFilter.family || scent.family === scentFilter.family;
    return bySensation && byFamily;
  });

  scentCatalog.replaceChildren(...filtered.map(scentCatalogCard));
  if (scentEmpty) scentEmpty.hidden = filtered.length > 0;
  syncScentFilters();
}

function handleScentFilterClick(event) {
  const chip = event.target.closest(".filter-chip");
  if (!chip) return;
  const { filterType, filterValue } = chip.dataset;
  const next = scentFilter[filterType] === filterValue ? "" : filterValue;
  scentFilter[filterType] = next || null;
  renderScentCatalog();
}

if (sensationChips) sensationChips.addEventListener("click", handleScentFilterClick);
if (familyChips) familyChips.addEventListener("click", handleScentFilterClick);

/* --------------------------------------------------------------------------
   Cards de produto
   -------------------------------------------------------------------------- */

function productCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const media = document.createElement("div");
  media.className = "product-media";

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.imageAlt || product.name;
  image.loading = "lazy";
  image.decoding = "async";
  media.append(image);

  if (product.outOfStock) {
    const badge = document.createElement("span");
    badge.className = "product-badge product-badge--stock";
    badge.textContent = "Consulte disponibilidade";
    media.append(badge);
  } else if (product.badge) {
    const badge = document.createElement("span");
    badge.className = "product-badge";
    badge.textContent = product.badge;
    media.append(badge);
  }

  const info = document.createElement("div");
  info.className = "product-info";
  const title = document.createElement("div");
  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product.name;
  const meta = document.createElement("p");
  meta.className = "product-meta";
  meta.textContent = product.category;
  title.append(name, meta);
  const price = document.createElement("p");
  price.className = "product-price";
  if (product.sizes) {
    price.innerHTML = product.sizes
      .map((size) => `${size.label.replace("Copo de ", "")} · ${brl.format(size.price / 100)}`)
      .join("<br>");
  } else {
    price.textContent = brl.format(product.price / 100);
  }
  info.append(title, price);

  const description = document.createElement("p");
  description.className = "product-desc";
  description.textContent = product.description;

  if (product.spec) {
    const spec = document.createElement("p");
    spec.className = "product-spec";
    spec.textContent = product.spec;
    title.append(spec);
  }

  /* Economia do Kit Celebração com os preços atuais: vela no copo de
     265 ml (R$ 40) + home spray (R$ 35) + difusor (R$ 30) = R$ 105. */
  let kitSaving = null;
  if (product.id === KIT_CELEBRACAO.id) {
    const separate =
      CANDLE_SIZES.find((size) => size.id === "265ml").price +
      byId.get("prod-home-spray-200").price +
      byId.get("prod-difusor-250").price;
    kitSaving = document.createElement("p");
    kitSaving.className = "product-saving";
    kitSaving.innerHTML = `Separado sairia <s>${brl.format(separate / 100)}</s> · no kit você economiza <strong>${brl.format((separate - KIT_CELEBRACAO.priceFull) / 100)}</strong>`;
  }

  let order;
  if (product.outOfStock) {
    /* Sem estoque neste período: nada de pedido direto, só consulta. */
    order = document.createElement("a");
    order.className = "product-order product-order--ghost";
    order.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `Olá! Vim pelo site da T&A Aromas. O ${product.name} está disponível para encomenda?`,
    )}`;
    order.target = "_blank";
    order.rel = "noopener noreferrer";
    order.innerHTML = `
      Consulte disponibilidade
      <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6">
        <path d="M3 10h13M11 5l5 5-5 5" />
      </svg>
    `;
  } else {
    order = document.createElement("button");
    order.type = "button";
    order.className = "product-order";
    order.dataset.order = product.id;
    order.innerHTML = `
      Encomendar
      <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6">
        <path d="M10 4v12M4 10h12" />
      </svg>
    `;
  }

  const microcopy = document.createElement("p");
  microcopy.className = "product-microcopy";
  microcopy.textContent = "Feito à mão · pequenos lotes · pedido pelo WhatsApp";

  let stockNote = null;
  if (product.outOfStock) {
    stockNote = document.createElement("p");
    stockNote.className = "product-stock-note";
    stockNote.textContent =
      "Sem estoque neste período de Natal. Não atendemos encomendas imediatas de home spray. Pergunte no WhatsApp e avisamos quando voltar.";
  } else if (product.id === KIT_CELEBRACAO.id) {
    stockNote = document.createElement("p");
    stockNote.className = "product-stock-note";
    stockNote.textContent =
      "O kit inclui home spray, que está sem estoque neste período. Consulte a disponibilidade no WhatsApp ao fechar o pedido.";
  }
  card.append(media, info, description, ...(kitSaving ? [kitSaving] : []), ...(stockNote ? [stockNote] : []), order, microcopy);
  return card;
}

function renderProducts() {
  let products;

  if (showAll) {
    products = PRODUCTS;
  } else if (currentOccasion) {
    products = OCCASIONS[currentOccasion].ids.map((id) => byId.get(id)).filter(Boolean);
  } else if (currentFilter) {
    products = GROUPS[currentFilter].ids.map((id) => byId.get(id)).filter(Boolean);
  } else {
    products = DEFAULT_FAVORITES.map((id) => byId.get(id)).filter(Boolean);
  }

  grid.replaceChildren(...products.map(productCard));
  grid.classList.toggle("is-all", showAll);
  gridEmpty.hidden = products.length > 0;
  if (productCount) productCount.textContent = `[${products.length}]`;
  favoritesTitle.textContent = showAll
    ? "Todos os produtos"
    : currentOccasion
      ? OCCASIONS[currentOccasion].heading
      : currentFilter
        ? GROUPS[currentFilter].heading
        : "Favoritos do ateliê";
  showAllButton.textContent = showAll ? "Mostrar seleção" : "Ver todos os aromas";

  const arrow = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  arrow.setAttribute("viewBox", "0 0 20 20");
  arrow.setAttribute("aria-hidden", "true");
  arrow.setAttribute("fill", "none");
  arrow.setAttribute("stroke", "currentColor");
  arrow.setAttribute("stroke-width", "1.6");
  arrow.innerHTML = '<path d="M3 10h13M11 5l5 5-5 5" />';
  showAllButton.append(arrow);
}

function syncActiveCategory() {
  document.querySelectorAll("[data-category]").forEach((button) => {
    const active = !showAll && button.dataset.category === currentFilter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function syncOccasionChips() {
  document.querySelectorAll("[data-occasion]").forEach((chip) => {
    const active = !showAll && chip.dataset.occasion === currentOccasion;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
}

function setOccasion(occasion) {
  currentOccasion = currentOccasion === occasion ? null : occasion;
  currentFilter = null;
  showAll = false;
  renderProducts();
  syncActiveCategory();
  syncOccasionChips();
}

function setFilter(group, { scroll = false } = {}) {
  currentFilter = group && GROUPS[group] ? group : null;
  currentOccasion = null;
  showAll = false;
  syncOccasionChips();
  renderProducts();
  syncActiveCategory();

  if (scroll) {
    document.querySelector("#favoritos").scrollIntoView({
      behavior: reduceMotion.matches ? "auto" : "smooth",
      block: "start",
    });
  }
}

/* --------------------------------------------------------------------------
   Modal de pedido
   -------------------------------------------------------------------------- */

function isKit() {
  return activeProduct && activeProduct.id === KIT_CELEBRACAO.id;
}

function kitPrice() {
  return kitSize === 3 ? KIT_CELEBRACAO.priceFull : KIT_CELEBRACAO.priceDuo;
}

function activePrice() {
  if (isKit()) return kitPrice();
  return selectedSize ? selectedSize.price : activeProduct.price;
}

function productSizes(product) {
  if (!product || product.id === KIT_CELEBRACAO.id) return [];
  if (product.sizes) return product.sizes;
  if (product.fixedSize) return [product.fixedSize];
  return [];
}

function renderSizeGrid() {
  const sizes = productSizes(activeProduct);
  if (!sizeFieldset || !sizeGrid) return;
  sizeFieldset.hidden = sizes.length === 0;
  if (!sizes.length) return;
  const fixed = Boolean(activeProduct.fixedSize);
  if (sizeLegend) {
    sizeLegend.textContent = fixed ? "Tamanho único" : "Escolha o tamanho do copo";
  }
  sizeGrid.replaceChildren(
    ...sizes.map((size) => {
      const label = document.createElement("label");
      label.className = fixed ? "kit-size-option is-fixed" : "kit-size-option";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "product-size";
      input.value = size.id;
      input.checked = selectedSize && selectedSize.id === size.id;
      input.disabled = fixed;
      const title = document.createElement("strong");
      title.textContent = size.label;
      const detail = document.createElement("span");
      detail.textContent = fixed
        ? `${brl.format(size.price / 100)} · tamanho único`
        : brl.format(size.price / 100);
      label.append(input, title, detail);
      return label;
    }),
  );
}

function activeKitItems() {
  return KIT_CELEBRACAO.order.filter((key) => kitItems.includes(key));
}

function kitIncomplete() {
  return isKit() && kitSize === 2 && kitItems.length < 2;
}

function updateDialogPrice() {
  if (!activeProduct) return;
  const suffix = isKit()
    ? ` · ${kitSize} itens`
    : selectedSize
      ? ` · ${selectedSize.label.toLowerCase()}`
      : "";
  dialogPrice.textContent = `${brl.format(activePrice() / 100)}${suffix}`;
}

function updateSubmitLink() {
  if (!activeProduct) return;

  const incomplete = kitIncomplete();
  if (kitHint) kitHint.hidden = !incomplete;
  dialogSubmit.classList.toggle("is-incomplete", incomplete);
  dialogSubmit.setAttribute("aria-disabled", String(incomplete));

  const packagingInput = document.querySelector("#dialog-packaging");
  const packaging = packagingInput && packagingInput.checked ? PACKAGING_PRICE : 0;
  const productsTotal = activePrice() * quantity;
  const total = (productsTotal + packaging) / 100;

  const summary = document.querySelector("#dialog-summary");
  if (summary) {
    const row = (label, value, totalRow = false) => {
      const div = document.createElement("div");
      div.className = totalRow ? "dialog-summary-row dialog-summary-row--total" : "dialog-summary-row";
      const a = document.createElement("span"); a.textContent = label;
      const b = document.createElement("span"); b.textContent = value;
      div.append(a, b);
      return div;
    };
    summary.replaceChildren(
      row(`Produtos (${quantity}×)`, brl.format(productsTotal / 100)),
      ...(packaging ? [row("Embalagem para entrega", brl.format(packaging / 100))] : []),
      row("Total a pagar à T&A Aromas", brl.format(total), true),
      row("Entrega (Uber Flash / 99)", "solicitada e paga por você no app"),
    );
  }
  const customerName = (document.querySelector("#dialog-name")?.value || "").trim();
  const lines = ["Olá! Vim pelo site da T&A Aromas e quero encomendar:"];

  if (isKit()) {
    lines.push(`• ${quantity}× ${activeProduct.name} (${kitSize} itens): ${brl.format(activePrice() / 100)} cada`);
    activeKitItems().forEach((key) => {
      const item = KIT_CELEBRACAO.items[key];
      lines.push(`   · ${item.label}: aroma ${kitScentsByItem[key]}`);
    });
  } else {
    const sizeText = selectedSize ? ` (${selectedSize.label.toLowerCase()})` : "";
    lines.push(`• ${quantity}× ${activeProduct.name}${sizeText}: ${brl.format(activePrice() / 100)} cada`);
    lines.push(`Aroma: ${selectedScent}`);
  }

  lines.push(`Subtotal dos produtos: ${brl.format(productsTotal / 100)}`);
  if (packaging) lines.push(`Embalagem para entrega: ${brl.format(packaging / 100)}`);
  lines.push(`Total: ${brl.format(total)}`);
  if (customerName) lines.push(`Meu nome é ${customerName}.`);
  lines.push(
    "",
    "Sei que a entrega é solicitada e paga por mim no Uber Flash ou 99 Entregas. Pode confirmar a disponibilidade? Obrigado(a)!",
  );

  if (incomplete) {
    dialogSubmit.href = "#";
    dialogSubmit.setAttribute(
      "aria-label",
      "Escolha dois itens para o Kit Celebração antes de enviar o pedido",
    );
    return;
  }

  dialogSubmit.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  dialogSubmit.setAttribute(
    "aria-label",
    isKit()
      ? `Enviar pedido de ${quantity} Kit Celebração com ${kitSize} itens, no WhatsApp`
      : `Enviar pedido de ${quantity} ${activeProduct.name}${selectedSize ? `, ${selectedSize.label.toLowerCase()}` : ""}, aroma ${selectedScent}, no WhatsApp`,
  );
}

function scentOption(scent) {
  const label = document.createElement("label");
  label.className = `scent-option scent-option--${scent.family}`;

  const input = document.createElement("input");
  input.type = "radio";
  input.name = "scent";
  input.value = scent.name;
  input.checked = scent.name === selectedScent;

  const body = document.createElement("span");
  body.className = "scent-option-body";
  const name = document.createElement("span");
  name.className = "scent-option-name";
  name.textContent = scent.name;
  const meta = document.createElement("span");
  meta.className = "scent-option-meta";
  meta.textContent = FAMILY_LABELS[scent.family] || scent.family;
  meta.append(" ", intensityDots(scent.intensity));
  body.append(name, meta);

  label.append(input, body);
  return label;
}

function renderScentGrid() {
  scentGrid.replaceChildren(...SCENTS.map(scentOption));
}

/* Monta o construtor do Kit Celebração dentro do modal. */
function buildKitBuilder() {
  if (!kitBuilder) return;

  /* Versão: 3 itens ou 2 itens */
  kitSizeGrid.replaceChildren(
    ...[3, 2].map((size) => {
      const label = document.createElement("label");
      label.className = "kit-size-option";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "kit-size";
      input.value = String(size);
      input.checked = kitSize === size;
      const title = document.createElement("strong");
      title.textContent = size === 3 ? "Kit completo" : "Kit essencial";
      const detail = document.createElement("span");
      const price = size === 3 ? KIT_CELEBRACAO.priceFull : KIT_CELEBRACAO.priceDuo;
      detail.textContent = `${size} itens · ${brl.format(price / 100)}`;
      label.append(input, title, detail);
      return label;
    }),
  );

  /* Seleção dos itens (só aparece no kit com 2) */
  kitItemGrid.replaceChildren(
    ...KIT_CELEBRACAO.order.map((key) => {
      const label = document.createElement("label");
      label.className = "kit-item-option";
      const input = document.createElement("input");
      input.type = "checkbox";
      input.value = key;
      input.checked = kitItems.includes(key);
      input.disabled = !input.checked && kitItems.length >= 2;
      const text = document.createElement("span");
      text.textContent = KIT_CELEBRACAO.items[key].label.replace(" Aromática", "").replace(" de Varetas", "");
      label.append(input, text);
      return label;
    }),
  );

  renderKitScents();
  syncKitBuilder();
}

function syncKitBuilder() {
  kitPickFieldset.hidden = kitSize !== 2;
  kitItemGrid.querySelectorAll("input").forEach((input) => {
    const checked = kitItems.includes(input.value);
    input.checked = checked;
    input.disabled = !checked && kitItems.length >= 2;
  });
  kitSizeGrid.querySelectorAll("input").forEach((input) => {
    input.checked = Number(input.value) === kitSize;
  });
}

function renderKitScents() {
  kitScents.replaceChildren(
    ...activeKitItems().map((key) => {
      const item = KIT_CELEBRACAO.items[key];
      const wrap = document.createElement("label");
      wrap.className = "kit-scent-row";

      const title = document.createElement("span");
      title.className = "kit-scent-label";
      title.textContent = item.scentLabel;

      const select = document.createElement("select");
      select.dataset.kitScent = key;
      select.setAttribute("aria-label", item.scentLabel);
      select.innerHTML = SCENTS.map(
        (scent) =>
          `<option value="${scent.name}" ${scent.name === kitScentsByItem[key] ? "selected" : ""}>${scent.name} · ${(FAMILY_LABELS[scent.family] || scent.family).toLowerCase()} · intensidade ${scent.intensity}/5</option>`,
      ).join("");

      wrap.append(title, select);
      return wrap;
    }),
  );
}

function openOrder(productId, presetScent = null) {
  const product = byId.get(productId);
  if (!product || !dialog) return;

  activeProduct = product;
  quantity = 1;
  const packagingInput = document.querySelector("#dialog-packaging");
  if (packagingInput) packagingInput.checked = true;
  selectedScent = presetScent && SCENT_NAMES.includes(presetScent) ? presetScent : SCENT_NAMES[0];
  selectedSize = productSizes(product)[0] || null;
  qtyValue.textContent = "1";

  document.querySelector("#dialog-image").src = product.image;
  document.querySelector("#dialog-image").alt = product.imageAlt || product.name;
  document.querySelector("#dialog-category").textContent = product.category;
  document.querySelector("#dialog-title").textContent = product.name;
  document.querySelector("#dialog-desc").textContent = product.description;

  if (product.id === KIT_CELEBRACAO.id) {
    kitSize = 3;
    kitItems = [...KIT_CELEBRACAO.order];
    kitScentsByItem = Object.fromEntries(
      KIT_CELEBRACAO.order.map((key) => [key, SCENT_NAMES[0]]),
    );
    kitBuilder.hidden = false;
    scentFieldset.hidden = true;
    if (sizeFieldset) sizeFieldset.hidden = true;
    buildKitBuilder();
  } else {
    kitBuilder.hidden = true;
    scentFieldset.hidden = false;
    renderSizeGrid();
    renderScentGrid();
  }

  updateDialogPrice();
  updateSubmitLink();
  dialog.showModal();
}

let dialogClosing = false;
function closeDialog() {
  if (!dialog.open || dialogClosing) return;
  if (reduceMotion.matches) { dialog.close(); return; }
  dialogClosing = true;
  dialog.classList.add("is-closing");
  window.setTimeout(() => {
    dialog.classList.remove("is-closing");
    dialogClosing = false;
    dialog.close();
  }, 200);
}

/* Eventos do construtor do kit */
kitSizeGrid.addEventListener("change", (event) => {
  if (event.target.name !== "kit-size") return;
  kitSize = Number(event.target.value);
  if (kitSize === 2) {
    kitItems = KIT_CELEBRACAO.order.slice(0, 2);
  } else {
    kitItems = [...KIT_CELEBRACAO.order];
  }
  syncKitBuilder();
  renderKitScents();
  updateDialogPrice();
  updateSubmitLink();
});

kitItemGrid.addEventListener("change", (event) => {
  const key = event.target.value;
  if (event.target.checked) {
    kitItems = kitItems.filter((item) => item !== key);
    kitItems.push(key);
    if (kitItems.length > 2) kitItems.shift();
  } else {
    kitItems = kitItems.filter((item) => item !== key);
  }
  syncKitBuilder();
  renderKitScents();
  updateSubmitLink();
});

kitScents.addEventListener("change", (event) => {
  const select = event.target.closest("select[data-kit-scent]");
  if (!select) return;
  kitScentsByItem[select.dataset.kitScent] = select.value;
  updateSubmitLink();
});

grid.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-order]");
  if (trigger) openOrder(trigger.dataset.order);
});

document.querySelectorAll(".hero-line [data-order]").forEach((card) => {
  card.addEventListener("click", () => {
    openOrder(card.dataset.order);
  });
});

document.querySelectorAll("[data-category]").forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.category, { scroll: true }));
});

document.querySelectorAll(".nav a[data-filter]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    setFilter(link.dataset.filter, { scroll: true });
    closeMenu();
  });
});

showAllButton.addEventListener("click", () => {
  showAll = !showAll;
  currentFilter = null;
  currentOccasion = null;
  renderProducts();
  syncActiveCategory();
  syncOccasionChips();
});

document.querySelectorAll("[data-occasion]").forEach((chip) => {
  chip.addEventListener("click", () => setOccasion(chip.dataset.occasion));
});

sizeGrid?.addEventListener("change", (event) => {
  if (event.target.name !== "product-size" || !activeProduct) return;
  selectedSize =
    productSizes(activeProduct).find((size) => size.id === event.target.value) || selectedSize;
  updateDialogPrice();
  updateSubmitLink();
});

scentGrid.addEventListener("change", (event) => {
  if (event.target.name === "scent") {
    selectedScent = event.target.value;
    updateSubmitLink();
  }
});

document.querySelector("#dialog-name")?.addEventListener("input", updateSubmitLink);
document.querySelector("#dialog-packaging")?.addEventListener("change", updateSubmitLink);

document.querySelectorAll("[data-qty]").forEach((button) => {
  button.addEventListener("click", () => {
    quantity = Math.min(20, Math.max(1, quantity + Number(button.dataset.qty)));
    qtyValue.textContent = String(quantity);
    updateSubmitLink();
  });
});

dialogSubmit.addEventListener("click", (event) => {
  if (kitIncomplete()) {
    event.preventDefault();
    if (kitHint) {
      kitHint.hidden = false;
      kitItemGrid.querySelector("input:not(:checked):not(:disabled)")?.focus();
    }
    return;
  }
  window.setTimeout(closeDialog, 120);
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", closeDialog);
});

dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeDialog();
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

/* Menu mobile */
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");

function closeMenu() {
  nav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
}

menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});

nav.querySelectorAll("a").forEach((link) => {
  if (!link.dataset.filter) {
    link.addEventListener("click", closeMenu);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

renderProducts();
syncActiveCategory();
buildScentFilters();
renderScentCatalog();

/* Vídeo do hero (processo artesanal em loop sobre a foto da prateleira):
   com movimento reduzido, economia de dados ou rede 2g, o vídeo sai e
   fica a foto estática da prateleira Chá Branco (--hero-photo). */
(() => {
  const video = document.querySelector(".hero-video");
  if (!video) return;
  const saveData = navigator.connection && navigator.connection.saveData;
  const slow =
    navigator.connection &&
    /2g/.test(navigator.connection.effectiveType || "");
  if (reduceMotion.matches || saveData || slow) {
    video.remove();
  }
})();

/* --------------------------------------------------------------------------
   Finder de aroma: 3 perguntas → essências reais da lista (sem notas
   inventadas; pontuação por sensação, intensidade e família existentes).
   -------------------------------------------------------------------------- */

const finderForm = document.querySelector("#finder-form");
const finderResults = document.querySelector("#finder-results");

function finderScore(scent, answers) {
  let score = 0;
  if (scent.sensations.includes(answers.sensation)) score += 4;
  const ranges = { suave: [1, 2], equilibrada: [3, 3], marcante: [4, 5] };
  const [min, max] = ranges[answers.intensity] || [1, 5];
  if (scent.intensity >= min && scent.intensity <= max) score += 3;
  else if (Math.abs(scent.intensity - (min + max) / 2) <= 1) score += 1;
  if (answers.family && scent.family === answers.family) score += 2;
  return score;
}

if (finderForm && finderResults) {
  finderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(finderForm);
    const answers = {
      sensation: data.get("finder-sensation"),
      intensity: data.get("finder-intensity"),
      family: data.get("finder-family"),
    };

    const ranked = [...SCENTS]
      .map((scent) => ({ scent, score: finderScore(scent, answers) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    const heading = document.createElement("h3");
    heading.className = "finder-results-title";
    heading.textContent = "As essências que combinam com você:";

    const cards = ranked.map(({ scent }, index) => {
      const card = document.createElement("article");
      card.className = `finder-card finder-card--${scent.family}`;

      const tag = document.createElement("p");
      tag.className = "finder-card-tag";
      tag.textContent = index === 0 ? "Combinação perfeita" : "Também combina";

      const name = document.createElement("h4");
      name.textContent = scent.name;

      const meta = document.createElement("p");
      meta.className = "finder-card-meta";
      meta.textContent = `${FAMILY_LABELS[scent.family] || scent.family} · intensidade ${scent.intensity}/5`;

      const description = document.createElement("p");
      description.className = "finder-card-desc";
      description.textContent = scent.description;

      const order = document.createElement("button");
      order.type = "button";
      order.className = "btn btn-dark btn-small finder-order";
      order.textContent = `Encomendar vela ${scent.name}`;
      order.addEventListener("click", () => openOrder("prod-vela-180", scent.name));

      card.append(tag, name, meta, description, order);
      return card;
    });

    const note = document.createElement("p");
    note.className = "finder-note";
    note.textContent =
      "Prefere outro formato? No pedido você pode trocar para difusor ou kit mantendo o aroma, ou pedir uma recomendação no WhatsApp. (Home spray está sem estoque neste período.)";

    finderResults.replaceChildren(heading, ...cards, note);
    finderResults.hidden = false;
    finderResults.scrollIntoView({
      behavior: reduceMotion.matches ? "auto" : "smooth",
      block: "nearest",
    });
  });
}

/* Barra fixa mobile: some quando o modal de pedido está aberto. */
if (dialog) {
  const syncMobileBar = () =>
    document.body.classList.toggle("dialog-open", dialog.open);
  new MutationObserver(syncMobileBar).observe(dialog, {
    attributes: true,
    attributeFilter: ["open"],
  });
}

/* --------------------------------------------------------------------------
   Premium: reveals editoriais (3 momentos, uma vez) + finder em passos.
   Progressive enhancement: sem JS, tudo visível e o finder é um formulário.
   -------------------------------------------------------------------------- */
document.documentElement.classList.add("js");

(() => {
  const targets = document.querySelectorAll("[data-reveal]");
  if (!targets.length) return;
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-revealed"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "-100px" },
  );
  targets.forEach((el) => observer.observe(el));
})();

(() => {
  const finder = document.querySelector("#scent-finder");
  const form = document.querySelector("#finder-form");
  if (!finder || !form) return;
  const steps = [...form.querySelectorAll(".finder-question")];
  const back = document.querySelector("#finder-back");
  const next = document.querySelector("#finder-next");
  const submit = form.querySelector(".finder-submit");
  const bar = form.querySelector(".finder-progress-bar");
  const label = document.querySelector("#finder-step-label");
  if (steps.length !== 3 || !back || !next || !submit) return;

  finder.classList.add("is-stepped");
  let current = 0;
  let advanceTimer = null;

  const answered = (i) => Boolean(steps[i].querySelector("input:checked"));

  function show(i, { focus = false } = {}) {
    current = Math.min(2, Math.max(0, i));
    steps.forEach((step, idx) => step.classList.toggle("is-current", idx === current));
    back.hidden = current === 0;
    next.hidden = current === 2;
    submit.hidden = current !== 2;
    next.disabled = !answered(current);
    next.classList.toggle("is-incomplete", !answered(current));
    if (bar) bar.style.width = `${((current + 1) / 3) * 100}%`;
    if (label) label.textContent = `Passo ${current + 1} de 3`;
    if (focus) {
      steps[current].setAttribute("tabindex", "-1");
      steps[current].focus({ preventScroll: true });
    }
  }

  next.addEventListener("click", () => {
    if (answered(current)) show(current + 1, { focus: true });
  });
  back.addEventListener("click", () => {
    window.clearTimeout(advanceTimer);
    show(current - 1, { focus: true });
  });
  form.addEventListener("change", (event) => {
    const stepEl = event.target.closest(".finder-question");
    if (!stepEl) return;
    const idx = steps.indexOf(stepEl);
    if (idx !== current) return;
    next.disabled = false;
    next.classList.remove("is-incomplete");
    if (current < 2) {
      window.clearTimeout(advanceTimer);
      advanceTimer = window.setTimeout(() => show(current + 1, { focus: true }), reduceMotion.matches ? 0 : 260);
    }
  });
  show(0);
})();
