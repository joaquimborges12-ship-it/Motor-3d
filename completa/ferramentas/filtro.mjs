// Desenha a caixa do filtro de ar da Bros 160 e grava completa/bros160-2015/filtro.js, no formato das Carenagens.
// Uso, na pasta do site: node completa/ferramentas/filtro.mjs     Precisa de `npm ci` em carenagens/gerador.
// Forma conforme o manual de serviço de 2025 (p. 2-8 e 2-9) e fotos das peças soltas; o tamanho é o do espaço livre entre os tubos do quadro. X para a frente, Y para cima, Z para a direita, em mm.
import {writeFileSync} from 'node:fs';import {deflateRawSync} from 'node:zlib';
import {Malha,grade,tubo,torno,caixa,cil,contorno,acabamento,soma,sub,uni,dentro,mix} from '../../carenagens/gerador/geo.mjs';
import {ocluir} from '../../carenagens/gerador/sombra.mjs';
const pecas=[],poe=(id,mat,m,a=34)=>pecas.push({id,mat,...acabamento(m,a)}),N=96;
/* contorno visto de cima com cantos redondos: cantos [x,z,raio], sempre N pontos, repartidos por lado para uma seção casar com a outra */
function planta(cantos){const n=cantos.length,q=N/n,o=[];for(let i=0;i<n;i++){const A=cantos[(i-1+n)%n],B=cantos[i],C=cantos[(i+1)%n],u=uni([A[0]-B[0],A[1]-B[1],0]),v=uni([C[0]-B[0],C[1]-B[1],0]),r=B[2]??8,L=Math.hypot(C[0]-B[0],C[1]-B[1])-r-(C[2]??8);
    const p0=[B[0]+u[0]*r,B[1]+u[1]*r],p1=[B[0]+v[0]*r,B[1]+v[1]*r],k=8;for(let j=0;j<k;j++){const t=j/(k-1);o.push([(1-t)**2*p0[0]+2*t*(1-t)*B[0]+t*t*p1[0],(1-t)**2*p0[1]+2*t*(1-t)*B[1]+t*t*p1[1]])}
    for(let j=1;j<=q-k;j++){const t=j/(q-k+1);o.push([p1[0]+v[0]*L*t,p1[1]+v[1]*L*t])}}return o}
const meio=P=>[0,1].map(e=>P.reduce((s,p)=>s+p[e],0)/P.length);
/* pele: seções [altura, contorno] ligadas; tampa fecha a última (e a primeira) */
function pele(S,{fim=false,ini=false,vira=false}={}){const m=new Malha();for(const [y,P] of S)for(const p of P)m.ponto([p[0],y,p[1]]);
  const f=(a,b,c)=>m.t.push(vira?[a,c,b]:[a,b,c]);for(let s=0;s<S.length-1;s++)for(let i=0;i<N;i++){const j=(i+1)%N,a=s*N;f(a+i,a+j,a+N+j);f(a+i,a+N+j,a+N+i)}
  for(const [s,q] of [[0,ini],[S.length-1,fim]])if(q){const c=meio(S[s][1]),o=m.ponto([c[0],S[s][0],c[1]]);for(let i=0;i<N;i++)f(s*N+i,s*N+(i+1)%N,o)}return m}
const para=(P,d)=>{const n=P.length;return P.map((p,i)=>{const a=P[(i-2+n)%n],b=P[(i+2)%n],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,s=planta.s;return [p[0]-s*(b[1]-a[1])/L*d,p[1]+s*(b[0]-a[0])/L*d]})};planta.s=1;
/* parede com espessura: por fora, por dentro e a borda de cima */
function cuba(S,e=2.4){const D=S.map(([y,P],i)=>[i===S.length-1?y+e:y,para(P,e)]);return pele(S,{fim:true}).junta(pele(D,{fim:true,vira:true})).junta(pele([S[0],D[0]],{vira:true}))}
/* aba com furo no meio: anel plano grosso entre dois contornos */
const anel=(P,Q,y0,y1)=>pele([[y0,Q],[y0,P],[y1,P],[y1,Q],[y0,Q]]);
{const P=planta([[0,0,2],[10,0,2],[10,10,2],[0,10,2]]);if(!dentro(para(P,1)[20],P))planta.s=-1}
const phillips=(o,d,r=5)=>torno(o,d,[[r*.5,-12],[r*.5,0],[r*1.3,0],[r*1.3,1.1],[r,1.5],[r*.92,3.2],[r*.6,4.1],[r*.3,4.2],[r*.22,2.4],[0,2.2]],24);
const orelha=(x,y0,y1,z,r=7)=>cil([x,y0,z],[x,y1,z],r,20);

/* ---------- caixa de baixo: rasa na frente, por cima do amortecedor, e funda atrás, do lado direito ---------- */
const C0=planta([[290,-4,10],[494,-4,10],[494,50,16],[440,62,30],[290,62,10]]),C1=planta([[292,-2,10],[490,-2,10],[490,48,16],[438,60,30],[292,60,10]]),C2=planta([[293,-1,10],[380,-1,10],[380,50,12],[368,59,12],[293,59,10]]),C3=planta([[296,2,12],[374,2,12],[374,44,12],[362,56,12],[296,56,12]]);
{const m=cuba([[714,C0],[700,para(C0,.6)],[662,C1],[658,para(C1,3)],[656,C2],[650,para(C2,.5)],[596,C3],[592,para(C3,4)]]);
 m.junta(anel(para(C0,-4),para(C0,1),709,714));
 for(const x of [312,336,360])m.junta(tubo([[x,700,61.2],[x,650,60]],1.6,{lados:8}));for(const x of [400,430])m.junta(tubo([[x,704,61.5],[x,662,60]],1.6,{lados:8}));
 for(const y of [678,694])m.junta(tubo([[296,y,62],[425,y,61.6]],1.4,{lados:8}));
 m.junta(torno([378,611,52],uni([1,-.04,.0]),[[17,-8],[17,6],[21,6],[21,9],[17,9],[17,16]],36));// bocal da mangueira
 poe('q_caixa','preto_fosco',m)}
/* mangueirinha do dreno, com o tampão */
poe('q_dreno','borracha',tubo([[322,594,40],[322,580,42],[319,560,45],[316,540,46]],5,{lados:14}).junta(torno([316,541,46],[-.12,-1,.02],[[6.5,-6],[6.5,6],[4.5,9],[0,9.5]],20)));
poe('q_dreno_presilha','zinco',torno([322,583,41.4],[0,1,-.1],[[5.2,-3],[6.6,-3],[6.6,3],[5.2,3]],24));

/* ---------- suporte: a parte de cima da caixa, com a moldura onde o filtro assenta e a bandeja atrás ---------- */
const S0=planta([[287,-33,12],[330,-37,16],[498,-40,14],[498,46,18],[440,64,34],[287,64,12]]),janela=planta([[324,-8,8],[380,-8,2],[440,-8,8],[440,40,8],[380,40,2],[324,40,8]]);
/* a janela tem de casar com o contorno de fora: mesmo número de pontos, começando do mesmo canto */
{const m=anel(S0,janela,715,719);m.junta(anel(S0,para(S0,2.4),719,741)).junta(anel(para(janela,-7),para(janela,-4),719,724)).junta(anel(janela,para(janela,2.4),706,715));
 for(const [x,z] of [[312,-30],[492,-34],[492,40],[312,60]])m.junta(orelha(x>400?x-4:x-4,719,741,z*.96,5));
 /* bandeja de trás, por cima da travessa do quadro */
 const B0=planta([[130,-62,14],[266,-62,8],[266,62,8],[130,62,14]]),B1=planta([[136,-58,14],[262,-58,8],[262,58,8],[136,58,14]]);m.junta(cuba([[806,B0],[779,B1],[776,para(B1,4)]]));m.junta(anel(para(B0,-3.5),para(B0,1),803,806));m.junta(cuba([[804,planta([[200,-54,4],[204,-54,4],[204,54,4],[200,54,4]])],[777,planta([[200,-54,4],[204,-54,4],[204,54,4],[200,54,4]])]],.3));
 /* a parede que liga a bandeja à caixa */
 for(const z of [-28,56])m.junta(caixa([276,756,z],[24,40,4],1));m.junta(grade((s,t)=>[mix(264,290,s),mix(784,738,s),mix(-30,58,t)],6,8)).junta(grade((s,t)=>[mix(264,290,s),mix(781,735,s),mix(-30,58,t)],6,8));
 poe('q_suporte','preto_fosco',m)}
/* tela atrás da janela */
{const m=new Malha();for(let i=1;i<13;i++)m.junta(cil([318+i*10,709,-7],[318+i*10,709,39],.7,5));for(let i=1;i<6;i++)m.junta(cil([325,709.6,-11+i*9],[439,709.6,-11+i*9],.7,5));poe('q_tela','aco_escuro',m)}

/* ---------- elemento: papel sanfonado, moldura e a borracha em volta ---------- */
const E0=planta([[314,-16,8],[380,-16,2],[450,-16,8],[450,48,8],[380,48,2],[314,48,8]]);
{const n=34;poe('q_papel','papel_filtro',grade((s,t)=>{const k=s*n*2,i=Math.floor(k),f=k-i,y=(i%2?1-f:f);return [mix(320,444,s),mix(728,745,Math.min(1,Math.max(0,y*1.12-.06))),mix(-10,42,t)]},n*4,2).junta(grade((s,t)=>[mix(320,444,s),727,mix(-10,42,t)],1,1)),20)}
poe('q_moldura','preto',anel(E0,para(E0,8.5),729,738).junta(anel(para(E0,4),para(E0,8.5),738,747)));
{const m=anel(para(E0,-1),para(E0,8),724.4,729);poe('q_vedacao','vedacao_laranja',m)}
{const m=new Malha();for(const [x,z] of [[299,-10],[465,-10],[465,42],[299,42]])m.junta(orelha(x,729,733,z,6)).junta(caixa([x+(x<380?5:-5),731,z],[10,4,11],1));m.junta(new Malha());poe('q_moldura_orelhas','preto',m)}
{const m=new Malha();for(const [x,z] of [[299,-10],[465,-10],[465,42],[299,42]])m.junta(phillips([x,733,z],[0,1,0],3.6));poe('q_paraf_elemento','zinco',m)}

/* ---------- tampa: a borda acompanha o suporte, com um ombro baixo na frente e à direita e a parte alta atrás ---------- */
const T0=para(S0,-1.5),T1=para(S0,3),T2=para(S0,7),A0=planta([[300,-26,12],[360,-29,14],[466,-24,20],[478,10,16],[430,38,30],[300,42,12]]),A1=planta([[306,-22,12],[360,-25,14],[454,-20,20],[464,8,16],[424,32,30],[306,37,12]]),A2=planta([[312,-16,12],[360,-19,14],[444,-15,18],[452,6,14],[418,26,26],[312,31,12]]);
{const fora=[[741.5,T0],[745,T0],[746.5,para(S0,.5)],[755,T1],[759,para(S0,4.5)],[761,T2],[763,para(S0,11)],[768,A0],[796,A1],[803,para(A1,2)],[806,A2]],m=pele(fora,{fim:true,vira:true}).junta(pele(fora.map(([y,P])=>[y-2.4,para(P,2.4)]),{fim:true})).junta(pele([[741.5,T0],[739.1,para(T0,2.4)]]));
 for(const [x,z] of [[284,-28],[495,-36],[493,44],[284,60]])m.junta(orelha(x,741.5,747,z,6.5));poe('q_tampa','preto',m)}
{const m=new Malha();for(const [x,z] of [[284,-28],[495,-36],[493,44],[284,60]])m.junta(phillips([x,747,z],[0,1,0],4));poe('q_paraf_tampa','zinco',m)}

/* ---------- entrada dupla: dois tubos com nervuras, saindo da parte alta para trás ---------- */
{const m=new Malha();for(const z of [-9,23]){const l=[[322,783,z],[300,788,z],[276,800,z],[250,810,z],[226,813,z]];m.junta(tubo(l,s=>s>.93?mix(15,18.5,(s-.93)/.07):15,{lados:28,passo:5,fecha:true})).junta(tubo(l,s=>s>.93?mix(12.6,17,(s-.93)/.07):12.6,{lados:28,passo:5,fecha:true}));
   for(const [x,y,a] of [[284,796,.48],[262,805.6,.38],[242,811.4,.2]])m.junta(torno([x,y,z],uni([1,-a,0]),[[14.8,-1.6],[17,-1.6],[17,1.6],[14.8,1.6]],28))}
 for(const [x,y] of [[284,796],[262,805.6],[242,811.4]])m.junta(caixa([x,y+13,7],[3,3,24],.6)).junta(caixa([x,y-13,7],[3,3,24],.6));
 m.junta(caixa([304,787,7],[5,32,64],3));poe('q_entrada','preto_fosco',m)}

/* ---------- mangueira até o corpo do acelerador, com o ressonador e as abraçadeiras ---------- */
const H=[[386,610.5,52],[410,607,55],[440,603,56],[472,600,57],[505,599,53],[535,600,38],[562,604,18],[588,610,5],[612,615,-1],[626,616.5,-1]];
{const n=26;poe('q_mangueira','borracha',tubo(H,s=>s<.05||s>.93?20.5:19+(((s-.05)/.88*n)%1<.42?1.9:0),{lados:32,passo:1.7,fecha:true}).junta(tubo(H,17,{lados:24,passo:8,fecha:true})).junta(cil([432,618,54],[432,630,53],9,20)),50)}
poe('q_ressonador','preto_fosco',caixa([432,641,51],[42,20,28],5).junta(cil([432,628,53],[432,633,52.5],11,20)));
{const m=new Malha(),d=i=>uni(sub(H[i+1],H[i])),arco=(o,e)=>torno(o,e,[[20.6,-4],[22.3,-4],[22.3,4],[20.6,4],[20.6,-4]],40);m.junta(arco(soma(H[0],d(0),5),d(0))).junta(arco(soma(H[9],d(8),-6),d(8)));
 for(const [o,s] of [[soma(H[0],d(0),5),1],[soma(H[9],d(8),-6),1]])m.junta(cil([o[0],o[1]-24.5,o[2]-7],[o[0],o[1]-24.5,o[2]+9],2.4,12)).junta(caixa([o[0],o[1]-23.5,o[2]-4],[7,6,1.6],.4)).junta(caixa([o[0],o[1]-23.5,o[2]+3],[7,6,1.6],.4));poe('q_abracadeiras','zinco',m)}

/* ---------- grava ---------- */
/* o que fica embaixo da tampa recebe a luz como se ela estivesse fora: é assim que a pessoa vê, depois de tirar a tampa */
const DENTRO=/q_(papel|moldura|vedacao|suporte|tela|paraf_elemento)/,LT=(await ocluir(pecas,/^nunca$/)).ao,LD=(await ocluir(pecas,/q_(tampa|entrada|paraf_tampa)$/)).ao,ao=pecas.map((p,j)=>DENTRO.test(p.id)?LD[j].map(x=>Math.round(x*.8+50)):LT[j]),blocos=[];let onde=0,tri=0;
const guarda=(lista,n,Tipo)=>{const q=lista.length/n,o=new Tipo(lista.length);for(let k=0;k<n;k++){let a=0;for(let i=0;i<q;i++){const x=lista[i*n+k];o[k*q+i]=x-a;a=x}}const b=new Uint8Array(o.buffer),L=o.BYTES_PER_ELEMENT,r=Buffer.alloc(b.length);for(let i=0;i<o.length;i++)for(let k=0;k<L;k++)r[k*o.length+i]=b[i*L+k];blocos.push(r);const e=onde;onde+=r.length;return e};
const saida=pecas.map((p,j)=>{tri+=p.idx.length/3;const n=p.pos.length/3,w=n<65536?2:4;return {id:p.id,mat:p.mat,n,t:p.idx.length,w,p:guarda(p.pos.map((x,i)=>Math.round((x-(i%3===0?660:i%3===1?560:0))*20)),3,Int16Array),q:guarda(p.nor.map(x=>Math.round(x*127)),3,Int8Array),a:guarda(ao[j],1,Uint8Array),i:guarda(p.idx,1,w===2?Uint16Array:Uint32Array)}});
writeFileSync('completa/bros160-2015/filtro.js','window.COMPLETA_FILTRO='+JSON.stringify({pecas:saida,bin:deflateRawSync(Buffer.concat(blocos),{level:9}).toString('base64')})+';\n');
console.log(pecas.length,'peças',tri,'triângulos',Math.round(onde/1024),'kB');
