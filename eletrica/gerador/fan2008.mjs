// CG 125 Fan 2008, área Elétrica. Gera ../fan2008/modelo.js e ../fan2008/fios.json
import {gera} from './gera.mjs';
import {fundofan2008} from './fundofan2008.mjs';
import {existsSync} from 'fs';
const e=existsSync(new URL('./eletricafan2008.mjs',import.meta.url))&&!process.env.SOFUNDO?(await import('./eletricafan2008.mjs')).eletricafan2008():null;
await gera('fan2008',fundofan2008(),e);
