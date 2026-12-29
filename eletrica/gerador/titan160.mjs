// CG 160 Titan (EX) e Fan (ESD) de 2018 a 2021, área Elétrica. Gera ../titan160/modelo.js e fios.json
import {gera} from './gera.mjs';
import {fundocg160} from './fundocg160.mjs';
import {eletricacg160} from './eletricacg160.mjs';
await gera('titan160',fundocg160('cg160-titan-2016'),eletricacg160('titan160','cg160-titan-2016'));
