// Biz 125 ES, área Elétrica. Gera ../biz125/modelo.js e ../biz125/fios.json
import {gera} from './gera.mjs';
import {fundo125} from './fundo125.mjs';
import {existsSync} from 'fs';
const e=existsSync(new URL('./eletrica125.mjs',import.meta.url))&&!process.env.SOFUNDO?(await import('./eletrica125.mjs')).eletrica125():null;
await gera('biz125',fundo125(),e);
