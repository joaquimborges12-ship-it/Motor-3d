// Freio a tambor: espelho com came, sapatas, molas, braço e tudo o que vai nele, e o cubo com o tambor por dentro.
// Formas: fotos das peças soltas (sapata H0643-GCE-900, espelho 43100-KSS-J30, cubo 44635-K62-B00) e desenhos do manual da Pop 100, páginas 12-19 a 12-21 e 13-12.
// Tambor de 110 mm por dentro (manual). As outras medidas de dentro são aproximadas.
// Tudo é desenhado como quem está no centro da roda: x e y da moto e w para fora, no lado do espelho.
import {Malha,torno,cil,tubo,placa,chapa,contorno,circulo,parafuso,sub,dot,cruz,uni,soma,mix} from '../../carenagens/gerador/geo.mjs';
import {TAU,J,Zd} from './comum.mjs';
const G=Math.PI/180;
/* faces para fora: confere pelo volume */
export const certo=m=>{let v=0;for(const t of m.t){const [a,b,c]=t.map(i=>m.v[i]);v+=dot(a,cruz(b,c))}if(v<0)m.t=m.t.map(([a,b,c])=>[a,c,b]);return m};
export const giro=(o,pf,n=72)=>certo(torno(o,Zd,[...pf,pf[0]],n));
/* setor de anel com as pontas fechadas */
export function setor(r0,r1,w0,w1,a0,a1,passo=3){const n=Math.ceil((a1-a0)*G*r1/passo),l=[];for(let i=0;i<=n;i++){const a=mix(a0,a1,i/n)*G;l.push([r1*Math.cos(a),r1*Math.sin(a)])}for(let i=n;i>=0;i--){const a=mix(a0,a1,i/n)*G;l.push([r0*Math.cos(a),r0*Math.sin(a)])}return certo(chapa(l,[],w0,w1))}
const rm=(m,a)=>{const c=Math.cos(a),s=Math.sin(a);return m.move(([x,y,w])=>[x*c-y*s,x*s+y*c,w])};
export const RD=55,FOLGA=.7,RCAM=41,CAM=[5,8],RPIN=42;
/* c: {centro,s:lado do espelho em z, a: ângulo do came em graus, pino:[x,y] do olhal do braço, id:'diant'|'tras', graus: giro do came (com sinal), hw: w da base do braço, frente: tem engrenagem do velocímetro, orelha:[x,y] do braço limitador, furo: raio do furo do eixo no espelho de trás} */
export function tambor(c){
  const {centro:C,s,id,a}=c,out=[],P=p=>[C[0]+p[0],C[1]+p[1],s*p[2]],A=a*G,F=A-Math.PI/2,cam=[RCAM*Math.cos(A),RCAM*Math.sin(A)],anc=[-RPIN*Math.cos(A),-RPIN*Math.sin(A)];
  const add=(n,mat,m,x)=>{m.move(P);if(s<0)m.t=m.t.map(([p,q,r])=>[p,r,q]);out.push(['r_'+n,mat,m,x])},T=n=>n+'_'+id;
  /* ---------- Sapatas: corpo de alumínio fundido e lona colada ---------- */
  const corpo=()=>{const l=[],pt=(r,g)=>[r*Math.cos(g*G),r*Math.sin(g*G)];
      for(let i=0;i<=40;i++)l.push(pt(47.2,mix(-72,78,i/40)));l.push([CAM[0]+.15,46.4],[CAM[0]+.15,34.6],[7.4,33.2]);
      for(let i=0;i<=30;i++)l.push(pt(33,mix(68,-62,i/30)));l.push([11,-33.2],[3.4,-35],[1,-36.6]);for(let i=0;i<=10;i++){const g=mix(80,-80,i/10)*G;l.push([5.9*Math.cos(g),-RPIN+5.9*Math.sin(g)])}l.push([1,-47.8],[4,-49]);
      const alma=certo(chapa(l,[circulo(21.5,29.5,2.3,16),circulo(22,-29.2,2.3,16)],9.5,14.5));
      const topo=[[CAM[0]+.15,34],[CAM[0]+.15,49],[12,48.3],[19,45.7],[17,36],[12.5,33.4]],pe=[[1,-36.6],...Array.from({length:9},(_,i)=>{const g=mix(80,-80,i/8)*G;return [5.9*Math.cos(g),-RPIN+5.9*Math.sin(g)]}),[1,-47.8],[4,-49.4],[14,-47.4],[18,-45.4],[15,-36],[9,-34]];
      return J(alma,setor(46,49.8,0,25,-68,70),setor(32.4,35.4,6.5,17.5,-46,50),certo(chapa(topo,[],2.5,22.5)),certo(chapa(pe,[],2.5,22.5)),
        ...[-34,2,36].map(g=>{const p=pt(40.5,g);return rm(placa([[34,-1.5,1],[47,-1.5,1],[47,1.5,1],[34,1.5,1]],2.5,21.5,{ch:.6}),g*G)}))};
  const lona=(r1,r0=49.8)=>setor(r0,r1,.3,24.7,-55,55,1.6);
  const RL=RD-FOLGA;
  for(const [n,k] of [['1',0],['2',Math.PI]]){/* a segunda é a mesma peça virada: gira em volta do eixo que passa pelo came */const vira=m=>{if(k){m.move(([x,y,w])=>[-x,y,25-w]);}return rm(m,F)};
    add(T('sapata'+n),'fundido',vira(corpo()),34);add(T('lona'+n),'lona',vira(lona(RL)),34);add(T('lona'+n)+'__gasta','lona',vira(lona(51.1)),34)}
  /* ---------- Molas: ligam as duas sapatas, uma perto do came e outra perto do pino ---------- */
  {const m=new Malha();for(const [y,w] of [[29.4,16.8],[-29.2,7]]){const l=[],n=9;for(let i=0;i<=n*14;i++){const t=i/(n*14);l.push([mix(-12.5,12.5,t),y+2.7*Math.cos(t*n*TAU),w+2.7*Math.sin(t*n*TAU)])}
      const gan=q=>[[q*12.5,y+2.7,w],[q*15,y+1.5,w],[q*19,y,w],[q*21.6,y,w-(w>12?.6:-.6)],[q*22,y,12],[q*21.6,y,w>12?8.4:15.6],[q*20,y,w>12?7.6:16.4]];m.junta(tubo([...gan(-1).reverse(),...l,...gan(1)],.8,{lados:7,passo:300}))}
    add(T('molas_sapata'),'zinco',rm(m,F),60)}
  /* ---------- Came: cabeça chata entre as sapatas, eixo e estrias na ponta ---------- */
  const hw=c.hw,pino=c.pino,comp=Math.hypot(pino[0]-cam[0],pino[1]-cam[1]),gb=Math.atan2(pino[1]-cam[1],pino[0]-cam[0]);
  {const [h,q]=CAM,o=[...cam,0],cab=chapa(contorno([[-h,-q+2.5],[-h+2.5,-q],[h-2.5,-q],[h,-q+2.5],[h,q-2.5],[h-2.5,q],[-h+2.5,q],[-h,q-2.5]],2).map(([x,y])=>[x*Math.cos(F)-y*Math.sin(F)+cam[0],x*Math.sin(F)+y*Math.cos(F)+cam[1]]),[],1,24);
    const es=Array.from({length:48},(_,i)=>{const r=i%2?5.9:6.6,g=i/48*TAU;return [cam[0]+r*Math.cos(g),cam[1]+r*Math.sin(g)]});
    add(T('came'),'aco_escovado',J(certo(cab),giro(o,[[0,23],[8.6,23],[9,23.6],[9,27.5],[7,28],[7,hw-1.5],[0,hw-1.5]],36),certo(chapa(es,[],hw-1.6,hw+9)),giro(o,[[0,hw+8.6],[5.6,hw+8.6],[5.6,hw+9.8],[4.8,hw+10.6],[0,hw+10.6]],28)),34)}
  /* ---------- Vedação, mola de retorno, placa indicadora e braço ---------- */
  const oc=w=>[...cam,w],bw=hw-(c.retorno?6.4:1.6);/* base: topo do pescoço do espelho */
  add(T('feltro'),'pastilha',giro(oc(0),[[7.1,bw-4],[10.6,bw-4],[10.6,bw-.4],[7.1,bw-.4]],40),34);
  if(c.retorno){const l=[];for(let i=0;i<=70;i++){const g=gb+1.9+i/70*2.6*TAU;l.push([cam[0]+9.6*Math.cos(g),cam[1]+9.6*Math.sin(g),mix(bw+.8,hw-1.4,i/70)])}const e=l.at(-1),g=gb+1.9;l.unshift([cam[0]+13*Math.cos(g-.5),cam[1]+13*Math.sin(g-.5),bw-5],[cam[0]+13*Math.cos(g-.45),cam[1]+13*Math.sin(g-.45),bw]);
    const dir=[Math.cos(gb),Math.sin(gb)],nn=[-dir[1],dir[0]],q=(k,z,w)=>[cam[0]+dir[0]*k+nn[0]*z,cam[1]+dir[1]*k+nn[1]*z,w];const lado=Math.sign((e[0]-cam[0])*nn[0]+(e[1]-cam[1])*nn[1])||1;l.push(q(14,9*lado,hw-1),q(22,8.6*lado,hw),q(24,8.4*lado,hw+2),q(24,6*lado,hw+4.6));add(T('mola_retorno'),'zinco',tubo(l,1.05,{lados:8,passo:3}),60)}
  const gi=c.seta*G,vaiMarca=26*Math.sign(c.graus)*G,placaInd=g=>{const l=[];for(let i=0;i<=40;i++){const q=g+.33+(TAU-.66)*i/40;l.push([cam[0]+11.4*Math.cos(q),cam[1]+11.4*Math.sin(q)])}for(const [r,d] of [[14.6,-.2],[14.8,-.36],[24,0],[14.8,.36],[14.6,.2]])l.push([cam[0]+r*Math.cos(g+d),cam[1]+r*Math.sin(g+d)]);return certo(chapa(l,[circulo(...cam,6.2,30)],hw-1.3,hw))};
  add(T('placa_indicadora'),'zinco',placaInd(gi),34);add(T('placa_indicadora')+'__gasta','zinco',placaInd(gi+vaiMarca),34);
  const braco=()=>{const dir=[Math.cos(gb),Math.sin(gb)],nn=[-dir[1],dir[0]],q=(k,z)=>[cam[0]+dir[0]*k+nn[0]*z,cam[1]+dir[1]*k+nn[1]*z],L=comp;
      const m=J(certo(chapa(contorno([[-12.5,-3.4],[-11.6,-7.6],[-7,-11],[0,-12],[8,-11],[24,-8.4],[L*.6,-7],[L-14,-7.4],[L-4,-9.6],[L+6,-8.6],[L+10,0],[L+6,8.6],[L-4,9.6],[L-14,7.4],[L*.6,7],[24,8.4],[8,11],[0,12],[-7,11],[-11.6,7.6],[-12.5,3.4],[-5,2],[-5,-2]],2.4).map(p=>q(...p)),[circulo(...cam,6.7,30),circulo(...q(L,0),6.3,24),circulo(...q(L*.38,0),2.6,14)],hw+.4,hw+3.4)),
        /* garra dobrada em volta das estrias, com a fenda do parafuso */giro(oc(0),[[6.7,hw+3.2],[10.6,hw+3.2],[11,hw+3.8],[11,hw+7.8],[10.6,hw+8.4],[6.7,hw+8.4]],40));
      for(const z of [-1,1])m.junta(placa(contorno([[-15,3.2*z],[-15,9*z],[-6,9*z],[-6,3.2*z]],2).map(p=>q(...p)),hw+.4,hw+8.4,{ch:1}));
      /* a outra orelha do olhal, para o pino de conexão */const wo=hw+(c.garfo||-9);m.junta(certo(chapa(contorno([[L-4,-9.6],[L+6,-8.6],[L+10,0],[L+6,8.6],[L-4,9.6],[L-9,5],[L-9,-5]],2.4).map(p=>q(...p)),[circulo(...q(L,0),6.3,24)],Math.min(wo,wo+2.8),Math.max(wo,wo+2.8)))).junta(placa(contorno([[L-9.4,-7.6],[L-6.6,-7.6],[L-6.6,7.6],[L-9.4,7.6]],2).map(p=>q(...p)),Math.min(wo,hw+.4),Math.max(wo+2.8,hw+3.4),{ch:.5}));
      return m},pb=()=>{const nn=[-Math.sin(gb),Math.cos(gb),0],o=[cam[0]-Math.cos(gb)*10.6-nn[0]*9.2,cam[1]-Math.sin(gb)*10.6-nn[1]*9.2,hw+4.4],f=soma(o,nn,18.4);return J(parafuso(o,nn.map(x=>-x),4.2,4.4),cil(o,soma(f,nn,7),2.9,14),parafuso(f,nn,4.2,4.2))};
  const giraCam=(m,g)=>m.move(([x,y,w])=>{const X=x-cam[0],Y=y-cam[1];return [cam[0]+X*Math.cos(g)-Y*Math.sin(g),cam[1]+X*Math.sin(g)+Y*Math.cos(g),w]});
  add(T('braco_freio'),'zinco',braco(),34);add(T('braco_freio')+'__gasta','zinco',giraCam(braco(),vaiMarca),34);add(T('paraf_braco_freio'),'zinco',pb(),34);add(T('paraf_braco_freio')+'__gasta','zinco',giraCam(pb(),vaiMarca),34);
  const wp=hw+((c.garfo||-9)+3.4)/2;add(T('pino_conexao'),'aco_escovado',certo(torno([...pino,wp],Zd,[[0,-11.4],[5.4,-11.4],[6,-10.8],[6,10.8],[5.4,11.4],[0,11.4]],28)),34);
  /* ---------- Espelho ---------- */
  {const wc=c.wCentro,m=J(giro([0,0,0],c.frente?[[6.3,wc],[15.6,wc],[16.4,wc-.8],[18.4,46],[24,43.4],[36,41],[50,38.6],[58,36.4],[61.4,34.4],[62.4,32],[62.4,28.6],[61.6,27.9],[54.2,27.9],[53.6,26.4],[52,26.4],[51,31.5],[47,34],[32,36],[30,34],[30,21.6],[28.8,21],[25.4,21],[24.8,21.6],[24.8,28.4],[21.4,28.4],[21.4,42],[6.3,42]]
      :[[c.furo||6.3,wc],[14.6,wc],[15.4,wc-.8],[17,50],[21,46],[34,43.6],[50,41],[60,38],[65,36.4],[66.6,34.6],[66.6,32],[65.8,31],[54.2,31],[53.6,28.4],[52,28.4],[51,34],[46,37],[32,38.6],[27,37],[26,31],[20,30],[19,26],[c.furo||6.3,26]],96));
    /* pescoço do came e pino de ancoragem */
    m.junta(giro(oc(0),[[7.05,25.6+(c.frente?0:3)],[11.4,25.6+(c.frente?0:3)],[13,34],[13.6,40],[13.4,bw-2],[12.8,bw-1.2],[10.7,bw-1.2],[10.7,bw-4],[7.05,bw-4]],44)).junta(giro([...anc,0],[[0,2.4],[4.8,2.4],[5.5,3.2],[5.5,25],[9,26],[10,34],[10,40],[0,40]],32));
    /* nervuras por dentro, em estrela, e orelhas por fora */
    for(let i=0;i<8;i++){const g=F+.39+i/8*TAU;m.junta(rm(placa([[c.frente?29:25,-1.6,1],[52,-1.6,1],[52,1.6,1],[c.frente?29:25,1.6,1]],c.frente?28.6:31,c.frente?37:40,{ch:.7}),g))}
    if(c.orelha){const [x,y]=c.orelha,g=Math.atan2(y,x),L=Math.hypot(x,y),o=m;o.junta(rm(certo(chapa(contorno([[L-24,-33],[L-8,-14],[L+2,-11.6],[L+9.6,-7],[L+11.6,0],[L+9.6,7],[L+2,11.6],[L-8,14],[L-24,33],[L-30,20],[L-30,-20]],3),[circulo(L,0,5.2,24)],34,44)),g)).junta(rm(certo(chapa(circulo(L,0,10.6,36),[circulo(L,0,5.2,24)],33,46.5)),g));
      for(const q of [-1,1])o.junta(placa([[13,q*9.5,1],[13,q*14.5,1],[L-6,q*9.6,1],[L-6,q*5.4,1]],36,48,{ch:1.6}).move(p=>{const cc=Math.cos(g),ss=Math.sin(g);return [p[0]*cc-p[1]*ss,p[0]*ss+p[1]*cc,p[2]]}))}
    /* CG: o próprio espelho vai para a frente em bico, com um canal que abraça a orelha da balança e não deixa ele girar */
    if(c.canal){const {g:cg,L}=c.canal,g=cg*G,arc=Array.from({length:13},(_,i)=>{const q=mix(-78,78,i/12)*G;return [58*Math.cos(q),58*Math.sin(q)]});
      m.junta(rm(certo(chapa(contorno([[13,-65.5],[30,-61],[L*.66,-41],[L-3,-27],[L,-24],[L,24],[L-3,27],[L*.66,41],[30,61],[13,65.5]],3).concat(arc.reverse()),[],33.6,39)),g));
      for(const q of [-1,1]){m.junta(rm(placa(contorno([[17,q*8.6],[17,q*14],[L,q*13],[L,q*8.6]],4),36,56,{ch:1.8}),g)).junta(rm(placa([[L*.5,q*47.6,1],[L*.5,q*51.4,1],[L-2,q*27,1],[L-2,q*23,1]],33.8,43,{ch:1}),g))}}
    if(c.frente){/* encaixe da bengala: dois trilhos com o vão no meio; e a caixa da engrenagem do velocímetro */const g=c.encaixe*G;for(const q of [-1,1])m.junta(rm(placa([[40,q*6.6,1],[40,q*13,1],[61,q*12,1],[61,q*6.6,1]],36,54.5,{ch:1.6}),g));
      const [v0,v1]=c.veloc,d=uni(sub(v1,v0));m.junta(certo(torno(v0,d,[[0,-14],[8.6,-14],[9.4,-12],[9.4,0],[8,1.6],[8,12],[7.4,13],[4.6,13],[4.6,-2],[0,-2],[0,-14]],36)));
      /* batente do cabo: orelha na borda do espelho, com o furo em que a capa do cabo encosta */{const [x,y]=c.batenteCabo,wp0=hw+((c.garfo||-9)+3.4)/2,g=Math.atan2(y,x),L=Math.hypot(x,y);m.junta(rm(placa([[44,-9,1],[L+3,-8,1],[L+9,-4],[L+9,4],[L+3,8,1],[44,9,1]],33,43.5,{ch:1.6}),g)).junta(placa(contorno([[x-9,y-7.6],[x+9,y-7.6],[x+9,y+7.6],[x-9,y+7.6]],3),34,wp0,{ch:1.4})).junta(certo(torno([x-9,y,wp0],[1,0,0],[[3.2,0],[7,0],[7.6,.8],[7.6,17.2],[7,18],[3.2,18],[3.2,0]],32)))}
      /* saliências baixas de fundição */for(const q of [205,250,300]){const e=q*G;m.junta(rm(placa([[24,-2.2,1],[57,-2.8,1],[57,2.8,1],[24,2.2,1]],36.4,43.4,{ch:1.6}),e))}}
    /* marca do limite: triângulo em relevo, apontando para a placa indicadora */{const e=gi+vaiMarca,r=c.frente?[23.2,27.4]:[25.6,31.6],me=c.frente?2.5:3.5,u=[Math.cos(e),Math.sin(e)],n=[-u[1],u[0]],t=[[r[0],0],[r[1],-me],[r[1],me]].map(([k,z])=>[cam[0]+u[0]*k+n[0]*z,cam[1]+u[1]*k+n[1]*z,1]);const wt=Math.max(...m.v.filter(v=>Math.hypot(v[0]-t[0][0],v[1]-t[0][1])<4).map(v=>v[2]),c.frente?38:41);m.junta(placa(t,wt-4,Math.min(wt,hw-6)+1.2,{ch:.4}))}
    add(T('espelho_freio'),'fundido',m,34)}
  /* ---------- Engrenagem do velocímetro, arruela e retentor (só na frente) ---------- */
  if(c.frente){const n=18,d=[],m=new Malha();/* dentes inclinados */for(let k=0;k<=6;k++)for(let i=0;i<n*4;i++){const r=[17.6,17.6,20.4,20.4][i%4],g=(i+[0,.6,0,.6][i%4])/(n*4)*TAU+k*.075;m.ponto([r*Math.cos(g),r*Math.sin(g),mix(29.5,40,k/6)])}for(let k=0;k<6;k++)for(let i=0;i<n*4;i++){const a=k*n*4+i,b=k*n*4+(i+1)%(n*4),q=n*4;m.t.push([a,b,b+q],[a,b+q,a+q])}
    const tampa=(k,s2)=>{const o=k*n*4,c0=m.ponto([0,0,k?40:29.5]),z=k?40:29.5,ri=Array.from({length:n*4},(_,i)=>m.ponto([9.4*Math.cos(i/(n*4)*TAU),9.4*Math.sin(i/(n*4)*TAU),z]));for(let i=0;i<n*4;i++){const j=(i+1)%(n*4);m.t.push(s2?[o+i,ri[j],ri[i]]:[o+i,ri[i],ri[j]],s2?[o+i,o+j,ri[j]]:[o+i,ri[j],o+j])}return ri},r0=tampa(0,0),r1=tampa(6,1);for(let i=0;i<n*4;i++){const j=(i+1)%(n*4);m.t.push([r0[i],r1[i],r1[j]],[r0[i],r1[j],r0[j]])}
    const g2=J(m,giro([0,0,0],[[9.4,18],[16.4,18],[16.4,30],[9.4,30]],56));for(const q of [0,180])g2.junta(setor(10.4,15.6,9.6,19,q-22,q+22));add('engrenagem_veloc','plastico_claro',g2,34);
    add('arruela_veloc','zinco',giro([0,0,0],[[9.4,40.3],[20.4,40.3],[20.4,41.6],[9.4,41.6]],48));
    add('retentor_espelho','borracha',giro([0,0,0],[[17,22],[24.7,22],[24.7,28],[20,28],[18.6,27],[17,25.4],[16.6,24]],60),34)}
  /* ---------- Movimento ---------- */
  const O=p=>P(p).map(x=>Math.round(x*10)/10),abre=Math.asin((CAM[0]*Math.cos(Math.abs(c.graus)*G)+CAM[1]*Math.sin(Math.abs(c.graus)*G)-CAM[0])/(RCAM+RPIN))/G,sinal=[-1,1];
  /* sapata 1 fica no lado +x do quadro girado: para abrir ela gira no sentido do relógio em volta do pino, e a 2 ao contrário */
  const mov={tipo:'tambor',came:{malhas:['came','placa_indicadora','braco_freio','paraf_braco_freio'].map(n=>'r_'+T(n)),pivo:O([...cam,0]),eixo:[0,0,1],graus:c.graus},
    sapatas:[1,2].map((n,i)=>({malhas:['r_'+T('sapata'+n),'r_'+T('lona'+n)],pivo:O([...anc,0]),eixo:[0,0,1],graus:+(sinal[i]*abre).toFixed(2)}))};
  return {pecas:out,mov,P,cam,anc,gb,comp,wp,hw,add,out,T}}
