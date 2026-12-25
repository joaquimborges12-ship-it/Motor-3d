// Traseira da Bros 160 de 2015 a 2021 peça por peça: roda, freio a disco, balança, amortecedor e corrente.
// Divisão das peças: desenhos do catálogo. Formas e medidas de fora: fotos de estúdio dos dois lados. O que fica dentro do cubo e da balança é estimado.
import {tubo,cil,torno,placa,caixa,grade,contorno,chapa,circulo,parafuso,allen,Malha,mix,suave,soma,sub,uni} from './geo.mjs';
import {G} from './resto.mjs';
const TAU=2*Math.PI,LD=[1,-1],Zd=[0,0,1];
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
const anel=(o,d,ri,re,a,b,ch=.6,n=48)=>torno(o,d,[[ri,a+ch],[ri+ch,a],[re-ch,a],[re,a+ch],[re,b-ch],[re-ch,b],[ri+ch,b],[ri,b-ch],[ri,a+ch]],n);
export function tras160(){
  const out=[],add=(id,mat,m,a)=>out.push(['r_'+id,mat,m,a]),lado=(id,s)=>id+(s>0?'_d':'_e');
  const C=[0,310,0],R=222,em=(l,z)=>l.map(p=>G(p[0],p[1],p[2]??z)),pl=(l,z)=>l.map(p=>{const q=G(p[0],p[1],z);return p[2]?[q[0],q[1],1]:[q[0],q[1]]});
  const pol=(r,g,z)=>[C[0]+r*Math.cos(g),C[1]+r*Math.sin(g),z];

  /* ================= Roda ================= */
  const L=33,lad=[[R-14,-L+17],[R-9.5,-L+12],[R-9,-L+6],[R-7,-L+3],[R-2,-L+2],[R+1.5,-L],[R+4,-L-.5],[R+5,-L+1],[R+4,-L+3],[R-2,-L+5],[R-6,-L+10],[R-7,-L+14]];
  const aro=[[R-16,-5],...lad,[R-11,-8],[R-12.5,0]],esp=aro.slice(0,-1).reverse().map(p=>[p[0],-p[1]]);
  add('aro_tras','polido',torno(C,Zd,[...aro,...esp,[R-16,-5]].reverse(),128),40);
  {const s=new Malha(),nip=new Malha(),hr=62;
    for(let i=0;i<36;i++){const g=(i+.5)/36*TAU,la=i%2,cr=i%4<2?1:-1,ga=g+cr*.86+(cr>0?-.04:.04),h=pol(hr,ga,(la?30:-30)+cr*3.4),r=pol(R-15,g,(la?1:-1)*4),d=uni(sub(r,h));
      s.junta(cil(h,r,1.75,8)).junta(torno(h,[0,0,cr],[[0,3.4],[3.2,2.2],[3.6,0]],8));nip.junta(cil(soma(r,d,-13),soma(r,d,-1),3,8)).junta(torno(soma(r,d,-3),d,[[3,0],[5,2],[5,5]],10))}
    add('raios_tras','inox',s,70);add('niples_tras','zinco',nip,40)}
  /* Cubo: dois flanges furados, a flange do disco (4 parafusos) e a da coroa (6 parafusos) com nervuras */
  const g4=i=>1.257+i/4*TAU,g6=i=>.35+i/6*TAU;
  {const fl=z=>chapa(circulo(0,310,70,84),[circulo(0,310,42,48),...Array.from({length:18},(_,i)=>circulo(62*Math.cos((i+.5)/18*TAU),310+62*Math.sin((i+.5)/18*TAU),2.6,8))],z-2.8,z+2.8);
    const cb=J(fl(30),fl(-30),torno(C,Zd,[[23.6,-54],[26,-56],[31,-56],[33,-53],[33,-40],[46,-38],[52,-36],[53,-30],[45,-26],[36,-17],[33,0],[36,17],[45,26],[51,30],[52,40],[50,54],[47,56],[43,55],[42,42],[33,40],[31,52],[29,54],[23.6,54],[23.6,26],[13,24],[13,-24],[23.6,-26],[23.6,-54]],72));
    for(let i=0;i<4;i++)cb.junta(torno(pol(62,g4(i),0),Zd,[[10,28],[10,54],[8.5,57],[0,57]],22)).junta(placa([[40,-6,1],[62,-8,1],[62,8,1],[40,6,1]],33,50,{passo:99,ch:1.5}).move(p=>{const g=g4(i);return [p[0]*Math.cos(g)-p[1]*Math.sin(g),310+p[0]*Math.sin(g)+p[1]*Math.cos(g),p[2]]}));
    for(let i=0;i<6;i++){const g=g6(i),gira=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),310+p[0]*Math.sin(a)+p[1]*Math.cos(a),p[2]];
      cb.junta(torno(pol(70,g,0),Zd,[[0,-57],[9,-57],[10.5,-55],[10.5,-34],[9,-31]],22)).junta(placa([[28,-9,1],[68,-9,1],[68,9,1],[28,9,1]],-53,-34,{passo:99,ch:2}).move(p=>gira(p,g))).junta(placa([[28,-1.8,1],[50,-1.8,1],[50,1.8,1],[28,1.8,1]],-52,-38,{passo:99,ch:.6}).move(p=>gira(p,g+TAU/12)))}
    add('cubo_tras','fundido',cb,34)}
  /* Rolamento 6303: 17 x 47 x 14. Retentor 25 x 47 x 6,5 */
  for(const q of LD){const z=q*34;
    add(lado('rolamento_tras',q),'metal',J(anel([0,310,z],Zd,20.4,23.5,-7,7),anel([0,310,z],Zd,8.5,12,-7,7)));
    add(lado('rolamento_tras_tampa',q),'borracha',anel([0,310,z],Zd,12,20.4,-6.2,6.2,.3));
    add(lado('retentor_tras',q),'borracha',J(anel([0,310,q*46],[0,0,q],17,23.4,-3.2,3.3),torno([0,310,q*46],[0,0,q],[[23.4,2.6],[15,3.2],[13,4.8],[12.4,3.6],[14.4,1.4]],48)));
    add(lado('colar_tras',q),'aco_escovado',torno(C,[0,0,q],[[8.6,41],[12.4,41],[12.4,53],[17,55],[17,59],[13.5,61],[13.5,71.5],[8.6,71.5]],40))}
  add('espacador_tras','zinco',anel(C,Zd,8.6,12,-27,27,.5,32));
  add('eixo_tras','zinco',J(cil([0,310,-104],[0,310,116],8.4,32),torno([0,310,-101],[0,0,-1],[[17,-1],[17,2],[15,3.4],[12,4]],36),torno([0,310,-103],[0,0,-1],[[12.6,0],[12.6,9],[11,11],[7,11],[6.4,9.6],[0,9.6]],6)));
  add('porca_eixo_tras','zinco',J(torno([0,310,102],Zd,[[17,-1],[17,1.6],[13,2.8]],32),torno([0,310,102],Zd,[[13.6,1.4],[13.6,11],[12,12.6],[8.6,12.6],[8.6,9]],6)));
  /* arruela com duas pernas que abraçam a balança */
  add('arruela_eixo_tras','zinco',chapa(contorno([[-24,8,1],[-9,9],[-3,15],[12,15],[24,12,1],[25,-2,1],[17,-5],[21,-27,1],[12,-27,1],[5,-15],[-2,-17],[-5,-29,1],[-13,-29,1],[-11,-9],[-24,-9,1]],3).map(p=>[p[0],p[1]+310]),[circulo(0,310,8.8,28)],98.6,101.4),24);
  {const N=96,Rt=258;add('camara_tras','camara',J(grade((a,b)=>{const u=a*TAU,w=b*TAU,r=Rt+30*Math.cos(w);return [r*Math.cos(u),310+r*Math.sin(u),38*Math.sin(w)]},N,28),torno([2,310-Rt+26,0],[0,1,0],[[15,0],[14,2.4],[7,4],[4.2,7],[4.2,58],[0,58]],20)),60);
    add('valvula_tampa_tras','borracha',J(cil([2,310-R+34,0],[2,310-R+50,0],5,14),torno([2,310-R+50,0],[0,1,0],[[5,0],[4,2],[0,2]],14)));
    add('fita_tras','borracha',torno(C,Zd,[[R-5.5,-16],[R-4.2,-16],[R-7,-9],[R-9,0],[R-7,9],[R-4.2,16],[R-5.5,16],[R-8.4,9],[R-10.4,0],[R-8.4,-9],[R-5.5,-16]],96),60)}

  /* ================= Coroa, pinhão e corrente ================= */
  const cz=-60,dn=48,rc=dn*12.7/TAU,rp=16*12.7/TAU,pin=[613,408];
  {const cor=[];for(let i=0;i<dn;i++)for(const [o,r] of [[-.5,-4.2],[-.34,-3.4],[-.16,3.6],[-.07,5.2],[.07,5.2],[.16,3.6],[.34,-3.4]]){const g=(i+o)/dn*TAU;cor.push([(rc+r)*Math.cos(g),310+(rc+r)*Math.sin(g)])}
    const rasgo=i=>{const g0=g6(i)+TAU/12,a=.21,l=[];const q=(r,e)=>l.push([r*Math.cos(g0+e),310+r*Math.sin(g0+e)]);for(let k=0;k<=16;k++)q(77,mix(-a,a,k/16));for(let k=1;k<5;k++)q(mix(77,66,k/5),a);for(let k=0;k<=16;k++)q(66,mix(a,-a,k/16));for(let k=1;k<5;k++)q(mix(66,77,k/5),-a);return l};
    /* pinhão de 16 dentes, no eixo estriado do câmbio, com a placa que trava ele */
    const pd=[],es=[];for(let i=0;i<16;i++)for(const [o,r] of [[-.5,-4.2],[-.36,-3.6],[-.17,3.4],[-.07,5],[.07,5],[.17,3.4],[.36,-3.6]]){const g=(i+o)/16*TAU;pd.push([pin[0]+(rp+r)*Math.cos(g),pin[1]+(rp+r)*Math.sin(g)])}
    for(let i=0;i<6;i++)for(const [o,r] of [[-.42,8.6],[-.2,8.6],[-.18,10.4],[0,10.5],[.18,10.4],[.2,8.6]]){const g=(i+o)/6*TAU;es.push([pin[0]+r*Math.cos(g),pin[1]+r*Math.sin(g)])}
    add('pinhao','aco_escovado',J(chapa(pd,[es],cz-3.2,cz+3.2),torno([pin[0],pin[1],cz],Zd,[[11,3],[17,3],[17,7],[15.5,8],[11,8]],40)),28);
    add('placa_pinhao','zinco',J(chapa(contorno([[-14,-12],[-6,-17],[6,-17],[14,-12],[17,0],[14,12],[6,17],[-6,17],[-14,12],[-17,0]],4).map(p=>[p[0]+pin[0],p[1]+pin[1]]),[es.map(p=>[pin[0]+(p[0]-pin[0])*1.02,pin[1]+(p[1]-pin[1])*1.02])],cz-6.2,cz-3.6),...LD.map(q=>parafuso([pin[0],pin[1]+13.4*q,cz-6.2],[0,0,-1],4.2,5))));
    add('coroa','aco_escovado',chapa(cor,[circulo(0,310,56,84),...Array.from({length:6},(_,i)=>rasgo(i)),...Array.from({length:6},(_,i)=>circulo(70*Math.cos(g6(i)),310+70*Math.sin(g6(i)),4.3,18))],cz-3,cz+3),28);
    add('paraf_coroa','zinco',J(...Array.from({length:6},(_,i)=>J(allen(pol(70,g6(i),cz-3.4),[0,0,-1],6.4),cil(pol(70,g6(i),cz-3),pol(70,g6(i),-34),4,14),parafuso(pol(70,g6(i),-31),Zd,6.4,7)))))}
  const caminho=(()=>{const dx=pin[0],dy=pin[1]-310,D=Math.hypot(dx,dy),th=Math.atan2(dy,dx),al=Math.acos((rc-rp)/D),cam=[],arco=(o,r,a,b)=>{const n=Math.ceil(Math.abs(b-a)*r/3);for(let i=0;i<=n;i++){const g=mix(a,b,i/n);cam.push([o[0]+r*Math.cos(g),o[1]+r*Math.sin(g)])}};
    arco([0,310],rc,th+al,th+TAU-al);arco(pin,rp,th-al,th+al);cam.push(cam[0]);const ac=[0];for(let i=1;i<cam.length;i++)ac.push(ac[i-1]+Math.hypot(cam[i][0]-cam[i-1][0],cam[i][1]-cam[i-1][1]));
    const tot=ac.at(-1),nl=Math.round(tot/12.7/2)*2;return {nl,pt:k=>{const d=((k%nl)+nl)%nl/nl*tot;let i=0;while(ac[i+1]<d)i++;const t=(d-ac[i])/(ac[i+1]-ac[i]);return [mix(cam[i][0],cam[i+1][0],t),mix(cam[i][1],cam[i+1][1],t)]}}})();
  {/* a emenda é o elo de fora mais perto do meio da perna de baixo */
    const {nl,pt}=caminho;let em0=1;for(let i=1;i<nl;i+=2){const p=pt(i),q=pt(em0),f=x=>Math.hypot(x[0]-300,x[1]-290);if(f(p)<f(q))em0=i}
    const co=new Malha(),ei=new Malha();
    for(let i=0;i<nl;i++){const a=pt(i),b=pt(i+1),g=Math.atan2(b[1]-a[1],b[0]-a[0]),el=[],me=[(a[0]+b[0])/2,(a[1]+b[1])/2],c=Math.cos(g),s=Math.sin(g);
      for(const [x,y] of [[-6.4,5.2],[-3.4,4.9],[0,3.7],[3.4,4.9],[6.4,5.2],[9.8,4],[11.4,0],[9.8,-4],[6.4,-5.2],[3.4,-4.9],[0,-3.7],[-3.4,-4.9],[-6.4,-5.2],[-9.8,-4],[-11.4,0],[-9.8,4]])el.push([me[0]+x*c-y*s,me[1]+x*s+y*c]);
      const fora=i%2,z=fora?6.3:4.3,d=i===em0?ei:co;d.junta(chapa(el,[],cz-z-1.5,cz-z)).junta(chapa(el,[],cz+z,cz+z+1.5));
      co.junta(cil([a[0],a[1],cz-4.3],[a[0],a[1],cz+4.3],4.2,10));(i===em0||i===(em0+1)%nl?ei:co).junta(cil([a[0],a[1],cz-8.9],[a[0],a[1],cz+8.9],2.2,8));
      if(i===em0)ei.junta(chapa([[-12,4.5],[8,4.5],[12,3],[12,1.4],[5,1.2],[5,-1.2],[12,-1.4],[12,-3],[8,-4.5],[-12,-4.5]].map(([x,y])=>[me[0]+x*c-y*s,me[1]+x*s+y*c]),[],cz-8.7,cz-7.9))}
    add('corrente','aco_escuro',co,30);add('emenda_corrente','zinco',ei,30)}
  /* Capa de cima, com cinco furos na lateral e a aba arredondada para dentro */
  {const b=contorno([[297,394,1],[292,466],[230,479],[120,484],[40,478],[-20,466],[-67,452],[-50,441],[0,437],[45,434],[68,414],[88,392],[92,376],[80,362],[84,350],[108,346],[200,366],[296,386,1]],5),fu=[[272,428,10],[232,427,16],[182,425,20],[127,426,19],[86,437,11]];
    const topo=x=>{const l=[[-67,452],[-20,466],[40,478],[120,484],[230,479],[292,466]];let i=0;while(i<4&&l[i+1][0]<x)i++;const t=suave(0,1,(x-l[i][0])/(l[i+1][0]-l[i][0]))*.35+(x-l[i][0])/(l[i+1][0]-l[i][0])*.65;return mix(l[i][1],l[i+1][1],t)};
    const m=J(chapa(b,fu.map(([x,y,r])=>circulo(x,y,r,28)),-86,-83));
    for(const [x,y,r] of fu)m.junta(torno([x,y,0],Zd,[[r,-83],[r,-79],[r+1.6,-79],[r+1.6,-83]],28));
    for(const e of [0,2.4])m.junta(grade((u,v)=>{const x=mix(-66,292,u),g=v*Math.PI/2,w=mix(44,30,suave(.75,1,1-u));return [x,topo(x)-9+(9-e)*Math.sin(Math.min(g*2.2,Math.PI/2)),-86+e+w*(v**1.25)]},60,16));
    add('capa_corrente','preto',m,42);
    add('paraf_capa_corrente','zinco',J(torno([88,355,-86],[0,0,-1],[[8.5,-1],[8.5,1]],24),parafuso([88,355,-87],[0,0,-1],5.4,5),torno([286,398,-86],[0,0,-1],[[8.5,-1],[8.5,1]],24),parafuso([286,398,-87],[0,0,-1],5.4,5)))}
  /* Guia branca de baixo: duas paredes e o fundo, a corrente passa no meio */
  {const b=contorno([[142,292],[134,270],[96,247],[62,212],[30,190],[-32,170,1],[-37,176],[-28,204],[8,226],[34,250],[46,270],[58,286],[76,286],[92,280],[108,292],[126,300]],5);
    const fundo=[[128,262],[96,247],[62,212],[30,190],[-32,170]],m=J(placa(b,-78,-74.5,{ch:.8}),placa(b,-47,-43.5,{ch:.8}));
    m.junta(grade((u,v)=>{const k=u*(fundo.length-1),i=Math.min(fundo.length-2,Math.floor(k)),t=k-i;return [mix(fundo[i][0],fundo[i+1][0],t),mix(fundo[i][1],fundo[i+1][1],t)+1.5,mix(-77,-44,v)]},24,4));
    add('guia_corrente','leitoso',m,40);add('paraf_guia_corrente','zinco',J(...[[126,288],[64,276]].map(([x,y])=>J(torno([x,y,-78],[0,0,-1],[[7.5,-1],[7.5,1]],22),parafuso([x,y,-79],[0,0,-1],5,5)))))}
  /* Deslizador: abraça a balança do lado esquerdo, perto do eixo dela */
  {const l=[[454,430],[478,432],[504,434],[540,429],[562,406],[553,376],[522,362],[490,355],[454,349]],c=contorno([...l,...[...l].reverse().map(([x,y])=>{const d=uni([x-470,(y-392)*2,0]);return [x-d[0]*4,y-d[1]*5]})],6);
    add('deslizador','preto',J(placa(c,-71,-48,{ch:1.2})),40);add('paraf_deslizador','zinco',J(allen([466,428.5,-70],[0,0,-1],4)))}
  add('rolete','preto',J(torno([502,324,-60],Zd,[[6.4,-11],[14,-11],[15,-9],[12,-5],[12,5],[15,9],[14,11],[6.4,11]],32)));
  add('paraf_rolete','zinco',J(cil([502,324,-108],[502,324,-42],4,16),torno([502,324,-60],Zd,[[4,-14],[6.4,-14],[6.4,14],[4,14]],20),parafuso([502,324,-107],[0,0,-1],6,6)));

  /* ================= Balança ================= */
  const pv=G(835,937,106);
  {const ba=pl([[374,998.5,1],[480,979.6],[600,958.3],[760,929.8],[812,920.5],[832,926],[836,946],[822,960],[760,969.8],[640,992],[520,1014.2],[383,1039.5,1]],100),ras=contorno([[-20,302],[-12,301],[16,306],[20,312],[16,319],[-14,314],[-21,309]],4),m=new Malha();
    for(const s of LD){const z=(a,b)=>s>0?[a,b]:[-b,-a];m.junta(placa(ba,...z(73,96),{ch:3.5})).junta(chapa(ba.map(p=>{const c=[230,360],k=.985;return [c[0]+(p[0]-c[0])*k,c[1]+(p[1]-c[1])*k*.97]}),[ras],...z(95.8,97.4)))}
    /* tubo do eixo, travessa e as duas orelhas do amortecedor */
    m.junta(anel([pv[0],pv[1],0],Zd,15.2,23,-82,82,1.2,40));
    m.junta(placa(pl([[676,938],[770,924],[776,966],[684,986]],80),-78,78,{ch:4}));
    for(const s of LD)m.junta(placa(contorno([[352,372],[372,376],[386,404],[394,413],[408,411],[414,400],[418,372]],4),s>0?19:-25,s>0?25:-19,{ch:1.2}));
    m.junta(placa([[346,364,1],[424,376,1],[422,388,1],[344,376,1]],-60,60,{ch:1.5}));
    /* presilhas da mangueira e o furo com tampão do lado direito */
    m.junta(torno([...G(493,1001,97).slice(0,2),97],Zd,[[15,-1],[14,1.4],[9,2.4],[8,1.2],[0,1.2]],26));
    add('balanca','balanca',m,36);
    add('balanca_rasgo','preto',J(chapa(ras,[],95.95,96.3),chapa(ras.map(p=>[p[0],p[1]]),[],-96.3,-95.95)),36)}
  add('eixo_balanca','zinco',J(cil([pv[0],pv[1],-112],[pv[0],pv[1],114],7,28),torno([pv[0],pv[1],-107],[0,0,-1],[[15,-1],[15,1.6],[12,2.6]],28),torno([pv[0],pv[1],-107],[0,0,-1],[[11.4,1],[11.4,9],[10,10.4],[0,10.4]],6)));
  add('porca_balanca','zinco',J(torno([pv[0],pv[1],107],Zd,[[15.5,-1],[15.5,1.6],[12.4,2.6]],28),torno([pv[0],pv[1],107],Zd,[[12.4,1],[12.4,10],[11,11.4],[7,11.4],[7,8]],6)));
  add('bucha_balanca','aco_escovado',anel([pv[0],pv[1],0],Zd,7.2,10,-93,93,.6,32));
  for(const s of LD){add(lado('rolamento_balanca',s),'metal',J(anel([pv[0],pv[1],70*s],Zd,12.6,15,-10,10,.6,36),...Array.from({length:16},(_,i)=>{const g=i/16*TAU,p=[pv[0]+11.4*Math.cos(g),pv[1]+11.4*Math.sin(g)];return cil([...p,70*s-8.5],[...p,70*s+8.5],1.3,8)})));
    add(lado('vedador_balanca',s),'borracha',torno([pv[0],pv[1],82*s],[0,0,s],[[10.4,-4],[23,-4],[24.5,-2],[24.5,6],[22.5,8],[13,8],[10.4,6.5],[10.4,-4]],40));
    /* esticador: bloco com o furo do eixo e o prisioneiro para trás */
    const an=.178,loc=(x,y,z)=>[x*Math.cos(an)-y*Math.sin(an),310+x*Math.sin(an)+y*Math.cos(an),z];
    add(lado('esticador',s),'zinco',J(chapa(contorno([[-26,-9],[-20,-14],[14,-14],[22,-6],[22,6],[14,14],[-20,14],[-26,9]],4),[circulo(0,0,9,28)],-7,7).move(p=>{const q=loc(...p);return [q[0],q[1],84*s+p[2]]}),cil(loc(-24,0,84*s),loc(-88,0,84*s),4,16)));
    add(lado('tampa_balanca',s),'zinco',J(placa([[-13,-23,1],[13,-23,1],[13,23,1],[-13,23,1]],0,2.4,{ch:.8}).move(p=>loc(-60-p[2],p[1],84*s+p[0]))));
    add(lado('porca_esticador',s),'zinco',J(...[62.5,69.5].map(x=>torno(loc(-x,0,84*s),sub(loc(-1,0,0),loc(0,0,0)),[[4,0],[7.6,0],[7.6,5.6],[6.6,6.6],[4,6.6]],6))))}

  /* ================= Amortecedor ================= */
  {const A=[400,398,0],B=G(795,755),d=uni(sub(B,A)),T=Math.hypot(B[0]-A[0],B[1]-A[1]),t=(x,r)=>[r,x],o=A;
    const m=J(anel(A,Zd,12.1,19,-17,17,1,36),torno(o,d,[[0,12],[13,14],[14,26],[12,30],[29,33],[30.5,36],[30.5,41],[27,43],[10,44],[7,46],[7,T-60]],40));
    add('amortecedor','fundido',m,36);
    const ml=[];for(let i=0;i<=260;i++){const k=i/260,g=k*7.2*TAU,h=mix(45,T-62,suave(0,.06,k)*0+k),r=26,x=[-d[1],d[0],0];ml.push(soma([o[0]+x[0]*r*Math.cos(g),o[1]+x[1]*r*Math.cos(g),r*Math.sin(g)],d,h))}
    add('mola','mola',tubo(ml,5.4,{lados:10,passo:30}));
    add('amortecedor_corpo','preto',J(torno(o,d,[[30,T-128],[33,T-126],[34,T-122],[34,T-60],[31,T-50],[24,T-44],[20,T-40],[19,T-22],[16,T-16],[0,T-14]],44),anel(B,Zd,6,15,-15,15,1,32)),40);
    add('coxim_amortecedor','borracha',anel(B,Zd,5.6,9.5,-16.4,16.4,.5,28));
    add('rolamento_amortecedor','metal',J(anel(A,Zd,8.6,12,-12,12,.5,32)));
    for(const s of LD)add('vedador_amortecedor'+(s>0?'1':'2'),'borracha',anel([A[0],A[1],14.5*s],Zd,8.6,12,-2.4,2.4,.4,32));
    add('paraf_amort_baixo','zinco',J(cil([A[0],A[1],-30],[A[0],A[1],34],5,18),allen([A[0],A[1],-27],[0,0,-1],8),parafuso([A[0],A[1],26],Zd,7.5,9)));
    add('paraf_amort_cima','zinco',J(cil([B[0],B[1],-30],[B[0],B[1],30],5,18),parafuso([B[0],B[1],-24],[0,0,-1],7.5,7)))}

  /* ================= Freio a disco ================= */
  {const fu=[];for(let i=0;i<14;i++)for(const [r,o] of [[103,0],[94,.36],[84,.7]])fu.push(circulo(r*Math.cos((i+o)/14*TAU),310+r*Math.sin((i+o)/14*TAU),3.9,14));
    add('disco_tras','disco',chapa(circulo(0,310,110,140),[circulo(0,310,70,100),...fu],58,62),30);
    const b=circulo(0,310,70.4,100),f4=Array.from({length:4},(_,i)=>circulo(62*Math.cos(g4(i)),310+62*Math.sin(g4(i)),4.4,16));add('miolo_disco_tras','preto',chapa(b,[circulo(0,310,52,80),...f4],57.6,62.2),30);
    add('paraf_disco_tras','zinco',J(...Array.from({length:4},(_,i)=>J(allen(pol(62,g4(i),62.4),Zd,7.4),cil(pol(62,g4(i),40),pol(62,g4(i),62),4,12)))))}
  {/* suporte: do eixo até a pinça, com nervura */
    const s=contorno(pl([[427,960],[434,957],[441,966],[466,969],[498,962],[517,949],[526,966],[500,974],[470,984],[446,994],[444,1008],[438,1021],[424,1024],[412,1018],[409,1006],[416,996],[422,990]],68),4);
    add('suporte_pinca_tras','fundido',J(chapa(s,[circulo(0,310,17.4,36)],63,68),placa(contorno(pl([[427,962],[434,959],[437,990],[424,992]],72),3),67,71,{ch:1}),placa(contorno(pl([[440,985],[500,966],[520,960],[522,965],[500,972],[446,990]],72),3),67,71,{ch:1}),torno(C,Zd,[[17.4,62.6],[23,62.6],[23,71.5],[17.4,71.5]],36)),32);
    const c=contorno(pl([[441,915],[452,909],[453,900],[462,896],[473,903],[471,914],[483,925],[498,934],[501,946],[497,958],[488,962],[478,959],[472,964],[455,967],[442,959],[438,945],[441,932]],80),3);
    const Q=(r,g)=>[r*Math.cos(g),310+r*Math.sin(g)],set=(r0,r1,g0,g1)=>{const l=[];for(let k=0;k<=8;k++)l.push(Q(r1,mix(g0,g1,k/8)));for(let k=0;k<=8;k++)l.push(Q(r0,mix(g1,g0,k/8)));return l};
    const cy=G(457,949,86),eixoPino=[Math.cos(.78),Math.sin(.78),0],bt=G(478,938,80);
    add('pinca_tras','fundido',J(placa(c,69.5,84,{ch:3}),placa(contorno(set(74,124,.72,1.48),3),41,50,{ch:2}),placa(contorno(set(113,125,.8,1.4),3),41,80,{ch:2}),torno([cy[0],cy[1],84],Zd,[[21.5,-6],[21.5,6],[20,8.5],[18.5,9],[17.5,8.4],[0,8.4]],44),
      cil(soma(bt,eixoPino,-8),soma(bt,eixoPino,12),8.5,24),torno(G(500,959,82),Zd,[[8,-10],[8,4],[6.5,5.4],[0,5.4]],22),cil(G(447,930,78),G(462,920,78),7,20)),34);
    add('pinos_pinca_tras','borracha',J(torno(soma(bt,eixoPino,11),eixoPino,[[7,0],[10,1.5],[10,8],[8,9.5],[10,11],[10,17],[7,19],[0,19]],24),torno(G(435,918,84),Zd,[[6.5,-12],[6.5,0],[5,2],[0,2]],20),torno(G(430,957,80),Zd,[[8,-10],[8,2],[6.5,4],[0,4]],24)));
    add('sangrador_tras','zinco',J(torno(G(446,914,78),uni([-.3,1,0]),[[5,-4],[5,4],[3,5],[3,10],[3.6,11],[3.6,14],[0,14]],12)));
    const pg=set(74,106,.74,1.46);
    for(const [n,a,b,e] of [['1',68.2,65.4,62.3],['2',51.8,54.6,57.7]]){add('pastilha_tras_chapa'+n,'aco_escuro',placa(contorno(pg,3),Math.min(a,b),Math.max(a,b),{ch:.6}));add('pastilha_tras_massa'+n,'pastilha',placa(contorno(set(77,104,.78,1.42),3),Math.min(b,e),Math.max(b,e),{ch:.6}))}}
  /* Mangueira da pinça ao cilindro mestre, por cima da balança, com duas presilhas */
  add('flexivel_tras','borracha',tubo(em([[508,944,84],[524,947,88],[560,957,99],[596,952,103],[640,941,103],[690,929,100],[726,915,99],[744,896,101],[752,882,106],[757,886,108]]),5,{lados:12}),70);
  add('flexivel_tras_ponta','zinco',J(cil(G(504,943,83),G(516,945,86),6.4,14),torno(G(757,892,108),[0,1,0],[[7,-6],[9,-5],[9,3],[7,4],[5,9],[0,9]],14)));
  add('presilha_tras','zinco',J(...[[611,949,611,967,103],[709,924,711,946,100]].map(([u,v,u2,v2,z])=>{const p=G(u,v,z),q=G(u2,v2,z);return J(torno(p,uni([1,.25,0]),[[5.2,-6],[7,-6],[7,6],[5.2,6]],20),placa(contorno([[q[0]-6.5,q[1]-7],[q[0]+6.5,q[1]-7],[p[0]+6,p[1]-3],[p[0]-6,p[1]-3]],3),97.4,99.6,{ch:.5}),parafuso([q[0],q[1],99],Zd,4.6,5))})));
  /* Cilindro mestre: em pé, com a ponteira que o pedal empurra */
  add('mestre_tras','preto',J(cil(G(757,902,108),G(757,972,108),11,28),torno(G(757,972,108),[0,-1,0],[[11,-1],[13,1],[13,14],[11,17],[9,19]],28),cil(G(757,945,108),G(740,943,108),9,20),torno(G(742,943,108),uni([-1,.1,0]),[[6,0],[6,8],[7,9],[7,12],[0,12]],18),placa(contorno(pl([[757,905],[776,908],[778,922],[766,930],[766,950],[778,952],[776,964],[757,964]],104),3),100,108,{ch:1.4})),36);
  add('fole_mestre_tras','borracha',torno(G(757,985,108),[0,-1,0],[[9,-2],[9.5,1],[7.6,3],[9,5],[7,7],[8.4,9],[6,12],[0,12]],24));
  add('paraf_mestre_tras','zinco',J(parafuso(G(773,915,108),Zd,5.4,6),parafuso(G(773,957,108),Zd,5.4,6)));
  add('haste_mestre_tras','zinco',J(cil(G(757,988,108),G(757,1003,108),4,14),torno(G(757,994,108),[0,-1,0],[[7,0],[7,5],[4,5.5]],6),caixa(G(757,1003,108),[15,8,15],1.5),...LD.map(s=>caixa(G(757,1011,108+6*s),[14,18,3],1)),cil(G(757,1013,98),G(757,1013,118),3.4,14)));
  /* Reservatório quadrado e transparente, com tampa preta e aba do parafuso */
  {const c=G(636,850,104);add('reservatorio_tras','leitoso',J(caixa([c[0],c[1]-1,104],[55,41,32],4),caixa([c[0],c[1]+17,104],[57,4,34],1.5),placa(contorno([[c[0]+26,c[1]+9],[c[0]+40,c[1]+9],[c[0]+46,c[1]+2],[c[0]+40,c[1]-6],[c[0]+26,c[1]-6]],4),101,105,{ch:1}),cil([c[0]+8,c[1]-20,104],[c[0]+14,c[1]-30,104],5,16)),36);
    add('tampa_reservatorio_tras','preto',J(caixa([c[0],c[1]+23.5,104],[56,9,34],2.4),allen([c[0]-19,c[1]+28,104],[0,1,0],3),allen([c[0]+19,c[1]+28,104],[0,1,0],3)));
    add('paraf_reservatorio_tras','zinco',allen([c[0]+38,c[1]+1.5,105.6],Zd,5));
    add('mangueira_reservatorio','borracha',tubo([[c[0]+13,c[1]-27,104],...em([[653,884,104],[676,893,103],[704,896,102],[722,903,102],[729,921,103],[731,936,106],[739,942,108]])],6.6,{lados:14}),70);
    add('abracadeira_mangueira','zinco',J(torno([c[0]+15,c[1]-32,104],uni([.5,-1,0]),[[7,-3],[8.2,-3],[8.2,3],[7,3]],20),torno(G(731,932,105),uni([.1,-1,.1]),[[7,-3],[8.2,-3],[8.2,3],[7,3]],20)))}
  return out;
}
/* O que sai do conjunto comum porque está aqui, peça por peça */
export const TROCA_TRAS=/^r_((aro|raios|niples|cubo|disco|miolo_disco|paraf_disco|valvula|pinca|paraf_pinca)_tras|balanca|eixo|mola|amortecedor|coifa_pinca|reservatorio|tampa_reservatorio|cilindro_freio|haste_freio|coroa|paraf_coroa|corrente|guarda_corrente|motor_pinhao_saida|motor_placa_pinhao)$/;
