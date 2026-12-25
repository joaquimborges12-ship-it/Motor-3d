/* Códigos Honda por ano, tirados do catálogo de peças (moto-pecas-honda.com) em 25/12/2026.
   Sem o final da cor (ZA, ZB...). Banco, lanterna, farol e tanque foram conferidos só no catálogo de 2019. */
window.CODIGOS_BROS160_2015={
 bico:[{anos:'2015 a 2019',codigo:'61301-KRE-G00'},{anos:'2020 e 2021',codigo:'61320-K1S-B00<br>61320-K1S-B10'}],
 moldura:[{anos:'2015 a 2021',codigo:'61300-KRE-G00'}],
 farol:[{anos:'2019',codigo:'33120-KRE-G01'}],
 tras_farol:[{anos:'2015 a 2017',codigo:'61310-KRE-G00'},{anos:'2018 a 2021',codigo:'61310-KRE-K00'}],
 paralama_dianteiro:[{anos:'2015 a 2017',codigo:'61100-KRE-E30'},{anos:'2018 a 2021',codigo:'61100-KRE-K00'}],
 aba:[['d','19100'],['e','19200']].flatMap(([lado,c])=>[{lado,anos:'2015 e 2016',codigo:c+'-KRE-G00'},{lado,anos:'2017',codigo:c+'-KRE-J50'},{lado,anos:'2018',codigo:c+'-KRE-K00'},{lado,anos:'2019',codigo:c+'-KRE-K10'},{lado,anos:'2020 e 2021',codigo:c+'-K1S-B00<br>'+c+'-K1S-B10'}]),
 aba_inferior:[{lado:'d',anos:'2015 a 2021',codigo:'19055-KRE-G00'},{lado:'e',anos:'2015 a 2021',codigo:'19065-KRE-G00'}],
 tampa_lateral:[['d','83500'],['e','83600']].flatMap(([lado,c])=>[{lado,anos:'2015 e 2016',codigo:c+'-KRE-G00'},{lado,anos:'2017',codigo:c+'-KRE-J50'},{lado,anos:'2018',codigo:c+'-KRE-K00'},{lado,anos:'2019',codigo:c+'-KRE-K00<br>'+c+'-KRE-K10'},{lado,anos:'2020 e 2021',codigo:c+'-K1S-B00<br>'+c+'-K1S-B10'}]),
 rabeta:[{anos:'2015 a 2021',codigo:'80200-KRE-G00'}],
 tampa_lanterna:[{anos:'2015 a 2021',codigo:'80201-KRE-G00'}],
 coxim:[{lado:'d',anos:'2015 a 2021',codigo:'81301-KRE-B00'},{lado:'e',anos:'2015 a 2021',codigo:'81302-KRE-B00'}],
 alca:[{lado:'d',anos:'2015 a 2021',codigo:'50315-KRE-G00'},{lado:'e',anos:'2015 a 2021',codigo:'50325-KRE-G00'}],
 lanterna:[{anos:'2019',codigo:'33702-KRE-G01'}],
 tanque:[{anos:'2019',codigo:'06170-KRE-K10'}],
 banco:[{anos:'2019',codigo:'77200-KRE-G00'}],
 paralama_traseiro:[{anos:'2015 a 2021',codigo:'84701-KRE-G00'}]
};
