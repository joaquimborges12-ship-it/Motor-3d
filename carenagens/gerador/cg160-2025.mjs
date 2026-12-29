// Honda CG 160 Titan e Fan de 2025 e 2026. As carenagens são as mesmas; a Fan tem freio a tambor atrás e as tampas do motor claras.
// Medidas em mm, tiradas do cruzamento das fotos oficiais de 2025 e de 2026 (fotocg.mjs). Só as carenagens e as capas do tanque se tocam na tela.
import {nova,grava} from './base.mjs';
import {restoCG} from './resto-cg.mjs';
import {SUPORTE} from './plasticos-titan160-2025.mjs';
import {plasticosCG25,restoCG25} from './plasticos-cg25.mjs';
export async function cg2025(id,fan){
  const {pecas,poe,par,solta}=nova(),fora='caixa_ar|janela_ar|quadro|capa_quadro|cabos|escape|ponteira|boca_escape|escape_curva|flange_escape|\\w+_protetor|protetor_escape|paraf_paralama-?1'+(fan?'':'|espelho_freio|braco_freio|vareta\\w*');
  plasticosCG25({poe,par});
  pecas.push(...restoCG25(solta,fan),...restoCG({poe:solta,suporte:SUPORTE,sem:new RegExp('^('+fora+')$'),troca:{bengala1:'cromo','bengala-1':'cromo',canela1:'preto','canela-1':'preto'}}));
  await grava(id,pecas,/^aba_[de]$|^tampa_lateral_[de]$|^capa_tanque_[de]$|^paralama_dianteiro$/,true); // true: normais em 16 bits, para o brilho não sair serrilhado nas chapas lisas
}
