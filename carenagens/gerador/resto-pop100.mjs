// O que muda na Pop 100 em relação à 110i no que não é carenagem: motor 30 mm mais alto, balança mais curta, amortecedor mais em pé, escapamento comprido e capa da corrente com para-barro.
import {tubo,placa,grade,torno,contorno,cil,parafuso,mix,suave,curva} from './geo.mjs';
import {casco} from './casco.mjs';
import {J,pts,trilho} from './plasticos-pop110.mjs';
const corpo=/^(quadro|tanque|caixa_bateria|miolo|caixa_ar|mangueira_ar|chapa_buzina|buzina|banco_apoio)/,maos=/^(guidao|manopla|comando|botoes|suporte_manete|manete|espelho_[de]|vidro)/;
const doCorpo=([x,y,z])=>{const k=1-suave(760,1000,x);return [x-20*k,y+24*k,z]},dasMaos=([x,y,z])=>{const k=suave(840,960,y);return [x-22*k,y+34*k,z]};
const eixoEsc=curva([[-190,30],[-60,34],[135,34],[300,30],[430,26],[620,16],[760,8],[840,2]]),doEscape=([x,y,z])=>{const X=-190+(x+158)*1.036;return [X,y+eixoEsc(X),z]};
/* Protetor cromado comprido: sai do contorno do abafador, com o fundo preto frisado em cima e atrás e a ponta caindo na frente. Medidas da foto de estúdio, antes de ir para o lugar */
const cyE=curva([[-160,266],[-40,253],[80,236],[200,213],[320,197],[440,173],[500,162]]),raioE=curva([[-160,52],[-40,51],[80,48.5],[200,44],[320,40],[440,27],[500,21]]),czE=curva([[-160,122],[200,119],[440,117],[500,116]]),GR=Math.PI/180;
const naPele=(x,g,f)=>{const r=raioE(x)+f;return doEscape([x+r*Math.sin(g*GR)*.13,cyE(x)+r*Math.sin(g*GR),czE(x)+r*Math.cos(g*GR)*.97])};
export function protetorCromado(){
  const de=curva([[-142,20],[-128,-6],[-90,-26],[0,-34],[120,-42],[240,-48],[330,-50],[395,-46],[420,-36]]),ate=curva([[-142,34],[-134,60],[-118,78],[-90,82],[180,82],[230,76],[290,48],[350,12],[400,-20],[420,-34]]),n=110,m=22;
  const P=(s,t,f)=>{const x=mix(-142,420,s);return naPele(x,mix(de(x),ate(x),t),f)};
  const pele=J(grade((s,t)=>P(s,t,5),n,m),grade((s,k)=>P(s,0,5-5*k),n,2),grade((s,k)=>P(s,1,5*k),n,2),grade((k,t)=>P(0,t,5*k),2,m),grade((k,t)=>P(1,t,5-5*k),2,m));
  /* fundo preto com frisos: vai do cromado de baixo até a borda de cima e termina em diagonal na frente */
  const x0=-128,x1=205,B=curva([[-128,34],[-110,16],[-60,8],[60,2],[150,-2],[205,-4]]),T=curva([[-128,58],[-112,74],[-90,78],[205,78]]),Q=(s,t,f)=>{const g0=mix(x0,x1,s),x=g0+(t<.5?0:0)+t*26*s**6,g=mix(B(g0),T(g0),t);return naPele(x,g,f)};
  const fundo=J(grade((s,t)=>Q(s,t,6),70,14));const frisos=[];for(let i=0;i<22;i++){const s=(i+1)/23.5;frisos.push(tubo([.08,.3,.55,.8,.96].map(t=>Q(s,t,6.2)),2,{lados:6,passo:6}))}
  const barra=[];for(const [a,b] of [[.17,.3],[.36,.48],[.54,.62]])barra.push(tubo([0,.5,1].map(k=>Q(mix(a,b,k),.05,6.4)),1.6,{lados:6,passo:8}));
  return {pele,fundo:J(fundo,...frisos),barra:J(...barra)};
}
export function parafusosProtetor(){
  return J(...[[-56,6],[164,-3]].map(([x,g])=>{const o=naPele(x,g,5),q=naPele(x,g,9),n=[q[0]-o[0],q[1]-o[1],q[2]-o[2]],l=Math.hypot(...n),d=n.map(v=>v/l);return J(torno(o,d,[[11,-1],[11,1.6],[8,2.4],[0,2.4]],28),torno(o,d,[[6,2],[6,5.6],[4.6,6.8],[0,6.8]],6))}));
}
const doMotor=([x,y,z])=>[x,y+20,z];
/* Para-barro e capa da corrente numa peça só, presa na balança */
function capa(){
  const A=trilho([[150,494,0],[205,478,0],[262,438,0],[318,392,0],[372,360,0]]),B=trilho([[146,470,0],[163,410,0],[196,345,0],[240,303,0],[300,292,0]]);
  return J(grade((s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),k=b<.66?0:(b-.66)/.34,p=A(s),q=B(s),w=mix(50,64,s);return [mix(p[0],q[0],k**1.2),mix(p[1],q[1],k**1.2),Math.sign(a)*w*(b<.66?b/.66*.9:.9+.1*Math.sqrt(k))]},34,36),
    placa(contorno([[250,312],[372,366],[452,366],[452,296],[250,286]],5),-66,66,{passo:14,ch:4}),
    placa([[-114,326,1],[-60,346],[60,374],[180,390],[300,388],[420,384],[470,372],[474,318],[440,300],[300,300],[180,302],[60,308],[-40,316]],-104,-72,{passo:9,ch:6}),
    placa([[180,382],[440,376],[440,316],[180,318]],-107,-101,{passo:12,ch:3}),parafuso([262,344,-106],[0,0,-1],7,5));
}
export const pop100=()=>({combi:false,medida:{caboFim:[[965,735,-50],[915,765,-46],[870,790,-44]],pivo:[433,298],amort:[[108,612,118],[14,296,106]],motor:[640,282,'motor-modelo-100.js'],pinhao:[540,287],
  /* chapa da buzina menor, para não atravessar a saia do para-lama */
  mexe:id=>/^chapa_buzina/.test(id)?p=>{const q=doCorpo(p);return [mix(920,q[0],q[0]>920?.3:.85),mix(481,q[1],.8),q[2]-3]}:/^buzina/.test(id)?p=>{const q=doCorpo(p);return [mix(920,q[0],.85),mix(481,q[1],.85),q[2]]}:corpo.test(id)?doCorpo:maos.test(id)?dasMaos:/escape/.test(id)&&id!=='flange_escape'?doEscape:id==='pedal_marcha'?doMotor:null},
  troca:{cabos:['borracha',J(...[1,-1].flatMap(s=>[[0,4.2],[1,3.4]].slice(0,s>0?2:1).map(([k,r])=>tubo([[818,978-k*6,(218-k*8)*s],[856,944-k*8,168*s],[868,894-k*6,(112-k*8)*s],[861,846,(66-k*8)*s],[861,808,(42-k*8)*s],[868,765,(34-k*8)*s]],r,{lados:10,passo:10})))),70],capa_corrente:null,para_barro:['preto_fosco',capa(),36],capa_interna_d:null,capa_interna_e:null,...(p=>({protetor_escape:['cromo',p.pele,32],protetor_fundo:['preto',p.fundo,40],protetor_barra:['cromo',p.barra,40],paraf_protetor:['zinco',parafusosProtetor(),30]}))(protetorCromado())}});
