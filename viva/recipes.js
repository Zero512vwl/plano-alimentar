// Banco expandido de receitas brasileiras de dieta (valores aproximados TACO / TBCA / USDA por 100g)
window.RECIPE_BANK = [
  // ==================== CAFÉ DA MANHÃ (12 OPÇÕES) ====================
  {
    id: "cafe-pao-ovo",
    name: "Pão francês na chapa com ovos mexidos e mamão",
    category: "cafe",
    tags: ["gluten", "ovo"],
    freezable: false,
    prepTime: "8 min",
    thawNote: "Preparo na hora.",
    ingredients: [
      { name: "Pão francês", sector: "Mercearia & Grãos", grams: 50, kcal100: 300, p100: 8.0, c100: 58.6, g100: 3.1, fib100: 2.3, scalable: true, isBatch: false, role: "core" },
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 100, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "aprox. 2 unidades", role: "core" },
      { name: "Mamão formosa", sector: "Hortifrúti", grams: 140, kcal100: 45, p100: 0.8, c100: 11.6, g100: 0.1, fib100: 1.8, scalable: true, isBatch: false, role: "fruit" },
      { name: "Azeite de oliva (1 fio para untar)", sector: "Temperos / Conferir em Casa", grams: 3, kcal100: 884, p100: 0, c100: 0, g100: 100, fib100: 0, scalable: false, estimated: true, isBatch: false }
    ],
    steps: [
      "Aqueça uma frigideira antiaderente com um fio fino de azeite e mexa os ovos em fogo baixo com uma pitada de sal e orégano.",
      "Doure levemente o pão francês na frigideira, recheie com os ovos e sirva com a fruta picada."
    ],
    notes: "Estimativa: 1 ovo médio considerado com 50g e 1 fio de azeite com 3g."
  },
  {
    id: "cafe-crepioca-queijo",
    name: "Crepioca dourada recheada com queijo minas e fruta",
    category: "cafe",
    tags: ["lactose", "ovo"],
    freezable: false,
    prepTime: "8 min",
    thawNote: "Preparo na hora.",
    ingredients: [
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 100, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "2 unidades", role: "core" },
      { name: "Goma de tapioca hidratada", sector: "Mercearia & Grãos", grams: 40, kcal100: 240, p100: 0.2, c100: 59.6, g100: 0, fib100: 0.5, scalable: true, isBatch: false, role: "core" },
      { name: "Queijo minas frescal", sector: "Laticínios & Ovos", grams: 35, kcal100: 264, p100: 17.4, c100: 3.2, g100: 20.2, fib100: 0, scalable: true, isBatch: false, role: "core" },
      { name: "Maçã fuji", sector: "Hortifrúti", grams: 120, kcal100: 56, p100: 0.3, c100: 15.2, g100: 0, fib100: 1.3, scalable: true, isBatch: false, role: "fruit" }
    ],
    steps: [
      "Bata os ovos com a goma de tapioca e uma pitada de sal até ficar homogêneo.",
      "Despeje na frigideira antiaderente quente, doure dos dois lados, recheie com o queijo minas e dobre ao meio."
    ],
    notes: "Clássico brasileiro rico em proteínas e naturalmente sem glúten."
  },
  {
    id: "cafe-tapioca-frango",
    name: "Tapioca de frango desfiado com queijo minas e banana",
    category: "cafe",
    tags: ["lactose", "frango"],
    freezable: false,
    prepTime: "10 min",
    thawNote: "Use o frango já desfiado do lote semanal.",
    ingredients: [
      { name: "Goma de tapioca hidratada", sector: "Mercearia & Grãos", grams: 65, kcal100: 240, p100: 0.2, c100: 59.6, g100: 0, fib100: 0.5, scalable: true, isBatch: false, role: "core" },
      { name: "Frango desfiado cozido (base lote)", sector: "Açougue & Peixaria", grams: 60, kcal100: 163, p100: 31.0, c100: 0, g100: 3.6, fib100: 0, scalable: true, isBatch: true, rawFactor: 1.35, role: "core" },
      { name: "Queijo minas frescal", sector: "Laticínios & Ovos", grams: 30, kcal100: 264, p100: 17.4, c100: 3.2, g100: 20.2, fib100: 0, scalable: true, isBatch: false, role: "core" },
      { name: "Banana prata", sector: "Hortifrúti", grams: 90, kcal100: 98, p100: 1.3, c100: 26.0, g100: 0.1, fib100: 2.0, scalable: true, isBatch: false, unitHint: "1 unidade média", role: "fruit" }
    ],
    steps: [
      "Espalhe a goma de tapioca na frigideira quente até formar o disco.",
      "Recheie com o frango desfiado aquecido e o queijo minas, dobre ao meio e sirva com a fruta."
    ],
    notes: "Reaproveita a base de frango desfiado (fator cru/cozido 1,35x na compra)."
  },
  {
    id: "cafe-cuscuz-ovo",
    name: "Cuscuz de milho nordestino com ovos mexidos",
    category: "cafe",
    tags: ["ovo"],
    freezable: false,
    prepTime: "12 min",
    thawNote: "Preparo rápido na cuscuzeira.",
    ingredients: [
      { name: "Cuscuz de milho cozido (flocão)", sector: "Mercearia & Grãos", grams: 130, kcal100: 113, p100: 2.2, c100: 25.3, g100: 0.7, fib100: 2.1, scalable: true, isBatch: false, rawFactor: 0.50, role: "core" },
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 100, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "2 unidades", role: "core" },
      { name: "Azeite de oliva (1 fio)", sector: "Temperos / Conferir em Casa", grams: 4, kcal100: 884, p100: 0, c100: 0, g100: 100, fib100: 0, scalable: false, estimated: true, isBatch: false }
    ],
    steps: [
      "Hidrate o flocão de milho com água e uma pitada de sal por 5 minutos e cozinhe no vapor na cuscuzeira.",
      "Sirva quente acompanhado dos ovos mexidos feitos com um fio de azeite."
    ],
    notes: "Sem glúten e sem lactose. Fator seco/hidratado do flocão considerado em 0,50x."
  },
  {
    id: "cafe-iogurte-aveia",
    name: "Tigela de iogurte natural com aveia, chia e banana",
    category: "cafe",
    tags: ["lactose"],
    freezable: false,
    prepTime: "5 min",
    thawNote: "Montagem rápida na hora.",
    ingredients: [
      { name: "Iogurte natural integral ou desnatado", sector: "Laticínios & Ovos", grams: 170, kcal100: 60, p100: 4.1, c100: 5.5, g100: 2.2, fib100: 0, scalable: true, isBatch: false, unitHint: "1 pote padrão", role: "core" },
      { name: "Aveia em flocos", sector: "Mercearia & Grãos", grams: 30, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" },
      { name: "Semente de chia", sector: "Mercearia & Grãos", grams: 10, kcal100: 486, p100: 16.5, c100: 42.1, g100: 30.7, fib100: 34.4, scalable: false, estimated: true },
      { name: "Banana prata", sector: "Hortifrúti", grams: 90, kcal100: 98, p100: 1.3, c100: 26.0, g100: 0.1, fib100: 2.0, scalable: true, isBatch: false, role: "fruit" }
    ],
    steps: [
      "Misture o iogurte com a aveia e a chia em uma tigela.",
      "Finalize com a fruta picada e canela em pó a gosto."
    ],
    notes: "Estimativa: 1 colher de sopa rasa de chia considerada com 10g."
  },
  {
    id: "cafe-panqueca-banana",
    name: "Panqueca dourada de banana, aveia e ovo com canela",
    category: "cafe",
    tags: ["ovo"],
    freezable: false,
    prepTime: "10 min",
    thawNote: "Preparo na hora.",
    ingredients: [
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 100, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "2 unidades", role: "core" },
      { name: "Banana prata", sector: "Hortifrúti", grams: 90, kcal100: 98, p100: 1.3, c100: 26.0, g100: 0.1, fib100: 2.0, scalable: true, isBatch: false, unitHint: "1 unidade", role: "core" },
      { name: "Aveia em flocos finos", sector: "Mercearia & Grãos", grams: 30, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Amasse bem a banana com um garfo e misture os ovos e a aveia com uma pitada de canela.",
      "Doure em frigideira antiaderente em fogo baixo por 3 minutos de cada lado."
    ],
    notes: "Sem lactose e muito saciante."
  },
  {
    id: "cafe-sanduiche-frango",
    name: "Torrada integral com pasta de frango, requeijão light e fruta",
    category: "cafe",
    tags: ["gluten", "lactose", "frango"],
    freezable: false,
    prepTime: "6 min",
    thawNote: "Usa a base de frango desfiado do lote.",
    ingredients: [
      { name: "Pão de forma integral", sector: "Mercearia & Grãos", grams: 50, kcal100: 253, p100: 9.4, c100: 49.9, g100: 3.7, fib100: 6.9, scalable: true, isBatch: false, unitHint: "2 fatias", role: "core" },
      { name: "Frango desfiado cozido (base lote)", sector: "Açougue & Peixaria", grams: 65, kcal100: 163, p100: 31.0, c100: 0, g100: 3.6, fib100: 0, scalable: true, isBatch: true, rawFactor: 1.35, role: "core" },
      { name: "Requeijão cremoso light", sector: "Laticínios & Ovos", grams: 25, kcal100: 185, p100: 11.0, c100: 4.5, g100: 13.5, fib100: 0, scalable: false, estimated: true, role: "core" },
      { name: "Morango fresco", sector: "Hortifrúti", grams: 100, kcal100: 30, p100: 0.9, c100: 6.8, g100: 0.3, fib100: 1.7, scalable: true, isBatch: false, role: "fruit" }
    ],
    steps: [
      "Toste levemente as fatias de pão integral.",
      "Misture o frango desfiado com o requeijão light e espalhe sobre as torradas; acompanhe com a fruta."
    ],
    notes: "Estimativa: 1 colher de sopa de requeijão light considerada com 25g."
  },
  {
    id: "cafe-mingau-aveia",
    name: "Mingau cremoso de aveia com pasta de amendoim e banana",
    category: "cafe",
    tags: [],
    freezable: false,
    prepTime: "7 min",
    thawNote: "Preparo rápido no fogão ou micro-ondas.",
    ingredients: [
      { name: "Bebida de soja sem açúcar (ou leite vegetal)", sector: "Mercearia & Grãos", grams: 220, kcal100: 40, p100: 3.3, c100: 2.0, g100: 2.0, fib100: 0.4, scalable: true, isBatch: false, role: "core" },
      { name: "Aveia em flocos", sector: "Mercearia & Grãos", grams: 40, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" },
      { name: "Pasta de amendoim integral", sector: "Mercearia & Grãos", grams: 15, kcal100: 588, p100: 25.0, c100: 14.0, g100: 48.0, fib100: 6.0, scalable: true, isBatch: false, role: "core" },
      { name: "Banana prata", sector: "Hortifrúti", grams: 90, kcal100: 98, p100: 1.3, c100: 26.0, g100: 0.1, fib100: 2.0, scalable: true, isBatch: false, role: "fruit" }
    ],
    steps: [
      "Leve a bebida vegetal com a aveia ao fogo baixo mexendo por 4 minutos até engrossar.",
      "Sirva com rodelas de fruta, canela e a pasta de amendoim por cima."
    ],
    notes: "Opção 100% vegetal, sem lactose e sem ovo."
  },
  {
    id: "cafe-tapioca-ovo",
    name: "Tapioca simples com ovos mexidos e fruta fresca",
    category: "cafe",
    tags: ["ovo"],
    freezable: false,
    prepTime: "10 min",
    thawNote: "Preparo na hora.",
    ingredients: [
      { name: "Goma de tapioca hidratada", sector: "Mercearia & Grãos", grams: 70, kcal100: 240, p100: 0.2, c100: 59.6, g100: 0, fib100: 0.5, scalable: true, isBatch: false, role: "core" },
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 100, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "aprox. 2 unidades", role: "core" },
      { name: "Maçã fuji", sector: "Hortifrúti", grams: 130, kcal100: 56, p100: 0.3, c100: 15.2, g100: 0, fib100: 1.3, scalable: true, isBatch: false, role: "fruit" }
    ],
    steps: [
      "Prepare os ovos mexidos em frigideira antiaderente.",
      "Grelhe a tapioca até firmar, recheie com os ovos e acompanhe com a fruta."
    ],
    notes: "Opção naturalmente sem glúten e sem lactose."
  },
  {
    id: "cafe-pao-queijo-frigideira",
    name: "Pão de queijo de frigideira com fruta",
    category: "cafe",
    tags: ["lactose", "ovo"],
    freezable: false,
    prepTime: "8 min",
    thawNote: "Preparo na hora.",
    ingredients: [
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 50, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "1 unidade", role: "core" },
      { name: "Goma de tapioca hidratada", sector: "Mercearia & Grãos", grams: 50, kcal100: 240, p100: 0.2, c100: 59.6, g100: 0, fib100: 0.5, scalable: true, isBatch: false, role: "core" },
      { name: "Queijo minas frescal", sector: "Laticínios & Ovos", grams: 50, kcal100: 264, p100: 17.4, c100: 3.2, g100: 20.2, fib100: 0, scalable: true, isBatch: false, role: "core" },
      { name: "Requeijão cremoso light", sector: "Laticínios & Ovos", grams: 20, kcal100: 185, p100: 11.0, c100: 4.5, g100: 13.5, fib100: 0, scalable: false, estimated: true, role: "core" },
      { name: "Mamão formosa", sector: "Hortifrúti", grams: 120, kcal100: 45, p100: 0.8, c100: 11.6, g100: 0.1, fib100: 1.8, scalable: true, isBatch: false, role: "fruit" }
    ],
    steps: [
      "Bata o ovo com a tapioca, o requeijão light e o queijo minas amassado.",
      "Doure dos dois lados em frigideira antiaderente tampada em fogo baixo e sirva com a fruta."
    ],
    notes: "Sem glúten e muito prático."
  },
  {
    id: "cafe-omelete-integral",
    name: "Omelete de ervas finas com pão integral e tomate",
    category: "cafe",
    tags: ["gluten", "ovo"],
    freezable: false,
    prepTime: "8 min",
    thawNote: "Preparo na hora.",
    ingredients: [
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 100, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "2 unidades", role: "core" },
      { name: "Pão de forma integral", sector: "Mercearia & Grãos", grams: 50, kcal100: 253, p100: 9.4, c100: 49.9, g100: 3.7, fib100: 6.9, scalable: true, isBatch: false, unitHint: "2 fatias", role: "core" },
      { name: "Tomate e alface (salada)", sector: "Hortifrúti", grams: 80, kcal100: 16, p100: 1.0, c100: 3.1, g100: 0.2, fib100: 1.4, scalable: false, isBatch: false, role: "veg" },
      { name: "Azeite de oliva (1 fio)", sector: "Temperos / Conferir em Casa", grams: 3, kcal100: 884, p100: 0, c100: 0, g100: 100, fib100: 0, scalable: false, estimated: true, isBatch: false }
    ],
    steps: [
      "Bata os ovos com salsinha, orégano e sal; faça a omelete na frigideira com um fio de azeite.",
      "Sirva com as fatias de pão integral tostadas e rodelas de tomate."
    ],
    notes: "Sem lactose e com ótimo teor de fibras."
  },
  {
    id: "cafe-vitamina-aveia",
    name: "Vitamina cremosa de aveia, banana, pasta de amendoim e leite vegetal",
    category: "cafe",
    tags: [],
    freezable: false,
    prepTime: "5 min",
    thawNote: "Bater na hora.",
    ingredients: [
      { name: "Bebida de soja sem açúcar (ou leite vegetal)", sector: "Mercearia & Grãos", grams: 250, kcal100: 40, p100: 3.3, c100: 2.0, g100: 2.0, fib100: 0.4, scalable: true, isBatch: false, role: "core" },
      { name: "Aveia em flocos", sector: "Mercearia & Grãos", grams: 35, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" },
      { name: "Banana prata", sector: "Hortifrúti", grams: 90, kcal100: 98, p100: 1.3, c100: 26.0, g100: 0.1, fib100: 2.0, scalable: true, isBatch: false, role: "fruit" },
      { name: "Pasta de amendoim integral", sector: "Mercearia & Grãos", grams: 20, kcal100: 588, p100: 25.0, c100: 14.0, g100: 48.0, fib100: 6.0, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Bata todos os ingredientes no liquidificador com pedras de gelo até ficar bem cremoso."
    ],
    notes: "Opção sem lactose, sem ovo e sem glúten."
  },

  // ==================== ALMOÇO & JANTAR (16 OPÇÕES) ====================
  {
    id: "alm-frango-arroz-feijao",
    name: "Filé de frango grelhado com arroz, feijão carioca e legumes",
    category: "principal",
    tags: ["frango"],
    freezable: true,
    prepTime: "25 min (rende lote)",
    thawNote: "Descongelar na geladeira na noite anterior e aquecer no micro-ondas ou frigideira.",
    ingredients: [
      { name: "Peito de frango grelhado (peso pronto)", sector: "Açougue & Peixaria", grams: 130, kcal100: 159, p100: 32.0, c100: 0, g100: 2.5, fib100: 0, scalable: true, isBatch: true, rawFactor: 1.30, role: "core" },
      { name: "Arroz branco cozido", sector: "Mercearia & Grãos", grams: 130, kcal100: 128, p100: 2.5, c100: 28.1, g100: 0.2, fib100: 1.6, scalable: true, isBatch: true, rawFactor: 0.40, role: "core" },
      { name: "Feijão carioca cozido", sector: "Mercearia & Grãos", grams: 100, kcal100: 76, p100: 4.8, c100: 13.6, g100: 0.5, fib100: 8.5, scalable: true, isBatch: true, rawFactor: 0.35, role: "core" },
      { name: "Cenoura e vagem refogadas", sector: "Hortifrúti", grams: 100, kcal100: 38, p100: 1.4, c100: 8.2, g100: 0.2, fib100: 2.8, scalable: false, isBatch: false, role: "veg" },
      { name: "Azeite de oliva (preparo)", sector: "Temperos / Conferir em Casa", grams: 5, kcal100: 884, p100: 0, c100: 0, g100: 100, fib100: 0, scalable: false, estimated: true, isBatch: false }
    ],
    steps: [
      "Tempere o peito de frango em filés com alho, limão, páprica e sal; grelhe na frigideira ou airfryer.",
      "Cozinhe o feijão em lote e monte o prato com arroz, feijão, frango e os legumes."
    ],
    notes: "Compra em peso cru usa fator de rendimento (frango 1,30x; arroz 0,40x; feijão 0,35x)."
  },
  {
    id: "alm-patinho-pure",
    name: "Patinho moído refogado com purê de batata e salada fresca",
    category: "principal",
    tags: ["carne_vermelha"],
    freezable: true,
    prepTime: "30 min (rende lote)",
    thawNote: "Congelar a carne moída em porções; o purê também aceita congelamento.",
    ingredients: [
      { name: "Patinho moído refogado (peso pronto)", sector: "Açougue & Peixaria", grams: 120, kcal100: 219, p100: 35.9, c100: 0, g100: 7.3, fib100: 0, scalable: true, isBatch: true, rawFactor: 1.35, role: "core" },
      { name: "Batata inglesa cozida (para purê)", sector: "Hortifrúti", grams: 200, kcal100: 52, p100: 1.2, c100: 11.9, g100: 0.1, fib100: 1.3, scalable: true, isBatch: false, role: "core" },
      { name: "Tomate e alface (salada)", sector: "Hortifrúti", grams: 120, kcal100: 16, p100: 1.0, c100: 3.1, g100: 0.2, fib100: 1.4, scalable: false, isBatch: false, role: "veg" },
      { name: "Azeite de oliva (salada e refogado)", sector: "Temperos / Conferir em Casa", grams: 5, kcal100: 884, p100: 0, c100: 0, g100: 100, fib100: 0, scalable: false, estimated: true, isBatch: false }
    ],
    steps: [
      "Refogue o patinho moído com cebola, alho, tomate picado e cheiro-verde até dourar.",
      "Cozinhe a batata descascada e amasse com um pouco da água do cozimento, alho e sal.",
      "Sirva com a salada temperada com limão e fio de azeite."
    ],
    notes: "Patinho possui fator de cocção 1,35x na compra crua."
  },
  {
    id: "alm-frango-desfiado-batata",
    name: "Frango desfiado ao molho caseiro com batata-doce e brócolis",
    category: "principal",
    tags: ["frango"],
    freezable: true,
    prepTime: "35 min (rende lote)",
    thawNote: "Pode congelar o frango desfiado e a batata-doce juntos em marmitas.",
    ingredients: [
      { name: "Frango desfiado cozido (base lote)", sector: "Açougue & Peixaria", grams: 135, kcal100: 163, p100: 31.0, c100: 0, g100: 3.6, fib100: 0, scalable: true, isBatch: true, rawFactor: 1.35, role: "core" },
      { name: "Batata-doce cozida ou assada", sector: "Hortifrúti", grams: 160, kcal100: 77, p100: 0.6, c100: 18.4, g100: 0.1, fib100: 2.2, scalable: true, isBatch: true, role: "core" },
      { name: "Brócolis cozido", sector: "Hortifrúti", grams: 100, kcal100: 25, p100: 2.1, c100: 4.4, g100: 0.5, fib100: 3.4, scalable: false, isBatch: false, role: "veg" },
      { name: "Azeite de oliva", sector: "Temperos / Conferir em Casa", grams: 4, kcal100: 884, p100: 0, c100: 0, g100: 100, fib100: 0, scalable: false, estimated: true, isBatch: false }
    ],
    steps: [
      "Cozinhe o peito de frango na pressão, desfie e refogue com tomate picado, cebola, alho e orégano.",
      "Asse a batata-doce em rodelas na airfryer ou forno e cozinhe os vegetais no vapor."
    ],
    notes: "A mesma base de frango desfiado pode ser aproveitada em lanches e tapiocas."
  },
  {
    id: "alm-tilapia-arroz",
    name: "Filé de tilápia assada com arroz, feijão preto e abobrinha",
    category: "principal",
    tags: ["peixe"],
    freezable: false,
    prepTime: "20 min",
    thawNote: "Peixe fica melhor grelhado ou assado na hora (12 min na airfryer).",
    ingredients: [
      { name: "Filé de tilápia assado", sector: "Açougue & Peixaria", grams: 150, kcal100: 128, p100: 26.0, c100: 0, g100: 2.7, fib100: 0, scalable: true, isBatch: false, rawFactor: 1.25, role: "core" },
      { name: "Arroz branco cozido", sector: "Mercearia & Grãos", grams: 120, kcal100: 128, p100: 2.5, c100: 28.1, g100: 0.2, fib100: 1.6, scalable: true, isBatch: true, rawFactor: 0.40, role: "core" },
      { name: "Feijão preto cozido", sector: "Mercearia & Grãos", grams: 90, kcal100: 77, p100: 4.5, c100: 14.0, g100: 0.5, fib100: 8.4, scalable: true, isBatch: true, rawFactor: 0.35, role: "core" },
      { name: "Abobrinha grelhada", sector: "Hortifrúti", grams: 110, kcal100: 19, p100: 1.1, c100: 3.5, g100: 0.2, fib100: 1.4, scalable: false, isBatch: false, role: "veg" },
      { name: "Azeite de oliva", sector: "Temperos / Conferir em Casa", grams: 5, kcal100: 884, p100: 0, c100: 0, g100: 100, fib100: 0, scalable: false, estimated: true, isBatch: false }
    ],
    steps: [
      "Tempere os filés de tilápia com limão, alho, sal e ervas; asse por 12 minutos na airfryer a 200 °C.",
      "Grelhe a abobrinha em rodelas e sirva com arroz e feijão."
    ],
    notes: "Fator de cocção do peixe considerado em 1,25x na compra."
  },
  {
    id: "alm-strogonoff-fit",
    name: "Strogonoff leve de frango com arroz e batata assada",
    category: "principal",
    tags: ["frango", "lactose"],
    freezable: true,
    prepTime: "25 min (rende lote)",
    thawNote: "Congela muito bem por até 30 dias em potes individuais.",
    ingredients: [
      { name: "Peito de frango grelhado (peso pronto)", sector: "Açougue & Peixaria", grams: 130, kcal100: 159, p100: 32.0, c100: 0, g100: 2.5, fib100: 0, scalable: true, isBatch: true, rawFactor: 1.30, role: "core" },
      { name: "Iogurte natural integral ou desnatado", sector: "Laticínios & Ovos", grams: 40, kcal100: 60, p100: 4.1, c100: 5.5, g100: 2.2, fib100: 0, scalable: false, isBatch: false, role: "core" },
      { name: "Arroz branco cozido", sector: "Mercearia & Grãos", grams: 110, kcal100: 128, p100: 2.5, c100: 28.1, g100: 0.2, fib100: 1.6, scalable: true, isBatch: true, rawFactor: 0.40, role: "core" },
      { name: "Batata inglesa cozida (para purê)", sector: "Hortifrúti", grams: 100, kcal100: 52, p100: 1.2, c100: 11.9, g100: 0.1, fib100: 1.3, scalable: true, isBatch: false, role: "core" },
      { name: "Tomate e alface (salada)", sector: "Hortifrúti", grams: 100, kcal100: 16, p100: 1.0, c100: 3.1, g100: 0.2, fib100: 1.4, scalable: false, isBatch: false, role: "veg" }
    ],
    steps: [
      "Doure o peito de frango em cubos com alho e cebola, junte molho de tomate natural e desligue o fogo.",
      "Misture o iogurte natural para dar cremosidade (no lugar do creme de leite) e sirva com arroz e batata em cubos na airfryer."
    ],
    notes: "Versão leve do strogonoff com metade das gorduras da receita tradicional."
  },
  {
    id: "alm-escondidinho-patinho",
    name: "Escondidinho de patinho moído com batata-doce e salada",
    category: "principal",
    tags: ["carne_vermelha"],
    freezable: true,
    prepTime: "35 min (rende lote)",
    thawNote: "Excelente para montar em potes próprios para freezer e micro-ondas.",
    ingredients: [
      { name: "Patinho moído refogado (peso pronto)", sector: "Açougue & Peixaria", grams: 125, kcal100: 219, p100: 35.9, c100: 0, g100: 7.3, fib100: 0, scalable: true, isBatch: true, rawFactor: 1.35, role: "core" },
      { name: "Batata-doce cozida ou assada", sector: "Hortifrúti", grams: 170, kcal100: 77, p100: 0.6, c100: 18.4, g100: 0.1, fib100: 2.2, scalable: true, isBatch: true, role: "core" },
      { name: "Cenoura e chuchu refogados", sector: "Hortifrúti", grams: 110, kcal100: 28, p100: 0.9, c100: 6.1, g100: 0.1, fib100: 2.0, scalable: false, isBatch: false, role: "veg" },
      { name: "Azeite de oliva", sector: "Temperos / Conferir em Casa", grams: 4, kcal100: 884, p100: 0, c100: 0, g100: 100, fib100: 0, scalable: false, estimated: true, isBatch: false }
    ],
    steps: [
      "Amasse a batata-doce cozida formando um purê rústico.",
      "Monte uma camada de patinho refogado e cubra com o purê de batata-doce; sirva com os legumes."
    ],
    notes: "Sem glúten e sem lactose, ótimo para marmitas congeladas."
  },
  {
    id: "alm-carne-panela-abobora",
    name: "Carne magra de panela desfiada com arroz, feijão e abóbora",
    category: "principal",
    tags: ["carne_vermelha"],
    freezable: true,
    prepTime: "40 min (panela de pressão)",
    thawNote: "A carne no próprio caldo congela sem ressecar.",
    ingredients: [
      { name: "Patinho em cubos cozido na pressão", sector: "Açougue & Peixaria", grams: 120, kcal100: 219, p100: 35.9, c100: 0, g100: 7.3, fib100: 0, scalable: true, isBatch: true, rawFactor: 1.35, role: "core" },
      { name: "Arroz branco cozido", sector: "Mercearia & Grãos", grams: 110, kcal100: 128, p100: 2.5, c100: 28.1, g100: 0.2, fib100: 1.6, scalable: true, isBatch: true, rawFactor: 0.40, role: "core" },
      { name: "Feijão carioca cozido", sector: "Mercearia & Grãos", grams: 90, kcal100: 76, p100: 4.8, c100: 13.6, g100: 0.5, fib100: 8.5, scalable: true, isBatch: true, rawFactor: 0.35, role: "core" },
      { name: "Abóbora cabotiá cozida", sector: "Hortifrúti", grams: 110, kcal100: 48, p100: 1.4, c100: 10.8, g100: 0.7, fib100: 2.5, scalable: true, isBatch: false, role: "veg" }
    ],
    steps: [
      "Sele os cubos de patinho na panela de pressão com cebola, alho, louro e tomate; cozinhe por 25 minutos após pegar pressão.",
      "Sirva a carne bem macia acompanhada de arroz, feijão e abóbora cabotiá cozida."
    ],
    notes: "Prato caseiro reconfortante e rico em ferro e proteínas."
  },
  {
    id: "alm-hamburguer-caseiro-arroz",
    name: "Hambúrguer caseiro de patinho na airfryer com arroz, feijão e salada",
    category: "principal",
    tags: ["carne_vermelha"],
    freezable: true,
    prepTime: "20 min (rende lote)",
    thawNote: "Congele os discos de hambúrguer crus ou assados separados por plástico.",
    ingredients: [
      { name: "Patinho moído refogado (peso pronto)", sector: "Açougue & Peixaria", grams: 130, kcal100: 219, p100: 35.9, c100: 0, g100: 7.3, fib100: 0, scalable: true, isBatch: true, rawFactor: 1.35, role: "core" },
      { name: "Arroz branco cozido", sector: "Mercearia & Grãos", grams: 120, kcal100: 128, p100: 2.5, c100: 28.1, g100: 0.2, fib100: 1.6, scalable: true, isBatch: true, rawFactor: 0.40, role: "core" },
      { name: "Feijão preto cozido", sector: "Mercearia & Grãos", grams: 90, kcal100: 77, p100: 4.5, c100: 14.0, g100: 0.5, fib100: 8.4, scalable: true, isBatch: true, rawFactor: 0.35, role: "core" },
      { name: "Tomate e alface (salada)", sector: "Hortifrúti", grams: 120, kcal100: 16, p100: 1.0, c100: 3.1, g100: 0.2, fib100: 1.4, scalable: false, isBatch: false, role: "veg" }
    ],
    steps: [
      "Tempere o patinho moído com sal, alho em pó e cheiro-verde, modele em formato de hambúrguer e grelhe na airfryer por 10 min.",
      "Sirva com arroz, feijão e salada fresca."
    ],
    notes: "Os hambúrgueres podem ser congelados prontos para aquecer em 4 minutos."
  },
  {
    id: "alm-frango-pure-abobora",
    name: "Cubos de frango dourados com purê de abóbora cabotiá e arroz",
    category: "principal",
    tags: ["frango"],
    freezable: true,
    prepTime: "25 min (rende lote)",
    thawNote: "Purê de cabotiá e frango em cubos congelam perfeitamente juntos.",
    ingredients: [
      { name: "Peito de frango grelhado (peso pronto)", sector: "Açougue & Peixaria", grams: 135, kcal100: 159, p100: 32.0, c100: 0, g100: 2.5, fib100: 0, scalable: true, isBatch: true, rawFactor: 1.30, role: "core" },
      { name: "Abóbora cabotiá cozida", sector: "Hortifrúti", grams: 160, kcal100: 48, p100: 1.4, c100: 10.8, g100: 0.7, fib100: 2.5, scalable: true, isBatch: true, role: "core" },
      { name: "Arroz branco cozido", sector: "Mercearia & Grãos", grams: 110, kcal100: 128, p100: 2.5, c100: 28.1, g100: 0.2, fib100: 1.6, scalable: true, isBatch: true, rawFactor: 0.40, role: "core" },
      { name: "Brócolis cozido", sector: "Hortifrúti", grams: 90, kcal100: 25, p100: 2.1, c100: 4.4, g100: 0.5, fib100: 3.4, scalable: false, isBatch: false, role: "veg" },
      { name: "Azeite de oliva", sector: "Temperos / Conferir em Casa", grams: 4, kcal100: 884, p100: 0, c100: 0, g100: 100, fib100: 0, scalable: false, estimated: true, isBatch: false }
    ],
    steps: [
      "Grelhe o peito de frango em cubos temperados com cúrcuma, alho e limão.",
      "Amasse a abóbora cabotiá cozida com uma pitada de sal e sirva com o arroz e os vegetais."
    ],
    notes: "Refeição leve, colorida e de baixa densidade calórica."
  },
  {
    id: "alm-peixe-batata-doce",
    name: "Filé de tilápia grelhado com batata-doce assada e legumes",
    category: "principal",
    tags: ["peixe"],
    freezable: false,
    prepTime: "20 min",
    thawNote: "Preparo rápido na hora.",
    ingredients: [
      { name: "Filé de tilápia assado", sector: "Açougue & Peixaria", grams: 155, kcal100: 128, p100: 26.0, c100: 0, g100: 2.7, fib100: 0, scalable: true, isBatch: false, rawFactor: 1.25, role: "core" },
      { name: "Batata-doce cozida ou assada", sector: "Hortifrúti", grams: 170, kcal100: 77, p100: 0.6, c100: 18.4, g100: 0.1, fib100: 2.2, scalable: true, isBatch: true, role: "core" },
      { name: "Cenoura e vagem refogadas", sector: "Hortifrúti", grams: 110, kcal100: 38, p100: 1.4, c100: 8.2, g100: 0.2, fib100: 2.8, scalable: false, isBatch: false, role: "veg" },
      { name: "Azeite de oliva", sector: "Temperos / Conferir em Casa", grams: 5, kcal100: 884, p100: 0, c100: 0, g100: 100, fib100: 0, scalable: false, estimated: true, isBatch: false }
    ],
    steps: [
      "Grelhe a tilápia em frigideira antiaderente com azeite, alho e limão por 4 minutos de cada lado.",
      "Sirva com a batata-doce assada e os legumes no vapor."
    ],
    notes: "Sem glúten e sem lactose, excelente para o jantar."
  },
  {
    id: "alm-omelete-arroz-feijao",
    name: "Omelete recheada de queijo minas com arroz, feijão e salada",
    category: "principal",
    tags: ["ovo", "lactose"],
    freezable: false,
    prepTime: "12 min",
    thawNote: "Arroz e feijão do lote; omelete feita na hora.",
    ingredients: [
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 150, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "3 unidades", role: "core" },
      { name: "Queijo minas frescal", sector: "Laticínios & Ovos", grams: 35, kcal100: 264, p100: 17.4, c100: 3.2, g100: 20.2, fib100: 0, scalable: true, isBatch: false, role: "core" },
      { name: "Arroz branco cozido", sector: "Mercearia & Grãos", grams: 110, kcal100: 128, p100: 2.5, c100: 28.1, g100: 0.2, fib100: 1.6, scalable: true, isBatch: true, rawFactor: 0.40, role: "core" },
      { name: "Feijão carioca cozido", sector: "Mercearia & Grãos", grams: 90, kcal100: 76, p100: 4.8, c100: 13.6, g100: 0.5, fib100: 8.5, scalable: true, isBatch: true, rawFactor: 0.35, role: "core" },
      { name: "Tomate e alface (salada)", sector: "Hortifrúti", grams: 110, kcal100: 16, p100: 1.0, c100: 3.1, g100: 0.2, fib100: 1.4, scalable: false, isBatch: false, role: "veg" }
    ],
    steps: [
      "Bata os ovos com cheiro-verde e sal, despeje na frigideira quente e recheie com o queijo minas em cubos.",
      "Sirva com o arroz e o feijão aquecidos e salada fresca."
    ],
    notes: "Opção rápida sem carnes para variar o jantar."
  },
  {
    id: "alm-sanduiche-prato-frango",
    name: "Sanduíche quente de frango desfiado, queijo minas e salada grande",
    category: "principal",
    tags: ["frango", "gluten", "lactose"],
    freezable: false,
    prepTime: "10 min",
    thawNote: "Ótimo para substituir o jantar em dias corridos usando o frango do lote.",
    ingredients: [
      { name: "Pão de forma integral", sector: "Mercearia & Grãos", grams: 75, kcal100: 253, p100: 9.4, c100: 49.9, g100: 3.7, fib100: 6.9, scalable: true, isBatch: false, unitHint: "3 fatias", role: "core" },
      { name: "Frango desfiado cozido (base lote)", sector: "Açougue & Peixaria", grams: 120, kcal100: 163, p100: 31.0, c100: 0, g100: 3.6, fib100: 0, scalable: true, isBatch: true, rawFactor: 1.35, role: "core" },
      { name: "Queijo minas frescal", sector: "Laticínios & Ovos", grams: 35, kcal100: 264, p100: 17.4, c100: 3.2, g100: 20.2, fib100: 0, scalable: true, isBatch: false, role: "core" },
      { name: "Tomate e alface (salada)", sector: "Hortifrúti", grams: 120, kcal100: 16, p100: 1.0, c100: 3.1, g100: 0.2, fib100: 1.4, scalable: false, isBatch: false, role: "veg" }
    ],
    steps: [
      "Monte o sanduíche com o frango desfiado aquecido e o queijo minas e doure na sanduicheira ou frigideira.",
      "Acompanhe com uma tigela caprichada de salada de alface e tomate."
    ],
    notes: "Jantar prático com os mesmos macros de uma refeição tradicional."
  },
  {
    id: "alm-almondega-patinho",
    name: "Almôndegas de patinho assadas ao molho de tomate com arroz e legumes",
    category: "principal",
    tags: ["carne_vermelha"],
    freezable: true,
    prepTime: "30 min (rende lote)",
    thawNote: "Congelar as almôndegas já assadas com o molho.",
    ingredients: [
      { name: "Patinho moído refogado (peso pronto)", sector: "Açougue & Peixaria", grams: 125, kcal100: 219, p100: 35.9, c100: 0, g100: 7.3, fib100: 0, scalable: true, isBatch: true, rawFactor: 1.35, role: "core" },
      { name: "Arroz branco cozido", sector: "Mercearia & Grãos", grams: 125, kcal100: 128, p100: 2.5, c100: 28.1, g100: 0.2, fib100: 1.6, scalable: true, isBatch: true, rawFactor: 0.40, role: "core" },
      { name: "Feijão carioca cozido", sector: "Mercearia & Grãos", grams: 80, kcal100: 76, p100: 4.8, c100: 13.6, g100: 0.5, fib100: 8.5, scalable: true, isBatch: true, rawFactor: 0.35, role: "core" },
      { name: "Abobrinha grelhada", sector: "Hortifrúti", grams: 100, kcal100: 19, p100: 1.1, c100: 3.5, g100: 0.2, fib100: 1.4, scalable: false, isBatch: false, role: "veg" }
    ],
    steps: [
      "Modele bolinhas de patinho temperado com alho, cebola e ervas e asse na airfryer por 12 minutos.",
      "Aqueça com molho de tomate caseiro e sirva com arroz, feijão e abobrinha."
    ],
    notes: "Excelente opção para variar a forma de consumir carne moída magra."
  },
  {
    id: "alm-sopa-carne-batata",
    name: "Caldo nutritivo de carne magra com batata e legumes",
    category: "principal",
    tags: ["carne_vermelha"],
    freezable: true,
    prepTime: "30 min (rende lote)",
    thawNote: "Congela muito bem em potes para o jantar.",
    ingredients: [
      { name: "Patinho em cubos cozido na pressão", sector: "Açougue & Peixaria", grams: 120, kcal100: 219, p100: 35.9, c100: 0, g100: 7.3, fib100: 0, scalable: true, isBatch: true, rawFactor: 1.35, role: "core" },
      { name: "Batata inglesa cozida (para purê)", sector: "Hortifrúti", grams: 190, kcal100: 52, p100: 1.2, c100: 11.9, g100: 0.1, fib100: 1.3, scalable: true, isBatch: true, role: "core" },
      { name: "Cenoura e chuchu refogados", sector: "Hortifrúti", grams: 130, kcal100: 28, p100: 0.9, c100: 6.1, g100: 0.1, fib100: 2.0, scalable: false, isBatch: true, role: "veg" },
      { name: "Azeite de oliva", sector: "Temperos / Conferir em Casa", grams: 4, kcal100: 884, p100: 0, c100: 0, g100: 100, fib100: 0, scalable: false, estimated: true, isBatch: false }
    ],
    steps: [
      "Cozinhe o patinho em cubos na pressão com alho, cebola, batata e legumes até ficar bem macio.",
      "Amasse metade das batatas no próprio caldo para engrossar e finalize com salsinha."
    ],
    notes: "Refeição quente, leve e de fácil digestão para a noite."
  },
  {
    id: "alm-grao-bico-arroz",
    name: "Ensopado de grão-de-bico com arroz, abóbora e salada",
    category: "principal",
    tags: ["vegetariano"],
    freezable: true,
    prepTime: "35 min (rende lote)",
    thawNote: "O ensopado de grão-de-bico congela muito bem em potes.",
    ingredients: [
      { name: "Grão-de-bico cozido refogado", sector: "Mercearia & Grãos", grams: 160, kcal100: 164, p100: 8.9, c100: 27.4, g100: 2.6, fib100: 7.6, scalable: true, isBatch: true, rawFactor: 0.45, role: "core" },
      { name: "Arroz branco cozido", sector: "Mercearia & Grãos", grams: 120, kcal100: 128, p100: 2.5, c100: 28.1, g100: 0.2, fib100: 1.6, scalable: true, isBatch: true, rawFactor: 0.40, role: "core" },
      { name: "Abóbora cabotiá cozida", sector: "Hortifrúti", grams: 120, kcal100: 48, p100: 1.4, c100: 10.8, g100: 0.7, fib100: 2.5, scalable: true, isBatch: false, role: "veg" },
      { name: "Tomate e alface (salada)", sector: "Hortifrúti", grams: 100, kcal100: 16, p100: 1.0, c100: 3.1, g100: 0.2, fib100: 1.4, scalable: false, isBatch: false, role: "veg" },
      { name: "Azeite de oliva", sector: "Temperos / Conferir em Casa", grams: 6, kcal100: 884, p100: 0, c100: 0, g100: 100, fib100: 0, scalable: false, estimated: true, isBatch: false }
    ],
    steps: [
      "Deixe o grão-de-bico de molho por 8h, cozinhe na pressão por 15 min e refogue com tomate, cebola, alho e cominho.",
      "Sirva com arroz, abóbora cozida e salada temperada com azeite e limão."
    ],
    notes: "Opção 100% vegetal, sem glúten e sem lactose."
  },
  {
    id: "alm-lentilha-ovo",
    name: "Arroz com lentilha, ovos cozidos e legumes salteados",
    category: "principal",
    tags: ["vegetariano", "ovo"],
    freezable: false,
    prepTime: "25 min",
    thawNote: "Arroz e lentilha podem ser feitos em lote; ovos cozidos na hora.",
    ingredients: [
      { name: "Lentilha cozida", sector: "Mercearia & Grãos", grams: 140, kcal100: 93, p100: 6.3, c100: 16.3, g100: 0.5, fib100: 7.9, scalable: true, isBatch: true, rawFactor: 0.40, role: "core" },
      { name: "Arroz branco cozido", sector: "Mercearia & Grãos", grams: 110, kcal100: 128, p100: 2.5, c100: 28.1, g100: 0.2, fib100: 1.6, scalable: true, isBatch: true, rawFactor: 0.40, role: "core" },
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 100, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "aprox. 2 unidades", role: "core" },
      { name: "Cenoura e chuchu refogados", sector: "Hortifrúti", grams: 110, kcal100: 28, p100: 0.9, c100: 6.1, g100: 0.1, fib100: 2.0, scalable: false, isBatch: false, role: "veg" }
    ],
    steps: [
      "Cozinhe a lentilha com louro e alho por cerca de 15 minutos e misture ao arroz.",
      "Sirva com os ovos cozidos (8 min após fervura) e legumes refogados."
    ],
    notes: "Estimativa: 2 ovos médios equivalem a 100g."
  },

  // ==================== LANCHES (10 OPÇÕES) ====================
  {
    id: "lan-fruta-castanha",
    name: "Maçã com mix de castanha-do-pará e amendoim",
    category: "lanche",
    tags: [],
    freezable: false,
    prepTime: "2 min",
    thawNote: "Pronto para consumo.",
    ingredients: [
      { name: "Maçã fuji", sector: "Hortifrúti", grams: 130, kcal100: 56, p100: 0.3, c100: 15.2, g100: 0, fib100: 1.3, scalable: true, isBatch: false, unitHint: "1 unidade média", role: "fruit" },
      { name: "Amendoim torrado sem sal / Castanha-do-pará", sector: "Mercearia & Grãos", grams: 20, kcal100: 606, p100: 22.0, c100: 15.0, g100: 53.0, fib100: 7.5, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Lave a fruta e consuma acompanhada da porção medida de castanhas/amendoim."
    ],
    notes: "Sem glúten, sem lactose e prático para levar fora de casa."
  },
  {
    id: "lan-pao-pate-frango",
    name: "Sanduíche natural de frango desfiado com requeijão light",
    category: "lanche",
    tags: ["gluten", "lactose", "frango"],
    freezable: false,
    prepTime: "5 min",
    thawNote: "Usa a base de frango desfiado já cozida.",
    ingredients: [
      { name: "Pão de forma integral", sector: "Mercearia & Grãos", grams: 50, kcal100: 253, p100: 9.4, c100: 49.9, g100: 3.7, fib100: 6.9, scalable: true, isBatch: false, unitHint: "2 fatias", role: "core" },
      { name: "Frango desfiado cozido (base lote)", sector: "Açougue & Peixaria", grams: 60, kcal100: 163, p100: 31.0, c100: 0, g100: 3.6, fib100: 0, scalable: true, isBatch: true, rawFactor: 1.35, role: "core" },
      { name: "Requeijão cremoso light", sector: "Laticínios & Ovos", grams: 20, kcal100: 185, p100: 11.0, c100: 4.5, g100: 13.5, fib100: 0, scalable: false, estimated: true, role: "core" }
    ],
    steps: [
      "Misture o frango desfiado com o requeijão light, salsinha e uma pitada de sal.",
      "Recheie as duas fatias de pão integral."
    ],
    notes: "Estimativa: 1 colher de sopa rasa de requeijão light (20g)."
  },
  {
    id: "lan-banana-aveia",
    name: "Banana amassada com aveia em flocos e canela",
    category: "lanche",
    tags: [],
    freezable: false,
    prepTime: "3 min",
    thawNote: "Preparo na hora.",
    ingredients: [
      { name: "Banana prata", sector: "Hortifrúti", grams: 90, kcal100: 98, p100: 1.3, c100: 26.0, g100: 0.1, fib100: 2.0, scalable: true, isBatch: false, unitHint: "1 unidade", role: "fruit" },
      { name: "Aveia em flocos", sector: "Mercearia & Grãos", grams: 25, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Amasse a banana em um prato fundo, misture a aveia e polvilhe canela."
    ],
    notes: "Opção prática, econômica e sem lactose."
  },
  {
    id: "lan-iogurte-morango",
    name: "Iogurte natural com morangos e semente de chia",
    category: "lanche",
    tags: ["lactose"],
    freezable: false,
    prepTime: "5 min",
    thawNote: "Montagem na hora.",
    ingredients: [
      { name: "Iogurte natural integral ou desnatado", sector: "Laticínios & Ovos", grams: 170, kcal100: 60, p100: 4.1, c100: 5.5, g100: 2.2, fib100: 0, scalable: true, isBatch: false, unitHint: "1 pote", role: "core" },
      { name: "Morango fresco", sector: "Hortifrúti", grams: 100, kcal100: 30, p100: 0.9, c100: 6.8, g100: 0.3, fib100: 1.7, scalable: true, isBatch: false, role: "fruit" },
      { name: "Semente de chia", sector: "Mercearia & Grãos", grams: 10, kcal100: 486, p100: 16.5, c100: 42.1, g100: 30.7, fib100: 34.4, scalable: false, estimated: true }
    ],
    steps: [
      "Pique os morangos higienizados e misture com o iogurte e a chia."
    ],
    notes: "Estimativa: 1 colher de sopa rasa de chia (10g)."
  },
  {
    id: "lan-misto-integral",
    name: "Sanduíche quente de queijo minas com tomate e orégano",
    category: "lanche",
    tags: ["gluten", "lactose"],
    freezable: false,
    prepTime: "5 min",
    thawNote: "Preparo na hora.",
    ingredients: [
      { name: "Pão de forma integral", sector: "Mercearia & Grãos", grams: 50, kcal100: 253, p100: 9.4, c100: 49.9, g100: 3.7, fib100: 6.9, scalable: true, isBatch: false, unitHint: "2 fatias", role: "core" },
      { name: "Queijo minas frescal", sector: "Laticínios & Ovos", grams: 40, kcal100: 264, p100: 17.4, c100: 3.2, g100: 20.2, fib100: 0, scalable: true, isBatch: false, role: "core" },
      { name: "Tomate e alface (salada)", sector: "Hortifrúti", grams: 50, kcal100: 16, p100: 1.0, c100: 3.1, g100: 0.2, fib100: 1.4, scalable: false, isBatch: false, role: "veg" }
    ],
    steps: [
      "Recheie o pão integral com o queijo minas, rodelas de tomate e orégano e aqueça na sanduicheira."
    ],
    notes: "Lanche salgado prático e rico em cálcio e fibras."
  },
  {
    id: "lan-fruta-pasta-amendoim",
    name: "Maçã ou banana fatiada com pasta de amendoim integral",
    category: "lanche",
    tags: [],
    freezable: false,
    prepTime: "3 min",
    thawNote: "Pronto na hora.",
    ingredients: [
      { name: "Maçã fuji", sector: "Hortifrúti", grams: 130, kcal100: 56, p100: 0.3, c100: 15.2, g100: 0, fib100: 1.3, scalable: true, isBatch: false, role: "fruit" },
      { name: "Pasta de amendoim integral", sector: "Mercearia & Grãos", grams: 20, kcal100: 588, p100: 25.0, c100: 14.0, g100: 48.0, fib100: 6.0, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Corte a fruta em fatias e sirva com a pasta de amendoim por cima."
    ],
    notes: "Sem glúten, sem lactose e ótimo controle de saciedade."
  },
  {
    id: "lan-ovos-cozidos-fruta",
    name: "Ovos cozidos temperados com azeite e porção de fruta",
    category: "lanche",
    tags: ["ovo"],
    freezable: false,
    prepTime: "10 min",
    thawNote: "Pode deixar os ovos cozidos na geladeira por até 2 dias.",
    ingredients: [
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 100, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "2 unidades", role: "core" },
      { name: "Mamão formosa", sector: "Hortifrúti", grams: 140, kcal100: 45, p100: 0.8, c100: 11.6, g100: 0.1, fib100: 1.8, scalable: true, isBatch: false, role: "fruit" }
    ],
    steps: [
      "Cozinhe os ovos por 8 minutos, tempere com uma pitada de sal e orégano e acompanhe com a fruta."
    ],
    notes: "Lanche proteico sem glúten e sem lactose."
  },
  {
    id: "lan-mini-crepioca",
    name: "Mini crepioca de queijo minas e orégano",
    category: "lanche",
    tags: ["ovo", "lactose"],
    freezable: false,
    prepTime: "6 min",
    thawNote: "Preparo na hora.",
    ingredients: [
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 50, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "1 unidade", role: "core" },
      { name: "Goma de tapioca hidratada", sector: "Mercearia & Grãos", grams: 30, kcal100: 240, p100: 0.2, c100: 59.6, g100: 0, fib100: 0.5, scalable: true, isBatch: false, role: "core" },
      { name: "Queijo minas frescal", sector: "Laticínios & Ovos", grams: 25, kcal100: 264, p100: 17.4, c100: 3.2, g100: 20.2, fib100: 0, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Bata o ovo com a tapioca e o queijo picado e doure na frigideira antiaderente."
    ],
    notes: "Sem glúten e alta saciedade para a tarde."
  },

  // ==================== OPÇÕES COM WHEY PROTEIN (CAFÉ, ALMOÇO/JANTAR E LANCHE) ====================
  {
    id: "cafe-panqueca-whey",
    name: "Panqueca proteica de banana, aveia e Whey Protein",
    category: "cafe",
    tags: ["whey", "ovo"],
    freezable: false,
    prepTime: "8 min",
    thawNote: "Preparo na hora em fogo baixo.",
    ingredients: [
      { name: "Whey Protein Concentrado ou Isolado", sector: "Suplementos", grams: 30, kcal100: 400, p100: 80.0, c100: 6.7, g100: 5.0, fib100: 0, scalable: false, isBatch: false, unitHint: "1 scoop padrão (120 kcal)", role: "core" },
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 50, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "1 unidade", role: "core" },
      { name: "Banana prata", sector: "Hortifrúti", grams: 90, kcal100: 98, p100: 1.3, c100: 26.0, g100: 0.1, fib100: 2.0, scalable: true, isBatch: false, unitHint: "1 unidade", role: "fruit" },
      { name: "Aveia em flocos finos", sector: "Mercearia & Grãos", grams: 30, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Amasse a banana e misture o ovo, a aveia, o scoop de Whey Protein e canela até formar uma massa cremosa.",
      "Doure em frigideira antiaderente em fogo baixo por 2 minutos de cada lado."
    ],
    notes: "1 scoop de Whey (30g) fornece ~120 kcal e 24g de proteína. Use fogo baixo para não ressecar."
  },
  {
    id: "cafe-vitamina-whey-morango",
    name: "Vitamina matinal de Whey Protein com morango, banana e aveia",
    category: "cafe",
    tags: ["whey"],
    freezable: false,
    prepTime: "4 min",
    thawNote: "Bater na hora.",
    ingredients: [
      { name: "Whey Protein Concentrado ou Isolado", sector: "Suplementos", grams: 30, kcal100: 400, p100: 80.0, c100: 6.7, g100: 5.0, fib100: 0, scalable: false, isBatch: false, unitHint: "1 scoop padrão (120 kcal)", role: "core" },
      { name: "Bebida de soja sem açúcar (ou leite desnatado)", sector: "Mercearia & Grãos", grams: 220, kcal100: 40, p100: 3.3, c100: 2.0, g100: 2.0, fib100: 0.4, scalable: true, isBatch: false, role: "core" },
      { name: "Banana prata", sector: "Hortifrúti", grams: 90, kcal100: 98, p100: 1.3, c100: 26.0, g100: 0.1, fib100: 2.0, scalable: true, isBatch: false, role: "fruit" },
      { name: "Morango fresco", sector: "Hortifrúti", grams: 100, kcal100: 30, p100: 0.9, c100: 6.8, g100: 0.3, fib100: 1.7, scalable: true, isBatch: false, role: "fruit" },
      { name: "Aveia em flocos", sector: "Mercearia & Grãos", grams: 25, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Bata todos os ingredientes no liquidificador com gelo por 40 segundos até ficar bem cremoso."
    ],
    notes: "Café da manhã rápido para beber em 3 minutos com alta saciedade."
  },
  {
    id: "cafe-mingau-whey",
    name: "Mingau proteico de aveia com Whey Protein e pasta de amendoim",
    category: "cafe",
    tags: ["whey"],
    freezable: false,
    prepTime: "6 min",
    thawNote: "Adicione o Whey após desligar o fogo.",
    ingredients: [
      { name: "Whey Protein Concentrado ou Isolado", sector: "Suplementos", grams: 30, kcal100: 400, p100: 80.0, c100: 6.7, g100: 5.0, fib100: 0, scalable: false, isBatch: false, unitHint: "1 scoop padrão (120 kcal)", role: "core" },
      { name: "Aveia em flocos", sector: "Mercearia & Grãos", grams: 40, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" },
      { name: "Bebida de soja sem açúcar (ou leite desnatado)", sector: "Mercearia & Grãos", grams: 200, kcal100: 40, p100: 3.3, c100: 2.0, g100: 2.0, fib100: 0.4, scalable: true, isBatch: false, role: "core" },
      { name: "Pasta de amendoim integral", sector: "Mercearia & Grãos", grams: 15, kcal100: 588, p100: 25.0, c100: 14.0, g100: 48.0, fib100: 6.0, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Cozinhe a aveia com o leite/bebida vegetal por 3 minutos até engrossar e desligue o fogo.",
      "Misture o scoop de Whey Protein vigorosamente e finalize com a pasta de amendoim."
    ],
    notes: "Misturar o Whey com o fogo desligado preserva a textura cremosa sem empelotar."
  },
  {
    id: "alm-shake-substituto-whey",
    name: "Shake substituto de refeição com Whey Protein, aveia, banana e pasta de amendoim",
    category: "principal",
    tags: ["whey", "vegetariano"],
    freezable: false,
    prepTime: "4 min",
    thawNote: "Bater na hora (substitui almoço ou jantar corrido).",
    ingredients: [
      { name: "Whey Protein Concentrado ou Isolado", sector: "Suplementos", grams: 35, kcal100: 400, p100: 80.0, c100: 6.7, g100: 5.0, fib100: 0, scalable: true, isBatch: false, unitHint: "aprox. 1 scoop e meio", role: "core" },
      { name: "Bebida de soja sem açúcar (ou leite desnatado)", sector: "Mercearia & Grãos", grams: 260, kcal100: 40, p100: 3.3, c100: 2.0, g100: 2.0, fib100: 0.4, scalable: true, isBatch: false, role: "core" },
      { name: "Aveia em flocos", sector: "Mercearia & Grãos", grams: 45, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" },
      { name: "Banana prata", sector: "Hortifrúti", grams: 110, kcal100: 98, p100: 1.3, c100: 26.0, g100: 0.1, fib100: 2.0, scalable: true, isBatch: false, role: "fruit" },
      { name: "Pasta de amendoim integral", sector: "Mercearia & Grãos", grams: 20, kcal100: 588, p100: 25.0, c100: 14.0, g100: 48.0, fib100: 6.0, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Coloque o leite/bebida vegetal, o Whey Protein, a aveia, a fruta e a pasta de amendoim no liquidificador.",
      "Bata com gelo por 1 minuto até formar um shake espesso e nutritivo."
    ],
    notes: "Combina proteína rápida (Whey), fibras (aveia) e gorduras boas (amendoim) para substituir almoço ou jantar sem dar fome."
  },
  {
    id: "alm-bowl-whey-iogurte",
    name: "Tigela proteica rápida de iogurte, Whey Protein, aveia, fruta e castanhas",
    category: "principal",
    tags: ["whey", "lactose", "vegetariano"],
    freezable: false,
    prepTime: "5 min",
    thawNote: "Montagem rápida sem fogão para almoço ou jantar leve.",
    ingredients: [
      { name: "Whey Protein Concentrado ou Isolado", sector: "Suplementos", grams: 30, kcal100: 400, p100: 80.0, c100: 6.7, g100: 5.0, fib100: 0, scalable: false, isBatch: false, unitHint: "1 scoop padrão (120 kcal)", role: "core" },
      { name: "Iogurte natural integral ou desnatado", sector: "Laticínios & Ovos", grams: 170, kcal100: 60, p100: 4.1, c100: 5.5, g100: 2.2, fib100: 0, scalable: true, isBatch: false, unitHint: "1 pote", role: "core" },
      { name: "Aveia em flocos", sector: "Mercearia & Grãos", grams: 40, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" },
      { name: "Banana prata", sector: "Hortifrúti", grams: 100, kcal100: 98, p100: 1.3, c100: 26.0, g100: 0.1, fib100: 2.0, scalable: true, isBatch: false, role: "fruit" },
      { name: "Amendoim torrado sem sal / Castanha-do-pará", sector: "Mercearia & Grãos", grams: 20, kcal100: 606, p100: 22.0, c100: 15.0, g100: 53.0, fib100: 7.5, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Misture o scoop de Whey Protein no iogurte natural até virar um creme tipo mousse.",
      "Adicione a aveia, a fruta picada e as castanhas por cima."
    ],
    notes: "Ótima opção de jantar rápido em noites quentes ou sem tempo de cozinhar."
  },
  {
    id: "alm-crepioca-shake-whey",
    name: "Crepioca de queijo minas acompanhada de Shake de Whey Protein",
    category: "principal",
    tags: ["whey", "ovo", "lactose", "vegetariano"],
    freezable: false,
    prepTime: "8 min",
    thawNote: "Preparo rápido na hora.",
    ingredients: [
      { name: "Whey Protein Concentrado ou Isolado", sector: "Suplementos", grams: 30, kcal100: 400, p100: 80.0, c100: 6.7, g100: 5.0, fib100: 0, scalable: false, isBatch: false, unitHint: "1 scoop em água (120 kcal)", role: "core" },
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 100, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "2 unidades", role: "core" },
      { name: "Goma de tapioca hidratada", sector: "Mercearia & Grãos", grams: 55, kcal100: 240, p100: 0.2, c100: 59.6, g100: 0, fib100: 0.5, scalable: true, isBatch: false, role: "core" },
      { name: "Queijo minas frescal", sector: "Laticínios & Ovos", grams: 40, kcal100: 264, p100: 17.4, c100: 3.2, g100: 20.2, fib100: 0, scalable: true, isBatch: false, role: "core" },
      { name: "Tomate e alface (salada)", sector: "Hortifrúti", grams: 100, kcal100: 16, p100: 1.0, c100: 3.1, g100: 0.2, fib100: 1.4, scalable: false, isBatch: false, role: "veg" }
    ],
    steps: [
      "Prepare a crepioca batendo os ovos com a tapioca e recheando com queijo minas e tomate.",
      "Acompanhe com 1 scoop de Whey Protein batido em 200 ml de água bem gelada."
    ],
    notes: "Almoço ou jantar salgado prático que bate facilmente a meta de proteínas com o Whey."
  },
  {
    id: "lan-mousse-whey-cacau",
    name: "Mousse proteico de iogurte natural com Whey Protein e cacau",
    category: "lanche",
    tags: ["whey", "lactose"],
    freezable: false,
    prepTime: "3 min",
    thawNote: "Montagem na hora (pode gelar por 10 min).",
    ingredients: [
      { name: "Whey Protein Concentrado ou Isolado", sector: "Suplementos", grams: 30, kcal100: 400, p100: 80.0, c100: 6.7, g100: 5.0, fib100: 0, scalable: false, isBatch: false, unitHint: "1 scoop padrão (120 kcal)", role: "core" },
      { name: "Iogurte natural integral ou desnatado", sector: "Laticínios & Ovos", grams: 170, kcal100: 60, p100: 4.1, c100: 5.5, g100: 2.2, fib100: 0, scalable: true, isBatch: false, unitHint: "1 pote", role: "core" },
      { name: "Cacau em pó 100%", sector: "Mercearia & Grãos", grams: 10, kcal100: 228, p100: 19.6, c100: 14.0, g100: 13.7, fib100: 33.2, scalable: false, estimated: true, role: "core" }
    ],
    steps: [
      "Misture o scoop de Whey Protein e o cacau em pó no iogurte natural até virar uma mousse cremosa.",
      "Consuma gelado no café da tarde."
    ],
    notes: "Mata a vontade de doce à tarde com ~32g de proteína e poucas calorias."
  },
  {
    id: "lan-shake-whey-banana",
    name: "Shake rápido de café da tarde com Whey Protein, banana e aveia",
    category: "lanche",
    tags: ["whey"],
    freezable: false,
    prepTime: "3 min",
    thawNote: "Bater ou agitar na coqueteleira.",
    ingredients: [
      { name: "Whey Protein Concentrado ou Isolado", sector: "Suplementos", grams: 30, kcal100: 400, p100: 80.0, c100: 6.7, g100: 5.0, fib100: 0, scalable: false, isBatch: false, unitHint: "1 scoop padrão (120 kcal)", role: "core" },
      { name: "Banana prata", sector: "Hortifrúti", grams: 90, kcal100: 98, p100: 1.3, c100: 26.0, g100: 0.1, fib100: 2.0, scalable: true, isBatch: false, unitHint: "1 unidade", role: "fruit" },
      { name: "Aveia em flocos", sector: "Mercearia & Grãos", grams: 20, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Bata o Whey Protein com 200 ml de água gelada, a banana e a aveia (ou tome o Whey na coqueteleira e coma a banana com aveia)."
    ],
    notes: "Sem lactose (usando Whey Isolado ou água) e super prático para levar ao trabalho."
  },
  {
    id: "lan-whey-fruta-castanha",
    name: "Whey Protein na coqueteleira acompanhado de maçã e castanhas",
    category: "lanche",
    tags: ["whey"],
    freezable: false,
    prepTime: "2 min",
    thawNote: "Zero preparo de cozinha.",
    ingredients: [
      { name: "Whey Protein Concentrado ou Isolado", sector: "Suplementos", grams: 30, kcal100: 400, p100: 80.0, c100: 6.7, g100: 5.0, fib100: 0, scalable: false, isBatch: false, unitHint: "1 scoop em água (120 kcal)", role: "core" },
      { name: "Maçã fuji", sector: "Hortifrúti", grams: 120, kcal100: 56, p100: 0.3, c100: 15.2, g100: 0, fib100: 1.3, scalable: true, isBatch: false, role: "fruit" },
      { name: "Amendoim torrado sem sal / Castanha-do-pará", sector: "Mercearia & Grãos", grams: 15, kcal100: 606, p100: 22.0, c100: 15.0, g100: 53.0, fib100: 7.5, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Dissolva 1 scoop de Whey Protein em 200 ml de água gelada na coqueteleira e consuma com a fruta e as castanhas."
    ],
    notes: "Ideal para a correria da tarde fora de casa."
  },

  // ==================== CEIA NOTURNA (FOME À NOITE / MADRUGADA — COM E SEM WHEY) ====================
  {
    id: "ceia-pudim-chia-whey",
    name: "Pudim noturno de chia com Whey Protein e leite vegetal",
    category: "ceia",
    tags: ["whey"],
    freezable: false,
    prepTime: "3 min",
    thawNote: "Deixar hidratando na geladeira por 20 min ou desde cedo.",
    ingredients: [
      { name: "Whey Protein Concentrado ou Isolado", sector: "Suplementos", grams: 30, kcal100: 400, p100: 80.0, c100: 6.7, g100: 5.0, fib100: 0, scalable: false, isBatch: false, unitHint: "1 scoop padrão (120 kcal)", role: "core" },
      { name: "Bebida de soja sem açúcar (ou leite desnatado)", sector: "Mercearia & Grãos", grams: 150, kcal100: 40, p100: 3.3, c100: 2.0, g100: 2.0, fib100: 0.4, scalable: true, isBatch: false, role: "core" },
      { name: "Semente de chia", sector: "Mercearia & Grãos", grams: 15, kcal100: 486, p100: 16.5, c100: 42.1, g100: 30.7, fib100: 34.4, scalable: false, estimated: true, role: "core" }
    ],
    steps: [
      "Dissolva o Whey Protein no leite/bebida vegetal, misture a semente de chia e deixe firmar na geladeira.",
      "Consuma gelado quando bater fome à noite ou de madrugada."
    ],
    notes: "A chia forma um gel rico em fibras que retarda a digestão e segura a fome durante toda a madrugada."
  },
  {
    id: "ceia-mingau-whey-canela",
    name: "Mingau quente relaxante de aveia com Whey Protein e canela",
    category: "ceia",
    tags: ["whey"],
    freezable: false,
    prepTime: "5 min",
    thawNote: "Preparo rápido no micro-ondas ou fogão.",
    ingredients: [
      { name: "Whey Protein Concentrado ou Isolado", sector: "Suplementos", grams: 30, kcal100: 400, p100: 80.0, c100: 6.7, g100: 5.0, fib100: 0, scalable: false, isBatch: false, unitHint: "1 scoop padrão (120 kcal)", role: "core" },
      { name: "Aveia em flocos finos", sector: "Mercearia & Grãos", grams: 25, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" },
      { name: "Bebida de soja sem açúcar (ou leite desnatado)", sector: "Mercearia & Grãos", grams: 150, kcal100: 40, p100: 3.3, c100: 2.0, g100: 2.0, fib100: 0.4, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Aqueça o leite/bebida vegetal com a aveia por 1 minuto e meio no micro-ondas (ou fogão).",
      "Misture o scoop de Whey Protein fora do fogo e polvilhe canela."
    ],
    notes: "Ótimo para quem fica acordado até tarde e sente vontade de comer algo quente e doce à noite."
  },
  {
    id: "ceia-creme-iogurte-whey",
    name: "Creme noturno de iogurte natural com Whey Protein e morangos",
    category: "ceia",
    tags: ["whey", "lactose"],
    freezable: false,
    prepTime: "3 min",
    thawNote: "Montagem na hora.",
    ingredients: [
      { name: "Whey Protein Concentrado ou Isolado", sector: "Suplementos", grams: 25, kcal100: 400, p100: 80.0, c100: 6.7, g100: 5.0, fib100: 0, scalable: false, isBatch: false, unitHint: "1 scoop raso (100 kcal)", role: "core" },
      { name: "Iogurte natural integral ou desnatado", sector: "Laticínios & Ovos", grams: 170, kcal100: 60, p100: 4.1, c100: 5.5, g100: 2.2, fib100: 0, scalable: true, isBatch: false, unitHint: "1 pote", role: "core" },
      { name: "Morango fresco", sector: "Hortifrúti", grams: 80, kcal100: 30, p100: 0.9, c100: 6.8, g100: 0.3, fib100: 1.7, scalable: true, isBatch: false, role: "fruit" }
    ],
    steps: [
      "Misture o Whey Protein ao iogurte natural e finalize com os morangos picados."
    ],
    notes: "Ceia leve, proteica e refrescante com baixíssimo teor de carboidratos."
  },
  {
    id: "ceia-iogurte-castanhas",
    name: "Iogurte natural com chia e castanhas (Ceia sem Whey)",
    category: "ceia",
    tags: ["lactose"],
    freezable: false,
    prepTime: "2 min",
    thawNote: "Pronto na hora.",
    ingredients: [
      { name: "Iogurte natural integral ou desnatado", sector: "Laticínios & Ovos", grams: 170, kcal100: 60, p100: 4.1, c100: 5.5, g100: 2.2, fib100: 0, scalable: true, isBatch: false, unitHint: "1 pote", role: "core" },
      { name: "Semente de chia", sector: "Mercearia & Grãos", grams: 10, kcal100: 486, p100: 16.5, c100: 42.1, g100: 30.7, fib100: 34.4, scalable: false, estimated: true, role: "core" },
      { name: "Amendoim torrado sem sal / Castanha-do-pará", sector: "Mercearia & Grãos", grams: 15, kcal100: 606, p100: 22.0, c100: 15.0, g100: 53.0, fib100: 7.5, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Misture a chia e as castanhas picadas ao iogurte natural."
    ],
    notes: "Opção sem Whey com gorduras boas e fibras para segurar a fome de madrugada."
  },
  {
    id: "ceia-abacate-cacau",
    name: "Creme noturno de abacate com cacau 100% (Ceia sem Whey e sem lactose)",
    category: "ceia",
    tags: [],
    freezable: false,
    prepTime: "4 min",
    thawNote: "Preparo na hora.",
    ingredients: [
      { name: "Abacate maduro", sector: "Hortifrúti", grams: 100, kcal100: 96, p100: 1.2, c100: 6.0, g100: 8.4, fib100: 6.3, scalable: true, isBatch: false, role: "core" },
      { name: "Cacau em pó 100%", sector: "Mercearia & Grãos", grams: 10, kcal100: 228, p100: 19.6, c100: 14.0, g100: 13.7, fib100: 33.2, scalable: false, estimated: true, role: "core" },
      { name: "Aveia em flocos", sector: "Mercearia & Grãos", grams: 15, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Amasse bem o abacate com um garfo (ou mixer) junto com o cacau 100% e a aveia (adicione gotas de adoçante natural se desejar)."
    ],
    notes: "Rico em gorduras boas e fibras, não eleva a glicose antes de dormir."
  },
  {
    id: "ceia-ovos-azeite",
    name: "Ovos cozidos ou mexidos com ervas e tomate (Ceia salgada sem Whey)",
    category: "ceia",
    tags: ["ovo"],
    freezable: false,
    prepTime: "7 min",
    thawNote: "Preparo na hora ou ovos já cozidos na geladeira.",
    ingredients: [
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 100, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "2 unidades", role: "core" },
      { name: "Tomate e alface (salada)", sector: "Hortifrúti", grams: 80, kcal100: 16, p100: 1.0, c100: 3.1, g100: 0.2, fib100: 1.4, scalable: false, isBatch: false, role: "veg" },
      { name: "Azeite de oliva (1 fio)", sector: "Temperos / Conferir em Casa", grams: 3, kcal100: 884, p100: 0, c100: 0, g100: 100, fib100: 0, scalable: false, estimated: true, isBatch: false }
    ],
    steps: [
      "Cozinhe ou mexa os 2 ovos com orégano e um fio de azeite e sirva com tomate picado."
    ],
    notes: "Ceia salgada quase zero carboidrato para quem sente fome de madrugada."
  },

  // ==================== LANCHES PRÉ-TREINO ESPECÍFICOS (FÁCIL DIGESTÃO / ENERGIA E RENDIMENTO) ====================
  {
    id: "pre-banana-aveia-canela",
    name: "Banana amassada com aveia fina e canela (Pré-Treino de digestão rápida)",
    category: "pre_treino",
    tags: [],
    freezable: false,
    prepTime: "3 min",
    thawNote: "Preparo na hora ou fácil de levar na bolsa.",
    ingredients: [
      { name: "Banana prata", sector: "Hortifrúti", grams: 110, kcal100: 98, p100: 1.3, c100: 26.0, g100: 0.1, fib100: 2.0, scalable: true, isBatch: false, unitHint: "1 a 2 unidades", role: "fruit" },
      { name: "Aveia em flocos finos", sector: "Mercearia & Grãos", grams: 30, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Amasse a banana com a aveia fina e canela de 45 a 60 minutos antes do treino e beba 300 ml de água."
    ],
    notes: "Pré-treino clássico: fornece glicose rápida e sustentada com pouquíssima gordura para não pesar no estômago durante o treino."
  },
  {
    id: "pre-tapioca-frango-leve",
    name: "Tapioca leve de frango desfiado sem gordura (Pré-Treino sólido)",
    category: "pre_treino",
    tags: ["frango"],
    freezable: false,
    prepTime: "7 min",
    thawNote: "Usa o frango desfiado do lote.",
    ingredients: [
      { name: "Goma de tapioca hidratada", sector: "Mercearia & Grãos", grams: 65, kcal100: 240, p100: 0.2, c100: 59.6, g100: 0, fib100: 0.5, scalable: true, isBatch: false, role: "core" },
      { name: "Frango desfiado cozido (base lote)", sector: "Açougue & Peixaria", grams: 55, kcal100: 163, p100: 31.0, c100: 0, g100: 3.6, fib100: 0, scalable: true, isBatch: true, rawFactor: 1.35, role: "core" }
    ],
    steps: [
      "Prepare o disco de tapioca na frigideira seca, recheie com o frango desfiado magro e consuma cerca de 50 a 60 minutos antes do treino."
    ],
    notes: "Sem glúten, sem lactose e de esvaziamento gástrico rápido (sem queijos gordos para facilitar o treino)."
  },
  {
    id: "pre-torrada-ovo-fruta",
    name: "Pão integral tostado com ovo mexido leve e banana (Pré-Treino)",
    category: "pre_treino",
    tags: ["gluten", "ovo"],
    freezable: false,
    prepTime: "6 min",
    thawNote: "Preparo na hora.",
    ingredients: [
      { name: "Pão de forma integral", sector: "Mercearia & Grãos", grams: 50, kcal100: 253, p100: 9.4, c100: 49.9, g100: 3.7, fib100: 6.9, scalable: true, isBatch: false, unitHint: "2 fatias", role: "core" },
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 50, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "1 unidade", role: "core" },
      { name: "Banana prata", sector: "Hortifrúti", grams: 80, kcal100: 98, p100: 1.3, c100: 26.0, g100: 0.1, fib100: 2.0, scalable: true, isBatch: false, role: "fruit" }
    ],
    steps: [
      "Toste o pão integral, acompanhe com o ovo mexido feito em frigideira antiaderente e a fruta."
    ],
    notes: "Equilíbrio ideal entre carboidrato complexo e proteína leve para treinos de força ou aeróbico."
  },
  {
    id: "pre-cuscuz-ovo-leve",
    name: "Cuscuz de milho com ovo cozido (Pré-Treino de energia constante)",
    category: "pre_treino",
    tags: ["ovo"],
    freezable: false,
    prepTime: "10 min",
    thawNote: "Preparo rápido na cuscuzeira.",
    ingredients: [
      { name: "Cuscuz de milho cozido (flocão)", sector: "Mercearia & Grãos", grams: 120, kcal100: 113, p100: 2.2, c100: 25.3, g100: 0.7, fib100: 2.1, scalable: true, isBatch: false, rawFactor: 0.50, role: "core" },
      { name: "Ovo de galinha inteiro", sector: "Laticínios & Ovos", grams: 50, kcal100: 143, p100: 13.0, c100: 1.6, g100: 8.9, fib100: 0, scalable: true, isBatch: false, unitHint: "1 unidade", role: "core" }
    ],
    steps: [
      "Consuma o cuscuz de milho cozido no vapor com o ovo cerca de 60 minutos antes de treinar."
    ],
    notes: "Excelente fonte de glicogênio muscular, sem glúten e sem lactose."
  },
  {
    id: "pre-shake-whey-banana",
    name: "Shake Pré-Treino de Whey Protein com banana e aveia",
    category: "pre_treino",
    tags: ["whey"],
    freezable: false,
    prepTime: "3 min",
    thawNote: "Pronto na hora (ideal 30 a 45 min antes do treino).",
    ingredients: [
      { name: "Whey Protein Concentrado ou Isolado", sector: "Suplementos", grams: 30, kcal100: 400, p100: 80.0, c100: 6.7, g100: 5.0, fib100: 0, scalable: false, isBatch: false, unitHint: "1 scoop padrão (120 kcal)", role: "core" },
      { name: "Banana prata", sector: "Hortifrúti", grams: 90, kcal100: 98, p100: 1.3, c100: 26.0, g100: 0.1, fib100: 2.0, scalable: true, isBatch: false, unitHint: "1 unidade", role: "fruit" },
      { name: "Aveia em flocos finos", sector: "Mercearia & Grãos", grams: 20, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Bata o Whey Protein em 200 ml de água gelada com a banana e a aveia (ou tome o Whey na coqueteleira e coma a banana com aveia)."
    ],
    notes: "Digestão líquida ultra-rápida: evita qualquer desconforto abdominal mesmo quando consumido 30 minutos antes do treino."
  },
  {
    id: "pre-iogurte-banana-aveia",
    name: "Iogurte desnatado com banana e aveia (Pré-Treino leve)",
    category: "pre_treino",
    tags: ["lactose"],
    freezable: false,
    prepTime: "3 min",
    thawNote: "Montagem rápida na hora.",
    ingredients: [
      { name: "Iogurte natural desnatado (0% gordura)", sector: "Laticínios & Ovos", grams: 170, kcal100: 41, p100: 3.8, c100: 5.8, g100: 0.3, fib100: 0, scalable: true, isBatch: false, unitHint: "1 pote", role: "core" },
      { name: "Banana prata", sector: "Hortifrúti", grams: 90, kcal100: 98, p100: 1.3, c100: 26.0, g100: 0.1, fib100: 2.0, scalable: true, isBatch: false, role: "fruit" },
      { name: "Aveia em flocos finos", sector: "Mercearia & Grãos", grams: 25, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Misture o iogurte desnatado com a aveia e a banana em rodelas 45 minutos antes do treino."
    ],
    notes: "Baixíssimo teor de gordura (0,3%) para digestão rápida antes do exercício."
  },
  {
    id: "alm-tofu-arroz-chuchu",
    name: "Tofu firme dourado com ervas, arroz, abobrinha e chuchu refogado",
    category: "principal",
    tags: ["vegetariano"],
    freezable: false,
    prepTime: "15 min",
    thawNote: "Preparo rápido na frigideira (arroz pode vir do lote).",
    ingredients: [
      { name: "Tofu firme natural", sector: "Laticínios & Ovos", grams: 120, kcal100: 76, p100: 8.1, c100: 1.9, g100: 4.8, fib100: 0.3, scalable: true, isBatch: false, role: "core" },
      { name: "Arroz branco cozido", sector: "Mercearia & Grãos", grams: 140, kcal100: 128, p100: 2.5, c100: 28.1, g100: 0.2, fib100: 1.6, scalable: true, isBatch: true, rawFactor: 0.40, role: "core" },
      { name: "Cenoura e chuchu refogados", sector: "Hortifrúti", grams: 120, kcal100: 28, p100: 0.9, c100: 6.1, g100: 0.1, fib100: 2.0, scalable: false, isBatch: false, role: "veg" },
      { name: "Azeite de oliva", sector: "Temperos / Conferir em Casa", grams: 8, kcal100: 884, p100: 0, c100: 0, g100: 100, fib100: 0, scalable: true, estimated: true, isBatch: false }
    ],
    steps: [
      "Corte o tofu em cubos, tempere com cúrcuma, alho e ervas e doure na frigideira com um fio de azeite.",
      "Sirva com o arroz aquecido e os legumes refogados."
    ],
    notes: "Opção 100% vegetal, sem glúten, sem lactose, sem ovo e com baixo potássio."
  },
  {
    id: "ceia-maca-assada-canela",
    name: "Maçã cozida ou assada com canela e aveia (Ceia leve sem lactose e sem Whey)",
    category: "ceia",
    tags: ["vegetariano"],
    freezable: false,
    prepTime: "5 min",
    thawNote: "Preparo rápido no micro-ondas ou frigideira.",
    ingredients: [
      { name: "Maçã fuji", sector: "Hortifrúti", grams: 150, kcal100: 56, p100: 0.3, c100: 15.2, g100: 0, fib100: 1.3, scalable: true, isBatch: false, unitHint: "1 unidade grande", role: "fruit" },
      { name: "Aveia em flocos finos", sector: "Mercearia & Grãos", grams: 20, kcal100: 394, p100: 13.9, c100: 66.6, g100: 8.5, fib100: 9.1, scalable: true, isBatch: false, role: "core" }
    ],
    steps: [
      "Pique a maçã sem sementes, polvilhe canela e aqueça por 2 minutos no micro-ondas ou frigideira tampada.",
      "Finalize com a aveia por cima."
    ],
    notes: "Ceia morna, 100% vegetal, sem lactose, sem ovo, suave para refluxo e de baixo potássio."
  },
  {
    id: "pre-tapioca-geleia-fruta",
    name: "Tapioca leve com geleia sem açúcar e maçã (Pré-Treino vegetal rápido)",
    category: "pre_treino",
    tags: ["vegetariano"],
    freezable: false,
    prepTime: "5 min",
    thawNote: "Preparo rápido na frigideira ou fácil de levar embrulhada.",
    ingredients: [
      { name: "Goma de tapioca hidratada", sector: "Mercearia & Grãos", grams: 65, kcal100: 240, p100: 0.2, c100: 59.6, g100: 0, fib100: 0.5, scalable: true, isBatch: false, role: "core" },
      { name: "Geleia de fruta sem açúcar", sector: "Mercearia & Grãos", grams: 20, kcal100: 140, p100: 0.3, c100: 35.0, g100: 0, fib100: 1.0, scalable: true, isBatch: false, role: "core" },
      { name: "Maçã fuji", sector: "Hortifrúti", grams: 120, kcal100: 56, p100: 0.3, c100: 15.2, g100: 0, fib100: 1.3, scalable: true, isBatch: false, unitHint: "1 unidade média", role: "fruit" }
    ],
    steps: [
      "Prepare o disco de tapioca na frigideira seca, espalhe a geleia sem açúcar, dobre e consuma com a fruta 45 minutos antes do treino."
    ],
    notes: "Pré-treino 100% vegetal, sem glúten, sem lactose, sem ovo e de baixíssimo potássio/fósforo."
  }
];

// Reutiliza os valores por 100 g e os fatores de compra do catálogo base.
(() => {
  const base = new Map(window.RECIPE_BANK.flatMap(r => r.ingredients.map(i => [i.name, i])));
  const alimentos = {
    ovo: "Ovo de galinha inteiro",
    mamao: "Mamão formosa",
    azeite: "Azeite de oliva",
    goma: "Goma de tapioca hidratada",
    queijo: "Queijo minas frescal",
    maca: "Maçã fuji",
    frango: "Frango desfiado cozido (base lote)",
    banana: "Banana prata",
    cuscuz: "Cuscuz de milho cozido (flocão)",
    aveia: "Aveia em flocos",
    chia: "Semente de chia",
    pao: "Pão de forma integral",
    morango: "Morango fresco",
    soja: "Bebida de soja sem açúcar (ou leite vegetal)",
    pasta: "Pasta de amendoim integral",
    salada: "Tomate e alface (salada)",
    file: "Peito de frango grelhado (peso pronto)",
    arroz: "Arroz branco cozido",
    carioca: "Feijão carioca cozido",
    legumes: "Cenoura e vagem refogadas",
    patinho: "Patinho moído refogado (peso pronto)",
    batata: "Batata inglesa cozida (para purê)",
    doce: "Batata-doce cozida ou assada",
    brocolis: "Brócolis cozido",
    peixe: "Filé de tilápia assado",
    preto: "Feijão preto cozido",
    abobrinha: "Abobrinha grelhada",
    carne: "Patinho em cubos cozido na pressão",
    abobora: "Abóbora cabotiá cozida",
    grao: "Grão-de-bico cozido refogado",
    lentilha: "Lentilha cozida",
    cacau: "Cacau em pó 100%",
    abacate: "Abacate maduro",
    iogurte: "Iogurte natural desnatado (0% gordura)",
    tofu: "Tofu firme natural",
    geleia: "Geleia de fruta sem açúcar",
  };
  const restricoes = {
    pao: 'gluten', aveia: 'gluten', queijo: 'lactose', iogurte: 'lactose', ovo: 'ovo',
    carne: 'carne_vermelha', patinho: 'carne_vermelha', peixe: 'peixe', frango: 'frango', file: 'frango'
  };

  function incluir(category, id, name, minutos, porcoes, preparo) {
    const tags = [...new Set(Object.keys(porcoes).map(k => restricoes[k]).filter(Boolean))];
    if (!tags.some(t => ['carne_vermelha', 'peixe', 'frango'].includes(t))) tags.push('vegetariano');
    const ingredients = Object.entries(porcoes).map(([key, grams]) => {
      const {unitHint, ...item} = base.get(alimentos[key]);
      return {...item, grams, role: 'core'};
    });
    window.RECIPE_BANK.push({
      id: 'viva-' + id, category, name, tags, ingredients, prepTime: minutos + ' min',
      freezable: false, thawNote: 'Prepare para servir na hora.',
      steps: preparo.match(/[^.]+\./g).map(s => s.trim()),
      notes: 'O tempo considera os ingredientes já cozidos ou assados quando indicado na lista.',
      usoGeral: true
    });
  }

  incluir('cafe', 'torrada-verde', 'Torradas com creme de abacate e ovo', 12, {pao: 60, abacate: 70, ovo: 100},
    'Cozinhe os ovos até a gema firmar e fatie. Amasse o abacate sobre o pão torrado e cubra com as fatias.');
  incluir('cafe', 'cuscuz-tofu', 'Cuscuz com tofu mexido e abobrinha', 10, {cuscuz: 150, tofu: 130, abobrinha: 80, azeite: 5},
    'Esfarele o tofu e doure no azeite. Junte a abobrinha em cubos e o cuscuz soltinho e aqueça bem.');
  incluir('cafe', 'barquinha', 'Barquinhas de mamão com creme de morango', 5, {mamao: 180, morango: 80, iogurte: 170, chia: 10, aveia: 25},
    'Retire as sementes do mamão. Amasse os morangos com iogurte, recheie a cavidade e salpique aveia e chia.');
  incluir('cafe', 'rosti', 'Rösti de batata-doce com minas', 12, {doce: 180, queijo: 60, ovo: 50, azeite: 4},
    'Rale a batata fria e misture com o ovo. Faça duas camadas na frigideira untada com queijo no meio e doure dos dois lados até o ovo cozinhar.');
  incluir('cafe', 'aveia-salgada', 'Aveia cremosa com ovo e brócolis', 10, {aveia: 45, ovo: 100, brocolis: 90, queijo: 30},
    'Cozinhe a aveia em água até engrossar. Incorpore os ovos batidos e mexa até cozinhar por completo. Junte o brócolis picado e o queijo.');
  incluir('cafe', 'tapioca-banana', 'Tapioca de banana dourada com pasta de amendoim', 8, {goma: 60, banana: 90, pasta: 25},
    'Doure a banana em rodelas numa frigideira antiaderente e reserve. Peneire a goma, aqueça até unir e recheie com a pasta e a banana.');
  incluir('cafe', 'pao-grao', 'Sanduíche de pasta de grão-de-bico e salada', 6, {pao: 70, grao: 110, salada: 70, azeite: 5},
    'Bata o grão com azeite e um pouco de água até obter uma pasta. Passe no pão e intercale tomate e alface.');
  incluir('cafe', 'bolinho-maca', 'Bolinhos de maçã na frigideira', 12, {maca: 130, ovo: 100, aveia: 45, azeite: 3},
    'Rale a maçã e misture com ovos batidos e aveia. Doure pequenas colheradas na frigideira untada, virando até o centro ficar cozido.');
  incluir('cafe', 'arroz-doce', 'Arroz cremoso de soja com banana e chia', 10, {arroz: 130, soja: 200, banana: 90, chia: 10},
    'Ferva o arroz com a bebida de soja e a banana amassada. Mexa até ficar cremoso e finalize com chia.');
  incluir('cafe', 'milho-carne', 'Cuscuz na chapa com patinho e minas', 10, {cuscuz: 150, patinho: 90, queijo: 35},
    'Espalhe o cuscuz em frigideira antiaderente e pressione com uma espátula. Cubra com a carne quente e o queijo esfarelado e tampe até aquecer.');
  incluir('cafe', 'panqueca-cab', 'Panquecas de cabotiá e cacau', 14, {abobora: 130, aveia: 45, ovo: 100, cacau: 6},
    'Bata a abóbora amassada com os ovos, a aveia e o cacau. Cozinhe discos pequenos em fogo baixo dos dois lados até firmarem por dentro.');
  incluir('cafe', 'pao-morango', 'Rabanada de frigideira com morangos', 10, {pao: 65, ovo: 100, morango: 120, iogurte: 90},
    'Passe o pão nos ovos batidos e doure em frigideira antiaderente até cozinhar todo o ovo. Sirva com morangos amassados no iogurte.');

  incluir('principal', 'arroz-lentilha', 'Arroz com lentilha, abobrinha e tofu crocante', 15, {arroz: 130, lentilha: 130, tofu: 130, abobrinha: 100, azeite: 6},
    'Seque o tofu e doure em cubos no azeite. Misture o arroz e a lentilha quentes com a abobrinha e distribua o tofu por cima.');
  incluir('principal', 'caldo-preto', 'Caldo de feijão preto com frango e cubos de batata', 12, {preto: 180, frango: 110, batata: 140, azeite: 5},
    'Bata o feijão com água quente e metade da batata. Ferva com o frango e a batata restante em cubos e finalize com azeite.');
  incluir('principal', 'travessa-peixe', 'Tilápia sob crosta de purê de cabotiá', 20, {peixe: 150, abobora: 190, queijo: 35, arroz: 120},
    'Disponha o peixe em lascas sobre o arroz. Cubra com a abóbora amassada e o queijo ralado e gratine em forno quente até borbulhar.');
  incluir('principal', 'tacos', 'Tacos de tapioca com carne e feijão preto', 14, {goma: 85, patinho: 110, preto: 80, abacate: 50, salada: 70},
    'Faça discos pequenos de tapioca em frigideira seca. Recheie com feijão amassado, patinho quente, salada picada e abacate em cubos.');
  incluir('principal', 'salada-grao', 'Salada de grão-de-bico com tilápia e batata', 8, {grao: 140, peixe: 130, batata: 120, salada: 100, azeite: 6},
    'Corte a batata em cubos e misture com o grão e o azeite. Acrescente lascas de peixe e distribua sobre a salada.');
  incluir('principal', 'fritada', 'Fritada de legumes e arroz com queijo minas', 15, {arroz: 140, ovo: 150, queijo: 40, legumes: 100, azeite: 4},
    'Misture os ovos batidos com arroz, legumes e queijo em cubos. Cozinhe em frigideira untada e tampada em fogo baixo, virando para firmar o centro.');
  incluir('principal', 'sopa-laranja', 'Sopa de abóbora com lentilha e frango', 12, {abobora: 200, lentilha: 140, frango: 100, azeite: 6},
    'Bata a cabotiá com água e metade da lentilha. Aqueça com o restante dos grãos e o frango até ferver e regue com azeite.');
  incluir('principal', 'bolinho-arroz', 'Bolinhos de arroz e brócolis com feijão carioca', 20, {arroz: 140, brocolis: 90, ovo: 100, aveia: 25, carioca: 130, azeite: 5},
    'Amasse o arroz com o brócolis picado, a aveia e os ovos. Doure porções achatadas no azeite até cozinhar o centro e sirva com o feijão quente.');
  incluir('principal', 'batata-recheada', 'Batata-doce recheada com patinho e brócolis', 12, {doce: 200, patinho: 120, brocolis: 100, queijo: 30},
    'Abra a batata ao meio e escave um pouco da polpa. Misture a polpa com a carne e o brócolis picado, recheie e aqueça com queijo por cima.');
  incluir('principal', 'baiao', 'Baião de feijão carioca com carne de panela e minas', 10, {arroz: 120, carioca: 120, carne: 100, queijo: 35, abobrinha: 90},
    'Desfie a carne e aqueça com o feijão e um pouco do caldo. Incorpore arroz e abobrinha e termine com cubos de queijo.');
  incluir('principal', 'hamburguer-grao', 'Hambúrguer de grão-de-bico com molho de iogurte', 20, {grao: 160, aveia: 30, pao: 60, iogurte: 60, salada: 80, azeite: 5},
    'Amasse os grãos com a aveia e um pouco de água. Modele discos e doure no azeite. Monte no pão com o iogurte e a salada.');
  incluir('principal', 'pure-duplo', 'Purê de batata e tofu com brócolis', 12, {batata: 180, tofu: 180, brocolis: 120, azeite: 8, lentilha: 100},
    'Processe a batata com tofu e um pouco de água quente. Aqueça mexendo e sirva com brócolis e lentilhas salteados no azeite.');
  incluir('principal', 'milho-peixe', 'Cuscuz de milho com tilápia e legumes', 10, {cuscuz: 170, peixe: 150, legumes: 120, azeite: 6},
    'Solte o cuscuz com um garfo e salteie no azeite com os legumes. Misture o peixe em lascas e aqueça tampado.');
  incluir('principal', 'frango-amendoim', 'Frango com molho de amendoim, arroz e brócolis', 12, {file: 130, pasta: 22, arroz: 140, brocolis: 100},
    'Dilua a pasta de amendoim com água quente até ficar lisa. Envolva as tiras de frango e o brócolis no molho e aqueça. Sirva sobre o arroz.');
  incluir('principal', 'panqueca-verde', 'Panqueca de brócolis com carne de panela', 15, {brocolis: 100, ovo: 100, goma: 60, carne: 110, azeite: 4},
    'Triture o brócolis com os ovos e a goma. Cozinhe discos finos dos dois lados na frigideira untada até firmarem e enrole com a carne desfiada quente.');
  incluir('principal', 'tutu', 'Tutu de feijão com aveia e ovos dourados', 15, {carioca: 180, aveia: 25, ovo: 100, arroz: 90, abobrinha: 100, azeite: 5},
    'Triture o feijão com água e cozinhe com a aveia até engrossar. Frite os ovos no azeite até a gema firmar e sirva com o tutu, o arroz e a abobrinha.');
  incluir('principal', 'quibe-lentilha', 'Assado de lentilha e abóbora com tofu', 30, {lentilha: 180, abobora: 160, aveia: 40, tofu: 130, azeite: 5},
    'Amasse a lentilha com a abóbora e a aveia. Em refratário pequeno, recheie duas camadas dessa massa com tofu esfarelado. Regue com azeite e asse a 200 °C até dourar.');
  incluir('principal', 'salada-doce', 'Salada morna de batata-doce, frango e abacate', 10, {doce: 160, frango: 120, abacate: 70, salada: 100, grao: 70},
    'Doure cubos de batata em frigideira antiaderente com o frango e o grão. Sirva sobre a salada com fatias de abacate.');
  incluir('principal', 'arroz-cremoso', 'Arroz cremoso de cabotiá com carne desfiada', 12, {arroz: 150, abobora: 150, carne: 120, brocolis: 100},
    'Amasse a abóbora com água quente até obter um creme. Incorpore arroz e carne desfiada e aqueça mexendo. Finalize com o brócolis picado.');
  incluir('principal', 'escondidinho-preto', 'Escondidinho de feijão preto e batata-doce', 20, {preto: 170, doce: 170, tofu: 130, abobrinha: 90, azeite: 6},
    'Refogue tofu esfarelado e abobrinha no azeite e junte o feijão escorrido. Cubra com batata amassada e leve ao forno quente até dourar.');

  incluir('lanche', 'pate-abacate', 'Patê de abacate e grão-de-bico com torradas', 6, {abacate: 55, grao: 70, pao: 45},
    'Triture o grão com o abacate e uma colher de água. Torre o pão em tiras e sirva com o patê.');
  incluir('lanche', 'trufa', 'Trufas de banana e cacau com aveia', 10, {banana: 75, aveia: 35, cacau: 6, pasta: 12},
    'Amasse a banana e misture com a pasta e a aveia. Espere absorver a umidade, modele bolinhas e passe no cacau.');
  incluir('lanche', 'minipizza', 'Minipizza de pão integral com brócolis', 10, {pao: 55, brocolis: 60, queijo: 45},
    'Pique o brócolis e distribua sobre o pão com queijo ralado. Aqueça na frigideira tampada até a base ficar crocante.');
  incluir('lanche', 'copo-maca', 'Copo de maçã com farofa de aveia e amendoim', 7, {maca: 120, aveia: 20, pasta: 12, iogurte: 120},
    'Toste a aveia e misture com a pasta até formar grumos. Alterne camadas de maçã picada e iogurte e termine com a farofa.');
  incluir('lanche', 'tapioca-tofu', 'Tapioca com creme de tofu e morango', 8, {goma: 50, tofu: 90, morango: 90},
    'Bata o tofu com metade dos morangos até ficar liso. Aqueça a goma peneirada até unir e recheie com o creme e a fruta restante.');
  incluir('lanche', 'chips', 'Batata-doce dourada com molho de abacate', 12, {doce: 130, abacate: 55, iogurte: 50},
    'Corte a batata firme em rodelas e doure numa frigideira antiaderente. Misture abacate amassado com iogurte para acompanhar.');
  incluir('lanche', 'patinha', 'Bolinho de frango e cabotiá na chapa', 15, {frango: 75, abobora: 110, aveia: 25, azeite: 4},
    'Misture frango, abóbora bem escorrida e aveia. Modele discos finos e doure de ambos os lados no azeite.');
  incluir('lanche', 'taca-mamao', 'Creme gelado de mamão com banana e cacau', 5, {mamao: 140, banana: 80, cacau: 5, soja: 100},
    'Bata as frutas bem geladas com a bebida de soja. Separe uma parte, misture o cacau e alterne os dois cremes numa taça.');
  incluir('lanche', 'cuscuz-queijo', 'Quadrados de cuscuz com queijo na frigideira', 12, {cuscuz: 100, queijo: 40, ovo: 50},
    'Misture o cuscuz com ovo batido e queijo ralado. Pressione na frigideira antiaderente e cozinhe dos dois lados até firmar por completo. Corte em quadrados.');
  incluir('lanche', 'grao-torrado', 'Grão-de-bico crocante com maçã', 30, {grao: 110, azeite: 4, maca: 100},
    'Seque bem os grãos e misture com azeite. Asse a 200 °C mexendo de vez em quando até ficarem crocantes. Sirva com maçã fatiada.');
  incluir('lanche', 'rolinho', 'Rolinhos de pão com banana e minas', 8, {pao: 50, banana: 75, queijo: 30},
    'Achate o pão com um rolo. Enrole com tiras de banana e queijo e doure com a emenda para baixo em frigideira antiaderente.');
  incluir('lanche', 'pasta-lentilha', 'Pasta de lentilha e abóbora com pão tostado', 8, {lentilha: 85, abobora: 70, pao: 45, azeite: 4},
    'Processe os legumes com o azeite até formar uma pasta espessa. Espalhe nas fatias de pão tostadas.');

  incluir('ceia', 'sopa-brocolis', 'Creme de brócolis e batata com tofu', 10, {brocolis: 100, batata: 100, tofu: 85},
    'Bata o brócolis e a batata com água quente. Leve ao fogo com o tofu cortado em cubinhos até ferver.');
  incluir('ceia', 'pudim-soja', 'Pudim de chia com soja e morango', 35, {chia: 18, soja: 150, morango: 100},
    'Misture a chia na bebida de soja e mexa novamente após cinco minutos. Gele por meia hora e cubra com morangos amassados.');
  incluir('ceia', 'maca-creme', 'Maçã recheada com queijo e geleia', 12, {maca: 150, queijo: 40, geleia: 15},
    'Retire o miolo da maçã e corte em metades. Aqueça tampada com um pouco de água até amaciar e preencha com queijo e geleia.');
  incluir('ceia', 'chocolate', 'Chocolate quente de aveia e banana', 8, {soja: 180, cacau: 6, aveia: 15, banana: 55},
    'Bata tudo até desfazer os flocos de aveia. Aqueça em fogo baixo mexendo até engrossar.');
  incluir('ceia', 'caldo-grao', 'Caldo de grão-de-bico com abobrinha', 10, {grao: 90, abobrinha: 80, azeite: 3},
    'Bata os grãos com água e leve à fervura. Acrescente a abobrinha em tiras e termine com um fio de azeite.');
  incluir('ceia', 'mousse-tofu', 'Mousse de tofu e banana com cacau', 5, {tofu: 100, banana: 80, cacau: 5},
    'Bata o tofu com banana madura até ficar aerado. Peneire o cacau sobre a mistura e bata novamente.');
  incluir('ceia', 'omelete-abobrinha', 'Omelete enrolada de abobrinha', 10, {ovo: 100, abobrinha: 80, azeite: 3},
    'Bata os ovos e espalhe em frigideira untada. Assim que estiverem cozidos dos dois lados, cubra com abobrinha e enrole.');
  incluir('ceia', 'creme-rosa', 'Creme de mamão e morango com chia', 5, {mamao: 120, morango: 80, iogurte: 110, chia: 7},
    'Bata o mamão com o iogurte gelado. Junte os morangos em cubinhos e finalize com chia.');

  incluir('pre_treino', 'paogeleia', 'Torrada com minas e geleia de frutas', 5, {pao: 55, queijo: 30, geleia: 18},
    'Toste o pão e espalhe a geleia. Cubra com o queijo em fatias finas.');
  incluir('pre_treino', 'milho-banana', 'Cuscuz doce com banana aquecida', 6, {cuscuz: 110, banana: 80},
    'Amasse metade da banana e incorpore ao cuscuz. Aqueça no vapor e sirva com a outra metade em rodelas.');
  incluir('pre_treino', 'vitamina-rosa', 'Vitamina de morango e banana com soja', 4, {morango: 100, banana: 95, soja: 180},
    'Bata a fruta picada com a bebida de soja gelada até espumar. Sirva em seguida.');
  incluir('pre_treino', 'doce-frango', 'Medalhões de batata-doce com frango', 8, {doce: 140, frango: 60},
    'Corte a batata em rodelas grossas. Aqueça em frigideira tampada com o frango por cima e um pouco de água no fundo.');
  incluir('pre_treino', 'maca-tapioca', 'Tapioca com compota rápida de maçã', 12, {goma: 55, maca: 120, geleia: 12},
    'Cozinhe a maçã ralada com um pouco de água e a geleia até ficar macia. Faça o disco de tapioca em frigideira seca e recheie.');
  incluir('pre_treino', 'papaia', 'Bebida de mamão com aveia e iogurte', 4, {mamao: 150, aveia: 22, iogurte: 140},
    'Bata o mamão sem sementes com iogurte e aveia. Ajuste a textura com água gelada.');
  incluir('pre_treino', 'arroz-ovo', 'Discos de arroz com ovo na chapa', 10, {arroz: 110, ovo: 50, azeite: 3},
    'Amasse bem o arroz e misture com o ovo batido. Faça discos finos e cozinhe na chapa untada até o centro estar firme.');
  incluir('pre_treino', 'panqueca-morango', 'Panqueca de tapioca com calda de morango', 12, {goma: 45, ovo: 50, morango: 110, geleia: 10},
    'Aqueça os morangos com geleia até formar uma calda. Bata o ovo com a goma e cozinhe dos dois lados até firmar completamente. Cubra com a calda.');
})();
