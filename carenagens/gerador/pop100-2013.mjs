// Pop 100, 2013 a 2015: uma forma só, mudam a cor e o adesivo.
import {nova,grava} from './base.mjs';
import {lateral,visor,painel,queixo,farol,paralama,setas,lanterna,paralamaTras,banco} from './plasticos-pop100.mjs';
import {restoPop} from './resto-pop.mjs';
import {pop100} from './resto-pop100.mjs';
const {pecas,poe,par}=nova();
par('lateral','pintura',lateral(),11);poe('visor','fume',visor(),40);painel((id,...a)=>poe('r_'+id,...a));poe('r_queixo','preto',queixo(),40);farol(poe);poe('paralama_dianteiro','pintura2',paralama(),36);
paralamaTras(poe);lanterna(poe);setas(poe);
const r=pop100();r.troca.banco=['banco',banco(),44];
pecas.push(...restoPop({poe,...r}));
await grava('pop100-2013',pecas,/^lateral|^paralama_d|^visor|^r_banco/);
