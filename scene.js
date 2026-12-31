// ARx office geometry. Units are metres. x runs along grid A-F, z runs down the plan (row 6 to 2), y is up.
// The same module builds the page's meshes and the input of the offline light bake, so the order of quads must stay stable:
// if anything here changes, light-*.png/jpg have to be baked again.
export const H = 2.7;
// holes in the floor for the two stairs down
export const WELLS = [[[25.52,10],[27.05,10],[27.05,7.14],[28.52,7.14],[28.52,5.92],[25.52,5.92]],[[29.35,29.28],[32.21,29.28],[32.21,27.79],[33.88,27.79],[33.88,30.96],[29.35,30.96]]];
export const OUT = [[0,34],[0,17.72],[15.08,8.99],[17.83,8.99],[17.83,7.34],[30.1,0],[42.5,0],[42.5,34]];
export const TRAYS = [ // ceiling recesses: x0,z0,x1,z1,corner radius,cove material
  {r:[17.0,18.3,23.8,24.3],rad:1.1,m:'coveGold'},
  {r:[9.3,19.4,14.2,26.6],rad:1.0,m:'coveWarm'},
  {r:[35.4,9.2,40.6,13.4],rad:.06,m:'coveWarm'},
  {r:[13.9,30.5,16.6,32.7],rad:.06,m:'coveWarm'},
  // service rooms without a false ceiling, and the stair shaft: same mechanism, plain sides
  {r:[37.0,1.75,42.36,7.75],rad:.004,m:'wall',up:.9,raw:1},{r:[37.0,.14,42.36,1.63],rad:.004,m:'wall',up:.9,raw:1},{r:[25.52,5.92,28.52,12.77],rad:.004,m:'wall',up:2.2},{r:[26.88,27.8,33.87,30.95],rad:.004,m:'wall',up:2.2}];
export const trayUp = t => t.up||TRAY_UP;
export const TRAY_UP = .24;
export const THEATRE = {x0:28.03,z0:14.98,x1:34.19,z1:25.69,h:2.56}; // lining faces and dropped ceiling of the theatre room
// kind: 0 plain, 1 wood grain vertical, 2 wood grain along x, 3 wood grain along z, 4 fluted, 5 perforated metal / mesh, 6 backlit blind
export const MATS = {
  wall:['#efece6',0,.05],trim:['#e9e6df',0,.05],taupe:['#a09187',0,.05],panel:['#f0ede7',0,.12],fin:['#8d7867',1,.08],
  marble:['#f1efec',13,.3],wtile:['#ab9f90',14,.12],dtile:['#a39a8d',14,.12],ext:['#d6d6d2',0,.03],mframe:['#6b5b54',0,.12],creamD:['#ebe1c9',0,.14],olive:['#8a8573',0,.14],brownD:['#5f3c2a',0,.16],
  cub:['#d5dadb',0,.12],blkMar:['#2a2a2e',15,.3],mirror:['#eef2f2',16,.9],purple:['#6a3f9c',0,.1],rail:['#3f444a',0,.2],galv:['#b4babd',0,.5],pvc:['#d9d6cc',0,.15],orange:['#d9481f',0,.15],panelG:['#cfcdc0',0,.15],green2:['#12935a',0,.2],ledB:['#000000',0,.1,[.2,.75,2.4]],tubeL:['#ffffff',0,0,[7,7.6,8.6]],tubeP:['#ffffff',0,0,[5,1.6,2.8]],
  frame:['#1b1c1e',0,.25],skirt:['#17181a',0,.15],sill:['#30343a',0,.3],lobbyWood:['#9c8b7c',1,.12],inlay:['#d0a544',0,.35,[.05,.034,.010]],brass:['#b7935a',0,.5],
  lam:['#f3f1ed',0,.2],niche:['#79624f',1,.08],flute:['#ddd2c3',4,.05],stone:['#f4f1ec',0,.35],worktop:['#4a4a4c',0,.2],
  deskTop:['#eeeeec',0,.2],screen:['#c3c4c9',0,.02],chair:['#2a2b2f',0,.1],mesh:['#34363a',5,.03],chrome:['#b9bcc0',0,.8],mchair:['#7a6d64',0,.05],fluteDk:['#7d6c60',4,.05],
  walnutX:['#50322a',2,.2],walnutZ:['#50322a',3,.2],walnutV:['#50322a',1,.15],oakX:['#b98d62',2,.12],oakV:['#b98d62',1,.12],
  leather:['#202124',0,.28],navy:['#223047',0,.04],cushion:['#8f959f',0,.02],tableTop:['#f2efe9',0,.4],meetTop:['#523a30',2,.25],
  glassDark:['#2a2321',0,.5],blind:['#f0eee8',6,0],door:['#ece6da',0,.08],red:['#c32026',0,.2],card:['#b98f5f',0,0],white:['#f4f4f2',0,.1],
  shelfY:['#e9b51c',0,.1],shelfB:['#2c4d95',0,.1],liftDoor:['#a9adb1',1,.7],ac:['#dcdad5',5,.05],leaf:['#3f6a34',0,.05],bloom:['#d2456a',0,.02],
  pot:['#efeae2',0,.2],binBlue:['#2f7fae',0,.1],concrete:['#a9a7a2',0,.03],stair:['#8d8f90',0,.03],screenOff:['#0c0d10',0,.6],
  monitor:['#101216',0,.45],coveCool:['#ffffff',0,0,[2.6,3.7,4.6]],coveWarm:['#ffffff',0,0,[4.4,3.6,2.7]],lamp:['#ffffff',0,0,[7,6,4.6]],facade:['#6f7276',0,.1],tile:['#e8e8e6',0,.25],
  seat:['#2b2c30',0,.05],scrn:['#0a0b0d',8,.5],keys:['#1c1d20',9,.15],art:['#f0efec',10,.05],soil:['#3a2c22',0,0],trunk:['#6b5644',1,.02],leaf2:['#56803f',0,.1],leaf3:['#2f5530',0,.12],
  bk1:['#23262c',0,.05],bk2:['#8b2f2a',0,.05],bk3:['#d9d4c8',0,.05],bk4:['#3d5a73',0,.05],bk5:['#b58a3c',0,.05],bk6:['#5d6b57',0,.05],paper:['#f5f4f0',0,.02],ceramic:['#f3f1ec',0,.4],bottle:['#4b7f8c',0,.5],fruit:['#d98a2b',0,.2],fruit2:['#8fae3a',0,.2],green:['#0e8f4a',0,.1,[.05,1.3,.45]],black:['#0f1011',0,.2],lens:['#ffffff',0,0,[7,6,4.6]],
  felt:['#726a65',0,.03],feltC:['#696360',0,.03],led:['#ffffff',0,0,[4.4,2.35,.95]],coveTh:['#ffffff',0,0,[13,6.8,2.6]],fluteW:['#cdbda8',4,.05],coveGold:['#ffffff',0,0,[4.9,3.3,1.75]],poster:['#ffffff',11,.05],cine:['#0a0b0d',12,.02,[0,0,0]],oakT:['#c79a6b',2,.12],grille:['#17181a',0,.05],
  twV:['#8b7a71',1,.08],twX:['#8b7a71',2,.08],palV:['#c9b299',1,.08],palX:['#c9b299',2,.08],greyW:['#8d817a',1,.06],burg:['#7f1120',0,.03],redW:['#cc2540',0,.05],louv:['#3a4550',0,.25],marbT:['#cdbda9',13,.3],islV:['#93694f',1,.12],islX:['#93694f',2,.12],
  slat:['#a9794e',1,.1],slatB:['#4a3324',0,.05],acacia:['#87502b',1,.16],rattan:['#b88b56',0,.12],rope:['#cdbb98',0,.03],jute:['#b89b6d',0,.02],canvas:['#efebe1',0,.03],leaf4:['#7f9f52',0,.1],leafD:['#2c4422',0,.02]
};
export const MAT = Object.keys(MATS);
// surface: texture layer, tiles per metre, relief, roughness offset, metalness
export const SURF = {_:[0,1.4,.5,.0,0],wood:[1,1.1,.6,-.08,0],
  fin:[1,1.6,.6,-.05,0],niche:[1,1.1,.6,-.05,0],taupe:[0,1.4,.5,0,0],lobbyWood:[1,.42,.45,-.12,0],walnutX:[1,1,.5,-.2,0],walnutZ:[1,1,.5,-.2,0],walnutV:[1,1,.5,-.15,0],oakX:[1,1.2,.6,-.1,0],oakV:[1,1.5,.6,-.1,0],meetTop:[1,.8,.4,-.2,0],trunk:[1,3,1,.2,0],oakT:[1,1.3,.5,-.05,0],twV:[1,1.1,.5,-.02,0],twX:[1,1.1,.5,-.02,0],palV:[1,1.2,.4,-.02,0],palX:[1,1.2,.4,-.02,0],greyW:[1,.9,.5,0,0],burg:[2,3,.8,.1,0],redW:[0,1.4,.6,.05,0],louv:[10,6,.3,-.1,0],marbT:[6,.8,.1,-.1,0],islV:[1,1.3,.5,-.08,0],islX:[1,1.3,.5,-.1,0],felt:[2,2.2,.45,.08,0],feltC:[0,1.4,.4,.1,0],grille:[2,6,.8,.1,0],poster:[5,2,0,-.15,0],cine:[5,2,0,.2,0],
  marble:[6,.55,.06,-.16,0],wtile:[8,.7,.12,-.12,0],dtile:[8,.7,.12,-.12,0],ext:[0,1.2,.6,.05,0],creamD:[5,1.5,.5,-.16,0],olive:[5,1.5,.5,-.1,0],brownD:[1,1.2,.3,-.18,0],cub:[5,1.5,.3,-.08,0],blkMar:[6,.6,.05,-.22,0],mirror:[5,2,0,-.9,1],galv:[4,2,.4,.0,1],rail:[10,8,.2,-.05,0],panelG:[5,2,.4,-.05,0],
  frame:[10,8,.35,-.12,0],skirt:[10,6,.3,-.05,0],sill:[10,5,.3,-.1,0],black:[10,8,.3,-.15,0],monitor:[10,10,.35,-.05,0],chair:[10,9,.5,.04,0],pot:[0,3,.3,-.2,0],bottle:[10,9,.05,-.4,0],
  lam:[5,1.5,.4,-.05,0],deskTop:[5,1.5,.4,-.04,0],panel:[5,1.2,.4,-.02,0],tableTop:[6,.8,.2,-.05,0],white:[5,3,.4,-.05,0],door:[5,1.5,.6,.05,0],trim:[0,1.4,.4,0,0],shelfY:[10,3,.2,-.1,0],shelfB:[10,3,.2,-.1,0],
  stone:[6,.55,.3,-.02,0],worktop:[6,.8,.4,.08,0],tile:[6,.9,.2,-.05,0],ceramic:[6,2,.05,-.14,0],
  seat:[2,3.4,.9,0,0],mesh:[2,5,.5,0,0],navy:[2,2.6,1,0,0],cushion:[2,2.6,1,0,0],mchair:[3,2.6,.6,.02,0],leather:[3,2.2,.9,-.04,0],screen:[9,2.4,.7,0,0],blind:[2,6,.25,0,0],
  chrome:[4,3,.25,-.2,1],brass:[4,3,.25,-.12,1],liftDoor:[4,1.5,.5,-.02,1],glassDark:[5,2,.0,-.38,0],screenOff:[5,2,0,-.36,0],scrn:[5,2,0,-.28,0],card:[7,2,.6,0,0],paper:[7,4,.3,0,0],concrete:[8,.6,.7,0,0],stair:[8,.6,.7,0,0],soil:[8,4,2,.2,0],
  bk1:[7,6,.4,-.1,0],bk2:[7,6,.4,-.1,0],bk3:[7,6,.4,-.1,0],bk4:[7,6,.4,-.1,0],bk5:[7,6,.4,-.1,0],bk6:[7,6,.4,-.1,0],
  slat:[1,1.3,.6,-.06,0],acacia:[1,1.2,.5,-.12,0],rattan:[7,6,.7,0,0],rope:[2,8,.8,0,0],jute:[2,3.4,1.2,0,0],canvas:[2,3.4,.9,0,0]};
const THIN = new Set(['mesh','leaf','leaf2','leaf3','leaf4','bloom']);
export const isThin = m => THIN.has(MAT[m]);
const hex = h => [1,3,5].map(i => { const c = parseInt(h.slice(i,i+2),16)/255; return c<=.04045 ? c/12.92 : ((c+.055)/1.055)**2.4 });
export const lin = hex;

export function roundRect([x0,z0,x1,z1], r, n=8) {
  const p=[]; const c=[[x1-r,z1-r,0],[x0+r,z1-r,1],[x0+r,z0+r,2],[x1-r,z0+r,3]];
  for (const [cx,cz,q] of c) for (let i=0;i<=n;i++){ const a=(q+i/n)*Math.PI/2; p.push([cx+r*Math.cos(a),cz+r*Math.sin(a)]) }
  return p;
}
export const inPoly = (x,z,P) => { let c=false; for (let i=0,j=P.length-1;i<P.length;j=i++){ const [a,b]=P[i],[d,e]=P[j]; if ((b>z)!==(e>z) && x<(d-a)*(z-b)/(e-b)+a) c=!c } return c };

export function build() {
  const Q=[], glass=[], solids=[], lamps=[], signs=[], parts=[], switches=[];
  let T=[0,0,1,0], G=0, SEED=7, CLAMP=null, PT=0, VL=0;                       // current placement: x,z,cos,sin; group: 0 room, 1 ceiling, 2 wall cap
  const rnd=()=>(SEED=(SEED*16807)%2147483647)/2147483647;
  const W=([x,y,z])=>[T[0]+x*T[2]+z*T[3], y, T[1]-x*T[3]+z*T[2]];
  const D=([x,y,z])=>[x*T[2]+z*T[3], y, -x*T[3]+z*T[2]];
  const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], len=a=>Math.hypot(...a);
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  // places to sit: point on the seat and the way it faces
  const seats=[], sit=(x,y,z)=>{ const w=W([x,y,z]); seats.push({x:w[0],y,z:w[2],a:Math.atan2(-T[3],-T[2])}) };
  const at=(x,z,a,f)=>{ const S=T; const o=W([x,0,z]); const c=Math.cos(a),s=Math.sin(a); T=[o[0],o[2],S[2]*c-S[3]*s,S[3]*c+S[2]*s]; f(); T=S };
  function quad(m,a,b,c,d,n,step=.35,ns,bv=0) {
    a=W(a);b=W(b);c=W(c);d=W(d);n=D(n); if(ns) ns=ns.map(D);
    if(CLAMP) [a,b,c,d]=[a,b,c,d].map(p=>[Math.min(CLAMP[2],Math.max(CLAMP[0],p[0])),p[1],Math.min(CLAMP[3],Math.max(CLAMP[1],p[2]))]); // keep leaves on their side of the walls
    const w=Math.max(len(sub(b,a)),len(sub(c,d))), h=Math.max(len(sub(d,a)),len(sub(c,b)));
    const g=cross(sub(b,a),sub(d,a)), g2=cross(sub(c,b),sub(d,c)); let fl=0;
    if (dot([g[0]+g2[0],g[1]+g2[1],g[2]+g2[2]],n)<0) { [b,d]=[d,b]; fl=1; if(ns) ns=[ns[0],ns[3],ns[2],ns[1]] }
    const L=fl?h:w, M=fl?w:h; const lm=!VL&&G===0&&!ns&&w>=.34&&h>=.34&&m!=='blind'&&m!=='mesh'&&len([a[0]-b[0]+c[0]-d[0],a[1]-b[1]+c[1]-d[1],a[2]-b[2]+c[2]-d[2]])<1e-4;
    const nu=lm?1:Math.max(1,Math.min(60,Math.ceil(L/step-1e-4))), nv=lm?1:Math.max(1,Math.min(60,Math.ceil(M/step-1e-4)));
    const pt=PT&&parts[PT-1]; Q.push({m:MAT.indexOf(m),a,b,c,d,n,ns,nu,nv,g:G,w,h,fl,bv,lm,k:Q.length,p:PT,bp:pt&&!pt.mo&&dot(n,pt.f)<.5?1:0});
  }
  // a part that moves: hinge at local hx,hz. a = turn from the modelled pose to the other one, o.mo = modelled open, o.s = slide instead of a turn, o.e = free end
  function part(k,hx,hz,a,f,o={}) { const h=W([hx,0,hz]), e=o.e?W([o.e[0],0,o.e[1]]):h; parts.push({k,h:[h[0],h[2]],a,s:o.s?D([o.s[0],0,o.s[1]]):[0,0,0],mo:o.mo?1:0,f:D(o.fd||[0,0,1]),e:[e[0],e[2]]}); PT=parts.length; f(); PT=0 }
  // box centred on cx,cz; o.s step, o.k skip faces (t,b), o.nc no collision
  function box(cx,y,cz,w,h,d,m,o={}) {
    const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2,y1=y+h,s=o.s, k=o.k||'';
    const F=(t,...r)=>{ if(!k.includes(t)) quad(typeof m==='string'?m:(m[t]||m.x),...r,s??.22,undefined,t==='t'||t==='b'||h<H-.35?1:0) };
    F('t',[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],[0,1,0]);
    if (y>.004) F('b',[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1],[0,-1,0]);
    F('f',[x0,y,z1],[x1,y,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1]); F('r',[x0,y,z0],[x1,y,z0],[x1,y1,z0],[x0,y1,z0],[0,0,-1]);
    F('e',[x1,y,z0],[x1,y,z1],[x1,y1,z1],[x1,y1,z0],[1,0,0]); F('w',[x0,y,z0],[x0,y,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0]);
    if (!o.nc) solid(cx,cz,w,d,y,y1);
  }
  function solid(cx,cz,w,d,y,y1){ if (y<1.7&&y1>.12){ const c=W([cx,0,cz]); solids.push([c[0],c[2],w/2,d/2,T[2],T[3],PT,0]) } }
  const shut=(cx,cz,w,d)=>{ solid(cx,cz,w,d,0,2); solids.at(-1)[7]=1 };   // blocks the way only while its door is closed
  const inner=(p,r)=>[Math.min(r[2],Math.max(r[0],p[0])),Math.min(r[3],Math.max(r[1],p[1]))];
  function prism(P,y,y1,m,o={}) {                      // extruded convex polygon
    let cx=0,cz=0; for(const p of P){cx+=p[0]/P.length;cz+=p[1]/P.length}
    const N=P.length, en=[]; for(let i=0;i<N;i++){const a=P[i],b=P[(i+1)%N];let n=[b[1]-a[1],0,a[0]-b[0]];const l=len(n)||1;n=[n[0]/l,0,n[2]/l]; if(n[0]*((a[0]+b[0])/2-cx)+n[2]*((a[1]+b[1])/2-cz)<0)n=[-n[0],0,-n[2]]; en.push(n)}
    for(let i=0;i<N;i++){ const a=P[i],b=P[(i+1)%N]; if(Math.hypot(a[0]-b[0],a[1]-b[1])<1e-5) continue;
      const sm=(p,q)=>{ if(dot(p,q)<.8) return p; const s=[p[0]+q[0],0,p[2]+q[2]],l=len(s); return [s[0]/l,0,s[2]/l] };
      const na=sm(en[i],en[(i+N-1)%N]), nb=sm(en[i],en[(i+1)%N]);
      quad(m,[a[0],y,a[1]],[b[0],y,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],en[i],o.s,[na,nb,nb,na]);
      const k=o.rr?0:Math.hypot(a[0]-cx,a[1]-cz)>.3?.5:0, i0=o.rr?inner(a,o.rr):[cx+(a[0]-cx)*k,cz+(a[1]-cz)*k], i1=o.rr?inner(b,o.rr):[cx+(b[0]-cx)*k,cz+(b[1]-cz)*k];
      if(o.rr||k) quad(o.top||m,[i0[0],y1,i0[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[i1[0],y1,i1[1]],[0,1,0],.2);
      if(!o.rr) quad(o.top||m,[cx,y1,cz],[i0[0]*(k?1:0)+(k?0:a[0]),y1,i0[1]*(k?1:0)+(k?0:a[1])],[i1[0]*(k?1:0)+(k?0:b[0]),y1,i1[1]*(k?1:0)+(k?0:b[1])],[cx,y1,cz],[0,1,0],9);
      if(y>.004&&!o.nb) quad(m,[cx,y,cz],[a[0],y,a[1]],[b[0],y,b[1]],[cx,y,cz],[0,-1,0],9);
    }
    if(o.rr){ const [x0,z0,x1,z1]=o.rr; quad(o.top||m,[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],[0,1,0],.14) }
    if(!o.nc){ const xs=P.map(p=>p[0]),zs=P.map(p=>p[1]); solid((Math.min(...xs)+Math.max(...xs))/2,(Math.min(...zs)+Math.max(...zs))/2,Math.max(...xs)-Math.min(...xs),Math.max(...zs)-Math.min(...zs),y,y1) }
  }
  const rbox=(cx,y,cz,w,h,d,r,m,o={})=>prism(roundRect([cx-w/2,cz-d/2,cx+w/2,cz+d/2],r,o.n||3),y,y+h,m,Math.min(w,d)>.3?{...o,rr:[cx-w/2+r,cz-d/2+r,cx+w/2-r,cz+d/2-r]}:o);
  const cyl=(cx,y,cz,r,h,m,o={})=>prism([...Array(o.n||14)].map((_,i)=>[cx+r*Math.cos(i/(o.n||14)*6.28318),cz+r*Math.sin(i/(o.n||14)*6.28318)]),y,y+h,m,o);
  function bar(a,b,t,m){                               // square bar between two points
    const d=sub(b,a),l=len(d),u=[d[0]/l,d[1]/l,d[2]/l]; let s=cross(u,Math.abs(u[1])>.9?[1,0,0]:[0,1,0]); const sl=len(s); s=s.map(v=>v/sl*t/2); const v=cross(u,s);
    const c=(p,i,j)=>[p[0]+s[0]*i+v[0]*j,p[1]+s[1]*i+v[1]*j,p[2]+s[2]*i+v[2]*j];
    for(const [i,j,k,q] of [[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1],[-1,-1,1,-1]]){ const n=[(i+k)*s[0]+(j+q)*v[0],(i+k)*s[1]+(j+q)*v[1],(i+k)*s[2]+(j+q)*v[2]],L=len(n); quad(m,c(a,i,j),c(b,i,j),c(b,k,q),c(a,k,q),n.map(x=>x/L),1.2) }
  }
  // rounded, slightly inflated block: puff lifts the middle of every face
  function soft(cx,y,cz,w,h,d,r,m,o={}) { const H2=[w/2,h/2,d/2],C=[cx,y+h/2,cz],pf=o.puff||0; r=Math.min(r,...H2.map(v=>v*.98)); const ax=pf?[-1,-.55,0,.55,1]:[-1,1];
    const line=e=>{ const i=e-r; return i<.012?[-e,0,e]:[-e,...ax.map(v=>v*i),e] };
    for(let f=0;f<3;f++) for(const sg of [-1,1]){ if(o.nb&&f===1&&sg<0) continue; const u=(f+1)%3,v=(f+2)%3,A=line(H2[u]),B=line(H2[v]);
      const pt=(a,b)=>{ const q=[0,0,0]; q[f]=sg*H2[f];q[u]=a;q[v]=b; const k=q.map((c,i)=>Math.max(-(H2[i]-r),Math.min(H2[i]-r,c))), e=sub(q,k), l=len(e)||1, n=e.map(c=>c/l); const bump=pf*(1-(a/H2[u])**2)*(1-(b/H2[v])**2)*(f===1?1:.45); const P=k.map((c,i)=>C[i]+c+n[i]*r); P[f]+=sg*bump; const nn=n.slice(); nn[u]+=2*pf*a/H2[u]**2*(1-(b/H2[v])**2)*.9; nn[v]+=2*pf*b/H2[v]**2*(1-(a/H2[u])**2)*.9; const L=len(nn); return [P,nn.map(c=>c/L)] };
      for(let i=0;i<A.length-1;i++) for(let j=0;j<B.length-1;j++){ const c=[pt(A[i],B[j]),pt(A[i+1],B[j]),pt(A[i+1],B[j+1]),pt(A[i],B[j+1])]; const n=[0,1,2].map(k=>c.reduce((t,q)=>t+q[1][k],0)/4),L=len(n)||1; quad(m,...c.map(q=>q[0]),n.map(k=>k/L),9,c.map(q=>q[1])) } }
    if(o.solid) solid(cx,cz,w,d,y,y+h) }
  function loft(m,nu,nv,f,flip=1){                         // smooth surface p=f(u,v), u,v in 0..1
    const nr=(u,v)=>{ const e=.01,a=sub(f(Math.min(1,u+e),v),f(Math.max(0,u-e),v)),b=sub(f(u,Math.min(1,v+e)),f(u,Math.max(0,v-e))),n=cross(a,b),l=len(n)||1; return n.map(c=>c/l*flip) };
    for(let i=0;i<nu;i++) for(let j=0;j<nv;j++){ const c=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>[f(a/nu,b/nv),nr(a/nu,b/nv)]); const n=[0,1,2].map(k=>c.reduce((t,q)=>t+q[1][k],0)),L=len(n)||1; quad(m,...c.map(q=>q[0]),n.map(k=>k/L),9,c.map(q=>q[1])) } }
  const turn=(cx,cz,P,m,n=16)=>{ const sg=[]; for(let k=0;k<P.length-1;k++){ const dr=P[k+1][0]-P[k][0],dy=P[k+1][1]-P[k][1],l=Math.hypot(dr,dy)||1; sg.push([dy/l,-dr/l]) }
    const jn=(a,b)=>{ if(!b||a[0]*b[0]+a[1]*b[1]<.45) return a; const x=a[0]+b[0],y=a[1]+b[1],l=Math.hypot(x,y); return [x/l,y/l] };
    for(let k=0;k<P.length-1;k++){ const [r0,y0]=P[k],[r1,y1]=P[k+1],e0=jn(sg[k],sg[k-1]),e1=jn(sg[k],sg[k+1]); for(let i=0;i<n;i++){ const a=i/n*6.28318,b=(i+1)/n*6.28318,c=(r,t,y)=>[cx+Math.cos(t)*r,y,cz+Math.sin(t)*r],N=(t,e)=>[Math.cos(t)*e[0],e[1],Math.sin(t)*e[0]]; quad(m,c(r0,a,y0),c(r0,b,y0),c(r1,b,y1),c(r1,a,y1),N((a+b)/2,sg[k]),9,[N(a,e0),N(b,e0),N(b,e1),N(a,e1)]) } } };
  const leafB=(p,az,el,L,Wd,m,bend=.6,k=3)=>{ const ca=Math.cos(az),sa=Math.sin(az); let q=p,e=el; const pts=[]; for(let i=0;i<=k;i++){ pts.push([q,e]); q=[q[0]+ca*Math.cos(e)*L/k,q[1]+Math.sin(e)*L/k,q[2]+sa*Math.cos(e)*L/k]; e-=bend/k } const sd=[-sa,0,ca]; const wd=[.18,.95,.8,.04,.0,.0]; const wp=i=>Wd/2*(k===3?wd[i]:Math.sin(Math.PI*Math.min(1,(i+.35)/(k+.4)))); 
    for(let i=0;i<k;i++) for(const s of [-1,1]){ const [a,ea]=pts[i],[b,eb]=pts[i+1]; const o=(c,w,e)=>[c[0]+sd[0]*w*s-ca*Math.sin(e)*0,c[1]+w*.28,c[2]+sd[2]*w*s]; const n=[-ca*Math.sin((ea+eb)/2)-sd[0]*s*.3,Math.cos((ea+eb)/2),-sa*Math.sin((ea+eb)/2)-sd[2]*s*.3],l=len(n); quad(m,a,b,o(b,wp(i+1),eb),o(a,wp(i),ea),n.map(v=>v/l),9) } };
  function plant(x,z,h,kind=0,potm='pot'){ const pr=.17*Math.min(1.15,h/1.4+.25),ph=.34*Math.min(1.1,h/1.5+.2); turn(x,z,[[pr*.72,0],[pr*.8,.01],[pr,ph],[pr*.9,ph],[pr*.88,ph-.04]],potm,20); prism([...Array(12)].map((_,i)=>[x+pr*.89*Math.cos(i*.5236),z+pr*.89*Math.sin(i*.5236)]),ph-.05,ph-.035,'soil',{nc:1,nb:1}); solid(x,z,pr*2,pr*2,0,1);
    if(kind===0){ for(let t=0;t<2;t++){ const a=rnd()*6.28,top=[x+Math.cos(a)*.1,h*.8-t*.18,z+Math.sin(a)*.1]; bar([x+Math.cos(a)*.03,ph-.05,z+Math.sin(a)*.03],top,.026,'trunk'); const N=17; for(let i=0;i<N;i++){ const f=.3+.75*i/N,q=[x+(top[0]-x)*f,ph+(top[1]-ph)*f,z+(top[2]-z)*f]; leafB(q,i*2.4+rnd()*.5,.95-rnd()*.75,.24+rnd()*.1,.17+rnd()*.05,i%3?'leaf3':'leaf',.9) } } }
    else if(kind===1){ for(let i=0;i<13;i++){ const az=i*2.4+rnd()*.4,el=1.42-rnd()*.5,L=h*(.62+rnd()*.3),ca=Math.cos(az),sa=Math.sin(az); let q=[x+ca*.04,ph-.04,z+sa*.04],e=el; const K=7; for(let j=0;j<K;j++){ const r=[q[0]+ca*Math.cos(e)*L/K,q[1]+Math.sin(e)*L/K,q[2]+sa*Math.cos(e)*L/K]; quad('leaf2',[q[0]-sa*.006,q[1],q[2]+ca*.006],[q[0]+sa*.006,q[1],q[2]-ca*.006],[r[0]+sa*.005,r[1],r[2]-ca*.005],[r[0]-sa*.005,r[1],r[2]+ca*.005],[ca,.2,sa],9); if(j>1) for(const sd of [-1,1]) for(const o of [0,.5]) leafB([q[0]+(r[0]-q[0])*o,q[1]+(r[1]-q[1])*o,q[2]+(r[2]-q[2])*o],az+sd*(1.05-j*.07),e*.45+.12,.30-.025*Math.abs(j-4),.034,j%2?'leaf2':'leaf',.9,2); q=r; e-=.16+.02*j } } }
    else for(let i=0;i<15;i++){ const a=i*2.4,r=pr*.6*Math.sqrt(i/15),L=(h-ph)*(.6+.4*rnd()); leafB([x+Math.cos(a)*r,ph-.05,z+Math.sin(a)*r],a,1.5-.18*rnd(),L,.075,i%2?'leaf3':'leaf2',.12,3) } }
  const BK=['bk1','bk2','bk3','bk4','bk5','bk6','white','bk1','bk3'];
  const books=(x,y,z,w,d,hm,den=.85)=>{ let u=-w/2+.01; while(u<w/2-.05){ if(rnd()>den){ u+=.05+rnd()*.12; continue } const t=.018+rnd()*.03,h=hm*(.66+.3*rnd()); if(u+t>w/2-.01)break; box(x+u+t/2,y,z+(rnd()-.5)*.02,t-.002,h,d*(.7+.15*rnd()),BK[(rnd()*9)|0],{nc:1,s:9}); u+=t } };
  const mug=(x,y,z,m='ceramic')=>{ turn(x,z,[[.030,y],[.038,y+.006],[.040,y+.092],[.036,y+.092],[.034,y+.02]],m,14); bar([x+.04,y+.075,z],[x+.066,y+.06,z],.008,m); bar([x+.066,y+.06,z],[x+.06,y+.03,z],.008,m); bar([x+.06,y+.03,z],[x+.038,y+.02,z],.008,m) };
  const bottle=(x,y,z,m='bottle',k=1)=>turn(x,z,[[.030*k,y],[.034*k,y+.01],[.034*k,y+.15*k],[.014*k,y+.20*k],[.014*k,y+.23*k],[0,y+.232*k]],m,14);
  const papers=(x,y,z,a)=>at(x,z,a,()=>{ box(0,y,0,.21,.004+.012*rnd(),.297,'paper',{nc:1,s:9}); if(rnd()<.5) at(.03,.02,.25,()=>box(0,y+.016,0,.21,.002,.297,'paper',{nc:1,s:9})); if(rnd()<.5) at(.02,0,.6,()=>box(0,y+.018,0,.009,.008,.14,rnd()<.5?'black':'bk4',{nc:1,s:9})) });
  const penpot=(x,y,z)=>{ turn(x,z,[[.038,y],[.04,y+.1],[.036,y+.1],[.034,y+.02]],'black',12); for(let i=0;i<5;i++) bar([x+(rnd()-.5)*.03,y+.03,z+(rnd()-.5)*.03],[x+(rnd()-.5)*.075,y+.16+rnd()*.03,z+(rnd()-.5)*.075],.007,['bk2','bk4','black','bk5','white'][i]) };
  const phone=(x,y,z,a)=>at(x,z,a,()=>{ soft(0,y,0,.16,.035,.19,.012,'chair'); soft(-.055,y+.034,0,.045,.028,.19,.012,'chair'); box(.03,y+.034,-.05,.07,.003,.04,'scrn',{nc:1,s:9}) });
  const lampD=(x,y,z,a)=>at(x,z,a,()=>{ turn(0,0,[[.075,y],[.075,y+.014],[.01,y+.018]],'black',18); bar([0,y+.015,0],[0,y+.36,-.06],.012,'black'); bar([0,y+.36,-.06],[0,y+.43,.2],.012,'black'); box(0,y+.415,.2,.05,.018,.2,'black',{nc:1,s:9}) });
  const clutter=(x,z,a,y=.74)=>at(x,z,a,()=>{ const r=rnd(); if(r<.55) mug(-.40+rnd()*.05,y,.2+rnd()*.08,['ceramic','bk1','bk4','bk2'][(rnd()*4)|0]); else bottle(-.42,y,.15,rnd()<.5?'bottle':'white'); if(rnd()<.65) papers(.50,y,.22,rnd()*.7-.35); if(rnd()<.45) penpot(.46,y,-.02); if(rnd()<.35) phone(-.52,y,.02,.2); if(rnd()<.3) books(-.5,y,-.05,.12,.2,.24,1) });
  const frame=(x,y,z,a,w,h)=>at(x,z,a,()=>{ box(0,y,0,w,h,.03,'black',{nc:1,s:9}); quad('art',[-w/2+.018,y+.018,.0165],[w/2-.018,y+.018,.0165],[w/2-.018,y+h-.018,.0165],[-w/2+.018,y+h-.018,.0165],[0,0,1],.3) });
  const socket=(x,z,a,y=.3)=>at(x,z,a,()=>{ box(0,y,.005,.15,.086,.01,'white',{nc:1,s:9,k:'r'}); for(const s of [-.036,.036]) box(s,y+.028,.0105,.034,.03,.002,'trim',{nc:1,s:9,k:'r'}) });
  const along=(x1,z1,x2,z2,f)=>{ const l=Math.hypot(x2-x1,z2-z1); at((x1+x2)/2,(z1+z2)/2,Math.atan2(-(z2-z1),x2-x1),()=>f(l)) };
  // wall: local x along the wall, local +z is the side to the right-hand of travel... m may be {f,r,x}
  function wall(x1,z1,x2,z2,m='wall',o={}) { const t=o.t||.12,y=o.y||0,y1=o.h||H;
    along(x1,z1,x2,z2,l=>{ const L=l+(o.ext??t-.006); box(0,y,0,L,y1-y,t,m,{k:y1>=H?'t':'',s:.3});
      if(y===0&&l>2.2&&!o.ns&&!o.h) for(const sg of [1,-1]) socket(sg*l*.27,sg*t/2,sg>0?0:Math.PI);
      if(!o.ns&&y===0) { box(0,0,t/2+.006,L,.08,.012,'trim',{nc:1,k:'r'}); box(0,0,-t/2-.006,L,.08,.012,'trim',{nc:1,k:'f'}) }
      if(y1>=H){ const g=G; G=2; quad('skirt',[-L/2,H,-t/2],[L/2,H,-t/2],[L/2,H,t/2],[-L/2,H,t/2],[0,1,0],9); G=g } }) }
  const GH=2.4;
  function pane(l,y,h,x=0,z=0){ const a=W([x-l/2,y,z]),b=W([x+l/2,y,z]); glass.push([a[0],a[2],b[0],b[2],y,y+h,PT]) }
  function glazed(x1,z1,x2,z2,n){ along(x1,z1,x2,z2,l=>{ n=n||Math.max(1,Math.round(l/1.0));
      box(0,0,0,l,.06,.07,'frame',{nc:1,s:1}); box(0,GH-.06,0,l,.06,.07,'frame',{nc:1,s:1});
      for(let i=0;i<=n;i++) box(-l/2+.025+(l-.05)*i/n,.06,0,.05,GH-.12,.07,'frame',{nc:1,s:1,k:'tb'});
      pane(l,.06,GH-.12); solid(0,0,l,.1,0,2.5) }); }
  function head(x1,z1,x2,z2,m='wall'){ wall(x1,z1,x2,z2,m,{y:GH,ext:0}) }
  function gdoor(hx,hz,ex,ez,sw=1.35){                 // open glass leaf hinged at h, closing to e
    along(hx,hz,ex,ez,l=>{ box(0,GH-.06,0,l,.06,.07,'frame',{nc:1,s:1});
      at(-l/2+.03,0,sw,()=>part('door',0,0,-sw,()=>{ const w=l-.07; shut(w/2,0,w,.05); pane(w,.02,GH-.1,w/2,0); box(w/2,.01,0,w,.05,.03,'chrome',{nc:1,s:1});
        for(const z of [-.05,.05]){ box(w-.1,.75,z,.035,1.15,.02,'frame',{nc:1,s:1}); } box(w-.1,.75,0,.035,.035,.1,'frame',{nc:1,s:1}); box(w-.1,1.865,0,.035,.035,.1,'frame',{nc:1,s:1}); },{mo:1,e:[l-.07,0]})) }) }
  function sdoor(x,z,a,w=.9,sign){ at(x,z,a,()=>{ box(0,0,.02,w+.1,2.15,.03,'trim',{nc:1,s:.6}); box(0,.01,.04,w,2.1,.03,'door',{nc:1,s:.5}); box(w/2-.09,1.0,.08,.12,.025,.05,'chrome',{nc:1});
      if(sign) box(0,1.5,.06,w*.62,.12,.01,'red',{nc:1}) }) }
  const disc=(x,y,z,r,m)=>{ const P=k=>[x+r*Math.cos(k*.3927),y,z+r*Math.sin(k*.3927)]; for(let k=0;k<16;k+=2) quad(m,[x,y,z],P(k),P(k+1),P(k+2),[0,-1,0],9) };
  const cylH=(x,y,z,w)=>{ for(let k=0;k<10;k++){ const t0=k*.62832,t1=(k+1)*.62832,P=(t,s)=>[x+s*w/2,y+.032*Math.sin(t),z+.032*Math.cos(t)],N=t=>[0,Math.sin(t),Math.cos(t)]; quad('white',P(t0,-1),P(t1,-1),P(t1,1),P(t0,1),N((t0+t1)/2),9,[N(t0),N(t1),N(t1),N(t0)]) } };
  // outer wall with windows; w = [from,to,bays] along the wall
  function outer(x1,z1,x2,z2,wins,o={}) { const sill=o.sill??.45, hd=o.head??2.55, t=.28, m0={x:o.hi?'wtile':'wall',[o.out||'r']:'facade'}; let m=m0;
    along(x1,z1,x2,z2,l=>{ let p=0; const seg=(a,b,y,y1)=>{ if(b-a<.01)return; box((a+b)/2-l/2,y,0,b-a,y1-y,t,m,{s:.3,k:y1>=H?'t':''}); if(y1>=H){const g=G;G=2;quad('skirt',[a-l/2,H,-t/2],[b-l/2,H,-t/2],[b-l/2,H,t/2],[a-l/2,H,t/2],[0,1,0],9);G=g} };
      const inn=(o.out||'r')==='r'?1:-1;
      for(const [a,b,n,bl] of wins){ seg(p,a,0,H); seg(a,b,hd,H); if(o.hi) seg(a,b,0,sill); else if(sill>.2){ seg(a,b,0,sill-.02); box((a+b)/2-l/2,sill-.1,inn*.16,b-a,.1,.42,'sill',{s:.4}); box((a+b)/2-l/2,.0,inn*.15,b-a,sill-.1,.06,'sill',{s:.4}) } else seg(a,b,0,sill);
        const c=(a+b)/2-l/2, w=b-a; for(const y of [sill,hd-.05]) box(c,y,0,w,.05,.09,'frame',{nc:1,s:1});
        for(let i=0;i<=n;i++) box(a-l/2+.03+(w-.06)*i/n,sill,0,.06,hd-sill,.12,'frame',{nc:1,s:1,k:'tb'});
        pane(w,sill,hd-sill,c); solid(c,0,w,.3,0,3);
        if(bl!==0) for(let i=0;i<n;i++){ const rv=.75+.6*rnd(), d=(Array.isArray(bl)?bl[i]:(bl||.3)*rv)*(hd-sill); box(a-l/2+w*(i+.5)/n,hd-d,inn*.1,w/n-.05,d,.012,'blind',{nc:1,s:.4}); box(a-l/2+w*(i+.5)/n,hd-d-.02,inn*.1,w/n-.05,.022,.02,'white',{nc:1,s:9}); cylH(a-l/2+w*(i+.5)/n,hd-.045,inn*.1,w/n-.05) }
        p=b }
      if(o.until){ seg(p,o.until,0,H); p=o.until; m={x:'wall',[o.out||'r']:'facade'} } seg(p,l,0,H) }) }

  function pipe0(a,b,r,m){ bar(a,b,r*2,m) }
  // ---------------------------------------------------------------- envelope
  outer(0,34,0,17.72,[[.45,3.95,3,.12],[4.35,8.2,3,.1],[8.6,12.35,3,.42],[12.75,15.3,2,.12]],{out:'r'});
  outer(0,17.72,15.08,8.99,[[.95,3.9,2,.5],[4.1,7.1,2,.5],[8.0,9.15,2,[.05,.05]],[9.75,16.4,6,[.97,.97,.42,.40,.38,.36]]],{out:'r'});
  outer(15.08,8.99,17.83,8.99,[],{out:'r'}); outer(17.83,8.99,17.83,7.34,[],{out:'r'}); { const L=Math.hypot(12.27,7.34), P=t=>[17.83+12.27*t/L,7.34-7.34*t/L]; outer(17.83,7.34,...P(5.78),[[.22,5.5,6,0]],{out:'r',sill:.1,head:2.62}); along(17.83,7.34,...P(5.78),l=>{ box(.0-.03,.88,0,5.28,.05,.1,'frame',{nc:1,s:1}); box(0,.0,.2,l-.5,.1,.14,'sill',{nc:1,s:.4}) });
    along(...P(5.78),...P(12.42),l=>{ box(0,0,0,l,.12,.2,'ext',{s:.4}); box(0,2.32,-.02,l,H-2.32,.26,'sill',{nc:1,s:.4}); solid(0,0,l,.3,0,1.1); box(0,1.06,.03,l,.05,.06,'rail',{nc:1,s:1}); box(0,.18,.03,l,.03,.03,'rail',{nc:1,s:1}); const n=62; for(let i=0;i<=n;i++) box(-l/2+l*i/n,.12,.03,i%12===0?.05:.013,.95,i%12===0?.05:.013,'rail',{nc:1,s:9}) });
    outer(...P(12.42),30.1,0,[[.45,1.55,2,0]],{out:'r',hi:1,sill:2.0,head:2.5}); outer(30.1,0,42.5,0,[[.3,1.95,3,0],[4.95,6.55,4,0]],{out:'r',hi:1,sill:2.0,head:2.5,inn:'wtile',until:6.84}) }
  outer(42.5,0,42.5,34,[[11.95,12.4,1,.25],[13.4,13.85,1,.25],[15.5,15.95,1,.25],[18.75,19.2,1,.3],[21.35,21.8,1,.3],[23.4,23.85,1,.25]],{out:'r',sill:.16,head:2.55});
  outer(42.5,34,33.94,34,[[.75,4.2,3,.35],[4.95,7.45,2,.35]],{out:'r'}); outer(26.81,34,0,34,[[.31,4.71,3,.1],[5.01,9.21,3,.1],[10.31,13.81,3,.42],[14.16,17.71,3,.3],[18.91,22.41,3,.1],[22.81,26.41,3,.1]],{out:'r'});
  along(33.88,34,26.87,34,l=>{ box(0,0,0,l,.1,.24,'ext',{s:.4}); box(0,2.45,0,l,H-2.45,.28,{x:'redW',r:'facade'},{s:.4,k:'t'}); for(let i=0;i<=31;i++) box(-l/2+.06+(l-.12)*i/31,.1,-.02,.05,2.35,.17,'louv',{nc:1,s:.8,k:'tb'}); for(const y of [.22,.92]) pipe0([-l/2,y,.1],[l/2,y,.1],.016,'louv',6); solid(0,0,l,.3,0,2.5) });
  // columns and perimeter piers
  for(const x of [8.5,17,25.5,34]) for(const z of [17,25.5]) { if(z>20&&(x===17||x===25.5)) continue; box(x,0,z,.62,H,.62,'panel',{k:'t',s:.3}); box(x,0,z,.65,.09,.65,'skirt',{nc:1}); box(x,1.12,z,.626,.012,.626,'brass',{nc:1}); const g=G;G=2;quad('skirt',[x-.31,H,z-.31],[x+.31,H,z-.31],[x+.31,H,z+.31],[x-.31,H,z+.31],[0,1,0],9);G=g }
  for(const [x,z,w,d] of [[8.6,33.66,.8,.5],[17,33.76,.8,.36],[25.5,33.8,.8,.3],[33.95,33.78,.6,.4],[42.15,33.6,.6,.8],[42.22,25.5,.3,1.1],[42.22,17,.3,1.1],[42.22,8.5,.3,1.0],[33.95,8.5,.32,1.05],[.35,18.25,.5,.75]]) box(x,0,z,w,H,d,'wall',{k:'t',s:.3});
  for(const z of [25.55,29.85]) box(.2,0,z,.3,H,.42,'taupe',{k:'t',s:.3});
  at(0,17.72,Math.atan2(8.73,15.08),()=>box(9.45,0,.22,.55,H,.4,'wall',{k:'t',s:.3}));

  // ---------------------------------------------------------------- building core: plan sheet "fifth - eighth floor", finishes and fittings from the December walkthrough
  const DH=2.1, WD='lobbyWood', TL='wtile', MB='marble', EX='ext';
  const sign=(k,y,z,w,h,x=0)=>{ const p=W([x,y,z]); signs.push([k,...p,w,h,Math.atan2(T[3],T[2]),PT]) };
  const pipe=(a,b,r,m,n=14)=>{ if(G===0&&a[0]===b[0]&&a[2]===b[2]&&b[1]>H+.01&&a[1]<H){ pipe(a,[b[0],H,b[2]],r,m,n); G=1; pipe([a[0],H,a[2]],b,r,m,n); G=0; return } if(G===0&&a[1]>H){ G=1; pipe(a,b,r,m,n); G=0; return } const d=sub(b,a),l=len(d),u=d.map(v=>v/l); let s=cross(u,Math.abs(u[1])>.9?[1,0,0]:[0,1,0]); const sl=len(s); s=s.map(v=>v/sl); const v=cross(u,s), N=t=>[0,1,2].map(k=>s[k]*Math.cos(t)+v[k]*Math.sin(t)), P=(p,q)=>p.map((c,k)=>c+q[k]*r); for(let i=0;i<n;i++){ const n0=N(i/n*6.28318),n1=N((i+1)/n*6.28318),nm=N((i+.5)/n*6.28318); quad(m,P(a,n0),P(b,n0),P(b,n1),P(a,n1),nm,.8,[n0,n0,n1,n1]) } };
  const ball=(x,y,z,r,m='chrome')=>soft(x,y-r,z,2*r,2*r,2*r*.8,r*.95,m);
  // wall running towards +x or +z with door openings; f/r faces, o.sk faces with a skirting, o.e whether each end runs into another wall
  function cwall(x1,z1,x2,z2,m,gaps=[],o={}) { const hz=z1===z2, p0=hz?x1:z1, p1=hz?x2:z2, P=(a,b)=>hz?[a,z1,b,z1]:[x1,a,x1,b], t=o.t||.12, e=o.e||[1,1], M=typeof m==='string'?{f:m,r:m,x:m}:{x:m.f===WD||m.r===WD?WD:'wall',...m}; let p=p0-(e[0]?.057:0); const E=p1+(e[1]?.057:0);
    const seg=(a,b)=>{ if(b-a>.02){ wall(...P(a,b),M,{t,ext:0,ns:1}); for(const s of o.sk||'') along(...P(a,b),l=>box(0,0,(s==='f'?1:-1)*(t/2+.006),l,.08,.012,'skirt',{nc:1,k:s==='f'?'r':'f'})) } };
    for(const g of gaps){ const h=g.h||DH; seg(p,g.a); wall(...P(g.a,g.b),M,{y:h,ext:0,t}); p=g.b; along(...P(g.a,g.b),l=>door(l,h,t,g)) } seg(p,E);
    // timber panelling: a dark joint at door-head height, uprights alternating brass and shadow gap
    for(const s of ['f','r']) if(M[s]===WD) along(...P(p0,p1),l=>{ const q=(s==='f'?1:-1)*(t/2+.001), c=(p0+p1)/2, dir=hz?1:-1, loc=v=>hz||1?(v-c):0; box(0,2.16,q,l-.1,.007,.003,'grille',{nc:1,s:9,k:'tb'}); const n=Math.max(1,Math.round(l/.95)); for(let i=0;i<=n;i++){ const u=-l/2+.09+(l-.18)*i/n, br=i%2===0, v=c+u; const inG=gaps.some(g=>v>g.a-.09&&v<g.b+.09), y0=inG?2.17:0; box(u,y0,q,br?.013:.005,H-y0-.002,br?.005:.003,br?'inlay':'grille',{nc:1,s:br?.9:9,k:'tb'}) } }) }
  // g.m leaf, g.fr frame, g.hg hinge end 0|1, g.sd swing side +1|-1, g.o opening angle, g.w2 double, g.lv louvre, g.open no leaf
  function door(l,h,t,g) { const fr=g.fr||'creamD', J=g.fr===WD?.012:.055; if(!g.lift){ for(const s of [-1,1]) box(s*(l/2-J/2),0,0,J,h,t+(J>.02?.03:.002),fr,{nc:1,s:.6}); box(0,h-J,0,l-2*J,J,t+(J>.02?.03:.002),fr,{nc:1,s:.6}) }
    if(g.lift){ const D=.24*g.lift; for(const s of [-1,1]) box(s*(l/2-.03),0,D/2,.06,h,.24+t,'liftDoor',{s:.5}); box(0,h-.06,D/2,l-.12,.06,.24+t,'liftDoor',{nc:1,s:.5}); box(0,0,D,l-.12,h-.06,.04,'liftDoor',{s:.5}); box(0,0,D-g.lift*.022,.006,h-.06,.004,'frame',{nc:1,s:9}); box(0,.0,D/2,l-.12,.008,.2,'chrome',{nc:1,s:9}); return }
    if(g.open) return; const leaf=(L,hg,o,kn=1)=>{ const s=hg?1:-1, sd=g.sd||1; at(s*(l/2-J),sd*(o?t/2-.01:g.in??0),hg?Math.PI+o*sd:-o*sd,()=>part('door',0,0,(o?-1:1)*(hg?1:-1)*(o||1.5)*sd,()=>{ const w=L; box(w/2,.01,0,w-.006,h-J-.015,.04,g.m,{nc:1,s:.3}); shut(w/2,0,w,.05); 
        if(g.lv) for(const z of [-1,1]) { box(w/2,.22,z*.0205,w*.62,.36,.002,'trunk',{nc:1,s:9}); for(let i=0;i<8;i++) box(w/2,.235+i*.043,z*.026,w*.62,.026,.012,g.m,{nc:1,s:9}) }
        if(kn) for(const z of [-1,1]) if(g.lever){ pipe([w-.07,1,z*.02],[w-.07,1,z*.065],.011,'chrome',8); pipe([w-.07,1,z*.06],[w-.19,1,z*.06],.010,'chrome',8); box(w-.07,.94,z*.022,.04,.17,.005,'chrome',{nc:1,s:9}) } else { ball(w-.07,1,z*.06,.028); pipe([w-.07,1,z*.02],[w-.07,1,z*.05],.012,'chrome',8) }
        for(const [k,y,x,sw,sh,z,one] of g.sg||[]) if(one===undefined||one===hg) z<0?at(0,0,Math.PI,()=>sign(k,y,.0235,sw,sh,-(x??w/2))):sign(k,y,.0235,sw,sh,x??w/2) },{mo:o?1:0,e:[L,0],fd:[0,0,sd*(hg?-1:1)]})) };
    if(g.w2){ const L=l/2-J; leaf(L,0,g.o0||0,g.kn?.5:0); leaf(L,1,g.o1||0,1); } else leaf(l-2*J,g.hg||0,g.o||0) }
  function hose(x,z,a){ at(x,z,a,()=>{ const face=(x,y,z,r,m)=>{ for(let k=0;k<24;k+=2){ const P=k=>[x+r*Math.cos(k*.2618),y+r*Math.sin(k*.2618),z]; quad(m,[x,y,z],P(k),P(k+1),P(k+2),[0,0,1],9) } }; pipe([-.13,0,-.12],[-.13,H,-.12],.038,'red',12); pipe([-.13,1.32,-.12],[.17,1.32,-.12],.02,'red',10);
    pipe([.17,1.15,-.14],[.17,1.15,-.12],.27,'red',26); pipe([.17,1.15,-.12],[.17,1.15,.02],.215,'black',26); for(const q of [-.08,-.04,0]) pipe([.17,1.15,q-.008],[.17,1.15,q+.008],.226,'chair',26); pipe([.17,1.15,.02],[.17,1.15,.04],.27,'red',26); face(.17,1.15,.041,.27,'red'); face(.17,1.15,.043,.075,'shelfB'); face(.17,1.15,-.141,.27,'red');
    turn(-.33,.06,[[.06,0],[.075,.02],[.075,.36],[.045,.42],[.025,.43],[.025,.47]],'red',18); bar([-.33,.47,.06],[-.33,.51,.14],.028,'black'); pipe([-.30,.46,.08],[-.26,.22,.10],.011,'black',8) }) }
  // hollow cabinet with hinged fronts. Local: front face at z=0, body behind it; n columns, rows [y0,y1,shelves]
  function cabs(x0,x1,d,n,rows,o={}) { const m=o.m||'lam', mi=o.mi||'palX', t=.018, dd=d-.019, zc=-.019-dd/2, xc=(x0+x1)/2, w=x1-x0, y0=rows[0][0], y1=rows.at(-1)[1], k={nc:1,s:.4}, cw=w/n; VL=1;
    box(xc,y0,-d+.006,w,y1-y0,.012,{x:mi,r:m},{...k,k:'tbew'}); box(x0+t/2,y0,zc,t,y1-y0,dd,{x:mi,w:m,f:m},k); box(x1-t/2,y0,zc,t,y1-y0,dd,{x:mi,e:m,f:m},k); box(xc,y0,zc,w-2*t,t,dd,mi,{...k,k:'ew'}); box(xc,y1-t,zc,w-2*t,t,dd,{x:mi,t:m},{...k,k:'ew'});
    for(let i=2;i<n;i+=2) box(x0+i*cw,y0+t,zc,t,y1-y0-2*t,dd,mi,{...k,k:'tb'});
    rows.forEach(([a,b,sh],r)=>{ if(r) box(xc,a-t/2,zc,w-2*t,t,dd,mi,{...k,k:'ew'}); for(let j=1;j<=sh;j++) box(xc,a+(b-a)*j/(sh+1),zc-.012,w-2*t,t,dd-.024,mi,{...k,k:'ew'}) }); VL=0;
    rows.forEach(([a,b])=>{ for(let i=0;i<n;i++){ const p=x0+i*cw,q=p+cw, sd=n===1?(o.sd||0):i%2, f=sd?p:q; part('cab',sd?q:p,0,sd?1.65:-1.65,()=>{ box((p+q)/2,a+.002,-.0095,cw-.004,b-a-.004,.018,o.g?'glassDark':m,{nc:1,s:.35}); quad('skirt',[f-.007,a,-.0192],[f+.007,a,-.0192],[f+.007,b,-.0192],[f-.007,b,-.0192],[0,0,1],9); quad('skirt',[p,b-.007,-.0192],[q,b-.007,-.0192],[q,b+.007,-.0192],[p,b+.007,-.0192],[0,0,1],9);
      if(o.g){ for(const e of [p+.018,q-.018]) box(e,a+.004,.003,.028,b-a-.008,.006,'frame',{nc:1,s:9}); for(const y of [a+.004,(a+b)/2,b-.032]) box((p+q)/2,y,.003,cw-.012,.028,.006,'frame',{nc:1,s:9}) } if(o.lk) box(f+(sd?.05:-.05),b-.14,.006,.035,.05,.012,'black',{nc:1,s:9}) }) } });
    if(y1>=H-.02) { const g=G; G=2; quad('skirt',[x0,H,-d],[x1,H,-d],[x1,H,0],[x0,H,0],[0,1,0],9); G=g } }
  // drawers that slide out; fronts at z=0, ys = edges from the bottom up
  function drawers(x0,x1,d,ys,o={}) { const m=o.m||'lam', mi=o.mi||'palX', xc=(x0+x1)/2, w=x1-x0; if(!o.open){ VL=1; box(xc,ys[0],-d+.006,w,ys.at(-1)-ys[0],.012,{x:mi,r:m},{nc:1,s:.4}); for(const e of [-1,1]) box(xc+e*(w/2-.009),ys[0],-.01-d/2,.018,ys.at(-1)-ys[0],d-.02,{x:mi,[e<0?'w':'e']:m},{nc:1,s:.4}); box(xc,ys[0],-.01-d/2,w-.036,.018,d-.02,mi,{nc:1,s:.4}); VL=0 }
    for(let i=0;i<ys.length-1;i++){ const a=ys[i],b=ys[i+1],h=b-a; part('drw',xc,0,0,()=>{ box(xc,a+.002,-.0095,w-.004,h-.004,.018,m,{nc:1,s:.35}); quad('skirt',[x0,b-.006,-.0192],[x1,b-.006,-.0192],[x1,b+.006,-.0192],[x0,b+.006,-.0192],[0,0,1],9); VL=1; const l=d*.86, hh=Math.min(h-.05,.16); box(xc,a+.025,-.02-l/2,w-.06,.010,l,mi,{nc:1,s:.4}); for(const e of [-1,1]) box(xc+e*(w/2-.036),a+.03,-.02-l/2,.012,hh,l,mi,{nc:1,s:.4}); box(xc,a+.03,-.014-l,w-.07,hh,.012,mi,{nc:1,s:.4}); VL=0 },{s:[0,d*.70]}) } }
  box(17.2,0,16.82,.25,H,.30,WD,{nc:1,k:'tw'});
  // entrance lobby and service corridor (timber panels), lift lobby (marble)
  cwall(17.24,11.73,17.24,17.01,{f:'wall',r:WD},[],{sk:'f'}); cwall(17.24,17.01,18.3,17.01,{f:'wall',r:WD},[],{sk:'f',e:[1,0]}); cwall(21.2,17.01,22.09,17.01,{f:'wall',r:WD},[],{sk:'f',e:[0,1]});
  wall(18.3,17.01,21.2,17.01,{f:'wall',r:WD,x:WD},{y:GH,ext:0}); cwall(22.09,14.77,22.09,17.01,{f:WD,r:'wall'},[],{sk:'r'}); cwall(22.09,14.77,33.94,14.77,{f:'wall',r:WD},[],{sk:'f'});
  glazed(18.3,17.01,18.8,17.01,1); glazed(20.7,17.01,21.2,17.01,1); gdoor(18.8,17.01,19.75,17.01,-1.5); gdoor(20.7,17.01,19.75,17.01,1.5);
  cwall(17.24,12.83,18.8,12.83,{f:WD,r:'wall'},[{a:17.62,b:18.5,m:WD,fr:WD,lever:1,in:.042,hg:0}],{e:[1,0]});
  cwall(18.8,11.73,18.8,12.83,{f:'wall',r:WD}); cwall(20.86,11.73,20.86,12.83,{f:WD,r:'wall'});
  wall(18.86,12.83,20.8,12.83,{f:WD,r:WD,x:WD},{y:2.4,ext:0}); box(19.83,2.4,12.28,1.94,.3,.98,WD,{nc:1,k:'tfr'}); box(19.83,2.41,12.895,1.96,.008,.006,'inlay',{nc:1,s:9}); for(const x of [18.866,20.794]) box(x,0,12.892,.013,2.41,.008,'inlay',{nc:1,s:.9});
  cwall(14.8,11.73,18.8,11.73,'wall',[],{e:[1,0]}); wall(18.8,11.73,20.86,11.73,{f:WD,r:'wall',x:'wall'},{y:2.24,ext:0}); for(const s of [-1,1]) box(19.83+s*.985,0,11.70,.09,2.24,.2,'mframe',{nc:1,s:.6}); box(19.83,2.16,11.70,1.88,.09,.2,'mframe',{nc:1,s:.6}); for(const x of [18.835,20.825]) box(x,0,11.655,.01,2.24,.11,'mframe',{nc:1});
  cwall(20.86,11.73,25.46,11.73,'wall',[{a:21.0,b:22.6,m:'white',fr:'trim',w2:1,sd:-1,in:-.045,sg:[['fire',1.55,.42,.34,.12,-1,0]]}],{e:[0,1]});
  at(21.8,11.67,Math.PI,()=>{ sign('fireS',2.4,.012,.2,.05); }); at(18.35,11.67,Math.PI,()=>{ sign('fireV',1.5,.012,.17,.28); sign('note',1.18,.012,.15,.1) });
  cwall(20.86,12.83,28.58,12.83,{f:WD,r:'wall'},[{a:23.78,b:25.2,m:WD,fr:WD,w2:1,in:.042,sg:[['fire',1.62,.32,.3,.11,1,0]]},{a:27.3,b:28.22,m:WD,fr:'brownD',hg:1,sd:-1,o:1.45}],{e:[0,1]}); cwall(28.58,12.83,32.3,12.83,{f:WD,r:'wall'},[],{e:[0,1]});
  cwall(23.61,11.73,23.61,12.83,'wall'); cwall(17.83,11.01,17.83,11.73,'wall'); cwall(17.83,8.99,17.83,9.75,'wall',[],{e:[1,0]});
  // marble lining of the west side, carrying lift L1
  for(const [a,b,y] of [[7.36,9.75,0],[11.01,11.67,0],[9.75,11.01,2.2]]) box(17.945,y,(a+b)/2,.09,H-y,b-a,{x:MB},{s:.3,k:'t'}); along(17.93,9.75,17.93,11.01,l=>door(l,2.2,.12,{lift:1}));
  cwall(22.76,4.55,22.76,11.73,{f:MB,r:EX},[{a:5.45,b:6.4,m:'creamD',fr:'creamD',hg:1,sd:-1,o:1.85},{a:7.38,b:8.48,h:2.2,lift:-1},{a:9.96,b:11.06,h:2.2,lift:-1}]); cwall(22.76,9.22,25.46,9.22,'wall');
  const call=(z,a,x)=>at(x,z,a,()=>{ box(0,1.02,.012,.11,.36,.022,'frame',{nc:1,s:9}); box(0,1.24,.024,.07,.08,.004,'screenOff',{nc:1,s:9}); for(const y of [1.12,1.17]) box(0,y,.024,.03,.03,.006,'chrome',{nc:1,s:9}); sign('eight',1.70,.012,.26,.26); sign('sop',1.50,.012,.24,.14) }); call(9.22,-Math.PI/2,22.70); call(11.33,Math.PI/2,17.99);
  at(17.99,8.75,Math.PI/2,()=>{ sign('level',2.02,.012,.34,.86); sign('evac',1.38,.012,.42,.29); box(-.35,.28,.012,.13,.2,.02,'black',{nc:1,s:9}) });
  // open terrace behind the lifts
  cwall(22.76,6.54,25.46,6.54,{f:'wall',r:EX}); cwall(25.46,5.86,25.46,12.83,{f:'wall',r:'wall'}); box(25.39,0,6.2,.02,H,.68,EX,{nc:1,k:'t'}); cwall(25.46,5.86,28.58,5.86,{f:'wall',r:EX}); cwall(28.58,.95,28.58,5.86,{f:EX,r:TL},[],{e:[1,0]}); cwall(28.58,5.86,28.58,12.83,'wall',[],{e:[0,1]});
  at(27.7,5.8,Math.PI,()=>{ box(0,1.75,.005,.9,.6,.03,'frame',{nc:1}); box(0,1.80,.012,.8,.5,.03,'glassDark',{nc:1}); box(0,2.04,.03,.8,.03,.01,'frame',{nc:1}) });
  // the flight down to level 7: 11 steps to a half landing, then back underneath. x runs down the flight, z across it (k says which side)
  function down(X,Z,A,k,w,w2,L){ at(X,Z,A,()=>{ const n={nc:1,s:.45}, B=(x0,x1,y0,y1,a,b,m='stair')=>box((x0+x1)/2,y0,k*(a+b)/2,x1-x0,y1-y0,b-a,m,n), r=.1775, D=11*r;
      for(let i=0;i<11;i++){ B(.26*i-.01,.26*(i+1),-r*(i+1)-.30,-r*(i+1),0,w); B(2.86-.26*(i+1),2.87-.26*i,-D-r*(i+1)-.30,-D-r*(i+1),-w2,-.04) } B(2.86,L,-D-.16,-D,-w2,w);
      B(-.03,L+.04,-4.2,-4.1,-w2,w); B(-.03,L+.04,-4.2,0,w,w+.04,'wall'); B(-.03,L+.04,-4.2,-.004,-w2-.04,-w2,'wall'); B(L,L+.04,-4.2,-.004,-w2,w,'wall'); B(-.05,-.01,-4.2,-.004,-w2,w,'wall'); B(0,2.86,-.2,-.004,-.05,0); B(0,2.86,-.21,-.2,-w2,0,'wall'); B(2.82,2.86,-.2,-.004,-w2,0);
      const z=k*.09,q=[.02,.95-.05],e=[2.86,.95-D]; pipe([q[0],q[1],z],[e[0],e[1],z],.024,'rail'); for(let i=0;i<=3;i++){ const f=i/3,x=q[0]+(e[0]-q[0])*f,y=q[1]+(e[1]-q[1])*f; bar([x,y-.98,z],[x,y,z],.03,'rail') } for(const h of [.21,.43,.65]) pipe([q[0],q[1]-h,z],[e[0],e[1]-h,z],.008,'rail',6) }) }
  // staircase 1: a flight up on the right, a flight down on the left
  { const x0=27.08,w=1.4,n=11; for(let i=0;i<n;i++) box(x0+w/2,0,10-.26*(i+.5),w,.1775*(i+1),.26,'stair',{s:.6,k:'b'}); box(27.02,1.8,6.53,3.0,.15,1.22,'stair',{nc:1,s:.5}); for(let i=0;i<n;i++){ G=i>3?1:0; box(26.25,1.95+.1775*i,7.14+.26*(i+.5),1.36,.1775,.28,'stair',{nc:1,s:.6}) } G=0; solid(26.27,8.6,1.5,2.9,0,1);
    const R=(x,za,ya,zb,yb)=>{ pipe([x,ya+.95,za],[x,yb+.95,zb],.024,'rail'); for(let i=0;i<=3;i++){ const f=i/3,z=za+(zb-za)*f,y=ya+(yb-ya)*f; bar([x,y,z],[x,y+.95,z],.03,'rail') } for(const k of [.3,.52,.74]) pipe([x,ya+k,za],[x,yb+k,zb],.008,'rail',6) }; R(27.04,10,.1,7.3,1.95); G=1; R(26.92,8.2,2.68,10,3.8); G=0; down(27.05,10,Math.PI/2,-1,1.53,1.47,4.08); }
  // washroom corridor
  cwall(32.3,0,32.3,4.1,{f:TL,r:'wall'},[],{e:[1,0]}); cwall(32.3,4.1,32.3,5.74,{f:TL,r:WD},[{a:4.33,b:5.2,m:'creamD',hg:0,sd:1,o:1.45}],{e:[0,0]});
  cwall(32.3,5.74,32.3,7.89,{f:'dtile',r:WD},[{a:6.88,b:7.76,m:'creamD',hg:0,sd:-1,o:1.5,lv:1}],{e:[0,0]}); cwall(32.3,7.89,32.3,9.41,{f:'wall',r:WD},[{a:8.05,b:8.9,m:'creamD',hg:0,sd:1,o:1.5,sg:[['util',1.55,.42,.2,.13,-1]]}],{e:[0,0]}); cwall(32.3,9.41,32.3,12.83,{f:'wall',r:WD},[{a:9.56,b:10.42,m:'creamD',hg:0,sd:1,o:1.5,lever:1,sg:[['pantry',1.55,.42,.2,.13,-1]]}],{e:[0,1]});
  cwall(28.58,5.74,30.02,5.74,{f:'wall',r:TL},[],{e:[1,0]}); cwall(30.02,5.74,32.3,5.74,{f:'dtile',r:TL},[],{e:[0,1]}); cwall(30.02,5.74,30.02,7.89,{f:'wall',r:'dtile'}); cwall(30.02,7.89,32.3,7.89,{f:'wall',r:'dtile'}); cwall(28.58,9.41,32.3,9.41,'wall'); cwall(28.58,6.75,30.02,6.75,'wall',[{a:28.92,b:29.72,open:1,fr:'brownD'}]);
  cwall(33.01,0,33.01,4.1,{f:'wall',r:TL}); cwall(30.3,4.1,32.3,4.1,TL,[],{e:[0,1]}); cwall(32.3,4.1,33.94,4.1,{f:WD,r:'wall'},[{a:32.38,b:33.0,m:'creamD',in:.03,hg:1}],{e:[1,0]}); box(33.5,0,4.035,.86,H,.012,TL,{nc:1,k:'tf'}); cwall(33.94,4.1,34.95,4.1,TL,[],{e:[1,0]});
  cwall(33.94,4.1,33.94,5.78,{f:WD,r:TL},[{a:4.33,b:5.2,m:'creamD',hg:0,sd:-1,o:1.45}]); cwall(33.94,5.78,36.94,5.78,{f:WD,r:TL}); cwall(36.94,0,36.94,5.78,{f:TL,r:'wall'},[],{e:[1,0]}); cwall(36.94,5.78,36.94,7.81,{f:WD,r:'wall'},[{a:5.98,b:7.6,m:'olive',fr:'olive',w2:1,sd:1,o1:1.45,lever:1,in:.02,sg:[['ahu',1.62,.4,.2,.13,1]]}],{e:[0,1]});
  cwall(33.94,7.81,36.94,7.81,{f:'wall',r:WD},[],{e:[1,0]}); cwall(36.94,7.81,42.5,7.81,'wall',[],{e:[0,1]}); cwall(33.94,7.81,33.94,14.87,{f:WD,r:'wall'},[{a:13.0,b:14.62,m:WD,fr:WD,open:1}],{t:.2}); box(33.80,0,8.46,.30,H,1.5,WD,{k:'te',s:.3}); for(const z of [7.72,9.2]) box(33.648,0,z,.005,H-.003,.013,'inlay',{nc:1,s:.9});
  cwall(36.94,1.69,42.5,1.69,'wall',[{a:39.2,b:40.06,m:'brownD',fr:'brownD',hg:0,sd:1,o:1.25,lever:1,sg:[['elec',1.55,.4,.16,.11,1]]}]);
  // corridor fittings: bells, call points, exit plan, keypads, door closers, extinguisher
  { const k9={nc:1,s:9}, bell=(u,y)=>{ pipe([u,y,.0],[u,y,.055],.075,'red',16); pipe([u,y,.055],[u,y,.085],.045,'red',14); for(const [r,z] of [[.075,.055],[.045,.085]]) quad('red',[u-r*.7,y-r*.7,z],[u+r*.7,y-r*.7,z],[u+r*.7,y+r*.7,z],[u-r*.7,y+r*.7,z],[0,0,1],9) }, sw=(u,y,w=.086)=>{ box(u,y,.005,w,.086,.01,'white',k9); box(u,y+.02,.0115,w*.5,.046,.004,'trim',k9) };
    at(0,12.892,0,()=>{ bell(23.15,2.28); soft(23.15,1.32,.035,.1,.12,.06,.015,'red'); box(23.15,1.36,.068,.05,.04,.004,'white',k9); bell(26.45,2.36); bell(26.66,2.30); box(26.85,1.30,.012,.2,.12,.02,'green2',k9); box(26.85,1.32,.024,.1,.06,.006,'black',k9); sw(27.0,1.31); sign('evac',1.62,.004,.42,.29,28.62);  });
    at(33.84,0,-Math.PI/2,()=>{ box(12.92,1.36,.02,.15,.1,.035,'black',k9); quad('ledB',[12.865,1.38,.039],[12.94,1.38,.039],[12.94,1.44,.039],[12.865,1.44,.039],[0,0,1],9); });
    at(17.3,0,Math.PI/2,()=>{ box(-16.2,.32,.006,.086,.086,.012,'brass',k9); }); at(22.03,0,-Math.PI/2,()=>{ box(16.1,.32,.006,.086,.086,.012,'brass',k9) }); at(21.35,16.95,Math.PI,()=>{ box(-.25,1.36,.02,.1,.12,.035,'black',k9); quad('ledB',[-.285,1.40,.039],[-.215,1.40,.039],[-.215,1.46,.039],[-.285,1.46,.039],[0,0,1],9) });
    at(32.36,0,Math.PI/2,()=>{ sw(-5.5,1.28); sw(-6.55,1.28) }); at(33.88,0,-Math.PI/2,()=>{ sign('gents',1.62,.004,.2,.42,5.47); sw(5.47,1.27); }); at(0,5.84,0,()=>{ sw(35.9,1.25) });
    turn(34.12,6.0,[[.07,.0],[.082,.02],[.082,.42],[.05,.49],[.028,.5],[.028,.54]],'red',18); bar([34.12,.54,6.0],[34.12,.58,6.09],.03,'black'); pipe([34.15,.53,6.03],[34.21,.3,6.05],.012,'black',8); box(34.12,.18,6.083,.09,.16,.004,'white',k9);
    for(const [x,z,a] of [[36.88,6.36,-Math.PI/2],[36.88,7.22,-Math.PI/2]]) at(x,z,a,()=>{ box(0,2.06,.05,.24,.06,.06,'chrome',k9); bar([.05,2.13,.06],[-.12,2.16,.02],.02,'chrome') }) }
  // washrooms
  const wc=(x,z,a)=>at(x,z,a,()=>{ soft(0,0,.12,.23,.36,.44,.09,'ceramic'); soft(0,.33,.17,.37,.075,.47,.10,'ceramic'); rbox(0,.405,.17,.36,.022,.45,.15,'ceramic',{n:6,nc:1}); rbox(0,.428,.19,.21,.003,.27,.10,'grille',{n:6,nc:1}); at(0,-.045,0,()=>soft(0,.42,0,.35,.42,.03,.014,'ceramic')); soft(0,.40,-.15,.40,.34,.17,.04,'ceramic'); soft(0,.74,-.15,.42,.035,.19,.014,'ceramic'); solid(0,.1,.4,.6,0,.7) });
  const cubicles=(x,back,s)=>{ for(let i=0;i<4;i++){ const z=.62+i*1.0+.04; wc(back-s*.30,z,-s*Math.PI/2); if(i) box((x+back)/2,.14,.14+i*1.0,Math.abs(back-x)-.03,1.98,.03,'cub',{s:.3}) }
    for(const [a,b] of [[.13,.25],[.93,1.25],[1.93,2.25],[2.93,3.25],[3.93,4.03]]) box(x,.14,(a+b)/2,.032,1.98,b-a,'cub',{s:.3}); box(x,2.12,2.08,.05,.035,3.95,'chrome',{nc:1,s:.8}); box(x+s*.02,0,2.08,.05,.05,3.9,'worktop',{nc:1,s:.8}); for(let i=0;i<4;i++){ const z=.13+i*1.0; for(const d of [.10,.82]) box(x,0.05,z+d,.03,.1,.05,'chrome',{nc:1,s:9}); part('door',x,z+.12,s*1.35,()=>{ box(x,.14,z+.46,.03,1.98,.674,'cub',{nc:1,s:.3}); shut(x,z+.46,.04,.68); at(x-s*.02,z+.74,-s*Math.PI/2,()=>{ pipe([0,1.03,0],[0,1.03,.02],.03,'chrome',14); quad('chrome',[-.02,1.01,.02],[.02,1.01,.02],[.02,1.05,.02],[-.02,1.05,.02],[0,0,1],9); box(0,1.022,.024,.012,.016,.004,'black',{nc:1,s:9}) }) },{e:[x,z+.80],fd:[-s,0,0]}) } };
  cubicles(30.35,32.24,1); cubicles(34.95,33.07,-1);
  const vanity=(x,za,zb,a)=>at(x,(za+zb)/2,a,()=>{ const L=zb-za; box(0,.70,.27,L,.17,.54,'blkMar',{s:.25}); solid(0,.27,L,.54,0,.9); const n=3; for(let i=0;i<n;i++){ const u=-L/2+L*(i+.5)/n; rbox(u,.871,.27,.5,.002,.32,.12,'grille',{n:6,nc:1}); rbox(u,.8715,.27,.44,.003,.26,.10,'blkMar',{n:6,nc:1}); pipe([u,1.02,0],[u,1.02,.18],.016,'chrome',10); pipe([u,1.02,.17],[u,.985,.185],.014,'chrome',10); pipe([u+.1,1.02,0],[u+.1,1.02,.05],.02,'chrome',10) }
      box(0,1.2,.012,L*.74,.86,.018,'chrome',{nc:1}); quad('mirror',[-L*.37+.008,1.208,.0225],[L*.37-.008,1.208,.0225],[L*.37-.008,2.052,.0225],[-L*.37+.008,2.052,.0225],[0,0,1],.4); for(const u of [-L*.43]) { soft(u,1.22,.06,.11,.2,.1,.025,'white'); box(u,1.33,.112,.05,.03,.003,'green2',{nc:1,s:9}) } turn(L/2-.14,.3,[[.02,.872],[.06,.872],[.06,.97],[.02,.97]],'paper',18) });
  vanity(28.64,1.25,4.55,Math.PI/2); vanity(36.88,2.15,5.35,-Math.PI/2);
  const dryer=(x,y)=>{ soft(x,y,.09,.27,.24,.18,.075,'white',{puff:.02}); box(x,y-.005,.11,.12,.02,.06,'black',{nc:1,s:9}); pipe([x+.02,y-.02,.02],[x+.07,y-.17,.02],.006,'white',6) }, wfan=(x,y)=>{ box(x,y,.02,.1,.16,.04,'white',{nc:1}); bar([x,y+.08,.03],[x,y+.12,.29],.04,'white'); const R=.21,c=[x,y+.12,.27]; for(let i=0;i<18;i++){ const p=i*.34907,q=(i+1)*.34907,P=(t,r,d)=>[c[0]+Math.cos(t)*r,c[1]+Math.sin(t)*r-.25*d,c[2]+d]; for(const d of [-.05,.06]) bar(P(p,R,d),P(q,R,d),.010,'white'); if(i%1===0){ bar(P(p,R,.06),P(p,.05,.10),.004,'white'); bar(P(p,R,-.05),P(p,R,.06),.004,'white') } } for(let i=0;i<3;i++) leafB([x,c[1],c[2]],i*2.094,0,.001,.001,'white',0,1); for(let i=0;i<3;i++){ const t=i*2.094,u=t+.75; quad('trim',c,[c[0]+Math.cos(t)*.18,c[1]+Math.sin(t)*.18,c[2]+.02],[c[0]+Math.cos((t+u)/2)*.19,c[1]+Math.sin((t+u)/2)*.19,c[2]],[c[0]+Math.cos(u)*.18,c[1]+Math.sin(u)*.18,c[2]-.03],[0,0,1],9) } };
  at(0,5.68,Math.PI,()=>{ dryer(-29.55,1.38); wfan(-30.1,1.98); box(-29.9,1.3,.005,.086,.086,.01,'white',{nc:1,s:9}) }); at(0,5.72,Math.PI,()=>{ dryer(-35.95,1.38); wfan(-35.35,1.98); box(-35.6,1.3,.005,.086,.086,.01,'white',{nc:1,s:9}) });
  for(const z of [.72,1.55]) at(36.88,z,-Math.PI/2,()=>{ loft('ceramic',10,8,(u,v)=>{ const t=(u-.5)*Math.PI,w=.17*(1-.35*(1-v)**3)*(v>.93?1-(v-.93)*3:1),d=(.10+.17*Math.sin(Math.min(1,v*1.35)*Math.PI)**.8*(v<.62?1:.72)); return [Math.sin(t)*w,.48+v*.66,.015+Math.cos(t)*d] },1); quad('trim',[-.10,.74,.205],[.10,.74,.205],[.085,1.08,.165],[-.085,1.08,.165],[0,.1,1],9); rbox(0,.735,.17,.18,.006,.10,.04,'purple',{nc:1,n:4}); pipe([0,1.12,.06],[0,1.24,.06],.014,'chrome',10); pipe([0,1.24,.0],[0,1.24,.10],.02,'chrome',10); solid(0,.12,.36,.28,0,1.2) });
  box(29.6,0,.55,.02,.001,.02,TL,{nc:1}); box(35.95,0,.20,1.9,.32,.12,TL,{nc:1}); 
  // accessible toilet: pan on the far wall, basin on the right, grab rails, mop and dustpan
  wc(30.42,6.62,Math.PI/2); { const P=(...p)=>{ for(let i=0;i<p.length-1;i++) pipe(p[i],p[i+1],.017,'chrome',10) }; P([30.09,1.35,7.05],[30.17,1.35,7.05],[30.17,.72,7.05],[30.09,.72,7.05]); P([30.17,1.35,7.05],[30.17,1.35,7.12],[30.17,.72,7.12]); at(0,5.80,0,()=>{ P([30.35,.72,.07],[31.0,.72,.07],[31.0,1.35,.07]); P([30.35,.72,0],[30.35,.72,.07]); P([31.0,1.35,0],[31.0,1.35,.07]); P([31.0,.72,0],[31.0,.72,.07]); box(30.62,.98,.05,.14,.03,.09,'black',{nc:1}); soft(31.17,1.12,.055,.12,.2,.1,.025,'white'); box(31.17,1.22,.107,.05,.03,.003,'green2',{nc:1,s:9});
      soft(31.62,.74,.23,.52,.13,.44,.06,'ceramic'); rbox(31.62,.872,.25,.36,.003,.27,.1,'trim',{nc:1,n:6}); pipe([31.62,.87,.08],[31.62,1.0,.08],.016,'chrome',10); pipe([31.62,1.0,.08],[31.62,.98,.2],.013,'chrome',10); pipe([31.62,.72,.1],[31.62,.5,.02],.02,'chrome',10); solid(31.62,.23,.5,.44,0,.9);
      quad('mirror',[31.40,1.15,.045],[31.84,1.15,.045],[31.84,1.83,.145],[31.40,1.83,.145],[0,-.14,.99],9); for(const x of [31.385,31.855]) bar([x,1.12,.04],[x,1.86,.15],.05,'bk1'); bar([31.36,1.13,.04],[31.88,1.13,.04],.05,'bk1'); bar([31.36,1.85,.15],[31.88,1.85,.15],.05,'bk1') });
    at(32.24,6.45,-Math.PI/2,()=>dryer(0,1.2)); at(30.09,6.45,Math.PI/2,()=>sign('toilet',.98,.02,.10,.26)); pipe([30.2,.95,7.6],[30.45,.03,7.45],.012,'chrome',8); soft(30.45,.0,7.45,.24,.3,.2,.03,'binBlue'); soft(30.16,.95,7.62,.12,.2,.12,.05,'bk4') }
  // washroom pantry, utility room
  { const x=30.4,z=10.35; turn(x,z,[[.24,0],[.24,.012],[.05,.05],[.028,.12],[.028,.62],[.09,.702]],'black',22); turn(x,z,[[0,.699],[.44,.70],[.455,.715],[.45,.73],[0,.7305]],'walnutX',30); solid(x,z,.7,.7,0,.8); box(28.75,0,12.4,.22,H,.74,'wall',{k:'t',s:.3}); for(const [px,pz,a] of [[30.2,12.77,Math.PI],[28.64,10.6,Math.PI/2]]) at(px,pz,a,()=>box(0,1.25,.005,.086,.086,.01,'white',{nc:1,s:9})) }
  { const cb=(x,z,a,w,h,t,m='card')=>at(x,z,a,()=>{ const s=.16; quad(m,[-w/2,0,s],[w/2,0,s],[w/2,h,0],[-w/2,h,0],[0,.15,.99],.3); quad(m,[-w/2,0,s-t],[w/2,0,s-t],[w/2,h,-t],[-w/2,h,-t],[0,-.15,-.99],.5); quad(m,[-w/2,h,0],[w/2,h,0],[w/2,h,-t],[-w/2,h,-t],[0,1,0],9); for(const q of [-1,1]) quad(m,[q*w/2,0,s],[q*w/2,0,s-t],[q*w/2,h,-t],[q*w/2,h,0],[q,0,0],9) }); cb(28.72,9.1,Math.PI/2,.42,.95,.05); cb(28.72,8.35,Math.PI/2,.86,.55,.09,'paper'); at(28.92,8.35,Math.PI/2,()=>{}); cb(30.0,8.02,0,.95,.92,.05); cb(30.3,8.10,.05,.85,.80,.05); cb(30.15,8.19,-.04,.7,.62,.04); solid(30.1,8.1,1,.4,0,1); at(28.86,8.35,Math.PI/2,()=>{ quad('red',[-.2,.06,.02],[.02,.06,.02],[.02,.3,-.05],[-.2,.3,-.05],[0,.15,.99],9); quad('black',[.1,.08,.02],[.36,.08,.02],[.36,.28,-.04],[.1,.28,-.04],[0,.15,.99],9) });
    for(const [x,r] of [[28.95,.055],[29.25,.055],[29.5,.05]]) { pipe([x,0,6.15],[x,H,6.15],r,'black',14); for(const y of [.35,1.6]) pipe([x,y,6.15],[x,y+.08,6.15],r+.014,'black',14) } bar([29.25,.9,6.15],[29.45,.6,6.2],.09,'black') }
  // air-handling room and electrical riser
  { const w9={nc:1,s:.8}; for(const [x,z,r,m] of [[41.95,2.18,.19,'galv'],[41.5,2.12,.19,'galv'],[41.1,1.95,.07,'pvc'],[40.88,1.95,.07,'pvc'],[40.66,1.95,.07,'pvc']]) { pipe([x,0,z],[x,3.55,z],r,m,18); if(r>.1) for(let i=0;i<7;i++) pipe([x,.3+i*.48,z],[x,.315+i*.48,z],r+.006,m,18); solid(x,z,r*2,r*2,0,2) }
    pipe([37.06,.35,5.1],[37.06,H,5.1],.03,'black',10); box(37.006,1.2,4.3,.012,.09,.15,'white',w9); 
    const tray=(...p)=>box(...p,'orange',{nc:1,s:.5}), cab=(x,y,z,w,h,d,s,lit)=>{ box(x,y,z,w,h,d,'panelG',{s:.3}); const f=z+s*(d/2+.001); box(x+.02,y,f,.005,h,.003,'grille',w9); for(const u of [-.25,.27]) { box(x+u*w,y+h*.5,f+s*.008,.03,.09,.016,'black',w9) } if(lit){ for(const [u,m] of [[-.38,'red'],[-.31,'shelfY'],[-.24,'shelfB']]) at(x+u*w,f,s>0?0:Math.PI,()=>pipe([0,y+h*.88,0],[0,y+h*.88,.03],.022,m,10)); for(let j=0;j<2;j++) box(x-.31*w+j*.14,y+h*.68,f+s*.004,.1,.1,.008,'screenOff',w9); for(let j=0;j<3;j++) box(x+.12*w+j*.15,y+h*.7,f+s*.008,.05,.05,.02,'black',w9) } };
    cab(38.55,.95,.31,1.25,1.15,.34,1,1); cab(38.05,1.05,1.50,.62,1.0,.26,-1); cab(38.58,1.1,1.51,.42,.82,.24,-1); tray(38.6,.72,.16,1.7,.22,.03); tray(38.2,.8,1.61,1.4,.22,.03); for(const z of [.28,1.5]) { tray(37.03,0,z,.04,H,.1); G=1; tray(37.03,H,z,.04,.88,.1); G=0 } tray(37.03,2.05,.9,.04,.1,1.3); tray(37.03,.78,.9,.04,.12,1.3); for(const z of [.66,1.08]) for(const y of [1.0,1.55]) { box(37.08,y,z,.16,.27,.27,'panelG',{s:.4}); box(37.162,y+.11,z,.012,.05,.03,'black',w9); for(const d of [-.06,0,.06]) pipe([37.05,y-.22,z+d],[37.05,y,z+d],.012,'red',6) }
    for(let i=0;i<4;i++) { pipe([37.08,.0,.2+i*.028],[37.08,3.5,.2+i*.028],.013,'black',6); pipe([37.1,.82-i*.018,.18],[39.1,.72-i*.02,.19],.013,i%2?'black':'white',6); pipe([37.1,.90-i*.018,1.58],[38.9,.88-i*.02,1.58],.012,'black',6) } bar([42.1,0,1.35],[42.2,1.5,1.5],.13,'orange'); bar([42.0,0,1.2],[42.24,1.42,1.38],.07,'orange'); box(38.9,0,.25,3.6,.12,.08,'wall',{nc:1,k:'b'}) }
  // staircase 2 (grey fire stair) and the red louvred terrace behind it
  cwall(26.81,27.73,33.94,27.73,'wall',[{a:26.98,b:27.94,m:'creamD',fr:'creamD',hg:0,sd:1,o:1.5,lever:1,sg:[['keep',1.02,.46,.52,.13,-1],['keep',1.02,.46,.52,.13,1]]}],{}); cwall(26.81,27.73,26.81,31.02,'wall',[],{sk:'f',e:[1,0]}); cwall(26.81,31.02,26.81,33.86,{f:'wall',r:'redW'},[],{sk:'f',e:[0,0]});
  cwall(26.81,31.02,33.94,31.02,{f:'redW',r:'wall'},[{a:26.98,b:27.86,m:'brownD',fr:'brownD',hg:0,sd:1,o:1.62,sg:[['keep',1.02,.42,.52,.13,-1],['keep',1.02,.42,.52,.13,1]]},{a:28.75,b:29.2,h:2.25,open:1,fr:'frame'}]); at(28.975,31.02,0,()=>{ pane(.34,.03,2.16); solid(0,0,.45,.12,0,2.2); box(0,.02,0,.34,.05,.06,'frame',{nc:1}) });
  cwall(33.94,26.97,33.94,31.02,'wall',[],{sk:'r',e:[1,0]}); cwall(33.94,31.02,33.94,33.86,{f:'redW',r:'wall'},[],{sk:'r',e:[0,0]}); cwall(32.65,26.97,33.94,26.97,'wall',[{a:32.85,b:33.75,m:'creamD',fr:'creamD',hg:1,sd:-1,in:-.03,sg:[['fire',1.55,.42,.34,.12,1]]}],{}); wall(32.65,26.97,32.65,27.73); hose(33.3,27.48,Math.PI);
  { const n=11,x0=29.35; for(let i=0;i<n;i++){ box(x0+.26*(i+.5),0,28.53,.26,.1775*(i+1),1.4,'stair',{s:.6,k:'b'}); G=i>3?1:0; box(x0+.26*(n-i-.5),1.95+.1775*i,30.23,.28,.1775,1.36,'stair',{nc:1,s:.6}); G=0 } box(33.05,1.8,29.37,1.66,.15,3.16,'stair',{nc:1,s:.5}); solid(30.8,30.2,2.9,1.5,0,1);
    const R=(z,xa,ya,xb,yb)=>{ pipe([xa,ya+.95,z],[xb,yb+.95,z],.024,'rail'); for(let i=0;i<=3;i++){ const f=i/3,x=xa+(xb-xa)*f,y=ya+(yb-ya)*f; bar([x,y,z],[x,y+.95,z],.03,'rail') } for(const k of [.3,.52,.74]) pipe([xa,ya+k,z],[xb,yb+k,z],.008,'rail',6) }; R(29.3,29.35,.1,32.15,1.95); G=1; R(29.5,31.2,2.68,29.35,3.8); G=0; down(29.35,29.28,0,1,1.68,1.49,4.53) }
  at(0,27.672,Math.PI,()=>{ sign('evac',1.42,.002,.36,.25,-28.62); box(-28.24,1.50,.02,.13,.10,.03,'green2',{nc:1,s:9}); box(-28.13,1.51,.012,.09,.08,.012,'white',{nc:1,s:9}) }); at(0,27.79,0,()=>{ box(28.2,1.38,.02,.08,.16,.03,'black',{nc:1,s:9}); quad('ledB',[28.175,1.46,.036],[28.225,1.46,.036],[28.225,1.51,.036],[28.175,1.51,.036],[0,0,1],9) });

  // ---------------------------------------------------------------- partitions, traced from the videos
  const X0=14.8;                                         // face of the curved panel wall towards reception
  const ZD=15.6, XE=16.9;                                // server room door wall, and the thick wall on its east side
  wall(X0,11.73,X0,ZD); wall(X0,ZD,15.39,ZD); wall(16.34,ZD,XE+.1,ZD,'wall',{ext:0}); head(15.39,ZD,16.34,ZD); box((XE+17.182)/2,0,14.24,17.182-XE,H,4.9,'wall',{s:.3,k:'t'}); { const g=G; G=2; quad('skirt',[XE,H,11.79],[17.19,H,11.79],[17.19,H,16.69],[XE,H,16.69],[0,1,0],9); G=g } box(XE-.006,0,16.17,.012,.08,1.04,'trim',{nc:1});
  wall(X0,9.28,X0,11.80,'wall',{ext:0});                 // end wall of the main office: runs back behind the storage to the corner by the last window
  { const g=G; G=2; quad('skirt',[X0,H,9.15],[15.08,H,8.99],[15.08,H,11.73],[X0,H,11.73],[0,1,0],9); G=g }
  gdoor(16.34,ZD,15.39,ZD,1.5); for(const x of [15.41,16.32]) box(x,0,ZD,.05,2.4,.14,'frame',{nc:1}); box(15.865,2.35,ZD,.95,.05,.14,'frame',{nc:1}); box(15.20,1.28,ZD+.08,.085,.17,.035,'black',{nc:1}); at(15.20,ZD+.06,0,()=>quad('ledB',[-.028,1.37,.039],[.028,1.37,.039],[.028,1.425,.039],[-.028,1.425,.039],[0,0,1],9)); box(15.08,1.33,ZD+.065,.09,.09,.012,'chrome',{nc:1,s:9});
  glazed(X0,ZD+.06,X0,15.82,1); gdoor(X0,16.76,X0,15.82,1.45); glazed(X0,16.76,X0,19.3,2); head(X0,ZD+.06,X0,19.3); for(let i=1;i<7;i++) box(X0,.06,16.76+i*.363,.09,GH-.1,.05,'frame',{nc:1,s:1});
  { const XC=X0-.08, ZC=27.52, P=[]; for(let i=0;i<=8;i++) P.push([XC,19.35+i*.95-(i===8?.03:0)]); const R=.6; P.length=8; for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;P.push([XC-R+R*Math.cos(a),ZC-R+R*Math.sin(a)])} for(let i=1;i<=4;i++) P.push([XC-R-i*1.03,ZC]);
    const TH=.16,hh=2.2; const N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)];const d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d);return[-d[1]/l,d[0]/l]});
    at(P[0][0],P[0][1],0,()=>box(0,0,0,TH+.07,H-.01,.07,'fin',{nc:1,s:.5,k:'t'}));
    for(let i=0;i<P.length-1;i++){ const a=P[i],b=P[i+1],na=N[i],nb=N[i+1]; const o=(p,n,s)=>[p[0]+n[0]*TH/2*s,p[1]+n[1]*TH/2*s]; const e=[b[0]-a[0],b[1]-a[1]],L=Math.hypot(...e),fn=[-e[1]/L,e[0]/L];
      for(const s of [1,-1]){ const A=o(a,na,s),B=o(b,nb,s); quad('panel',[A[0],0,A[1]],[B[0],0,B[1]],[B[0],hh,B[1]],[A[0],hh,A[1]],[fn[0]*s,0,fn[1]*s],.3,[[na[0]*s,0,na[1]*s],[nb[0]*s,0,nb[1]*s],[nb[0]*s,0,nb[1]*s],[na[0]*s,0,na[1]*s]]);
        const A2=o(a,na,s*1.08),B2=o(b,nb,s*1.08); quad('fin',[A2[0],0,A2[1]],[B2[0],0,B2[1]],[B2[0],.09,B2[1]],[A2[0],.09,A2[1]],[fn[0]*s,0,fn[1]*s],.6) }
      const A=o(a,na,1),B=o(b,nb,1),C=o(b,nb,-1),E=o(a,na,-1); quad('panel',[A[0],hh,A[1]],[B[0],hh,B[1]],[C[0],hh,C[1]],[E[0],hh,E[1]],[0,1,0],.4);
      along(a[0],a[1],b[0],b[1],l=>{ pane(l,hh,H-hh); solid(0,0,l,TH,0,3) });
      if(L>.5||i===7||i===11||i===15) at(b[0],b[1],Math.atan2(-e[1],e[0]),()=>box(0,0,0,.07,H-.01,TH+.07,'fin',{nc:1,s:.5,k:'t'})) } }
  // hose-reel cupboard round column B4, and the glass alcove of desk office 1 beside it
  wall(6.75,13.85,6.75,17.55); cwall(6.75,17.55,8.85,17.55,'wall',[{a:7.0,b:7.9,m:'creamD',fr:'creamD',hg:0,sd:1,in:.03,kn:1,sg:[['fire',1.55,.42,.34,.12,1]]}],{}); hose(7.42,17.0,0); wall(8.85,16.6,8.85,17.55); wall(6.75,16.6,8.85,16.6); wall(6.75,17.55,6.75,18.8); box(6.6,0,18.2,.2,H,1.2,'wall',{k:'t',s:.3}); box(8.3,1.95,17.63,.14,.14,.05,'red',{nc:1});
  gdoor(6.6,18.8,5.7,18.8,1.5); head(5.65,18.8,6.75,18.8); glazed(5.65,18.8,5.65,20.75,2); wall(5.65,20.75,5.65,21.7); head(5.65,18.8,5.65,20.75); box(5.65,0,18.8,.08,GH,.08,'frame',{nc:1});
  wall(0,21.44,5.65,21.44);
  gdoor(5.65,21.7,5.65,22.55,1.45); glazed(5.65,22.55,5.65,24.4,2); head(5.65,21.7,5.65,24.4); wall(5.65,24.4,5.65,25.5); wall(0,25.55,8.4,25.55,{f:'wall',r:'wall',x:'wall'});
  wall(8.35,25.55,8.35,27.45);                           // whiteboard wall, runs south from column B3
  wall(5.4,25.55,5.4,29.45,{f:'taupe',r:'wall',x:'wall'});
  gdoor(5.5,29.45,6.38,29.45,-1.5); gdoor(7.26,29.45,6.38,29.45,1.5); head(5.4,29.45,7.26,29.45); wall(7.26,29.45,8.35,29.45,{f:'taupe',r:'wall',x:'wall'});
  wall(8.35,29.45,8.35,34,{f:'taupe',r:'wall',x:'wall'});
  // private offices sit 1.7 m behind the meeting-room glass
  head(8.35,29.45,17.3,29.45); glazed(8.4,29.45,11.25,29.45,3); gdoor(12.1,29.45,11.25,29.45,1.45); wall(12.1,29.45,13.2,29.45,'wall'); wall(12.7,29.45,12.7,34); gdoor(13.2,29.45,14.0,29.45,-1.45); glazed(14.0,29.45,15.7,29.45,2); wall(15.7,29.45,17.3,29.45);
  // meeting room, flush with staircase 2
  wall(17.45,27.75,17.45,34,'wall',{t:.3}); head(17.6,27.75,26.81,27.75); glazed(17.6,27.75,23.4,27.75,6); gdoor(23.4,27.75,24.25,27.75,-1.4); gdoor(25.1,27.75,24.25,27.75,1.4); glazed(25.1,27.75,26.4,27.75,1); wall(26.4,27.75,26.81,27.75);
  // reception feature wall (wraps column C3) and niche wall (wraps column D3)
  box(19.8,0,25.255,6.4,2.5,.35,{x:'panel',r:'fluteW'},{s:.25,nc:1}); for(const e of [-1,1]) box(19.8+e*3.03,0,25.645,.34,2.5,.43,'panel',{nc:1,s:.3}); solid(19.8,25.47,6.4,.78,0,2.5); at(19.8,25.881,0,()=>cabs(-2.86,2.86,.45,12,[[.09,1.125,2],[1.125,2.5,3]])); box(19.8,0,25.47,6.42,.09,.8,'skirt',{nc:1}); for(const e of [-1,1]) { box(19.8+e*3.206,.09,25.47,.012,2.41,.78,'flute',{nc:1}); box(19.8+e*3.03,.09,25.866,.34,2.41,.012,'flute',{nc:1}); box(19.8+e*3.21,1.12,25.47,.012,.014,.8,'inlay',{nc:1}); box(19.8+e*3.03,1.12,25.874,.35,.014,.012,'inlay',{nc:1}); for(const z of [25.085,25.868]) box(19.8+e*3.208,.09,z,.02,2.41,.014,'inlay',{nc:1}) } for(let i=0;i<3;i++){ box(22.83,1.30+i*.155,25.88,.13,.13,.016,'black',{nc:1,s:9}); box(22.83,1.335+i*.155,25.8885,.07,.055,.002,'screenOff',{nc:1,s:9}) } box(19.8,2.5,25.47,6.1,.03,.4,'coveGold',{nc:1,s:1});
  { const x=25.5,d=.8; for(const e of [-1,1]) at(x+e*.4,0,e*Math.PI/2,()=>{ for(const [z,w,n] of [[25.22,1.36,3],[23.47,.90,2]]) cabs(-e*z-w/2,-e*z+w/2,.399,n,[[.08,1.125,2],[1.125,H-.004,3]]) }); solid(x,25.22,d,1.36,0,2); solid(x,23.47,d,.90,0,2); box(x,0,24.23,d,.12,.62,'lam'); box(x,2.36,24.23,d,H-2.36,.62,'lam',{k:'t'}); solid(x,24.23,d,.62,0,2.4);
    for(const e of [-1,1]) box(x,.12,24.23+e*.297,d-.01,2.24,.022,'twV',{nc:1}); for(const y of [.12,.42,.98,1.12,1.52,1.94,2.335]) box(x,y,24.23,d-.02,.025,.58,'twX',{nc:1}); box(x,1.005,24.23,d-.03,.115,.58,'twV',{nc:1}); for(const [y,h,z] of [[.145,.275,.02],[.445,.535,-.02],[1.145,.375,-.06],[1.545,.395,.05],[1.965,.37,-.03]]) box(x,y,24.23+z,d-.04,h,.02,'twV',{nc:1});
    box(x,0,24.48,d+.02,.08,2.87,'skirt',{nc:1}); }
  wall(23.21,14.77,23.21,15.3); wall(23.21,15.3,27.92,15.3); wall(27.92,14.77,27.92,25.8); wall(27.92,25.8,28.12,25.8); wall(28.97,25.8,34.3,25.8); wall(28.12,25.8,28.97,25.8,'wall',{y:2.15,ext:0}); wall(34.3,14.87,34.3,25.8);
  at(28.14,25.875,-1.62,()=>part('door',0,0,1.62,()=>{ box(.41,.01,0,.82,2.13,.04,'lam',{}); box(.74,.86,-.03,.03,.30,.02,'black',{nc:1}); for(const y of [.25,.8,1.35,1.9]) box(.02,y,.0,.05,.06,.06,'grille',{nc:1}) },{mo:1,e:[.82,0]}));
  // side wing: three side offices, two end offices, pantry front
  { const x=38.65; wall(33.94,14.87,36.75,14.87); wall(38.35,14.87,42.5,14.87); head(36.75,14.87,38.35,14.87); gdoor(36.75,14.87,37.55,14.87,-1.5); gdoor(38.35,14.87,37.55,14.87,1.5); head(x,14.87,x,26.0);
    for(const [a,b,c] of [[15.1,17.4,18.3],[18.8,21.13,22.0],[22.47,24.77,25.65]]) { glazed(x,a,x,b,3); gdoor(x,c,x,b,1.4) }
    wall(x,14.87,x,15.1); wall(x,18.3,x,18.8); wall(x,22.0,x,22.47); wall(x,25.65,x,26.0); for(const z of [18.55,22.23,26.0]) wall(x,z,42.5,z);
    const z=31.1; head(33.94,z,42.5,z); wall(33.94,z,34.6,z); glazed(34.6,z,36.45,z,3); gdoor(37.3,z,36.45,z,1.4); wall(37.3,z,38.1,z); gdoor(38.1,z,38.95,z,-1.4); glazed(38.95,z,40.8,z,3); wall(40.8,z,42.5,z); wall(37.7,z,37.7,34) }

  // ---------------------------------------------------------------- furniture
  const chair=(x,z,a,o={})=>at(x,z,a+(o.j??(rnd()-.5)*.35),()=>{ const pad=o.m||'seat', fr='chair'; solid(0,0,.5,.5,0,1); sit(0,.50,.0);
    soft(0,.425,.02,.5,.085,.49,.04,pad,{puff:.012}); box(0,.395,-.01,.24,.03,.28,fr,{nc:1,s:9});
    const top=o.hi?.56:o.m?.5:.46, wv=v=>.226-.05*Math.max(0,v-.72)*3.5-.03*Math.max(0,.2-v)*5, zb=(u,v)=>-.225-.085*v+.035*Math.sin(v*3.1)+.055*(2*u-1)**2, pb=(u,v)=>[(2*u-1)*wv(v),.54+v*top,zb(u,v)];
    if(o.m){ loft(pad,4,5,pb,1); loft(pad,4,5,(u,v)=>{const p=pb(u,v);return [p[0]*1.03,p[1],p[2]-.032]},-1); }
    else { loft('mesh',4,6,pb,1); loft(fr,2,3,(u,v)=>{const p=pb(.22+u*.56,.12+v*.26);return [p[0],p[1],p[2]-.02]},-1) }
    const rim=[]; for(let i=0;i<=5;i++) rim.push(pb(0,i/5)); for(let i=1;i<=3;i++) rim.push(pb(i/3,1)); for(let i=4;i>=0;i--) rim.push(pb(1,i/5)); rim.push(pb(.5,0)); for(let i=0;i<rim.length;i++){ const p=rim[i],q=rim[(i+1)%rim.length],k=o.m?-.016:0; bar([p[0],p[1],p[2]+k],[q[0],q[1],q[2]+k],o.m?.034:.026,o.m?pad:fr) }
    if(o.hi){ loft(pad,3,2,(u,v)=>[(2*u-1)*.15,1.17+v*.15,-.30-.02*v+.05*(2*u-1)**2],1); loft(fr,3,2,(u,v)=>[(2*u-1)*.15,1.17+v*.15,-.325-.02*v+.05*(2*u-1)**2],-1); bar([0,1.05,-.33],[0,1.2,-.33],.03,fr) }
    bar([0,.41,-.12],[0,.52,-.27],.055,fr); bar([0,.52,-.27],[0,.78,-.255],.045,fr);
    for(const s of [-1,1]){ soft(s*.29,.655,.03,.075,.028,.25,.013,fr); bar([s*.29,.66,.0],[s*.285,.5,-.03],.034,fr); bar([s*.285,.5,-.03],[s*.2,.42,-.03],.034,fr) }
    cyl(0,.28,0,.026,.12,fr,{n:10,nc:1}); cyl(0,.1,0,.034,.19,o.c||fr,{n:10,nc:1}); const c=o.c||fr;
    for(let i=0;i<5;i++){ const q=i*1.2566+.3,sx=Math.sin(q),sz=Math.cos(q); bar([sx*.02,.125,sz*.02],[sx*.17,.105,sz*.17],.042,c); bar([sx*.16,.106,sz*.16],[sx*.31,.075,sz*.31],.03,c); at(sx*.31,sz*.31,q+.8,()=>{ for(const e of [-.016,.016]) { const K=8; for(let k=0;k<K;k++){ const t0=k/K*6.2832,t1=(k+1)/K*6.2832,P=(t,x)=>[x,.028+.028*Math.sin(t),.028*Math.cos(t)],N=t=>[0,Math.sin(t),Math.cos(t)]; quad('black',P(t0,e-.009),P(t1,e-.009),P(t1,e+.009),P(t0,e+.009),N((t0+t1)/2),9,[N(t0),N(t1),N(t1),N(t0)]) } } }) } });
  const mchair=(x,z,a)=>chair(x,z,a,{c:'chrome',m:'mchair'});
  const pc=(x,z,a,y=.74,bare)=>{ at(x,z,a,()=>{ if(rnd()<.8||bare){ rbox(0,y,-.03,.24,.01,.19,.03,'monitor',{nc:1}); bar([0,y+.01,-.055],[0,y+.27,-.04],.036,'monitor'); const Y=y+.13; box(0,Y,0,.615,.365,.016,'monitor',{nc:1,s:.4}); soft(0,Y+.05,-.022,.42,.25,.035,.014,'monitor'); quad('scrn',[-.3,Y+.018,.0088],[.3,Y+.018,.0088],[.3,Y+.357,.0088],[-.3,Y+.357,.0088],[0,0,1],9); box(0,y,.27,.44,.014,.135,'chair',{nc:1,s:9}); quad('keys',[-.213,y+.0146,.332],[.213,y+.0146,.332],[.213,y+.0146,.208],[-.213,y+.0146,.208],[0,1,0],9); soft(.32,y,.28,.062,.034,.108,.016,'chair') }
      else { box(0,y,.2,.34,.013,.235,'liftDoor',{nc:1,s:9}); quad('keys',[-.145,y+.0136,.205],[.145,y+.0136,.205],[.145,y+.0136,.1],[-.145,y+.0136,.1],[0,1,0],9); const t=.32; quad('scrn',[-.165,y+.02,.082],[.165,y+.02,.082],[.165,y+.225,.082-t*.2],[-.165,y+.225,.082-t*.2],[0,.25,.97],9); quad('liftDoor',[-.17,y+.013,.078],[.17,y+.013,.078],[.17,y+.23,.078-t*.21],[-.17,y+.23,.078-t*.21],[0,-.25,-.97],9); soft(.27,y,.22,.062,.034,.108,.016,'chair') } }); if(!bare) clutter(x,z,a,y) };
  const kf=(x,z,w,d,m,y=.74)=>{ // thin table with chrome splayed legs
    box(x,y-.03,z,w,.03,d,m,{s:.3}); for(const i of [-1,1]) for(const j of [-1,1]) bar([x+i*(w/2-.22),y-.03,z+j*(d/2-.18)],[x+i*(w/2-.08),0,z+j*(d/2-.06)],.045,'chrome'); solid(x,z,w-.1,d-.1,0,.7) };
  // executive desk: walnut top, splayed chrome legs, modesty panel on one long side
  const xdesk=(x,z,w,d,sd,y=.74)=>{ kf(x,z,w,d,w>d?'walnutX':'walnutZ',y); if(w>d){ box(x,.30,z+sd*(d/2-.10),w-.42,.41,.02,'walnutX',{nc:1}); box(x+.0,y,z-sd*(d/2-.16),.34,.002,.025,'black',{nc:1,s:9}) } else { box(x+sd*(w/2-.10),.30,z,.02,.41,d-.42,'walnutZ',{nc:1}); box(x-sd*(w/2-.16),y,z,.025,.002,.34,'black',{nc:1,s:9}) } };
  // tubular-steel club sofa, n seats
  const club=(x,z,a,n)=>at(x,z,a,()=>{ const w=n*.62+.42,d=.78; solid(0,0,w,d,0,.6); for(let i=0;i<n;i++) sit((i-(n-1)/2)*.62,.45,.06); soft(0,.17,.03,w-.34,.16,d-.12,.03,'leather'); for(let i=0;i<n;i++) soft((i-(n-1)/2)*.62,.32,.07,.605,.14,d-.22,.045,'leather',{puff:.015}); soft(0,.30,-d/2+.11,w-.32,.36,.15,.06,'leather',{puff:.01}); for(const s of [-1,1]) soft(s*(w/2-.10),.17,.0,.14,.42,d-.08,.055,'leather',{puff:.008});
    const X=w/2-.012,Z=d/2; for(const s of [-1,1]){ for(const q of [-1,1]) pipe([s*X,0,q*Z],[s*X,.52,q*Z],.013,'chrome',8); for(const y of [.14,.52]) pipe([s*X,y,-Z],[s*X,y,Z],.011,'chrome',8) } for(const y of [.14,.38]) pipe([-X,y,-Z],[X,y,-Z],.011,'chrome',8); pipe([-X,.14,Z],[X,.14,Z],.011,'chrome',8) });
  // L-shaped workstation with a rounded inner corner; t along the screen, s = side of the return
  const lst=(t,s)=>{ box(t,.71,.85,1.4,.03,.65,'deskTop',{s:.3}); box(t+s*.4,.71,1.475,.6,.03,.6,'deskTop',{s:.3}); const C=[t+s*.1,1.175],A=k=>{ const q=k/6*Math.PI/2; return [C[0]-s*.34+s*.34*Math.sin(q),C[1]+.34-.34*Math.cos(q)] }; for(let k=0;k<6;k++) quad('deskTop',[C[0],.74,C[1]],[...[A(k)]].flatMap(p=>[p[0],.74,p[1]]),[...[A(k+1)]].flatMap(p=>[p[0],.74,p[1]]),[C[0],.74,C[1]],[0,1,0],9);
    rbox(t,.72,.515,1.36,.42,.028,.012,'screen',{nc:1}); rbox(t+s*.695,.72,1.12,.028,.42,1.2,.012,'screen',{nc:1}); solid(t,.85,1.4,.7,0,1.1); solid(t+s*.4,1.45,.6,.65,0,1.1); for(const [x,za,zb] of [[t-s*.67,.56,1.15]]){ for(const z of [za,zb]) box(x,0,z,.05,.71,.05,'frame',{nc:1,s:1}); box(x,0,(za+zb)/2,.05,.04,zb-za,'frame',{nc:1,s:1}) } for(const x of [t+s*.13,t+s*.66]) box(x,0,1.74,.05,.71,.05,'frame',{nc:1,s:1}); box(t+s*.4,0,1.74,.55,.04,.05,'frame',{nc:1,s:1}); box(t-s*.12,.742,.62,.26,.006,.09,'worktop',{nc:1}); chair(t-s*.25,1.62,Math.PI-s*.5,{j:0}); if(rnd()<.8) pc(t-s*.12,.80,0) };
  function bench(cx,cz,a,mods,seatsA,seatsB,mw=1.32){ at(cx,cz,a,()=>{ const L=mods*mw; for(const s of [-1,1]) box(0,.71,s*.325,L,.03,.62,'deskTop',{s:.3}); box(0,.8,0,L,.36,.03,'screen',{s:.35}); for(let i=0;i<mods;i++) for(const e of [-.35,.35]) box(-L/2+mw*(i+.5+e),.70,0,.04,.14,.05,'galv',{nc:1,s:9});
      for(let i=0;i<=mods;i++){ const x=-L/2+.03+(L-.06)*i/mods; box(x,0,0,.05,.04,1.2,'frame',{nc:1,s:1}); box(x,.67,0,.05,.04,1.2,'frame',{nc:1,s:1}); for(const s of [-1,1]) box(x,.04,s*.58,.05,.63,.04,'frame',{nc:1,s:1}) }
      solid(0,0,L,1.25,.1,.7);
      for(let i=0;i<mods;i++){ const x=-L/2+mw*(i+.5); for(const s of [-1,1]){ box(x,.742,s*.1,.3,.006,.1,'worktop',{nc:1}); box(x,.60,s*.1,.5,.112,.12,'black',{nc:1,s:9}) } }
      seatsA.forEach(i=>{ chair(-L/2+mw*(i+.5),-.86,0); if(rnd()<.8) pc(-L/2+mw*(i+.5),-.2,Math.PI) }); seatsB.forEach(i=>{ chair(-L/2+mw*(i+.5),.86,Math.PI); if(rnd()<.8) pc(-L/2+mw*(i+.5),.2,0) }) }) }
  // benches: positions from the floor projection of the walkthrough
  bench(9.65,21.07,Math.PI/2,3,[0,1,2],[0,1,2],1.41); bench(13.0,20.28,Math.PI/2,4,[0,1,2,3],[1,2],1.46); bench(12.35,25.45,0,3,[0,2],[0,1,2],1.36);
  // back-to-back pair just inside the entry door, and L-shaped stations along the angled facade
  at(12.55,16.55,Math.PI,()=>{ lst(.7,-1); lst(-.7,1) });
  at(0,17.72,Math.atan2(8.73,15.08),()=>{ lst(8.4,1); lst(10.35,1); lst(11.75,-1); lst(13.25,1); lst(14.65,-1) });
  // full-height white storage along the server-room wall
  at(14.20,13.71,-Math.PI/2,()=>{ const w=3.62; cabs(-w/2,w/2,.54,7,[[.09,1.28,2],[1.28,H-.004,3]]); box(0,0,-.29,w-.01,.09,.50,'white',{nc:1}); solid(0,-.27,w,.54,0,2) });
  // server room, laid out from the photo taken in its doorway (camera at x 15.75, z 15.56)
  { const k9={nc:1,s:9}, WX=14.86, RX=15.62, RF=12.86;
    // rack against the far wall
    box(RX,.06,RF-.44,.60,1.98,.86,'black',{s:.5}); for(const u of [-.26,.26]) for(const v of [-.38,.38]) cyl(RX+u,0,RF-.44+v,.022,.06,'chrome',{n:8,nc:1}); box(RX,.14,RF-.008,.48,1.82,.006,'glassDark',{nc:1}); for(const e of [-1,1]) box(RX+e*.27,.06,RF-.006,.06,1.98,.02,'monitor',{nc:1}); quad('scrn',[RX-.21,1.68,RF],[RX+.21,1.68,RF],[RX+.21,1.90,RF],[RX-.21,1.90,RF],[0,0,1],9);
    for(const y of [.90,.98,1.06,1.14,1.34,1.52]){ box(RX,y,RF,.44,.044,.004,'chair',k9); for(let i=0;i<8;i++) box(RX-.19+i*.05,y+.012,RF+.003,.012,.010,.002,(i*7+y*100|0)%4?'green':'ledB',k9) } box(RX-.05,.42,RF,.10,.05,.004,'white',k9); for(const u of [-.10,-.05,.05,.10]) bar([RX+u,2.04,12.5],[RX+u*1.2,2.14,12.5],.014,'black');
    // white pipe and the small step in the wall behind the chair
    box(WX+.075,0,12.10,.15,H,.62,'wall',{s:.3}); pipe([WX+.05,0,12.47],[WX+.05,H,12.47],.035,'white',10);
    // three wall boxes stepping away from the door, orange trunking above and below
    for(const [z,y,w,h,d] of [[14.88,1.72,.46,.36,.22],[14.42,1.43,.42,.62,.20],[13.98,1.46,.36,.60,.09]]){ box(WX+d/2,y,z,d,h,w,'panelG',{s:.3}); for(const q of [.05,h-.09]) for(const e of [-1,1]) box(WX+.006+d,y+q,z+e*(w/2-.04),.012,.045,.035,'black',k9) }
    for(const [z,a,b,w] of [[14.90,2.08,H,.12],[14.42,2.05,H,.11],[14.02,2.06,H,.09],[14.50,0,1.43,.12]]) box(WX+.045,a,z,.09,b-a,w,'orange',{nc:1,s:.4});
    // low white cabinets along the right-hand wall, door to rack
    const CX=XE-.29,CF=XE-.58,z0=13.62,z1=15.46; at(CF,(z0+z1)/2,-Math.PI/2,()=>{ cabs(-(z1-z0)/2,(z1-z0)/2,.575,4,[[.05,.78,1]],{lk:1}); box(0,0,-.30,z1-z0-.02,.05,.54,'white',{nc:1}); solid(0,-.29,z1-z0,.58,0,1) }); box(CX-.005,.78,(z0+z1)/2,.59,.03,z1-z0+.02,'white',{nc:1});  box(XE-.24,0,13.36,.40,.46,.42,'black',{nc:1});
    // machines: two black towers with a screen and router on top, one tower with red lights and a keyboard, switch and boxes, small screen
    box(XE-.22,.81,15.10,.40,.45,.62,'black',{nc:1}); box(XE-.22,.81,14.46,.40,.46,.60,'monitor',{nc:1}); box(XE-.421,1.02,15.02,.004,.09,.12,'white',k9); box(XE-.421,1.10,14.86,.004,.010,.010,'green',k9); at(XE-.22,14.42,-Math.PI/2-.35,()=>{ box(0,1.27,0,.22,.012,.17,'monitor',k9); box(0,1.275,-.03,.04,.14,.03,'monitor',k9); box(0,1.36,0,.46,.28,.02,'monitor',{nc:1}); quad('scrn',[-.215,1.375,.0112],[.215,1.375,.0112],[.215,1.625,.0112],[-.215,1.625,.0112],[0,0,1],9) }); box(XE-.22,1.26,15.05,.20,.03,.28,'black',{nc:1}); for(const q of [-.09,.09]) bar([XE-.16,1.28,15.05+q],[XE-.10,1.52,15.05+q*1.4],.016,'black');
    box(XE-.50,.81,14.68,.15,.24,.48,'black',{nc:1}); box(XE-.50,.86,14.923,.05,.012,.004,'red',k9); box(XE-.47,.89,14.923,.012,.012,.004,'red',k9); box(XE-.50,1.05,14.68,.14,.022,.40,'chair',{nc:1}); rbox(XE-.46,.81,15.22,.10,.03,.10,.04,'black',{nc:1});
    box(XE-.42,.81,14.14,.24,.14,.24,'card',{nc:1}); box(XE-.40,.95,14.12,.24,.10,.22,'red',{nc:1}); box(XE-.40,1.05,14.08,.24,.045,.34,'white',{nc:1}); box(XE-.40,1.095,14.06,.14,.06,.14,'card',{nc:1}); at(XE-.32,13.80,-.5,()=>{ box(0,.81,0,.20,.02,.12,'black',k9); box(0,.82,-.02,.04,.10,.02,'black',k9); box(0,.86,0,.32,.24,.02,'monitor',{nc:1}); quad('screenOff',[-.14,.88,.012],[.14,.88,.012],[.14,1.08,.012],[-.14,1.08,.012],[0,0,1],9) });
    // black shell chair and the open carton on the floor
    at(15.13,13.22,1.35,()=>{ sit(0,.46,.02); soft(0,.42,0,.42,.05,.40,.02,'black'); loft('black',5,5,(u,v)=>[(2*u-1)*(.21-.03*v),.45+v*.38,-.18-.09*v+.07*(2*u-1)**2],1); for(const a of [-1,1]) for(const b of [-1,1]) bar([a*.12,.42,b*.12],[a*.20,0,b*.20],.018,'black'); solid(0,0,.4,.4,0,.8) }); box(15.17,0,14.0,.50,.07,.72,'card',{nc:1,s:.5}); for(const e of [-1,1]) box(15.17+e*.245,.07,14.0,.01,.03,.72,'card',{nc:1}) }

  const sofa=(x,z,a,w,o={})=>at(x,z,a,()=>{ const b=o.b||'leather',c=o.c||b,d=.86,aw=.17; solid(0,0,w,d,0,.6); const y0=o.box?.05:.15;
    soft(0,y0,0,w-.02,.4-y0,d-.02,.035,b); soft(0,.24,-d/2+.1,w,.46,.19,.055,b); for(const s of [-1,1]) soft(s*(w/2-aw/2),y0,.01,aw,.62-y0,d,.05,b,{puff:.008});
    for(const s of [-1,1]) for(const j of [-1,1]) o.box?box(s*(w/2-.1),0,j*(d/2-.1),.05,.05,.05,'black',{nc:1}):bar([s*(w/2-.14),.17,j*.3],[s*(w/2-.09),0,j*.35],.028,'chrome');
    const k=Math.max(1,Math.round((w-.36)/.75)),cw=(w-2*aw-.01)/k; for(let i=0;i<k;i++){ const cx=-(w-2*aw-.01)/2+cw*(i+.5); sit(cx,.48,o.p?.20:.12); soft(cx,.36,.1,cw-.012,.13,d-.24,.045,c,{puff:.022}); at(cx,-.17,0,()=>{ soft(0,.47,0,cw-.02,.36,.17,.07,c,{puff:.03}) }); if(o.p&&i%2===0) at(cx-.1,.0,.35,()=>soft(0,.49,0,.42,.36,.13,.06,o.box?'navy':'cushion',{puff:.045})); if(o.p&&i===k-1) at(cx+.1,.0,-.4,()=>soft(0,.49,0,.38,.34,.12,.055,'mchair',{puff:.045})) } });
  sofa(26.05,18.55,0,1.75,{b:'navy',c:'cushion',box:1,p:1}); sofa(27.38,20.85,-Math.PI/2,2.35,{b:'navy',c:'cushion',box:1,p:1});
  box(25.95,.38,20.7,.72,.03,1.25,'marbT',{}); for(const i of [-1,1]) for(const j of [-1,1]) box(25.95+i*.34,0,20.7+j*.60,.03,.38,.03,'frame',{nc:1}); box(25.95,.355,20.7,.70,.025,1.23,'frame',{nc:1}); for(const i of [-1,1]) box(25.95+i*.34,.0,20.7,.03,.025,1.2,'frame',{nc:1});
  for(const [x,z,a] of [[24.72,20.05,1.45],[24.72,21.35,1.7]]) at(x,z,a,()=>{ const n={nc:1}; cyl(0,0,0,.30,.04,'black',{n:18,nc:1}); cyl(0,.03,0,.36,.36,'navy',{n:18,nc:1}); sit(0,.48,.06); soft(0,.36,.05,.56,.13,.54,.05,'cushion',{puff:.02}); const R=.4; for(let i=0;i<26;i++){ const p=Math.PI*(1-.12)+ (i/26)*Math.PI*1.24, q=Math.PI*(1-.12)+((i+1)/26)*Math.PI*1.24; const f=(r,t,y)=>[Math.cos(t)*r,y,Math.sin(t)*r], h=t=>.62+.14*Math.max(0,-Math.sin(t)); const m=(p+q)/2,nn=[Math.cos(m),0,Math.sin(m)]; const np=[Math.cos(p),0,Math.sin(p)],nq=[Math.cos(q),0,Math.sin(q)]; quad('navy',f(R,p,.05),f(R,q,.05),f(R,q,h(q)),f(R,p,h(p)),nn,.35,[np,nq,nq,np]); quad('cushion',f(R-.08,p,.3),f(R-.08,q,.3),f(R-.08,q,h(q)),f(R-.08,p,h(p)),nn.map(v=>-v),.35,[np,nq,nq,np].map(v=>v.map(c=>-c))); quad('navy',f(R,p,h(p)),f(R,q,h(q)),f(R-.08,q,h(q)),f(R-.08,p,h(p)),[0,1,0]) } solid(0,0,.75,.75,0,.7) });
  // reception desk, fluted recess to the visitor side (-z)
  { const c=19.75,w=5.4; box(c,0,23.35,w,1.12,.32,{x:'stone',r:'stone'},{s:.25}); box(c,1.12,23.38,w+.04,.05,.5,'stone',{s:.3}); for(const s of [-1,1]) { box(c+s*(w/2-.16),0,23.74,.32,1.12,1.06,'stone',{s:.3}); box(c+s*(w/2-.56),.72,24.06,.48,.03,.42,'worktop',{nc:1}); at(c+s*(w/2-.56),24.26,0,()=>drawers(-.23,.23,.40,[.03,.25,.48,.70])) };
    box(c,.0,23.185,w-1.1,.9,.02,'flute',{nc:1,s:.25}); box(c,.9,23.185,w-1.1,.03,.05,'stone',{nc:1}); for(const s of [-1,1]) box(c+s*(w/2-.55),0,23.185,.03,.93,.05,'stone',{nc:1});
    box(c,0.72,23.75,w-.64,.03,.5,'worktop',{s:.3}); for(const s of [-1,1]) box(c+s*1.7,0,23.77,.45,.7,.42,'lam',{nc:1}); pc(18.6,23.65,0); pc(20.8,23.65,0); chair(18.6,24.4,Math.PI,{j:.2}); chair(20.8,24.4,Math.PI,{j:-.25});
    const orchid=(x,z)=>{ cyl(x,1.17,z,.09,.16,'brass',{n:10,nc:1}); for(let i=0;i<5;i++){ const a=i*1.3,e=[x+Math.cos(a)*.22,1.62+.1*Math.sin(i*2),z+Math.sin(a)*.16]; bar([x,1.33,z],e,.012,'leaf'); for(let j=0;j<5;j++) { const f=[e[0]+(rnd()-.5)*.17,e[1]-.13+rnd()*.22,e[2]+(rnd()-.5)*.17],r=rnd()*3; for(let k=0;k<5;k++) leafB(f,r+k*1.2566,.35,.058,.052,'bloom',.5,2); leafB(f,r+.5,.9,.02,.02,'bk5',.2,2) }; } for(let i=0;i<7;i++) leafB([x,1.32,z],i*.9,.5,.24,.075,'leaf3',.9) };
    orchid(17.35,23.4); orchid(22.15,23.4) }
  // meeting room
  { const c=21.7,z=31.0; box(c,.7,z,6.5,.04,1.25,'meetTop',{s:.3}); for(const x of [19.0,20.8,22.6,24.4]) for(const s of [-1,1]) bar([x,.7,z+s*.25],[x+(x<c?-.1:.1),0,z+s*.55],.05,'chrome'); solid(c,z,6.4,1.1,0,.7); for(let i=0;i<4;i++) box(19.27+i*1.62,.741,z,.34,.006,.12,'chair',{nc:1});
    for(let i=0;i<8;i++){ mchair(18.86+i*.813,30.02,0); mchair(18.86+i*.813,31.98,Math.PI) }
    for(const z of [28.75,32.9]) { box(17.612,0,z,.02,H,.16,'taupe',{nc:1,k:'t'}); box(26.742,0,z,.02,H,.16,'taupe',{nc:1,k:'t'}); for(const e of [-.04,0,.04]) for(const x of [17.624,26.73]) box(x,0,z+e,.004,H,.008,'niche',{nc:1,k:'t'}) }
    G=1; for(const z of [28.75,32.9]) { box(22.2,H-.006,z,9.1,.005,.07,'coveCool',{nc:1,s:1}); for(const e of [-1,1]) box(22.2,H-.012,z+e*.045,9.12,.011,.02,'white',{nc:1,s:1}) } G=0 }
  const plantS=(x,y,z)=>{ turn(x,z,[[.045,y],[.062,y+.1],[.055,y+.1],[.05,y+.07]],'ceramic',14); for(let i=0;i<12;i++) leafB([x,y+.08,z],i*2.4,1.3-rnd()*.8,.13+rnd()*.07,.045,i%2?'leaf':'leaf2',1.1) };
  // joinery wall, left to right as seen from the room. D white doors, S open shelves, G smoked glass, N base units under a recessed panel, M shelves above a white door
  const jw=(x,z,a,segs,o={})=>at(x,z,a,()=>{ const d=.40,f=d/2,top=2.52,v=(o.b||'tw')+'V',h=(o.b||'tw')+'X',wh=o.b==='lam',V=wh?'lam':v,X=wh?'lam':h,W0=segs.reduce((q,g)=>q+g[1],0),k={nc:1}; let u=-W0/2; solid(0,0,W0,d,0,2); box(0,top,0,W0,H-top,d,wh?'lam':'trim',{nc:1,k:'t'}); box(0,0,.0,W0,.07,d-.02,V,{nc:1,s:.6});
    for(const [t,w] of segs){ const c=u+w/2; u+=w; const seam=(xx,y,hh)=>box(xx,y,f+.001,.006,hh,.002,'skirt',k);
      const shelf=(y0,y1,n)=>{ box(c,y0,-f+.012,w,y1-y0,.024,V,k); for(const e of [-1,1]) box(c+e*(w/2-.01),y0,0,.02,y1-y0,d,V,k); for(let i=0;i<=n;i++) box(c,y0+(y1-y0-.025)*i/n,-.002,w-.04,.025,d-.01,X,k); if(o.v&&w>.8) for(let i=0;i<n;i++) box(c+((i%2)?-.16:.14)*w,y0+(y1-y0)*i/n,-.002,.02,(y1-y0)/n,d-.02,V,k) };
      const cab=(n,rows,oo)=>at(0,f,0,()=>cabs(u-w,u,d-.002,n,rows,{mi:X,...oo}));
      if(t==='D') cab(Math.max(1,Math.round(w/.5)),[[.07,1.125,2],[1.125,top,3]]);
      if(t==='S') shelf(.07,top,6); if(t==='M'){ shelf(1.12,top,3); cab(Math.max(1,Math.round(w/.5)),[[.07,1.12,2]]) }
      if(t==='G') cab(1,[[.07,top,5]],{g:1});
      if(t==='N'){ cab(Math.round(w/.5),[[.07,.77,1]]); box(c,.77,.005,w,.035,d+.01,X,{nc:1}); box(c,.805,-f+.05,w,1.56,.10,o.p||V,{nc:1,s:.3}); box(c,2.36,0,w,top-2.36,d,V,k); for(const e of [-1,1]){ box(c+e*(w/2-.012),.805,0,.024,1.56,d,V,k); box(c+e*(w/2-.10),.86,-f+.103,.012,1.46,.006,'trim',k); box(c+e*(w/2-.3),.93,-f+.103,.15,.086,.008,'white',k) } } } });
  // desk office 1: club sofas under the angled windows, irregular bookcase on the cupboard wall, joinery on the south wall
  at(0,17.72,Math.atan2(8.73,15.08),()=>{ club(4.75,.95,0,2); club(3.1,.95,0,1) });
  jw(6.49,15.75,-Math.PI/2,[['S',1.55],['S',1.15]],{v:1}); jw(3.05,21.18,Math.PI,[['M',.62],['S',.42],['N',1.4],['S',.36],['D',.5],['S',.7]]);
  xdesk(2.95,19.75,2.0,.9,-1); chair(2.85,20.5,Math.PI); pc(3.2,19.8,0); phone(2.2,.74,19.75,2.8); papers(3.75,.74,19.7,.3);
  box(.42,0,20.1,.36,.06,2.3,'twV',{nc:1}); box(.42,.62,20.1,.42,.035,2.36,'worktop'); box(.42,.33,20.1,.34,.02,2.3,'twX',{nc:1}); box(.25,.06,20.1,.02,.56,2.3,'twV',{nc:1}); for(let i=0;i<=3;i++) box(.42,.06,18.96+i*.76,.35,.56,.02,'twV',{nc:1});
  // desk office 2: joinery on the south wall, one desk
  jw(3.1,25.28,Math.PI,[['D',.5],['S',.34],['N',1.35],['S',.42],['D',1.05]]); xdesk(2.95,23.75,2.0,.9,-1); chair(3.0,24.5,Math.PI); pc(2.6,23.8,0); cyl(4.45,0,23.9,.13,.28,'black',{nc:1});
  // red notice board
  box(7.05,1.02,25.472,1.45,.98,.03,'burg',{nc:1,s:.4}); box(7.05,1.80,25.455,.26,.17,.004,'paper',{nc:1,s:9});
  // corner office: carpet, taupe walls, two joinery walls and a single desk
  jw(2.85,25.83,0,[['D',1.05],['G',.42],['S',.44],['N',1.25],['S',.32],['G',.30],['S',.42]],{b:'lam',p:'fluteDk'}); jw(8.08,31.75,-Math.PI/2,[['S',.52],['N',1.85],['S',.58]],{b:'lam',p:'taupe'});
  box(2.35,.7,27.65,2.4,.06,.85,'walnutX',{s:.3}); box(1.2,0,27.65,.06,.7,.8,'walnutV'); box(2.35,.1,27.95,2.2,.6,.04,'walnutX',{nc:1}); box(3.4,0,27.3,.45,.62,1.2,'walnutZ',{s:.4}); chair(2.3,26.85,0,{hi:1,j:.1}); chair(1.75,28.6,Math.PI,{c:'chrome'}); chair(2.8,28.6,Math.PI,{c:'chrome'}); pc(2.2,27.6,Math.PI,.76);
  sofa(.75,31.6,Math.PI/2,1.1); rbox(2.3,.36,31.7,1.5,.03,.75,.34,'tableTop',{n:8,nc:1}); solid(2.3,31.7,1.3,.6,.1,.4); cyl(2.3,0,31.7,.22,.36,'frame',{n:16,nc:1}); sofa(2.1,33.2,Math.PI,2.35);
  kf(5.75,32.2,2.35,1.05,'deskTop'); for(const x of [5.15,6.35]){ chair(x,31.35,0); chair(x,33.05,Math.PI) } chair(4.25,32.2,Math.PI/2); chair(7.2,32.2,-Math.PI/2);
  // private offices: joinery with pale shelves on the far sides, one desk each
  jw(8.62,31.45,Math.PI/2,[['S',.40],['N',1.55],['S',.34],['D',.52]],{b:'pal',p:'greyW'}); xdesk(10.4,31.55,.9,2.0,1); chair(9.55,31.5,Math.PI/2); pc(10.3,31.95,-Math.PI/2);
  jw(17.08,31.45,-Math.PI/2,[['D',.52],['S',.34],['N',1.55],['S',.46]],{b:'pal',p:'greyW'}); xdesk(15.2,31.55,.9,2.0,-1); chair(16.05,31.5,-Math.PI/2); pc(15.3,31.95,Math.PI/2);
  // seating nook outside the corner office
  for(const [x,z,a] of [[6.0,26.15,.5],[7.35,26.2,-.5]]) at(x,z,a,()=>{ cyl(0,0,0,.22,.04,'brass',{n:18,nc:1}); cyl(0,.03,0,.26,.4,'cushion',{n:16}); sit(0,.43,.03); for(let i=0;i<10;i++){ const p=Math.PI*(1+i/10),q=Math.PI*(1+(i+1)/10),f=(r,t,y)=>[Math.cos(t)*r,y,Math.sin(t)*r]; const np=[Math.cos(p),0,Math.sin(p)],nq=[Math.cos(q),0,Math.sin(q)]; quad('cushion',f(.29,p,.25),f(.29,q,.25),f(.29,q,.74),f(.29,p,.74),np,.35,[np,nq,nq,np]); quad('cushion',f(.22,p,.43),f(.22,q,.43),f(.22,q,.74),f(.22,p,.74),np.map(v=>-v),.35,[np,nq,nq,np].map(v=>v.map(c=>-c))); quad('cushion',f(.29,p,.74),f(.29,q,.74),f(.22,q,.74),f(.22,p,.74),[0,1,0]) } });
  turn(6.68,26.35,[[.21,0],[.21,.02],[.06,.42],[.055,.44]],'black',24); turn(6.68,26.35,[[.056,.44],[.06,.45],[.045,.56]],'brass',20); turn(6.68,26.35,[[.045,.56],[.31,.60],[.325,.61],[.325,.63],[0,.631]],'monitor',30); solid(6.68,26.35,.5,.5,0,.7);
  // theatre room (was the store): dark panelled walls, screen wall to the north, poster walls either side
  { const {x0,z0,x1,z1,h}=THEATRE, xc=(x0+x1)/2, n={nc:1};
    const line=(ax,az,bx,bz,y=0,k=1)=>along(ax,az,bx,bz,l=>{ box(0,y,-.02,l,H-y,.04,'felt',{nc:1,k:'tr'}); if(k){ const m=Math.max(1,Math.round(l/1.22)); for(let i=1;i<m;i++) box(-l/2+l*i/m,y,.0005,.007,H-y,.003,'grille',{nc:1,k:'tbr',s:9}) } });
    line(x0,z1,x0,z0); line(x1,z0,x1,z1); line(x0,z0,x1,z0,0,0); line(x1,z1,29.0,z1); line(28.09,z1,x0,z1,0,0); line(29.0,z1,28.09,z1,2.16,0);
    for(const cz of [17,25.5]) box((33.64+x1)/2,0,cz===17?17:25.4,x1-33.64+.02,H,cz===17?.72:.6,'felt',{k:'t'});
    // lit skirting along both long walls and beside the screen
    const led=(ax,az,bx,bz)=>along(ax,az,bx,bz,l=>{ box(0,0,.02,l,.012,.04,'grille',{nc:1}); box(0,.012,.014,l,.05,.028,'led',{nc:1,k:'br',s:.4}); box(0,.062,.02,l,.008,.04,'felt',{nc:1}) });
    led(x0,z1,x0,z0); led(x1,z0,x1,16.64); led(x1,17.36,x1,25.1); led(33.64,16.64,33.64,17.36);
    // screen, 4.8 m wide
    box(xc-.12,.05,z0+.02,4.86,2.5,.03,'black',{nc:1,s:.6}); quad('cine',[xc-2.52,.08,z0+.037],[xc+2.28,.08,z0+.037],[xc+2.28,2.52,z0+.037],[xc-2.52,2.52,z0+.037],[0,0,1],9);
    // floor speakers and the media console
    for(const x of [x0+.36,x1-.3]) { rbox(x,.0,z0+.42,.34,.02,.36,.05,'black',{nc:1}); rbox(x,.03,z0+.42,.31,1.12,.30,.075,'oakT',{n:5}); rbox(x,.075,z0+.55,.24,1.03,.05,.02,'grille',{nc:1,n:3}); cyl(x,1.15,z0+.42,.05,.004,'grille',n) }
    { const x=xc-.12,z=z0+.62,w=2.15; box(x,0,z,w-.3,.05,.34,'black',n); box(x,.05,z,w,.40,.44,'oakT',{s:.3}); for(const u of [-.36,.31]) box(x+u,.075,z+.221,.006,.35,.003,'grille',n); box(x+.69,.085,z+.221,.70,.33,.004,'black',n); for(let i=0;i<17;i++) box(x+.36+i*.041,.085,z+.226,.017,.33,.012,'black',n); box(x+.69,.085,z+.234,.70,.012,.006,'grille',n) }
    // ceiling panel stops short of the walls; warm strips on its edge wash the walls
    const g=.16, a0=x0+g, a1=x1-g, b0=z0+.02, b1=z1-g; G=1; quad('feltC',[a0,h,b0],[a1,h,b0],[a1,h,b1],[a0,h,b1],[0,-1,0],.22); quad('feltC',[x0,h,z0],[a0,h,z0],[a0,h,b0],[x0,h,b0],[0,-1,0],9);
    for(const [p,q,m] of [[[a0,b1],[a0,b0],[-1,0,0]],[[a1,b0],[a1,b1],[1,0,0]],[[a1,b1],[a0,b1],[0,0,1]]]){ quad('feltC',[p[0],h,p[1]],[q[0],h,q[1]],[q[0],h+.03,q[1]],[p[0],h+.03,p[1]],m,.5); quad('coveTh',[p[0],h+.03,p[1]],[q[0],h+.03,q[1]],[q[0],h+.085,q[1]],[p[0],h+.085,p[1]],m,.5) }
    // two slot diffusers and the projector
    for(const z of [16.7,17.9]) { box(xc,h-.012,z,.92,.011,.26,'black',{nc:1,s:9}); for(let i=0;i<5;i++) box(xc,h-.022,z-.08+i*.04,.80,.012,.008,'grille',{nc:1,s:9}); for(const s of [-1,1]) box(xc+s*.43,h-.02,z,.012,.01,.22,'grille',{nc:1,s:9}) }
    { const z=20.6; box(xc,h-.03,z,.46,.028,.22,'black',{nc:1,s:9}); cyl(xc,2.27,z,.028,.29,'black',{n:14,nc:1}); box(xc,2.25,z,.34,.018,.05,'black',{nc:1,s:9}); for(const s of [-1,1]) box(xc+s*.15,2.21,z,.03,.05,.05,'black',{nc:1,s:9}); rbox(xc,2.03,z,.60,.185,.44,.03,'monitor',{nc:1,n:4}); for(let i=0;i<9;i++) box(xc-.26+i*.018,2.055,z+.221,.008,.13,.004,'grille',{nc:1,s:9}); for(const u of [.02,.12]) box(xc+u,2.10,z+.221,.075,.028,.004,'chrome',{nc:1,s:9}); for(const u of [.02,.12]) box(xc+u,2.107,z+.224,.06,.014,.003,'black',{nc:1,s:9}); box(xc+.22,2.08,z+.221,.075,.07,.005,'black',{nc:1,s:9});
      for(let k=0;k<14;k++){ const t0=k*.4488,t1=t0+.4488,P=(t,r,d)=>[xc+.13+Math.cos(t)*r,2.12+Math.sin(t)*r,z-.22-d]; quad('black',P(t0,.062,0),P(t1,.062,0),P(t1,.058,.045),P(t0,.058,.045),[Math.cos(t0+.22),Math.sin(t0+.22),0],9); quad('screenOff',P(t0,.058,.03),P(t1,.058,.03),P(t1,0,.034),P(t0,0,.034),[0,0,-1],9) } bar([xc-.06,2.27,z+.03],[xc-.02,h-.02,z+.03],.012,'grille') }
    G=0;
    // six framed posters
    for(const [x,a] of [[x0,Math.PI/2],[x1,-Math.PI/2]]) for(const z of [18.6,20.5,22.4]) at(x,z,a,()=>{ const w=1.0,hh=1.32,y=.80; for(const s of [-1,1]){ box(s*(w/2-.0125),y,.03,.025,hh,.05,'oakT',{nc:1,s:9}); box(0,y+(s>0?hh-.025:0),.03,w-.05,.025,.05,'oakT',{nc:1,s:9}) } box(0,y+.025,.012,w-.05,hh-.05,.02,'black',{nc:1,s:9,k:'r'}); quad('poster',[-w/2+.037,y+.037,.030],[w/2-.037,y+.037,.030],[w/2-.037,y+hh-.037,.030],[-w/2+.037,y+hh-.037,.030],[0,0,1],9) }) }
  SEED=1783124116;                                       // keep every later placement where it was
  // small cabinet beside the passage
  at(34.47,28.75,Math.PI/2,()=>{ cabs(-.43,.43,.46,2,[[.04,1.16,2]],{m:'walnutV',mi:'walnutX'}); solid(0,-.23,.86,.46,0,1) });
  // side and end offices: a desk and a chair each
  for(const z of [16.6,20.1,23.9]) { xdesk(40.45,z,.9,1.8,-1); chair(41.3,z,-Math.PI/2); pc(40.55,z,Math.PI/2) }
  xdesk(35.9,32.6,1.8,.9,-1); chair(35.9,33.3,Math.PI); pc(36.2,32.65,0); xdesk(40.3,32.5,.9,1.8,-1); chair(41.15,32.5,-Math.PI/2);
  // pantry: joinery across the full north wall, timber table joined to a fluted island, marble round table
  { const z=8.18,T=2.45; const tall=(a,b,g)=>at(0,z+.3,0,()=>{ cabs(a,b,.598,Math.round((b-a)/.5),g?[[.08,1.9,4]]:[[.08,1.9,4],[1.9,T,0]],{g,mi:'palX'}); if(g) cabs(a,b,.598,2,[[1.9,T,0]],{mi:'palX'}); box((a+b)/2,0,-.32,b-a,.08,.56,'lam',{nc:1}); solid((a+b)/2,-.3,b-a,.6,0,2) });
    tall(34.06,35.6); tall(35.6,36.5,1); tall(40.65,42.35);
    box(37.0,0,z-.2,1.0,T,.2,'wall',{s:.3}); at(0,z+.3,0,()=>{ cabs(36.5,37.5,.598,2,[[1.9,T,0]],{mi:'palX'}); cabs(37.5,40.2,.598,6,[[1.9,T,0]],{mi:'palX'}); cabs(40.195,40.645,.598,1,[[1.9,T,0]],{mi:'palX'}) });
    at(0,z+.29,0,()=>{ cabs(37.5,39.3,.575,4,[[.06,.86,1]],{mi:'palX'}); drawers(39.3,40.2,.575,[.06,.32,.59,.86],{mi:'palX'}); box(38.85,0,-.32,2.7,.06,.5,'lam',{nc:1}); solid(38.85,-.29,2.7,.58,0,1) }); box(38.85,.86,z,2.7,.04,.62,'worktop',{s:.3}); at(0,8.22,0,()=>cabs(37.5,40.2,.335,6,[[1.35,1.9,1]],{mi:'palX'})); box(38.85,.9,7.885,2.7,.45,.02,'tile',{nc:1,s:.3});
    at(0,z+.29,0,()=>{ cabs(40.205,40.635,.575,1,[[.06,.86,1]],{mi:'palX'}); solid(40.42,-.29,.45,.58,0,1) }); box(40.42,.86,z-.25,.45,1.04,.04,'oakV'); for(const y of [.86,1.35,1.88]) box(40.42,y,z,.45,.03,.56,'oakX',{nc:1}); for(const x of [40.21,40.63]) box(x,.86,z,.03,1.04,.56,'oakV',{nc:1}); 
    box(38.2,T,z,8.3,H-T,.56,'flute',{k:'t',s:.4});
    rbox(38.35,.9,z+.02,.86,.006,.46,.03,'chrome',{nc:1}); for(const e of [-1,1]){ rbox(38.35+e*.2,.9065,z+.04,.35,.002,.34,.05,'galv',{nc:1}); rbox(38.35+e*.2,.909,z+.04,.31,.001,.30,.05,'rail',{nc:1}); cyl(38.35+e*.2,.910,z+.04,.032,.003,'chrome',{n:14,nc:1}); const A=t=>[38.35+e*(.03+.085*(1-Math.cos(t))),1.12+.085*Math.sin(t),7.97+.03*(1-Math.cos(t))]; pipe([38.35+e*.03,.90,7.97],A(0),.011,'chrome',8); for(let k=0;k<6;k++) pipe(A(k*.5236),A((k+1)*.5236),.011,'chrome',8); pipe(A(Math.PI),[A(Math.PI)[0],1.07,A(Math.PI)[2]],.011,'chrome',8) } pipe([38.24,.94,7.97],[38.46,.94,7.97],.013,'chrome',8);
    box(38.3,.72,10.6,2.5,.05,.85,'islX',{s:.3}); box(37.32,0,10.6,.28,.72,.62,'islV',{s:.4}); solid(38.3,10.6,2.4,.8,.1,.7); for(const [x,w,cz,d] of [[40.65,2.2,11.02,.06],[39.565,.03,10.6,.9],[41.735,.03,10.6,.9]]) box(x,0,cz,w,.86,d,'islX',{nc:1,s:.35}); solid(40.65,10.6,2.2,.9,0,1); at(40.65,10.128,Math.PI,()=>{ cabs(-1.085,-.55,.84,1,[[.04,.86,1]],{mi:'palX'}); drawers(-.55,0,.84,[.04,.32,.59,.86],{mi:'palX'}); cabs(0,1.085,.84,2,[[.04,.86,1]],{mi:'palX'}); box(0,0,-.05,2.17,.04,.06,'lam',{nc:1}) }); for(let i=0;i<36;i++) box(39.59+i*.0606,.02,10.6+.462,.03,.82,.024,'islV',{nc:1,s:1}); for(const e of [-1,1]) for(let i=0;i<14;i++) box(40.65+e*1.112,.02,10.2+i*.0606,.024,.82,.03,'islV',{nc:1,s:1}); box(40.65,.86,10.6,2.28,.018,1.0,'black',{nc:1}); box(40.65,.878,10.6,2.28,.032,1.0,'stone',{s:.35});
    chair(38.5,11.4,Math.PI,{j:.5}); chair(38.2,9.8,0,{j:-.4});
    // fire doors to the service corridor, cream on this side
{ const k9={nc:1,s:9}, x=34.05; for(const z of [12.965,14.655]) box(x,0,z,.03,2.2,.07,'creamD',{nc:1,s:.5}); box(x,2.13,13.81,.03,.07,1.62,'creamD',{nc:1,s:.5}); box(x+.012,1.42,12.62,.03,.1,.13,'green2',k9);
      for(const [z,e] of [[13.03,1],[14.59,-1]]) at(34.06,z,e*.10,()=>part('door',0,0,-e*(Math.PI/2+.10),()=>{ box(.39,.01,e*.010,.78,2.09,.02,WD,{s:.4}); box(.39,.01,-e*.010,.78,2.09,.02,'creamD',{nc:1,s:.4}); box(.17,2.0,-e*.045,.24,.05,.05,'chrome',k9); bar([.2,2.07,-e*.05],[.04,2.10,-e*.03],.018,'chrome');
        if(e<0) for(const q of [-1,1]) { pipe([.70,1.0,q*.02],[.70,1.0,q*.07],.011,'chrome',8); pipe([.70,1.0,q*.065],[.58,1.0,q*.065],.010,'chrome',8); box(.70,.90,q*.022,.045,.2,.004,'chrome',k9) } else at(0,0,Math.PI,()=>sign('keep',1.12,.0225,.5,.13,-.40)) },{mo:1,e:[.78,0]})) } }

  // ---------------------------------------------------------------- set dressing (props are illustrative)
  for(const [x,z,h,k,m] of [[15.35,20.2,1.75,0],[24.45,16.05,1.9,1],[.75,30.55,1.5,1],[12.3,33.35,1.5,0],[13.15,33.4,1.6,1],[18.05,33.2,1.8,1],[41.9,14.35,1.7,1],[42.0,30.6,1.8,1],[4.95,24.95,1.3,2]]) { const r=ROOMS.find(q=>q[0]!=='passage'&&[q[2],q[5]].some(b=>b&&x>b[0]&&x<b[2]&&z>b[1]&&z<b[3])), q=r&&[r[2],r[5]].find(b=>b&&x>b[0]&&x<b[2]&&z>b[1]&&z<b[3]); CLAMP=x>17.3&&x<22&&z>14&&z<17?[17.33,13,22.0,16.92]:x>22.8&&x<25&&z<17?[23.3,15.4,27.8,19]:x>38.65&&z>26&&z<31.1?[38.8,26.1,42.3,31.0]:q?[q[0]+.1,q[1]+.1,q[2]-.1,q[3]-.1]:null; plant(x,z,h,k,m||'pot'); CLAMP=null }
  const sh=(x,z0,dz,n,y0,dy,m,wd,den)=>{ for(let i=0;i<n;i++) for(let j=0;j<m;j++) at(x,z0+dz*(j+.5),Math.PI/2*(wd<0?-1:1),()=>{ const r=rnd(),y=y0+i*dy+.026; if(r<den) books(0,y,.0,dz-.06,.22,dy-.06,.9); else if(r<den+.16) plantS(0,y,0); else if(r<den+.3) turn(0,0,[[.05,y],[.085,y+.07],[.06,y+.17],[.03,y+.22],[.036,y+.24]],rnd()<.5?'ceramic':'brass',18); else if(r<den+.38) frame(0,y,-.03,0,.22,.24) }) };
  
  for(const [x,z,a] of [[19.75,17.09,0],[37.55,14.94,0],[27.48,27.62,Math.PI],[19.83,11.66,Math.PI],[34.04,13.81,Math.PI/2]]) at(x,z,a,()=>{ box(0,2.42,.03,.42,.15,.035,'green',{nc:1,s:9}); box(0,2.57,.03,.05,.13,.02,'white',{nc:1,s:9}) });
  // coffee tables, reception, meeting table, pantry
  papers(25.85,.413,20.95,.3); turn(25.95,20.4,[[.05,.41],[.07,.47],[.045,.58],[.03,.62],[.038,.64]],'ceramic',18); for(let i=0;i<7;i++) leafB([25.95,.62,20.4],i*2.4,1.45-rnd()*.5,.26+rnd()*.1,.05,'leaf2',.7);
  plantS(2.05,.39,31.7); books(2.6,.39,31.7,.12,.2,.22,1); mug(2.4,.39,31.55); mug(6.6,.633,26.25);
  papers(19.2,1.17,23.35,.1); turn(20.4,23.4,[[.05,1.17],[.052,1.19],[.02,1.215],[.008,1.225]],'brass',16); for(let i=0;i<3;i++) box(18.3+i*.13,1.17,23.42,.105,.21,.03,['bk1','paper','bk1'][i],{nc:1,s:9});
  for(let i=0;i<6;i++){ const x=19.0+i*1.08; papers(x,.741,30.62+(i%2)*.78,(rnd()-.5)*.3); if(i%2) bottle(x+.32,.741,30.68+(i%3)*.33,'bottle'); else mug(x+.3,.741,31.35) } at(21.7,31,0,()=>{ rbox(0,.741,0,.22,.035,.22,.05,'chair',{nc:1}); });
  for(let i=0;i<5;i++) mug(39.3+i*.1,.9,8.05,i%2?'ceramic':'bk4'); turn(39.95,8.15,[[.05,.9],[.085,.94],[.08,1.05],[.05,1.1],[0,1.11]],'chrome',18); for(const y of [.89,1.38]) for(let i=0;i<3;i++) turn(40.32+i*.1,8.2,[[.03,y],[.042,y+.02],[.042,y+.16],[.03,y+.17],[0,y+.175]],['bk5','ceramic','bk1'][i],14);
  turn(40.9,10.55,[[.06,.905],[.08,.91],[.16,.985],[.155,.985],[.07,.925]],'ceramic',22); for(let i=0;i<7;i++) turn(40.9+Math.cos(i*1.05)*(i?.075:0),10.55+Math.sin(i*1.05)*(i?.075:0),[[0,.93],[.028,.94],[.038,.965],[.028,.993],[0,1.003]],i%3?'fruit':'fruit2',10); bottle(41.4,.905,10.4,'bottle',1.2); mug(38.0,.77,10.45); mug(38.8,.77,10.75,'bk1');
  for(const [x,z,a] of [[2.75,27.55,Math.PI],[10.35,31.0,-Math.PI/2],[15.2,31.1,Math.PI/2]]) lampD(x+.0,z===27.55?.76:.74,z+.35*(a===Math.PI?.3:1),a);
  // ---------------------------------------------------------------- ceiling: cove rims, diffusers, lamps
  G=1;
  for(const t of TRAYS){ const P=roundRect(t.r,t.rad); if(t.up){ const [a,b,c,d]=t.r,u=H+t.up; quad('wall',[a,H,b],[a,H,d],[a,u,d],[a,u,b],[1,0,0],.35); quad('wall',[c,H,b],[c,H,d],[c,u,d],[c,u,b],[-1,0,0],.35); quad('wall',[a,H,b],[c,H,b],[c,u,b],[a,u,b],[0,0,1],.35); quad('wall',[a,H,d],[c,H,d],[c,u,d],[a,u,d],[0,0,-1],.35); continue } for(let i=0;i<P.length;i++){ const a=P[i],b=P[(i+1)%P.length],l=Math.hypot(a[0]-b[0],a[1]-b[1]); if(l<1e-4)continue; const n=[-(b[1]-a[1])/l,0,(b[0]-a[0])/l]; quad('trim',[a[0],H,a[1]],[b[0],H,b[1]],[b[0],H+.07,b[1]],[a[0],H+.07,a[1]],n,.5); quad(t.m,[a[0],H+.07,a[1]],[b[0],H+.07,b[1]],[b[0],H+TRAY_UP,b[1]],[a[0],H+TRAY_UP,a[1]],n,2) } }
  const cy=(x,z)=>x>28&&x<34.2&&z>14.9&&z<25.7?THEATRE.h:TRAYS.some(t=>x>t.r[0]+.1&&x<t.r[2]-.1&&z>t.r[1]+.1&&z<t.r[3]-.1)?H+trayUp(TRAYS.find(t=>x>t.r[0]&&x<t.r[2]&&z>t.r[1]&&z<t.r[3])):H;
  const nearEdge=(x,z)=>TRAYS.some(t=>{const i=x>t.r[0]-.14&&x<t.r[2]+.14&&z>t.r[1]-.14&&z<t.r[3]+.14, k=x>t.r[0]+.14&&x<t.r[2]-.14&&z>t.r[1]+.14&&z<t.r[3]-.14; return i&&!k});
  const lamp=(x,z,p=1)=>{ if(nearEdge(x,z))return; const y=cy(x,z); turn(x,z,[[.052,y-.004],[.066,y-.012],[.088,y-.010],[.092,y]],'white',20); disc(x,y-.006,z,.054,'lamp'); lamps.push([x,y-.02,z,p]); const c=lamps.length; if(c%6===2&&!nearEdge(x+.62,z)&&!nearEdge(x+.5,z)){ const Y=cy(x+.62,z); turn(x+.62,z,[[.02,Y-.045],[.05,Y-.04],[.055,Y-.012],[.06,Y]],'white',18) } if(c%4===3&&!nearEdge(x,z+.7)){ const Y=cy(x,z+.7); turn(x,z+.7,[[.0,Y-.045],[.018,Y-.043],[.018,Y-.04],[.006,Y-.036],[.006,Y-.006],[.028,Y-.005],[.03,Y]],'chrome',12) } };
  const grid=(x0,z0,x1,z1,nx,nz,p=1)=>{ for(let i=0;i<nx;i++) for(let j=0;j<nz;j++) lamp(x0+(x1-x0)*(i+.5)/nx, z0+(z1-z0)*(j+.5)/nz, p) };
  grid(15.2,17.4,23.6,22.8,5,4); grid(15,22.9,24.6,24.9,5,1); grid(23.9,15.5,27.7,22.8,2,4); lamp(26.8,24.4); grid(14.9,25.95,33.6,27.6,10,1); grid(9.0,28.0,17.2,29.3,5,1); grid(8.9,18,14.6,27.3,3,5,1.1); grid(6.9,18.9,8.8,25.2,1,3); grid(9.0,13.6,14.6,17.4,3,2,1.1); lamp(12.6,12.3); lamp(13.9,11.6);
  grid(.6,18.4,5.4,21,3,2); lamp(4.6,17.0); lamp(5.7,15.9); lamp(3.0,17.6); grid(.4,21.7,5.4,25.2,3,2); grid(.3,25.9,5.2,29.4,3,2); grid(.3,29.6,8.2,33.8,4,2); grid(5.6,25.8,8.2,29.2,1,2); grid(8.6,29.7,12.6,33.7,3,2); grid(12.9,29.7,17.2,33.7,3,2); grid(17.8,28,26.6,33.8,5,3,1.1);
  for(const z of [16.2,18.6,20.5,22.4,24.4]) { lamp(28.72,z,1.3); lamp(33.45,z===16.2?15.9:z,1.3) } for(const z of [15.9,17.3]) lamp(31.11,z,.4); grid(34.5,15,38.5,28.4,2,6); for(const [a,b] of [[15,18.4],[18.7,22.1],[22.4,25.9]]) grid(38.9,a,42.3,b,2,2); grid(38.8,26.3,42.3,31,2,2); grid(34.2,28.4,38.6,31,2,1); grid(34.2,31.3,37.6,33.8,2,1); grid(37.9,31.3,42.2,33.8,2,1); grid(34.2,8.8,42.3,14.7,4,3,1.1);
  grid(18.1,6.8,22.5,11.6,2,3); grid(17.5,13,22,16.8,3,2); grid(22.4,13,33.8,14.6,6,1); lamp(15.85,16.4,.8); lamp(15.85,14.95,.8); lamp(15.85,12.6,.45);
  // core: small downlights in the washrooms, tubes in the plant rooms, all without the extra detectors
  const dl=(x,z,p)=>{ const y=cy(x,z); turn(x,z,[[.052,y-.004],[.066,y-.012],[.088,y-.010],[.092,y]],'white',20); disc(x,y-.006,z,.054,'lamp'); lamps.push([x,y-.02,z,p]) };
  for(const [x,z,p] of [[33.12,4.9,.8],[33.0,6.75,1.2],[33.0,9.6,1.2],[33.0,11.9,1.2],[35.5,6.8,1.2],[29.75,1.4,1.3],[29.75,3.2,1.3],[30.6,4.95,1.2],[31.3,2.1,.6],[35.65,1.3,1.3],[35.65,3.1,1.3],[35.0,4.95,1.2],[34.0,2.1,.6],[30.75,7.05,1.3],[31.7,6.75,1.2],[19.8,12.3,.0]]) if(p) dl(x,z,p);
  const tube=(x,y,z,a,l,m='tubeL',p=.8)=>at(x,z,a,()=>{ const g=G; box(0,y+.013,0,l+.06,.035,.05,'white',{nc:1,s:9}); pipe([-l/2,y,0],[l/2,y,0],.015,m,8); for(const s of [-1,1]) { const c=W([s*l/4,y-.03,0]); if(p) lamps.push([...c,p]) } G=g });
  tube(29.7,H-.05,11.1,Math.PI/2,1.2); tube(31.2,H-.05,11.5,Math.PI/2,1.2); tube(30.9,H-.05,8.75,0,.6,'tubeL',.6); tube(27.0,H+2.14,11.4,0,1.2,'tubeL',2.4); tube(27.4,H+2.14,6.6,0,1.2,'tubeL',1.2);
  G=0; tube(29.9,2.32,31.105,0,1.2,'tubeL',1.6); tube(33.855,2.32,32.4,Math.PI/2,1.2,'tubeL',1.5); tube(42.335,2.35,4.2,Math.PI/2,1.2,'tubeL',1.1); tube(37.025,2.35,3.5,Math.PI/2,1.2,'tubeL',1.1); tube(39.2,2.4,7.725,0,1.2,'tubeL',1.1); tube(39.63,2.45,1.775,0,1.0,'tubeP',.25); tube(40.9,2.4,.165,0,1.2,'tubeL',.9); G=1;
  tube(28.1,H+2.14,29.3,Math.PI/2,1.2,'tubeL',2.6); tube(33.1,H+2.14,29.3,Math.PI/2,1.2,'tubeL',1.6);
  { const x=15.84,z=13.75,y=H; box(x,y-.02,z,.70,.019,.70,'white',{nc:1,s:9}); box(x,y-.026,z,.50,.006,.50,'ac',{nc:1,s:9}); for(let i=0;i<13;i++) box(x,y-.030,z-.23+i*.038,.48,.005,.012,'grille',{nc:1,s:9}); for(const e of [-1,1]){ box(x+e*.30,y-.024,z,.045,.004,.46,'grille',{nc:1,s:9}); box(x,y-.024,z+e*.30,.46,.004,.045,'grille',{nc:1,s:9}) } }
  // exposed ducts and trays under the slab of the plant room
  pipe([41.95,3.2,2.3],[41.2,3.2,7.7],.19,'galv',18); pipe([41.5,3.2,2.2],[39.9,3.2,7.7],.19,'galv',18); box(37.5,3.3,4.7,.2,.06,5.9,'orange',{nc:1,s:.6}); pipe([37.1,3.1,6.6],[42.3,3.1,6.6],.03,'red',8); pipe([40.2,3.42,1.8],[40.2,3.42,7.7],.04,'red',8); box(39.0,3.35,.9,.18,.06,1.4,'orange',{nc:1,s:.6});
  const diff=(x,z)=>{ const y=cy(x,z); box(x,y-.004,z,.56,.003,.56,'black',{nc:1,s:9}); at(x,z,0,()=>{ const ring=(a,b,ya,yb)=>{ for(let k=0;k<4;k++) at(0,0,k*Math.PI/2,()=>quad('white',[-a,ya,a],[a,ya,a],[b,yb,b],[-b,yb,b],[0,-.75,-.66],9)) }; const f=(a,b)=>{ for(let k=0;k<4;k++) at(0,0,k*Math.PI/2,()=>quad('white',[-a,y-.012,a],[a,y-.012,a],[b,y-.012,b],[-b,y-.012,b],[0,-1,0],9)) }; f(.31,.275); for(let k=0;k<5;k++){ const a=.27-k*.052; ring(a,a-.036,y-.012,y-.042); } box(0,y-.04,0,.05,.03,.05,'white',{nc:1,s:9}) }) };
  for(const p of [[15.84,13.07],[16.1,20],[16.1,24.4],[24.6,16.6],[26.9,23.9],[8.9,18.9],[7.6,22.8],[10.4,15.0],[13.2,13.6],[2.2,18.6],[4.6,19.6],[1.6,23],[4.2,23],[1.6,28.6],[4.4,30.6],[6.8,30.4],[10.6,30.3],[12.3,28.5],[19.6,28.9],[24.0,28.9],[30.5,26.4],[21,26.8],[36.6,18.8],[36.6,22.2],[36.6,27.3],[40.4,28.6],[40.2,17.4],[40.2,20.6],[40.2,24.6],[36,31.8],[40.2,31.8],[34.9,12.4],[41.5,14.1],[20.2,9],[20,15],[27,13.8]]) diff(...p);
  for(const [x,z,l,a] of [[10.8,21,1.4,1.57],[12.9,21,1.4,1.57],[10.8,24.6,1.4,1.57],[12.9,24.6,1.4,1.57]]) at(x,z,a,()=>{ const y=H+TRAY_UP; for(const s of [-1,1]) box(0,y-.01,s*.035,l,.008,.025,'frame',{nc:1,k:'t'}) });
  for(const x of [18.4,21.4]) { const y=H+TRAY_UP; box(x,y-.05,21.0,.04,.05,3.2,'frame',{nc:1}); for(const z of [19.8,21,22.2]){ box(x,y-.12,z,.03,.08,.03,'frame',{nc:1}); cyl(x,y-.28,z,.045,.17,'frame',{n:16,nc:1}); disc(x,y-.283,z,.036,'lens'); } }
  G=0;
  // one light switch per zone, on clear wall beside the way in
  G=0; for(const [k,x,z,a] of [['lobby',22.7,6.63,-1.5708],['entry',17.35,12.89,0],['hall',17.9,17.07,0],['open',5.71,21.3,1.5708],['desk1',5.59,20.95,-1.5708],['desk2',5.59,21.6,-1.5708],['corner',7.537,29.51,0],['private1',12.387,29.51,0],['private2',12.927,29.51,0],['meeting',26.75,28.25,-1.5708],['theatre',28.03,25.45,1.5708],['desks',34.977,14.93,0],['side3',38.71,18.46,1.5708],['side2',38.71,18.65,1.5708],['side1',38.71,22.33,1.5708],['pantry',36.493,14.81,3.1416],['end1',37.55,31.16,0],['end2',37.86,31.16,0],['corridor',28.427,12.89,0],['wash',33.25,4.16,0],['server',16.9,15.42,-1.5708],['stair2',26.87,28.843,1.5708],['terrace2',26.87,32.13,1.5708],['ladies',30.63,4.04,3.1416],['gents',33.3,4.029,3.1416],['access',31.493,7.83,3.1416],['wpantry',31.307,9.47,0],['utility',32.24,9.25,-1.5708],['ahu',38.93,1.75,0],['elec',38.95,1.63,3.1416],['stair1',27.05,12.77,3.1416],['terrace',23.873,6.48,3.1416]])
    at(x,z,a,()=>{ const n=Q.length; box(0,1.22,.005,.086,.125,.010,'white',{nc:1,s:9,k:'r'}); box(0,1.246,.0125,.034,.072,.006,'trim',{nc:1,s:9,k:'r'}); switches.push([k,...W([0,1.28,.01]),n,Q.length]) });
  // ---- terrace, after the owner's three pictures: acacia deck tiles and pebbles (floor shader), slats with a planted wall above, hanging chair, folding chairs
  { const keepS=SEED; SEED=4711; G=0; const X=28.52, Z0=1.02, Z1=5.80;
    // slatted lower part along both walls
    box(X-.008,0,(Z0+Z1)/2,.016,1.12,Z1-Z0,'slatB',{nc:1,s:.4}); for(let z=Z0+.04;z<Z1-.02;z+=.068) box(X-.034,.02,z,.036,1.10,.044,'slat',{nc:1,s:1.2,k:'b'}); box(X-.034,1.12,(Z0+Z1)/2,.068,.028,Z1-Z0,'slat',{nc:1,s:.6});
    box(27.0,0,5.792,3.0,1.12,.016,'slatB',{nc:1,s:.4}); for(let x=25.56;x<X-.06;x+=.068) box(x,.02,5.766,.044,1.10,.036,'slat',{nc:1,s:1.2,k:'b'}); box(27.0,1.12,5.766,3.0,.028,.068,'slat',{nc:1,s:.6});
    // planted wall: a dark backing and patches of different leaves hanging over each other
    box(X-.02,1.15,(Z0+Z1)/2,.04,H-1.155,Z1-Z0,'leafD',{nc:1,s:.3}); const ps=[...Array(26)].map((_,i)=>[Z0+rnd()*(Z1-Z0),1.15+rnd()*1.5,i%5]);
    for(let i=0;i<1750;i++){ const z=Z0+.05+rnd()*(Z1-Z0-.10),y=1.20+rnd()*(H-1.30); let b=9,k=0; for(const [a,c,t] of ps){ const d=Math.hypot(a-z,(c-y)*1.3)+rnd()*.12; if(d<b){ b=d;k=t } } const q=[X-.04-rnd()*.05,y,z],az=Math.PI+(rnd()-.5)*2.5;
      if(k===0) leafB(q,az,.35-rnd()*.9,.17+rnd()*.07,.10+rnd()*.04,rnd()<.5?'leaf':'leaf3',1.1,2); else if(k===1) leafB(q,az,.7-rnd()*.8,.26+rnd()*.10,.035,rnd()<.6?'leaf2':'leaf4',1.7,3); else if(k===2) leafB(q,az,.2-rnd()*.8,.12+rnd()*.05,.085,rnd()<.6?'leaf4':'leaf2',.9,2); else if(k===3) leafB(q,az,.5-rnd()*1.1,.20+rnd()*.08,.13,rnd()<.7?'leaf3':'leaf',1.2,2); else leafB(q,az,.9-rnd()*.6,.21+rnd()*.09,.05,rnd()<.5?'leaf':'leaf2',1.5,3) }
    // hanging chair: woven shell open to the west, hung from the ceiling
    at(27.62,3.05,-1.75,()=>{ const R=.52,cy0=1.06,P=(t,f)=>[Math.cos(f)*Math.sin(t)*R,cy0+Math.sin(f)*Math.sin(t)*R*1.12,-Math.cos(t)*R*.92], TM=2.02; for(let i=1;i<=11;i++){ const t=TM*i/11,n=22,w=i===11?.034:.011; for(let j=0;j<n;j++) bar(P(t,j/n*6.28318),P(t,(j+1)/n*6.28318),w,'rattan') } for(let j=0;j<26;j++) for(let i=0;i<8;i++) bar(P(TM*(i+.02)/8,j/26*6.28318+(i%2)*.0),P(TM*(i+1)/8,j/26*6.28318),.010,'rattan');
      sit(0,.76,.02); soft(0,.62,-.06,.66,.15,.58,.07,'canvas',{puff:.03}); at(0,-.30,0,()=>soft(0,.76,0,.56,.42,.15,.07,'canvas',{puff:.04})); at(.16,-.12,.45,()=>soft(0,.76,0,.34,.32,.12,.055,'cushion',{puff:.04}));
      const top=P(Math.PI/2,Math.PI/2); bar(top,[0,top[1]+.16,0],.022,'rattan'); bar([0,top[1]+.16,0],[0,H,0],.016,'rope'); cyl(0,H-.022,0,.05,.022,'chrome',{n:16,nc:1}); solid(0,0,.95,.9,0,1) });
    // jute rug
    prism([...Array(36)].map((_,i)=>[26.45+.62*Math.cos(i/36*6.28318),3.75+.62*Math.sin(i/36*6.28318)]),0,.014,'jute',{nc:1,nb:1});
    // folding chairs with canvas and a low slatted table
    const fold=(x,z,a)=>at(x,z,a,()=>{ sit(0,.52,.02); for(const s of [-1,1]){ bar([s*.27,.0,.23],[s*.27,.43,-.20],.030,'acacia'); bar([s*.24,.0,-.23],[s*.24,.43,.20],.030,'acacia'); bar([s*.27,.42,.21],[s*.27,.63,.21],.028,'acacia'); bar([s*.27,.42,-.22],[s*.27,.95,-.27],.028,'acacia'); box(s*.27,.63,-.01,.055,.022,.52,'acacia',{nc:1,s:9}); box(s*.255,.415,0,.03,.03,.46,'acacia',{nc:1,s:9}) } for(const z of [-.2,.2]) box(0,.03+.0,z,.50,.022,.022,'acacia',{nc:1,s:9}); box(0,.425,0,.50,.012,.42,'canvas',{nc:1}); box(0,.67,-.248,.55,.27,.014,'canvas',{nc:1}); soft(0,.438,.0,.46,.085,.43,.038,'canvas',{puff:.018}); for(const i of [-1,1]) for(const j of [-1,1]) soft(i*.10,.527,j*.10,.022,.010,.022,.004,'canvas'); solid(0,0,.58,.55,0,.9) });
    fold(25.95,5.12,2.45); fold(27.72,5.10,-2.55); at(26.84,5.32,0,()=>{ for(let i=0;i<6;i++) box(-.225+i*.09,.40,0,.078,.022,.50,'acacia',{nc:1,s:9}); for(const s of [-1,1]){ box(0,.37,s*.21,.50,.03,.03,'acacia',{nc:1,s:9}); for(const t of [-1,1]) box(t*.22,0,s*.21,.035,.40,.035,'acacia',{nc:1,s:9}) } solid(0,0,.52,.52,0,.42) });
    const potF=(x,y,z,f)=>{ turn(x,z,[[.052,y],[.075,y+.13],[.068,y+.13],[.06,y+.10]],'ceramic',18); for(let i=0;i<16;i++) leafB([x,y+.10,z],i*2.4,1.35-rnd()*.8,.15+rnd()*.06,.055,i%2?'leaf':'leaf2',1.0,2); if(f) for(let i=0;i<14;i++){ const a=i*2.4,r=.09*Math.sqrt(i/14),c=[x+Math.cos(a)*r,y+.27+rnd()*.06,z+Math.sin(a)*r]; for(let k=0;k<5;k++) leafB(c,k*1.2566+i,.35,.026,.024,f,.4,2) } }; potF(26.84,.422,5.36,'bk5');
    // pots on the pebbles and in the corners
    const rail=x=>7.34-(x-17.83)*7.34/12.27; for(const [x,h,k] of [[24.15,.55,2],[25.05,.72,2],[25.95,.66,2],[26.85,.95,1],[27.65,.70,2]]) plant(x,rail(x)+.42,h,k,'ceramic'); plant(28.16,1.55,2.05,0,'pot'); plant(25.05,6.18,1.05,2,'pot');
    tube(27.0,-.38,5.965,0,1.2,'tubeL',1.5); tube(33.835,-.38,29.4,Math.PI/2,1.2,'tubeL',1.5);
    G=1; for(const [x,z] of [[27.55,2.35],[27.55,4.55],[25.75,4.55],[24.15,5.35]]) dl(x,z,1.15); G=0; SEED=keepS }
  return {Q,glass,solids,lamps,signs,parts,switches,seats};
}

// Tessellate the quads. cb(point, normal, quad, u, v) per vertex; returns triangle indices per group.
export function tessellate(Q, cb) {                       // cb(point, normal, quad, i, j, u metres, v metres, s, t)
  const idx=[[],[],[]]; let base=0;
  for(const q of Q){ const {a,b,c,d,nu,nv}=q;
    for(let j=0;j<=nv;j++) for(let i=0;i<=nu;i++){ const s=i/nu,t=j/nv,p=[0,1,2].map(k=>(a[k]*(1-s)+b[k]*s)*(1-t)+(d[k]*(1-s)+c[k]*s)*t);
      let n=q.n; if(q.ns){ const N=q.ns; n=[0,1,2].map(k=>(N[0][k]*(1-s)+N[1][k]*s)*(1-t)+(N[3][k]*(1-s)+N[2][k]*s)*t); const l=Math.hypot(...n)||1; n=n.map(v=>v/l) } cb(p,n,q,i,j,(q.fl?t:s)*q.w,(q.fl?s:t)*q.h,s,t) }
    const I=idx[q.g]; for(let j=0;j<nv;j++) for(let i=0;i<nu;i++){ const k=base+j*(nu+1)+i,l=k+nu+1; I.push(k,k+1,l+1,k,l+1,l) }
    base+=(nu+1)*(nv+1) }
  return {idx,count:base};
}
// Light-map slots for the large flat faces: cells of TEX metres, one gutter cell on every side, shelf packed.
export const TEX=.06, AW=1024;
export function atlas(Q){ const L=Q.filter(q=>q.lm).map(q=>{ const lu=q.fl?q.h:q.w, lv=q.fl?q.w:q.h; q.cu=Math.max(4,Math.ceil(lu/TEX-1e-3)); q.cv=Math.max(4,Math.ceil(lv/TEX-1e-3)); q.rot=q.cv>q.cu; return q });
  const hh=q=>Math.min(q.cu,q.cv)+2, ww=q=>Math.max(q.cu,q.cv)+2; L.sort((p,q)=>hh(q)-hh(p)||p.k-q.k); let x=0,y=0,sh=0; for(const q of L){ if(x+ww(q)>AW){ x=0;y+=sh;sh=0 } sh=Math.max(sh,hh(q)); q.ax=x; q.ay=y; x+=ww(q) } return {list:L,h:Math.ceil((y+sh)/8)*8} }
export const auv=(q,s,t)=>q.rot?[q.ax+1+t*q.cv,q.ay+1+s*q.cu]:[q.ax+1+s*q.cu,q.ay+1+t*q.cv];
export const ROOMS = [ // id, name, rect for the plan, note, camera (x,z,look x,look z), optional second rect
  ['lobby','Lift lobby',[17.83,4.6,22.76,11.79],'Level 8, marble, lifts L1 to L3',[21.3,6.9,19.6,12.2]],
  ['entry','Entrance lobby',[17.24,11.79,22.09,17.01],'Timber panels with brass inlay',[19.83,12.5,19.8,20]],
  ['reception','Reception',[14.8,17.01,24.2,25.1],'Counter faces the entrance, 8 m deep',[19.0,17.9,20.8,25.6],[14.8,15.6,17.24,17.01]],
  ['waiting','Waiting area',[24.2,15.3,27.92,25.8],'Two sofas and two armchairs behind the display cabinet',[26.9,25.2,26.2,18]],
  ['open','Main open office',[5.65,13.5,14.72,27.52],'17 bench seats, plus 7 L-shaped stations',[9.4,27.1,12.6,18.5]],
  ['desk1','Desk office 1',[0,14.4,5.65,21.44],'L-shaped, sofas under the angled windows',[5.2,20.5,2.6,15.6]],
  ['desk2','Desk office 2',[0,21.44,5.65,25.55],'5.6 × 4.1 m',[5.2,22.1,.8,24.4]],
  ['nook','Seating nook',[5.4,25.55,8.35,29.45],'Outside the corner office',[7.9,29.0,6.2,25.8]],
  ['corner','Corner office',[0,29.45,8.35,34],'L-shaped, carpet, two window walls',[7.3,30.75,1.0,31.9],[0,25.55,5.4,29.45]],
  ['private1','Private office 1',[8.35,29.45,12.7,34],'4.3 × 4.5 m',[12.3,30.8,9.0,32.8]],
  ['private2','Private office 2',[12.7,29.45,17.3,34],'4.6 × 4.5 m',[13.2,30.1,16.4,33.2]],
  ['meeting','Meeting room',[17.6,27.75,26.81,34],'9.2 × 6.2 m, 16 seats',[25.6,33.3,18.8,29.6]],
  ['passage','Main passage',[8.4,25.85,33.9,29.45],'From the side wing to the main office',[29.9,26.8,12,27.2]],
  ['theatre','Theatre room',[27.92,14.87,34.3,25.8],'6.2 × 10.7 m, converted from the store',[31.5,25.1,31.05,15]],
  ['desks','Side wing',[34.3,14.87,38.65,31.1],'Open floor in front of the side offices',[37.6,29.6,36.4,16]],
  ['side3','Side office 3',[38.65,14.87,42.5,18.55],'3.9 × 3.7 m',[39.1,18.1,42,15.6]],
  ['side2','Side office 2',[38.65,18.55,42.5,22.23],'3.9 × 3.7 m',[39.1,21.8,42,19.2]],
  ['side1','Side office 1',[38.65,22.23,42.5,26],'3.9 × 3.8 m',[39.1,25.5,42,22.9]],
  ['pantry','Office pantry',[33.94,7.81,42.5,14.87],'8.6 × 7.1 m',[36.6,14.2,39.2,8.6]],
  ['end1','End office 1',[33.94,31.1,37.7,34],'3.8 × 2.9 m',[37.3,32.1,34.6,33.3]],
  ['end2','End office 2',[37.7,31.1,42.5,34],'4.8 × 2.9 m',[38.1,32.1,41.6,33.3]],
  ['corridor','Service corridor',[22.09,12.83,33.94,14.77],'11.8 × 1.9 m, behind the theatre',[22.7,13.8,33.9,13.85]],
  ['wash','Washroom corridor',[32.3,4.1,33.94,12.83],'Pantry, utility, toilets and AHU room',[33.05,12.4,33.0,4.4],[33.94,5.78,36.94,7.81]],
  ['server','Server room',[14.8,11.73,17.0,15.6],'2.0 × 3.8 m, with the CCTV monitor',[15.5,15.25,16.8,12.95]],
  ['stair2','Staircase 2',[26.81,27.73,33.94,31.02],'Fire stair off the main passage',[27.5,29.4,31,29.2]],
  ['terrace2','Red terrace',[26.81,31.02,33.94,34],'Louvred terrace behind staircase 2',[27.7,32.2,32,32.9]],
  ['ladies','Ladies',[28.58,.05,32.3,5.74],'4 cubicles, 3 basins',[29.9,5.25,29.5,.5]],
  ['gents','Gents',[33.01,.05,36.94,5.78],'4 cubicles, 2 urinals, 3 basins',[35.5,5.3,36.0,.5]],
  ['access','Accessible toilet',[30.02,5.74,32.3,7.89],'2.2 × 2.0 m',[31.95,7.35,30.3,6.3]],
  ['wpantry','Pantry room',[28.58,9.41,32.3,12.83],'3.6 × 3.3 m, bare floor',[31.8,10.2,28.8,11.6]],
  ['utility','Utility room',[28.58,5.74,30.02,9.41],'With the pipe riser',[31.8,8.75,28.8,8.0],[30.02,7.89,32.3,9.41]],
  ['ahu','AHU room',[36.94,1.69,42.5,7.81],'5.4 × 6.0 m, no false ceiling',[37.9,7.1,41.2,1.9]],
  ['elec','Electrical room',[36.94,.05,42.5,1.69],'5.4 × 1.5 m',[41.0,.95,37.2,.8]],
  ['stair1','Staircase 1',[25.46,5.86,28.58,12.83],'Fire stair',[26.4,12.2,27.6,7.5]],
  ['terrace','Terrace',[22.76,0,28.58,6.54],'Deck, planted wall and seating beside the lifts',[23.55,5.55,28.2,3.3]]];
// lights are switched per zone; the open-plan rooms share one
export const ZONE = r => ['reception','waiting','passage','nook'].includes(r)?'hall':r;
