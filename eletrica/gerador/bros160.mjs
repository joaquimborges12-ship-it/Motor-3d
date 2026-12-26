// Bros 160 CBS de 2025, área Elétrica. Gera ../bros160/modelo.js e ../bros160/fios.json
import {gera} from './gera.mjs';
import {fundo160} from './fundo160.mjs';
import {existsSync} from 'fs';
const e=existsSync(new URL('./eletrica160.mjs',import.meta.url))&&!process.env.SOFUNDO?(await import('./eletrica160.mjs')).eletrica160():null;
await gera('bros160',fundo160(),e);
