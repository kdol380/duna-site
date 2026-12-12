const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname,'..');
const app = fs.readFileSync(path.join(root,'app.js'),'utf8');
const skin = fs.readFileSync(path.join(root,'skincare.html'),'utf8');
const links = JSON.parse(fs.readFileSync(path.join(root,'dados/central-vinculos.json')));
const S = require('../shop-core.js');
const lib = import('../scripts/lib/central-sync.mjs');
async function fixture() {
  const {perfumeLiteral} = await lib;
  const perfumes = perfumeLiteral(app).products;
  const ctx={};vm.runInNewContext(fs.readFileSync(path.join(root,'skincare-data.js'),'utf8'),ctx);
  const all=[...perfumes,...ctx.DUNA_SKINCARE];
  return {version:1,products:links.map(l=>{
    const p=all.find(p=>p.nome===l.nome);
    assert.ok(p,l.nome);
    return {id:l.id,price:p.preco,available:p.disponivel!==false};
  })};
}
function decants(source) {
  const perfumes=vm.runInNewContext('('+source.match(/const PERFUMES = (\[[\s\S]*?\n\]);/)[1]+')');
  const code=source.slice(source.indexOf('const DECANT_FRASCO ='),source.indexOf('const colNav ='));
  return JSON.parse(JSON.stringify(vm.runInNewContext(code+';DECANTS.map(p=>({nome:p.nome,preco:p.preco,disponivel:p.disponivel,opcoes:p.opcoes}))',{DunaShop:S,PERFUMES:perfumes,ehBodySpray:p=>/body spray/i.test(p.nome)})));
}
test('vínculos cobrem 145 IDs únicos e lote sem mudanças não reescreve arquivos',async()=>{
  const {synchronize}=await lib;
  const result=synchronize(app,skin,links,await fixture());
  assert.equal(links.length,145);assert.equal(new Set(links.map(l=>l.id)).size,145);
  assert.equal(result.app,app);assert.equal(result.skin,skin);assert.equal(result.changes.length,0);
});
test('preço com centavos e estoque zero alteram só dados comerciais; base do decant acompanha o frasco',async()=>{
  const {synchronize,perfumeLiteral}=await lib,payload=await fixture();
  const link=links.find(l=>l.nome==='Divine');
  Object.assign(payload.products.find(p=>p.id===link.id),{price:479.9,available:false});
  const result=synchronize(app,skin,links,payload);
  const p=perfumeLiteral(result.app).products.find(p=>p.nome==='Divine');
  const before=perfumeLiteral(app).products.find(p=>p.nome==='Divine');
  assert.equal(p.preco,479.9);assert.equal(p.disponivel,false);
  assert.equal(p.precoDecantBase,479.9);assert.equal(p.disponivelDecant,before.disponivelDecant);
  const outros=s=>decants(s).filter(d=>d.nome!=='Divine · Decant');
  assert.deepEqual(outros(result.app),outros(app));
  assert.equal(decants(result.app).find(d=>d.nome==='Divine · Decant').disponivel,decants(app).find(d=>d.nome==='Divine · Decant').disponivel);
  assert.equal(result.skin,skin);assert.equal(result.changes.length,1);
  assert.equal(result.changes[0].depois.precoDecantBase,479.9);
  assert.equal(JSON.stringify({...p,preco:before.preco,disponivel:before.disponivel,precoDecantBase:before.precoDecantBase}),JSON.stringify(before));
  assert.equal(synchronize(result.app,skin,links,payload).changes.length,0);
});
test('decant desatualizado é corrigido mesmo sem mudança no frasco; perfume sem decant não ganha preço de decant',async()=>{
  const {synchronize,perfumeLiteral}=await lib,payload=await fixture();
  const dalal=perfumeLiteral(app).products.find(p=>p.nome==='Dalal');
  const stale=app.replace(/(nome:"Dalal"[\s\S]*?precoDecantBase:)\d+/,'$1'+(dalal.preco+20));
  assert.notEqual(stale,app);
  const fixed=synchronize(stale,skin,links,payload);
  assert.equal(fixed.app,app);assert.equal(fixed.changes.length,1);
  const vip=links.find(l=>l.nome==='212 VIP Rosé');
  payload.products.find(p=>p.id===vip.id).price=799;
  const r=synchronize(app,skin,links,payload);
  const p=perfumeLiteral(r.app).products.find(p=>p.nome==='212 VIP Rosé');
  assert.equal(p.preco,799);assert.equal(p.precoDecantBase,undefined);
});
test('skincare esgota e repõe com botão, selo, preço e centavos coerentes',async()=>{
  const {synchronize}=await lib,payload=await fixture();
  const link=links.find(l=>l.nome==='Deep Vita C Pad');
  const row=payload.products.find(p=>p.id===link.id);
  Object.assign(row,{price:199.9,available:false});
  const zero=synchronize(app,skin,links,payload);
  assert.match(zero.skin,/<s>R\$ 199,90<\/s> · Esgotado/);
  assert.match(zero.skin,/data-product="Medicube Deep Vita C Pad"/);
  row.available=true;
  const replenished=synchronize(zero.app,zero.skin,links,payload);
  assert.match(replenished.skin,/<strong class="skin-price">R\$ 199,90<\/strong><button/);
  assert.doesNotMatch(replenished.skin,/data-product="Medicube Deep Vita C Pad"/);
});
test('respostas vazias, incompletas, duplicadas, extras e preços inválidos impedem toda a publicação',async()=>{
  const {synchronize}=await lib;
  for(const price of [0,-1,null,'199',NaN,Infinity,1.123]) {
    const p=await fixture();p.products[0].price=price;
    assert.throws(()=>synchronize(app,skin,links,p));
  }
  for(const mutate of [p=>p.products.pop(),p=>p.products.push(p.products[0]),p=>p.products.push({id:'novo',price:123,available:true}),p=>p.products=[],p=>p.version=2,p=>p.products[0].available=null]) {
    const p=await fixture();mutate(p);assert.throws(()=>synchronize(app,skin,links,p));
  }
  assert.throws(()=>synchronize(app,skin,[...links,links[0]],{version:1,products:[]}));
});
test('nomes da Central não alteram identidade, descrições nem fotos do site',async()=>{
  const {synchronize}=await lib,payload=await fixture();
  payload.products.forEach(p=>{p.name='nome alterado';p.brand='outra marca';});
  assert.equal(synchronize(app,skin,links,payload).app,app);
});

test('cada perfume vinculado esgota e repõe, inclusive disponibilidade omitida, sem mudar vizinhos ou decants',async()=>{
  const {synchronize,perfumeLiteral}=await lib;
  const baseline=perfumeLiteral(app).products;
  for(const link of links.filter(l=>l.tipo==='perfume')){
    const payload=await fixture(),row=payload.products.find(p=>p.id===link.id);
    const before=baseline.find(p=>p.nome===link.nome);
    row.available=!(before.disponivel!==false);
    const changed=synchronize(app,skin,links,payload);
    const after=perfumeLiteral(changed.app).products;
    for(let i=0;i<baseline.length;i++){
      const expected=baseline[i].nome===link.nome?{...baseline[i],disponivel:row.available}:baseline[i];
      assert.deepEqual(JSON.parse(JSON.stringify(after[i])),JSON.parse(JSON.stringify(expected)),link.nome);
    }
    assert.deepEqual(decants(changed.app),decants(app),link.nome);
    assert.equal(synchronize(changed.app,skin,links,payload).app,changed.app);
    row.available=before.disponivel!==false;
    const restored=synchronize(changed.app,skin,links,payload);
    assert.equal(perfumeLiteral(restored.app).products.find(p=>p.nome===link.nome).disponivel,row.available);
  }
});
