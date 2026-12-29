// CG 160 Start (ES) de 2018 a 2021, área Elétrica. Gera ../start160/modelo.js e fios.json
import {gera} from './gera.mjs';
import {fundocg160} from './fundocg160.mjs';
import {eletricacg160} from './eletricacg160.mjs';
await gera('start160',fundocg160('cg160-start-2016'),eletricacg160('start160','cg160-start-2016'));
