/* Aba "Injeção eletrônica": monta as peças de injecao-modelo.js, simula o sistema e cuida dos botões.
   Os textos ficam em textos-injecao.js. As contas daqui são aproximadas, exceto os valores do manual indicados. */
window.criaInjecao=function(app){
'use strict';
const {T,motor,P,S,cam,orb,tela,num,limita,mod,cria,abre,ACAB,parado}=app,$=id=>document.getElementById(id),GR=Math.PI/180;
const D=window.INJ3D,V3=(a)=>new T.Vector3(...a);

/* ---------- Monta as peças ---------- */
const bruto=(()=>{const s=atob(D.bin),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return T.inflateSync(b)})();delete D.bin;
function geo(f){const g=new T.BufferGeometry(),q=abre(bruto,f.p,f.v,3,2,Int16Array),p=new Float32Array(f.v*3);for(let i=0;i<p.length;i++)p[i]=(q[i]+32767)*f.e+f.m[i%3];
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(abre(bruto,f.n,f.v,3,1,Int8Array),3,true));
  g.setIndex(new T.BufferAttribute(abre(bruto,f.i,f.t,1,f.w,f.w===4?Uint32Array:Uint16Array),1));return g}
// Um grupo por conjunto. O corpo do acelerador fica no lugar dele no motor, inclinado com o cilindro.
const gCorpo=new T.Group(),gBomba=new T.Group(),gMoto=new T.Group();motor.add(gCorpo,gBomba,gMoto);
const INCL=17.3*GR;gCorpo.position.set(0,79.75,185.35);gCorpo.rotation.x=INCL;gBomba.position.set(0,214,8);
const PAI={corpo:gCorpo,bico:gCorpo,bomba:gBomba,moto:gMoto};
const BASE={t:.3,l:.6,v:.5},ACA={...ACAB,t:[.1,.3],l:[0,.2],v:[0,.25],m:[0,.4]};
const Q={};
for(const d of D.pecas){const fora=new T.Group(),dentro=new T.Group();fora.add(dentro);PAI[d.conj].add(fora);const q={d,fora,dentro,ps:[]};Q[d.id]=q;
  d.corpos.forEach((c,i)=>{const [me,ro]=ACA[c.a],cor=D.cores[c.c],mat=new T.MeshStandardMaterial({color:cor,metalness:me,roughness:ro}),o=new T.Mesh(geo(c.g),mat);
    const id=d.id+'.'+i,p={id,n:'',c:0,g:''};o.userData.peca=p;dentro.add(o);
    const r={p,o,mat,op:0,alvo:0,face:null,base:BASE[c.a]||1,inj:q,int:o.geometry};o.geometry.computeBoundingBox();r.fora=o.geometry.boundingBox.min.x>=-.02;
    if(c.k){r.cort=geo(c.k);const n=c.k.t-c.k.s;r.cort.setDrawRange(0,c.k.s);
      if(n){const f=new T.BufferGeometry();f.setAttribute('position',r.cort.attributes.position);f.setAttribute('normal',r.cort.attributes.normal);f.setIndex(r.cort.index);f.setDrawRange(c.k.s,n);
        r.face=new T.Mesh(f,new T.MeshStandardMaterial({color:c.a==='a'?new T.Color('#9db0c2'):new T.Color(cor).lerp(new T.Color('#ffffff'),c.a==='p'||c.a==='b'?.22:.04),metalness:0,roughness:.9,side:T.DoubleSide}));r.face.userData.peca=p;r.face.visible=false;dentro.add(r.face)}}
    P[id]=r;q.ps.push(r)})}

/* ---------- Itens da lista ---------- */
const ITENS=[],porId={},itemDaPeca={};
for(const g of window.INJ_ITENS)for(const x of g.itens){x.grupo=g.grupo;x.lista=x.ids.split(' ');ITENS.push(x);porId[x.id]=x}
// A peça tocada abre o item mais específico (o que tem menos peças).
for(const x of [...ITENS].sort((a,b)=>b.lista.length-a.lista.length))for(const i of x.lista){const k=i.replace('@','');if(Q[k])for(const r of Q[k].ps){itemDaPeca[r.p.id]=x;r.p.n=x.n}else if(P[k])itemDaPeca[k]=x}
itemDaPeca['tb_sensores.0']=itemDaPeca['tb_sensores.1']=porId.sensores;for(const r of Q.tb_sensores.ps)r.p.n=porId.sensores.n;
for(const r of Q.tb_borboleta.ps){itemDaPeca[r.p.id]=porId.borboleta;r.p.n=porId.borboleta.n}
for(const r of Q.painel.ps){itemDaPeca[r.p.id]=porId.mil;r.p.n='Painel'}
const SOLTAS={tb_suporte_cabo:'Suporte do cabo do acelerador',tb_paraf_suporte:'Parafusos do suporte do cabo',tb_tampa:'Tampa do tambor do acelerador',bo_ima:'Carcaça e ímãs do motor da bomba',bo_induzido:'Induzido do motor da bomba',bo_rotor:'Rotor que empurra o combustível',bo_camara:'Câmara do rotor',bo_tela:'Tela de entrada da bomba',chave:'Interruptor de ignição'};
for(const k in SOLTAS)for(const r of Q[k].ps)r.p.n=SOLTAS[k];

/* ---------- Mangueiras e fios (posições aproximadas) ---------- */
const noMotor=(g,p)=>V3(p).applyMatrix4((g.updateMatrix(),g.matrix));
const trilho=noMotor(gCorpo,Q.tb_conexao.d.ponta),bPonta=noMotor(gBomba,Q.bo_cabeca.d.ponta),bEnt=noMotor(gBomba,Q.bo_cabeca.d.entrada),bResp=noMotor(gBomba,Q.bo_cabeca.d.respiro);
const dirT=noMotor(gCorpo,Q.tb_conexao.d.ponta.map((v,i)=>i===0?v+22:i===2?v+2:v));
const LINHAS={};
function linha(id,pts,r,cor,o={}){const c=new T.CatmullRomCurve3(pts.map(p=>p.isVector3?p:V3(p)),false,'centripetal'),q=o.fio?null:.42;
  const m=new T.Mesh(new T.TubeGeometry(c,o.n||48,r,o.fio?6:14),new T.MeshStandardMaterial({color:cor,roughness:.45,metalness:0}));gMoto.add(m);
  const p={id,n:o.nome||'',c:0,g:''};m.userData.peca=p;P[id]={p,o:m,mat:m.material,op:0,alvo:0,face:null,base:q||1,fora:false,linha:true,...o};LINHAS[id]={c,comp:c.getLength(),...o};if(o.item){itemDaPeca[id]=porId[o.item];p.n=porId[o.item].n}
  return c}
const AMB='#f0a53a',VERM='#e2551c',RET='#8f7a55',SENS='#2a78d6',ATUA='#d9631e';
linha('linha_b1',[[42,205,308],[43,208,290],[46,212,272]],5.5,AMB,{flui:'baixa',nome:'Mangueira de baixa pressão'});
linha('linha_b2',[[46,212,222],[44,214,190],[10,222,150],bEnt],5.5,AMB,{flui:'baixa',nome:'Mangueira de baixa pressão'});
linha('linha_resp',[bResp,[-14,216,150],[4,200,270],[28,196,332]],3.4,'#4a5058',{nome:'Mangueira de respiro da bomba'});
linha('linha_alta',[bPonta,[2,158,90],[34,160,104],[66,160,150],[88,130,212],dirT,trilho],5,VERM,{flui:'alta',item:'mang_alta',versao:'gas'});
linha('linha_m1',[bPonta,[4,158,88],[40,172,84],[74,192,88],[78,196,104]],5,VERM,{flui:'alta',item:'mang_alta',versao:'mix'});
linha('linha_m2',[[78,196,196],[80,190,214],[100,170,212],[112,152,204],[95,150,198]],5,VERM,{flui:'alta',item:'mang_alta',versao:'mix'});
linha('linha_m3',[[70,150,230],[72,142,250],[86,112,246],dirT,trilho],5,VERM,{flui:'alta',item:'mang_alta',versao:'mix'});
linha('linha_ret',[[70,150,180],[74,164,160],[104,200,180],[96,216,270],[34,200,332]],4.4,RET,{flui:'retorno',nome:'Mangueira de retorno ao tanque',versao:'mix'});
linha('linha_vela',[[-34,-52,310],[-48,-88,300],[-84,-84,240],[-70,-58,198],[-62,-52,180]],3.6,'#1b1d20',{fio:1,nome:'Cabo da vela'});
for(const k of['linha_vela'])itemDaPeca[k]=porId.bobina;
const PEC=[60,250,266],tb=p=>noMotor(gCorpo,p);
const fio=(id,item,sens,...pts)=>linha('fio_'+id,[PEC,...pts],1.7,sens?SENS:ATUA,{fio:1,sinal:sens?1:-1,item,n:64});
fio('uni','sensores',1,[50,224,282],[58,150,268],[78,110,220],[64,92,158],tb([37,2,-42]));
fio('eot','eot',1,[70,215,275],[90,120,240],[80,70,185],[60,44,172]);
fio('o2','o2',1,[46,200,290],[52,20,296],[74,-110,262],[52,-150,215],[33.5,-143.5,167]);
fio('ckp','ckp',1,[84,220,270],[108,150,200],[98,96,130],[86,60,96],[90,30,72]);
fio('inc','inclinacao',1,[34,190,296],[30,0,300],[24,-150,300],[22,-188,308]);
fio('inj','injetor',0,[40,200,285],[14,110,262],tb([0,-14,62]),tb([0,-28,42]));
fio('iacv','iacv',0,[30,205,288],[-22,150,268],tb([-38,22,78]),tb([-38,18,60]));
fio('bom','bomba',0,[72,236,262],[72,232,190],[20,222,140],noMotor(gBomba,[-13,-9,96]));
fio('bob','bobina',0,[24,190,300],[-14,60,302],[-30,8,306]);
fio('mil','mil',0,[10,190,304],[6,-60,306],[30,-210,420],[74,-262,462]);
fio('dlc','dlc',1,[68,236,262],[72,220,250]);
fio('bat','bateria',1,[72,280,272],[84,308,262],[82,312,246]);

/* ---------- Bolinhas: combustível, ar e sinais ---------- */
const mBola=new T.SphereGeometry(1,10,8),_m=new T.Matrix4(),_p=new T.Vector3(),_e=new T.Vector3(),_q=new T.Quaternion();
function enxame(n,cor,pai){const m=new T.InstancedMesh(mBola,new T.MeshBasicMaterial({color:cor,toneMapped:false}),n);m.frustumCulled=false;pai.add(m);let k=0;
  return{m,zera(){k=0},poe(x,y,z,r){if(k>=n)return;m.setMatrixAt(k++,_m.compose(_p.set(x,y,z),_q,_e.set(r,r,r)))},fim(v){m.count=k;m.visible=k>0&&v!==false;m.instanceMatrix.needsUpdate=true}}}
const eFuel=enxame(260,'#ff7a1a',gMoto),eSinal=enxame(90,'#1c62bd',gMoto),eOrdem=enxame(90,'#c2410c',gMoto),eJato=enxame(240,'#ff7a1a',gCorpo),eAr=enxame(240,'#3d8fe6',gCorpo),eBomba=enxame(160,'#ff7a1a',gBomba);
const caminhoBomba=new T.CatmullRomCurve3([[-1,9,112],[-1,9,84],[-1,21,72],[-1,22,40],[-1,21,12],[-1,14,3.4],[-1,2,3.6],[-1,-10,4.4],[-1,-10,9],[-1,-11.5,13.5],[-1,4,14],[-1,10.4,17],[-1,9.6,40],[-1,9,58],[-1,1,67],[-1,0,77.5],[-1,-12,79],[-1,-46,79.6],[-1,-60,80]].map(V3),false,'centripetal');
const caminhoSobra=new T.CatmullRomCurve3([[-1,1,69],[-1,13,71],[-1,17,69],[-1,21,62],[-1,22,45],[-1,21,14]].map(V3),false,'centripetal');

/* ---------- Estado e contas ---------- */
const J={vista:'moto',modo:{corpo:'inteiro',bico:'corte',bomba:'corte'},item:null,versao:'gas',chave:false,liga:false,tChave:0,morto:false,ritmo:0,pedal:0,sel:0,temp:25,etanol:0,falha:'',giro:0,w:0,rpm:0,pres:0,iacv:.5,ab:0,explode:0,t:0,pisca:0,aceso:false,o2:.45,jato:[],fluxo:0,nomes:true,ordem:0};
// Tabela de resistência do sensor de temperatura do óleo (médias da faixa do manual), em kΩ.
const EOT=[[0,6],[10,3.94],[20,2.65],[30,1.82],[40,1.27],[80,.367],[90,.279],[100,.216],[120,.14]];
const interp=(t,x)=>{for(let i=1;i<t.length;i++)if(x<=t[i][0]){const[a,b]=t[i-1],[c,d]=t[i];return b+(d-b)*(x-a)/(c-a)}return t.at(-1)[1]};
const grupoE=e=>e<=25?1:e<=55?2:e<=85?3:4;
function conta(){const f=J.falha,ac=J.pedal,frio=limita((60-J.temp)/60,0,1),r=J;
  r.rpmAlvo=1400+350*frio+(f==='29'?-350+260*Math.sin(J.t*2.6):0)+ac**1.15*(f==='8'?2600:6900);
  r.map=limita(34+66*(1-Math.exp(-3.2*ac))-(J.liga?6*(J.rpm/8500)*(1-ac):0),28,101);if(!J.liga||J.ritmo<.2)r.map=101.3;
  const pU=f==='1'?101.3:r.map,ar=f==='9'?35:28,rendimento=.72+.2*ac;
  // massa de ar por ciclo, dividida pela proporção da mistura; vazão do bico estimada pelo artigo técnico da Honda
  const mAr=149.2e-6*rendimento*(f==='1'?limita(r.map*1.12,28,101):r.map)*1000/(287*(273+ar))*1000,e=J.versao==='mix'?J.etanol/100:.25;
  const afr=14.6-(14.6-8.4)*e,rico=1+.35*frio*(f==='7'?0:1)+(ac>.8?.08:0);
  r.ms=mAr/afr*rico/.75*1000/1000/(J.versao==='mix'?2.55:2.19)*1000+.7;
  r.iacvAlvo=f==='29'?.12:limita(.3+.55*frio-(f==='7'?.45*frio:0),.05,1);
  r.avanco=8+20*limita((J.rpm-1400)/3500,0,1)}
const semMotor=()=>J.falha==='12'||J.morto;
function mudaChave(){if(!J.chave){J.chave=true;J.tChave=0;J.morto=J.falha==='queda';J.pisca=0}else{J.chave=false;J.liga=false;J.morto=false}mostra()}
function partida(){if(!J.chave)return;if(J.liga){J.liga=false}else if(!semMotor())J.liga=true;else J.recusa=J.t;mostra()}

/* ---------- Luz de falha ---------- */
function luz(dt){const f=window.INJ_FALHAS.find(x=>x.id===J.falha),cod=f&&f.cod;if(!J.chave){J.aceso=false;return}
  if(J.tChave<2){J.aceso=true;J.pisca=-1;return}
  if(!cod){J.aceso=false;return}if(J.liga&&J.rpm>2000){J.aceso=true;J.pisca=0;return}
  J.pisca+=dt;const lon=Math.floor(cod/10),cur=cod%10,seq=[];for(let i=0;i<lon;i++)seq.push(1.3);for(let i=0;i<cur;i++)seq.push(.5);
  let t=J.pisca;J.aceso=false;if(t<0)return;for(const s of seq){if(t<s){J.aceso=true;return}t-=s;if(t<.4)return;t-=.4}if(t>1.8)J.pisca=0}

/* ---------- Movimento ---------- */
const eixoB=V3([0,-.62,-.785]).normalize(),ponta=V3(D.bico.ponta);
const poeRot=(q,x)=>{q.dentro.rotation.x=x};
function anda(dt){
  J.t+=dt;if(J.chave)J.tChave+=dt;conta();
  J.ritmo=limita(J.ritmo+(J.liga?dt/.7:-dt/.6),0,1);J.rpm+=(J.rpmAlvo*(J.liga?1:0)-J.rpm)*(1-Math.exp(-dt/(J.liga?.35:.2)));if(J.rpm<20)J.rpm=0;
  J.ab+=(J.pedal-J.ab)*(1-Math.exp(-dt/.06));poeRot(Q.tb_borboleta,-(5+80*J.ab)*GR);
  const alvo=J.chave?(J.tChave<1.6?.5+.5*Math.sin(J.tChave*6):J.iacvAlvo):J.iacv;J.iacv+=(alvo-J.iacv)*(1-Math.exp(-dt/.25));
  Q.tb_iacv_valvula.dentro.position.x=11*(1-J.iacv);
  J.bomba=J.chave&&!semMotor()&&(J.tChave<2||J.liga);J.pres+=((J.bomba?294:J.pres*.98)-J.pres)*(1-Math.exp(-dt/(J.bomba?.35:1)));if(!J.chave)J.pres*=Math.exp(-dt/6);
  J.velB=(J.velB||0)+((J.bomba?14:0)-(J.velB||0))*(1-Math.exp(-dt/.3));for(const k of['bo_induzido','bo_rotor'])Q[k].dentro.rotation.z+=J.velB*dt;
  J.w=300*J.ritmo;J.giro+=J.w*dt;J.lento=J.rpm*6/300;
  // Bico: abre uma vez a cada duas voltas do virabrequim. O começo da injeção é estimado.
  const dur=J.ms/1000*J.rpm*6,ini=600-Math.min(dur,420)*.5,a=mod(J.giro-ini,720);J.dur=dur;
  J.aberto=J.ritmo>.5&&J.rpm>300&&a<dur&&!semMotor();J.agulha=(J.agulha||0)+((J.aberto?1:0)-(J.agulha||0))*(1-Math.exp(-dt/.03));
  Q.bi_agulha.dentro.position.copy(eixoB).multiplyScalar(-.95*J.agulha);
  J.faisca=J.ritmo>.5&&mod(J.giro-(360-J.avanco),720)<26;
  J.o2F=J.liga&&J.temp>40&&J.falha!=='21';J.o2+=((J.o2F?.45+.32*Math.sign(Math.sin(J.t*4.2)):.45)-J.o2)*(1-Math.exp(-dt/.12));
  luz(dt);
  const cor=(k,on,c)=>{const r=Q[k].ps[0];r.mat.color.set(on?c:'#6b5a34');r.mat.emissive.set(on?c:0);r.mat.emissiveIntensity=on?1.1:0};cor('mil',J.aceso,'#ffb000');
  const g=grupoE(J.etanol),ini2=J.chave&&J.tChave<2,pis=Math.sin(J.t*8)>0;J.mix=J.chave&&(ini2||(J.tChave>4&&g===3));J.alc=J.chave&&(ini2||(J.tChave>4&&g===4&&(J.temp>=15||J.liga||pis)));cor('ind_mix',J.mix,'#ffb000');cor('ind_alc',J.alc,'#ffb000');
  // vista desmontada
  const ex=J.vista!=='moto'&&J.modo[J.vista]==='solto'?1:0;J.explode+=limita(ex-J.explode,-dt*2.2,dt*2.2);if(parado)J.explode=ex;const s=J.explode*J.explode*(3-2*J.explode);
  for(const k in Q){const q=Q[k],v=q.d.sai;if(q.d.conj!=='moto'&&(v[0]||v[1]||v[2])){const c=k.startsWith('bi_')?1:1;q.fora.position.set(v[0]*s*c,v[1]*s*c,v[2]*s*c)}}
  bolinhas(dt)}
const ACASO=Array.from({length:150},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);
const GOTAS=Array.from({length:70},()=>({v:0}));
function bolinhas(dt){
  J.fluxo+=dt;const m=J.vista==='moto',cb=J.vista==='bomba',mix=J.versao==='mix';
  eFuel.zera();eSinal.zera();eOrdem.zera();eJato.zera();eAr.zera();eBomba.zera();
  if(m){const an=J.bomba||J.pres>280&&J.liga;J.dist=(J.dist||0)+(an?dt*(J.tChave<2&&!J.liga?90:34+70*J.pedal):0);
    for(const k in LINHAS){const l=LINHAS[k];if(P[k].alvo<.05||(l.versao&&l.versao!==J.versao))continue;
      if(l.flui&&(J.pres>5||l.flui==='baixa')){const n=Math.floor(l.comp/16);for(let i=0;i<n;i++){l.c.getPointAt(mod(i*16+J.dist,n*16)/l.comp,_v);eFuel.poe(_v.x,_v.y,_v.z,l.flui==='retorno'?2.5:3.2)}}
      if(l.sinal&&J.chave&&!(J.falha&&porFalha()===l.item)){const e=l.sinal>0?eSinal:eOrdem;let on=J.tChave>.2;if(k==='fio_inj')on=J.aberto;if(k==='fio_bob')on=J.faisca;if(k==='fio_bom')on=J.bomba;if(k==='fio_mil')on=J.aceso;if(k==='fio_ckp')on=J.rpm>50;if(k==='fio_dlc'||k==='fio_o2'&&!J.liga)on=false;if(k==='fio_iacv')on=on&&(J.liga||J.tChave<2);if(!on)continue;
        const n=Math.max(1,Math.floor(l.comp/75));for(let i=0;i<n;i++){let u=mod(i/n+J.t*110/l.comp,1);if(l.sinal>0)u=1-u;l.c.getPointAt(u,_v);e.poe(_v.x,_v.y,_v.z,3.6)}}}}
  // jato do bico: cone que sai da ponta
  if(J.vista!=='bomba'&&J.explode<.05){const alc=J.vista==='bico'?26:40;for(const g of GOTAS){if(g.v>0){g.v+=dt*(J.vista==='bico'?95:120);if(g.v>alc||J.vista!=='bico'&&ponta.z+eixoB.z*g.v<-11)g.v=0}else if(J.aberto&&Math.random()<dt*22){g.v=.5;g.a=Math.random()*6.283;g.r=Math.sqrt(Math.random())*.2}
      if(g.v>0){const s=g.v*g.r,x=s*Math.cos(g.a),k=s*Math.sin(g.a);if(corte()&&x>0)continue;eJato.poe(ponta.x+x,ponta.y+eixoB.y*g.v+k*-eixoB.z,ponta.z+eixoB.z*g.v+k*eixoB.y,.55+.012*g.v)}}}
  // ar passando pela borboleta e pelo desvio da marcha lenta (só na vista em corte)
  if(J.vista==='corpo'&&corte()&&J.ritmo>.05){J.dar=(J.dar||0)+dt*J.ritmo*(26+90*J.ab);const th=(5+80*J.ab)*GR,co=13*Math.cos(th),se=13*Math.sin(th),vis=Math.round(18+130*J.ab);
    for(let i=0;i<vis;i++){const[h,h2,h3,h4]=ACASO[i],y=60-mod(h*130+J.dar*(.8+.4*h4),130),lado=i%2?1:-1,b=Math.abs(y)<16+se?Math.pow(Math.cos(limita(Math.abs(y)/(16+se),0,1)*1.57),.6):0,z=lado*((co*b)+(12.4-co*b)*(.1+.9*h2)),bo=y>20?1+.4*(y-20)/18:1;
      eAr.poe(-.8-10*h3*Math.sqrt(Math.max(0,1-(z/13)**2)),y,z*Math.min(bo,1.4),.85)}
    const nd=Math.round(J.iacv*16);for(let i=0;i<nd;i++){const u=mod(i/nd+J.t*.55,1);desvio.getPointAt(u,_v);eAr.poe(_v.x,_v.y,_v.z,1)}}
  if(cb&&J.modo.bomba==='corte'){if(J.bomba)J.db=(J.db||0)+dt*30;const L1=caminhoBomba.getLength(),n=Math.floor(L1/7);for(let i=0;i<n;i++){caminhoBomba.getPointAt(mod(i*7+(J.db||0),n*7)/L1,_v);eBomba.poe(_v.x,_v.y,_v.z,1.25)}
    if(J.pres>270){const L2=caminhoSobra.getLength(),n2=Math.floor(L2/9);for(let i=0;i<n2;i++){caminhoSobra.getPointAt(mod(i*9+(J.db||0)*.6,n2*9)/L2,_v);eBomba.poe(_v.x,_v.y,_v.z,1)}}}
  for(const e of[eFuel,eSinal,eOrdem,eJato,eAr,eBomba])e.fim()}
const _v=new T.Vector3(),desvio=new T.CatmullRomCurve3([[-.6,40,10],[-.6,30,14],[-.6,20,22],[-.6,14,28],[-.6,7,21.5],[-.6,-2,15],[-.6,-9,9],[-.6,-24,4],[-.6,-50,2]].map(V3));
const porFalha=()=>{const f=window.INJ_FALHAS.find(x=>x.id===J.falha);if(!f)return null;return f.item==='map'||f.item==='tp'||f.item==='iat'?null:f.item};
const corte=()=>J.vista!=='moto'&&J.modo[J.vista]==='corte';

/* ---------- O que aparece ---------- */
const INTERNO=new Set('bo_ima bo_induzido bo_rotor bo_camara bo_tela bo_regulador'.split(' '));
const SEN_LADO=new Set('tb_sensores tb_iat tb_map tb_anel_sensores tb_paraf_sensores'.split(' '));
const conjDe=k=>Q[k].d.conj;
function aceita(r){ // esta peça existe na vista atual?
  const v=J.vista,q=r.inj,ver=q?q.d.versao:r.versao;if(ver&&ver!==J.versao)return false;
  if(r.linha)return v==='moto';if(!q)return v==='moto';
  const k=q.d.id,c=q.d.conj,so=q.d.so,mo=J.modo[v];
  if(v==='moto')return !INTERNO.has(k)&&k!=='bi_agulha'&&k!=='bi_mola';
  if(v==='corpo')return(c==='corpo'||c==='bico')&&!(so&&mo!=='solto')&&!(mo==='corte'&&SEN_LADO.has(k));
  if(v==='bico')return c==='bico'||(k==='tb_corpo'&&false);
  if(v==='bomba')return c==='bomba'&&!(mo==='inteiro'&&INTERNO.has(k))&&!(mo==='corte'&&so);
  return false}
function alvos(){const x=J.item,sel=x&&new Set(x.lista.map(i=>i.replace('@',''))),cor=corte();
  for(const id in P){const r=P[id],k=r.inj?r.inj.d.id:id,ok=aceita(r),base=r.base||1;let a=ok?base:0;
    const ac=ok&&sel&&(sel.has(k)||(r.item&&r.item===x.id)),junto=ok&&x&&x.junto===k;
    if(ok&&sel&&J.vista==='moto'&&!ac&&!junto)a=Math.min(a,r.linha?.16:.13);if(ac&&J.vista==='moto')a=base<1?Math.max(base,.55):1;
    r.alvo=a;const usa=cor&&r.cort&&r.inj;if(r.inj){const g=usa?r.cort:r.int;if(r.o.geometry!==g)r.o.geometry=g;if(cor&&r.inj.d.corta&&!r.cort)r.alvo=0}
    if(r.face)r.face.visible=!!usa&&a>0;r.mat.clippingPlanes=[];r.mat.side=usa?T.DoubleSide:T.FrontSide;
    if(!['mil','ind_mix','ind_alc'].includes(k)){r.mat.emissive.set(ac?'#ff9500':0);r.mat.emissiveIntensity=ac?(J.vista==='moto'?.42:.3):0;if(r.face&&r.inj){r.face.material.emissive.set(ac?'#ff9500':0);r.face.material.emissiveIntensity=ac?.3:0}}
    r.mat.needsUpdate=true}
  arruma()}
// O corpo do acelerador fica reto quando está sozinho na tela.
function arruma(){const ligado=S.tela==='injecao';gCorpo.rotation.x=ligado&&J.vista!=='moto'?0:INCL;for(const e of[eFuel,eSinal,eOrdem,eJato,eAr,eBomba])e.m.visible=false;
  if(!ligado){for(const k in Q){Q[k].fora.position.set(0,0,0);for(const r of Q[k].ps){r.o.geometry=S.tela==='tempos'&&r.cort?r.cort:r.int;if(r.face)r.face.visible=S.tela==='tempos'&&r.alvo>0}}J.explode=0;poeRot(Q.tb_borboleta,-5*GR)}}

/* ---------- Câmera ---------- */
const VI={moto:{de:[1,.1,.3],c:[0,30,205],r:385},corpo:{inteiro:{de:[-.8,.75,.62],r:78,c:[2,2,16]},solto:{de:[-.5,1,.62],r:145,c:[-12,6,34]},corte:{de:[1,-.28,.22],r:58,c:[0,-2,16]}},
 bico:{inteiro:{de:[.8,-.9,.35],r:38},corte:{de:[1,-.18,.1],r:42}},bomba:{inteiro:{de:[.7,-.9,.5],r:70,c:[-4,0,54]},solto:{de:[.3,-1,.3],r:170,c:[40,0,54]},corte:{de:[1,-.35,.16],r:62,c:[0,-6,52]}}};
function vistaAtual(){motor.updateMatrixWorld(true);const x=J.item;
  if(J.vista==='moto'){if(!x)return VI.moto;const b=new T.Box3();for(const i of x.lista){const k=i.replace('@','');for(const r of Q[k]?Q[k].ps:P[k]?[P[k]]:[])if(aceita(r))b.expandByObject(r.o)}
    if(b.isEmpty())return VI.moto;const c=b.getCenter(new T.Vector3()),r=Math.max(125,b.getSize(new T.Vector3()).length()/2*2),l=motor.worldToLocal(c.clone());return{de:l.y<-250?[.45,1,.5]:[l.x<-25?-1:1,l.y>150?.35:-.8,.5],mundo:c,r}}
  const m=VI[J.vista][J.modo[J.vista]];if(J.vista==='bico'){const c=ponta.clone().addScaledVector(eixoB,-(J.modo.bico==='corte'?16:27)).applyMatrix4(gCorpo.matrixWorld);return{...m,mundo:c}}
  const g=J.vista==='corpo'?gCorpo:gBomba;return{...m,mundo:V3(m.c).applyMatrix4(g.matrixWorld)}}

/* ---------- Nomes sobre o 3D ---------- */
const caixaN=cria('div',$('cena').parentElement,null,'rotulos'),NOMES=[];
const rot=(id,vista,modo,alvo,p)=>{const b=cria('button',caixaN,porId[id].curto||porId[id].n);b.type='button';b.tabIndex=-1;b.onclick=()=>escolhe(porId[id]);NOMES.push({b,id,vista,modo,alvo,p})};
const CURTO={tanque:'Tanque',filtro_tela:'Filtro de tela',bomba:'Bomba',caixa_ar:'Filtro de ar',corpo:'Corpo do acelerador',eot:'Temperatura do óleo',o2:'Sensor de O₂',ckp:'Sensor CKP',inclinacao:'Sensor de inclinação',ecm:'Módulo (ECM)',bobina:'Bobina',mil:'Luz de falha',regulador:'Regulador/retificador',bateria:'Bateria',mix_filtro:'Filtro da Mix',mix_regulador:'Regulador de pressão',injetor:'Bico injetor',iacv:'IACV',sensores:'Unidade de sensores',borboleta:'Borboleta e tambor',conexao:'Conexão do injetor',batente:'Parafuso branco',regulador_int:'Regulador de pressão',map:'MAP',iat:'Temperatura do ar',dlc:'Conector de serviço'};
for(const k in CURTO)porId[k].curto=CURTO[k];
for(const[id,p] of[['ecm',[72,255,215]],['bomba',[26,214,40]],['corpo',[-10,82,170]],['injetor',null],['o2',[33,-141,161]],['eot',[60,44,170]],['ckp',[100,0,60]],['inclinacao',[22,-206,316]],['mil',[74,-262,474]],['tanque',[90,-60,420]],['filtro_tela',[58,212,247]],['caixa_ar',[45,330,240]],['bobina',[-34,-20,325]],['bateria',[110,350,175]],['regulador',[26,-236,390]],['mix_filtro',[96,196,150]],['mix_regulador',[84,150,206]]])rot(id,'moto','inteiro',gMoto,p||tb([0,-6,48]).toArray());
for(const[id,k] of[['corpo','tb_corpo'],['injetor','bi_corpo'],['iacv','tb_iacv'],['sensores','tb_sensores'],['borboleta','tb_borboleta'],['conexao','tb_conexao'],['batente','tb_batente'],['map','tb_map'],['iat','tb_iat']]){Q[k].ps[0].int.computeBoundingBox();const c=Q[k].ps[k==='tb_borboleta'?2:0].int;c.computeBoundingBox();rot(id,'corpo',null,Q[k].fora,c.boundingBox.getCenter(new T.Vector3()).toArray());NOMES.at(-1).q=k}
rot('regulador_int','bomba',null,Q.bo_regulador.fora,[0,17,64]);NOMES.at(-1).q='bo_regulador';
function nomes(){const L=tela.clientWidth,H=tela.clientHeight,us=[];caixaN.hidden=!J.nomes||S.tela!=='injecao';if(caixaN.hidden)return;
  const x=J.item;for(const n of [...NOMES].sort((a,b)=>(x&&b.id===x.id)-(x&&a.id===x.id))){const it=porId[n.id];let ok=n.vista===J.vista&&(!it.versao||it.versao===J.versao)&&!(x&&J.vista==='moto'&&x.id!==n.id);
    if(ok&&n.q)ok=Q[n.q].ps.some(r=>r.alvo>0)&&!(J.modo[J.vista]!=='solto'&&(n.id==='map'||n.id==='iat'))&&!(corte()&&(n.id==='corpo'||n.id==='batente'));
    if(ok&&L<600&&J.vista==='moto'&&!x&&!['ecm','bomba','corpo','tanque','o2','eot','mil'].includes(n.id))ok=false;
    if(ok){n.alvo.localToWorld(_v.set(...n.p));_v.project(cam);const w=n.w||(n.b.hidden=false,n.w=n.b.offsetWidth),X=(_v.x+1)/2*L,Y=(1-_v.y)/2*H;let a=[limita(X+10,6,L-w-6),Y-13,w,26];
      ok=X>0&&X<L&&Y>64&&Y<H-60&&_v.z<1;if(ok){let t=0;while(t<3&&us.some(u=>a[0]<u[0]+u[2]+4&&a[0]+a[2]+4>u[0]&&a[1]<u[1]+u[3]+3&&a[1]+a[3]+3>u[1])){t++;a[1]=Y-13+[0,30,-30,58][t]}ok=t<3;if(ok){us.push(a);n.b.style.transform=`translate(${a[0].toFixed(1)}px,${a[1].toFixed(1)}px)`}}}
    n.b.hidden=!ok;n.b.setAttribute('aria-pressed',!!x&&x.id===n.id)}}

/* ---------- Painel ---------- */
const troca=(cx,at,v)=>{for(const b of $(cx).querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset[at]===String(v))};
const MODOS={corpo:[['inteiro','Montado'],['solto','Desmontado'],['corte','Em corte']],bico:[['inteiro','Inteiro'],['corte','Em corte']],bomba:[['inteiro','Montada'],['solto','Desmontada'],['corte','Em corte']]};
const RESUMO={moto:'O sistema inteiro no lugar aproximado da moto, visto pelo lado esquerdo. Laranja é combustível, fio azul leva informação ao módulo e fio laranja leva a ordem do módulo.',
 corpo:{inteiro:'Do lado direito fica o tambor puxado pelo cabo. Do esquerdo, a unidade de sensores. Em cima, o bico e a IACV. Mova o acelerador e veja o tambor girar.',solto:'As peças na ordem da desmontagem do manual. Toque em uma para saber o que ela faz.',corte:'Metade direita do corpo, vista por dentro. O ar (azul) passa pela borboleta. Com ela fechada, passa pelo desvio que a IACV controla. O bico joga o combustível perto do motor.'},
 bico:{inteiro:'O combustível entra por cima e sai pela ponta. O conector lateral recebe a ordem do módulo.',corte:'Ligue o motor e veja a agulha subir quando a bobina recebe corrente. O movimento está ampliado: na peça real mal dá para ver.'},
 bomba:{inteiro:'A bomba fica em pé, atrás do motor, dentro de um suporte de borracha.',solto:'As peças de fora seguem o manual. As de dentro são um esquema: na oficina a unidade não é desmontada.',corte:'Esquema do caminho: o combustível desce, passa pela tela, o rotor empurra, atravessa o motor elétrico e sai com pressão. O regulador devolve a sobra.'}};
function mudaVista(v,modo,manter){J.vista=v;if(modo)J.modo[v]=modo;if(!manter)J.item=null;atualiza(true)}
function atualiza(cam_){troca('i-vistas','v',J.vista);const mb=$('i-modos');mb.replaceChildren();mb.hidden=J.vista==='moto';
  for(const[m,n] of MODOS[J.vista]||[]){const b=cria('button',mb,n);b.type='button';b.setAttribute('aria-pressed',J.modo[J.vista]===m);b.onclick=()=>{J.modo[J.vista]=m;J.item=null;atualiza(true)}}
  mb.className='vistas'+((MODOS[J.vista]||[]).length===2?' duas':'');
  const r=RESUMO[J.vista];$('i-resumo').textContent=typeof r==='string'?r:r[J.modo[J.vista]];
  $('aviso').textContent=J.item?J.item.n:{moto:'Sistema de injeção',corpo:'Corpo do acelerador',bico:'Bico injetor',bomba:'Bomba de combustível'}[J.vista];
  marcaLista();mostra();alvos();app.aplicaOp();if(cam_)app.enquadra(true)}
function mostra(){
  $('i-chave').textContent=J.chave?'Desligar a chave':'Ligar a chave';$('i-chave').classList.toggle('principal',!J.chave);
  $('i-partida').disabled=!J.chave;$('i-partida').textContent=J.liga?'Parar o motor':'Dar partida';$('i-partida').classList.toggle('principal',J.chave&&!J.liga);
  troca('i-versao','ver',J.versao);$('i-mix').hidden=J.versao!=='mix';$('i-et-v').textContent=num(J.etanol)+'%';
  $('i-ac-v').textContent=num(J.pedal*100)+'%';$('i-temp-v').textContent=num(J.temp)+' °C';
  const f=window.INJ_FALHAS.find(x=>x.id===J.falha);$('i-falha-t').hidden=!J.falha;$('i-falha-t').textContent=f.e||'';
  const g=grupoE(J.etanol);$('i-grupo').textContent=['','Grupo 1: mais gasolina. As luzes MIX e ALC ficam apagadas.','Grupo 2: mistura equilibrada. As luzes ficam apagadas.','Grupo 3: mais etanol. A luz MIX acende.',J.temp<15?'Grupo 4: quase só etanol e motor abaixo de 15 °C. A luz ALC pisca e a partida é difícil: o manual manda pôr 3 litros de gasolina.':'Grupo 4: quase só etanol. A luz ALC acende.'][g]}
const txt=(id,v)=>{const e=$(id);if(e.textContent!==v)e.textContent=v};let tl=0;
function leituras(dt){tl-=dt;if(tl>0)return;tl=.12;const on=J.chave,f=J.falha,st=$('i-estado');
  const lig=J.ritmo>.4&&J.liga;let s;
  if(!on)s='Chave desligada. Ligue a chave para começar.';
  else if(J.morto)s='O módulo cortou a ignição e a bomba porque a moto caiu. Desligue e ligue a chave.';
  else if(f==='12')s='Falha no bico: o módulo não deixa o motor funcionar.';
  else if(J.liga)s=(J.temp<50?'Motor frio: mais combustível e IACV mais aberta. ':'Motor quente. ')+(J.rpm>0&&J.lento>1.5?`Imagem cerca de ${num(Math.round(J.lento/5)*5||5)} vezes mais lenta.`:'');
  else if(J.tChave<2)s='A bomba enche a linha por 2 segundos e a luz de falha acende para mostrar que funciona.';
  else s='Pressão pronta. Agora dê a partida.';
  txt('i-estado',s);
  const fc=window.INJ_FALHAS.find(x=>x.id===f).cod;$('i-luz').classList.toggle('acesa',J.aceso);
  txt('i-luz-t',!on?'Luz de falha apagada':J.tChave<2?'Luz de falha: teste inicial':fc?(J.liga&&J.rpm>2000?'Luz de falha acesa direto, acima de 2.000 rpm':`Luz de falha: código ${fc}${fc>9?` (${Math.floor(fc/10)} longa${fc>19?'s':''}${fc%10?` e ${fc%10} curta${fc%10>1?'s':''}`:''})`:''}`):'Luz de falha apagada: tudo certo');
  const t='–';
  txt('l-rpm',on?num(Math.round(J.rpm/50)*50)+' rpm':t);
  txt('l-tp',!on?t:f==='8'?'falha: usa 0°':num(80*J.ab)+'° · '+num(.5+3.95*J.ab,2)+' V');
  txt('l-map',!on?t:f==='1'?'falha: usa 1.013 hPa':num(J.map*10)+' hPa');
  txt('l-iat',!on?t:f==='9'?'falha: usa 35 °C':'28 °C');
  const R=interp(EOT,J.temp);txt('l-eot',!on?t:f==='7'?'falha: usa 151 °C':num(J.temp)+' °C · '+num(R,2)+' kΩ');
  txt('l-o2',!on?t:f==='21'?'falha: sem correção':!J.o2F?(J.liga?'aquecendo':'parado'):num(J.o2,2)+' V · '+(J.o2>.45?'rica':'pobre'));
  txt('l-inc',!on?t:f==='54'?'falha':J.falha==='queda'?'caída · 1,0 V':'em pé · 4,0 V');
  txt('l-ms',lig?num(J.ms,1)+' ms por ciclo':'fechado');txt('l-av',lig?num(J.avanco)+'° antes do alto':'sem faísca');
  txt('l-iacv',on?num(J.iacv*100)+'% aberta':t);txt('l-pres',num(Math.round(J.pres/2)*2)+' kPa');txt('l-bom',J.bomba?'ligada':'desligada')}

/* ---------- Lista ---------- */
const caixaL=$('i-lista');for(const g of window.INJ_ITENS){const s=cria('section',caixaL);cria('h3',s,g.grupo);const u=cria('ul',s);
  for(const x of g.itens){const li=cria('li',u),b=cria('button',li,x.n+(x.versao==='mix'&&!/Mix/.test(x.n)?' (Mix)':''));b.type='button';b.setAttribute('aria-expanded','false');b.onclick=()=>J.item===x?escolhe(null):escolhe(x);x.li=li;x.b=b}}
const ficha=cria('div',null,null,'ficha');
function marcaLista(){for(const x of ITENS){const a=x===J.item;x.b.setAttribute('aria-expanded',a)}const x=J.item;ficha.remove();if(!x)return;ficha.replaceChildren();cria('p',ficha,x.t);
  if(x.dados){const d=cria('dl',ficha,null,'leituras');for(const[a,b] of x.dados){const l=cria('div',d);cria('dt',l,a);cria('dd',l,b)}}
  const par=(t,v,c)=>{if(!v)return;const p=cria('p',ficha,null,c||'');cria('b',p,t+' ');p.append(v)};
  par('Se falhar:',x.falha);if(x.mil)par('Código da luz:',x.mil===1?'1 piscada.':x.mil+' piscadas.');par('Cuidado:',x.cuidado,'cuidado');
  const outra=J.vista==='moto'?x.vista:'moto';if(x.vista!=='moto'){const b=cria('button',ficha,J.vista==='moto'?'Ver a peça de perto':'Ver no lugar, na moto');b.type='button';b.onclick=()=>{J.vista=outra;if(outra!=='moto')J.modo[outra]=x.modo||(outra==='bico'?'corte':'inteiro');atualiza(true)}}
  x.li.append(ficha)}
function escolhe(x,rola){J.item=x;if(x){if(x.versao==='mix')J.versao='mix';if(J.vista==='moto'?false:x.vista!==J.vista){J.vista=x.vista;if(x.vista!=='moto')J.modo[x.vista]=x.modo||J.modo[x.vista]}else if(J.vista!=='moto'&&x.modo&&J.modo[J.vista]!=='solto')J.modo[J.vista]=x.modo;
    if(J.vista==='corpo'&&J.modo.corpo==='corte'&&x.lista.some(k=>SEN_LADO.has(k)))J.modo.corpo='inteiro'}
  atualiza(J.vista==='moto');if(x&&rola!==false)requestAnimationFrame(()=>{const cel=getComputedStyle(document.querySelector('.palco')).position==='sticky',pal=document.querySelector('.painel'),topo=cel?document.querySelector('.palco').offsetHeight+8:pal.getBoundingClientRect().top+8,d=x.li.getBoundingClientRect().top-topo;(cel?window:pal).scrollBy({top:d,behavior:parado?'auto':'smooth'})})}

$('i-vistas').onclick=e=>{const b=e.target.closest('button');if(b)mudaVista(b.dataset.v)};
$('i-chave').onclick=mudaChave;$('i-partida').onclick=partida;
$('i-ac').oninput=e=>{J.pedal=e.target.value/100;mostra()};$('i-temp').oninput=e=>{J.temp=+e.target.value;mostra()};$('i-et').oninput=e=>{J.etanol=+e.target.value;mostra()};
$('i-versao').onclick=e=>{const b=e.target.closest('button');if(!b)return;J.versao=b.dataset.ver;if(J.item&&J.item.versao&&J.item.versao!==J.versao)J.item=null;encheFalhas();atualiza(false)};
$('i-nomes').onclick=e=>{J.nomes=!J.nomes;e.target.setAttribute('aria-pressed',J.nomes)};
function encheFalhas(){const s=$('i-falha');s.replaceChildren();for(const f of window.INJ_FALHAS){if(f.mix&&J.versao!=='mix')continue;const o=cria('option',s,f.n);o.value=f.id}if(![...s.options].some(o=>o.value===J.falha))J.falha='';s.value=J.falha}
$('i-falha').onchange=e=>{J.falha=e.target.value;J.pisca=0;if(J.falha==='queda'||J.falha==='12'){if(J.falha==='queda'&&J.chave)J.morto=true;J.liga=false}else if(J.morto){/* só volta ao religar a chave */}mostra()};
{const t=$('i-sintomas');for(const[a,b] of window.INJ_SINTOMAS){const l=cria('div',t);cria('dt',l,a);cria('dd',l,b)}
 const c=$('i-codigos'),lin=(a,tag)=>{const r=c.insertRow();for(const x of a)cria(tag,r,x)};lin(['Piscadas','Onde está a falha','O que acontece'],'th');for(const f of window.INJ_FALHAS)if(f.cod)lin([f.cod,f.n.split(': ')[1],f.e],'td')}
encheFalhas();mostra();

return{J,Q,ITENS,itemDaPeca,alvos,arruma,escolhe,mudaVista,vista:vistaAtual,
  entra(){atualiza(false)},
  passo(dt){anda(dt);leituras(dt)},nomes,
  toca(p){const x=p&&itemDaPeca[p.id];if(x&&!(x.versao&&x.versao!==J.versao)){escolhe(x);return true}if(p&&p.n){$('aviso').textContent=p.n;return true}if(J.item)escolhe(null);return false}}};
