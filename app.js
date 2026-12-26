/* =====================================================================
   ⚙️  CONFIGURAÇÃO  —  TROQUE AQUI (e só aqui)
   ===================================================================== */
const CONFIG = {
  // TROCAR: número do WhatsApp no formato internacional, só dígitos (55 + DDD + número)
  whatsapp: "5533997121052",
  // Mensagem padrão para o botão geral
  msgGeral: "Olá, Duna! Vim pelo site e quero saber mais sobre os perfumes!"
};

// preferência global de movimento reduzido (usada por todos os efeitos)
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const compactMobile = window.matchMedia("(max-width: 620px)").matches;

/* =====================================================================
   📦  CATÁLOGO REAL — altere somente com dados confirmados pelo proprietário (ver AGENTS.md)
   campos: nome, inspiracao, familia, acorde, genero, periodo, ocasiao,
           intensidade, preco, tamanho, notas {topo, coracao, fundo},
           accent, selo
   campo opcional: foto:"assets/nome-do-arquivo.png"  → mostra a FOTO
           real do frasco no lugar do desenho.
   ===================================================================== */
// preco: null  →  mostra "Sob consulta" (troque pelo valor, ex: preco:199, quando tiver os preços)
// campo opcional: colecao:"arabes" | "nicho" | "designer"  → sem o campo, o perfume conta como "arabes"
/* ⭐ MAIS PROCURADOS (home) — o Josué escolhe a ordem.
   Escreva o nome como está em PERFUMES (ex.: "Khamrah") ou com a marca (ex.: "Lattafa Khamrah").
   Com a lista vazia, a seção aparece como "Destaques" (perfumes Novos em estoque). */
const MAIS_PROCURADOS = [   // escolhidos pelo Josué em 30/11/2026; esgotado fica de fora até voltar
  "Supremacy Collector’s Edition",
  "Afeef",
  "Atheeri",
  "Regent",
  "Dalal",
  "Sabah Al Ward",
  "Club de Nuit Intense Man",
];

const PERFUMES = [
  { nome:"Club de Nuit Intenso Fuego", marca:"Armaf", inspiracao:"abacaxi tostado, lavanda e mel", familia:"Cítrico", acorde:"Frutado", genero:"Unissex", periodo:"Versátil", ocasiao:"especial", intensidade:"marcante", preco:569, tamanho:"105 ml · EDP", selo:"Novo", disponivel:false, precoDecantBase:569, disponivelDecant:true, notas:{ topo:"Abacaxi Tostado · Toranja · Cassis · Tangerina · Terebinto · Bergamota · Pimenta Rosa · Ameixa", coracao:"Flores Solares · Lavanda · Gerânio", fundo:"Cedro · Ambretolida · Almíscar Branco · Baunilha · Fava-tonca · Mel · Patchouli" }, accent:"#b9944c", foto:"assets/p-armaf-intenso-fuego.webp", desc:"Frutado e aromático, com abacaxi tostado, toranja, cassis e ameixa sobre um coração de lavanda e gerânio. Cedro, baunilha, fava-tonca e mel deixam um fundo doce e almiscarado." },
  { nome:"Liquid Brun", marca:"French Avenue", inspiracao:"canela, baunilha bourbon e praliné", familia:"Gourmand", acorde:"Baunilha", genero:"Masculino", periodo:"Noite", ocasiao:"noite", intensidade:"marcante", preco:389, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:389, disponivelDecant:true, notas:{ topo:"Canela · Flor de Laranjeira · Cardamomo · Bergamota", coracao:"Baunilha Bourbon · Elemi", fundo:"Praliné · Ambroxan · Almíscar · Madeira de Guaiaco" }, accent:"#b9944c", foto:"assets/p-french-avenue-liquid-brun.webp", desc:"Doce e especiado, com canela, cardamomo e flor de laranjeira sobre baunilha bourbon. Praliné, ambroxan e madeira de guaiaco deixam um fundo quente e envolvente." },
  { nome:"Vanilla Voyage", marca:"Maison Asrar", inspiracao:"caramelo, mel e baunilha", familia:"Gourmand", acorde:"Baunilha", genero:"Unissex", periodo:"", ocasiao:"", intensidade:"", preco:549, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:549, disponivelDecant:true, notas:{ topo:"Caramelo · Manteiga", coracao:"Fava-tonca · Mel · Jasmim", fundo:"Baunilha · Âmbar · Almíscar" }, accent:"#b9944c", foto:"assets/p-maison-asrar-vanilla-voyage.webp", desc:"Gourmand cremoso, com caramelo e manteiga na abertura. Fava-tonca, mel e jasmim formam o coração, sobre um fundo de baunilha, âmbar e almíscar." },
  { nome:"Ameer", marca:"Maison Asrar", inspiracao:"cardamomo, olíbano e baunilha", familia:"Oriental", acorde:"Especiado quente", genero:"Unissex", periodo:"Versátil", ocasiao:"especial", intensidade:"marcante", preco:549, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:549, disponivelDecant:true, notas:{ topo:"Cardamomo · Bergamota · Açafrão · Toranja Rosa · Pimenta Rosa", coracao:"Mirra · Olíbano · Lírio-do-vale · Rosa · Cedro do Atlas", fundo:"Patchouli · Baunilha · Musgo · Almíscar" }, accent:"#b9944c", foto:"assets/p-maison-asrar-ameer.webp", desc:"Especiado e resinoso, com cardamomo, açafrão, toranja rosa e pimenta rosa na abertura. Mirra, olíbano e rosa formam o coração, sobre patchouli, baunilha e almíscar." },
  { nome:"Kit Queen of Arabia", marca:"Lattafa", inspiracao:"coco salgado e baunilha", familia:"Floral", acorde:"Baunilha", genero:"Feminino", periodo:"Versátil", ocasiao:"especial", intensidade:"marcante", preco:599, tamanho:"Kit · 100 ml EDP + 20 ml EDP + Body Spray 200 ml", selo:"Novo", disponivel:true, disponivelDecant:false, notas:{ topo:"Coco · Sal", coracao:"Sândalo · Heliotrópio", fundo:"Baunilha · Âmbar" }, accent:"#b9944c", foto:"assets/p-lattafa-kit-queen-of-arabia.webp", desc:"Kit do Queen of Arabia com o perfume de 100 ml, uma miniatura de 20 ml e o body spray de 200 ml. Coco salgado, heliotrópio, sândalo e baunilha num feminino cremoso e envolvente." },
  { nome:"212 VIP Rosé", marca:"Carolina Herrera", inspiracao:"champanhe rosé, pêssego e rosa", familia:"Floral", acorde:"Frutado", genero:"Feminino", periodo:"Noite", ocasiao:"especial", intensidade:"equilibrado", preco:759, tamanho:"80 ml · EDP", selo:"Novo", disponivel:true, disponivelDecant:false, notas:{ topo:"Champanhe Rosé · Pimenta Rosa", coracao:"Flor de Pêssego · Rosa", fundo:"Almíscar Branco · Notas Amadeiradas" }, accent:"#b9944c", foto:"assets/p-carolina-herrera-212-vip-rose.webp", desc:"Floral frutado e efervescente, com champanhe rosé e pimenta rosa na saída. Flor de pêssego e rosa formam o coração, sobre almíscar branco e madeiras.", colecao:"designer" },
  { nome:"1 Million", marca:"Rabanne", inspiracao:"tangerina, canela e couro", familia:"Oriental", acorde:"Especiado quente", genero:"Masculino", periodo:"Noite", ocasiao:"noite", intensidade:"marcante", preco:659, tamanho:"100 ml · EDT", selo:"Novo", disponivel:true, disponivelDecant:false, notas:{ topo:"Tangerina Sanguínea · Toranja · Menta", coracao:"Canela · Notas Especiadas · Rosa", fundo:"Âmbar · Couro · Notas Amadeiradas · Patchouli Indiano" }, accent:"#b9944c", foto:"assets/p-rabanne-1-million-edt.webp", desc:"Especiado e quente, com tangerina sanguínea, toranja e menta na abertura. Canela e rosa aquecem o coração, e âmbar, couro e patchouli deixam o rastro marcante.", colecao:"designer" },
  { nome:"Million Gold For Her", marca:"Rabanne", inspiracao:"pera, rosa e jasmim", familia:"Floral", acorde:"Floral branco", genero:"Feminino", periodo:"Versátil", ocasiao:"especial", intensidade:"marcante", preco:869, tamanho:"90 ml · EDP", selo:"Novo", disponivel:true, disponivelDecant:false, notas:{ topo:"Pera · Rosa · Lavanda", coracao:"Ylang-ylang · Jasmim", fundo:"Baunilha · Almíscar · Musgo" }, accent:"#b9944c", foto:"assets/p-rabanne-million-gold-for-her.webp", desc:"Grande floral, com pera, rosa e lavanda na saída e um coração de ylang-ylang e jasmim. Baunilha, almíscar e musgo deixam um fundo macio e luminoso.", colecao:"designer" },
  { nome:"Vibrato", marca:"Sospiro", inspiracao:"toranja, gengibre e almíscar", familia:"Cítrico", acorde:"Cítrico", genero:"Unissex", periodo:"Dia", ocasiao:"dia", intensidade:"marcante", preco:1799, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:1799, disponivelDecant:true, notas:{ topo:"Toranja · Bergamota · Jasmim · Magnólia", coracao:"Gengibre · Notas Herbais · Notas Atalcadas", fundo:"Almíscar · Cedro · Âmbar · Patchouli · Raiz de Íris" }, accent:"#b9944c", foto:"assets/p-sospiro-vibrato.webp", desc:"Cítrico luminoso, com toranja, bergamota, jasmim e magnólia na abertura. Gengibre e notas herbais dão frescor ao coração, sobre almíscar, cedro, âmbar e raiz de íris.", colecao:"nicho" },
  { nome:"Old Money", marca:"Armaf", inspiracao:"lavanda, íris e café", familia:"Amadeirado", acorde:"Atalcado", genero:"Unissex", periodo:"Versátil", ocasiao:"especial", intensidade:"marcante", preco:379, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:379, disponivelDecant:true, notas:{ topo:"Bergamota · Lavanda · Pimenta-preta", coracao:"Ambreta · Íris · Concreto · Café · Alcaçuz · Praliné · Pera · Néctar", fundo:"Vetiver · Raízes · Notas Minerais · Cedro · Almíscar · Notas Atalcadas · Lava · Pele · Cacau · Fumaça" }, accent:"#b9944c", foto:"assets/p-armaf-old-money.webp", desc:"Amadeirado atalcado e mineral, com bergamota, lavanda e pimenta-preta abrindo para íris, café e praliné. Vetiver, cedro, almíscar e toques de cacau e fumaça deixam o fundo seco e sofisticado." },
  { nome:"Fluffy Pink", marca:"Bidaya", inspiracao:"frutas vermelhas, jasmim e praliné", familia:"Gourmand", acorde:"Frutado", genero:"Feminino", periodo:"Versátil", ocasiao:"dia", intensidade:"equilibrado", preco:379, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false, precoDecantBase:379, disponivelDecant:true, notas:{ topo:"Frutas Vermelhas · Bergamota", coracao:"Jasmim · Íris", fundo:"Fava de Baunilha · Praliné" }, accent:"#b9944c", foto:"assets/p-bidaya-fluffy-pink.webp", desc:"Frutado e doce, com frutas vermelhas e bergamota sobre jasmim e íris. Baunilha e praliné deixam um fundo macio e gourmand." },
  { nome:"S*x on the Rocks", marca:"Bidaya", inspiracao:"limão, canela e conhaque", familia:"Oriental", acorde:"Especiado quente", genero:"Unissex", periodo:"Noite", ocasiao:"noite", intensidade:"marcante", preco:319, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:319, disponivelDecant:true, notas:{ topo:"Limão Italiano · Toranja · Gelo · Bergamota · Aldeídos · Tangerina", coracao:"Canela · Caramelo · Conhaque · Baunilha", fundo:"Âmbar · Sândalo · Fava-tonca · Musgo de Carvalho · Madeira de Cashmere · Mirra" }, accent:"#b9944c", foto:"assets/p-bidaya-sex-on-the-rocks.webp", desc:"Abre gelado e cítrico, com limão, toranja e bergamota, e esquenta com canela, caramelo e conhaque. Âmbar, sândalo, fava-tonca e mirra deixam um fundo amadeirado e envolvente." },
  { nome:"Asad", marca:"Lattafa", inspiracao:"pimenta-preta, tabaco e baunilha", familia:"Oriental", acorde:"Âmbar", genero:"Masculino", periodo:"Noite", ocasiao:"noite", intensidade:"marcante", preco:269, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:269, disponivelDecant:true, notas:{ topo:"Pimenta-preta · Tabaco · Abacaxi", coracao:"Patchouli · Café · Íris", fundo:"Baunilha · Âmbar · Madeira Seca · Benjoim · Láudano" }, accent:"#b9944c", foto:"assets/p-lattafa-asad.webp", desc:"Âmbar especiado, com pimenta-preta, tabaco e um toque de abacaxi na saída. Café, íris e patchouli levam a um fundo quente de baunilha, âmbar e madeiras secas." },
  { nome:"Asad Bourbon", marca:"Lattafa", inspiracao:"lavanda, cacau e baunilha bourbon", familia:"Gourmand", acorde:"Baunilha", genero:"Masculino", periodo:"Noite", ocasiao:"noite", intensidade:"marcante", preco:299, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:299, disponivelDecant:true, notas:{ topo:"Lavanda · Mirabela · Pimenta Rosa", coracao:"Cacau · Noz-moscada · Davana", fundo:"Baunilha Bourbon · Âmbar · Vetiver" }, accent:"#b9944c", foto:"assets/p-lattafa-asad-bourbon.webp", desc:"Lavanda, ameixa mirabela e pimenta rosa abrem caminho para cacau e noz-moscada. A baunilha bourbon com âmbar e vetiver deixa o fundo doce, quente e encorpado." },
  { nome:"Yara", marca:"Lattafa", inspiracao:"orquídea, frutas tropicais e baunilha", familia:"Gourmand", acorde:"Doce", genero:"Feminino", periodo:"Versátil", ocasiao:"dia", intensidade:"equilibrado", preco:279, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:279, disponivelDecant:true, notas:{ topo:"Orquídea · Heliotrópio · Tangerina", coracao:"Acorde Gourmand · Frutas Tropicais", fundo:"Baunilha · Almíscar · Sândalo" }, accent:"#b9944c", foto:"assets/p-lattafa-yara.webp", desc:"Doce e atalcado, com orquídea, heliotrópio e tangerina sobre um coração gourmand de frutas tropicais. Baunilha, almíscar e sândalo deixam o rastro macio e feminino." },
  { nome:"Yara Elixir", marca:"Lattafa", inspiracao:"morango, flor de laranjeira e caramelo", familia:"Gourmand", acorde:"Caramelo", genero:"Feminino", periodo:"Noite", ocasiao:"especial", intensidade:"marcante", preco:279, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:279, disponivelDecant:true, notas:{ topo:"S'mores de Morango · Cassis", coracao:"Jasmim · Flor de Laranjeira", fundo:"Baunilha · Caramelo · Âmbar · Almíscar" }, accent:"#b9944c", foto:"assets/p-lattafa-yara-elixir.webp", desc:"Gourmand frutado, com morango e cassis na saída e jasmim e flor de laranjeira no coração. Baunilha, caramelo e âmbar deixam um fundo doce e envolvente." },
  { nome:"Rose Seduction VIP", marca:"Maison Alhambra", inspiracao:"champanhe rosé, rosa e pêssego", familia:"Floral", acorde:"Rosa", genero:"Feminino", periodo:"Versátil", ocasiao:"especial", intensidade:"equilibrado", preco:275, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false, precoDecantBase:275, disponivelDecant:true, notas:{ topo:"Champanhe Rosé · Pimenta Rosa", coracao:"Rosa · Flor de Pêssego", fundo:"Notas Amadeiradas · Almíscar Branco" }, accent:"#b9944c", foto:"assets/p-maison-alhambra-rose-seduction-vip.webp", desc:"Floral de rosa com abertura de champanhe rosé e pimenta rosa. Rosa e flor de pêssego formam o coração, sobre madeiras suaves e almíscar branco." },
  { nome:"Shagaf Al Ward", marca:"Al Wataniah", inspiracao:"rosa, jasmim e tuberosa", familia:"Floral", acorde:"Floral branco", genero:"Feminino", periodo:"Versátil", ocasiao:"especial", intensidade:"marcante", preco:229, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:229, disponivelDecant:true, notas:{ topo:"Rosa de Maio · Jasmim · Osmanthus", coracao:"Narciso · Tuberosa Indiana", fundo:"Âmbar · Cedro" }, accent:"#b9944c", foto:"assets/p-shagaf-al-ward.webp", desc:"Floral branco intenso, com rosa de maio, jasmim e osmanthus na abertura. Tuberosa e narciso formam o coração, sobre um fundo quente de âmbar e cedro." },
  { nome:"Shagaf Al Ward Gardenia", marca:"Al Wataniah", inspiracao:"pera, rosa e flores brancas", familia:"Floral", acorde:"Frutado", genero:"Feminino", periodo:"Dia", ocasiao:"dia", intensidade:"equilibrado", preco:349, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:349, disponivelDecant:true, notas:{ topo:"Pera · Bergamota · Cassis", coracao:"Rosa · Lírio-do-vale · Flores Brancas", fundo:"Cedro · Âmbar · Musgo · Almíscar" }, accent:"#b9944c", foto:"assets/p-shagaf-al-ward-gardenia.webp", desc:"Frutado floral, com pera, bergamota e cassis numa saída suculenta. Rosa, lírio-do-vale e flores brancas suavizam o coração, e cedro, âmbar, musgo e almíscar fecham com elegância." },
  { nome:"Club de Nuit Iconic", marca:"Armaf", inspiracao:"toranja, gengibre e incenso", familia:"Amadeirado", acorde:"Cítrico", genero:"Masculino", periodo:"Versátil", ocasiao:"trabalho", intensidade:"marcante", preco:389, tamanho:"105 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:389, disponivelDecant:true, notas:{ topo:"Toranja · Limão · Menta · Pimenta Rosa · Coentro", coracao:"Gengibre · Melão · Jasmim · Noz-moscada", fundo:"Notas Amadeiradas · Incenso · Sândalo · Âmbar · Cedro · Patchouli · Láudano" }, accent:"#b9944c", foto:"assets/p-club-de-nuit-iconic.webp", desc:"Cítrico fresco e especiado, com toranja, limão, menta e pimenta rosa. Gengibre e noz-moscada levam a um fundo amadeirado de incenso, sândalo, cedro e âmbar." },
  { nome:"Delilah Viola", marca:"Maison Alhambra", inspiracao:"pera, violeta e baunilha", familia:"Floral", acorde:"Frutado", genero:"Feminino", periodo:"",
    ocasiao:"", intensidade:"", preco:369, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:369, disponivelDecant:true,
    notas:{ topo:"Pera · Mandarina · Bergamota · Pêssego", coracao:"Lilás · Violeta · Lírio-do-vale · Lavanda", fundo:"Almíscar Branco · Creme · Sândalo · Patchouli · Baunilha" },
    accent:"#8b167c", foto:"assets/p-delilah-viola.webp", desc:"Frutas na abertura, um coração de violeta, lilás e lavanda e um fundo de almíscar, sândalo e baunilha. Fragrância floral frutada compartilhável." },

  { nome:"Gris", marca:"Bidaya", inspiracao:"bergamota, lavanda e sândalo", familia:"Cítrico", acorde:"Aromático", genero:"Masculino", periodo:"Versátil", ocasiao:"trabalho", intensidade:"equilibrado", preco:479, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:479, disponivelDecant:true, notas:{ topo:"Bergamota da Calábria · Toranja · Limão Siciliano · Zimbro", coracao:"Sândalo · Lavanda · Cardamomo · Tangerina · Artemísia", fundo:"Almíscar · Âmbar-gris · Cedro" }, accent:"#b9944c", foto:"assets/p-bidaya-gris.webp", desc:"Cítrico aromático, com bergamota, toranja, limão siciliano e zimbro na saída. Lavanda, cardamomo e sândalo dão corpo, e almíscar, âmbar-gris e cedro fecham limpo e elegante." },
  { nome:"Hawas Kobra", marca:"Rasasi", inspiracao:"gengibre, chá verde e neróli", familia:"Cítrico", acorde:"Especiado fresco", genero:"Masculino", periodo:"Dia", ocasiao:"dia", intensidade:"equilibrado", preco:319, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:319, disponivelDecant:true, notas:{ topo:"Gengibre · Bergamota · Tangerina", coracao:"Chá Verde · Neróli · Canela", fundo:"Almíscar · Notas Amadeiradas · Âmbar" }, accent:"#b9944c", foto:"assets/p-hawas-kobra.webp", desc:"Fresco e especiado, com gengibre, bergamota e tangerina. Chá verde, neróli e um toque de canela levam a um fundo de almíscar, madeiras e âmbar." },
  { nome:"Emir Noir", marca:"Rasasi", inspiracao:"toranja, cardamomo e couro", familia:"Amadeirado", acorde:"Amadeirado", genero:"Masculino", periodo:"Versátil", ocasiao:"trabalho", intensidade:"marcante", preco:329, tamanho:"80 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:329, disponivelDecant:true, notas:{ topo:"Toranja · Cardamomo · Gengibre · Limão", coracao:"Lírio-do-vale · Sândalo · Cedro · Madeira Seca", fundo:"Musgo · Fava-tonca · Couro" }, accent:"#b9944c", foto:"assets/p-emir-noir.jpg", desc:"Perfume masculino com abertura cítrica e especiada, coração amadeirado e fundo de musgo, fava-tonca e couro." },
  { nome:"Hawas Thunder", marca:"Rasasi", inspiracao:"maçã, gengibre e âmbar", familia:"Amadeirado", acorde:"Especiado fresco", genero:"Masculino", periodo:"Versátil", ocasiao:"trabalho", intensidade:"equilibrado", preco:379, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:379, disponivelDecant:true, notas:{ topo:"Bergamota · Maçã · Gengibre", coracao:"Notas Especiadas", fundo:"Notas Amadeiradas · Âmbar" }, accent:"#b9944c", foto:"assets/p-hawas-thunder.jpg", desc:"Amadeirado especiado, com bergamota, maçã e gengibre na abertura. Especiarias aquecem o coração, e madeiras com âmbar deixam um fundo masculino e versátil." },
  { nome:"Hawas Ice For Him", marca:"Rasasi", inspiracao:"maçã, ameixa e cardamomo", familia:"Cítrico", acorde:"Aromático", genero:"Masculino", periodo:"", ocasiao:"", intensidade:"", preco:299, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:299, disponivelDecant:true, notas:{ topo:"Maçã · Limão Italiano · Bergamota · Anis-estrelado", coracao:"Ameixa · Flor de Laranjeira · Cardamomo", fundo:"Almíscar · Âmbar · Madeira Flutuante · Musgo" }, accent:"#5a6fae", foto:"assets/p-rasasi-hawas-ice.webp", desc:"Versão gelada do Hawas: maçã, limão e bergamota com um toque de anis abrem o perfume. Ameixa, flor de laranjeira e cardamomo formam o coração, sobre almíscar, âmbar e madeiras." },
  { nome:"Emir Noir 30 ml", marca:"Rasasi", inspiracao:"toranja, cardamomo e couro", familia:"Amadeirado", acorde:"Amadeirado", genero:"Masculino", periodo:"", ocasiao:"", intensidade:"", preco:110, tamanho:"30 ml", selo:"Novo", disponivel:false, notas:{ topo:"Toranja · Cardamomo · Gengibre · Limão", coracao:"Lírio-do-vale · Sândalo · Cedro · Madeira Seca", fundo:"Musgo · Fava-tonca · Couro" }, accent:"#b9944c", foto:"assets/p-emir-noir.jpg", desc:"O Emir Noir no frasco de 30 ml: abertura cítrica e especiada, coração amadeirado e fundo de musgo, fava-tonca e couro." },
  { nome:"Jbeil", marca:"Rasasi", inspiracao:"hortelã, cassis e notas marinhas", familia:"Cítrico", acorde:"Aromático", genero:"Masculino", periodo:"", ocasiao:"", intensidade:"", preco:110, tamanho:"30 ml", selo:"Novo", disponivel:false, notas:{ topo:"Hortelã · Groselha Preta · Bergamota · Limão · Pimenta-rosa", coracao:"Manjericão · Lavanda · Jasmim", fundo:"Notas Marinhas · Âmbar Cinzento · Cedro" }, accent:"#3b2a8c", foto:"assets/p-rasasi-jbeil.webp", desc:"Cítrico aromático masculino: hortelã, groselha preta e bergamota na abertura, manjericão e lavanda no coração e um fundo marinho de âmbar cinzento e cedro." },
  { nome:"Murade", marca:"Rasasi", inspiracao:"toranja, íris e sândalo", familia:"Cítrico", acorde:"Cítrico", genero:"Masculino", periodo:"", ocasiao:"", intensidade:"", preco:110, tamanho:"30 ml", selo:"Novo", disponivel:true, notas:{ topo:"Toranja · Bergamota · Mandarina · Gengibre", coracao:"Flor de Laranjeira · Raiz de Íris · Jasmim", fundo:"Patchouli · Fava-tonca · Cedro · Âmbar Cinzento · Almíscar · Sândalo" }, accent:"#4b5b2a", foto:"assets/p-rasasi-murade.webp", desc:"Cítrico masculino: toranja, bergamota, mandarina e gengibre abrem o perfume. Flor de laranjeira e íris formam o coração, sobre patchouli, fava-tonca, cedro e sândalo." },
  { nome:"Maryam", marca:"Rasasi", inspiracao:"tuberosa, gardênia e jasmim", familia:"Floral", acorde:"Floral branco", genero:"Feminino", periodo:"", ocasiao:"", intensidade:"", preco:110, tamanho:"30 ml", selo:"Novo", disponivel:false, notas:{ topo:"Ylang-ylang · Flores Brancas · Laranja", coracao:"Tuberosa · Gardênia · Jasmim", fundo:"Sândalo · Vetiver · Âmbar" }, accent:"#a8141c", foto:"assets/p-rasasi-maryam.webp", desc:"Floral feminino de flores brancas: ylang-ylang e laranja na abertura, tuberosa, gardênia e jasmim no coração e um fundo de sândalo, vetiver e âmbar." },
  { nome:"Najme", marca:"Rasasi", inspiracao:"lavanda, tabaco e baunilha", familia:"Oriental", acorde:"Aromático", genero:"Feminino", periodo:"", ocasiao:"", intensidade:"", preco:110, tamanho:"30 ml", selo:"Novo", disponivel:true, notas:{ topo:"Lavanda · Sálvia · Hortelã", coracao:"Patchouli · Tabaco", fundo:"Fava-tonca · Baunilha" }, accent:"#6a0f2c", foto:"assets/p-rasasi-najme.webp", desc:"Oriental amadeirado feminino: lavanda, sálvia e hortelã na abertura, patchouli e tabaco no coração e um fundo quente de fava-tonca e baunilha." },
  { nome:"Club de Nuit Woman", marca:"Armaf", inspiracao:"laranja, rosa e patchouli", familia:"Floral", acorde:"Rosa", genero:"Feminino", periodo:"Versátil", ocasiao:"especial", intensidade:"marcante", preco:349, tamanho:"105 ml · EDP", selo:"Novo", disponivel:true, precoDecantBase:349, disponivelDecant:true, notas:{ topo:"Laranja · Bergamota · Toranja · Pêssego", coracao:"Rosa · Jasmim · Gerânio · Lichia", fundo:"Patchouli · Almíscar · Baunilha · Vetiver" }, accent:"#b9944c", foto:"assets/p-club-de-nuit-woman.jpg", desc:"Eau de Parfum feminino com notas cítricas e pêssego, coração floral e fundo de baunilha, almíscar, patchouli e vetiver." },
  { nome:"La Vie Est Belle", marca:"Lancôme", inspiracao:"pera, íris e praliné", familia:"Gourmand", acorde:"Doce", genero:"Feminino", periodo:"Versátil", ocasiao:"especial", intensidade:"marcante", preco:799, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false, disponivelDecant:false, notas:{ topo:"Cassis · Pera", coracao:"Íris · Jasmim · Flor de Laranjeira", fundo:"Praliné · Baunilha · Patchouli · Fava-tonca" }, accent:"#b9944c", foto:"assets/p-la-vie-est-belle.jpg", desc:"Floral frutado gourmand, com cassis e pera na saída e íris, jasmim e flor de laranjeira no coração. Praliné, baunilha e patchouli deixam o rastro doce e marcante.", colecao:"designer" },
  { nome:"Lady Million", marca:"Rabanne", inspiracao:"framboesa, flor de laranjeira e mel", familia:"Floral", acorde:"Floral branco", genero:"Feminino", periodo:"Noite", ocasiao:"especial", intensidade:"marcante", preco:629, tamanho:"80 ml · EDP", selo:"Novo", disponivel:true, disponivelDecant:false, notas:{ topo:"Framboesa · Neróli · Limão Amalfi", coracao:"Jasmim · Flor de Laranjeira Africana · Gardênia", fundo:"Mel Branco · Patchouli · Âmbar" }, accent:"#b9944c", foto:"assets/p-lady-million.jpg", desc:"Floral frutado, com framboesa, neróli e limão na abertura. Jasmim, flor de laranjeira e gardênia formam o coração, sobre mel branco, patchouli e âmbar.", colecao:"designer" },
  { nome:"212 VIP Black", marca:"Carolina Herrera", inspiracao:"absinto, lavanda e baunilha", familia:"Oriental", acorde:"Aromático", genero:"Masculino", periodo:"Noite", ocasiao:"noite", intensidade:"marcante", preco:629, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true, disponivelDecant:false, notas:{ topo:"Absinto · Anis · Erva-doce", coracao:"Lavanda", fundo:"Baunilha Negra · Almíscar" }, accent:"#b9944c", foto:"assets/p-212-vip-black.jpg", desc:"Aromático e noturno, com absinto, anis e erva-doce na saída. Lavanda forma o coração, e baunilha negra com almíscar deixa um fundo escuro e marcante.", colecao:"designer" },
  { nome:"Sauvage EDP", marca:"Dior", inspiracao:"bergamota, lavanda e baunilha", familia:"Cítrico", acorde:"Especiado fresco", genero:"Masculino", periodo:"Versátil", ocasiao:"trabalho", intensidade:"marcante", preco:1099, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false, disponivelDecant:false, notas:{ topo:"Bergamota", coracao:"Pimenta de Sichuan · Lavanda · Anis-estrelado · Noz-moscada", fundo:"Ambroxan · Baunilha" }, accent:"#b9944c", foto:"assets/p-dior-sauvage-edp.jpg", desc:"Fresco e especiado, com bergamota suculenta e pimenta de Sichuan. Lavanda, anis-estrelado e noz-moscada aquecem o coração, e ambroxan com baunilha deixa um fundo ambarado e envolvente.", colecao:"designer" },
  { nome:"Divine", marca:"Rayhaan", inspiracao:"lichia, rosa e chocolate", familia:"Floral", acorde:"Frutado", genero:"Feminino", periodo:"",
    ocasiao:"", intensidade:"", preco:429, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:429, disponivelDecant:true,
    notas:{ topo:"Lichia · Gengibre · Bergamota", coracao:"Peônia · Rosa · Baunilha", fundo:"Patchouli · Chocolate" },
    accent:"#b9944c", foto:"assets/p-rayhaan-divine.webp", desc:"Lichia, gengibre e bergamota na abertura, com peônia, rosa e baunilha no coração. O fundo combina patchouli e chocolate." },
  { nome:"Club de Nuit Elite", marca:"Armaf", inspiracao:"chá verde, pimentas e vetiver", familia:"Cítrico", acorde:"Cítrico", genero:"Unissex", periodo:"",
    ocasiao:"", intensidade:"", preco:439, precoAnterior:549, precoPromocional:439, descontoDecant:0.2, tamanho:"105 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:439, disponivelDecant:true,
    notas:{ topo:"Chá Verde · Bergamota · Maçã · Pimenta de Sichuan · Pimenta Rosa", coracao:"Rosa Centifolia · Gerânio · Cassis · Notas Aromáticas · Notas Terrosas", fundo:"Vetiver · Âmbar · Cedro · Almíscar · Cashmeran" },
    accent:"#b9944c", foto:"assets/p-armaf-club-de-nuit-elite.webp", desc:"Chá verde e bergamota encontram maçã e pimentas. O coração reúne notas florais e aromáticas, sobre um fundo de vetiver, cedro e almíscar." },
  { nome:"Dalal", marca:"Lattafa", inspiracao:"maçã, flores brancas e baunilha", familia:"Floral", acorde:"Doce", genero:"Feminino", periodo:"",
    ocasiao:"", intensidade:"", preco:579, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:579, disponivelDecant:true,
    notas:{ topo:"Maçã Golden Delicious · Mandarina", coracao:"Ylang-ylang · Jasmim · Flor de Laranjeira", fundo:"Baunilha · Almíscar · Musgo de Carvalho" },
    accent:"#b9944c", foto:"assets/p-lattafa-dalal.webp", desc:"Maçã e mandarina abrem uma composição floral com ylang-ylang, jasmim e flor de laranjeira. Baunilha, almíscar e musgo de carvalho completam o fundo." },
  { nome:"Supremacy Collector’s Edition", marca:"Afnan", inspiracao:"abacaxi, bétula e musgo", familia:"Amadeirado", acorde:"Frutado", genero:"Masculino", periodo:"",
    ocasiao:"", intensidade:"", preco:549, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:549, disponivelDecant:true,
    notas:{ topo:"Abacaxi · Bergamota · Maçã · Flores Brancas", coracao:"Flor de Laranjeira · Bétula · Âmbar", fundo:"Musgo de Carvalho · Almíscar · Âmbar-gris" },
    accent:"#b9944c", foto:"assets/p-afnan-supremacy-collectors-edition.webp", desc:"Abacaxi, bergamota, maçã e flores brancas na abertura. Flor de laranjeira, bétula e âmbar conduzem a um fundo de musgo de carvalho, almíscar e âmbar-gris." },
  { nome:"Cedrus Blanc", marca:"Rayhaan", inspiracao:"bergamota, flor de laranjeira e cedro", familia:"Amadeirado", acorde:"Cítrico", genero:"Unissex", periodo:"",
    ocasiao:"", intensidade:"", preco:429, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:429, disponivelDecant:true,
    notas:{ topo:"Bergamota · Aldeídos", coracao:"Flor de Laranjeira", fundo:"Cedro" },
    accent:"#b9944c", foto:"assets/p-rayhaan-cedrus-blanc.webp", desc:"Bergamota e flor de laranjeira se encontram com cedro em uma composição de perfil cítrico, floral e amadeirado." },
  { nome:"Nava Sol", marca:"Rayhaan", inspiracao:"frutas, flores e madeiras", familia:"Floral", acorde:"Frutado", genero:"Unissex", periodo:"Versátil",
    ocasiao:"dia", intensidade:"suave", preco:389, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:389, disponivelDecant:true,
    notas:{ topo:"Sapoti · Ambreta", coracao:"Violeta · Magnólia · Sândalo", fundo:"Almíscar · Âmbar-gris · Cedro" },
    accent:"#b9944c", foto:"assets/p-rayhaan-nava-sol.webp", desc:"Uma composição frutada e floral. A apresentação da Rayhaan destaca doçura de frutas, flor de laranjeira e violeta." },
  { nome:"Glitch", marca:"Mykonos", inspiracao:"bergamota, abacaxi e patchouli", familia:"Cítrico", acorde:"Cítrico", genero:"Masculino", periodo:"",
    ocasiao:"", intensidade:"", preco:369, tamanho:"100 ml · Extrait de Parfum", selo:"Novo", disponivel:true,
    precoDecantBase:369, disponivelDecant:true,
    notas:{ topo:"Bergamota · Abacaxi · Maçã", coracao:"Toranja · Lavanda · Artemísia · Lírio-do-vale · Pimenta Rosa · Baunilha · Jasmim", fundo:"Patchouli · Baunilha · Almíscar" },
    accent:"#b9944c", foto:"assets/p-mykonos-glitch.webp", desc:"Fragrância cítrica com bergamota, abacaxi e maçã, notas aromáticas e florais e um fundo de patchouli, baunilha e almíscar." },
  { nome:"Reflection", marca:"Mykonos", inspiracao:"toranja, gengibre e notas marinhas", familia:"Cítrico", acorde:"Aquático", genero:"Unissex", periodo:"",
    ocasiao:"", intensidade:"", preco:369, tamanho:"100 ml · Extrait de Parfum", selo:"Novo", disponivel:true,
    precoDecantBase:369, disponivelDecant:true,
    notas:{ topo:"Toranja · Gengibre · Bergamota", coracao:"Notas Marinhas · Cardamomo · Lírio-do-vale", fundo:"Almíscar · Patchouli · Âmbar · Ambroxan" },
    accent:"#b9944c", foto:"assets/p-mykonos-reflection.webp", desc:"Toranja, gengibre e bergamota abrem uma composição com notas marinhas e cardamomo. Almíscar, patchouli, âmbar e ambroxan formam o fundo." },
  { nome:"Léonie", marca:"Maison Alhambra", inspiracao:"lavanda, flor de laranjeira e baunilha", familia:"Floral", acorde:"Floral branco", genero:"Feminino", periodo:"",
    ocasiao:"", intensidade:"", preco:359, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:359, disponivelDecant:true,
    notas:{ topo:"Lavanda · Mandarina · Petitgrain · Cassis", coracao:"Lavanda · Flor de Laranjeira · Jasmim", fundo:"Almíscar · Baunilha · Cedro · Âmbar-gris" },
    accent:"#b9944c", foto:"assets/p-maison-alhambra-leonie.webp", desc:"Lavanda e cítricos encontram flor de laranjeira e jasmim. O fundo reúne baunilha, almíscar, cedro e âmbar-gris." },
  { nome:"Muharib", marca:"Maison Asrar", inspiracao:"mel, canela e tabaco", familia:"Oriental", acorde:"Especiado", genero:"Unissex", periodo:"",
    ocasiao:"", intensidade:"", preco:549, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:549, disponivelDecant:true,
    notas:{ topo:"Limão · Bergamota · Lavandin", coracao:"Cashmere · Canela · Mel", fundo:"Fava Tonka · Jasmim · Tabaco" },
    accent:"#b9944c", foto:"assets/p-maison-asrar-muharib.webp", desc:"Limão, bergamota e lavandin na abertura. Mel, canela e cashmere compõem o coração, sobre um fundo de tonka, jasmim e tabaco." },
  { nome:"Hawas Diva", marca:"Rasasi", inspiracao:"lichia, rosa e baunilha", familia:"Floral", acorde:"Frutado", genero:"Feminino", periodo:"",
    ocasiao:"", intensidade:"", preco:359, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:359, disponivelDecant:true,
    notas:{ topo:"Frutas Vermelhas · Lichia · Ruibarbo", coracao:"Incenso · Rosa · Cedro", fundo:"Almíscar · Âmbar-gris · Baunilha" },
    accent:"#b9944c", foto:"assets/p-rasasi-hawas-diva.webp", desc:"Frutas vermelhas, lichia e ruibarbo abrem um coração de incenso, rosa e cedro. Baunilha, almíscar e âmbar-gris completam a composição." },

  { nome:"Evoke Gold", marca:"Ajmal", inspiracao:"neróli, pimenta e íris", familia:"Amadeirado", acorde:"Íris", genero:"Masculino", periodo:"Versátil",
    ocasiao:"trabalho", intensidade:"equilibrado", preco:330, tamanho:"90 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:330, disponivelDecant:true,
    notas:{ topo:"Neróli · Pimenta", coracao:"Gerânio · Íris · Violeta · Âmbar", fundo:"Patchouli · Cedro" },
    accent:"#b9944c", foto:"assets/p-ajmal-evoke-gold.jpg", desc:"Aromático fresco e especiado, com neróli e pimenta sobre um coração de íris, violeta e âmbar. Patchouli e cedro deixam a fragrância masculina elegante e equilibrada." },

  { nome:"Eclaire", marca:"Lattafa", inspiracao:"caramelo, leite e baunilha", familia:"Gourmand", acorde:"Doce", genero:"Feminino", periodo:"Noite",
    ocasiao:"especial", intensidade:"marcante", preco:359, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:359, disponivelDecant:true,
    notas:{ topo:"Caramelo · Leite · Açúcar", coracao:"Flores Brancas · Mel", fundo:"Baunilha · Praliné · Almíscar" },
    accent:"#d8bba8", foto:"assets/p-lattafa-eclaire.jpg", desc:"Gourmand feminino cremoso: caramelo, leite e açúcar encontram flores brancas e mel, finalizados por baunilha, praliné e almíscar." },

  { nome:"Belgravia", marca:"Maison Asrar", inspiracao:"bergamota, vetiver e almíscar", familia:"Amadeirado", acorde:"Cítrico", genero:"Unissex", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:600, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:600, disponivelDecant:true,
    notas:{ topo:"Bergamota · Cassis · Limão", coracao:"Lírio-do-vale · Frésia · Sândalo · Caramelo", fundo:"Vetiver · Cedro · Musgo · Almíscar" },
    accent:"#cbc5b6", foto:"assets/p-maison-asrar-belgravia.jpg", desc:"Bergamota luminosa e cassis abrem uma composição amadeirada e almiscarada, com flores delicadas, sândalo, vetiver, cedro e musgo." },

  { nome:"Regent", marca:"Maison Asrar", inspiracao:"bergamota, gengibre e toranja", familia:"Amadeirado", acorde:"Cítrico", genero:"Masculino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:499, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:499, disponivelDecant:true,
    notas:{ topo:"Bergamota · Mandarina · Gengibre · Toranja", coracao:"Jasmim · Flor de Laranjeira · Íris", fundo:"Âmbar-gris · Cedro · Almíscar · Patchouli · Sândalo · Fava Tonka" },
    accent:"#183d31", foto:"assets/p-maison-asrar-regent.jpg", desc:"Cítricos e gengibre trazem energia à abertura, enquanto flores, íris, madeiras, âmbar-gris e tonka formam uma base quente, estruturada e elegante." },

  { nome:"Legacy", marca:"Maison Asrar", inspiracao:"pera, gengibre e bergamota", familia:"Amadeirado", acorde:"Floral branco", genero:"Masculino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:439, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:439, disponivelDecant:true,
    notas:{ topo:"Gengibre · Pera · Bergamota", coracao:"Flor de Laranjeira · Jasmim · Notas Amadeiradas", fundo:"Almíscar · Baunilha · Âmbar" },
    accent:"#24355d", foto:"assets/p-maison-asrar-legacy.jpg", desc:"Pera crocante, gengibre e bergamota abrem uma fragrância luminosa, com flores brancas, madeiras e um fundo envolvente de almíscar, baunilha e âmbar." },

  { nome:"Club de Nuit Intense Man", marca:"Armaf", inspiracao:"frutado esfumado", familia:"Amadeirado", acorde:"Cítrico", genero:"Masculino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"potente", preco:309, tamanho:"105 ml · EDT", selo:"Ícone", disponivel:true,
    precoDecantBase:309, disponivelDecant:true,
    notas:{ topo:"Abacaxi · Limão · Cassis · Maçã", coracao:"Bétula · Jasmim · Rosa", fundo:"Almíscar · Ambargris · Patchouli · Baunilha" },
    accent:"#5a5238", foto:"assets/p-club-intense-new.jpg", desc:"O fenômeno árabe: abacaxi esfumado sobre bétula e madeiras. Projeção e fixação enormes — presença que rende elogios o dia inteiro." },

  { nome:"Club de Nuit Intense Man Body Spray", marca:"Armaf", inspiracao:"frutado esfumado", familia:"Amadeirado", acorde:"Cítrico", genero:"Masculino", periodo:"Dia",
    ocasiao:"dia", intensidade:"suave", preco:89, tamanho:"125 ml · Body Spray", selo:"Novo", disponivel:false,
    precoDecantBase:89, disponivelDecant:true,
    notas:{ topo:"Abacaxi · Limão · Cassis · Maçã", coracao:"Bétula · Jasmim · Rosa", fundo:"Almíscar · Ambargris · Patchouli · Baunilha" },
    accent:"#2f2f2f", foto:"assets/p-club-intense-body-spray.jpg", desc:"O perfil frutado e amadeirado do Club de Nuit Intense Man em uma versão corporal mais leve e prática para usar e reaplicar durante o dia." },

  { nome:"Club de Nuit Maleka", marca:"Armaf", inspiracao:"frutado elegante", familia:"Floral", acorde:"Íris", genero:"Feminino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:339, tamanho:"100 ml · EDP", selo:"Para ela", disponivel:true,
    precoDecantBase:339, disponivelDecant:true,
    notas:{ topo:"Lichia · Bergamota · Pimenta Rosa", coracao:"Íris", fundo:"Praliné · Ambroxan · Sândalo" },
    accent:"#9e4a63", foto:"assets/p-club-maleka.jpg", desc:"Floral-frutado luminoso e moderno: lichia e pimenta rosa sobre íris e praliné. Feminino elegante, do dia à noite." },

  { nome:"Club de Nuit Urban Man Elixir", marca:"Armaf", inspiracao:"cítrico aromático e ambarado", familia:"Amadeirado", acorde:"Âmbar", genero:"Masculino", periodo:"Versátil",
    ocasiao:"trabalho", intensidade:"marcante", preco:389, tamanho:"105 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:389, disponivelDecant:true,
    notas:{ topo:"Bergamota · Pimenta Rosa · Jasmim · Flor de Laranjeira", coracao:"Lavanda · Elemi · Gerânio · Vetiver · Açafrão · Calêndula", fundo:"Ambroxan · Âmbar · Cedro · Patchouli · Labdano" },
    accent:"#343434", foto:"assets/p-club-urban-elixir.jpg", desc:"Aromático masculino de presença forte, com cítricos e pimenta rosa sobre lavanda, açafrão, ambroxan e madeiras. Versátil, moderno e marcante." },

  { nome:"Club de Nuit Sillage", marca:"Armaf", inspiracao:"cítrico metálico e almiscarado", familia:"Cítrico", acorde:"Cítrico", genero:"Masculino", periodo:"Dia",
    ocasiao:"trabalho", intensidade:"marcante", preco:349, tamanho:"105 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:349, disponivelDecant:true,
    notas:{ topo:"Bergamota · Limão · Lima · Cassis · Folha de Violeta · Gengibre", coracao:"Rosa · Íris · Jasmim", fundo:"Ambroxan · Almíscar · Sândalo · Cedro" },
    accent:"#aeb5ba", foto:"assets/p-club-sillage.jpg", desc:"Fresco e gelado, combina uma abertura cítrica vibrante com flores elegantes e um fundo limpo de ambroxan, almíscar e madeiras. Masculino segundo a votação da comunidade." },

  { nome:"Club de Nuit Sillage Body Spray", marca:"Armaf", inspiracao:"cítrico metálico e almiscarado", familia:"Cítrico", acorde:"Cítrico", genero:"Masculino", periodo:"Dia",
    ocasiao:"dia", intensidade:"suave", preco:89, tamanho:"125 ml · Body Spray", selo:"Novo", disponivel:false,
    precoDecantBase:89, disponivelDecant:true,
    notas:{ topo:"Bergamota · Limão · Lima · Cassis · Folha de Violeta · Gengibre", coracao:"Rosa · Íris · Jasmim", fundo:"Ambroxan · Almíscar · Sândalo · Cedro" },
    accent:"#b8bec2", foto:"assets/p-club-sillage-body-spray.webp", desc:"A fragrância fresca e elegante do Club de Nuit Sillage em uma versão corporal mais leve e prática. Ideal para reaplicar durante o dia e prolongar a sensação de frescor." },

  { nome:"Club de Nuit Untold", marca:"Armaf", inspiracao:"açafrão ambarado e amadeirado", familia:"Amadeirado", acorde:"Amadeirado", genero:"Unissex", periodo:"Noite",
    ocasiao:"especial", intensidade:"potente", preco:369, tamanho:"105 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:369, disponivelDecant:true,
    notas:{ topo:"Açafrão · Jasmim", coracao:"Amberwood · Âmbar-gris", fundo:"Resina de Abeto · Cedro" },
    accent:"#d4a52c", foto:"assets/p-club-untold.jpg", desc:"Açafrão e jasmim formam uma aura doce e metálica sobre âmbar e madeiras. Intenso, envolvente e versátil para diferentes estilos." },

  { nome:"Club de Nuit White Imperiale", marca:"Armaf", inspiracao:"rosa cremosa e baunilha", familia:"Floral", acorde:"Rosa", genero:"Feminino", periodo:"Noite",
    ocasiao:"especial", intensidade:"potente", preco:339, tamanho:"105 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:339, disponivelDecant:true,
    notas:{ topo:"Lichia · Bergamota · Noz-moscada", coracao:"Rosa Turca · Baunilha · Almíscar · Peônia", fundo:"Baunilha · Incenso · Cashmeran · Cedro" },
    accent:"#c9a84f", foto:"assets/p-club-white-imperiale.jpg", desc:"Rosa cremosa, lichia e baunilha formam uma fragrância feminina elegante e envolvente. O incenso e as madeiras dão profundidade e muita presença." },

  { nome:"Odyssey Mandarin Sky", marca:"Armaf", inspiracao:"mandarina e caramelo", familia:"Gourmand", acorde:"Cítrico", genero:"Masculino", periodo:"Noite",
    ocasiao:"especial", intensidade:"marcante", preco:259, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:259, disponivelDecant:true,
    notas:{ topo:"Mandarina · Laranja · Açafrão · Sálvia", coracao:"Caramelo · Fava Tonka · Calêndula", fundo:"Ambroxan · Cedro · Vetiver" },
    accent:"#e77f2f", foto:"assets/p-odyssey-mandarin-sky.jpg", desc:"Mandarina vibrante e especiarias encontram um coração cremoso de caramelo e fava tonka. Masculino doce, moderno e marcante para a noite." },

  { nome:"Aisha Princess", marca:"Bidaya", inspiracao:"floral doce com marshmallow", familia:"Gourmand", acorde:"Doce", genero:"Feminino", periodo:"Noite",
    ocasiao:"especial", intensidade:"marcante", preco:319, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:319, disponivelDecant:true,
    notas:{ topo:"Néroli · Frutas Vermelhas · Coentro", coracao:"Flor de Laranjeira · Baunilha · Marshmallow · Jasmim · Lavanda · Íris", fundo:"Açúcar · Caramelo · Notas Amadeiradas · Sândalo · Âmbar" },
    accent:"#c75f66", foto:"assets/p-aisha-princess.jpg", desc:"Floral gourmand feminino, com flores brancas, marshmallow e baunilha sobre um fundo de açúcar, caramelo e madeiras. Doce, delicado e envolvente." },

  { nome:"Ayat", marca:"Bidaya", inspiracao:"hibisco, rosa e baunilha", familia:"Floral", acorde:"Floral", genero:"Feminino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:319, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:319, disponivelDecant:true,
    notas:{ topo:"Hibisco · Cassis · Hortelã-pimenta", coracao:"Rosa Damascena · Baunilha · Canela · Ambreta", fundo:"Âmbar · Couro" },
    accent:"#a83b4b", foto:"assets/p-bidaya-ayat.jpg", desc:"Hibisco e rosa ganham frescor com hortelã e cassis, enquanto baunilha, canela, âmbar e couro deixam a fragrância feminina mais quente e sofisticada." },

  { nome:"Blind Ecstasy", marca:"Bidaya", inspiracao:"conhaque, especiarias e madeiras", familia:"Amadeirado", acorde:"Amadeirado", genero:"Masculino", periodo:"Noite",
    ocasiao:"especial", intensidade:"potente", preco:399, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:399, disponivelDecant:true,
    notas:{ topo:"Frutas Vermelhas · Conhaque · Toranja · Bergamota · Zimbro", coracao:"Sálvia Esclaréia · Cipreste · Pimenta · Gengibre", fundo:"Sândalo · Baunilha · Âmbar · Almíscar · Cedro da Virgínia · Cardamomo · Vetiver" },
    accent:"#841f2a", foto:"assets/p-blind-ecstasy.jpg", desc:"Conhaque e frutas vermelhas abrem uma fragrância masculina intensa, cercada por especiarias, baunilha, âmbar e madeiras. Quente e ideal para ocasiões especiais." },

  { nome:"Elliur", marca:"Bidaya", inspiracao:"cassis, cítricos e figo", familia:"Cítrico", acorde:"Frutado", genero:"Masculino", periodo:"Dia",
    ocasiao:"dia", intensidade:"equilibrado", preco:339, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:339, disponivelDecant:true,
    notas:{ topo:"Cassis · Hortelã · Laranja · Limão · Cidra", coracao:"Coentro · Rosa de Maio · Damasco · Manjericão", fundo:"Figo · Ambreta · Tâmara · Cenoura" },
    accent:"#159d82", foto:"assets/p-bidaya-elliur.jpg", desc:"Cítricos, cassis e hortelã criam uma abertura fresca e vibrante, seguida por figo, damasco e ervas aromáticas. Masculino leve, diferente e ótimo para o dia." },

  { nome:"Habibi King", marca:"Bidaya", inspiracao:"baunilha, canela e praliné", familia:"Gourmand", acorde:"Doce", genero:"Masculino", periodo:"Noite",
    ocasiao:"especial", intensidade:"potente", preco:319, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:319, disponivelDecant:true,
    notas:{ topo:"Canela · Flor de Laranjeira · Cardamomo · Bergamota", coracao:"Baunilha Bourbon · Elemi", fundo:"Praliné · Fava Tonka · Madeira Guaiac · Amêndoa Caramelizada · Âmbar · Almíscar" },
    accent:"#9a4a2d", foto:"assets/p-habibi-king.jpg", desc:"Especiarias quentes encontram baunilha Bourbon, praliné e amêndoa caramelizada. Um gourmand masculino intenso, cremoso e marcante para a noite." },

  { nome:"Habibi Prince", marca:"Bidaya", inspiracao:"verde aquático com coco e figo", familia:"Amadeirado", acorde:"Verde", genero:"Masculino", periodo:"Dia",
    ocasiao:"dia", intensidade:"equilibrado", preco:309, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:309, disponivelDecant:true,
    notas:{ topo:"Notas Verdes · Bergamota · Hortelã · Notas Aquáticas", coracao:"Coco · Figo · Gengibre · Pimenta-preta · Canela", fundo:"Almíscar · Sândalo · Âmbar · Vetiver · Fava Tonka" },
    accent:"#31a84d", foto:"assets/p-habibi-prince.jpg", desc:"Fresco verde e aquático com hortelã, coco e figo, finalizado por especiarias e madeiras. Masculino moderno, confortável e versátil para os dias quentes." },

  { nome:"Maktub Gold", marca:"Bidaya", inspiracao:"cítricos, especiarias e baunilha", familia:"Cítrico", acorde:"Cítrico", genero:"Masculino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:309, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:309, disponivelDecant:true,
    notas:{ topo:"Laranja Brasileira · Gengibre · Bergamota da Calábria · Limão Siciliano", coracao:"Pera · Canela · Cravo · Cardamomo da Guatemala", fundo:"Baunilha de Madagascar · Almíscar Branco · Notas Amadeiradas · Âmbar-gris" },
    accent:"#d8ad2f", foto:"assets/p-maktub-gold.jpg", desc:"Cítricos luminosos e gengibre evoluem para pera, especiarias e uma base cremosa de baunilha e madeiras. Masculino elegante, versátil e marcante." },

  { nome:"Maktub La Vie", marca:"Bidaya", inspiracao:"manga tropical e especiarias", familia:"Cítrico", acorde:"Tropical", genero:"Masculino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:309, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:309, disponivelDecant:true,
    notas:{ topo:"Manga · Frutas Tropicais · Toranja · Limão Siciliano · Cássia", coracao:"Gengibre · Íris · Noz-moscada", fundo:"Âmbar · Almíscar · Cedro" },
    accent:"#149ba0", foto:"assets/p-maktub-la-vie.jpg", desc:"Manga e frutas tropicais ganham brilho cítrico, especiarias e um fundo de âmbar, almíscar e cedro. Masculino frutado, vibrante e de presença marcante." },

  { nome:"Vanilla P*rn", marca:"Bidaya", inspiracao:"baunilha cremosa e coco", familia:"Gourmand", acorde:"Baunilha", genero:"Unissex", periodo:"Noite",
    ocasiao:"especial", intensidade:"potente", preco:449, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:449, disponivelDecant:true,
    notas:{ topo:"Baunilha · Coco · Heliotrópio · Notas Atalcadas", coracao:"Baunilha de Madagascar · Leite", fundo:"Absoluto de Baunilha · Coco · Palo Santo · Almíscar" },
    accent:"#292524", foto:"assets/p-vanilla-prn.jpg", desc:"Uma baunilha intensa e cremosa, acompanhada por coco, leite e um toque atalcado. O palo santo e o almíscar equilibram a doçura no fundo." },

  { nome:"Khamrah", marca:"Lattafa", inspiracao:"canela, tâmaras e baunilha", familia:"Gourmand", acorde:"Doce", genero:"Masculino", periodo:"Noite",
    ocasiao:"especial", intensidade:"potente", preco:234, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:234, disponivelDecant:true,
    notas:{ topo:"Canela · Noz-moscada · Bergamota", coracao:"Tâmaras · Praliné · Tuberosa · Mahonial", fundo:"Baunilha · Fava Tonka · Amberwood · Mirra · Benjoim · Akigalawood" },
    accent:"#b5742d", foto:"assets/p-khamrah.jpg", desc:"Canela e tâmaras se misturam a praliné, baunilha e resinas quentes. Um gourmand masculino intenso, adocicado e envolvente para noites e ocasiões especiais." },

  { nome:"Khamrah Qahwa", marca:"Lattafa", inspiracao:"café, especiarias e baunilha", familia:"Gourmand", acorde:"Especiado quente", genero:"Masculino", periodo:"Noite",
    ocasiao:"especial", intensidade:"potente", preco:224, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:224, disponivelDecant:true,
    notas:{ topo:"Canela · Cardamomo · Gengibre", coracao:"Praliné · Frutas Cristalizadas · Flores Brancas", fundo:"Baunilha · Café · Fava Tonka · Benjoim · Almíscar" },
    accent:"#8a5328", foto:"assets/p-khamrah-qahwa-new.jpg", desc:"Café, baunilha e praliné aparecem cercados por canela, cardamomo e gengibre. Masculino quente, doce e marcante, perfeito para a noite." },

  { nome:"Queen of Arabia", marca:"Lattafa", inspiracao:"coco salgado e baunilha", familia:"Floral", acorde:"Baunilha", genero:"Feminino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:589, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:589, disponivelDecant:true,
    notas:{ topo:"Coco · Sal", coracao:"Sândalo · Heliotrópio", fundo:"Baunilha · Âmbar" },
    accent:"#b69a43", foto:"assets/p-queen-of-arabia.jpg", desc:"Coco com um toque salgado encontra heliotrópio, sândalo e baunilha. Feminino cremoso, sofisticado e envolvente, com apresentação luxuosa." },

  { nome:"Haya", marca:"Lattafa", inspiracao:"champanhe, morango e flores brancas", familia:"Floral", acorde:"Cítrico", genero:"Feminino", periodo:"Dia",
    ocasiao:"dia", intensidade:"equilibrado", preco:269, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:269, disponivelDecant:true,
    notas:{ topo:"Champanhe · Morango · Tangerina · Laranja Sanguínea · Rosa", coracao:"Gardênia · Jasmim · Orquídea de Baunilha", fundo:"Âmbar · Sândalo · Castanha" },
    accent:"#d79aa6", foto:"assets/p-haya.jpg", desc:"Champanhe, morango e cítricos abrem um floral feminino alegre e luminoso. Gardênia, jasmim e baunilha deixam o perfume cremoso e elegante." },

  { nome:"Art of Arabia I", marca:"Lattafa Pride", inspiracao:"chá preto, cítricos e especiarias", familia:"Cítrico", acorde:"Especiado fresco", genero:"Masculino", periodo:"Versátil",
    ocasiao:"trabalho", intensidade:"marcante", preco:299, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:299, disponivelDecant:true,
    notas:{ topo:"Bergamota · Hortelã", coracao:"Chá Preto · Gengibre · Lavanda", fundo:"Ambroxan · Olíbano · Canela" },
    accent:"#4b4b4b", foto:"assets/p-art-of-arabia-i.webp", desc:"Bergamota e hortelã encontram chá preto, gengibre e lavanda sobre ambroxan e incenso. Masculino elegante, aromático e versátil." },

  { nome:"Maahir Legacy", marca:"Lattafa", inspiracao:"cítrico aromático e refrescante", familia:"Cítrico", acorde:"Aromático", genero:"Masculino", periodo:"Dia",
    ocasiao:"trabalho", intensidade:"equilibrado", preco:295, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:295, disponivelDecant:true,
    notas:{ topo:"Lima · Hortelã · Toranja · Lavanda · Abacaxi", coracao:"Pimenta-preta · Alecrim · Zimbro · Gerânio · Olíbano", fundo:"Ambroxan · Vetiver · Musgo de Carvalho · Cashmeran · Fava Tonka" },
    accent:"#a7adb0", foto:"assets/p-maahir-legacy.jpg", desc:"Cítricos, hortelã e abacaxi criam um frescor aromático sobre especiarias, ambroxan e vetiver. Masculino limpo e ótimo para o dia a dia." },

  { nome:"Afeef", marca:"Lattafa", inspiracao:"flores brancas, pêssego e praliné", familia:"Floral", acorde:"Floral branco", genero:"Feminino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:565, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:565, disponivelDecant:true,
    notas:{ topo:"Pêssego · Pimenta Rosa · Bergamota", coracao:"Tuberosa · Flor de Laranjeira · Jasmim", fundo:"Praliné · Âmbar · Sândalo · Patchouli" },
    accent:"#c8a34d", foto:"assets/p-afeef.jpg", desc:"Pêssego e pimenta rosa iluminam um buquê de tuberosa, flor de laranjeira e jasmim. Praliné, âmbar e sândalo deixam o feminino cremoso e sofisticado." },

  { nome:"Qaed Al Fursan", marca:"Lattafa", inspiracao:"abacaxi, açafrão e madeiras", familia:"Amadeirado", acorde:"Frutado", genero:"Masculino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:179, tamanho:"90 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:179, disponivelDecant:true,
    notas:{ topo:"Abacaxi · Açafrão", coracao:"Abeto Balsâmico · Jasmim", fundo:"Cedro · Âmbar · Oud" },
    accent:"#282521", foto:"assets/p-qaed-al-fursan.webp", desc:"Abacaxi suculento e açafrão encontram uma base escura de cedro, âmbar e oud. Masculino marcante, versátil e de excelente custo-benefício." },

  { nome:"Shaheen Gold", marca:"Lattafa", inspiracao:"abacaxi, figo e baunilha", familia:"Cítrico", acorde:"Doce", genero:"Masculino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:239, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:239, disponivelDecant:true,
    notas:{ topo:"Abacaxi · Toranja", coracao:"Lavanda · Figo", fundo:"Baunilha · Patchouli · Fava Tonka" },
    accent:"#c39a45", foto:"assets/p-shaheen-gold.jpg", desc:"Abacaxi e toranja abrem uma fragrância masculina frutada, com figo, lavanda, baunilha e tonka. Doce, moderna e fácil de usar." },

  { nome:"Emeer", marca:"Lattafa", inspiracao:"chá branco, cítricos e madeiras", familia:"Amadeirado", acorde:"Aromático", genero:"Masculino", periodo:"Versátil",
    ocasiao:"trabalho", intensidade:"marcante", preco:249, precoAnterior:309, precoPromocional:249, descontoDecant:0.2, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:249, disponivelDecant:true,
    notas:{ topo:"Limão · Bergamota · Sálvia Esclaréia · Zimbro", coracao:"Chá Branco · Sândalo · Cardamomo · Olíbano", fundo:"Âmbar-gris · Cedro · Cashmeran · Patchouli" },
    accent:"#b98b36", foto:"assets/p-emeer.jpg", desc:"Cítricos e ervas aromáticas encontram chá branco, cardamomo e madeiras elegantes. Masculino sofisticado, versátil e de presença marcante." },

  { nome:"Victoria", marca:"Lattafa", inspiracao:"torta de limão e baunilha", familia:"Gourmand", acorde:"Baunilha", genero:"Feminino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:239, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:239, disponivelDecant:true,
    notas:{ topo:"Torta de Limão com Merengue", coracao:"Néroli", fundo:"Baunilha" },
    accent:"#b7a36c", foto:"assets/p-victoria.jpg", desc:"Um gourmand feminino luminoso que lembra torta de limão com merengue, suavizada por néroli e baunilha. Cremoso, alegre e fácil de usar." },

  { nome:"Opulent Dubai", marca:"Lattafa", inspiracao:"manga, cítricos e madeiras", familia:"Cítrico", acorde:"Cítrico", genero:"Masculino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:199, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:199, disponivelDecant:true,
    notas:{ topo:"Manga · Toranja · Limão · Gengibre", coracao:"Jasmim · Cedro · Violeta", fundo:"Notas Amadeiradas · Âmbar-gris · Musgo de Carvalho · Benjoim" },
    accent:"#79b8c7", foto:"assets/p-opulent-dubai.jpg", desc:"Manga e cítricos ganham energia com gengibre, flores e uma base amadeirada de âmbar, musgo e benjoim. Masculino vibrante e marcante." },

  { nome:"Musamam White Intense", marca:"Lattafa", inspiracao:"coco, flores e sândalo", familia:"Floral", acorde:"Amadeirado", genero:"Feminino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"potente", preco:409, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:409, disponivelDecant:true,
    notas:{ topo:"Especiarias · Bergamota · Laranja", coracao:"Coco · Ylang-Ylang · Ambroxan · Mahonial", fundo:"Sândalo · Almíscar · Benjoim" },
    accent:"#c9a266", foto:"assets/p-musamam-white-intense.jpg", desc:"Coco cremoso, ylang-ylang e especiarias repousam sobre sândalo, almíscar e benjoim. Feminino intenso, elegante e envolvente." },

  { nome:"Athena", marca:"Maison Alhambra", inspiracao:"flores brancas e baunilha", familia:"Floral", acorde:"Baunilha", genero:"Feminino", periodo:"Dia",
    ocasiao:"dia", intensidade:"equilibrado", preco:249, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:249, disponivelDecant:true,
    notas:{ topo:"Tangerina · Pimenta Rosa · Bergamota", coracao:"Jasmim Sambac · Ylang-Ylang · Lírio-do-Vale", fundo:"Baunilha · Sândalo · Patchouli" },
    accent:"#d6aa72", foto:"assets/p-athena.jpg", desc:"Cítricos e pimenta rosa iluminam um buquê de jasmim, ylang-ylang e lírio-do-vale. Feminino floral, cremoso e elegante para o dia." },

  { nome:"Jorge di Profumo", marca:"Maison Alhambra", inspiracao:"cítrico aromático e amadeirado", familia:"Amadeirado", acorde:"Especiado fresco", genero:"Masculino", periodo:"Versátil",
    ocasiao:"trabalho", intensidade:"marcante", preco:199, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:199, disponivelDecant:true,
    notas:{ topo:"Bergamota · Pimenta-preta · Limão Siciliano", coracao:"Lavanda · Tabaco · Gerânio", fundo:"Vetiver · Sândalo · Almíscar" },
    accent:"#343434", foto:"assets/p-jorge-di-profumo.webp?v=20260908-correct", desc:"Cítricos e pimenta-preta abrem um aromático masculino elegante, com lavanda, tabaco, vetiver e madeiras. Versátil e marcante sem perder o frescor." },

  { nome:"La Vivacité", marca:"Maison Alhambra", inspiracao:"frutado floral com baunilha", familia:"Floral", acorde:"Doce", genero:"Feminino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:209, precoAnterior:239, precoPromocional:209, descontoDecant:0.15, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:209, disponivelDecant:true,
    notas:{ topo:"Cassis · Pera", coracao:"Íris · Flor de Laranjeira · Jasmim", fundo:"Patchouli · Fava Tonka · Praliné · Baunilha" },
    accent:"#d39a79", foto:"assets/p-la-vivacite.jpg", desc:"Pera e cassis encontram íris, flores brancas, praliné e baunilha. Feminino doce, elegante e envolvente para ocasiões especiais." },

  { nome:"La Vivacité Intensa", marca:"Maison Alhambra", inspiracao:"pera, íris e praliné", familia:"Gourmand", acorde:"Doce", genero:"Feminino", periodo:"Noite",
    ocasiao:"especial", intensidade:"marcante", preco:169, precoAnterior:199, precoPromocional:169, descontoDecant:0.15, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:169, disponivelDecant:true,
    notas:{ topo:"Pera · Cassis", coracao:"Íris · Jasmim · Flor de Laranjeira", fundo:"Praliné · Baunilha · Fava Tonka" },
    accent:"#bd7b5c", foto:"assets/p-la-vivacite-intensa.webp", desc:"Pera e cassis dão brilho à íris e às flores brancas, sobre uma base cremosa de praliné, baunilha e tonka. Feminino doce e intenso." },

  { nome:"L'Intrude", marca:"Maison Alhambra", inspiracao:"flores brancas e baunilha", familia:"Floral", acorde:"Floral branco", genero:"Feminino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:189, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:189, disponivelDecant:true,
    notas:{ topo:"Pera · Bergamota", coracao:"Tuberosa · Flor de Laranjeira · Jasmim Sambac", fundo:"Patchouli · Ambroxan · Baunilha · Vetiver" },
    accent:"#b69773", foto:"assets/p-lintrude.jpg", desc:"Pera e bergamota iluminam um buquê intenso de tuberosa, flor de laranjeira e jasmim. Feminino marcante, cremoso e sofisticado." },

  { nome:"No. 2 Men", marca:"Maison Alhambra", inspiracao:"lavanda, especiarias e incenso", familia:"Amadeirado", acorde:"Especiado fresco", genero:"Masculino", periodo:"Versátil",
    ocasiao:"trabalho", intensidade:"marcante", preco:219, tamanho:"80 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:219, disponivelDecant:true,
    notas:{ topo:"Bergamota · Lavanda", coracao:"Gengibre · Cardamomo", fundo:"Vetiver · Incenso · Almíscar · Sândalo · Labdano · Madeira Guaiac" },
    accent:"#a8adb0", foto:"assets/p-no-2-men.jpg", desc:"Lavanda e bergamota ganham calor com gengibre e cardamomo, enquanto incenso, vetiver e madeiras criam uma base masculina elegante." },

  { nome:"So Candid", marca:"Maison Alhambra", inspiracao:"flores brancas cremosas", familia:"Floral", acorde:"Floral branco", genero:"Feminino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:199, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:199, disponivelDecant:true,
    notas:{ topo:"Flor de Laranjeira", coracao:"Tuberosa · Jasmim", fundo:"Leite" },
    accent:"#dc9aa6", foto:"assets/p-so-candid.jpg", desc:"Flor de laranjeira, tuberosa e jasmim formam um floral branco feminino, suavizado por uma base leitosa e cremosa. Elegante e envolvente." },

  { nome:"So Candid Pour Homme", marca:"Maison Alhambra", inspiracao:"caramelo aromático e vetiver", familia:"Gourmand", acorde:"Caramelo", genero:"Masculino", periodo:"Noite",
    ocasiao:"especial", intensidade:"marcante", preco:309, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:309, disponivelDecant:true,
    notas:{ topo:"Sálvia Esclaréia · Mandarina", coracao:"Caramelo · Fava Tonka", fundo:"Vetiver" },
    accent:"#277d72", foto:"assets/p-so-candid-pour-homme.jpg", desc:"Mandarina e sálvia encontram um coração doce de caramelo e tonka, equilibrado pelo vetiver. Masculino moderno, quente e marcante." },

  { nome:"Your Touch For Women", marca:"Maison Alhambra", inspiracao:"frutas vermelhas, rosa e baunilha", familia:"Floral", acorde:"Frutado", genero:"Feminino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:189, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:189, disponivelDecant:true,
    notas:{ topo:"Framboesa · Limão · Laranja", coracao:"Rosa", fundo:"Baunilha · Amberwood · Almíscar" },
    accent:"#d4b17a", foto:"assets/p-your-touch-for-women.jpg", desc:"Framboesa e cítricos trazem brilho à rosa, enquanto baunilha, âmbar amadeirado e almíscar dão cremosidade. Feminino doce e versátil." },

  { nome:"Your Touch", marca:"Maison Alhambra", inspiracao:"especiarias, castanha e baunilha", familia:"Amadeirado", acorde:"Especiado quente", genero:"Masculino", periodo:"Noite",
    ocasiao:"especial", intensidade:"marcante", preco:209, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:209, disponivelDecant:true,
    notas:{ topo:"Cardamomo · Pimenta Rosa · Folha de Violeta · Hortelã", coracao:"Canela · Lavanda · Sálvia · Melancia · Abacaxi", fundo:"Castanha · Baunilha · Amberwood · Madeira Guaiac · Cedro" },
    accent:"#9a6839", foto:"assets/p-your-touch.jpg", desc:"Especiarias frescas evoluem para canela, frutas e uma base cremosa de castanha, baunilha e madeiras. Masculino quente e envolvente." },

  { nome:"Tropical Vibe", marca:"Rayhaan", inspiracao:"manga, coco e notas marinhas", familia:"Gourmand", acorde:"Tropical", genero:"Unissex", periodo:"Dia",
    ocasiao:"dia", intensidade:"marcante", preco:369, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:369, disponivelDecant:true,
    notas:{ topo:"Manga · Abacaxi · Bergamota · Rum", coracao:"Coco · Flores Brancas · Notas Marinhas", fundo:"Almíscar · Âmbar · Sândalo · Vetiver" },
    accent:"#11a6a8", foto:"assets/p-tropical-vibe.jpg", desc:"Manga, abacaxi e rum encontram coco, flores brancas e um frescor marinho. Tropical, cremoso e versátil para diferentes estilos." },

  { nome:"Hawas for Her", marca:"Rasasi", inspiracao:"frutado floral com praliné", familia:"Floral", acorde:"Amadeirado", genero:"Feminino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:229, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:229, disponivelDecant:true,
    notas:{ topo:"Romã · Maçã · Toranja", coracao:"Íris · Jasmim Sambac · Cítricos", fundo:"Praliné · Patchouli · Vetiver" },
    accent:"#d7b78d", foto:"assets/p-hawas-for-her.jpg", desc:"Romã, maçã e toranja abrem um floral feminino luminoso, com íris, jasmim e um fundo de praliné, patchouli e vetiver." },

  { nome:"Odyssey Homme White Edition", marca:"Armaf", inspiracao:"aromático fresco-doce", familia:"Amadeirado", acorde:"Amadeirado", genero:"Masculino", periodo:"Versátil",
    ocasiao:"trabalho", intensidade:"equilibrado", disponivel:false, preco:270, tamanho:"100 ml · EDP", selo:"Versátil",
    precoDecantBase:270, disponivelDecant:true,
    notas:{ topo:"Pimenta Rosa · Cardamomo · Hortelã", coracao:"Sálvia · Notas Aquáticas · Abacaxi", fundo:"Baunilha · Âmbar · Cedro" },
    accent:"#7a8a93", foto:"assets/p-odyssey-white.jpg", desc:"Fresco e doce na medida: especiarias suaves sobre baunilha e madeiras âmbar. Aromático moderno que veste bem em qualquer estação." },

  { nome:"Turathi Blue", marca:"Afnan", inspiracao:"aquático fresco", familia:"Cítrico", acorde:"Cítrico", genero:"Masculino", periodo:"Versátil",
    ocasiao:"dia", intensidade:"equilibrado", preco:285, tamanho:"90 ml · EDP", selo:"Fresco", disponivel:false,
    precoDecantBase:285, disponivelDecant:false,
    notas:{ topo:"Bergamota · Toranja · Gengibre", coracao:"Hortelã · Âmbar · Notas Amadeiradas", fundo:"Almíscar · Patchouli · Especiarias" },
    accent:"#2f5a73", foto:"assets/p-turathi-blue.jpg", desc:"Azul, frio e arejado: cítricos e gengibre com fundo amadeirado e almíscar. Coringa fresco para o dia a dia e o calor." },

  { nome:"Turathi Electric", marca:"Afnan", inspiracao:"cítrico doce", familia:"Cítrico", acorde:"Cítrico", genero:"Masculino", periodo:"Versátil",
    ocasiao:"dia", intensidade:"equilibrado", preco:295, tamanho:"90 ml · EDP", selo:"Novidade",
    precoDecantBase:295, disponivelDecant:true,
    notas:{ topo:"Pera · Toranja Rosa · Bergamota", coracao:"Flor de Laranjeira · Maçã · Cedro", fundo:"Almíscar · Âmbar · Baunilha" },
    accent:"#2d6c8c", foto:"assets/p-turathi-electric.jpg", desc:"Fresco com brilho doce: pera e toranja sobre flor de laranjeira. Jovem, sofisticado e fácil de usar." },

  { nome:"Vulcan Feu", marca:"French Avenue", inspiracao:"frutado cremoso", familia:"Gourmand", acorde:"Tropical", genero:"Masculino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"potente", disponivel:true, preco:399, tamanho:"100 ml · EDP", selo:"Frutado",
    precoDecantBase:399, disponivelDecant:true,
    notas:{ topo:"Manga · Limão · Ruibarbo · Gengibre", coracao:"Pimenta Rosa · Jasmim · Praliné", fundo:"Fava Tonka · Cedro · Musgo · Ambargris" },
    accent:"#8a3b1e", foto:"assets/p-vulcan-feu.jpg", desc:"Frutado intenso e cremoso: manga e ruibarbo sobre praliné e fava tonka. Doce, marcante e viciante — extrait de alta projeção." },

  { nome:"Thunder", marca:"French Avenue", inspiracao:"íris aveludada", familia:"Amadeirado", acorde:"Íris", genero:"Masculino", periodo:"Versátil",
    ocasiao:"trabalho", intensidade:"marcante", preco:365, tamanho:"100 ml · EDP", selo:"Sofisticado",
    precoDecantBase:365, disponivelDecant:true,
    notas:{ topo:"Elemi · Lavanda · Bergamota · Pimenta Rosa", coracao:"Íris · Baunilha · Gerânio", fundo:"Fava Tonka · Cedro · Vetiver" },
    accent:"#4a4a6a", foto:"assets/p-thunder.jpg", desc:"Íris aveludada e levemente empoeirada sobre baunilha e madeiras. Elegante, cremoso e sofisticado — ótima presença." },

  { nome:"Fakhar (Rose)", marca:"Lattafa", inspiracao:"tuberosa amadeirada", familia:"Floral", acorde:"Floral branco", genero:"Feminino", periodo:"Versátil",
    ocasiao:"trabalho", intensidade:"equilibrado", preco:299, tamanho:"100 ml · EDP", selo:"Para ela", disponivel:true,
    precoDecantBase:299, disponivelDecant:true,
    notas:{ topo:"Tuberosa · Notas Salinas", coracao:"Âmbar · Fava Tonka · Cashmeran", fundo:"Cedro · Vetiver · Labdano" },
    accent:"#c2a24e", foto:"assets/p-fakhar-gold-new.webp", desc:"Tuberosa cremosa com toque salino sobre âmbar e madeiras. Feminino moderno, macio e sofisticado." },

  { nome:"Fakhar (Black)", marca:"Lattafa", inspiracao:"aromático fresco", familia:"Amadeirado", acorde:"Aromático", genero:"Masculino", periodo:"Versátil",
    ocasiao:"trabalho", intensidade:"marcante", preco:269, tamanho:"100 ml · EDP", selo:"Para ele", disponivel:false,
    precoDecantBase:269, disponivelDecant:true,
    notas:{ topo:"Maçã · Bergamota · Gengibre", coracao:"Lavanda · Sálvia · Gerânio", fundo:"Fava Tonka · Cedro · Âmbar" },
    accent:"#3a322a", foto:"assets/p-fakhar-black-new.webp", desc:"Maçã e ervas aromáticas sobre madeiras âmbar — fresco-amadeirado, moderno e elegante. Coringa masculino de ótimo custo." },

  { nome:"Nebras Pride", marca:"Lattafa", inspiracao:"baunilha e cacau", familia:"Gourmand", acorde:"Baunilha", genero:"Feminino", periodo:"Versátil",
    ocasiao:"noite", intensidade:"marcante", preco:265, tamanho:"100 ml · EDP", selo:"Doce", disponivel:false,
    precoDecantBase:265, disponivelDecant:false,
    notas:{ topo:"Frutas Vermelhas · Tangerina", coracao:"Baunilha · Cacau · Rosa", fundo:"Açúcar · Fava Tonka · Âmbar · Almíscar" },
    accent:"#9a6a2a", foto:"assets/p-nebras.jpg", desc:"Baunilha cremosa com cacau e frutas vermelhas. Gourmand doce e aconchegante, com fixação longa." },

  { nome:"Tiramisu Caramel", marca:"Zimaya", inspiracao:"caramelo cremoso", familia:"Gourmand", acorde:"Baunilha", genero:"Feminino", periodo:"Noite",
    ocasiao:"noite", intensidade:"marcante", preco:265, tamanho:"100 ml · EDP", selo:"Gourmand", disponivel:false,
    precoDecantBase:265, disponivelDecant:false,
    notas:{ topo:"Caramelo", coracao:"Mel · Cumarina · Notas Amadeiradas", fundo:"Baunilha · Uísque · Almíscar" },
    accent:"#8a5a2c", foto:"assets/p-zimaya-tiramisu.jpg", desc:"Sobremesa vestível: caramelo e mel com um toque de uísque sobre baunilha. Doce, cremoso e convidativo." },

  { nome:"Delilah", marca:"Maison Alhambra", inspiracao:"rosa e ruibarbo", familia:"Floral", acorde:"Rosa", genero:"Feminino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:279, tamanho:"100 ml · EDP", selo:"Para ela", disponivel:true,
    precoDecantBase:279, disponivelDecant:true,
    notas:{ topo:"Ruibarbo · Lichia · Bergamota", coracao:"Rosa Turca · Peônia · Lírio", fundo:"Almíscar Branco · Cashmeran · Baunilha" },
    accent:"#b06a85", foto:"assets/p-delilah.jpg", desc:"Floral-frutado rosado e radiante: ruibarbo e lichia sobre rosa e baunilha. Feminino elogiadíssimo e versátil." },

  { nome:"Salvo", marca:"Maison Alhambra", inspiracao:"fresco especiado", familia:"Cítrico", acorde:"Especiado fresco", genero:"Masculino", periodo:"Versátil",
    ocasiao:"dia", intensidade:"marcante", disponivel:true, preco:259, tamanho:"100 ml · EDP", selo:"Coringa",
    precoDecantBase:259, disponivelDecant:true,
    notas:{ topo:"Bergamota", coracao:"Lavanda · Pimenta de Sichuan · Anis Estrelado · Noz-moscada", fundo:"Ambroxan · Baunilha" },
    accent:"#3a6a8a", foto:"assets/p-salvo.jpg", desc:"Fresco, picante e potente: bergamota e ambroxan no estilo coringa. Agrada todo mundo, do dia ao trabalho." },

  { nome:"Alpine Homme Sport", marca:"Maison Alhambra", inspiracao:"cítrico esportivo", familia:"Cítrico", acorde:"Aromático", genero:"Masculino", periodo:"Dia",
    ocasiao:"dia", intensidade:"suave", preco:225, tamanho:"100 ml · EDP", selo:"Dia a dia", disponivel:false,
    precoDecantBase:225, disponivelDecant:false,
    notas:{ topo:"Tangerina · Hortelã · Cipreste · Sálvia", coracao:"Cedro · Pimenta", fundo:"Fava Tonka · Almíscar · Sândalo" },
    accent:"#3f7a6a", foto:"assets/p-alpine-sport.jpg", desc:"Esportivo e revigorante: tangerina e hortelã sobre cedro e almíscar. Frescor leve para o calor e o uso de todo dia." },

  { nome:"Rayhaan Elixir", marca:"Rayhaan", inspiracao:"lavanda e baunilha", familia:"Gourmand", acorde:"Baunilha", genero:"Masculino", periodo:"Noite",
    ocasiao:"especial", intensidade:"potente", disponivel:false, preco:290, tamanho:"100 ml · EDP", selo:"Assinatura",
    precoDecantBase:290, disponivelDecant:true,
    notas:{ topo:"Hortelã · Bergamota", coracao:"Lavanda · Benjoim", fundo:"Baunilha · Fava Tonka" },
    accent:"#7a3a2a", foto:"assets/p-rayhaan-elixir.jpg", desc:"Lavanda e baunilha cremosa com mel de benjoim — doce, aromático e potente. Assinatura marcante para a noite." },

  { nome:"Hawas Black", marca:"Rasasi", inspiracao:"cítrico escuro e amadeirado", familia:"Amadeirado", acorde:"Amadeirado", genero:"Masculino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"potente", disponivel:true, preco:300, tamanho:"100 ml · EDP", selo:"Novo",
    precoDecantBase:300, disponivelDecant:true,
    notas:{ topo:"Bergamota · Abacaxi · Toranja", coracao:"Patchouli · Cedro · Jasmim", fundo:"Musgo de Carvalho · Notas Amadeiradas · Âmbar" },
    accent:"#25221f", foto:"assets/p-hawas-black.jpg", desc:"Cítricos e abacaxi sobre uma base escura de musgo, âmbar e madeiras. Masculino elegante, intenso e de longa presença." },

  { nome:"Pacific Aura", marca:"Rayhaan", inspiracao:"cítrico verde e aquático", familia:"Cítrico", acorde:"Cítrico", genero:"Masculino", periodo:"Dia",
    ocasiao:"dia", intensidade:"equilibrado", preco:350, tamanho:"100 ml · EDP", selo:"Novo",
    precoDecantBase:350, disponivelDecant:true,
    notas:{ topo:"Tangerina · Hortelã · Cidra · Bergamota · Cassis · Coentro", coracao:"Manjericão · Cenoura · Rosa", fundo:"Figo · Ambroxan · Âmbar" },
    accent:"#1395a3", foto:"assets/p-pacific-aura.jpg", desc:"Refrescante e vibrante, combina cítricos, hortelã e cassis com um fundo moderno de figo e âmbar. Ideal para dias quentes." },

  { nome:"Chants Tenderina", marca:"Maison Alhambra", inspiracao:"floral frutado delicado", familia:"Floral", acorde:"Cítrico", genero:"Feminino", periodo:"Dia",
    ocasiao:"dia", intensidade:"suave", preco:200, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:200, disponivelDecant:false,
    notas:{ topo:"Bergamota · Flor de Toranja · Pêssego", coracao:"Rosa · Jasmim · Íris", fundo:"Almíscar Branco · Baunilha · Vetiver · Patchouli" },
    accent:"#d9a8b4", foto:"assets/p-chants-tenderina.webp", desc:"Floral limpo e feminino, com pêssego, rosa e almíscar branco. Leve, confortável e perfeito para o uso diário." },

  { nome:"Hawas Malibu", marca:"Rasasi", inspiracao:"frutado tropical cremoso", familia:"Gourmand", acorde:"Doce", genero:"Masculino", periodo:"Versátil",
    ocasiao:"noite", intensidade:"marcante", preco:340, tamanho:"100 ml · EDP", selo:"Novo",
    precoDecantBase:340, disponivelDecant:true,
    notas:{ topo:"Abacaxi · Laranja · Toranja", coracao:"Âmbar · Íris · Lavanda", fundo:"Fava Tonka · Almíscar · Patchouli · Cashmeran" },
    accent:"#168fa5", foto:"assets/p-hawas-malibu.webp", desc:"Frutas tropicais luminosas encontram íris, âmbar e tonka. Cremoso, envolvente e com clima de noite de verão." },

  { nome:"Nocturno", marca:"Rayhaan", inspiracao:"aromático fresco especiado", familia:"Amadeirado", acorde:"Especiado fresco", genero:"Masculino", periodo:"Versátil",
    ocasiao:"trabalho", intensidade:"equilibrado", preco:330, tamanho:"100 ml · EDP", selo:"Novo",
    precoDecantBase:330, disponivelDecant:true,
    notas:{ topo:"Bergamota · Pimenta · Hortelã", coracao:"Lavanda · Pimenta Rosa · Gerânio", fundo:"Amberwood · Cedro" },
    accent:"#22364c", foto:"assets/p-nocturno.jpg", desc:"Bergamota, hortelã e especiarias sobre lavanda e madeiras secas. Limpo, moderno e fácil de usar do trabalho à noite." },

  { nome:"Attar Al Wesal", marca:"Al Wataniah", inspiracao:"aromático doce especiado", familia:"Gourmand", acorde:"Aromático", genero:"Masculino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", disponivel:true, preco:249, tamanho:"100 ml · EDP", selo:"Novo",
    precoDecantBase:249, disponivelDecant:true,
    notas:{ topo:"Lavanda · Pera · Hortelã · Bergamota · Limão", coracao:"Canela · Sálvia Esclaréia · Cominho", fundo:"Baunilha Negra · Âmbar · Cedro · Patchouli" },
    accent:"#2c2a2c", foto:"assets/p-attar-al-wesal.jpg", desc:"Aromático adocicado com pera, lavanda e canela sobre baunilha escura. Envolvente, versátil e de excelente custo-benefício." },

  { nome:"Pacific Blue", marca:"Maison Alhambra", inspiracao:"cítrico floral mediterrâneo", familia:"Cítrico", acorde:"Cítrico", genero:"Masculino", periodo:"Dia",
    ocasiao:"dia", intensidade:"suave", disponivel:false, preco:170, tamanho:"100 ml · EDP", selo:"Novo",
    precoDecantBase:170, disponivelDecant:true,
    notas:{ topo:"Limão · Tangerina · Bergamota · Laranja Amarga · Alecrim · Lavanda · Murta", coracao:"Néroli · Flor de Laranjeira · Jasmim", fundo:"Âmbar · Angélica · Ambreta" },
    accent:"#4b9da5", foto:"assets/p-pacific-blue.jpg", desc:"Uma brisa mediterrânea de cítricos, néroli e flores brancas. Fresco, luminoso e confortável para o calor." },

  { nome:"Maahir Honor", marca:"Lattafa", inspiracao:"cítrico aromático elegante", familia:"Cítrico", acorde:"Aromático", genero:"Masculino", periodo:"Dia",
    ocasiao:"dia", intensidade:"equilibrado", disponivel:true, preco:299, tamanho:"100 ml · EDP", selo:"Novo",
    precoDecantBase:299, disponivelDecant:true,
    notas:{ topo:"Hortelã · Limão · Bergamota · Tomilho", coracao:"Alecrim · Lavanda · Jasmim · Flor de Moringa", fundo:"Almíscar · Cedro · Âmbar" },
    accent:"#d8d4c9", foto:"assets/p-maahir-honor.jpg", desc:"Cítricos, hortelã e ervas aromáticas com acabamento limpo de almíscar, cedro e âmbar. Refinado e muito fresco." },

  { nome:"Sabah Al Ward", marca:"Al Wataniah", inspiracao:"floral gourmand com cacau", familia:"Floral", acorde:"Baunilha", genero:"Feminino", periodo:"Noite",
    ocasiao:"especial", intensidade:"marcante", preco:249, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:249, disponivelDecant:true,
    notas:{ topo:"Pimenta Rosa · Tangerina", coracao:"Cacau · Flor de Laranjeira · Jasmim Sambac", fundo:"Baunilha · Fava Tonka · Patchouli" },
    accent:"#8b2448", foto:"assets/p-sabah-al-ward.jpg", desc:"Jasmim e flor de laranjeira ganham profundidade com cacau, baunilha e tonka. Feminino, doce e marcante." },

  { nome:"Ameerati", marca:"Al Wataniah", inspiracao:"atalcado, almiscarado e verde", familia:"Amadeirado", acorde:"Atalcado", genero:"Feminino", periodo:"Dia",
    ocasiao:"dia", intensidade:"equilibrado", preco:239, tamanho:"100 ml · EDP", selo:"Novo", disponivel:false,
    precoDecantBase:239, disponivelDecant:true,
    notas:{ topo:"Almíscar · Notas Verdes · Cítricos", coracao:"Notas Herbais · Notas Amadeiradas", fundo:"Notas Atalcadas · Notas Especiadas" },
    accent:"#b78945", foto:"assets/p-ameerati.jpg", desc:"Almíscar, notas verdes e cítricos abrem a fragrância, que evolui para nuances herbais e amadeiradas sobre um fundo atalcado e especiado. Feminino fresco e elegante para o dia a dia." },

  { nome:"Sabah Al Ward Garden of Eden", marca:"Al Wataniah", inspiracao:"floral aquático e luminoso", familia:"Floral", acorde:"Floral branco", genero:"Feminino", periodo:"Dia",
    ocasiao:"dia", intensidade:"equilibrado", preco:289, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:289, disponivelDecant:true,
    notas:{ topo:"Lótus Azul · Notas Aquáticas · Bergamota · Frutas · Tangerina", coracao:"Lírio · Íris · Jasmim-Manga · Jasmim", fundo:"Baunilha · Sândalo · Âmbar · Almíscar" },
    accent:"#1584a5", foto:"assets/p-sabah-garden-of-eden.jpg", desc:"Um floral aquático feminino e luminoso: lótus azul, cítricos e notas de água encontram flores brancas, baunilha, sândalo e almíscar." },

  { nome:"Sabah Al Ward Valentine", marca:"Al Wataniah", inspiracao:"cereja, baunilha e café", familia:"Gourmand", acorde:"Doce", genero:"Feminino", periodo:"Noite",
    ocasiao:"especial", intensidade:"marcante", preco:269, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:269, disponivelDecant:true,
    notas:{ topo:"Cereja · Notas Doces · Baunilha · Creme", coracao:"Café · Cítricos · Flor de Laranjeira · Flores Brancas", fundo:"Almíscar · Patchouli · Âmbar" },
    accent:"#8d2433", foto:"assets/p-sabah-valentine.jpg", desc:"Gourmand feminino de cereja cremosa e baunilha, com café, flores brancas e um fundo quente de âmbar, almíscar e patchouli." },

  { nome:"Sabah Al Ward Delilah", marca:"Al Wataniah", inspiracao:"frutas vermelhas e marshmallow", familia:"Gourmand", acorde:"Frutado", genero:"Feminino", periodo:"Noite",
    ocasiao:"especial", intensidade:"marcante", preco:279, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:279, disponivelDecant:true,
    notas:{ topo:"Morango · Framboesa · Lichia · Tangerina", coracao:"Rosa Damascena · Peônia · Flores Brancas", fundo:"Baunilha · Marshmallow · Almíscar" },
    accent:"#7f347d", foto:"assets/p-sabah-delilah.webp", desc:"Floral frutado gourmand feminino: frutas vermelhas e lichia abrem caminho para rosas e peônia, repousando sobre baunilha cremosa, marshmallow e almíscar." },

  { nome:"Obsidian", marca:"Rayhaan", inspiracao:"íris, couro e madeiras", familia:"Amadeirado", acorde:"Amadeirado", genero:"Masculino", periodo:"Noite",
    ocasiao:"especial", intensidade:"marcante", preco:309, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:309, disponivelDecant:true,
    notas:{ topo:"Íris · Cítricos", coracao:"Couro", fundo:"Sândalo · Ambreta · Cedro · Oud" },
    accent:"#201f21", foto:"assets/p-rayhaan-obsidian.jpg", desc:"Íris elegante e atalcada sobre couro, oud e madeiras cremosas. Sofisticado para encontros e ocasiões especiais." },

  { nome:"Aquatica", marca:"Rayhaan", inspiracao:"lima, coco e rum", familia:"Gourmand", acorde:"Cítrico", genero:"Masculino", periodo:"Dia",
    ocasiao:"dia", intensidade:"equilibrado", preco:319, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:319, disponivelDecant:true,
    notas:{ topo:"Lima · Leite de Coco · Bergamota · Tangerina", coracao:"Cana-de-açúcar · Jasmim · Hibisco · Gardênia", fundo:"Rum · Almíscar · Fava Tonka · Patchouli" },
    accent:"#40aeb6", foto:"assets/p-rayhaan-aquatica.webp", desc:"Lima vibrante e coco cremoso com cana-de-açúcar e rum. Tropical, diferente e feito para dias de sol." },

  { nome:"Azul", marca:"Rayhaan", inspiracao:"cítrico aquático minimalista", familia:"Cítrico", acorde:"Cítrico", genero:"Masculino", periodo:"Dia",
    ocasiao:"dia", intensidade:"suave", preco:309, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:309, disponivelDecant:true,
    notas:{ topo:"Bergamota · Limão", coracao:"Flor de Toranja", fundo:"Calone · Sândalo" },
    accent:"#1d6584", foto:"assets/p-rayhaan-azul.jpg", desc:"Limão e bergamota em uma construção limpa, aquática e amadeirada. Refrescante, direto e perfeito para calor intenso." },

  { nome:"Delilah Blanc", marca:"Maison Alhambra", inspiracao:"floral branco cremoso", familia:"Floral", acorde:"Cítrico", genero:"Feminino", periodo:"Versátil",
    ocasiao:"trabalho", intensidade:"equilibrado", disponivel:false, preco:269, tamanho:"100 ml · EDP", selo:"Novo",
    precoDecantBase:269, disponivelDecant:true,
    notas:{ topo:"Bergamota · Laranja · Pêssego", coracao:"Tuberosa · Jasmim · Néroli", fundo:"Baunilha · Almíscar Branco · Sândalo" },
    accent:"#d9d7d0", foto:"assets/p-delilah-blanc.webp", desc:"Floral branco limpo e cremoso, com cítricos suaves e fundo de baunilha, almíscar e sândalo. Elegante e confortável." },

  { nome:"Sabah Al Ward Sugar", marca:"Al Wataniah", inspiracao:"frutas vermelhas e baunilha", familia:"Gourmand", acorde:"Frutado", genero:"Feminino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", disponivel:true, preco:199, tamanho:"100 ml · EDP", selo:"Novo",
    precoDecantBase:199, disponivelDecant:true,
    notas:{ topo:"Morango · Framboesa · Mirtilo · Cassis · Cereja", coracao:"Jasmim · Violeta", fundo:"Almíscar · Pétalas de Rosa · Baunilha · Musgo de Carvalho · Âmbar · Cashmeran · Patchouli" },
    accent:"#d98e9e", foto:"assets/p-sabah-sugar.webp", desc:"Um floral gourmand jovem e feminino, com um coquetel suculento de frutas vermelhas, flores delicadas e fundo cremoso de baunilha e almíscar." },

  { nome:"Atheeri", marca:"Lattafa", inspiracao:"floral orvalhado e cremoso", familia:"Floral", acorde:"Floral", genero:"Feminino", periodo:"Dia",
    ocasiao:"trabalho", intensidade:"equilibrado", preco:430, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:430, disponivelDecant:true,
    notas:{ topo:"Flor de Maracujá · Gotas de Orvalho", coracao:"Orquídea · Jasmim", fundo:"Baunilha · Amberwood" },
    accent:"#c79635", foto:"assets/p-atheeri.webp", desc:"Floral etéreo e luminoso: flores úmidas pelo orvalho encontram orquídea, jasmim e uma base macia de baunilha e madeiras âmbar." },

  { nome:"Tharwah Gold", marca:"Lattafa Pride", inspiracao:"lavanda, flores brancas e baunilha", familia:"Floral", acorde:"Floral branco", genero:"Feminino", periodo:"Versátil",
    ocasiao:"especial", intensidade:"marcante", preco:419, tamanho:"100 ml · EDP", selo:"Novo", disponivel:true,
    precoDecantBase:419, disponivelDecant:true,
    notas:{ topo:"Lavanda · Bergamota", coracao:"Flor de Laranjeira · Jasmim", fundo:"Baunilha · Vetiver · Âmbar" },
    accent:"#d5a33e", foto:"assets/p-tharwah-gold.jpg", desc:"Doce floral sofisticado, com lavanda e bergamota sobre flores brancas e uma base quente de baunilha, âmbar e vetiver." },

  { nome:"B.A.D Femme", marca:"Maison Alhambra", inspiracao:"café, flores brancas e praliné", familia:"Gourmand", acorde:"Floral branco", genero:"Feminino", periodo:"Noite",
    ocasiao:"especial", intensidade:"potente", disponivel:false, preco:199, tamanho:"100 ml · EDP", selo:"Novo",
    precoDecantBase:199, disponivelDecant:true,
    notas:{ topo:"Bergamota · Amêndoa · Café · Limão", coracao:"Tuberosa · Flor de Laranjeira · Jasmim Sambac · Rosa Búlgara · Íris", fundo:"Fava Tonka · Baunilha · Almíscar · Cacau · Praliné · Sândalo · Cashmeran · Âmbar · Patchouli · Cedro · Canela" },
    accent:"#42321f", foto:"assets/p-bad-femme.webp", desc:"Gourmand floral intenso: café e amêndoa abrem caminho para flores brancas, praliné, cacau e baunilha. Sensual e marcante para a noite." },

  { nome:"Pink Eclipse", marca:"Maison Alhambra", inspiracao:"floral frutado ambarado", familia:"Floral", acorde:"Floral branco", genero:"Feminino", periodo:"Versátil",
    ocasiao:"trabalho", intensidade:"equilibrado", disponivel:false, preco:315, tamanho:"100 ml · EDP", selo:"Novo",
    precoDecantBase:315, disponivelDecant:true,
    notas:{ topo:"Pera · Bergamota · Tangerina", coracao:"Flor de Laranjeira · Jasmim · Néroli", fundo:"Baunilha · Almíscar · Âmbar · Benjoim" },
    accent:"#da8fa5", foto:"assets/p-pink-eclipse.webp", desc:"Feminino moderno e luminoso, com frutas cítricas, flores brancas e um fundo doce e confortável de baunilha, âmbar e benjoim." },

  { nome:"Hawas for Him", marca:"Rasasi", inspiracao:"aquático frutado e especiado", familia:"Cítrico", acorde:"Frutado", genero:"Masculino", periodo:"Versátil",
    ocasiao:"dia", intensidade:"marcante", disponivel:true, preco:230, tamanho:"100 ml · EDP", selo:"Novo",
    precoDecantBase:230, disponivelDecant:true,
    notas:{ topo:"Maçã · Bergamota · Limão · Canela", coracao:"Notas Aquáticas · Ameixa · Flor de Laranjeira · Cardamomo", fundo:"Ambargris · Almíscar · Madeira Flutuante · Patchouli" },
    accent:"#6f79a4", foto:"assets/p-hawas-for-him.webp", desc:"Ícone aquático masculino, combina cítricos, maçã e canela com ameixa, notas marinhas e madeiras. Fresco, potente e extremamente versátil." }
];

/* =====================================================================
   🔗  WHATSAPP — montador de links
   ===================================================================== */
function waLink(msg){
  return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg);
}

const WHATSAPP_ICON = `<svg class="ic-wa-balao" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.5 15.2L2 22l4.9-1.5A10 10 0 1012 2zm0 18a8 8 0 01-4.1-1.1l-.3-.2-2.9.9.9-2.8-.2-.3A8 8 0 1112 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.1-.5 0a6.5 6.5 0 01-1.9-1.2 7.3 7.3 0 01-1.3-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.4a.4.4 0 000-.4l-.8-1.9c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 00-.7.3 2.8 2.8 0 00-.9 2.1A5 5 0 009 12.5a11 11 0 004.2 3.7c.6.2 1 .4 1.4.5a3.3 3.3 0 001.5.1c.5-.1 1.4-.6 1.6-1.1s.2-1 .1-1.1z"/></svg>`;
function waAvisoEstoque(nome){
  return waLink(`Olá, Duna! Gostaria de saber sobre a disponibilidade do ${nome}, avise-me quando o produto voltar ao estoque !`);
}

/* ---- Preço: trata "Sob consulta" quando preco é null/0 ---- */
function temPreco(p){ return typeof p.preco === "number" && p.preco > 0; }
// rótulo para o card/quick-view (com <small>R$</small>)
function precoHTML(p){ return temPreco(p) ? `<small>R$</small> ${Number(p.preco).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})}` : `<span class="preco-consulta">Sob consulta</span>`; }
// texto puro para mensagens do WhatsApp
function precoTxt(p){ return temPreco(p) ? moeda(p.preco) : "valor a combinar"; }
function moeda(valor){
  return Number(valor).toLocaleString("pt-BR", { style:"currency", currency:"BRL" });
}
const precoCartao = valorPix => DunaShop.cardPrice(valorPix); // regra em shop-core.js
function precoComPagamentoHTML(valorPix, disponivel=true, attrs="", produto=null){
  if(!(typeof valorPix === "number" && valorPix > 0)) return `<span class="preco-consulta">Sob consulta</span>`;
  if(!disponivel) return `<span class="card-price card-price-soldout"><s>${moeda(precoCartao(valorPix))}</s></span>`;
  // Preço único: o valor exibido vale em até 3x sem juros; no Pix entra 5% off.
  const preco = precoCartao(valorPix);
  return `<div class="card-payment" ${attrs}>${DunaShop.promotionHTML(produto)}
    <span class="card-card-price">${moeda(preco)}</span>
    <span class="card-installment">${DunaShop.INSTALLMENTS}x de ${moeda(DunaShop.installment(preco))} sem juros</span>
    <span class="card-pix-badge">${DunaShop.PIX_DISCOUNT_PCT}% OFF no Pix</span>
  </div>`;
}
// nome com marca, para mensagens
function nomeCompleto(p){ return p.marca ? `${p.marca} ${p.nome}` : p.nome; }
// estoque: todo produto é considerado disponível, salvo quando tiver disponivel:false
function estaDisponivel(p){ return !!p && p.disponivel !== false; }

/* ícones SVG por categoria olfativa (line-art dourado, sem emoji) */
const IC = {
  citrus:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6 6 18"/></svg>`,
  fruta:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 8.5C10.6 6.7 7.8 6.8 6.6 8.7 5 11.3 6 17 9 19c1 .7 2 .3 3-.2 1 .5 2 .9 3 .2 3-2 4-7.7 2.4-10.3-1.2-1.9-4-2-5.4-.2z"/><path d="M12 8.5V5.5c0-1 .8-2 2-2"/></svg>`,
  flor:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="7.6" r="3"/><circle cx="12" cy="16.4" r="3"/><circle cx="7.6" cy="12" r="3"/><circle cx="16.4" cy="12" r="3"/></svg>`,
  erva:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M5 19C5 11 11 6 19 6c0 8-6 13-14 13z"/><path d="M5 19c3.5-4.5 7-7 11-8.5"/></svg>`,
  spice:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M12 3v18M5 6l14 12M19 6 5 18"/></svg>`,
  wood:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.6"/></svg>`,
  doce:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><ellipse cx="12" cy="12" rx="8.5" ry="5.5"/><path d="M4.5 10.5c3.5 1.8 11.5 1.8 15 3.5"/></svg>`,
  ambar:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3.5c3.8 4.8 5.8 7.8 5.8 10.5a5.8 5.8 0 01-11.6 0c0-2.7 2-5.7 5.8-10.5z"/></svg>`,
  aqua:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></svg>`
};
function notaIcone(nota){
  const N = normaliza(nota), has = (...ks)=>ks.some(k=>N.includes(k));
  if(has("aquat","marinh","salin"))                                                              return IC.aqua;
  if(has("pimenta","cardamomo","gengibre","canela","noz","acafrao","anis","especiar","cravo","elemi")) return IC.spice;
  if(has("rosa","jasmim","peonia","lirio","iris","tuberosa","violeta","flor","laranjeira","magnolia","neroli","gardenia","geranio")) return IC.flor;
  if(has("lavanda","salvia","hortela","menta","alecrim","manjericao"))                            return IC.erva;
  if(has("limao","bergamota","toranja","tangerina","lima","citr"))                                return IC.citrus;
  if(has("abacaxi","maca","pera","lichia","manga","ruibarbo","cassis","fruta","pessego","framboesa","groselha")) return IC.fruta;
  if(has("cedro","sandalo","madeira","amadeirad","patchouli","vetiver","betula","cipreste","oud","musgo")) return IC.wood;
  if(has("baunilha","caramelo","praline","mel","cacau","acucar","tonka","cumarina","uisque","creme","cafe","tiramisu","chocolate")) return IC.doce;
  return IC.ambar; // âmbar, ambroxan, ambargris, labdano, benjoim, almíscar, cashmeran, couro, incenso…
}

/* pirâmide olfativa visual: 3 faixas (topo→coração→fundo) com notas em chips + ícone */
function chipsNotas(str){
  return (str||"").split("·").map(n=>n.trim()).filter(Boolean)
    .map(n=>`<span class="note-chip">${notaIcone(n)}<span>${n}</span></span>`).join("");
}
function piramideHTML(p){
  const tier = (cls,label,notas)=>notas ? `
    <div class="pyr-tier ${cls}">
      <span class="pyr-label">${label}</span>
      <span class="pyr-notes">${chipsNotas(notas)}</span>
    </div>` : "";
  return tier("pyr-top","Topo", p.notas.topo)
       + tier("pyr-heart","Coração", p.notas.coracao)
       + tier("pyr-base","Fundo", p.notas.fundo);
}

function waProduto(p){
  return waLink(`Olá, Duna! Tenho interesse no ${nomeCompleto(p)} (${p.tamanho}) — ${temPreco(p) ? moeda(precoCartao(p.preco))+` (em até ${DunaShop.INSTALLMENTS}x sem juros ou ${DunaShop.PIX_DISCOUNT_PCT}% OFF no Pix)` : "valor a combinar"}. Ainda está disponível?`);
}
// liga os botões fixos de WhatsApp (só os que existirem na página)
["waNav","waHero","waBottom","waFloat","waFoot1","waFoot2","waMobile"].forEach(id=>{
  const el = document.getElementById(id);
  if(el) el.href = waLink(CONFIG.msgGeral);
});
const waSpecial = document.getElementById("waSpecial");
if(waSpecial) waSpecial.href = waLink("Olá, Duna! Quero cotar uma encomenda especial. O perfume/marca que procuro é: ");

/* =====================================================================
   🧴  FRASCO — foto do produto ou SVG line-art dourado
   ===================================================================== */
function frascoVisual(p){
  return p.foto
    ? `<img src="${p.foto}" alt="${p.tipo === "skincare" ? "Skincare" : "Perfume"} ${p.nome}" loading="lazy" decoding="async" />`
    : bottleSVG(p.accent);
}
function bottleSVG(accent){
  return `<svg viewBox="0 0 120 200" aria-hidden="true">
    <defs>
      <linearGradient id="g${accent.replace('#','')}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${accent}" stop-opacity=".30"/>
        <stop offset="1" stop-color="${accent}" stop-opacity=".06"/>
      </linearGradient>
    </defs>
    <path d="M34 70 h52 a6 6 0 0 1 6 6 v96 a18 18 0 0 1 -18 18 h-34 a18 18 0 0 1 -18 -18 v-96 a6 6 0 0 1 6 -6 z" fill="url(#g${accent.replace('#','')})"/>
    <g fill="none" stroke="#B08A3C" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
      <path d="M34 70 h52 a6 6 0 0 1 6 6 v96 a18 18 0 0 1 -18 18 h-34 a18 18 0 0 1 -18 -18 v-96 a6 6 0 0 1 6 -6 z"/>
      <path d="M48 70 v-14 h24 v14"/>
      <rect x="50" y="40" width="20" height="16" rx="2"/>
      <path d="M54 40 v-8 h12 v8"/>
    </g>
    <path d="M44 86 q-4 30 0 80" stroke="#CDAB63" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/>
    <circle cx="60" cy="132" r="15" fill="none" stroke="#CDAB63" stroke-width="1.5" opacity=".8"/>
    <path d="M60 124 c3 3 3 6 0 8 c-3-2-3-5 0-8z" fill="#B08A3C" opacity=".8"/>
  </svg>`;
}

/* =====================================================================
   ✨  SCROLL REVEAL  (definido cedo: usado pelo renderGrid)
   ===================================================================== */
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){ en.target.classList.add("in"); revealObserver.unobserve(en.target); }
  });
}, { threshold:.12, rootMargin:"0px 0px -8% 0px" });
function observeReveal(el){
  if(compactMobile && document.body.classList.contains("catalog-page") && el.classList.contains("card")) el.classList.add("in");
  else revealObserver.observe(el);
}
function initReveal(){ document.querySelectorAll(".reveal").forEach(observeReveal); }

/* =====================================================================
   🗂️  RENDER DA COLEÇÃO + FILTROS
   (funciona na home como PRÉVIA [data-limit] e na página catálogo)
   ===================================================================== */
const grid = document.getElementById("grid");
const filtersWrap = document.getElementById("filters");
const countEl = document.getElementById("catCount"); // contador opcional (página catálogo)
const resultCountEl = document.getElementById("catResultCount");
const paginationEl = document.getElementById("catalogPagination");
const filterToggle = document.getElementById("catFilterToggle");
const filterBadge = document.getElementById("catFilterBadge");
const clearFiltersBtn = document.getElementById("catClearFilters");

/* =====================================================================
   🕌  COLEÇÕES  —  Toda a Coleção · Marcas Árabes · Nicho · Designer
   ===================================================================== */
const COLECOES = {
  todos:    { label:"Toda a Coleção", kicker:"A curadoria completa" },
  arabes:   { label:"Perfumes Árabes",  kicker:"Lattafa · Armaf · Alhambra…" },
  nicho:    { label:"Nicho",          kicker:"Casas autorais e raras" },
  designer: { label:"Designer",       kicker:"As grifes que você ama" }
};
const colecaoDe = p => p.colecao || "arabes";
const contaColecao = key => key==="todos" ? PERFUMES.length : PERFUMES.filter(p=>colecaoDe(p)===key).length;

// preenche contadores nos cards da home ([data-count="arabes"] etc.)
document.querySelectorAll("[data-count]").forEach(el=>{
  const n = contaColecao(el.dataset.count);
  el.textContent = n > 0 ? `${n} ${n===1?"perfume":"perfumes"}` : "Sob encomenda";
});

/* =====================================================================
   ✨  NOVIDADES DA SEMANA (home) — alimentada pelo selo "Novo"/"Novidade"
   ===================================================================== */
const novGrid = document.getElementById("novGrid");
if(novGrid){
  const novos = PERFUMES
    .filter(p => estaDisponivel(p) && (p.selo==="Novo" || p.selo==="Novidade"))
    .slice(0, 4);
  if(novos.length){
    novGrid.innerHTML = novos.map(p=>`
      <div class="nov-card reveal">
        <span class="nov-tag">Novo</span>
        <button type="button" class="nov-open" data-qv="${p.nome}" aria-label="Ver detalhes de ${p.nome}">
          <span class="nov-thumb">${frascoVisual(p)}</span>
          ${p.marca ? `<span class="nov-brand">${p.marca}</span>` : ""}
          <span class="nov-name">${p.nome}</span>
          ${precoComPagamentoHTML(p.preco,estaDisponivel(p),"",p)}
        </button>
        ${estaDisponivel(p) ? `<button type="button" class="card-plus nov-plus" data-add="${p.nome}" aria-label="Adicionar ${DunaShop.escape(p.nome)} ao pedido"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg></button>` : ""}
      </div>`).join("");
    novGrid.querySelectorAll(".reveal").forEach(el=>observeReveal(el));
    novGrid.addEventListener("click", e=>{
      const add = e.target.closest("[data-add]");
      if(add){ addToCart(add.dataset.add); marcarAdicionado(add); return; }
      const b = e.target.closest("[data-qv]");
      if(b && typeof openQuickView === "function") openQuickView(b.dataset.qv);
    });
  } else {
    const sec = document.getElementById("novidades");
    if(sec) sec.hidden = true;
  }
}

const ofertasGrid = document.getElementById("ofertasGrid");
if(ofertasGrid){
  const ofertas = PERFUMES.filter(p=>DunaShop.promotion(p));
  document.getElementById("ofertas").hidden = !ofertas.length;
  ofertasGrid.innerHTML = ofertas.map(p=>`<div class="nov-card offer-card">
    <a class="nov-open" href="${DunaShop.productURL(p)}">
      <span class="nov-thumb">${frascoVisual(p)}</span>
      <span class="nov-brand">${p.marca}</span><span class="nov-name">${p.nome}</span>
      ${precoComPagamentoHTML(p.preco,true,"",p)}<span class="offer-link">Ver oferta →</span></a>
    ${estaDisponivel(p) ? `<button type="button" class="card-plus nov-plus" data-add="${p.nome}" aria-label="Adicionar ${DunaShop.escape(p.nome)} ao pedido"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg></button>` : ""}
  </div>`).join("");
  ofertasGrid.addEventListener("click", e=>{
    const add = e.target.closest("[data-add]");
    if(add){ e.preventDefault(); addToCart(add.dataset.add); marcarAdicionado(add); }
  });
}

/* barra de anúncio: some suavemente quando a página rola */
if(document.querySelector(".announce")){
  const onScrollAnnounce = ()=> document.body.classList.toggle("past-top", window.scrollY > 24);
  window.addEventListener("scroll", onScrollAnnounce, { passive:true });
  onScrollAnnounce();
}

// O catálogo exibe o primeiro acorde principal conferido. A família ampla
// continua separada para sustentar o quiz e as recomendações relacionadas.
const perfilOlfativo = p => p.acorde || p.familia;
const perfisUnicos = Array.from(new Set(PERFUMES.map(perfilOlfativo)));
const GRUPOS = [
  { key:"estoque", label:"Disponibilidade", opts:["Todos","Disponível agora"] },
  { key:"genero",  label:"Gênero",          opts:["Todos","Masculino","Feminino","Unissex"] },
  { key:"periodo", label:"Ocasião",         opts:["Todas","Dia","Noite","Versátil"] }
];
const sel = { estoque:"Todos", genero:"Todos", periodo:"Todas", perfil:"Todos" };
/* Famílias olfativas (29/11/2026): barra visível no catálogo, em dois níveis.
   Nível 1 = campo "familia" do produto; nível 2 = "acorde" (só os que existem nos dados). */
const FAMILIAS = [
  { key:"Floral",     label:"Floral",               dica:"rosa, jasmim, frutas" },
  { key:"Gourmand",   label:"Doce · Gourmand",      dica:"baunilha, caramelo, café" },
  { key:"Amadeirado", label:"Amadeirado",           dica:"madeiras, âmbar, oud" },
  { key:"Cítrico",    label:"Fresco · Cítrico",     dica:"cítricos, marinho, verde" },
  { key:"Oriental",   label:"Oriental · Especiado", dica:"especiarias, tabaco" }
];
let familiaAtiva = null, acordeAtivo = null;
{
  const q = new URLSearchParams(location.search);
  const f = q.get("familia");
  if(f && FAMILIAS.some(x=>x.key===f)){ familiaAtiva = f; acordeAtivo = q.get("acorde") || null; }
}
let busca = "";          // texto da busca (normalizado)
let ordem = "padrao";    // ordenação atual
const ITENS_POR_PAGINA = 32;
let budgetMax = DunaShop.budget(new URLSearchParams(location.search).get("ate"));
let budgetPayment = "preco"; // orçamento compara com o preço exibido (antes havia Pix/cartão)
let shippingCEP = "";
// Frete escolhido no carrinho (cotação do Melhor Envio pelo /api/frete). Vazio = frete a confirmar.
let freteEscolhido = null;
let paginaAtual = Math.max(1, Number(new URLSearchParams(location.search).get("pagina")) || 1);

// seleção ativa do catálogo: coleção (todos|arabes|nicho|designer), marca ou body spray
let colecaoAtiva = document.getElementById("colNav") ? "arabes" : "todos";
let marcaAtiva = null;        // ex.: "Lattafa" (inclui "Lattafa Pride")
let tipoAtivo = null;         // "bodyspray"
{
  const q = new URLSearchParams(location.search);
  const c = q.get("colecao");
  if(c && COLECOES[c]) colecaoAtiva = c;
  if(q.get("tipo") || q.get("marca") || q.get("busca")) colecaoAtiva = "todos";
  if(q.get("marca")) marcaAtiva = q.get("marca");
  if(["bodyspray","decants"].includes(q.get("tipo"))) tipoAtivo = q.get("tipo");
}

const ehBodySpray = p => /body spray/i.test(p.nome);
const marcaBase = p => (p.marca||"").replace(/\s*Pride$/i,"").trim();   // Lattafa Pride conta como Lattafa

/* =====================================================================
   🧪  DECANTS — gerados automaticamente a partir do catálogo
   O preço sai do preço por ml do frasco (precoDecantBase ÷ ml do frasco),
   com multiplicador maior nos tamanhos menores. O vidrinho custa R$ 8.
   ===================================================================== */
const DECANT_FRASCO = DunaShop.BOTTLE_PRICE; // regra em shop-core.js
// Régua de decants (meio-termo, 24/11/2026): preço por ml do frasco × multiplicador do tamanho, mais o vidrinho.
// No 10 ml o multiplicador é 1,6 até R$ 3,50 por ml do frasco e cai aos poucos até 1,3 a partir de R$ 6 por ml.
// O 5 ml usa 1,2 vez e o 3 ml usa 1,4 vez esse multiplicador: quanto menor o decant, mais caro o ml.
const DECANT_VOLUMES = [
  { ml:3,  pesoTamanho:1.4 },
  { ml:5,  pesoTamanho:1.2 },
  { ml:10, pesoTamanho:1 }
];
// Tamanho que já vem marcado no card, na janela rápida e na página do decant (16/12/2026: 5 ml).
// É também o preço usado em ordenação, filtros, quiz e no feed do Google.
const DECANT_ML_PADRAO = 5;
const podeDecant = p => p.disponivelDecant === true && p.precoDecantBase > 0 && !ehBodySpray(p);
const mlDoFrasco = p => { const m = String(p.tamanho || "").match(/(\d+(?:[.,]\d+)?)\s*ml/i); return m ? Number(m[1].replace(",", ".")) : 100; };
const multiplicador10ml = precoMl => precoMl <= 3.5 ? 1.6 : (precoMl >= 6 ? 1.3 : 1.6 - .12 * (precoMl - 3.5));
const dinheiroDecimal = valor => valor.toLocaleString("pt-BR", { minimumFractionDigits:2, maximumFractionDigits:2 });

function opcaoDecant(perfume, volume){
  const cfg = DECANT_VOLUMES.find(v=>v.ml===Number(volume)) || DECANT_VOLUMES[0];
  const precoMlFrasco = perfume.precoDecantBase / mlDoFrasco(perfume);
  const liquido = Math.round(precoMlFrasco * multiplicador10ml(precoMlFrasco) * cfg.pesoTamanho * cfg.ml);
  const anterior = liquido + DECANT_FRASCO;
  const promocional = perfume.descontoDecant ? Math.round(anterior * (1-perfume.descontoDecant)) : anterior;
  return {
    precoAnterior:perfume.descontoDecant ? anterior : null,
    precoPromocional:perfume.descontoDecant ? promocional : null,
    ml:cfg.ml,
    precoLiquido:promocional-DECANT_FRASCO,
    precoMl:(promocional-DECANT_FRASCO)/cfg.ml,
    preco:promocional
  };
}

const DECANTS = PERFUMES.filter(podeDecant).map(p => {
  const opcoes = DECANT_VOLUMES.map(v=>opcaoDecant(p,v.ml));
  const padrao = opcoes.find(o=>o.ml===DECANT_ML_PADRAO) || opcoes[0];
  return {
    ...p,
    disponivel:true,
    nome:`${p.nome} · Decant`,
    base:p.nome,
    preco:padrao.preco,
    precoAnterior:padrao.precoAnterior, precoPromocional:padrao.precoPromocional,
    mlPadrao:padrao.ml,
    tamanho:"Escolha 3, 5 ou 10 ml",
    selo:"Decant",
    decant:true,
    opcoes,
    desc:`Decant do ${p.marca ? p.marca + " " : ""}${p.nome} — a mesma fragrância original, fracionada em um vidrinho de decant (borrifador) de 3, 5 ou 10 ml. O vidrinho já está incluído no preço. Não acompanha o frasco original do perfume.`
  };
});

const DECANT_VARIANTS = DECANTS.flatMap(d=>d.opcoes.map(opcao=>({
  ...d,
  nome:`${d.base} · Decant ${opcao.ml}ml`,
  tamanho:`${opcao.ml} ml`,
  preco:opcao.preco,
  precoAnterior:opcao.precoAnterior, precoPromocional:opcao.precoPromocional,
  precoLiquido:opcao.precoLiquido,
  precoMl:opcao.precoMl,
  decantMl:opcao.ml,
  opcoes:undefined
})));
const decantPorBaseEVolume = new Map(DECANT_VARIANTS.map(p=>[`${p.base}|${p.decantMl}`,p]));

const colNav = document.getElementById("colNav");
const colBrandSelect = document.getElementById("colBrandSelect");

function syncColNav(){
  if(!colNav) return;
  colNav.querySelectorAll(".col-tab").forEach(t=>{
    const on = t.dataset.tipo
      ? t.dataset.tipo===tipoAtivo
      : (!marcaAtiva && !tipoAtivo && t.dataset.col===colecaoAtiva);
    t.classList.toggle("active", on);
    t.setAttribute("aria-pressed", String(on));
  });
  if(colBrandSelect){
    colBrandSelect.value = marcaAtiva
      ? `marca:${marcaAtiva}`
      : (tipoAtivo==="bodyspray" ? "tipo:bodyspray" : "");
  }
  const oferta = document.getElementById("decantOffer");
  if(oferta) oferta.hidden = tipoAtivo!=="decants";
}
function pushColURL(){
  const url = new URL(location.href);
  url.searchParams.delete("colecao"); url.searchParams.delete("marca"); url.searchParams.delete("tipo"); url.searchParams.delete("pagina");
  if(colecaoAtiva!=="todos") url.searchParams.set("colecao", colecaoAtiva);
  if(marcaAtiva) url.searchParams.set("marca", marcaAtiva);
  if(tipoAtivo) url.searchParams.set("tipo", tipoAtivo);
  history.replaceState(null, "", url);
}
function setColecao(key, push=true){
  colecaoAtiva = COLECOES[key] ? key : "todos";
  marcaAtiva = null; tipoAtivo = null; paginaAtual = 1;
  if(push) pushColURL();
  syncColNav(); renderGrid();
}
function setMarca(m, push=true){
  colecaoAtiva = "todos";
  // Marca pode refinar a lista de decants sem trocar de coleção.
  // Body spray continua sendo um tipo exclusivo do catálogo principal.
  if(tipoAtivo!=="decants") tipoAtivo = null;
  paginaAtual = 1;
  marcaAtiva = m ? ((marcaAtiva===m) ? null : m) : null;   // clicar de novo desmarca
  if(push) pushColURL();
  syncColNav(); renderGrid();
}
function setTipo(t, push=true){
  colecaoAtiva = "todos"; marcaAtiva = null;
  paginaAtual = 1;
  tipoAtivo = (tipoAtivo===t) ? null : t;
  if(push) pushColURL();
  syncColNav(); renderGrid();
}

if(colNav){
  const nEl = colNav.querySelector('[data-tab-count="arabes"]');
  if(nEl){ const n = contaColecao("arabes"); nEl.textContent = `${n} ${n===1?"fragrância":"fragrâncias"}`; }
  const dEl = colNav.querySelector('[data-tab-count="decants"]');
  if(dEl){ const n = DECANTS.length; dEl.textContent = `${n} ${n===1?"fragrância":"fragrâncias"} · 3, 5 ou 10 ml`; }

  // seletor de marca gerado a partir do catálogo (novas marcas aparecem sozinhas)
  if(colBrandSelect){
    const marcas = Array.from(new Set(PERFUMES.filter(p=>!ehBodySpray(p)).map(marcaBase))).filter(Boolean).sort((a,b)=>a.localeCompare(b,"pt"));
    marcas.forEach(m=>{
      const option = document.createElement("option");
      option.value = `marca:${m}`;
      option.textContent = m;
      colBrandSelect.appendChild(option);
    });
    const bodySpray = document.createElement("option");
    bodySpray.value = "tipo:bodyspray";
    bodySpray.textContent = "Body Spray";
    colBrandSelect.appendChild(bodySpray);
    colBrandSelect.addEventListener("change", ()=>{
      const valor = colBrandSelect.value;
      if(valor.startsWith("marca:")) setMarca(valor.slice(6));
      else if(valor==="tipo:bodyspray") setTipo("bodyspray");
      else if(tipoAtivo==="decants") setMarca(null);
      else setColecao("todos");
    });
  }

  colNav.addEventListener("click", e=>{
    const tab = e.target.closest(".col-tab");
    if(tab){ tab.dataset.tipo ? setTipo(tab.dataset.tipo) : setColecao(tab.dataset.col); return; }
  });
  syncColNav();
}

// normaliza p/ busca sem acento e sem caixa
function normaliza(s){ return (s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""); }
function slugProduto(produtoOuNome){
  const texto = typeof produtoOuNome === "string" ? produtoOuNome : nomeCompleto(produtoOuNome);
  return normaliza(texto).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
}
function atualizarProdutoNaURL(produto){
  const url = new URL(location.href);
  url.searchParams.set("produto", slugProduto(produto));
  history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
}
function limparProdutoDaURL(){
  const url = new URL(location.href);
  if(!url.searchParams.has("produto")) return;
  url.searchParams.delete("produto");
  history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
}
/* Busca (29/11/2026): sem acento, com sinônimos ("doce" acha gourmand/baunilha),
   tolerância a um erro de digitação ("bauniha", "lataffa") e resultado mais relevante primeiro. */
const BUSCA_SINONIMOS = {
  doce:["gourmand","doce","caramelo","pralin"], adocicado:["gourmand","doce","caramelo"],
  gourmand:["gourmand","baunilha","caramelo","cafe","chocolate"],
  fresco:["citric","aquatic","marinh","verde","fresc"], refrescante:["citric","aquatic","marinh","verde","fresc"],
  citrico:["citric","bergamota","limao","mandarina","toranja"], aquatico:["aquatic","marinh"],
  amadeirado:["amadeirad","madeira","cedro","sandalo","vetiver","oud"], madeira:["amadeirad","madeira","cedro","sandalo"],
  floral:["floral","flor","rosa","jasmim"], flor:["floral","flor","rosa","jasmim"], florais:["floral","flor"],
  especiado:["especiad","canela","acafrao","pimenta","cardamomo"], oriental:["oriental","especiad","ambar","incenso"],
  frutado:["frutad","fruta","maca","pera","lichia","abacaxi"], fruta:["frutad","fruta","maca","pera","lichia","abacaxi"],
  arabe:["arabe"], arabes:["arabe"], cafe:["cafe","qahwa"], ambar:["ambar"], couro:["couro"],
  masculino:["masculino","unissex"], feminino:["feminino","unissex"], homem:["masculino"], mulher:["feminino"]
};
const BUSCA_IGNORAR = new Set(["de","da","do","das","dos","e","com","para","pra","o","a","um","uma","perfume","perfumes"]);
const _textoBusca = new WeakMap();
function textoBusca(p){
  if(!_textoBusca.has(p)){
    const t = normaliza([nomeCompleto(p), p.base, perfilOlfativo(p), p.familia, p.acorde, p.inspiracao, p.genero, p.periodo,
      colecaoDe(p)==="arabes" ? "arabe" : colecaoDe(p), p.decant ? "decant" : "", p.notas?.topo, p.notas?.coracao, p.notas?.fundo].join(" "));
    _textoBusca.set(p, { alvo:t, palavras:t.split(/[^a-z0-9]+/).filter(w=>w.length>=3) });
  }
  return _textoBusca.get(p);
}
// distância de edição com troca de letras vizinhas (lataffa ↔ lattafa = 1)
function distancia(a,b,max){
  if(Math.abs(a.length-b.length)>max) return max+1;
  const d = Array.from({length:a.length+1},(_,i)=>{ const r=new Array(b.length+1).fill(0); r[0]=i; return r; });
  for(let j=0;j<=b.length;j++) d[0][j]=j;
  for(let i=1;i<=a.length;i++){
    let menor=Infinity;
    for(let j=1;j<=b.length;j++){
      const c = a[i-1]===b[j-1] ? 0 : 1;
      d[i][j] = Math.min(d[i-1][j]+1, d[i][j-1]+1, d[i-1][j-1]+c);
      if(i>1 && j>1 && a[i-1]===b[j-2] && a[i-2]===b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2]+1);
      menor = Math.min(menor, d[i][j]);
    }
    if(menor>max) return max+1;
  }
  return d[a.length][b.length];
}
const termosBusca = termo => normaliza(termo).split(/\s+/).filter(t=>t && !BUSCA_IGNORAR.has(t));
function pontuacaoTermo(p, termo){
  const termos = termosBusca(termo);
  if(!termos.length) return 1;
  const {alvo, palavras} = textoBusca(p);
  let score = 0;
  for(const t of termos){
    const raiz = t.length>4 ? t.replace(/s$/,"") : t;
    const sinonimos = BUSCA_SINONIMOS[t] || BUSCA_SINONIMOS[raiz];
    if(alvo.includes(raiz)){ score += 3; continue; }
    if(sinonimos){
      const hits = sinonimos.filter(a=>a.includes(" ") ? alvo.includes(a) : palavras.some(w=>w.startsWith(a))).length;
      if(hits){ score += 1 + Math.min(hits,3)*.5; continue; }
    }
    const tol = raiz.length>=7 ? 2 : (raiz.length>=5 ? 1 : 0);
    if(tol && palavras.some(w=>distancia(w.slice(0,raiz.length+tol),raiz,tol)<=tol)){ score += 1; continue; }
    return 0;
  }
  const nome = normaliza(nomeCompleto(p));
  if(nome.includes(termos.join(" "))) score += 6;
  else if(termos.every(t=>nome.includes(t))) score += 3;
  return score;
}
function pontuacaoBusca(p){ return busca ? pontuacaoTermo(p, busca) : 1; }
function passaBusca(p){ return !busca || pontuacaoBusca(p)>0; }
function ordenar(list){
  const arr = list.slice();
  arr.sort((a,b)=>{
    // Produtos disponíveis sempre aparecem antes dos esgotados.
    const estoque = Number(estaDisponivel(b)) - Number(estaDisponivel(a));
    if(estoque) return estoque;
    if(ordem==="padrao")          return (busca ? pontuacaoBusca(b)-pontuacaoBusca(a) : 0) || Number(b.selo==="Novo") - Number(a.selo==="Novo");
    if(ordem==="preco-asc")       return (temPreco(a)?a.preco:Infinity) - (temPreco(b)?b.preco:Infinity);
    if(ordem==="preco-desc")      return (temPreco(b)?b.preco:-Infinity) - (temPreco(a)?a.preco:-Infinity);
    if(ordem==="nome")            return nomeCompleto(a).localeCompare(nomeCompleto(b), "pt");
    return 0;
  });
  return arr;
}

if(filtersWrap){
  filtersWrap.innerHTML = `
    <div class="filter-mobile-head">
      <div><span>Refine sua busca</span><strong>Filtros</strong></div>
      <button type="button" class="filter-mobile-close" aria-label="Fechar filtros">&times;</button>
    </div>
    ${GRUPOS.map(g=>`
    <div class="filter-group ${g.secondary?'filter-secondary':''}" data-group="${g.key}">
      <span class="filter-label">${g.label}</span>
      ${g.opts.map((o,i)=>`<button class="chip ${i===0?'active':''}" data-val="${o}">${o}</button>`).join("")}
    </div>`).join("")}
    <div class="filter-mobile-foot">
      <button type="button" class="filter-apply">Ver <span class="filter-apply-count">0</span> <span class="filter-apply-noun">perfumes</span></button>
    </div>`;

  filtersWrap.addEventListener("click", e=>{
    const btn = e.target.closest(".chip");
    if(!btn) return;
    const grupo = btn.closest(".filter-group").dataset.group;
    sel[grupo] = btn.dataset.val;
    paginaAtual = 1;
    btn.closest(".filter-group").querySelectorAll(".chip").forEach(c=>c.classList.toggle("active", c===btn));
    renderGrid();
  });
}

function setFilterPanel(open){
  if(!filtersWrap || !filterToggle) return;
  filtersWrap.classList.toggle("is-open", open);
  filterToggle.setAttribute("aria-expanded", String(open));
}

if(filterToggle){
  filterToggle.addEventListener("click", ()=>setFilterPanel(!filtersWrap.classList.contains("is-open")));
}
if(filtersWrap){
  filtersWrap.querySelector(".filter-mobile-close")?.addEventListener("click", ()=>setFilterPanel(false));
  filtersWrap.querySelector(".filter-apply")?.addEventListener("click", ()=>setFilterPanel(false));
}
document.addEventListener("keydown", e=>{
  if(e.key === "Escape" && filtersWrap?.classList.contains("is-open")) setFilterPanel(false);
});

function seletorDecantHTML(p, contexto="card"){
  if(!p.decant || !Array.isArray(p.opcoes)) return "";
  return `<div class="decant-picker decant-picker-${contexto}" data-decant-picker>
    <span class="decant-picker-label">Escolha o volume</span>
    <div class="decant-volumes" role="group" aria-label="Volume do decant">
      ${p.opcoes.map(opcao=>`<button type="button" class="decant-volume ${opcao.ml===p.mlPadrao?"active":""}" data-decant-volume="${opcao.ml}" aria-pressed="${opcao.ml===p.mlPadrao}">${opcao.ml}<small>ml</small></button>`).join("")}
    </div>
  </div>`;
}

function cardHTML(p,i){
  const disponivel = estaDisponivel(p);
  const opcaoDecantPadrao = p.decant && p.opcoes ? (p.opcoes.find(o=>o.ml===p.mlPadrao) || p.opcoes[0]) : null;
  return `
  <article class="card reveal ${p.decant?"is-decant":""} ${disponivel ? "" : "is-unavailable"}" data-d="${(i%4)+1}" data-nome="${p.nome}">
    <div class="card-glare"></div>
    <div class="card-corner"><span></span><span></span><span></span><span></span></div>
    <div class="card-top">
      <span class="card-pill pill-solid">${p.genero}</span>
      <span class="card-pill pill-line">${disponivel ? perfilOlfativo(p) : "Esgotado"}</span>
    </div>
    <div class="bottle-stage">
      <div class="discovery-actions card-fav"><button type="button" class="fav-icon" data-favorite="${DunaShop.escape(p.nome)}" aria-pressed="false" aria-label="Salvar ${DunaShop.escape(p.nome)} nos favoritos"></button></div>
      <div class="bottle">${frascoVisual(p)}</div>
      ${disponivel ? `<button type="button" class="card-plus" ${p.decant?`data-add-decant="${p.base}" data-volume="${opcaoDecantPadrao.ml}"`:`data-add="${p.nome}"`} aria-label="Adicionar ${DunaShop.escape(p.decant?p.base+" (decant)":p.nome)} ao pedido"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg></button><div class="card-qty card-qty-foto" data-card-qty hidden><button type="button" data-card-dec aria-label="Tirar um do pedido">−</button><span data-card-n aria-live="polite">1</span><button type="button" data-card-inc aria-label="Mais um no pedido">+</button></div><span class="card-added-tag" aria-hidden="true">✓ Adicionado</span>` : ""}
      ${p.decant?`<div class="decant-vial-detail" aria-hidden="true">
        <svg class="decant-vial-arrow" viewBox="0 0 42 30" fill="none">
          <path d="M3 5c13 1 22 7 29 19"/>
          <path d="m25 21 8 4 1-9"/>
        </svg>
        <img class="decant-vial-mark" src="assets/ui/frasco-decant-fechado.png" alt="">
      </div>`:""}
    </div>
    ${p.marca ? `<p class="card-brand">${p.marca}</p>` : ""}
    <h3 class="card-name"><a href="${DunaShop.productURL(p)}">${p.decant?p.base:p.nome}</a></h3>
    <p class="card-fam">${p.decant?"O perfume original, em decant":p.inspiracao}</p>
    <button type="button" class="card-hint" data-quick="${p.nome}">Ver detalhes</button>
    ${seletorDecantHTML(p)}
    <div class="card-foot">
      <div class="card-meta">
        <span class="card-size" ${p.decant?"data-decant-unit":""}>${p.decant?`R$ ${dinheiroDecimal(opcaoDecantPadrao.precoMl)} por ml`:p.tamanho}</span>
        ${precoComPagamentoHTML(p.decant?opcaoDecantPadrao.preco:p.preco, disponivel, p.decant?'data-decant-total=""':"", p)}
      </div>
      ${disponivel ? `<button class="card-wa" ${p.decant?`data-add-decant="${p.base}" data-volume="${opcaoDecantPadrao.ml}"`:`data-add="${p.nome}"`}>
        <svg class="ic-add" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>
        <span class="lbl">Adicionar</span>
      </button><div class="card-qty card-qty-foot" data-card-qty hidden><button type="button" data-card-dec aria-label="Tirar um do pedido">−</button><span data-card-n aria-live="polite">1</span><button type="button" data-card-inc aria-label="Mais um no pedido">+</button></div>` : `<a class="card-wa card-notify" href="${waAvisoEstoque(nomeCompleto(p))}" target="_blank" rel="noopener">
        ${WHATSAPP_ICON}<span class="lbl"><span class="label-wide">Avise-me quando voltar</span><span class="label-compact">Avise-me</span></span>
      </a>`}
    </div>
  </article>`;
}

// Home: "Mais procurados" (lista do Josué) e, sem lista, "Destaques" (Novos em estoque)
function listaDestaque(list){
  const chave = p => [normaliza(p.nome), normaliza(nomeCompleto(p))];
  const escolhidos = MAIS_PROCURADOS.map(n=>normaliza(n))
    .map(n=>list.find(p=>estaDisponivel(p) && chave(p).includes(n))).filter(Boolean);
  const titulo = document.getElementById("destaqueTitulo");
  if(titulo) titulo.textContent = escolhidos.length ? "Mais procurados" : "Destaques";
  const resto = list.filter(p=>!escolhidos.includes(p));
  return [...new Set([...escolhidos, ...resto])];
}

// Versátil aparece tanto em Dia quanto em Noite
function passaFiltros(p, ignorarFamilia=false){
  if(!DunaShop.matchesBudget(p, budgetMax)) return false;
  if(!ignorarFamilia && familiaAtiva && p.familia!==familiaAtiva) return false;
  if(!ignorarFamilia && familiaAtiva && acordeAtivo && p.acorde!==acordeAtivo) return false;
  if(colecaoAtiva!=="todos" && colecaoDe(p)!==colecaoAtiva) return false;
  if(marcaAtiva && marcaBase(p)!==marcaAtiva) return false;
  if(tipoAtivo==="bodyspray" && !ehBodySpray(p)) return false;
  if(sel.estoque==="Disponível agora" && !estaDisponivel(p)) return false;
  const okGenero = sel.genero==="Todos" || p.genero===sel.genero;
  let okPeriodo;
  if(sel.periodo==="Todas")          okPeriodo = true;
  else if(sel.periodo==="Versátil")  okPeriodo = p.periodo==="Versátil";
  else                               okPeriodo = (p.periodo===sel.periodo || p.periodo==="Versátil");
  const okPerfil = sel.perfil==="Todos" || perfilOlfativo(p)===sel.perfil;
  return okGenero && okPeriodo && okPerfil;
}

function renderGrid(){
  if(!grid) return;
  const base = tipoAtivo==="decants" ? DECANTS : PERFUMES;
  let list = ordenar(base.filter(p=>passaFiltros(p)).filter(passaBusca));
  const total = list.length;
  const lim = parseInt(grid.dataset.limit||"0", 10);   // prévia da home
  const paginado = lim===0 && !!paginationEl;
  const totalPaginas = Math.max(1, Math.ceil(total / ITENS_POR_PAGINA));
  paginaAtual = Math.min(paginaAtual, totalPaginas);
  if(paginado){
    const url = new URL(location.href);
    if(paginaAtual>1) url.searchParams.set("pagina", paginaAtual); else url.searchParams.delete("pagina");
    history.replaceState(null,"",url);
  }
  if(lim>0 && grid.hasAttribute("data-destaque") && !busca) list = listaDestaque(list);
  if(lim>0) list = list.slice(0, lim);
  else if(paginado) list = list.slice((paginaAtual-1)*ITENS_POR_PAGINA, paginaAtual*ITENS_POR_PAGINA);

  const colVazia = !list.length && colecaoAtiva!=="todos" && contaColecao(colecaoAtiva)===0 && !busca;
  const bsVazio = !list.length && tipoAtivo==="bodyspray" && !busca;
  grid.innerHTML = list.length
    ? list.map(cardHTML).join("")
    : (bsVazio
      ? `<div class="col-empty reveal is-in">
          <div class="col-empty-arch" aria-hidden="true">
            <img src="assets/logo-emblem.webp" alt="" />
            <span class="cea-ring"></span><span class="cea-ring cea-ring-2"></span>
          </div>
          <p class="eyebrow">Body Spray · Em breve no catálogo</p>
          <h3>Os body sprays estão <em class="gold">a caminho.</em></h3>
          <p class="col-empty-txt">Já temos body sprays no estoque e eles entram no site em breve. Quer garantir o seu agora? Chama a Duna no WhatsApp.</p>
          <div class="col-empty-actions">
            <a class="btn btn-gold" href="${waLink("Olá, Duna! Quero saber dos body sprays disponíveis!")}" target="_blank" rel="noopener">Perguntar no WhatsApp</a>
            <button class="col-empty-back" data-col-back>Ver toda a coleção →</button>
          </div>
        </div>`
      : colVazia
      ? `<div class="col-empty reveal is-in">
          <div class="col-empty-arch" aria-hidden="true">
            <img src="assets/logo-emblem.webp" alt="" />
            <span class="cea-ring"></span><span class="cea-ring cea-ring-2"></span>
          </div>
          <p class="eyebrow">${COLECOES[colecaoAtiva].label} · Curadoria sob encomenda</p>
          <h3>Essa coleção chega <em class="gold">até você primeiro.</em></h3>
          <p class="col-empty-txt">Estamos selecionando as fragrâncias ${colecaoAtiva==="nicho" ? "de nicho" : "de designer"} para o estoque. Enquanto isso, encomendamos a que você quiser — nos conte qual e receba a cotação.</p>
          <div class="col-empty-actions">
            <a class="btn btn-gold" href="${waLink(`Olá, Duna! Quero encomendar um perfume ${colecaoAtiva==="nicho" ? "de nicho" : "de designer"}. Pode me ajudar?`)}" target="_blank" rel="noopener">Encomendar meu perfume</a>
            <button class="col-empty-back" data-col-back>Ver toda a coleção →</button>
          </div>
        </div>`
      : `<p class="grid-empty">Nenhuma fragrância ${busca ? "para essa busca" : "com esses filtros"}.<button class="grid-reset">limpar tudo</button></p>`);
  grid.querySelectorAll(".reveal").forEach(observeReveal);

  if(countEl){
    countEl.textContent = total + (total===1 ? " fragrância" : " fragrâncias");
  }
  if(resultCountEl){
    const inicio = total ? (paginaAtual-1)*ITENS_POR_PAGINA+1 : 0;
    const fim = Math.min(paginaAtual*ITENS_POR_PAGINA, total);
    const faixaOrcamento = budgetMax ? ` · até ${moeda(budgetMax)}` : "";
    resultCountEl.textContent = (paginado && total>ITENS_POR_PAGINA
      ? `${inicio}–${fim} de ${total} resultados`
      : total + (total===1 ? " resultado" : " resultados")) + faixaOrcamento;
  }
  renderPaginacao(totalPaginas, total, paginado);
  renderFamilias(base);
  syncCardsComCarrinho();
  const ativos = Object.values(sel).filter(v=>v!=="Todos" && v!=="Todas").length + Number(!!budgetMax) + Number(!!familiaAtiva);
  if(filterBadge){
    filterBadge.textContent = ativos;
    filterBadge.hidden = ativos===0;
  }
  if(clearFiltersBtn) clearFiltersBtn.hidden = ativos===0 && !busca && ordem==="padrao";
  const applyCount = filtersWrap?.querySelector(".filter-apply-count");
  if(applyCount) applyCount.textContent = total;
  const applyNoun = filtersWrap?.querySelector(".filter-apply-noun");
  if(applyNoun) applyNoun.textContent = total===1 ? "perfume" : "perfumes";
  document.dispatchEvent(new CustomEvent("duna:grid"));
}

function paginasVisiveis(totalPaginas){
  if(totalPaginas<=7) return Array.from({length:totalPaginas},(_,i)=>i+1);
  const paginas = new Set([1,totalPaginas,paginaAtual-1,paginaAtual,paginaAtual+1]);
  const ordenadas = [...paginas].filter(n=>n>=1&&n<=totalPaginas).sort((a,b)=>a-b);
  const saida = [];
  ordenadas.forEach((n,i)=>{ if(i && n-ordenadas[i-1]>1) saida.push("…"); saida.push(n); });
  return saida;
}
function renderPaginacao(totalPaginas, total, ativo){
  if(!paginationEl) return;
  paginationEl.hidden = !ativo || total<=ITENS_POR_PAGINA;
  if(paginationEl.hidden){ paginationEl.innerHTML=""; return; }
  paginationEl.innerHTML = `
    <p>Página <strong>${paginaAtual}</strong> de ${totalPaginas}</p>
    <div class="pagination-controls">
      <button type="button" data-page="${paginaAtual-1}" ${paginaAtual===1?"disabled":""} aria-label="Página anterior">← <span>Anterior</span></button>
      ${paginasVisiveis(totalPaginas).map(n=>n==="…"
        ? `<span class="pagination-ellipsis" aria-hidden="true">…</span>`
        : `<button type="button" class="pagination-number ${n===paginaAtual?"active":""}" data-page="${n}" ${n===paginaAtual?'aria-current="page"':""}>${n}</button>`).join("")}
      <button type="button" data-page="${paginaAtual+1}" ${paginaAtual===totalPaginas?"disabled":""} aria-label="Próxima página"><span>Próxima</span> →</button>
    </div>`;
}

if(paginationEl){
  paginationEl.addEventListener("click", e=>{
    const btn = e.target.closest("[data-page]");
    if(!btn || btn.disabled) return;
    paginaAtual = Number(btn.dataset.page);
    const url = new URL(location.href);
    if(paginaAtual>1) url.searchParams.set("pagina", paginaAtual); else url.searchParams.delete("pagina");
    history.replaceState(null,"",url);
    renderGrid();
    document.querySelector(".cat-filter-summary")?.scrollIntoView({ behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth", block:"start" });
  });
}

const famBar = document.getElementById("famBar");
function renderFamilias(base){
  if(!famBar) return;
  const universo = base.filter(p=>passaFiltros(p,true) && passaBusca(p));
  const conta = f => universo.filter(p=>p.familia===f).length;
  // No catálogo inteiro, família com menos de 3 perfumes não vira botão (os perfumes continuam em "Todos").
  const minimo = universo.length >= 20 ? 3 : 1;
  const familias = FAMILIAS.map(f=>({...f, n:conta(f.key)})).filter(f=>f.n>=minimo || f.key===familiaAtiva);
  const acordes = familiaAtiva
    ? Array.from(universo.filter(p=>p.familia===familiaAtiva && p.acorde).reduce((m,p)=>m.set(p.acorde,(m.get(p.acorde)||0)+1), new Map()))
        .sort((a,b)=>b[1]-a[1])
    : [];
  famBar.hidden = !familias.length;
  famBar.innerHTML = `
    <div class="fam-head"><span class="fam-title">Famílias olfativas</span>${familiaAtiva?`<button type="button" class="fam-clear" data-fam="">Ver todas</button>`:""}</div>
    <div class="fam-row" role="group" aria-label="Filtrar por família olfativa">
      ${familias.map(f=>`<button type="button" class="fam-chip ${f.key===familiaAtiva?"active":""}" data-fam="${f.key}" aria-pressed="${f.key===familiaAtiva}">
        <b>${f.label}</b><small>${f.dica} · ${f.n}</small></button>`).join("")}
    </div>
    ${acordes.length>1 ? `<div class="fam-sub" role="group" aria-label="Estilo dentro da família">
      <button type="button" class="chip ${!acordeAtivo?"active":""}" data-acorde="">Todos</button>
      ${acordes.map(([a,n])=>`<button type="button" class="chip ${a===acordeAtivo?"active":""}" data-acorde="${a}">${a} <span>${n}</span></button>`).join("")}
    </div>` : ""}`;
}
function setFamilia(f, acorde=null){
  familiaAtiva = f || null;
  acordeAtivo = familiaAtiva ? acorde : null;
  paginaAtual = 1;
  const url = new URL(location.href);
  familiaAtiva ? url.searchParams.set("familia", familiaAtiva) : url.searchParams.delete("familia");
  acordeAtivo ? url.searchParams.set("acorde", acordeAtivo) : url.searchParams.delete("acorde");
  url.searchParams.delete("pagina");
  history.replaceState(null, "", url);
  renderGrid();
}
famBar?.addEventListener("click", e=>{
  const f = e.target.closest("[data-fam]");
  if(f){ setFamilia(f.dataset.fam && f.dataset.fam!==familiaAtiva ? f.dataset.fam : null); return; }
  const a = e.target.closest("[data-acorde]");
  if(a) setFamilia(familiaAtiva, a.dataset.acorde || null);
});

function resetFiltros(){
  sel.estoque="Todos"; sel.genero="Todos"; sel.periodo="Todas"; sel.perfil="Todos";
  familiaAtiva=null; acordeAtivo=null;
  { const u=new URL(location.href); u.searchParams.delete("familia"); u.searchParams.delete("acorde"); history.replaceState(null,"",u); }
  busca=""; ordem="padrao"; paginaAtual=1;
  budgetMax=null;
  const budgetInput=document.getElementById("budgetMax"); if(budgetInput) budgetInput.value="";
  const resetURL=new URL(location.href); resetURL.searchParams.delete("ate"); history.replaceState(null,"",resetURL);
  const bi=document.getElementById("catSearch"); if(bi) bi.value="";
  const os=document.getElementById("catSort"); if(os) os.value="padrao";
  if(filtersWrap) filtersWrap.querySelectorAll(".filter-group").forEach(fg=>
    fg.querySelectorAll(".chip").forEach((c,i)=>c.classList.toggle("active", i===0)));
  renderGrid();
}

/* busca + ordenação (só existem na página de catálogo) */
const buscaInput = document.getElementById("catSearch");
if(buscaInput){
  let _bt;
  buscaInput.addEventListener("input", ()=>{
    clearTimeout(_bt);
    _bt = setTimeout(()=>{ busca = normaliza(buscaInput.value.trim()); paginaAtual=1; renderGrid(); }, 180);
  });
}
/* Sugestões enquanto digita: famílias, notas e marcas que existem no catálogo */
const catSuggest = document.getElementById("catSuggest");
const INDICE_NOTAS = (()=>{
  const m = new Map();
  PERFUMES.forEach(p=>[p.notas?.topo,p.notas?.coracao,p.notas?.fundo].join("·").split(/·|,/).map(x=>x.trim()).filter(x=>x.length>2).forEach(n=>{
    const k = normaliza(n); if(!m.has(k)) m.set(k,{label:n.charAt(0).toUpperCase()+n.slice(1),n:0}); m.get(k).n++;
  }));
  return m;
})();
function renderSugestoes(){
  if(!catSuggest || !buscaInput) return;
  const t = normaliza(buscaInput.value.trim());
  if(t.length<2){ catSuggest.hidden = true; catSuggest.innerHTML=""; return; }
  const fams = FAMILIAS.filter(f=>normaliza(f.label+" "+f.dica).includes(t) || (BUSCA_SINONIMOS[t]||[]).some(a=>normaliza(f.label).includes(a)));
  const notas = [...INDICE_NOTAS.entries()].filter(([k])=>k.includes(t)).sort((a,b)=>b[1].n-a[1].n).slice(0,5);
  const marcas = [...new Set(PERFUMES.map(marcaBase))].filter(m=>m && normaliza(m).includes(t)).slice(0,3);
  const itens = [
    ...fams.map(f=>`<button type="button" data-sug-fam="${f.key}"><small>Família</small>${f.label}</button>`),
    ...notas.map(([,v])=>`<button type="button" data-sug-q="${DunaShop.escape(v.label)}"><small>Nota</small>${DunaShop.escape(v.label)} <em>${v.n}</em></button>`),
    ...marcas.map(m=>`<button type="button" data-sug-marca="${DunaShop.escape(m)}"><small>Marca</small>${DunaShop.escape(m)}</button>`)
  ];
  catSuggest.innerHTML = itens.join("");
  catSuggest.hidden = !itens.length;
}
if(buscaInput && catSuggest){
  buscaInput.addEventListener("input", renderSugestoes);
  buscaInput.addEventListener("focus", renderSugestoes);
  buscaInput.addEventListener("keydown", e=>{ if(e.key==="Escape"){ catSuggest.hidden=true; } });
  document.addEventListener("click", e=>{ if(!e.target.closest(".cat-search")) catSuggest.hidden = true; });
  catSuggest.addEventListener("click", e=>{
    const b = e.target.closest("button"); if(!b) return;
    catSuggest.hidden = true;
    if(b.dataset.sugFam){ buscaInput.value=""; busca=""; setFamilia(b.dataset.sugFam); }
    else if(b.dataset.sugMarca){ buscaInput.value=""; busca=""; setMarca(b.dataset.sugMarca); }
    else if(b.dataset.sugQ){ buscaInput.value=b.dataset.sugQ; busca=normaliza(b.dataset.sugQ); paginaAtual=1; renderGrid(); }
    const url=new URL(location.href); buscaInput.value.trim()?url.searchParams.set("q",buscaInput.value.trim()):url.searchParams.delete("q"); history.replaceState(null,"",url);
  });
}
const ordemSel = document.getElementById("catSort");
if(ordemSel) ordemSel.addEventListener("change", ()=>{ ordem = ordemSel.value; paginaAtual=1; renderGrid(); });

// Atalhos da home e busca do cabeçalho chegam pela URL: ?genero=Feminino, ?q=baunilha
{
  const q = new URLSearchParams(location.search);
  const genero = q.get("genero");
  if(genero && GRUPOS.find(g=>g.key==="genero").opts.includes(genero)){
    sel.genero = genero;
    filtersWrap?.querySelectorAll('[data-group="genero"] .chip').forEach(c=>c.classList.toggle("active", c.dataset.val===genero));
  }
  const termo = (q.get("q")||"").trim();
  if(termo){ busca = normaliza(termo); if(buscaInput) buscaInput.value = termo; }
}
if(buscaInput){
  buscaInput.addEventListener("input", ()=>{
    const url = new URL(location.href);
    buscaInput.value.trim() ? url.searchParams.set("q", buscaInput.value.trim()) : url.searchParams.delete("q");
    history.replaceState(null, "", url);
  });
}
if(clearFiltersBtn) clearFiltersBtn.addEventListener("click", resetFiltros);

/* alternância entre departamentos — skincare fica isolado do quiz/filtros de perfume */
const deptBtns = document.querySelectorAll("[data-dept]");
const perfumePanel = document.getElementById("perfumePanel");
const skincarePanel = document.getElementById("skincarePanel");
if(deptBtns.length && perfumePanel && skincarePanel){
  deptBtns.forEach(btn=>btn.addEventListener("click", ()=>{
    const skincare = btn.dataset.dept === "skincare";
    deptBtns.forEach(b=>{
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    perfumePanel.hidden = skincare;
    skincarePanel.hidden = !skincare;
    if(countEl) countEl.textContent = skincare ? "25 produtos de skincare" : `${PERFUMES.length} fragrâncias`;
  }));
}

document.querySelectorAll(".skin-wa[data-product]").forEach(link=>{
  link.href = waAvisoEstoque(link.dataset.product);
  link.target = "_blank";
  link.rel = "noopener";
  link.insertAdjacentHTML("afterbegin", WHATSAPP_ICON);
});

// Card que já está no pedido: fica verde, mostra "Adicionado" e troca o botão por − quantidade +
function chaveCarrinhoDoCard(card){
  if(!card) return null;
  const btnDecant = card.querySelector("[data-add-decant]");
  if(btnDecant) return decantPorBaseEVolume.get(`${btnDecant.dataset.addDecant}|${btnDecant.dataset.volume}`)?.nome || null;
  return card.querySelector("[data-add]")?.dataset.add || null;
}
function syncCardsComCarrinho(){
  let itens;
  try{ itens = cart; }catch(e){ return; }   // primeira pintura do grid acontece antes do carrinho carregar
  document.querySelectorAll(".skin-card[data-skin-nome]").forEach(card=>{
    const n = itens[card.dataset.skinNome] || 0;
    card.classList.toggle("in-cart", n>0);
    card.querySelectorAll("[data-card-qty]").forEach(q=>{ q.hidden = n===0; q.querySelector("[data-card-n]").textContent = n; });
  });
  if(!grid) return;
  grid.querySelectorAll(".card[data-nome]").forEach(card=>{
    const nome = chaveCarrinhoDoCard(card), n = (nome && itens[nome]) || 0;
    card.classList.toggle("in-cart", n>0);
    card.querySelectorAll("[data-card-qty]").forEach(q=>{ q.hidden = n===0; q.querySelector("[data-card-n]").textContent = n; });
  });
}

// "+" sobre a foto: sem texto, então confirma com um ✓ rápido
function marcarAdicionado(btn){
  if(!btn.classList.contains("card-plus") || btn.classList.contains("added")) return;
  btn.classList.add("added");
  setTimeout(()=>btn.classList.remove("added"), 1100);
}

if(grid){
  // botão "limpar filtros" do estado vazio
  grid.addEventListener("click", e=>{ if(e.target.closest(".grid-reset")) resetFiltros(); });

  grid.addEventListener("click", e=>{ if(e.target.closest("[data-col-back]")) setColecao("todos"); });
  // adicionar ao pedido a partir dos cards / abrir detalhes
  grid.addEventListener("click", e=>{
    if(e.target.closest(".discovery-actions, .card-name a")) return;
    const qtyBtn = e.target.closest("[data-card-inc], [data-card-dec]");
    if(qtyBtn){
      const nome = chaveCarrinhoDoCard(qtyBtn.closest(".card"));
      if(nome) setQty(nome, qtyBtn.hasAttribute("data-card-inc") ? 1 : -1);
      return;
    }
    const volumeBtn = e.target.closest("[data-decant-volume]");
    if(volumeBtn){
      const card = volumeBtn.closest(".card.is-decant");
      const decant = card && DECANTS.find(p=>p.nome===card.dataset.nome);
      const opcao = decant?.opcoes.find(op=>op.ml===Number(volumeBtn.dataset.decantVolume));
      if(!card || !opcao) return;
      card.querySelectorAll("[data-decant-volume]").forEach(btn=>{
        const ativo = btn===volumeBtn;
        btn.classList.toggle("active", ativo);
        btn.setAttribute("aria-pressed", String(ativo));
      });
      card.querySelector("[data-decant-unit]").textContent = `R$ ${dinheiroDecimal(opcao.precoMl)} por ml`;
      card.querySelector("[data-decant-total]").outerHTML = precoComPagamentoHTML(opcao.preco, true, 'data-decant-total=""', {...decant,...opcao});
      card.querySelectorAll("[data-add-decant]").forEach(b=>{ b.dataset.volume = opcao.ml; });
      syncCardsComCarrinho();
      return;
    }
    const btnDecant = e.target.closest("[data-add-decant]");
    if(btnDecant){
      const variante = decantPorBaseEVolume.get(`${btnDecant.dataset.addDecant}|${btnDecant.dataset.volume}`);
      if(variante) addToCart(variante.nome);
      marcarAdicionado(btnDecant);
      const lbl = btnDecant.querySelector(".lbl");
      if(lbl && !btnDecant.classList.contains("added")){
        const orig = lbl.textContent;
        btnDecant.classList.add("added"); lbl.textContent = "Adicionado ✓";
        setTimeout(()=>{ btnDecant.classList.remove("added"); lbl.textContent = orig; }, 1100);
      }
      return;
    }
    const btn = e.target.closest("[data-add]");
    if(btn){
      addToCart(btn.dataset.add);
      marcarAdicionado(btn);
      const lbl = btn.querySelector(".lbl");
      if(lbl && !btn.classList.contains("added")){
        const orig = lbl.textContent;
        btn.classList.add("added"); lbl.textContent = "Adicionado ✓";
        setTimeout(()=>{ btn.classList.remove("added"); lbl.textContent = orig; }, 1100);
      }
      return;
    }
    if(e.target.closest(".card-notify")) return;
    const card = e.target.closest(".card[data-nome]");
    if(card) openQuickView(card.dataset.nome);
  });
  // teclado: Enter/Espaço abre os detalhes do card
  grid.addEventListener("keydown", e=>{
    if(e.key!=="Enter" && e.key!==" ") return;
    const card = e.target.closest(".card[data-nome]");
    if(card && e.target===card){ e.preventDefault(); openQuickView(card.dataset.nome); }
  });
}

/* =====================================================================
   🛍️  MEU PEDIDO  (perfumes e skincare → 1 pedido no WhatsApp)
   ===================================================================== */
const cartEl       = document.getElementById("cart");
const cartOverlay  = document.getElementById("cartOverlay");
const cartBody     = document.getElementById("cartBody");
const cartFoot     = document.getElementById("cartFoot");
const cartCountEl  = document.getElementById("cartCount");
const cartTotalEl  = document.getElementById("cartTotal");
const cartFloat    = document.getElementById("cartFloat");
const cartSend     = document.getElementById("cartSend");

let produtosExtras = {};
try{ produtosExtras = JSON.parse(localStorage.getItem("duna_cart_products")||"{}"); }catch(e){ produtosExtras={}; }
const salvarProdutosExtras = ()=>{ try{ localStorage.setItem("duna_cart_products", JSON.stringify(produtosExtras)); }catch(e){} };
const porNome = Object.fromEntries([...Object.values(produtosExtras), ...PERFUMES, ...DECANTS, ...DECANT_VARIANTS, ...(globalThis.DUNA_SKINCARE || [])].map(p=>[p.nome,p]));

function produtoSkincareDoCard(card){
  if(!card) return null;
  const nome = card.querySelector("h3")?.textContent.trim();
  const marca = card.querySelector(".skin-brand")?.textContent.trim();
  const descricao = card.querySelector("p:not(.skin-brand)")?.textContent.trim() || "";
  const precoTexto = card.querySelector(".skin-price")?.textContent || "";
  const precoEncontrado = precoTexto.match(/R\$\s*([\d.,]+)/);
  const foto = card.querySelector(".skin-photo img")?.getAttribute("src");
  if(!nome || !marca || !precoEncontrado || !foto) return null;
  return {
    nome, marca, preco:Number(precoEncontrado[1].replace(/\./g, "").replace(",", ".")),
    tamanho:descricao.split("·").pop().trim(), foto,
    disponivel:!card.classList.contains("is-soldout"), tipo:"skincare"
  };
}

document.querySelectorAll(".skin-card").forEach(card=>{
  const produto = produtoSkincareDoCard(card);
  if(!produto) return;
  produtosExtras[produto.nome] = produto;
  porNome[produto.nome] = produto;
});
if(document.querySelector(".skin-card")) salvarProdutosExtras();

// Skincare com as mesmas funções dos perfumes: "+" na foto (celular), card verde com "Adicionado" e − quantidade +
document.querySelectorAll(".skin-card").forEach(card=>{
  const produto = produtoSkincareDoCard(card);
  const add = card.querySelector("[data-skin-add]");
  if(!produto || !add || !produto.disponivel) return;
  card.dataset.skinNome = produto.nome;
  const foto = card.querySelector(".skin-photo");
  if(foto) foto.insertAdjacentHTML("beforeend", `<button type="button" class="card-plus" data-skin-plus aria-label="Adicionar ${DunaShop.escape(produto.nome)} ao pedido"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg></button><div class="card-qty card-qty-foto" data-card-qty hidden><button type="button" data-card-dec aria-label="Tirar um do pedido">−</button><span data-card-n aria-live="polite">1</span><button type="button" data-card-inc aria-label="Mais um no pedido">+</button></div><span class="card-added-tag" aria-hidden="true">✓ Adicionado</span>`);
  add.insertAdjacentHTML("afterend", `<div class="card-qty card-qty-foot" data-card-qty hidden><button type="button" data-card-dec aria-label="Tirar um do pedido">−</button><span data-card-n aria-live="polite">1</span><button type="button" data-card-inc aria-label="Mais um no pedido">+</button></div>`);
  card.addEventListener("click", e=>{
    const plus = e.target.closest("[data-skin-plus]");
    const qty = e.target.closest("[data-card-inc], [data-card-dec]");
    if(!plus && !qty) return;
    e.preventDefault(); e.stopPropagation();
    if(plus){ addToCart(produto.nome); return; }
    setQty(produto.nome, qty.hasAttribute("data-card-inc") ? 1 : -1);
  }, true);
});

let cart = {};
try{ cart = JSON.parse(localStorage.getItem("duna_cart")||"{}"); }catch(e){ cart={}; }
const salvarCart = ()=>{ try{ localStorage.setItem("duna_cart", JSON.stringify(cart)); }catch(e){} };
const totalItens = ()=> Object.values(cart).reduce((a,b)=>a+b,0);
const taxaDescontoDecants = qty => DunaShop.decantRate(qty); // regra em shop-core.js

function resumoCarrinho(){
  return DunaShop.orderSummary(Object.entries(cart).map(([nome,quantity])=>({product:porNome[nome],quantity})),DECANT_FRASCO);
}
// algum item do pedido está "Sob consulta"?
const cartTemSemPreco = ()=> Object.keys(cart).some(n=> porNome[n] && !temPreco(porNome[n]));

const cartTotalRow = cartTotalEl?.closest(".cart-total");
const cartTotalLabelEl = cartTotalRow?.querySelector("span");
const cartDealEl = document.createElement("div");
cartDealEl.className = "cart-decant-deal";
cartDealEl.hidden = true;
// detalhamento do total recolhido por padrão, para o pedido ficar à vista
const cartBreakdownEl = document.createElement("details");
cartBreakdownEl.className = "cart-breakdown";
cartBreakdownEl.hidden = true;
// Preço único: sem escolha de pagamento no carrinho. O total vale em até 3x; no Pix entra 5% off.
const cartInstallmentEl = document.createElement("p");
cartInstallmentEl.className = "cart-installment";
const cartSavingsEl = document.createElement("p");
cartSavingsEl.className = "cart-pix-note";
if(cartFoot && cartTotalRow){
  cartFoot.insertBefore(cartDealEl, cartTotalRow);
  cartFoot.insertBefore(cartBreakdownEl, cartTotalRow);
  cartTotalRow.after(cartInstallmentEl, cartSavingsEl);
}
if(cartTotalLabelEl) cartTotalLabelEl.textContent = "Total";
try{ localStorage.removeItem("duna_payment_method"); }catch(e){}

function mensagemProgressoDecants(qtd){
  if(qtd<3){
    const faltam = 3-qtd;
    return `Adicione mais ${faltam} ${faltam===1?"decant":"decants"} e ganhe 5% OFF na fragrância.`;
  }
  if(qtd<5){
    const faltam = 5-qtd;
    return `5% OFF ativo. Mais ${faltam} ${faltam===1?"decant":"decants"} libera 10% OFF.`;
  }
  if(qtd<10){
    const faltam = 10-qtd;
    return `10% OFF ativo. Mais ${faltam} ${faltam===1?"decant":"decants"} libera 15% OFF.`;
  }
  return "Você alcançou 15% OFF na fragrância dos decants.";
}

function bumpFloat(){ if(!cartFloat) return; cartFloat.classList.remove("bump"); void cartFloat.offsetWidth; cartFloat.classList.add("bump"); }
/* Meta Pixel — eventos de compra. dunaTrack vem de consentimento.js e não envia nada se a pessoa recusou os cookies.
   O ID segue o feed catalogo-meta.csv (perfume-… / skincare-…) para ligar eventos ao catálogo da Meta. */
function metaId(p){
  const slug = DunaShop.productURL(p).split("/").pop().replace(/\.html$/, "");
  return `${p.tipo==="skincare" ? "skincare" : p.decant ? "decant" : "perfume"}-${slug}`;
}
function metaTrack(evento, p){
  if(!p || typeof window.dunaTrack!=="function") return;
  const dados = { content_ids:[metaId(p)], content_name:nomeCompleto(p), content_type:"product", currency:"BRL" };
  if(temPreco(p)) dados.value = p.preco;
  window.dunaTrack(evento, dados);
}
function addToCart(nome){ if(!estaDisponivel(porNome[nome])) return; cart[nome]=(cart[nome]||0)+1; salvarCart(); renderCart(); bumpFloat(); showToast(nome); metaTrack("AddToCart", porNome[nome]); }
// "Finalizar no WhatsApp" é o evento mais próximo de uma venda que o site consegue ver
cartSend?.addEventListener("click", ()=>{
  if(typeof window.dunaTrack!=="function" || !totalItens()) return;
  const itens = Object.keys(cart).map(n=>porNome[n]).filter(Boolean);
  const dados = { content_ids:[...new Set(itens.map(metaId))], content_type:"product", num_items:totalItens(), currency:"BRL" };
  if(!cartTemSemPreco()) dados.value = Number(totalPorPagamento().toFixed(2));
  window.dunaTrack("InitiateCheckout", dados);
});
document.querySelectorAll("[data-skin-add]").forEach(btn=>btn.addEventListener("click", ()=>{
  const produto = produtoSkincareDoCard(btn.closest(".skin-card"));
  if(produto) addToCart(produto.nome);
}));
function setQty(nome,d){ cart[nome]=(cart[nome]||0)+d; if(cart[nome]<=0) delete cart[nome]; salvarCart(); renderCart(); }
function removeItem(nome){ delete cart[nome]; salvarCart(); renderCart(); }
function abrirCart(){ if(!cartEl) return; cartEl.classList.add("open"); cartOverlay.classList.add("open"); document.body.classList.add("no-scroll"); }
function fecharCart(){ if(!cartEl) return; cartEl.classList.remove("open"); cartOverlay.classList.remove("open"); document.body.classList.remove("no-scroll"); }

// valor de referência do pedido (preço exibido, o mesmo das parcelas)
function totalPorPagamento(resumo=resumoCarrinho()){ return resumo.totalCartao; }
function precoItemCarrinho(p){
  if(!temPreco(p)) return `<span class="preco-consulta">Sob consulta</span>`;
  return moeda(precoCartao(p.preco));
}
function atualizarValoresPagamento(resumo){
  cartInstallmentEl.textContent = `em até ${DunaShop.INSTALLMENTS}x de ${moeda(resumo.parcela)} sem juros`;
  cartSavingsEl.innerHTML = `<span class="cart-pix-tag">${DunaShop.PIX_DISCOUNT_PCT}% OFF no Pix</span> Pagando no Pix: <strong>${moeda(resumo.totalPix)}</strong> <small>(você economiza ${moeda(resumo.economiaPix)})</small>`;
}

function msgPedido(){
  const linhas = Object.entries(cart).filter(([n])=>porNome[n]).map(([n,q])=>{
    const p = porNome[n];
    const preco = temPreco(p) ? `${moeda(precoCartao(p.preco))} cada` : "valor a combinar";
    return `• ${q}x ${nomeCompleto(p)} (${p.tamanho}) — ${preco}`;
  });
  const resumo = resumoCarrinho();
  const descontoLinha = resumo.descontoDecants
    ? `\nDesconto do kit decant (${Math.round(resumo.taxa*100)}% sobre a fragrância): - ${moeda(resumo.descontoDecantsPreco)}`
    : "";
  const totalLinha = cartTemSemPreco()
    ? "Total: a combinar no atendimento"
    // A 1ª linha precisa ficar exatamente assim: a Central lê "Total estimado no cartão: R$ X" ao colar o pedido.
    : `Total estimado no cartão: ${moeda(resumo.totalCartao)}\nEm até ${DunaShop.INSTALLMENTS}x de ${moeda(resumo.parcela)} sem juros\nNo Pix, com ${DunaShop.PIX_DISCOUNT_PCT}% OFF: ${moeda(resumo.totalPix)}`;
  return `Olá, Duna! Quero fazer um pedido:\n\n${linhas.join("\n")}${descontoLinha}\n\n${totalLinha}\n\nPode confirmar a disponibilidade e o frete?${shippingCEP ? "\nCEP de entrega: "+DunaShop.formatCEP(shippingCEP) : ""}${freteEscolhido
    // Linha própria, fora do "Total estimado": a Central lê só a linha do total.
    ? `\nFrete escolhido no site: ${freteEscolhido.nome} — ${moeda(freteEscolhido.preco)}${freteEscolhido.prazo ? ` (até ${freteEscolhido.prazo} dias úteis)` : ""}`
    : "\nFrete e prazo a confirmar no atendimento."}`;
}

function renderCart(){
  const removidos = Object.keys(cart).filter(nome=>!estaDisponivel(porNome[nome]));
  if(removidos.length){ removidos.forEach(nome=>delete cart[nome]); salvarCart(); }
  syncCardsComCarrinho();
  globalThis.dunaFreteCarrinhoMudou?.();
  if(!cartEl) return;
  const itens = Object.entries(cart).filter(([n])=>porNome[n]);
  const n = totalItens();
  cartCountEl.textContent = n;
  cartCountEl.classList.toggle("show", n>0);

  if(itens.length===0){
    cartBody.innerHTML = `<div class="cart-empty">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 7h12l-1 13H7L6 7z" stroke-linejoin="round"/><path d="M9 7a3 3 0 016 0" stroke-linecap="round"/></svg>
      Seu pedido está vazio.<br>Adicione seus produtos favoritos.
      <a class="cart-empty-wa" href="${waLink(CONFIG.msgGeral)}" target="_blank" rel="noopener">Prefere conversar? Fale com a Duna no WhatsApp</a></div>`;
    cartDealEl.hidden = true;
    cartBreakdownEl.hidden = true;
    cartFoot.classList.add("hidden");
    return;
  }
  cartBody.innerHTML = itens.map(([nome,q])=>{
    const p = porNome[nome];
    return `<div class="cart-item">
      <div class="ci-thumb">${frascoVisual(p)}</div>
      <div class="ci-info">
        <div class="ci-name">${p.marca ? p.marca+" " : ""}${nome}</div>
        <div class="ci-meta">${p.tamanho}</div>
        <div class="ci-price">${precoItemCarrinho(p)}</div>
      </div>
      <div class="ci-side">
        <div class="ci-qty">
          <button class="qbtn" data-dec="${nome}" aria-label="Menos um">−</button>
          <span class="qval">${q}</span>
          <button class="qbtn" data-inc="${nome}" aria-label="Mais um">+</button>
        </div>
        <button class="ci-remove" data-rem="${nome}">remover</button>
      </div>
    </div>`;
  }).join("");
  const resumo = resumoCarrinho();
  if(resumo.qtdDecants){
    const pct = Math.round(resumo.taxa*100);
    const progresso = Math.min(100,(resumo.qtdDecants/10)*100);
    cartDealEl.hidden = false;
    cartDealEl.innerHTML = `<div class="cart-deal-head">
      <strong>Kit de decants</strong><span>${pct?pct+"% OFF ativo":"Monte seu kit"}</span>
    </div>
    <p>${mensagemProgressoDecants(resumo.qtdDecants)}</p>
    <div class="cart-deal-track" aria-hidden="true"><i style="width:${progresso}%"></i></div>
    <div class="cart-deal-levels"><span>3 = 5%</span><span>5 = 10%</span><span>10 = 15%</span></div>`;
    const linhasResumo = [];
    if(resumo.outrosPreco) linhasResumo.push(`<div><span>Outros produtos</span><strong>${moeda(resumo.outrosPreco)}</strong></div>`);
    linhasResumo.push(`<div><span>${resumo.qtdDecants} ${resumo.qtdDecants===1?"decant":"decants"}</span><strong>${moeda(resumo.decantsPreco)}</strong></div>`);
    if(resumo.descontoDecants) linhasResumo.push(`<div class="is-discount"><span>Desconto do kit · ${pct}% na fragrância</span><strong>− ${moeda(resumo.descontoDecantsPreco)}</strong></div>`);
    cartBreakdownEl.hidden = false;
    const aberto = cartBreakdownEl.open;
    cartBreakdownEl.innerHTML = `<summary>Ver como chegamos no total</summary>${linhasResumo.join("")}`;
    cartBreakdownEl.open = aberto;
  }else{
    cartDealEl.hidden = true;
    cartBreakdownEl.hidden = true;
  }
  cartFoot.classList.remove("hidden");
  atualizarValoresPagamento(resumo);
  cartSavingsEl.hidden = cartTemSemPreco();
  cartInstallmentEl.hidden = cartTemSemPreco();
  if(cartTemSemPreco()){ cancelAnimationFrame(cartTotalAnimFrame); cartTotalEl.textContent = "A combinar"; }
  else { animateTotal(cartTotalEl, totalPorPagamento(resumo)); }
  cartSend.href = waLink(msgPedido());
}

// contagem animada do total (R$)
let cartTotalAnimFrame = 0;
function animateTotal(el, to){
  cancelAnimationFrame(cartTotalAnimFrame);
  const from = Number(el.dataset.value) || 0;
  el.dataset.value = String(to);
  if(Math.abs(from-to)<.005 || reduceMotion){ el.textContent = moeda(to); return; }
  const t0 = performance.now(), dur = 380;
  (function step(t){
    const k = Math.min(1,(t-t0)/dur), e = 1-Math.pow(1-k,3);
    el.textContent = moeda(from + (to-from)*e);
    if(k<1) cartTotalAnimFrame = requestAnimationFrame(step);
  })(t0);
}

if(cartEl){
  cartBody.addEventListener("click", e=>{
    const inc=e.target.closest("[data-inc]"), dec=e.target.closest("[data-dec]"), rem=e.target.closest("[data-rem]");
    if(inc) setQty(inc.dataset.inc,1);
    else if(dec) setQty(dec.dataset.dec,-1);
    else if(rem) removeItem(rem.dataset.rem);
  });
  cartFloat.addEventListener("click", abrirCart);
  document.getElementById("cartClose").addEventListener("click", fecharCart);
  document.getElementById("cartContinue").addEventListener("click", fecharCart);
  cartOverlay.addEventListener("click", fecharCart);
  document.addEventListener("keydown", e=>{ if(e.key==="Escape" && cartEl.classList.contains("open")) fecharCart(); });
  renderCart();
}

/* =====================================================================
   🧭  QUIZ  (só na home)
   ===================================================================== */
const steps = document.querySelectorAll(".quiz-step");
if(steps.length){
  const answers = { gen:null, occ:null, int:null, fam:null, notes:[], budget:null };
  let stepIdx = 0;
  const progress = document.querySelectorAll("#quizProgress i");
  const resultBox = document.getElementById("quizResult");
  const quizBack = document.getElementById("quizBack");

  function updateBack(){
    if(quizBack) quizBack.classList.toggle("show", stepIdx>0 && !resultBox.classList.contains("active"));
  }

  function avancarQuiz(){
    document.getElementById("quizEmpty").hidden=true;
    if(stepIdx < steps.length-1){
      steps[stepIdx].classList.remove("active");
      stepIdx++;
      steps[stepIdx].classList.add("active");
      progress[stepIdx].classList.add("on");
      steps[stepIdx].querySelector(".quiz-q").setAttribute("tabindex","-1");
      steps[stepIdx].querySelector(".quiz-q").focus();
    } else {
      mostrarResultado();
    }
    updateBack();
  }
  document.querySelectorAll(".quiz-opt[data-key]").forEach(opt=>{
    opt.addEventListener("click", ()=>{
      answers[opt.dataset.key] = opt.dataset.val;
      opt.closest(".quiz-opts").querySelectorAll(".quiz-opt").forEach(button=>button.setAttribute("aria-pressed",String(button===opt)));
      avancarQuiz();
    });
  });
  // Pergunta de múltipla escolha: cheiros preferidos (até 3)
  const notesBox = document.querySelector('[data-multi="notes"]');
  const notesCount = document.querySelector("[data-multi-count]");
  const notesNext = document.querySelector("[data-multi-next]");
  function syncNotes(){
    if(!notesBox) return;
    const max = Number(notesBox.dataset.max)||3;
    notesBox.querySelectorAll("[data-note]").forEach(b=>{
      const on = answers.notes.includes(b.dataset.note);
      b.setAttribute("aria-pressed", String(on));
      b.disabled = !on && answers.notes.length>=max;
    });
    const n = answers.notes.length;
    if(notesCount) notesCount.textContent = n ? `${n} de ${max} escolhido${n>1?"s":""}` : "Nenhum escolhido";
    if(notesNext) notesNext.disabled = n===0;
    const fams = answers.notes.map(k=>DunaShop.NOTE_GROUPS[k]?.fam).filter(Boolean);
    answers.fam = fams.sort((a,b)=>fams.filter(f=>f===b).length-fams.filter(f=>f===a).length)[0] || null;
  }
  notesBox?.addEventListener("click", e=>{
    const b = e.target.closest("[data-note]");
    if(!b) return;
    const k = b.dataset.note;
    answers.notes = answers.notes.includes(k) ? answers.notes.filter(x=>x!==k) : [...answers.notes, k];
    syncNotes();
  });
  notesNext?.addEventListener("click", ()=>{ if(answers.notes.length) avancarQuiz(); });

  if(quizBack) quizBack.addEventListener("click", ()=>{
    if(stepIdx===0) return;
    steps[stepIdx].classList.remove("active");
    progress[stepIdx].classList.remove("on");
    stepIdx--;
    steps[stepIdx].classList.add("active");
    updateBack();
  });

  function mostrarResultado(){
    const ranked = DunaShop.rankProducts(PERFUMES, answers);
    if(!ranked.length){
      document.getElementById("quizEmpty").hidden=false;
      document.getElementById("quizEmpty").focus();
      return;
    }
    document.getElementById("quizEmpty").hidden=true;
    const best = ranked[0].p;
    const alts = ranked.slice(1,3).map(r=>r.p);
    document.getElementById("rReasons").innerHTML = ranked[0].reasons.map(reason=>`<li>${DunaShop.escape(reason)}</li>`).join("");
    const detailLink=document.getElementById("rDetails"); detailLink.href=DunaShop.productURL(best);
    const decantLink=document.getElementById("rDecant");
    decantLink.hidden=!podeDecant(best);
    if(podeDecant(best)) decantLink.href=DunaShop.productURL({...best,decant:true,base:best.nome});

    steps.forEach(st=>st.classList.remove("active"));
    resultBox.classList.add("active");
    resultBox.setAttribute("tabindex","-1"); resultBox.focus();
    updateBack();

    document.getElementById("rBottle").innerHTML = frascoVisual(best);
    document.getElementById("rFam").textContent = (best.marca ? best.marca + " · " : "") + perfilOlfativo(best) + " · " + best.selo;
    document.getElementById("rName").textContent = best.nome;
    document.getElementById("rDesc").textContent = best.desc;
    document.getElementById("rPrice").innerHTML = precoComPagamentoHTML(best.preco, true, "", best) + " · " + best.tamanho;
    document.getElementById("rWa").href = waLink(
      `Olá, Duna! Fiz o teste no site e o resultado foi o *${nomeCompleto(best)}* (${best.tamanho})${temPreco(best) ? " — " + moeda(precoCartao(best.preco)) : ""}. Quero saber mais! 🌙`
    );

    // alternativas que também combinam
    const altBox = document.getElementById("rAlts");
    if(altBox){
      altBox.innerHTML = `<p class="r-alts-title">Você também pode gostar</p>
        <div class="r-alts-grid">` + alts.map(p=>`
          <button class="r-alt" data-qv="${p.nome}" aria-label="Ver ${nomeCompleto(p)}">
            <span class="r-alt-bottle">${frascoVisual(p)}</span>
            <span class="r-alt-info">
              ${p.marca ? `<span class="r-alt-brand">${p.marca}</span>` : ""}
              <span class="r-alt-name">${p.nome}</span>
              <span class="r-alt-price">${moeda(precoCartao(p.preco))}</span>
            </span>
          </button>`).join("") + `</div>`;
    }
  }

  // clicar numa alternativa abre os detalhes (quick-view)
  const altBox = document.getElementById("rAlts");
  if(altBox) altBox.addEventListener("click", e=>{
    const b = e.target.closest("[data-qv]");
    if(b && typeof openQuickView === "function") openQuickView(b.dataset.qv);
  });

  const rRestart = document.getElementById("rRestart");
  if(rRestart) rRestart.addEventListener("click", ()=>{
    stepIdx=0; answers.gen=answers.occ=answers.int=answers.fam=answers.budget=null; answers.notes=[]; syncNotes();
    document.querySelectorAll(".quiz-opt[aria-pressed]").forEach(b=>b.setAttribute("aria-pressed","false"));
    document.getElementById("quizEmpty").hidden=true;
    resultBox.classList.remove("active");
    steps.forEach((st,i)=>st.classList.toggle("active", i===0));
    progress.forEach((i,idx)=>i.classList.toggle("on", idx===0));
    updateBack();
  });
}

/* =====================================================================
   🌄  PARALLAX (hero) + NAV scroll
   ===================================================================== */
const nav = document.getElementById("nav");
const heroImg = document.querySelector(".hero-bg video, .hero-bg img");
const dunes = document.querySelectorAll(".dune");
let ticking=false;

function onScroll(){
  const y = window.scrollY;
  if(nav) nav.classList.toggle("scrolled", y>40);
  if(!reduceMotion){
    if(heroImg && y < window.innerHeight){
      heroImg.style.transform = `translateY(${y*0.18}px) scale(1.05)`;
    }
    dunes.forEach(d=>{
      const sp = parseFloat(d.dataset.speed)||0;
      if(y < window.innerHeight*1.2) d.style.transform = `translateY(${y*sp}px)`;
    });
  }
  // barra de progresso de leitura
  if(progressBar){
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.transform = `scaleX(${max>0 ? Math.min(1, y/max) : 0})`;
  }
  // botão voltar ao topo
  if(toTopBtn) toTopBtn.classList.toggle("show", y > 700);
  ticking=false;
}
window.addEventListener("scroll", ()=>{
  if(!ticking){ requestAnimationFrame(onScroll); ticking=true; }
}, { passive:true });

/* =====================================================================
   📱  MENU MOBILE (gaveta deslizante)
   ===================================================================== */
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");
const mmOverlay = document.getElementById("mmOverlay");
if(burger && mobileMenu && mmOverlay){
  const openMenu = ()=>{
    burger.classList.add("open"); burger.setAttribute("aria-expanded","true");
    mobileMenu.classList.add("open"); mobileMenu.setAttribute("aria-hidden","false");
    mmOverlay.classList.add("open"); document.body.classList.add("no-scroll");
  };
  const closeMenu = ()=>{
    burger.classList.remove("open"); burger.setAttribute("aria-expanded","false");
    mobileMenu.classList.remove("open"); mobileMenu.setAttribute("aria-hidden","true");
    mmOverlay.classList.remove("open"); document.body.classList.remove("no-scroll");
  };
  burger.addEventListener("click", ()=>{ mobileMenu.classList.contains("open") ? closeMenu() : openMenu(); });
  mmOverlay.addEventListener("click", closeMenu);
  document.querySelectorAll("[data-mm]").forEach(a=>a.addEventListener("click", closeMenu));
  const waM = document.getElementById("waMobile"); if(waM) waM.addEventListener("click", closeMenu);
  document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeMenu(); });
}

/* =====================================================================
   ♾️  MARQUEE — duplica o conteúdo p/ loop infinito
   ===================================================================== */
const mq = document.getElementById("marquee");
if(mq) mq.innerHTML += mq.innerHTML;

// carrossel de depoimentos: duplica os cards p/ loop contínuo
const proofTrack = document.getElementById("proofTrack");
if(proofTrack) proofTrack.innerHTML += proofTrack.innerHTML;

/* =====================================================================
   🔔  TOAST — confirmação ao adicionar ao pedido
   ===================================================================== */
const toast = document.createElement("div");
toast.className = "toast"; toast.setAttribute("role","status"); toast.setAttribute("aria-live","polite");
document.body.appendChild(toast);
let toastTimer = null;
function showToast(nome){
  toast.innerHTML = `
    <span class="t-check"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M4 12.5l5 5L20 6.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    <span><b>${nome}</b> foi para o seu pedido</span>
    <button class="t-view">Ver pedido</button>`;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove("show"), 3200);
}
toast.addEventListener("click", e=>{
  if(e.target.closest(".t-view")){ toast.classList.remove("show"); abrirCart(); }
});

/* =====================================================================
   🔍  QUICK VIEW — modal de detalhes do perfume
   ===================================================================== */
const qvWrap = document.createElement("div");
qvWrap.innerHTML = `
  <div class="qv-overlay" id="qvOverlay"></div>
  <div class="qv" id="qv" role="dialog" aria-modal="true" aria-hidden="true">
    <div class="qv-card">
      <button class="qv-close" id="qvClose" aria-label="Fechar detalhes">&times;</button>
      <div class="qv-left">
        <span class="card-pill pill-solid qv-pill" id="qvSelo"></span>
        <div class="frame-corners"><span></span><span></span><span></span><span></span></div>
        <div class="qv-bottle" id="qvBottle"></div>
      </div>
      <div class="qv-right">
        <p class="eyebrow" id="qvFam"></p>
        <h3 class="qv-name" id="qvName"></h3>
        <p class="qv-insp" id="qvInsp"></p>
        <p class="qv-desc" id="qvDesc"></p>
        <details class="qv-notes-help" id="qvNotesHelp">
          <summary>O que significam essas notas?</summary>
          <div class="qv-notes-help-content">
            <p><strong>Topo</strong><span>A primeira impressão, sentida logo após aplicar.</span></p>
            <p><strong>Coração</strong><span>Aparece em seguida e revela a personalidade do perfume.</span></p>
            <p><strong>Fundo</strong><span>Permanece por mais tempo e dá profundidade à fragrância.</span></p>
          </div>
        </details>
        <div class="qv-pyramid" id="qvNotes" aria-label="Pirâmide olfativa"></div>
        <div class="qv-decant-picker" id="qvDecantPicker" hidden></div>
        <div class="qv-meta">
          <span class="card-size" id="qvSize"></span>
          <span class="card-price" id="qvPrice"></span>
        </div>
        <div class="qv-actions">
          <button class="btn btn-gold" id="qvAdd">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>
            Adicionar ao pedido
          </button>
          <a class="btn btn-line-dark" id="qvWa" href="#" target="_blank" rel="noopener">
            ${WHATSAPP_ICON}<span>Pedir agora</span>
          </a>
        </div>
        <div class="qv-related" id="qvRelated"></div>
      </div>
    </div>
  </div>`;
document.body.appendChild(qvWrap);

const qvEl = document.getElementById("qv");
const qvOverlay = document.getElementById("qvOverlay");
let qvNome = null, qvLastFocus = null, qvDecantAtual = null;

function selecionarDecantQuickView(decant, volume){
  const variante = decantPorBaseEVolume.get(`${decant.base}|${volume}`);
  if(!variante) return;
  qvNome = variante.nome;
  document.querySelectorAll("#qvDecantPicker [data-decant-volume]").forEach(btn=>{
    const ativo = Number(btn.dataset.decantVolume)===variante.decantMl;
    btn.classList.toggle("active", ativo);
    btn.setAttribute("aria-pressed", String(ativo));
  });
  document.getElementById("qvSize").textContent = `${variante.decantMl} ml · vidrinho de decant incluso`;
  document.getElementById("qvPrice").innerHTML = precoComPagamentoHTML(variante.preco,true,"",variante);
  const qvWa = document.getElementById("qvWa");
  qvWa.href = waProduto(variante);
}

function openQuickView(nome, sincronizarURL=true){
  const p = porNome[nome];
  if(!p) return;
  metaTrack("ViewContent", p);
  const decantBase = p.decant ? DECANTS.find(d=>d.base===p.base) : null;
  if(sincronizarURL) atualizarProdutoNaURL(p);
  const disponivel = estaDisponivel(p);
  qvNome = nome;
  qvDecantAtual = decantBase;
  qvLastFocus = document.activeElement;
  document.getElementById("qvSelo").textContent = disponivel ? p.selo : "Esgotado";
  document.getElementById("qvBottle").innerHTML = frascoVisual(p);
  document.getElementById("qvFam").textContent = [p.marca, perfilOlfativo(p), p.genero, p.periodo].filter(Boolean).join(" · ");
  document.getElementById("qvName").textContent = p.nome;
  document.getElementById("qvInsp").textContent = p.inspiracao;
  document.getElementById("qvDesc").textContent = p.desc;
  document.getElementById("qvNotesHelp").open = false;
  document.getElementById("qvNotes").innerHTML = piramideHTML(p);
  const qvDecantPicker = document.getElementById("qvDecantPicker");
  qvDecantPicker.hidden = !decantBase;
  qvDecantPicker.innerHTML = decantBase ? seletorDecantHTML(decantBase,"quick") : "";
  document.getElementById("qvSize").textContent = p.tamanho;
  document.getElementById("qvPrice").innerHTML = disponivel ? precoComPagamentoHTML(p.preco,true,"",p) : (temPreco(p) ? `<small><s>R$</s></small> <s>${precoCartao(p.preco)}</s>` : precoHTML(p));
  const qvAdd = document.getElementById("qvAdd");
  qvAdd.disabled = !disponivel;
  qvAdd.setAttribute("aria-disabled", String(!disponivel));
  qvAdd.lastChild.textContent = disponivel ? " Adicionar ao pedido" : " Esgotado no momento";
  const qvWa = document.getElementById("qvWa");
  qvWa.href = disponivel ? waProduto(p) : waAvisoEstoque(nomeCompleto(p));
  qvWa.innerHTML = `${WHATSAPP_ICON}<span>${disponivel ? "Pedir agora" : "Avise-me quando voltar"}</span>`;
  if(decantBase) selecionarDecantQuickView(decantBase,p.decantMl || decantBase.mlPadrao);
  // "quem gosta desse vai amar" — mesma família ou mesma marca, disponíveis primeiro
  const baseNome = p.base || p.nome;
  const rel = PERFUMES
    .filter(x => x.nome!==baseNome && (x.familia===p.familia || (p.marca && x.marca===p.marca)))
    .sort((a,b)=>{
      const disp = Number(estaDisponivel(b)) - Number(estaDisponivel(a));
      if(disp) return disp;
      return Number(b.familia===p.familia) - Number(a.familia===p.familia);
    })
    .slice(0,3);
  document.getElementById("qvRelated").innerHTML = rel.length ? `
    <p class="qv-rel-title">Quem gosta desse <em>vai amar</em></p>
    <div class="qv-rel-grid">
      ${rel.map(r=>`
      <button type="button" class="qv-rel-card" data-qv="${r.nome}" aria-label="Ver detalhes de ${r.nome}">
        <span class="qv-rel-thumb">${frascoVisual(r)}</span>
        <span class="qv-rel-name">${r.nome}</span>
        <span class="qv-rel-price">${estaDisponivel(r) ? moeda(precoCartao(r.preco)) : "Esgotado"}</span>
      </button>`).join("")}
    </div>` : "";

  let pageLink=document.getElementById("qvProductPage");
  if(!pageLink){pageLink=document.createElement("a"); pageLink.id="qvProductPage"; pageLink.className="discovery-text-link"; document.getElementById("qvRelated").before(pageLink);}
  pageLink.href=DunaShop.productURL(p); pageLink.textContent="Ver página completa e compartilhar →";
  qvEl.setAttribute("aria-label", `Detalhes de ${p.nome}`);
  qvEl.classList.add("open"); qvOverlay.classList.add("open");
  qvEl.setAttribute("aria-hidden","false");
  document.body.classList.add("no-scroll");
  document.getElementById("qvClose").focus();
}
function closeQuickView(){
  qvEl.classList.remove("open"); qvOverlay.classList.remove("open");
  qvEl.setAttribute("aria-hidden","true");
  document.body.classList.remove("no-scroll");
  limparProdutoDaURL();
  qvDecantAtual = null;
  if(qvLastFocus && qvLastFocus.focus) qvLastFocus.focus();
}
document.getElementById("qvClose").addEventListener("click", closeQuickView);
qvOverlay.addEventListener("click", closeQuickView);
document.addEventListener("keydown", e=>{ if(e.key==="Escape" && qvEl.classList.contains("open")) closeQuickView(); });
document.getElementById("qvAdd").addEventListener("click", ()=>{
  if(qvNome){ addToCart(qvNome); closeQuickView(); }
});
document.getElementById("qvDecantPicker").addEventListener("click", e=>{
  const btn = e.target.closest("[data-decant-volume]");
  if(!btn) return;
  if(qvDecantAtual) selecionarDecantQuickView(qvDecantAtual,Number(btn.dataset.decantVolume));
});
// clicar num relacionado troca o quick view para ele
document.getElementById("qvRelated").addEventListener("click", e=>{
  const b = e.target.closest("[data-qv]");
  if(b) openQuickView(b.dataset.qv);
});

/* =====================================================================
   🧴  GUIA DE SKINCARE — explicação simples ao clicar no produto
   ===================================================================== */
const SKINCARE_GUIDE = {
  "345 Relief Cream": {
    "oque": "Creme facial hidratante de textura leve.",
    "serve": "Ajuda a aliviar o ressecamento e a melhorar o aspecto de marcas e vermelhidão, deixando a pele mais confortável.",
    "indicado": "Pele desidratada ou sensibilizada que precisa de hidratação leve.",
    "quando": "Dia e noite",
    "ordem": "Aplique após o tônico e os séruns, espalhando suavemente no rosto.",
    "cuidado": "Durante o dia, finalize com protetor solar.",
    "fonteURL": "https://doctoraltheaglobal.com/products/345-relief-cream",
    "fonteLabel": "Informações do fabricante"
  },
  "PDRN Pink Peptide Serum": {
    "oque": "Sérum facial com PDRN, peptídeos e niacinamida.",
    "serve": "Hidrata e ajuda a melhorar a aparência de firmeza e do tom irregular, trazendo maciez e luminosidade.",
    "indicado": "Pele opaca ou ressecada, com linhas finas e perda de viço.",
    "quando": "Dia e noite",
    "ordem": "Aplique na pele limpa, antes do hidratante, e espalhe com movimentos suaves.",
    "cuidado": "Evite contato com os olhos. De manhã, finalize com protetor solar.",
    "fonteURL": "https://medicube.us/products/rose-pdrn-pink-peptide-serum",
    "fonteLabel": "Informações do fabricante"
  },
  "Retinal Shot Tightening Booster": {
    "oque": "Concentrado facial com retinal a 0,1%.",
    "serve": "Ajuda a suavizar a aparência de linhas, poros e textura irregular.",
    "indicado": "Quem busca um cuidado gradual com textura e sinais de idade.",
    "quando": "À noite",
    "ordem": "Comece com uma pequena quantidade nas áreas desejadas, em noites alternadas durante as primeiras duas semanas. Depois aplique hidratante.",
    "cuidado": "Reduza a frequência se houver irritação. Use protetor solar durante o dia e siga as restrições da embalagem.",
    "fonteURL": "https://celimax.us/products/the-vita-a-retinal-shot-tightening-booster",
    "fonteLabel": "Informações do fabricante"
  },
  "Zero Pore Pad": {
    "oque": "Discos de tônico esfoliante com AHA e BHA.",
    "serve": "Ajudam a remover células mortas e excesso de oleosidade, melhorando a aparência de poros e da textura.",
    "indicado": "Pele com oleosidade, aspereza ou poros aparentes.",
    "quando": "Dia ou noite, conforme tolerância",
    "ordem": "Após a limpeza, passe o lado texturizado e depois o lado liso, sem esfregar. Continue com os demais cuidados.",
    "cuidado": "Evite a área dos olhos e pele irritada. Introduza aos poucos e use protetor solar durante o dia.",
    "fonteURL": "https://medicube.us/products/zero-pore-pad-1",
    "fonteLabel": "Informações do fabricante"
  },
  "No.9 NAD+ Collagen Under Eye Patches": {
    "oque": "Patches de hidrogel com NAD+ e colágeno para a região abaixo dos olhos.",
    "serve": "Oferecem hidratação e sensação refrescante, ajudando na aparência de linhas finas e de cansaço.",
    "indicado": "Área dos olhos ressecada ou com aparência cansada.",
    "quando": "Dia ou noite",
    "ordem": "Aplique sobre a pele limpa, abaixo dos olhos. Retire no tempo indicado na embalagem e espalhe suavemente a essência restante.",
    "cuidado": "Uso único. Evite contato direto com os olhos e retire se sentir desconforto.",
    "fonteURL": "https://us.numbuzin.com/products/no-9-nad-collagen-under-eye-patches-5ea",
    "fonteLabel": "Informações do fabricante"
  },
  "No.9 NAD+ Retinal Volumetox Eye Cream": {
    "oque": "Creme para a área dos olhos com retinal, NAD+ e niacinamida.",
    "serve": "Ajuda a melhorar a aparência de linhas finas, firmeza e tom irregular ao redor dos olhos.",
    "indicado": "Quem busca cuidado com linhas e perda de viço nessa região.",
    "quando": "Preferencialmente à noite",
    "ordem": "Aplique uma pequena quantidade ao redor dos olhos, conforme a embalagem, sem encostar na linha d’água.",
    "cuidado": "Introduza gradualmente. Reduza a frequência se irritar e use protetor solar durante o dia.",
    "fonteURL": "https://us.numbuzin.com/products/no-9-nad-retinal-volumetox-eye-cream",
    "fonteLabel": "Informações do fabricante"
  },
  "Deep Vita C Capsule Cream": {
    "oque": "Hidratante facial que combina cápsulas de vitamina C e base em gel.",
    "serve": "Ajuda a hidratar e melhorar a aparência do tom desigual, deixando a pele com mais luminosidade.",
    "indicado": "Pele opaca ou desidratada, com tom irregular.",
    "quando": "Dia e noite",
    "ordem": "Misture as cápsulas com o gel e aplique no rosto e no pescoço depois do sérum.",
    "cuidado": "Durante o dia, finalize com protetor solar. Evite contato com os olhos.",
    "fonteURL": "https://medicube.us/products/deep-vita-c-capsule-cream",
    "fonteLabel": "Informações do fabricante"
  },
  "No.9 NMN Retinol Lift Eye Cream": {
    "oque": "Creme de 10 ml para a área dos olhos, com NMN, retinol e aplicador.",
    "serve": "Ajuda a hidratar e suavizar a aparência de linhas, promovendo um aspecto mais firme e iluminado.",
    "indicado": "Área dos olhos com ressecamento, linhas finas ou perda de viço.",
    "quando": "Conforme a embalagem; introdução gradual",
    "ordem": "Use uma pequena quantidade na região dos olhos e espalhe delicadamente com o aplicador, seguindo as instruções da embalagem.",
    "cuidado": "Evite contato direto com os olhos. Reduza o uso se irritar e use proteção solar durante o dia.",
    "fonteURL": "https://prtimes.jp/main/html/rd/p/000000072.000035071.html",
    "fonteLabel": "Informações do fabricante"
  },
  "Red Succinic Acid Peeling Pad": {
    "oque": "Discos esfoliantes com ácido succínico, niacinamida e pantenol.",
    "serve": "Ajudam a remover células mortas e excesso de oleosidade para uma textura mais suave.",
    "indicado": "Pele com oleosidade ou textura irregular.",
    "quando": "Dia ou noite, conforme tolerância",
    "ordem": "Após lavar o rosto, passe um disco suavemente, evitando os olhos. Descarte após o uso e continue com sérum e hidratante.",
    "cuidado": "Não esfregue nem aplique em pele irritada. Introduza aos poucos e use protetor solar durante o dia.",
    "fonteURL": "https://www.ulta.com/p/red-succinic-acid-peeling-pad-pimprod2056603",
    "fonteLabel": "Ficha do produto na Ulta"
  },
  "Deep Vita C Pad": {
    "oque": "Discos de tônico com derivado de vitamina C e niacinamida.",
    "serve": "Ajudam a hidratar e melhorar a luminosidade e a aparência de marcas e do tom desigual.",
    "indicado": "Pele opaca ou com falta de uniformidade no tom.",
    "quando": "Dia ou noite",
    "ordem": "Após a limpeza, passe um disco suavemente pelo rosto, evitando os olhos. Descarte e continue a rotina.",
    "cuidado": "Evite pele irritada. Na rotina diurna, finalize com protetor solar.",
    "fonteURL": "https://medicube.us/products/deep-vita-c-pad",
    "fonteLabel": "Informações do fabricante"
  },
  "PDRN Pink Collagen Gel Mask": {
    "oque": "Máscara facial de hidrogel com PDRN e colágeno. Caixa com 4 máscaras.",
    "serve": "Hidrata e ajuda a deixar a pele com aparência mais macia, luminosa e firme.",
    "indicado": "Pele ressecada ou sem viço que precisa de um cuidado complementar.",
    "quando": "Cuidado pontual, de dia ou à noite",
    "ordem": "Após a limpeza e o tônico, ajuste as partes da máscara ao rosto. Respeite o tempo da embalagem; a marca orienta uso prolongado de 3 a 4 horas ou noturno.",
    "cuidado": "Uso único. Retire se houver desconforto e evite contato com os olhos.",
    "fonteURL": "https://medicube.us/products/pdrn-pink-collagen-gel-mask",
    "fonteLabel": "Informações do fabricante"
  },
  "TXA Niacinamide Capsule Cream": {
    "oque": "Hidratante facial em cápsulas e gel com ácido tranexâmico e niacinamida.",
    "serve": "Ajuda a hidratar e melhorar a aparência de marcas e do tom irregular.",
    "indicado": "Pele com tom desigual ou falta de luminosidade.",
    "quando": "Dia e noite",
    "ordem": "Misture as cápsulas com a base em gel e aplique no rosto e no pescoço após o sérum.",
    "cuidado": "Evite contato com os olhos. Durante o dia, finalize com protetor solar.",
    "fonteURL": "https://medicube.us/products/txa-niacinamide-capsule-cream",
    "fonteLabel": "Informações do fabricante"
  },
  "Hyaluronic Moisturizing Capsule Cream": {
    "oque": "Hidratante em cápsulas e gel com ácido hialurônico e pantenol.",
    "serve": "Ajuda a reter hidratação e a deixar a pele mais macia e confortável, apoiando a barreira cutânea.",
    "indicado": "Pele desidratada, ressecada ou com sensação de repuxamento.",
    "quando": "Dia e noite",
    "ordem": "Misture as cápsulas com o gel e aplique depois do sérum, espalhando suavemente.",
    "cuidado": "Evite contato com os olhos. Na rotina da manhã, finalize com protetor solar.",
    "fonteURL": "https://medicube.us/products/hyaluronic-acid-capsule-cream",
    "fonteLabel": "Informações do fabricante"
  },
  "147 Barrier Cream": {
    "oque": "Creme facial hidratante com ceramidas e ácido hialurônico.",
    "serve": "Oferece hidratação e ajuda a manter a barreira da pele, trazendo conforto ao ressecamento.",
    "indicado": "Pele seca ou desidratada que prefere um hidratante mais encorpado.",
    "quando": "Dia e noite",
    "ordem": "Aplique como etapa hidratante após os séruns. Durante o dia, use antes do protetor solar.",
    "cuidado": "Evite contato com os olhos e suspenda se houver irritação.",
    "fonteURL": "https://doctoraltheaglobal.com/products/dralthea-147_barrier_cream",
    "fonteLabel": "Informações do fabricante"
  },
  "No.9 NAD+ Bio Lifting-sil Full Face Mask": {
    "oque": "Máscara facial em duas partes com NAD+, colágeno e peptídeos. Caixa com 4 máscaras.",
    "serve": "Hidrata e ajuda a melhorar a aparência de elasticidade e firmeza da pele.",
    "indicado": "Pele desidratada ou com perda de viço.",
    "quando": "Cuidado pontual, de dia ou à noite",
    "ordem": "Com a pele limpa, ajuste a parte superior ao rosto e a inferior ao queixo, prendendo as alças confortavelmente nas orelhas. Deixe agir por pelo menos 20 minutos, conforme a embalagem.",
    "cuidado": "Não aperte as alças. Uso único; retire se sentir desconforto.",
    "fonteURL": "https://us.numbuzin.com/products/no-9-nad-bio-lifting-sil-full-face-mask",
    "fonteLabel": "Informações do fabricante"
  },
  "Calcium Volume Eye Patch": {
    "oque": "Patches de hidrogel para a área dos olhos, com complexo de cálcio da marca.",
    "serve": "Hidratam e ajudam a suavizar a aparência de linhas finas, deixando a região com aspecto mais firme.",
    "indicado": "Área dos olhos ressecada ou com linhas finas aparentes.",
    "quando": "Dia ou noite",
    "ordem": "Coloque os patches abaixo dos olhos sobre a pele limpa. Respeite o tempo indicado na embalagem e espalhe a essência restante após retirar.",
    "cuidado": "Evite contato direto com os olhos. Descarte os patches usados e mantenha o pote fechado.",
    "fonteURL": "https://drmelaxin.us/products/cemenrete-calcium-volume-eye-patch",
    "fonteLabel": "Informações do fabricante"
  },
  "Collagen Night Wrapping Mask": {
    "oque": "Máscara facial noturna que seca formando uma película, com colágeno e niacinamida.",
    "serve": "Ajuda a manter a hidratação durante a noite e deixa a pele com aspecto mais macio e luminoso.",
    "indicado": "Pele desidratada ou sem viço, como complemento da rotina noturna.",
    "quando": "À noite",
    "ordem": "Como último passo da rotina, espalhe uma camada fina, evitando olhos, sobrancelhas, boca e cabelo. Deixe secar e retire a película delicadamente pela manhã.",
    "cuidado": "Não confundir com a máscara de hidrogel PDRN. Evite pele irritada e não puxe a película com força.",
    "fonteURL": "https://medicube.us/products/collagen-night-wrapping-mask",
    "fonteLabel": "Informações do fabricante"
  },
  "PDRN Pink Collagen Airy Sun Stick": {
    "oque": "Protetor solar em bastão FPS 50+ PA++++ com PDRN e colágeno hidrolisado, sem efeito esbranquiçado e sem sensação pegajosa.",
    "serve": "Protege dos raios UVA e UVB e ajuda a manter a pele hidratada, com ácido hialurônico, ceramida e vitaminas C e E. O formato em bastão facilita reaplicar ao longo do dia, inclusive sobre a maquiagem.",
    "indicado": "Proteção solar diária e reaplicação fora de casa.",
    "quando": "Durante o dia",
    "ordem": "Como última etapa da rotina da manhã, deslize o bastão de forma generosa e uniforme no rosto antes de se expor ao sol. Reaplique ao longo do dia.",
    "cuidado": "Reaplique com frequência, principalmente depois de suar ou entrar na água. Evite a área dos olhos.",
    "fonteURL": "https://goodsforyoujapan.com/en/products/medicube-pdrn-pink-collagen-airy-sun-stick-spf-50-pa",
    "fonteLabel": "Informações do produto"
  },
  "Spot Cover Patch": {
    "oque": "Adesivos ultrafinos e semitransparentes de hidrocoloide para espinhas, em dois tamanhos. Pacote com 22 unidades.",
    "serve": "Cobrem a espinha, protegem a área de atrito e sujeira e absorvem o excesso de oleosidade, ajudando a não mexer no local.",
    "indicado": "Espinhas pontuais, inclusive durante o dia sob a maquiagem.",
    "quando": "Dia ou noite",
    "ordem": "Com a pele limpa e seca, coloque o adesivo sobre a espinha e pressione levemente por 2 a 3 segundos. Troque a cada 6 a 8 horas ou quando ficar esbranquiçado.",
    "cuidado": "Não use o mesmo adesivo por mais de 24 horas e retire se houver irritação.",
    "fonteURL": "https://skin1004.com/products/tea-trica-spot-cover-patch",
    "fonteLabel": "Informações do fabricante"
  },
  "Pore+Dark Spot Brightening Cream": {
    "oque": "Creme facial leve com niacinamida 5%, ácido tranexâmico 5% e Melazero V2 1%.",
    "serve": "Ajuda a clarear manchas e uniformizar o tom da pele, melhora a aparência dos poros e hidrata sem pesar.",
    "indicado": "Manchas, marcas de espinha, tom irregular e poros aparentes.",
    "quando": "Manhã e noite",
    "ordem": "Use como última etapa da rotina, depois do tônico e do sérum. Nas áreas com poros mais aparentes, aplique uma camada extra.",
    "cuidado": "Durante o dia, finalize com protetor solar. Evite contato com os olhos e suspenda se houver irritação.",
    "fonteURL": "https://celimax.com/products/celimax-pore-dark-spot-brightening-cream-35ml",
    "fonteLabel": "Informações do fabricante"
  },
  "Deep Vita C Capsule Serum": {
    "oque": "Sérum facial leve com cápsulas de vitamina C, niacinamida, ácido hialurônico e glutationa.",
    "serve": "Ajuda a devolver o viço à pele opaca e a uniformizar a aparência do tom, com hidratação.",
    "indicado": "Pele opaca, cansada ou com tom irregular.",
    "quando": "Dia ou noite",
    "ordem": "Depois da limpeza e do tônico, aplique algumas gotas no rosto e espalhe até absorver. Siga com o hidratante.",
    "cuidado": "Evite a área dos olhos. Durante o dia, use protetor solar.",
    "fonteURL": "https://medicube.us/products/deep-vitamin-c-capsule-serum",
    "fonteLabel": "Informações do fabricante"
  },
  "TXA Niacinamide 15 Serum": {
    "oque": "Sérum leve e sem fragrância com 5% de ácido tranexâmico, 10% de niacinamida e arbutina.",
    "serve": "Ajuda a suavizar manchas e marcas de espinha, uniformizar o tom e melhorar a textura, com hidratação de ácido hialurônico.",
    "indicado": "Manchas, marcas pós-espinha e tom irregular.",
    "quando": "Dia e noite",
    "ordem": "Depois do tônico, aplique algumas gotas na área desejada e espalhe. Se a pele for seca, finalize com um creme.",
    "cuidado": "A cor pode clarear com a luz sem afetar a eficácia. Durante o dia, use protetor solar.",
    "fonteURL": "https://medicube.us/products/txa-niacinamide-serum",
    "fonteLabel": "Informações do fabricante"
  },
  "PDRN Pink Glutathione Capsule Cleansing Foam": {
    "oque": "Espuma de limpeza facial com cápsulas, PDRN, glutationa e niacinamida.",
    "serve": "Limpa poros e impurezas com uma espuma cremosa que não resseca, deixando a pele mais luminosa.",
    "indicado": "Limpeza diária, especialmente para pele opaca ou com tom irregular.",
    "quando": "Manhã e noite",
    "ordem": "Aplique uma pequena quantidade na pele úmida, massageie em movimentos circulares até formar espuma e enxágue com água morna.",
    "cuidado": "Evite contato com os olhos; se acontecer, enxágue com água.",
    "fonteURL": "https://medicube.us/products/pdrn-pink-glutathione-capsule-foam-cleanser",
    "fonteLabel": "Informações do fabricante"
  },
  "Red Succinic Acid Serum": {
    "oque": "Sérum leve com ácido succínico, BHA, niacinamida e pantenol.",
    "serve": "Ajuda a controlar a oleosidade, desobstruir os poros e suavizar espinhas e as marcas que elas deixam.",
    "indicado": "Pele oleosa, mista ou com tendência a acne.",
    "quando": "Dia e noite",
    "ordem": "Depois do tônico, aplique uma pequena quantidade no rosto ou nas áreas com espinhas e espalhe. Siga com o hidratante.",
    "cuidado": "Contém ácidos: evite a área dos olhos e use protetor solar de dia. Suspenda se houver irritação.",
    "fonteURL": "https://themedicube.co.kr/product/detail.html?product_no=1246",
    "fonteLabel": "Informações do fabricante"
  },
  "No.9 NAD+ PDRN Glow Boosting Toner": {
    "oque": "Tônico com textura de essência, PDRN de salmão (1.000 ppm), NAD+ e 50 peptídeos.",
    "serve": "Hidrata, dá viço e ajuda a melhorar a aparência de firmeza e dos poros.",
    "indicado": "Pele desidratada, opaca ou com perda de firmeza.",
    "quando": "Manhã e noite",
    "ordem": "Depois da limpeza, aplique com algodão ou com as mãos e dê leves batidinhas até absorver. Siga com sérum e hidratante.",
    "cuidado": "Evite contato com os olhos e suspenda se houver irritação.",
    "fonteURL": "https://us.numbuzin.com/products/no-9-nad-pdrn-glow-boosting-toner",
    "fonteLabel": "Informações do fabricante"
  }
};

const skinQvWrap = document.createElement("div");
skinQvWrap.innerHTML = `
  <div class="skin-qv-overlay" id="skinQvOverlay"></div>
  <div class="skin-qv" id="skinQv" role="dialog" aria-modal="true" aria-hidden="true">
    <div class="skin-qv-card">
      <button class="qv-close" id="skinQvClose" aria-label="Fechar explicação">&times;</button>
      <div class="skin-qv-left">
        <span class="skin-qv-badge" id="skinQvStock"></span>
        <div class="skin-qv-photo"><img id="skinQvPhoto" src="" alt="" /></div>
      </div>
      <div class="skin-qv-right">
        <p class="eyebrow" id="skinQvBrand"></p>
        <h3 class="qv-name" id="skinQvName"></h3>
        <span class="skin-qv-time" id="skinQvTime"></span>
        <div class="skin-qv-explain">
          <section><span>O que é</span><p id="skinQvOque"></p></section>
          <section><span>Para que serve</span><p id="skinQvServe"></p></section>
          <section><span>Quando é indicado</span><p id="skinQvIndicado"></p></section>
          <section><span>Como usar na rotina</span><p id="skinQvOrdem"></p></section>
          <section class="skin-qv-care"><span>Atenção simples</span><p id="skinQvCuidado"></p></section>
        </div>
        <div class="skin-qv-meta">
          <span id="skinQvSize"></span><strong id="skinQvPrice"></strong>
        </div>
        <div class="qv-actions skin-qv-actions">
          <button class="btn btn-gold skin-qv-action" id="skinQvAdd" type="button">+ Adicionar ao pedido</button>
          <a class="btn btn-line-dark skin-qv-action" id="skinQvWa" href="#" target="_blank" rel="noopener">${WHATSAPP_ICON}<span>Pedir agora</span></a>
          <a class="btn btn-line-dark skin-qv-action" id="skinQvNotify" href="#" target="_blank" rel="noopener">${WHATSAPP_ICON}<span>Avise-me quando voltar</span></a>
        </div>
        <p class="skin-qv-note">Guia prático de uso. Em caso de sensibilidade ou tratamento dermatológico, procure orientação profissional.</p>
      </div>
    </div>
  </div>`;
document.body.appendChild(skinQvWrap);

const skinQvEl = document.getElementById("skinQv");
const skinQvOverlay = document.getElementById("skinQvOverlay");
let skinQvNome = null, skinQvLastFocus = null;

function openSkinQuickView(card, sincronizarURL=true){
  const produto = produtoSkincareDoCard(card);
  const guia = produto && SKINCARE_GUIDE[produto.nome];
  if(!produto || !guia) return;
  metaTrack("ViewContent", produto);
  if(sincronizarURL) atualizarProdutoNaURL(produto);
  skinQvNome = produto.nome;
  skinQvLastFocus = document.activeElement;
  const disponivel = produto.disponivel;
  const descricao = card.querySelector("p:not(.skin-brand)")?.textContent.trim() || "";
  const preco = precoComPagamentoHTML(produto.preco, disponivel);
  const notify = card.querySelector(".skin-wa[data-product]");
  document.getElementById("skinQvStock").textContent = disponivel ? "Disponível" : "Esgotado";
  document.getElementById("skinQvStock").classList.toggle("is-soldout", !disponivel);
  const photo = document.getElementById("skinQvPhoto");
  photo.src = produto.foto;
  photo.alt = `${produto.marca} ${produto.nome}`;
  document.getElementById("skinQvBrand").textContent = produto.marca;
  document.getElementById("skinQvName").textContent = produto.nome;
  document.getElementById("skinQvTime").textContent = guia.quando;
  document.getElementById("skinQvOque").textContent = guia.oque;
  document.getElementById("skinQvServe").textContent = guia.serve;
  document.getElementById("skinQvIndicado").textContent = guia.indicado;
  document.getElementById("skinQvOrdem").textContent = guia.ordem;
  document.getElementById("skinQvCuidado").textContent = guia.cuidado;
  document.getElementById("skinQvSize").textContent = descricao.split("·").pop().trim();
  document.getElementById("skinQvPrice").innerHTML = preco;
  document.getElementById("skinQvAdd").hidden = !disponivel;
  const waAction = document.getElementById("skinQvWa");
  waAction.hidden = !disponivel;
  waAction.href = waProduto(produto);
  const notifyAction = document.getElementById("skinQvNotify");
  notifyAction.hidden = disponivel;
  if(notify) notifyAction.href = notify.href;
  skinQvEl.setAttribute("aria-label", `Como usar ${produto.marca} ${produto.nome}`);
  skinQvEl.classList.add("open");
  skinQvOverlay.classList.add("open");
  skinQvEl.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  document.getElementById("skinQvClose").focus();
}

function closeSkinQuickView(){
  skinQvEl.classList.remove("open");
  skinQvOverlay.classList.remove("open");
  skinQvEl.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  limparProdutoDaURL();
  if(skinQvLastFocus && skinQvLastFocus.focus) skinQvLastFocus.focus();
}

document.querySelectorAll(".skin-card").forEach(card=>{
  const produto = produtoSkincareDoCard(card);
  if(!produto || !SKINCARE_GUIDE[produto.nome]) return;
  card.addEventListener("click", e=>{
    if(e.target.closest("a, .skin-wa, .discovery-actions")) return;
    openSkinQuickView(card);
  });
});

document.getElementById("skinQvClose").addEventListener("click", closeSkinQuickView);
skinQvOverlay.addEventListener("click", closeSkinQuickView);
document.addEventListener("keydown", e=>{
  if(e.key === "Escape" && skinQvEl.classList.contains("open")) closeSkinQuickView();
});
document.getElementById("skinQvAdd").addEventListener("click", ()=>{
  if(skinQvNome){ addToCart(skinQvNome); closeSkinQuickView(); }
});

/* =====================================================================
   🃏  TILT 3D nos cards (desktop, ponteiro fino, sem reduced-motion)
   ===================================================================== */
(function initTilt(){
  return; // desativado no refino visual: o efeito 3D competia com o produto
  if(reduceMotion || !grid) return;
  if(!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
  let cur = null;
  const reset = c => { if(c) c.style.transform = ""; };
  grid.addEventListener("pointermove", e=>{
    const card = e.target.closest(".card");
    if(card !== cur){ reset(cur); cur = card; }
    if(!card) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    card.style.transform =
      `translateY(-8px) perspective(900px) rotateX(${((py-.5)*-7).toFixed(2)}deg) rotateY(${((px-.5)*7).toFixed(2)}deg)`;
    card.style.setProperty("--gx", (px*100).toFixed(1)+"%");
    card.style.setProperty("--gy", (py*100).toFixed(1)+"%");
  });
  grid.addEventListener("pointerleave", ()=>{ reset(cur); cur = null; });
})();

/* =====================================================================
   ✨  POEIRA DE OURO — canvas de partículas (hero e topo do catálogo)
   ===================================================================== */
function dustCanvas(host, {alpha=.65, dark=false, density=16}={}){
  const cv = document.createElement("canvas");
  cv.className = "fx-dust";
  host.appendChild(cv);
  const ctx = cv.getContext("2d");
  const dpr = Math.min(2, window.devicePixelRatio||1);
  let w=0, h=0, parts=[], raf=null, visible=false;

  function size(){
    w = host.clientWidth; h = host.clientHeight;
    cv.width = w*dpr; cv.height = h*dpr;
    cv.style.width = w+"px"; cv.style.height = h+"px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const n = Math.round(Math.min(90, w/density));
    parts = Array.from({length:n}, ()=>spawn(true));
  }
  function spawn(anyY){
    return {
      x: Math.random()*w,
      y: anyY ? Math.random()*h : h+8,
      r: .6 + Math.random()*1.7,
      vy: .12 + Math.random()*.4,
      amp: 14 + Math.random()*26,
      ph: Math.random()*Math.PI*2,
      tw: .4 + Math.random()*.9
    };
  }
  function tick(t){
    ctx.clearRect(0,0,w,h);
    const base = dark ? "133,102,41" : "230,200,140";
    parts.forEach((p,i)=>{
      p.y -= p.vy;
      const x = p.x + Math.sin(t*.0006 + p.ph)*p.amp*.08;
      const a = alpha * (.3 + .7*Math.abs(Math.sin(t*.001*p.tw + p.ph)));
      ctx.beginPath();
      ctx.arc(x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(${base},${a.toFixed(3)})`;
      ctx.fill();
      if(p.y < -8) parts[i] = spawn(false);
    });
    raf = requestAnimationFrame(tick);
  }
  function play(){ if(!raf && visible && !document.hidden) raf = requestAnimationFrame(tick); }
  function stop(){ if(raf){ cancelAnimationFrame(raf); raf = null; } }

  new IntersectionObserver(en=>{ visible = en[0].isIntersecting; visible ? play() : stop(); }).observe(host);
  document.addEventListener("visibilitychange", ()=>{ document.hidden ? stop() : play(); });
  window.addEventListener("resize", ()=>{ size(); }, { passive:true });
  size();
}
if(!reduceMotion){ // poeira dourada só no topo da home (removida do catálogo no refino visual)
  const heroHost = document.querySelector(".hero");
  if(heroHost) dustCanvas(heroHost, { alpha:.7, dark:false, density:16 });
}

/* =====================================================================
   🧭  NAVEGAÇÃO — busca no cabeçalho (todas as páginas) e barra inferior no celular
   ===================================================================== */
const ICON_BUSCA = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2" stroke-linecap="round"/></svg>`;
function abrirBusca(){
  let sheet = document.getElementById("searchSheet");
  if(!sheet){
    sheet = document.createElement("div");
    sheet.id = "searchSheet"; sheet.className = "search-sheet";
    sheet.setAttribute("role","dialog"); sheet.setAttribute("aria-modal","true"); sheet.setAttribute("aria-label","Buscar perfume");
    sheet.innerHTML = `
      <form class="search-bar" action="catalogo.html" role="search">
        ${ICON_BUSCA}
        <input type="search" name="q" placeholder="Nome, marca ou nota (ex.: baunilha)" autocomplete="off" aria-label="Buscar perfume">
        <button type="button" class="search-close" aria-label="Fechar busca">Fechar</button>
      </form>
      <div class="search-results" aria-live="polite"></div>`;
    document.body.appendChild(sheet);
    const input = sheet.querySelector("input"), out = sheet.querySelector(".search-results");
    const lista = PERFUMES.filter(p=>p.foto);
    const render = ()=>{
      const t = normaliza(input.value.trim());
      if(!t){ out.innerHTML = `<p class="search-hint">Experimente: <a href="catalogo.html?q=baunilha">baunilha</a> · <a href="catalogo.html?q=lattafa">Lattafa</a> · <a href="catalogo.html?q=oud">oud</a> · <a href="catalogo.html?q=citrico">cítrico</a></p>`; return; }
      const achados = lista.map(p=>[p,pontuacaoTermo(p,t)]).filter(([,n])=>n>0)
        .sort((a,b)=>Number(estaDisponivel(b[0]))-Number(estaDisponivel(a[0])) || b[1]-a[1]).map(([p])=>p);
      out.innerHTML = achados.length
        ? achados.slice(0,6).map(p=>`<a class="search-item" href="${DunaShop.productURL(p)}"><img src="${p.foto}" alt="" loading="lazy"><span><small>${p.marca||""}</small><b>${p.nome}</b></span><em>${estaDisponivel(p)?moeda(precoCartao(p.preco)):"Esgotado"}</em></a>`).join("")
          + `<a class="search-all" href="catalogo.html?q=${encodeURIComponent(input.value.trim())}">Ver ${achados.length} ${achados.length===1?"resultado":"resultados"} no catálogo →</a>`
        : `<p class="search-hint">Nada encontrado para “${DunaShop.escape(input.value.trim())}”. Tente outra nota ou marca, ou <a href="#" data-wa-busca>pergunte pra Duna no WhatsApp</a>.</p>`;
    };
    input.addEventListener("input", render);
    out.addEventListener("click", e=>{ if(e.target.closest("[data-wa-busca]")){ e.preventDefault(); window.dunaTrack?.("Contact"); window.open(waLink(`Olá, Duna! Vocês têm ${input.value.trim()}?`),"_blank","noopener"); } });
    sheet.querySelector(".search-close").addEventListener("click", fecharBusca);
    sheet.addEventListener("click", e=>{ if(e.target===sheet) fecharBusca(); });
    document.addEventListener("keydown", e=>{ if(e.key==="Escape" && sheet.classList.contains("open")) fecharBusca(); });
    render();
  }
  sheet.classList.add("open"); document.body.classList.add("no-scroll");
  setTimeout(()=>sheet.querySelector("input").focus(), 30);
}
function fecharBusca(){
  const sheet = document.getElementById("searchSheet");
  if(sheet){ sheet.classList.remove("open"); document.body.classList.remove("no-scroll"); }
}
{
  // lupa no cabeçalho
  const navEl = document.getElementById("nav");
  if(navEl && !navEl.querySelector(".nav-search")){
    const b = document.createElement("button");
    b.type = "button"; b.className = "nav-search"; b.setAttribute("aria-label","Buscar perfume");
    b.innerHTML = ICON_BUSCA;
    b.addEventListener("click", abrirBusca);
    const antes = navEl.querySelector(".btn-wa-nav") || navEl.querySelector(".nav-burger");
    navEl.insertBefore(b, antes);
    // Celular: campo de busca sempre à vista no topo (o catálogo já tem o próprio campo)
    if(!document.querySelector(".cat-search")){
      const pill = document.createElement("button");
      pill.type = "button"; pill.className = "nav-searchpill";
      pill.innerHTML = `${ICON_BUSCA}<span>Buscar perfume, marca ou nota</span>`;
      pill.addEventListener("click", abrirBusca);
      navEl.appendChild(pill);
      document.body.classList.add("has-searchpill");
    }
  }
  // barra inferior (aparece só no celular, via CSS)
  const q = new URLSearchParams(location.search);
  // A hospedagem pode servir as páginas com ou sem ".html" (ex.: /catalogo e /catalogo.html); compara sem a extensão.
  const semExt = s => s.replace(/\.html$/,"").replace(/\/$/,"");
  const pagina = semExt(location.pathname.split("/").filter(Boolean).pop() || "index");
  const naPastaProdutos = /\/produtos\//.test(location.pathname);
  const ativo = pagina==="skincare" || (naPastaProdutos && (globalThis.DUNA_SKINCARE||[]).some(p=>semExt(DunaShop.productURL(p)).endsWith("/"+pagina))) ? "skincare"
    : (pagina==="catalogo" && q.get("tipo")==="decants") || (naPastaProdutos && /-decant$/.test(pagina)) ? "decants"
    : (pagina==="catalogo" || naPastaProdutos) ? "perfumes" : "";
  const item = (key, href, label, svg) => `<a href="${href}" data-key="${key}" class="tab ${ativo===key?"is-active":""}" ${ativo===key?'aria-current="page"':""}>${svg}<span>${label}</span></a>`;
  const tabbar = document.createElement("nav");
  tabbar.className = "tabbar"; tabbar.setAttribute("aria-label","Navegação principal");
  tabbar.innerHTML =
    item("perfumes","catalogo.html","Perfumes",`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 3h6v3H9zM8 6h8l2 4v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-9z" stroke-linejoin="round"/></svg>`) +
    item("decants","catalogo.html?tipo=decants","Decants",`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M10 3h4v3h-4zM9.5 6h5v13a2.5 2.5 0 0 1-5 0z" stroke-linejoin="round"/><path d="M9.5 13h5"/></svg>`) +
    item("skincare","skincare.html","Skincare",`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M7 9h10v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" stroke-linejoin="round"/><path d="M9 9V6h6v3M10 3h4v3h-4z" stroke-linejoin="round"/><path d="M9.5 14.5c1.5 1 3.5 1 5 0" stroke-linecap="round"/></svg>`) +
    `<button type="button" class="tab" data-key="busca" data-tab-busca>${ICON_BUSCA}<span>Buscar</span></button>` +
    `<button type="button" class="tab" data-key="pedido" data-tab-pedido><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 7h12l-1 13H7L6 7z" stroke-linejoin="round"/><path d="M9 7a3 3 0 016 0" stroke-linecap="round"/></svg><span>Pedido</span><i class="tab-badge" hidden></i></button>`;
  document.body.appendChild(tabbar);
  document.body.classList.add("has-tabbar");
  tabbar.querySelector("[data-tab-busca]").addEventListener("click", abrirBusca);
  tabbar.querySelector("[data-tab-pedido]").addEventListener("click", ()=>{ if(typeof abrirCart==="function" && cartEl) abrirCart(); });

  // Indicador que desliza até a aba da página atual (e até Buscar/Pedido enquanto estiverem abertos).
  // Guarda a última aba no navegador para, na página seguinte, sair do ponto anterior e deslizar até o novo.
  const ind = document.createElement("span"); ind.className = "tab-ind"; ind.setAttribute("aria-hidden","true");
  tabbar.prepend(ind);
  const tabs = [...tabbar.querySelectorAll(".tab")];
  const idx = key => tabs.findIndex(t=>t.dataset.key===key);
  const moverPara = (i, animar=true)=>{
    tabbar.classList.toggle("ind-anim", animar);
    if(i<0){ ind.classList.remove("on"); return; }
    ind.style.transform = `translateX(${i*100}%)`; ind.classList.add("on");
    tabs.forEach((t,j)=>t.classList.toggle("is-lit", j===i));
  };
  let anterior = -1;
  try{ anterior = Number(sessionStorage.getItem("duna_tab") ?? -1); }catch(e){}
  const atual = idx(ativo);
  if(anterior>=0 && atual>=0 && anterior!==atual && !reduceMotion){
    moverPara(anterior, false);
    requestAnimationFrame(()=>requestAnimationFrame(()=>moverPara(atual, true)));
  } else moverPara(atual, false);
  try{ sessionStorage.setItem("duna_tab", String(atual)); }catch(e){}
  tabs.forEach((t,j)=>t.addEventListener("click", ()=>{
    moverPara(j, !reduceMotion);
  }));
  // quando a busca ou o pedido fecham, o indicador volta para a aba da página
  const volta = el => el && new MutationObserver(()=>{ if(!el.classList.contains("open")) moverPara(atual, !reduceMotion); })
    .observe(el, { attributes:true, attributeFilter:["class"] });
  volta(cartEl);
  const esperaBusca = new MutationObserver(()=>{ const sh=document.getElementById("searchSheet"); if(sh){ volta(sh); esperaBusca.disconnect(); } });
  esperaBusca.observe(document.body, { childList:true });
  const badge = tabbar.querySelector(".tab-badge");
  const syncBadge = ()=>{ const n = Object.values(cart||{}).reduce((a,b)=>a+b,0); badge.hidden = !n; badge.textContent = n; };
  syncBadge();
  if(cartCountEl) new MutationObserver(syncBadge).observe(cartCountEl, { childList:true, characterData:true, subtree:true });
}

/* =====================================================================
   ⬆️  VOLTAR AO TOPO + BARRA DE PROGRESSO
   ===================================================================== */
const progressBar = null; // barra de progresso removida no refino visual

const toTopBtn = document.createElement("button");
toTopBtn.className = "to-top";
toTopBtn.setAttribute("aria-label","Voltar ao topo");
toTopBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19V5M6 11l6-6 6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
document.body.appendChild(toTopBtn);
toTopBtn.addEventListener("click", ()=>window.scrollTo({ top:0, behavior: reduceMotion ? "auto" : "smooth" }));

/* =====================================================================
   🚀  INIT
   ===================================================================== */
renderGrid();

// Links individuais usados pelo catálogo da Meta e por compartilhamentos.
{
  const produtoParam = new URLSearchParams(location.search).get("produto");
  if(produtoParam){
    const cardsSkincare = [...document.querySelectorAll(".skin-card")];
    if(cardsSkincare.length){
      const card = cardsSkincare.find(el=>{
        const produto = produtoSkincareDoCard(el);
        return produto && slugProduto(produto)===produtoParam;
      });
      if(card) openSkinQuickView(card, false);
    }else{
      const produto = [...PERFUMES, ...DECANTS].find(p=>slugProduto(p)===produtoParam);
      if(produto) openQuickView(produto.nome, false);
    }
  }
}
initReveal();
onScroll();

// pré-loader: aparece só na primeira página da sessão; nas demais, entra direto
const _pre = document.getElementById("preloader");
let _preSeen = false;
try{ _preSeen = sessionStorage.getItem("duna_pre")==="1"; }catch(e){}
if(_pre && _preSeen){
  _pre.classList.add("done");
}else if(_pre){
  document.body.classList.add("no-scroll");
  let _preDone = false;
  const hidePre = ()=>{
    if(_preDone) return; _preDone = true;
    _pre.classList.add("done");
    document.body.classList.remove("no-scroll");
    try{ sessionStorage.setItem("duna_pre","1"); }catch(e){}
  };
  // mostra a marca por ~1,1s e sai — NÃO espera o vídeo/imagens (evita travar em conexão lenta)
  setTimeout(hidePre, 1100);
  // rede de segurança: se algo travar, garante a saída de qualquer forma
  setTimeout(hidePre, 4000);
}
