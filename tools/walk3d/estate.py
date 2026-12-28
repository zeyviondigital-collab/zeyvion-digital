from kit import *
import kit
MODE=os.environ.get('MODE') or 'eve';DAY=MODE=='day';pi=math.pi
reset()
_e=1.0 if not DAY else .45
def dim(f):
    def g(*a,**k):
        o=f(*a,**k);o.data.energy*=_e;return o
    return g
area=dim(kit.area);point=dim(kit.point);spot=dim(kit.spot)
F=mat('floor','#efe6d8',.2,map='travertine',scale=2.4)
DK=mat('deck','#d9cdb9',.62,map='travertine',scale=2.4)
WH=mat('stucco','#f4f0e8',.9,map='plaster',scale=3,normal='plaster_n',nk=.35,nscale=1.6)
LG=mat('ledge','#f0e6d6',.88,map='ledge',scale=2.2,normal='ledge_n',nk=1.0,nscale=2.2)
OK=mat('oak','#e2c7a4',.5,map='oak',scale=1.2)
WN=mat('walnut','#e8d2bd',.36,map='walnut',scale=1.1)
OF=mat('oakfloor','#ead6bb',.36,map='oakfloor',scale=1.5)
DM=mat('darkmarble','#ffffff',.14,map='darkmarble',scale=2.4)
MB=mat('marble','#ffffff',.14,map='marble',scale=2.4)
BK=mat('bronze','#2b2621',.36,.8);BR=mat('brass','#d2a35f',.24,1)
SF=mat('boucle','#efe9dd',.95,map='boucle',scale=.24,normal='boucle_n',nk=.9,nscale=.24)
LN=mat('linen','#efe8dc',.95,normal='weave_n',nk=.4,nscale=.1);SH=mat('sheer','#fbf7f0',.95)
TP=mat('taupe','#9c8a76',.92,normal='weave_n',nk=.5,nscale=.12);CL=mat('clay','#a86f52',.9,normal='weave_n',nk=.5,nscale=.12);LE=mat('cognac','#96623f',.42,normal='leather_n',nk=.35,nscale=.5)
RUG=mat('rug','#ece2d1',.98,map='rug',scale=2.4,normal='boucle_n',nk=.5,nscale=.25)
CR=mat('ceramic','#e6dccb',.65);DC=mat('dark','#37312b',.6)
HG=mat('hedge','#ffffff',.95,map='leafy',scale=1.1);GRS=mat('grass','#ffffff',1,map='grass',scale=5)
PF=mat('palm','#5d7038',.6,bake=False);PT=mat('palmtrunk','#8c765c',.95,bake=False);LF=mat('leaf','#55663a',.7,bake=False)
GS=mat('glass','#ffffff',.03,kind='glass',alpha=.1)
GL=mat('glow','#ffe0b8',emit=5*_e**.5,kind='emit');FIRE=mat('fire','#ff9a3d',emit=14,kind='emit');BU=mat('bulb','#ffe0b6',emit=12*_e**.5,kind='emit')
PL=mat('pooltile','#7fc4c4',.5);WT=mat('water','#bfe6e4',.02,kind='glass',alpha=.5)
ART=mat('art1','#c9a27a',.8)
kit.group('room')
# =============== garden, pool
def slab(x0,x1,y0,y1,z,t,m,bev=.0):return box(x1-x0,y1-y0,t,(x0+x1)/2,(y0+y1)/2,z-t,m,bev)
PX0,PX1,PY0,PY1=-6.6,-1.8,-23,-4.6
slab(-30,PX0,-46,-.0,0,.2,GRS);slab(6.2,30,-46,0,0,.2,GRS);slab(PX0,6.2,-46,-26,0,.2,GRS)
slab(PX1,6.2,-26,0,0,.2,DK);slab(PX0,PX1,-26,PY0,0,.2,DK);slab(PX0,PX1,PY1,0,0,.2,DK)
slab(PX0-.0,PX1,PY0,PY1,-1.35,.1,PL)
for x in (PX0,PX1):box(.04,PY1-PY0,1.35,x,(PY0+PY1)/2,-1.36,PL,0)
for y in (PY0,PY1):box(PX1-PX0,.04,1.35,(PX0+PX1)/2,y,-1.36,PL,0)
slab(PX0,PX1,PY0,PY1,-.07,.004,WT)
for i in range(5):area(PX0+.1,PY0+2+i*3.6,-.6,.5,.2,60,'#d8fff6',rot=(0,pi/2,0)).data.energy=70*(1 if not DAY else 0)
for x,sx in ((-14,.0),(14,0)):box(1.2,44,1.9,x,-22,0,HG,.05)
box(30,1.2,2.6,0,-46.5,0,HG,.05)
for x0,x1 in ((-13.4,-10.2),(9.6,13.4)):box(x1-x0,1,1.1,(x0+x1)/2,-2.2,0,HG,.04)
for s,x in ((1,4.7),):   # loungers by the pool
    for y in (-9.5,-12.6,-17.5,-20.6):
        box(1.9,.72,.09,x,y,.24,OK,.015);[box(.07,.6,.24,x+q,y,0,OK,.01) for q in (-.8,.8)];cushion(1.36,.7,.13,x-.28,y,.39,LN,e=.18);cushion(.74,.7,.13,x+.62,y,.57,LN,rot=(0,-.55,0),e=.18);cushion(.2,.5,.1,x+.8,y,.76,TP,rot=(0,-.55,0),e=.5,n=(18,10))
    for y in (-11.05,-19.05):cyl(.2,.4,x,y,0,MB,40,.012)
def bowl(x,y,s=1):
    lathe(smoothprof([(0,0),(.22,0),(.3,.06),(.52,.3),(.56,.36),(.5,.36),(.44,.3),(0,.28)],5),x,y,0,DC,48,s=s)
    r=np.random.default_rng(int(x*7+y*3)&255)
    for k in range(7):
        a=r.uniform(0,6.28);d=r.uniform(0,.24)*s;h=r.uniform(.18,.42)*s;lathe(smoothprof([(0,0),(.06,.12),(.045,.45),(0,1)],4),x+d*math.cos(a),y+d*math.sin(a),.3*s,FIRE,8,s=h)
    point(x,y,.62*s,90,'#ff9f4d',.15)
bowl(-7.4,-21.5);bowl(-1.15,-8.5,.8);bowl(-7.5,-3.6);bowl(5.5,-3.6)
def palm(x,y,h,seed):
    r=np.random.default_rng(seed);lx,ly=r.uniform(-.8,.8,2);top=(x+lx,y+ly,h)
    tube([(x,y,0),(x+lx*.1,y+ly*.1,h*.35),(x+lx*.5,y+ly*.5,h*.7),top],.15,PT,10)
    ball(.26,*top,PT,2)
    bm=bmesh.new()
    for k in range(20):
        a=2*pi*k/20+r.uniform(-.15,.15);up=r.uniform(-.25,1.05);L=r.uniform(2.3,2.9);pts=[]
        for i in range(13):
            t=i/12;rr=L*t*(1-.12*t)*math.cos(up*.75);z=L*t*math.sin(up)*1.0-1.35*t*t*(1.1-.2*up);pts.append(Vector((top[0]+rr*math.cos(a),top[1]+rr*math.sin(a),top[2]+.1+z)))
        sd=Vector((-math.sin(a),math.cos(a),0))
        for i in range(1,12):
            for f in (0,.5):
                p=pts[i].lerp(pts[i+1],f);d=(pts[i+1]-pts[i]).normalized();ll=.78*math.sin(pi*min(1,(i+f)/12*.86+.12))+.08
                for s in (-1,1):
                    tip=p+(sd*s*.8+d*.62+Vector((0,0,-.42))).normalized()*ll;v=[bm.verts.new(q) for q in (p,p+d*.075,tip)];bm.faces.new(v)
        for i in range(12):
            v=[bm.verts.new(q) for q in (pts[i]-sd*.014,pts[i]+sd*.014,pts[i+1]+sd*.012,pts[i+1]-sd*.012)];bm.faces.new(v)
    obj(bm,PF)
for x,y,h,s in ((-9.6,-6,6.6,1),(-10.6,-14,7.6,2),(-9.4,-21,6.0,3),(9.4,-7.5,7.2,4),(8.6,-15.5,6.2,5),(10.2,-23,7.4,6),(-11.6,2.5,9.2,7),(12.2,1.5,9.0,8)):
    palm(x,y,h,s);cyl(.75,.05,x,y,-.02,DK,40,0);spot(x+.5,y-.6,.1,(x,y,h),90,50)
# =============== villa shell
slab(-7.2,7.2,0,12.2,0,.2,F);slab(-6.2,6.2,12.2,20.2,0,.2,F);slab(-5.7,5.7,20.2,28.05,0,.2,OF);slab(-9,9,28.05,35.2,-.02,.2,DK)
H=6.3
# facade: stone blade walls, glazing, floating upper volumes
box(2.6,.7,7.4,-8.5,.2,0,LG,.02);box(1.5,.5,H,6.6,.15,0,LG,.02)
def frame(x0,x1,z0,z1,y,nx,nz=1,axis='x',glass=True,t=.06):
    for i in range(nx+1):
        x=x0+(x1-x0)*i/nx;box(*((t,.1) if axis=='x' else (.1,t)),z1-z0,*((x,y) if axis=='x' else (y,x)),z0,BK,.004)
    for j in range(nz+1):
        z=z0+(z1-z0-t)*j/nz;box(*((x1-x0,.1) if axis=='x' else (.1,x1-x0)),t,*(((x0+x1)/2,y) if axis=='x' else (y,(x0+x1)/2)),z,BK,.004)
    if glass:box(*((x1-x0,.012) if axis=='x' else (.012,x1-x0)),z1-z0,*(((x0+x1)/2,y) if axis=='x' else (y,(x0+x1)/2)),z0,GS,0)
frame(-7.2,-1.5,0,3.2,0,3);frame(1.5,5.85,0,3.2,0,2);frame(-7.2,5.85,3.3,H,0,7)
box(.16,.3,H,-1.5,0,0,BK,.01);box(.16,.3,H,1.5,0,0,BK,.01);box(3,.3,.14,0,0,3.2,BK,.01)
box(1.35,.07,3.1,1.42,.72,.02,OK,.01,rz=pi/2-.12);tube([(1.28,.2,.5),(1.28,.2,2.4)],.018,BR,10,poly=True) if False else None
def vol(x0,x1,y0,y1,z0,z1,wx0,wx1):
    shape(rect(x0,z0,x1,z1),[rect(wx0,z0+.5,wx1,z1-.45)],.35,WH,loc=(0,y0+.18,0),bev=.01)
    for x in (x0+.15,x1-.15):box(.3,y1-y0-.35,z1-z0,x,(y0+y1)/2+.17,z0,WH,.01)
    box(x1-x0,y1-y0,.3,(x0+x1)/2,(y0+y1)/2,z1-.02,WH,.01);box(x1-x0-.02,y1-y0-.02,.24,(x0+x1)/2,(y0+y1)/2,z0,OK,.005);box(x1-x0-.6,.05,z1-z0-.6,(x0+x1)/2,y1-.1,z0+.3,LN,0)
    area((x0+x1)/2,(y0+y1)/2+.4,z1-.4,x1-x0-1,1.5,150)
    n=int((wx1-wx0)/.22)
    for i in range(n+1):
        if i%n<n*.62:box(.05,.16,z1-z0-.95,wx0+(wx1-wx0)*i/n,y0+.16,z0+.5,OK,.004)
vol(-13.5,-3.6,-3.2,1.2,3.5,6.6,-12.8,-4.4);vol(7.4,14,-1.6,1.2,3.2,6.0,8.0,13.4)
box(9.5,.35,3.2,11.9,.9,0,LG,.02);box(4,.35,3.5,-11.6,.8,0,LG,.02)
box(17,16,.28,-.2,5.2,H+.42,WH,.02);box(16.8,3.4,.05,-.2,-1.0,H+.38,OK,0)
for i in range(7):x=-6.6+i*2.1;cyl(.06,.02,x,-1.3,H+.36,GL,20,0);spot(x,-1.3,H+.34,(x,-1.3,0),190,58)
for x in (-6.2,-9.2):cyl(.05,.02,x,-2,3.48,GL,20,0);spot(x,-1.8,3.46,(x,-1.6,0),70,64)
[area(x,-.35,.05,.8,.1,110,rot=(pi-.12,0,0)) for x in (-8.5,6.6,9.5,12.4,-11.6)]
box(3.4,1.5,.1,0,-.9,0,F,.02)
# =============== living, double height
for s,m in ((-1,WH),(1,WH)):box(.3,12.2,H+.2,s*7.35,6.1,0,m,0)
box(14.6,12.2,.2,0,6.1,H+.1,WH,0)
for x in (-5.9,-2.95,0,2.95,5.9):box(.16,12,.22,x,6.1,H-.12,OK,.006)
shape(rect(-7.2,0,7.2,H+.2),[rect(-1.9,0,1.9,2.95)],.3,WH,loc=(0,12.2,0),bev=.004)
for i in range(58):
    x=-7.05+i*.247
    if abs(x)>1.98:box(.1,.07,H,x,12.0,0,OK,.006)
    else:box(.1,.07,H-3.02,x,12.0,3.02,OK,.006)
box(3.9,.36,.06,0,12.18,2.95,BK,.004);[box(.06,.36,2.95,s*1.93,12.18,0,BK,.004) for s in (-1,1)]
for y in (.7,11.6):area(0,y,H-.05,13,.12,60)
# fireplace on the left
box(.5,4.6,H,-6.95,6.4,0,DM,.01)
box(.3,2.9,.5,-6.62,6.4,.55,DC,.0);box(.06,3.0,.03,-6.68,6.4,.52,BR,.0);box(.06,3.0,.03,-6.68,6.4,1.05,BR,0)
r=np.random.default_rng(3)
for k in range(34):lathe(smoothprof([(0,0),(.05,.1),(.035,.45),(0,1)],4),-6.45-0*r.uniform(0,.06),5.05+k*.082,.57,FIRE,8,s=r.uniform(.16,.36))
area(-6.35,6.4,.8,.3,2.6,120,'#ff9b4a',rot=(0,-pi/2,0));box(1.0,4.9,.16,-6.6,6.4,.0,DM,.01)
for y in (3.3,9.5):
    box(.36,1.2,2.6,-7.02,y,.5,WN,.01)
    for z in (.55,1.35,2.15):box(.02,1.08,.7,-6.838,y,z,DC,0);area(-6.8,y,z+.66,.04,1,5)
    for z in (.56,1.36,2.16):
        for q in (-.32,.05,.36):lathe(smoothprof([(0,0),(.06,0),(.1,.09),(.07,.2),(.03,.26),(.035,.3),(.02,.28)],4),-6.76,y+q,z,[CR,CL,DC,CR][int(r.integers(4))],24,s=r.uniform(.8,1.25))
# lounge
slab(-5.7,-.7,3.4,9.4,.022,.02,RUG)
def sofa(cx,cy,L,ang,m=SF,dep=1.02,arms=True,pil=(CL,LN)):
    T=Matrix.Translation((cx,cy,.02))@Matrix.Rotation(ang,4,'Z')
    def p(o):o.data.transform(T);return o
    p(cushion(L,dep,.28,0,0,.24,m,e=.12));n=max(1,round(L/1.05));w=(L-(.44 if arms else .1))/n
    for i in range(n):
        x=-(n-1)*w/2+i*w;p(cushion(w*.99,dep*.86,.22,x,-.05,.44,m,e=.2));p(cushion(w*.97,.26,.5,x,dep*.36,.7,m,rot=(-.16,0,0),e=.28))
    p(cushion(L,.24,.62,0,dep*.47,.42,m,e=.14))
    if arms:[p(cushion(.24,dep,.5,s*(L/2-.12),0,.36,m,e=.16)) for s in (-1,1)]
    for s,mm in zip((-1,1),pil):p(cushion(.5,.16,.48,s*(L/2-.5),.12,.76,mm,rot=(-.32,0,s*.18),e=.42,n=(24,14)))
sofa(-2.6,8.7,3.5,0);sofa(-1.2,5.9,2.4,-pi/2,pil=(TP,CL))
def lounge(x,y,a,m):
    T=Matrix.Translation((x,y,.02))@Matrix.Rotation(a,4,'Z')
    def p(o):o.data.transform(T);return o
    p(cushion(.78,.74,.24,0,-.02,.4,m,e=.34));p(cushion(.9,.2,.64,0,.33,.62,m,rot=(-.18,0,0),e=.38,n=(44,16),f=lambda X,Y,Z:[X,Y-.95*X*X,Z]));p(cyl(.24,.03,0,0,0,BR,40,.006));p(cyl(.035,.28,0,0,.02,BR,16,0))
lounge(-4.4,4.1,pi+.5,LE);lounge(-2.9,3.8,pi-.25,LE)
cyl(.72,.06,-3.2,6.3,.34,MB,72,.015);cyl(.3,.32,-3.2,6.3,.02,DM,48,.01);cyl(.42,.05,-2.35,5.75,.46,DM,56,.012);cyl(.18,.44,-2.35,5.75,.02,BR,40,.008)
lathe(smoothprof([(0,0),(.08,0),(.13,.1),(.1,.22),(.05,.27),(.06,.3),(.04,.28)],5),-3.4,6.4,.4,CR,40);box(.34,.26,.05,-3.0,6.15,.4,TP,.004,rz=.4);box(.28,.2,.04,-3.0,6.15,.45,LN,.004,rz=.6)
# chandelier: hanging glass and brass drops
r=np.random.default_rng(6)
cyl(.75,.05,-2.9,6.3,H-.1,BR,64,.008)
for k in range(22):
    a=k*2.399;d=.72*math.sqrt((k+.5)/22);z=3.35+1.25*r.random()+.5*d;x,y=-2.9+d*math.cos(a),6.3+d*math.sin(a)
    tube([(x,y,z+.2),(x,y,H-.06)],.0035,BR,5,poly=True);cyl(.022,.1,x,y,z+.12,BR,12,.002);ball(.065,x,y,z+.06,BU,2)
point(-2.9,6.3,3.9,300,r=.6)
# floating stair on the right
for i in range(15):
    y=2.6+i*.42;z=.2+i*.33
    if z<5.0:box(1.25,.36,.07,6.5,y,z,OK,.008);area(6.5,y,z-.01,1.0,.03,2.2)
box(.012,6.4,1.0,5.86,5.2,1.0,GS,0) if False else None
sheet(lambda u,v:(5.85,2.45+5.95*u,.25+4.7*u+1.0*v),1,1,GS,smooth=False);tube([(5.85,2.45,1.27),(5.85,8.4,5.97)],.02,BR,10,poly=True)
box(.5,2.2,.55,5.4,10.2,.2,WN,.01);lathe(smoothprof([(0,0),(.14,0),(.24,.25),(.2,.5),(.1,.68),(.12,.74),(.1,.72)],5),5.4,9.6,.75,CR,48)
def branches(x,y,z,n,h,seed):
    r=np.random.default_rng(seed)
    for k in range(n):
        a=r.uniform(0,6.28);t=r.uniform(.15,.5);hh=h*r.uniform(.7,1.1);q=[(x,y,z),(x+t*.25*math.cos(a),y+t*.25*math.sin(a),z+hh*.5),(x+t*math.cos(a),y+t*math.sin(a),z+hh)];tube(q,.005,WN,6)
        for j in range(8):
            w=j/7;c=[q[1][i]*(1-w)+q[2][i]*w for i in range(3)];cushion(.055,.13,.014,c[0]+r.uniform(-.06,.06),c[1]+r.uniform(-.06,.06),c[2],LF,rot=(r.uniform(-1,1),r.uniform(-1,1),r.uniform(0,6)),e=.9,n=(8,4))
branches(5.4,9.6,1.45,9,1.1,4)
for x,z,sx,sz,m in ((4.2,1.3,1.5,2.1,LN),):
    box(sx,.05,sz,x,11.9,z,BK,.004);box(sx-.08,.02,sz-.08,x,11.87,z+.04,m,0);cyl(.5,.012,x-.1,11.855,z+1.05,CL,64,0,rot=(pi/2,0,0));box(.9,.012,.34,x+.12,11.85,z+.42,DC,0);spot(x,10,H-.3,(x,11.9,2.3),120,30)
for p in ((-2.9,6.3),(-1.2,5.9),(-5,8),(0,9.6),(0,2.5),(3.2,6)):cyl(.05,.015,p[0]+.7,p[1],H+.085,GL,18,0);spot(p[0]+.7,p[1],H+.06,(p[0],p[1],0),170,46)
curtain(-7.0,-5.6,.32,.02,H,SH);curtain(4.6,5.8,.32,.02,H,SH)
# =============== kitchen and dining
h2=3.25
box(12.6,8,.2,0,16.2,h2,WH,0);box(.3,8,h2,6.3,16.2,0,WH,0)
for s in (-1,1):area(s*0+ (5.6 if s>0 else -5.8),16.2,h2-.03,.08,7.4,50)
frame(12.5,20,0,h2,-6.2,4,axis='y');curtain(12.6,13.6,-5.95,.02,h2,SH,axis='y');curtain(18.9,19.9,-5.95,.02,h2,SH,axis='y')
slab(-13,-6.3,11,21,-.0,.2,GRS);box(.9,10,2.4,-11.2,16,0,HG,.05);[spot(-9,14+q,.1,(-11.2,14+q,2),60,70) for q in (0,4)]
box(.62,7.4,.9,5.85,16.2,0,WN,.006);box(.66,7.4,.04,5.83,16.2,.9,MB,.004);box(.03,7.4,1.0,6.13,16.2,.94,MB,0);box(.4,7.4,1.0,5.95,16.2,2.2,WN,.006);area(5.72,16.2,2.18,.05,7,60)
for i in range(7):box(.012,.008,.86,5.535,13.4+i*.94,.02,BK,0);box(.012,.008,.98,5.745,13.4+i*.94,2.21,BK,0)
ix,iy=2.55,16.2
box(1.15,3.5,.1,ix,iy,.86,MB,.008);box(1.15,.1,.86,ix,iy-1.7,0,MB,.006);box(1.15,.1,.86,ix,iy+1.7,0,MB,.006);box(.8,3.3,.86,ix+.12,iy,0,WN,.006);box(.02,3.2,.02,ix-.3,iy,.8,GL,0)
for i in range(4):
    y=iy-1.2+i*.8;cyl(.2,.07,ix-.85,y,.64,LE,40,.02);cyl(.02,.62,ix-.85,y,.02,BR,14,0);cyl(.17,.02,ix-.85,y,0,BR,40,.004);tube([(ix-1.02,y-.17,.92),(ix-1.09,y,.94),(ix-1.02,y+.17,.92)],.02,LE,10)
for i in range(3):
    y=iy-1.1+i*1.1;lathe(smoothprof([(.02,.26),(.05,.25),(.09,.18),(.17,.03),(.18,0)],5),ix,y,1.78,BR,48);tube([(ix,y,2.03),(ix,y,h2)],.004,BK,5,poly=True);ball(.045,ix,y,1.83,BU,2);point(ix,y,1.77,26,r=.05)
lathe(smoothprof([(0,0),(.1,0),(.2,.07),(.22,.1),(.2,.09),(.06,.02)],4),ix+.1,iy+.7,.96,CR,48);[ball(.05,ix+.1+.07*math.cos(a),iy+.7+.07*math.sin(a),1.05,CL,2) for a in (0,2.1,4.2)]
# dining
dx,dy=-2.9,16.2
box(1.15,3.6,.07,dx,dy,.7,WN,.02);[cyl(.26,.7,dx,dy+q,0,WN,48,.01,r2=.2) for q in (-1.1,1.1)]
def dchair(x,y,a):
    T=Matrix.Translation((x,y,0))@Matrix.Rotation(a,4,'Z')
    def p(o):o.data.transform(T);return o
    p(cushion(.5,.48,.11,0,0,.46,SF,e=.3));p(cushion(.54,.09,.4,0,.23,.72,SF,rot=(-.12,0,0),e=.34,n=(32,12),f=lambda X,Y,Z:[X,Y-1.4*X*X,Z]))
    for s in (-1,1):
        for t in (-1,1):p(tube([(s*.21,t*.2,0),(s*.19,t*.17,.41)],.014,BK,8,poly=True))
for i in range(4):y=dy-1.3+i*.87;dchair(dx-.88,y,pi/2);dchair(dx+.88,y,-pi/2)
box(.05,2.6,.035,dx,dy,1.92,BR,.004);box(.03,2.5,.012,dx,dy,1.908,GL,0);[tube([(dx,dy+q,1.95),(dx,dy+q,h2)],.004,BK,5,poly=True) for q in (-1,1)];area(dx,dy,1.9,.05,2.5,110)
lathe(smoothprof([(0,0),(.09,0),(.15,.12),(.1,.26),(.05,.32),(.06,.35),(.045,.33)],5),dx,dy,.77,DC,48);branches(dx,dy,1.05,7,.55,8)
for i in range(4):
    for s in (-1,1):cyl(.14,.012,dx+s*.36,dy-1.3+i*.87,.77,CR,40,.004)
shape(rect(-6.2,0,6.3,h2),[rect(-1.5,0,1.5,2.75)],.3,LG,loc=(0,20.15,0),bev=.004)
# =============== bedroom suite
h3=3.1
box(11.6,7.9,.2,0,24.2,h3,WH,0);box(.3,7.9,h3,-5.75,24.2,0,WH,0);box(.3,7.9,h3,5.75,24.2,0,WH,0)
box(.08,5.0,h3-.0,-5.56,24.3,0,WN,0);[box(.05,.012,h3,-5.505,21.8+i*.625,0,BK,0) for i in range(9)];area(-5.42,24.3,h3-.03,.06,5,40)
bx,by=-4.2,24.3
box(2.3,2.2,.24,bx,by,.06,TP,.03);cushion(2.1,2.0,.3,bx+.02,by,.42,LN,e=.12);cushion(.18,2.4,1.1,-5.36,by,.78,TP,e=.16,n=(24,16))
cushion(1.35,2.16,.2,bx+.42,by,.5,LN,e=.12);cushion(.62,2.2,.1,bx+.72,by,.62,CL,e=.2)
for q in (-.5,.5):cushion(.2,.82,.46,bx-.83,by+q,.76,LN,rot=(0,-.4,0),e=.42);cushion(.18,.66,.4,bx-.64,by+q,.74,TP,rot=(0,-.45,0),e=.42)
cushion(.15,.6,.3,bx-.48,by,.7,CL,rot=(0,-.5,0),e=.42)
for s in (-1,1):
    y=by+s*1.55;box(.5,.55,.36,-5.2,y,.14,WN,.012);lathe(smoothprof([(0,0),(.08,0),(.11,.08),(.06,.2),(.02,.24)],5),-5.2,y,.5,CR,40);lathe([(.15,.27),(.11,.5)],-5.2,y,.5,SH,40);ball(.05,-5.2,y,.88,BU,2);point(-5.2,y,.87,14,r=.06)
cushion(.5,1.7,.2,-2.6,by,.42,SF,e=.22);[box(.36,.05,.32,-2.6,by+q,0,WN,.008) for q in (-.6,.6)]
slab(-4.9,-1.7,22.3,26.3,.02,.018,RUG)
lounge(3.6,24.8,-pi/2-.5,SF);lounge(3.4,22.9,-pi/2+.4,SF);cyl(.26,.03,4.2,23.9,.5,MB,48,.008);cyl(.02,.5,4.2,23.9,0,BR,14,0);cyl(.18,.02,4.2,23.9,0,BR,40,.004)
box(.05,2.6,1.7,5.58,23.9,1.0,BK,.004);box(.02,2.5,1.6,5.555,23.9,1.05,LN,0);cyl(.55,.014,5.54,23.55,1.35,ART,64,0,rot=(0,pi/2,0));cyl(.36,.02,5.535,24.45,1.62,DC,64,0,rot=(0,pi/2,0));spot(3,23.9,h3-.1,(5.6,23.9,1.8),70,40)
for x,y in ((-3.6,22.6),(-3.6,26),(0,22.3),(0,26),(3.6,26.3)):cyl(.045,.012,x,y,h3-.012,GL,18,0);spot(x,y,h3-.03,(x,y,0),45,60)
for x0,x1 in ((-5.7,-1.9),(1.9,5.7)):frame(x0,x1,0,h3,28,2)
box(11.6,.2,.1,0,28,h3-.05,BK,.004);curtain(-5.6,-4.2,27.7,.02,h3,SH);curtain(4.2,5.6,27.7,.02,h3,SH)
# =============== terrace
box(18,.012,1.05,0,35.05,0,GS,0);box(18,.05,.04,0,35.05,1.05,BR,.004);[box(.012,7,1.05,s*8.95,31.6,0,GS,0) for s in (-1,1)]
box(12.6,3.2,.24,0,29.4,h3+.2,WH,.02);box(12.4,3.0,.04,0,29.4,h3+.17,OK,0)
for x in (-4,0,4):cyl(.05,.02,x,29.4,h3+.15,GL,20,0);spot(x,29.4,h3+.13,(x,29.4,0),60,64)
sofa(-3.6,32.8,3.0,pi/2,LN,pil=(CL,TP));sofa(-1.9,30.6,2.2,pi,LN,arms=True,pil=(TP,CL)) if False else None
sofa(3.6,32.8,3.0,-pi/2,LN,pil=(TP,CL))
bowl(0,33.3,.9);
for x in (-7.6,7.6):box(.7,.7,.6,x,30.2,0,DC,.02);[ball(.42,x+.12*q,30.2,.95+.1*q,HG,3,.05,q) for q in (0,1)]
# =============== light
w=C.scene.world.node_tree;w.nodes.clear();o=w.nodes.new('ShaderNodeOutputWorld');b=w.nodes.new('ShaderNodeBackground');e=w.nodes.new('ShaderNodeTexEnvironment');e.image=D.images.load(os.path.abspath(f"tex/sky_{'day' if DAY else 'eve'}.jpg"));mp=w.nodes.new('ShaderNodeMapping');tc=w.nodes.new('ShaderNodeTexCoord');mp.inputs['Rotation'].default_value=(0,0,-pi/2)
w.links.new(tc.outputs[0],mp.inputs[0]);w.links.new(mp.outputs[0],e.inputs[0]);w.links.new(e.outputs[0],b.inputs[0]);w.links.new(b.outputs[0],o.inputs[0]);b.inputs[1].default_value=1.5 if DAY else .55
if DAY:
    l=D.lights.new('sun','SUN');l.energy=6.5;l.color=lin('#ffdfb4');l.angle=.012;q=D.objects.new('S',l);C.scene.collection.objects.link(q);q.rotation_euler=Vector((.62,.95,-.62)).to_track_quat('-Z','Y').to_euler()
    kit.area(0,34,2.6,11,3,500,'#cfe2f5',rot=(pi/2,0,0));kit.area(-7,16.2,1.7,7,3,220,'#d9ead6',rot=(0,-pi/2,0))
EXP=-.6 if DAY else 0
PATHS=[[(0,1.0,-23.5,1.7,-1.6,0,3.1),(.08,.7,-15,1.7,-.9,0,2.9),(.16,.2,-5.4,1.65,-.1,3,2.4),(.2,0,-.8,1.65,-.5,8,2.0),(.28,1.6,2.2,1.65,-3.6,7.2,1.75),(.38,.7,5.5,1.9,-5.4,6.6,1.35),(.45,0,9.8,1.6,0,16,1.4),(.52,-.1,12.9,1.6,2.5,17.4,1.05),(.6,.1,14.6,1.6,-3.2,17.6,1.1),(.66,0,19.2,1.6,0,28,1.4),(.74,1.5,21.6,1.55,-4.2,25.0,.95),(.82,.6,24.8,1.6,0,34,1.4),(.9,0,27.4,1.65,-.4,40,1.35),(1,0,28.9,1.65,-.5,42,1.3)]]
PATHS+=[[(0,1.6,-24.5,1.7,-.6,0,3.0),(.08,.8,-15,1.7,-.3,0,2.9),(.16,.2,-5.4,1.65,0,3,2.4),(.2,0,-.8,1.65,-.5,8,2.0),(.28,3.2,1.6,1.7,-4.2,7,1.9),(.38,2.4,6.2,1.9,-6,6.4,1.5),(.45,0,9.8,1.6,0,16,1.4),(.52,-1.5,13.2,1.65,2.6,16.6,1.0),(.6,1.2,13.2,1.65,-3,16.6,1.0),(.66,0,19.2,1.6,0,28,1.4),(.74,2.6,21.9,1.6,-4.2,24.7,.95),(.82,.6,24.8,1.6,0,34,1.4),(.9,0,27.4,1.65,-.4,40,1.35),(1,0,28.9,1.65,-.5,42,1.3)]]
EXTRA=[(-.5,4.4,1.5),(3,4,1.6),(-2,13.5,1.5),(1,18.5,1.5),(2.5,24,1.5),(-1,27,1.5),(0,33.6,1.6)]
LOW={'grass':.12,'hedge':.18,'deck':.6,'ledge':.6,'pooltile':.3,'sheer':.5}
HI={}
VIEWS=[(k[1:4],k[4:7],62) for k in (PATHS[0][i] for i in (0,2,4,5,7,8,10,13))]

ENVS={'in':(0,6.5,2.0),'out':(1,-9,1.8)}
