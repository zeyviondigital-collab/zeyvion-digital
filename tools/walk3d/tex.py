import numpy as np,cv2
rng=np.random.default_rng(4)
def noise(n,sx,sy,seed=None):
    r=np.random.default_rng(seed) if seed is not None else rng
    f=np.fft.fft2(r.normal(size=(n,n)));y=np.fft.fftfreq(n)[:,None]*n;x=np.fft.fftfreq(n)[None]*n
    g=np.exp(-((x/sx)**2+(y/sy)**2)/2);a=np.fft.ifft2(f*g).real;a-=a.mean();return a/a.std()
def fbm(n,s,o=5,ax=1,seed=1):
    a=0
    for i in range(o):a=a+noise(n,s*2**i*ax,s*2**i,seed+i)*.55**i
    return a/a.std()
def col(a,stops):
    a=np.clip(a,0,1);xs=[s[0] for s in stops];return np.stack([np.interp(a,xs,[int(s[1][k:k+2],16) for s in stops]) for k in (1,3,5)],-1)
def save(n,c,q=88):cv2.imwrite(f'tex/{n}.jpg',np.clip(c,0,255).astype(np.uint8)[...,::-1],[1,q])
def normal(n,h,k):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k;dy=(np.roll(h,-1,0)-np.roll(h,1,0))*k
    v=np.stack([-dx,dy,np.ones_like(h)],-1);v/=np.linalg.norm(v,axis=-1,keepdims=True);save(n,(v*.5+.5)*255,90)
N=1024
# travertine slabs: 2.4 m tile, 1.2 m slabs
def trav(name,stops,joint,slabs=2):
    b=fbm(N,1.5,6,.18,11)*.5+noise(N,3,60,5)*.28+fbm(N,6,4,.5,31)*.22
    s=N//slabs;c=np.zeros((N,N,3));r=np.random.default_rng(3)
    full=col(b*.17+.5,stops)
    for i in range(slabs):
        for j in range(slabs):
            t=np.roll(full,(r.integers(N),r.integers(N)),(0,1))[i*s:(i+1)*s,j*s:(j+1)*s]*(1+r.normal()*.022);c[i*s:(i+1)*s,j*s:(j+1)*s]=t
    p=noise(N,28,95,77)+noise(N,8,30,78)*.6;pit=np.clip((p-2.25)*2.2,0,1)[...,None];c=c*(1-pit*.28)
    if joint:
        for i in range(slabs):
            for w in range(-1,1):c[(i*s+w)%N]*=joint;c[:,(i*s+w)%N]*=joint
    save(name,c)
trav('travertine',[(0,'#b8a183'),(.35,'#cdb99b'),(.6,'#d9c8ac'),(1,'#e8dcc6')],.72)
trav('stone',[(0,'#8f8472'),(.4,'#a89c88'),(.65,'#b8ad99'),(1,'#cdc4b2')],.7,3)
# marble
w=fbm(N,2,5,1,50);v=np.abs(fbm(N,1.6,5,1,60)+w*.35);vein=np.exp(-(v/.05)**1.0)*np.clip(fbm(N,2,3,1,70)*.5+.55,0,1)
v2=np.abs(fbm(N,3,5,1,90)+w*.3);vein=np.clip(vein*.9+np.exp(-(v2/.03))*.35,0,1)
m=col(fbm(N,2,4,1,80)*.12+.6,[(0,'#dcd8d1'),(1,'#f4f1ec')]);save('marble',m*(1-vein[...,None]*np.array([.42,.45,.5])))
v=np.clip(vein*1.1,0,1)[...,None];save('darkmarble',col(fbm(N,2,4,1,81)*.15+.4,[(0,'#15130f'),(1,'#3b342b')])*(1-v)+np.array([196,168,122])*v*.9)
# wood: grain runs along V
def wood(name,stops,planks,seed):
    g=fbm(N,1.2,6,1,seed);r=np.random.default_rng(seed);out=np.zeros((N,N,3));pw=N//planks
    gr=noise(N,90,1.6,seed+20)*.5+noise(N,300,5,seed+21)*.33+noise(N,14,1.2,seed+22)*.6;ful=col(gr*.16+.5,stops)
    for i in range(planks):
        out[:,i*pw:(i+1)*pw]=np.roll(ful,(r.integers(N),r.integers(N)),(0,1))[:,i*pw:(i+1)*pw]*(1+r.normal()*.05)
        if planks>1:out[:,i*pw:i*pw+2]*=.6
    save(name,out)
wood('walnut',[(0,'#3a2416'),(.45,'#5b3a24'),(.7,'#704a30'),(1,'#8a6143')],1,5)
wood('oak',[(0,'#94714a'),(.45,'#b18c61'),(.7,'#c09d73'),(1,'#d2b48c')],1,9)
wood('oakfloor',[(0,'#8f6c47'),(.45,'#ab865c'),(.7,'#ba966c'),(1,'#cdae86')],8,14)
save('plaster',255*(1+.014*fbm(N,2,5,1,40)[...,None])*.955);normal('plaster_n',cv2.resize(fbm(N,8,5,1,41),(512,512)),.22)
n=512;c=np.zeros((n,n));r=np.random.default_rng(8)
for _ in range(5200):
    x,y=r.integers(n,size=2);a=r.uniform(0,6.3);h=r.uniform(.5,1);L=np.zeros((25,25));cv2.ellipse(L,(12,12),(int(r.integers(4,8)),int(r.integers(3,5))),a*57,0,360,h,-1);L=cv2.GaussianBlur(L,(0,0),1.6)
    ys=(np.arange(25)+y)%n;xs=(np.arange(25)+x)%n;c[np.ix_(ys,xs)]=np.maximum(c[np.ix_(ys,xs)],L)
c=(c-c.min())/(c.max()-c.min());normal('boucle_n',c,3.2);save('boucle',(255*(.74+.26*c))[...,None]*np.ones(3))
h=np.abs(noise(n,40,40,3))+.5*np.abs(noise(n,80,80,4));normal('leather_n',np.clip(h,0,1.2),.55)
yy,xx=np.mgrid[:n,:n];wv=np.sin(xx*2*np.pi/8)*np.sin(yy*2*np.pi/8);normal('weave_n',wv+noise(n,60,60,6)*.2,.35)
save('rug',col(fbm(N,3,5,1,95)*.13+.55+noise(N,200,200,96)*.035,[(0,'#a99c86'),(1,'#e6dcc9')]))
normal('water_n',cv2.resize(fbm(N,4,3,1,99),(512,512)),2.4)
