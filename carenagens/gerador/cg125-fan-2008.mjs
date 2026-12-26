// Honda CG 125 Fan de 2008. Gera ../cg125-fan-2008.js
// Medidas em mm, tiradas do cruzamento das fotos (foto125.mjs). Só as carenagens e o tanque se tocam na tela.
import {nova,grava} from './base.mjs';
import {tanque125,tampa125,baixoTampa,rabeta125,paralama125,J} from './plasticos-fan125.mjs';
import {resto125} from './resto-cg125.mjs';
import {SOBE} from './foto125.mjs';
import {allen} from './geo.mjs';
const {pecas,poe,par,solta}=nova();
const tq=tanque125();poe('tanque','tanque',tq.corpo,60);poe('aro_tanque','cromado',tq.aro,34);poe('tampa_tanque','cromado',J(tq.tampa,tq.chave),34);
const tp=tampa125();par('tampa_lateral','lateral',tp.face,40);par('tampa_ponta','fosco',tp.ponta,36);
par('rabeta','rabeta',rabeta125(),40);poe('paralama_dianteiro','pintura2',paralama125(),34);
pecas.push(...resto125({poe:solta}));
for(const [s,n] of [[1,'_d'],[-1,'_e']]){const b=baixoTampa(s>0),v=m=>s>0?m:m.move(p=>[p[0],p[1],p[2]]).espelhada();poe('tampa_baixo'+n,'fosco',v(b.chapa),34);if(b.furo){pecas.push(solta('r_borracha_tampa','borracha',b.furo,34),solta('r_furo_tampa','furo',b.miolo,34))}if(b.trava)pecas.push(solta('r_trava_capacete','zinco',v(b.trava),34),solta('r_fenda_trava','furo',v(b.fenda),34))}
poe('paraf_lateral_d','preto_brilho',allen([313,523,114],[0,0,1],8));poe('paraf_lateral_e','preto_brilho',allen([313,523,114],[0,0,1],8).espelhada());
for(const p of pecas)for(let i=1;i<p.pos.length;i+=3)p.pos[i]+=SOBE;
await grava('cg125-fan-2008',pecas,/^tampa_lateral_[de]$|^r_mostrador_[de]$/,true);
