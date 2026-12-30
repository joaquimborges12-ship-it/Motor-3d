// Bros 160 ESD e ESDD de 2015 a 2017, área Elétrica. Gera ../bros160_2015/modelo.js e ../bros160_2015/fios.json
import {gera} from './gera.mjs';
import {fundo160_2015} from './fundo160_2015.mjs';
import {existsSync} from 'fs';
const e=existsSync(new URL('./eletrica160_2015.mjs',import.meta.url))&&!process.env.SOFUNDO?(await import('./eletrica160_2015.mjs')).eletrica160_2015():null;
await gera('bros160_2015',fundo160_2015(),e);
