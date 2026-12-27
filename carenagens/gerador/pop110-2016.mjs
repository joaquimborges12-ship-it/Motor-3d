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
import {suave,curva,lim,caixa} from './geo.mjs';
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
/* Recolhe para dentro da lateral e do visor o que passava deles por poucos milímetros */
const recolhe=(re,f)=>pecas.filter(x=>re.test(x.id)).forEach(({pos})=>{for(let i=0;i<pos.length;i+=3){const q=f([pos[i],pos[i+1],pos[i+2]]);for(let e=0;e<3;e++)pos[i+e]=q[e]}});
recolhe(/^r_(caixa_bateria|fiacao|miolo)/,([x,y,z])=>[x,y,z*(1-.14*suave(440,560,x))]);recolhe(/^r_buzina_d/,([x,y,z])=>[x,y,z-5]);recolhe(/^r_gancho_banco/,([x,y,z])=>[x,y,z*.9]);
recolhe(/^r_painel_(aba|moldura)/,([x,y,z])=>[x-4*suave(950,985,x),y-4*suave(950,985,x),z*(1-.1*suave(75,118,Math.abs(z)))]);recolhe(/^r_fecha_vao/,([x,y,z])=>[x,y-4*suave(1040,1060,x),z]);recolhe(/^r_quadro/,([x,y,z])=>[x,y,z*(1-.05*suave(640,655,y)*suave(200,225,x)*(1-suave(300,360,x)))]);
/* os trilhos de trás do quadro correm por dentro das tampas, sem aparecer ao lado do banco */
recolhe(/^r_quadro/,([x,y,z])=>[x,y,z*(1-.34*suave(645,672,y)*(1-suave(150,230,x)))]);
await grava('pop110-2016',pecas,/^lateral|^paralama_d|^visor|^r_mostrador$|^r_banco$|^r_lanterna_(lente|lado)$/);
