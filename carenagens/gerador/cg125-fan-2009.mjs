// Honda CG 125 Fan de 2009. Gera ../cg125-fan-2009.js
// Medidas em mm, tiradas do cruzamento das fotos (foto125-2009.mjs). Só as carenagens e o tanque se tocam na tela.
import {nova,grava} from './base.mjs';
import {Malha} from './geo.mjs';
import {tanque09,tampa09,abaTampa09,rabeta09,centroRabeta09,paralama09} from './plasticos-fan125-2009.mjs';
import {resto09} from './resto-cg125-2009.mjs';
import {SOBE} from './foto125-2009.mjs';
const {pecas,poe,par,solta}=nova(),J=(...l)=>{const m=new Malha();l.forEach(x=>m.junta(x));return m};
const tq=tanque09();poe('tanque','tanque',tq.corpo,60);poe('aro_tanque','cromado',tq.aro,34);poe('tampa_tanque','cromado',J(tq.tampa,tq.chave),34);
for(const e of [0,1]){const n=e?'_e':'_d',t=tampa09(e),b=abaTampa09(e),v=m=>e?m.espelhada():m;poe('tampa_lateral'+n,'lateral',v(t.face),20);poe('tampa_ponta'+n,'plastico_tras',v(t.resto),26);poe('tampa_baixo'+n,'plastico_tras',v(b.chapa),34);poe('paraf_lateral'+n,'preto_brilho',v(b.paraf),34)}
par('rabeta','rabeta',rabeta09(),20);poe('rabeta_central','rabeta',centroRabeta09(),24);poe('paralama_dianteiro','pintura2',paralama09(),40);
pecas.push(...resto09({poe:solta}));
for(const p of pecas)for(let i=1;i<p.pos.length;i+=3)p.pos[i]+=SOBE;
await grava('cg125-fan-2009',pecas,/^tampa_lateral_[de]$|^r_mostrador_[de]$|^r_lanterna_fundo$/,true);
