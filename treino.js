/* Tela "Treinamento": o jogo de achar a peça no motor e as trilhas do vendedor e do mecânico.
   Os textos e as perguntas estão em treino-conteudo.js; as peças que dá para tocar no 3D, em treino-achar.js.
   O progresso fica guardado só neste aparelho, separado por moto. Quando houver login, basta trocar "le" e "grava". */
(function(){
'use strict';
// Os lados de onde se olha cada peça, no mesmo número usado em treino-achar.js: [para a esquerda da moto, para trás, para cima]
const LADOS=[[.8,-1,.45],[-.8,-1,.45],[1,0,.15],[-1,0,.15],[.8,1,.45],[-.8,1,.45],[0,-1,.1],[0,1,.1],[.3,-.3,1],[.4,-.5,-1]];
const PASSA=.8,CHAVE='motor3d-treino';

(window.TELAS_EXTRA=window.TELAS_EXTRA||[]).push({id:'treino',cria(app){
const {P,ITENS,itemDe,MOTO,CASCA,NO_MOTOR,VISTAS,T,cria,foto,limpo}=app,TRILHAS=window.TREINO_TRILHAS;
const ler=t=>Object.fromEntries(t.split(' ').map(x=>{const [id,v]=x.split(':');return[id,+v]}));
const ACHA={fora:ler(window.TREINO_ACHAR[MOTO.id].fora),dentro:ler(window.TREINO_ACHAR[MOTO.id].dentro)};
const porId=Object.fromEntries(ITENS.map(x=>[x.id,x]));

/* ---------- Progresso, só neste aparelho ---------- */
const objeto=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
let memoria={},semGuardar=false;
const le=()=>{if(semGuardar)return memoria;try{return objeto(JSON.parse(localStorage.getItem(CHAVE)))}catch(e){return memoria}};
const grava=t=>{memoria=t;try{localStorage.setItem(CHAVE,JSON.stringify(t));semGuardar=false}catch(e){semGuardar=true}};
const nota=(trilha,etapa)=>+objeto(objeto(le()[MOTO.id])[trilha])[etapa]||0;   // melhor resultado, de 0 a 1
function guardaNota(trilha,etapa,v){if(v<=nota(trilha,etapa))return;const t=le(),m=t[MOTO.id]=objeto(t[MOTO.id]);(m[trilha]=objeto(m[trilha]))[etapa]=Math.round(v*100)/100;grava(t)}
const feitas=t=>TRILHAS[t].etapas.filter(e=>nota(t,e.id)>=PASSA).length;

/* ---------- Peças e sorteio ---------- */
const mistura=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};
const pecasDe=e=>[...new Set(e.pecas.split(' ').map(id=>porId[id]||itemDe[id]).filter(Boolean))];
// "Rolamento direito" e "rolamento esquerdo" são iguais na foto: nunca aparecem juntos como resposta.
const jeito=x=>limpo(x.original).replace(/\(.*?\)|\d+ª?|\b(marcha|motora|movida|deslizante|direit[oa]|esquerd[oa]|lado|da corrente|de cima|de baixo|admissao|escape|intern[oa]|extern[oa]|de|do|da)\b|,/g,' ').replace(/\s+/g,' ').trim();
const achavel=(x,fora)=>fora&&x.id in ACHA.fora?'fora':x.id in ACHA.dentro?'dentro':x.id in ACHA.fora?'fora':null;
function outras(x,qtd,perto){const l=[],vistos=new Set([jeito(x)]);
  for(const y of [...mistura(perto),...mistura(x.c.itens),...mistura(ITENS)]){const j=jeito(y);if(vistos.has(j))continue;vistos.add(j);l.push(y);if(l.length===qtd)break}return l}

/* ---------- Perguntas ---------- */
const pAchar=(x,fora)=>({tipo:'achar',x,onde:achavel(x,fora)});
const pNome=(x,perto)=>({tipo:'nome',x,op:mistura([x,...outras(x,3,perto)])});
const pFoto=(x,perto)=>({tipo:'foto',x,op:mistura([x,...outras(x,3,perto)])});
const pSaber=q=>({tipo:'saber',q,op:mistura(q.r)});
function perguntas(lista,quer,fora,saber,nSaber){
  const l=mistura(lista),ach=l.filter(x=>achavel(x,fora)).slice(0,quer.achar),sobra=[...l.filter(x=>!ach.includes(x)),...ach];
  const fotos=sobra.slice(0,quer.fotos).map((x,i)=>i%2?pFoto(x,lista):pNome(x,lista));
  return[...ach.map(x=>pAchar(x,fora)),...mistura([...fotos,...mistura(saber).slice(0,nSaber).map(pSaber)])]}
const daEtapa=e=>e.tabela?mistura(e.perguntas).map(pSaber):perguntas(pecasDe(e),{achar:3,fotos:2},e.cena==='fora',e.perguntas,3);
const daProva=t=>{const es=TRILHAS[t].etapas;return perguntas([...new Set(es.flatMap(pecasDe))],{achar:5,fotos:4},false,es.flatMap(e=>e.perguntas),6)};
const faceis=[...new Set(TRILHAS.vendedor.etapas.flatMap(pecasDe))].filter(x=>achavel(x,true)),todas=ITENS.filter(x=>achavel(x));
const doJogo=nivel=>mistura(nivel==='facil'?faceis:todas).slice(0,10).map(x=>pAchar(x,nivel==='facil'));

/* ---------- Estado ----------
   E.onde: 'capa', 'trilha' (as etapas), 'estuda' (peça por peça) ou 'quiz' */
const E={onde:'capa',trilha:null,etapa:null,i:0,quiz:null};
const painel=cria('div');painel.id='painel-treino';painel.setAttribute('role','region');painel.setAttribute('aria-label','Treinamento');
const faixa=cria('div',document.querySelector('.palco'),null,'treino-pede');faixa.hidden=true;faixa.setAttribute('aria-live','polite');
const Z=()=>E.quiz,atual=()=>Z()&&Z().l[Z().i];
const botao=(pai,txt,cl,f)=>{const b=cria('button',pai,txt,cl);b.type='button';b.onclick=f;return b};
const volta=(txt,sub)=>{const b=botao(painel,null,'volta',()=>vaiPara(sub));b.innerHTML='<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';b.append(txt)};
function vaiPara(sub){abre(sub);app.refaz()}

/* ---------- Capa: o jogo e as duas trilhas ---------- */
function barra(pai,v,txt){const d=cria('div',pai,null,'t-barra');cria('i',d).style.width=v*100+'%';cria('small',pai,txt)}
function capa(){
  cria('h2',painel,'Treinamento');cria('p',painel,'Tudo aqui usa o motor da '+MOTO.nome+'. Para treinar com outra moto, toque no nome da moto, no alto da página.','t-sub');
  const g=cria('div',painel,null,'t-capa');
  const c=cria('section',g);foto(c,'inicio-func');cria('h3',c,'Ache a peça no motor');cria('p',c,'O site diz o nome e você toca na peça, no motor em 3D. São 10 peças por rodada.');
  const r=['facil','dificil'].map(k=>nota('ache',k)&&(k==='facil'?'Fácil: ':'Difícil: ')+Math.round(nota('ache',k)*10)+' de 10').filter(Boolean);cria('small',c,r.length?'Seu recorde. '+r.join('. '):'Difícil sorteia entre '+todas.length+' peças.');
  const d=cria('div',c,null,'t-botoes');
  for(const [k,n] of [['facil','Fácil'],['dificil','Difícil']]){botao(d,n,k==='facil'?'principal':'',()=>vaiPara('ache/'+k))}
  for(const [t,f] of [['vendedor','conjunto-0'],['mecanico','conjunto-2']]){const x=TRILHAS[t],s=cria('section',g),n=feitas(t),tot=x.etapas.length;
    foto(s,f);cria('h3',s,x.nome);cria('p',s,x.texto);
    barra(s,n/tot,n+' de '+tot+' etapas completas');const b=cria('div',s,null,'t-botoes');botao(b,n?n===tot?'Rever as etapas':'Continuar':'Começar','principal',()=>vaiPara(t))}
  const p=cria('p',painel,semGuardar?'Este navegador não deixou guardar o progresso. Saia da navegação privada para guardar.':'O progresso fica guardado só neste aparelho, separado para cada moto.','nota');
  if(Object.keys(objeto(le()[MOTO.id])).length){const z=botao(p,'Zerar o progresso desta moto','t-zera',()=>{if(z.dataset.certeza){const t=le();delete t[MOTO.id];grava(t);app.refaz()}else{z.dataset.certeza=1;z.textContent='Tocar de novo para zerar'}})}}

/* ---------- Etapas de uma trilha ---------- */
function trilha(){const x=TRILHAS[E.trilha],prox=x.etapas.find(e=>nota(E.trilha,e.id)<PASSA),fim=feitas(E.trilha)===x.etapas.length;
  volta('Treinamento','');cria('h2',painel,x.nome);cria('p',painel,'Em cada etapa você estuda as peças e depois responde ao quiz. Com 80% de acerto a etapa fica completa.','t-sub');
  const l=cria('ol',painel,null,'t-etapas');
  x.etapas.forEach((e,i)=>{const n=nota(E.trilha,e.id),ok=n>=PASSA,li=cria('li',l,null,ok?'feita':e===prox?'proxima':''),b=botao(li,null,'',()=>vaiPara(E.trilha+'/'+e.id));
    cria('b',b,ok?'✓':String(i+1));const s=cria('span',b);cria('strong',s,e.n);cria('small',s,e.t);const rot=n?Math.round(n*100)+'%':e===prox?(i?'Continuar aqui':'Começar aqui'):'';if(rot)cria('em',b,rot)});
  const n=nota(E.trilha,'prova'),li=cria('li',l,null,'prova'+(n>=PASSA?' feita':fim?' proxima':'')),b=botao(li,null,'',()=>vaiPara(E.trilha+'/prova'));
  cria('b',b,n>=PASSA?'✓':'★');const s=cria('span',b);cria('strong',s,'Prova final');cria('small',s,'15 perguntas misturando todas as etapas.');if(n)cria('em',b,Math.round(n*100)+'%')}

/* ---------- Estudar: uma peça de cada vez, acesa no motor ---------- */
function estuda(){const e=E.etapa,l=pecasDe(e);volta(TRILHAS[E.trilha].nome,E.trilha);
  if(e.tabela){cria('h2',painel,e.n);cria('p',painel,e.t,'t-sub');const r=cria('div',painel,null,'rola t-tabela'),t=cria('table',r,null,'t-motos');
    window.TREINO_MOTOS.forEach((lin,i)=>{const tr=cria('tr',t);lin.forEach((c,j)=>{const cel=cria(i&&j?'td':'th',tr,c);if(window.TREINO_MOTOS[0][j]===MOTO.nome)cel.className='esta'})});
    // No celular a tabela vira um cartão por moto.
    const cs=cria('div',painel,null,'t-cartoes');window.TREINO_MOTOS[0].forEach((moto,j)=>{if(!j)return;const s=cria('section',cs,null,moto===MOTO.nome.replace(/ KS$/,'')?'esta':'');cria('h3',s,moto);for(const lin of window.TREINO_MOTOS.slice(1)){const p=cria('p',s);cria('span',p,lin[0]);p.append(lin[j])}})}
  else{const x=l[E.i];const topo=cria('div',painel,null,'t-topo');cria('span',topo,e.n);cria('span',topo,'Peça '+(E.i+1)+' de '+l.length);const c=cria('div',painel,null,'t-peca');foto(c,x.id);const s=cria('div',c);cria('h3',s,x.n);cria('p',s,x.t);
    const n=cria('div',painel,null,'t-botoes'),a=botao(n,'Anterior','',()=>{E.i--;app.refaz()}),p=botao(n,'Próxima',E.i<l.length-1?'principal':'',()=>{E.i++;app.refaz()});a.disabled=!E.i;p.disabled=E.i===l.length-1}
  const f=cria('div',painel,null,'t-botoes');botao(f,'Ir para o quiz',e.tabela||E.i===l.length-1?'principal':'',()=>vaiPara(E.trilha+'/'+e.id+'/quiz'));
  // Os links para outras telas só aparecem quando a tela existe no site.
  for(const [n,h] of e.veja||[]){const t=h.split('/')[0],doSite=['quatro-tempos','funcionando','injecao','pecas'].includes(t);if(!doSite&&!(window.TELAS_EXTRA||[]).some(x=>x.id===t))continue;if(h==='diagnostico/luz-injecao'&&MOTO.carburador)continue;
    const a=cria('a',painel,n,'t-link');a.href='#'+h}}

/* ---------- Quiz ---------- */
function comeca(){const l=E.trilha==='ache'?doJogo(E.etapa):E.etapa==='prova'?daProva(E.trilha):daEtapa(E.etapa);E.quiz={l,i:0,certas:0,erradas:[],resp:null,chances:2,dica:false}}
const nomeQuiz=()=>E.trilha==='ache'?'Ache a peça: '+(E.etapa==='facil'?'fácil':'difícil'):E.etapa==='prova'?'Prova final':E.etapa.n;
const saida=()=>E.trilha==='ache'?['Treinamento','']:[TRILHAS[E.trilha].nome,E.trilha];
function responde(certo,dado){const z=Z();if(z.resp)return;z.resp={certo,dado};if(certo)z.certas++;else z.erradas.push(atual());app.refaz();const b=painel.querySelector('.t-proxima');if(b){b.focus({preventScroll:true});b.scrollIntoView({block:'nearest'})}}
function segue(){const z=Z();z.i++;z.resp=null;z.chances=2;z.tocada=null;z.dica=false;if(z.i===z.l.length){const v=z.certas/z.l.length;z.antes=nota(E.trilha,chaveEtapa());guardaNota(E.trilha,chaveEtapa(),v)}app.refaz()}
const chaveEtapa=()=>typeof E.etapa==='string'?E.etapa:E.etapa.id;

function quiz(){const z=Z(),a=atual();volta(...saida());if(!a){resultado();return}
  const c=cria('div',painel,null,'t-topo');cria('span',c,nomeQuiz());cria('span',c,(z.i+1)+' de '+z.l.length);const b=cria('div',painel,null,'t-barra');cria('i',b).style.width=z.i/z.l.length*100+'%';
  if(a.tipo==='achar')qAchar(a,z);else qEscolha(a,z);
  if(z.resp){const f=cria('div',painel,null,'t-volta '+(z.resp.certo?'certo':'errado'));f.setAttribute('role','status');
    cria('strong',f,z.resp.certo?'Certo!':a.tipo==='achar'?'A peça é a que está acesa.':'Não foi dessa vez.');
    cria('p',f,a.tipo==='saber'?(z.resp.certo?'':'Resposta: '+a.q.r[0]+'. ')+a.q.x:a.x.n+': '+a.x.t);
    botao(painel,z.i===z.l.length-1?'Ver o resultado':'Próxima','principal t-proxima',segue)}}
function qAchar(a,z){if(z.resp)return;
  cria('p',painel,'Toque na peça, no motor. Arraste para girar e aproxime com dois dedos ou com a roda do mouse.','texto');
  if(z.tocada){const f=cria('div',painel,null,'t-volta errado');f.setAttribute('role','status');cria('strong',f,'Essa é outra peça');cria('p',f,'Você tocou em: '+z.tocada.n+'. Tente mais uma vez.')}
  if(z.dica){const c=cria('div',painel,null,'t-peca');foto(c,a.x.id);cria('p',c,a.x.t)}
  const b=cria('div',painel,null,'t-botoes');if(!z.dica)botao(b,'Ver uma dica','',()=>{z.dica=true;app.refaz()});botao(b,'Não sei','',()=>responde(false))}
function qEscolha(a,z){const perg={nome:'Qual é o nome desta peça?',foto:'Qual destas fotos é: '+(a.x&&a.x.n)+'?',saber:a.q&&a.q.p}[a.tipo];
  cria('h2',painel,perg,'t-perg');if(a.tipo==='nome')foto(painel,a.x.id).className='t-foto';
  const g=cria('div',painel,null,a.tipo==='foto'?'t-op fotos':'t-op');
  a.op.forEach((o,i)=>{const certa=a.tipo==='saber'?o===a.q.r[0]:o===a.x,b=botao(g,null,'',()=>responde(certa,o));
    if(a.tipo==='foto'){foto(b,o.id);b.setAttribute('aria-label','Foto '+(i+1));if(z.resp)cria('span',b,o.n)}else b.textContent=a.tipo==='nome'?o.n:o;
    if(z.resp){b.disabled=true;if(certa)b.classList.add('certa');else if(o===z.resp.dado)b.classList.add('errada')}})}
function resultado(){const z=Z(),n=z.l.length,v=z.certas/n,passou=v>=PASSA,jogo=E.trilha==='ache';
  cria('h2',painel,jogo?'Fim da rodada':passou?E.etapa==='prova'?'Aprovado na prova final':'Etapa completa':v>=.5?'Quase lá':'Vale estudar mais um pouco');
  const p=cria('p',painel,null,'t-placar');cria('strong',p,z.certas+' de '+n);cria('span',p,' acertos');
  cria('p',painel,jogo?v>z.antes?z.antes?'Novo recorde neste aparelho.':'Seu primeiro resultado foi guardado neste aparelho.':'Seu recorde é '+Math.round(z.antes*10)+' de 10.':passou?'Você passou dos 80% e o resultado foi guardado neste aparelho.':'A etapa fica completa com 80% de acerto. Reveja o que errou e tente de novo.','t-sub');
  if(z.erradas.length){cria('h3',painel,'Para rever');const l=cria('ul',painel,null,'t-rever');for(const a of z.erradas){const li=cria('li',l);
    if(a.x){const b=botao(li,null,'',()=>app.abrePeca(a.x));foto(b,a.x.id);const s=cria('span',b);cria('strong',s,a.x.n);cria('small',s,a.x.t)}
    else{cria('strong',li,a.q.p);cria('small',li,a.q.r[0]+'. '+a.q.x)}}}
  const b=cria('div',painel,null,'t-botoes'),es=!jogo&&TRILHAS[E.trilha].etapas,k=es?es.indexOf(E.etapa):-1,prox=!jogo&&E.etapa!=='prova'&&(es[k+1]?es[k+1].id:'prova');
  if(prox&&passou)botao(b,prox==='prova'?'Fazer a prova final':'Próxima etapa','principal',()=>vaiPara(E.trilha+'/'+prox));
  botao(b,jogo?'Jogar de novo':'Refazer o quiz',prox&&passou?'':'principal',()=>{comeca();app.refaz()});
  if(!jogo)botao(b,'Ver as etapas','',()=>vaiPara(E.trilha))}

/* ---------- 3D ---------- */
const usa3D=()=>E.onde==='estuda'?!E.etapa.tabela:E.onde==='quiz'&&!!atual()&&atual().tipo==='achar';
const existe=id=>P[id]&&(!P[id].inj||NO_MOTOR.has(id));
const TUDO=new Set(Object.keys(P).filter(existe)),ehCasca=x=>CASCA.has(x.id),
  // As peças da mesma parte. Cilindro, cabeçote e tampas saem da frente quando a peça procurada fica dentro deles.
  doConjunto=x=>new Set(x.c.itens.filter(y=>ehCasca(x)||!ehCasca(y)).flatMap(y=>y.todas).filter(existe));
const casca=()=>new Set([...CASCA].filter(existe));
function alvos(){if(E.onde==='estuda'){app.mostra({acesas:new Set(pecaAgora().todas),fracas:casca(),cor:'#ff7a00',opaco:.07,frente:true});return}
  const a=atual(),z=Z(),fora=a.onde==='fora',acesas=z.resp?new Set(a.x.todas):null;
  app.mostra({solidas:fora?TUDO:doConjunto(a.x),fracas:fora?null:casca(),acesas,cor:z.resp&&z.resp.certo?'#1f9d4d':'#ff9500',real:fora,opaco:.05});
  if(z.tocada&&!z.resp)for(const id of z.tocada.todas)if(P[id]){P[id].mat.emissive.set('#d9433a');P[id].mat.emissiveIntensity=.6}}
const pecaAgora=()=>pecasDe(E.etapa)[E.i];
function lado(x,onde){const v=ACHA[onde]&&ACHA[onde][x.id];return LADOS[v>=0?v:0]}
// Mostra a peça com folga em volta, do lado em que ela aparece melhor.
function perto(x,onde,minimo){const v=app.vistaDe(x.todas.filter(existe)),k=Math.max(1.6,minimo/v.r);return{...v,de:lado(x,onde),r:v.r*k,lado:v.lado*k,alto:v.alto*k}}
function vista(){if(E.onde==='estuda'){const x=pecaAgora(),v=app.vistaDe(x.todas.filter(existe)),c=v.mundo,m=MOTO.vistas.motor;   // cabe pelo menos metade do motor, com a peça no meio
    return{de:LADOS[c.x<-25?1:0],c:[c.x,-c.z,c.y],r:Math.max(m.r*.7,v.r*1.5)}}
  const a=atual(),z=Z();if(z.resp)return perto(a.x,a.onde,a.onde==='fora'?80:45);
  if(a.onde==='fora')return VISTAS.fechado;
  const v=app.vistaDe([...doConjunto(a.x)]);return{...v,de:LADOS[0]}}
// A câmera viaja quando a cena continua a mesma, e não volta ao começo quando a pessoa só errou ou pediu dica.
let cenaAntes='';
const cenaDe=()=>E.onde==='estuda'?'e'+E.etapa.id+E.i:'q'+Z().i+(Z().resp?'r':'')+E.trilha;
function toca(p,x){const z=Z(),a=atual();if(E.onde!=='quiz'||!a||z.resp||!x)return;
  if(x===a.x){z.tocada=null;responde(true);return}
  if(--z.chances>0){z.tocada=x;app.refaz()}else{z.tocada=null;responde(false)}}

function abre(sub){const [t,e,q]=sub.split('/');E.quiz=null;E.i=0;E.trilha=null;E.etapa=null;E.onde='capa';cenaAntes='';
  if(t==='ache'){E.trilha=t;E.etapa=e==='dificil'?e:'facil';E.onde='quiz';comeca()}
  else if(TRILHAS[t]){E.trilha=t;E.onde='trilha';if(e==='prova'){E.etapa=e;E.onde='quiz';comeca()}else if(E.etapa=TRILHAS[t].etapas.find(x=>x.id===e)||null){E.onde=q==='quiz'?'quiz':'estuda';if(q==='quiz')comeca()}}}
const sub=()=>[E.trilha,E.etapa&&chaveEtapa(),E.onde==='quiz'&&E.etapa&&E.etapa.id&&'quiz'].filter(Boolean).join('/');
function semMotor(){desenha();return!usa3D()}
function desenha(){painel.replaceChildren();({capa,trilha,estuda,quiz})[E.onde]();painel.className='em-'+E.onde;
  const a=E.onde==='quiz'&&atual(),pede=!!a&&a.tipo==='achar';faixa.hidden=!pede;faixa.replaceChildren();if(pede){cria('small',faixa,Z().resp?Z().resp.certo?'Você achou':'Era esta':'Ache no motor');cria('strong',faixa,a.x.n)}}
window.__treino={E,atual,ACHA,TRILHAS,pecasDe};
return{painel,abre,sub,semMotor,alvos,vista,toca,
  livre:()=>faixa.hidden?null:{alto:faixa.offsetTop+faixa.offsetHeight,baixo:44},   // o nome pedido fica acima do motor
  mesmaCena(){const c=cenaDe(),igual=c===cenaAntes;cenaAntes=c;return igual},
  sai(){faixa.hidden=true;E.quiz=null;cenaAntes=''}}}});
})();
