import json,os,subprocess,re,sys,shutil
from PIL import Image
R='../../public/';sc=json.load(open('scales.json'))
sys.path.insert(0,'.')
exec(open('src/shell.py').read())
def paths(n):
    s=open(n+'.py').read();i=s.index('\nPATHS=');P=eval(s[i+7:s.index('\n',i+7)]);i=s.index('\nPATHS+=');return P+eval(s[i+8:s.index('\n',i+8)])
def names(m):return [v for d in m.values() for v in ((d['map'],1),(d['normal'],0)) if v[0]]
need=[('water_n',0)]
for n in ('atelier','estate'):
    if not os.path.exists(n+'.json'):continue
    m=json.load(open(n+'.json'));need+=names(m);json.dump(m,open(f'{R}{n}-walk-in/materials.json','w'),separators=(',',':'))
    subprocess.run(['npx','gltf-transform','optimize',n+'.glb',f'{R}{n}-walk-in/model.glb','--compress','meshopt','--simplify','false','--instance','false','--palette','false','--join','true','--flatten','false','--texture-compress','false','--weld','true','--prune','false'],check=True,stdout=subprocess.DEVNULL)
for n,srgb in set(need):
    im=Image.open(f'tex/{n}.jpg').convert('RGB');im.save(f'{R}walk3d/tex/{n}.webp',quality=82 if srgb else 88,method=5)
shutil.copy('node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2',R+'walk3d/cormorant.woff2');shutil.copy('src/walk.css',R+'walk3d/walk.css')
for n,vars in (('atelier',{'LMSCALE':sc.get('atelier',1)}),('estate',{'LMSCALE_E':sc.get('estate_eve',1),'LMSCALE_D':sc.get('estate_day',1)})):
    P,slim=paths(n)
    d=[f'--define:{k}={json.dumps(v)}' for k,v in {**vars,'PATH':P,'SLIM':slim}.items()]
    subprocess.run(['npx','esbuild',f'src/{n}.js','--bundle','--minify','--format=esm','--target=es2021',f'--outfile={R}{n}-walk-in/main.js',*d],check=True,stderr=subprocess.DEVNULL)
subprocess.run(f'du -sh {R}atelier-walk-in {R}estate-walk-in {R}walk3d; ls -la {R}atelier-walk-in {R}estate-walk-in | awk \'{{print $5,$9}}\'',shell=True)
