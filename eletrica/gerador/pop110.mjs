// Pop 110i, área Elétrica. Gera ../pop110/modelo.js e ../pop110/fios.json
import {gera} from './gera.mjs';
import {fundo110} from './fundo110.mjs';
import {eletrica110} from './eletrica110.mjs';
await gera('pop110',fundo110(),eletrica110());
