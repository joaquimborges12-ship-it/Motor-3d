// O que não é carenagem na Biz 125: rodas, garfo, guidão, motor, balança, amortecedores, escapamento, pedais e descansos.
// Usa quem precisar: restoBiz({poe,versoes}). `versoes`: 'es' = rodas raiadas e freio a tambor, 'ex' = rodas de liga preta e disco na frente.
// Com as duas versões na mesma moto, as peças que mudam saem com o final _es ou _ex e a página mostra só as da cor escolhida (`versao` em modelos.js).
// Tudo em mm: x para a frente a partir do eixo traseiro, y para cima, z para a direita. Medido nas três fotos oficiais de estúdio.
import Delaunator from 'delaunator';
import {tubo,cil,torno,placa,caixa,grade,contorno,chapa,circulo,parafuso,allen,Malha,mix,lim,suave,curva,soma,sub,uni,cruz,norma,dentro} from './geo.mjs';
import {motor} from './motor.mjs';
const Zd=[0,0,1],TAU=2*Math.PI,LD=[1,-1],GR=Math.PI/180,J=(...l)=>{const m=new Malha();l.forEach(x=>m.junta(x));return m};
export const EIXO_T=[0,257.5,0],EIXO_D=[1261,274.5,0],VIRA=[615,266];
const MOTOR=/^(tampa_filtro|parafusos_(filtro|tampa_dir|tampa_esq|protetor|motor_partida|tampa_pinhao|unidade|acionador|coletor|suporte_escudo)|protetor_dir|tampa_valvula_(adm|esc)|parafusos_tampa_valvula_(adm|esc)|pedal_partida|coletor|corpo_acelerador|injetor|unidade_sensores|cachimbo|cabo_vela|tampao_(14|30|acionador)|parafuso_longo|suporte_escudo_(dir|esq)|eixo_pedal|eixo_kick)$/;
export function restoBiz({poe,versoes=['es','ex'],escape='es',troca={},sem=null}){
  const out=[],dois=versoes.length>1,add=(id,mat,m,a)=>{if(!sem?.test(id))out.push(poe('r_'+id,troca[id]||mat,m,a))};
  const ver=(v,fn)=>{if(versoes.includes(v))fn((id,mat,m,a)=>add(id+(dois?'_'+v:''),mat,m,a))};
  const cd=EIXO_D,ct=EIXO_T;

  /* ---------- Pneu de rua fino: carcaça lisa e gomos baixos separados por sulcos inclinados ---------- */
  function pneu(nome,c,R,w,aro,passos){
    const h=R-aro,pf=contorno([[0,R-2.4],[w*.35,R-4],[w*.66,R-9],[w*.88,R-18],[w*.985,R-27],[w,aro+h*.5],[w*.95,aro+h*.28],[w*.83,aro+h*.12],[w*.7,aro+2],[w*.64,aro-4]],2.2,false);
    const m=J(torno(c,Zd,[...[...pf].reverse().map(p=>[p[1],-p[0]]),...pf.slice(1).map(p=>[p[1],p[0]])],132)),ac=[0];for(let i=1;i<pf.length;i++)ac.push(ac[i-1]+Math.hypot(pf[i][0]-pf[i-1][0],pf[i][1]-pf[i-1][1]));
    const L=ac[pf.findIndex(p=>p[1]<R-24)],em=l=>{const s=Math.sign(l)||1,q=Math.abs(l);let i=0;while(i<ac.length-2&&ac[i+1]<q)i++;const t=(q-ac[i])/(ac[i+1]-ac[i]),a=pf[i],b=pf[i+1],n=uni([a[1]-b[1],b[0]-a[0],0]);return [s*mix(a[0],b[0],t),mix(a[1],b[1],t),s*n[0],n[1]]};
    const P=(g,l,alt)=>{const [z,r,nz,nr]=em(l),q=r+nr*alt;return [c[0]+q*Math.cos(g),c[1]+q*Math.sin(g),z+nz*alt]},pa=TAU/passos;
    const gomos=[[[.03,.03],[.95,.03],[1.13,.3],[1.3,.56],[.42,.6],[.24,.36]],[[.46,.68],[1.34,.64],[1.5,1.03],[.58,1.03]]];
    for(const s of LD)for(let k=0;k<passos;k++)for(const g of gomos){
      const f=q=>[(k+q[0]*.985+(s<0?.5:0))*pa,s*q[1]*L],b=[];for(let i=0;i<g.length;i++){const p=g[i],q=g[(i+1)%g.length];for(let j=0;j<3;j++)b.push([mix(p[0],q[0],j/3),mix(p[1],q[1],j/3)])}
      const c0=[g.reduce((a,p)=>a+p[0],0)/g.length,g.reduce((a,p)=>a+p[1],0)/g.length],enc=b.map(p=>[mix(p[0],c0[0],.035),mix(p[1],c0[1],.035)]),mio=[];
      for(let x=.1;x<1.5;x+=.25)for(let y=.08;y<1;y+=.13)if(dentro([x,y],enc.map(q=>[mix(q[0],c0[0],.22),mix(q[1],c0[1],.22)])))mio.push([x,y]);
      const top=[...enc,...mio],o=m.v.length,n=b.length;for(const p of b)m.ponto(P(...f(p),-1));for(const p of top)m.ponto(P(...f(p),2.4));
      for(let i=0;i<n;i++){const j=(i+1)%n,A=o+i,B=o+j;m.t.push(...(s<0?[[A,B,B+n],[A,B+n,A+n]]:[[A,B+n,B],[A,A+n,B+n]]))}
      const T=Delaunator.from(top).triangles;for(let i=0;i<T.length;i+=3){const t=[T[i],T[i+1],T[i+2]];if(!dentro([(top[t[0]][0]+top[t[1]][0]+top[t[2]][0])/3,(top[t[0]][1]+top[t[1]][1]+top[t[2]][1])/3],enc))continue;const [x,y,z]=t.map(q=>top[q]),ccw=(y[0]-x[0])*(z[1]-x[1])-(y[1]-x[1])*(z[0]-x[0])>0;m.t.push((ccw!==(s>0))?[o+n+t[0],o+n+t[1],o+n+t[2]]:[o+n+t[0],o+n+t[2],o+n+t[1]])}
    }
    add('pneu_'+nome,'pneu',m,32);
    for(const s of LD){const i0=pf.findIndex(p=>p[1]<aro+h*.52),i1=pf.findIndex(p=>p[1]<aro+h*.17),f=grade((a,b)=>{const q=pf[i0+Math.round(b*(i1-i0))],t=a*TAU;return [c[0]+q[1]*Math.cos(t),c[1]+q[1]*Math.sin(t),s*(q[0]+.4)]},120,i1-i0);
      f.uv=f.uv.map(([a,b])=>[s>0?1-a:a,1-b]);if(s<0)f.t=f.t.map(([a,b,d])=>[a,d,b]);add('faixa_pneu_'+nome+(s>0?'_d':'_e'),'faixa_biz_'+nome,f,60)}
  }
  pneu('diant',cd,274.5,31,222,44);pneu('tras',ct,257.5,41,184,34);

  /* ---------- Roda raiada com freio a tambor (KS e ES) ---------- */
  function raiada(nome,c,aro,l,hr,fz,ad){
    const perf=[[aro+4,-l+3],[aro+5,-l+1],[aro+4,-l-.5],[aro+1.5,-l],[aro-2,-l+2],[aro-6,-l+3],[aro-8,-l+6],[aro-9,-l+11],[aro-13,-l+15],[aro-15,-4],[aro-15,4],[aro-13,l-15],[aro-9,l-11],[aro-8,l-6],[aro-6,l-3],[aro-2,l-2],[aro+1.5,l],[aro+4,l+.5],[aro+5,l-1],[aro+4,l-3]];
    ad('aro_'+nome,'polido',torno(c,Zd,perf,132),40);
    const s=new Malha(),nip=new Malha();
    for(let i=0;i<36;i++){const g=(i+.5)/36*TAU,la=i%2,cr=i%4<2?1:-1,z=fz[la],ga=g+cr*(nome==='tras'?.8:.95),h=[c[0]+hr*Math.cos(ga),c[1]+hr*Math.sin(ga),z+cr*2.6],r=[c[0]+(aro-14)*Math.cos(g),c[1]+(aro-14)*Math.sin(g),(la?1:-1)*3],d=uni(sub(r,h));
      s.junta(cil(h,r,1.6,7));nip.junta(cil(soma(r,d,-13),soma(r,d,-1),2.8,8)).junta(torno(soma(r,d,-3),d,[[2.8,0],[4.6,2],[4.6,5]],10));s.junta(torno(h,[0,0,cr],[[0,3],[3,2],[3.4,0]],8))}
    ad('raios_'+nome,'inox',s,70);ad('niples_'+nome,'zinco',nip,40);
    ad('valvula_'+nome,'borracha',J(cil([c[0]+2,c[1]-aro+14,0],[c[0]+2,c[1]-aro+44,0],4.2,12,3.8)));
  }
  /* ---------- Roda de liga preta com seis raios inclinados e um rasgo em cada um (EX) ---------- */
  function liga(nome,c,e,l,giro,ad){
    const pf=[[e+2,-l+3],[e+4,-l+1.5],[e+4,-l-.6],[e+1,-l-1.2],[e-5,-l+1],[e-9,-l+4],[e-12,-l+8],[e-15,-l+12],[e-17,-6],[e-18,0],[e-17,6],[e-15,l-12],[e-12,l-8],[e-9,l-4],[e-5,l-1],[e+1,l+1.2],[e+4,l+.6],[e+4,l-1.5],[e+2,l-3]];
    const m=J(torno(c,Zd,pf,144)),R=e-14;
    for(let i=0;i<6;i++){const a=(giro+60*i)*GR,p=([r,t,q])=>[c[0]+r*Math.cos(a)-t*Math.sin(a),c[1]+r*Math.sin(a)+t*Math.cos(a),...(q?[1]:[])];
      const b=[[34,-24,1],[60,-17],[R*.55,-13],[R*.84,-15],[R*.95,-22],[R+2,-36,1],[R+2,38,1],[R*.94,25],[R*.83,18],[R*.55,18],[60,22],[34,26,1]].map(p);
      m.junta(placa(b,-10,10,{passo:7,ch:4.5}));
      for(const s of LD)m.junta(placa([[52,-10,1],[R*.7,-8],[R*.86,-7],[R*.9,2],[R*.86,11],[R*.7,11],[52,13,1]].map(p),Math.min(8*s,13.5*s),Math.max(8*s,13.5*s),{passo:8,ch:2.4}))}
    ad('roda_'+nome,'roda',m,36);
    ad('valvula_'+nome,'borracha',J(cil([c[0]+2,c[1]-e+14,0],[c[0]+2,c[1]-e+42,0],4.2,12,3.6),cil([c[0]+2,c[1]-e+38,0],[c[0]+2,c[1]-e+48,0],4.4,12)));
  }
  const nervuras=(c,n,r0,r1,z,al,gi=0)=>{const m=new Malha();for(let i=0;i<n;i++){const g=gi+i/n*TAU,k=[Math.cos(g),Math.sin(g)];m.junta(cil([c[0]+r0*k[0],c[1]+r0*k[1],z],[c[0]+r1*k[0],c[1]+r1*k[1],al],3,8))}return m};
  ver('es',ad=>{
    raiada('diant',cd,222,24,70,[-24,24],ad);raiada('tras',ct,184,28,66,[-27,27],ad);
    /* cubo da frente: tambor grande, com anel de furos e nervuras do lado direito */
    const fu=Array.from({length:18},(_,i)=>circulo(cd[0]+70*Math.cos(i/18*TAU),cd[1]+70*Math.sin(i/18*TAU),2.4,8));
    ad('cubo_diant','fundido_liso',J(chapa(circulo(cd[0],cd[1],76,80),[circulo(cd[0],cd[1],58,56),...fu],24,30),chapa(circulo(cd[0],cd[1],76,80),[circulo(cd[0],cd[1],58,56),...fu],-27,-21),
      torno(cd,Zd,[[64,-34],[66,-30],[66,-24],[60,-18],[59,20],[60,31],[59,36],[56,38],[52,38],[50,36],[40,38],[33,42],[29,48],[27,55],[24,60],[16,61]],72),nervuras(cd,9,26,52,48,37)),34);
    ad('espelho_freio_diant','fundido_liso',J(torno(cd,[0,0,-1],[[62,34],[61,40],[54,44],[36,48],[26,56],[16,60]],64),placa(contorno([[1185,300],[1192,330],[1206,336],[1230,316],[1232,296],[1204,290]],6),-50,-42,{ch:2})),34);
    ad('braco_freio_diant','zinco',J(cil([1206,240,-42],[1206,240,-62],10,20),placa(contorno([[1194,238],[1204,252],[1216,246],[1184,176],[1174,178]],4),-62,-57,{ch:1.2}),parafuso([1206,240,-62],[0,0,-1],6,5)),34);
  });
  ver('ex',ad=>{
    liga('diant',cd,218,25,14,ad);liga('tras',ct,180,29,40,ad);
    ad('cubo_diant','roda',J(torno(cd,Zd,[[16,-40],[30,-38],[38,-26],[40,-10],[40,12],[42,26],[40,32],[34,35],[30,35],[28,30],[24,29],[22,44],[16,46]],56)),36);
    const zd=-44,fu=[];for(let i=0;i<14;i++)for(const [r,o] of [[102,0],[92,.34],[82,.67]])fu.push(circulo(cd[0]+r*Math.cos((i+o)/14*TAU),cd[1]+r*Math.sin((i+o)/14*TAU),3.6,14));
    ad('disco_diant','disco',chapa(circulo(cd[0],cd[1],110,130),[circulo(cd[0],cd[1],72,90),...fu],zd-2,zd+2),30);
    const mi=[];for(let i=0;i<5;i++){const g=(i+.3)/5*TAU;for(let k=0;k<=4;k++){const a=mix(-.16,.16,k/4);mi.push([cd[0]+76*Math.cos(g+a),cd[1]+76*Math.sin(g+a)])}for(let k=1;k<7;k++){const a=mix(.16,TAU/5-.16,k/7);mi.push([cd[0]+48*Math.cos(g+a),cd[1]+48*Math.sin(g+a)])}}
    ad('miolo_disco','preto',chapa(mi,[circulo(cd[0],cd[1],26,32)],zd+1,zd+6),30);
    {const pb=new Malha();for(let i=0;i<5;i++){const g=(i+.3)/5*TAU;pb.junta(allen([cd[0]+66*Math.cos(g),cd[1]+66*Math.sin(g),zd-1],[0,0,-1],5.6))}ad('paraf_disco','zinco',pb)}
    const p=[[1146,318,1],[1150,356],[1170,374],[1192,366],[1196,336],[1200,306],[1190,276],[1166,268],[1150,284]];
    ad('pinca','fundido',J(placa(p,zd-32,zd-6,{passo:6,ch:5}),placa(p.map(q=>[q[0]-2,q[1]]),zd+6,zd+18,{passo:8,ch:4}),torno([1172,322,zd-32],[0,0,-1],[[18,-2],[18,5],[15,8],[0,8]],30)),36);
    ad('suporte_pinca','fundido_liso',J(placa(contorno([[1160,380],[1186,392],[1206,372],[1222,316],[1206,300],[1192,330]],7),zd-14,zd-7,{ch:2})),34);
    ad('mangueira','borracha',tubo([[1168,366,-62],[1150,400,-78],[1120,452,-96],[1100,500,-96],[1070,600,-70],[1020,720,-40],[960,840,10],[930,930,40]],4.4,{lados:10}),70);
  });
  add('eixo_diant','zinco',J(cil([cd[0],cd[1],-104],[cd[0],cd[1],104],7.5),...LD.map(s=>parafuso([cd[0],cd[1],98*s],[0,0,s],10,9))));

  /* ---------- Garfo: tubos cromados quase escondidos e canelas de alumínio à frente do eixo ---------- */
  const fd=uni([1228-1119,274.5-489,0]),fn=[-fd[1],fd[0]],F=(t,o=0,z=0)=>[1119+fd[0]*t+fn[0]*o,489+fd[1]*t+fn[1]*o,z],TT=241;
  for(const s of LD){const z=80*s;
    add('bengala'+s,'cromado',J(grade((a,t)=>F(mix(-240,30,a),13*Math.cos(t*TAU),z+13*Math.sin(t*TAU)),24,32)));
    const r=curva([[0,21.5],[.06,21.5],[.1,20],[.2,18.6],[.75,18],[.86,20],[.97,20],[1,17]]);
    add('canela'+s,'canela',J(tubo(Array.from({length:30},(_,k)=>F(mix(0,TT+32,k/29),0,z)),r,{lados:36,passo:99}),torno(F(TT+32,0,z),[...fd.slice(0,2),0],[[17,0],[14,3],[0,3]],28),
      placa(contorno([[TT-30,-15],[TT-16,8],[TT-6,28],[TT+3,45],[TT+18,42],[TT+22,24],[TT+24,-12]].map(([t,o])=>F(t,-o).slice(0,2)),4),z-14,z+14,{ch:3.5}),cil([cd[0],cd[1],z-15],[cd[0],cd[1],z+15],16.5,28)),36);
    add('guarda_po'+s,'borracha',torno(F(0,0,z),[-fd[0],-fd[1],0],[[22,-8],[22.4,-2],[21,4],[16,8],[13.4,8]],32));
    add('paraf_garfo'+s,'zinco',parafuso(F(TT+14,8,z+18*s),[0,0,s],5,4))}
  add('mesa_baixo','preto',J(placa([[-96,-22],[-96,22],[-60,26],[-30,40],[30,40],[60,26],[96,22],[96,-22]],-14,14,{ch:3}).move(p=>{const q=F(-170+p[2],p[1]);return [q[0],q[1],p[0]]}),cil(F(-470,28),F(-160,28),24,28)),36);

  /* ---------- Guidão: só as manoplas, o manete e os comandos saem da capa ---------- */
  for(const s of LD){
    const b=[862,994,232*s],a=[791,986,372*s],d=uni(sub(a,b)),D=norma(sub(a,b)),x=uni(cruz(d,[0,1,0])),y=cruz(d,x),at=(t,r,g)=>soma(soma(soma(b,d,t),x,r*Math.cos(g)),y,r*Math.sin(g));
    const t0=D-132,L=126;
    add('manopla'+s,'borracha',J(grade((u,v)=>{const t=u*L,g=v*TAU;let r=15.4;if(t<6)r=mix(16.6,20,suave(0,3,t));else if(t>L-5)r=mix(18,15,suave(L-5,L,t));else{const li=suave(.14,.24,Math.abs(((t-6)/8)%1-.5)),co=suave(.1,.2,Math.abs((g/TAU*10)%1-.5));r+=1.4*Math.min(1,li)*Math.min(1,co)}return at(t0+t,r,g)},100,56),torno(soma(b,d,t0+L-1),d,[[15,0],[15.4,2],[16.6,3],[16.6,9],[14,11],[0,11.5]],28)),40);
    add('guidao'+s,'preto',J(tubo([[838,984,140*s],[846,988,180*s],soma(b,d,-14),soma(b,d,t0+4)],11,{lados:20}),torno(soma(b,d,-34),d,[[0,0],[21,0],[21.5,3],[20.5,t0+26],[17,t0+32],[12,t0+32]],36)),40);
    add('comando'+s,'preto',J(torno(soma(b,d,-26),d,[[0,0],[22,0],[23,4],[23,28],[21,32],[0,32]],36)),40);
    add('botao'+s,s>0?'botao_vermelho':'botao',caixa([806,1000,190*s],[10,10,14],2.5));
    add('botoes'+s,'ambar',caixa([800,972,212*s],[10,8,16],2.5));
    /* espelho redondo, com a haste em curva saindo da capa */
    const bs=[884,1034,190*s],jt=[848,1134,262*s],ce=[840,1172,310*s],co=contorno([[-62,-10],[-54,-30],[-28,-41],[10,-43],[44,-32],[63,-8],[62,16],[40,34],[2,41],[-36,33],[-57,12]],5),n=co.length,E=(q,h)=>[ce[0]+h-q[0]*.34,ce[1]+q[1],ce[2]+s*q[0]];
    add('haste'+s,'preto_brilho',J(tubo([bs,[882,1064,198*s],[870,1096,222*s],jt,[838,1150,282*s]],4.8,{lados:14,passo:5}),torno([884,1030,190*s],[0,1,0],[[15,-4],[15.4,2],[12,8],[9,10],[8.4,24],[5,28]],24)),40);
    add('espelho_capa'+s,'preto',J(grade((u,v)=>{const q=co[Math.round(v*n)%n],k=u<.14?0:(u-.14)/.86,h=u<.14?u/.14*7:7+22*Math.sin(k*Math.PI/2)**.85,e=1-Math.cos(k*Math.PI/2);return E([q[0]*(1-e),q[1]*(1-e)-10*e],h)},16,n),grade((u,v)=>{const q=co[Math.round(v*n)%n],k=mix(1,.95,u);return E([q[0]*k,q[1]*k],u>.6?1.6:0)},3,n)),50);
    add('espelho'+s,'espelho',grade((u,v)=>{const q=co[Math.round(v*n)%n];return E([q[0]*u*.955,q[1]*u*.955],1.4)},1,n));
  }
  add('manete','preto_brilho',J(tubo([[888,990,214],[902,985,250],[900,978,300],[888,973,350],[880,970,378],[878,969,392]],q=>q>.97?7:mix(7.5,5.4,Math.min(1,q*1.5)),{lados:14,passo:5}),torno([878,969,390],[-.1,0,1],[[5,0],[8,3],[8,8],[5,11],[0,12]],16),caixa([872,988,206],[30,24,24],5),caixa([850,990,196],[52,38,50],8)),44);
  ver('ex',ad=>ad('reservatorio_freio','preto',J(caixa([0,-4,0],[44,26,60],5),caixa([0,11,0],[47,6,63],2),parafuso([0,14,22],[0,1,0],3.4,3),parafuso([0,14,-22],[0,1,0],3.4,3)).move(p=>{const c=Math.cos(.44),s=Math.sin(.44);return [897+p[0]*c+p[1]*s,1003-p[0]*s+p[1]*c,170+p[2]]})));
  add('cabos','borracha',J(tubo([[893,985,216],[912,952,226],[918,912,212],[914,880,176],[905,855,140]],4,{lados:8}),tubo([[890,985,-216],[910,950,-224],[916,910,-208],[912,880,-172],[905,855,-138]],4,{lados:8})),70);

  /* ---------- Motor da Biz de verdade, deitado ---------- */
  out.push(...motor(...VIRA,'motor-modelo-125.js',MOTOR).map(p=>/tampa_(dir|esq|filtro)$|tampa_lateral|tampa_valvula|tampao/.test(p.id)?{...p,mat:'fundido_liso'}:/pedal_partida/.test(p.id)?{...p,mat:'inox'}:/cachimbo|cabo_vela|unidade/.test(p.id)?{...p,mat:'borracha'}:/r_motor_parafusos/.test(p.id)?{...p,mat:'zinco'}:/protetor_dir/.test(p.id)?{...p,mat:'fundido_liso'}:p));

  /* ---------- Quadro, miolo escuro e para-lama de dentro ---------- */
  const q=[tubo([[985,790,0],[960,680,0],[900,560,0],[810,460,0],[700,430,0],[600,440,0],[520,455,0]],22,{lados:20})];
  for(const s of LD)q.push(tubo([[560,470,30*s],[480,520,80*s],[300,610,96*s],[120,680,92*s],[-60,715,84*s],[-150,730,60*s]],12,{lados:16}),tubo([[470,480,60*s],[440,380,70*s],[430,290,70*s],[446,200,66*s]],13,{lados:16}),
    tubo([[230,300,146*s],[290,336,140*s],[340,362,118*s],[400,372,84*s]],10,{lados:14}),tubo([[230,300,146*s],[240,430,120*s],[250,520,104*s]],0.01));
  q.push(cil([446,190,-74],[446,190,74],11,20));add('quadro','preto_brilho',J(...q.slice(0,1),...q.slice(1).filter((_,i)=>i%4!==3)),40);
  add('miolo','preto_fosco',J(placa([[-120,716],[100,680],[300,628],[440,570],[500,540],[470,420],[430,300],[310,320],[285,420],[240,500],[150,566],[0,630],[-120,676]],-88,88,{ch:12,passo:18}),placa([[520,560],[596,580],[600,500],[700,470],[716,430],[660,400],[560,400]],-58,58,{ch:14,passo:18}),placa([[940,790],[1000,790],[1050,740],[1080,690],[1000,560],[940,480],[900,520],[950,660]],-90,90,{ch:18,passo:18})));
  add('paralama_interno','preto_fosco',J(grade((s,t)=>{const g=mix(.55,1.18,s),a=mix(-1,1,t),r=mix(284,268,Math.abs(a)**4);return [r*Math.cos(g),257.5+r*Math.sin(g),a*72]},48,18)));

  /* ---------- Balança, amortecedores ---------- */
  add('balanca','preto',J(...LD.map(s=>placa([[-26,246,1],[-10,240],[200,246],[420,254],[440,268],[430,284],[200,274],[-10,274],[-26,268,1]],s>0?66:-92,s>0?92:-66,{ch:4})),cil([430,270,-90],[430,270,90],18,28),placa([[300,252],[350,254],[350,276],[300,274]],-70,70,{ch:3})),36);
  add('eixo_tras','zinco',J(cil([0,257.5,-108],[0,257.5,108],8),...LD.map(s=>parafuso([0,257.5,100*s],[0,0,s],12,9)),...LD.map(s=>placa([[-34,246,1],[14,246,1],[14,269,1],[-34,269,1]],s>0?92:-96,s>0?96:-92,{ch:1})),...LD.map(s=>cil([-52,257.5,82*s],[-20,257.5,82*s],4,10))));
  for(const s of LD){const a=[88,578,112*s],b=[20,320,114*s],d=uni(sub(b,a)),D=norma(sub(b,a)),x=uni(cruz(d,Zd)),y=cruz(d,x),mo=[],nv=12.5;for(let i=0;i<=nv*20;i++){const t=i/(nv*20),w=t*nv*TAU,p=soma(a,d,mix(28,D-86,t));mo.push(soma(soma(p,x,22*Math.cos(w)),y,22*Math.sin(w)))}
    add('mola'+s,'mola_preta',tubo(mo,5,{lados:10,passo:30}));
    add('amortecedor'+s,'fundido_liso',J(cil(soma(a,d,D-90),soma(b,d,-12),16.5,28),torno(soma(a,d,D-88),d,[[0,0],[26,0],[27,3],[25,8],[17,12]],36),cil([b[0],b[1],b[2]-13*s],[b[0],b[1],b[2]+13*s],15,24)),36);
    add('haste_amort'+s,'cromado',cil(soma(a,d,22),soma(a,d,D-80),6.5,18));
    add('topo_amort'+s,'preto',J(cil([a[0],a[1],a[2]-13*s],[a[0],a[1],a[2]+13*s],16,28),torno(soma(a,d,12),d,[[11,0],[17,6],[26,10],[26,17],[12,19]],36)),34);
    add('paraf_amort'+s,'zinco',J(parafuso([a[0],a[1],a[2]+13*s],[0,0,s],8,7),parafuso([b[0],b[1],b[2]+13*s],[0,0,s],8,7)))}

  /* ---------- Cubo de trás e freio a tambor com vareta ---------- */
  add('cubo_tras',dois?'fundido':versoes[0]==='ex'?'roda':'fundido',torno(ct,Zd,[[20,-58],[50,-56],[60,-46],[62,-30],[68,-29],[70,-24],[62,-20],[61,18],[70,24],[70,29],[64,32],[63,38]],72),36);
  add('espelho_freio','fundido',J(torno(ct,Zd,[[16,62],[28,62],[32,56],[54,50],[61,44],[62,36]],64),nervuras(ct,7,28,54,56,48,.3),torno([-28,218,46],Zd,[[11,0],[11,20],[8,22],[0,22]],24)),34);
  add('braco_freio','zinco',J(cil([-28,218,64],[-28,218,82],10,24),placa(contorno([[-40,220],[-30,232],[-17,222],[-24,166],[-33,160],[-42,166]],4),76,82,{ch:1.2}),parafuso([-28,218,82],Zd,6,5),tubo([[-62,166,80],[-34,168,80],[100,190,86],[300,196,96],[440,170,104]],3.4,{lados:10}),torno([-60,166,80],[1,0,0],[[6.4,0],[6.4,10],[0,10]],8)));

  /* ---------- Corrente toda fechada na capa preta, lado esquerdo ---------- */
  const [sx,sy]=[503,261],cap=(o)=>{const p=[];for(let i=0;i<=16;i++){const g=mix(Math.PI/2,1.5*Math.PI,i/16);p.push([(74+o)*Math.cos(g),257.5+(74+o)*Math.sin(g)])}return [...p,[200,196-o],[360,214-o],[440,222-o,1],[440,304+o,1],[360,310+o],[200,322+o]]};
  add('capa_corrente','preto',J(placa(cap(0),-76,-44,{passo:12,ch:6}),placa(contorno([[60,214],[200,220],[360,232],[400,240],[400,286],[360,292],[200,300],[60,304]],10),-80,-74,{passo:14,ch:2.5}),torno([170,259,-79],[0,0,-1],[[16,0],[16,2],[13,4],[0,4]],28)),36);

  /* ---------- Escapamento comprido, lado direito ---------- */
  { const ei=[[-134,299,190],[-40,287,189],[60,268,187],[160,249,185],[260,226,183],[350,204,180],[440,186,174],[508,172,160]],k=ei.length-1,cx=curva(ei.map((p,i)=>[i/k,p[0]])),cy=curva(ei.map((p,i)=>[i/k,p[1]])),cz=curva(ei.map((p,i)=>[i/k,p[2]])),rr=curva([[0,44],[.05,47],[.2,48],[.4,45],[.6,38],[.78,30],[.92,25],[1,18]]);
    const EE=(s,g,f=0,ex=0)=>{const d=uni([cx(Math.min(1,s+.02))-cx(Math.max(0,s-.02)),cy(Math.min(1,s+.02))-cy(Math.max(0,s-.02)),0]),r=rr(s)+f;return [cx(s)+d[0]*ex-d[1]*r*Math.sin(g),cy(s)+d[1]*ex+d[0]*r*Math.sin(g),cz(s)+r*.88*Math.cos(g)]};
    add('escape','preto',J(grade((s,t)=>EE(s,t*TAU),56,56)),46);
    add('ponteira','preto',J(grade((s,t)=>EE(0,t*TAU,-9*s**2,-9*Math.sin(s*Math.PI/2)),8,56),grade((s,t)=>EE(0,t*TAU,mix(-9,-26,s),-9+2*s),4,56),grade((s,t)=>EE(0,t*TAU,-26,-7+36*s),2,56)),40);
    add('boca_escape','furo',J(grade((s,t)=>EE(0,t*TAU,mix(-26,-43.9,s),12),1,56),torno([-136,299,190],uni([-1,.12,0]),[[13,-14],[13,6],[11,6],[11,-14]],28)));
    add('escape_curva','preto_fosco',tubo([[500,174,162],[517,166,154],[560,164,148],[613,162,140],[664,171,130],[716,162,116],[750,157,100],[786,157,78],[812,172,56],[822,196,38],[812,220,24],[794,236,16]],s=>mix(19,14,suave(0,.12,s)),{lados:24,passo:8}),60);
    add('suporte_escape','preto',J(placa(contorno([[370,180],[420,204],[470,196],[470,160],[452,130],[438,134]],8),150,160,{ch:2}),parafuso([450,144,160],Zd,8,7)));
    /* protetor de aço: a borda medida vira posição no tubo (s) e ângulo, e a chapa acompanha o tubo por fora */
    const noTubo=(x,y)=>{let m=null;for(let i=0;i<=800;i++){const s=i/800,d=Math.hypot(cx(s)-x,cy(s)-y);if(!m||d<m[0])m=[d,s]}const s=m[1],d=uni([cx(Math.min(1,s+.02))-cx(Math.max(0,s-.02)),cy(Math.min(1,s+.02))-cy(Math.max(0,s-.02)),0]),n=(x-cx(s))*-d[1]+(y-cy(s))*d[0];return [s,Math.asin(lim(n/(rr(s)+8),-.985,.985))]};
    const casca=(cima,baixo,meio)=>{const c=curva(cima.map(p=>noTubo(...p))),b=curva(baixo.map(p=>noTubo(...p))),v=curva(meio.map(p=>noTubo(...p))),s0=noTubo(...meio[0])[0],s1=noTubo(...meio.at(-1))[0];
      const PX=(s,q,f)=>{const S=mix(s0,s1,s),k=Math.sqrt(Math.min(1,Math.sin(Math.PI*Math.min(.5,s*6))))*Math.min(1,(1-s)*7)**.7,w=v(S);return EE(S,q>0?mix(w,w+(c(S)-w)*k,q):mix(w,w+(b(S)-w)*k,-q),f+2*Math.exp(-Math.abs(q)*5))};
      const m=J(grade((s,t)=>PX(s,mix(-1,1,t),7),100,40));for(const e of [-1,1])m.junta(grade((s,t)=>PX(s,e,mix(0,7,t)),100,2));m.PX=PX;return m};
    ver('es',ad=>{const m=casca([[-111,344],[-20,330],[60,310],[160,288],[240,269],[328,234],[388,193]],[[-100,322],[-40,280],[40,254],[140,240],[213,222],[286,199],[340,180],[388,186]],[[-116,336],[-40,308],[60,284],[160,262],[260,238],[330,214],[394,188]]);
      ad('protetor_escape','inox',m,50);const {PX}=m,r=new Malha();for(const [a,b] of [[.1,.34],[.4,.62]])r.junta(grade((s,t)=>{const e=Math.min(1,Math.min(s,1-s)*7)**.6;return PX(mix(a,b,s),.12+mix(-.34,.3,t)*e,9.6)},30,8));ad('rasgos_protetor','furo',r,60);
      ad('paraf_protetor','zinco',J(...[[.05,.05],[.37,.0],[.7,.1]].map(([s,t])=>{const p=PX(s,t,8);return torno([p[0],p[1],p[2]],[0,.15,1],[[12,-3],[12,2],[9,4],[6,4],[5,2],[0,2]],24)})))});
    ver('ex',ad=>{const m=casca([[-112,344],[-20,331],[60,313],[160,292],[240,272],[328,240],[396,196]],[[-106,330],[-60,282],[-10,250],[40,240],[140,218],[213,204],[286,184],[340,172],[396,182]],[[-118,340],[-40,308],[60,280],[160,256],[260,230],[330,208],[402,186]]);
      ad('protetor_escape','inox',m,50);const {PX}=m;ad('paraf_protetor','zinco',J(...[[.27,.15],[.85,.1]].map(([s,t])=>{const p=PX(s,t,8);return torno([p[0],p[1],p[2]],[0,.15,1],[[11,-3],[11,2],[8,4],[5.4,4],[4.6,2],[0,2]],24)})))});
  }

  /* ---------- Pedaleiras, pedal do freio e descansos ---------- */
  const ped=new Malha(),bor=new Malha();for(const s of LD){
    ped.junta(tubo([[556,130,0],[556,132,96*s],[560,142,128*s],[570,180,140*s],[578,212,146*s],[580,220,150*s]],8.5,{lados:16}));
    bor.junta(placa(contorno([[558,212],[562,238],[580,243],[600,238],[604,214],[592,204],[570,204]],5),s>0?146:-232,s>0?232:-146,{ch:4}));for(let i=0;i<6;i++)bor.junta(placa(contorno([[556,210],[560,241],[580,246],[602,241],[606,212],[593,202],[569,202]],6),s*(158+i*12)-3,s*(158+i*12)+3,{ch:1.2}));
  }
  ped.junta(placa([[500,150,1],[640,150,1],[640,136],[500,136]],-44,44,{ch:3}));add('pedaleira','preto',ped,40);add('borracha_pedaleira','borracha',bor,36);
  add('pedal_freio','inox',J(tubo([[457,140,112],[500,137,122],[600,137,134],[672,138,140],[694,144,142],[702,160,142],[708,200,142]],7.5,{lados:18,passo:6}),placa(contorno([[690,204],[694,212],[735,216],[738,208],[720,198],[698,198]],4),120,176,{ch:2.5})),40);
  for(const s of LD){add('pedaleira_garupa'+s,'fundido_liso',J(cil([244,312,150*s],[258,384,150*s],11,18),...Array.from({length:7},(_,i)=>torno([246+i*2,320+i*9.6,150*s],uni([14,72,0]),[[11,0],[12.6,1.6],[12.6,4],[11,5.6]],16))));add('dobra_garupa'+s,'preto',J(caixa([240,306,146*s],[22,26,26],4),tubo([[240,300,142*s],[290,330,136*s],[330,352,120*s]],8.5,{lados:14})))}
  add('descanso_central','preto',J(...LD.map(s=>tubo([[440,150,58*s],[400,150,70*s],[250,152,84*s],[214,156,96*s]],10,{lados:16})),cil([440,150,-66],[440,150,66],12,20),placa(contorno([[196,146],[240,142],[242,164],[198,168]],5),86,120,{ch:3}),placa(contorno([[196,146],[240,142],[242,164],[198,168]],5),-120,-86,{ch:3})));
  { const a=[520,148,-104],c=[470,8,-196],d=uni(sub(c,a)),L=norma(sub(c,a)),p=t=>soma(a,d,t);
    add('cavalete','preto',J(placa(contorno([[506,164],[534,164],[534,132],[506,132]],5),-112,-96,{ch:2}),tubo([p(0),p(40),p(L-40),p(L)],w=>mix(10,7.6,w),{lados:20}),placa(contorno([[-26,-16],[0,-20],[26,-14],[32,0],[22,14],[0,18],[-24,12]],4),-3,3,{ch:1.2}).move(q=>[c[0]+q[0],c[1]-5+q[2],c[2]+q[1]])),36);
    add('paraf_cavalete','zinco',parafuso([520,148,-112],[0,0,-1],9,7));
    add('mola_cavalete','mola_aco',tubo(Array.from({length:15*14+1},(_,i)=>{const t=i/(15*14),w=t*15*TAU,q=[mix(486,500,t),mix(150,78,t),-118-16*t];return [q[0]+6*Math.cos(w),q[1],q[2]+6*Math.sin(w)]}),1.6,{lados:6,passo:99}),60)}

  /* ---------- Piscas de trás, com lente clara ---------- */
  for(const s of LD){const c=[-113,611,152*s],e=(a,b,k)=>[c[0]+26*k*Math.cos(b)*Math.sin(a)-6*(1-Math.cos(a)),c[1]+32*k*Math.sin(b)*Math.sin(a),c[2]+s*(k*26*Math.cos(a)+8)];
    add('pisca_haste_t'+s,'preto',J(tubo([[-120,612,86*s],[-114,611,128*s]],q=>mix(16,20,q),{lados:20}),grade((u,v)=>{const p=mix(0,1,u),g=v*TAU;return [c[0]+mix(20,27,p)*Math.cos(g),c[1]+mix(20,33,p)*Math.sin(g),c[2]+s*mix(-28,9,p)]},8,40)),40);
    add('pisca_lente_t'+s,'cristal',grade((u,v)=>e(u*Math.PI/2,v*TAU,1.03),14,40),60);add('pisca_lampada_t'+s,'ambar',torno([c[0],c[1],c[2]+6*s],[0,0,s],[[6,-8],[7,2],[9,8],[8,15],[0,19]],20));
    add('pisca_fundo_t'+s,'cromo',grade((u,v)=>{const g=v*TAU,k=1-u;return [c[0]+25*k*Math.cos(g),c[1]+31*k*Math.sin(g),c[2]+s*(6-10*Math.sin(u*Math.PI/2)+1.8*Math.abs(((25*k*Math.cos(g)+60)/5)%1*2-1)*Math.min(1,u*4))]},30,60),14)}
  return out;
}
