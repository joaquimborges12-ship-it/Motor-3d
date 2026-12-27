// Honda CG 160 Titan de 2016 a 2021. Gera ../cg160-titan-2016.js
// Medidas em mm, tiradas do cruzamento das fotos oficiais de 2016 e de 2019 (fotocg.mjs). Só as carenagens e o tanque se tocam na tela.
import {nova,grava} from './base.mjs';
import {restoCG} from './resto-cg.mjs';
import {plasticosTitan2016,restoTitan2016} from './plasticos-titan160-2016.mjs';
import {aba16,abaInterna16,bolha16,lateralFarol16,copoPisca16,molduraFarol16,noFarol16,painelFarol16,piscaNoFuro16,furosBaixo16,tampaBaixo16,tampaLateral16,rabeta16,rabetaCentral16,furosCentral16,rebaixoCentral16,carcaca16,janela16,tanque16,fundoBanco16} from './plasticos-titan2016.mjs';
const {pecas,poe,par,solta}=nova();
/* as peças refeitas entram no lugar das antigas */
const NOVAS=/^(tanque|aba|aba_interna|bolha|lateral_farol|tampa_lateral|tampa_lateral_b|rabeta|rabeta_central)$/,menos=f=>(id,...r)=>NOVAS.test(id)||f(id,...r);
plasticosTitan2016({poe:menos(poe),par:menos(par)});
poe('tanque','tanque',tanque16(),60);par('aba','pintura',aba16(),20);par('aba_interna','fosco',abaInterna16(),34);
poe('bolha','fosco',bolha16(),17);par('lateral_farol','bico',lateralFarol16(),18);
par('tampa_lateral','lateral',tampaLateral16(),18);const baixo=tampaBaixo16();par('tampa_lateral_b','textura_cg',baixo,20);
par('rabeta','rabeta',rabeta16(),40);poe('rabeta_central','fosco',rabetaCentral16(),40);
/* o farol, os piscas da frente e o painel preto do lado seguem a carenagem nova */
const frente=restoTitan2016((id,mat,m,a)=>/^r_farol_/.test(id)?solta(id,id==='r_farol_refletor'?'visor_refletor_fan':mat,noFarol16(m),a):/^r_pisca.*_diant/.test(id)?solta(id,mat,piscaNoFuro16(m),a):/^r_painel_farol|^r_(furo|paraf)_caixa/.test(id)?null:/^r_carcaca/.test(id)?solta(id,mat,carcaca16(m),a):/^r_janela/.test(id)?solta(id,mat,janela16(m),a):solta(id,mat,m,a));
for(const s of [1,-1]){const e=m=>s>0?m:m.espelhada();frente.push(solta('r_copo_pisca'+s,'preto',e(copoPisca16()),40),solta('r_painel_farol'+s,'plastico',e(painelFarol16()),30),solta('r_furos_baixo'+s,'furo',e(furosBaixo16(baixo)),30))}
pecas.push(...restoCG({poe:solta,sem:/^(caixa_ar|janela_ar|capa_quadro)$/}),...frente.filter(Boolean),solta('r_fundo_banco','preto_fosco',fundoBanco16(),30),solta('r_furos_central','furo',furosCentral16(),30),solta('r_rebaixo_central','preto_fosco',rebaixoCentral16(),30),solta('r_farol_moldura','preto_fosco',molduraFarol16(),50));
await grava('cg160-titan-2016',pecas,/^aba_[de]$|^tampa_lateral_[de]$|^rabeta_[de]$|^tanque$|^paralama_dianteiro$/,true); // true: normais em 16 bits, para o brilho não sair serrilhado nas chapas lisas
