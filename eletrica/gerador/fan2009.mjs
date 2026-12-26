// CG 125 Fan 2009, área Elétrica. Gera ../fan2009/modelo.js e ../fan2009/fios.json
import {gera} from './gera.mjs';
import {fundofan2009} from './fundofan2009.mjs';
import {existsSync} from 'fs';
const e=existsSync(new URL('./eletricafan2009.mjs',import.meta.url))&&!process.env.SOFUNDO?(await import('./eletricafan2009.mjs')).eletricafan2009():null;
await gera('fan2009',fundofan2009(),e);
