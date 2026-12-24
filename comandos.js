/* Comandos de moto da tela "Motor funcionando": chave, corta-corrente, partida, acelerador, embreagem, freio e pedal de marcha.
   Mexe nos mesmos valores que app.js usa para mover o motor (S.func). O desenho e as cores ficam em comandos.css. */
(function(){
'use strict';
const M=window.__motor;if(!M)return;
const F=M.S.func,MOTO=window.MOTO,$=id=>document.getElementById(id),lim=(v,a,b)=>Math.min(b,Math.max(a,v));
const QUATRO=!!MOTO.cambio4,   // Pop e Biz: 4 marchas, N embaixo e a ponta do pedal desce para subir marcha
  AUTO=!!MOTO.centrifuga,      // Biz: embreagem centrífuga, sem manete, com partida elétrica e a pedal
  ELETRICA=!QUATRO||AUTO, PEDAL=QUATRO, CORTA=!QUATRO, INJECAO=MOTO.id!=='100';
const ORDEM=QUATRO?[0,1,2,3,4]:[1,0,2,3,4,5],LENTA=1400,CORTE=8500;
const C={chave:false,corta:false,acel:0,segura:false,alvo:null,trava:false,emb:false,mil:0};

/* ---------- Desenho ---------- */
const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="gCromo" x2="0" y2="1"><stop offset="0" stop-color="#6f7478"/><stop offset=".18" stop-color="#f4f6f7"/><stop offset=".42" stop-color="#b3b8bc"/><stop offset=".62" stop-color="#5b6064"/><stop offset=".85" stop-color="#a9aeb2"/><stop offset="1" stop-color="#4a4e52"/></linearGradient>
<linearGradient id="gBarra" x2="0" y2="1"><stop offset="0" stop-color="#1b1c1e"/><stop offset=".25" stop-color="#777b80"/><stop offset=".45" stop-color="#303235"/><stop offset="1" stop-color="#08090a"/></linearGradient>
<linearGradient id="gAlu" x2="0" y2="1"><stop offset="0" stop-color="#eceeef"/><stop offset=".35" stop-color="#b9bdc0"/><stop offset=".7" stop-color="#83888c"/><stop offset="1" stop-color="#5a5e62"/></linearGradient>
<linearGradient id="gBorr" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset=".26" stop-color="#fff" stop-opacity=".2"/><stop offset=".5" stop-color="#000" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient>
<linearGradient id="gPlas" x2="0" y2="1"><stop offset="0" stop-color="#55585c"/><stop offset=".12" stop-color="#33363a"/><stop offset="1" stop-color="#131416"/></linearGradient>
<linearGradient id="gVerm" x2="0" y2="1"><stop offset="0" stop-color="#ff5a53"/><stop offset=".3" stop-color="#d1191f"/><stop offset="1" stop-color="#7c0b10"/></linearGradient>
<radialGradient id="gMost"><stop offset="0" stop-color="#25282b"/><stop offset=".8" stop-color="#0f1113"/><stop offset="1" stop-color="#050606"/></radialGradient>
<linearGradient id="gVidro" x2=".6" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity=".03"/><stop offset=".46" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="gMiolo" cx=".4" cy=".35"><stop offset="0" stop-color="#f3f4f5"/><stop offset=".6" stop-color="#9ea3a7"/><stop offset="1" stop-color="#5b6064"/></radialGradient>
<pattern id="pBorr" width="15" height="11" patternUnits="userSpaceOnUse"><rect width="15" height="11" fill="#1a1b1d"/><rect x="1.2" y="1.2" width="12.6" height="7.6" rx="2.2" fill="#303337"/><rect x="1.2" y="1.2" width="12.6" height="2.2" rx="1.1" fill="#4a4e53"/></pattern>
<pattern id="pAcel" href="#pBorr" width="15" height="11" patternUnits="userSpaceOnUse"/>
<filter id="fSomb" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-opacity=".38"/></filter>
<filter id="fBrilho" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs></svg>`;
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg',n:'egc','-':'g'};
function digito(x,y,w,h,cl){const t=w*.17,m=y+h/2,H=(x0,x1,yy)=>`M${x0+t*.55} ${yy}l${t*.5} ${-t/2}H${x1-t*1.05}l${t*.5} ${t/2}l${-t*.5} ${t/2}H${x0+t*1.05}z`,V=(xx,y0,y1)=>`M${xx} ${y0+t*.55}l${t/2} ${t*.5}V${y1-t*1.05}l${-t/2} ${t*.5}l${-t/2} ${-t*.5}V${y0+t*1.05}z`;
  const p={a:H(x,x+w,y),g:H(x,x+w,m),d:H(x,x+w,y+h),f:V(x,y,m),b:V(x+w,y,m),e:V(x,m,y+h),c:V(x+w,m,y+h)};
  return `<g class="dig ${cl}">`+Object.entries(p).map(([k,d])=>`<path data-s="${k}" d="${d}"/>`).join('')+'</g>'}
const poeDig=(g,c)=>{const s=SEG[c]||'';for(const p of g.children)p.classList.toggle('on',s.includes(p.dataset.s))};
const luz=(x,y,cl,des)=>`<g class="luz ${cl}" transform="translate(${x} ${y})">${des}</g>`;
const D_N='<text y="7" class="ln" font-size="21">N</text>',D_MIL='<path d="M-9-3h4l2-4h6v3h4l2 3v7h-3l-3 3h-8l-2-3h-2v3M-12 0v6M-2-10h7" fill="none" stroke-width="2.2"/>';

const bt=(cl,nome,s)=>`<g class="alvo ${cl}" role="button" tabindex="0" aria-label="${nome}">${s}</g>`;
const chaveG=(x,y,k=1)=>bt('c-chave','Chave de ignição',`<g transform="translate(${x} ${y}) scale(${k})"><circle r="40" fill="#0b0c0d" stroke="#3b3e42" stroke-width="2"/><circle r="27" fill="url(#gMiolo)" stroke="#303336" stroke-width="2"/>
<text x="-31" y="-25" class="cx off">OFF</text><text x="31" y="-25" class="cx on">ON</text><g class="gira-chave"><rect x="-3.5" y="-19" width="7" height="38" rx="2" fill="#18191b"/><path d="M-5 -17h10v18h-10z" fill="url(#gCromo)"/><path d="M-11 -4q11-7 22 0l4 36q-15 9-30 0z" fill="url(#gPlas)" stroke="#000"/><circle cy="24" r="4" fill="#0a0a0b" stroke="#666"/></g></g>`);
// Corta-corrente e botão da partida (nas Pop, no lugar da partida elétrica fica o pedal)
const cortaG=(x,y)=>bt('c-corta','Corta-corrente',`<g transform="translate(${x} ${y})"><rect x="-32" y="-17" width="64" height="34" rx="8" fill="#0a0b0c" stroke="#494d51"/><g class="tecla"><rect x="-29" y="-14" width="58" height="28" rx="6" fill="url(#gVerm)"/><g fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M-10-4a7 7 0 1 0 0 8M-10-8v4.5h-4.500" transform="translate(-2 0)"/><circle cx="15" r="6.500"/><path d="M10.500-4.500l9 9"/></g></g></g>`);
const partG=(x,y,r=17)=>bt('c-part','Partida elétrica',`<g transform="translate(${x} ${y}) scale(${r/17})"><circle r="20" fill="#0a0b0c" stroke="#54585c"/><g class="botao"><circle r="15.500" fill="url(#gPlas)" stroke="#000"/><path d="M-6-4a7.500 7.500 0 1 1 0 8M-9-2.500l3.500-2.500l1 4.500M2.500-5l-4 5.500h4l-2 5" fill="none" stroke="#ffd23c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></g>`);

const kickG=()=>bt('c-kick','Pedal de partida',`<circle r="33" fill="#0a0b0c" stroke="#54585c"/><g class="gira-kick"><path d="M-13 14L8-15l5 3L-6 20z" fill="url(#gCromo)" stroke="#000"/><rect x="2" y="-23" width="25" height="11" rx="5" fill="url(#pBorr)" stroke="#777"/><circle cx="-10" cy="16" r="7.500" fill="url(#gMiolo)" stroke="#000"/></g>`);
const lev='M-2-13C-40-24-120-36-196-29a12 12 0 1 0 2 22C-120-16-50-2-6 13z';
const maoEsq=()=>`<svg class="mao esq" viewBox="0 0 460 250">
<path d="M285 158C340 158 380 168 460 178V204C380 195 340 188 285 186z" fill="url(#gBarra)"/>
${bt('c-emb','Manete da embreagem',`<rect x="0" y="40" width="270" height="84" fill="transparent"/><g filter="url(#fSomb)"><g class="manete-e" style="transform-origin:262px 108px"><path transform="translate(262 108)" d="${lev}" fill="url(#gAlu)" stroke="#3c4043"/></g></g>`)}
<g filter="url(#fSomb)"><path d="M236 96h54q10 0 10 10v34h-68v-34q0-10 4-10z" fill="url(#gPlas)" stroke="#000"/><circle cx="262" cy="110" r="9" fill="url(#gMiolo)" stroke="#333"/>
<g transform="rotate(-3 120 170)"><rect x="14" y="146" width="206" height="50" rx="15" fill="url(#pBorr)"/><rect x="14" y="146" width="206" height="50" rx="15" fill="url(#gBorr)"/><rect x="4" y="150" width="16" height="42" rx="7" fill="url(#gBarra)"/><rect x="210" y="138" width="14" height="66" rx="6" fill="url(#gPlas)"/></g>
<rect x="222" y="128" width="88" height="88" rx="15" fill="url(#gPlas)" stroke="#000"/></g></svg>`;
const maoDir=()=>`<svg class="mao dir" viewBox="0 0 460 250">
<path d="M175 158C120 158 80 168 0 178V204C80 195 120 188 175 186z" fill="url(#gBarra)"/>
<g filter="url(#fSomb)"><path d="M118 88h92q8 0 8 10v42h-60l-40-14z" fill="url(#gPlas)" stroke="#000"/><rect x="112" y="62" width="74" height="44" rx="8" fill="url(#gPlas)" stroke="#000"/><rect x="108" y="56" width="82" height="12" rx="5" fill="#2b2d30" stroke="#000"/><circle cx="149" cy="87" r="10" fill="#c9a14a" stroke="#0a0a0b" stroke-width="3"/><circle cx="198" cy="110" r="9" fill="url(#gMiolo)" stroke="#333"/></g>
${bt('c-acel','Acelerador',`<g filter="url(#fSomb)"><g transform="rotate(3 340 170)"><rect x="240" y="146" width="206" height="50" rx="15" fill="url(#pAcel)"/><rect x="240" y="146" width="206" height="50" rx="15" fill="url(#gBorr)"/><rect x="440" y="150" width="16" height="42" rx="7" fill="url(#gBarra)"/><rect x="236" y="138" width="14" height="66" rx="6" fill="url(#gPlas)"/></g></g>`)}
<rect x="150" y="128" width="88" height="88" rx="15" fill="url(#gPlas)" stroke="#000" filter="url(#fSomb)"/></svg>`;
const painelDigital=()=>`<svg class="painel-moto" viewBox="0 4 440 230"><path filter="url(#fSomb)" d="M42 10H398Q428 12 432 44L424 178Q420 212 386 216L300 226H140L54 216Q20 212 16 178L8 44Q12 12 42 10z" fill="url(#gPlas)" stroke="#000"/>
<rect x="34" y="26" width="372" height="146" rx="12" fill="#0a1216" stroke="#000" stroke-width="3"/><g class="lcd"><g class="barras">${Array.from({length:26},(_,i)=>`<path data-b="${i}" d="M${52+i*13} ${64-i*.55-6}h9.500v${14+i*.55}h-9.500z"/>`).join('')}</g>
${[0,2,4,6,8,10].map(n=>`<text x="${52+n*33.4}" y="44" class="lt" font-size="11">${n}</text>`).join('')}
${digito(136,92,34,62,'d-c')}${digito(186,92,34,62,'d-d')}${digito(236,92,34,62,'d-u')}<text x="303" y="154" class="lt" font-size="15">km/h</text>
<text x="50" y="98" class="lt ini" font-size="12">MARCHA</text>${digito(56,110,26,44,'d-marcha')}<text x="392" y="98" class="lt fim" font-size="12">rpm</text><text x="392" y="125" class="lt fim t-rpm" font-size="24">0</text></g>
<rect x="34" y="26" width="372" height="146" rx="12" fill="url(#gVidro)" pointer-events="none"/>${luz(INJECAO?196:220,196,'l-n',D_N)}${INJECAO?luz(244,196,'l-mil',D_MIL):''}</svg>`;
// Pedal de marcha visto do lado esquerdo da moto, com a frente para a esquerda
const pedal=()=>`<svg class="pedal" viewBox="0 0 250 170"><g filter="url(#fSomb)"><g class="gira-pedal" style="transform-origin:206px 92px"><path d="M206 78Q150 74 116 88Q92 98 66 94V108Q96 114 122 102Q152 92 206 106z" fill="url(#gCromo)" stroke="#33373a"/><rect x="22" y="80" width="58" height="42" rx="12" fill="url(#pBorr)"/><rect x="22" y="80" width="58" height="42" rx="12" fill="url(#gBorr)"/><circle cx="206" cy="92" r="24" fill="url(#gMiolo)" stroke="#33373a" stroke-width="2"/><circle cx="206" cy="92" r="11" fill="#33373a"/><path d="M206 84l7 4v8l-7 4l-7-4v-8z" fill="#8f9498"/></g></g>
${bt('c-sobe',QUATRO?'Voltar marcha':'Subir marcha','<rect x="8" y="2" width="128" height="68" fill="transparent"/><circle cx="51" cy="37" r="25" class="bola"/><path d="M39 43l12-13l12 13" class="ponta"/>')}
${bt('c-desce',QUATRO?'Subir marcha':'Reduzir marcha','<rect x="8" y="128" width="128" height="42" fill="transparent"/><circle cx="51" cy="146" r="22" class="bola"/><path d="M39 140l12 13l12-13" class="ponta"/>')}</svg>`;
const escada=()=>`<div class="escada" role="group" aria-label="Marchas">${ORDEM.map(m=>`<button type="button" data-g="${m}">${m||'N'}</button>`).join('')}</div>`;
const trava='<button type="button" class="chip c-trava" aria-pressed="false"><span>Travar</span><span class="trava-fim">acelerador</span></button>';
/* ---------- Montagem ---------- */
document.body.insertAdjacentHTML('beforeend',DEFS);
const novo=(cl,html)=>{const e=document.createElement('div');e.className=cl;e.innerHTML=html;return e};
const miolo=t=>t.replace(/^<svg[^>]*>|<\/svg>$/g,'');
const palco=document.querySelector('.palco');
const topo=novo('por-cima','<button type="button" class="chip c-som" aria-pressed="true" aria-label="Som"><svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h3l5 4V6L7 10zM16 9q2 3 0 6M18.500 6.500q4 5.500 0 11"/></svg><span>Som</span></button>');
const nome=(e,t)=>{e.textContent=t},curto=matchMedia('(max-width:860px)').matches;   // no celular os nomes precisam ser curtos
nome($('f-real'),curto?'Real':'Tempo real');if(curto){nome($('f-devagar'),'Lenta');nome($('vistas').children[1],'Dentro');nome($('vistas').children[2],'Câmbio')}
topo.prepend($('vistas'),$('f-real').parentNode);
const aviso=novo('aviso-moto','');aviso.setAttribute('role','status');palco.append(topo,aviso,$('bloco-lento'));
// Esconde o painel inteiro e deixa o motor na tela toda. O motor continua como estava, e o botão mostra a marcha e a velocidade.
const esconde=novo('','<button type="button" class="chip c-esconde"><svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path class="fecha" d="M4 4h16v16H4zM14 4v16M7 9l3 3-3 3"/><path class="abre" d="M4 4h16v16H4zM14 4v16M10 9l-3 3 3 3"/></svg><span></span><b></b></button>').firstChild;palco.append(esconde);
function semPainel(on){document.body.classList.toggle('sem-painel',on);esconde.children[1].textContent=on?'Mostrar painel':curto?'Esconder':'Esconder painel';esconde.setAttribute('aria-expanded',!on)}
esconde.onclick=()=>{semPainel(!document.body.classList.contains('sem-painel'));window.scrollTo(0,0)};semPainel(false);
const botao=(nome,caixa,g)=>`<figure><svg viewBox="${caixa}">${g}</svg><figcaption>${nome}</figcaption></figure>`;
const coluna=novo('coluna'+(AUTO?' sem-manete':''),painelDigital()+`<div class="botoeira">${botao('Chave','-48 -46 96 92',chaveG(0,0))}${CORTA?botao('Corta-corrente','-40 -38 80 76',cortaG(0,0)):''}${ELETRICA?botao('Partida','-40 -38 80 76',partG(0,0,30)):''}${PEDAL?botao(AUTO?'Partida no pedal':'Pedal de partida','-40 -38 80 76',kickG()):''}</div>
  <div class="cartao ca-pedal"><h3>Pedal de marcha</h3>${pedal()}</div>${AUTO?'':`<div class="cartao ca-emb"><h3>Embreagem</h3><svg viewBox="0 48 320 162">${miolo(maoEsq())}</svg></div>`}${escada()}
  <div class="cartao ca-acel"><h3>Acelerador</h3><svg viewBox="226 126 234 84">${miolo(maoDir())}</svg>${trava}</div>`);
$('painel-func').prepend(coluna);
const um=s=>$('conteudo').querySelectorAll('.'+s);

/* ---------- Funcionamento ---------- */
let tempoAviso=0;
function diz(t,s=4){if(t)aviso.textContent=t;aviso.classList.toggle('ve',!!t);tempoAviso=s}
const som=on=>{if(($('f-som').getAttribute('aria-pressed')==='true')!==on)$('f-som').click()};
let querSom=true;
function ligaChave(){C.chave=!C.chave;if(C.chave){C.mil=2;if(querSom)som(true);   // o iPhone só libera o som depois de um toque completo, por isso ele é preparado aqui
  diz(!ELETRICA?'Chave ligada. Pise no pedal de partida.':F.marcha&&!AUTO?'Chave ligada. Aperte a embreagem e dê a partida.':'Chave ligada. Aperte o botão de partida.')}else{if(F.ligado)$('f-liga').click();diz('Chave desligada.')}}
function partida(pedal){
  if(!C.chave)return diz('Ligue a chave primeiro.');
  if(C.corta)return diz('O corta-corrente está desligado. Toque na tecla vermelha.');
  if(F.ligado)return;
  if(ELETRICA&&!AUTO&&F.marcha&&!C.emb&&F.emb<.5)return diz('Com marcha engatada, a partida só funciona com a embreagem apertada. Aperte a manete ou coloque em N.');
  if(querSom)som(true);$(pedal===true&&AUTO?'f-pedal':'f-liga').click();diz('')}
function corta(){C.corta=!C.corta;if(C.corta&&F.ligado){$('f-liga').click();diz('Motor cortado.')}else diz(C.corta?'Corta-corrente desligado: o motor não pega.':'Corta-corrente ligado.')}
function marchaPara(m){if(m!==F.marcha){M.trocaMarcha(m);M.alvos()}}
// O pedal anda uma marcha por vez. Da 1ª para cima ele passa direto pelo neutro, como na moto.
function pisa(cima){let i=ORDEM.indexOf(F.marcha)+(cima?1:-1);if(!QUATRO&&F.marcha&&ORDEM[i]===0)i+=cima?1:-1;if(ORDEM[i]!=null)marchaPara(ORDEM[i])}
const toca=(cl,f)=>um(cl).forEach(e=>{e.addEventListener('click',f);e.addEventListener('mousedown',v=>v.preventDefault());e.addEventListener('keydown',k=>{if(e.tagName!=='BUTTON'&&(k.key==='Enter'||k.key===' ')){k.preventDefault();f()}})});
const segura=(cl,a,s,mexe)=>um(cl).forEach(e=>{e.addEventListener('pointerdown',v=>{v.preventDefault();e.setPointerCapture(v.pointerId);a(v)});for(const n of ['pointerup','pointercancel','lostpointercapture'])e.addEventListener(n,s);if(mexe)e.addEventListener('pointermove',mexe);
  e.addEventListener('keydown',k=>{if((k.key==='Enter'||k.key===' ')){k.preventDefault();if(!k.repeat)a()}});e.addEventListener('keyup',k=>{if(k.key==='Enter'||k.key===' ')s()});e.addEventListener('contextmenu',v=>v.preventDefault())});
toca('c-chave',ligaChave);toca('c-corta',corta);toca('c-kick',()=>partida(true));toca('c-sobe',()=>pisa(!QUATRO));toca('c-desce',()=>pisa(QUATRO));
segura('c-part',()=>{C.aperta=1;partida()},()=>{C.aperta=0});
segura('c-emb',()=>{C.emb=true},()=>{C.emb=false});
// Segurar o punho acelera aos poucos. Arrastar escolhe o quanto. Soltar fecha, a não ser que esteja travado.
let y0=0,a0=0;
segura('c-acel',v=>{C.segura=true;C.alvo=null;y0=v?v.clientY:0;a0=C.acel;if(!F.ligado)diz(C.chave?'Dê a partida para o motor responder.':'Ligue a chave e dê a partida.')},()=>{C.segura=false;C.alvo=null},v=>{if(C.segura&&(C.alvo!=null||Math.abs(v.clientY-y0)>5))C.alvo=lim(a0+(v.clientY-y0)/110,0,1)});
um('c-trava').forEach(b=>b.onclick=()=>{C.trava=!C.trava;b.setAttribute('aria-pressed',C.trava);b.firstChild.textContent=C.trava?'Soltar':'Travar'});
um('c-som').forEach(b=>b.onclick=()=>{querSom=!querSom;b.setAttribute('aria-pressed',querSom);som(querSom&&F.ligado)});
um('escada').forEach(e=>e.onclick=v=>{const b=v.target.closest('button');if(b)marchaPara(+b.dataset.g)});
const tec={ArrowUp:v=>{C.segura=v},Shift:v=>{C.emb=v}};
const pode=e=>M.S.tela==='func'&&e.target!==$('cena')&&e.target.type!=='range'&&!$('troca').open;
addEventListener('keydown',e=>{if(!pode(e)||e.repeat)return;if(tec[e.key]){e.preventDefault();tec[e.key](true)}else if(e.key==='ArrowRight')pisa(true);else if(e.key==='ArrowLeft')pisa(false)});
addEventListener('keyup',e=>{if(tec[e.key])tec[e.key](false)});addEventListener('blur',()=>{C.segura=C.emb=false});

/* ---------- A cada imagem ---------- */
let ant=0,rpmV=0,kmhV=0;
const est=(cl,t)=>um(cl).forEach(e=>e.style.transform=t);
function anda(dt){
  const alvo=C.alvo!=null?C.alvo:C.segura?1:C.trava?C.acel:0,v=C.alvo!=null?6:C.segura?.75:4;C.acel+=lim(alvo-C.acel,-dt*4,dt*v);
  F.rpm=LENTA+(CORTE-LENTA)*C.acel;F.manete=C.emb;
  C.mil=Math.max(0,C.mil-dt);if(tempoAviso>0&&(tempoAviso-=dt)<=0)diz('');
  const rpm=F.rot*F.ritmo,trocando=F.passo&&F.passo.t!=='solta',m=F.engatada||F.marcha;
  const kmh=m&&!(trocando&&!F.sinc)?(trocando?kmhV:F.rot*(F.emb>.5?0:1)*F.ritmo*(AUTO?F.pegou:1)*MOTO.pinhao/MOTO.coroa*M.K1/M.rel(m)*2*Math.PI*MOTO.raioRoda*.06):0;
  const k=1-Math.exp(-dt/.07);rpmV+=((C.chave?rpm:0)-rpmV)*k;kmhV+=(kmh-kmhV)*(1-Math.exp(-dt/(kmh<kmhV*.6?.9:.09)));
  if(M.S.tela!=='func')return;
  est('gira-chave',`rotate(${C.chave?48:-48}deg)`);um('c-corta').forEach(e=>e.classList.toggle('cortado',C.corta));
  const e=F.emb;est('manete-e',`rotate(${-17*e}deg)`);est('gira-kick',`rotate(${lim(-F.part*.5,0,60)}deg)`);
  est('gira-pedal',`rotate(${(QUATRO?-1:1)*(F.pedal||0)*1.3}deg)`);
  um('c-part').forEach(x=>x.classList.toggle('press',!!C.aperta));
  $('pAcel').setAttribute('patternTransform',`translate(0 ${C.acel*33})`);
  const L={n:C.chave&&!F.marcha&&!trocando,mil:C.mil>0};for(const x in L)um('l-'+x).forEach(y=>y.classList.toggle('on',L[x]));
  document.body.classList.toggle('ignicao',C.chave);
  const resumo=F.ligado?(F.marcha?F.marcha+'ª, ':'N, ')+Math.round(kmhV)+' km/h':'';if(esconde.lastChild.textContent!==resumo)esconde.lastChild.textContent=resumo;
  um('d-marcha').forEach(x=>poeDig(x,!C.chave?'':trocando?'-':F.marcha?String(F.marcha):'n'));
  const s=String(Math.round(kmhV)).padStart(3,' ');['d-c','d-d','d-u'].forEach((c,i)=>um(c).forEach(x=>poeDig(x,C.chave?s[i]:'')));
  um('barras').forEach(x=>{for(const b of x.children)b.classList.toggle('on',C.chave&&rpmV/10000*26>+b.dataset.b+.3)});
  um('t-rpm').forEach(x=>x.textContent=C.chave?(Math.round(rpmV/50)*50).toLocaleString('pt-BR'):'');
  um('escada').forEach(x=>{for(const b of x.children)b.setAttribute('aria-pressed',+b.dataset.g===F.marcha)})}
F.vista='dentro';M.trocaMarcha(0);F.passo=null;F.engatada=0;F.pos=QUATRO?0:1;
diz('Gire a chave para começar.',9);
new MutationObserver(()=>{if(M.S.tela!=='func')C.segura=C.emb=false}).observe(document.body,{attributes:true,attributeFilter:['data-tela']});
function quadro(t){anda(Math.min(.05,(t-ant)/1000||0));ant=t;if(!window.__parar)requestAnimationFrame(quadro)}requestAnimationFrame(quadro);
window.__comandos={C,anda,ligaChave,partida,pisa,marchaPara,diz};
})();
