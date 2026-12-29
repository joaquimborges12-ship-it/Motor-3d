// Lê as gaiolas guardadas em texto (gaiolas-cg25.mjs) e entrega a chapa pronta do casco.mjs.
import {casco} from './casco.mjs';
export const pontos=t=>Object.fromEntries(t.split(';').map(s=>{const [n,p]=s.trim().split(' ');return [n,p.split(',').map(Number)]}));
export const gaiola=(g,o={})=>casco({faces:g.faces.split(',').map(f=>f.trim().split(' ')),vincos:g.vincos.map(([l,w])=>[l.split(' '),w]),cantos:g.cantos,...o,pontos:{...pontos(g.pontos),...o.pontos}});
