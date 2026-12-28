exec(open('tex.py').read().split("# travertine slabs")[0])
N=1024
# ledge stone
r=np.random.default_rng(12);c=np.zeros((N,N,3));h=np.zeros((N,N));y=0;g=fbm(N,6,5,.5,120);t=col(g*.16+.5,[(0,'#8d7f6b'),(.4,'#a99a83'),(.7,'#c3b59d'),(1,'#d9ccb6')])
while y<N:
    hh=int(r.integers(34,74));hh=hh if N-y-hh>34 else N-y;x0=int(r.integers(0,200));x=0
    while x<N:
        w=int(r.integers(120,330));w=w if N-x-w>110 else N-x;xs=(np.arange(x,x+w)+x0)%N;k=1+r.normal()*.11;tt=np.array([1+r.normal()*.007 for _ in range(3)])
        c[np.ix_(range(y,y+hh),xs)]=t[np.ix_(range(y,y+hh),xs)]*k*tt
        yy,xx=np.mgrid[:hh,:w];e=np.minimum(np.minimum(yy,hh-1-yy),np.minimum(xx,w-1-xx));h[np.ix_(range(y,y+hh),xs)]=np.clip(e/7,0,1)*(.7+r.uniform(0,.6));c[np.ix_(range(y,y+hh),xs)]*=np.clip(.35+e/5,0,1)[...,None];x+=w
    y+=hh
save('ledge',c);normal('ledge_n',cv2.resize(cv2.GaussianBlur(h,(0,0),1.6)+g*.05,(512,512)),2.2)
a=np.zeros((N,N));cc=np.zeros((N,N,3));
for i in range(9000):
    x,y=r.integers(N,size=2);l=int(r.integers(9,20));L=np.zeros((49,49),np.uint8);cv2.ellipse(L,(24,24),(l,l//3),r.uniform(0,360),0,360,1,-1);ys=(np.arange(49)+y)%N;xs=(np.arange(49)+x)%N;q=np.ix_(ys,xs);s=(i/9000)**1.3*(.7+.5*r.random());col0=np.array([78,98,52])*s+np.array([10,14,8])+r.normal(0,5,3);cc[q]=np.where(L[...,None]>0,col0,cc[q])
save('leafy',cc)
gr=noise(N,300,300,130)*.6+noise(N,60,60,131)*.5+noise(N,5,5,132)*.5;save('grass',col(gr*.16+.45,[(0,'#2c3a1c'),(.5,'#566b34'),(1,'#8a9a5a')]))
# skies: equirect, u=0.5 looks along +Y (towards the sea)
W,H=4096,2048
def cloud(seed,sx,sy):
    n=2048;a=0
    for i in range(6):a=a+noise(n,sx*2**i,sy*2**i,seed+i)*.55**i
    a/=a.std();return np.hstack([a,a])[:H//2,:]
def sky(name,stops,sunaz,sunel,suncol,cl,cloudhi,cloudlo,sea,lights,q=90):
    el=np.linspace(90,-90,H)[:,None]*np.ones((1,W));az=np.linspace(-180,180,W)[None]*np.ones((H,1))
    c=col((el+0)/90,stops).astype(np.float32)
    d=np.cos(np.radians(el))*np.cos(np.radians(sunel))*np.cos(np.radians(az-sunaz))+np.sin(np.radians(el))*np.sin(np.radians(sunel));ang=np.degrees(np.arccos(np.clip(d,-1,1)))
    glow=(np.exp(-(ang/34)**1.1)*.75+np.exp(-ang/6)*.8)[...,None];c+=glow*np.array(suncol)
    k=cloud(cl,3,14);kk=np.zeros((H,W));kk[:H//2]=k;elk=np.clip(el/7,0,1)*np.clip((70-el)/40,0,1);m=np.clip((kk-.35)*.75,0,1)**1.2*elk
    near=np.exp(-ang/40)[...,None];cc=np.array(cloudlo)*(1-near)+np.array(cloudhi)*near;c=c*(1-m[...,None]*.8)+cc*m[...,None]*.8
    # sea
    b=el<0;ref=c[::-1]*.55+np.array(sea)*.45;rip=np.zeros((H,W));rn=np.hstack([noise(2048,10,260,cl+50)]*2);rip[H//2:]=rn[:H//2]
    dep=np.clip(-el/22,0,1)[...,None];s=ref*(1-dep)+np.array(sea)*dep;s*=(1+.09*rip[...,None]*np.clip(-el/2,0,1)[...,None]);c=np.where(b[...,None],s,c)
    # skyline
    rr=np.random.default_rng(9);px=W/360;ppy=H/180
    for lay,(n,lo,hi,dk) in enumerate(((70,.5,2.2,.62),(46,.8,4.2,.42))):
        for _ in range(n):
            a0=rr.normal(-24,11) if rr.random()<.7 else rr.normal(30,9);w=rr.uniform(.35,.95);hh=rr.uniform(lo,hi)*np.exp(-((a0+22)/16)**2*.5)+.35
            x0=int((a0+180)*px);x1=int(x0+w*px)+1;y1=H//2;y0=int(y1-hh*ppy);base=c[max(0,y0-6),x0]*dk+np.array(sea)*.18
            c[y0:y1,x0:x1]=base
            if hh>2.4 and rr.random()<.5:c[y0-int(.5*ppy*rr.random())-3:y0,(x0+x1)//2:(x0+x1)//2+1]=base
            if lights:
                for yy in range(y0+1,y1,2):
                    for xx in range(x0,x1,2):
                        if rr.random()<lights:c[yy,xx]=np.array([255,206,140])*rr.uniform(.5,1)
    c[H//2:H//2+3]=c[H//2:H//2+3]*.8+np.array(sea)*.2
    c=np.clip(c,0,255);cv2.imwrite(f'tex/{name}.jpg',c.astype(np.uint8)[...,::-1],[1,q])
sky('sky_day',[(0,'#e9dcc8'),(.08,'#d3d9dc'),(.25,'#9dbcd6'),(.6,'#5f8fbe'),(1,'#3f6fa6')],-150,27,(120,95,55),200,(255,246,228),(226,232,238),(58,106,128),0)
sky('sky_eve',[(0,'#e58a55'),(.05,'#d98468'),(.14,'#9a6a86'),(.3,'#4d4f82'),(.6,'#26305f'),(1,'#141b3d')],14,2,(150,80,30),230,(255,158,104),(96,78,118),(38,48,82),.34)
