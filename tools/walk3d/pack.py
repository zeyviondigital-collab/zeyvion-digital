import sys,numpy as np,cv2,pyoidn,json,os,re,subprocess
name,tag,out=sys.argv[1:4]   # atelier atelier light | estate estate_eve evening
a=np.load(f'lm_{tag}.npy').astype(np.float32);N=a.shape[0];rgb=np.ascontiguousarray(np.nan_to_num(a[...,:3]))
res=np.empty_like(rgb)
with pyoidn.Device(pyoidn.OIDN_DEVICE_TYPE_CPU) as d:
    d.commit();f=pyoidn.Filter(d,pyoidn.OIDN_FILTER_TYPE_RT_LIGHTMAP);f.set_image(pyoidn.OIDN_IMAGE_COLOR,rgb,pyoidn.OIDN_FORMAT_FLOAT3);f.set_image(pyoidn.OIDN_IMAGE_OUTPUT,res,pyoidn.OIDN_FORMAT_FLOAT3);f.commit();f.execute();print('oidn',d.get_error())
# keep every island clean: blur only inside itself (more where it is thin), then grow outwards
import subprocess,ctypes
if not os.path.exists('isl.so'):
    open('isl.c','w').write("""
#include <math.h>
#include <stdlib.h>
#include <string.h>
void blur(int N,float*im,int*id,float*thin,float*out){
 #pragma omp parallel for
 for(int y=0;y<N;y++)for(int x=0;x<N;x++){long k=(long)y*N+x;int d=id[k];if(!d)continue;float s=thin[k];int R=(int)ceilf(s*2.2f);float w=0,a=0,b=0,c=0;
  for(int j=-R;j<=R;j++){int Y=y+j;if(Y<0||Y>=N)continue;for(int i=-R;i<=R;i++){int X=x+i;if(X<0||X>=N)continue;long q=(long)Y*N+X;if(id[q]!=d)continue;float g=expf(-(i*i+j*j)/(2*s*s));w+=g;a+=g*im[3*q];b+=g*im[3*q+1];c+=g*im[3*q+2];}}
  out[3*k]=a/w;out[3*k+1]=b/w;out[3*k+2]=c/w;}
}
void grow(int N,float*im,int*id,int it){int*t=malloc(sizeof(int)*(long)N*N);
 for(int n=0;n<it;n++){memcpy(t,id,sizeof(int)*(long)N*N);
  for(int y=0;y<N;y++)for(int x=0;x<N;x++){long k=(long)y*N+x;if(t[k])continue;float w=0,a=0,b=0,c=0;int d=0;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){int X=x+i,Y=y+j;if(X<0||Y<0||X>=N||Y>=N)continue;long q=(long)Y*N+X;if(!t[q])continue;w++;a+=im[3*q];b+=im[3*q+1];c+=im[3*q+2];d=t[q];}
   if(d){im[3*k]=a/w;im[3*k+1]=b/w;im[3*k+2]=c/w;id[k]=d;}}}
 free(t);}
""");subprocess.run('gcc -O3 -march=native -fopenmp -shared -fPIC isl.c -o isl.so -lm',shell=True,check=True)
z=np.load(f'isl_{name}.npz');ID=np.zeros((N,N),np.int32);o=0
for n,i in zip(z['n'],z['id']):
    c=z['uv'][o:o+n]*N-.5;o+=n;cv2.fillPoly(ID,[np.round(c*16).astype(np.int32)],int(i)+1,lineType=cv2.LINE_8,shift=4)
edge=np.zeros((N,N),np.uint8)
for ax in (0,1):edge|=(np.roll(ID,1,ax)!=ID).astype(np.uint8)|(np.roll(ID,-1,ax)!=ID).astype(np.uint8)
dist=cv2.distanceTransform(1-edge,cv2.DIST_L2,5);mx=np.zeros(ID.max()+1,np.float32);np.maximum.at(mx,ID.ravel(),dist.ravel())
r=mx[ID];th=np.where(r<9,3.6,np.where(r<22,2.6,1.1)).astype(np.float32);th=np.maximum(th,np.where(dist<4,2.2,0)).astype(np.float32)
src=np.where((ID>0)[...,None]&(np.repeat((dist<1.5)[...,None],3,-1)|(r<14)[...,None]),rgb*.35+res*.65,res).astype(np.float32);src=np.ascontiguousarray(np.minimum(src,40))
L=ctypes.CDLL('./isl.so');f=lambda a:a.ctypes.data_as(ctypes.c_void_p);OU=np.zeros_like(src);ID=np.ascontiguousarray(ID)
L.blur(N,f(src),f(ID),f(th),f(OU));L.grow(N,f(OU),f(ID),10);res=OU;res[ID==0]=np.median(res[ID>0],0);print('islands',len(mx))
sat=float(sys.argv[4]) if len(sys.argv)>4 else .85
L=res@np.array([.2126,.7152,.0722],np.float32);res=np.maximum(L[...,None]+(res-L[...,None])*sat,0)
M=float(np.percentile(res.max(-1),99.6));print('scale',M)
e=np.clip(res/M,0,1)**(1/3.2)
# Blender images start at the bottom, glTF UVs at the top
e=e[::-1]
from PIL import Image
O=f'../../public/{name}-walk-in/'
im=(e*255+.5).astype(np.uint8);Image.fromarray(im).save(O+out+'.webp',quality=90,method=5)
Image.fromarray(cv2.resize(im,(2048,2048),interpolation=cv2.INTER_AREA)).save(O+out+'-s.webp',quality=86,method=5)
j=json.load(open('scales.json')) if os.path.exists('scales.json') else {};j[tag]=round(M,4);json.dump(j,open('scales.json','w'));print({k:os.path.getsize(O+k)//1024 for k in os.listdir(O)})
