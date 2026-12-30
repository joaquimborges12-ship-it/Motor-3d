// Faces do corte das rodas: o pedaço entre dois ângulos fica aberto e estas chapas fecham as bordas, para ver a espessura de cada peça.
import {cruz,sub,Malha,soma,uni} from '../../carenagens/gerador/geo.mjs';
import Delaunator from '../../carenagens/gerador/node_modules/delaunator/index.js';
import {dentro} from '../../carenagens/gerador/geo.mjs';
import {CD,CT,J} from './comum.mjs';
/* 110 mm no pneu de trás: ver PNEU em encaixe160.mjs */const PN=r=>{const t=Math.max(0,Math.min(1,(r-226)/26));return 1-(1-55/62.4)*t*t*(3-2*t)};
export const ANG=[Math.PI*.18,Math.PI*.55];
/* perfil fechado em (raio, z), com furo opcional, posto de pé no ângulo g */
export function face(c,g,borda,furos=[],n=0){const m=new Malha(),pts=[borda,...furos].flat();for(const [r,z] of pts)m.ponto([c[0]+r*Math.cos(g),c[1]+r*Math.sin(g),z]);
  const T=Delaunator.from(pts).triangles;for(let i=0;i<T.length;i+=3){const t=[T[i],T[i+1],T[i+2]],b=[0,1].map(e=>t.reduce((s,k)=>s+pts[k][e],0)/3);if(dentro(b,borda)&&!furos.some(f=>dentro(b,f)))m.t.push(t)}return m}
export const dens=(l,p=2.5)=>l.flatMap((a,i)=>{const b=l[(i+1)%l.length],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/p));return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])});
const TAU=2*Math.PI;
export function cortes(){
  const out=[];
  for(const [s,c,R,w,aro,L] of [['diant',CD,321.5,46,247,27],['tras',CT,315,56,222,33]]){const h=R-aro,add=(id,mat,b0,f)=>{const b=s==='tras'&&id==='pneu'?b0.map(([r,z])=>[r,z*PN(r)]):b0;out.push(['r_'+id+'_'+s+'__corte',mat,J(ANG.map(g=>face(c,g,dens(b),f?.map(x=>dens(x))))),40])};
    const fora=[[aro-3,w*.6],[aro+2,w*.66],[aro+h*.12,w*.8],[aro+h*.3,w*.95],[aro+h*.5,w],[R-38,w*.97],[R-25,w*.86],[R-14.5,w*.62],[R-8.5,w*.3],[R-7,0]],esp=l=>[...l,...l.slice(0,l[l.length-1][1]===0?-1:undefined).reverse().map(([r,z])=>[r,-z])];
    const den=[[aro-3,w*.6-7],[aro+5,w*.6-5],[aro+h*.3,w*.95-6],[aro+h*.5,w-6],[R-38,w*.97-6.4],[R-27,w*.82-5],[R-20,w*.5],[R-17,0]];
    /* pneu: os dois lados separados viram um perfil só, fora e dentro */
    add('pneu','borracha',[...fora,...[...fora].slice(0,-1).reverse().map(([r,z])=>[r,-z]),...den.slice(0,-1).map(([r,z])=>[r,-z]),...[...den].reverse()]);
    const Rt=s==='diant'?279:258,kr=s==='diant'?22.4:30,kz=s==='diant'?29.1:38,elo=k=>Array.from({length:36},(_,i)=>[Rt+(kr-k)*Math.cos(i/36*TAU),(kz-k)*Math.sin(i/36*TAU)]);add('camara','camara',elo(0),[elo(2.4)]);
    const pa=s==='diant'?[[R*0+247+4,-24],[252,-26],[251,-27.5],[248.5,-27],[245,-25],[240,-24],[238,-21],[237.5,-15],[233,-10],[231,-5],[231,5],[233,10],[237.5,15],[238,21],[240,24],[245,25],[248.5,27],[251,27.5],[252,26],[251,24],[245,22],[241,17],[240,13],[236,8],[234.5,0],[236,-8],[240,-13],[241,-17],[245,-22]]
      :(()=>{const R=222,l=[[R-14,-L+17],[R-9.5,-L+12],[R-9,-L+6],[R-7,-L+3],[R-2,-L+2],[R+1.5,-L],[R+4,-L-.5],[R+5,-L+1],[R+4,-L+3],[R-2,-L+5],[R-6,-L+10],[R-7,-L+14]],a=[[R-16,-5],...l,[R-11,-8],[R-12.5,0]];return [...a,...a.slice(0,-1).reverse().map(p=>[p[0],-p[1]])]})();
    add('aro','polido',pa);
    add('cubo','fundido',s==='diant'?[[18.6,-47],[21,-48.5],[41,-48.5],[42.5,-47],[42.5,-26],[38,-19],[31,-10],[30,8],[36,18],[46,25],[50.5,28],[50.5,33],[47,35],[44,32],[36,31],[31,34],[26,37],[24.5,42],[23,43],[18.6,43],[18.6,22],[11,21],[11,-27],[18.6,-28]]
      :[[23.6,-54],[26,-56],[31,-56],[33,-53],[33,-40],[46,-38],[52,-36],[53,-30],[45,-26],[36,-17],[33,0],[36,17],[45,26],[51,30],[52,40],[50,54],[47,56],[43,55],[42,42],[33,40],[31,52],[29,54],[23.6,54],[23.6,26],[13,24],[13,-24],[23.6,-26]]);
  }
  return out;
}
