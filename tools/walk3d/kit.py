import bpy,bmesh,math,json,sys,os,time,numpy as np
from mathutils import Vector,Matrix,Euler
D=bpy.data;C=bpy.context
MATS={};GROUP={}
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=C.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.world=D.worlds.new('w');s.world.use_nodes=True
    s.view_settings.view_transform='AgX';s.cycles.max_bounces=7;s.cycles.diffuse_bounces=5;s.cycles.glossy_bounces=3;s.cycles.transparent_max_bounces=8;s.cycles.transmission_bounces=4
    s.cycles.sample_clamp_indirect=4;s.cycles.caustics_reflective=False;s.cycles.caustics_refractive=False;s.render.threads_mode='AUTO';s.cycles.use_adaptive_sampling=True
def lin(h):
    h=h.lstrip('#');return [((v/12.92) if v<=.04045 else ((v+.055)/1.055)**2.4) for v in (int(h[i:i+2],16)/255 for i in (0,2,4))]
def mat(name,color='#ffffff',rough=.6,metal=0,map=None,scale=1,normal=None,nk=1,nscale=None,emit=0,alpha=1,kind='std',bake=True):
    m=D.materials.new(name);m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF']
    c=lin(color)
    if kind=='emit':
        nt.nodes.clear();o=nt.nodes.new('ShaderNodeOutputMaterial');e=nt.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(*c,1);e.inputs[1].default_value=emit;nt.links.new(e.outputs[0],o.inputs[0])
    elif kind=='glass':
        nt.nodes.clear();o=nt.nodes.new('ShaderNodeOutputMaterial');t=nt.nodes.new('ShaderNodeBsdfTransparent');g=nt.nodes.new('ShaderNodeBsdfGlossy');g.inputs['Roughness'].default_value=.02;x=nt.nodes.new('ShaderNodeMixShader');x.inputs[0].default_value=.07
        t.inputs[0].default_value=(*c,1);nt.links.new(t.outputs[0],x.inputs[1]);nt.links.new(g.outputs[0],x.inputs[2]);nt.links.new(x.outputs[0],o.inputs[0])
    else:
        b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
        if map:
            u=nt.nodes.new('ShaderNodeUVMap');u.uv_map='uv';mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1/scale,1/scale,1);t=nt.nodes.new('ShaderNodeTexImage');t.image=D.images.load(os.path.abspath(f'tex/{map}.jpg'),check_existing=True)
            mx=nt.nodes.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=1;mx.inputs[7].default_value=(*c,1)
            nt.links.new(u.outputs[0],mp.inputs[0]);nt.links.new(mp.outputs[0],t.inputs[0]);nt.links.new(t.outputs[0],mx.inputs[6]);nt.links.new(mx.outputs[2],b.inputs['Base Color'])
    MATS[name]=dict(color=color,rough=rough,metal=metal,map=map,scale=scale,normal=normal,nk=nk,nscale=nscale or scale,emit=emit,alpha=alpha,kind=kind,bake=bake and kind=='std')
    return name
cur='room'
def group(n):
    global cur;cur=n
def fin(o,m,smooth=False,loc=(0,0,0),rot=(0,0,0),uvoff=(0,0)):
    C.scene.collection.objects.link(o) if o.name not in C.scene.collection.objects else None
    if m:o.data.materials.clear();o.data.materials.append(D.materials[m])
    o.matrix_world=Matrix.Translation(loc)@Euler(rot).to_matrix().to_4x4()
    o['g']=cur;bpy.context.view_layer.update()
    o.data.transform(o.matrix_world);o.matrix_world=Matrix.Identity(4)
    me=o.data;[me.uv_layers.remove(l) for l in list(me.uv_layers)];uv=me.uv_layers.new(name='uv');me.uv_layers.new(name='lm')
    for p in me.polygons:
        p.use_smooth=smooth;n=p.normal;a=max(range(3),key=lambda i:abs(n[i]))
        for li in p.loop_indices:
            v=me.vertices[me.loops[li].vertex_index].co
            uv.data[li].uv=((v.y,v.z) if a==0 else (v.x,v.z) if a==1 else (v.x,v.y))
    return o
def obj(bm,m,**k):
    me=D.meshes.new('m');bm.to_mesh(me);bm.free();return fin(D.objects.new('o',me),m,**k)
def box(sx,sy,sz,x,y,z,m,bev=.008,rz=0,seg=2,rot=None):
    "centre x,y; z = bottom"
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=(sx,sy,sz),verts=bm.verts)
    b=min(bev,min(sx,sy,sz)*.45)
    if b>0:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=b,segments=seg,affect='EDGES',profile=.5)
    o=obj(bm,m,loc=(x,y,z+sz/2),rot=rot or (0,0,rz));
    return o
def cyl(r,h,x,y,z,m,seg=48,bev=.006,r2=None,rot=(0,0,0)):
    bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=h)
    if bev:
        e=[e for e in bm.edges if len(e.link_faces)==2 and any(len(f.verts)>4 for f in e.link_faces)];bmesh.ops.bevel(bm,geom=e,offset=min(bev,h*.4,r*.4),segments=2,affect='EDGES',profile=.5)
    o=obj(bm,m,smooth=True,loc=(x,y,z+h/2),rot=rot)
    for p in o.data.polygons:
        if len(p.vertices)>4:p.use_smooth=False
    return o
def lathe(prof,x,y,z,m,seg=56,rot=(0,0,0),s=1):
    bm=bmesh.new();rings=[]
    for r,h in prof:
        rings.append([bm.verts.new((r*s*math.cos(2*math.pi*i/seg),r*s*math.sin(2*math.pi*i/seg),h*s)) for i in range(seg)] if r>1e-4 else [bm.verts.new((0,0,h*s))])
    for a,b in zip(rings,rings[1:]):
        for i in range(seg):
            j=(i+1)%seg
            if len(a)==1 and len(b)==1:continue
            if len(a)==1:bm.faces.new((a[0],b[j],b[i]))
            elif len(b)==1:bm.faces.new((a[i],a[j],b[0]))
            else:bm.faces.new((a[i],a[j],b[j],b[i]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    o=obj(bm,m,smooth=True,loc=(x,y,z),rot=rot)
    if m=='shadein':_flip(o)
    return o
def smoothprof(pts,n=6):
    out=[];P=[pts[0]]+list(pts)+[pts[-1]]
    for i in range(1,len(P)-2):
        for k in range(n):
            t=k/n;out.append(tuple(.5*((2*P[i][c])+(-P[i-1][c]+P[i+1][c])*t+(2*P[i-1][c]-5*P[i][c]+4*P[i+1][c]-P[i+2][c])*t*t+(-P[i-1][c]+3*P[i][c]-3*P[i+1][c]+P[i+2][c])*t**3) for c in (0,1)))
    out.append(pts[-1]);return [(max(0,a),b) for a,b in out]
def cushion(sx,sy,sz,x,y,z,m,rot=(0,0,0),e=.32,n=(28,16),sag=0,f=None):
    "soft superellipsoid; z = centre"
    bm=bmesh.new();U,V=n;S=lambda v,p:math.copysign(abs(v)**p,v);g=[]
    for j in range(V+1):
        ph=-math.pi/2+math.pi*j/V;row=[]
        for i in range(U):
            th=2*math.pi*i/U;px=S(math.cos(ph),e*1.15)*S(math.cos(th),e);py=S(math.cos(ph),e*1.15)*S(math.sin(th),e);pz=S(math.sin(ph),e*1.5+.15)
            q=[px*sx/2,py*sy/2,pz*sz/2*(1-sag*0)]
            if f:q=f(*q)
            row.append(q)
        g.append(row)
    lo=bm.verts.new(g[0][0]);hi=bm.verts.new(g[-1][0]);R=[[bm.verts.new(p) for p in r] for r in g[1:-1]]
    for i in range(U):
        j=(i+1)%U;bm.faces.new((lo,R[0][j],R[0][i]));bm.faces.new((hi,R[-1][i],R[-1][j]))
        for a,b in zip(R,R[1:]):bm.faces.new((a[i],a[j],b[j],b[i]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces);return obj(bm,m,smooth=True,loc=(x,y,z),rot=rot)
def tube(pts,r,m,seg=10,cyc=False,res=6,poly=False):
    cu=D.curves.new('c','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=max(1,seg//4);cu.use_fill_caps=True;cu.resolution_u=res
    s=cu.splines.new('POLY' if poly else 'NURBS')
    s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts):p.co=(*q,1)
    s.use_cyclic_u=cyc
    if not poly:s.use_endpoint_u=not cyc;s.order_u=min(4,len(pts))
    return curvemesh(cu,m,True)
def curvemesh(cu,m,smooth=False,loc=(0,0,0),rot=(0,0,0)):
    o=D.objects.new('c',cu);C.scene.collection.objects.link(o);C.view_layer.update()
    me=D.meshes.new_from_object(o.evaluated_get(C.evaluated_depsgraph_get()));D.objects.remove(o)
    bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free()
    return fin(D.objects.new('o',me),m,smooth,loc,rot)
def shape(outer,holes,depth,m,loc=(0,0,0),rot=(math.pi/2,0,0),bev=.012):
    "2D outline (x,z) with holes, extruded; default stands up facing -Y, centred on loc.y"
    zb=min(q[1] for q in outer);nt=[h for h in holes if abs(min(q[1] for q in h)-zb)<1e-6]
    if nt and len(outer)==4:   # openings that reach the floor become notches in the outline
        holes=[h for h in holes if h not in nt];x0,x1=min(q[0] for q in outer),max(q[0] for q in outer);zt=max(q[1] for q in outer);o=[(x0,zb)]
        for h in sorted(nt,key=lambda h:h[0][0]):
            if len(h)==4:a,b=min(q[0] for q in h),max(q[0] for q in h);t=max(q[1] for q in h);h=[(a,zb),(a,t),(b,t),(b,zb)]
            o+=h
        outer=o+[(x1,zb),(x1,zt),(x0,zt)]
    cu=D.curves.new('c','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';cu.extrude=depth/2-bev;cu.bevel_depth=bev;cu.bevel_resolution=1;cu.offset=-bev
    for pts in [outer]+holes:
        s=cu.splines.new('POLY');s.points.add(len(pts)-1);s.use_cyclic_u=True
        for p,q in zip(s.points,pts):p.co=(q[0],q[1],0,1)
    return curvemesh(cu,m,False,loc,rot)
def arch(w,h,cx=0,z0=0,n=28):
    r=w/2;return [(cx-r,z0),(cx-r,h-r)]+[(cx-r*math.cos(math.pi*i/n),h-r+r*math.sin(math.pi*i/n)) for i in range(1,n)]+[(cx+r,h-r),(cx+r,z0)]
rect=lambda x0,z0,x1,z1:[(x0,z0),(x1,z0),(x1,z1),(x0,z1)]
def text(s,size,m,loc,rot=(math.pi/2,0,0),font='cormorant',ext=.02,space=1.25):
    cu=D.curves.new('t','FONT');cu.body=s;cu.font=D.fonts.load(os.path.abspath(f'fonts/{font}.ttf'),check_existing=True);cu.size=size;cu.extrude=ext;cu.bevel_depth=.003;cu.align_x='CENTER';cu.align_y='CENTER';cu.space_character=space;cu.resolution_u=5
    return curvemesh(cu,m,False,loc,rot)
def sheet(fn,nu,nv,m,smooth=True,two=False,**k):
    bm=bmesh.new();g=[[bm.verts.new(fn(i/nu,j/nv)) for i in range(nu+1)] for j in range(nv+1)]
    for j in range(nv):
        for i in range(nu):bm.faces.new((g[j][i],g[j][i+1],g[j+1][i+1],g[j+1][i]))
    return face_in(obj(bm,m,smooth=smooth,**k))
def _flip(o):
    bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.reverse_faces(bm,faces=bm.faces);bm.to_mesh(o.data);bm.free()
CENT=lambda c:(0,c[1],1.6)
def face_in(o):
    "single sheets must face the walk"
    if sum(p.area*p.normal.dot(Vector(CENT(p.center))-p.center) for p in o.data.polygons)<0:_flip(o)
    return o
def curtain(x0,x1,y,z0,z1,m,axis='x',amp=.055,wave=.19):
    L=abs(x1-x0);nu=int(L/wave*10)
    def f(u,v):
        s=x0+(x1-x0)*u;o=amp*(.75+.25*math.sin(u*17))*math.sin(L*u/wave*2*math.pi)*(1-.25*v);z=z0+(z1-z0)*v
        return (s,y+o,z) if axis=='x' else (y+o,s,z)
    return sheet(f,nu,4,m)
def ball(r,x,y,z,m,seg=3,disp=0,seed=0):
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=seg,radius=r)
    if disp:
        rg=np.random.default_rng(seed)
        for v in bm.verts:v.co*=1+rg.uniform(-disp,disp)
    return obj(bm,m,smooth=not disp,loc=(x,y,z))
def area(x,y,z,sx,sy,watt,color='#ffe9d0',rot=(0,0,0),spread=180):
    l=D.lights.new('a','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=watt;l.color=lin(color);l.spread=math.radians(spread);o=D.objects.new('L',l);o.location=(x,y,z);o.rotation_euler=rot;C.scene.collection.objects.link(o);o.visible_camera=False;return o
def point(x,y,z,watt,color='#ffe0bd',r=.05):
    l=D.lights.new('p','POINT');l.energy=watt;l.color=lin(color);l.shadow_soft_size=r;o=D.objects.new('L',l);o.location=(x,y,z);C.scene.collection.objects.link(o);return o
def spot(x,y,z,to,watt,ang=40,color='#ffeedb',r=.04,blend=.8):
    l=D.lights.new('s','SPOT');l.energy=watt;l.color=lin(color);l.spot_size=math.radians(ang);l.spot_blend=blend;l.shadow_soft_size=r;o=D.objects.new('L',l);o.location=(x,y,z);o.rotation_euler=(Vector(to)-Vector((x,y,z))).to_track_quat('-Z','Y').to_euler();C.scene.collection.objects.link(o);return o
def sky(stops,strength=1):
    "vertical gradient world: [(elevation -1..1, colour)]"
    nt=C.scene.world.node_tree;nt.nodes.clear();o=nt.nodes.new('ShaderNodeOutputWorld');b=nt.nodes.new('ShaderNodeBackground');b.inputs[1].default_value=strength
    t=nt.nodes.new('ShaderNodeTexCoord');s=nt.nodes.new('ShaderNodeSeparateXYZ');m=nt.nodes.new('ShaderNodeMapRange');m.inputs[1].default_value=-1;r=nt.nodes.new('ShaderNodeValToRGB')
    e=r.color_ramp.elements
    while len(e)>1:e.remove(e[-1])
    e[0].position=(stops[0][0]+1)/2;e[0].color=(*lin(stops[0][1]),1)
    for p,c in stops[1:]:
        q=e.new((p+1)/2);q.color=(*lin(c),1)
    nt.links.new(t.outputs['Generated'],s.inputs[0]);nt.links.new(s.outputs[2],m.inputs[0]);nt.links.new(m.outputs[0],r.inputs[0]);nt.links.new(r.outputs[0],b.inputs[0]);nt.links.new(b.outputs[0],o.inputs[0])
def shoot(path,pos,aim,fov=60,w=960,h=540,spp=24,exp=0):
    s=C.scene;c=D.cameras.get('cam') or D.cameras.new('cam');c.sensor_fit='VERTICAL';c.angle=math.radians(fov);c.clip_end=500
    o=D.objects.get('cam') or D.objects.new('cam',c)
    if o.name not in s.collection.objects:s.collection.objects.link(o)
    o.location=pos;o.rotation_euler=(Vector(aim)-Vector(pos)).to_track_quat('-Z','Y').to_euler();s.camera=o
    s.render.resolution_x=w;s.render.resolution_y=h;s.cycles.samples=spp;s.cycles.use_denoising=True;s.view_settings.exposure=exp;s.render.filepath=os.path.abspath(path);s.render.image_settings.file_format='PNG';bpy.ops.render.render(write_still=True)
def finish():
    "join per group"
    gs={}
    for o in list(C.scene.objects):
        if o.type=='MESH':gs.setdefault(o['g'],[]).append(o)
    for g,os_ in gs.items():
        nob=[o for o in os_ if not MATS[o.data.materials[0].name]['bake']];ba=[o for o in os_ if o not in nob]
        for suf,l in (('',ba),('_x',nob)):
            if not l:continue
            with C.temp_override(active_object=l[0],selected_editable_objects=l,selected_objects=l,object=l[0]):
                if len(l)>1:bpy.ops.object.join()
            l[0].name=g+suf;l[0].data.name=g+suf
    return {o.name:o for o in C.scene.objects if o.type=='MESH'}
