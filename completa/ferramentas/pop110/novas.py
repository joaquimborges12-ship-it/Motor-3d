"""Malhas feitas só para a Moto completa da Pop 110i 2024: grava completa/pop110-2024/novas.js (formato das Carenagens).
Uso, na pasta do site: python3 completa/ferramentas/pop110/novas.py     (precisa de numpy, trimesh e manifold3d)
Medidas em mm: x para a frente, y para cima, z para a direita. Lugares medidos na foto de 2016 sem carenagem (só na pasta do projeto) e nos encaixes do motor 3D.
O motor desta tela tem o virabrequim em (640, 276): 26 mm à frente e 6,6 mm abaixo do lugar que ele tem na área Carenagens (desloca, em ajustes-pop110-2024.mjs)."""
import sys,os,numpy as np,trimesh,manifold3d as m3
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import moto
from forma import *
import fotos
N={};X,Y=640.,276.
A=moto.abre('carenagens/pop110-2016.js');F=moto.abre('freios/pop110-2016/modelo.js')
def poe(id,mat,m,quina=35):
    v,i=m if isinstance(m,tuple) else malha(m);p,q,t=normais(v,i,quina);N[id]=dict(v=p,q=q,i=t,mat=mat)
def soma(*ms):
    V,I,k=[],[],0
    for v,i in ms:V.append(v);I.append(i+k);k+=len(v)
    return np.concatenate(V),np.concatenate(I)
def partes(M,n): return trimesh.Trimesh(M[n]['v'],M[n]['i'],process=True).split(only_watertight=False)
def s_(t):
    for tol in(1e-3,.06,.2):
        k=trimesh.Trimesh(np.round(t.vertices/tol)*tol,t.faces,process=True);k.update_faces(k.nondegenerate_faces());k.fill_holes();k.fix_normals()
        try:return solido(k.vertices,k.faces,1e-4)
        except Exception:pass
    raise Exception('malha aberta: %d triângulos'%len(t.faces))
esp=lambda m:m.mirror((0,0,1))                       # o mesmo do outro lado
R=lambda x,y,z=0:(X+x,Y+y,z)                          # medidas do motor, a partir do virabrequim
SUP,MEIO,BAIXO=R(-45.6,94.8),R(-159.9,48.3),R(-178.5,-66.3)   # três furos do motor
PIV=(448,285)

# ---------- Quadro ----------
def quadro():
    L=[]
    for c in partes(A,'r_quadro'):
        b=c.bounds.round();n=len(c.faces)
        if n in(324,160,72,48):continue               # abas soltas embaixo da espinha, haste da buzina, travessas da balança e do meio (o tanque passa ali)
        if n==312 and b[0][1]<240 and b[0][2]<0:continue   # o tubo de descida do lado esquerdo é refeito: a corrente passa por fora dele
        if b[0][0]<200:                              # estreita o quadro onde a rabeta e a lateral se encontram: o tubo passa por dentro da dobra delas
            w=lambda a,z,x:np.clip((x-a)/(z-a),0,1)**2*(3-2*np.clip((x-a)/(z-a),0,1));v=c.vertices.copy();x=v[:,0];v[:,2]-=np.sign(v[:,2])*(abs(v[:,2])>40)*17*w(145,195,x)*(1-w(222,300,x));c=trimesh.Trimesh(v,c.faces,process=False)
        if b[1][0]>470 and b[0][0]<600:                # abre os dois tubos de cima para a bateria, que vai atravessada
            w=lambda a,z,x:np.clip((x-a)/(z-a),0,1)**2*(3-2*np.clip((x-a)/(z-a),0,1));v=c.vertices.copy();x=v[:,0];v[:,2]+=np.sign(v[:,2])*(abs(v[:,2])>42)*(v[:,1]>505)*7.5*w(455,495,x)*(1-w(585,625,x));c=trimesh.Trimesh(v,c.faces,process=False)
        m=s_(c)
        if n==836:m=m-cil((1034,540,0),(854,900,0),30)   # a espinha para na caixa de direção
        if n==312 and b[0][1]<240:                   # tubos que descem até a balança: param na chapa
            m=m-caixa((400,150,-200),(600,268,200))
            for s in(1,-1):m=m-cil((*PIV,s*79),(*PIV,s*130),22)
        L.append(m)
    L.append(tubo([(540,488,-22),(520,452,-33),(500,420,-42),(481,385,-48),(464,350,-51),(453,318,-51),(448,285,-51)],13.5,24,suav=True,passo=9))
    L.append(tubo([(498,416,-42),(474,440,-74),(456,459,-86)],10,18,raio=20))
    # chapas da balança, por dentro dela, e a travessa que as une
    pe=[(428,300),(438,314),(454,314),(464,298),(464,272),(454,258),(438,258),(428,272)]
    L.append(chapa(pe,-66,-60,4,[(*PIV,8.2)]));L.append(cil((*PIV,-79),(*PIV,-50),12)-cil((*PIV,-90),(*PIV,-40),8.2))
    pl=[(428,302),(440,318),(462,322),(474,300),(481,262),(481,182),(470,176),(446,178),(441,206),(424,208),(424,220),(438,226),(434,262),(428,276)]
    for s in(1,):
        z=sorted((s*72,s*78));L.append(chapa(pl,*z,4,[(*PIV,8.2)]))
        L.append(uniao(cil((*PIV,s*60),(*PIV,s*79),15)-cil((*PIV,s*55),(*PIV,s*85),8.2)))
    L.append(tubo([(*PIV,-73),(*PIV,73)],15,24)-tubo([(*PIV,-90),(*PIV,90)],8.2,24))
    # orelhas de trás do motor: abraçam os dois furos
    e=[(436,300),(452,302),(470,322),(476,334),(488,332),(491,320),(478,304),(464,290),(462,262),(466,226),(474,214),(470,201),(455,198),(449,210),(446,240),(434,270)]
    for z in((-37,-31),(23,29)):L.append(chapa(e,*z,3,[(MEIO[0],MEIO[1],5.3),(BAIXO[0],BAIXO[1],5.3),(*PIV,8.2)]))
    # suporte de cima do motor, soldado na espinha
    h=[(566,478),(576,430),(581,385),(583,367),(589,361),(598,362),(602,372),(605,395),(612,412),(628,452),(632,482)]
    for z in((-42,-36),(43,49)):L.append(chapa(h,*z,4,[(SUP[0],SUP[1],5.3)]))
    L.append(caixa((578,466,-42),(628,476,49)))
    # suporte da buzina e da bobina: peça em C embaixo da espinha
    L.append(uniao(caixa((818,540,-17),(866,543.5,17)),caixa((818,540,-17),(822,572,17)),caixa((862.5,498,-8),(866,543,8)))-cil((850,505,0),(880,505,0),4.2))
    # travessas que seguram bateria, caixa de ar e tanque
    L.append(tubo([(618,549,-54),(618,512,-34),(618,512,34),(618,549,54)],6,12,raio=14)-caixa((595,518,-47),(618,640,47)))
    L.append(tubo([(396,506,-90),(390,488,-62),(390,488,62),(396,506,90)],6,12,raio=12))
    L.append(tubo([(190,664,-88),(190,648,-66),(190,648,66),(190,664,88)],6,12,raio=10))
    # chapinha do freio combinado e gancho da mola do pedal
    L.append(uniao(cil((468,190,77),(468,190,88),7),cil((430,214,77),(430,214,104),3.5,n=16)))
    # olhais da dobradiça do banco
    L.append(uniao(*[tira([(601,556),(590,628)],15,*sorted((s*32.6,s*36.6)),[(590,628,4.2)]) for s in(1,-1)]))
    # chapinha soldada que segura o relé das setas (lugar: manual, p. 1-19; a chapinha é estimada). O fusível secundário vai no suporte do sensor de inclinação
    liga=lambda a,b:Manifold.batch_hull([caixa(*a),caixa(*b)])
    L+=[liga(((399,590,70),(413,597,75)),((399,577,81),(413,585,84.2)))]
    poe('n_quadro','preto_brilho',uniao(L))
    # talão do pneu de trás, encostado na aba do aro; arruela do eixo da balança; garfo e pino do manete da embreagem
    ta=Manifold.revolve(poli([(176,25.3),(185,25.3),(184.6,28.4),(178.5,30)]),96).translate((0,259,0));poe('n_talao_tras','borracha',uniao(ta,ta.mirror((0,0,1))))
    poe('n_arruela_balanca','zinco',cil((448,285,-123.6),(448,285,-116.8),13,n=36)-cil((448,285,-130),(448,285,-110),7.2,n=24))
    for l,s in(('e',-1),('d',1)):poe('n_garfo_manete_'+l,'preto_fosco',uniao(*[Manifold.batch_hull([cil((860.3,y,s*216),(860.3,y+3,s*216),8.6,n=24),cil((840,y0,s*214),(840,y0+4,s*214),7,n=20)]) for y,y0 in((985.2,984),(956.6,966))],cil((860.3,956.6,s*216),(860.3,988,s*216),3.6,n=16)))
    # o lado direito tem ainda a ponta do manete em volta do pino e a orelha onde rosqueia o terminal do cabo do freio
    u=np.array((-.15,.59,.79));u/=np.linalg.norm(u);p=np.array((866.,975.1,203.));g=N['n_garfo_manete_d'];poe('n_garfo_manete_d','preto_fosco',soma((g['v'],g['i']),malha(cil((860.3,966,216),(860.3,984,216),7.6,n=24)),malha(Manifold.batch_hull([cil(p-u,p+u*5,7.6,n=24),caixa((838,968,205.5),(858,986,211))]))))
    poe('n_suporte_fusivel','zinco',uniao(liga(((672,556,37.5),(688,570,39.9)),((694,580,20),(697,592,24))),liga(((694,580,20),(697,592,24)),((716,604,2),(727,616,4)))))
    # parafusos do motor
    f=[]
    f.append(uniao(paraf((SUP[0],SUP[1],-42),(0,0,-1),102,5,8.5,6),porca((SUP[0],SUP[1],49),(0,0,1),5)))
    for p in(MEIO,BAIXO):f.append(uniao(paraf((p[0],p[1],-37),(0,0,-1),76,5,8.5,6),porca((p[0],p[1],29),(0,0,1),5)))
    for k,m in zip(('cima','meio','baixo'),f):poe('n_paraf_motor_'+k,'zinco',m)
# ---------- Suporte das pedaleiras ----------
def pedaleiras():
    L=[]
    for s in(1,-1):
        # no lado esquerdo a barra vai mais para a frente, para o descanso ter lugar
        c=[(538,160,0),(538,160,96),(551,160,150),(560,164,160),(580,200,174),(588,222,184),(588,222,199),(584.3,214.6,291)] if s>0 else [(538,160,0),(538,160,-46),(568,160,-88),(572,164,-158),(582,200,-174),(588,222,-184),(588,222,-199),(584.3,214.6,-291)]
        L.append(tubo(c,10.5,18,raio=[40,40,20,20,16,16]));L.append(cil((588,222,s*197),(588,222,s*200),18))
    # chapa que prende embaixo do motor, com o apoio do descanso
    L.append(uniao(caixa((512,168,-60),(566,172,44))-caixa((526,160,-34),(552,180,20)),*[cz(x,0,0,1,1) if 0 else cil((x,168,z),(x,y,z),9) for x,z,y in((524,-48,183),(556,-48,183),(524,34,183),(556,34,183))]))
    L.append(uniao(caixa((516,160,-62),(560,172,-56)),caixa((516,158,20),(560,172,24)),caixa((522,154,-88),(552,166,-83))))
    # orelha do descanso lateral
    L.append(chapa([(508,156),(512,200),(536,204),(548,186),(552,152)],-88,-83.4,5,[(526,184.5,5)]))
    poe('r_barra_pedaleira','preto_brilho',uniao(L))
    poe('n_paraf_barra','zinco',uniao(*[paraf((x,168,z),(0,-1,0),17,4,7,5) for x in(524,556) for z in(-48,34)]))
# ---------- Tanque, tampa e mangueira ----------
def tanque():
    c=[(222,528),(262,512),(300,503),(366,503),(374,512),(374,628),(366,640),(300,652),(236,655),(222,646)]
    corpo=arred(poli(c),12).extrude(128).translate((0,0,-64));cun=CrossSection.batch_hull([CrossSection.circle(16,28).translate((x,z)) for x,z in((238,-48),(238,48),(358,-48),(358,48))]).extrude(200)
    cun=cun.transform(np.array([[1,0,0,0],[0,0,1,490],[0,-1,0,0]],float));t=(corpo^cun)
    aba=arred(poli(c).offset(5,m3.JoinType.Round,2,20),8).extrude(4).translate((0,0,-2));boca=cil((255,640,0),(254,657,0),27)
    t=uniao(t,aba,boca)+uniao(*[caixa((x-9,540,s*60),(x+9,560,s*74)) for x in() for s in(1,-1)])
    # orelhas presas nas travessas do quadro
    t=t+uniao(caixa((180,654,-22),(246,657,22)),caixa((352,494,-20),(366,512,20)),caixa((352,494,-20),(393,497,20)))
    poe('n_tanque','preto',t)
    o=np.array([254.,656.4,0.]);d=np.array([-.047,.9989,0.]);g=[]
    for k in range(14):a=2*np.pi*k/14;g.append(cil(o+d*1+np.array([.9989*np.cos(a),.047*np.cos(a),np.sin(a)])*31,o+d*11+np.array([.9989*np.cos(a),.047*np.cos(a),np.sin(a)])*31,3,n=8))
    poe('n_tampa_tanque','preto_fosco',uniao(cil(o,o+d*11,31,n=48),cil(o+d*11,o+d*13.5,31,27,n=48),cil(o+d*13.5,o+d*15,14,12,n=24),*g))
# ---------- Caixa do filtro de ar e da bateria ----------
def filtro():
    x0,x1,z=394,486,54;y0,y1=496,592
    fora=arred(CrossSection.square((x1-x0,2*z)).translate((x0,-z)),10);g=lambda cs,a,b:cs.extrude(b-a).transform(np.array([[1,0,0,0],[0,0,1,a],[0,-1,0,0]],float))
    cx=g(fora,y0,y1)-g(fora.offset(-2.6),y0+3,y1+1);aba=g(fora.offset(5),y1-5,y1)-g(fora.offset(-2.6),y1-9,y1+1)
    nerv=uniao(*[caixa((x-1.5,y0+6,s*(z-1)),(x+1.5,y1-6,s*(z+3))) for x in(415,440,465) for s in(1,-1)])
    dreno=cil((430,480,20),(430,498,20),5)-cil((430,479,20),(430,500,20),3)
    ent=cil((464,503,-30),(470,470,-38),21,n=36)-cil((463,506,-29),(471,466,-39),18,n=36)
    furos=cil((463.3,507,-29),(466,490,-32.6),18,n=36)
    poe('n_caixa_filtro','preto_fosco',(uniao(cx,aba,nerv)-furos)+ent-cil((463,509,-28.8),(471,466,-39),18,n=36)+dreno)
    chp=g(fora.offset(-4),548,550)-uniao(*[cil((x,540,q),(x,555,q),4.2,n=10) for x in range(408,480,13) for q in range(-42,43,12)]);poe('n_chapa_filtro','zinco',chp+uniao(*[caixa((x,540,s*48),(x+8,549,s*50)) for x in(410,460) for s in(1,-1)]))
    # elemento: papel dobrado dentro de um quadro de borracha
    q=[(401,553)];xs=np.arange(404,477,4.)
    for k,x in enumerate(xs):q.append((x,553 if k%2==0 else 580))
    q+=[(479,553)];sup=[(x,y+2.4) for x,y in q[::-1]];pap=poli(q+sup).extrude(90).translate((0,0,-45))
    poe('n_elemento_ar','papel_filtro',pap);poe('n_elemento_quadro','preto_fosco',g(fora.offset(-3.4),580,591.8)-g(fora.offset(-10),570,599))
    # tampa com o condutor e seis parafusos
    ps=[(400,-49),(440,-56.5),(480,-49),(400,49),(440,56.5),(480,49)]
    tp=uniao(g(fora.offset(5),y1+.4,y1+4),g(fora.offset(-2),y1+3,y1+13),*[cil((x,y1+.4,q),(x,y1+4,q),5.2,n=16) for x,q in ps])
    tp=tp-g(fora.offset(-4.6),y1-1,y1+10.5)-cil((462,580,20),(462,620,20),17,n=32);poe('n_tampa_filtro','preto_fosco',tp)
    poe('n_paraf_tampa_filtro','zinco',uniao(*[(cil((x,y1-9,q),(x,y1+4,q),2.2,n=10)+cil((x,y1+4,q),(x,y1+7,q),5,4,n=18))-caixa((x-3,y1+6,q-.6),(x+3,y1+8,q+.6))-caixa((x-.6,y1+6,q-3),(x+.6,y1+8,q+3)) for x,q in ps]))
    co=[(16.6,598)]+[p for k in range(4) for p in((21,604+k*5),(17.5,606.5+k*5))]+[(22,625),(22,629),(17,629),(14.5,620),(14,598)]
    poe('n_condutor_ar','borracha',Manifold.revolve(poli(co),36).transform(np.array([[1,0,0,462],[0,0,1,0],[0,-1,0,20]],float)))
    # compartimento da bateria
    b0,b1,w=496,575,57.5;f=arred(CrossSection.square((b1-b0,2*w)).translate((b0,-w)),6)
    cb=g(f,524,606)-g(f.offset(-2.2),526,640)
    cb=cb+uniao(caixa((484,601,-14),(498,604,14)),*[caixa((x,528,s*(w-1)),(x+3,602,s*(w+1.6))) for x in(515,550) for s in(1,-1)])
    cb=cb-caixa((490,599,27),(500.5,612,48))        # rebaixo na borda, por onde passa o cabo do positivo
    poe('n_caixa_bateria','preto_fosco',cb);poe('n_cinta_bateria','borracha',tubo([(545,534,60),(545,609,60),(545,613,48),(545,613,-48),(545,609,-60),(545,534,-60)],2.2,10,raio=6))
# ---------- Mangueira do filtro ao corpo do acelerador ----------
def mangueira():
    # câmara de ressonância, em cima da mangueira, e a ligação com ela
    h=Manifold.batch_hull([bola((x,y,z),q,20) for x,y,z,q in((722,488,-44,9),(722,497,-44,9),(700,476,-40,8),(700,503,-40,8),(700,476,-62,8),(700,503,-62,8),(640,480,-50,8),(640,505,-50,8),(640,480,-68,8),(640,505,-68,8),(628,486,-60,7))])
    poe('n_ressonador','plastico_tras',uniao(h,cil((664,480,-56),(656,452,-52),8.5,n=20)));poe('n_bracadeira_ressonador','zinco',cil((661.2,470.3,-54.6),(659.4,464,-53.7),10.5,n=24)-cil((662,473,-55),(658.6,461,-53.3),8.6,n=24))
def cabos():
    # mangueira de combustível: da bomba, por fora da caixa de ar, até o bico injetor
    poe('n_mangueira_comb','borracha',tubo([(349.2,657.3,42),(350.5,658.5,50),(357,664,58),(367,670,55),(376,674.5,38),(379,675,12),(379,674.5,-20),(382,655,-48),(384,610,-61),(385,560,-64),(392,515,-66),(420,492,-67),(470,489,-74),(540,488,-72),(600,484,-59),(630,473,-55),(646,467,-48),(662,461,-34),(690,460,-17),(735,455,2),(758,453.2,7.6),(782,453,8.3)],5.6,12,suav=True,passo=9))
    ext=lambda c,p:(tubo(c,p,10,suav=True,passo=11))
    # acelerador: da manopla direita ao suporte no corpo do acelerador
    y0,y1=R(112,172,0)[1],R(112,166,0)[1];x=R(112.5,0)[0]
    for id,z,d in(('a',9,0),('b',21,1)):
        poe('n_cabo_acel_'+id,'borracha',ext([(824-3*d,960-6*d,222),(848-3*d,946-7*d,180),(868-4*d,929-7*d,150),(883-3*d,907-8*d,120),(895-2*d,882-8*d,90),(904+1*d,858-5*d,68+4*d),(911+6*d,830,63+5*d),(908+6*d,795,63+6*d),(900+3*d,755,58+7*d),(886+3*d,712,50+8*d),(868+4*d,655,45+8*d),(836+4*d,600,45+8*d),(796+2*d,524,36+8*d),(768+4*d,480,20+9*d),(756,462,z),(753,452,z)],3))
    # embreagem: do manete esquerdo ao braço no motor, com regulagem no suporte
    a,b=np.array(R(-32,102,77)),np.array(R(-79,82,118))
    poe('n_cabo_embreagem','borracha',ext([(831,968,-216),(867,966,-180),(886,952,-150),(899,928,-120),(903,893,-90),(907,863,-66),(912,830,-64),(909,795,-62),(899,764,-52),(886,746,-26),(877,741,6),(868,726,46),(852,686,59),(838,640,63),(818,600,62),(776,535,60),(706,466,58),(652,408,77),(a+(a-b)*.24).tolist()],3.4))
    u=(b-a)/np.linalg.norm(b-a);poe('n_ponta_embreagem','zinco',uniao(cil(a-u*14,a+u*12,3.4,n=14),cil(a-u*8,a-u*4,7,n=6),cil(a+u*4,a+u*8,7,n=6),cil(a,b,1,n=8),cil(b-(0,5,0),b+np.array((0,5,0)),3.2,n=14)));poe('n_sanfona_embreagem','borracha',uniao(*[cil(a+u*(12+k*4),a+u*(16+k*4),4.6,3.4,n=14) for k in range(5)]))
    # velocímetro
    poe('n_cabo_velocimetro','borracha',ext([(946,853,-36),(957,834,-38),(970,805,-40),(977,768,-39),(974,728,-37),(970,690,-45),(969,643,-52),(972,600,-60),(980,540,-66),(992,470,-70),(1015,390,-73),(1050,320,-77),(1133,287,-74),(1178,284,-62),(1212,281,-46)],3.4))
    # freio combinado: do suporte no lado direito, por baixo da espinha, até o braço do freio da frente
    poe('n_cabo_cbs','borracha',ext([(478,262,95),(479,300,98),(484,352,99),(498,402,93),(524,436,83),(560,455,76),(600,467,72),(650,478,67),(700,493,54),(738,493,14),(766,498,-30),(806,535,-50),(860,600,-56),(900,680,-58),(934,712,-60),(960,692,-62),(966,645,-63),(968,600,-70),(973,540,-75),(985,470,-80),(1005,400,-87),(1034,334,-89),(1074,276,-88),(1118,234,-78),(1166,215.1,-62.5)],3.2))
    # do manete da frente: desce com os cabos do acelerador e passa por trás do tubo da direção
    poe('n_cabo_manete','borracha',ext([(868.4,966,197),(870,957,183),(872,944,163),(883,917,130),(897,892,101),(909,866,84),(919,832,76),(908,802,80),(886,782,68),(871,770,40),(868,766,10),(874,757,-18),(896,732,-45),(925,716,-64),(948,688,-74),(956,645,-75),(961,600,-80),(966,540,-86),(979,470,-91),(999,400,-98),(1028,334,-98),(1066,296,-99),(1112,258,-74),(1174,240.7,-48.7)],3.2))
# ---------- Freio combinado na roda da frente: braço duplo, com os dois cabos ----------
def freio_frente():
    c=(1256.8,320.4);p1,p2=(1284,246),(1290,213);cor=[(c[0]-13,c[1]+4),(c[0]-4,c[1]+13),(c[0]+10,c[1]+8),(1277,287),(1290,263),(1299,237),(1300,209),(1294,201),(1283,202),(1277,212),(1275,240),(1267,264),(c[0]-10,c[1]-10)]
    z0=-46;L=[chapa(cor,z0-2.4,z0,4,[(*c,6.2),(*p1,4.2),(*p2,4.2)]),chapa(cor[3:12],z0-20,z0-17.6,3,[(*p1,4.2),(*p2,4.2)]),caixa((1270,266,z0-20),(1281,280,z0))-caixa((1200,200,z0-17.6),(1277,300,z0-2.4))]
    L.append(cil((*c,z0-4),(*c,z0-2),9)-cil((*c,z0-9),(*c,z0+9),6.2));poe('r_braco_freio_diant','zinco',uniao(L))
    # um cabo em cada pino
    for (x,y),n,ini,z in((p1,'manete',(1180,241),-49),(p2,'cbs',(1172,215),-62)):
        zc=z0-10;q=np.array([*ini,z],float);e=np.array([x,y,zc],float);u=(e-q)/np.linalg.norm(e-q);m=uniao(cil(q-u*4,q+u*22,3.6,n=14),cil(q+u*6,q+u*10,6.5,n=6),cil(q+u*17,q+u*21,6.5,n=6),cil(q+u*20,e+u*20,2,n=10),cil((x,y,zc-11),(x,y,zc+11),4,n=16),cil((x,y,zc-6),(x,y,zc+6),6.4,n=20),cil(e+u*7,e+u*15,6,n=6))
        poe('n_ponta_cabo_'+n,'zinco',m+mola(q+u*(90 if n=='manete' else 98),e-u*7,4.6,.9,6,5,2,10))
    # guia dos dois cabos, no espelho
    poe('n_guia_cabos','fundido',uniao(caixa((1186,205,-72),(1192,254,-44)),caixa((1188,226,-56),(1206,256,-44)))-cil((1170,240.5,-48.4),(1210,242.4,-50.8),3.9)-cil((1160,215.2,-62.5),(1210,214.4,-61),3.9))
# ---------- Freio combinado: pedal, eixo, suporte, ligação e vareta ----------
def freio_pe():
    c=(505,160);poe('n_eixo_pedal','inox',uniao(cil((*c,88),(*c,152),7.5,n=24),cil((*c,150.2),(*c,152.4),10.5,n=24),cil((*c,84),(*c,88.2),12,n=24)))
    cubo=cil((*c,95),(*c,150),12.5,n=28)-cil((*c,90),(*c,175),7.6,n=24);br=tira([c,(486,196),(470,228)],17,95,100,[(470,228,4.2),(480,212,2.2),(*c,7.6)])
    tb=varre(curva([(503,156,144),(530,143,150),(600,130,159),(672,124,167),(704,150,172),(700,200,180),(695,246,186)],[40,60,60,26,60],4),lambda t:ret(np.interp(t,[0,.1,.5,1],[17,19,21,24]),7.6,3.2))
    sola=Manifold.batch_hull([caixa((683,246,164),(706,249,206)),caixa((688,240,168),(712,243,202))]).rotate((0,0,0))
    est=uniao(*[Manifold.cube((3,2.4,3),True).rotate((0,45,0)).translate((x,249.6,z)) for x in np.arange(686,705,5.) for z in np.arange(168,204,5.)])
    poe('n_pedal_freio','inox',uniao(cubo,br,tb,sola,est)-cil((*c,80),(*c,180),7.6,n=24))
    # chapa em C presa no quadro
    C=[(468,190),(474,202),(474,236),(470,250),(470,262)];poe('n_suporte_cbs','preto_fosco',uniao(tira(C,13,88,91,[(468,190,4.2)]),caixa((470,258,90),(486,262,101))-cil((478,250,95),(478,270,95),3.4),cil((470,228,91),(470,228,93),0.1)))
    poe('n_paraf_suporte_cbs','zinco',paraf((468,190,91),(0,0,1),14,4,6,4))
    # chapinhas, pinos e a haste que puxa o cabo
    l=lambda p,z,w,f:tira(p,w,z,z+2.4,f);poe('n_ligacao_cbs','zinco',uniao(l([(470,228),(457,240)],91.6,13,[]),l([(470,228),(457,240)],101,13,[]),cil((470,228,90.8),(470,228,106),4,n=16),cil((457,240,90.8),(457,240,105),4,n=16),l([(470,228),(478,238)],103.5,9,[]),cil((478,238,92),(478,238,108),2.4,n=14),cil((478,238,95),(478,262,95),1.1,n=8),cil((478,235,92.4),(478,235,97.6),3.8,n=16)))
    poe('n_mola_cbs','mola_aco',mola((478,241,95),(478,258,95),3.4,.8,6,6,1))
    poe('n_mola_pedal','mola_aco',mola((480,212,102),(430,214,101),4,.9,14,6,7,12))
    a,b=np.array((457,240,98.)),np.array((-28,201,52.));u=(b-a)/np.linalg.norm(b-a)
    poe('n_vareta','zinco',uniao(cil(a,b+u*20,2.8,n=12),cil(a-(0,0,3),a+np.array((0,0,2.8)),6.4,n=20)))
# ---------- Escapamento ----------
def escape():
    sil=[(np.array(c.vertices),np.array(c.faces)) for c in partes(A,'r_escape_v16') if len(c.faces)!=644];o=np.array(R(180,-27.4,0));
    P=[o+(0,-1,0),o+(0,-24,0),(812,201,4),(792,184,22),(752,178,56),(722,177,86),(664,177,99),(600,181,107),(545,187,113),(505,191.5,120.5),(488,193,122)]
    cano=tubo(P,13,24,raio=[30,26,40,60,70,80,120,120,80],passo=5);ab=cil(o+(0,-6,0),o,18.5,n=40)
    # o abafador começa numa ponta reta, com ombro curto, e o cano entra na luva dele, com um anel saltado na emenda
    E=np.array([(340,236,143.5),(400,211,135),(440,202.6,129.6),(470,197,125.4),(501,193,121.6)]);k=lambda t:np.interp(t,[0,1],[340,501])
    P0=[340,400,434,440,446,451,454,480,482,489,491,501];boca=varre([[x,*(np.interp(x,E[:,0],E[:,q]) for q in(1,2))] for x in np.r_[np.arange(340,436,8),np.arange(436,456,2),np.arange(456,502,2.5)]],lambda t:roda(np.interp(k(t),P0,[33.4,31.4,30.4,29.4,25.6,20.2,17,17,19.4,19.4,16.4,15.4]),40,np.interp(k(t),P0,[28.4,28.4,29,28.2,25,20.2,17,17,19.4,19.4,16.4,15.4])))
    sup=uniao(cil((452,196,86),(452,198,112),9,n=20))
    def fora(v,q=None):
        v=v.copy();k=np.clip((488-v[:,0])/488,0,1.3);c=122+(v[:,0]-488)*0+30*np.clip((488-v[:,0])/300,0,1);v[:,2]=c+(v[:,2]-c)*(1-.07*np.minimum(k*3,1))+36*k;return v
    sil=[(fora(v),i) for v,i in sil];p=A['r_protetor_escape_v16'];N['n_protetor_escape']=dict(p,v=fora(p['v']))
    # cada parafuso do protetor anda inteiro, até a cabeça encostar na chapa
    p=A['r_paraf_protetor_v16'];v=p['v'].copy();T=trimesh.Trimesh(N['n_protetor_escape']['v'],N['n_protetor_escape']['i'],process=False)
    for k in(v[:,0]<40,v[:,0]>=40):
        c=(v[k].min(0)+v[k].max(0))/2;q=T.vertices[np.hypot(*(T.vertices[:,:2]-c[:2]).T)<14];alvo=trimesh.proximity.closest_point(T,[c+(0,0,60)])[0][0];v[k]+=(0,0,alvo[2]-c[2]+1)
    N['n_paraf_protetor']=dict(p,v=v)
    poe('n_escape','escape_pop',soma(malha(uniao(cano,ab,sup,boca)-cil(o+(0,-30,0),o+(0,2,0),10.6,n=30)-cil((452,196,60),(452,196,104),4.2,n=16)),*sil))
    est=[(o[0]-1.5,s*27) for s in(1,-1)]
    ch=(CrossSection.batch_hull([CrossSection.circle(10,24).translate((-1.5,s*27)) for s in(1,-1)])+CrossSection.circle(24,40)).extrude(8).transform(np.array([[1,0,0,o[0]],[0,0,1,o[1]-14.2],[0,-1,0,0]],float))
    poe('n_flange_escape','preto',ch-cil(o-(0,20,0),o,13.4,n=30)-cil(o-(0,6.2,0),o,18.8,n=40)-uniao(*[cil((x,200,z),(x,300,z),4.4,n=16) for x,z in est]))
    poe('n_porcas_escape','zinco',uniao(*[uniao(cil((x,o[1]-24,z),(x,o[1]+6,z),4,n=16),cil((x,o[1]-22,z),(x,o[1]-14.4,z),7,n=6),cil((x,o[1]-15.8,z),(x,o[1]-14.4,z),8.4,n=24)) for x,z in est]))
    poe('n_paraf_escape','zinco',paraf((452,196,71),(0,0,-1),30,4,7,5.5))
# ---------- Corrente 428 (passo 12,7) e capa ----------
def corrente():
    a,b=np.array((X-117.2,Y)),np.array((0.,259.));ra,rb=6.35/np.sin(np.pi/14),6.35/np.sin(np.pi/34);z=-74.8;Z=lambda x:-3*min(max(x/(X-117.2),0),1);n=108;d=a-b;D=np.linalg.norm(d);f=np.arcsin((rb-ra)/D);u=d/D
    g=lambda t:np.array((u[0]*np.cos(t)-u[1]*np.sin(t),u[0]*np.sin(t)+u[1]*np.cos(t)));t1=np.pi/2-f;S0,S1=b+g(t1)*rb,a+g(t1)*ra;I0,I1=a+g(-t1)*ra,b+g(-t1)*rb
    def linha(sag):
        ang=lambda c,r,t0,t1,k:[c+g(t)*r for t in np.linspace(t0,t1,k)];q=ang(a,ra,t1,-t1,40);k=np.linspace(0,1,80)[1:-1,None];w=I1-I0;baixo=I0+k*w+np.array((0,-1))*4*sag*k*(1-k)
        return np.vstack([S0+(S1-S0)*np.linspace(0,1,80)[:-1,None],q,baixo,ang(b,rb,-t1,-(2*np.pi-t1),90)[:-1]])
    comp=lambda L:np.linalg.norm(np.diff(np.vstack([L,L[:1]]),axis=0),axis=1).sum();lo,hi=0,140
    p=12.7
    for _ in range(40):
        m=(lo+hi)/2
        if comp(linha(m))<n*p:lo=m
        else:hi=m
    if lo>34:                                       # folga demais: usa 106 elos e o passo que dá 32 mm de barriga
        n=106;lo=30;p=comp(linha(lo))/n
    L=np.vstack([linha(lo),linha(lo)[:1]]);s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(L,axis=0),axis=1))];Q=np.stack([np.interp(np.arange(n)*s[-1]/n,s,L[:,e]) for e in(0,1)],1);print('corrente:',n,'elos, passo',round(p,2),'barriga',round(lo))
    def elo(p,q,z0,z1,h,seg=7):
        w=(q-p)/np.linalg.norm(q-p);v=np.array((-w[1],w[0]));c=[]
        for o,s in((q,1),(p,-1)):
            for k in range(seg):t=-np.pi/2+np.pi*k/(seg-1);c.append(o+s*(w*np.cos(t)+v*np.sin(t))*h)
        m=(p+q)/2;c=c[:seg]+[m+v*h*.72]+c[seg:]+[m-v*h*.72];return CrossSection([[tuple(map(float,x)) for x in c]]).extrude(z1-z0).translate((0,0,z0))
    ch,rol=[],[]
    for k in range(n):
        p0,p1=Q[k],Q[(k+1)%n]
        if k%2:ch+=[elo(p0,p1,z-7.3,z-5.7,5.8),elo(p0,p1,z+5.7,z+7.3,5.8)]
        else:ch+=[elo(p0,p1,z-5.4,z-3.9,5.8),elo(p0,p1,z+3.9,z+5.4,5.8)]
        rol.append(uniao(cz(*p0,z-3.8,z+3.8,4.2,8),cz(*p0,z-8.2,z+8.2,2,6)))
    V,I,k=[],[],0
    for m in ch+rol:v,i=malha(m);v[:,2]+=Z(v[:,0].mean());V.append(v);I.append(i+k);k+=len(v)
    p,q,t=normais(np.concatenate(V),np.concatenate(I),30);N['n_corrente']=dict(v=p,q=q,i=t,mat='aco_escuro')
    k=min([j for j in range(1,n,2)],key=lambda j:abs((Q[j]+Q[(j+1)%n])[0]/2-330)+(1e3 if (Q[j]+Q[(j+1)%n])[1]/2<285 else 0));p0,p1=Q[k],Q[(k+1)%n];w=(p1-p0)/np.linalg.norm(p1-p0)
    poe('n_emenda','zinco',uniao(elo(p0,p1,z-9.6,z-8.3,6.2),elo(p0,p1,z-10.9,z-9.7,4.4),cz(*p0,z-11,z-8,2.2,10),cz(*p1,z-11,z-8,2.2,10)).translate((0,0,Z(p0[0]))))
# ---------- Cobertura do corpo central: as duas abas pretas embaixo do banco ----------
def cobertura():
    q=[(505,441),(445,443),(438,452),(418,464),(378,492),(338,522),(308,545),(290,532),(305,505),(340,468),(380,436),(410,418),(431,411),(470,425)]
    for s,n in((1,'d'),(-1,'e')):poe('n_cobertura_'+n,'preto_fosco',uniao(chapa(q,*sorted((s*95,s*98)),5),cil((404,476,s*88),(404,476,s*99.5),6,n=16),cil((326,526,s*84),(326,526,s*99.5),6,n=16)))
# ---------- Chave, base do banco ----------
def chave():
    o=np.array((949.5,892.5,78.));d=np.array((-.7,.71,0));d/=np.linalg.norm(d);u=np.array((0,0,1.));w=np.cross(d,u);tr=lambda m:leva(m,w,u,d,o)
    cab=arred(CrossSection.square((22,24)).translate((-11,12)),5)-CrossSection.circle(3,16).translate((0,29));cab=cab.extrude(5).translate((0,0,-2.5)).transform(np.array([[0,0,1,0],[1,0,0,0],[0,1,0,0]],float))
    poe('n_chave','preto',tr(cab));poe('n_chave_lamina','zinco',tr(Manifold.cube((2,7.5,22),True).translate((0,0,5))))
def tampo():
    # as laterais seguem por baixo da ponta do banco, até a peça preta da frente dele (foto de 2019)
    xs=[601.5,608,620,630,640,648,655,660,664,667];yc=[617.4,617.5,617.8,618.3,619.6,621.8,625.2,628.6,631.6,634.6];yr=[620.2,619.8,618.6,619.2,620.6,623.2,626.6,629,632,634.6];zr=[45.8,46,47.6,49,50.4,51.4,52,51.2,38,20]
    qs=np.r_[np.linspace(0,.8,9),.86,.9,.94,.97,1]
    for l,s in(('d',1),('e',-1)):
        cel=[];P=[[(x,(1-q**8)*a+q**8*b-.5,s*(.3+(z-.3)*q)) for q in qs] for x,a,b,z in zip(xs,yc,yr,zr)]
        for A_,B_ in zip(P[:-1],P[1:]):
            for j in range(len(qs)-1):c=[A_[j],A_[j+1],B_[j],B_[j+1]];cel.append(fotos.casco(c+[(x,y-2.4,z) for x,y,z in c]))
        poe('n_tampo_'+l,'pintura',uniao(cel))
def banco():
    # a capa do banco encosta na lateral sem entrar nela, igual dos dois lados
    m=dict(A['r_banco']);v=m['v'].copy();l=trimesh.Trimesh(A['lateral_d']['v'],A['lateral_d']['i'],process=False)
    xs=np.arange(196,606,5.);E=[]                                                    # beira de cima da lateral: altura e z de dentro
    for x in xs:q=trimesh.intersections.mesh_plane(l,(1,0,0),(x,0,0)).reshape(-1,3);q=q[(q[:,2]>25)&(q[:,1]>560)];k=q[:,1]>q[:,1].max()-2;E.append((q[:,1].max(),q[k,2].min()))
    E=np.array(E);beira=lambda x:[np.interp(x,xs,E[:,k]) for k in(0,1)]
    # a saia do banco assenta por cima da lateral, sem entrar nela
    K=np.where((v[:,0]>196)&(v[:,0]<601)&(v[:,1]<725))[0];ye,ze=beira(v[K,0]);z=abs(v[K,2]);h=np.where(z<ze+1.5,ye,-1e9)
    p,r,_=l.ray.intersects_location(np.c_[v[K,0],np.full(len(K),760.),z],np.tile((0,-1.,0),(len(K),1)),multiple_hits=False);np.maximum.at(h,r,p[:,1]);h[(z<ze-14)|(z<30)]=-1e9
    v[K,1]=np.maximum(v[K,1],h+.9);N['r_banco']=dict(m,v=v)
    c=trimesh.Trimesh(v,m['i'],process=False)
    rab=trimesh.util.concatenate([trimesh.Trimesh(A[n]['v'],A[n]['i'],process=False) for n in('rabeta_d','rabeta_central')])
    def dentro(w,i):                                                                # a base fica por dentro da capa e da lateral
        w=w.copy();K=np.where(abs(w[:,2])>50)[0];g=np.sign(w[K,2]);lim=np.zeros(len(K))
        p,r,_=c.ray.intersects_location(np.c_[w[K,:2],np.zeros(len(K))],np.c_[np.zeros((len(K),2)),g],multiple_hits=True);np.maximum.at(lim,r,abs(p[:,2]));lim[lim<70]=999;lim-=2.5
        ye,ze=beira(w[K,0]);b=(w[K,0]>196)&(w[K,0]<550)&(w[K,1]<ye+3);lim[b]=np.minimum(lim[b],ze[b]-3)
        p,r,_=l.ray.intersects_location(np.c_[w[K,:2],np.zeros(len(K))],np.tile((0,0,1.),(len(K),1)),multiple_hits=True);d=np.full(len(K),999.);np.minimum.at(d,r,p[:,2]);k=(w[K,0]<480)&(d>80);lim[k]=np.minimum(lim[k],d[k]-2.5);w[K,2]=g*np.minimum(abs(w[K,2]),lim)
        K=np.where(w[:,0]<215)[0];h=np.full(len(K),-1e9);p,r,_=rab.ray.intersects_location(np.c_[w[K,0],np.full(len(K),830.),abs(w[K,2])],np.tile((0,-1.,0),(len(K),1)),multiple_hits=False);np.maximum.at(h,r,p[:,1]);w[K,1]=np.maximum(w[K,1],h+2);return w,i
    fotos.base_banco(poe,dentro);fotos.trava_banco(poe);fotos.cobertura_tanque(poe);fotos.ferramentas(poe);fotos.paraf_alca(poe)
# ---------- Peças das Carenagens com um acerto só para esta tela ----------
def casca():
    # por fora, as peças que mudaram no motor: saem do motor inteiro (motor.js)
    for x,mat in(('tampa_cabecote','fundido'),('tampa_esq','fundido_liso'),('abracadeira_eot','fundido'),('sensor_temperatura','preto')):
        for k,(c,v,i) in enumerate(sorted(moto.abre_motor('completa/pop110-2024/motor.js',x),key=lambda q:-len(q[2]))):p,q,t=normais(v,i,35);N['r_motor_'+x+('' if not k else '__%d'%k)]=dict(v=p,q=q,i=t,mat=mat if not k else 'zinco')
def pelas_fotos():
    # a volta da tampa do motor, com 1,6 mm de folga: o contorno dela em várias alturas
    t=N['r_motor_tampa_esq'];t=trimesh.Trimesh(t['v'],t['i'],process=False);L=[]
    for z in(-76,-84,-92,-100,-108):
        p=trimesh.intersections.mesh_plane(t,(0,0,1),(0,0,z)).reshape(-1,3)[:,:2];L.append(CrossSection.hull_points(p.tolist()).offset(1.6,m3.JoinType.Round,2,24).extrude(8.1).translate((0,0,z-(4 if z>-108 else 8))))
    folga=uniao(L)
    fotos.tampa_pinhao(poe,folga);poe('n_paraf_tampa_pinhao','zinco',uniao(paraf((523,343,-92.5),(0,0,-1),38,3,5.2,4)));fotos.capa_corrente(poe);fotos.para_barro(poe);fotos.pedal_marcha(poe);fotos.borracha(poe);fotos.garupa(poe);fotos.admissao(poe)
    # guarda-pó preto na metade de cima do amortecedor
    for s,n in((1,'d'),(-1,'e')):
        a,b=np.array((94.3,588,s*128.)),np.array((61.,470,s*120.));poe('n_capa_amort_'+n,'preto',cil(b,a,17.6,n=36)-cil(b-(a-b)*.1,b+(a-b)*.93,16.4,n=36))
def acertos():
    w=lambda a,z,x:np.clip((x-a)/(z-a),0,1)**2*(3-2*np.clip((x-a)/(z-a),0,1))
    # os dois parafusos da frente do para-lama descem até ele
    m=A['r_paraf_paralama'];v=m['v'].copy();v[v[:,0]>1075]+=(3.5,-15,0);N['n_paraf_paralama']=dict(m,v=v)
    # retrovisor: a base rosqueada no suporte do manete. Placa: os calços até o para-lama. 
    for l,s in(('d',1),('e',-1)):poe('n_base_espelho_'+l,'preto_fosco',uniao(cil((815,978,s*206),(813.6,997,s*203.8),8.2,n=6),cil((813.6,997,s*203.8),(812,1014,s*203.9),5.6,n=20)))
    poe('n_apoio_placa','preto_fosco',uniao(*[cil((-219,612.5,z),(-203,606,z),6,n=20) for z in(-66,66)]))
    # pedal de partida: a ponta de baixo entra no eixo, com o cubo, o corte e o parafuso que apertam
    v,i=A['r_pedal_partida_v16']['v'].copy(),A['r_pedal_partida_v16']['i'];k=w(245,385,v[:,1]);v+=np.stack([0*k-17,0*k+1,26-20*k],1);u=(506.,227.9)
    hub=uniao(cil((*u,131.8),(*u,152),13.5,n=36),caixa((506,216,133.5),(524,240,150.5)))-cil((*u,120),(*u,160),9.6,n=30)-caixa((506,226.7,120),(530,229.1,160));hub=hub+cil((518.5,213,142),(518.5,218,142),6.5,n=6)+cil((518.5,215,142),(518.5,243,142),3.2,n=14)
    poe('n_pedal_partida',A['r_pedal_partida_v16']['mat'],soma((v,i),malha(hub)))
FAZ=[casca,acertos,quadro,pedaleiras,pelas_fotos,tanque,filtro,mangueira,cabos,freio_frente,freio_pe,escape,corrente,cobertura,chave,banco,tampo]
if __name__=='__main__':
    for f in FAZ:f()
    moto.grava('completa/pop110-2024/novas.js','COMPLETA_NOVAS',N)
    for n,m in N.items():print(n,len(m['i']),m['v'].min(0).round().astype(int).tolist(),m['v'].max(0).round().astype(int).tolist())
