/* Regras compartilhadas entre catálogo, quiz, kits e testes. Sem dependências. */
(function(root){
  const normalize = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const slug = value => normalize(value).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const money = value => Number(value).toLocaleString("pt-BR", {style:"currency",currency:"BRL"});
  // Regras comerciais: fonte única. app.js, gerador de páginas e testes leem daqui.
  // Preço único (29/11/2026): o site mostra UM preço, que vale em até 3x sem juros.
  // Pagando no Pix o cliente ganha 5% off sobre esse preço.
  // A Central continua guardando o valor à vista; preço = à vista ÷ 0,95, arredondado ao real.
  const PIX_DISCOUNT_PCT = 5;
  const INSTALLMENTS = 3;                  // parcelas sem juros sobre o preço exibido
  const CARD_MARKUP_PCT = PIX_DISCOUNT_PCT; // nome antigo, mantido para scripts que ainda leem
  const BOTTLE_PRICE = 8;                  // vidrinho de decant, qualquer volume
  const DECANT_TIERS = [{min:10,rate:.15},{min:5,rate:.10},{min:3,rate:.05}]; // desconto no líquido por qtd de decants
  const cents = value => Math.round(Number(value)*100)/100;
  const cardPrice = value => Math.round(Number(value)/(1-PIX_DISCOUNT_PCT/100)); // preço exibido
  const price = cardPrice;
  const pixPrice = shown => cents(Number(shown)*(1-PIX_DISCOUNT_PCT/100));          // preço exibido − 5%
  const installment = shown => cents(Number(shown)/INSTALLMENTS);                  // valor de cada parcela
  const decantRate = qty => (DECANT_TIERS.find(t=>qty>=t.min)||{rate:0}).rate;
  const budget = value => Number.isFinite(Number(value)) && Number(value)>0 ? Number(value) : null;
  // Orçamento compara com o preço exibido (o mesmo do card). O 3º argumento ficou só por compatibilidade.
  const matchesBudget = (product, max) => !budget(max) || (typeof product.preco==="number" && product.preco>0 && cardPrice(product.preco)<=budget(max));
  const cep = value => String(value || "").replace(/\D/g, "");
  const validCEP = value => /^\d{5}-?\d{3}$/.test(String(value || "").trim()) && !/^(\d)\1{7}$/.test(cep(value));
  const formatCEP = value => cep(value).slice(0,8).replace(/^(\d{5})(\d)/, "$1-$2");
  // Preserve the published address after correcting the Numbuzin applicator's identity.
  const productURL = product => product.marca === "Numbuzin" && product.nome === "No.9 NMN Retinol Lift Eye Cream"
    ? "produtos/numbuzin-no-9-nad-bio-lifting-essence.html"
    : `produtos/${slug((product.marca ? product.marca+" " : "")+(product.decant ? product.base+" Decant" : product.nome))}.html`;
  function orderSummary(entries, bottle=BOTTLE_PRICE){
    let outros=0, liquidoDecants=0, frascosDecants=0, qtdDecants=0, subtotalCartao=0, outrosPreco=0, decantsPreco=0;
    for(const {product:p,quantity:q} of entries){
      if(!p || !Number.isInteger(q) || q<1 || !(p.preco>0)) continue;
      subtotalCartao+=cardPrice(p.preco)*q;
      if(p.decant && Number.isFinite(p.precoLiquido)){
        qtdDecants+=q; liquidoDecants+=p.precoLiquido*q; frascosDecants+=bottle*q; decantsPreco+=cardPrice(p.preco)*q;
      }else{ outros+=p.preco*q; outrosPreco+=cardPrice(p.preco)*q; }
    }
    const taxa = decantRate(qtdDecants);
    const descontoDecants=Math.round(liquidoDecants*taxa);
    const totalCartao=cents(subtotalCartao-cardPrice(descontoDecants)); // preço exibido, vale em até 3x
    const totalPix=pixPrice(totalCartao);                               // 5% OFF no Pix
    return {outros,liquidoDecants,frascosDecants,qtdDecants,taxa,descontoDecants,
      subtotal:subtotalCartao, outrosPreco, decantsPreco, descontoDecantsPreco:cardPrice(descontoDecants),
      totalCartao, totalPix, economiaPix:cents(totalCartao-totalPix), parcela:installment(totalCartao),
      total:totalPix};
  }
  // Grupos de cheiros do quiz: palavras procuradas nas notas, na inspiração e no acorde de cada perfume.
  const NOTE_GROUPS = {
    baunilha:   {label:"baunilha e doces",      fam:"Gourmand",   words:["baunilha","caramelo","pralin","mel","tonka","acucar","marshmallow","leite","creme","doce","toffee"]},
    cafe:       {label:"café e chocolate",      fam:"Gourmand",   words:["cafe","chocolate","cacau","qahwa"]},
    flores:     {label:"rosa e flores",         fam:"Floral",     words:["rosa","jasmim","peonia","flor","flores","lirio","violeta","gardenia","tuberosa","ylang","iris","frisia","fresia","lilas","hibisco","floral"]},
    frutas:     {label:"frutas",                fam:"Floral",     words:["maca","pera","lichia","abacaxi","frutas","cassis","pessego","manga","morango","framboesa","ameixa","coco","figo","frutado","tamara","tropical"]},
    citricos:   {label:"cítricos",              fam:"Cítrico",    words:["bergamota","limao","mandarina","toranja","laranja","lima","neroli","citric","petitgrain","yuzu"]},
    frescor:    {label:"marinho e verde",       fam:"Cítrico",    words:["marinh","aquatic","cha verde","cha branco","folha","menta","hortela","lavanda","verde","ozonic","aromatic","gengibre"]},
    madeiras:   {label:"madeiras e oud",        fam:"Amadeirado", words:["cedro","sandalo","vetiver","oud","madeira","amadeirad","patchouli","musgo","betula","cashmeran","guaiaco"]},
    especiarias:{label:"especiarias e âmbar",   fam:"Oriental",   words:["canela","acafrao","cardamomo","pimenta","ambar","incenso","tabaco","couro","cravo","noz-moscada","especiad","labdano","conhaque"]}
  };
  const productText = p => normalize([p.nome,p.inspiracao,p.acorde,p.familia,p.desc,p.notas&&p.notas.topo,p.notas&&p.notas.coracao,p.notas&&p.notas.fundo].join(" "));
  const matchedNoteGroups = (p, keys=[]) => { const t=productText(p); return keys.filter(k=>NOTE_GROUPS[k] && NOTE_GROUPS[k].words.some(w=>t.includes(w))); };
  function rankProducts(products, answers){
    const notes = Array.isArray(answers.notes) ? answers.notes.filter(k=>NOTE_GROUPS[k]) : [];
    const scale=["suave","equilibrado","marcante","potente"];
    return products.filter(p=>p.disponivel!==false && !/body spray/i.test(p.nome) && matchesBudget(p, answers.budget) && (answers.gen==="Tanto faz" || p.genero===answers.gen || p.genero==="Unissex"))
      .map(p=>{
        let score=p.genero===answers.gen ? 6 : 4;
        const reasons=[];
        if(notes.length){
          const hit=matchedNoteGroups(p,notes);
          score+=hit.length*4;
          if(hit.length) reasons.push(`Tem ${hit.map(k=>NOTE_GROUPS[k].label).join(" e ")}, que você escolheu.`);
          if(notes.some(k=>NOTE_GROUPS[k].fam===p.familia)) score+=1;
        }else if(p.familia===answers.fam){score+=5; reasons.push(`Família ${p.familia.toLowerCase()}, como você escolheu.`);}
        const distance=Math.abs(scale.indexOf(p.intensidade)-scale.indexOf(answers.int));
        if(distance===0){score+=3;reasons.push(`Intensidade ${p.intensidade}, conforme sua preferência.`);}else if(distance===1) score+=1.5;
        if(p.ocasiao===answers.occ){score+=2; reasons.push("Ocasião de uso compatível com a sua escolha.");}
        else if(["dia","trabalho"].includes(answers.occ) && p.periodo==="Versátil"){score+=.5; reasons.push("Perfil versátil para acompanhar a rotina.");}
        if(budget(answers.budget)) reasons.push(`Dentro do seu limite de ${money(answers.budget)}.`);
        if(!reasons.length) reasons.push("Uma alternativa disponível para o perfil escolhido; confira as notas antes de decidir.");
        return {p,score,reasons};
      }).sort((a,b)=>b.score-a.score || (a.p.preco||Infinity)-(b.p.preco||Infinity) || a.p.nome.localeCompare(b.p.nome,"pt-BR"));
  }
  function promotion(p){
    if(!p || p.disponivel===false || !(p.precoAnterior>p.preco) || !(p.preco>0) || Math.round(p.preco*100)!==Math.round(p.precoPromocional*100)) return null;
    return {before:p.precoAnterior, percent:Math.floor((1-p.preco/p.precoAnterior)*100+1e-8)};
  }
  function promotionHTML(p){
    const offer=promotion(p);
    return offer ? `<span class="promo-line"><span class="promo-badge">${Math.floor((1-cardPrice(p.preco)/cardPrice(offer.before))*100+1e-8)}% OFF</span><s class="promo-before">${money(cardPrice(offer.before))}</s></span>` : "";
  }
  const api={NOTE_GROUPS,matchedNoteGroups,productText,promotion,promotionHTML,PIX_DISCOUNT_PCT,INSTALLMENTS,price,pixPrice,installment,cents,CARD_MARKUP_PCT,BOTTLE_PRICE,DECANT_TIERS,cardPrice,decantRate,normalize,slug,escape,money,budget,matchesBudget,cep,validCEP,formatCEP,productURL,orderSummary,rankProducts};
  root.DunaShop=api;
  if(typeof module!=="undefined") module.exports=api;
})(typeof globalThis!=="undefined" ? globalThis : this);
