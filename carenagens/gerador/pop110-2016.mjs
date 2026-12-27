// Pop 110i, 2016 a 2025. Uma forma só; em 2025 mudam os adesivos e o garfo e o escapamento ficam pretos.
import {nova,grava} from './base.mjs';
import {lateral110} from './lateral-pop110.mjs';
import {visor,tiraVisor,queixo,farol,setas,banco,fundoBanco,ganchoBanco,alca} from './plasticos-pop110.mjs';
import {painel110,fechaVao,suporteGuidao,cabosGuidao} from './painel-pop110.mjs';
import {restoPop} from './resto-pop.mjs';
import {corrige as c} from './foto-pop110.mjs';
import {rabeta110,tampa110} from './rabeta-pop110.mjs';
import {lanterna110} from './lanterna-pop110.mjs';
import {paralamaTras} from './paralama-tras-pop110.mjs';
import {paralamaPop} from './paralama-pop.mjs';
import {suave,curva,lim,caixa,torno,placa,contorno,Malha,grade,mix} from './geo.mjs';
const {pecas,poe,par}=nova(),K=(id,mat,m,a)=>poe(id,mat,m.move(p=>c(p)),a),KP=(id,mat,m,a)=>par(id,mat,m.move(p=>c(p)),a);
par('lateral','pintura',lateral110(),13);K('visor','fume',visor(),40);poe('r_tira_visor','preto_fosco',tiraVisor(),60);poe('queixo','preto',queixo(),40);farol(poe);poe('paralama_dianteiro','pintura2',paralamaPop('p110'),36);
par('rabeta','plastico_tras',rabeta110(),26);poe('rabeta_central','plastico_tras',tampa110(),26);paralamaTras(poe);
lanterna110(poe);setas(poe);painel110((id,...a)=>poe('r_'+id,...a));poe('r_fecha_vao','preto_fosco',fechaVao(),60);{const s=suporteGuidao();poe('r_suporte_guidao','preto',s.corpo,34);poe('r_paraf_guidao','preto_brilho',s.paraf,34)}
poe('r_fundo_banco','preto',fundoBanco(),36);poe('r_fundo_frente','preto_fosco',caixa([628,588,0],[130,8,128],2),34);poe('r_gancho_banco','preto',ganchoBanco(),36);
/* O que está preso na roda ou já nasce no lugar certo não se mexe; o que liga a roda ao corpo se mexe aos poucos */
const PARADO=/^(pneu|aro|raios|niples|valvula|cubo|furos|espelho_(diant|freio)|braco_freio_diant|guia_cabo|eixo|coroa|corrente$|canela|guarda_po|paraf_eixo|trava_canela|balanca|mola_[de]|amortecedor|corpo_amort|topo_amort|paraf_amort|banco|alca)/,
  sobe=(a,b)=>p=>c(p,suave(a,b,p[1])),frente=(a,b)=>p=>c(p,suave(a,b,p[0]));
const mexe=id=>PARADO.test(id)?null:/^bengala/.test(id)?sobe(480,640):/^cabos_freio/.test(id)?sobe(300,640):/^(braco_freio|capa_corrente)/.test(id)?frente(20,420):/^sanfona|^paraf_sanfona/.test(id)?p=>c(p):/^(descanso|pino_mola|mola_descanso)/.test(id)?sobe(20,140)/* os trilhos do quadro passam por dentro da lateral */
  :id==='quadro'?p=>{const q=c(p);return [q[0],q[1],q[2]*(1-.3*suave(480,540,q[1])*suave(230,330,q[0]))]}:p=>c(p);
pecas.push(...restoPop({poe,novo:true,troca:{cabos:['borracha',cabosGuidao(),70],banco:['banco',(b=>{b.uv=b.v.map((p,i)=>[p[0],i%73/72*420]);return b})(banco()),44],alca:['preto_brilho',alca(),50]},medida:{caboFim:[[965,720,-50],[925,745,-40]],topoMiolo:[[700,560],[860,690],[1000,730]],mexe,pivo:[448,285],pinhao:[514.8,289],motor:[614,282.6,'motor-modelo-110.js'],ar:[[688,421,0],[664,422,0],[634,434,0],[588,460,0],[528,498,0]],amort:[[103,617,130],[8,298,108]]}}));
/* Uma buzina só, no meio, virada para a frente, presa no quadro por uma lingueta: aparece pelos dois lados, na boca da lateral (09-motor-sem-carenagem-2016 e 09-motor-e-saia-2025) */
for(let i=pecas.length-1;i>=0;i--)if(/^r_(chapa_)?buzina_[de]$/.test(pecas[i].id))pecas.splice(i,1);
{const o=[878,524,0],eixo=[.995,.1,0];poe('r_buzina_e','preto_brilho',torno(o,eixo,[[0,-10],[17,-10],[18,-9],[18,0],[29,2],[30,4],[30,12],[34,12.6],[34.4,14],[34,15.4],[31,16.6],[27,20],[22,21.4],[18,20.4],[16,17],[15.4,14.6],[6,14],[5.4,16.4],[0,16.8]],56),32);
 poe('r_chapa_buzina_e','preto',caixa([864,560,0],[3,84,20],1),34)}
/* Capa de dentro pintada: o arco por cima da buzina, a parede da frente rente à saia do para-lama e a ponta redonda embaixo, com a borracha do parafuso */
for(let i=pecas.length-1;i>=0;i--)if(/^r_capa_interna_[de]$/.test(pecas[i].id))pecas.splice(i,1);
{const F=[[978,612],[958,577],[943,538],[931,498],[924,464],[921,448]],lado=contorno([...F,[913,443],[904,449],[905,480],[911,520],[913,548],[905,570],[888,582],[868,577],[850,560,1],[838,592,1],[880,624],[935,642]],4),fx=curva([...F].reverse().map(p=>[p[1],p[0]])),
  face=(d,inv)=>{const m=grade((s,t)=>{const y=mix(609,447,s);return [fx(y)+5-d,y,mix(-30,30,inv?t:1-t)]},24,14);return m},capa=new Malha();
 for(const s of [1,-1])capa.junta(placa(lado,s>0?28:-31.5,s>0?31.5:-28,{passo:14,ch:1.2}).move(([x,y,z])=>[x+5,y,z]));capa.junta(face(.5,1)).junta(face(3.5,0));poe('r_capa_interna_d','pintura2',capa,36);
 poe('r_borracha_capa','borracha',new Malha().junta(torno([927,604,31],[0,0,1],[[9,0],[9,2],[7,3.4],[0,3.6]],28)).junta(torno([927,604,-31],[0,0,-1],[[9,0],[9,2],[7,3.4],[0,3.6]],28)),34)}
/* Recolhe para dentro da lateral e do visor o que passava deles por poucos milímetros */
const recolhe=(re,f)=>pecas.filter(x=>re.test(x.id)).forEach(({pos})=>{for(let i=0;i<pos.length;i+=3){const q=f([pos[i],pos[i+1],pos[i+2]]);for(let e=0;e<3;e++)pos[i+e]=q[e]}});
recolhe(/^r_(caixa_bateria|fiacao|miolo)/,([x,y,z])=>[x,y,z*(1-.14*suave(440,560,x))]);recolhe(/^r_(trava|miolo_trava|fenda_trava)$/,([x,y,z])=>[x-6,y+30,z]);recolhe(/^r_miolo$/,([x,y,z])=>[x,y+52*suave(790,860,x)*(1-suave(610,700,y)),z]);recolhe(/^r_gancho_banco/,([x,y,z])=>[x,y,z*.9]);
recolhe(/^r_painel_(aba|moldura)/,([x,y,z])=>[x-4*suave(950,985,x),y-4*suave(950,985,x),z*(1-.1*suave(75,118,Math.abs(z)))]);recolhe(/^r_fecha_vao/,([x,y,z])=>[x,y-4*suave(1040,1060,x),z]);recolhe(/^r_quadro/,([x,y,z])=>[x,y,z*(1-.05*suave(640,655,y)*suave(200,225,x)*(1-suave(300,360,x)))]);
/* os trilhos de trás do quadro correm por dentro das tampas, sem aparecer ao lado do banco */
recolhe(/^r_quadro/,([x,y,z])=>[x,y,z*(1-.34*suave(645,672,y)*(1-suave(150,230,x)))]);
await grava('pop110-2016',pecas,/^lateral|^paralama_d|^visor|^r_mostrador$|^r_banco$|^r_lanterna_(lente|lado)$/);
