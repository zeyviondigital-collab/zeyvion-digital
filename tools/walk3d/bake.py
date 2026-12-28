import sys,importlib,time,json,numpy as np,os
name,N,spp=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);mode=sys.argv[4] if len(sys.argv)>4 else ''
os.environ['MODE']=mode;tag=name+(('_'+mode) if mode else '')
m=importlib.import_module(name);import bpy,kit
obs=m.finish();C=bpy.context;D=bpy.data
t=time.time()
def log(*a):print('##',*a,round(time.time()-t),flush=True)
# split off faces nobody can ever see: they still block light, but are not unwrapped, baked or shipped
from mathutils import Vector;from mathutils.bvhtree import BVHTree
def curve(K,n=90):
    K=np.array(K,float);ts=np.linspace(0,1,n);return np.stack([np.interp(ts,K[:,0],K[:,i]) for i in (1,2,3)],1)
cams=[]
for K in m.PATHS:
    for p in curve(K):cams+=[p,p+[0,0,.35],[p[0],p[1],.03]]
cams+=list(getattr(m,'EXTRA',[]));cams=np.array(cams)
VV=[];FF=[];n0=0
for nme,o in obs.items():
    me=o.data;v=np.empty(len(me.vertices)*3);me.vertices.foreach_get('co',v);gl=[kit.MATS[x.name]['kind']=='glass' for x in me.materials]
    VV+=[tuple(q) for q in v.reshape(-1,3)];FF+=[[i+n0 for i in p.vertices] for p in me.polygons if not gl[p.material_index]];n0+=len(me.vertices)
bvh=BVHTree.FromPolygons(VV,FF);rg=np.random.default_rng(1)
vf=f'vis_{name}.npz';keepall={}
if os.path.exists(vf):keepall=dict(np.load(vf))
for nme,o in list(obs.items()):
    me=o.data
    if nme not in keepall:
        keep=np.zeros(len(me.polygons),bool)
        for p in me.polygons:
            nrm=p.normal;cs=[me.vertices[i].co for i in p.vertices];c0=p.center;k=min(24,1+int(p.area*12)) 
            pts=[c0]+[c0.lerp(c,.85) for c in cs[:4]]
            if p.area>.08:
                for _ in range(k):
                    w=rg.dirichlet(np.ones(len(cs)));pts.append(sum((c*float(a) for c,a in zip(cs,w)),Vector((0,0,0))))
            for P in pts:
                P=P+nrm*.004;d=cams-np.array(P);f=np.where(d@np.array(nrm)>0)[0]
                if len(f)==0:break
                f=f[::max(1,len(f)//40)] if p.area<=.08 else rg.permutation(f)[:40]
                for i in f:
                    v=Vector(d[i]);L=v.length
                    if bvh.ray_cast(P,v/L,L-.01)[0] is None:keep[p.index]=True;break
                if keep[p.index]:break
        vk=np.zeros(len(me.vertices),bool)
        for p in me.polygons:
            if keep[p.index]:vk[list(p.vertices)]=True
        for p in me.polygons:
            if p.area<.05 and vk[list(p.vertices)].any():keep[p.index]=True
        keepall[nme]=keep
np.savez(vf,**keepall);log('visible',{k:(int(v.sum()),len(v)) for k,v in keepall.items()})
import bmesh
for nme,o in list(obs.items()):
    keep=keepall[nme]
    if keep.all():continue
    h=o.copy();h.data=o.data.copy();h.name='HID_'+nme;C.scene.collection.objects.link(h)
    for ob,flag in ((o,False),(h,True)):
        bm=bmesh.new();bm.from_mesh(ob.data);bm.faces.ensure_lookup_table();bmesh.ops.delete(bm,geom=[f for f in bm.faces if keep[f.index]==flag],context='FACES');bm.to_mesh(ob.data);bm.free()
ba=[o for n,o in obs.items() if not n.endswith('_x') and len(o.data.polygons)]
uvf=f'uv_{name}.npz'
for o in ba:o.data.uv_layers.active=o.data.uv_layers['lm']
if not os.path.exists(uvf):
    bpy.ops.object.select_all(action='DESELECT')
    for o in ba:o.select_set(True)
    C.view_layer.objects.active=ba[0];bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=0,area_weight=0.,correct_aspect=False,scale_to_bounds=False);log('unwrap')
    bpy.ops.uv.select_all(action='SELECT');bpy.ops.uv.average_islands_scale();bpy.ops.object.mode_set(mode='OBJECT')
    LOW=getattr(m,'LOW',{});HI=getattr(m,'HI',{})
    for o in ba:
        a=np.empty(len(o.data.loops)*2,np.float32);o.data.uv_layers['lm'].data.foreach_get('uv',a);a=a.reshape(-1,2)
        w=np.ones(len(o.data.loops),np.float32)*HI.get(o.name,1 if not o.name.startswith('p_') else 2.2)
        names=[x.name for x in o.data.materials]
        for p in o.data.polygons:
            k=LOW.get(names[p.material_index])
            if k:w[p.loop_start:p.loop_start+p.loop_total]*=k
        a*=w[:,None];o.data.uv_layers['lm'].data.foreach_set('uv',a.ravel())
    bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.pack_islands(rotate=True,scale=True,margin_method='FRACTION',margin=5/N,shape_method='AABB' if False else 'CONVEX');bpy.ops.object.mode_set(mode='OBJECT');log('pack')
    sv={}
    for o in ba:
        a=np.empty(len(o.data.loops)*2,np.float32);o.data.uv_layers['lm'].data.foreach_get('uv',a);sv[o.name]=a
    np.savez(uvf,**sv)
else:
    z=np.load(uvf)
    for o in ba:o.data.uv_layers['lm'].data.foreach_set('uv',z[o.name])
if mode=='uvonly':sys.exit()
if 'DUMP' in os.environ:
    P=[];Q=[];par=[]
    def find(i):
        while par[i]!=i:par[i]=par[par[i]];i=par[i]
        return i
    seen={}
    for o in ba:
        a=np.empty(len(o.data.loops)*2,np.float32);o.data.uv_layers['lm'].data.foreach_get('uv',a);a=a.reshape(-1,2)
        for p in o.data.polygons:
            c=a[p.loop_start:p.loop_start+p.loop_total];i=len(P);par.append(i);P.append(c);Q.append(len(c))
            for u,v in c:
                k=(round(float(u)*N*8),round(float(v)*N*8))
                if k in seen:par[find(i)]=find(seen[k])
                else:seen[k]=i
    ids=np.array([find(i) for i in range(len(P))]);_,ids=np.unique(ids,return_inverse=True)
    np.savez(f'isl_{name}.npz',uv=np.concatenate(P),n=np.array(Q),id=ids);log('islands',ids.max()+1);sys.exit()
if 'EXPORT' in os.environ:
    out=[o for n,o in obs.items() if len(o.data.polygons)]
    # close pinholes: bring back small hidden faces that touch visible ones, lit like their neighbour
    for nme,o in obs.items():
        h=D.objects.get('HID_'+nme)
        if not h or nme.endswith('_x') or not len(o.data.polygons):continue
        key=lambda c:(round(c.x,4),round(c.y,4),round(c.z,4));L={}
        lu=o.data.uv_layers['lm'].data
        for p in o.data.polygons:
            for li in p.loop_indices:L.setdefault((key(o.data.vertices[o.data.loops[li].vertex_index].co),p.material_index),lu[li].uv.copy())
        hm=h.data;hu=hm.uv_layers['lm'].data;use=set()
        for ring in range(3):
            add={}
            for p in hm.polygons:
                if p.index in use or p.area>.02:continue
                ks=[(key(hm.vertices[v].co),p.material_index) for v in p.vertices];g=next((L[k] for k in ks if k in L),None)
                if g is None:continue
                use.add(p.index)
                for li,k in zip(p.loop_indices,ks):hu[li].uv=L.get(k,g) if False else g
                for k in ks:add.setdefault(k,g)
            for k,g in add.items():L.setdefault(k,g)
        bm=bmesh.new();bm.from_mesh(hm);bm.faces.ensure_lookup_table();bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.index not in use],context='FACES');bm.to_mesh(hm);bm.free();h.name='fill_'+nme;log('filled',nme,len(use))
        if len(use):out.append(h)
    for o in out:
        ns=[x.name for x in o.data.materials]
        for i,n in enumerate(ns):
            q=D.materials.get('E_'+n) or D.materials.new('E_'+n);q.use_nodes=True;k=list(kit.MATS).index(n);q.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(k/80,.5,.5,1);o.data.materials[i]=q
    for x in list(D.materials):
        if not x.name.startswith('E_'):x.name='old_'+x.name
    for x in list(D.materials):
        if x.name.startswith('E_'):x.name=x.name[2:]
    bpy.ops.object.select_all(action='DESELECT');[o.select_set(True) for o in out]
    bpy.ops.export_scene.gltf(filepath=os.path.abspath(f'{name}.glb'),use_selection=True,export_yup=True,export_normals=True,export_tangents=False,export_lights=False,export_cameras=False,export_animations=False,export_image_format='NONE')
    json.dump(kit.MATS,open(f'{name}.json','w'));log('exported');sys.exit()
if 'ENV' in os.environ:
    s=C.scene;s.render.engine='CYCLES';c=D.cameras.new('p');c.type='PANO'
    try:c.panorama_type='EQUIRECTANGULAR'
    except Exception:c.cycles.panorama_type='EQUIRECTANGULAR'
    q=D.objects.new('p',c);C.scene.collection.objects.link(q);s.camera=q;s.render.resolution_x=512;s.render.resolution_y=256;s.cycles.samples=160;s.cycles.use_denoising=True;s.render.image_settings.file_format='HDR'
    from mathutils import Euler
    for k,p in m.ENVS.items():
        q.location=p;q.rotation_euler=Euler((np.pi/2,0,0));s.render.filepath=os.path.abspath(f'env_{tag}_{k}.hdr');bpy.ops.render.render(write_still=True);log('env',k)
    sys.exit()
img=D.images.new('LM',N,N,alpha=True,float_buffer=True);img.colorspace_settings.name='Non-Color'
# metals reflect; for the diffuse bake treat them as dull
for mt in D.materials:
    nt=mt.node_tree;b=nt.nodes.get('Principled BSDF')
    if b:b.inputs['Metallic'].default_value=0
    tn=nt.nodes.new('ShaderNodeTexImage');tn.image=img;nt.nodes.active=tn
s=C.scene;s.cycles.samples=spp;s.cycles.use_denoising=False;s.cycles.use_adaptive_sampling=False;s.render.bake.margin=6;s.render.bake.use_clear=False;s.cycles.sample_clamp_indirect=3
s.render.bake.use_pass_color=False;s.render.bake.use_pass_direct=True;s.render.bake.use_pass_indirect=True
for o in ba:
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);C.view_layer.objects.active=o
    bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},use_clear=False);log('bake',o.name)
a=np.empty(N*N*4,np.float32);img.pixels.foreach_get(a);np.save(f'lm_{tag}.npy',a.reshape(N,N,4)[...,:].astype(np.float16));log('saved')
