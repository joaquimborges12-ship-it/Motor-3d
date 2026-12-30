from topo import *
import re,sys
W=P                                                       # base: motor da Biz 125
Z_=lambda a,b,p=(0,0),r=1,n=48: cil((p[0],p[1],a),(p[0],p[1],b),r,n=n)
ALU=([.485,.497,.503],[.92,.5,1.,0.]);ZIN=([.8,.78,.68],[.95,.3,.2,0]);PRETO=([.022,.023,.026],[0,.6,.2,0.]);ACO=([.55,.57,.6],[1,.33,.12,.3])
out={}                                                    # id -> dict(x,n,m,c,a,off)
def cores(p,n): return p[n]['c'][0].tolist(),p[n]['a'][0].tolist()
def unidade(p,n): return p[n]['u']
def crua(p,n,f=None,novo=None):
    """peça do jeito que está no site (cor por vértice); f move os pontos"""
    q=p[n];v=q['v'] if f is None else f(q['v']);u=q['u'];out[novo or n]=dict(x=u['x'],n=u['n'],v=v,i=q['i'],c=q['c'],a=q['a'],off=u['off'],src=(p is Q and '110' or '125',n),mov=f)
def feita(id,x,n,m,ca,off): out[id]=dict(x=x,n=n,m=m,c=ca[0],a=ca[1],off=off)
ao=np.array([CT,ST,0])
anda=lambda d:(lambda v:v+ao*d)
# ---------- o que sai da Biz
KICK='pinhao_kick eixo_kick catraca_kick mola_catraca mola_kick retentor_mola_kick retentor_kick pedal_partida pedal_partida#0 pedal pedal#0'.split()
FORA=set(KICK+'protetor_dir chicote_alternador cabo_vela sensor_velocidade oring_velocidade parafuso_velocidade tensor guia_corrente corrente coroa pinhao embolo_tensor mola_embolo parafuso_tensor placa_tensor parafuso_placa_tensor acionador_tensor junta_acionador tampao_acionador oring_acionador borracha_cima borracha_baixo borracha_lado suporte_escudo_esq suporte_escudo_esq#0 suporte_escudo_dir suporte_escudo_dir#0 borracha_suporte_esq borracha_suporte_dir bucha_suporte_esq bucha_suporte_dir parafuso_suporte_esq parafuso_suporte_dir tampa_pinhao guia_pinhao buchas_tampa_pinhao biela pistao pino anel1 anel2 anel3 trava_pino1 trava_pino2 cabecote cilindro tampa_valvula_adm tampa_valvula_esc oring_valvula_adm oring_valvula_esc sensor_oxigenio sensor_temperatura arruela_eot oring_coletor coletor abracadeira corpo_acelerador parafuso_ar_lenta mola_ar_lenta oring_ar_lenta borboleta mola_borboleta suporte_cabo_acel parafuso_sup_cabo unidade_sensores injetor anel_injetor anel_injetor2 junta_injetor junta_cilindro junta_cabecote carcaca_esq carcaca_dir tampa_dir tampa_esq'.split())
FR=re.compile(r'^(parafusos_(acionador|tampa_pinhao|protetor|coletor|unidade|injetor|tampa_valvula_\w+)|prisioneiro\d|porca_cab\d|arruela_cab\d)(#\d+)?$')
CAB=re.compile(r'^(comando|embolo_comando|parafuso_embolo|arruela_longo|placa_limitadora|parafuso_limitador|mola_comando|pino_comando|came_descompressor|parafuso_coroa|balancim|valvula|eixo_bal|guia_val|oring_guia|retentor_(adm|esc)|assento_|prato_(adm|esc)|trava_(adm|esc)|regulagem|porca_reg|mola_(adm|esc)|rol_cam|tampa_lateral|oring_lateral|parafuso_longo|parafuso_lat)')
# ---------- câmbio: o eixo do pedal muda de lugar para bater com o pedal da Pop
SV=np.array([-67.8,-67.8]);SN=np.array([-40.2,-66.4])
def gira(g,c0=SV,c1=SN,ext=0):
    g=np.radians(g);R=np.array([[np.cos(g),-np.sin(g)],[np.sin(g),np.cos(g)]])
    def f(v):
        w=v.copy();q=(v[:,:2]-c0)@R.T;w[:,:2]=q+c1;return w
    return f
GAR=13.;FRE=47.
MOV={'eixo_pedal':gira(GAR),'garra_mudanca':(lambda v:gira(GAR)(v)+np.array([-1.4,4.2,0])),'mola_seletor':gira(GAR),'pino_seletor':gira(GAR),'retentor_pedal':gira(0),
 'alavanca_embreagem':gira(31.),'freio_embreagem':gira(FRE),'mola_freio':gira(FRE),'arruela_freio':gira(0),'presilha_freio':gira(0)}
for n in P:
    if n in FORA or FR.match(n):continue
    if n=='arruela_longo':continue
    if CAB.match(n):crua(P,n,anda(D_))
    elif n in MOV:crua(P,n,MOV[n])
    else:crua(P,n)
def noq(v): return sh(v)
def vol(q): return np.stack([q[:,0]*CT-q[:,1]*ST,q[:,0]*ST+q[:,1]*CT,q[:,2]],1)
RECUO=u_(VELA[1]-VELA[0])*3.2
def malha_v(v): q=sh(v)+[D_,0,0];return vol((q-VEL0[0])@RV.T+VEL0[0]+RECUO)
def cach(v,g=-62.):
    q=(sh(v)+[D_,0,0]-VEL0[0])@RV.T;w=u_(VELA[1]-VELA[0]);g=np.radians(g);K=np.array([[0,-w[2],w[1]],[w[2],0,-w[0]],[-w[1],w[0],0]]);R=np.eye(3)+np.sin(g)*K+(1-np.cos(g))*K@K;return vol(q@R.T+VEL0[0]+RECUO)
crua(P,'vela',lambda v:np.array(malha_v(v)));crua(P,'cachimbo',lambda v:cach(v))

# ---------- de cima, da Pop 110i: biela e pistão (o curso da 2025 é maior), rolos da corrente, injeção e sensores
for n in 'biela pistao pino anel1 anel2 anel3 trava_pino1 trava_pino2'.split():crua(Q,n,anda(1.15))
ZR=-6.5
for n in 'rolete_guia pino_rolete braco_tensor rolete_tensor parafuso_tensor haste_tensor tampao_haste mola_tensor arruela_haste parafuso_haste colar_tensor arruela_tensor'.split():crua(Q,n,(lambda v:v+[0,0,ZR]) if n not in('pino_rolete',) else (lambda v:v+[0,0,ZR+1.]))
INJ='oring_coletor isolador oring_coletor2 coletor junta_escape oring_corpo corpo_acelerador borboleta sensor_tp parafuso_mistura mola_mistura oring_mistura suporte_cabo_acel parafuso_sup_cabo tampa_acelerador injetor anel_injetor anel_injetor2 junta_injetor parafusos_injetor'.split()
for n in Q:
    b=n.split('#')[0]
    if b in INJ or b in('parafusos_coletor','parafusos_corpo'):crua(Q,n,lambda v:v+np.array([ST,-CT,0])*(1. if 0 else 1.0)+0)
for n in 'sensor_oxigenio protetor_o2 paraf_protetor_o2 sensor_temperatura arruela_eot protetor_eot paraf_protetor_eot tampa_pinhao parafusos_pinhao#0 parafusos_pinhao#1'.split():crua(Q,n)
for n in 'protetor_o2 protetor_eot'.split():out[n]['c']=np.tile(PRETO[0],(len(out[n]['v']),1));out[n]['a']=np.tile(PRETO[1],(len(out[n]['v']),1))
# ---------- cabeçote, cilindro e o que prende os dois
off=lambda n,p=P:p[n]['u']['off']
def nova(id,x,n,m,ca,o): feita(id,x,n,pra(m),ca,o)
nova('cabecote','cabecote','Cabeçote',cabecote(),FUND,off('cabecote'));nova('cilindro','cilindro','Cilindro',cilindro(),FUND,off('cilindro'))
JUNT=cores(P,'junta_cilindro');JUNC=cores(P,'junta_cabecote')
tun=lambda s0,s1:exs(AR([(-39,-60.6),(39,-60.6),(39,-41.5),(-39,-41.5)],4),s0,s1)
fst=lambda s0,s1:uniao([cil((s0,h,z),(s1,h,z),4.6 if k in(0,3) else 6.1) for k,(h,z) in enumerate(STUDS)])
nova('junta_cilindro','junta_cilindro','Junta do cilindro',exs(AR([(-39,-63.8),(42,-63.8),(42,36),(-39,36)],8),66.,66.45)-cil((60,0,0),(70,0,0),28.7)-tun(60,70)-fst(60,70),JUNT,off('junta_cilindro'))
nova('junta_cabecote','junta_cabecote','Junta do cabeçote',exs(AR([(-46,-65),(46,-65),(46,40),(-46,40)],9),151.25,151.88)-cil((140,0,0),(160,0,0),25.6,n=80)-tun(140,160)-fst(140,160),JUNC,off('junta_cabecote'))
pz=cores(P,'prisioneiro1');COB=([.72,.32,.14],[1,.35,.2,0])
for k,(h,z) in enumerate(STUDS):
    s=NUTD if k<2 else NUTE-1.6;o=off(f'prisioneiro{k+1}')
    nova(f'prisioneiro{k+1}','prisioneiro1','Prisioneiro do cilindro',cil((46,h,z),(s+11,h,z),3.9,n=24),pz,o)
    nova(f'arruela_cab{k+1}','arruela_cab1','Arruela de cobre do cabeçote' if k<2 else 'Arruela do cabeçote',cil((s,h,z),(s+1.8,h,z),8)-cil((s-1,h,z),(s+3,h,z),4.3),COB if k<2 else ZIN,off(f'arruela_cab{k+1}'))
    nova(f'porca_cab{k+1}','porca_cab1','Porca do cabeçote',sext((s+1.8,h,z),(1,0,0),12,8,7.6,1.8,cega=5)-cil((s,h,z),(s+11.2,h,z),4,n=24),ZIN,off(f'porca_cab{k+1}'))
BOR=cores(P,'oring_valvula_adm')
for nm,(o,d),g in (('adm',TA,.35),('esc',TE,.75)):
    a=torno(o,d,[(24,-2.2),(26.5,-2.2),(26.5,.04),(24,.04)],72);t=tampa_valv(o,d);b=uniao([cil(p-d*16,p+d*3,2.9,n=20) for p in paraf_valv(o,d,g)])
    of=lambda n:off(n)
    nova('tampa_valvula_'+nm,'tampa_valvula_adm','Tampa de regulagem da válvula de '+('admissão' if nm=='adm' else 'escape'),t-b,LISO,of('tampa_valvula_'+nm))
    nova('oring_valvula_'+nm,'oring_valvula_adm','Anel de vedação da tampa de regulagem',a,BOR,of('oring_valvula_'+nm))
    out['cabecote']['m']=out['cabecote']['m']-pra(torno(o,d,[(23.9,-2.25),(26.6,-2.25),(26.6,.5),(23.9,.5)],72)+b)
    for i,p in enumerate(paraf_valv(o,d,g)):nova(f'parafusos_tampa_valvula_{nm}#{i}','parafusos_tampa_valvula_adm','Parafuso da tampa de regulagem',sext(p,d,8,5,6,1.6,15),ZIN,of(f'parafusos_tampa_valvula_{nm}#{i}'))
nova('parafuso_longo','parafuso_longo','Parafuso longo da tampa esquerda',sext((203.3,0,-80),(0,0,-1),10,6,8,1.8,117,3.3),ZIN,off('parafuso_longo'))
# ---------- carcaças
ce=S1(P,'carcaca_esq');cd=S1(P,'carcaca_dir');td=S1(P,'tampa_dir');te=S1(P,'tampa_esq')
# furos do eixo do pedal: fecha os da Biz e abre os da Pop
cd=cd+Z_(21,36.6,SV,11.9)+Z_(21,38,SN,12);cd=cd-Z_(-1,50,SN,7.05)
ce=ce+Z_(-57,-60,SV,14.5)+Z_(-52,-64,SN,14.6);ce=ce-Z_(-80,1,SN,7.05)-Z_(-57.8,-80,SN,12.02)
# eixo de partida que não existe mais: tampa os furos
KC=(-133.4,-46.);cd=cd+Z_(20,36.5,KC,11.5);ce=ce+Z_(-31,-2.6,KC,12)
# sensor de velocidade que não existe: fecha
bv=P['sensor_velocidade']['v'];ce=ce-0*ce if False else ce
v0=np.array([-(75.25+42),0,-43.8]);dv=np.array([-np.cos(np.radians(50)),np.sin(np.radians(50)),0]);SEC=np.array([-117.25,0,-43.8])
ce=ce+cil(SEC+dv*41.,SEC+dv*58.6,11.3)
# tensor de rolo: articulação, canal da haste e tampão embaixo (parafuso de 22 N.m do manual fica fora da tela)
HP=(-14.,-45.5+ZR*.0);zh=-45.5+ZR
def corta_z(n,lim):
    o=out[n];m=solido(o['v'],o['i']).trim_by_plane((0,0,1),lim);u=dict(x=o['x'],n=o['n'],m=m,c=o['c'][0].tolist(),a=o['a'][0].tolist(),off=o['off']);out[n]=u
PV=out['parafuso_tensor']['v'];pvc=(PV[:,:2].min(0)+PV[:,:2].max(0))/2
# ---------- pinhão da corrente e corrente
ZC_=-51.
def estica(v):
    q=sh(v);q[:,0]-=np.clip((q[:,0]-12)/186,0,1)*5.6;return vol(q)+[0,0,ZR]
crua(Q,'corrente',estica)
co=mv(de(solido(Q['coroa']['v'],Q['coroa']['i'])),-5.6,0,ZR);cz=co.bounding_box();co=co+cil((203.3,0,cz[2]),(203.3,0,cz[5]),27,n=80)
co=co-mv(de(S1(P,'comando')),D_)-uniao([mv(de(S1(P,n)),D_) for n in ('parafuso_coroa#0','parafuso_coroa#1','pino_comando')])-uniao([cil((203.3+17*np.cos(a),17*np.sin(a),-70),(203.3+17*np.cos(a),17*np.sin(a),-30),4.2) for a in (.0,np.pi)])
nova('coroa','coroa','Engrenagem do comando',co,ACO,off('coroa'))
pi=S1(P,'pinhao');pi=pi+(S1(Q,'pinhao').translate((0,0,ZR))-Z_(-60,-40,(0,0),14));feita('pinhao','pinhao','Pinhão da corrente de comando',pi,cores(P,'pinhao'),off('pinhao'))
for n in ('parafuso_tensor','arruela_tensor'):corta_z(n,-58.7)
hv=out['haste_tensor']['v'];hc=(hv.min(0)+hv.max(0))/2
ce=ce+cil((hc[0],-98.5,hc[2]),(hc[0],-62,hc[2]),10.5)+cil((pvc[0],pvc[1],-46.2),(pvc[0],pvc[1],-30),8.6)
ce=ce-cil((hc[0],-100,hc[2]),(hc[0],-30,hc[2]),7.2)-caixa((hc[0]-26,-62,-59.5),(hc[0]+30,-30,-42)) if False else ce-cil((hc[0],-100,hc[2]),(hc[0],-30,hc[2]),7.2)
BT=out['braco_tensor'];ce=ce-solido(BT['v'],BT['i']).hull().minkowski_sum(Manifold.sphere(1.2,12))
rt=out['rolete_tensor'];r0=(rt['v'].min(0)+rt['v'].max(0))/2;ce=ce-Z_(r0[2]-7,r0[2]+7,r0[:2],13)
# ---------- tampas
def exz_hull(m,folga=1.4,z0=-140,z1=-60):
    return exz(m.slice(-75).offset(folga,m3.JoinType.Round,2,32) if False else CrossSection.hull(m.slice(-75)) if False else m.project().offset(folga,m3.JoinType.Round,2,32),z0,z1)
kb=Z_(119,132.2,KC,17.8)-Z_(100,121,KC,14);td=td+kb-0*kb if False else (td-Z_(121.5,140,KC,19.5))+Z_(110,121.5,KC,17.5)-Z_(119.8,123,KC,12.5)
SVB=Z_(118,125,SV,12);td=td+(Z_(116,125.2,SN,12)^(td.hull()));td=td-Z_(100,121.4,SN,7.1)
# tampa redonda da frente, pela foto: degrau largo, sulco redondo e miolo um pouco fundo (sem a marca)
td=td-Z_(155.2,170,(0,0),70,n=96)+torno((0,0,152),(0,0,1),[(0,0),(57.4,0),(57.4,2.),(56.4,5),(54,7),(50.5,8),(36.6,8.4),(35.6,7.),(34.,6.6),(33.,7.2),(0,7.2)],120)
td=td-Z_(140,152.05,(0,0),14.02)
feita('tampa_dir','tampa_dir','Tampa direita',td,LISO,off('tampa_dir'));feita('tampa_esq','tampa_esq','Tampa esquerda',te,LISO,off('tampa_esq'))
feita('carcaca_dir','carcaca_dir','Carcaça direita',cd,FUND,off('carcaca_dir'));feita('carcaca_esq','carcaca_esq','Carcaça esquerda',ce,FUND,off('carcaca_esq'))
for n in ('medidor_oleo',):
    q=out[n];pr=q['c'].max(1)<.1;q['c']=q['c'].copy();q['a']=q['a'].copy();q['c'][pr]=LISO[0];q['a'][pr]=LISO[1]
q=out['motor_partida'];k=np.abs(q['c']-[.65,.67,.69]).max(1)<.02;q['c']=q['c'].copy();q['a']=q['a'].copy();q['c'][k]=[.03,.031,.034];q['a'][k]=[.1,.35,.4,0]
# parafusos do pinhão: mancais na carcaça
for k in (0,1):
    v=out[f'parafusos_pinhao#{k}']['v'];c0=(v.min(0)+v.max(0))/2;out['carcaca_esq']['m']=out['carcaca_esq']['m']+Z_(-69.8,-50,c0[:2],6.2)
def tira(a,*bs,folga=0):
    m=out[a]['m'] if 'm' in out[a] else solido(out[a]['v'],out[a]['i'])
    for b in bs:
        x=b if isinstance(b,Manifold) else out[b]['m'] if 'm' in out[b] else solido(out[b]['v'],out[b]['i'])
        if folga:x=x.minkowski_sum(Manifold.sphere(folga,10))
        m=m-x
    if 'm' not in out[a]:
        o=out[a];out[a]=dict(x=o['x'],n=o['n'],m=None,c=np.median(o['c'],0).tolist(),a=np.median(o['a'],0).tolist(),off=o['off'])
    d=m.decompose();mx=max(x.volume() for x in d);out[a]['m']=uniao([x for x in d if x.volume()>.004*mx])
tira('tampa_pinhao',out['tampa_esq']['m'].hull() if False else exz_hull(out['tampa_esq']['m']),*[Z_(-120,-60,((v.min(0)+v.max(0))/2)[:2],7.6) for v in (out['parafusos_tampa_esq#2']['v'],)],Z_(-120,-60,SN,17.5))
tira('carcaca_esq','eixo_pedal','retentor_pedal','parafusos_pinhao#0','parafusos_pinhao#1','cilindro','rol_vira1','parafusos_tampa_esq#0','retentor_saida','rol_sec_e','rol_prim_e')
tira('carcaca_dir','eixo_pedal','pino_seletor','cilindro','rol_vira0','rol_prim_d','rol_sec_d')
tira('corpo_bomba',Z_(30,70,SN,8.2),'eixo_pedal',folga=.5);tira('placa_bomba',Z_(30,70,SN,8.2),'eixo_pedal',folga=.5);tira('freio_embreagem','carcaca_centrifuga','contrapesos');tira('protetor_eot','sensor_temperatura');tira('sensor_temperatura','parafuso_lat1');tira('tampa_esq',Z_(-160,-60,SN,8.4),'cilindro');tira('retentor_pedal','parafusos_tampa_esq#0')
tira('tampa_dir',Z_(100,121.6,SN,12.4),Z_(140,154.6,(0,0),8.2),'eixo_pedal','freio_embreagem','mola_freio')
# cabeçote e cilindro: assento da vela, rosca dos sensores e dos parafusos
O2=vol(np.array([[169.14,-45.08,25.03]]))[0];od=vol(np.array([[-.29988,-.54974,.77965]]))[0]
out['cabecote']['m']=out['cabecote']['m']+(cil(O2-od*14,O2+od*3.5,10.5)-pra(cil((174.2,-30,0),(174.2,-60,0),12)))
w_=u_(VELA[1]-VELA[0]);out['cabecote']['m']=(out['cabecote']['m']-pra(cil(VELA[0]+w_*26.8,VELA[0]+w_*43.6,10.8)))-pra(caixa((100,-100,-100),(151.88,100,100)))
tira('cabecote','sensor_oxigenio','vela','parafusos_coletor#0','parafusos_coletor#1','parafuso_lat1','parafuso_lat2','paraf_protetor_o2','parafuso_longo','comando','rol_cam0','rol_cam1','parafuso_embolo','embolo_comando','parafuso_limitador','eixo_bal_adm','eixo_bal_esc')
def casca_(n): return solido(out[n]['v'],out[n]['i']).hull()
col=Z_(-80,-53.4,(61.5,63.3),9.5)
tira('cilindro',casca_('sensor_temperatura') if False else 'sensor_temperatura','protetor_eot','paraf_protetor_eot','arruela_eot','parafuso_lat1','parafuso_lat2',col,'pino_rolete')
tira('cabecote','prisioneiro1','prisioneiro2','prisioneiro3','prisioneiro4','balancim_adm','balancim_esc','mola_comando',pra(cil((203.3,0,-56),(203.3,0,-46),37.6)))
for a,b in (('coroa','parafuso_longo'),('coroa',pra(cil((203.3,0,-90),(203.3,0,0),4.4))),('junta_cabecote','vela'),('cilindro','vela'),('carcaca_dir','mola_seletor'),('carcaca_dir','parafusos_bomba#0'),('carcaca_esq','parafusos_carcaca#0'),('protetor_eot','parafuso_lat1'),('protetor_o2','cabecote'),('arruela_embolo','parafuso_embolo'),('alavanca_embreagem',Z_(90,130,SN,7.02)),('freio_embreagem',Z_(90,130,SN,7.02)),('tampa_pinhao','interruptor_neutro')):tira(a,b)
for k in ('adm','esc'):
    for i in (0,1):tira('tampa_valvula_'+k,f'parafusos_tampa_valvula_{k}#{i}');tira('oring_valvula_'+k,f'parafusos_tampa_valvula_{k}#{i}')
# ---------- sai
def matriz(f):
    o=f(np.zeros((1,3)))[0];return Mx(np.stack([f(np.eye(3)[k:k+1])[0]-o for k in range(3)],1),o)
def para_site(M):
    'matriz da moto (x frente, y cima, z direita) -> do site (X=-z, Y=y, Z=x), em colunas'
    T=np.array([[0,0,-1],[0,1,0],[1,0,0]],float);A=np.eye(4);A[:3,:3]=T@M[:3,:3]@T.T;A[:3,3]=T@M[:3,3];return A
def unidades():
    U={}
    for n,o in out.items():
        if 'm' in o:
            v,t=malha(o['m']);pc=dict(id=n,g=n,m=I4,eixo=0,geo=geo(v,t,o['c'],o['a']));k=n
        else:
            pd=(Q if o['src'][0]=='110' else P);ms=next(m for m in pd[n]['u']['ms'] if m['id']==n);f=o['mov'];k=n
            if f is estica:
                g0=ms['geo'];v2=o['v'];pc=dict(id=n,g=n,m=I4,eixo=0,geo=geo(*[(lambda m:malha(m))(solido(v2,o['i']))][0],np.median(o['c'],0),np.median(o['a'],0)))
            else:
                m0=np.array(ms['m']).reshape(4,4).T;m1=(para_site(matriz(f))@m0 if f else m0);g=dict(ms['geo'])
                if (o['c']!=pd[n]['c']).any() or (o['a']!=pd[n]['a']).any():g['c']=b64(np.asarray(o['c'],'<f4'));g['a']=b64(np.asarray(o['a'],'<f4'))
                pc=dict(ms,m=m1.T.reshape(-1).tolist(),geo=g,g=str(ms['g'])+(n if f else ''))
        ku=(P if n in P else Q)[n]['u']['k'] if n in P or n in Q else n
        if ku in U and '#' not in ku:U[ku]['ms'].append(pc)
        else:U[ku]=dict(k=ku,x=o['x'],n=o['n'],off=o['off'],ms=[pc])
    return list(U.values())
def solidos():
    S={}
    for n,o in out.items():
        if 'm' in o:S[n]=o['m'];continue
        try:S[n]=solido(o['v'],o['i'])
        except Exception:pass
    return S
if __name__=='__main__':
    tira('tampa_lateral','parafuso_longo');json.dump(unidades(),open(sys.argv[2],'w'));S=solidos();print(len(out),len(S),[n for n in out if n not in S])
    N=list(S);B={n:np.array(S[n].bounding_box()) for n in N};res=[]
    for i,a in enumerate(N):
        for b in N[i+1:]:
            if (B[a][:3]<B[b][3:]).all() and (B[b][:3]<B[a][3:]).all():
                v=(S[a]^S[b]).volume()
                if v>3:res.append((v,a,b))
    res.sort(reverse=True)
    ja=set()
    for p in (P,Q):
        T={}
        for n in p:
            try:T[n]=solido(p[n]['v'],p[n]['i'])
            except Exception:pass
        k=list(T);b_={n:np.array(T[n].bounding_box()) for n in k}
        for i,a in enumerate(k):
            for b in k[i+1:]:
                if (b_[a][:3]<b_[b][3:]).all() and (b_[b][:3]<b_[a][3:]).all() and (T[a]^T[b]).volume()>3:ja|={(a,b),(b,a)}
    print('já era assim:',[(round(v),a,b) for v,a,b in res if (a,b) in ja])
    for v,a,b in res:
        if (a,b) not in ja:print(round(v),a,b,[round(x) for x in (S[a]^S[b]).bounding_box()])
