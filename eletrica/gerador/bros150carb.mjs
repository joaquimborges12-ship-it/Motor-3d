// Bros 150 ESD com carburador (2003 a 2005), área Elétrica. Gera ../bros150carb/modelo.js e ../bros150carb/fios.json
import {gera} from './gera.mjs';
import {fundo150carb} from './fundo150carb.mjs';
import {existsSync} from 'fs';
const e=existsSync(new URL('./eletrica150carb.mjs',import.meta.url))&&!process.env.SOFUNDO?(await import('./eletrica150carb.mjs')).eletrica150carb():null;
await gera('bros150carb',fundo150carb(),e);
