// Peças que se repetem na parte elétrica de qualquer moto: conector, pino, emenda, fusível, relé, interruptor, e o fecho que traça os fios e monta o fios.json.
import {tubo,cil,torno,placa,caixa,parafuso,soma,sub,uni,cruz,norma,contorno,grade} from '../../carenagens/gerador/geo.mjs';
import {J,LD} from './comum.mjs';
import {Chicote} from './chicote.mjs';
export const Yc=[0,1,0],Zc=[0,0,1];
/* Eixos de uma peça: D para onde ela aponta, U para cima dela, S para o lado */
export const eixos=(d,c=Yc)=>{const D=uni(d);let U=soma(c,D,-(c[0]*D[0]+c[1]*D[1]+c[2]*D[2]));if(norma(U)<.05)U=soma([1,0,0],D,-D[0]);U=uni(U);return [D,U,cruz(D,U)]};
export const leva=(p,[D,U,S])=>q=>[0,1,2].map(i=>p[i]+D[i]*q[0]+U[i]*q[1]+S[i]*q[2]);
const FILAS={1:[1],2:[2],3:[3],4:[2,2],5:[2,3],6:[3,3],8:[4,4],9:[4,5],24:[12,12],33:[11,11,11]};
/* dados: o dados.json do eletricista. ladoPeca: fios que chegam num conector do meio do chicote pelo lado da peça */
export function abreKit(dados,ladoPeca=[]){
  const out=[],add=(id,mat,m,a)=>out.push([id,mat,m,a]),ch=new Chicote(),pino={},cons={},pontas={},LADO_C=new Set(ladoPeca),compCon={};
  for(const k of dados.conectores)if(k.componente)compCon[k.componente]=k.id;
  /* p: centro; d: do lado do chicote para o lado da peça; h e c: por onde os fios chegam de cada lado; du: força o lado da peça */
  const con=(id,p,d,{cima=Yc,mat='preto_fosco',L=22,passo=4.4,h,c,filas,forma=1}={})=>{
    const k=dados.conectores.find(x=>x.id===id);if(!k)throw new Error('conector '+id);const fl=filas||FILAS[k.vias],e=eixos(d,cima),f=leva(p,e),W=Math.max(...fl)*passo+4.5,H=fl.length*passo+4.5,pn={};let n=0;
    fl.forEach((q,r)=>{for(let i=0;i<q;i++)pn[++n]=[((fl.length-1)/2-r)*passo,(i-(q-1)/2)*passo]});
    const du=!k.componente;
    if(forma)add('x_'+id,mat,J(caixa([-L*.2,0,0],[L*.6,H,W],1.1),caixa([L*.28,0,0],[L*.44,H+2.6,W+2.6],1.3),caixa([-L*.02,H/2+1.6,0],[L*.62,2,Math.min(8,W*.5)],.6),caixa([L*.2,H/2+3,0],[3,2,Math.min(9,W*.55)],.5),...(du?[caixa([L*.62,0,0],[L*.3,H,W],1.1)]:[])).move(f),30);
    else add('x_'+id,mat,J(Object.values(pn).map(([u,s])=>cil(f([-L*.4,u,s]),f([L*.6,u,s]),2.1,10))),30);
    add('x_'+id+'__vias','borracha',J(Object.values(pn).map(([u,s])=>cil(f([-L*.5-1.6,u,s]),f([-L*.5+1,u,s]),1.75,8))),40);
    const fim=du?L*.77:L*.1,d1=e[0];
    cons[id]={id,h:id+'.h',c:id+'.c',n:pn,ponto:n=>f([-L*.5-1,...pn[n]]),meio:n=>f([0,...pn[n]]),fora:d1.map(x=>-x),pino_:(n,l)=>soma(f([-L*.5-1,...pn[n]]),d1,l),
      pino:fio=>{/* dois fios no mesmo pino: o segundo não está na lista e usa o pino do irmão */const F=id=>dados.fios.find(x=>x.id===id),me=F(fio),q=k.pinos.find(x=>x.fio===fio)||k.pinos.find(x=>{const o=F(x.fio);return o&&(o.de===me.de||o.para===me.para)})||k.pinos.find(x=>{const o=F(x.fio);return o&&(o.de===me.para||o.para===me.de)});const v=q?pn[q.n]:pn[1];return [f([-L*.5-3,...v]),f([fim+3,...v])]},numero:fio=>k.pinos.find(x=>x.fio===fio)?.n};
    ch.no(id+'.h',h||f([-L*.5-24,0,0]));if(du||c)ch.no(id+'.c',c||f([fim+22,0,0]))};
  /* Pino de uma peça sem conector próprio */
  const pn=(id,p,no,via=[])=>{pino[id]={p,no,via}};
  /* Emendas dentro da fita, num trecho (lugar exato estimado, o manual não mostra) */
  const sem=(a,b,l)=>{ch.semeia(a,b,l.map((id,i)=>[id,(i+.7)/(l.length+.4)]));l.forEach(id=>pontas[id]=1)};
  /* Emendas soltas, penduradas num nó */
  const emenda=(no,l)=>{for(const [id,p] of l){pontas[id]=2;ch.no(id,p).liga(id,no)}};
  const tronco=(...l)=>{for(let i=1;i<l.length;i++)ch.liga(l[i-1],l[i])};
  /* Fusível de lâmina no porta-fusível. Devolve onde ficam os dois terminais */
  const fusivel=(id,p,cor,d=Yc,u=[1,0,0])=>{const f=leva(p,eixos(d,u));
    add('c_'+id,'preto_fosco',J(caixa([0,0,0],[26,15,20],1.6),caixa([-15,0,0],[8,11,16],1.4),caixa([2,-9,0],[18,4,10],1)).move(f),36);
    add('c_'+id+'__fusivel',cor,J(caixa([17.6,0,0],[10.8,6,17],.8),caixa([24,0,0],[3,7,18],.6)).move(f),36);return s=>f([-20,0,3.4*s])};
  /* Bateria em pé: c centro, [comprimento em X, altura, largura em Z]; os polos ficam na frente (fr=1) ou atrás (-1); positivo do lado `mais` */
  /* gira: deitada de lado, com os polos na borda de fora (fr=1: esquerda) e um em cada ponta; mais=-1: positivo atrás. gira pode ser uma função que leva cada ponto ao lugar dele */
  const bateria=(c,[lx,h,lz],fr,mais,gira=false)=>{const add=(id,mat,m,a)=>out.push([id,mat,gira?m.move(vira):m,a]),vira=typeof gira==='function'?gira:q=>[c[0]+q[2]-c[2],q[1],c[2]-q[0]+c[0]],y=c[1]+h/2,x=c[0]+fr*(lx/2-10);
    add('c_bateria','preto_fosco',J(caixa([c[0],c[1]-4,c[2]],[lx,h-8,lz],2.5),caixa([c[0],c[1]-10,c[2]+lz/2],[lx*.8,h*.5,1.4],.4),caixa([c[0]+lx/2,c[1]-10,c[2]],[1.4,h*.5,lz*.8],.4)),38);
    add('c_bateria__tampa','bateria',J(caixa([c[0]-fr*9,y-4,c[2]],[lx-19,10,lz-1],2),caixa([x,y-5,c[2]],[19,8,lz*.4],1.5)),38);
    add('c_bateria__polos','metal',J(...LD.map(s=>J(caixa([x,y,c[2]+(lz/2-21)*s],[13,8,13],1),torno([x,y+4,c[2]+(lz/2-21)*s],Yc,[[5.4,0],[5.4,3.4],[3,3.8],[0,2.8]],18)))));
    add('c_bateria__capa_mais','vermelho',J(caixa([x+fr*3,y+10,c[2]+(lz/2-21)*mais],[22,6,19],2.5),caixa([x+fr*12,y+5,c[2]+(lz/2-21)*mais],[7,13,17],2.5)),40);
    return s=>{const q=[x+fr*8,y+6,c[2]+(lz/2-21)*mais*s];return gira?vira(q):q}};
  /* Terminais olhal presos num parafuso no quadro. devolve(i): ponta do terminal i, para onde o fio sai */
  const terra=(id,c,d,u,nt,angs,chapa)=>{const e=eixos(d,u),f=leva(c,e),ag=angs,an=(g,r)=>f([3,Math.cos(g)*(12+r),Math.sin(g)*(12+r)]);
    add('c_'+id,'preto',J(chapa,cil(f([-14,0,0]),f([-1,0,0]),8,16)),36);add('c_'+id+'__parafuso','zinco',parafuso(f([nt*1.5+1,0,0]),e[0],6.5,6));
    add('c_'+id+'__terminais','metal',J(ag.map((g,i)=>J(torno(f([-1+i*1.5,0,0]),e[0],[[4,0],[9.5,0],[9.5,1.3],[4,1.3],[4,0]],20),cil(f([i*1.5,Math.cos(g)*8,Math.sin(g)*8]),an(g,4),2.3,8)))));return (i,r=2)=>an(ag[i],r)};
  const rele=(id,c,d,u,[a,b,l]=[28,34,22])=>{const f=leva(c,eixos(d,u));add('c_'+id,'preto_fosco',J(caixa([0,0,0],[a,b,l],2.4),caixa([-a/2-3,0,0],[8,b*.7,l*.7],1.5)).move(f),36);return f};
  const regulador=(id,c,d,u)=>{const e=eixos(d,u),f=leva(c,e);
    add('c_'+id,'fundido',J(caixa([0,0,0],[8,50,66],1.5),...Array.from({length:8},(_,i)=>caixa([10,-21+i*6,0],[15,2.4,58],.5)),...LD.map(s=>caixa([-1,0,38*s],[5,18,14],2))).move(f),34);
    add('c_'+id+'__corpo','preto_fosco',J(caixa([-9,0,0],[12,42,54],2)).move(f),36);add('c_'+id+'__parafusos','zinco',J(LD.map(s=>parafuso(f([2,0,38*s]),e[0],4.5,4))));return f};
  /* Módulo de 33 vias; o conector sai do lado para onde d aponta */
  const modulo=(id,c,d,u)=>{const e=eixos(d,u),f=leva(c,e);
    add('c_'+id,'preto_fosco',J(caixa([-4,0,0],[92,20,62],2.5),caixa([42,0,0],[14,17,50],2),...Array.from({length:5},(_,i)=>caixa([-38+i*13,10.5,0],[5,2.4,50],.7))).move(f),36);
    add('c_'+id+'__cinta','borracha',J(caixa([-14,0,0],[7,24,66],1.5)).move(f),36);add('c_'+id+'__etiqueta','prata',J(caixa([12,10.4,2],[26,.8,34],.2)).move(f),36);return f};
  /* Bobina de ignição; o cabo de vela sai para onde d aponta. Devolve f */
  const bobina=(c,d,u)=>{const e=eixos(d,u),f=leva(c,e);
    add('c_bobina','preto_fosco',J(caixa([0,0,0],[46,28,34],4).move(f),torno(f([20,0,0]),e[0],[[12,0],[11,8],[9,14],[9,24],[0,24]],24)),36);
    add('c_bobina__nucleo','aco',J(caixa([4,0,20],[30,16,7],1),caixa([4,0,-20],[30,16,7],1)).move(f),36);
    add('c_bobina__terminais','metal',J(LD.map(s=>caixa([-27,0,8*s],[10,.9,6],.2).move(f))));return f};
  const inclinacao=(c,d,u)=>{const e=eixos(d,u),f=leva(c,e);/* d: para onde ele olha; u: cima */
    add('c_sensor_inclinacao','preto_fosco',J(caixa([0,0,0],[18,30,26],2).move(f),caixa([0,18,0],[13,12,17],1.4).move(f),...LD.map(s=>torno(f([-7,2,22*s]),e[0],[[4.5,0],[10,0],[10.6,2],[10.6,12],[10,14],[4.5,14],[4.5,0]],24))),36);
    add('c_sensor_inclinacao__parafusos','zinco',J(LD.map(s=>parafuso(f([8,2,22*s]),e[0],5,5))),36);return f};
  const buzina=(c,d,k=1,face='aco')=>{const e=eixos(d),D=e[0],f=leva(c,e),g=l=>l.map(([r,h])=>[r*k,h]);add('c_buzina','preto_fosco',J(torno(c,D,g([[0,-20],[14,-20],[15,-10],[34,-6],[40,-2],[40,2],[36,5],[0,5]]),40)),36);add('c_buzina__tampa',face,torno(c,D,g([[30,5],[30,7],[20,10],[10,8],[0,10]]),36),36);
    add('c_buzina__terminais','metal',J(LD.map(s=>caixa([-14,24,9*s],[.9,14,6],.2).move(f))));return f};
  /* Interruptor do freio de trás, puxado por mola: a é o topo, por onde entram os fios */
  const freioTras=(a,fim)=>{const d=[0,-1,0];add('c_interruptor_freio_tras','borracha',torno(a,d,[[0,0],[7,0],[9,6],[9.5,20],[8,24]],20),40);add('c_interruptor_freio_tras__corpo','preto_fosco',torno(a,d,[[8,22],[12.5,23],[12.5,29],[9,30],[9,46],[12.5,47],[12.5,52],[8,53],[8,64],[0,64]],24),36);
    add('c_interruptor_freio_tras__haste','zinco',J(cil(soma(a,d,60),soma(a,d,84),2.4,10),tubo([soma(a,d,84),soma(a,d,102),fim],1.6,{lados:6})))};
  /* Luz do painel: soquete com a lâmpada. f: eixos do painel */
  const luz=(id,f,d,u,s,cor,parte='')=>add('c_'+id+parte,cor,torno(f([-2,u,s]),d,[[0,9.5],[4.5,9],[5.5,7],[5.5,-4],[4,-6],[4,-16],[0,-16]],18),40);
  const cotovelo=(f,ps)=>ps.map(f);
  function fecha(motorPecas,raio=()=>1.1,luvas=0){/* luvas: folga da capa grossa; liga as luvas pretas dos ramais */
    const conPino=(k,n)=>({p:cons[k].meio(n),no:cons[k].h,via:[cons[k].ponto(n),cons[k].pino_(n,-8)]});
    const acha=(t,f)=>{if(pontas[t])return {p:ch.nos[t],no:t};if(pino[t])return pino[t];const [a,b]=t.split('.');
      if(cons[a]){const k=cons[a];return LADO_C.has(f.id)?{p:k.meio(+b),no:k.c,via:[soma(k.meio(+b),k.fora,-26),soma(k.meio(+b),k.fora,-20)].reverse()}:conPino(a,+b)}
      const k=compCon[a];if(k){const n=cons[k].numero(f.id);if(!n)throw new Error(`${f.id} não está em ${k}`);return conPino(k,n)}throw new Error('ponta sem lugar: '+t)};
    const faltam=[...new Set(dados.fios.flatMap(f=>[f.de,f.para].filter(t=>{try{const a=acha(t,f);return !ch.nos[a.no]}catch(e){return 1}}).concat((f.passa||[]).filter(k=>!cons[k]))))];if(faltam.length)throw new Error('sem lugar: '+faltam.join(' '));
    /* conector que já é a ponta do fio não conta como passagem */
    const semPonta=f=>({...f,passa:(f.passa||[]).filter(k=>![f.de,f.para].some(t=>!pino[t]&&compCon[t.split('.')[0]]===k))}),fios=ch.traca(dados.fios.map(semPonta),acha,k=>cons[k],raio),r=v=>v.map(x=>+x.toFixed(1)),emendas={},pinos={};
    for(const id in pontas)emendas[id]=r(ch.nos[id]);
    for(const c of dados.componentes)for(const n of c.pinos){const t=c.id+'.'+n,k=compCon[c.id];if(pino[t])pinos[t]=r(pino[t].p);else if(k){const f=dados.fios.find(f=>f.de===t||f.para===t),q=f&&cons[k].numero(f.id);if(q)pinos[t]=r(cons[k].ponto(q))}}
    for(const k of dados.conectores)for(const n in cons[k.id].n)pinos[k.id+'.'+n]=r(cons[k.id].ponto(+n));
    return {pecas:out,motor:motorPecas,fios:{fios,emendas,pinos,capas:luvas?ch.emendadas(luvas):ch.capas().map(({raio,pontos})=>({raio,pontos})),...(luvas?{luvas:ch.luvas(fios,Object.values(cons),luvas)}:{})}}}
  return {add,ch,con,pn,sem,emenda,tronco,fusivel,bateria,terra,rele,regulador,modulo,bobina,inclinacao,buzina,freioTras,luz,fecha,cons,pontas};
}
