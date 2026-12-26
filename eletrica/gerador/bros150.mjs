// Bros 150 ESD injetada, área Elétrica. Gera ../bros150/modelo.js e ../bros150/fios.json
import {gera} from './gera.mjs';
import {fundo150} from './fundo150.mjs';
import {existsSync} from 'fs';
const e=existsSync(new URL('./eletrica150.mjs',import.meta.url))&&!process.env.SOFUNDO?(await import('./eletrica150.mjs')).eletrica150():null;
await gera('bros150',fundo150(),e);
