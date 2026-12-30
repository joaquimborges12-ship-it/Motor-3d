/* Tela "Diagnóstico": escolhe o sintoma e faz os testes na ordem, com as peças suspeitas acesas no motor.
   Os textos ficam em textos-diagnostico.js. Entra no site pelo encaixe "Telas a mais" do app.js. */
(window.TELAS_EXTRA=window.TELAS_EXTRA||[]).push({id:'diagnostico',cria(app){
'use strict';
const {T,P,MOTO,ITENS,CASCA,cria,foto}=app,EU=MOTO.versao==='ks'?'ks':MOTO.id,NUM={...window.DIAG_NUM[MOTO.id],admissao:MOTO.carburador?'carburador':'corpo do acelerador'};
const serve=x=>(!x.so||x.so.split(' ').includes(EU)),texto=t=>t.replace(/\{(\w+)\}/g,(_,k)=>NUM[k]||'').trim();
// Troca os nomes de peça dos textos pelos itens da aba Peças desta moto. Os que ela não tem são pulados.
const itens=ids=>[...new Set((ids||'').split(' ').filter(Boolean).map(id=>ITENS.find(x=>x.ids.split(' ').includes(id)||(x.outras||'').split(' ').includes(id))).filter(Boolean))];
const prepara=l=>l.filter(serve).map(x=>{const pecas=itens(x.ids);return{...x,t:texto(x.t),r:texto(x.r),pecas,acende:new Set(pecas.flatMap(i=>i.todas).filter(id=>P[id]))}});
const LISTA=window.DIAG.filter(serve).map(x=>({...x,testes:prepara(x.testes)}));
const CODIGOS=window.DIAG_CODIGOS.filter(serve).map(x=>({...x,nota:window.DIAG_NOTAS[MOTO.id+'/'+x.num],acende:new Set(itens(x.ids).flatMap(i=>i.todas).filter(id=>P[id])),testes:prepara(x.testes.map((y,i,l)=>({ids:i===l.length-1?'':x.ids,...y})))}));

let atual=null,codigo=null,passo=0,feitos=new Set();
const painel=cria('div');painel.id='painel-diagnostico';
const ehLuz=()=>atual&&atual.id==='luz-injecao',roteiro=()=>codigo||atual;
const botao=(pai,t,clique,cl)=>{const b=cria('button',pai,t,cl);b.type='button';b.onclick=clique;return b};
function vaiPara(s,c){atual=s;codigo=c||null;passo=0;feitos=new Set();desenha();app.refaz();const h=painel.querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true})}
function volta(t,clique){const b=botao(painel,'',clique,'volta');b.innerHTML='<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';b.append(t)}
function fotoDe(x){const f=x.foto.split(' ');return f.length>1?(f.find(id=>P[id])||f[0]):f[0]}

/* ---------- Lista dos sintomas ---------- */
function lista(){cria('h2',painel,'O que a moto está fazendo?');
  let g=null,caixa;for(const x of LISTA){if(x.g!==g){g=x.g;cria('h3',painel,g);caixa=cria('div',painel,null,'d-sintomas')}
    const b=botao(caixa,'',()=>vaiPara(x));foto(b,fotoDe(x));cria('span',b,x.n)}
  cria('p',painel,'A ordem dos testes segue '+(EU==='ks'?'os manuais de serviço da Honda, adaptada para esta moto com carburador':EU==='2008'?'o manual de serviço da CG 125 Titan, que tem o mesmo motor':'o manual de serviço da '+(MOTO.manual||MOTO.nome))+'. O que veio só da prática de oficina está marcado.','nota')}

/* ---------- Códigos da luz da injeção ---------- */
function codigos(){volta('Todos os sintomas',()=>vaiPara(null));cria('h2',painel,atual.n);
  cria('p',painel,'Ligue a chave e conte as piscadas. Cada piscada longa vale 10 e cada curta vale 1.','d-frase');
  const ex=cria('div',painel,null,'d-exemplo');piscadas(ex,21);cria('span',ex,'Duas longas e uma curta: 21');
  const caixa=cria('div',painel,null,'d-codigos');
  for(const x of CODIGOS){const b=botao(caixa,'',()=>vaiPara(atual,x));cria('b',b,x.num);cria('span',b,x.n)}
  cria('p',painel,'Se a luz fica acesa sem piscar, ou se a falha já passou, é preciso ligar o conector de serviço da Honda (070PZ-ZY30100) para ela mostrar o código.'+(MOTO.id==='110'||MOTO.id==='160'||MOTO.id==='1000'?' No scanner o código aparece com mais um número, como 7-1: use só o primeiro.':''),'nota')}
function piscadas(pai,n){const l=cria('div',pai,null,'d-pisca');l.setAttribute('aria-hidden','true');for(let i=0;i<Math.floor(n/10);i++)cria('i',l,null,'longa');for(let i=0;i<n%10;i++)cria('i',l)}

/* ---------- Um sintoma, teste por teste ---------- */
function testes(){const r=roteiro(),n=r.testes.length,x=r.testes[passo];
  volta(codigo?'Todos os códigos':'Todos os sintomas',()=>vaiPara(codigo?atual:null));
  cria('h2',painel,codigo?codigo.num+' piscada'+(codigo.num>1?'s':'')+': '+codigo.n:r.n);
  if(codigo){piscadas(painel,codigo.num);cria('p',painel,codigo.e,'d-frase');if(codigo.nota)cria('p',painel,codigo.nota,'cuidado')}else cria('p',painel,r.t,'d-frase');
  if(x){const c=cria('section',painel,null,'d-teste');cria('small',c,'Teste '+(passo+1)+' de '+n);cria('h3',c,x.n);cria('p',c,x.t);
    const p=cria('p',c);cria('b',p,'O que pode ser: ');p.append(x.r);
    if(x.pratica)cria('p',c,'Prática de oficina. Não está no manual desta moto.','d-marca');
    if(x.fora)cria('p',c,'O que testar aqui fica fora do motor em 3D.','d-marca');
    else if(!x.acende.size)cria('p',c,'Esta peça não está no motor em 3D.','d-marca');
    if(x.pecas.length){const l=cria('div',c,null,'d-pecas');for(const i of x.pecas){const b=botao(l,'',()=>app.abrePeca(i));b.title='Ver a peça';foto(b,i.id);cria('span',b,i.n)}}
    const a=cria('div',c,null,'p-botoes');botao(a,passo<n-1?'Está bom, próximo teste':'Está bom',()=>{feitos.add(passo);vaiTeste(passo+1)},'principal');if(passo)botao(a,'Voltar um',()=>vaiTeste(passo-1))}
  else{const c=cria('section',painel,null,'d-teste');cria('h3',c,'Todos os testes deram certo');cria('p',c,'O defeito pode ser passageiro. Refaça os testes com o motor quente e balance os fios e conectores enquanto testa.');
    const a=cria('div',c,null,'p-botoes');botao(a,'Começar de novo',()=>{feitos.clear();vaiTeste(0)},'principal')}
  const o=cria('ol',painel,null,'d-ordem');r.testes.forEach((y,i)=>{const b=botao(cria('li',o),'',()=>vaiTeste(i));cria('i',b,feitos.has(i)?'✓':i+1);cria('span',b,y.n);if(feitos.has(i))cria('small',b,'Está bom');if(i===passo)b.setAttribute('aria-current','step')})}
function vaiTeste(i){passo=i;desenha();app.alvos();app.enquadra(true);const c=painel.querySelector('.d-teste');c.tabIndex=-1;c.focus({preventScroll:true});
  const cel=getComputedStyle(document.querySelector('.palco')).position==='sticky';
  if(cel)window.scrollTo({top:0,behavior:app.parado?'auto':'smooth'});else painel.parentElement.scrollTop=0}

function desenha(){painel.replaceChildren();if(!atual)lista();else if(ehLuz()&&!codigo)codigos();else testes()}
desenha();

/* ---------- 3D: laranja forte no teste da vez, laranja apagado nas outras suspeitas, o resto quase transparente ---------- */
const suspeitas=()=>new Set((ehLuz()&&!codigo?CODIGOS:roteiro().testes).flatMap(x=>[...x.acende]));
function daVez(){if(ehLuz()&&!codigo)return suspeitas();const x=roteiro().testes[passo];return x?x.acende:new Set()}
function alvos(){if(!atual)return;const vez=daVez(),todas=suspeitas();if(!vez.size){app.mostra({solidas:new Set(Object.keys(P).filter(id=>(!P[id].inj||app.NO_MOTOR.has(id))&&id!=='tb_tampa')),real:true});return}   // nada para destacar: o motor inteiro
  app.mostra({fracas:CASCA,acesas:vez,cor:'#ff7a00',opaco:.13,frente:true});
  const dentro=[...vez].some(id=>!CASCA.has(id));
  for(const id of todas)if(!vez.has(id)){P[id].alvo=CASCA.has(id)?.06:.13;P[id].mat.emissive.set('#ff9500');P[id].mat.emissiveIntensity=.11}
  if(dentro)for(const id of vez)if(CASCA.has(id))P[id].alvo=.3}   // o cilindro aceso não pode tapar o pistão
// Olha do lado em que a peça está e puxa o centro da tela para ela.
function vista(){const m=MOTO.vistas.motor,vez=daVez(),b=new T.Box3();for(const id of vez)b.expandByObject(P[id].o);
  if(b.isEmpty()||ehLuz()&&!codigo)return{...app.VISTAS.fechado,de:[.8,-1,.45]};
  if(matchMedia(MOTO.EM_PE).matches||matchMedia(MOTO.DEITADO).matches)return{...app.VISTAS.fechado,de:[b.min.x+b.max.x<-24?-1:.8,-1,.45]};   // no celular, o motor inteiro enche a tela
  // Leva o centro para perto da peça e se afasta só se ela for sair da tela.
  const c=b.getCenter(new T.Vector3()),q=[c.x,-c.z,c.y],meio=m.c.map((v,i)=>v+(q[i]-v)*.4),longe=Math.hypot(...meio.map((v,i)=>v-q[i]))+b.getSize(new T.Vector3()).length()/2;
  return{de:[q[0]<-12?-1:.8,-1,.45],c:meio,r:Math.min(m.r*1.15,Math.max(m.r,longe))}}

return{painel,alvos,vista,semMotor:()=>!atual,
  abre(resto){const [s,n]=resto.split('/'),a0=atual,c0=codigo;atual=LISTA.find(x=>x.id===s)||null;codigo=ehLuz()&&CODIGOS.find(x=>x.num===+n)||null;
    if(atual!==a0||codigo!==c0){passo=0;feitos=new Set()}desenha()},   // na volta da aba Peças, continua no mesmo teste
  sub:()=>!atual?'':atual.id+(codigo?'/'+codigo.num:''),
  // Tocar em uma peça acesa abre o teste dela.
  toca(p,item){if(!item||!atual)return;const d=document.getElementById('dica');d.textContent=item.n;d.hidden=false;
    if(ehLuz()&&!codigo)return;const i=roteiro().testes.findIndex(x=>x.pecas.includes(item));if(i>=0&&i!==passo)vaiTeste(i)}}}});
