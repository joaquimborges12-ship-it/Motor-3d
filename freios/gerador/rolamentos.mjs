// Rolamentos das rodas: cada um é uma peça, no tamanho certo pelo número dele, com o lado vedado para fora e as esferas à vista do outro lado (manual da 125, 13-6, e da 150, 13-9).
import {Malha,torno} from '../../carenagens/gerador/geo.mjs';
import {TAU,Zd,J} from './comum.mjs';
import {giro} from './tambor.mjs';
/* número: raio do furo, raio de fora, largura, esferas */
export const TAM={6201:[6,16,10,7],6202:[7.5,17.5,11,8],6203:[8.5,20,12,8],6204:[10,23.5,14,8],6004:[10,21,12,9],6301:[6,18.5,12,7],6302:[7.5,21,13,8],6303:[8.5,23.5,14,8],6003:[8.5,17.5,10,10]};
/* n: número; z0: face de fora (a do lado vedado); fora: +1 se ela olha para a direita da moto */
export function rolamento(add,id,o,n,z0,fora,idTampa='rolamento_tampa_'+id){const [ri,ra,w,k]=TAM[n],H=ra-ri,rb=H*.295,rm=(ri+ra)/2,a=ri+H*.31,b=ra-H*.25,zm=z0-fora*w/2,c=[o[0],o[1],zm],h=w/2,s=.7,
  arco=(r0,q)=>Array.from({length:9},(_,i)=>{const t=(i/8-.5)*2*Math.asin(Math.min(1,.62)),R=rb*1.03;return [rm+q*Math.cos(t)*R,Math.sin(t)*R]}),
  de=arco(0,1).filter(p=>p[0]>b-.01),dn=arco(0,-1).filter(p=>p[0]<a+.01);
  const fora_=[[b,-h+.5],...(de.length?[[b,de[0][1]],...de,[b,de[de.length-1][1]]]:[]),[b,h-.5],[b+.5,h],[ra-s,h],[ra,h-s],[ra,-h+s],[ra-s,-h],[b+.5,-h]],
   dentro=[[a,-h+.5],[a-.5,-h],[ri+s,-h],[ri,-h+s],[ri,h-s],[ri+s,h],[a-.5,h],[a,h-.5],...(dn.length?[[a,dn[dn.length-1][1]],...[...dn].reverse(),[a,dn[0][1]]]:[])];
  const m=J(giro(c,fora_,64),giro(c,dentro,56));
  for(let i=0;i<k;i++){const g=i/k*TAU+.2,p=[c[0]+rm*Math.cos(g),c[1]+rm*Math.sin(g),zm];m.junta(torno(p,Zd,Array.from({length:9},(_,j)=>{const t=(j/8-.5)*Math.PI;return [Math.max(0,rb*Math.cos(t)),rb*Math.sin(t)]}),14))}
  /* gaiola: duas fitas onduladas que abraçam as esferas */
  const N=k*10,f=new Malha();for(const q of [-1,1]){const base=f.v.length;for(let i=0;i<N;i++){const g=i/N*TAU,t=((g-.2)/TAU*k%1+1.5)%1-.5,d=t*TAU/k*rm,z=q*Math.max(.35,Math.abs(d)<rb*1.06?Math.sqrt((rb*1.06)**2-d*d)*.98:0);for(const [r,e] of [[rm-H*.075,0],[rm+H*.075,0],[rm+H*.075,.55],[rm-H*.075,.55]])f.ponto([c[0]+r*Math.cos(g),c[1]+r*Math.sin(g),zm+z+q*e])}
    for(let i=0;i<N;i++){const A=base+i*4,B=base+(i+1)%N*4;for(let e=0;e<4;e++){const e2=(e+1)%4,t=[[A+e,A+e2,B+e2],[A+e,B+e2,B+e]];for(const [x,y,w2] of t)f.t.push(q>0?[x,w2,y]:[x,y,w2])}}}
  m.junta(f);add('rolamento_'+id,'metal',m,34);
  /* vedador de borracha, com o friso */
  const e=h-.4,p=[[a+.15,e-1.5],[b-.05,e-1.5],[b+.15,e-.5],[b-.5,e],[b-1.4,e],[b-1.8,e-.45],[a+1.6,e-.45],[a+1.2,e],[a+.4,e],[a+.15,e-.4]];
  add(idTampa,'preto_fosco',giro(c,p.map(([r,z])=>[r,z*fora]),60),34)}
/* troca a ficha "rolamento" por uma ficha para cada um. l: [[id curto, nome, malhas, {ficha}], …] */
export function separa(parte,l){const i=parte.pecas.findIndex(x=>x.id==='rolamento');if(i<0)throw new Error('sem rolamento em '+parte.id);const v=parte.pecas[i],novas=l.map(([k,nome,malhas,o],j)=>{const x={...v,id:'rolamento_'+k,nome,malhas:malhas.map(m=>'r_'+m),qtd:1,ordem:+(v.ordem+j*.1).toFixed(1),...o};if(Array.isArray(o.sai));else x.sai=Array.isArray(v.sai)?v.sai:Object.fromEntries(x.malhas.map(m=>[m,v.sai[m]]));for(const q in x)if(x[q]===undefined)delete x[q];return x});parte.pecas.splice(i,1,...novas)}
/* o que se sabe de cada um: DADOS[moto][roda][peça]={dado, codigo, fonte…}. Sem dado, fica o que a ficha do conjunto dizia */
export const DADOS={};
const FOLGA='Com a roda no ar, force para os lados. Se tiver folga, troque ',VED=' O lado com borracha fica para fora.';
/* separa as fichas das quatro rodas possíveis; tipo: 'bros', 'pop', 'titan' (dois no cubo e um no suporte da coroa) ou 'c125' (dois na direita e um na esquerda) */
export function separaRodas(id,partes,tipo){const z=k=>[0,0,k];for(const q of partes){const m=/^roda_(dianteira|traseira)/.exec(q.id);if(!m)continue;const eh=m[1]==='dianteira',s=eh?'diant':'tras',X=DADOS[id]?.[m[1]]||{},
  M=k=>tipo==='bros'?['rolamento_'+s+'_'+k,eh?'rolamento_tampa_'+k:'rolamento_tras_tampa_'+k]:['rolamento_'+s+'_'+k,'rolamento_tampa_'+s+'_'+k],f=(k,nome,sai,texto,o)=>[k,nome,M(k),{sai:z(sai),texto,medida:undefined,dado:undefined,...o,...X[k],codigo:undefined}]/* Joaquim, 29/12/2026: na ficha do rolamento basta a medida (6302), sem código */,V=tipo==='bros'?'':VED,dois=FOLGA+'o par, nunca um só.',cubo=FOLGA+'os dois do cubo juntos, nunca um só.',tres=FOLGA+'os três juntos, nunca um só.';
  separa(q,eh?[f('d','Rolamento dianteiro direito',tipo==='pop'?100:125,'No lado direito do cubo da roda.'+V+' '+dois),f('e','Rolamento dianteiro esquerdo',-125,'No lado esquerdo do cubo da roda.'+V+' '+dois)]:
   tipo==='bros'?[f('d','Rolamento traseiro direito',130,'No lado direito do cubo. '+dois),f('e','Rolamento traseiro esquerdo',-85,'No lado esquerdo do cubo. '+dois)]:
   tipo==='titan'?[f('d','Rolamento traseiro direito',165,'No lado direito do cubo, perto do '+(id==='cg160-titan-2025'?'disco':'tambor')+' de freio. '+cubo),f('d2','Rolamento traseiro esquerdo',-150,'No lado esquerdo do cubo, atrás dos coxins da coroa. '+cubo),f('e','Rolamento do suporte da coroa',-250,'Dentro do suporte da coroa. Não fica no cubo da roda. Com a coroa fora, gire a pista de dentro com o dedo: tem de girar macio e sem barulho. Se prender ou tiver folga, troque.')]:
   [f('d','Rolamento traseiro direito de fora',185,'No lado direito do cubo, perto do tambor de freio.'+V+' '+tres),f('d2','Rolamento traseiro direito de dentro',120,'No lado direito, encostado no de fora. '+tres),f('e','Rolamento traseiro esquerdo',tipo==='pop'?-110:-180,'No lado esquerdo do cubo, junto da coroa.'+V+' '+tres)])}}
const M125='Manual de serviços Honda CG 125 Titan 2000 a 2004, página ',r=(n,fonte)=>({dado:String(n),medida:`${n}, ${TAM[n][0]*2} x ${TAM[n][1]*2} x ${TAM[n][2]} mm (furo, fora, largura)`,...(fonte?{fonte}:{}),limite:'Qualquer folga'});
DADOS['cg125-titan-2000']=DADOS['cg125-titan-2000-ks']={dianteira:{d:r(6301,M125+'12-13'),e:r(6301,M125+'12-13')},traseira:{d:r(6302,M125+'13-5 e 13-6'),d2:r(6302,M125+'13-5 e 13-6'),e:r(6302,M125+'13-5 e 13-6')}};
DADOS['cg125-titan-2000'].traseira.d2.texto='No lado direito, encostado no de fora. O lado com borracha fica para dentro. '+FOLGA+'os três juntos, nunca um só.';
/* códigos: lista do mecânico, rolamentos-das-rodas.md. Só com os anos confirmados; sem avulso confirmado fica o do kit */
const c=(n,codigo,fonte)=>({...r(n,fonte),codigo}),KF='H0618-KGA-900 (kit)',KT='H0619-KRM-900 (kit)',K53='91053-KSS-902',K55='91055-KVS-F02',K14='91014-KPS-732',K24='91052-K24-901';
{const S='Manual de serviços Honda CG 125 Fan 2009 a 2011, página ',d={...DADOS['cg125-titan-2000-ks'].traseira.d2};const F={dianteira:{d:r(6301,S+'12-14'),e:r(6301,S+'12-14')},traseira:{d:r(6302,S+'13-9 e 13-10'),d2:r(6302,S+'13-9 e 13-10'),e:r(6302,S+'13-9 e 13-10')}};F.traseira.d2.texto=DADOS['cg125-titan-2000'].traseira.d2.texto;DADOS['cg125-fan-2009']=F;DADOS['cg125-fan-2008']=JSON.parse(JSON.stringify(DADOS['cg125-titan-2000-ks']));DADOS['cg125-fan-2008'].traseira.d2.texto=F.traseira.d2.texto}
{const a='96140-63020-10';for(const i of ['cg125-titan-2000','cg125-titan-2000-ks']){const X=DADOS[i];X.dianteira.d.codigo=X.dianteira.e.codigo=KF;X.traseira.d.codigo=X.traseira.d2.codigo=a;X.traseira.e.codigo=undefined}DADOS['cg125-titan-2000-ks'].traseira.d2.texto=DADOS['cg125-titan-2000'].traseira.d2.texto}
for(const [i,p,q] of [['pop100-2007',undefined,K53+' (2009 a 2012)'],['pop100-2013',undefined,K53],['pop110-2016',K24,K53]])DADOS[i]={dianteira:{d:c(6201,p),e:c(6201,p)},traseira:{d:c(6201,p),d2:{...c(6201,p),texto:'No lado direito, encostado no de fora. O lado com borracha fica para dentro. '+FOLGA+'os três juntos, nunca um só.'},e:c(6301,q)}};
DADOS.bros160={dianteira:{d:c(6301,K55),e:c(6301,K55)},traseira:{d:c(6303,'91051-KPS-732'),e:c(6303,'91051-KPS-732')}};
const M150='Manual de serviços Honda CG 150 Titan carburada, ',RIF='Medida: catálogo Riffel, CG 160. Conferência: Manual de Serviços Básico Honda (2017), página 2-32',
 tit=(d,e2,fd,ft,nota='')=>{const y=x=>nota?{...x,medida:x.medida+'. '+nota}:x;return {dianteira:{d:c(6301,d,fd),e:c(6301,d,fd)},traseira:{d:y(c(6302,KT,ft)),d2:y(c(6202,e2,ft)),e:y(c(6004,KT,ft))}}},t150=(d,e2)=>tit(d,e2,M150+'páginas 12-13 e 12-17',M150+'páginas 13-8 a 13-10');
DADOS['cg150-titan-2004']=DADOS['cg150-titan-2004-ks']=t150(K53+' (2009 e 2010)',K14+' (2009 e 2010)');
DADOS['cg150-titan-2011']=t150(K53,K14+' (2011 a 2013)');DADOS['cg150-titan-2015']=t150(K53,KT);
DADOS['cg160-titan-2016']=tit(K55+' (2018 a 2021)',KT,RIF,RIF);DADOS['cg160-titan-2022']=tit(K55,KT,RIF,RIF);
DADOS['cg160-titan-2025']=tit(K55,KT,RIF,RIF,'Confira pelo chassi');
for(const i of ['fan-2016-semcbs','fan-2016','fan-2022','fan-2025','start-2016-semcbs','start-2016','start-2022','start-2025'])DADOS['cg160-'+i]=tit(undefined,undefined,RIF,RIF);
/* Titan 150 e 160, atrás: direito do cubo, esquerdo do cubo e do suporte da coroa. bocas(): abre os alojamentos do contorno do cubo para esses tamanhos */
export const ROLT=[6302,6202,6004];
export const bocas=(pf,[d,e]=ROLT)=>pf.map(([r,z])=>{const gd=TAM[d][1]>20;if(r===18.6)return z>-15?[TAM[d][1]+.1,z===2&&gd?2.8:z]:[TAM[e][1]+.1,z];if(gd){if(r===11&&z===1)return [11,1.8];if(r===22&&z===17)return [24.4,17];if(r===25&&z===14)return [27.4,14];if(r===27&&z===-6)return [29,-6]}return [r,z]});
