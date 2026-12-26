// Pop 110i, 2016 a 2025. Uma forma só; em 2025 mudam os adesivos e o garfo e o escapamento ficam pretos.
import {nova,grava} from './base.mjs';
import {lateral,visor,queixo,farol,paralama,saia,setas,rabeta,tampaRabeta,lanterna,paralamaTras} from './plasticos-pop110.mjs';
import {restoPop} from './resto-pop.mjs';
import {fundo110} from '../../eletrica/gerador/fundo110.mjs';
const {pecas,poe,par}=nova();
par('lateral','pintura',lateral(),30);poe('visor','preto_brilho',visor(),40);poe('queixo','preto',queixo(),40);farol(poe);poe('paralama_dianteiro','pintura2',paralama(),36);poe('r_saia','pintura2',saia(),40);
par('rabeta','preto',rabeta(),34);poe('rabeta_central','preto',tampaRabeta(),34);paralamaTras(poe);lanterna(poe);setas(poe);
for(const [id,mat,m,a] of fundo110().pecas)if(id==='f_paralama_tras_dentro')poe('r_paralama_dentro','preto_fosco',m,a);
pecas.push(...restoPop({poe,novo:true}));
await grava('pop110-2016',pecas,/^lateral|^paralama_d|^visor/);
