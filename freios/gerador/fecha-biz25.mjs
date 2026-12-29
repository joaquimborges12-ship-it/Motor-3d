// Biz 125 2025, corpo branco: o que faltava no desenho das Carenagens. Formas pelas fotos 03-lateral-e-banco, 04-34frente-esquerda e 08-porta-objetos.
// Serve também para a área Carenagens: parede do porta-capacete (debaixo da ponta do banco) e lado do porta-objetos que encosta no protetor.
import {Malha,mix,contorno,acabamento} from '../../carenagens/gerador/geo.mjs';
/* faixa de duas faces entre duas linhas de pontos, com espessura */
function faixa(de,ate,n=8){const m=new Malha(),k=de.length;for(let j=0;j<=n;j++)for(let i=0;i<k;i++)m.ponto(de[i].map((x,e)=>mix(x,ate[i][e],j/n)));
  for(let j=0;j<n;j++)for(let i=0;i<k-1;i++){const a=j*k+i;m.t.push([a,a+1,a+k+1],[a,a+k+1,a+k])}const o=m.v.length;for(const p of [...m.v])m.ponto([p[0]-.8,p[1],p[2]]);for(const [a,b,c] of [...m.t])m.t.push([a+o,c+o,b+o]);return m}
export function paredeBanco(){const l=contorno([[360,-104],[440,-100],[520,-95],[560,-87],[585,-70],[597,-40],[600,0],[597,40],[585,70],[560,87],[520,95],[440,100],[360,104]],6,false);
  return faixa(l.map(([x,z])=>[x-(x>540?22*(x-540)/60:0),578,z]),l.map(([x,z])=>[x,652,z]))}
export function ladoPorta(){const l=(y,x0)=>Array.from({length:9},(_,i)=>{const t=i/8;return [mix(x0,930,t),y,-60+14*Math.sin(Math.min(1,t*2.2)*Math.PI/2)]});return faixa(l(690,838),l(772,846),6)}
export const fecha25=()=>[['r_parede_banco',paredeBanco()],['porta_objetos_lado',ladoPorta()]].map(([id,m])=>({id,mat:'fosco',uv:[],...acabamento(m,34)})).map(p=>({...p,uv:new Array(p.pos.length/3*2).fill(0)}));
