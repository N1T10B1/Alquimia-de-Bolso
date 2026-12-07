// Gera as peças da página do itch.io (v2 "caderno da botica"). Rodar: node itch/caderno/montar-pecas.cjs
// Depois: converter para .jpg sobre #efe2c4 e empilhar titulo-1/2/3 em cima de tira/fregueses/livro-caixa (convert -append); titulo-4 vira titulo-jogar.
const { chromium } = require('playwright');
const R = 'file:///home/user/alquimia-de-bolso/';
const OUT = '/home/user/alquimia-de-bolso/itch/caderno/';
const base = `
@font-face{font-family:G;src:url(${R}fonts/grenze-gotisch-latin-wght-normal.woff2)}
@font-face{font-family:Gz;src:url(${R}fonts/grenze-latin-600-normal.woff2)}
@font-face{font-family:A;src:url(${R}fonts/alegreya-sans-latin-400-normal.woff2)}
@font-face{font-family:A;font-style:italic;src:url(${R}fonts/alegreya-sans-latin-400-italic.woff2)}
@font-face{font-family:A;font-weight:700;src:url(${R}fonts/alegreya-sans-latin-700-normal.woff2)}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:transparent;width:960px}
body{font-family:A;color:#2b1e16}
#p{width:960px;position:relative}
.paper{background:#f6ead0;background-image:radial-gradient(ellipse at 30% 20%,rgba(255,255,255,.35),transparent 60%),radial-gradient(ellipse at 80% 90%,rgba(140,90,40,.18),transparent 55%);border:2px solid #6b4a2e;box-shadow:inset 0 0 40px rgba(120,70,30,.25),0 3px 0 #c9b28a}
`;
const T = {
pt:{
 carta:{h:'Minha querida aprendiz,',ps:[
  'Quarenta anos atrás deste balcão e nunca anotei uma receita. Estava tudo aqui, na cabeça. Agora a botica é sua, e o caderno que deixei está em branco.',
  'Ninguém vai pedir a poção pelo nome. Vão contar o problema: a mina escura, o joelho que range, o papagaio que rouba. Escute com atenção, jogue duas cartas no caldeirão e anote o que der certo.',
  'O aluguel vence todo dia. A Zuleica passa à noite com a carroça, se faltar ingrediente.',
  'Ah, e se o gato aparecer: ele paga em peixe. Aceite.'],
  s:'Com carinho,', n:'Benvinda', pp:'P.S.: fui ver o mar.'},
 heads:{h1:'Do pedido ao caderno',h2:'Quem bate à porta',h3:'O livro-caixa da demo',h4:'Abra a botica'},
 heads_sub:{h1:'como a botica funciona, em quatro quadros',h2:'nove fregueses, cada um com seu jeito de pedir',h3:'o que você leva para casa',h4:'no navegador, no Windows ou no celular'},
 tira:['Cirilo chega com um problema. Ele não sabe o nome da poção, só o que precisa.','Duas cartas no caldeirão. Cada ingrediente puxa para um lado.','Deu certo? A receita vai para o caderno, e o caderno começa a ter páginas.','Acertou! A Vovó Quitéria sai feliz, e a fama da botica cresce.'],
 fregs:[
  ['vovo-quiteria','Vovó Quitéria','Trouxe bolo de fubá para você, querida. E um pedido:'],
  ['anao-baltazar','Baltazar, o anão','Bah! Vim direto da mina, nem lavei as mãos.'],
  ['fada-lumi','Lumi, a fada','Psiu! Cheguei pela janela, desculpa o pó de fada.'],
  ['bruxa-ofelia','Ofélia, a bruxa','Não conte para o conselho das bruxas que eu comprei poção pronta, sim?'],
  ['cavaleiro-tadeu','Tadeu, o cavaleiro','O rei me mandou aqui com uma lista. Bem, com um pedido:'],
  ['bardo-cirilo','Cirilo, o bardo','Compus uma balada sobre a sua loja. Mas antes:'],
  ['elfo-anselmo','Anselmo, o elfo','Viajei três luas para chegar aqui. Escute:'],
  ['pirata-dorotea','Dorotéia, a pirata','Deixei o papagaio no navio para ele não roubar nada.'],
  ['gato-falante','Bartolomeu, o gato','Derrubei três frascos da sua prateleira só para chamar atenção.']],
 zul:'E à noite, a carroça da Zuleica, a mercadora, com ingredientes para o dia seguinte.',
 livro:{t:'Livro-caixa',sub:'Demo · edição de inverno',rows:[['Dias de botica','5'],['Receitas para descobrir','12'],['Ingredientes no herbário','8'],['Fregueses na porta','9'],['Mercadora à noite','1'],['Tempo de jogo','20 a 40 minutos'],['Idiomas','PT · EN'],['Onde jogar','navegador, Windows, Android'],['Preço','grátis']],tot:'Saldo',totv:'uma botica inteira',sel:'Sua mestra deixa uma carta no fim.'}
},
en:{
 carta:{h:'My dear apprentice,',ps:[
  'Forty years behind this counter and I never wrote a recipe down. It was all up here, in my head. Now the apothecary is yours, and the notebook I left you is blank.',
  'Nobody will ask for a potion by name. They will tell you their trouble: the dark mine, the creaky knee, the thieving parrot. Listen closely, put two cards in the cauldron and write down what works.',
  'Rent is due every day. Zuleica comes by at night with her cart, if you run out of ingredients.',
  'Oh, and if the cat shows up: he pays in fish. Take it.'],
  s:'With love,', n:'Benvinda', pp:'P.S.: I went to see the sea.'},
 heads:{h1:'From request to notebook',h2:'Who knocks at the door',h3:'The demo ledger',h4:'Open the shop'},
 heads_sub:{h1:'how the shop works, in four panels',h2:'nine customers, each with their own way of asking',h3:'what you take home',h4:'in your browser, on Windows or on your phone'},
 tira:['Cirilo shows up with a problem. He doesn’t know the potion’s name, only what he needs.','Two cards in the cauldron. Each ingredient pulls its own way.','It worked? The recipe goes in the notebook, and the notebook starts to fill.','Got it! Granny Quitéria leaves happy, and the shop’s fame grows.'],
 fregs:[
  ['vovo-quiteria','Granny Quitéria','I brought you some cornbread, dear. And a request:'],
  ['anao-baltazar','Baltazar the Dwarf','Bah! Came straight from the mine, didn’t even wash my hands.'],
  ['fada-lumi','Lumi the Fairy','Psst! I came in through the window, sorry about the fairy dust.'],
  ['bruxa-ofelia','Ofélia the Witch','Don’t tell the witches’ council I bought a ready-made potion, will you?'],
  ['cavaleiro-tadeu','Tadeu the Knight','The king sent me here with a list. Well, with a request:'],
  ['bardo-cirilo','Cirilo the Bard','I composed a ballad about your shop. But first:'],
  ['elfo-anselmo','Anselmo the Elf','I traveled three moons to get here. Listen:'],
  ['pirata-dorotea','Dorotéia the Pirate','I left the parrot on the ship so it wouldn’t steal anything.'],
  ['gato-falante','Bartolomeu the Talking Cat','I knocked three flasks off your shelf just to get attention.']],
 zul:'And at night, Zuleica the Merchant’s cart, with ingredients for the next day.',
 livro:{t:'Ledger',sub:'Demo · winter edition',rows:[['Days in the shop','5'],['Recipes to discover','12'],['Ingredients in the herbal','8'],['Customers at the door','9'],['Night merchant','1'],['Playtime','20 to 40 min'],['Languages','PT · EN'],['Where to play','browser, Windows, Android'],['Price','free']],tot:'Balance',totv:'a whole apothecary',sel:'Your mistress leaves a letter at the end.'}
}};

function carta(t){const c=t.carta;return `<style>${base}
#p{height:auto;padding:30px 40px}
.sheet{position:relative;padding:70px 90px 60px;transform:rotate(-1.2deg);background:url(${R}assets/gameover/carta.webp) center/100% 100% no-repeat;min-height:780px}
h1{font-family:G;font-weight:500;font-size:46px;color:#7a2a1e;margin-bottom:18px}
p{font-family:A;font-style:italic;font-size:25px;line-height:1.42;margin-bottom:14px}
.s{text-align:right;margin-top:10px;font-size:25px;font-style:italic}
.n{text-align:right;font-family:G;font-size:58px;color:#2b1e16;margin-top:-6px}
.pp{font-size:21px;font-style:italic;color:#6b4a2e;margin-top:6px}
.selo{position:absolute;right:40px;bottom:-30px;width:130px;transform:rotate(12deg)}
</style><div id=p><div class=sheet><h1>${c.h}</h1>${c.ps.map(x=>`<p>${x}</p>`).join('')}<div class=s>${c.s}</div><div class=n>${c.n}</div><div class=pp>${c.pp}</div></div></div>`}

function head(txt,sub){return `<style>${base}
#p{padding:10px 0 6px;text-align:center}
h1{font-family:G;font-weight:600;font-size:60px;color:#a8322a;line-height:1;text-shadow:0 2px 0 rgba(43,30,22,.15)}
.d{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:6px}
.d i{height:2px;width:170px;background:linear-gradient(90deg,transparent,#6b4a2e)}
.d i:last-child{transform:scaleX(-1)}
.d span{font-family:A;font-style:italic;font-size:24px;color:#6b4a2e}
</style><div id=p><h1>${txt}</h1><div class=d><i></i><span>${sub}</span><i></i></div></div>`}

const crops=[['captura-1.jpg','14% 30%'],['captura-3.jpg','50% 22%'],['captura-5.jpg','18% 14%'],['captura-2.jpg','50% 25%']];
function tira(t){return `<style>${base}
#p{padding:18px;display:grid;grid-template-columns:1fr 1fr;gap:22px}
.q{background:#fff8e6;border:3px solid #2b1e16;padding:8px;box-shadow:4px 5px 0 rgba(43,30,22,.35);position:relative}
.q:nth-child(1){transform:rotate(-.8deg)}.q:nth-child(2){transform:rotate(.7deg)}.q:nth-child(3){transform:rotate(.5deg)}.q:nth-child(4){transform:rotate(-.6deg)}
.img{height:290px;border:2px solid #2b1e16;background-size:175%;}.q:nth-child(3) .img{background-size:330%}
.n{position:absolute;top:-4px;left:-4px;background:#a8322a;color:#f6ead0;font-family:G;font-size:32px;width:46px;height:46px;display:flex;align-items:center;justify-content:center;border:3px solid #2b1e16;border-radius:50%}
.c{font-family:A;font-size:21px;line-height:1.3;padding:10px 6px 4px;min-height:66px}
</style><div id=p>${t.tira.map((c,i)=>`<div class=q><div class=img style="background-image:url(${R}itch/capturas/${crops[i][0]});background-position:${crops[i][1]}"></div><div class=n>${i+1}</div><div class=c>${c}</div></div>`).join('')}</div>`}

function fregs(t){return `<style>${base}
#p{padding:16px 14px 10px}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.f{position:relative;padding:12px 12px 14px;text-align:center}
.f:nth-child(3n+1){transform:rotate(-1deg)}.f:nth-child(3n+2){transform:rotate(.6deg)}.f:nth-child(3n){transform:rotate(-.4deg)}
.ph{height:250px;background:#e7d3a8;border:2px solid #6b4a2e;overflow:hidden;position:relative;background-image:radial-gradient(circle at 50% 40%,#f3e2bb,#d6bb86)}
.ph img{position:absolute;left:50%;top:6px;width:200px;transform:translateX(-50%)}
.nm{font-family:G;font-size:31px;color:#a8322a;margin:10px 0 4px;line-height:1}
.qt{font-family:A;font-style:italic;font-size:19.5px;line-height:1.3}
.pin{position:absolute;top:-8px;left:50%;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#e46a5a,#7a1e16);box-shadow:0 2px 2px rgba(0,0,0,.4)}
.z{font-family:A;font-style:italic;font-size:21px;text-align:center;margin-top:18px;color:#4a3526}
</style><div id=p><div class=g>${t.fregs.map(([id,n,q])=>`<div class="f paper"><span class=pin></span><div class=ph><img src="${R}assets/clientes/${id}-neutro.webp"></div><div class=nm>${n}</div><div class=qt>“${q}”</div></div>`).join('')}</div><div class=z>${t.zul}</div></div>`}

function livro(t){const L=t.livro;const Y=[162,208,247,287,326,366,407,446,486,527,567,607,648,687,728,769,810];
const band=(k,html,cls='')=>`<div class="r ${cls}" style="top:${Y[k]}px;height:${Y[k+1]-Y[k]}px">${html}</div>`;
let rows=band(1,`<span class=sub>${L.sub}</span>`,'c');
L.rows.forEach(([a,b],i)=>rows+=band(i+2,`<span class=l>${a}</span><b>${b}</b><i>✓</i>`));
rows+=band(12,`<span class=tl>${L.tot}</span><b class=tv>${L.totv}</b>`,'tot');
rows+=band(14,`<span class=sel>${L.sel}</span>`,'c');
return `<style>${base}
#p{padding:16px 0;display:flex;justify-content:center}
.b{width:640px;height:959px;background:url(${R}assets/ui/livro-caixa.webp) center/100% 100%;position:relative}
.r{position:absolute;left:108px;width:520px;display:flex;align-items:flex-end;padding-bottom:3px}
.r .l{font-style:italic;font-size:23px;flex:1;padding-left:8px}
.r b{font-family:Gz;font-weight:600;color:#7a2a1e;font-size:22px;width:420px;text-align:right;position:absolute;right:100px;bottom:4px}
.r i{position:absolute;right:28px;bottom:2px;font-style:normal;color:#a8322a;font-size:26px;font-family:A;font-weight:700}
.c{justify-content:center;padding-right:92px}
.sub{font-style:italic;font-size:21px;color:#6b4a2e}
.tot .tl{font-family:G;font-size:34px;padding-left:8px;flex:1}
.tot .tv{font-family:G;font-size:30px;color:#a8322a}
.sel{font-style:italic;font-size:20px;color:#4a3526}
</style><div id=p><div class=b>${rows}</div></div>`}

(async()=>{
 const b=await chromium.launch();const pg=await b.newPage({viewport:{width:960,height:600},deviceScaleFactor:1.5});
 async function shot(html,name){require('fs').writeFileSync(__dirname+'/_c.html',`<!doctype html><meta charset=utf-8><body>${html}`);await pg.goto('file://'+__dirname+'/_c.html',{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(150);await (await pg.$('#p')).screenshot({path:OUT+name,omitBackground:true});console.log(name)}
 for(const l of ['pt','en']){const t=T[l];
  await shot(carta(t),`carta-${l}.png`);
  for(const k of ['h1','h2','h3','h4'])await shot(head(t.heads[k],t.heads_sub[k]),`titulo-${k.slice(1)}-${l}.png`);
  await shot(tira(t),`tira-${l}.png`);
  await shot(fregs(t),`fregueses-${l}.png`);
  await shot(livro(t),`livro-caixa-${l}.png`);
 }
 await b.close();
})();
