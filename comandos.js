/* Comandos de moto da tela "Motor funcionando": chave, corta-corrente, partida, acelerador, embreagem, freio e pedal de marcha.
   Três desenhos para escolher: ?painel=1 guidão, 2 painel ao lado, 3 tela cheia. */
(function(){
'use strict';
const M=window.__motor;if(!M)return;
const F=M.S.func,MOTO=window.MOTO,$=id=>document.getElementById(id),lim=(v,a,b)=>Math.min(b,Math.max(a,v));
const POP=!!MOTO.cambio4,ORDEM=POP?[0,1,2,3,4]:[1,0,2,3,4,5],MAX=POP?120:140,LENTA=1400,CORTE=8500;
const C={chave:false,corta:false,acel:0,segura:false,alvo:null,trava:false,emb:false,freio:false,seta:0,mil:0,pe:0,chuta:0};
const VISUAL=+((/[?&]painel=([123])/.exec(location.search)||[])[1]||window.PAINEL||1);

/* ---------- Desenho ---------- */
const pol=(x,y,r,g)=>[x+r*Math.cos(g*Math.PI/180),y+r*Math.sin(g*Math.PI/180)].map(v=>v.toFixed(1));
const arco=(x,y,r,a,b)=>`M${pol(x,y,r,a)}A${r} ${r} 0 ${b-a>180?1:0} 1 ${pol(x,y,r,b)}`;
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
<filter id="fSomb" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-opacity=".38"/></filter>
<filter id="fBrilho" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs></svg>`;
const A0=140,A1=400;   // começo e fim da escala dos relógios, em graus
function relogio(x,y,r,cl,max,passo,div,nome,verm){let s=`<circle cx="${x}" cy="${y}" r="${r+7}" fill="url(#gCromo)"/><circle cx="${x}" cy="${y}" r="${r+2}" fill="#060707"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#gMost)"/>`;
  if(verm)s+=`<path d="${arco(x,y,r-7,A0+(A1-A0)*verm/max,A1)}" stroke="#e02a2f" stroke-width="7" fill="none"/>`;
  const n=max/passo*div;for(let i=0;i<=n;i++){const g=A0+(A1-A0)*i/n,cheio=i%div===0,[a,b]=pol(x,y,r-4,g),[c,d]=pol(x,y,r-(cheio?15:9),g);s+=`<path d="M${a} ${b}L${c} ${d}" stroke="${cheio?'#fff':'#a9adb1'}" stroke-width="${cheio?2.6:1.2}"/>`;
    if(cheio){const [e,f]=pol(x,y,r-27,g);s+=`<text x="${e}" y="${+f+5}" class="nr" font-size="${r*.165}">${i/div*passo}</text>`}}
  return s+`<text x="${x}" y="${y+r*.5}" class="un" font-size="${r*.125}">${nome}</text><g class="${cl}" style="transform-origin:${x}px ${y}px"><path d="M${x-6} ${y-3.5}L${x+r-14} ${y-1}v2L${x-6} ${y+3.5}z" fill="#ff3a35"/></g><circle cx="${x}" cy="${y}" r="${r*.11}" fill="#1d1f22" stroke="#44484c" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#gVidro)" pointer-events="none"/>`}
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg',n:'egc','-':'g'};
function digito(x,y,w,h,cl){const t=w*.17,m=y+h/2,H=(x0,x1,yy)=>`M${x0+t*.55} ${yy}l${t*.5} ${-t/2}H${x1-t*1.05}l${t*.5} ${t/2}l${-t*.5} ${t/2}H${x0+t*1.05}z`,V=(xx,y0,y1)=>`M${xx} ${y0+t*.55}l${t/2} ${t*.5}V${y1-t*1.05}l${-t/2} ${t*.5}l${-t/2} ${-t*.5}V${y0+t*1.05}z`;
  const p={a:H(x,x+w,y),g:H(x,x+w,m),d:H(x,x+w,y+h),f:V(x,y,m),b:V(x+w,y,m),e:V(x,m,y+h),c:V(x+w,m,y+h)};
  return `<g class="dig ${cl}">`+Object.entries(p).map(([k,d])=>`<path data-s="${k}" d="${d}"/>`).join('')+'</g>'}
const poeDig=(g,c)=>{const s=SEG[c]||'';for(const p of g.children)p.classList.toggle('on',s.includes(p.dataset.s))};
const luz=(x,y,cl,des)=>`<g class="luz ${cl}" transform="translate(${x} ${y})">${des}</g>`;
const D_N='<text y="7" class="ln" font-size="21">N</text>',D_MIL='<path d="M-9-3h4l2-4h6v3h4l2 3v7h-3l-3 3h-8l-2-3h-2v3M-12 0v6M-2-10h7" fill="none" stroke-width="2.2"/>',D_SE='<path d="M-9 0l8-8v5h8v6h-8v5z"/>',D_SD='<path d="M9 0l-8-8v5h-8v6h8v5z"/>';

const bt=(cl,nome,s)=>`<g class="alvo ${cl}" role="button" tabindex="0" aria-label="${nome}">${s}</g>`;
const chaveG=(x,y,k=1)=>bt('c-chave','Chave de ignição',`<g transform="translate(${x} ${y}) scale(${k})"><circle r="40" fill="#0b0c0d" stroke="#3b3e42" stroke-width="2"/><circle r="27" fill="url(#gMiolo)" stroke="#303336" stroke-width="2"/>
<text x="-31" y="-25" class="cx off">OFF</text><text x="31" y="-25" class="cx on">ON</text><g class="gira-chave"><rect x="-3.5" y="-19" width="7" height="38" rx="2" fill="#18191b"/><path d="M-5 -17h10v18h-10z" fill="url(#gCromo)"/><path d="M-11 -4q11-7 22 0l4 36q-15 9-30 0z" fill="url(#gPlas)" stroke="#000"/><circle cy="24" r="4" fill="#0a0a0b" stroke="#666"/></g></g>`);
// Corta-corrente e botão da partida (nas Pop, no lugar da partida elétrica fica o pedal)
const cortaG=(x,y)=>bt('c-corta','Corta-corrente',`<g transform="translate(${x} ${y})"><rect x="-32" y="-17" width="64" height="34" rx="8" fill="#0a0b0c" stroke="#494d51"/><g class="tecla"><rect x="-29" y="-14" width="58" height="28" rx="6" fill="url(#gVerm)"/><g fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M-10-4a7 7 0 1 0 0 8M-10-8v4.5h-4.500" transform="translate(-2 0)"/><circle cx="15" r="6.500"/><path d="M10.500-4.500l9 9"/></g></g></g>`);
const partG=(x,y,r=17)=>bt('c-part','Partida elétrica',`<g transform="translate(${x} ${y}) scale(${r/17})"><circle r="20" fill="#0a0b0c" stroke="#54585c"/><g class="botao"><circle r="15.500" fill="url(#gPlas)" stroke="#000"/><path d="M-6-4a7.500 7.500 0 1 1 0 8M-9-2.500l3.500-2.500l1 4.500M2.500-5l-4 5.500h4l-2 5" fill="none" stroke="#ffd23c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></g>`);

const lev='M-2-13C-40-24-120-36-196-29a12 12 0 1 0 2 22C-120-16-50-2-6 13z';
const maoEsq=()=>`<svg class="mao esq" viewBox="0 0 460 250">
<path d="M285 158C340 158 380 168 460 178V204C380 195 340 188 285 186z" fill="url(#gBarra)"/>
${bt('c-emb','Manete da embreagem',`<rect x="0" y="40" width="270" height="84" fill="transparent"/><g filter="url(#fSomb)"><g class="manete-e" style="transform-origin:262px 108px"><path transform="translate(262 108)" d="${lev}" fill="url(#gAlu)" stroke="#3c4043"/></g></g>`)}
<g filter="url(#fSomb)"><path d="M236 96h54q10 0 10 10v34h-68v-34q0-10 4-10z" fill="url(#gPlas)" stroke="#000"/><circle cx="262" cy="110" r="9" fill="url(#gMiolo)" stroke="#333"/>
<g transform="rotate(-3 120 170)"><rect x="14" y="146" width="206" height="50" rx="15" fill="url(#pBorr)"/><rect x="14" y="146" width="206" height="50" rx="15" fill="url(#gBorr)"/><rect x="4" y="150" width="16" height="42" rx="7" fill="url(#gBarra)"/><rect x="210" y="138" width="14" height="66" rx="6" fill="url(#gPlas)"/></g>
<rect x="222" y="128" width="88" height="88" rx="15" fill="url(#gPlas)" stroke="#000"/></g>
${bt('c-seta','Setas','<rect x="238" y="140" width="56" height="24" rx="8" fill="#0a0b0c" stroke="#494d51"/><path d="M246 152l7-6v12zM286 152l-7-6v12z" fill="#8b9094"/><rect class="pino-seta" x="258" y="137" width="16" height="30" rx="5" fill="url(#gPlas)" stroke="#6a6e72"/>')}
${bt('c-buz','Buzina','<circle cx="266" cy="191" r="16" fill="#0a0b0c" stroke="#54585c"/><g class="botao" style="transform-origin:266px 191px"><circle cx="266" cy="191" r="12" fill="url(#gVerm)"/><path d="M260 189v4h3l5 4v-12l-5 4zM271 187q3 4 0 8" fill="none" stroke="#fff" stroke-width="1.600"/></g>')}
<text x="116" y="232" class="leg">EMBREAGEM</text></svg>`;
const maoDir=()=>`<svg class="mao dir" viewBox="0 0 460 250">
<path d="M175 158C120 158 80 168 0 178V204C80 195 120 188 175 186z" fill="url(#gBarra)"/>
${bt('c-freio','Manete do freio',`<rect x="190" y="40" width="270" height="84" fill="transparent"/><g filter="url(#fSomb)"><g class="manete-f" style="transform-origin:198px 108px"><path transform="translate(198 108) scale(-1 1)" d="${lev}" fill="url(#gAlu)" stroke="#3c4043"/></g></g>`)}
<g filter="url(#fSomb)"><path d="M118 88h92q8 0 8 10v42h-60l-40-14z" fill="url(#gPlas)" stroke="#000"/><rect x="112" y="62" width="74" height="44" rx="8" fill="url(#gPlas)" stroke="#000"/><rect x="108" y="56" width="82" height="12" rx="5" fill="#2b2d30" stroke="#000"/><circle cx="149" cy="87" r="10" fill="#c9a14a" stroke="#0a0a0b" stroke-width="3"/><circle cx="198" cy="110" r="9" fill="url(#gMiolo)" stroke="#333"/></g>
${bt('c-acel','Acelerador',`<g filter="url(#fSomb)"><g transform="rotate(3 340 170)"><rect x="240" y="146" width="206" height="50" rx="15" class="borracha"/><rect x="240" y="146" width="206" height="50" rx="15" fill="url(#gBorr)"/><rect x="440" y="150" width="16" height="42" rx="7" fill="url(#gBarra)"/><rect x="236" y="138" width="14" height="66" rx="6" fill="url(#gPlas)"/></g></g><path class="seta-ac" d="M343 206v-22m-9 13l9 9l9-9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`)}
<rect x="150" y="128" width="88" height="88" rx="15" fill="url(#gPlas)" stroke="#000" filter="url(#fSomb)"/>${cortaG(194,150)}${POP?'':partG(194,191)}
<text x="343" y="232" class="leg">ACELERADOR</text></svg>`;
const painelAnalogico=()=>`<svg class="painel-moto" viewBox="0 0 560 300"><path filter="url(#fSomb)" d="M60 34Q150-4 280 10Q410-4 500 34Q556 62 552 150Q548 226 486 254Q420 276 372 252L350 290H210L188 252Q140 276 74 254Q12 226 8 150Q4 62 60 34z" fill="url(#gPlas)" stroke="#000"/><path d="M66 42Q152 6 280 19Q408 6 494 42Q544 68 543 150" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>
${relogio(130,146,99,'ag-rpm',10,1,2,'x1000 rpm',8.5)}${relogio(430,146,99,'ag-kmh',MAX,20,2,'km/h')}
<rect x="247" y="34" width="66" height="78" rx="9" fill="#050706" stroke="#3a3e42" stroke-width="2"/>${digito(265,49,30,48,'d-marcha')}<text x="280" y="128" class="un" font-size="11">MARCHA</text>
${luz(258,152,'l-n',D_N)}${luz(303,152,'l-mil',D_MIL)}${luz(258,182,'l-se',D_SE)}${luz(303,182,'l-sd',D_SD)}${chaveG(280,244,.98)}</svg>`;
const painelDigital=()=>`<svg class="painel-moto" viewBox="0 4 440 230"><path filter="url(#fSomb)" d="M42 10H398Q428 12 432 44L424 178Q420 212 386 216L300 226H140L54 216Q20 212 16 178L8 44Q12 12 42 10z" fill="url(#gPlas)" stroke="#000"/>
<rect x="34" y="26" width="372" height="146" rx="12" fill="#0a1216" stroke="#000" stroke-width="3"/><g class="lcd"><g class="barras">${Array.from({length:26},(_,i)=>`<path data-b="${i}" d="M${52+i*13} ${64-i*.55-6}h9.500v${14+i*.55}h-9.500z"/>`).join('')}</g>
${[0,2,4,6,8,10].map(n=>`<text x="${52+n*33.4}" y="44" class="lt" font-size="11">${n}</text>`).join('')}
${digito(136,92,34,62,'d-c')}${digito(186,92,34,62,'d-d')}${digito(236,92,34,62,'d-u')}<text x="303" y="154" class="lt" font-size="15">km/h</text>
<text x="50" y="98" class="lt ini" font-size="12">MARCHA</text>${digito(56,110,26,44,'d-marcha')}<text x="392" y="98" class="lt fim" font-size="12">rpm</text><text x="392" y="125" class="lt fim t-rpm" font-size="24">0</text></g>
<rect x="34" y="26" width="372" height="146" rx="12" fill="url(#gVidro)" pointer-events="none"/>${luz(120,196,'l-se',D_SE)}${luz(186,196,'l-n',D_N)}${luz(254,196,'l-mil',D_MIL)}${luz(320,196,'l-sd',D_SD)}</svg>`;
const painelMeio=()=>`<svg class="painel-moto" viewBox="0 0 520 350"><circle cx="260" cy="190" r="186" fill="#08090a" opacity=".86"/><path d="${arco(260,190,164,A0,A1)}" stroke="#ffffff22" stroke-width="16" fill="none"/><path class="arco-rpm" pathLength="100" d="${arco(260,190,164,A0,A1)}" stroke="#ff3a35" stroke-width="16" fill="none" stroke-dasharray="0 200"/><path d="${arco(260,190,176,A0+(A1-A0)*.85,A1)}" stroke="#ff3a35" stroke-width="3" fill="none"/>
${Array.from({length:11},(_,i)=>{const [x,y]=pol(260,190,136,A0+(A1-A0)*i/10),[a,b]=pol(260,190,155,A0+(A1-A0)*i/10),[c,d]=pol(260,190,173,A0+(A1-A0)*i/10);return `<path d="M${a} ${b}L${c} ${d}" stroke="#0c0d0e" stroke-width="3"/><text x="${x}" y="${+y+6}" class="nr" font-size="18">${i}</text>`}).join('')}
<text x="260" y="122" class="un" font-size="13">x1000 rpm</text><text x="260" y="212" class="hud-v" font-size="92">0</text><text x="260" y="238" class="un" font-size="17">km/h</text>
${luz(196,268,'l-se',D_SE)}${luz(238,268,'l-n',D_N)}${luz(282,268,'l-mil',D_MIL)}${luz(324,268,'l-sd',D_SD)}</svg>`;
// Pedal de marcha visto do lado esquerdo da moto, com a frente para a esquerda
const pedal=()=>`<svg class="pedal" viewBox="0 0 250 170"><g filter="url(#fSomb)"><g class="gira-pedal" style="transform-origin:206px 92px"><path d="M206 78Q150 74 116 88Q92 98 66 94V108Q96 114 122 102Q152 92 206 106z" fill="url(#gCromo)" stroke="#33373a"/><rect x="22" y="80" width="58" height="42" rx="12" fill="url(#pBorr)"/><rect x="22" y="80" width="58" height="42" rx="12" fill="url(#gBorr)"/><circle cx="206" cy="92" r="24" fill="url(#gMiolo)" stroke="#33373a" stroke-width="2"/><circle cx="206" cy="92" r="11" fill="#33373a"/><path d="M206 84l7 4v8l-7 4l-7-4v-8z" fill="#8f9498"/></g></g>
${bt('c-sobe',POP?'Voltar marcha':'Subir marcha','<rect x="8" y="2" width="128" height="68" fill="transparent"/><circle cx="51" cy="37" r="25" class="bola"/><path d="M39 43l12-13l12 13" class="ponta"/>')}
${bt('c-desce',POP?'Subir marcha':'Reduzir marcha','<rect x="8" y="128" width="128" height="42" fill="transparent"/><circle cx="51" cy="146" r="22" class="bola"/><path d="M39 140l12 13l12-13" class="ponta"/>')}</svg>`;
const escada=()=>`<div class="escada" role="group" aria-label="Marchas">${ORDEM.map(m=>`<button type="button" data-g="${m}">${m||'N'}</button>`).join('')}</div>`;
const trava='<button type="button" class="chip c-trava" aria-pressed="false"><span>Travar</span><span class="trava-fim">acelerador</span></button>';
const kick='<button type="button" class="chip c-kick">Pisar no pedal de partida</button>';

/* ---------- Montagem de cada desenho ---------- */
document.body.classList.add('moto','moto'+VISUAL);document.body.insertAdjacentHTML('beforeend',DEFS);
const novo=(cl,html)=>{const e=document.createElement('div');e.className=cl;e.innerHTML=html;return e};
const palco=document.querySelector('.palco'),aside=$('painel-func'),main=$('conteudo');
const vistas=$('vistas'),veloc=$('f-real').parentNode;
$('f-real').textContent='Tempo real';
const topo=novo('por-cima','<button type="button" class="chip c-som" aria-pressed="true"><svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h3l5 4V6L7 10zM16 9q2 3 0 6M18.500 6.500q4 5.500 0 11"/></svg><span>Som</span></button>');
topo.prepend(vistas,veloc);
const aviso=novo('aviso-moto','');aviso.setAttribute('role','status');palco.append(aviso);
let caixa;
if(VISUAL===1){palco.append(topo);
  const pe=novo('pe',`<strong>Pedal de marcha</strong><div>${pedal()}${escada()}</div>`);palco.append(pe);
  const cel=matchMedia('(max-width:860px)'),poe=()=>(cel.matches?caixa:palco).append(pe);
  caixa=novo('guidao',maoEsq()+painelAnalogico()+maoDir()+`<div class="extra">${POP?kick:''}${trava}</div>`);main.append(caixa);poe();cel.onchange=poe}
else if(VISUAL===2){
  caixa=novo('coluna',painelDigital()+`<div class="botoeira"><figure><svg viewBox="-48 -46 96 92">${chaveG(0,0)}</svg><figcaption>Chave</figcaption></figure><figure><svg viewBox="-40 -38 80 76">${cortaG(0,0)}</svg><figcaption>Corta-corrente</figcaption></figure><figure>${POP?kick:`<svg viewBox="-40 -38 80 76">${partG(0,0,30)}</svg>`}<figcaption>Partida</figcaption></figure></div>
  <div class="dupla"><div class="cartao"><h3>Pedal de marcha</h3>${pedal()}</div><div class="cartao"><h3>Embreagem</h3><svg class="man" viewBox="0 30 320 180">${maoEsq().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg></div></div>${escada()}
  <div class="cartao acel"><h3>Acelerador</h3><svg viewBox="226 126 234 84">${maoDir().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>${trava}</div>`);
  aside.prepend(caixa);palco.append(topo)}
else{
  palco.append(topo);
  caixa=novo('hud',`<div class="h-esq"><div class="punho p-emb"><svg viewBox="0 0 120 250">${bt('c-emb','Manete da embreagem',`<rect width="120" height="250" fill="transparent"/><g class="manete-v" style="transform-origin:86px 226px"><path d="M74 232C60 170 40 110 40 34a13 13 0 1 1 25 1C66 104 84 160 100 222z" fill="url(#gAlu)" stroke="#222"/></g><circle cx="87" cy="226" r="17" fill="url(#gMiolo)" stroke="#222"/>`)}</svg><span>Embreagem</span></div><div class="punho">${pedal()}<span>Marcha</span></div></div>
  <div class="h-meio">${painelMeio()}${escada()}</div>
  <div class="h-dir"><div class="punho ign"><svg viewBox="-48 -46 96 92">${chaveG(0,0)}</svg><svg viewBox="-40 -24 80 48">${cortaG(0,0)}</svg>${POP?kick:`<svg viewBox="-40 -38 80 76">${partG(0,0,30)}</svg>`}</div><div class="punho">
  <svg viewBox="0 0 120 250">${bt('c-acel','Acelerador',`<rect width="120" height="250" fill="transparent"/><g filter="url(#fSomb)"><rect x="34" y="14" width="56" height="210" rx="16" class="borracha"/><rect x="34" y="14" width="56" height="210" rx="16" fill="url(#gBorrV)"/><rect x="26" y="212" width="72" height="16" rx="7" fill="url(#gPlas)"/></g><rect x="104" y="20" width="9" height="190" rx="4.500" fill="#ffffff26"/><rect class="nivel" x="104" y="20" width="9" height="190" rx="4.500" fill="#ff3a35"/>`)}</svg><span>Acelerador</span></div>${trava}</div>`);palco.append(caixa)}
document.querySelector('svg defs').insertAdjacentHTML('beforeend','<linearGradient id="gBorrV"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset=".26" stop-color="#fff" stop-opacity=".2"/><stop offset=".5" stop-color="#000" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient>');
{const d=document.querySelector('svg defs');d.innerHTML=d.innerHTML}   // o navegador só entende o degradê novo se ele nascer dentro do SVG
const um=s=>document.querySelectorAll('.moto .'+s.split(' ').join(',.moto .'));

/* ---------- Funcionamento ---------- */
let tempoAviso=0;
function diz(t,s=4){aviso.textContent=t;aviso.classList.toggle('ve',!!t);tempoAviso=s}
const som=on=>{if(($('f-som').getAttribute('aria-pressed')==='true')!==on)$('f-som').click()};
let querSom=true;
function ligaChave(){C.chave=!C.chave;if(C.chave){C.mil=2;diz(F.marcha&&!POP?'Chave ligada. Aperte a embreagem e dê a partida.':POP?'Chave ligada. Pise no pedal de partida.':'Chave ligada. Aperte o botão de partida.')}else{if(F.ligado)$('f-liga').click();diz('Chave desligada.');C.seta=0}}
function partida(){
  if(!C.chave)return diz('Ligue a chave primeiro.');
  if(C.corta)return diz('O corta-corrente está desligado. Toque na tecla vermelha.');
  if(F.ligado)return;
  if(!POP&&F.marcha&&!C.emb&&F.emb<.5)return diz('Com marcha engatada, a partida só funciona com a embreagem apertada. Aperte a manete ou coloque em N.');
  if(querSom)som(true);$('f-liga').click();diz('')}
function corta(){C.corta=!C.corta;if(C.corta&&F.ligado){$('f-liga').click();diz('Motor cortado.')}else diz(C.corta?'Corta-corrente desligado: o motor não pega.':'Corta-corrente ligado.')}
function marchaPara(m){if(m!==F.marcha){M.trocaMarcha(m);M.alvos()}}
// O pedal anda uma marcha por vez. Da 1ª para cima ele passa direto pelo neutro, como na moto.
function pisa(cima){let i=ORDEM.indexOf(F.marcha)+(cima?1:-1);if(!POP&&F.marcha&&ORDEM[i]===0)i+=cima?1:-1;if(ORDEM[i]!=null)marchaPara(ORDEM[i])}
let buz=null;
function buzina(on){if(!on){if(buz){buz.forEach(o=>o.stop());buz=null}return}if(!C.chave)return diz('Ligue a chave primeiro.');if(querSom)som(true);const s=M.som;if(!s||buz)return;const g=s.c.createGain();g.gain.value=.12;g.connect(s.saida);buz=[415,500].map(f=>{const o=s.c.createOscillator();o.type='sawtooth';o.frequency.value=f;o.connect(g);o.start();return o})}
const toca=(cl,f)=>um(cl).forEach(e=>{e.addEventListener('click',f);e.addEventListener('keydown',k=>{if(e.tagName!=='BUTTON'&&(k.key==='Enter'||k.key===' ')){k.preventDefault();f()}})});
const segura=(cl,a,s,mexe)=>um(cl).forEach(e=>{e.addEventListener('pointerdown',v=>{v.preventDefault();e.setPointerCapture(v.pointerId);a(v)});for(const n of ['pointerup','pointercancel','lostpointercapture'])e.addEventListener(n,s);if(mexe)e.addEventListener('pointermove',mexe);
  e.addEventListener('keydown',k=>{if((k.key==='Enter'||k.key===' ')){k.preventDefault();if(!k.repeat)a()}});e.addEventListener('keyup',k=>{if(k.key==='Enter'||k.key===' ')s()});e.addEventListener('contextmenu',v=>v.preventDefault())});
toca('c-chave',ligaChave);toca('c-corta',corta);toca('c-kick',partida);toca('c-sobe',()=>pisa(!POP));toca('c-desce',()=>pisa(POP));toca('c-seta',()=>{if(!C.chave)return diz('Ligue a chave primeiro.');C.seta=C.seta===0?-1:C.seta===-1?1:0});
segura('c-part',()=>{C.aperta=1;partida()},()=>{C.aperta=0});segura('c-buz',()=>{C.buz=1;buzina(true)},()=>{C.buz=0;buzina(false)});
segura('c-emb',()=>{C.emb=true},()=>{C.emb=false});segura('c-freio',()=>{C.freio=true},()=>{C.freio=false});
// Segurar o punho acelera aos poucos. Arrastar escolhe o quanto. Soltar fecha, a não ser que esteja travado.
let y0=0,a0=0;const sent=VISUAL===3?-1:1;
segura('c-acel',v=>{C.segura=true;C.alvo=null;y0=v?v.clientY:0;a0=C.acel;if(!F.ligado)diz(C.chave?'Dê a partida para o motor responder.':'Ligue a chave e dê a partida.')},()=>{C.segura=false;C.alvo=null},v=>{if(C.segura&&(C.alvo!=null||Math.abs(v.clientY-y0)>5))C.alvo=lim(a0+sent*(v.clientY-y0)/110,0,1)});
um('c-trava').forEach(b=>b.onclick=()=>{C.trava=!C.trava;b.setAttribute('aria-pressed',C.trava);b.firstChild.textContent=C.trava?'Soltar':'Travar'});
um('c-som').forEach(b=>b.onclick=()=>{querSom=!querSom;b.setAttribute('aria-pressed',querSom);som(querSom&&F.ligado)});
um('escada').forEach(e=>e.onclick=v=>{const b=v.target.closest('button');if(b)marchaPara(+b.dataset.g)});
const tec={ArrowUp:v=>{C.segura=v},Shift:v=>{C.emb=v}};
const pode=e=>M.S.tela==='func'&&e.target!==$('cena')&&e.target.type!=='range'&&!$('troca').open;
addEventListener('keydown',e=>{if(!pode(e)||e.repeat)return;if(tec[e.key]){e.preventDefault();tec[e.key](true)}else if(e.key==='ArrowRight')pisa(true);else if(e.key==='ArrowLeft')pisa(false)});
addEventListener('keyup',e=>{if(tec[e.key])tec[e.key](false)});addEventListener('blur',()=>{C.segura=C.emb=C.freio=false;buzina(false)});

/* ---------- A cada imagem ---------- */
let ant=0,agR=0,agV=0,pisca=0;
const est=(cl,t)=>um(cl).forEach(e=>e.style.transform=t);
function anda(dt){
  const alvo=C.alvo!=null?C.alvo:C.segura?1:C.trava?C.acel:0,v=C.alvo!=null?6:C.segura?.75:4;C.acel+=lim(alvo-C.acel,-dt*4,dt*v);
  F.rpm=LENTA+(CORTE-LENTA)*C.acel;F.freio=C.freio;F.manete=C.emb;if(C.freio&&!C.segura)F.rpm=LENTA;
  C.mil=Math.max(0,C.mil-dt);pisca+=dt;if(tempoAviso>0&&(tempoAviso-=dt)<=0)diz('');
  const rpm=F.rot*F.ritmo,trocando=F.passo&&F.passo.t!=='solta',m=F.engatada||F.marcha;
  const kmh=m&&!(trocando&&!F.sinc)?(trocando?agV:F.rot*(F.emb>.5?0:1)*F.ritmo*MOTO.pinhao/MOTO.coroa*M.K1/M.rel(m)*2*Math.PI*MOTO.raioRoda*.06):0;
  const k=1-Math.exp(-dt/.07);agR+=((C.chave?rpm:0)-agR)*k;agV+=(kmh-agV)*(1-Math.exp(-dt/(kmh<agV*.6?.9:.09)));
  if(M.S.tela!=='func')return;
  const g=(x,max)=>`rotate(${A0+(A1-A0)*lim(x/max,0,1)}deg)`;est('ag-rpm',g(agR,10000));est('ag-kmh',g(agV,MAX));
  est('gira-chave',`rotate(${C.chave?48:-48}deg)`);est('tecla',`rotate(0) `);um('c-corta').forEach(e=>e.classList.toggle('cortado',C.corta));
  const e=F.emb;est('manete-e',`rotate(${-17*e}deg)`);est('manete-v',`rotate(${9*e}deg)`);est('manete-f',`rotate(${C.freio?17:0}deg)`);
  est('pino-seta',`translate(${C.seta*14}px,0)`);est('gira-pedal',`rotate(${(POP?-1:1)*(F.pedal||0)*1.3}deg)`);
  um('c-part').forEach(x=>x.classList.toggle('press',!!C.aperta));um('c-buz').forEach(x=>x.classList.toggle('press',!!C.buz));
  const pb=document.getElementById('pBorr');pb.setAttribute('patternTransform',VISUAL===3?`rotate(90) translate(0 ${-C.acel*33})`:'');um('borracha').forEach(x=>x.setAttribute('fill','url(#pAcel)'));$('pAcel').setAttribute('patternTransform',VISUAL===3?`rotate(90) translate(0 ${-C.acel*33})`:`translate(0 ${C.acel*33})`);
  um('nivel').forEach(x=>{x.setAttribute('height',190*C.acel);x.setAttribute('y',210-190*C.acel)});
  const bl=pisca%.7<.35,L={n:C.chave&&!F.marcha&&!trocando,mil:C.mil>0,se:C.seta<0&&bl,sd:C.seta>0&&bl};for(const x in L)um('l-'+x).forEach(y=>y.classList.toggle('on',L[x]));
  document.body.classList.toggle('ignicao',C.chave);
  um('d-marcha').forEach(x=>poeDig(x,!C.chave?'':trocando?'-':F.marcha?String(F.marcha):'n'));
  const s=String(Math.round(agV)).padStart(3,' ');['d-c','d-d','d-u'].forEach((c,i)=>um(c).forEach(x=>poeDig(x,C.chave?s[i]:'')));
  um('barras').forEach(x=>{for(const b of x.children)b.classList.toggle('on',C.chave&&agR/10000*26>+b.dataset.b+.3)});
  um('t-rpm').forEach(x=>x.textContent=C.chave?(Math.round(agR/50)*50).toLocaleString('pt-BR'):'');
  um('hud-v').forEach(x=>x.textContent=C.chave?Math.round(agV):'');um('arco-rpm').forEach(x=>x.setAttribute('stroke-dasharray',`${lim(agR/100,0,100)} 200`));
  um('escada').forEach(x=>{for(const b of x.children)b.setAttribute('aria-pressed',+b.dataset.g===F.marcha)})}
{const d=$('pBorr'),c=d.cloneNode(true);c.id='pAcel';d.after(c)}
F.vista='dentro';M.trocaMarcha(0);F.passo=null;F.engatada=0;F.pos=POP?0:1;
const falta=!C.chave;if(falta)diz('Gire a chave para começar.',9);
new MutationObserver(()=>M.tamanho()).observe(document.body,{attributes:true,attributeFilter:['data-tela']});
function quadro(t){anda(Math.min(.05,(t-ant)/1000||0));ant=t;if(!window.__parar)requestAnimationFrame(quadro)}requestAnimationFrame(quadro);
window.__comandos={C,anda,ligaChave,partida,pisa,marchaPara,diz};
})();
