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
const C0=planta([[342,-4,10],[494,-4,10],[494,48,10],[468,61,13],[342,61,10]]),C1=planta([[344,-2,10],[490,-2,10],[490,46,10],[464,59,13],[344,59,10]]),C2=planta([[345,-1,10],[424,-1,10],[424,50,5],[414,58,5],[345,58,10]]),C3=planta([[347,2,12],[404,2,12],[404,46,5],[394,56,5],[347,56,12]]);
/* os cinco parafusos que juntam as duas partes, por fora da parede; e o que prende a caixa no quadro */
const JUNTA=[[504,6],[484,63],[440,67.5],[372,67.5],[352,-9.5]],QUADRO=[300,731,-43];
{const m=cuba([[714,C0],[700,para(C0,.6)],[662,C1],[658,para(C1,3)],[656,C2],[650,para(C2,.5)],[596,C3],[592,para(C3,4)]]);
 m.junta(anel(para(C0,-4),para(C0,1),709,714));
 for(const x of [358,376,394])m.junta(tubo([[x,700,60.2],[x,650,59]],1.6,{lados:8}));for(const x of [424,448])m.junta(tubo([[x,704,60.5],[x,664,59]],1.6,{lados:8}));
 for(const y of [678,694])m.junta(tubo([[347,y,61],[458,y,60.6]],1.4,{lados:8}));
 for(const [x,z] of JUNTA){m.junta(orelha(x,703,714.5,z,4.8));m.junta(caixa([x>500?x-6:x,709,z>60?z-5:z<0?z+4:z],[x>500?12:9,7,z>60?10:z<0?9:9],1))}
 m.junta(torno([496,687,36],uni([1,0,.02]),[[17,-8],[17,6],[21,6],[21,9],[17,9],[17,16]],36));// bocal da mangueira
 poe('q_caixa','preto_fosco',m)}
/* mangueirinha do dreno, com o tampão */
poe('q_dreno','borracha',tubo([[364,594,40],[363,580,42],[360,560,45],[357,540,46]],5,{lados:14}).junta(torno([357,541,46],[-.12,-1,.02],[[6.5,-6],[6.5,6],[4.5,9],[0,9.5]],20)));
poe('q_dreno_presilha','zinco',torno([363.6,583,41.4],[0,1,-.1],[[5.2,-3],[6.6,-3],[6.6,3],[5.2,3]],24));

/* ---------- parte de cima: a moldura onde o filtro assenta e, encostada na parede de trás, a bandeja ---------- */
const S0=planta([[340,-31,10],[400,-31.5,16],[498,-32,14],[498,50,10],[470,64,13],[340,64,10]]),janela=planta([[376,-17,8],[419,-17,2],[462,-17,8],[462,48,8],[419,48,2],[376,48,8]]);
/* a janela tem de casar com o contorno de fora: mesmo número de pontos, começando do mesmo canto */
{const m=anel(S0,janela,715,719);m.junta(anel(S0,para(S0,2.4),719,741)).junta(anel(para(janela,-4),para(janela,-1.5),719,723)).junta(anel(janela,para(janela,2.4),706,715));
 for(const [x,z] of [[347,-25],[490,-25.5],[488,45],[347,57]])m.junta(orelha(x,719,741,z,5));
 for(const [x,z] of JUNTA){m.junta(orelha(x,715,719.5,z,4.8));if(z>0)m.junta(caixa([x>500?x-4:x,717,z>60?z-3:z],[x>500?8:9,4,z>60?6:9],1))}
 const B0=planta([[276,-31,10],[341,-31,8],[341,63,8],[276,63,10]]),B1=planta([[283,-28,10],[340,-28,8],[340,59,8],[283,59,10]]);
 m.junta(cuba([[740,B0],[707,B1],[704,para(B1,4)]])).junta(anel(para(B0,-3),para(B0,1),737.5,740));
 /* nervuras da bandeja e a lingueta que vai ao quadro */
 for(const z of [0,31])m.junta(caixa([310,709,z],[46,3,2],.4));
 m.junta(caixa([300,727.4,-38],[16,3.4,22],1.2)).junta(caixa([300,722,-31],[16,10,4],1));
 poe('q_suporte','preto_fosco',m)}
{const m=new Malha();for(const [x,z] of JUNTA)m.junta(phillips([x,719.5,z],[0,1,0],3.4));poe('q_paraf_caixa','zinco',m)}
/* parafuso no quadro, com a orelha soldada no tubo */
{const [x,y,z]=QUADRO;poe('q_paraf_quadro','zinco',cil([x,y-2,z],[x,y-.6,z],7,24).junta(torno([x,y-.6,z],[0,1,0],[[4.9,-16],[3,-16],[3,0],[5.2,0],[5.2,4.6],[4.4,5.2],[0,5.2]],6)));
 poe('q_orelha_quadro','preto_quadro',caixa([x,y-7,z-11],[18,3,36],1.2).junta(cil([x,y-14,z],[x,y-9,z],5.4,6)))}
/* tela atrás da janela */
{const m=new Malha();for(let i=0;i<9;i++)m.junta(cil([379+i*10,709,-19],[379+i*10,709,47],.7,5));for(let i=0;i<7;i++)m.junta(cil([377,709.6,-13+i*9],[461,709.6,-13+i*9],.7,5));poe('q_tela','aco_escuro',m)}

/* ---------- elemento: quase quadrado (1,17 para 1, foto do 17211-KWG-B00), papel sanfonado com a borracha em volta. A moldura de quatro orelhas é outra peça ---------- */
const E0=planta([[371,-25,8],[419,-25,2],[467,-25,8],[467,57,8],[419,57,2],[371,57,8]]);
{const n=26;poe('q_papel','papel_filtro',grade((s,t)=>{const k=s*n*2,i=Math.floor(k),f=k-i,y=(i%2?1-f:f);return [mix(376,462,s),mix(728,743,Math.min(1,Math.max(0,y*1.12-.06))),mix(-19,51,t)]},n*4,2).junta(grade((s,t)=>[mix(376,462,s),727,mix(-19,51,t)],1,1)),20)}
{const m=anel(para(E0,-.5),para(E0,7.5),723.4,731).junta(anel(para(E0,4),para(E0,7.5),731,743.5));poe('q_vedacao','vedacao_laranja',m)}
poe('q_moldura','preto',anel(para(E0,-1.5),para(E0,7),731.4,735).junta(anel(para(E0,1.5),para(E0,4.2),735,745)));
{const m=new Malha();for(const [x,z] of [[363,-12],[475,-12],[475,40],[363,40]])m.junta(orelha(x,731,735,z,6)).junta(caixa([x+(x<400?5:-5),733,z],[11,4,11],1)).junta(cil([x,719,z],[x,731,z],4,16));poe('q_moldura_orelhas','preto',m)}
{const m=new Malha();for(const [x,z] of [[363,-12],[475,-12],[475,40],[363,40]])m.junta(phillips([x,735,z],[0,1,0],3.6));poe('q_paraf_elemento','zinco',m)}

/* ---------- tampa: a borda acompanha o suporte, com um ombro baixo na frente e à direita e a parte alta atrás ---------- */
const T0=para(S0,-1.5),T1=para(S0,3),T2=para(S0,7),A0=planta([[350,-24,12],[400,-26,14],[474,-22,15],[482,12,14],[450,44,26],[350,46,12]]),A1=planta([[356,-20,12],[400,-22,14],[462,-18,13],[468,10,11],[442,36,20],[356,40,12]]),A2=planta([[362,-14,12],[400,-17,14],[452,-13,9],[456,8,9],[434,29,16],[362,33,12]]);
{const fora=[[741.5,T0],[745,T0],[746.5,para(S0,.5)],[755,T1],[759,para(S0,4.5)],[761,T2],[763,para(S0,9.5)],[766,A0],[776,A1],[780,para(A1,3)],[782,A2]],m=pele(fora,{fim:true,vira:true}).junta(pele(fora.map(([y,P])=>[y-2.4,para(P,2.4)]),{fim:true})).junta(pele([[741.5,T0],[739.1,para(T0,2.4)]]));
 for(const [x,z] of [[345,-26],[494,-26.5],[492,46],[345,59]])m.junta(orelha(x,741.5,747,z,6.5));poe('q_tampa','preto',m)}
{const m=new Malha();for(const [x,z] of [[345,-26],[494,-26.5],[492,46],[345,59]])m.junta(phillips([x,747,z],[0,1,0],4));poe('q_paraf_tampa','zinco',m)}

/* ---------- entrada dupla: dois tubos com nervuras, saindo da parte alta para trás ---------- */
{const m=new Malha();for(const z of [-7,25]){const l=[[374,763,z],[352,764,z],[328,768,z],[302,774,z],[278,777,z]];m.junta(tubo(l,s=>s>.93?mix(13,16,(s-.93)/.07):13,{lados:28,passo:5,fecha:true})).junta(tubo(l,s=>s>.93?mix(10.8,14.6,(s-.93)/.07):10.8,{lados:28,passo:5,fecha:true}));
   for(const [x,y,a] of [[336,766.5,.2],[314,771.3,.24],[294,775.2,.14]])m.junta(torno([x,y,z],uni([1,-a,0]),[[12.8,-1.6],[15,-1.6],[15,1.6],[12.8,1.6]],28))}
 for(const [x,y] of [[336,766.5],[314,771.3],[294,775.2]])m.junta(caixa([x,y+11,9],[3,3,24],.6)).junta(caixa([x,y-11,9],[3,3,24],.6));
 m.junta(caixa([352,764,9],[5,28,60],3));poe('q_entrada','preto_fosco',m)}

/* ---------- mangueira até o corpo do acelerador, com o ressonador e as abraçadeiras ---------- */
const H=[[501,687,36],[516,687,36.5],[534,686,36],[556,680,31],[578,663,20],[597,640,8],[612,619,0],[626,616.5,-1]];
{const n=17;poe('q_mangueira','borracha',tubo(H,s=>s<.05||s>.93?20.5:19+(((s-.05)/.88*n)%1<.42?1.9:0),{lados:32,passo:1.7,fecha:true}).junta(tubo(H,17,{lados:24,passo:8,fecha:true})).junta(cil([529,692,36],[529,712,36],8,20)),50)}
poe('q_ressonador','preto_fosco',caixa([532,723,41],[28,25,28],6).junta(cil([530,705,39],[530,713,39],10.5,20)));
{const m=new Malha(),d=i=>uni(sub(H[i+1],H[i])),arco=(o,e)=>torno(o,e,[[20.6,-4],[22.3,-4],[22.3,4],[20.6,4],[20.6,-4]],40);m.junta(arco(soma(H.at(-1),d(6),-6),d(6)));/* só esta: na caixa, a mangueira entra no bocal e não leva abraçadeira (p. 2-9) */
 for(const [o] of [[soma(H.at(-1),d(6),-6)]])m.junta(cil([o[0],o[1]-24.5,o[2]-7],[o[0],o[1]-24.5,o[2]+9],2.4,12)).junta(caixa([o[0],o[1]-23.5,o[2]-4],[7,6,1.6],.4)).junta(caixa([o[0],o[1]-23.5,o[2]+3],[7,6,1.6],.4));poe('q_abracadeiras','zinco',m)}

/* ---------- combustível: filtro de fora do tanque e as mangueiras, pelo caminho do suplemento de 2018 (p. 22-13 a 22-17) ---------- */
const mang=(l,r=4.6)=>tubo(l,r,{lados:14,passo:5,fecha:true}),anelM=(l,i,r=4.6)=>{/* braçadeira de mola perto da ponta i */const a=l[i],b=l[i?i-1:1],d=uni(sub(b,a));return torno(soma(a,d,9),d,[[r+.1,-3],[r+1.5,-3],[r+1.5,3],[r+.1,3],[r+.1,-3]],20).junta(caixa(soma(soma(a,d,9),[0,1,0],r+2.6),[4,3.4,5],.6))};
const FB=[518,602,-84],FT=[533.6,661,-84],fe=uni(sub(FT,FB)),COT=[517,580,-80];/* eixo do filtro, encostado no tubo do quadro */
{const L=Math.hypot(...sub(FT,FB));poe('q_filtro_comb','aco',torno(FB,fe,[[0,-1],[9,-1],[16,2],[17,5],[17,L-5],[16,L-2],[9,L+1],[5.2,L+2],[5.2,L+13],[4.2,L+15],[0,L+15]],36).junta(torno(FB,[-fe[0],-fe[1],-fe[2]],[[0,0],[5.2,0],[5.2,12],[0,12]],24)));
 const c=soma(FB,fe,L*.52);poe('q_filtro_comb_suporte','borracha',torno(c,fe,[[17,-11],[19.4,-11],[19.4,11],[17,11]],36).junta(caixa(soma(c,[14,0,8]),[14,14,10],2)));
 poe('q_filtro_comb_ponta','preto',caixa(soma(FB,fe,-15),[15,13,15],2.5).junta(cil(soma(FB,fe,-15),[527,582,-72],5,16)))}
const ALI1=[[614,789,34],[592,785,37],[580,782,38],[571,774,33],[569,763,14],[570,752,-10],[569,742,-27],[562,727,-37],[556,712,-41],[549,697,-47],[546,686,-57],[542,681,-70],[539,679,-79],soma(FT,fe,12),soma(FT,fe,3)],ALI2=[[524,583,-74],[536,581,-64],[556,584,-59],[580,597,-58],[602,622,-58],[622,645,-60],[642,660,-70],[659,671,-78],[674,671.5,-78],[675.4,670.8,-66]],
 RET=[[638,798,-18],[633,796,-36],[628,794,-47],[616,786,-46],[602,772,-38],[591,755,-35],[590,742,-36],[597,727,-37],[602,710,-38],[598,692,-42],[592,662,-50],[576,622,-52],[552,598,-56],[534,591,-66],[524,589,-74]];
const canto=(a,b)=>torno(a,uni(sub(b,a)),[[0,-3],[6.4,-3],[7.4,-1],[7.4,14],[6,16],[0,16]],20);
poe('q_alimentacao_1','borracha',mang(ALI1));poe('q_alimentacao_2','borracha',mang(ALI2).junta(canto(ALI2.at(-1),ALI2.at(-2))));poe('q_retorno','borracha',mang(RET,4.8));
const DRE=[[855,755,-88],[832,755,-88],[815,755,-90],[790,753,-96],[740,750,-101],[700,747,-101],[650,742,-102],[618,728,-104],[602,702,-103],[600,675,-101],[600,640,-101],[595,610,-100],[588,585,-101],[578,548,-107],[565,510,-111],[558,460,-112],[560,420,-108],[564,380,-101],[567,350,-99],[567,338,-98]],
 RESP=[[855,755,88],[832,755,88],[816,752,84],[808,745,68],[808,737,45],[814,733,15],[824,726,-20],[832,718,-48],[828,706,-70],[808,692,-88],[775,670,-101],[735,640,-103],[700,613,-101],[668,590,-101],[636,568,-104],[606,548,-108],[586,515,-111],[570,460,-112],[571,420,-108],[575,380,-105],[577,355,-102],[577,342,-101]];
poe('q_dreno_tanque','borracha',mang(DRE,4.2));poe('q_respiro_tanque','borracha',mang(RESP,4.2));
const CAR=[[616,488,30],[616,520,32],[610,556,42],[580,580,50],[530,584,52],[470,592,52],[430,606,50],[406,622,42],[396,626,38]];poe('q_respiro_carcaca','borracha',mang(CAR,6.2));
{const m=new Malha();for(const [l,r] of [[ALI1,4.6],[ALI2,4.6],[RET,4.2],[DRE,4.2],[RESP,4.2],[CAR,6.2]]){if(l===ALI1)m.junta(anelM(l,l.length-1,r));else if(l===CAR)m.junta(anelM(l,0,r)).junta(anelM(l,l.length-1,r));else if(l===DRE||l===RESP)m.junta(anelM(l,0,r))}poe('q_presilhas_comb','zinco',m)}

/* ---------- grava ---------- */
/* o que fica embaixo da tampa recebe a luz como se ela estivesse fora: é assim que a pessoa vê, depois de tirar a tampa */
const DENTRO=/q_(papel|moldura|vedacao|suporte|tela|paraf_elemento|paraf_caixa)/,LT=(await ocluir(pecas,/^nunca$/)).ao,LD=(await ocluir(pecas,/q_(tampa|entrada|paraf_tampa)$/)).ao,ao=pecas.map((p,j)=>DENTRO.test(p.id)?LD[j].map(x=>Math.round(x*.8+50)):LT[j]),blocos=[];let onde=0,tri=0;
const guarda=(lista,n,Tipo)=>{const q=lista.length/n,o=new Tipo(lista.length);for(let k=0;k<n;k++){let a=0;for(let i=0;i<q;i++){const x=lista[i*n+k];o[k*q+i]=x-a;a=x}}const b=new Uint8Array(o.buffer),L=o.BYTES_PER_ELEMENT,r=Buffer.alloc(b.length);for(let i=0;i<o.length;i++)for(let k=0;k<L;k++)r[k*o.length+i]=b[i*L+k];blocos.push(r);const e=onde;onde+=r.length;return e};
const saida=pecas.map((p,j)=>{tri+=p.idx.length/3;const n=p.pos.length/3,w=n<65536?2:4;return {id:p.id,mat:p.mat,n,t:p.idx.length,w,p:guarda(p.pos.map((x,i)=>Math.round((x-(i%3===0?660:i%3===1?560:0))*20)),3,Int16Array),q:guarda(p.nor.map(x=>Math.round(x*127)),3,Int8Array),a:guarda(ao[j],1,Uint8Array),i:guarda(p.idx,1,w===2?Uint16Array:Uint32Array)}});
writeFileSync('completa/bros160-2015/filtro.js','window.COMPLETA_FILTRO='+JSON.stringify({pecas:saida,bin:deflateRawSync(Buffer.concat(blocos),{level:9}).toString('base64')})+';\n');
console.log(pecas.length,'peças',tri,'triângulos',Math.round(onde/1024),'kB');
