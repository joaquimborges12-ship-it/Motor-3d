// CG 160 Titan (EX) e Fan (ESD) de 2016 e 2017, área Elétrica. Gera ../titan160_2016/modelo.js e fios.json
import {gera} from './gera.mjs';
import {fundocg160} from './fundocg160.mjs';
import {eletricacg160} from './eletricacg160.mjs';
await gera('titan160_2016',fundocg160('cg160-titan-2016'),eletricacg160('titan160_2016','cg160-titan-2016'));
