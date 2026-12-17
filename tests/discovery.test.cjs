const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const S=require('../shop-core.js');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'app.js'),'utf8');
const perfumes=vm.runInNewContext('('+source.match(/const PERFUMES = (\[[\s\S]*?\n\]);/)[1]+')');

test('orçamento compara com o preço exibido (preço único), incluindo o limite exato',()=>{
  // à vista 100 → preço exibido 105 (100 ÷ 0,95 = 105,26)
  assert.equal(S.matchesBudget({preco:100},105),true);
  assert.equal(S.matchesBudget({preco:100},104),false);
  assert.equal(S.matchesBudget({preco:100},104,'cartao'),false);
  assert.equal(S.matchesBudget({preco:null},250),false);
  assert.equal(S.matchesBudget({preco:500},null),true);
  assert.equal(S.budget('Infinity'),null);
});

test('kits aplicam desconto apenas ao líquido e preservam outros produtos',()=>{
  const product={decant:true,precoLiquido:20,preco:28};
  for(const [quantity,discount] of [[2,0],[3,3],[4,4],[5,10],[9,18],[10,30]]){
    const r=S.orderSummary([{product,quantity},{product:{preco:100},quantity:1}]);
    assert.equal(r.descontoDecants,discount);
    assert.equal(r.frascosDecants,quantity*8);
    assert.equal(r.totalCartao,S.cardPrice(100)+quantity*S.cardPrice(28)-S.cardPrice(discount));
    assert.equal(r.totalPix,S.pixPrice(r.totalCartao));
    assert.equal(r.total,r.totalPix);
  }
});

test('kit novo recalcula faixa junto aos decants já existentes',()=>{
  const product={decant:true,precoLiquido:20,preco:28};
  const result=S.orderSummary([{product,quantity:2},{product,quantity:3}]);
  assert.equal(result.taxa,.10);assert.equal(result.descontoDecants,10);assert.equal(result.totalCartao,5*S.cardPrice(28)-S.cardPrice(10));
});

test('centenas de perfis do quiz nunca ultrapassam orçamento nem recomendam esgotado ou body spray',()=>{
  let cases=0;
  for(const gen of ['Masculino','Feminino','Tanto faz'])for(const fam of ['Amadeirado','Floral','Gourmand','Cítrico'])for(const intensity of ['suave','equilibrado','marcante','potente'])for(const occ of ['dia','trabalho','noite','especial'])for(const budget of [150,250,400,null]){
    const result=S.rankProducts(perfumes,{gen,fam,int:intensity,occ,budget});cases++;
    for(const {p,reasons} of result){assert.notEqual(p.disponivel,false);assert.doesNotMatch(p.nome,/body spray/i);assert.ok(S.matchesBudget(p,budget));assert.ok(gen==='Tanto faz'||p.genero===gen||p.genero==='Unissex');assert.ok(reasons.length>0);}
  }
  assert.equal(cases,768);
});

test('quiz lida com ausência de estoque ou limite impossível sem excedê-lo',()=>{
  assert.deepEqual(S.rankProducts([],{gen:'Tanto faz',budget:100}),[]);
  assert.equal(S.rankProducts(perfumes,{gen:'Tanto faz',budget:1}).length,0);
});

test('CEP valida formato e rejeita entradas incompletas sem simular cotação',()=>{
  assert.ok(S.validCEP('01310-100'));assert.ok(S.validCEP('01310100'));
  assert.equal(S.validCEP('123'),false);assert.equal(S.validCEP('00000-000'),false);
  assert.equal(S.validCEP('cep01310100'),false);assert.equal(S.formatCEP('01310100'),'01310-100');
});

test('páginas próprias têm conteúdo inicial, canonical, imagem e oferta coerentes',()=>{
  const names=fs.readdirSync(path.join(root,'produtos')).filter(n=>n.endsWith('.html'));
  assert.equal(names.length,267);
  const seen=new Set();
  for(const name of names){
    const html=fs.readFileSync(path.join(root,'produtos',name),'utf8');
    const data=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.ok(html.includes('<base href="../">'));assert.ok(html.includes('<h1>'));
    assert.ok(!html.includes('id="preloader"'));assert.ok(html.includes('data-product-page='));
    assert.ok(!seen.has(data.url));seen.add(data.url);
    assert.ok(Number(data.offers.price)>0);assert.equal(data.offers.priceCurrency,'BRL');
    assert.ok(html.includes('rel="canonical" href="'+data.url+'"'));
    assert.ok(fs.existsSync(path.join(root,new URL(data.image[0]).pathname)));
    const original=perfumes.find(p=>data.name===p.marca+' '+p.nome);
    if(original){assert.equal(Number(data.offers.price),S.cardPrice(original.preco));assert.equal(data.offers.availability.endsWith('OutOfStock'),original.disponivel===false);}
  }
  const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
  for(const url of seen)assert.ok(sitemap.includes(url));
});

test('links estáticos e imagens de páginas geradas resolvem sob a raiz do site',()=>{
  for(const name of fs.readdirSync(path.join(root,'produtos'))){
    const html=fs.readFileSync(path.join(root,'produtos',name),'utf8');
    for(const [,value] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
      if(/^(https?:|#|data:)/.test(value)||value==='../')continue;
      const local=value.split(/[?#]/)[0];if(!local)continue;
      assert.ok(fs.existsSync(path.join(root,local)),`${name}: ${value}`);
    }
  }
});

test('textos fixos das páginas batem com as regras de shop-core.js',()=>{
  const catalogo=fs.readFileSync(path.join(root,'catalogo.html'),'utf8');
  const skincare=fs.readFileSync(path.join(root,'skincare.html'),'utf8');
  // faixas de desconto mostradas no catálogo
  const faixas=[...catalogo.matchAll(/<b>(\d+)[^<]*<\/b><em>(\d+)% OFF<\/em>/g)].map(m=>({min:+m[1],rate:+m[2]/100}));
  assert.deepEqual(faixas.sort((a,b)=>b.min-a.min),S.DECANT_TIERS,'faixas em catalogo.html diferentes de DECANT_TIERS');
  // mensagens de progresso do carrinho usam os mesmos limites
  for(const {min} of S.DECANT_TIERS) assert.match(source,new RegExp(`qtd<${min}\\b`),`app.js sem limite ${min} nas mensagens de progresso`);
  // o cliente não vê o preço do vidrinho, só que ele vem incluso
  assert.doesNotMatch(catalogo,/vidrinho[^.]*?R\$/,'o preço do vidrinho não aparece para o cliente (decisão de 30/11/2026)');
  // quantidade de skincare
  const cards=(skincare.match(/class="skin-card/g)||[]).length;
  assert.match(skincare,new RegExp(`>${cards} produtos de skincare<`),'contagem em skincare.html');
  assert.match(source,new RegExp(`"${cards} produtos de skincare"`),'contagem de skincare em app.js');
  // Preço único = à vista ÷ 0,95, arredondado ao real mais próximo
  assert.equal(S.cardPrice(100),105); assert.equal(S.cardPrice(279),294);
});

test('todos os skincare possuem guia completo, fonte e página com finalidade e uso',()=>{
  const guide=vm.runInNewContext('('+source.match(/const SKINCARE_GUIDE = (\{[\s\S]*?\n\});/)[1]+')');
  const sandbox={};vm.runInNewContext(fs.readFileSync(path.join(root,'skincare-data.js'),'utf8'),sandbox);
  const products=sandbox.DUNA_SKINCARE;
  assert.equal(products.length,25);
  for(const p of products){
    const g=guide[p.nome];assert.ok(g,p.nome);
    for(const key of ['oque','serve','indicado','quando','ordem','cuidado','fonteURL'])assert.ok(g[key]?.length>5,`${p.nome}: ${key}`);
    assert.equal(new URL(g.fonteURL).protocol,'https:');
    const html=fs.readFileSync(path.join(root,S.productURL(p)),'utf8');
    assert.ok(html.includes(S.escape(g.oque)));assert.ok(html.includes(S.escape(g.serve)));assert.ok(html.includes(S.escape(g.ordem)));assert.ok(html.includes(S.escape(g.fonteURL)));
  }
  for(const name of ['PDRN Pink Collagen Gel Mask','No.9 NAD+ Bio Lifting-sil Full Face Mask']){
    const p=products.find(p=>p.nome===name);assert.match(p.tamanho,/4/);assert.match(guide[name].oque,/Caixa com 4/);
  }
});

 test('novidades de novembro têm foto, preço e designers sem decants',()=>{
  const expected={'Gris':479,'Hawas Kobra':319,'Emir Noir':329,'Hawas Thunder':379,'Club de Nuit Woman':349,'La Vie Est Belle':799,'Lady Million':629,'212 VIP Black':629,'Sauvage EDP':1099};
  for(const name of Object.keys(expected)){
    const p=perfumes.find(p=>p.nome===name);assert.ok(p,name);
    assert.ok(Number.isFinite(p.preco) && p.preco > 0, name);assert.equal(p.disponivelDecant,p.colecao!=='designer');
    if(p.colecao!=='designer') assert.equal(p.precoDecantBase,p.preco); // o decant segue o preço da Central; preço fixo aqui travava a sincronizaçãoassert.equal(p.selo,'Novo');
    assert.ok(fs.existsSync(path.join(root,p.foto)));
  }
  for(const name of ['La Vie Est Belle','Lady Million','212 VIP Black','Sauvage EDP'])assert.equal(perfumes.find(p=>p.nome===name).colecao,'designer');
});

test('preço único = à vista ÷ 0,95; Pix = preço − 5%; 3x sem juros sobre o preço exibido',()=>{
  assert.equal(S.cardPrice(389),409);   // Club de Nuit Iconic: à vista 389 → R$ 409
  assert.equal(S.pixPrice(409),388.55); // 5% exatos sobre o preço exibido
  assert.equal(S.installment(409),136.33);
  assert.equal(S.cardPrice(339),357);
  assert.equal(S.cardPrice(76.076),80);
  assert.equal(S.cardPrice(95),100);
  assert.equal(S.cardPrice(0.10),0);
  const dois=S.orderSummary([{product:{preco:339},quantity:2}]);
  assert.equal(dois.totalCartao,714); assert.equal(dois.totalPix,678.3); assert.equal(dois.economiaPix,35.7); assert.equal(dois.parcela,238);
  for(const quantity of [1,3,5,10]){
    const r=S.orderSummary([{product:{preco:29,precoLiquido:21,decant:true},quantity},{product:{preco:339},quantity:2}]);
    assert.equal(r.totalCartao,Math.round((S.cardPrice(29)*quantity+714-S.cardPrice(r.descontoDecants))*100)/100);
    assert.equal(r.totalPix,Math.round(r.totalCartao*95)/100);
    // Pix nunca fica mais de R$ 0,50 por item acima do valor à vista da Central (efeito do arredondamento)
  }
});
