from kit import *
import kit
reset();pi=math.pi
P=mat('plaster','#f1ebe1',.92,map='plaster',scale=2.6,normal='plaster_n',nk=.5,nscale=1.6)
PD=mat('plasterdeep','#d2c2aa',.92,map='plaster',scale=2.6,normal='plaster_n',nk=.6,nscale=1.6)
F=mat('floor','#f2e9da',.22,map='travertine',scale=2.4)
ST=mat('stone','#f3ebdd',.8,map='stone',scale=3)
PV=mat('paving','#6d675f',.42,map='stone',scale=2.4)
MB=mat('marble','#ffffff',.18,map='marble',scale=2.2)
WN=mat('walnut','#e8d2bd',.38,map='walnut',scale=1.1)
BR=mat('brass','#d9a860',.26,1)
BK=mat('bronze','#3a2f25',.38,.85)
RUG=mat('rug','#f0e5d2',.98,map='rug',scale=2.2,normal='boucle_n',nk=.5,nscale=.25)
LE=mat('sofa_main','#a9764f',.46,normal='leather_n',nk=.35,nscale=.5)
CH=mat('forma_main','#ece8de',.95,map='boucle',scale=.24,normal='boucle_n',nk=.9,nscale=.24)
MO=mat('morrow_main','#77704f',.88,normal='weave_n',nk=.5,nscale=.12)
PE=mat('pendant_main','#c9c8c6',.5);PI=mat('shadein','#fff0d8',.8)
TB=mat('table_main','#f3f1ec',.3);LA=mat('lamp_main','#8c8f94',.3,.7)
WX=mat('wax','#f3e6cf',.55);SG=mat('candle_main','#6d6a68',.06,kind='glass',alpha=.42)
CR=mat('ceramic','#e6dccb',.7);TC=mat('terracotta','#a9674c',.8);OL=mat('leaf','#4d5a36',.75,bake=False);SO=mat('soil','#3b2d22',1)
GL=mat('glow','#ffe2bd',emit=5,kind='emit');GLS=mat('glowsoft','#ffd9ad',emit=2.0,kind='emit');FLM=mat('flame','#ffb45a',emit=22,kind='emit');BU=mat('bulb','#ffdfb0',emit=14,kind='emit')
SG2=mat('sign','#ffe3bd',emit=4,kind='emit')
GS=mat('glass','#ffffff',.04,kind='glass',alpha=.12)
LN=mat('linen','#efe6d6',.95,normal='weave_n',nk=.4,nscale=.1)
W=4.6;H=5.0
# ---------------- street front
kit.group('room')
box(60,22,.3,0,-11.2,-.3,PV,0)
front=rect(-13,0,13,8.2)
shape(front,[arch(2.6,4.1),arch(2.5,3.9,-5.0,.75),arch(2.5,3.9,5.0,.75),arch(1.5,7.3,-5,5.2),arch(1.5,7.3,5,5.2)],.5,ST,loc=(0,.1,0),bev=.03)
box(26,.9,.32,0,-.05,8.2,ST,.05);box(26,.62,.12,0,-.05,8.02,ST,.03);box(26,.62,.16,0,-.02,4.72,ST,.04)
for x in (-5,5):
    box(3.0,.75,.14,x,-.05,.62,ST,.03);box(2.4,1.1,.06,x,.75,.7,WN,.01)
    shape(arch(2.5,3.9,0,.75),[arch(2.4,3.85,0,.81)],.06,BK,loc=(x,.2,0),bev=.005);box(.04,.05,2.0,x,.2,.78,BK,.004);box(2.4,.05,.04,x,.2,2.66,BK,.004)
    box(2.4,.02,3.0,x,1.32,.76,PD,0)
    area(x,.7,3.7,1.8,.7,70,rot=(0,0,0))
for x in (-5,5):
    shape(arch(1.5,7.3,0,5.2),[],.02,GLS,loc=(x,.28,0),bev=.001);box(.04,.05,2.1,x,.2,5.2,BK,.004);box(1.5,.05,.04,x,.2,6.5,BK,.004)
shape(arch(2.86,4.24),[arch(2.6,4.1)],.62,BK,loc=(0,.06,0),bev=.01)
for s in (-1,1):   # open doors
    a=s*1.32;d=1.24
    shape(arch(2.5,4.05,0,0)[0:1]+[p for p in arch(2.5,4.05) if p[0]<=0]+[(0,0)],[],.05,BK if False else GS,loc=(0,0,0),bev=.001) if False else None
box(5.2,.1,.86,0,-.2,4.96,BK,.01);text('ATELIER',.74,SG2,(0,-.29,5.4),ext=.025);area(0,-.75,5.95,4.4,.1,30,rot=(-.9,0,0))
for s in (-1,1):  # wall lanterns, planters
    box(.16,.2,.62,s*2.15,-.28,2.35,BK,.01);box(.11,.13,.5,s*2.15,-.32,2.41,GL,.01);point(s*2.15,-.62,2.65,26)
    box(.72,.72,.62,s*2.35,-1.0,0,ST,.03);box(.6,.6,.03,s*2.35,-1.0,.6,SO,0)
    cyl(.045,.6,s*2.35,-1.0,.6,WN,10,0);ball(.46,s*2.35,-1.0,1.42,OL,4,.09,3);ball(.27,s*2.35,-1.0,2.08,OL,4,.09,5)
for s in (-1,1):[area(s*q,-.6,.95 if q<7 else .05,.5,.12,85,rot=(pi-.18,0,0)) for q in (6.7,9.5)];area(s*3.05,-.6,.05,.4,.12,60,rot=(pi-.18,0,0));area(s*5,-.6,4.95,5,.1,60,rot=(pi-.2,0,0))
box(5,1.2,.12,0,-.75,0,ST,.03)
# ---------------- shell
Y=[.35,8,16,24];YE=31
box(2*W+.6,YE+.4,.2,0,YE/2+.2,-.2,F,0)
for s in (-1,1):box(.3,YE,H+1.6,s*(W+.15),YE/2+.35,0,P,0)
def vault(y0,y1):
    n=30;R=(W*W+1.5*1.5)/(2*1.5);a=math.asin(W/R)
    sheet(lambda u,v:(R*math.sin(-a+2*a*u),y0+(y1-y0)*v,H+R*math.cos(-a+2*a*u)-R+1.5-.0),n,2,P)
for y0,y1 in zip(Y,Y[1:]+[YE]):vault(y0,y1)
for s in (-1,1):
    box(.34,YE,.12,s*(W-.17),YE/2+.35,H-.3,P,.02);box(.05,YE-.5,.03,s*(W-.1),YE/2+.35,H-.17,GL,0)
    for y0,y1 in zip(Y,Y[1:]+[YE]):area(s*(W-.16),(y0+y1)/2,H-.1,.12,y1-y0-.6,34,rot=(0,s*(pi+.35),0))
    box(.05,YE,.16,s*(W-.03),YE/2+.35,0,ST,.01)
for y in Y[1:]:
    shape(rect(-W,0,W,H+1.5),[arch(4.4,4.3)],.7,P,loc=(0,y,0),bev=.03)
    shape(arch(4.4,4.3),[arch(4.34,4.27)],.06,BR,loc=(0,y-.35,0),bev=.004)
box(2*W,.3,H+1.6,0,YE+.45,0,P,0)
def niche(s,y,w=1.7,h=3.1,z=.55,dep=.5,items=()):
    "lit arched niche standing proud of the wall"
    x=s*(W-dep/2);rz=-s*pi/2
    shape(rect(-w/2-.35,0,w/2+.35,h+.45),[arch(w,h,0,z)],dep,P,loc=(x,y,0),rot=(pi/2,0,rz if s<0 else pi/2+0),bev=.02)
    box(.02,w+.1,h-z+.1,s*(W-.02),y,z,PD,0)
    box(dep-.04,w-.0,.05,x,y,z,TR if False else F,.005)
    for k,zz in enumerate((z+.86,z+1.62)):
        if zz<h-.35:box(dep-.1,w*.96 if k==0 else w*.93,.04,x+s*.03,y,zz,WN,.004)
    area(x,y,h-.12,.2,w*.5,17);area(x+s*.1,y,z+.84,.05,w*.8,6);
def vase(k,x,y,z,s=1,m=None):
    pr=[[(0,0),(.07,0),(.12,.08),(.13,.17),(.07,.27),(.045,.31),(.06,.35),(.05,.35),(.035,.31)],[(0,0),(.1,0),(.15,.1),(.13,.2),(.09,.24),(.08,.24),(.11,.18)],[(0,0),(.05,0),(.06,.05),(.055,.3),(.03,.38),(.03,.46),(.022,.46)],[(0,0),(.13,0),(.19,.07),(.2,.09),(.18,.08),(.05,.03)]][k]
    lathe(smoothprof(pr,4),x,y,z,m or CR,40,s=s)
for s,y in ((-1,2.35),(1,2.35),(-1,5.7),(1,5.7)):
    niche(s,y);x=s*(W-.24);r=np.random.default_rng(int(y*10+s))
    for zz in (.6,1.45,2.21):
        for k,dy in enumerate((-.5,0,.5)):vase(int(r.integers(4)),x,y+dy+r.uniform(-.06,.06),zz,r.uniform(.85,1.15),[CR,TC,BK,CR,MB][int(r.integers(5))])
# ---------------- 1 Ember candle on a plinth
kit.group('room')
cyl(.62,.12,-1.05,4.1,0,MB,64,.02);cyl(.36,.88,-1.05,4.1,.12,MB,64,.015);cyl(.44,.05,-1.05,4.1,1.0,BR,64,.01)
spot(-1.05,3.3,4.9,(-1.05,4.1,1.1),120,28);
kit.group('p_candle')
lathe([(0,.0),(.13,.0),(.14,.015),(.14,.27),(.134,.27),(.134,.02),(0,.02)],-1.05,4.1,1.05,SG,56)
cyl(.13,.17,-1.05,4.1,1.072,WX,48,.01);cyl(.005,.035,-1.05,4.1,1.24,BK,8,0);lathe(smoothprof([(0,0),(.013,.018),(.009,.045),(0,.075)],4),-1.05,4.1,1.255,FLM,16);point(-1.05,4.1,1.34,5,'#ffb060',.03)
# ---------------- 2 Sora sofa + Arc pendant
kit.group('room')
lathe([(0,0),(2.05,0),(2.07,.012),(2.05,.028),(0,.028)],-1.55,12,0.001,RUG,72)
kit.group('p_sofa')
sx,sy=-2.55,12.0
def S(w,d,h,dx,dy,z,rot=(0,0,0),e=.25,m=LE,**k):  # sofa faces +X
    return cushion(d,w,h,sx+dx,sy+dy,z,m,rot,e=e,**k)
S(2.5,1.02,.26,0,0,.23,e=.16);[S(1.14,.92,.24,.05,q,.44,e=.24) for q in (-.585,.585)]
[S(1.14,.27,.58,-.36,q,.70,(0,-.2,0),e=.3) for q in (-.585,.585)];S(2.5,.26,.66,-.47,0,.45,e=.17)
[S(.25,1.04,.52,0,q,.38,e=.2) for q in (-1.28,1.28)]
for q in (-1.15,1.15):
    for w in (-.4,.4):cyl(.022,.1,sx+w,sy+q,0,BR,12,0)
S(.52,.17,.5,-.14,-.8,.77,(0,-.35,.15),e=.42,m=LN,n=(24,14));S(.46,.16,.44,-.1,.86,.75,(0,-.35,-.2),e=.42,m=RUG,n=(24,14))
kit.group('p_pendant')
px,py,pz=-1.05,12.0,2.35
lathe(smoothprof([(.035,.34),(.09,.33),(.26,.26),(.4,.13),(.45,0)],7),px,py,pz,PE,72,s=1.25);lathe(smoothprof([(.02,.325),(.09,.318),(.255,.25),(.392,.125),(.443,.001)],7),px,py,pz,PI,72,s=1.25)
cyl(.02,.08,px,py,pz+.42,BR,16,0);tube([(px,py,pz+.45),(px,py,5.2),(px,py,6.4)],.006,BK,6);ball(.075,px,py,pz+.1,BU,3);point(px,py,pz+.02,75,r=.08)
kit.group('room')
spot(1.6,9.6,5.2,(-2.4,12,.4),200,42);spot(1.6,14.4,5.2,(-2.4,12,.6),160,42)
box(.05,2.9,2.0,-W+.03,12,1.5,PD,.01);
# art: relief discs
for i,(dy,dz,r) in enumerate(((-.62,2.45,.52),(.38,2.72,.34),(.66,2.02,.42))):cyl(r,.05+.02*i,-W+.09,12+dy,dz-.03,[BR,PD,TC][i],72,.01,rot=(0,pi/2,0))
# ---------------- 3 Line table + Dune lamp, right side
kit.group('room')
curtain(8.6,15.4,W-.22,.02,H-.35,LN,axis='y');area(W-.5,12,H-.45,.1,6,60,rot=(0,0,0))
kit.group('p_table')
tx,ty=2.35,12.6
cyl(.34,.035,tx,ty,.66,TB,64,.012);cyl(.2,.02,tx,ty,.2,TB,48,.006)
for i in range(3):
    a=i*2*pi/3+.5;tube([(tx+.26*math.cos(a),ty+.26*math.sin(a),0),(tx+.12*math.cos(a),ty+.12*math.sin(a),.66)],.017,WN,10,poly=True)
kit.group('p_lamp')
lz=.695
cyl(.095,.022,tx+.04,ty,lz,LA,48,.006);tube([(tx+.09,ty,lz+.02),(tx+.12,ty,lz+.2),(tx+.09,ty,lz+.42),(tx-.03,ty,lz+.5)],.008,BR,8)
M=Euler((0,.55,0));lathe(smoothprof([(.02,.12),(.05,.115),(.1,.05),(.12,-.02)],5),tx-.08,ty,lz+.47,LA,48,rot=(0,.5,0));lathe(smoothprof([(.012,.11),(.045,.105),(.094,.045),(.115,-.018)],5),tx-.08,ty,lz+.47,PI,48,rot=(0,.5,0));ball(.032,tx-.085,ty,lz+.47,BU,2);point(tx-.1,ty,lz+.43,9,r=.03)
kit.group('room');vase(1,tx-.12,ty-.17,lz,.6,TC);spot(.4,10.8,5.1,(tx,ty,.8),90,26)
lathe(smoothprof([(0,0),(.16,0),(.27,.25),(.25,.55),(.13,.78),(.1,.86),(.13,.92),(.115,.92),(.08,.84)],5),3.35,13.75,0,CR,56,s=1.15)
r=np.random.default_rng(2)
for k in range(9):
    a=r.uniform(0,6.28);t=r.uniform(.25,.6);h=r.uniform(.9,1.5);q=[(3.35,13.75,.9),(3.35+t*.25*math.cos(a),13.75+t*.25*math.sin(a),1.0+h*.5),(3.35+t*.7*math.cos(a),13.75+t*math.sin(a),1.0+h)];tube(q,.006,WN,6)
    for j in range(7):
        w=j/6;c=[q[1][i]*(1-w)+q[2][i]*w for i in range(3)];cushion(.05,.12,.014,c[0]+r.uniform(-.05,.05),c[1]+r.uniform(-.05,.05),c[2],OL,rot=(r.uniform(-1,1),r.uniform(-1,1),r.uniform(0,6)),e=.9,n=(8,4))
box(.5,1.7,.09,3.2,10.6,.4,WN,.02);[box(.42,.1,.4,3.2,10.6+q,0,WN,.01) for q in (-.6,.6)];cushion(.48,1.6,.12,3.2,10.6,.54,RUG,e=.2)
# ---------------- 4 Forma chair, 5 Morrow chairs
for cx,cy in ((-1.9,20.0),(1.95,20.6)):
    cyl(1.12,.16,cx,cy,0,F,80,.02);cyl(1.125,.02,cx,cy,.05,GL,80,0);
kit.group('p_forma')
cx,cy=-1.9,20.0;ang=.62   # faces roughly -Y toward visitor, turned
R=Matrix.Translation((cx,cy,.16))@Matrix.Rotation(ang,4,'Z')
def put(o,T=None):
    o.data.transform(R);return o
put(cushion(.7,.68,.2,0,-.03,.4,CH,e=.3));
def bk(x,y,z):  # curl the back round the sitter
    return [x,y-1.15*x*x*.9,z*(1-.35*(abs(x)/.42)**2*.5)]
put(cushion(.84,.17,.62,0,.33,.66,CH,rot=(-.12,0,0),e=.36,n=(48,20),f=bk));
for ix in range(-2,3):
    for iz in range(2):
        x=ix*.14+(iz%2)*.0;put(ball(.014,x,.33-.088-1.03*x*x-(.0),.62+iz*.15,BR,2))
for ix in (-1,1):
    for iy in (-1,1):put(lathe([(0,0),(.012,0),(.024,.24),(.022,.31),(0,.31)],ix*.27,iy*.25-.02,0,WN,20))
kit.group('p_morrow')
def chair(R):
    def p(o):o.data.transform(R);return o
    p(cushion(.52,.5,.12,0,0,.46,MO,e=.3));p(cushion(.56,.1,.36,0,.25,.75,MO,rot=(-.14,0,0),e=.36,n=(44,16),f=lambda x,y,z:[x,y-1.5*x*x,z]))
    for ix in (-1,1):
        p(tube([(ix*.24,-.2,0),(ix*.21,-.18,.42)],.016,WN,10,poly=True));p(tube([(ix*.25,.26,0),(ix*.21,.21,.42),(ix*.2,.25,.72)],.016,WN,10))
    p(box(.42,.4,.03,0,0,.39,WN,.006))
chair(Matrix.Translation((1.95,20.6,.16))@Matrix.Rotation(-.6,4,'Z'))
kit.group('room')
for cx,cy in ((-1.9,20.0),(1.95,20.6)):spot(cx*.4,cy-2.4,5.2,(cx,cy,.6),210,30);spot(cx*1.3,cy+1.6,5.3,(cx,cy,.7),110,34)
for s in (-1,1):   # tall slim niches with one vessel
    y=20.3;shape(rect(-1.3,0,1.3,H-.5),[arch(1.5,3.7,0,.0)],.35,P,loc=(s*(W-.17),y,0),rot=(pi/2,0,pi/2),bev=.02);box(.02,1.6,3.8,s*(W-.01),y,0,PD,0);area(s*(W-.17),y,3.4,.15,.8,24)
    cyl(.17,.9,s*(W-.2),y,0,MB,40,.01);vase(0,s*(W-.2),y,.9,1.7,[TC,CR][s>0])
# ---------------- 6 counter
box(3.3,.78,1.02,0,28.3,0,MB,.02);box(3.36,.84,.05,0,28.3,1.02,WN,.01);box(3.1,.02,.03,0,27.9,.1,GL,0);box(3.3,.8,.03,0,28.3,.52,BR,.004)
R0=1.55;zc=2.75
cyl(R0,.08,0,YE+.22,zc-.04,PD,96,.02,rot=(pi/2,0,0));lathe([(R0+.06,-.03),(R0+.09,-.03),(R0+.09,.03),(R0+.06,.03),(R0+.06,-.03)],0,YE+.2,zc,GL,96,rot=(pi/2,0,0))
text('ATELIER',.56,BK,(0,YE+.14,zc),ext=.02);spot(0,27.3,5.3,(0,YE+.2,zc),260,36)
for i in range(16):
    a=2*pi*i/16;point((R0+.1)*math.cos(a),YE+.12,zc+(R0+.1)*math.sin(a),5,r=.06)
vase(2,-1.2,28.35,1.07,1.25,BK);vase(1,-.85,28.25,1.07,.9,CR)
for i in range(3):box(.34-.03*i,.26-.02*i,.09,1.1,28.3,1.07+.09*i,[LN,PD,LN][i],.004,rz=.15*i);box(.02,.265,.092,1.1,28.3,1.07,BR,.0)
for x in (-1.1,0,1.1):spot(x,26,5.2,(x,28.2,1),95,34)
for s in (-1,1):
    niche(s,27.2,2.2,3.3);x=s*(W-.24);r=np.random.default_rng(50+s)
    for zz in (.6,1.45,2.21):
        for dy in (-.7,-.2,.35,.75):vase(int(r.integers(4)),x,27.2+dy,zz,r.uniform(.8,1.2),[CR,TC,BK,MB][int(r.integers(4))])
sky([(-1,'#0b0d14'),(-.05,'#2a2a3a'),(.02,'#7a5a52'),(.12,'#4a4a66'),(.45,'#1d2742'),(1,'#0e1428')],.55)
area(0,-12,9,14,6,1500,'#9fb2dc',rot=(.7,0,0))
VIEWS=[((0,-13.5,1.7),(0,0,3.3),60),((0,.6,1.65),(-.5,6,1.5),62),((.9,8.7,1.6),(-2.2,12.2,1.1),62),((.6,10.8,1.5),(2.4,12.7,.95),55),((0,16.8,1.6),(-.1,20.6,1.0),62),((0,24.4,1.6),(0,30,1.9),60)]

PATHS=[[(0,0,-13.5,1.7,0,0,3.3),(.07,0,-7,1.7,0,0,2.7),(.14,0,-.6,1.65,-.2,6,1.7),(.2,.1,1.9,1.6,-.75,4.3,1.3),(.27,.6,5.6,1.6,0,12,1.6),(.36,.9,8.7,1.6,-2.2,12.2,1.15),(.5,.5,10.6,1.5,2.5,12.75,.95),(.58,.2,14.2,1.6,0,20,1.5),(.66,-.3,17.2,1.45,-1.9,20,.85),(.77,.3,17.9,1.4,1.95,20.6,.8),(.86,0,21.8,1.6,0,30,1.9),(1,0,24.6,1.6,0,30,1.95)]]
PATHS+=[[(0,0,-16.5,1.7,0,0,2.9),(.07,0,-8,1.7,0,0,2.4),(.14,0,-.6,1.65,-.2,6,1.7),(.2,.3,1.2,1.6,-1.0,4.1,1.2),(.27,.6,5.4,1.6,-.3,12,1.5),(.36,1.8,8.6,1.65,-2.2,12.1,1.2),(.5,-1.2,9.8,1.55,2.4,12.7,.9),(.58,0,14,1.6,0,20,1.5),(.66,.2,16.9,1.5,-1.9,20,.8),(.77,-.3,17.2,1.5,1.95,20.6,.8),(.86,0,21.8,1.6,0,30,1.9),(1,0,23.6,1.6,0,30,1.9)]]
EXTRA=[(-.2,2.6,1.5),(-1,9.6,1.5),(.2,12,1.3),(1.4,11.4,1.3),(1.5,12,1.8),(-1.2,18.2,1.2),(-2.6,18.3,1.3),(1.2,18.9,1.2),(2.6,18.9,1.3),(-.4,10.4,1.4)]
LOW={'paving':.3,'stone':.75}
HI={}

ENVS={'in':(.2,10.5,1.7),'out':(0,-6,1.7)}
