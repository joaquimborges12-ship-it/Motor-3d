// Honda CG 160 Titan de 2022 a 2024. Gera ../cg160-titan-2022.js
// Medidas em mm, tiradas do cruzamento das fotos oficiais (fotocg.mjs). Só as carenagens e o tanque se tocam na tela.
import {nova,grava} from './base.mjs';
import {allen} from './geo.mjs';
import {restoCG} from './resto-cg.mjs';
import {plasticosTitan160,restoTitan160} from './plasticos-titan160.mjs';
import {carcaca22,lente22,fundoLente22,alca22,peAlca22,fundoRabeta22,caixaRefletor22,refletor22,paredeBanco22,costasLente22,capaCorrente22,paralama22,aba22,abaPreta22,aranha22,furosBaixo22,janelaRabeta22,rabeta22,rabetaCentral22,tampaBaixo22,tampaLateral22,bolha22,copoPisca22,lateralFarol22,noFarol22,painelFarol22} from './plasticos-titan2022.mjs';
const {pecas,poe,par,solta}=nova();
/* as peças refeitas entram no lugar das antigas */
const NOVAS=/^(paralama_dianteiro|bolha|lateral_farol|aranha|aba|aba_interna|vao_aba|tampa_lateral|tampa_lateral_b|paraf_lateral|rabeta|rabeta_central)$/,menos=f=>(id,...r)=>NOVAS.test(id)||f(id,...r);
plasticosTitan160({poe:menos(poe),par:menos(par)});
poe('paralama_dianteiro','pintura2',paralama22(),46);poe('bolha','fosco',bolha22(),20);par('lateral_farol','bico',lateralFarol22(),18);poe('aranha','fosco',aranha22(),25);par('aba','pintura',aba22(),18);par('aba_interna','fosco',abaPreta22(),22);
par('tampa_lateral','lateral',tampaLateral22(),18);const baixo=tampaBaixo22();par('tampa_lateral_b','textura_cg',baixo,20);par('paraf_lateral','inox',allen([453,452,178],[0,0,1],7),30);par('rabeta','rabeta',rabeta22(),32);poe('rabeta_central','fosco',rabetaCentral22(),24);
/* o farol e os piscas da frente seguem a carenagem nova */
const frente=restoTitan160((id,mat,m,a)=>/^r_alca/.test(id)?solta(id,mat,/-1$/.test(id)?alca22().espelhada():alca22(),30):id==='r_lanterna_lente'?solta(id,mat,lente22(),60):id==='r_lanterna_fundo'?solta(id,'lanterna_110',fundoLente22(),40):id==='r_miolo_rabeta'?solta(id,mat,m.move(p=>[p[0]<-150?p[0]+(-150-p[0])*.22:p[0],p[1],p[2]]),a):/^r_janela_rabeta/.test(id)?solta(id,'plastico_tras',/-1$/.test(id)?janelaRabeta22().espelhada():janelaRabeta22(),a):/^r_farol_/.test(id)?solta(id,id==='r_farol_refletor'?'visor_refletor_fan':mat,noFarol22(m),a):/^r_pisca.*_diant/.test(id)?solta(id,mat,m.move(p=>[p[0]+4,p[1]-1,p[2]-Math.sign(p[2])*32]),a):solta(id,mat,m,a));
for(const s of [1,-1]){const e=m=>s>0?m:m.espelhada();frente.push(solta('r_furos_baixo'+s,'furo',e(furosBaixo22(baixo)),30),solta('r_carcaca'+s,'preto_fosco',e(carcaca22()),24),solta('r_pe_alca'+s,'preto_fosco',e(peAlca22()),30),solta('r_copo_pisca'+s,'preto',e(copoPisca22()),40),solta('r_painel_farol'+s,'plastico',e(painelFarol22()),30))}
/* capa da corrente: prata na branca e preta, preta nas outras */
frente.push(solta('r_caixa_refletor','preto_fosco',caixaRefletor22(),30),solta('r_refletor_tras','rubi_biz',refletor22(),30),solta('r_parede_banco1','preto_fosco',paredeBanco22(),30),solta('r_parede_banco-1','preto_fosco',paredeBanco22().espelhada(),30),solta('r_lanterna_costas','preto_fosco',costasLente22(),40),solta('r_fundo_rabeta','preto_fosco',fundoRabeta22(),30),solta('r_capa_corrente_es','escudo',capaCorrente22(),30),solta('r_capa_corrente_ex','preto',capaCorrente22(),30));
pecas.push(...restoCG({poe:solta,sem:/^(caixa_ar|janela_ar|capa_quadro|capa_corrente)$/}),...frente);
await grava('cg160-titan-2022',pecas,/^aba_[de]$|^tampa_lateral_[de]$/,true); // true: normais em 16 bits, para o brilho não sair serrilhado nas chapas lisas
