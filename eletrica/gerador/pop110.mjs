// Pop 110i, área Elétrica. Gera ../pop110/modelo.js e ../pop110/fios.json
import {gera} from './gera.mjs';
import {fundo110} from './fundo110.mjs';
import {eletrica110,MOTOR} from './eletrica110.mjs';
/* o motor transparente vai para o mesmo lugar das peças elétricas dele */
const fundo=fundo110();for(const p of fundo.pecas)if(/^f_(motor|escape|protetor_escape|flange_escape|pedal_(marcha|partida))/.test(p[0]))p[2]=p[2].move(q=>q.map((v,i)=>v+MOTOR[i]));
await gera('pop110',fundo,eletrica110());
