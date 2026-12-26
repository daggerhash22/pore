import"./modulepreload-polyfill-BnyTyFZV.js";var e=[44,22,44],t=[e[0]*.25,e[1]*.25,e[2]*.25],n={x:5.5,y:1.95,z:5.5,rx:1.35,ry:.62},r=.125,i=[t[0],4.5,t[2]],a=i.map(e=>Math.round(e/r)),o=1/560,s=document.querySelector(`canvas`),c=e=>document.getElementById(e),l=(e,t,n)=>Math.max(t,Math.min(n,e)),u=(e,t,n)=>e+l(t-e,-n,n),d=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],f=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},p=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],m={az:0,el:.85,dist:13,target:[5.5,1.9,5.5],fov:Math.tan(17*Math.PI/180)},h={on:!1,z:5.5},g={x:5.5,z:5.5},_={tool:`needle`,held:!1,particles:!1,scale:.7,auto:!0},v={needle:4,press:0,blade:3.6,last:null,before:null};function y(){let e=Math.cos(m.el),t=[Math.sin(m.az)*e,Math.sin(m.el),Math.cos(m.az)*e],n=[-t[0],-t[1],-t[2]],r=f(p(n,[0,1,0])),i=p(r,n);return{eye:d(m.target,t,m.dist),fwd:n,right:r,up:i}}var b=null,x=0;function S(e,t=!0){x=Math.min(x+e,10*o);let n=Math.floor(x/o+1e-6);x-=n*o;let{solid:r,seen:i}=function(e){let{x:t,z:n}=g,{right:r}=y(),i=[],a=[];if(_.tool===`needle`){let r=_.held?1.25:3.9;v.needle=u(v.needle,r,(_.held?3:6)*e);let o=[t,v.needle,n],s=f([.18,1,.12]);_.held&&i.push({a:o,b:d(o,s,4),r:.38,type:2}),a.push({a:o,b:d(o,s,.7),r:.09,steel:!0},{a:d(o,s,.6),b:d(o,s,4.5),r:.24,steel:!0})}else if(_.tool===`fingers`){let o=v.press;v.press=u(v.press,+!!_.held,e*1.1);let s=3.3-1.9*v.press,c=3.4-1.6*v.press;for(let l of[-1,1]){let u=[t+r[0]*s*l,c+.75,n+r[2]*s*l],p=d(u,f([r[0]*l*.55,1,r[2]*l*.55]),4),m=e?(v.press-o)/e:0;i.push({a:u,b:p,r:.75,type:1,v:[r[0]*l*-1.9*m,-1.6*m,r[2]*l*-1.9*m]}),a.push({a:u,b:p,r:.75})}}else if(_.tool===`scalpel`){v.blade=u(v.blade,_.held?1.95:3.5,e*5);let r=[t,v.blade,n];_.held&&i.push({a:v.last??r,b:r,r:.2,type:3}),v.last=_.held?r:null,a.push({a:r,b:d(r,f([-.45,1,.1]),1.5),r:.07,steel:!0},{a:d(r,f([-.45,1,.1]),1.4),b:d(r,f([-.45,1,.1]),5),r:.22,steel:!0})}else{let e=[t,_.held?2.85:3.9,n];_.held&&i.push({a:e,b:d(e,[0,1,0],1.5),r:.75,type:2}),a.push({a:e,b:d(e,[0,1,0],.001),r:.4,steel:!0},{a:d(e,[0,1,0],.3),b:d(e,f([.3,1,.2]),4),r:.12,steel:!0})}return{solid:i,seen:a}}(n*o);if(b.step(n,r),t){let e=y();b.draw({...e,fov:m.fov,tools:i,particles:_.particles,section:{on:h.on,z:h.z,sign:e.eye[2]>=h.z?1:-1}})}}function C(){let e=Math.max(1,Math.round(innerWidth*_.scale)),t=Math.max(1,Math.round(innerHeight*_.scale));(s.width!==e||s.height!==t)&&(s.width=e,s.height=t)}function w(e){let{eye:t,fwd:n,right:r,up:i}=y(),a=s.getBoundingClientRect(),o=(e.clientX-a.left)/a.width*2-1,c=(e.clientY-a.top)/a.height*2-1,u=f(d(d(n,r,o*m.fov*a.width/a.height),i,-c*m.fov));if(h.on&&Math.abs(m.el)<.5){let e=(h.z-t[2])/u[2];if(e>0){g.x=l(t[0]+u[0]*e,2,9),g.z=h.z;return}}let p=(3-t[1])/u[1];p>0&&(g.x=l(t[0]+u[0]*p,2,9),g.z=l(t[2]+u[2]*p,2,9))}function T(e){_.tool=e,_.held=!1,v.last=null,v.press=0;for(let t of document.querySelectorAll(`[data-tool]`))t.classList.toggle(`on`,t.dataset.tool===e)}function E(e=!h.on){h.on=e,c(`section`).classList.toggle(`on`,e),c(`plane`).disabled=!e,e?(m.el=.22,m.az=0):m.el=.85}function D(e=!_.particles){_.particles=e,c(`particles`).classList.toggle(`on`,e)}function O(){b.reset(),v.needle=4,v.press=0,v.last=null,x=0}var k=null;s.addEventListener(`pointerdown`,e=>{s.setPointerCapture(e.pointerId),e.button===0?(w(e),_.held=!0):k=[e.clientX,e.clientY]}),s.addEventListener(`pointermove`,e=>{k?(m.az-=(e.clientX-k[0])*.008,m.el=l(m.el+(e.clientY-k[1])*.006,.02,1.5),k=[e.clientX,e.clientY]):w(e)});for(let e of[`pointerup`,`pointercancel`])s.addEventListener(e,()=>{_.held=!1,k=null});s.addEventListener(`contextmenu`,e=>e.preventDefault()),s.addEventListener(`wheel`,e=>{e.preventDefault(),e.shiftKey&&h.on?(h.z=l(h.z+Math.sign(e.deltaY||e.deltaX)*.15,1.6,9.4),c(`plane`).value=h.z):m.dist=l(m.dist*Math.exp(e.deltaY*.001),4,24)},{passive:!1}),addEventListener(`keydown`,e=>{let t={Digit1:`needle`,Digit2:`fingers`,Digit3:`scalpel`,Digit4:`scoop`}[e.code];t?T(t):e.code===`KeyX`?E():e.code===`KeyP`?D():e.code===`KeyR`&&O()});for(let e of document.querySelectorAll(`[data-tool]`))e.onclick=()=>T(e.dataset.tool);c(`section`).onclick=()=>E(),c(`particles`).onclick=()=>D(),c(`reset`).onclick=()=>O(),c(`plane`).oninput=e=>{h.z=Number(e.target.value)};var A=0,j=16,M=0,N=0;function P(e){requestAnimationFrame(P);let t=A?Math.min(100,e-A):16;A=e,j+=(t-j)*.05,C(),S(t/1e3),M+=t,_.auto&&M>1500&&(M=0,j>33&&_.scale>.45?_.scale-=.1:j<19&&_.scale<1&&(_.scale+=.1)),++N%20==0&&b.stats().then(e=>{c(`stats`).textContent=`${Math.round(1e3/j)} fps · render ${Math.round(_.scale*100)}% · ${b.count.toLocaleString(`en`)} particles · pus out ${e.pus?Math.round(100*e.out/e.pus):0}% · torn ${e.torn}`})}(async function(d){let t=await navigator.gpu?.requestAdapter({powerPreference:`high-performance`});if(!t)throw Error(`WebGPU is not available in this browser`);let h=await t.requestDevice(),g=[];h.addEventListener(`uncapturederror`,e=>{g.push(e.error.message),console.error(e.error.message)});let u=d.getContext(`webgpu`),s=navigator.gpu.getPreferredCanvasFormat();u.configure({device:h,format:s,alphaMode:`opaque`});let f=function(){let e=[],t=12345,r=()=>(t=t*16807%0x7fffffff)/0x7fffffff,i=[];for(let e=0;e<17;e+=4)for(let t=0;t<49;t+=4)for(let n=0;n<49;n+=4)for(let r=0;r<64;r++){let a=n+(r&3),o=e+(r>>2&3),s=t+(r>>4);a<49&&o<17&&s<49&&i.push([2+(a+.5)*.14,.5+(o+.5)*.14,2+(s+.5)*.14])}for(let[t,a,o]of i){let i=t+(r()-.5)*.14*.3,s=a+(r()-.5)*.14*.3,c=o+(r()-.5)*.14*.3,l=((i-n.x)**2+(c-n.z)**2)/n.rx**2+(s-n.y)**2/n.ry**2<1,u=3-s;e.push([i,s,c,+!!l,u>1.95?0:u>.24?1:2])}let a=new Float32Array(e.length*36);return e.forEach(([e,t,n,r,i],o)=>{let s=o*36;a.set([e,t,n,r],s),a[s+7]=r===1?.76:1,a[s+20]=1,a[s+25]=1,a[s+30]=1,a.set([e,t,n,i],s+32)}),{data:a,count:e.length,pus:e.filter(e=>e[3]===1).length}}(),p=f.count,m=(e,t)=>h.createBuffer({size:e,usage:t}),{STORAGE:c,UNIFORM:l,COPY_DST:_,COPY_SRC:v,MAP_READ:y}=GPUBufferUsage,b=e[0]*e[1]*e[2],x=a[0]*a[1]*a[2],S=m(f.data.byteLength,c|_|v),C=m(b*16,c|_),w=m(b*16,c),T=m(x*24,c|_),E=m(32,c|_|v),D=m(32,_|y),O=new ArrayBuffer(240),k=new Float32Array(O),A=new Uint32Array(O),j=m(O.byteLength,l|_),M=new ArrayBuffer(64),N=new Float32Array(M),P=new Uint32Array(M),F=m(64,l|_),I=new Float32Array(64),L=m(I.byteLength,l|_),R=()=>h.createTexture({size:a,dimension:`3d`,format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),z=R(),B=R(),ee=h.createSampler({magFilter:`linear`,minFilter:`linear`}),V=async(e,t)=>{let n=h.createShaderModule({code:e,label:t}),r=(await n.getCompilationInfo()).messages.filter(e=>e.type===`error`);if(r.length)throw Error(t+`: `+r.map(e=>`${e.lineNum}:${e.linePos} ${e.message}`).join(`; `));return n},[H,U,W,G]=await Promise.all([V(`// MLS-MPM: кожа, гной и разорванная ткань — частицы на общей сетке. Никаких
// правил «под случай»: гной выходит туда, где его не держит материал.
// Единицы мм и секунды, плотность 1.

struct Particle { pos: vec4f, vel: vec4f, c0: vec4f, c1: vec4f, c2: vec4f, f0: vec4f, f1: vec4f, f2: vec4f, rest: vec4f }
// a.xyz, a.w — радиус; b.xyz, b.w — вид: 1 твёрдый, 2 выемка капсулой, 3 лезвие.
struct Shape { a: vec4f, b: vec4f, v: vec4f }
struct Params { dt: f32, count: u32, nx: u32, ny: u32, nz: u32, dx: f32, gravity: f32, floor: f32, side: vec4f, shapes: array<Shape, 4> }

@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var<storage, read_write> particles: array<Particle>;
@group(0) @binding(2) var<storage, read_write> mass: array<atomic<i32>>;
@group(0) @binding(3) var<storage, read_write> field: array<vec4f>;

const SKIN = 0u;
const PUS = 1u;
const TORN = 2u;
const DEAD = 3u;
const SCALE = 10000.0;
const I = mat3x3f(1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0);
// Слои: жировая клетчатка, дерма, эпидермис — модуль сдвига и объёмный.
const MU = array<f32, 3>(320.0, 620.0, 850.0);
const LAMBDA = array<f32, 3>(1300.0, 1400.0, 1700.0);
const PUS_BULK = 3400.0;
const PUS_VISCOSITY = 5.0;
const TORN_BULK = 280.0;
const TORN_VISCOSITY = 14.0;
// След ||F||², после которого ткань рвётся (покой — 3).
const TEAR = 14.0;
// Связки держат целую кожу на своём месте — поэтому вмятины расправляются.
const ANCHOR = 45.0;

struct Stencil { base: vec3i, fx: vec3f, w: array<vec3f, 3> }
fn stencil(pos: vec3f) -> Stencil {
  let x = pos / P.dx;
  let base = vec3i(floor(x - 0.5));
  let fx = x - vec3f(base);
  return Stencil(base, fx, array<vec3f, 3>(0.5 * (1.5 - fx) * (1.5 - fx), 0.75 - (fx - 1.0) * (fx - 1.0), 0.5 * (fx - 0.5) * (fx - 0.5)));
}
fn node(c: vec3i) -> i32 { return (c.z * i32(P.ny) + c.y) * i32(P.nx) + c.x; }

// Соседние по номеру частицы лежат рядом, поэтому группа сначала складывает
// вклады в своей быстрой памяти и только потом переносит в общую сетку: общие
// атомарные сложения на встроенной видеокарте в разы дороже.
const BOX = 6;
var<workgroup> local: array<atomic<i32>, 864>;

@compute @workgroup_size(64)
fn p2g(@builtin(global_invocation_id) id: vec3u, @builtin(local_invocation_index) lane: u32, @builtin(workgroup_id) group: vec3u) {
  let first = min(group.x * 64u + 21u, P.count - 1u);
  let origin = stencil(particles[first].pos.xyz).base - 1;
  if (id.x < P.count) { gather(id.x, origin); }
  workgroupBarrier();
  for (var n = lane; n < u32(BOX * BOX * BOX); n += 64u) {
    let rel = vec3i(i32(n) % BOX, (i32(n) / BOX) % BOX, i32(n) / (BOX * BOX));
    let weight = atomicLoad(&local[n * 4u + 3u]);
    if (weight == 0) { continue; }
    let at = node(origin + rel) * 4;
    atomicAdd(&mass[at], atomicLoad(&local[n * 4u]));
    atomicAdd(&mass[at + 1], atomicLoad(&local[n * 4u + 1u]));
    atomicAdd(&mass[at + 2], atomicLoad(&local[n * 4u + 2u]));
    atomicAdd(&mass[at + 3], weight);
  }
}

fn gather(index: u32, origin: vec3i) {
  let p = particles[index];
  let kind = u32(p.pos.w);
  if (kind == DEAD) { return; }
  var s = stencil(p.pos.xyz);
  let C = mat3x3f(p.c0.xyz, p.c1.xyz, p.c2.xyz);
  let J = p.vel.w;
  // Напряжение Кирхгофа: упругость у целой кожи, давление и вязкость у жидкого.
  var tau: mat3x3f;
  if (kind == SKIN) {
    let F = mat3x3f(p.f0.xyz, p.f1.xyz, p.f2.xyz);
    let layer = u32(p.rest.w);
    tau = (F * transpose(F) - I) * MU[layer] + I * (LAMBDA[layer] * log(max(J, 0.3)) / max(J, 0.45));
  } else {
    let pus = kind == PUS;
    var pressure = select(TORN_BULK, PUS_BULK, pus) * (1.0 - J);
    // Гной связный: от стенок не отрывается и пустот под крышкой не оставляет.
    if (pressure < 0.0) { pressure *= select(0.12, 0.7, pus); }
    tau = (I * -pressure + (C + transpose(C)) * select(TORN_VISCOSITY, PUS_VISCOSITY, pus)) * J;
  }
  let affine = C - tau * (P.dt * 4.0 / (P.dx * P.dx));
  // Тяжесть идёт через сетку: иначе ткань под гноем ей не сопротивляется.
  var velocity = p.vel.xyz;
  if (kind != SKIN) { velocity.y -= P.gravity * P.dt; }
  for (var i = 0; i < 3; i++) {
    for (var j = 0; j < 3; j++) {
      for (var k = 0; k < 3; k++) {
        let cell = s.base + vec3i(i, j, k);
        let weight = s.w[i].x * s.w[j].y * s.w[k].z;
        let dpos = (vec3f(f32(i), f32(j), f32(k)) - s.fx) * P.dx;
        let momentum = (velocity + affine * dpos) * weight;
        let value = vec4i(vec4f(momentum, weight) * SCALE);
        let rel = cell - origin;
        if (all(rel >= vec3i(0)) && all(rel < vec3i(BOX))) {
          let at = ((rel.z * BOX + rel.y) * BOX + rel.x) * 4;
          atomicAdd(&local[at], value.x);
          atomicAdd(&local[at + 1], value.y);
          atomicAdd(&local[at + 2], value.z);
          atomicAdd(&local[at + 3], value.w);
        } else {
          // Частица далеко ушла от соседей по номеру: сразу в общую сетку.
          let at = node(cell) * 4;
          atomicAdd(&mass[at], value.x);
          atomicAdd(&mass[at + 1], value.y);
          atomicAdd(&mass[at + 2], value.z);
          atomicAdd(&mass[at + 3], value.w);
        }
      }
    }
  }
}

// Расстояние до капсулы (отрицательное внутри) и направление наружу.
fn capsule(p: vec3f, a: vec3f, b: vec3f, r: f32) -> vec4f {
  let ab = b - a;
  let t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0);
  let d = p - a - ab * t;
  let len = length(d);
  return vec4f(select(vec3f(0.0, 1.0, 0.0), d / len, len > 1e-5), len - r);
}

@compute @workgroup_size(64)
fn update(@builtin(global_invocation_id) id: vec3u) {
  let n = P.nx * P.ny * P.nz;
  if (id.x >= n) { return; }
  let at = i32(id.x) * 4;
  let m = f32(atomicLoad(&mass[at + 3])) / SCALE;
  if (m <= 0.0005) { field[id.x] = vec4f(0.0); return; }
  var v = vec3f(f32(atomicLoad(&mass[at])), f32(atomicLoad(&mass[at + 1])), f32(atomicLoad(&mass[at + 2]))) / SCALE / m;
  let cell = vec3u(id.x % P.nx, (id.x / P.nx) % P.ny, id.x / (P.nx * P.ny));
  let pos = vec3f(cell) * P.dx;
  v *= 1.0 - 2.0 * P.dt;
  for (var i = 0; i < 4; i++) {
    let shape = P.shapes[i];
    if (shape.b.w != 1.0) { continue; }
    let d = capsule(pos, shape.a.xyz, shape.b.xyz, shape.a.w);
    if (d.w >= 0.0) { continue; }
    var relative = v - shape.v.xyz;
    let into = dot(relative, d.xyz);
    if (into < 0.0) { relative -= d.xyz * into; }
    relative += d.xyz * max(0.0, min(-d.w * 6.0, 2.0) - max(into, 0.0));
    v = relative + shape.v.xyz;
  }
  // Снизу кость, по краям лоскут держит остальная кожа.
  if (pos.y <= P.floor) { v = vec3f(0.0); }
  if (pos.y < P.floor + 2.3 && (pos.x < P.side.x || pos.x > P.side.y || pos.z < P.side.z || pos.z > P.side.w)) { v = vec3f(0.0); }
  if (cell.x < 2u) { v.x = max(v.x, 0.0); }
  if (cell.x > P.nx - 3u) { v.x = min(v.x, 0.0); }
  if (cell.z < 2u) { v.z = max(v.z, 0.0); }
  if (cell.z > P.nz - 3u) { v.z = min(v.z, 0.0); }
  if (cell.y > P.ny - 3u) { v.y = min(v.y, 0.0); }
  let speed = length(v);
  if (speed > 60.0) { v *= 60.0 / speed; }
  field[id.x] = vec4f(v, m);
}

@compute @workgroup_size(64)
fn g2p(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= P.count) { return; }
  var p = particles[id.x];
  var kind = u32(p.pos.w);
  if (kind == DEAD) { return; }
  var s = stencil(p.pos.xyz);
  var v = vec3f(0.0);
  var B = mat3x3f(vec3f(0.0), vec3f(0.0), vec3f(0.0));
  for (var i = 0; i < 3; i++) {
    for (var j = 0; j < 3; j++) {
      for (var k = 0; k < 3; k++) {
        let weight = s.w[i].x * s.w[j].y * s.w[k].z;
        let dpos = (vec3f(f32(i), f32(j), f32(k)) - s.fx) * P.dx;
        let g = field[node(s.base + vec3i(i, j, k))].xyz * weight;
        v += g;
        B += mat3x3f(g * dpos.x, g * dpos.y, g * dpos.z);
      }
    }
  }
  let C = B * (4.0 / (P.dx * P.dx));
  var x = clamp(p.pos.xyz + v * P.dt, vec3f(P.dx * 1.5), (vec3f(f32(P.nx), f32(P.ny), f32(P.nz)) - 2.5) * P.dx);
  // Ниже кости дороги нет никому.
  if (x.y < P.floor) { x.y = P.floor; v.y = max(v.y, 0.0); }
  var J = p.vel.w;
  if (kind == SKIN) {
    var F = (I + C * P.dt) * mat3x3f(p.f0.xyz, p.f1.xyz, p.f2.xyz);
    J = determinant(F);
    // Сильнее этого ткань не сжать: дальше она только расползается.
    if (J < 0.45) { let grow = pow(0.45 / max(J, 0.05), 1.0 / 3.0); F = mat3x3f(F[0] * grow, F[1] * grow, F[2] * grow); J = determinant(F); }
    // Рвётся ткань от растяжения, не от сжатия.
    let stretch = dot(F[0], F[0]) + dot(F[1], F[1]) + dot(F[2], F[2]);
    if (stretch > TEAR || J > 3.0) { kind = TORN; J = 1.0; }
    p.f0 = vec4f(F[0], 0.0);
    p.f1 = vec4f(F[1], 0.0);
    p.f2 = vec4f(F[2], 0.0);
  } else {
    J = clamp(J * (1.0 + P.dt * (C[0].x + C[1].y + C[2].z)), 0.6, 1.5);
  }
  for (var i = 0; i < 4; i++) {
    let shape = P.shapes[i];
    if (shape.b.w == 1.0) {
      let d = capsule(x, shape.a.xyz, shape.b.xyz, shape.a.w);
      // Кожу выталкивает только из глубины: прямой перенос частиц она не «помнит» и остаётся вмятой.
      let slack = select(0.0, 0.18, kind == SKIN);
      if (d.w < -slack) { x += d.xyz * (-d.w - slack); }
    } else if (shape.b.w == 2.0 && kind != PUS) {
      if (capsule(x, shape.a.xyz, shape.b.xyz, shape.a.w).w < 0.0) { kind = DEAD; }
    } else if (shape.b.w == 3.0 && kind != PUS) {
      // Лезвие — тонкая стенка под прошедшим отрезком.
      let flat = vec3f(x.x, 0.0, x.z);
      let d = capsule(flat, vec3f(shape.a.x, 0.0, shape.a.z), vec3f(shape.b.x, 0.0, shape.b.z), shape.a.w);
      if (d.w < 0.0 && x.y > min(shape.a.y, shape.b.y)) { kind = DEAD; }
    }
  }
  if (kind == SKIN) { v += (p.rest.xyz - x) * (ANCHOR * P.dt); }
  p.pos = vec4f(x, f32(kind));
  p.vel = vec4f(v, J);
  p.c0 = vec4f(C[0], 0.0);
  p.c1 = vec4f(C[1], 0.0);
  p.c2 = vec4f(C[2], 0.0);
  particles[id.x] = p;
}
`,`mpm`),V(`// Частицы → объёмное поле для картинки. Всё, что видно, берётся из тех же
// частиц, что и в физике: другой модели кожи нет.

struct Particle { pos: vec4f, vel: vec4f, c0: vec4f, c1: vec4f, c2: vec4f, f0: vec4f, f1: vec4f, f2: vec4f, rest: vec4f }
struct Params { count: u32, nx: u32, ny: u32, nz: u32, h: f32, norm: f32, a: f32, b: f32, cavity: vec4f, radii: vec4f }

@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var<storage, read> particles: array<Particle>;
@group(0) @binding(2) var<storage, read_write> cells: array<atomic<i32>>;
@group(0) @binding(3) var first: texture_storage_3d<rgba16float, write>;
@group(0) @binding(4) var second: texture_storage_3d<rgba16float, write>;
@group(0) @binding(5) var<storage, read_write> tally: array<atomic<u32>>;
@group(0) @binding(2) var<storage, read_write> ready: array<i32>;

const SCALE = 2048.0;

// Как и в физике: сначала в быстрой памяти группы, потом в общее поле.
const BOX = 8;
var<workgroup> local: array<atomic<i32>, 3072>;

fn corner(p: vec3f) -> vec3i { return vec3i(floor(p / P.h - 1.0)); }
fn address(c: vec3i) -> i32 { return ((c.z * i32(P.ny) + c.y) * i32(P.nx) + c.x) * 6; }

@compute @workgroup_size(64)
fn splat(@builtin(global_invocation_id) id: vec3u, @builtin(local_invocation_index) lane: u32, @builtin(workgroup_id) group: vec3u) {
  let size = vec3i(i32(P.nx), i32(P.ny), i32(P.nz));
  let first = min(group.x * 64u + 21u, P.count - 1u);
  let origin = corner(particles[first].pos.xyz) - 2;
  if (id.x < P.count) { gather(id.x, origin, size); }
  workgroupBarrier();
  for (var n = lane; n < u32(BOX * BOX * BOX); n += 64u) {
    if (atomicLoad(&local[n * 6u]) == 0) { continue; }
    let c = origin + vec3i(i32(n) % BOX, (i32(n) / BOX) % BOX, i32(n) / (BOX * BOX));
    let at = address(c);
    for (var k = 0; k < 6; k++) { atomicAdd(&cells[at + k], atomicLoad(&local[i32(n) * 6 + k])); }
  }
}

fn gather(index: u32, origin: vec3i, size: vec3i) {
  let p = particles[index];
  let kind = u32(p.pos.w);
  if (kind == 3u) { return; }
  let x = p.pos.xyz / P.h - 0.5;
  let base = vec3i(floor(x - 0.5));
  let fx = x - vec3f(base);
  var w = array<vec3f, 3>(0.5 * (1.5 - fx) * (1.5 - fx), 0.75 - (fx - 1.0) * (fx - 1.0), 0.5 * (fx - 0.5) * (fx - 0.5));
  for (var i = 0; i < 3; i++) {
    for (var j = 0; j < 3; j++) {
      for (var k = 0; k < 3; k++) {
        let c = base + vec3i(i, j, k);
        if (any(c < vec3i(0)) || any(c >= size)) { continue; }
        let weight = w[i].x * w[j].y * w[k].z * SCALE;
        var value = array<i32, 6>(i32(weight), 0, 0, i32(weight * p.rest.x), i32(weight * p.rest.y), i32(weight * p.rest.z));
        if (kind == 1u) { value[1] = value[0]; }
        if (kind == 2u) { value[2] = value[0]; }
        let rel = c - origin;
        if (all(rel >= vec3i(0)) && all(rel < vec3i(BOX))) {
          let at = ((rel.z * BOX + rel.y) * BOX + rel.x) * 6;
          for (var n = 0; n < 6; n++) { if (value[n] != 0) { atomicAdd(&local[at + n], value[n]); } }
        } else {
          let at = address(c);
          for (var n = 0; n < 6; n++) { if (value[n] != 0) { atomicAdd(&cells[at + n], value[n]); } }
        }
      }
    }
  }
}

@compute @workgroup_size(4, 4, 4)
fn resolve(@builtin(global_invocation_id) id: vec3u) {
  let size = vec3i(i32(P.nx), i32(P.ny), i32(P.nz));
  let c = vec3i(id);
  if (any(c >= size)) { return; }
  // Лёгкое сглаживание по соседям: поверхность не рябит отдельными частицами.
  var sum: array<f32, 6>;
  var around = array<vec3i, 7>(vec3i(0), vec3i(1, 0, 0), vec3i(-1, 0, 0), vec3i(0, 1, 0), vec3i(0, -1, 0), vec3i(0, 0, 1), vec3i(0, 0, -1));
  for (var n = 0; n < 7; n++) {
    let q = clamp(c + around[n], vec3i(0), size - 1);
    let at = ((q.z * size.y + q.y) * size.x + q.x) * 6;
    let weight = select(1.0, 2.0, n == 0) / 8.0;
    for (var k = 0; k < 6; k++) { sum[k] += f32(ready[at + k]) * weight; }
  }
  let unit = 1.0 / (SCALE * P.norm);
  textureStore(first, c, vec4f(sum[0], sum[1], sum[2], 0.0) * unit);
  textureStore(second, c, vec4f(sum[3], sum[4], sum[5], 0.0) * unit);
}

// Счётчики для проверки: гной всего, гной вне полости, разорвано, вынуто.
@compute @workgroup_size(64)
fn count(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= P.count) { return; }
  let p = particles[id.x];
  let kind = u32(p.pos.w);
  if (kind == 1u) {
    atomicAdd(&tally[0], 1u);
    let q = (p.pos.xyz - P.cavity.xyz) / P.radii.xyz;
    if (dot(q, q) > 2.6 || p.pos.y > P.cavity.w + 0.3) { atomicAdd(&tally[1], 1u); }
    if (p.pos.y > P.cavity.w + 0.02) { atomicAdd(&tally[4], 1u); }
  }
  if (kind == 2u) { atomicAdd(&tally[2], 1u); }
  if (kind == 3u) { atomicAdd(&tally[3], 1u); }
}
`,`splat`),V(`// Картинка — луч по тому же объёму, что и физика. Разрез — просто плоскость,
// дальше которой луч не берёт: внутри видно всё, что там есть на самом деле.

struct Shape { a: vec4f, b: vec4f, v: vec4f }
struct View { eye: vec4f, right: vec4f, up: vec4f, fwd: vec4f, size: vec4f, box: vec4f, clip: vec4f, tools: array<Shape, 3> }

@group(0) @binding(0) var<uniform> V: View;
@group(0) @binding(1) var first: texture_3d<f32>;
@group(0) @binding(2) var second: texture_3d<f32>;
@group(0) @binding(3) var smp: sampler;

@vertex
fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0);
}

fn A(p: vec3f) -> vec4f { return textureSampleLevel(first, smp, p / V.box.xyz, 0.0); }
fn B(p: vec3f) -> vec3f { return textureSampleLevel(second, smp, p / V.box.xyz, 0.0).xyz; }

fn hash(p: vec3f) -> f32 {
  var q = fract(p * 0.3183099 + vec3f(0.11, 0.17, 0.13));
  q *= 17.0;
  return fract(q.x * q.y * q.z * (q.x + q.y + q.z));
}
fn noise(p: vec3f) -> f32 {
  let i = floor(p);
  var f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3f(1, 0, 0)), f.x), mix(hash(i + vec3f(0, 1, 0)), hash(i + vec3f(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3f(0, 0, 1)), hash(i + vec3f(1, 0, 1)), f.x), mix(hash(i + vec3f(0, 1, 1)), hash(i + vec3f(1, 1, 1)), f.x), f.y), f.z);
}

// Поры: по одной в случайных клетках, круглые.
fn pore(p: vec2f) -> f32 {
  let cell = floor(p);
  var d = 9.0;
  for (var i = -1; i <= 1; i++) {
    for (var j = -1; j <= 1; j++) {
      let c = cell + vec2f(f32(i), f32(j));
      let at = c + vec2f(hash(vec3f(c, 1.0)), hash(vec3f(c, 2.0)));
      if (hash(vec3f(c, 3.0)) > 0.45) { d = min(d, length(p - at) / (0.1 + 0.1 * hash(vec3f(c, 4.0)))); }
    }
  }
  return 1.0 - smoothstep(0.5, 1.3, d);
}

fn background(d: vec3f) -> vec3f { return mix(vec3f(0.006, 0.014, 0.019), vec3f(0.016, 0.032, 0.042), clamp(d.y * 0.5 + 0.5, 0.0, 1.0)); }

fn capsuleHit(ro: vec3f, rd: vec3f, pa: vec3f, pb: vec3f, r: f32) -> f32 {
  let ba = pb - pa;
  let oa = ro - pa;
  let baba = dot(ba, ba);
  let bard = dot(ba, rd);
  let baoa = dot(ba, oa);
  let rdoa = dot(rd, oa);
  let a = baba - bard * bard;
  let b = baba * rdoa - baoa * bard;
  let c = baba * dot(oa, oa) - baoa * baoa - r * r * baba;
  var h = b * b - a * c;
  if (h < 0.0) { return -1.0; }
  let t = (-b - sqrt(h)) / a;
  let y = baoa + t * bard;
  if (y > 0.0 && y < baba) { return t; }
  let oc = select(ro - pb, oa, y <= 0.0);
  let bb = dot(rd, oc);
  h = bb * bb - (dot(oc, oc) - r * r);
  if (h < 0.0) { return -1.0; }
  return -bb - sqrt(h);
}

fn normalAt(p: vec3f) -> vec3f {
  let e = V.box.w;
  let g = vec3f(A(p + vec3f(e, 0, 0)).x - A(p - vec3f(e, 0, 0)).x, A(p + vec3f(0, e, 0)).x - A(p - vec3f(0, e, 0)).x, A(p + vec3f(0, 0, e)).x - A(p - vec3f(0, 0, e)).x);
  return -normalize(g + vec3f(0.0, 1e-5, 0.0));
}

const LIGHT = vec3f(0.42, 0.82, 0.39);

fn shadow(p: vec3f) -> f32 {
  var sum = 0.0;
  for (var i = 1; i < 12; i++) { sum += clamp(A(p + LIGHT * (f32(i) * 0.17)).x - 0.25, 0.0, 1.0); }
  return clamp(1.0 - sum * 0.45, 0.25, 1.0);
}

fn lit(albedo: vec3f, n: vec3f, rd: vec3f, gloss: f32, shine: f32, sh: f32, ao: f32, scatter: vec3f) -> vec3f {
  let wrap = clamp((dot(n, LIGHT) + 0.45) / 1.45, 0.0, 1.0);
  let diffuse = albedo * (vec3f(1.55, 1.45, 1.36) * wrap * mix(0.45, 1.0, sh) + vec3f(0.32, 0.37, 0.44) * (0.7 + 0.3 * n.y) * ao);
  let half = normalize(LIGHT - rd);
  let spec = pow(max(dot(n, half), 0.0), shine) * gloss * sh;
  let fresnel = pow(1.0 - max(dot(n, -rd), 0.0), 4.0) * gloss * 0.25;
  return diffuse + scatter * pow(1.0 - abs(dot(n, LIGHT)), 2.0) + vec3f(spec) + vec3f(0.35, 0.42, 0.5) * fresnel;
}

fn surface(p: vec3f, rd: vec3f) -> vec3f {
  var n = normalAt(p);
  let a = A(p - n * V.box.w);
  let density = max(a.x, 0.05);
  let pus = clamp(a.y / density, 0.0, 1.0);
  let torn = clamp(a.z / density, 0.0, 1.0);
  let rest = B(p - n * V.box.w) / density;
  // Рельеф кожи держится за материал и тянется вместе с ним.
  let grain = vec3f(noise(rest * 9.0), noise(rest * 9.0 + 7.3), noise(rest * 9.0 + 3.1)) - 0.5;
  let fine = vec3f(noise(rest * 27.0), noise(rest * 27.0 + 5.1), noise(rest * 27.0 + 9.7)) - 0.5;
  n = normalize(n + (grain * 0.28 + fine * 0.22) * (1.0 - pus));
  let pores = pore(rest.xz * 3.4);
  let mottle = noise(rest * 1.7);
  var skin = mix(vec3f(0.52, 0.23, 0.16), vec3f(0.6, 0.3, 0.22), mottle);
  skin *= 1.0 - 0.3 * pores;
  // Что под кожей, то и просвечивает: гной желтит тонкую крышку и краснит вокруг.
  let below = A(p - n * 0.22).y;
  let deep = A(p - n * 0.55).y + A(p - n * 0.95).y;
  skin = mix(skin, vec3f(0.5, 0.07, 0.05), clamp(deep * 0.7, 0.0, 0.75));
  skin = mix(skin, vec3f(0.78, 0.55, 0.2), clamp((below - 0.15) * 0.9, 0.0, 0.7));
  let flesh = vec3f(0.3, 0.015, 0.012) * (0.7 + 0.6 * noise(rest * 14.0));
  var albedo = mix(skin, flesh, torn);
  let matter = vec3f(0.74, 0.55, 0.14) * (0.8 + 0.35 * noise(rest * 4.0)) + vec3f(0.08, 0.07, 0.03) * noise(rest * 19.0);
  albedo = mix(albedo, matter, smoothstep(0.25, 0.7, pus));
  let ao = clamp(1.0 - (A(p + n * 0.22).x * 0.55 + A(p + n * 0.5).x * 0.4), 0.3, 1.0);
  let wet = max(smoothstep(0.25, 0.7, pus), torn);
  return lit(albedo, n, rd, mix(0.11, 0.55, wet), mix(28.0, 110.0, wet), shadow(p), ao, mix(vec3f(0.12, 0.02, 0.01), vec3f(0.1, 0.07, 0.0), pus));
}

// Срез: слои различимы по тому, откуда ткань родом, а не по тому, где она сейчас.
fn section(p: vec3f) -> vec3f {
  let a = A(p);
  let density = max(a.x, 0.05);
  let pus = clamp(a.y / density, 0.0, 1.0);
  let torn = clamp(a.z / density, 0.0, 1.0);
  let rest = B(p) / density;
  let depth = V.clip.w - rest.y;
  let fibres = noise(rest * vec3f(5.0, 17.0, 5.0));
  var color = mix(vec3f(0.56, 0.16, 0.14), vec3f(0.66, 0.27, 0.22), fibres);
  if (depth < 0.24) { color = mix(vec3f(0.62, 0.3, 0.2), vec3f(0.74, 0.43, 0.31), noise(rest * 12.0)); }
  let lobules = noise(rest * 4.2);
  color = mix(color, mix(vec3f(0.78, 0.55, 0.2), vec3f(0.62, 0.34, 0.12), smoothstep(0.45, 0.6, lobules)), smoothstep(1.9, 2.1, depth));
  color = mix(color, vec3f(0.26, 0.008, 0.008), smoothstep(0.2, 0.6, torn));
  color = mix(color, vec3f(0.86, 0.72, 0.25) * (0.85 + 0.25 * noise(rest * 6.0)), smoothstep(0.3, 0.65, pus));
  // Тонкая тёмная кромка, чтобы граница читалась.
  return color * mix(0.55, 1.0, smoothstep(0.5, 0.75, a.x));
}

@fragment
fn fs(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let uv = at.xy / V.size.xy * 2.0 - 1.0;
  let ro = V.eye.xyz;
  let rd = normalize(V.fwd.xyz + V.right.xyz * (uv.x * V.size.z * V.size.x / V.size.y) - V.up.xyz * (uv.y * V.size.z));
  let inv = 1.0 / rd;
  let lo = -ro * inv;
  let hi = (V.box.xyz - ro) * inv;
  var t0 = max(max(max(min(lo.x, hi.x), min(lo.y, hi.y)), min(lo.z, hi.z)), 0.0);
  var t1 = min(min(max(lo.x, hi.x), max(lo.y, hi.y)), max(lo.z, hi.z));
  var cut = false;
  if (V.clip.y > 0.5) {
    // Остаётся сторона (z − плоскость)·знак ≤ 0.
    let outside = (ro.z - V.clip.x) * V.clip.z > 0.0;
    let meet = (V.clip.x - ro.z) * inv.z;
    if (outside) {
      if (meet <= 0.0) { t1 = -1.0; } else if (meet > t0) { t0 = meet; cut = true; }
    } else if (meet > 0.0) { t1 = min(t1, meet); }
  }
  var color = background(rd);
  var hit = 1e9;
  if (t1 > t0) {
    let h = V.box.w;
    var t = t0 + 1e-3;
    var previous = t0;
    var d = A(ro + rd * t).x;
    if (d > 0.5 && cut) {
      color = section(ro + rd * t);
      hit = t0;
    } else {
      for (var i = 0; i < 260 && t < t1; i++) {
        if (d > 0.5) {
          var near = previous;
          var far = t;
          for (var k = 0; k < 5; k++) {
            let mid = (near + far) * 0.5;
            if (A(ro + rd * mid).x > 0.5) { far = mid; } else { near = mid; }
          }
          color = surface(ro + rd * far, rd);
          hit = far;
          break;
        }
        previous = t;
        t += select(h * 1.6, h * 0.7, d > 0.02);
        d = A(ro + rd * t).x;
      }
    }
  }
  // Инструменты.
  for (var i = 0; i < 3; i++) {
    let tool = V.tools[i];
    if (tool.a.w <= 0.0) { continue; }
    let t = capsuleHit(ro, rd, tool.a.xyz, tool.b.xyz, tool.a.w);
    if (t > 0.0 && t < hit) {
      let q = ro + rd * t;
      let axis = tool.b.xyz - tool.a.xyz;
      let k = clamp(dot(q - tool.a.xyz, axis) / dot(axis, axis), 0.0, 1.0);
      let n = normalize(q - tool.a.xyz - axis * k);
      let steel = tool.b.w > 1.5;
      color = lit(select(vec3f(0.09, 0.2, 0.34), vec3f(0.3, 0.33, 0.36), steel), n, rd, select(0.25, 1.2, steel), select(30.0, 70.0, steel), 1.0, 1.0, vec3f(0.0));
      hit = t;
    }
  }
  return vec4f(pow(color / (color * 0.28 + 0.86), vec3f(1.0 / 2.2)), 1.0);
}
`,`render`),V(`// Отладочный вид: сами частицы точками.

struct Particle { pos: vec4f, vel: vec4f, c0: vec4f, c1: vec4f, c2: vec4f, f0: vec4f, f1: vec4f, f2: vec4f, rest: vec4f }
struct Shape { a: vec4f, b: vec4f, v: vec4f }
struct View { eye: vec4f, right: vec4f, up: vec4f, fwd: vec4f, size: vec4f, box: vec4f, clip: vec4f, tools: array<Shape, 3> }

@group(0) @binding(0) var<uniform> V: View;
@group(0) @binding(1) var<storage, read> particles: array<Particle>;

struct Out { @builtin(position) at: vec4f, @location(0) color: vec3f, @location(1) corner: vec2f }

@vertex
fn vs(@builtin(vertex_index) i: u32, @builtin(instance_index) n: u32) -> Out {
  var corners = array<vec2f, 6>(vec2f(-1, -1), vec2f(1, -1), vec2f(-1, 1), vec2f(-1, 1), vec2f(1, -1), vec2f(1, 1));
  let p = particles[n];
  let kind = u32(p.pos.w);
  var out: Out;
  let hidden = kind == 3u || (V.clip.y > 0.5 && (p.pos.z - V.clip.x) * V.clip.z > 0.0);
  let corner = corners[i];
  let world = p.pos.xyz + (V.right.xyz * corner.x + V.up.xyz * corner.y) * 0.062;
  let rel = world - V.eye.xyz;
  let z = dot(rel, V.fwd.xyz);
  out.at = vec4f(dot(rel, V.right.xyz) / (V.size.z * V.size.x / V.size.y), dot(rel, V.up.xyz) / V.size.z, z * z / 100.0, z);
  if (hidden) { out.at = vec4f(2.0, 2.0, 2.0, 1.0); }
  var color = array<vec3f, 3>(vec3f(0.85, 0.5, 0.42), vec3f(0.95, 0.8, 0.2), vec3f(0.6, 0.04, 0.04))[min(kind, 2u)];
  // У кожи по цвету видно, насколько она сжата или растянута.
  if (kind == 0u) { color = mix(color, vec3f(0.2, 0.45, 0.95), clamp((1.0 - p.vel.w) * 6.0, 0.0, 1.0)); }
  out.color = color * (0.55 + 0.45 * fract(p.rest.y * 3.57));
  out.corner = corner;
  return out;
}

@fragment
fn fs(in: Out) -> @location(0) vec4f {
  if (dot(in.corner, in.corner) > 1.0) { discard; }
  return vec4f(in.color, 1.0);
}
`,`points`)]),K=(e,t,n)=>{let r=h.createComputePipeline({label:t,layout:`auto`,compute:{module:e,entryPoint:t}});return{pipeline:r,group:h.createBindGroup({layout:r.getBindGroupLayout(0),entries:n.map(([e,t])=>({binding:e,resource:t}))})}},q=e=>({buffer:e}),te=K(H,`p2g`,[[0,q(j)],[1,q(S)],[2,q(C)]]),ne=K(H,`update`,[[0,q(j)],[2,q(C)],[3,q(w)]]),re=K(H,`g2p`,[[0,q(j)],[1,q(S)],[3,q(w)]]),J=K(U,`splat`,[[0,q(F)],[1,q(S)],[2,q(T)]]),Y=K(U,`resolve`,[[0,q(F)],[2,q(T)],[3,z.createView()],[4,B.createView()]]),X=K(U,`count`,[[0,q(F)],[1,q(S)],[5,q(E)]]),Z=h.createRenderPipeline({layout:`auto`,vertex:{module:W},fragment:{module:W,targets:[{format:s}]}}),ie=h.createBindGroup({layout:Z.getBindGroupLayout(0),entries:[{binding:0,resource:q(L)},{binding:1,resource:z.createView()},{binding:2,resource:B.createView()},{binding:3,resource:ee}]}),ae=h.createRenderPipeline({layout:`auto`,vertex:{module:G},fragment:{module:G,targets:[{format:s}]},depthStencil:{format:`depth24plus`,depthWriteEnabled:!0,depthCompare:`less`}}),oe=h.createBindGroup({layout:ae.getBindGroupLayout(0),entries:[{binding:0,resource:q(L)},{binding:1,resource:q(S)}]}),Q=null;P.set([p,...a]),N.set([r,(r/.14)**3,0,0,n.x,n.y,n.z,3,n.rx,n.ry,n.rx,0],4),h.queue.writeBuffer(F,0,M);function se(t,n=[]){if(!t)return;k[0]=o,A[1]=p,A.set(e,2),k[5]=.25,k[6]=120,k[7]=.56,k.set([2.2,8.8,2.2,8.8],8),k.fill(0,12),n.slice(0,4).forEach((e,t)=>k.set([...e.a,e.r,...e.b,e.type,...e.v??[0,0,0],0],12+t*12)),h.queue.writeBuffer(j,0,O);let r=h.createCommandEncoder(),i=Math.ceil(p/64),a=Math.ceil(b/64);for(let e=0;e<t;e++){r.clearBuffer(C);let e=r.beginComputePass();for(let[t,n]of[[te,i],[ne,a],[re,i]])e.setPipeline(t.pipeline),e.setBindGroup(0,t.group),e.dispatchWorkgroups(n);e.end()}h.queue.submit([r.finish()])}let $=!1,ce={pus:f.pus,out:0,torn:0,dead:0,above:0};function le(){h.queue.writeBuffer(S,0,f.data);for(let e=0;e<10;e++)se(10)}return le(),{device:h,count:p,step:se,draw:function(e){I.fill(0),I.set([...e.eye,0,...e.right,0,...e.up,0,...e.fwd,0,d.width,d.height,e.fov,0,...i,r,e.section.z,+!!e.section.on,e.section.sign,3]),e.tools.slice(0,3).forEach((e,t)=>I.set([...e.a,e.r,...e.b,e.steel?2:1,0,0,0,0],28+t*12)),h.queue.writeBuffer(L,0,I);let t=h.createCommandEncoder(),n=u.getCurrentTexture().createView();if(e.particles){(Q?.width!==d.width||Q?.height!==d.height)&&(Q?.destroy(),Q=h.createTexture({size:[d.width,d.height],format:`depth24plus`,usage:GPUTextureUsage.RENDER_ATTACHMENT}));let e=t.beginRenderPass({colorAttachments:[{view:n,loadOp:`clear`,storeOp:`store`,clearValue:[.07,.13,.16,1]}],depthStencilAttachment:{view:Q.createView(),depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`}});e.setPipeline(ae),e.setBindGroup(0,oe),e.draw(6,p),e.end()}else{t.clearBuffer(T);let e=t.beginComputePass();e.setPipeline(J.pipeline),e.setBindGroup(0,J.group),e.dispatchWorkgroups(Math.ceil(p/64)),e.setPipeline(Y.pipeline),e.setBindGroup(0,Y.group),e.dispatchWorkgroups(...a.map(e=>Math.ceil(e/4))),e.end();let r=t.beginRenderPass({colorAttachments:[{view:n,loadOp:`clear`,storeOp:`store`}]});r.setPipeline(Z),r.setBindGroup(0,ie),r.draw(3),r.end()}h.queue.submit([t.finish()])},stats:async function(){if($)return ce;$=!0,h.queue.writeBuffer(E,0,new Uint32Array(8));let e=h.createCommandEncoder(),t=e.beginComputePass();t.setPipeline(X.pipeline),t.setBindGroup(0,X.group),t.dispatchWorkgroups(Math.ceil(p/64)),t.end(),e.copyBufferToBuffer(E,0,D,0,32),h.queue.submit([e.finish()]),await D.mapAsync(GPUMapMode.READ);let[n,r,i,a,o]=new Uint32Array(D.getMappedRange().slice(0));return D.unmap(),$=!1,ce={pus:n,out:r,torn:i,dead:a,above:o}},reset:le,dump:async function(){let e=m(f.data.byteLength,_|y),t=h.createCommandEncoder();t.copyBufferToBuffer(S,0,e,0,f.data.byteLength),h.queue.submit([t.finish()]),await e.mapAsync(GPUMapMode.READ);let n=new Float32Array(e.getMappedRange().slice(0));return e.destroy(),n},errors:g,idle:()=>h.queue.onSubmittedWorkDone()}})(s).then(e=>{b=e,T(_.tool),C(),requestAnimationFrame(P),window.__sb={world:b,camera:m,section:h,cursor:g,state:_,choose:T,toggleSection:E,toggleParticles:D,reset:O,tick:S,at(e,t){g.x=e,g.z=t},press(e=!0){_.held=e},async run(e){for(let t=0;t<e;t+=10*o)S(10*o,!1);return C(),S(0),await b.idle(),b.stats()}}}).catch(e=>{c(`stats`).textContent=e.message,console.error(e)});