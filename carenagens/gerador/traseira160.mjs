// Banco, rabeta, alças, lanterna e para-lama traseiro da Bros 160. São os mesmos códigos Honda de 2015 a 2024.
import {curva,campo,painel,grade,tubo,caixa,placa,Malha,mix} from './geo.mjs';
import {casco} from './casco.mjs';
import {banco,calha,tronco} from './base.mjs';
import {rabeta160,coxim160,mRabeta160} from './lados-plastico160.mjs';
export function traseira160({X,Y,E,p3,poe,par,braco,lentePlana}){ // lentePlana: lanterna quase chata, fechada dentro da moldura preta (2022)
/* ---------- Banco ---------- */
const bt=curva([[158,205],[172,204.4],[200,207.5],[250,213.5],[290,220.5],[304,225],[318,232.5],[332,240],[360,250.6],[390,255.6],[420,257],[442,254],[462,245],[480,231.5],[490,223],[497,221]]);
const bb=curva([[158,208],[200,221],[235,240],[262,258],[300,276],[340,293],[370,307],[390,311],[412,309.5],[440,303],[458,292],[474,272],[487,247],[497,226]]);
const bw=curva([[158,70],[166,88],[185,101],[240,116],[290,118],[330,112],[390,99],[440,88],[475,80],[497,66]]);
const bc=banco({de:158,ate:497,topo:bt,baixo:bb,larg:bw,P:p3});
poe('banco','banco',bc,60);
/* Por dentro da capa: a espuma, 3 mm menor em toda a volta, e a base de plástico com nervuras e quatro borrachas */
poe('r_espuma_banco','espuma',banco({de:163,ate:492,topo:u=>bt(u)+1.6,baixo:u=>Math.max(bt(u)+3,bb(u)-3.4),larg:u=>bw(u)-4,P:p3}),60);
{const F=(u,q,h)=>{const v=Math.max(bt(u)+4.5,bb(u)-1.6),p=p3(u,v,q*(bw(u)-5));return [p[0],p[1]+h+7*(1-q*q),p[2]]},cp=(h0,h1,u0=164,u1=489,q0=1)=>{const g=(s,t,h)=>F(mix(u0,u1,s),mix(-q0,q0,t),h),m=new Malha().junta(grade((s,t)=>g(s,t,h1),60,20)).junta(grade((s,t)=>g(s,t,h0),60,20));
  for(const t of [0,1])m.junta(grade((s,k)=>g(s,t,mix(h0,h1,k)),60,1));for(const s of [0,1])m.junta(grade((t,k)=>g(s,t,mix(h0,h1,k)),20,1));return m},bs=cp(-1.6,1.6);
  for(const u of [200,245,290,335,380,425])bs.junta(cp(-6,-1.6,u-.8,u+.8,.86));
  poe('r_base_banco','preto_fosco',bs,40);
  poe('r_borrachas_banco','borracha',new Malha().junta(caixa([X(215),F(215,.6,-6)[1],.6*bw(215)],[22,9,14],3)).junta(caixa([X(215),F(215,.6,-6)[1],-.6*bw(215)],[22,9,14],3)).junta(caixa([X(400),F(400,.6,-6)[1],.6*bw(400)],[22,9,14],3)).junta(caixa([X(400),F(400,.6,-6)[1],-.6*bw(400)],[22,9,14],3)))}

/* ---------- Rabeta ---------- */
poe('rabeta','rabeta',rabeta160(p3,braco,lentePlana),40);if(lentePlana)poe('rabeta_m','rabeta_fosca',mRabeta160(p3),30);
par('coxim','borracha',coxim160(p3),50);

/* ---------- Alça traseira ---------- */
const zAl=campo([[90,204,92],[120,205,112],[152,212,128],[200,226,135],[240,242,133],[270,261,126],[297,275,117],[237,262,124]]);
const abre=z=>z>95?95+(z-95)*1.3:z;const alca=painel({borda:[[84,202,1],[92,199.6],[112,200],[140,205],[165,210.5],[200,219],[232,233],[250,245],[272,260],[297,274.5,1],[284,277.5],[262,271],[243,260,1],[239,265,1],[235.5,264,1],[236,255],[230,247.5],[208,237],[180,226.5],[152,217],[122,210],[98,209.5]],P:(u,v)=>{const c=curva([[84,205],[140,211],[200,227],[250,253],[297,276]])(u),d=(v-c)/9;return p3(u,v,abre(zAl(u,v))-d*d*3)},h:4,dobra:3.4,aba:20});
const alt=new Malha().junta(alca);
for(const [a,b] of [[95,118],[150,172]])alt.junta(caixa([X((a+b)/2),Y((a+b)/2,mix(208,216,(a-95)/55)),104-(a<100?18:10)],[(b-a)*E,9,34],2));
par('alca','alca',alt);

/* ---------- Lanterna: lente em hexágono mais largo que alto, barras deitadas e moldura preta em toda a volta ---------- */
const la=v=>v<232.5?mix(36,57,(v-219)/13.5):v<246.5?mix(57,43,(v-232.5)/14):mix(43,2,Math.min(1,(v-246.5)/5.2)),lc=v=>84.2+(v-213.2)*1.092,le=v=>lentePlana?lc(v)+mix(1,5,Math.min(1,(v-219)/13.5)):v<232.5?mix(93,125,(v-219)/13.5):126;
/* ponto da lente: v da foto, z e quanto entra para dentro da moto */
const pl=(v,z,k)=>{const w=la(Math.min(246,v)),q=Math.min(1.12,Math.abs(z)/w),p=p3(mix(lc(v),Math.max(lc(v),le(v)),Math.min(1.1,q**1.7)),v,z);return [p[0]+k*.74,p[1]+k*.67,p[2]]};
poe('lanterna_lente','lente_lanterna',grade((s,t)=>{const v=mix(218,251.8,s);return pl(v,mix(-1,1,t)*(la(v)*1.03+1),3)},44,40),50);
const lf=new Malha().junta(grade((s,t)=>{const v=mix(218,251.8,s);return pl(v,mix(-1,1,t)*(la(v)*1.03+1),17)},20,24));
for(let i=0;i<8;i++){const v=222+i*3.45,w=la(v)-3;lf.junta(tubo(Array.from({length:13},(_,k)=>pl(v,mix(-w,w,k/12),10)),2.5,{lados:8,passo:9}))}
poe('lanterna_fundo','lanterna_acesa',lf,60);
/* para-lama traseiro: moldura da lanterna, laterais pretas, calha e suporte da placa */
const ptr=new Malha();
ptr.junta(casco({nivel:4,aba:5,espelha:true,fora:()=>[-1,-.3,0],pontos:Object.fromEntries(Object.entries({i0:[90.5,218.8,0],i1:[93,219,36],i2:[125,232.5,57.5],i3:[126,246.5,43.5],i4:[126.5,251.7,0],o0:[69.5,197.8,0],o1:[79,199.6,60],o2:[98,206,83],o3:[126,211,89],g2:[104.5,215.5,78],g3:[125.5,229.5,84],g4:[128,250,75],g5:[130,257,0],p1:[152,218,93],p2:[153,233,92],p3:[150,255,82],p4:[190,254,92],p5:[215,270,92],p6:[196,268,85],p7:[168,258,84],...(lentePlana?{i1:[91.5,219,36],i2:[110.3,232.5,57.5],i3:[125.6,246.5,43.5],g3:[106.5,229.5,84],g4:[124,250.5,75]}:{})}).map(([k,q])=>[k,p3(...q)])),
  faces:'o0 o1 i1 i0,o1 o2 g2 i1,i1 g2 g3 i2,i2 g3 g4 i3,i3 g4 g5 i4,o2 o3 g3 g2,o3 p1 p2 g3,g3 p2 p3 g4,p2 p4 p7 p3,p4 p5 p6 p7'.split(',').map(f=>f.split(' ')),vincos:[[['g2','g3','g4'],2],[['o1','i1'],1]],cantos:{i1:3,i2:3,i3:3,i4:3,o1:1.5,p1:1.5,p5:2,p3:1}}));
ptr.junta(calha(p3,[126,330],curva([[126,252],[165,248],[215,262],[270,295],[330,345]]),curva([[126,46],[165,78],[215,84],[270,72],[330,60]]),curva([[126,5],[165,12],[215,16],[330,14]])));
const chapaZ=(l,w,ch=4)=>placa(l.map(([u,v])=>{const q=p3(u,v,0);return [q[0],q[1],1]}),-w,w,{ch});
ptr.junta(chapaZ([[97,263.2],[124,261.5],[136,254],[158,256],[139,286],[119,303],[100,303],[101.5,277],[97,276.5]],43)).junta(chapaZ([[88.5,304.5],[119,302],[108,318],[62,381],[53,379]],47,5)).junta(chapaZ([[81.5,263.6],[99,262.6],[99,276.2],[82.5,275]],25,3));
poe('paralama_traseiro','fosco',ptr,34);
poe('luz_placa','cristal',new Malha().junta(caixa(p3(88.5,275.4,0),[17,4,38],1.5)));
poe('refletor','lente_vermelha',new Malha().junta(caixa(p3(99.5,290,0),[5,30,66],2)));
poe('placa','placa_moto',new Malha().junta(tronco(p3(86,307.5,0),p3(50.5,374,0),92,92,1.2,1.2)));
/* Tampa de manutenção da lanterna, pintada, por baixo da rabeta */
poe('tampa_lanterna','rabeta',new Malha().junta(calha(p3,[172,232],curva([[172,252.5],[200,257],[232,276]]),curva([[172,82],[200,84],[232,68]]),curva([[172,10],[232,17]]),20)));
}
