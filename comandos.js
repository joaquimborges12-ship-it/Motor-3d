/* A tela "Ligar o motor": uma barra com ligar, marcha e acelerador, mais o som e os dados da marcha.
   Mexe nos mesmos valores que app.js usa para mover o motor (S.func). O visual fica em comandos.css. */
(function(){
'use strict';
const M=window.__motor;if(!M)return;
const F=M.S.func,MOTO=window.MOTO,$=id=>document.getElementById(id),num=(v,c=0)=>v.toLocaleString('pt-BR',{minimumFractionDigits:c,maximumFractionDigits:c});
const PEDAL=MOTO.pedalKS||MOTO.cambio4&&!MOTO.centrifuga,   // as Pop e a Bros 150 KS só pegam no pedal de partida; as outras têm partida elétrica
  ULTIMA=Object.keys(MOTO.marchas).length,LENTA=MOTO.lenta||1400,ROTATIVO=!!(MOTO.cambio4&&MOTO.cambio4.rotativo),   // Biz: depois da 4ª vem o neutro, só com a moto parada
  CORTE=MOTO.corte||8500,acel=$('f-acel'),emPe=matchMedia(MOTO.EM_PE),deitado=matchMedia(MOTO.DEITADO);
// liga: o que a pessoa pediu, que vale antes de o motor pegar. marcha: a que ela tocou durante a partida, para entrar logo depois.
const C={liga:false,marcha:null,som:true};
const diz=t=>{$('f-aviso').textContent=t},daVez=()=>C.marcha??F.marcha;

function acelera(v){acel.value=v;v=+acel.value;acel.setAttribute('aria-valuetext',v+'%');F.rpm=LENTA+(CORTE-LENTA)*v/100}
function troca(m){if(m!==F.marcha){M.trocaMarcha(m);M.alvos()}}
function liga(){C.liga=!C.liga;C.marcha=null;
  if(C.liga){if(C.som)M.ligaSom(true);   // o iPhone só libera o som dentro do toque
    troca(0);if(!F.passo)M.daPartida()}   // se havia marcha, a partida espera o neutro (anda)
  else{F.ligado=false;acelera(0)}
  diz(C.liga?'Motor ligado':'Motor desligado');mostra()}
function marchaPara(m){if(m===daVez())return;
  if(C.liga&&(!F.ligado||F.pe||F.arr>0))C.marcha=m;else troca(m);
  diz(m?m+'ª marcha':'Neutro');mostra()}

function mostra(){
  $('f-liga').classList.toggle('ligado',C.liga);$('f-liga').lastElementChild.textContent=C.liga?'Desligar':emPe.matches||deitado.matches?'Ligar':'Ligar o motor';acel.disabled=!C.liga;
  const m=daVez();for(const b of $('marchas').children)b.setAttribute('aria-pressed',+b.dataset.m===m);
  $('f-marcha').textContent=m?`Na ${m}ª, a engrenagem de ${MOTO.marchas[m][0]} dentes gira a de ${MOTO.marchas[m][1]}. ${F.vista==='cambio'?'As duas estão acesas no desenho.':'Mostrando só o câmbio, dá para ver as duas acesas.'}${ROTATIVO&&m===ULTIMA?' Com a moto parada, mais um toque no pedal volta para o neutro. Andando, o câmbio trava na 4ª.':''}`:'Em neutro, nenhum par de engrenagens prende os dois eixos. O motor gira e a roda não recebe força.';
  $('l-dentes').textContent=m?MOTO.marchas[m].join(' e ')+' dentes':'Nenhuma';$('l-rel').textContent=m?num(M.rel(m)/M.K1,2):'Não gira'}

/* ---------- A cada imagem ---------- */
let rpmV=0,kmhV=0;const escreve=(e,t)=>{if(e.textContent!==t)e.textContent=t};
function anda(dt){
  F.pressa=C.liga&&!F.ligado;
  if(F.pressa&&(!F.passo||!PEDAL&&!F.engatada))M.daPartida();
  if(C.marcha!=null&&F.ligado&&!F.pe&&F.arr<=0){const m=C.marcha;C.marcha=null;troca(m);mostra()}
  // Durante a troca a moto segue na mesma velocidade. Na Biz conta também o quanto a embreagem centrífuga já pegou.
  const trocando=F.passo&&F.passo.t!=='solta',m=F.engatada||F.marcha;
  const kmh=m&&!(trocando&&!F.sinc)?(trocando?kmhV:F.rot*(F.emb>.5?0:1)*F.ritmo*(MOTO.centrifuga?F.pegou:1)*MOTO.pinhao/MOTO.coroa*M.K1/M.rel(m)*2*Math.PI*MOTO.raioRoda*.06):0;
  rpmV+=(F.rot*F.ritmo-rpmV)*(1-Math.exp(-dt/.07));kmhV+=(kmh-kmhV)*(1-Math.exp(-dt/(kmh<kmhV*.6?.9:.09)));
  escreve($('f-kmh'),Math.round(kmhV)+' km/h');escreve($('f-rot'),C.liga?num(Math.round(rpmV/50)*50)+' rpm':'Desligado')}

/* ---------- Toques e teclado ---------- */
$('f-liga').onclick=liga;
$('marchas').onclick=e=>{const b=e.target.closest('button');if(b)marchaPara(+b.dataset.m)};
acel.oninput=()=>acelera(acel.value);
$('f-som').onclick=()=>{C.som=!C.som;$('f-som').setAttribute('aria-pressed',C.som);M.ligaSom(C.som&&C.liga)};
const dados=on=>{$('f-dados').hidden=!on;$('f-abre-dados').setAttribute('aria-expanded',on)};
$('f-abre-dados').onclick=()=>dados($('f-dados').hidden);
// Setas para os lados trocam a marcha; para cima e para baixo, o acelerador. Com o 3D escolhido pelo Tab, elas giram o motor.
addEventListener('keydown',e=>{if(M.S.tela!=='func'||e.target===$('cena')&&!$('cena').dataset.mouse||e.target===$('f-lento')||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]'))return;
  const lado={ArrowRight:1,ArrowLeft:-1}[e.key],gas={ArrowUp:5,ArrowDown:-5}[e.key];
  if(lado){e.preventDefault();const m=daVez()+lado;if(e.repeat)return;if(m>=0&&m<=ULTIMA)marchaPara(m);else if(ROTATIVO&&m>ULTIMA){if(M.giraTudo())marchaPara(0);else diz('Andando, o câmbio trava na 4ª')}}
  else if(gas){e.preventDefault();if(C.liga)acelera(+acel.value+gas)}
  else if(e.key==='Escape'&&!$('f-dados').hidden){dados(false);$('f-abre-dados').focus()}});

// No celular o quanto da câmera lenta fica dentro de Dados; deitado, a chave dela vai para junto dos controles
const LENTO=$('bloco-lento'),QUANTO=$('lento-quanto');
function arruma(){(emPe.matches||deitado.matches?$('f-dados'):LENTO).append(QUANTO);if(QUANTO.parentNode!==LENTO)$('f-dados').prepend(QUANTO);
  if(deitado.matches)$('painel-func').append(LENTO);else $('f-dados').before(LENTO);mostra()}
for(const q of [emPe,deitado])q.addEventListener('change',arruma);

window.COMANDOS={C,anda,mostra,liga,marchaPara,acelera};
acelera(0);arruma();
})();
