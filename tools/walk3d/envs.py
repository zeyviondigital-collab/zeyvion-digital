import cv2,numpy as np,os
O='../../public/'
for src,dst in (('atelier_in','atelier-walk-in/in'),('atelier_out','atelier-walk-in/out'),('estate_eve_in','estate-walk-in/e-in'),('estate_eve_out','estate-walk-in/e-out'),('estate_day_in','estate-walk-in/d-in'),('estate_day_out','estate-walk-in/d-out')):
    f=f'env_{src}.hdr'
    if os.path.exists(f):
        a=cv2.imread(f,-1);a=cv2.resize(a,(256,128),interpolation=cv2.INTER_AREA);a=np.minimum(a,60);cv2.imwrite(O+dst+'.hdr',np.roll(a,-64,1))
from PIL import Image
for s,d in (('sky_eve2','sky-evening'),('sky_day','sky-day')):Image.open(f'tex/{s}.jpg').resize((3072,1536),3).save(O+'estate-walk-in/'+d+'.webp',quality=84,method=5)
# showroom sky: the evening one without sea or city
a=np.asarray(Image.open('tex/sky_eve.jpg').resize((1024,512)))[:, :].astype(float);y=np.linspace(1,-1,512)[:,None,None]
st=[(-1,(11,13,20)),(-.02,(42,42,58)),(.02,(122,90,82)),(.12,(74,74,102)),(.45,(29,39,66)),(1,(14,20,40))]
g=np.stack([np.interp(np.sin(np.linspace(np.pi/2,-np.pi/2,512)),[p for p,_ in st],[c[k] for _,c in st]) for k in range(3)],-1)[:,None,:]*np.ones((1,1024,1));Image.fromarray(g.astype(np.uint8)).save(O+'atelier-walk-in/sky.webp',quality=92)
