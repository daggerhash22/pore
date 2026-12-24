const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./h1-C1GVEQUr.js","./OrbitControls-CSO1e6Ua.js"])))=>i.map(i=>d[i]);
import{$ as d,A as or,At as sr,B as cr,C as i,Ct as a,D as o,Dt as s,E as c,Et as l,F as u,G as e,H as f,I as p,J as m,K as h,L as g,M as _,N as v,O as y,Ot as b,P as x,Q as S,S as C,St as w,T,Tt as E,U as D,V as O,W as k,X as A,Y as j,_ as M,_t as N,a as P,at as F,b as I,c as L,ct as R,d as z,dt as B,et as V,ft as H,g as U,gt as W,h as G,ht as ee,i as K,j as te,jt as ne,k as re,kt as q,l as ie,lt as ae,m as oe,mt as se,n as ce,nt as le,o as ue,q as de,r as fe,rt as pe,s as me,st,t as ge,u as _e,ut,v as tt,vt as nt,w as rt,wt as it,x as at,xt as ot,y as he,yt as ct,z as lt}from"./OrbitControls-CSO1e6Ua.js";var et=Math.PI/180,J=(e,t=0,n=1)=>e<t?t:e>n?n:e,Y=(e,t,n)=>e+(t-e)*n,X=(e,t,n)=>{let r=J((n-e)/(t-e));return r*r*(3-2*r)},Z=(e,t)=>Math.exp(e*e*-.5/(t*t)),dt=(e,t,n,r=n)=>Math.exp(-.5*(e*e/(n*n)+t*t/(r*r)));function ft(e){let t=e.length,n=Array(t),r=t=>(e[t+1][1]-e[t][1])/(e[t+1][0]-e[t][0]);for(let e=0;e<t;e++)if(e===0)n[e]=r(0);else if(e===t-1)n[e]=r(t-2);else{let t=r(e-1),i=r(e);n[e]=t*i<=0?0:2*t*i/(t+i)}return r=>{if(r<=e[0][0])return e[0][1];if(r>=e[t-1][0])return e[t-1][1];let i=1;for(;e[i][0]<r;)i++;let[a,o]=e[i-1],[s,c]=e[i],l=s-a,u=(r-a)/l,d=u*u,f=d*u;return(2*f-3*d+1)*o+(f-2*d+u)*l*n[i-1]+(-2*f+3*d)*c+(f-d)*l*n[i]}}var pt=ft([[-80,34],[-60,40],[-40,55],[-15,66],[10,72],[40,74],[70,72],[95,62],[112,38],[124,0]]),mt=ft([[-80,70],[-60,82],[-40,86],[-15,90],[10,92],[40,96],[55,99],[70,95],[90,82],[105,62],[118,35],[124,0]]),ht=ft([[-80,-15],[-40,-60],[0,-92],[40,-96],[80,-78],[105,-50],[124,0]]),gt=80*et;function _t(e,t,n=[0,0,0]){let r=pt(t),i=mt(t),a=ht(t),o=(i+a)/2,s=(i-a)/2,c=Math.sin(e),l=Math.cos(e),u=r*c,d=o+s*l,f=1-X(55*et,80*et,Math.abs(e));return f>0&&l>0&&(d+=f*function(e,t){let n=Math.abs(e),r=0;r+=3*dt(n-22,t-85,18,14),r+=6*Z(t-51,4.5)*X(8,20,n)*(1-X(38,56,n)),r+=2.5*dt(e,t-50,8,5);let i=Math.hypot(n-30,(t-30)*1.15);if(r-=7*Z(i,14),r+=2.2*dt(n-30,t-30,10,5),t<52&&t>-14){let n=J((45-t)/53),i=(6+24*n**1.15)*X(-14,-6,t),a=3.5+11*n**.9;r+=i*Z(e,a)}return r+=3*dt(n-17,t+3,4.5,6),r-=2.5*dt(n-9,t+7,3,2.5),r+=9*dt(n-44,t+8,22,22),r+=4*dt(n-60,t-8,12,10),r-=3*Z(function(e,t,n,r,i,a){let o=J(((e-n)*10+(t-r)*-23)/629);return Math.hypot(e-(n+10*o),t-(r+-23*o))}(n,t,17,-5,27,-28),2.5),r+=5*dt(e,t+22,13,4.5),r+=6*dt(e,t+37,14,5),r-=3.5*Z(t+28.5,.9)*(1-X(22,30,n)),r-=1.5*Z(e,2.5)*Z(t+17,5),r+=11*dt(e,t+64,14,9),r-=3.5*Z(t+46,2.5)*(1-X(14,22,n)),r-=5*dt(n-48,t+38,14,12),r-=3*dt(n-62,t-60,10,12)}(u,t)),n[0]=u,n[1]=t,n[2]=d,n}function en(e,t){let n=.002,r=_t(e+n,t),i=_t(e-n,t),a=_t(e,t+.25),o=_t(e,t-.25),s=[(r[0]-i[0])/(2*n),(r[1]-i[1])/(2*n),(r[2]-i[2])/(2*n)],c=[(a[0]-o[0])/.5,(a[1]-o[1])/.5,(a[2]-o[2])/.5],l=[s[1]*c[2]-s[2]*c[1],s[2]*c[0]-s[0]*c[2],s[0]*c[1]-s[1]*c[0]],u=Math.hypot(l[0],l[1],l[2])||1;l=[l[0]/u,l[1]/u,l[2]/u];let d=Math.hypot(s[0],s[1],s[2])||1,f=[s[0]/d,s[1]/d,s[2]/d],p=f[0]*l[0]+f[1]*l[1]+f[2]*l[2];f=[f[0]-l[0]*p,f[1]-l[1]*p,f[2]-l[2]*p];let m=Math.hypot(f[0],f[1],f[2])||1;return{n:l,t:[f[0]/m,f[1]/m,f[2]/m]}}function tn(e,t,n,r,i,a,o,s){let c=s.count;for(let c=0;c<a;c++){let l=r+(i-r)*(c/(a-1));for(let r=0;r<n;r++){let i=e+(t-e)*(r/(n-1)),a=_t(i,l),{n:c,t:u}=en(i,l),d=s.count++;s.pos[d*3]=a[0],s.pos[d*3+1]=a[1],s.pos[d*3+2]=a[2],s.nor[d*3]=c[0],s.nor[d*3+1]=c[1],s.nor[d*3+2]=c[2],s.tan[d*4]=u[0],s.tan[d*4+1]=u[1],s.tan[d*4+2]=u[2],s.tan[d*4+3]=1,o&&(s.uv[d*2]=.5+i*85/245.76,s.uv[d*2+1]=.5+(l-18)/245.76,s.skin[d]=1)}}for(let e=0;e<a-1;e++)for(let t=0;t<n-1;t++){let r=c+e*n+t,i=r+1,a=r+n,o=a+1;s.idx.push(r,i,a,i,o,a)}}function nn({spacing:e=.5}={}){let t=Math.ceil(2*gt*85/e)+1,n=Math.ceil(204/e)+1,r=Math.ceil((360*et-2*gt)*85/3)+1,i=t*n+r*69,a={count:0,pos:new Float32Array(i*3),nor:new Float32Array(i*3),tan:new Float32Array(i*4),uv:new Float32Array(i*2),skin:new Float32Array(i),idx:[]};tn(-gt,gt,t,-80,124,n,!0,a),tn(gt,2*Math.PI-gt,r,-80,124,69,!1,a);let o=new _e;o.setAttribute(`position`,new ie(a.pos,3)),o.setAttribute(`normal`,new ie(a.nor,3)),o.setAttribute(`uv`,new ie(a.uv,2)),o.setAttribute(`tangent`,new ie(a.tan,4)),o.setAttribute(`skin`,new ie(a.skin,1)),o.setIndex(new ie(new Uint32Array(a.idx),1)),o.computeBoundingBox(),o.computeBoundingSphere();let s=(e,t)=>_t(Math.asin(J(e/Math.max(pt(t),1e-6),-1,1)),t).map(e=>+e.toFixed(3)),c=(e,t,n)=>({[e+`_l`]:s(t,n),[e+`_r`]:s(-t,n)}),l={vertex:[0,124,0],trichion:s(0,105),glabella:s(0,52),nasion:s(0,44),pronasale:s(0,-2),subnasale:s(0,-9),labiale_superius:s(0,-22),stomion:s(0,-28),labiale_inferius:s(0,-36),pogonion:s(0,-62),menton:s(0,-76),cervicale:[0,-80,-15],...c(`alare`,18,-6),...c(`cheilion`,26,-30),...c(`endocanthion`,16,30),...c(`exocanthion`,45,29),...c(`zygion`,66,6),...c(`gonion`,45,-52),...c(`tragion`,68,8),...c(`porion`,71,0),...c(`frontotemporale`,52,88)},u=(e,t)=>Array.from({length:e},(n,r)=>{let[i,a]=t(r/(e-1));return s(i,a)});return{id:`placeholder`,geometry:o,landmarks:l,curves:{hairline:u(21,e=>{let t=-60+120*e;return[t,105-.004*t*t]}),lidMargin_l:u(11,e=>[16+29*e,30-1.6*Math.sin(Math.PI*e)]),lidMargin_r:u(11,e=>[-(16+29*e),30-1.6*Math.sin(Math.PI*e)]),brow_l:u(13,e=>[14+38*e,46+5*Math.sin(Math.PI*.85*e+.3)]),brow_r:u(13,e=>[-(14+38*e),46+5*Math.sin(Math.PI*.85*e+.3)]),lipLine:u(15,e=>{let t=-26+52*e;return[t,-28-t/26*2.5*(t/26)]}),jawline:[s(-45,-52),s(-34,-66),s(-18,-74),s(0,-76),s(18,-74),s(34,-66),s(45,-52)],earAttach_l:[s(70,22),s(72,10),s(71,-4)],earAttach_r:[s(-70,22),s(-72,10),s(-71,-4)]},atlas:{size:2048,mmPerTexel:.12}}}var rn=`modulepreload`,an={},on={},sn=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},cn=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return sn(an,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?on[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:rn,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete on[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(on[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function ln(e){try{return new URLSearchParams(globalThis.location?.search||``).get(e)}catch{return null}}async function un(e={}){let t=e.family||ln(`head`)||`h1`,n=e.variant||ln(`sex`)||`male`;return t===`placeholder`?nn(e):(await cn(async()=>{let{loadHeadH1:e}=await import(`./h1-C1GVEQUr.js`);return{loadHeadH1:e}},__vite__mapDeps([0,1]),import.meta.url)).loadHeadH1({variant:n})}function dn(e,t=1024){let n=e.geometry,r=n.attributes.position.array,i=n.attributes.normal.array,a=n.attributes.uv.array,o=n.attributes.skin.array,s=n.index.array,c=new Float32Array(t*t*3),l=new Float32Array(t*t*3),u=new Uint8Array(t*t);for(let e=0;e<s.length;e+=3){let n=s[e],d=s[e+1],f=s[e+2];if(o[n]<.5||o[d]<.5||o[f]<.5)continue;let p=a[n*2]*t,m=a[n*2+1]*t,h=a[d*2]*t,g=a[d*2+1]*t,_=a[f*2]*t,v=a[f*2+1]*t,y=(g-v)*(p-_)+(_-h)*(m-v);if(Math.abs(y)<1e-12)continue;let b=Math.max(0,Math.floor(Math.min(p,h,_)-.5)),x=Math.min(t-1,Math.ceil(Math.max(p,h,_)-.5)),S=Math.max(0,Math.floor(Math.min(m,g,v)-.5)),C=Math.min(t-1,Math.ceil(Math.max(m,g,v)-.5));for(let e=S;e<=C;e++)for(let a=b;a<=x;a++){let o=a+.5,s=e+.5,b=((g-v)*(o-_)+(_-h)*(s-v))/y,x=((v-m)*(o-_)+(p-_)*(s-v))/y,S=1-b-x;if(b<-1e-6||x<-1e-6||S<-1e-6)continue;let C=e*t+a;u[C]=1;for(let e=0;e<3;e++)c[C*3+e]=b*r[n*3+e]+x*r[d*3+e]+S*r[f*3+e],l[C*3+e]=b*i[n*3+e]+x*i[d*3+e]+S*i[f*3+e]}}for(let e=0;e<t*t;e++){if(!u[e])continue;let t=Math.hypot(l[e*3],l[e*3+1],l[e*3+2])||1;l[e*3]/=t,l[e*3+1]/=t,l[e*3+2]/=t}return{size:t,P:c,N:l,mask:u}}var fn={forehead:{epi:.1,derm:1.2,fat:2,Ed:130,oil:.75,pore:.55,vellus:.15,vascular:.45,sens:.5,ok:1,gland:700,langer:0},glabella:{epi:.11,derm:1.3,fat:1.5,Ed:140,oil:.8,pore:.6,vellus:.1,vascular:.5,sens:.6,ok:1,gland:750,langer:90},temple:{epi:.09,derm:1,fat:2.5,Ed:110,oil:.35,pore:.3,vellus:.3,vascular:.55,sens:.6,ok:.7,gland:300,langer:70},eyelid:{epi:.05,derm:.5,fat:.5,Ed:60,oil:.05,pore:.02,vellus:.05,vascular:.45,sens:1,ok:.25,gland:20,langer:0},periorbital:{epi:.06,derm:.7,fat:2,Ed:80,oil:.15,pore:.1,vellus:.1,vascular:.6,sens:.9,ok:.35,gland:80,langer:0},cheek:{epi:.1,derm:1.7,fat:8,Ed:90,oil:.5,pore:.45,vellus:.35,vascular:.5,sens:.5,ok:1,gland:600,langer:-35},noseDorsum:{epi:.09,derm:1.1,fat:1,Ed:150,oil:.8,pore:.7,vellus:.05,vascular:.45,sens:.7,ok:1,gland:800,langer:90},noseTip:{epi:.12,derm:2.2,fat:1,Ed:140,oil:.95,pore:.95,vellus:.05,vascular:.55,sens:.8,ok:1,gland:950,langer:90},upperLipSkin:{epi:.09,derm:1.2,fat:2,Ed:100,oil:.4,pore:.3,vellus:.5,vascular:.5,sens:.8,ok:.6,gland:400,langer:90},lips:{epi:.04,derm:.8,fat:1.5,Ed:70,oil:0,pore:0,vellus:0,vascular:.8,sens:1,ok:0,gland:0,langer:0},chin:{epi:.1,derm:1.6,fat:4,Ed:120,oil:.7,pore:.55,vellus:.4,vascular:.5,sens:.6,ok:1,gland:700,langer:0},jaw:{epi:.1,derm:1.5,fat:5,Ed:100,oil:.55,pore:.45,vellus:.45,vascular:.5,sens:.55,ok:1,gland:550,langer:-10},neck:{epi:.08,derm:1.1,fat:4.5,Ed:80,oil:.25,pore:.2,vellus:.3,vascular:.45,sens:.4,ok:.6,gland:220,langer:0},ear:{epi:.09,derm:.9,fat:.3,Ed:150,oil:.3,pore:.3,vellus:.2,vascular:.55,sens:.8,ok:.4,gland:250,langer:80}},pn=Object.keys(fn);function mn(e,t=0){let n=(e||[]).map(e=>[e[0],e[1]]).sort((e,t)=>e[0]-t[0]);if(n.length<2)return{xMin:-1,xMax:1,at:()=>t};let r=n.length;return{xMin:n[0][0],xMax:n[r-1][0],at(e){if(e<=n[0][0])return n[0][1];if(e>=n[r-1][0])return n[r-1][1];let t=0,i=r-1;for(;i-t>1;){let r=t+i>>1;n[r][0]<=e?t=r:i=r}let a=(e-n[t][0])/(n[i][0]-n[t][0]||1);return n[t][1]+(n[i][1]-n[t][1])*a}}}function hn(e){let t=e.landmarks,n=t.glabella[1]-2,r=t.trichion[1],i=t.nasion[1],a=t.pronasale[1],o=t.subnasale[1];t.stomion[1];let s=t.labiale_inferius[1]-2,c=t.menton[1],l=(t.endocanthion_l[1]+t.exocanthion_l[1])/2,u=mn(e.curves&&e.curves.lidMargin_l,l),d=mn(e.curves&&e.curves.lipLine,t.stomion[1]),f=Math.max(3,t.labiale_superius[1]-t.stomion[1]),p=Math.max(3,t.stomion[1]-t.labiale_inferius[1]),m=t.alare_l[0],h=t.cheilion_l[0],g=t.zygion_l[0],_=t.frontotemporale_l[0],v=t.tragion_l[0]-7,y=e=>{let t=Math.abs(e)/(h+.6);return t>=1?0:Math.sqrt(1-t*t)},b=e=>d.at(e)+f*y(e),x=e=>d.at(e)-p*y(e),S=[u.at(u.xMin),u.at((u.xMin+u.xMax)/2),u.at(u.xMax)],C=Math.min(...S)-8,w=Math.max(...S)+14;function T(e,d,f){let p=Math.abs(e),S={},C=function(e,t){let n=J((e-u.xMin)/(u.xMax-u.xMin),0,1),r=.18+.82*Math.sin(Math.PI*n)**.65,i=t-u.at(e);return(i>=0?9.5*r-i:4.5*r+i)-1.5*Math.max(0,u.xMin-e,e-u.xMax)}(p,d);S.eyelid=X(-.8,1.6,C);let w=1-X(0,5,d-u.at(p));S.periorbital=X(0,1.5,-C)*(1-X(3.5,9,-C))*(.4+.6*w)*X(u.xMin-9,u.xMin-2,p);let T=X(n+2,n+12,d),E=X(_-10,_+4,p);S.forehead=T*(1-E)*X(8,16,p+(d>n+12?20:0)),S.glabella=(1-X(8,16,p))*X(i-2,i+6,d)*(1-X(n+6,n+16,d)),S.temple=E*X(l-6,l+6,d)*(1-X(v-4,v+8,p));let D=X(o-2,o+8,d)*(1-X(i-4,i+4,d)),O=Y(m*.55,m*1.1,1-J((d-o)/(i-o)));S.noseDorsum=D*(1-X(O-3,O+3,p)),S.noseTip=Math.max(dt(e,d-a,9,9),dt(p-m,d-t.alare_l[1],6.5,6.5)),S.lips=y(e)<=0?0:X(-.5,.5,Math.min(b(e)-d,d-x(e))),S.upperLipSkin=(1-X(h,h+8,p))*X(b(e)-.5,b(e)+1,d)*(1-X(o-2,o+3,d)),S.chin=(1-X(h*.8,h*1.15,p))*(1-X(x(e)-1.5,x(e)+.5,d))*X(c-3,c+4,d),S.jaw=(1-X(s-4,s+8,d))*X(c-8,c+6,d)*X(h*.8,h*1.2,p),S.neck=1-X(c-6,c+2,d),S.ear=X(v,v+6,p)*(1-X(r-20,r-10,d))*X(t.gonion_l[1],t.gonion_l[1]+25,d),S.cheek=(1-X(l-2,l+4,d))*X(s-4,s+8,d)*(X(m-2,m+8,p)*(1-X(g+4,g+14,p)))*(1-S.lips)*(1-S.upperLipSkin);let k=0;for(let e of pn)S[e]=J(S[e]||0),k+=S[e];k<1e-4&&(S.cheek=1,k=1);for(let e of pn)S[e]/=k;return S}return{weights:T,props:function(e,t,n){let r=T(e,t,n),i={epi:0,derm:0,fat:0,Ed:0,oil:0,pore:0,vellus:0,vascular:0,sens:0,ok:0,gland:0,langer:0},a=0,o=0;for(let t of pn){let n=r[t];if(n<1e-4)continue;let s=fn[t];for(let e in i)e!==`langer`&&(i[e]+=n*s[e]);let c=s.langer*et*(e<0?-1:1)*2;a+=n*Math.cos(c),o+=n*Math.sin(c)}i.langer=Math.atan2(o,a)/2*(e<0?-1:1);let s=pn[0];for(let e of pn)r[e]>r[s]&&(s=e);return i.region=s,i.weights=r,i},names:pn,needsExact:function(e,n){let r=Math.abs(e);return r<h+4&&n>t.labiale_inferius[1]-5&&n<t.labiale_superius[1]+5||r>u.xMin-5&&r<u.xMax+5&&n>C&&n<w}}}function gn(e,t,n,r,i){let a=new at(e,t,t,n,r);return i&&(a.internalFormat=i),a.minFilter=O,a.magFilter=O,a.wrapS=G,a.wrapT=G,a.generateMipmaps=!1,a.flipY=!1,a.unpackAlignment=1,a.needsUpdate=!0,a}function _n(e,t,n){let r=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)},i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=r(i,a,n),d=r(i+1,a,n),f=r(i,a+1,n),p=r(i+1,a+1,n);return u+(d-u)*c+(f-u)*l+(u-d-f+p)*c*l}function er(e,{seed:t=1}={}){let n=1024,r=2048,i=dn(e,n),a=hn(e),o=new Uint8Array(n*n*4),s=new Uint8Array(n*n*4),c=new Uint8Array(n*n*4),l=new Uint8Array(n*n*4),u=[`oil`,`pore`,`vellus`,`epi`,`derm`,`vascular`,`fat`,`Ed`,`sens`,`ok`,`c2`,`s2`,`lip`,`eyelid`,`transl`],d={c2:e=>Math.cos(2*e.langer),s2:e=>Math.sin(2*e.langer),lip:e=>e.weights.lips,eyelid:e=>e.weights.eyelid,transl:e=>J(e.weights.ear*.9+e.weights.eyelid*.8+e.weights.noseTip*.55+e.weights.periorbital*.3)},f=u.map(()=>new Float32Array(65536)),p=new Float32Array(65536);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let r=0,o=0,s=0,c=0;for(let a=0;a<4;a++)for(let l=0;l<4;l++){let u=(e*4+a)*n+t*4+l;i.mask[u]&&(r+=i.P[u*3],o+=i.P[u*3+1],s+=i.P[u*3+2],c++)}if(!c)continue;let l=a.props(r/c,o/c,s/c),m=e*256+t;p[m]=1,u.forEach((e,t)=>{f[t][m]=d[e]?d[e](l):l[e]})}let m=(e,t,n)=>{let r=e/4-.5,i=t/4-.5,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o;n.fill(0);let l=0;for(let e=0;e<2;e++)for(let t=0;t<2;t++){let r=Math.min(255,Math.max(0,a+t)),i=Math.min(255,Math.max(0,o+e))*256+r,d=(t?s:1-s)*(e?c:1-c)*p[i];if(!(d<=0)){l+=d;for(let e=0;e<u.length;e++)n[e]+=d*f[e][i]}}if(l>0)for(let e=0;e<u.length;e++)n[e]/=l;return l>0},h=new Float32Array(u.length);for(let e=0;e<n;e++)for(let r=0;r<n;r++){let f=e*n+r;if(!i.mask[f])continue;let p=i.P[f*3],g=i.P[f*3+1];if(a.needsExact&&a.needsExact(p,g)){let e=a.props(p,g,i.P[f*3+2]);for(let t=0;t<u.length;t++)h[t]=d[u[t]]?d[u[t]](e):e[u[t]]}else if(!m(r+.5,e+.5,h))continue;let _=_n(p*.09,g*.09,t),v=_n(p*.23+7,g*.23,t+3);o[f*4]=Math.round(J(h[0]*(.8+.4*_))*255),o[f*4+1]=Math.round(J(h[1]*(.75+.5*v))*255),o[f*4+2]=Math.round(J(h[2])*255),o[f*4+3]=Math.round(J((h[3]-.04)/.14)*255),s[f*4]=Math.round(J((h[4]-.2)/2.6)*255),s[f*4+1]=Math.round(J(h[5]*(.85+.3*_n(p*.05,g*.05,t+9)))*255),s[f*4+2]=Math.round(J(.5+(_-.5)*.35)*255);let y=Math.atan2(h[11],h[10])/2;s[f*4+3]=Math.round((y/Math.PI%1+1)%1*255),c[f*4]=Math.round(J(h[12])*255),c[f*4+1]=Math.round(J(h[13])*255),c[f*4+2]=Math.round(J(h[14])*255),l[f*4]=Math.round(J(h[6]/12)*255),l[f*4+1]=Math.round(J(h[7]/255)*255),l[f*4+2]=Math.round(J(h[8])*255),l[f*4+3]=Math.round(J(h[9])*255)}let g=new Uint16Array(262144);{let e=C.toHalfFloat;for(let t=0;t<256;t++)for(let r=0;r<256;r++){let a=0,o=0,s=0;for(let e=0;e<4;e++)for(let c=0;c<4;c++){let l=r*4+c,u=t*4+e;if(l+1>=n||u+1>=n)continue;let d=u*n+l,f=d+1,p=d+n;i.mask[d]&&i.mask[f]&&i.mask[p]&&(a+=Math.hypot(i.P[f*3]-i.P[d*3],i.P[f*3+1]-i.P[d*3+1],i.P[f*3+2]-i.P[d*3+2]),o+=Math.hypot(i.P[p*3]-i.P[d*3],i.P[p*3+1]-i.P[d*3+1],i.P[p*3+2]-i.P[d*3+2]),s++)}let c=(t*256+r)*4;if(s>0){let t=a/s/2,n=o/s/2;g[c]=e(t),g[c+1]=e(n),g[c+2]=e(t*n/.0144),g[c+3]=e(1)}else g[c]=e(.12),g[c+1]=e(.12),g[c+2]=e(1),g[c+3]=e(0)}}let _=new Float32Array(r*r),y=new Uint16Array(r*r),x=gn(y,r,se,v,`R16F`),S=new at(y,r,r,se,v);S.internalFormat=`R16F`;let w=[],T=[],D=[];for(let e=0;e<4;e++){let e=new Uint8Array(n*n*4);w.push(e),T.push(gn(e,n,ut,E));let t=new at(e,n,n,ut,E);D.push(t)}let O=gn(o,n,ut,E),k=gn(s,n,ut,E),A=gn(c,n,ut,E),j=gn(g,256,ut,v,`RGBA16F`),M=new Uint8Array((r/64)**2),N=[0,1,2,3].map(()=>new Uint8Array((n/64)**2)),P=(e,t,n,r,i,a)=>{let o=t/64;for(let t=Math.floor(r/64);t<=Math.floor((a-1)/64);t++)for(let r=Math.floor(n/64);r<=Math.floor((i-1)/64);r++)e[t*o+r]=1},F=new Float32Array(1),I=new Uint32Array(F.buffer),L=e=>{F[0]=e;let t=I[0],n=t>>>16&32768,r=(t>>>23&255)-112,i=t&8388607;return r<=0?r<-10?n:n|((i|8388608)>>1-r)+4096>>13:r>=31?n|31744:n|(r<<10|i>>13)+(i>>12&1)};return{atlas:i,tissue:a,height:{texture:x,cpu:_,size:r},static0:O,static1:k,static2:A,metric:j,dyn:T,dynCpu:w,staticCpu:{static0:o,static1:s,static2:c},phys:{data:l,size:n},commitHeight(e,t,n,i){if(e=Math.max(0,e|0),t=Math.max(0,t|0),n=Math.min(r,Math.ceil(n)),i=Math.min(r,Math.ceil(i)),!(n<=e||i<=t)){for(let a=t;a<i;a++){let t=a*r;for(let r=e;r<n;r++)y[t+r]=L(_[t+r])}P(M,r,e,t,n,i)}},commitDyn(e,t,r,i,a){t=Math.max(0,t|0),r=Math.max(0,r|0),i=Math.min(n,Math.ceil(i)),a=Math.min(n,Math.ceil(a)),i<=t||a<=r||P(N[e],n,t,r,i,a)},commitAllHeight(){this.commitHeight(0,0,r,r)},commitAllDyn(e){this.commitDyn(e,0,0,n,n)},flush(e){let t=new ue,i=new b,a=(n,r,a,o)=>{let s=r/64;for(let r=0;r<s;r++)for(let c=0;c<s;c++){if(!n[r*s+c])continue;let l=c;for(;l+1<s&&n[r*s+l+1];)l++;for(let e=c;e<=l;e++)n[r*s+e]=0;t.min.set(c*64,r*64),t.max.set((l+1)*64,(r+1)*64),i.set(c*64,r*64),e.copyTextureToTexture(a,o,t,i),c=l}};a(M,r,S,x);for(let e=0;e<4;e++)a(N[e],n,D[e],T[e])},sampleHeight(e,t){let n=e*r-.5,i=t*r-.5,a=J(Math.floor(n),0,2046),o=J(Math.floor(i),0,2046),s=J(n-a),c=J(i-o),l=o*r+a,u=_[l],d=_[l+1],f=_[l+r],p=_[l+r+1];return u+(d-u)*s+(f-u)*c+(u-d-f+p)*s*c},dispose(){x.dispose(),O.dispose(),k.dispose(),A.dispose(),j.dispose(),T.forEach(e=>e.dispose())}}}var tr=38*Math.PI/180,nr=[`low`,`medium`,`high`,`ultra`];async function rr({parent:e=document.getElementById(`stage`)||document.body,title:t=`dev`,quality:n=`high`,reclined:r=!0,fallbackSkin:i=!0,head:a=null,headOptions:o={},splitScale:s=!1}={}){let c=new P({antialias:!0,powerPreference:`high-performance`});c.setPixelRatio(1),c.outputColorSpace=W,c.toneMapping=4,c.toneMappingExposure=1,e.appendChild(c.domElement);let l=new N;l.background=new U(1513500);let u=new _;u.rotation.x=r?-tr:0,l.add(u);let f=new pe(32,1,.8,3e3),p=new q(0,8,96).clone().applyEuler(u.rotation),m=new q(0,0,1).applyEuler(u.rotation);f.position.copy(p).addScaledVector(m,520).add(new q(0,40,0));let h=new ge(f,c.domElement);h.target.copy(p),h.enableDamping=!0,h.dampingFactor=.12,h.minDistance=22,h.maxDistance=1400,h.zoomToCursor=!0,h.update();let g=a||await un(o),v=er(g),y=new de(g.geometry,i?function(e){let t=new S({color:0xd8a98f,roughness:.52,metalness:0,sheen:.3,sheenRoughness:.5,sheenColor:new U(0xffc9b0),bumpMap:e.height.texture,bumpScale:1});return t.onBeforeCompile=t=>{t.uniforms.uHeight={value:e.height.texture},t.uniforms.uDyn0={value:e.dyn[0]},t.uniforms.uDyn1={value:e.dyn[1]},t.uniforms.uDyn2={value:e.dyn[2]},t.uniforms.uDyn3={value:e.dyn[3]},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uHeight;
varying vec2 vSkinUv;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vSkinUv = uv;
        transformed += normal * textureLod(uHeight, uv, 0.0).r;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uDyn0;
uniform sampler2D uDyn1;
uniform sampler2D uDyn2;
uniform sampler2D uDyn3;
varying vec2 vSkinUv;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec4 d0 = texture2D(uDyn0, vSkinUv);
        vec4 d1 = texture2D(uDyn1, vSkinUv);
        vec4 d2 = texture2D(uDyn2, vSkinUv);
        vec4 d3 = texture2D(uDyn3, vSkinUv);
        vec3 base = diffuseColor.rgb;
        base = mix(base, vec3(0.62, 0.12, 0.10), clamp(d0.r, 0.0, 1.0) * 0.8);
        base = mix(base, vec3(0.30, 0.18, 0.40), d0.g * 0.7);
        base = mix(base, vec3(0.55, 0.50, 0.20), d0.b * 0.5);
        vec3 content = mix(vec3(0.93, 0.90, 0.82), vec3(0.95, 0.85, 0.45), d1.g);
        content = mix(content, vec3(0.35, 0.03, 0.03), d1.b);
        base = mix(base, content, d1.r * (0.35 + 0.65 * d1.a));
        base = mix(base, vec3(0.05, 0.04, 0.03), d2.r);
        base = mix(base, vec3(0.30, 0.12, 0.06), d2.g * 0.9);
        vec3 filmCol = d2.a < 0.2 ? vec3(0.85, 0.85, 0.8) : (d2.a < 0.5 ? vec3(0.95, 0.88, 0.55) : (d2.a < 0.85 ? vec3(0.45, 0.02, 0.02) : vec3(0.9, 0.8, 0.5)));
        base = mix(base, filmCol, smoothstep(0.02, 0.25, d2.b) * 0.85);
        base = mix(base, vec3(0.55, 0.50, 0.42), d3.r * 0.4);
        base = mix(base, vec3(0.42, 0.26, 0.18), d3.g * 0.6);
        base = mix(base, vec3(0.55, 0.12, 0.10), d3.b * 0.8);
        diffuseColor.rgb = base;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.08, smoothstep(0.02, 0.2, d2.b));`)},t.customProgramCacheKey=()=>`pore-fallback-skin`,t}(v):new d({color:0xcc9988}));y.frustumCulled=!1,u.add(y);let b=new x(0xfff4ec,3158586,.9),C=new rt(0xfff0e0,2.4);C.position.set(260,380,520);let w=new rt(0xc8d8ff,.7);w.position.set(-300,80,300),l.add(b,C,w);let T=document.createElement(`div`);T.style.cssText=`position:fixed;left:10px;top:10px;font:12px/1.4 system-ui,sans-serif;color:#cfd2d8;background:rgba(10,10,14,.72);padding:8px 10px;border-radius:6px;z-index:5;min-width:190px;backdrop-filter:blur(4px)`,T.innerHTML=`<div style="font-weight:600;margin-bottom:4px">${t}</div><div data-k="fps">–</div><div data-k="info"></div>`,document.body.appendChild(T);let E=T.querySelector(`[data-k=fps]`),D=T.querySelector(`[data-k=info]`),O=(e,t)=>{let n=document.createElement(`label`);n.style.cssText=`display:flex;gap:8px;align-items:center;margin-top:5px`;let r=document.createElement(`span`);return r.textContent=e,r.style.minWidth=`70px`,n.append(r,t),T.appendChild(n),t},k={renderer:c,scene:l,world:u,camera:f,controls:h,head:g,maps:v,mesh:y,hud:T,addControl:O,quality:n,renderScale:1,time:0,splitScale:s,hooks:[],pre:[],override:null,resizeHooks:[],qualityHooks:[],onFrame(e){this.hooks.push(e)},onPreRender(e){this.pre.push(e)},onResize(e){this.resizeHooks.push(e)},onQuality(e){this.qualityHooks.push(e)},setRender(e){this.override=e},setQuality(e){this.quality=e,this.qualityHooks.forEach(t=>t(e))},info(e){D.textContent=e},capture(){return this.renderFrame(0),c.domElement.toDataURL(`image/png`)},async save(e=`shot`){let t=await(await fetch(this.capture())).blob();return(await fetch(`/__save?name=`+encodeURIComponent(e),{method:`POST`,body:t})).text()},async saveJson(e,t){return(await fetch(`/__save?name=`+encodeURIComponent(e.endsWith(`.json`)?e:e+`.json`),{method:`POST`,body:JSON.stringify(t,null,2)})).text()},toWorld(e){return new q(e[0],e[1],e[2]).applyEuler(u.rotation)}},A=document.createElement(`select`);nr.forEach(e=>{let t=document.createElement(`option`);t.value=e,t.textContent=e,e===n&&(t.selected=!0),A.appendChild(t)}),A.addEventListener(`change`,()=>k.setQuality(A.value)),O(`качество`,A);let j=document.createElement(`input`);j.type=`range`,j.min=`0.4`,j.max=`1.5`,j.step=`0.05`,j.value=`1`,j.addEventListener(`input`,()=>{k.renderScale=+j.value,L()}),O(`разрешение`,j);let M=0,F=0,I=0;function L(){let t=e===document.body?innerWidth:e.clientWidth||innerWidth,n=e===document.body?innerHeight:e.clientHeight||innerHeight,r=(k.splitScale?1:k.renderScale)*Math.min(devicePixelRatio||1,1.5);(r!==M||t!==F||n!==I)&&(M=r,F=t,I=n,c.setPixelRatio(r),c.setSize(t,n,!0)),f.aspect=t/n,f.updateProjectionMatrix(),k.resizeHooks.forEach(e=>e(t,n))}addEventListener(`resize`,L),L(),k.setRenderScale=e=>{k.renderScale=e,j.value=String(e),L()};let R=performance.now(),z=0,B=0,V=!0;function H(e){if(!V)return;requestAnimationFrame(H);let t=Math.min(.05,(e-R)/1e3);if(R=e,k.time+=t,k.renderFrame(t),z+=t,B++,z>=.5){let e=c.info.render.triangles;E.textContent=`${(B/z).toFixed(0)} к/с, ${(1e3*z/B).toFixed(1)} мс, ${(e/1e3).toFixed(0)}k тр`,z=0,B=0}}return k.renderFrame=e=>{h.update();for(let t of k.hooks)t(e,k.time);v.flush(c);for(let e of k.pre)e(c,f);k.override?k.override(e):c.render(l,f)},requestAnimationFrame(H),k.stop=()=>{V=!1},k.bench=({frames:e=24,warm:t=6,render:n=()=>k.renderFrame(1/60),size:r=[1280,720]}={})=>{V=!1;let i=c.getContext(),a=new Uint8Array(4);r&&(c.setPixelRatio(1),c.setSize(r[0],r[1],!1),f.aspect=r[0]/r[1],f.updateProjectionMatrix(),k.resizeHooks.forEach(e=>e(r[0],r[1])));let o=()=>i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,a);for(let e=0;e<t;e++)n();o();let s=performance.now();for(let t=0;t<e;t++)n(),o();return+((performance.now()-s)/e).toFixed(2)},window.__h=k,k}function ir(e,t,n){let r=Float32Array.from({length:t*t},()=>2*n()-1),i=new Float32Array(e*e);for(let n=0;n<e;n++){let a=(n+.5)*t/e,o=Math.floor(a),s=a-o,c=o*t,l=(o+1)%t*t,u=s*s*(3-2*s);for(let a=0;a<e;a++){let o=(a+.5)*t/e,s=Math.floor(o),d=o-s,f=(s+1)%t,p=d*d*(3-2*d),m=r[c+s]+p*(r[c+f]-r[c+s]),h=r[l+s]+p*(r[l+f]-r[l+s]);i[n*e+a]=m+u*(h-m)}}return i}function ar(e,t,n){let r=Math.abs(e-Math.round(e)),i=Math.max(0,1-(r*t)**2),a=1-4*r*r,o=Math.max(0,1-((.5-r)*9)**2);return .81*i*i+.19*a*a+n*o*o}var t=`
varying vec4 vSkinUV; // uv, вес листа, высота вершины
varying vec4 vSkinTangent;
varying vec3 vSkinStep; // мм/тексель, покрытие вершины
`,n=`
#if SKIN_LEVEL == 2 && SKIN_MICRO
  varying vec3 vHeadPoint;
  varying vec4 vSkinNoise;
#else
  varying vec4 vHeadPoint;
#endif
#if SKIN_LEVEL < 3
  varying vec4 vSkinS0, vSkinS1;
  varying vec4 vSkinS2;
#endif
`,r=`
${t}
uniform sampler2D uSkinSlope;
#ifdef SKIN_ATLAS
  uniform float uSkinMacro;
#else
  uniform sampler2D uHeight;
#endif

// На переходном треугольнике (0,0) внешней вершины не должно
// утягивать координаты с края листа через всё лицо.
vec2 skinCoords() {
  return vSkinUV.xy / max(vSkinStep.z, 0.00001);
}

mat3 skinFrame(vec3 n) {
  vec3 t = vSkinTangent.xyz - n * dot(n, vSkinTangent.xyz);
  if (dot(t, t) < 1e-8) t = cross(n, abs(n.y) < 0.9 ? vec3(0,1,0) : vec3(1,0,0));
  t = normalize(t);
  return mat3(t, cross(n,t) * (vSkinTangent.w < 0.0 ? -1.0 : 1.0), n);
}

// Градиент обновляется в preRender вместе с изменёнными тайлами R16F.
// Масштаб задаётся метрической картой, общая для UV и кадра выборка.
vec2 skinRelief(vec2 atlasUV) {
  // Один инициализированный результат и один выход, в том числе для
  // варианта без рельефа. Высоту вершины отдельно несёт vSkinUV.w.
  vec2 relief = vec2(0.0);
  #if SKIN_MACRO || defined(SKIN_ATLAS)
    bool activeSheet = vSkinUV.z > 0.0;
    #ifdef SKIN_ATLAS
      activeSheet = activeSheet && uSkinMacro != 0.0;
    #endif
    if (activeSheet) {
      vec4 value = textureLod(uSkinSlope,atlasUV,0.0);
      vec2 slope = value.rg;
      #ifdef PACK_SLOPE
        slope = ((value.rg*256.0 + value.ba)*255.0 - 32768.0)/8192.0;
      #endif
      relief = slope*vSkinUV.z / vSkinStep.xy;
    }
  #endif
  return relief;
}
`,lr=`
  // Непрерывный объёмный шум на всей голове, в том числе за краем UV.
  vec4 skinHash(vec3 p) {
    vec4 a = vec4(dot(p, vec3(1,57,113))) + vec4(0,1,57,58);
    a = fract(a * 0.1031);
    a *= a + 33.33;
    return fract(a * (a + a));
  }
  float skinNoise3(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    vec4 s = mix(skinHash(i),skinHash(i + vec3(0,0,1)),f.z);
    vec2 v = mix(s.xz, s.yw, f.x);
    return mix(v.x, v.y, f.y) - 0.5;
  }
  vec2 skinClouds(vec3 p) {
    return vec2(skinNoise3(p * 0.095),skinNoise3(p * 0.39));
  }
`,ur=`
#ifndef USE_TANGENT
  attribute vec4 tangent;
#endif
uniform highp sampler2DArray uMetric;
${t}
#ifndef SKIN_ATLAS
  ${n}
  #if SKIN_LEVEL < 3
    uniform highp sampler2DArray uSkinStatic;
  #endif
  #ifdef SKIN_CLOUD_CACHE
    uniform highp sampler2D uSkinClouds;
    vec2 skinClouds(vec3 p) {
      return texelFetch(uSkinClouds,ivec2(gl_VertexID & 1023,gl_VertexID >> 10),0).rg;
    }
  #else
    ${lr}
  #endif
#endif
`;function dr(e,t){let n=t===`shadow`;e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>

attribute float skin;
uniform sampler2D uHeight;
uniform float uSkinMacro;
`+(n?``:ur)).replace(`#include <begin_vertex>`,`#include <begin_vertex>

float skinHeight = 0.0;
if (skin > 0.0 && uSkinMacro > 0.0) {
  skinHeight = textureLod(uHeight, uv, 0.0).r * skin;
  transformed += normal * skinHeight;
}
`+(n?``:`
vSkinUV = vec4(uv * skin, 0.0, skinHeight);
vSkinStep = vec3(0.12,0.12,skin);
vSkinTangent = vec4(mat3(modelViewMatrix) * tangent.xyz, tangent.w);
#ifndef SKIN_ATLAS
  vec2 noisePair = skinClouds(position);
  float clouds = noisePair.x, spots = noisePair.y;
  #if SKIN_LEVEL == 2 && SKIN_MICRO
    vHeadPoint = position;
    vSkinNoise = vec4(clouds,spots,0.0,0.0);
  #else
    vHeadPoint = vec4(position, clouds + 0.50 * spots);
  #endif
  #if SKIN_LEVEL < 3
    vSkinS0 = vec4(0.0); vSkinS1 = vec4(0.0); vSkinS2 = vec4(0.0,0.0,0.0,1.0);
  #endif
#endif
if (skin > 0.0) {
  vec4 scale = textureLod(uMetric, vec3(uv,0.0), 0.0);
  vSkinStep.xy = clamp(scale.xy, vec2(0.028), vec2(0.65));
  vSkinUV.z = skin * scale.a * smoothstep(0.10, 0.86, scale.b);
  #if SKIN_LEVEL < 3 && !defined(SKIN_ATLAS)
    vSkinS0 = textureLod(uSkinStatic, vec3(uv,0.0), 0.0);
    vSkinS1 = textureLod(uSkinStatic, vec3(uv,1.0), 0.0);
    vSkinS2.rgb = textureLod(uSkinStatic, vec3(uv,2.0), 0.0).rgb;
    #if SKIN_LEVEL == 2 && SKIN_MICRO
      // Квадратичная форма эллипса. Удвоенный угол не имеет разрыва
      // на переходе от π к нулю. Три коэффициента вместо sin/cos в пикселе.
      float theta = 6.2831853*vSkinS1.a + 0.70*clouds;
      float k = pow2(1.0 + 0.40*(1.0-smoothstep(0.48,0.90,vSkinS0.g)));
      vSkinS2.w = 0.5*(1.0/k+k);
      vSkinNoise.zw = 0.5*(1.0/k-k)*vec2(cos(theta),sin(theta));
    #endif
  #endif
}
`)),t===`atlas`&&(e.vertexShader=e.vertexShader.replace(`#include <fog_vertex>`,`
      gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
    `))}var fr=`
const vec3 skinEuMel = vec3(31.64, 49.83, 83.86);
const vec3 skinPheoMel = vec3(14.80, 28.31, 59.41);
const vec3 skinBackground = vec3(0.0311, 0.0467, 0.0977);
const vec3 skinScatter = vec3(3.32, 4.02, 5.03);
const vec3 skinOxy = vec3(0.489, 22.57, 19.67);
const vec3 skinDeoxy = vec3(3.417, 24.18, 13.42);

vec3 tissueAlbedo(vec4 st0, vec4 st1, vec3 region, vec4 d0, vec4 d3,
                  vec4 patient, float pressure, float mottling) {
  float epi = 0.04 + 0.14 * st0.a;
  float derm = 0.2 + 2.6 * st1.r;
  float lip = region.r, lid = region.g;
  float thin = clamp((0.094 - epi) / 0.034, 0.0, 1.0) * (1.0 - lip) * (1.0 - lid);

  // Базальный слой богат меланином. Увеличение толщины рогового слоя
  // увеличивает суммарный путь в пигменте лишь частично. Фототип → доли
  // меланосом и эумеланина — игровая калибровка, как и концентрации ниже.
  float t = (patient.x - 1.0) * 0.2;
  float melanin = (0.020 + t * (0.05 + 0.225 * t)) *
                  (1.0 + (1.45 - 0.65 * t) * (st1.b - 0.5) + 0.13 * mottling);
  vec3 pigment = mix(skinPheoMel, skinEuMel, 0.52 + 0.40 * t);
  float melPath = 0.070 + 0.30 * epi - 0.024 * lip;
  vec3 tau = epi * skinBackground + melPath * melanin * (pigment - skinBackground);
  // Бера–Ламберта туда и обратно. Рассеянный остаточный пигмент PIH
  // даёт дополнительную оптическую толщину с меньшей цветностью.
  vec3 trans = exp(-2.0 * tau - d3.g * vec3(0.90, 0.70, 0.65));

  float ery = d0.r;
  float perfusion = 1.0 - 0.90 * pressure;
  float blood = 0.002 + (0.005 + 0.045 * patient.y) * st1.g * st1.g + 0.0025 * derm;
  blood += 0.011 * thin + 0.018 * lid + 0.12 * lip + 0.175 * ery * (0.32 + ery);
  blood *= perfusion * (1.0 - 0.48 * d0.a) * (1.0 + 0.15 * mottling);
  float oxygen = 0.75 - 0.26 * thin + 0.08 * lip + 0.12 * ery;
  vec3 absorption = skinBackground + vec3(0.0, 0.0, 0.084) + blood * mix(skinDeoxy, skinOxy, oxygen);

  // До глубоких вен и кровоизлияний доходит меньше синего света.
  // Нажатие вытесняет кровь из сосудов, но не из гематомы.
  absorption += skinDeoxy * (thin * perfusion * vec3(0.036, 0.010, 0.0)
                          + 0.58 * d0.g * vec3(1.0, 0.33, 0.012));
  // При наложении стадий преобладает свежая кровь. Эффективные вклады
  // продуктов распада подобраны для перехода от оливкового к жёлтому.
  const vec3 bilirubin = vec3(0.0, 0.0, 2.30);
  const vec3 hemosiderin = vec3(0.020, 0.050, 0.080);
  const vec3 biliverdin = vec3(0.40, 0.0, 0.0);
  absorption += d0.b * (1.0 - 0.94 * d0.g) * (bilirubin + hemosiderin + biliverdin);

  // Кубелка–Мунк, R∞ = 1/(1+x+√(x²+2x)), x=K/S.
  // Выход с учётом внутреннего отражения r=0.44 даёт (1-r)R∞/(1-rR∞).
  vec3 x = absorption / skinScatter;
  vec3 diffuse = 0.56 / (0.56 + x + sqrt(x * (x + 2.0)));
  float escape = 0.98 - 0.16 * clamp((1.15 - derm) * 1.3, 0.0, 1.0)
                      - 0.035 * lip - 0.05 * ery * ery;
  // Короткие пути в эпидермисе сохраняют небольшое диффузное отражение
  // даже там, где свет почти не доходит до дермы.
  return mix(vec3(0.032), diffuse * escape, trans) * (0.98 + 0.075 * d0.a);
}
`,pr=`
${n}
${r}
${fr}
uniform vec4 uPatient;
uniform vec4 uPress[4], uStrength, uPressR;
uniform sampler2D uSkinBase;
uniform int uContactCount;
uniform highp sampler2DArray uSkinDetail;
uniform sampler2D uSkinD0, uSkinD1, uSkinD2, uSkinD3;
uniform highp sampler2DArray uMetric;
#if SKIN_LEVEL == 3
  uniform highp sampler2DArray uSkinStatic;
#endif
#if SKIN_LEVEL >= 2
  uniform sampler2D uSkinDiffusion;
#endif
uniform int uSkinDebug;

#if SKIN_FILM
float skinFilmKind(vec2 uv) {
  const ivec2 size = ivec2(1024); // разрешение dyn2 по контракту
  #if SKIN_LEVEL == 0
    vec2 ba = texelFetch(uSkinD2,clamp(ivec2(uv*vec2(size)),ivec2(0),size-1),0).ba;
  #else
    vec2 coord = uv*vec2(size)-0.5;
    ivec2 p = clamp(ivec2(coord),ivec2(0),size-2);
    vec2 f = saturate(coord-vec2(p));
    vec2 ba = texelFetch(uSkinD2,p,0).ba;
    vec2 b = texelFetch(uSkinD2,p+ivec2(1,0),0).ba;
    vec2 c = texelFetch(uSkinD2,p+ivec2(0,1),0).ba;
    vec2 d = texelFetch(uSkinD2,p+ivec2(1,1),0).ba;
    ba.x *= (1.0-f.x)*(1.0-f.y);
    b.x *= f.x*(1.0-f.y);
    c.x *= (1.0-f.x)*f.y;
    d.x *= f.x*f.y;
    ba = b.x > ba.x ? b : ba;
    ba = c.x > ba.x ? c : ba;
    ba = d.x > ba.x ? d : ba;
  #endif
  return floor(3.0*ba.y+0.5);
}
#endif


float skinSpot(vec4 spot, vec3 p, float ringR) {
  vec3 d = p - spot.xyz;
  float q = dot(d,d);
  // кольцо: расстояние до окружности радиуса ringR (проволока петли), а не до центра
  if (ringR > 0.0) { float e = sqrt(q) - ringR; q = e * e; }
  return 1.0 - smoothstep(0.10, 1.0, q * spot.w);
}

// Из производных скалярного рельефа по экрану получаем ∂h/∂u, ∂h/∂v
// на поверхности. В отличие от умножения UV на переменную метрику это
// не меняет фазу рисунка при переходе к соседней ячейке метрики.
vec2 skinSlope(vec2 dh, vec2 dx, vec2 dy) {
  float det = dx.x * dy.y - dx.y * dy.x;
  return (vec2(dy.y,-dy.x) * dh.x + vec2(-dx.y,dx.x) * dh.y)
       * (sign(det) / max(1e-9,abs(det)));
}

float skinCrease(float d, float width) {
  float a = saturate(1.0 - abs(d) / width);
  return a*a*(3.0-2.0*a);
}

// Для световых уравнений. Вся геометрия здесь и ниже в координатах вида.
vec3 skinBaseN, skinTransmission;
float skinCurvature, skinVellus, skinLobe, skinNarrow, skinScatterWeight;
`,mr=`
  float dry = pow2(1.0-oil)*(1.0-lip);
  float oilVar = saturate(oil + (0.13*patchNoise.b + 0.05*grain.g)*detail);
  #if SKIN_MICRO && SKIN_LEVEL > 0
    if (macroPixel) {
      // Впадины и сухие приподнятые края матовые, соседние площадки
      // дают узкие блики. На пробке, мокрой или натянутой коже bare мал.
      float weight = closeUp * bare * sheet * (1.0-lip);
      oilVar = saturate(oilVar + weight
        * (0.41*(0.27-grooves) - 0.40*flake*dry - 0.16*pores + 0.19*roll));
      albedo *= 1.0 + 0.058 * weight * (0.27-grooves);
    }
  #endif
  broad = 0.63 - 0.17*oilVar + 0.035*grain.g*detail;
  skinNarrow = mix(0.397,0.219,oilVar);
  skinLobe = 0.047 + 0.34*oilVar;
  pores *= bare;
  roll *= bare;
  slope *= bare;
  flake *= dry;
  surfaceHeight = (-lineDepth.x*grooveHeight*(1.0-lip) - lineDepth.y*lipLine - 0.058*fold)*bare;
  grainWeight = bare;
  grainScale = (0.042 + 0.040*dry)*fine;
  albedo *= 1.0 - vec3(0.013,0.024,0.033) * (0.65 + 0.35*uPatient.x) * mottle;
  #if SKIN_MICRO
    // Тёмное дно ослаблено на треть, с расстоянием остаётся прежде всего кант.
    #ifdef SKIN_FACE
      albedo *= 1.0 - (0.24+0.16*detail)*pores - 0.435*fold - 0.035*grooves*bare
                - 0.122*lipLine + 0.123*roll;
    #else
      albedo *= 1.0 - (0.12+0.145*detail)*pores - 0.065*fold*bare - 0.035*grooves*bare
                - 0.088*lipLine + 0.11*roll;
    #endif
    albedo += (vec3(0.04*flake) + (0.040*grain.b*detail + 0.065*patchNoise.a + 0.030*patchNoise.g)*albedo) * bare;
    #ifdef SKIN_FACE
      // Восковой себум: жёлтоватые полупрозрачные пятна и налёт вокруг устьев, больше на жирных зонах (нос, лоб, подбородок).
      float waxField = 0.5 + 0.5*patchNoise.b + 0.28*grain.a - 0.18*grooves;
      float wax = smoothstep(0.60,0.86,waxField) * saturate(1.7*oil - 0.25) * (1.0-lip) * bare * detail;
      wax = max(wax, 0.55 * pores * saturate(2.0*oil - 0.5));
      albedo = mix(albedo, albedo * vec3(1.16,1.04,0.70) + vec3(0.018,0.012,0.0), 0.55*wax);
      albedo *= vec3(1.035,0.995,0.945);
    #endif
  #endif
`,hr=`
vec3 skinGeometryN = normal;
vec2 relief = vec2(0.0);
vec2 atlasUV = skinCoords();
float sheet = vSkinUV.z;
vec4 st0 = vec4(0.30,0.29,0.29,0.38), st1 = vec4(0.40,0.46,0.5,0.25);
vec3 region = vec3(0.0);
vec4 baked = vec4(0.0);
vec4 activity = vec4(0.0);
vec4 d0 = vec4(0.0), d1 = vec4(0.0), d2 = vec4(0.0), d3 = vec4(0.0);
if (sheet > 0.0) {
  baked = textureLod(uSkinBase,atlasUV,0.0);
  #if SKIN_LEVEL == 3
    st0 = mix(st0, textureLod(uSkinStatic,vec3(atlasUV,0.0),0.0),sheet);
    st1 = mix(st1, textureLod(uSkinStatic,vec3(atlasUV,1.0),0.0),sheet);
    region = textureLod(uSkinStatic,vec3(atlasUV,2.0),0.0).rgb * sheet;
  #else
    if (sheet == 1.0) {
      st0 = vSkinS0;
      st1 = vSkinS1;
      region = vSkinS2.rgb;
    } else {
      st0 = mix(st0,vSkinS0,sheet);
      st1 = mix(st1,vSkinS1,sheet);
      region = vSkinS2.rgb * sheet;
    }
  #endif
  ivec2 block = clamp(ivec2(atlasUV * 256.0), ivec2(0), ivec2(255));
  activity = texelFetch(uMetric,ivec3(block,1),0);
  if (activity.a != 0.0) relief = skinRelief(atlasUV);
  if (activity.z > 0.0) activity.xy += vec2(block)*4.0;
}
bool hasDyn = activity.a > 0.0;

vec3 headPos = vHeadPoint.xyz;
vec3 headDx = dFdx(headPos), headDy = dFdy(headPos);
float press = 0.0;
#if SKIN_CONTACT
  // Условие общее для всего draw. Без инструментов нет даже вычисления расстояний.
  if (uContactCount > 0) {
    vec3 headN = cross(headDx,headDy);
    vec3 p = headPos + vSkinUV.w * headN * inversesqrt(max(dot(headN,headN),1e-16));
    press = uStrength.x * skinSpot(uPress[0],p,uPressR.x);
    if (uContactCount > 1) press += uStrength.y * skinSpot(uPress[1],p,uPressR.y);
    if (uContactCount > 2) press += uStrength.z * skinSpot(uPress[2],p,uPressR.z);
    if (uContactCount > 3) press += uStrength.w * skinSpot(uPress[3],p,uPressR.w);
    press = saturate(press);
  }
#endif
float lip = region.r, lid = region.g;
// Координаты и фильтрация в мм. Центры привязаны к развёртке, физический
// размер считается относительно ближайшего центра отдельно по u и v.
vec3 viewDx = dFdx(-vViewPosition), viewDy = dFdy(-vViewPosition);
vec2 uvDx = dFdx(atlasUV), uvDy = dFdy(atlasUV);
// Для физического диаметра важны и растяжение, и скос UV на носу.
// Сохраняем старую метрику, но корень берём один раз после max.
float px = sqrt(max(dot(headDx,headDx),dot(headDy,headDy)));
float fine = 1.0 - smoothstep(0.018,0.076,px);
#ifdef SKIN_FACE
const vec2 detailRange = vec2(0.064,0.285);
const vec2 poreRange = vec2(0.30,1.02);
const vec2 lineDepth = vec2(0.0082,0.023);
#else
const vec2 detailRange = vec2(0.058,0.23);
const vec2 poreRange = vec2(0.22,0.80);
const vec2 lineDepth = vec2(0.0056,0.017);
#endif
float detail = 1.0 - smoothstep(detailRange.x,detailRange.y,px);
vec2 mmUV = atlasUV * 245.76;
#if SKIN_MICRO && SKIN_LEVEL == 2
  float headNoise = vSkinNoise.x + 0.50*vSkinNoise.y;
#else
  float headNoise = vHeadPoint.w;
#endif
vec4 patchNoise = vec4(headNoise);
vec4 grain = vec4(0.0);
vec4 flecks = vec4(0.0);
#if SKIN_MICRO && SKIN_LEVEL > 0
  #ifdef SKIN_FAR
    const bool macroPixel = false;
  #else
    bool macroPixel = px < 0.046;
  #endif
  float closeUp = 0.0;
  if (macroPixel) closeUp = 1.0 - smoothstep(0.024,0.046,px);
  vec2 xyzUV = vec2(headPos.z + 0.41*headPos.x, headPos.y + 0.32*headPos.z);
  vec2 noiseUV = mix(xyzUV,mmUV,sheet);
  #if SKIN_LEVEL == 2
    // На high две медленные октавы уже посчитаны на вершинах.
    patchNoise = vec4(vSkinNoise.yx, vSkinNoise.y - vSkinNoise.x, headNoise);
  #else
    patchNoise = texture(uSkinDetail,vec3(noiseUV / (512.0 * 0.44),1.0)) * 2.0 - 1.0;
  #endif
  #if SKIN_LEVEL < 3
    // Даже при cell.a=1 и максимальном фолликуле диаметр не больше upper.
    // Сохраняем порог отсечения SKIN-3 для среднего и общего планов.
    float upper = max(0.105,0.08 + 0.52*st0.g*st0.g);
    bool poreVisible = px < 0.80*upper && sheet > 0.0 && lip+lid < 0.85;
    if (macroPixel) poreVisible = sheet > 0.0 && lip < 0.85;
  #endif
  // Зерно меняет и оттенок, и производную warp у соседей. Одно чтение
  // на полном кваде дешевле условного textureGrad на тестовой UHD 770.
  grain = texture(uSkinDetail,vec3(noiseUV / (512.0 * 0.054),1.0)) * 2.0 - 1.0;
#endif
#if SKIN_MICRO && SKIN_LEVEL == 3
  // Поворот отдельной октавы разрушает совпадение узлов случайного поля.
  flecks = texture(uSkinDetail, vec3(mat2(0.80,0.60,-0.60,0.80) * noiseUV / (512.0 * 1.12),1.0)) * 2.0 - 1.0;
#endif
vec2 warp = 0.086 * patchNoise.rg + 0.012 * grain.gb;
vec2 detailUV = (mmUV + warp)/(32.0*0.63);
vec4 cell = vec4(0.5);
#if SKIN_MICRO && SKIN_LEVEL > 0
  // Градиенты снимаем до ветвления. Для всех слоёв один и тот же
  // отпечаток пикселя, включая сдвиг узора относительно атласа.
  vec2 tileDx = dFdx(detailUV), tileDy = dFdy(detailUV);
  #if SKIN_LEVEL == 3
    cell = textureGrad(uSkinDetail,vec3(detailUV,0.0),tileDx,tileDy);
  #else
    if (poreVisible || (hasDyn && px < 0.23)) {
      cell = textureGrad(uSkinDetail,vec3(detailUV,0.0),tileDx,tileDy);
    }
  #endif
#endif
float mottle = headNoise + 0.47*patchNoise.b + 0.18*grain.g + 0.57*flecks.r;
float pores = 0.0, roll = 0.0, grooves = 0.0;
float fold = 0.0, flake = 0.0, lipLine = 0.0;
float grooveHeight = 0.0;
vec2 slope = vec2(0.0);
#if SKIN_MICRO
fold = 2.0*baked.a * sheet * (1.0 - smoothstep(0.26,1.05,px));
#if SKIN_LEVEL == 0
  // Один фильтрованный тайл с уже запечёнными уклоном, дном и бороздками.
  vec4 fast = texture(uSkinDetail,vec3(detailUV,3.0));
  float visiblePore = saturate(1.32*st0.g+0.15*st0.b) * detail * sheet * (1.0 - saturate(lip+lid));
  slope = (fast.xy - 128.0/255.0)*visiblePore;
  pores = fast.b*visiblePore;
  roll = length(slope)*0.47;
  grooves = fast.a*detail*sheet;
  grooveHeight = grooves;
#else
// Воронки, устья фолликулов, слегка светлый роговой валик.
// Вблизи биссектрисы RG усредняется с соседом, F2-F1 гасит ложные центры.
#if SKIN_LEVEL == 3
  const bool poreVisible = true;
#endif
if (poreVisible && cell.b > 0.04) {
  vec2 offset = (2.0*cell.rg-1.0) * 0.63 * vSkinStep.xy / 0.12;
  #if SKIN_LEVEL == 2
    vec2 diag = vSkinS2.w + vec2(vSkinNoise.z,-vSkinNoise.z);
    vec2 radial = diag*offset + vSkinNoise.w*offset.yx;
    float len = sqrt(max(dot(offset,radial),1e-8));
    vec2 direction = radial/len;
  #else
    float angle = PI * st1.a + 0.35*patchNoise.g + 0.17*(cell.a-0.5);
    vec2 axis = vec2(cos(angle), sin(angle));
    vec2 ortho = vec2(-axis.y,axis.x);
    float elong = 1.0 + 0.40 * (1.0 - smoothstep(0.48,0.90,st0.g));
    vec2 ell = vec2(dot(offset,axis)/elong, dot(offset,ortho)*elong);
    float len = max(length(ell),0.0001);
    vec2 direction = (ell.x/elong*axis + ell.y*elong*ortho) / len;
  #endif
  float diameter = clamp(0.08 + 0.52 * st0.g * st0.g * (0.27 + 0.73*cell.a),0.08,0.60);
  float follicle = smoothstep(0.94 - 0.62*st0.b,0.98 - 0.62*st0.b,cell.a);
  diameter = mix(diameter,0.105,follicle * (1.0-st0.g));
  #ifdef SKIN_FACE
    diameter = min(0.56, diameter * (1.22 + 0.10*st0.g));
  #endif
  float rad = len*(1.0 + 0.14*grain.b + 0.13*patchNoise.g) / (0.5*diameter + 0.28*px);
  float poreStrength = (1.0 - smoothstep(0.18,0.85,lip+lid))
    * saturate(0.09 + 1.30*st0.g + 0.38*follicle);
  float border = cell.b, rimWeight = 1.0;
  if (macroPixel) {
    // RG соседних ячеек нельзя принимать за центр железы. Запас
    // порядка одного текселя у биссектрисы, без разрыва в весе.
    border -= 0.066*closeUp;
    // На веке редкие мелкие устья, на кайме губ их нет.
    float duct = lid * smoothstep(0.48,0.93,cell.a) * (1.0-smoothstep(0.18,0.85,lip));
    poreStrength += closeUp * (0.28*duct - poreStrength*(0.54-0.68*cell.a));
    // Неравномерная стенка и частичный валик при том же центре.
    float wallNoise = 0.62*grain.r + 0.38*grain.a;
    rad *= 1.0 + closeUp * (0.14*wallNoise + (0.56*cell.a-0.28)*direction.x*direction.y);
    rimWeight += closeUp * (0.54*wallNoise - 0.19);
  }
  float coverage = 1.0 - smoothstep(0.30,1.04,rad);
  poreStrength *= (1.0 - smoothstep(poreRange.x,poreRange.y,px/diameter)) * smoothstep(0.04,0.21,border)
    * sheet * saturate(0.37+0.61*cell.a+0.32*flecks.a);
  pores = coverage * poreStrength;
  roll = skinCrease(rad-1.04,0.44) * poreStrength * rimWeight;
  slope = direction * (0.37 * skinCrease(rad-0.60,0.58)
                          - 0.088 * skinCrease(rad-1.30,0.33)) * poreStrength;
}

// Угол выбирает соседние поля, а не поворачивает UV вокруг начала
// атласа. Так градиент st1.a не растягивает рисунок на веке и у носа.
#if SKIN_LEVEL < 3
if (px < 0.23) {
#else
{
#endif
  if (macroPixel) {
    float sector = 4.0*st1.a;
    float i = floor(sector);
    vec2 p = detailUV*2.0, du = tileDx*2.0, dv = tileDy*2.0;
    vec4 a = textureGrad(uSkinDetail,vec3(p,4.0+mod(i,4.0)),du,dv);
    vec4 b = textureGrad(uSkinDetail,vec3(p,4.0+mod(i+1.0,4.0)),du,dv);
    vec4 micro = mix(a,b,fract(sector));
    grooves = micro.b * sheet;
    // На макро подменяем экранную производную отфильтрованным наклоном
    // того же поля. На переходе средняя высота остаётся на месте.
    grooveHeight = mix(grooves,0.27*sheet,closeUp);
    slope += (micro.rg - 128.0/255.0) * (0.72*closeUp*sheet*(1.0-lip)*(1.0-0.72*pores));
    // Наклон чешуйки уже в RG. Не дифференцируем её край вторично.
    flake = micro.a * closeUp * sheet;
  } else {
    vec4 grooveTile = textureGrad(uSkinDetail,vec3(detailUV,2.0),tileDx,tileDy);
    vec4 arc = abs(4.0*st1.a - vec4(0,1,2,3));
    grooves = dot(grooveTile,max(vec4(0.0),abs(arc-2.0)-1.0)) * detail * sheet;
    grooveHeight = grooves;
  }
}
#endif
if (lip > 0.0 && px < 0.23) {
  lipLine = lip * detail * pow2(0.5 + 0.5*cos(11.2*headPos.x + 0.56*headPos.y
                                           + 1.6*patchNoise.r + 0.48*grain.a));
}
#endif

// Всё от чтения dyn до цвета ложа и глянца плёнки идёт одной ветвью.
// После неё для освещения нужны только веса и уже готовый материал.
float content = 0.0, pus = 0.0, pearl = 0.0, pinkBase = 0.0, taut = 0.0;
float plug = 0.0, wall = 0.0, wet = 0.0, coreLight = 0.0;
vec2 mouthSlope = vec2(0.0);
float bare = 1.0-0.55*press;
float filmCover = 0.0, liquid = 0.0, broad = 0.0;
float surfaceHeight = 0.0, grainWeight = 0.0, grainScale = 0.0;
vec3 albedo = baked.rgb*baked.rgb;
float oil = st0.r * (0.31 + 1.30*uPatient.w);
skinScatterWeight = 1.0;
skinTransmission = vec3(0.0);
#if SKIN_SSS
  float thin = region.b * (1.0 - 0.41*st1.r) * (1.0 - 0.39*st0.a);
  skinTransmission = vec3(0.54,0.099,0.026)*thin;
#endif
if (hasDyn) {
  float rim = 0.0, crust = 0.0, grazed = 0.0, scar = 0.0;
  float edge = 0.0, woundEdge = 0.0;
  d0 = textureLod(uSkinD0,atlasUV,0.0) * sheet;
  d1 = textureLod(uSkinD1,atlasUV,0.0) * sheet;
  d2 = textureLod(uSkinD2,atlasUV,0.0) * sheet;
  d3 = textureLod(uSkinD3,atlasUV,0.0) * sheet;
  oil = saturate(oil + 0.84*d3.a);
  
  float ragged = (0.055 * patchNoise.a + 0.092 * grain.r) * detail;
  scar = smoothstep(0.025,0.85,d3.r);
  crust = smoothstep(0.12,0.49,d2.g*(1.0+0.48*ragged));
  // В игре вскрытое ложе рисует сам очаг. Оно остаётся влажным даже
  // до появления первой капли и независимо от следов жидкости в dyn2.
  grazed = smoothstep(0.07,0.50,d3.b*(1.0+0.22*ragged)) * (1.0-crust);
  woundEdge = grazed * (1.0-smoothstep(0.26,0.55,d3.b));
  #if SKIN_FILM
    if (d2.b > 0.0) {
      wet = smoothstep(0.002,0.062,d2.b*(1.0+0.15*ragged));
      edge = wet*(1.0-smoothstep(0.046,0.21,d2.b));
    }
  #endif
  if (activity.z > 0.0) {
    // Диск в миллиметрах. Сила окисления управляет цветом и исчезновением
    // пробки, а не её контуром. AA зависит от проекции на экран.
    vec2 offsetUV = atlasUV*1024.0 - activity.xy;
    vec2 delta = offsetUV * (2.0*vSkinStep.xy);
    // На крыле носа оси UV не ортогональны. Переводим в касательную
    // плоскость через экранный якобиан, сохраняя круг в системе головы.
    vec2 du = uvDx*1024.0, dv = uvDy*1024.0;
    float jac = du.x*dv.y - du.y*dv.x;
    if (abs(jac) > 1e-8) {
      mat3 basis = skinFrame(skinGeometryN);
      vec2 localDx = (viewDx*basis).xy, localDy = (viewDy*basis).xy;
      delta = (localDx * (offsetUV.x*dv.y - offsetUV.y*dv.x)
             + localDy * (offsetUV.y*du.x - offsetUV.x*du.y)) / jac;
    }
    float radius = activity.z * 2.0 * sqrt(vSkinStep.x*vSkinStep.y);
    float dist = length(delta);
    float sd = dist - radius;
    float aa = max(0.009,0.59*px);
    float strength = smoothstep(0.025,0.46,activity.a) * sheet * saturate(radius/aa);
    float band = 0.033 + 0.095*radius;
    plug = strength * (1.0-smoothstep(-aa,aa,sd));
    wall = smoothstep(-2.1*band,0.0,sd);
    rim = strength * skinCrease(sd-0.82*band,1.24*band+aa)
          * saturate(band/aa);
    // Внутренняя стенка падает к центру, снаружи валик спускается к коже.
    mouthSlope = delta / max(dist,0.001) * strength * detail
      * (0.42*skinCrease(sd+0.4*band,1.55*band) - 0.19*skinCrease(sd-1.4*band,band));
  } else if (d2.r > 0.0) {
    plug = smoothstep(0.25,0.48,d2.r);
    rim = skinCrease(d2.r-0.19,0.18);
  }
  if (d1.r + d0.a + d0.r > 0.0) {
    // Точная высота нужна только на очаге. На малом куполе интерполяция
    // высоты вершин через 0.4 мм дала бы видимые грани в цвете крышки.
    float h = 0.0;
    #if SKIN_MACRO
      h = max(0.0, textureLod(uHeight,atlasUV,0.0).r);
    #endif
    float intact = 1.0-saturate(plug + crust + grazed);
    float lift = smoothstep(0.008,0.115,h);
    float thinCap = smoothstep(0.15,0.43,d1.a);
    float swelling = smoothstep(0.20,0.53,d0.a + 0.36*d0.r);
    // У папулы G содержит вклад сыворотки, но R ≈ 0.06. У закрытого
    // комедона R велик даже при A = 0. Поэтому две независимые маски.
    pus = smoothstep(0.28,0.83,d1.g) * thinCap;
    float white = (1.0-smoothstep(0.09,0.34,d1.g+d1.b))
                * smoothstep(0.12,0.64,d1.r) * (0.22+0.78*max(lift,thinCap));
    pearl = white * smoothstep(0.21,0.39,d1.a) * (1.0-smoothstep(0.002,0.028,d0.a));
    float cream = smoothstep(0.07,0.52,d1.r) * pus;
    float under = smoothstep(0.10,0.66,d1.r) * max(0.42*thinCap,d1.b);
    content = max(under,max(cream,white)) * intact;
    float crown = 0.65*smoothstep(0.08,0.80,d1.r) + 0.35*smoothstep(0.012,0.39,h);
    coreLight = content * crown * (1.0 - saturate(1.5*d1.b));
    pinkBase = skinCrease(d1.g-0.39,0.39) * smoothstep(0.012,0.12,d1.r)
             * smoothstep(0.065,0.24,d1.a) * swelling * intact;
    // Натяжение идёт по выпуклости, а не до внешней границы ореола.
    taut = max(swelling * smoothstep(0.01,0.18,h),content) * intact;
    float boost = max(0.15*taut,0.68*white + 0.40*cream);
    relief *= 1.0 + boost*intact*(1.0-press)*(1.0-wet);
  }
  float smoothing = saturate(0.60*d0.a + 0.90*taut + 0.55*press + scar + grazed + plug + rim + crust);
  bare = (1.0-smoothing)*(1.0-0.985*wet);

  if (sheet < 0.9999 || dot(d0,vec4(1.0)) + d3.g + d2.g + press + pinkBase > 0.0) {
    vec4 vascular = d0;
    vascular.r = saturate(d0.r * (1.0 + 0.085*mottle) + 0.19*pinkBase
        + 0.45*(1.0-crust)*smoothstep(0.025,0.22,d2.g));
    vascular.r *= 1.0-0.94*pearl;
    albedo = tissueAlbedo(st0,st1,region,vascular,d3,uPatient,press,0.0);
  }
  ${mr}
  float crack = (1.0 - smoothstep(0.015,0.12,cell.b + 0.08*grain.g)) * detail;
  float raised = crust*(0.052 - 0.025*crack) + 0.025*woundEdge - 0.013*grazed
               - 0.033*scar + 0.025*scar*(1.0-scar);
  surfaceHeight += raised*(1.0-wet);
  #if SKIN_FILM
    if (wet > 0.0) surfaceHeight += 0.4*d2.b*wet + 0.019*edge;
  #endif
  grainWeight += (1.55*crust + 0.42*plug)*(1.0-wet);
  
  if (scar > 0.0) albedo = mix(albedo,vec3(0.69,0.51,0.41),0.40*scar);
  if (content > 0.0) {
    vec3 keratin = mix(vec3(0.83,0.72,0.57),vec3(0.98,0.95,0.88),pearl);
    vec3 core = mix(keratin,vec3(0.99,0.865,0.49),pus);
    core = mix(core,vec3(0.24,0.006,0.021),saturate(1.28*d1.b));
    // У плеча купола свет проходит более длинный путь через кровоснабжаемую
    // ткань. Розовая полутень переходит в исходный воспалённый ореол.
    core *= mix(vec3(0.90,0.62,0.60),vec3(1.0),saturate(0.74+0.53*coreLight-0.51*pus));
    core *= 0.87 + 0.15*coreLight + 0.018*grain.a;
    float opacity = content * (0.70 + 0.23*max(pearl,pus) + 0.06*d1.a);
    albedo = mix(albedo,core,opacity);
  }
  if (plug + rim > 0.0) {
    albedo = mix(albedo,vec3(0.81,0.69,0.51),rim*0.64);
    vec3 oxidized = mix(vec3(0.063,0.026,0.010),vec3(0.010,0.003,0.0015),activity.a);
    albedo = mix(albedo,oxidized*(1.0-0.57*wall + 0.26*grain.a + 0.11*patchNoise.g),plug);
  }
  if (grazed > 0.0) {
    float beads = smoothstep(0.68,0.91,grain.a + 0.32*patchNoise.b + 0.18*st1.g) * fine * st1.g;
    float pool = saturate(0.83*smoothstep(0.37,0.96,d3.b)+0.37*beads+0.14*grain.b);
    vec3 wound = mix(vec3(0.225,0.006,0.022),vec3(0.075,0.001,0.010),pool);
    albedo = mix(albedo,wound*(1.0-0.18*woundEdge),grazed);
  }
  if (crust > 0.0) {
    vec3 scab = mix(vec3(0.068,0.003,0.010),vec3(0.119,0.027,0.015),saturate(d2.g + 0.38*grain.g));
    albedo = mix(albedo,scab*(1.0 - 0.63*crack + 0.24*grain.b),crust);
  }
  #if SKIN_FILM
    if (wet > 0.0) {
      float kind = skinFilmKind(atlasUV);
      vec3 k = vec3(0.04,0.09,0.40);
      vec3 pigment = vec3(0.0);
      float thickness = 0.4*d2.b;
      if (kind == 2.0) {
        k = vec3(28.0,125.0,97.0);
        pigment = mix(vec3(0.205,0.004,0.019),vec3(0.058,0.0009,0.009),
                      smoothstep(0.009,0.18,thickness));
      } else if (kind == 1.0) {
        k = vec3(10.0,13.0,22.0);
        pigment = vec3(0.91,0.73,0.34);
      } else if (kind == 3.0) {
        k = vec3(5.1,7.0,11.0);
        pigment = vec3(0.77,0.59,0.32);
      }
      vec3 trans = exp(-k*(thickness+0.012*edge));
      filmCover = wet*(1.0-trans.g);
      albedo = mix(albedo,mix(pigment,albedo,trans),wet)*(1.0-0.14*edge);
    }
  #endif

  float polish = saturate(0.45*taut + 0.62*lip + 0.40*content);
  liquid = max(wet,grazed);
  float meniscus = max(edge,woundEdge*(1.0-wet));
  skinNarrow = mix(skinNarrow + 0.043*d0.a,0.215,polish);
  skinNarrow = mix(skinNarrow,0.159,content*max(pus,pearl));
  skinNarrow = mix(skinNarrow,0.285,plug);
  skinNarrow = mix(skinNarrow + 0.048*press,0.158-0.045*meniscus,liquid);
  skinLobe = saturate(skinLobe + 0.25*d0.a + 0.50*polish + 0.19*content);
  skinLobe = mix(skinLobe,0.24,plug);
  skinLobe = mix(skinLobe*(1.0-press*0.35)*(1.0-crust)*(1.0-scar),0.83+0.16*meniscus,liquid);
  broad = clamp(broad - 0.15*polish + 0.13*scar + 0.31*crust,0.31,0.92);
  #if SKIN_SSS
    skinScatterWeight = (1.0 - saturate(plug+crust+grazed+filmCover))*(1.0-0.54*scar)*(1.0-0.72*taut);
    skinTransmission = skinTransmission*skinScatterWeight
                     + vec3(0.49,0.29,0.095)*coreLight*pus*(1.0-filmCover);
  #endif
} else {
  oil = saturate(oil);
  if (sheet < 0.9999 || press > 0.0) {
    albedo = tissueAlbedo(st0,st1,region,vec4(0.0),vec4(0.0),uPatient,press,0.0);
  }
  ${mr}
  skinNarrow = mix(skinNarrow,0.215,0.62*lip) + 0.048*press;
  skinLobe = (skinLobe + 0.31*lip)*(1.0-0.35*press);
  broad -= 0.093*lip;
}
diffuseColor.rgb = clamp(albedo,vec3(0.0005),vec3(0.99));
skinNarrow += 0.047*(1.0-detail);
// Для PMREM (и LTC до ultra) одно эффективное значение.
// Оба прямых лепестка делят общую энергию границы.
roughnessFactor = mix(broad,skinNarrow,skinLobe);
skinVellus = st0.b*(1.0-lip)*bare;

// Производные после схождения ветвей. Плоский пиксель на границе
// складки или мениска сохраняет наклон, если приподнят сосед.
vec2 dh = vec2(dFdx(surfaceHeight),dFdy(surfaceHeight));
skinBaseN = normal;
bool tilt = any(notEqual(dh,vec2(0.0)));
#if SKIN_MICRO && SKIN_LEVEL > 0 && SKIN_LEVEL < 3
  tilt = tilt || px < 0.23 || poreVisible;
#elif SKIN_MICRO
  tilt = true;
#endif
if (tilt || activity.a != 0.0) {
  mat3 basis = skinFrame(normal);
  vec2 ripple = skinSlope(dh,(viewDx*basis).xy,(viewDy*basis).xy);
  slope += clamp(ripple,vec2(-0.50),vec2(0.50));
  if (hasDyn) slope += mouthSlope*(1.0-wet);
#if SKIN_MICRO
  slope += grainScale * grain.rg * grainWeight;
  slope += 0.029*patchNoise.ag*detail*bare;
#endif
  if (activity.a != 0.0) skinBaseN = normalize(basis * vec3(-relief,1.0));
  vec2 wetRelief = hasDyn ? relief*(1.0-0.14*wet) : relief;
  normal = normalize(basis * vec3(-wetRelief - slope,1.0));
}
nonPerturbedNormal = skinBaseN;
#if SKIN_LEVEL == 1 && SKIN_SSS
  skinCurvature = min(4.0, length(fwidth(skinBaseN))/max(0.001,length(fwidth(headPos))));
#endif
`,gr=[{variance:.0064,weight:[.233,.455,.649]},{variance:.0484,weight:[.1,.336,.344]},{variance:.187,weight:[.118,.198,0]},{variance:.567,weight:[.113,.007,.007]},{variance:1.99,weight:[.358,.004,0]},{variance:7.41,weight:[.078,0,0]}];function _r(e){let t=[0,0,0],n=0,r=0;for(let i of e)for(let e=0;e<3;++e)t[e]+=i.weight[e],n+=i.weight[e]*i.variance,r+=i.weight[e];return{weight:t,variance:n/r}}var ei=[_r(gr.slice(1,4)),_r(gr.slice(4))],ti=`
varying vec3 vViewPosition;
layout(location = 1) out highp vec4 skinGuide;
#include <common>
#include <normal_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <shadowmap_pars_fragment>
${r}

#if NUM_RECT_AREA_LIGHTS > 0
  vec3 skinPanel(RectAreaLight light, vec3 p, vec3 n) {
    vec3 x = light.halfWidth, y = light.halfHeight;
    vec3 corners[4];
    corners[0] = light.position + x - y;
    corners[1] = light.position - x - y;
    corners[2] = light.position - x + y;
    corners[3] = light.position + x + y;
    // При единичной матрице LTC важна только нормаль. Вместо V задаём
    // устойчивый опорный вектор для выбора касательного базиса.
    vec3 axis = abs(n.y) < 0.9 ? vec3(0,1,0) : vec3(1,0,0);
    return light.color * LTC_Evaluate(n, axis, p, mat3(1.0), corners);
  }
#endif

#undef STANDARD
#undef RE_Direct
#undef RE_Direct_RectArea
#undef RE_IndirectDiffuse
#undef RE_IndirectSpecular
#define RE_Direct(lt,p,n,v,c,m,s) s.directDiffuse += lt.color * (RECIPROCAL_PI * saturate(dot(n,lt.direction)))
#define RE_Direct_RectArea(lt,p,n,v,c,m,s) s.directDiffuse += skinPanel(lt,p,n)
void main() {
  if (vSkinUV.z < 0.001 || vSkinStep.z < 0.99999) discard;
  // В UV winding может быть обратным. Нужна наружная нормаль головы.
  vec3 normal = normalize(skinFrame(normalize(vNormal)) * vec3(-skinRelief(skinCoords()), 1.0));
  skinGuide = vec4(normal, vSkinUV.z);
  ReflectedLight reflectedLight;
  reflectedLight.directDiffuse = vec3(0.0);
  #include <lights_fragment_begin>
  gl_FragColor = vec4(reflectedLight.directDiffuse, 1.0);
}
`,ni=new WeakMap;function ri(e,t){if(typeof e.flush!=`function`||Object.isFrozen(e))return()=>{};let n=ni.get(e);if(!n){let t=new Set,r=e.flush,i,a;function o(n,...o){return i!==n&&(i=n,a=Object.create(n),a.copyTextureToTexture=function(r,i,a,o,...s){let c=n.copyTextureToTexture(r,i,a,o,...s);if(i===e.height.texture||e.dyn.includes(i)){let e=o?.x??0,n=o?.y??0,s=a?a.max.x-a.min.x:r.image.width,c=a?a.max.y-a.min.y:r.image.height;for(let r of t)r(i,e,n,e+s,n+c)}return c}),r.call(this,a,...o)}n={listeners:t,original:r,flush:o},e.flush=o,ni.set(e,n)}return n.listeners.add(t),()=>{n.listeners.delete(t),n.listeners.size||(e.flush===n.flush&&(e.flush=n.original),ni.delete(e))}}var ii=`
in vec4 headPoint;
out vec4 baseColor;
uniform highp sampler2DArray uSkinStatic;
uniform vec4 uPatient, uBrowEye, uNoseMouth;
${fr}

float skinCrease(float d, float width) {
  float a = clamp(1.0 - abs(d) / width, 0.0, 1.0);
  return a*a*(3.0-2.0*a);
}

float skinFolds(vec3 p, float age, float lid, float grain, float px) {
  // Все опорные точки взяты из landmarks конкретной головы.
  float x = abs(p.x);
  float y = p.y - uBrowEye.x;
  float span = max(12.0, uBrowEye.y - uBrowEye.x);
  float wav = y + 0.0025*x*x + 0.45*sin(0.26*p.x + 0.21*y) + 0.17*grain;
  float forehead = (skinCrease(wav - 0.32*span, 0.54 + px)
       + 0.73 * skinCrease(wav - 0.46*span + 0.36*sin(0.22*p.x), 0.40 + px)
       + 0.48 * skinCrease(wav - 0.60*span, 0.51 + px)) * (1.0-smoothstep(16.0,44.0,x));
  vec2 e = vec2(x,p.y) - uBrowEye.zw;
  float crow = (skinCrease(e.y + 0.39*e.x + 0.18*grain, 0.29 + px)
       + skinCrease(e.y - 0.12*e.x + 0.11*grain, 0.34 + px)
       + 0.7*skinCrease(e.y + 0.86*e.x, 0.25 + px))
       * smoothstep(-2.0,3.0,e.x) * (1.0-smoothstep(5.0,17.0,e.x));
  float down = (uNoseMouth.y-p.y) / max(8.0,uNoseMouth.y-uNoseMouth.w);
  float nx = mix(uNoseMouth.x, uNoseMouth.z + 3.0, down) + 2.2*sin(2.3*down);
  float smile = skinCrease(x - nx + 0.13*grain, 0.67 + px)
       * smoothstep(-0.24,0.21,down) * (1.0-smoothstep(0.62,1.53,down));
  float eyelid = lid * skinCrease(e.y - 2.8 + 0.022*(e.x+13.0)*(e.x+13.0), 0.38 + px);
  return age*(forehead + 0.66*crow + smile) + 0.42*eyelid;
}

void main() {
  // На переходном треугольнике вес меняется от 0 до 1. Его производная
  // отличает даже край такого треугольника от полноценной части листа.
  float gradient = fwidth(headPoint.w);
  if (headPoint.w < 0.99999 || gradient > 0.00001) discard;
  ivec2 cell = ivec2(gl_FragCoord.xy);
  vec4 st0 = texelFetch(uSkinStatic, ivec3(cell,0), 0);
  vec4 st1 = texelFetch(uSkinStatic, ivec3(cell,1), 0);
  vec4 st2 = texelFetch(uSkinStatic, ivec3(cell,2), 0);
  vec3 region = st2.rgb;
  vec3 albedo = tissueAlbedo(st0, st1, region, vec4(0.0), vec4(0.0), uPatient, 0.0, 0.0);
  float age = clamp((uPatient.z - 20.0) / 25.0, 0.0, 1.0);
  float fold = skinFolds(headPoint.xyz, 0.18 + 0.97 * age, region.g, 0.0, 0.0);
  #ifdef SKIN_FACE
    // В A сохраняем складки и локальное затенение. Канал читается также
    // при пересчёте альбедо под пальцем и на воспалённой коже.
    float occlusion = st2.a * (1.42 - 0.42 * st2.a);
    baseColor = vec4(sqrt(albedo), min(1.0, 0.09 * fold + occlusion));
  #else
    baseColor = vec4(sqrt(albedo), 0.5 * fold);
  #endif
}
`,ai=C.toHalfFloat,oi=ai(-1),si=Math.PI*1.25**2*(.775**2+.45**2/20),ci=[`low`,`medium`,`high`,`ultra`],li=[`beauty`,`albedo`,`normal`,`specular`,`sss`,`height`,`pores`,`dyn0`,`dyn1`,`dyn2`,`dyn3`,`dyn0a`,`dyn1a`,`dyn2a`,`dyn3a`],{clamp:ui}=k,di={macro:`SKIN_MACRO`,micro:`SKIN_MICRO`,film:`SKIN_FILM`,contact:`SKIN_CONTACT`,sss:`SKIN_SSS`,secondLobe:`SKIN_SECOND_LOBE`};function fi({geometry:e,grid:t}){if(!t)return e.boundingBox?[e.boundingBox]:[];let{w:n,h:r}=t,i=e.attributes.position,a=[],o=new q;for(let e=0;e<=r;e+=64)for(let t=0;t<=n;t+=64){let s=new me;for(let a=e;a<=r&&a<e+64;a++)for(let e=t;e<=n&&e<t+64;e++)s.expandByPoint(o.fromBufferAttribute(i,a*(n+1)+e));a.push(s)}return a}function pi(e,{uHeight:t,uSkinMacro:n}){return e.onBeforeCompile=e=>{e.uniforms.uHeight=t,e.uniforms.uSkinMacro=n,dr(e,`shadow`)},e.customProgramCacheKey=()=>`pore-height-`+e.type,e}function mi({renderer:e,scene:t,camera:n,head:r,maps:i,quality:a=`high`}){let s=r.landmarks,c=function(){let e=262144,t=new Uint8Array(e*4*8),n=new Float32Array(e).fill(1e3),r=new Float32Array(e).fill(1e3),i=73939133,a=()=>(i^=i<<13,i^=i>>>17,((i^=i<<5)>>>0)/4294967296);for(let e=0;e<32;++e)for(let i=0;i<32;++i){let o=(i+.08+.84*a())*16,s=(e+.08+.84*a())*16,c=Math.floor(256*a());for(let e=Math.floor(s-24);e<s+24;++e){let i=(e+.5-s)/16;for(let a=Math.floor(o-24);a<o+24;++a){let s=(a+.5-o)/16,l=s*s+i*i,u=(e&511)*512+(a&511);l>=r[u]||(l<n[u]?(r[u]=n[u],n[u]=l,t[u*4]=Math.round(127.5+127.5*Math.max(-1,Math.min(1,s))),t[u*4+1]=Math.round(127.5+127.5*Math.max(-1,Math.min(1,i))),t[u*4+3]=c):r[u]=l)}}}for(let i=0;i<e;++i){t[4*i+2]=Math.min(255,Math.round(255*(Math.sqrt(r[i])-Math.sqrt(n[i]))));for(let n=0;n<4;++n)t[4*(i+e)+n]=a()*256}let o=e=>Math.max(0,Math.min(1,e)),s=e=>{let t=.5+.5*Math.cos(e);return t*t*t*t};for(let r=0;r<e;++r){let i=4*r,a=i+12*e,c=(t[i]/127.5-1)*.63,l=(t[i+1]/127.5-1)*.63,u=o(t[i+2]/50),d=t[i+3]/255,f=t[i+4*e]/127.5-1,p=11.3+3.1*d,m=c*p,h=l*p*1.4,g=.55*s(m+h+5.1*d+.2*f)+.43*s(.85*(m-h)+4.4*d),_=Math.sqrt(n[r])*.63,v=_/(.077+.074*d),y=u*(.45+.55*d),b=y*(.33*o(1-Math.abs(v-.63)/.59)-.085*o(1-Math.abs(v-1.25)/.34))/Math.max(.001,_);t[a]=Math.round(128+255*c*b),t[a+1]=Math.round(128+255*l*b),t[a+2]=Math.round(255*y*o((1.02-v)*1.33)),t[a+3]=Math.round(255*(g*u+.27*(1-u)))}(function(e,t,n){let r=t*t,i=[[14,24,-13,26],[-7,27,-28,9],[-24,14,-26,-13],[-27,-7,-9,-28]];function a(){let e=ir(t,7,n),i=ir(t,19,n),a=ir(t,48,n),o=ir(t,121,n);for(let t=0;t<r;t++)e[t]=.023*e[t]+.0068*i[t]+.0019*a[t]+52e-5*o[t];return e}let o=a(),s=a(),c=function(e,t){let n=new Float32Array(e*e);for(let r=0;r<1450;r++){let r=t()*e,i=t()*e,a=t()*2*Math.PI,o=Math.cos(a),s=Math.sin(a),c=2.2+4.7*t(),l=c*(.4+.45*t()),u=.23+.77*t();for(let t=Math.floor(i-c);t<i+c;t++)for(let a=Math.floor(r-c);a<r+c;a++){let d=a+.5-r,f=t+.5-i,p=(d*o+f*s)/c,m=(f*o-d*s)/l,h=p*p+m*m;if(h>=1)continue;let g=Math.max(0,1-3.6*(h-.45)**2),_=u*(.24*(1-h)**2+g*g*Math.max(0,m+.22)),v=(t&511)*e+(a&511);n[v]=Math.max(n[v],_)}}return n}(t,n),l=ir(t,15,n),u=ir(t,23,n),d=ir(t,88,n),f=ir(t,192,n),p=ir(t,30,n),m=ir(t,12,n),h=new Float32Array(r);for(let a=0;a<4;++a){let[g,_,v,y]=i[a],b=4*r*(4+a);for(let i=0;i<r;++i){let r=((i&511)+.5)/t+o[i],a=(Math.floor(i/t)+.5)/t+s[i],x=d[i],S=l[i],C=u[i],w=g*r+_*a+.39*m[i]+.11*C+.135*p[i],T=v*r+y*a+.31-.31*S+.12*p[i]-.14*C,E=ar(w,6.5+1.7*C,Math.max(0,.12-.7*C)),D=ar(T,7.1-1.7*S,Math.max(0,.12+.61*S)),O=E*Math.max(0,.45+.39*S+.32*p[i]+.21*x)+D*Math.max(0,.39+.4*C-.23*m[i]-.18*x),k=c[i]*Math.max(0,.7-.45*S+.3*x),A=b+4*i,j=.067*f[i]+.048*x+.075*(n()-.5);e[A+2]=Math.max(0,Math.min(255,Math.round(255*(.055+O-j)))),e[A+3]=Math.min(255,Math.round(255*k)),h[i]=-.01*O+.0032*k+7e-4*x+.017*j}let x=255*t/12.9024;for(let n=0;n<r;++n){let r=b+4*n,i=n&-512,a=h[i+(n+1&511)]-h[i+(n-1&511)],o=h[n+t&262143]-h[n-t&262143];e[r]=Math.max(0,Math.min(255,Math.round(128+x*a))),e[r+1]=Math.max(0,Math.min(255,Math.round(128+x*o)))}for(let n=0;n<t;++n){let i=b+4*t*(2*n&511);for(let o=0;o<t;++o){let s=i+4*(2*o&511)+2,c=s+4*t;e[8*r+4*(n*t+o)+a]=Math.round((e[s]+e[s+4]+e[c]+e[c+4])*.25)}}}})(t,512,a);let c=new I(t,512,512,8);return c.name=`Skin • pores / grain / furrows`,c.wrapS=c.wrapT=ee,c.generateMipmaps=!0,c.magFilter=O,c.minFilter=f,c.needsUpdate=!0,c}(),l=function(e){let{width:t,data:n}=e.metric.image,r=new Uint8Array(t*t).fill(16),i=e.atlas?.mask,a=e.atlas?.size;for(let e=0;e<t;++e)for(let o=0;o<t;++o){let s=e*t+o;o&&e&&o!==t-1&&e!==t-1&&n[s*4+3]||(r[s]=0),i&&!i[Math.floor((e+.5)*a/t)*a+Math.floor((o+.5)*a/t)]&&(r[s]=0),r[s]&&(r[s]=Math.min(r[s],r[s-1]+1,r[s-t]+1))}for(let e=r.length-t-2;e>=t;--e)r[e]&&(r[e]=Math.min(r[e],r[e+1]+1,r[e+t]+1));let o=new Uint16Array(t*t*8);o.set(n);for(let e=0;e<r.length;++e)o[4*e+2]=C.toHalfFloat(Math.min(1,r[e]/8));let s=new I(o,t,t,2);return s.type=v,s.name=`Skin • metric / activity`,s.minFilter=s.magFilter=O,s.needsUpdate=!0,s}(i),m=function(){let e=new Uint8Array(65536),t=new Float64Array(384),n=new Float64Array(128),r=new Float64Array(128);for(let e=0;e<128;e++)n[e]=Math.max(-1,(e-64)/63),r[e]=Math.sqrt(1-n[e]**2);let i=new Float64Array(48),a=new Float64Array(48),o=new Float64Array(48);for(let s=0;s<128;s++){let c=4*(s/127)**2;t.fill(0);for(let{variance:e,weight:s}of gr){let l=c*Math.sqrt(e),u=2*Math.asin(Math.min(1,2.25*l))/48,d=0;for(let e=0;e<48;e++){let t=(e+.5)*u,n=l?2*Math.sin(t*.5)/l:0;i[e]=Math.cos(t),a[e]=Math.sin(t),o[e]=Math.exp(-.5*n*n),d+=2*o[e]}for(let e=0;e<128;e++){let c=0;for(let t=0;t<48;t++){let s=n[e]*i[t],l=r[e]*a[t];c+=(Math.max(0,s+l)+Math.max(0,s-l))*o[t]}for(let n=0;n<3;n++)t[e*3+n]+=s[n]*c/d}}for(let n=0;n<128;n++){let r=4*(s*128+n);for(let i=0;i<3;i++)e[r+i]=Math.round(255*t[n*3+i]);e[r+3]=255}}let s=new at(e,128,128,ut,E);return s.name=`Skin diffusion / NoL × curvature`,s.minFilter=s.magFilter=O,s.needsUpdate=!0,s}(),h=function(e,t){let{width:n,data:r}=t.image,i=r.subarray(4*n*n),a=4*n,o=e.dyn,s=e.height.texture;if(!(s.image.width===a*2&&s.image.height===a*2&&s.image.data instanceof Uint16Array&&o.every(e=>e.image.width===a&&e.image.height===a&&e.image.data instanceof Uint8Array&&e.image.data.byteOffset%4==0))){for(let e=3;e<i.length;e+=4)i[e]=ai(1);return{update(){},invalidate(){},dispose(){}}}let[c,l,u,d]=o.map(({image:{data:e}})=>new Uint32Array(e.buffer,e.byteOffset,a*a)),f=o[2].image.data,p=function(e,t,n){let r=t*8,i=r/64,a=e.image.data,o=new Uint8Array(t*t),s=new Uint8Array(i*i),c=new Uint8Array(i*i),l=!1,u=-1;function d(e=0,t=0,n=r,a=r){l=!0;for(let r=t>>6;r<Math.ceil(a/64);r++)s.fill(1,r*i+(e>>6),r*i+Math.ceil(n/64))}return{coverage:o,mark:d,update:function(){if(u!==e.version&&(d(),u=e.version),!l)return!1;let f=!1;for(let e=0;e<s.length;e++){if(!s[e])continue;s[e]=0;let l=e%i*8,u=Math.floor(e/i)*8,d=0;e:for(let e=0;e<64;e++){let t=(8*u+e)*r+8*l;for(let e=t;e<t+64;e++)if(a[e]&32767){d=1;break e}}if(d!==c[e]){c[e]=d;for(let e=Math.max(0,u-1);e<Math.min(t,u+9);e++)for(let r=Math.max(0,l-1);r<Math.min(t,l+9);r++){let i=e*t+r,a=i*4+3;if(o[i]+=d?1:-1,n[a]&&n[a]!==oi)continue;let s=o[i]?oi:0;n[a]!==s&&(n[a]=s,f=!0)}}}return l=!1,f}}}(s,n,i),m=new Uint8Array(n*n),h=new Uint32Array(n*n),g=[-1,-1,-1,-1],_=0,v=!0;function y(e,t,r,i){let a=Math.max(0,(e>>2)-3),o=Math.min(n,Math.ceil(r/4)+3),s=Math.max(0,(t>>2)-3),c=Math.min(n,Math.ceil(i/4)+3);for(let e=s;e<c;e++)for(let t=a;t<o;t++){let r=e*n+t;m[r]||(m[r]=1,h[_++]=r)}}let b=ri(e,(e,t,n,r,i)=>{e===s?p.mark(t,n,r,i):y(t,n,r,i)}),x=new Int32Array(128),S=new Uint8Array(a*a),C=[-1,1,-a,a];function w(e,t,n,r){let o=0,s=0,c=0,l=0,u=1;x[0]=e,S[e]=1;for(let e=0;e<u&&u<x.length;e++){let r=x[e],i=f[4*r],d=r%a,p=Math.floor(r/a);o=Math.max(o,i),s+=i,c+=(d+.5-t)*i,l+=(p+.5-n)*i;for(let e of C){if(e===-1&&!d||e===1&&d===a-1)continue;let t=r+e;if(!S[t]&&f[4*t]&&(x[u++]=t,S[t]=1,u===x.length))break}}for(let e=0;e<u;e++)S[x[e]]=0;u!==x.length&&(i[r]=ai(c/s),i[r+1]=ai(l/s),i[r+2]=ai(Math.sqrt(s/(o*si))),i[r+3]=ai(o/255))}return{update:function(){for(let e=0;e<4;e++)o[e].version!==g[e]&&_<m.length&&y(0,0,a,a),g[e]=o[e].version;let e=p.update();if(_||v||e){for(let t=0;t<_;t++){let r=h[t],o=r%n*4,s=Math.floor(r/n)*4,g=Math.max(0,o-2),_=Math.min(a,o+6),v=Math.min(a,s+6),y=0,b=-1,x=1/0;for(let e=Math.max(0,s-2);e<v;e++)for(let t=g;t<_;t++){let n=e*a+t;if(y|=c[n]|l[n]|u[n]|d[n],!f[4*n])continue;let r=(t-o-1.5)**2+(e-s-1.5)**2;r<x&&(b=n,x=r)}let S=r*4,C=i[S],T=i[S+1],E=i[S+2],D=i[S+3];i[S]=i[S+1]=i[S+2]=0,i[S+3]=y?15360:p.coverage[r]?oi:0,b>=0&&w(b,o,s,S),(C!==i[S]||T!==i[S+1]||E!==i[S+2]||D!==i[S+3])&&(e=!0),m[r]=0}_=0,(e||v)&&(v&&t.addLayerUpdate(0),t.addLayerUpdate(1),t.needsUpdate=!0,v=!1)}},invalidate(){v=!0,g.fill(-1),p.mark()},invalidateHeight:p.mark,dispose:b}}(i,l),g=!e.extensions.has(`EXT_color_buffer_float`),_=function(e,t){let n=e.height.texture,{width:r,height:i}=n.image,a=Math.ceil(r/64),s=Math.ceil(i/64),c=new Uint8Array(a*s),l=new u(new Float32Array(a*s*2),2).setUsage(T),d=new p;d.setAttribute(`position`,new o([0,0,0,1,0,0,1,1,0,0,1,0],3)),d.setIndex([0,1,2,0,2,3]),d.setAttribute(`tileOrigin`,l);let f=new ne(r,i,{format:t?ut:H,type:t?E:v,minFilter:O,magFilter:O,depthBuffer:!1,stencilBuffer:!1,samples:0,generateMipmaps:!1});f.texture.name=`SkinSlope`;let m=new nt({name:`SkinSlopeTiles`,defines:t?{PACK_SLOPE:1}:{},glslVersion:te,vertexShader:`
in vec2 tileOrigin;
uniform vec2 tileStep;
void main() {
  gl_Position = vec4((tileOrigin + position.xy) * tileStep * 2.0 - 1.0, 0.0, 1.0);
}
`,fragmentShader:`
uniform sampler2D uHeight;
out vec4 outSlope;
float heightAt(ivec2 p) {
  return texelFetch(uHeight, clamp(p, ivec2(0), textureSize(uHeight,0) - 1), 0).r;
}
float slopeAt(ivec2 p, ivec2 stepXY) {
  // Центрированная производная четвёртого порядка, мм на тексель.
  return (8.0 * (heightAt(p+stepXY) - heightAt(p-stepXY))
              - (heightAt(p+2*stepXY) - heightAt(p-2*stepXY))) / 12.0;
}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec2 slope = vec2(slopeAt(p,ivec2(1,0)), slopeAt(p,ivec2(0,1)));
  #ifdef PACK_SLOPE
    // Резерв для WebGL2 без float-целей. Ноль представим точно.
    vec2 code = floor(clamp(slope * 8192.0 + 32768.5, 0.0, 65535.0));
    outSlope = vec4(floor(code / 256.0), mod(code,256.0)) / 255.0;
  #else
    outSlope = vec4(slope,0.0,1.0);
  #endif
}
`,uniforms:{uHeight:{value:n},tileStep:{value:new b(64/r,64/i)}},depthWrite:!1,depthTest:!1,toneMapped:!1,blending:0}),h=new N,g=new z,_=new de(d,m);_.frustumCulled=!1,h.add(_);let y=0,x=-1;function S(e=0,t=0,n=r,o=i){let u=Math.max(0,Math.floor((e-2)/64)),d=Math.max(0,Math.floor((t-2)/64)),f=Math.min(a,Math.ceil((n+2)/64)),p=Math.min(s,Math.ceil((o+2)/64));for(let e=d;e<p;++e)for(let t=u;t<f;++t){let n=e*a+t;c[n]||(c[n]=1,l.setXY(y++,t,e))}}let C=ri(e,(e,t,r,i,a)=>{e===n&&S(t,r,i,a)});return{texture:f.texture,update:function(e){if(x!==n.version&&S(),!y)return 0;let t=e.getRenderTarget(),r=e.getActiveCubeFace(),i=e.getActiveMipmapLevel(),a=e.autoClear,o=e.xr.enabled;try{e.autoClear=!1,e.xr.enabled=!1,d.instanceCount=y,l.needsUpdate=!0,e.setRenderTarget(f),e.render(h,g),x=n.version;let t=y;return y=0,c.fill(0),t}finally{e.setRenderTarget(t,r,i),e.autoClear=a,e.xr.enabled=o}},invalidate:S,dispose(){C(),f.dispose(),d.dispose(),m.dispose()}}}(i,g),x=[i.static0,i.static1,i.static2],{width:w,height:D}=i.static0.image,k=w*D*4,M=new I(new Uint8Array(k*3),w,D,3);M.name=`SkinStatic`,M.minFilter=M.magFilter=O;let P=[-1,-1,-1],F={uHeight:{value:i.height.texture},uMetric:{value:l},uSkinSlope:{value:_.texture},uSkinMacro:{value:1},uSkinStatic:{value:M},uSkinD0:{value:i.dyn[0]},uSkinD1:{value:i.dyn[1]},uSkinD2:{value:i.dyn[2]},uSkinD3:{value:i.dyn[3]},uPatient:{value:new sr(2,.35,31,.52)},uContactCount:{value:0},uStrength:{value:new sr(0,0,0,0)},uPress:{value:Array.from({length:4},()=>new sr)},uPressR:{value:new sr(0,0,0,0)},uBrowEye:{value:new sr(s.glabella[1],s.trichion[1],s.exocanthion_l[0],s.exocanthion_l[1])},uNoseMouth:{value:new sr(s.alare_l[0],s.alare_l[1],s.cheilion_l[0],s.cheilion_l[1])},uSkinDetail:{value:c},uSkinLUT:{value:m},uSkinDiffusion:{value:null},uSkinDebug:{value:0}},L=function(e,t){let n=new ne(1024,1024,{format:ut,type:E,colorSpace:``,minFilter:O,magFilter:O,generateMipmaps:!1,samples:0,depthBuffer:!1,stencilBuffer:!1});n.texture.name=`Skin • base`;let{uPatient:r,uBrowEye:i,uNoseMouth:a,uSkinStatic:o}=t,s=new nt({name:`SkinBase`,vertexShader:`
in float skin;
out vec4 headPoint;
void main() {
  headPoint = vec4(position, skin);
  gl_Position = vec4(2.0 * uv - 1.0, (1.0-skin)*1e6, 1.0);
}
`,fragmentShader:ii,glslVersion:te,defines:e.face?{SKIN_FACE:1}:{},side:2,depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1,uniforms:{uPatient:r,uBrowEye:i,uNoseMouth:a,uSkinStatic:o}}),c=new N,l=new le(-1,1,1,-1,0,1),u=new de(e.geometry,s);u.frustumCulled=!1,c.add(u);let d=new U;return{texture:n.texture,render:function(e,t){let r=e.getRenderTarget(),i=e.getActiveCubeFace(),a=e.getActiveMipmapLevel(),o=e.autoClear,s=e.getClearAlpha(),u=e.xr.enabled;e.getClearColor(d);try{e.xr.enabled=!1,e.autoClear=!1,t?.render(e,l),e.setRenderTarget(n),e.setClearColor(0,0),e.clear(!0,!1,!1),e.render(c,l)}finally{e.setRenderTarget(r,i,a),e.setClearColor(d,s),e.autoClear=o,e.xr.enabled=u}},dispose:function(){n.dispose(),s.dispose()}}}(r,F);F.uSkinBase={value:L.texture};let R=function(e,t){let n=new S({name:`PoreSkin`,color:0xffffff,metalness:0,ior:1.402,roughness:.52,shadowSide:0});n.customProgramCacheKey=()=>`pore-skin-`+n.defines.SKIN_LEVEL;let r=new sr;return n.onBeforeRender=(e,i,a,o,s)=>{let c=!1;if(t.length&&a.isPerspectiveCamera&&n.defines.SKIN_MICRO&&n.defines.SKIN_LEVEL>0){let i=s.modelViewMatrix.elements,o=e.getCurrentViewport(r).w,l=a.projectionMatrix.elements,u=.023*o*Math.hypot(l[5],1+Math.abs(l[9]))+(n.defines.SKIN_FAR?12:20);c=!0;for(let{min:e,max:n}of t)if(-i[14]-i[2]*(i[2]>0?n.x:e.x)-i[6]*(i[6]>0?n.y:e.y)-i[10]*(i[10]>0?n.z:e.z)<=u){c=!1;break}}c!==!!n.defines.SKIN_FAR&&(c?n.defines.SKIN_FAR=1:delete n.defines.SKIN_FAR,n.needsUpdate=!0)},n.onBeforeCompile=t=>{Object.assign(t.uniforms,e),dr(t,`surface`),t.defines.SKIN_LEVEL===2&&t.defines.SKIN_CACHE&&!t.numRectAreaLights&&(t.vertexShader=`#define SKIN_CLOUD_CACHE
`+t.vertexShader),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
`+pr).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>

#if SKIN_LEVEL == 1 && SKIN_SSS
  
uniform sampler2D uSkinLUT;
vec3 skinLookup(float NoL, float curvature) {
  vec2 p = vec2(64.5 + 63.0 * clamp(NoL, -1.0, 1.0),
                0.5 + 63.5 * sqrt(clamp(curvature, 0.0, 4.0)));
  return texture2D(uSkinLUT, p / 128.0).rgb;
}

#endif

vec3 skinDelta = vec3(0.0);
#if defined(SKIN_DIELECTRIC) && SKIN_LEVEL == 2
  // Нормаль к основанию, просвечивание и пушок общие для всех ламп.
  // Внутри цикла оставляем только потоки с их угловыми весами.
  #define SKIN_SUM_FORWARD
  vec3 skinBackPower = vec3(0.0), skinGlintPower = vec3(0.0);
#endif
vec3 skinForward(vec3 L, vec3 V, vec3 power) {
  float back = saturate(-dot(skinBaseN, L));
  float glint = 0.25 + 0.75*saturate(-dot(V,L));
  #ifdef SKIN_SUM_FORWARD
    skinBackPower += power * (back * (0.39 + 0.61*back));
    skinGlintPower += power * glint;
    return vec3(0.0);
  #else
    float grazing = pow2(1.0 - saturate(dot(skinBaseN,V)));
    glint *= grazing * skinVellus;
    return power * (skinTransmission * back * (0.39 + 0.61*back)
                  + vec3(0.23,0.18,0.14) * glint) * RECIPROCAL_PI;
  #endif
}

vec3 skinDiffuseCorrection(vec3 L, vec3 power) {
  #if SKIN_LEVEL < 2 && SKIN_SSS
    float nl = dot(skinBaseN,L);
    #if SKIN_LEVEL == 0
      vec3 wrap = vec3(0.31,0.115,0.064);
      vec3 response = max(vec3(0.0), (nl + wrap)/(1.0 + wrap));
    #else
      vec3 response = skinLookup(nl,skinCurvature);
    #endif
    return skinScatterWeight * power * (response - max(nl,0.0)) * RECIPROCAL_PI;
  #else
    return vec3(0.0);
  #endif
}

float skinBroad;
#ifdef SKIN_DIELECTRIC
// D_GGX · V_GGX_SmithCorrelated с общим знаменателем. Остаются те же
// два квадратных корня и ограничение видимости при скользящем свете.
float skinGGX(float rough, float nh, float nl, float nv) {
  float a2 = pow4(rough);
  float d = pow2(nh) * (a2 - 1.0) + 1.0;
  float v = nl * sqrt(a2 + (1.0-a2) * pow2(nv))
          + nv * sqrt(a2 + (1.0-a2) * pow2(nl));
  return (0.5 * RECIPROCAL_PI * a2) / (pow2(d) * max(v,EPSILON));
}
#endif
vec3 skinPower = vec3(0.0), skinAxis = vec3(0.0);
void skinGather(const in IncidentLight light, const in vec3 P, const in vec3 N, const in vec3 V,
                const in vec3 coatN, const in PhysicalMaterial mat, inout ReflectedLight sum) {
  skinPower += light.color;
  skinAxis += light.direction * dot(light.color,vec3(0.25,0.5,0.25));
}
void skinDirect(const in IncidentLight light, const in vec3 P, const in vec3 N, const in vec3 V,
                const in vec3 coatN, const in PhysicalMaterial mat, inout ReflectedLight sum) {
  vec3 L = light.direction;
  float nl = saturate(dot(N,L));
  if (nl > 0.0) {
    vec3 H = L + V;
    H *= inversesqrt(max(dot(H,H),1e-8));
    float nv = saturate(dot(N,V)), nh = saturate(dot(N,H));
    #ifdef SKIN_DIELECTRIC
      float F = F_Schlick(mat.specularColor.r,mat.specularF90,saturate(dot(V,H)));
      #if SKIN_SECOND_LOBE
        float ggx = mix(skinGGX(skinBroad,nh,nl,nv),skinGGX(skinNarrow,nh,nl,nv),skinLobe);
      #else
        float ggx = skinGGX(mat.roughness,nh,nl,nv);
      #endif
      sum.directSpecular += light.color * (nl * F * ggx * mat.multiScatteringCompensation.r);
      sum.directDiffuse += light.color * (nl * (1.0-F) * RECIPROCAL_PI) * mat.diffuseContribution;
    #else
      vec3 F = F_Schlick(mat.specularColor,mat.specularF90,saturate(dot(V,H)));
      #if SKIN_SECOND_LOBE && SKIN_LEVEL > 0
        float b = pow2(skinBroad), a = pow2(skinNarrow);
        float ggx = mix(D_GGX(b,nh) * V_GGX_SmithCorrelated(b,nl,nv),
                        D_GGX(a,nh) * V_GGX_SmithCorrelated(a,nl,nv),skinLobe);
      #else
        float alphaGGX = pow2(mat.roughness);
        float ggx = D_GGX(alphaGGX,nh) * V_GGX_SmithCorrelated(alphaGGX,nl,nv);
      #endif
      sum.directSpecular += light.color * nl * F * ggx * mat.multiScatteringCompensation;
      sum.directDiffuse += light.color * nl * (1.0-F) * BRDF_Lambert(mat.diffuseContribution);
    #endif
  }
  vec3 change = skinDiffuseCorrection(L,light.color)*mat.diffuseContribution
              + skinForward(L,V,light.color);
  skinDelta += change;
  sum.directDiffuse += change;
}
#if NUM_SPOT_LIGHTS == 2 && SKIN_LEVEL < 3
void skinFill(const in IncidentLight light, const in vec3 P, const in vec3 N, const in vec3 V,
              const in vec3 coatN, const in PhysicalMaterial mat, inout ReflectedLight sum) {
  // Когда лупа выключена, направленные источники снова становятся основными.
  // Условие одинаково для всего кадра, в тени самой лупы режим не меняется.
  if (dot(spotLights[0].color + spotLights[1].color, vec3(1.0)) == 0.0) {
    skinDirect(light,P,N,V,coatN,mat,sum);
    return;
  }
  vec3 passThrough = skinForward(light.direction,V,light.color);
  skinDelta += passThrough;
  float nl = saturate(dot(N,light.direction));
  sum.directDiffuse += light.color * nl * 0.972
                     * BRDF_Lambert(mat.diffuseContribution) + passThrough;
  #if SKIN_LEVEL == 2
    // На матовой коже заполняющий свет уже учтён выше. На натянутой
    // и влажной поверхности сохраняем ещё один блик с общей шероховатостью.
    if (skinLobe > 0.32 && nl > 0.0) {
      vec3 H = light.direction + V;
      H *= inversesqrt(max(dot(H,H),1e-8));
      #ifdef SKIN_DIELECTRIC
        float gloss = skinGGX(mat.roughness,saturate(dot(N,H)),nl,saturate(dot(N,V)));
        float F = F_Schlick(mat.specularColor.r,mat.specularF90,saturate(dot(V,H)));
        sum.directSpecular += light.color * (nl * gloss * smoothstep(0.32,0.52,skinLobe) * F);
      #else
        float a = pow2(mat.roughness);
        float gloss = D_GGX(a,saturate(dot(N,H))) *
                      V_GGX_SmithCorrelated(a,nl,saturate(dot(N,V)));
        sum.directSpecular += light.color * nl * gloss * smoothstep(0.32,0.52,skinLobe)
                            * F_Schlick(mat.specularColor,mat.specularF90,saturate(dot(V,H)));
      #endif
    }
  #endif
}
#endif
#undef RE_Direct
#define RE_Direct skinDirect

#if NUM_RECT_AREA_LIGHTS > 0
void skinArea(const in RectAreaLight light, const in vec3 P, const in vec3 N, const in vec3 V,
              const in vec3 coatN, const in PhysicalMaterial mat, inout ReflectedLight sum) {
  #if SKIN_LEVEL == 3 && SKIN_SECOND_LOBE
    PhysicalMaterial lobe = mat;
    vec3 before = sum.directSpecular;
    lobe.roughness = skinBroad;
    RE_Direct_RectArea_Physical(light,P,N,V,coatN,lobe,sum);
    ReflectedLight narrow;
    narrow.directDiffuse = vec3(0.0);
    narrow.directSpecular = vec3(0.0);
    lobe.roughness = skinNarrow;
    RE_Direct_RectArea_Physical(light,P,N,V,coatN,lobe,narrow);
    sum.directSpecular = mix(sum.directSpecular,before + narrow.directSpecular,skinLobe);
  #else
    RE_Direct_RectArea_Physical(light,P,N,V,coatN,mat,sum);
  #endif
  // Мягкое просвечивание от панели, по телесному углу у центра.
  vec3 delta = light.position - P;
  vec3 L = normalize(delta);
  vec3 flux = light.color * min(PI, 4.0*max(0.0,dot(cross(light.halfWidth,light.halfHeight),L))
                                  / max(dot(delta,delta),0.001));
  vec3 change = skinForward(L,V,flux) + skinDiffuseCorrection(L,flux)*mat.diffuseContribution;
  skinDelta += change;
  sum.directDiffuse += change;
}
#undef RE_Direct_RectArea
#define RE_Direct_RectArea skinArea
#endif
`).replace(`#include <shadowmap_pars_fragment>`,`#include <shadowmap_pars_fragment>

#if SKIN_LEVEL < 2 && defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF)
float skinShadow(sampler2DShadow mapTex, vec2 mapSize, float intensity, float bias,
                 float radius, vec4 coord) {
  vec3 p = coord.xyz / coord.w;
  #ifdef USE_REVERSED_DEPTH_BUFFER
    p.z -= bias;
  #else
    p.z += bias;
  #endif
  float inside = float(all(greaterThanEqual(p.xy,vec2(0.0))) && all(lessThanEqual(p,vec3(1.0))));
  return mix(1.0, texture(mapTex,p),inside*intensity);
}
#define getShadow skinShadow
#endif
`).replace(`#include <normal_fragment_maps>`,hr).replace(`#include <lights_fragment_begin>`,function(e){let t=fe.lights_fragment_begin;if(e.defines.SKIN_LEVEL===3||e.numSpotLights!==2||e.numRectAreaLights)return t;let n=t.indexOf(`getSpotLightInfo(`),r=t.indexOf(`#pragma unroll_loop_end`,n),i=t.indexOf(`getDirectionalLightInfo(`);if(n<0||r<0||i<0)return t;let a=r+23;return t.slice(0,n)+t.slice(n,a).replace(`RE_Direct(`,`skinGather(`)+`
    directLight.color = skinPower;
    directLight.direction = skinAxis * inversesqrt(max(dot(skinAxis,skinAxis),1e-12));
    skinDirect(directLight,geometryPosition,geometryNormal,geometryViewDir,
               geometryClearcoatNormal,material,reflectedLight);
  `+t.slice(a,i)+t.slice(i).replace(`RE_Direct(`,`skinFill(`)}(t)).replace(`#include <lights_physical_fragment>`,`
        #include <lights_physical_fragment>
        skinBroad = min(1.0, broad + geometryRoughness);
        skinNarrow = min(1.0, skinNarrow + geometryRoughness);
        // F0 кожи ≈ 0.028, у границы воздух–жидкость ≈ 0.021.
        material.specularColor = mix(material.specularColor,vec3(0.021),liquid);
        material.specularColorBlended = material.specularColor;
      `).replace(`#include <transmission_fragment>`,`
#if SKIN_LEVEL >= 2 && SKIN_SSS
  vec3 spread = vec3(0.0);
  if (sheet > 0.0) spread = textureLod(uSkinDiffusion, atlasUV, 0.0).rgb;
  // Тени инструментов берутся только в этом кадре. Ограничиваем
  // добавку в глубокой тени и на резких переходах к соседней складке.
  vec3 changeUV = spread * diffuseColor.rgb * skinScatterWeight * sheet;
  changeUV = clamp(changeUV, -0.73 * max(reflectedLight.directDiffuse,vec3(0.0)),
                     0.32 * max(reflectedLight.directDiffuse,vec3(0.0)) + 0.045 * diffuseColor.rgb);
  skinDelta += changeUV;
  totalDiffuse += changeUV;
#endif
if (activity.a > 0.0) {
  // Самозатенение плеча зависит от уклона относительно основного света.
  // Нет кольца постоянного цвета: на обращённом к лампе склоне тень сходит.
  vec3 keyDir = vec3(0.0);
  #if NUM_SPOT_LIGHTS == 2 && SKIN_LEVEL < 3 && NUM_RECT_AREA_LIGHTS == 0
    keyDir = skinAxis;
  #elif NUM_SPOT_LIGHTS > 0
    keyDir = spotLights[0].position + vViewPosition;
  #elif NUM_RECT_AREA_LIGHTS > 0
    keyDir = rectAreaLights[0].position + vViewPosition;
  #elif NUM_DIR_LIGHTS > 0
    keyDir = directionalLights[0].direction;
  #elif NUM_POINT_LIGHTS > 0
    keyDir = pointLights[0].position + vViewPosition;
  #endif
  keyDir *= inversesqrt(max(dot(keyDir,keyDir),1e-8));
  float shade = saturate(3.6 * dot(skinGeometryN-skinBaseN,keyDir));
  float shoulder = smoothstep(0.01,0.20,dot(relief.xy,relief.xy));
  float shadeMask = (0.21*pinkBase + (0.10*taut+0.085*content)*shoulder)*(1.0-liquid);
  totalDiffuse *= 1.0-shadeMask*shade;
  // Тёмное дно поры видит лишь часть полусферы. Глянец в центре остаётся.
  totalSpecular *= 1.0 - (0.60 + 0.32*wall)*plug*(1.0-liquid);
  #if SKIN_SSS
    // Короткие пути в мутном содержимом. Яркость следует за освещённостью
    // и тенью инструмента, под выключенной лампой нет самосвечения.
    vec3 inner = totalDiffuse * coreLight * (1.0-filmCover)
               * (vec3(0.16,0.183,0.125)*pus + vec3(0.09)*pearl);
    totalDiffuse += inner;
    skinDelta += inner;
  #endif
}
totalDiffuse = max(totalDiffuse,vec3(0.0));
`).replace(`#include <opaque_fragment>`,`#if SKIN_DEBUG

if (uSkinDebug == 1) outgoingLight = diffuseColor.rgb;
if (uSkinDebug == 2) outgoingLight = normal*0.5 + 0.5;
if (uSkinDebug == 3) outgoingLight = totalSpecular;
if (uSkinDebug == 4) outgoingLight = max(vec3(0.0),vec3(0.18) + 4.0*skinDelta);
if (uSkinDebug == 5) {
  float h = 0.0;
  #if SKIN_MACRO
    if (sheet > 0.0) h = textureLod(uHeight,atlasUV,0.0).r;
  #endif
  outgoingLight = vec3(0.18) + max(h,0.0)*vec3(0.49,0.26,0.06)
                             + max(-h,0.0)*vec3(0.01,0.41,0.80);
}
if (uSkinDebug == 6) outgoingLight = vec3(pores);
if (uSkinDebug == 7) outgoingLight = d0.rgb;
if (uSkinDebug == 8) outgoingLight = d1.rgb;
if (uSkinDebug == 9) outgoingLight = d2.rgb;
if (uSkinDebug == 10) outgoingLight = d3.rgb;
if (uSkinDebug == 11) outgoingLight = vec3(d0.a);
if (uSkinDebug == 12) outgoingLight = vec3(d1.a);
if (uSkinDebug == 13) outgoingLight = vec3(d2.a);
if (uSkinDebug == 14) outgoingLight = vec3(d3.a);

#endif
#include <opaque_fragment>`).replace(`#include <tonemapping_fragment>`,`
        if (uSkinDebug == 0 || uSkinDebug == 3) {
          #include <tonemapping_fragment>
        }
      `),function(e){let t=e.defines.SKIN_LEVEL;t!==1&&t!==2||e.numRectAreaLights||e.lightMap||e.metalnessMap||e.specularColorMap||e.sheen||e.clearcoat||e.iridescence||e.anisotropy||e.diffuseRoughness||e.retroreflection||e.transmission||(e.fragmentShader=`#define SKIN_DIELECTRIC
`+e.fragmentShader.replace(`#include <lights_fragment_maps>`,`
#if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_PMREM)
  vec3 worldN = geometryNormal * mat3(viewMatrix);
  vec3 R = mix(reflect(-geometryViewDir,geometryNormal), geometryNormal, pow4(material.roughness));
  vec3 worldR = R * mat3(viewMatrix);
  iblIrradiance = PI * textureLod(envMap,envMapRotation * worldN,ENVMAP_MAX_LOD).rgb * envMapIntensity;
  radiance = textureLod(envMap,envMapRotation * worldR,roughnessToMip(material.roughness)).rgb * envMapIntensity;
#else
  #include <lights_fragment_maps>
#endif
`).replace(`#include <lights_fragment_end>`,`
#ifdef SKIN_SUM_FORWARD
  float glintWeight = pow2(1.0 - saturate(dot(skinBaseN,geometryViewDir))) * skinVellus;
  vec3 forwardLight = (skinTransmission * skinBackPower
                      + vec3(0.23,0.18,0.14) * glintWeight * skinGlintPower) * RECIPROCAL_PI;
  reflectedLight.directDiffuse += forwardLight;
  skinDelta += forwardLight;
#endif
float f0 = material.specularColor.r;
float singleScatter = f0 * material.dfg.x + material.specularF90 * material.dfg.y;
float missing = 1.0 - (material.dfg.x + material.dfg.y);
float averageF = f0 + (1.0-f0) * 0.047619;
float multiScatter = singleScatter * averageF / (1.0 - missing * averageF) * missing;
reflectedLight.indirectDiffuse = (irradiance + iblIrradiance) * material.diffuseContribution
                              * (RECIPROCAL_PI * (1.0 - singleScatter - multiScatter));
reflectedLight.indirectSpecular = radiance * singleScatter + iblIrradiance * (RECIPROCAL_PI * multiScatter);
`),e.numSpotLights!==2||e.numSpotLightShadows>1||e.numSpotLightMaps||e.numPointLightShadows||e.numDirLightShadows||e.numSunLightShadows||e.numLightProbeGrids||!e.fragmentShader.includes(`getSpotLightInfo(`)||(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>

#include <lights_pars_begin>
varying vec4 vSkinLamp[2];
vec4 skinSector(SpotLight lamp, vec3 p) {
  vec3 delta = lamp.position - p;
  float d2 = dot(delta,delta);
  vec3 L = delta * inversesqrt(max(d2,1e-12));
  float cone = getSpotAttenuation(lamp.coneCos,lamp.penumbraCos,dot(L,lamp.direction));
  float gain = lamp.decay == 2.0 && lamp.distance == 0.0
             ? 1.0 / max(d2,0.01) : getDistanceAttenuation(sqrt(d2),lamp.distance,lamp.decay);
  return vec4(L,cone * gain);
}
`).replace(`#include <project_vertex>`,`
      #include <project_vertex>
      vSkinLamp[0] = skinSector(spotLights[0],mvPosition.xyz);
      vSkinLamp[1] = skinSector(spotLights[1],mvPosition.xyz);
    `),e.fragmentShader=e.fragmentShader.replace(`getSpotLightInfo(`,`skinSectorInfo( vSkinLamp[ i ], activity.a, `).replace(`#include <lights_pars_begin>`,`#include <lights_pars_begin>

varying vec4 vSkinLamp[2];
void skinSectorInfo(vec4 sector, float mask, SpotLight lamp, vec3 p, out IncidentLight light) {
  if (mask > 0.0) {
    // На очаге и в запасе вокруг него сохраняем расчёт в точке попадания.
    getSpotLightInfo(lamp,p,light);
  } else {
    light.direction = sector.xyz;
    light.color = lamp.color * sector.w;
    light.visible = light.color != vec3(0.0);
  }
}
`)))}(t)},n}(F,fi(r));r.face&&(R.defines.SKIN_FACE=1),g&&(R.defines.PACK_SLOPE=1);let B=r.geometry.attributes.position,W=null,G=!1;for(let e of Object.values(di))R.defines[e]=1;R.defines.SKIN_DEBUG=0;let K=new de(r.geometry,R);K.name=`Пора • голова`,K.frustumCulled=!1,K.castShadow=K.receiveShadow=!0,K.customDepthMaterial=pi(new j({depthPacking:ae}),F),K.customDistanceMaterial=pi(new A,F);let re={heightVersion:0,heightTiles:0,sssUpdates:0,baseUpdates:0},oe=null,se=!0,ce=null;function ue(e=`all`,t=!1){(e===`base`||e===`all`)&&(se=!0,P.fill(-1),W&&(G=!0)),(e===`height`||e===`all`)&&_.invalidate(),e===`height`&&h.invalidateHeight?.(),e===`all`&&h.invalidate(),e!==`base`&&oe?.invalidate(t)}let pe=()=>ue(`all`,!0);function me(n){let i=ci.indexOf(n);if(i<0)throw RangeError(`Неизвестное качество кожи `+n);i>=2&&g&&!e.extensions.has(`EXT_color_buffer_half_float`)&&(i=1),R.defines.SKIN_LEVEL!==i&&(i===2&&!W&&!g&&r.grid&&B.itemSize===3&&!B.isInterleavedBufferAttribute&&B.array instanceof Float32Array&&(W=function(e){let t=Math.ceil(e.count/1024),n=new ne(1024,t,{format:H,type:y,depthBuffer:!1,stencilBuffer:!1,minFilter:V,magFilter:V,generateMipmaps:!1});n.texture.name=`Skin • vertex noise`;let r=new nt({name:`SkinClouds`,glslVersion:te,depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1,uniforms:{uRows:{value:t}},vertexShader:`
      uniform float uRows;
      flat out vec2 clouds;
      ${lr}
      void main() {
        vec2 cell = vec2(gl_VertexID & 1023, gl_VertexID >> 10);
        gl_Position = vec4((cell+0.5)*2.0/vec2(1024.0,uRows)-1.0,0.0,1.0);
        gl_PointSize = 1.0;
        clouds = skinClouds(position);
      }`,fragmentShader:`
      flat in vec2 clouds;
      out vec2 value;
      void main() { value = clouds; }`}),i=new _e;i.setAttribute(`position`,new ie(e.array,3));let a=new st(i,r);a.frustumCulled=!1;let o=new N;return o.add(a),{texture:n.texture,render:function(e,t){try{e.setRenderTarget(n),e.render(o,t)}finally{i.dispose()}},dispose(){n.dispose(),r.dispose()}}}(B),F.uSkinClouds={value:W.texture},R.defines.SKIN_CACHE=1,G=se=!0),oe?.dispose(),F.uSkinDiffusion.value=null,oe=i>=2?function(e,t,n,r,i){let a=r===`ultra`,s=a?gr.slice(1):[ei[0]],c=a?768:256;function l(e,t=1){let n=new ne(c,c,{type:v,depthBuffer:!1,stencilBuffer:!1,count:t,minFilter:O,magFilter:O,generateMipmaps:!1});return n.texture.name=`Skin • `+e,n}let u=l(`direct`,2),f=l(`horizontal`,a?1:2),p=l(`diffusion`),m=new N,h=i?.geometry??t.geometry,g=new de(a?h:function(e,t){let{w:n,h:r,count:i}=t||{};if(!Number.isInteger(n)||!Number.isInteger(r)||n<3||r<3||i!==(n+1)*(r+1)||i>e.attributes.position.count)return e;let a=Math.ceil(n/3),o=Math.ceil(r/3),s=(a+1)*(o+1),c=new _e;for(let t of[`position`,`normal`,`tangent`,`uv`,`skin`]){let l=e.getAttribute(t);if(!l||l.count<i||l.isInterleavedBufferAttribute||l.normalized)return e;let u=new ie(new Float32Array(s*l.itemSize),l.itemSize);for(let e=0,t=0;e<=o;e++){let i=Math.min(e*3,r)*(n+1);for(let e=0;e<=a;e++)u.copyAt(t++,l,i+Math.min(e*3,n))}c.setAttribute(t,u)}let l=c.attributes.uv.array,u=c.attributes.normal.array,d=(e,t,n)=>(l[2*t]-l[2*e])*(l[2*n+1]-l[2*e+1])-(l[2*t+1]-l[2*e+1])*(l[2*n]-l[2*e]),f=(e,t)=>u[e*3]*u[t*3]+u[e*3+1]*u[t*3+1]+u[e*3+2]*u[t*3+2],p=s<=65535?new Uint16Array(a*o*6):new Uint32Array(a*o*6);for(let t=0,n=0;t<o;t++)for(let r=0;r<a;r++){let i=t*(a+1)+r,o=i+1,s=i+a+1,c=s+1,l=d(i,o,c)>0&&d(i,c,s)>0,u=d(i,o,s)>0&&d(o,c,s)>0;if(!l&&!u)return e;let m=l&&(!u||f(i,c)>f(o,s));p[n++]=i,p[n++]=o,p[n++]=m?c:s,p[n++]=m?i:o,p[n++]=c,p[n++]=s}return c.setIndex(new ie(p,1))}(h,i?.grid),function(e){let t=new d({name:`SkinIrradiance`,toneMapped:!1,fog:!1,depthTest:!1,depthWrite:!1,blending:0,side:2});return t.defines.SKIN_ATLAS=1,t.defines.SKIN_LEVEL=2,t.defines.SKIN_MACRO=1,e.uSkinSlope?.value?.type===1009&&(t.defines.PACK_SLOPE=1),t.customProgramCacheKey=()=>`skin-uv`,t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <fog_vertex>`,`#include <fog_vertex>
 gl_Position.z = (1.0 - skin) * 1e6;`),dr(t,`atlas`),t.fragmentShader=ti},t}(n));g.frustumCulled=!1,m.matrixWorldAutoUpdate=!1,m.add(g);let _=new le(-1,1,1,-1,0,1),y=new WeakMap,x=!0,S=-1/0,C=null,w=!1;function T(e=!1){x=!0,e&&(S=-1/0)}function E(){T(!0)}let D=[],k=0;function A(e=0){D[k]!==e&&(D[k]=e,x=!0),k++}function j(e){e.updateWorldMatrix(!0,!1,!0);let t=e.matrixWorld.elements;for(let e=0;e<16;++e)A(t[e])}function M(e){if(!e.isLight||!e.layers.test(_.layers)||!(e.isDirectionalLight||e.isPointLight||e.isSpotLight||e.isRectAreaLight||e.isSunLight))return;A(e.id),A(e.layers.mask),j(e),e.target&&j(e.target),A(e.color.r),A(e.color.g),A(e.color.b),A(e.intensity),A(e.width),A(e.height),A(e.distance),A(e.decay),A(e.angle),A(e.penumbra),A(e.map?.id??-1),e.map&&(A(e.map.version),A(e.shadow.focus),A(e.shadow.aspect),A(e.shadow.mapSize.width/e.shadow.mapSize.height),A(e.shadow.camera.near),A(e.distance||e.shadow.camera.far),A(e.shadow.camera.zoom));let t=y.get(e);t||(t=Object.create(e),t.children=[],t.castShadow=!1,t.parent=m,y.set(e,t)),m.children.push(t)}let P=new N,F=new le(-1,1,1,-1,0,1),I=new _e;I.setAttribute(`position`,new o([-1,-1,0,3,-1,0,-1,3,0],3));let L=e=>Math.sqrt(e.variance/.9243),R=new b(0,L(ei[1]));function z(e){let t=e&&a;return new nt({name:e?`SkinVertical`:`SkinHorizontal`,vertexShader:`
out vec2 atlasUV;
void main() {
  atlasUV = 0.5 * position.xy + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,fragmentShader:`
in vec2 atlasUV;
layout(location = 0) out vec4 result;
uniform sampler2D uSource, uGuide;
uniform highp sampler2DArray uMetric;
uniform vec2 uAxis, uSigma;
#ifdef VERTICAL
  uniform sampler2D uOriginal;
  uniform vec3 uWeight;
  #ifdef PAIRED
    uniform sampler2D uSecond;
    uniform vec3 uSecondWeight;
  #endif
#elif defined(PAIRED)
  layout(location = 1) out vec4 result2;
#endif

// Вдоль каждого луча вес только убывает. Вторая выборка не может
// перескочить через пустую первую, огибающую листа или резкий сгиб.
float continuity(vec3 n, vec2 p) {
  vec4 g = textureLod(uGuide,p,0.0);
  return g.a * smoothstep(0.40, 0.86, dot(n, g.xyz));
}
vec3 blur(sampler2D src, vec4 center, vec3 n, vec2 stepUV) {
  vec2 p = atlasUV + stepUV, q = atlasUV - stepUV;
  vec2 pp = p + stepUV, qq = q - stepUV;
  float a = continuity(n,p);
  float b = continuity(n,q);
  vec4 w = vec4(a, b, a * continuity(n,pp), b * continuity(n,qq));
  w *= vec4(0.606531, 0.606531, 0.135335, 0.135335);
  // Покрытие в A нормализует частично пустые билинейные выборки.
  // Постоянное освещение остаётся постоянным вплоть до границы.
  vec4 total = center +
      w.x * textureLod(src,p,0.0) + w.y * textureLod(src,q,0.0) +
      w.z * textureLod(src,pp,0.0) + w.w * textureLod(src,qq,0.0);
  return total.rgb / max(total.a,0.0001);
}
#ifdef PAIRED
// На high узкое ядро обычно меньше текселя: четыре соседние пробы
// попадают в одни и те же две ячейки. Выбираем их один раз с весами,
// сохраняющими σ² даже при дробном положении билинейной выборки.
vec3 shortBlur(vec4 center, vec3 n, vec2 stepUV) {
  float side = float(textureSize(uSource,0).x);
  float sigma = dot(stepUV,uAxis) * uSigma.x * side;
  float d = max(1.0, 1.414214*sigma), f = fract(d);
  float w = 0.5*sigma*sigma / (d*d + f*(1.0-f));
  vec2 p = atlasUV + uAxis*(d/side), q = atlasUV - uAxis*(d/side);
  vec4 total = (1.0-2.0*w)*center +
      w*(continuity(n,p)*textureLod(uSource,p,0.0) + continuity(n,q)*textureLod(uSource,q,0.0));
  return total.rgb / max(total.a,0.0001);
}
#endif
void main() {
  vec4 guide = textureLod(uGuide,atlasUV,0.0);
  if (guide.a < 0.001) {
    result = vec4(0.0);
    #if defined(PAIRED) && !defined(VERTICAL)
      result2 = vec4(0.0);
    #endif
    return;
  }
  vec2 mm = max(textureLod(uMetric, vec3(atlasUV,0.0), 0.0).xy, vec2(0.028));
  vec2 stepUV = uAxis / (2048.0 * mm);
  vec4 center = textureLod(uSource,atlasUV,0.0);
  #ifdef PAIRED
    vec3 c = shortBlur(center, guide.xyz, stepUV);
  #else
    vec3 c = blur(uSource, center, guide.xyz, stepUV * uSigma.x);
  #endif
  #ifdef VERTICAL
    // Храним Σ wi·(Gi*E − E). Это ровно поправка к резкому освещению,
    // включая оставшееся на экране узкое ядро. Альбедо, микрорельеф,
    // видимость лампы в карте теней и GGX не попадают под свёртку.
    vec3 original = textureLod(uOriginal,atlasUV,0.0).rgb;
    c = uWeight * (c - original);
    #ifdef PAIRED
      c += uSecondWeight * (blur(uSecond, textureLod(uSecond,atlasUV,0.0), guide.xyz, stepUV * uSigma.y) - original);
    #endif
  #elif defined(PAIRED)
    result2 = vec4(blur(uSource, center, guide.xyz, stepUV * uSigma.y),1.0);
  #endif
  result = vec4(c,1.0);
}
`,glslVersion:te,defines:{VERTICAL:e,PAIRED:!a},depthWrite:!1,depthTest:!1,toneMapped:!1,blending:t?2:0,transparent:t,premultipliedAlpha:t,uniforms:{uSource:{value:e?f.texture:u.texture},uGuide:{value:u.textures[1]},uMetric:n.uMetric,uAxis:{value:e?new b(0,1):new b(1,0)},uWeight:{value:new q},uSigma:{value:R},uSecond:{value:f.textures[1]},uOriginal:{value:u.texture},uSecondWeight:{value:new q().fromArray(ei[1].weight)}}})}let B=z(!1),V=z(!0),H=new de(I,B);H.frustumCulled=!1,P.add(H);let W=new U;function G(e){let r=e.getRenderTarget(),i=e.getActiveCubeFace(),o=e.getActiveMipmapLevel(),c=e.autoClear,l=e.getClearAlpha(),d=e.xr.enabled;e.getClearColor(W);try{e.xr.enabled=!1,e.autoClear=!1,e.setClearColor(0,0),g.matrixWorld.copy(t.matrixWorld),g.layers.mask=_.layers.mask,e.setRenderTarget(u),e.clear(!0,!1,!1),e.render(m,_),a&&(e.setRenderTarget(p),e.clear(!0,!1,!1));for(let t of s)R.x=a?L(t):Math.sqrt(t.variance),H.material=B,e.setRenderTarget(f),e.render(P,F),H.material=V,V.uniforms.uWeight.value.fromArray(t.weight),e.setRenderTarget(p),e.render(P,F);n.uSkinDiffusion.value=p.texture}finally{e.setRenderTarget(r,i,o),e.setClearColor(W,l),e.autoClear=c,e.xr.enabled=d}}return{render:function(n,r){if(w)return!1;C!==n&&(C?.domElement?.removeEventListener?.(`webglcontextrestored`,E),C=n,C.domElement?.addEventListener?.(`webglcontextrestored`,E),T(!0));let i=performance.now();if(i<S)return!1;try{return k=0,_.layers.mask=r.layers.mask,A(_.layers.mask),j(t),e.traverseVisible(M),D.length!==k&&(x=!0,D.length=k),x?(x=!1,S=i+50,G(n),!0):!1}catch(e){throw T(!0),e}finally{m.children.length=1}},invalidate:T,dispose:function(){w=!0,C?.domElement?.removeEventListener?.(`webglcontextrestored`,E),C=null,n.uSkinDiffusion.value===p.texture&&(n.uSkinDiffusion.value=null);for(let e of[u,f,p])e.dispose();g.geometry!==h&&g.geometry.dispose(),g.material.dispose(),B.dispose(),V.dispose(),I.dispose()}}}(t,K,F,ci[i],r):null,R.defines.SKIN_LEVEL=i,R.needsUpdate=!0)}return me(a),{mesh:K,object3d:K,setQuality:me,setFeatures:function(e){for(let[t,n]of Object.entries(e)){if(!Object.hasOwn(di,t)||typeof n!=`boolean`)throw TypeError(`Неизвестный переключатель кожи `+t);let e=di[t];R.defines[e]!==+n&&(R.defines[e]=+n,t===`macro`&&(F.uSkinMacro.value=+n,re.heightVersion++),(t===`macro`||t===`sss`)&&oe?.invalidate(!0),R.needsUpdate=!0)}},invalidate:ue,stats:re,setPatient(e={}){let t=F.uPatient.value,n=t.x,r=t.y,i=t.z;t.set(ui(e.phototype??t.x,1,6),ui(e.flush??t.y,0,1),ui(e.age??t.z,20,45),ui(e.sebum??t.w,0,1)),(t.x!==n||t.y!==r||t.z!==i)&&(se=!0)},setContacts(e=[]){let t=0;for(let n=0;n<Math.min(e.length,4);n++){let{x:r,y:i,z:a,r:o,k:s,R:c=0}=e[n];if(!(o>0&&s>0))continue;let l=F.uPress.value[t],u=1/(o*o),d=ui(s,0,1);l.set(r,i,a,u),F.uPressR.value.setComponent(t,c),F.uStrength.value.setComponent(t++,d)}F.uContactCount.value=t},setDebug(e){let t=li.indexOf(e);if(t<0)throw RangeError(`Неизвестный канал кожи `+e);R.defines.SKIN_DEBUG!==+(t!==0)&&(R.defines.SKIN_DEBUG=+(t!==0),R.needsUpdate=!0),F.uSkinDebug.value=t},preRender(t=e,i=n){if(re.heightTiles=0,K.visible){ce!==t&&(ce?.domElement?.removeEventListener?.(`webglcontextrestored`,pe),ce=t,ce.domElement?.addEventListener?.(`webglcontextrestored`,pe),pe());for(let e=0;e<x.length;e++)P[e]!==x[e].version&&(M.image.data.set(r.face?.[`static`+e]??x[e].image.data,e*k),M.needsUpdate=!0,P[e]=x[e].version,se=!0);h.update(),se&&(L.render(t,G?W:null),G=se=!1,re.baseUpdates++),R.defines.SKIN_MACRO&&(re.heightTiles=_.update(t),re.heightTiles&&(re.heightVersion++,oe?.invalidate())),R.defines.SKIN_SSS&&oe?.render(t,i)&&re.sssUpdates++}},resize(e,t){},dispose(){ce?.domElement?.removeEventListener?.(`webglcontextrestored`,pe),ce=null,L.dispose(),W?.dispose(),h.dispose(),_.dispose(),oe?.dispose(),oe=null,F.uSkinDiffusion.value=null,c.dispose(),M.dispose(),l.dispose(),m.dispose(),R.dispose(),K.customDepthMaterial.dispose(),K.customDistanceMaterial.dispose()}}}var hi=new q;function gi(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;hi.copy(t),hi[r]=0,hi.normalize();let l=.5*o/(o+s),u=1-hi.angleTo(e)/c;return Math.sign(hi[n])===1?u*l:s/(o+s)+l+l*(1-u)}var _i=class e extends L{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new q,c=new q,l=new q(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new q,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=gi(m,c,`z`,`y`,i,n),f[a+1]=1-gi(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-gi(m,c,`z`,`y`,i,n),f[a+1]=1-gi(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-gi(m,c,`x`,`z`,i,e),f[a+1]=gi(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-gi(m,c,`x`,`z`,i,e),f[a+1]=1-gi(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-gi(m,c,`x`,`y`,i,e),f[a+1]=1-gi(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=gi(m,c,`x`,`y`,i,e),f[a+1]=1-gi(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function ea(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new _e;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ta(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ta(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ta(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ie(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function na(e,t,n=0){return new d({name:e,vertexColors:!0,roughness:t,metalness:n})}function ra(e){let t=new Map;function n(e,n,r,i=[0,0,0],a){a&&r.applyQuaternion(new R().setFromEuler(new c(...a))),r.translate(...i);let o=r.attributes.position.count;if(r.index||r.setIndex(Array.from({length:o},(e,t)=>t)),!r.attributes.color){let e=new U(n),t=new Float32Array(o*3);for(let n=0;n<o;n++)e.toArray(t,n*3);r.setAttribute(`color`,new ie(t,3))}t.has(e)||t.set(e,[]),t.get(e).push(r)}return{add:n,box:function(e,t,r,i,a=0,o,s=1){n(e,t,a?new _i(...i,s,a):new L(...i),r,o)},rod:function(e,t,r,i,a,o=12){let s=new q(...r),c=new q(...i),l=c.clone().sub(s),u=new tt(a,a,l.length(),o);u.applyQuaternion(new R().setFromUnitVectors(new q(0,1,0),l.normalize())),n(e,t,u,s.lerp(c,.5).toArray())},build:function(n=!1){let r=new _;r.name=e;for(let[i,a]of t){let t=new de(ea(a),i);t.name=e+` / `+i.name,t.receiveShadow=n,r.add(t)}return r}}}function ia(e,t,n,r,i,a=0){let s=[],c=[],l=[],u=[],d=new U(6656655),f=new U(0xb4ceca);function p(e,t,n,r,i){s.push(e,t,n),c.push(e/24,t/24),l.push(r.r*i,r.g*i,r.b*i)}let m=[...Array.from({length:16},(e,t)=>[(t+1)*.048,0,1]),[.79,0,1],[.805,-.2,.99],[.817,-1.2,.83],[.825,-2.6,.5],[.833,-1.1,.84],[.85,-.2,1],[.88,-.5,1],[.922,-1.7,1],[.956,-4.6,1],[.98,-9,1],[.995,-15,1],[1,-22,.99],[1,-n+13,.93],[.994,-n+6,.89],[.97,-n+1,.84],[.91,-n,.81]];p(0,0,i(0,0),d,1);let h=[];for(let o=0;o<m.length;o++){let[s,c,l]=m[o];for(let f=0;f<r;f++){let m=2*Math.PI*f/r,g=Math.cos(m),_=Math.sin(m),v=s/(g**4+_**4)**.25,y=t*v*_,b=e*v*g*(1-a*X(0,1,y/t)),x=(Math.sin(31*m+7*s+2*Math.sin(5*m))+.6*Math.sin(19*m-8*s))*(.55+.4*Math.sin(7*m)),S=c+(i(b,y)+1.15*x*Z(s-.78,.093))*(1-X(21,n,-c));p(b,y,S,d,l),s===.79&&h.push(new q(b,y,S+.23));let C=1+o*r+f,w=1+o*r+(f+1)%r;o?u.push(C-r,C,w,C-r,w,w-r):u.push(0,C,w)}}let g=s.length/3;p(0,0,-n,d,.8);for(let e=0;e<r;e++)u.push(g,g-r+(e+1)%r,g-r+e);for(let e=0;e<r;e++){let t=h[e],n=h[(e+1)%r],i=new q(n.y-t.y,t.x-n.x,0).setLength(.31),a=Math.max(1,Math.round(t.distanceTo(n)/5));for(let e=0;e<a;e++){let r=s.length/3;for(let r of[.14,.86]){let o=t.clone().lerp(n,(e+r)/a);for(let e of[-1,1])p(o.x+e*i.x,o.y+e*i.y,o.z,f,1)}u.push(r,r+1,r+2,r+1,r+3,r+2)}}let _=new _e;return _.setAttribute(`position`,new o(s,3)),_.setAttribute(`uv`,new o(c,2)),_.setAttribute(`color`,new o(l,3)),_.setIndex(u),_.computeVertexNormals(),_}function aa(e){let{porion_l:t,porion_r:n,cervicale:r}=e.landmarks,i=(t[0]+n[0])/2,a=(t[1]+n[1])/2+15,o=e.geometry.attributes.position,s=1/0;for(let e=0;e<o.count;e++){let t=o.getX(e)-i;Math.abs(t)<110&&o.getY(e)>r[1]&&o.getY(e)<a+135&&(s=Math.min(s,o.getZ(e)-.0025*t*t))}return[i,a,Number.isFinite(s)?s-7:-103]}function oa(e,t,n,r=0){let i=new cr([[0,-1],[.8,-1],[.93,-.94],[.98,-.55],[1,0],[.98,1],[0,1]].map(([e,t])=>new b(e,t)),64);i.rotateX(Math.PI/2);let a=i.attributes.position;for(let i=0;i<a.count;i++){let o=a.getX(i),s=a.getY(i),c=Math.hypot(o,s)/Math.max(.001,(o**4+s**4)**.25);a.setXYZ(i,e*c*o*(1-r*X(0,1,c*s)),t*c*s,n*a.getZ(i))}return i.computeVertexNormals(),i}function sa(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var ca=class e{constructor(e=1){this.seed=e>>>0,this._next=sa(this.seed),this._spare=null}next(){return this._next()}range(e,t){return e+(t-e)*this._next()}int(e){return Math.floor(this._next()*e)}chance(e){return this._next()<e}pick(e){return e[this.int(e.length)]}normal(e=0,t=1){if(this._spare!==null){let n=this._spare;return this._spare=null,e+t*n}let n=0,r=0;for(;n===0;)n=this._next();for(;r===0;)r=this._next();let i=Math.sqrt(-2*Math.log(n));return this._spare=i*Math.sin(2*Math.PI*r),e+t*i*Math.cos(2*Math.PI*r)}logNormal(e,t){return e*Math.exp(this.normal(0,t))}weighted(e,t){let n=0;for(let r of e)n+=t(r);let r=this._next()*n;for(let n of e)if((r-=t(n))<=0)return n;return e[e.length-1]}fork(t=0){return new e(this.seed*0x9e3779b1+(t|0)*40503+this.int(1<<30)>>>0)}};function la(e){let t=new Float32Array(65536),n=sa(e?916:149),r=(e,t)=>(e&255)+256*(t&255),i=Math.PI*2;for(let n=0;n<256;n++)for(let a=0;a<256;a++)if(e)t[r(a,n)]=.18*(Math.sin(i*a/8)+Math.sin(i*n/8));else{let e=Math.sin(Math.PI*(a+n)/16),i=Math.sin(Math.PI*(a-n)/16);t[r(a,n)]=-.55*Math.exp(-5*(e*e+i*i))}function a(e,n,i){let a=Math.floor(e),o=Math.floor(n),s=e-a,c=n-o;t[r(a,o)]+=(1-s)*(1-c)*i,t[r(a+1,o)]+=s*(1-c)*i,t[r(a,o+1)]+=(1-s)*c*i,t[r(a+1,o+1)]+=s*c*i}for(let t=0;t<(e?4e3:2500);t++){let t=i*n(),r=Math.cos(t),o=Math.sin(t),s=256*n(),c=256*n(),l=e?3+3*n():16+32*n(),u=.12+.21*n();for(let t=0;t<l;t++){let n=t/l,i=e?l*Math.sin(4*n):t,d=e?2*Math.cos(4*n):1.8*Math.sin(3*n);a(s+r*i-o*d,c+o*i+r*d,u)}}let o=new Uint8Array(262144);for(let n=0;n<256;n++)for(let i=0;i<256;i++){let a=r(i,n)*4,s=t[r(i-1,n)]-t[r(i+1,n)],c=t[r(i,n-1)]-t[r(i,n+1)],l=e?.95:1.55,u=127/Math.sqrt(s*s+c*c+l*l);o[a]=128+u*s,o[a+1]=128+u*c,o[a+2]=128+u*l,o[a+3]=255}let s=new at(o,256,256);return s.wrapS=s.wrapT=ee,s.generateMipmaps=!0,s.magFilter=O,s.minFilter=f,s.needsUpdate=!0,s}var{sin:Q,cos:ua,atan2:da,hypot:fa,PI:pa}=Math,ma=2*pa;function ha(e,t,n,r,i,a){let o=n+1,s=o*(r+1),c=new Float32Array(s*3),l=new Float32Array(s*3),u=new Float32Array(s*2),d=[];for(let e=0;e<=r;e++)for(let t=0;t<=n;t++){let s=e*o+t,[f,p,m,h,g]=a(ma*(t/n-.5),e,t);if(c.set([f,p,m],3*s),l.set([h,h,h],3*s),u.set([(t/n-.5)*(i?34:58),g/16],2*s),t<n&&e<r){let e=s+1,t=s+o,n=t+1;i?d.push(s,e,t,e,n,t):d.push(s,t,e,e,t,n)}}let f=new _e;f.setAttribute(`position`,new ie(c,3)),f.setAttribute(`uv`,new ie(u,2)),f.setAttribute(`color`,new ie(l,3)),f.setIndex(d),f.computeVertexNormals();let p=f.attributes.normal,m=new q,h=new q;for(let e=0;e<=r;e++){let t=o*e;m.fromBufferAttribute(p,t).add(h.fromBufferAttribute(p,t+n)).normalize(),p.setXYZ(t,m.x,m.y,m.z),p.setXYZ(t+n,m.x,m.y,m.z)}let g=new de(f,t);return g.name=e,g.receiveShadow=g.castShadow=!0,g}var ga=ua(.55),_a=Q(.55);function eo(e,t,n){let r=t*_a+n*ga;return[da(e,r),da(t*ga-n*_a,fa(e,r)),fa(e,t,n)]}var to=q,no=new to(-160,136,444),ro=new to(0,8,91),io=ro.clone().sub(no).normalize(),ao=io.clone().cross(new to(0,1,0)).normalize(),oo=new h().makeBasis(ao,io.clone().cross(ao),io).setPosition(no),so=0xe3e7e1,co=0xd7e1e2,lo=[0xad7045,8693666,0xc7d9d4,0xe2dbc8];function uo(e,t){return new cr(e.map(([e,t])=>new b(e,t)),t)}function fo(e,t,n,r,i,a,o){let{poly:s,lacquer:c,metal:l}=t,u=o%3==0,d=o%3==2,f=(u?1.25:3.6)*a,p=a*(u?.93:.46),m=[[0,0],[a*.9,0],[a,3],[a,f*.82],[.96*a,f*.9],[p,f],[p,f+4],[0,f+4]];e.add(c,lo[o%4],uo(m,16),[n,r,i]);let h=(t,a,o,s,c)=>e.rod(t,a,[n,r+s,i],[n,r+s+c,i],o,16);h(s,o%2?0xd8d7bf:so,a+.45,f*.21,f*.47),h(s,o%2?4748919:0xb49872,a+.7,f*.27,f*.045),h(l,co,p+1,f+2,3),h(c,o%4?so:4608595,p+1.6,f+5,.47*a),d&&(h(c,so,5,f+5+.47*a,16),e.box(c,so,[n+10,r+f+21+.47*a,i],[45,9,15],4))}var po=`
  in vec2 vUv;
  uniform sampler2D uDepth;
  uniform vec2 uPixel, uClip;
  uniform float uFocus, uNearGuard, uFarGuard, uAperture, uMaxBlur, uFar;
  float eyeZ(vec2 uv) {
    return uClip.x / (uClip.y - textureLod(uDepth, uv, 0.).r);
  }
  float radius(float z) {
    // В макро оставляем резким весь ход наконечника от наведения до контакта.
    float delta = z - uFocus;
    return min(uMaxBlur, uAperture * max(0., max(delta - uFarGuard, -delta - uNearGuard)) / z);
  }
  float coverage(float z) {
    // Фон уже размыт по mip-уровню куба.
    return z > .98 * uFar ? 0. : smoothstep(1., 3.8, radius(z));
  }
  float hashScreen(float x, float y) {
    return fract(52.9829189 * fract(x * .06711056 + y * .00583715));
  }
`,mo=`
  uniform vec2 uFov;
  vec3 viewPoint(vec2 uv, float z) {
    return vec3((2. * uv - 1.) * uFov, -1.) * z;
  }
  float elevation(vec3 p, vec3 n, vec2 uv, float z) {
    vec3 d = viewPoint(uv, z) - p;
    float d2 = dot(d,d);
    float h = dot(n,d) * inversesqrt(max(d2, 1.e-6));
    return max(0., h - .095) * max(0., 1. - d2 / 56.25);
  }
  float slope(vec3 p, vec3 n, vec2 uv, vec2 offset) {
    vec2 q = uv + round(offset) * uPixel;
    return elevation(p, n, q, eyeZ(q));
  }
`;po+mo+``;var ho=`
  uniform sampler2D uHdr;
  uniform bool uDof, uBloom;
  out vec4 result;
  vec3 bright(vec3 c) {
    float m = max(c.r, max(c.g, c.b));
    return min(c, vec3(10.)) * smoothstep(.88, 2.15, m);
  }
`,go=po+mo+ho+`
  uniform bool uOcclusion;
  void main() {
    vec2 uv = (floor(vUv / uPixel - .25) + .5) * uPixel;
    float z = eyeZ(uv);
    vec3 p = viewPoint(uv, z);
    vec3 n = cross(dFdx(p), dFdy(p));
    bool ao = uOcclusion && z < 1650.;
    float k = uDof ? coverage(z) : 0.;
    if (!ao && k == 0. && !uBloom) { result = vec4(0., 0., 0., z); return; }
    n *= inversesqrt(max(dot(n, n), 1.e-14));
    float reach = min(7.5 / (2. * z * uFov.y * uPixel.y), 32.);
    float j = hashScreen(gl_FragCoord.x, gl_FragCoord.y);
    vec2 a = normalize(vec2(1. - j, j));
    if (mod(gl_FragCoord.x + gl_FragCoord.y, 2.) < 1.) a = vec2(-a.y, a.x);
    vec2 axis = a;
    vec3 center = textureLod(uHdr, uv, 0.).rgb;
    vec3 sum = center, glow = uBloom ? bright(center) : vec3(0.);
    float weight = 1., shade = 0.;
    // В фокусе для слабой засветки достаточно центра и противоположной
    // пары. За пределами резкости используем все четыре пробы диска.
    float spread = k > 0. ? radius(z) : .8 * uMaxBlur;
    for (int i = 0; i < 4; ++i) {
      bool longRay = i == 0 || i == 2;
      float r = spread * (longRay ? .5 : .8660254);
      vec2 offset = axis * r;
      vec2 q = uv + round(k > 0. ? offset : axis * (1. + .18 * reach)) * uPixel;
      float depth = (ao || k > 0.) ? eyeZ(q) : z;
      if (ao) {
        float h = elevation(p, n, q, depth);
        if (longRay) h = max(h, slope(p, n, uv, axis * (1. + .72 * reach)));
        shade += h;
      }
      if (k > 0. || (uBloom && longRay)) {
        vec3 tap = textureLod(uHdr, k > 0. ? q : uv + offset * uPixel, 0.).rgb;
        if (k > 0.) {
          float w = 1. - smoothstep(.018, .105, abs(depth / z - 1.));
          sum += w * tap;
          weight += w;
        }
        if (uBloom) glow += bright(tap);
      }
      axis = vec2(-axis.y, axis.x);
    }
    float visibility = 1. - .2075 * shade;
    // Поправка в HDR. При сведении остаётся (1-k) исходного пикселя:
    // в фокусе сохраняются все детали, при k=1 остаётся только диск.
    vec3 correction = (visibility - 1.) * (1. - k) * center;
    correction += visibility * (sum * (k / weight) + glow * (.052 / (k > 0. ? 5. : 3.)));
    result = vec4(correction, z);
  }
`;po+ho+``;var _o=`
  vec4 finishColor(vec3 c) {
    float grain = fract(52.9829189 * fract(gl_FragCoord.x * .06711056 + gl_FragCoord.y * .00583715));
    return vec4(c + (grain - .5) * (.85 / 255.), 1.);
  }
`,es=po+_o+`
  uniform sampler2D uHdr, uAo, uDisk;
  uniform highp sampler3D uCurve;
  uniform bool uOcclusion, uDof, uBloom, uFxaa, uPresent;
  uniform float uExposure, uCurveSize;
  out vec4 result;
  vec3 sceneColor(vec2 uv) { return textureLod(uHdr, uv, 0.).rgb; }
  vec3 edgeAA(vec3 c) {
    float l = dot(c, vec3(.299, .587, .114));
    vec2 g = vec2(dFdx(l), dFdy(l));
    float span = max(abs(g.x), abs(g.y));
    if (span < .03 + .09*l) return c;
    vec2 dir = vec2(-g.y,g.x) * (.68 / span) * uPixel;
    vec3 pair = sceneColor(vUv - dir) + sceneColor(vUv + dir);
    return c * .46 + pair * .27;
  }
  #ifdef COMBINED
    vec3 resolveEffects(vec3 c, float z) {
      vec4 fx = textureLod(uDisk, vUv, 0.);
      float scale = max(.24, z * .006);
      // На одной поверхности достаточно аппаратной билинейной выборки.
      // Возле силуэта проверяем глубину каждого из четырёх соседей.
      if (max(abs(fx.a - z), fwidth(z)) < .5 * scale) {
        float k = uDof ? coverage(fx.a) : 0.;
        // Затемнение яркой пробы (например, стали) не должно обнулить
        // соседний тёмный пиксель. Максимальная окклюзия здесь ≈ 0,75.
        return (1. - k) * c + max(fx.rgb, -.75 * (1. - k) * c);
      }
      ivec2 size = textureSize(uDisk, 0);
      vec2 p = vUv * vec2(size) - .5;
      ivec2 base = ivec2(floor(p));
      vec2 f = fract(p);
      vec3 sum = vec3(0.);
      float weight = 0.;
      for (int i = 0; i < 4; ++i) {
        ivec2 d = ivec2(i & 1, i >> 1);
        vec4 tap = texelFetch(uDisk, clamp(base + d, ivec2(0), size - 1), 0);
        vec2 w = mix(1. - f, f, vec2(d));
        float diff = abs(tap.a - z) / scale;
        float b = w.x * w.y * (1. - smoothstep(.5, 2., diff));
        float k = uDof ? coverage(tap.a) : 0.;
        sum += b * (max(tap.rgb, -.75 * (1. - k) * c) - k * c);
        weight += b;
      }
      // Если все пробы за краем, возвращаем исходный пиксель.
      return c + sum / max(weight, .25);
    }
  #endif
  void main() {
    vec3 c = sceneColor(vUv);
    if (uFxaa) c = edgeAA(c);
    #ifdef COMBINED
      if (uOcclusion || uDof || uBloom) c = resolveEffects(c, eyeZ(vUv));
    #elif !defined(SIMPLE)
      float z = eyeZ(vUv);
      if (uDof || uBloom) {
        vec4 disk = texture(uDisk, vUv);
        float edge = 1. - smoothstep(.014, .073, abs(disk.a / z - 1.));
        float k = uDof ? coverage(disk.a) : 0.;
        c += edge * (disk.rgb - k * c);
      }
      if (uOcclusion) {
        // Аппаратный билинейный фильтр 2×2, на скачке глубины отсеиваем
        // вклад соседней поверхности. RG16F содержит видимость и расстояние.
        vec2 ao = texture(uAo, vUv).rg;
        float diff = (ao.y - z) / max(.36, z * .007);
        c *= 1. - (1. - ao.x) / (1. + diff * diff);
      }
    #endif
    vec2 v = vUv - .5;
    c = max(c, vec3(0.)) * (uExposure * (1. - .34 * dot(v,v)));
    vec3 uvw = (sqrt(c / (1. + c)) * (uCurveSize - 1.) + .5) / uCurveSize;
    vec3 mapped = texture(uCurve, uvw).rgb;
    #ifdef TEMPORAL
      if (!uPresent) { result = vec4(mapped, log2(1. + z) / 12.); return; }
    #else
      if (!uPresent) { result = vec4(mapped, 1.); return; }
    #endif
    result = finishColor(mapped);
  }
`,ts=_o+`
  in vec2 vUv;
  uniform sampler2D uImage;
  uniform float uSharp;
  out vec4 result;
  void main() {
    vec2 size = vec2(textureSize(uImage, 0));
    vec2 pos = vUv * size;
    vec2 base = floor(pos - .5) + .5;
    vec2 f = pos - base;
    vec2 f2 = f * f, f3 = f2 * f;
    vec2 w0 = f2 - .5 * (f3 + f);
    vec2 w1 = 1.5 * f3 - 2.5 * f2 + 1.;
    vec2 w3 = .5 * (f3 - f2);
    vec2 w12 = 1. - w0 - w3;
    vec2 inv = 1. / size;
    vec2 t0 = (base - 1.) * inv;
    vec2 t3 = (base + 2.) * inv;
    vec2 t12 = (base + (w1 / w12)) * inv;
    vec3 up = texture(uImage, vec2(t12.x, t0.y)).rgb;
    vec3 left = texture(uImage, vec2(t0.x, t12.y)).rgb;
    vec3 mid = texture(uImage, t12).rgb;
    vec3 right = texture(uImage, vec2(t3.x, t12.y)).rgb;
    vec3 down = texture(uImage, vec2(t12.x, t3.y)).rgb;
    float wu = w12.x * w0.y, wl = w0.x * w12.y, wm = w12.x * w12.y, wr = w3.x * w12.y, wd = w12.x * w3.y;
    vec3 c = (up * wu + left * wl + mid * wm + right * wr + down * wd) / (wu + wl + wm + wr + wd);
    vec3 lo = min(mid, min(min(up, down), min(left, right)));
    vec3 hi = max(mid, max(max(up, down), max(left, right)));
    c = clamp(c + uSharp * (mid - .25 * (up + down + left + right)), lo, hi);
    result = finishColor(c);
  }
`,ns=new e().fromArray([.8566271533,.1373189729,.111898213,.0951212405,.7612419906,.0767994186,.0482516061,.1014390365,.8113023684]).multiply(new e().fromArray([.6274,.0691,.0164,.3293,.9195,.088,.0433,.0113,.8956])),rs=new e().fromArray([1.1271005818,-.1413297635,-.1413297635,-.1106066431,1.1578237022,-.1106066431,-.0164939387,-.0164939387,1.2519364066]),is=new e().fromArray([1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187]);function as(e){let t=k.clamp((Math.log2(Math.max(e,1e-10))+12.47393)/16.5,0,1);return(((((15.5*t-40.14)*t+31.96)*t-6.868)*t+.4298)*t+.1191)*t-.00232}function os(e){return e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055}function ss(e){return e.applyMatrix3(ns),e.set(as(e.x),as(e.y),as(e.z)).applyMatrix3(rs),e.set(Math.max(0,e.x)**2.2,Math.max(0,e.y)**2.2,Math.max(0,e.z)**2.2),e.applyMatrix3(is).clampScalar(0,1),e.set(os(e.x),os(e.y),os(e.z))}var cs={low:{ao:0,lens:0,taps:0,history:0,blur:0},medium:{ao:4,lens:6,taps:4,history:0,blur:10},high:{combined:!0,ao:2,lens:2,history:0,blur:16},ultra:{ao:2,lens:3,taps:12,history:16,blur:22}};function ls(e,t){let n=0;for(let r=1/t;e>0;e=Math.floor(e/t),r/=t)n+=e%t*r;return n-.5}var us=1/30;function ds(e){e.removeFromParent();let t=new Set;e.traverse(e=>{if(e.isMesh){t.add(e.geometry);for(let n of Array.isArray(e.material)?e.material:[e.material]){t.add(n);for(let e of Object.values(n))e?.isTexture&&t.add(e);n.uniforms?.uTexture?.value&&t.add(n.uniforms.uTexture.value)}e.isInstancedMesh&&t.add(e)}});for(let e of t)e.dispose()}function fs({renderer:e,scene:t,world:n,camera:r,head:a,quality:c=`high`}){var u;let p=new _;p.name=`ENV`;let g=function(){let e=new _;e.name=`Лампа-лупа`;let t=new Map,n=new d({color:0xe7edee,roughness:.31,metalness:.12}),r=new d({color:3688528,roughness:.7}),i=new d({color:9018789,metalness:.76,roughness:.27}),a=new d({color:4689556,roughness:.4}),o=new d({color:0xe9eeee,roughness:.65,emissive:0xfff8ef,emissiveIntensity:4}),s=new d({color:0xb6dadd,transparent:!0,opacity:.17,roughness:.065,metalness:.32,depthWrite:!1,envMapIntensity:1.5});function c(e,n){t.has(n)||t.set(n,[]),t.get(n).push(e.index?e.toNonIndexed():e)}function l(e,t,n,r,i=12){let a=t.clone().sub(e),o=e.clone().lerp(t,.5);c(new tt(n,n,a.length(),i).applyQuaternion(new R().setFromUnitVectors(new to(0,1,0),a.normalize())).translate(o.x,o.y,o.z),r)}let u=(e,t,n)=>new to(e,t,n).applyMatrix4(oo);function f(e,t,n=80){let r=t.map(([e,t])=>new b(e,t));c(new cr(r,n).rotateX(Math.PI/2).applyMatrix4(oo),e)}f(n,[[59,-11],[60,-14],[66,-16],[86,-14],[94,-11],[97,-7],[97,7],[96,10],[93,12],[89,12],[88,9],[69,9],[68,12],[62,12],[59,9],[59,-11]]),f(i,[[96.8,-4],[97.4,-3.5],[97.4,-1.5],[96.8,-1]]),f(r,[[60,9.4],[57.5,9],[56,6],[56,-8],[59.4,-11.2]]),f(o,[[88.5,9.2],[87.2,11.8],[84,12.5],[73,12.5],[70.3,11.8],[68.7,9.2]]),f(s,[[0,-8],[21,-7.3],[42,-5.4],[57,-3],[57,3],[42,5.4],[21,7.3],[0,8]]);for(let e=0;e<6;++e){let t=e*Math.PI/3+.25,n=92*Math.cos(t),r=92*Math.sin(t);l(u(n,r,11),u(n,r,12.4),1.4,i,8)}let p=(e,t,n,r=32)=>c(new it(new oe(e),r,t,8,!1),n);p([u(82,-42,0),u(111,-43,0),u(122,-35,0),u(122,35,0),u(111,43,0),u(82,42,0)],5.4,n),c(new _i(28,11,5,2,2.4).translate(0,76,-15).applyMatrix4(oo),r),c(new _i(12,8,4,1,1.8).translate(-6,76,-17).applyMatrix4(oo),a),l(u(7,76,-16),u(7,76,-18),1.45,o,12);let m=new to(-337,-276,-216),g=new to(0,Math.cos(tr),Math.sin(tr)),v=m.clone().addScaledVector(g,244),y=new to(-490,240,91),x=u(-142,0,-10),S=u(-86,0,0);c(new _i(143,38,43,1,8).translate(-280,-276,-216),i),l(m,v,14,i,20),l(m,m.clone().addScaledVector(g,64),20,n,20),l(v.clone().addScaledVector(g,-38),v,17,n,20),l(x,S,13,n,20),l(u(-107,0,-4),S,16,i,20);let C=y.clone().sub(v).cross(x.clone().sub(y)).normalize();function w(e,t){let a=t.clone().sub(e).normalize(),o=C.clone().cross(a);for(let r of[-1,1]){let i=e.clone().addScaledVector(o,r*12),s=t.clone().addScaledVector(o,r*12),l=i.clone().lerp(s,.5);c(new _i(e.distanceTo(t),10,18,1,3).applyMatrix4(new h().makeBasis(a,o,C).setPosition(l)),n)}let s=e.clone().addScaledVector(a,30).addScaledVector(o,6),u=t.clone().addScaledVector(a,-30).addScaledVector(o,-6);l(s,u,2.5,i),l(s,s.clone().lerp(u,.57),5.6,r)}w(v,y),w(y,x);for(let e of[v,y,x]){let t=t=>e.clone().addScaledVector(C,t);l(t(-13),t(13),21.5,n,28);for(let e of[-1,1])l(t(e*13),t(e*14),16,r,24),l(t(e*14),t(e*17),13.5,i,24),l(t(e*17),t(e*18),4.5,r,6)}let T=e=>e.clone().addScaledVector(C,18);p([m,m.clone().add(new to(-36,-36,12)),T(v).add(new to(24,-28,0)),T(v),T(v.clone().lerp(y,.5)).add(new to(-2,-33,0)),T(y),T(y.clone().lerp(x,.5)).add(new to(6,-42,-9)),T(x),u(-99,0,-8)],2.7,r,84);for(let[n,r]of t)e.add(new de(ea(r),n));return o.name=`Diffuser`,e}(),y=function(e){let t=e.children.find(e=>e.material.name===`Diffuser`).material,n=new _,r=new ot(0xffffff,0,0,.69,.59,2),i=new ot(0xffffff,0,0,.77,.7,2);r.position.copy(no).addScaledVector(ao,-20),i.position.copy(no).addScaledVector(ao,66),r.target.position.copy(ro),i.target=r.target,r.name=`Лупа`,r.shadow.camera.near=185,r.shadow.camera.far=650,r.shadow.focus=.274/r.angle,r.shadow.intensity=.86;let a=new rt(0xfff3e4,.71);a.position.set(380,-120,420);let o=new rt(0xc9e6ff,1.48);o.position.set(300,360,-320),n.add(r,i,r.target,a,a.target,o,o.target);let s={on:!0,power:.82,kelvin:5350};function c(e={}){e.on!==void 0&&(s.on=!!e.on),Number.isFinite(e.power)&&(s.power=k.clamp(e.power,0,1)),Number.isFinite(e.kelvin)&&(s.kelvin=k.clamp(e.kelvin,3500,7500));let n=(s.kelvin-5600)/2100;r.color.setRGB(1,1,1).lerp(n<0?new U(1,.69,.41):new U(.75,.87,1),Math.abs(n)),i.color.copy(r.color);let a=s.on?s.power:0;r.intensity=2.8*a*r.position.distanceToSquared(ro),i.intensity=.94*a*i.position.distanceToSquared(ro),t.emissive.copy(r.color),t.emissiveIntensity=7.5*a}return c(),{group:n,key:r,soft:i,fill:a,rim:o,setLamp:c,state:s}}(g),C=function(e,t,n,r){let i=new N,a=function(){let e=ra(`Treatment room`),{box:t,rod:n,add:r}=e,i={wall:na(`Plaster`,.91),poly:na(`Cabinetry`,.55),lacquer:na(`Glaze`,.22,.06),metal:na(`Brushed steel`,.29,.83),luminous:new m({name:`Light panels`,vertexColors:!0})},{wall:a,poly:o,luminous:s,metal:c}=i;t(a,0xd7dbd4,[0,1380,260],[3700,40,4080]),r(a,null,function(){let e=new F(3700,4080,36,40);e.rotateX(-Math.PI/2).translate(0,-1190,260);let t=e.attributes.position,n=new Float32Array(t.count*3),r=new U(0xadbbb8);for(let e=0;e<t.count;e++){let i=t.getX(e),a=t.getZ(e),o=Math.min(1840-Math.abs(i),2020-Math.abs(a-260)),s=dt(Math.max(0,Math.abs(i+300)-1160),a+1215,126,158),c=dt(Math.max(0,Math.abs(i)-282),Math.max(0,Math.abs(a-632)-358),164,184),l=dt(i-562,a+288,182,156),u=(1-.3*Z(o,160))*(1-.49*s)*(1-.58*c)*(1-.3*l);n.set([r.r*u,r.g*u,r.b*u],e*3)}return e.setAttribute(`color`,new ie(n,3)),e}());for(let e of[-1,1]){t(a,0xd2d6cc,[e*1860,85,260],[40,2550,4040]),t(a,0xd8d7ca,[0,85,260+e*2040],[3700,2550,40]),t(o,9806750,[e*1830,-1136,260],[20,108,4040]),t(o,9806750,[0,-1136,260+e*2010],[3660,108,20]);for(let n of[-540,1030])t(o,0xaeb9b5,[e*754,1348,n],[654,26,1244]),t(s,new U(2.6,2.72,2.8),[e*754,1332,n],[612,10,1206])}let l=new F(1900,1480,18,14),u=l.attributes.position,d=new Float32Array(u.count*3);for(let e=0;e<u.count;e++){let t=u.getX(e)/950,n=u.getY(e)/740,r=3.65+.74*n-.71*t*t-.62*n*n;d.set([.81*r,.93*r,r],e*3)}l.setAttribute(`color`,new ie(d,3)),r(s,null,l,[-1810,300,130],[0,Math.PI/2,0]);for(let e of[-820,-160,420,1080])t(o,so,[-1780,300,e],[72,1530,46]);for(let e of[-450,1048])t(o,so,[-1780,e,130],[72,46,1938]);t(o,so,[-1728,-485,130],[221,38,2e3],6),t(o,8427409,[1821,-150,1060],[38,2080,1010]),t(o,0xb3c4bd,[1795,-135,1060],[16,2020,960]),n(c,co,[1760,-137,712],[1760,-137,862],12),n(c,co,[1788,-137,720],[1760,-137,720],12),t(a,8416089,[1825,85,-438],[36,2550,1488]);for(let e=0;e<25;e++)t(o,0xc6ad91,[1790,85,-1158+e*60],[37,2550,43]);return function(e,t){let{box:n}=e,{wall:r,poly:i,metal:a,luminous:o}=t;n(r,5463904,[-300,-1140,-1480],[2380,100,510]),n(i,6123889,[-300,-683,-1448],[2400,816,574]),n(i,0xd8d6c9,[-300,-264,-1425],[2430,34,650],6),n(i,0xdddacf,[-300,-197,-1720],[2430,100,36]);for(let e=0;e<5;e++){let t=-1260+e*480,r=e%2==0?0x9eb2ac:0xa9bbb4,o=-279;for(let s of e===0||e===3?[190,310,310]:[190,620]){n(i,r,[t,o-s/2,-1149],[474,s-7,25],4),n(a,co,[t,o-37,-1119],[184,11,14],4);for(let e of[-1,1])n(a,0xc4d1d1,[t+e*78,o-37,-1132],[10,10,22]);o-=s}}n(r,0xbabbaa,[-300,651,-1563],[2400,730,374]);for(let e of[-1260,-780,660])n(i,0xdfe1d8,[e,650,-1368],[475,725,23],4);n(r,0xb3997e,[-60,650,-1369],[956,726,20]);for(let e of[284,591,1006])n(i,0xd1bea1,[-60,e,-1277],[970,21,191],4);for(let e of[-540,420])n(i,0xd1bea1,[e,649,-1277],[20,741,191],3);n(o,new U(2.8,2.3,1.75),[-300,269,-1407],[2350,12,37]),n(o,new U(2.5,2.2,1.85),[-60,576,-1220],[904,8,30]);for(let n=0;n<6;n++)fo(e,t,-424+n*100,294.5,-1260,n<3?40:32,[3,3,3,5,5,5][n]);for(let n=0;n<4;n++)fo(e,t,-1210+n*108,-247,-1297+n%2*39,36,[2,2,4,6][n]),fo(e,t,445+n*87,-247,-1378+n*12,34,n+3);for(let e=0;e<4;e++)n(i,e%2?0xd5dbd6:0xcbd8d3,[175+Math.sin(e)*7,624+e*45,-1260],[283,45,145],19,null,2);n(i,0xf2eee3,[-591,-182,-1440],[265,130,160],14,null,2),n(i,7703944,[-591,-117,-1440],[160,5,29],2),n(i,so,[-591,-91,-1438],[115,52,6],2,[.22,0,.07])}(e,i),function(e,t){let{add:n,box:r,rod:i}=e,{metal:a,poly:o,lacquer:s}=t,c=-288;for(let e of[-195,195])for(let t of[-139,139]){let n=562+e,r=c+t;i(a,co,[n,-1118,r],[n,-148,r],10),i(o,4608595,[n-12,-1153,r],[n+12,-1153,r],37,20),i(a,co,[n-14,-1153,r],[n+14,-1153,r],18,16)}for(let e of[-948,-646,-202]){r(s,so,[562,e,c],[421,26,309],12,null,2),r(o,9024686,[562,e+13,c],[379,4,258],2),i(a,co,[367,e+49,-427],[757,e+49,-427],5);for(let t of[-195,195])i(a,co,[562+t,e+49,-427],[562+t,e+49,-149],6)}r(o,0xdce6df,[562,-869,c],[345,128,225],13),r(s,0x9eb3ac,[562,-799,c],[352,19,232],8);for(let n=0;n<3;n++)fo(e,t,467+n*94,-631,c+n*27,39,n+4);let l=uo([[0,0],[.81,0],[.9,3],[.98,19],[1,21],[.988,23],[.952,23],[.94,20],[.87,6],[.8,3],[0,3]],48),u=l.attributes.position;for(let e=0;e<u.count;e++){let t=u.getX(e);u.setXYZ(e,127*t,u.getY(e),65*u.getZ(e)+38*t*t)}l.computeVertexNormals(),n(a,co,l,[518,-187,-268]),i(a,co,[426,-178,-263],[596,-178,-276],4,10),i(a,co,[426,-178,-263],[415,-178,-262],1.4,8),n(a,co,new w(4.2,1.2,6,16),[411,-178,-262],[Math.PI/2,0,0]);for(let e of[-8,8])i(a,co,[457,-179,-250],[594,-179,-236+e],2.1,8);fo(e,t,691,-187,-366,34,2),fo(e,t,698,-187,-266,39,3)}(e,i),e.build()}(),o=new x(0xf8fbff,0xb6c6c4,1.6);i.background=new U(0xaababb),i.add(a,o);let s=new ce(e),c=new K(1024,{type:l,format:B,minFilter:f,generateMipmaps:!0}),u=new M(5,4500,c),d=new _;t.updateWorldMatrix(!0,!1),d.matrixAutoUpdate=!1,d.matrix.copy(t.matrixWorld),u.position.set(18,20,551).applyMatrix4(d.matrix);let p=e.autoClear,h;try{e.autoClear=!0,h=s.fromScene(i,0,5,4500,{size:256}),i.remove(o),i.environment=h.texture,i.environmentIntensity=.42,d.add(n.group),i.add(d),u.update(e,i)}catch(e){throw c.dispose(),h?.dispose(),e}finally{e.autoClear=p,n.group.removeFromParent(),s.dispose(),r(a)}let g=new nt({name:`ENV_Room`,glslVersion:te,side:1,depthWrite:!1,depthTest:!0,toneMapped:!1,uniforms:{uRoom:{value:c.texture},uEye:{value:u.position},uLod:{value:0}},vertexShader:`
      out vec3 vRay;
      void main() {
        vRay = position;
        vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
        gl_Position = clip.xyww;
      }
    `,fragmentShader:`
      in vec3 vRay;
      uniform vec3 uEye;
      uniform samplerCube uRoom;
      uniform float uLod;
      out vec4 result;
      void main() {
        // Приближённый параллакс на средней дальности стен и мебели.
        vec3 dir = normalize(vRay) + (cameraPosition - uEye) * (1. / 1850.);
        result = vec4(textureLod(uRoom, dir, uLod).rgb, 1.);
      }
    `}),v=new de(new L(2,2,2),g);return v.frustumCulled=!1,v.name=`Treatment room`,v.renderOrder=1e4,{ibl:h,roomBox:v,setBlur(e){g.uniforms.uLod.value=e},dispose(){v.removeFromParent(),v.geometry.dispose(),g.dispose(),c.dispose(),h.dispose()}}}(e,n,y,ds),T={background:t.background,environment:t.environment,environmentIntensity:t.environmentIntensity,shadow:{enabled:e.shadowMap.enabled,type:e.shadowMap.type,autoUpdate:e.shadowMap.autoUpdate,needsUpdate:e.shadowMap.needsUpdate}};t.environment=C.ibl.texture,t.environmentIntensity=.42,t.background=null,t.add(C.roomBox);let E=function(e){let{box:t,rod:n,add:r,build:i}=ra(`Chair`),a=na(`Upholstery`,.48);a.normalMap=function(){let e=new Float32Array(16384),t=new Uint8Array(65536),n=813,r=()=>((n=Math.imul(1664525,n)+0x3c6ef35f)>>>0)/4294967296,i=Float32Array.from({length:1152},r);for(let t=0;t<128;t++)for(let n=0;n<128;n++){let a=n*24/128,o=t*24/128,s=8,c=8;for(let e=Math.floor(o)-1;e<=Math.floor(o)+1;e++)for(let t=Math.floor(a)-1;t<=Math.floor(a)+1;t++){let n=((e+24)%24*24+(t+24)%24)*2,r=(t+i[n]-a)**2+(e+i[n+1]-o)**2;r<s?(c=s,s=r):r<c&&(c=r)}e[n+128*t]=X(0,.42,c-s)+r()*.42}let a=(t,n)=>e[(t+128)%128+(n+128)%128*128];for(let e=0;e<128;e++)for(let n=0;n<128;n++){let r=(n+e*128)*4;t[r]=128+14*(a(n-1,e)-a(n+1,e)),t[r+1]=128+14*(a(n,e-1)-a(n,e+1)),t[r+2]=t[r+3]=255}let o=new at(t,128,128);return o.wrapS=o.wrapT=ee,o.generateMipmaps=!0,o.magFilter=O,o.minFilter=f,o.needsUpdate=!0,o}();let o=na(`Enamel`,.38,.07),s=na(`Chrome`,.25,.82),c=0xdde5e2,l=4677216,u=0xd1dfdf,[d,p,m]=aa(e);r(a,null,ia(140,160,60,128,(e,t)=>.0025*e*e-X(-80,-145,t+p)*(13+.0025*e*e)),[d,p,m]),r(a,6459019,function(e,t,n){let r=e.landmarks.menton[1],i=J(e.landmarks.cervicale[1]+12,r-11,r+8),a=e.geometry.attributes.position,o=n+20;for(let e=0;e<a.count;e++){let n=(a.getY(e)-i)/44;Math.abs(n)<1&&Math.abs(a.getX(e)-t)<94&&(o=Math.min(o,a.getZ(e)-31.5*Math.sqrt(1-n*n)-1.8))}let s=[[74,1],[82,.987],[83,.966],[84,.992],[85,.993],[87,.965],[91,.87],[93,.68],[94,0]],c=[...s.slice().reverse().map(([e,t])=>[-e,t]),[0,.96],...s],l=new cr(c.map(([e,t])=>new b(t,e)),36);l.scale(44,1,32).rotateZ(-Math.PI/2).translate(t,i,o);let u=l.attributes.position;for(let e=0;e<u.count;++e){let t=X(o,o+16,u.getZ(e)),n=X(r-23,r-40,u.getY(e));u.setZ(e,u.getZ(e)-10*t*n)}l.computeVertexNormals();let d=l.attributes.normal;for(let e=0;e<c.length;++e){let t=d.count-c.length+e,n=new q().fromBufferAttribute(d,e).add(new q().fromBufferAttribute(d,t)).normalize();d.setXYZ(e,n.x,n.y,n.z),d.copyAt(t,d,e)}let f=l.attributes.uv;for(let e=0;e<f.count;e++)f.setXY(e,f.getX(e)*10,f.getY(e)*8);return l}(e,d,m)),r(o,c,oa(124,144,13),[d,p,m-61]),t(o,l,[d,p-82,m-82],[114,105,31],14,null,2);for(let e of[-32,32])n(s,u,[d+e,p-90,m-81],[d+e,-240,-193],10);r(a,null,ia(270,296,84,96,(e,t)=>7*Z(t+113,82)-6+24*(e/270)**4,.18),[0,-454,-122]),r(o,c,oa(245,269,23,.18),[0,-454,-217]),t(o,l,[-201,-276,-218],[54,60,50],6),t(o,l,[0,-560,-246],[207,324,44],20,null,2);let h=[tr-Math.PI/2,0,0],g=(e,t,n)=>[e,t*Math.cos(tr)-n*Math.sin(tr),n*Math.cos(tr)+t*Math.sin(tr)];r(a,null,ia(272,285,83,72,e=>12*(e/272)**2),g(0,-635,641),h),t(o,c,g(0,-730,648),[501,518,46],22,h,2);for(let e of[-1,1]){let i=e*311;n(s,u,[e*205,-469,-180],[i,-469,-180],31,20),n(o,l,[i-e*15,-469,-180],[i+e*18,-469,-180],38,24),n(s,u,[i,-469,-180],g(i,-419,364),13),t(o,c,g(i,-417,386),[80,360,31],14,h,2),t(o,l,g(i,-401,386),[83,366,9],4,h);let d=new _i(94,389,64,4,31),f=d.attributes.uv;for(let e=0;e<f.count;e++)f.setXY(e,f.getX(e)*4,f.getY(e)*16);r(a,6656655,d,g(i,-371,386),h)}return t(o,l,g(0,-1168,632),[584,738,42],18,h,2),t(o,c,g(0,-1138,632),[550,706,64],31,h,2),n(o,c,g(0,-1120,632),g(0,-907,632),134,32),n(s,u,g(0,-910,632),g(0,-734,632),102,32),i(!0)}(a),D=(u=new _,u.name=`Garments`,u.add(function(e){let{curves:t,landmarks:n}=e,r=n.vertex[1]*.16,i=function(e,t){let n=pa/2-66*ma/180,r=180/ma,i=new Float32Array(12060),a=(e,t)=>(e+180)%180+J(t,0,66)*180,o=e.geometry.attributes.position;for(let e=0;e<o.count;e++){if(o.getY(e)<t-90)continue;let[s,c,l]=eo(o.getX(e),o.getY(e)-t,o.getZ(e));if(c<n)continue;let u=a(Math.round((s+pa)*r),Math.round((c-n)*r));i[u]=Math.max(i[u],l)}for(let e=0;e<67;e++){let e=0,t=i.slice();for(let n=0;n<67;n++)for(let r=0;r<180;r++){if(i[a(r,n)])continue;let o=[i[a(r-1,n)],i[a(r+1,n)],i[a(r,n-1)],i[a(r,n+1)]],s=o.filter(Boolean).length;s?t[a(r,n)]=o.reduce((e,t)=>e+t)/s:e++}if(i=t,!e)break}if(e.id!==`placeholder`){let o=i.slice();for(let s of[`l`,`r`]){let[c,l,u]=e.landmarks[`porion_`+s],[d,f]=eo(c,l-t,u),p=Math.round((d+pa)*r),m=Math.round((f-n)*r);for(let e=m-12;e<=m+20;++e)for(let t=p-15;t<=p+15;++t){let n=a(t,e),r=o[n];for(let n=-7;n<=7;++n)for(let i=-7;i<=7;++i)r=Math.max(r,o[a(t+i,e+n)]-.29*(i*i+n*n));let s=X(15,11,Math.abs(t-p))*X(16,11,Math.abs(e-m-4));i[n]=Y(o[n],r+.35,s)}}}let s=i.slice();for(let e=0;e<67;e++){let t=0;for(let n=0;n<180;n++)t+=i[a(n,e)]/180;for(let n=0;n<180;n++){let r=i[a(n-1,e)]+i[a(n+1,e)]+i[a(n,e-1)]+i[a(n,e+1)],o=.4*i[a(n,e)]+.15*r;s[a(n,e)]=Y(o,t,X(61,66,e))}}return(e,t)=>{let i=(e+pa)*r,o=(t-n)*r,c=Math.floor(i),l=Math.floor(o),u=e=>Y(s[a(c,e)],s[a(c+1,e)],i-c);return Y(u(l),u(l+1),o-l)}}(e,r),[a,,o]=aa(e),s=([e,t,n])=>eo(e,t-r,n),c=t.hairline.map(s).sort((e,t)=>e[0]-t[0]),l=c.map(([e,t,n])=>[e,t+5/n]);for(let e of[-1,1]){let[n,r]=s(t[e>0?`earAttach_l`:`earAttach_r`].reduce((e,t)=>e[1]>t[1]?e:t)),i=e>0?c.at(-1):c[0],a=Math.max(e*i[0]+.065,e*n);l.push([e*a,r-.075],[e*Math.max(a+.16,1.82),-.24],[e*2.55,-.04],[e*pa,.025])}let u=function(e){let t=e.sort((e,t)=>e[0]-t[0]);return ft(t.filter((e,n)=>!n||e[0]-t[n-1][0]>1e-6))}(l),f=i(0,pa/2),p=[[.7,2.55],[.15,2.8],[0,3.5],[.5,4.05],[1.4,4.2],[2.2,3.7],[2.8,3.3],[3.5,4.15],[4.6,4.35],[5.35,3.85],[5.9,3.4],[6.6,3.8],[7.6,4.5],[8.6,4.4]],m=ha(`Cap · spunbond`,new d({color:0xa8d8ec,roughness:.87,vertexColors:!0,normalMap:la(!1),transparent:!0,opacity:.925,side:2,depthWrite:!0,forceSinglePass:!0}),248,58,!0,(e,t)=>{let n=u(e)+.004*Q(8*e+1.2)+.003*Q(21*e),s=i(e,n),c=Math.max(0,(t+1-p.length)/(59-p.length)),l=Y(n+(t<p.length?p[t][0]:8.6)/s,pa/2,c),d=(l-n)*s,m=X(0,.37,c),h=X(.14,.69,ua(l)),g=e+.019*Q(6*e+1.3)+.05*c*Q(3*e+6*c),_=ua(59*g+.4*Q(19*e)+.18*d),v=Q(23*g+2*c+.5*Q(11*e+1.6)),y=Q(13*g+1.1*Q(4*e)+3*c),b=Q(6*e+4*c)+.6*Q(9*e-3*c),x=(1.85*v+2.7*y+1.95*b)*h,S=(.5+1.1*X(5,15,d))*_*Z(d,21),C=t<p.length?p[t][1]:4.4+(19.5+x)*m+1.65*v*Z(c-.13,.12)*X(0,.1,c),w=Y(f+24+1.7*Q(8*Q(e)*ua(l)+2*ua(e)*ua(l)),i(e,l)+C+.52+S,X(.04,.32,ua(l))),T=w*Q(e)*ua(l),E=w*ua(e)*ua(l),D=w*Q(l),O=r+D*ga+E*_a,k=E*ga-D*_a,A=o+1+.0025*(T-a)**2;return[T,O,A+2*Math.log1p(Math.exp((k-A)*.5)),.95+.009*x+S*.045-.14*(Z(d-2.8,.48)+Z(d-5.9,.48)),d]});return m.renderOrder=-1,m}(a),function(e){let t=e.landmarks.menton[1]-33,n=function(e,t){if(e.id===`placeholder`)return null;let n=e.geometry.attributes.position,r=new Float32Array(1664),i=(e,t)=>(e+64)%64+t*64;for(let e=0;e<n.count;++e){let a=t-n.getY(e);if(a<-6||a>=78)continue;let o=n.getX(e),s=n.getZ(e)- -13,c=64*da(o,s)/ma,l=a/3,u=fa(o,s);for(let e=Math.ceil(c-5);e<=c+5;++e){let t=u-.85*(e-c)**2;for(let n=Math.max(0,Math.ceil(l-5));n<26;++n){let a=i(e,n);r[a]=Math.max(r[a],t-1.6*Math.max(0,l-n)**2)}}}let a=r.slice();for(let e=0;e<26;++e)for(let t=0;t<64;++t)a[i(t,e)]=(2*r[i(t,e)]+r[i(t-1,e)]+r[i(t+1,e)])*.25;return(e,n,r,o,s,c)=>{let l=c==null?X(12,42,s):0,u=da(e,r- -13),d=o+l*da(Q(u-o),ua(u-o)),f=64*d/ma,p=J((t-n)/3,0,24.999),m=Math.floor(f),h=Math.floor(p),g=e=>Y(a[i(m,e)],a[i(m+1,e)],f-m),_=Y(g(h),g(h+1),p-h)+2.8+(c??10.5*(1-l)),v=Y(_,Math.max(_,fa(e,r- -13)),l);return[v*Q(d),-13+v*ua(d)]}}(e,t),r=[[16,0],[6,0],[2.5,.8],[.8,2.2],[0,4.2],[.6,6.7],[2.7,8.4],[5.4,8.9],[7.3,8.1],[8.8,6.5],[10,7.5],[12,10.5]],i=ft([...n?[[12,83],[19,97],[27,122],[38,146],[55,171]]:[[0,42],[12,52.5],[18,60],[27,77],[44,131],[57,172]],[78,197],[125,217],[205,226],[335,214],[480,201],[700,222]]),a=ft([[0,52],[12,62.5],[32,65],[72,77],[155,100],[235,113],[362,94],[478,89],[650,105]]),o=ft([[0,-60],[12,-70.5],[40,-94],[76,-108],[140,-112],[540,-108],[650,-91]]);return ha(`Drape · terry`,new d({color:0xf6f6ef,roughness:.94,vertexColors:!0,normalMap:la(!0),side:2}),156,65,!1,(e,s)=>{let c=Math.max(0,s+1-r.length)/(66-r.length),l=s<r.length,u=(75*X(.35,-.85,ua(e))+Math.max(0,-109-t))*X(.72,1,c),d=l?r[s][0]:12+185*c+453*c*c-u,f=l?r[s][1]:0,p=l?42+f:i(d),m=l?52+f:a(d),h=l?-60-f:o(d),g=Q(e),_=ua(e),v=Q(4*e+.028*d)+.54*Q(7*e-.035*d),y=X(12,76,d),b=X(11,35,d),x=t-d-(2.4+6.7*(n?X(27,65,d):b))*(1.65+v)-9*Z(e-.16,.4)*Z(d,52),S=p*g*(1+.15*_*_*y)+2.7*v*b,C=Y(h,m,.5+.5*(_*(1+.3*g*g*y))),w=2.7*Q(13*(e+.21*Q(d*.018)+.17*Q(3*e+.004*d))+1.7)+2.1*Q(17*e+.035*d)+1.6*Q(25*e-.034*d),T=Z(d-57,46),E=6*Q(.12*d-1.7*e+2.1*Q(3*e))*T,D=-9*Z(S-.42*d+42,12)*Z(d-100,90),O=n?.32+.68*X(.44,.85,_):1,k=(E+w*(.8+.5*T)*O+D)*b,A=C+k*X(-.45,.38,_)+.85*v*(1-y),j=(s===0?.45:s===1?.72:.97)-(l?.16*Z(d-8.8,.82):0)+.009*k,[M,N]=n&&d<85?n(S,x,A,e,d,l?f:null):[S,A];return[M,x,N,j,l?2*s-10:d]})}(a)),a.id===`placeholder`&&u.add(function(e){let{position:t,normal:n}=e.geometry.attributes,r=[];for(let e=0;e<t.count;++e){if(t.getY(e)!==-80)continue;let n=t.getX(e),i=t.getZ(e),a=da(n/34,(i-27.5)/42.5);r.push({a,i:e,x:n,z:i})}r.sort((e,t)=>e.a-t.a);let i=r.filter((e,t)=>!t||e.a-r[t-1].a>1e-6),a=new S({color:0xd8a98f,roughness:.52,vertexColors:!0,sheen:.3,sheenRoughness:.5,sheenColor:new U(0xffc9b0)}),o=[0,3,7,12,18,25,32,42,68],s=ha(`Neck extension`,a,i.length,o.length-1,!1,(e,t,n)=>{let r=i[n%i.length],a=o[t],s=Y(r.x,40*Q(r.a),X(0,32,a)),c=Y(r.z,-4+54*ua(r.a),X(-6,33,a)*Math.min(1,a/3));return[s,-80-a,c,1-.26*X(17,58,a),a]});for(let e=0;e<=i.length;++e)s.geometry.attributes.normal.copyAt(e,n,i[e%i.length].i);return s}(a)),u),A=function(e,t){let n={value:new U},r={value:1},i=t.fill.position.clone().normalize(),a=t.rim.position.clone().normalize(),o=new q,s=new q,c=new q,l=[t.key,t.soft].map((e,t)=>({p:e.position,axis:e.position.clone().sub(e.target.position).normalize(),inner:Math.cos(e.angle*(1-e.penumbra)),outer:Math.cos(e.angle),scale:(t?.94:2.8)*e.position.distanceToSquared(e.target.position)/Math.PI}));function u(e){c.subVectors(e.p,s);let t=Math.max(1,c.lengthSq());return c.multiplyScalar(1/Math.sqrt(t)),e.scale*Math.max(0,o.dot(c))/t*k.smoothstep(c.dot(e.axis),e.outer,e.inner)}function d(e){if(!e.isMesh)return;let c=e.material,d=e.geometry,{position:f,normal:p,color:m}=d.attributes,h=!!c.normalMap,g=c.transparent,_=new Float32Array(f.count*3),v=new Float32Array(_.length),y=new U,b=new U,x=new U,S=new U(0xd8a98f),C=c.metalness>.5;for(let e=0;e<f.count;++e){s.fromBufferAttribute(f,e),o.fromBufferAttribute(p,e),y.fromBufferAttribute(m,e).multiply(c.color),g&&y.lerp(S,.075);let n=.238+.052*o.y-.035*o.x;b.setRGB(n*.97,n,n*1.02),b.add(x.copy(t.fill.color).multiplyScalar(Math.max(0,o.dot(i))*t.fill.intensity/Math.PI)),b.add(x.copy(t.rim.color).multiplyScalar(Math.max(0,o.dot(a))*t.rim.intensity/Math.PI)),b.multiply(y).toArray(_,e*3),y.multiplyScalar(u(l[0])+u(l[1])).toArray(v,e*3)}d.setAttribute(`roomColor`,new ie(_,3)),d.setAttribute(`lampColor`,new ie(v,3)),d.deleteAttribute(`color`),e.material=new nt({name:`ENV_Props`,glslVersion:te,side:c.side,toneMapped:!1,defines:h?{FIBRES:1}:{},uniforms:{uLamp:n,uTexture:{value:c.normalMap},uGrain:r,uSheen:{value:C?.32:(1-c.roughness)*.065}},vertexShader:`
        in vec3 roomColor, lampColor;
        uniform vec3 uLamp;
        uniform float uSheen;
        out vec3 vColor;
        #ifdef FIBRES
          out vec2 vTex;
        #endif
        void main() {
          vec4 v = modelViewMatrix * vec4(position, 1.);
          float f = 1. - min(1., abs(dot(normalMatrix * normal, normalize(v.xyz))));
          vColor = roomColor + lampColor * uLamp + vec3(uSheen * f * f * f);
          #ifdef FIBRES
            vTex = uv;
          #endif
          gl_Position = projectionMatrix * v;
        }
      `,fragmentShader:`
        in vec3 vColor;
        #ifdef FIBRES
          in vec2 vTex;
          uniform sampler2D uTexture;
          uniform float uGrain;
        #endif
        out vec4 result;
        void main() {
          vec3 c = vColor;
          #ifdef FIBRES
            if (uGrain > 0.) {
              vec2 slope = texture(uTexture, vTex).rg - vec2(.5);
              c *= 1. + uGrain * dot(slope, vec2(-.46, .34));
            }
          #endif
          result = vec4(c, 1.);
        }
      `}),e.receiveShadow=!1,e.castShadow=g,e.renderOrder=g?-1:2,c.dispose()}for(let t of e)t.traverse(d);function f(){let e=t.state;n.value.copy(t.key.color).multiplyScalar(e.on?e.power:0)}return f(),{update:f,quality(e){r.value=e===`low`?0:1}}}([E,D],y);p.add(E,D,g,y.group),n.add(p);let j=new WeakSet;p.traverse(e=>j.add(e));let{key:P}=y,I=function(e,t,n,r,i){let a=new Map,o=new WeakMap,s=new h,c=new h,l=new q,u={updates:0,hits:0,deferred:0,size:0},d=-1,f=0,p=!1,m,g=0;function _(e){if(!e.isMesh)return;let r=e.geometry,i=e.material;if(!a.has(e)&&!n.has(e)&&(r===t.geometry||r.attributes.position===t.geometry.attributes.position?(a.set(e,[e.castShadow,e.receiveShadow]),e.receiveShadow=!0):!e.castShadow&&i.isMeshStandardMaterial&&i.depthWrite&&!i.transparent&&(a.set(e,[!1,e.receiveShadow]),e.castShadow=!0)),!e.castShadow&&!e.receiveShadow)return;m++;let s=o.get(e);s||(s={matrix:new h},o.set(e,s));let c=(r.attributes.position?.version??r.attributes.position?.data?.version??0)+(e.instanceMatrix?.version||0)+(r.index?.version||0)+(i.displacementMap?.version||0),l=e.count??r.instanceCount;(function(e,t){if(!t?.length)return!1;let n=e.weights,r=!n||n.length!==t.length;for(let e=0;!r&&e<t.length;e++)r=Math.abs(n[e]-t[e])>1e-4;return r&&(n?.length!==t.length&&(e.weights=new Float32Array(t.length)),e.weights.set(t)),r}(s,e.morphTargetInfluences)||s.frame!==f-1||s.version!==c||s.geometry!==r||s.count!==l||s.drawCount!==r.drawRange.count||s.start!==r.drawRange.start||function(e,t){for(let n=0;n<15;++n)if(Math.abs(e.elements[n]-t.elements[n])>(n<12?2e-4:.025))return!0;return!1}(e.matrixWorld,s.matrix))&&(s.matrix.copy(e.matrixWorld),s.version=c,s.drawCount=r.drawRange.count,s.start=r.drawRange.start,s.count=l,s.geometry=r,p=!0),s.frame=f}return{update:function(t,n,h){m=0,f++,e.updateWorldMatrix(!0,!0);let v=r.shadow,y=v.needsUpdate;r.matrixWorld.equals(s)&&r.target.matrixWorld.equals(c)||(s.copy(r.matrixWorld),c.copy(r.target.matrixWorld),v.updateMatrices(r),y=!0),n===`high`&&function(e,t,n,r){let i=e.shadow,a=i.camera.view,o=i.mapSize.x,s=t.projectionMatrix.elements;t.updateWorldMatrix(!0,!1),r.set(0,0,-n).applyMatrix4(t.matrixWorld).applyMatrix4(i.camera.matrixWorldInverse);let c=-r.z,l=512/(c*Math.tan(e.angle*i.focus)),u=2*n*Math.hypot(1/s[0],1/s[5])*l,d=c>i.camera.near&&c<i.camera.far?1-k.smoothstep(n,120,200):0,f=1024;if(d){u<(o===384?270:245)?f=384:u<(o===640?510:485)&&(f=640);let e=512+r.x*l*d-f/2,t=512-r.y*l*d-f/2;if(f===o&&a?.enabled&&Math.abs(e-a.offsetX)<28&&Math.abs(t-a.offsetY)<28)return!1;i.camera.setViewOffset(1024,1024,32*Math.round(e/32),32*Math.round(t/32),f,f)}else{if(!a?.enabled)return!1;i.camera.clearViewOffset()}return i.mapSize.setScalar(f),!0}(r,i,h,l)&&(y=!0),e.traverseVisible(_);for(let[e,t]of a)o.get(e)?.frame!==f&&([e.castShadow,e.receiveShadow]=t,a.delete(e));if(m!==d&&(y=!0),d=m,u.size=v.mapSize.x,g=g>=us?us:g+t,!y){if(!p)return u.hits++,!1;if(n!==`ultra`&&t>0&&g<.03333233333333333)return u.deferred++,!1}return g=y||t<=0||t>=us?0:Math.max(0,g-us),p=!1,!0},stats:u,dispose:function(){for(let[e,t]of a)[e.castShadow,e.receiveShadow]=t;a.clear()}}}(n,a,j,P,r),V={ssao:!0,dof:!0,bloom:!0,aa:!0,shadows:!0},W=function(e,t,n,r,a){let c=new ne(1,1,{type:v,depthTexture:new i(1,1,s),samples:0,depthBuffer:!0,stencilBuffer:!1});c.texture.name=`ENV · linear HDR`;let l=(e={})=>new ne(1,1,{depthBuffer:!1,...e}),u=l({type:v,format:H}),d=l({type:v}),f=l({type:v});f.texture.name=`ENV · mapped`;let p=function(){let e=new Uint8Array(48**3*4),t=Array.from({length:48},(e,t)=>{let n=(t/47)**2;return t===47?128:n/(1-n)}),n=new q,r=0;for(let i of t)for(let a of t)for(let o of t)ss(n.set(o,a,i)),e[r++]=Math.round(255*n.x),e[r++]=Math.round(255*n.y),e[r++]=Math.round(255*n.z),e[r++]=255;let i=new he(e,48,48,48);return i.minFilter=i.magFilter=O,i.needsUpdate=!0,i}(),m,g,_,y=new _e;y.setAttribute(`position`,new o([-1,-1,0,3,-1,0,-1,3,0],3));let x=new z,S={},C={uHdr:c.texture,uDepth:c.depthTexture,uAo:u.texture,uDisk:d.texture,uCurve:p,uImage:null,uHistory:null,uExposure:1.18,uFar:n.far,uCurveSize:p.image.width,uPixel:new b,uSpin:new b,uClip:new b,uFov:new b,uOcclusion:!0,uBloom:!0,uDof:!0,uFxaa:!1,uPresent:!0,uSharp:0,uFocus:500,uNearGuard:0,uFarGuard:0,uWeight:0,uAperture:1,uMaxBlur:1};for(let[e,t]of Object.entries(C))S[e]={value:t};let w=[];function T(e,t,n={}){let r=new nt({name:`ENV_`+e,uniforms:S,vertexShader:`
  out vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,fragmentShader:t,glslVersion:te,defines:n,blending:0,depthTest:!1,depthWrite:!1,toneMapped:!1});return w.push(r),r}let E=T(`TAA`,`
  in vec2 vUv;
  uniform sampler2D uImage, uHistory;
  uniform vec2 uPixel;
  uniform float uWeight;
  out vec4 result;
  void main() {
    vec4 now = texture(uImage, vUv);
    vec4 before = texture(uHistory, vUv);
    vec4 a = texture(uImage, vUv + vec2(uPixel.x, 0.));
    vec4 b = texture(uImage, vUv - vec2(uPixel.x, 0.));
    vec4 c = texture(uImage, vUv + vec2(0., uPixel.y));
    vec4 d = texture(uImage, vUv - vec2(0., uPixel.y));
    vec4 lo = min(now, min(min(a,b), min(c,d)));
    vec4 hi = max(now, max(max(a,b), max(c,d)));
    vec3 clipped = clamp(before.rgb, lo.rgb - .002, hi.rgb + .002);
    float motion = smoothstep(.004, .016, abs(before.a - clamp(before.a, lo.a, hi.a)));
    float reject = smoothstep(.04, .22, abs(dot(before.rgb - clipped, vec3(.299, .587, .114))));
    result = vec4(mix(now.rgb, clipped, uWeight * (1. - max(motion, reject))), now.a);
  }
`),D=T(`Display`,ts),A={};for(let[e,t]of Object.entries(cs))A[e]=t.combined?{combined:T(`Effects_`+e,go),composite:T(`Output_`+e,es,{COMBINED:1})}:{horizon:t.ao&&T(`AO_`+e,`
  in vec2 vUv;
  uniform sampler2D uDepth;
  uniform vec2 uPixel, uClip;
  uniform float uFocus, uNearGuard, uFarGuard, uAperture, uMaxBlur, uFar;
  float eyeZ(vec2 uv) {
    return uClip.x / (uClip.y - textureLod(uDepth, uv, 0.).r);
  }
  float radius(float z) {
    // В макро оставляем резким весь ход наконечника от наведения до контакта.
    float delta = z - uFocus;
    return min(uMaxBlur, uAperture * max(0., max(delta - uFarGuard, -delta - uNearGuard)) / z);
  }
  float coverage(float z) {
    // Фон уже размыт по mip-уровню куба.
    return z > .98 * uFar ? 0. : smoothstep(1., 3.8, radius(z));
  }
  float hashScreen(float x, float y) {
    return fract(52.9829189 * fract(x * .06711056 + y * .00583715));
  }

  uniform vec2 uFov;
  vec3 viewPoint(vec2 uv, float z) {
    return vec3((2. * uv - 1.) * uFov, -1.) * z;
  }
  float elevation(vec3 p, vec3 n, vec2 uv, float z) {
    vec3 d = viewPoint(uv, z) - p;
    float d2 = dot(d,d);
    float h = dot(n,d) * inversesqrt(max(d2, 1.e-6));
    return max(0., h - .095) * max(0., 1. - d2 / 56.25);
  }
  float slope(vec3 p, vec3 n, vec2 uv, vec2 offset) {
    vec2 q = uv + round(offset) * uPixel;
    return elevation(p, n, q, eyeZ(q));
  }

  out vec4 result;
  float ray(vec3 p, vec3 n, vec2 uv, vec2 dir, float r) {
    float a = slope(p, n, uv, dir * (1. + .18 * r));
    #ifdef SHORT_RAY
      return a;
    #else
      return max(a, slope(p, n, uv, dir * (1. + .72 * r)));
    #endif
  }
  void main() {
    vec2 uv = (floor(vUv / uPixel) + .5) * uPixel;
    vec3 p = viewPoint(uv, eyeZ(uv));
    vec3 n = cross(dFdx(p), dFdy(p));
    if (-p.z > 1650.) { result = vec4(1., -p.z, 0., 1.); return; }
    n *= inversesqrt(max(dot(n, n), 1.e-14));
    float reach = min(7.5 / (-2. * p.z * uFov.y * uPixel.y), 32.);
    float j = hashScreen(gl_FragCoord.x, gl_FragCoord.y);
    vec2 a = normalize(vec2(1. - j, j));
    vec2 b = vec2(-a.y, a.x);
    float sum = ray(p,n,uv,a,reach) + ray(p,n,uv,-a,reach)
              + ray(p,n,uv,b,reach) + ray(p,n,uv,-b,reach);
    #ifdef EXTRA_RAYS
      vec2 c = (a + b) * .70710678;
      vec2 d = (a - b) * .70710678;
      sum += ray(p,n,uv,c,reach) + ray(p,n,uv,-c,reach)
           + ray(p,n,uv,d,reach) + ray(p,n,uv,-d,reach);
      sum *= .5;
    #endif
    result = vec4(1. - .2075 * sum, -p.z, 0., 1.);
  }
`,e===`medium`?{SHORT_RAY:1}:t.history?{EXTRA_RAYS:1}:{}),optical:t.lens&&T(`Lens_`+e,`
  in vec2 vUv;
  uniform sampler2D uDepth;
  uniform vec2 uPixel, uClip;
  uniform float uFocus, uNearGuard, uFarGuard, uAperture, uMaxBlur, uFar;
  float eyeZ(vec2 uv) {
    return uClip.x / (uClip.y - textureLod(uDepth, uv, 0.).r);
  }
  float radius(float z) {
    // В макро оставляем резким весь ход наконечника от наведения до контакта.
    float delta = z - uFocus;
    return min(uMaxBlur, uAperture * max(0., max(delta - uFarGuard, -delta - uNearGuard)) / z);
  }
  float coverage(float z) {
    // Фон уже размыт по mip-уровню куба.
    return z > .98 * uFar ? 0. : smoothstep(1., 3.8, radius(z));
  }
  float hashScreen(float x, float y) {
    return fract(52.9829189 * fract(x * .06711056 + y * .00583715));
  }

  uniform sampler2D uHdr;
  uniform bool uDof, uBloom;
  out vec4 result;
  vec3 bright(vec3 c) {
    float m = max(c.r, max(c.g, c.b));
    return min(c, vec3(10.)) * smoothstep(.88, 2.15, m);
  }

  uniform vec2 uSpin;
  void main() {
    float z = eyeZ(vUv);
    float mixBlur = uDof ? coverage(z) : 0.;
    if (mixBlur == 0. && !uBloom) { result = vec4(0., 0., 0., z); return; }
    vec3 c = textureLod(uHdr, vUv, 0.).rgb;
    vec3 sum = c;
    vec3 glow = uBloom ? bright(c) : vec3(0.);
    float weight = 1.;
    float spread = mixBlur > 0. ? radius(z) : .48 * uMaxBlur;
    vec2 axis = uSpin;
    for (int i = 0; i < TAPS; ++i) {
      vec2 uv = vUv + uPixel * axis * (spread * sqrt((float(i) + .5) / float(TAPS)));
      vec3 tap = textureLod(uHdr, uv, 0.).rgb;
      if (mixBlur > 0.) {
        float w = 1. - smoothstep(.018, .105, abs(eyeZ(uv) / z - 1.));
        sum += tap * w;
        weight += w;
      }
      if (uBloom) glow += bright(tap);
      axis = -.73736888 * axis + .67549029 * vec2(-axis.y, axis.x);
    }
    result = vec4(sum * (mixBlur / weight) + glow * (.052 / float(TAPS + 1)), z);
  }
`,{TAPS:t.taps}),composite:T(`Output_`+e,es,t.ao?t.history?{TEMPORAL:1}:{}:{SIMPLE:1})};let j=new de(y,D);j.frustumCulled=!1;let M=new b,N=new h,P=new h,F,I,L=0,R=!1,B=-1,V=1,U=new b(1,1),W=e=>Math.max(1,Math.round(e*V));function G(){R=!1,L=0}function ee(e,t){U.set(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(t)));let n=W(U.x),r=W(U.y);if(f.setSize(n,r),c.setSize(n,r),m)for(let e of[m,g,_])e.setSize(n,r);F.ao&&!F.combined?u.setSize(Math.ceil(n/F.ao),Math.ceil(r/F.ao)):u.setSize(1,1),F.lens?d.setSize(Math.ceil(n/F.lens),Math.ceil(r/F.lens)):d.setSize(1,1),S.uPixel.value.set(1/n,1/r),G()}function K(t,n){e.setRenderTarget(n),j.material=t,e.render(j,x)}return{render:function(){e.getDrawingBufferSize(M),(U.x!==Math.floor(M.x)||U.y!==Math.floor(M.y))&&ee(M.x,M.y);let{width:i,height:o}=c,s=S.uOcclusion.value=!!F.ao&&r.ssao,l=S.uDof.value=!!F.lens&&r.dof,p=S.uBloom.value=!!F.lens&&r.bloom,h=n.projectionMatrix;if(F.history){let e=+s+2*l+4*p+8*r.aa;n.updateWorldMatrix(!0,!1),function(e,t){for(let n=0;n<16;n++)if(Math.abs(e.elements[n]-t.elements[n])>1e-8)return!1;return!0}(P,n.matrixWorld)&&N.equals(h)&&e===B||G(),P.copy(n.matrixWorld),N.copy(h),B=e}let v=!!F.history&&r.aa&&R,y=h.elements;S.uFar.value=n.far,S.uClip.value.set(n.near*n.far/(n.far-n.near),n.far/(n.far-n.near)),S.uFov.value.set(1/y[0],1/y[5]),S.uExposure.value=1.18*e.toneMappingExposure;let b=S.uFocus.value;S.uNearGuard.value=Math.max(11,b*.65),S.uFarGuard.value=k.clamp(b*.2,8,110);let x=k.clamp(b*.03,1.1,17)*k.smoothstep(b,110,300),C=S.uAperture.value=.25*o*y[5]*x/b,w=S.uMaxBlur.value=F.blur*o/720,T=Math.min(w,C*Math.abs(1-b/n.far));a.setBlur(l?Math.max(0,Math.log2(Math.max(1,T*1024/(o*y[5])))):0);let O=v?L%F.history+1:0;S.uSpin.value.set(Math.cos(O*2.399963),Math.sin(O*2.399963));let A=!v&&V>.999;S.uPresent.value=A,S.uSharp.value=A?0:.2+.55*(1-V),S.uFxaa.value=r.aa&&!v;let j=e.getRenderTarget(),z=e.autoClear;try{if(v&&(y[8]+=2*ls(O,2)/i,y[9]+=2*ls(O,3)/o,n.projectionMatrixInverse.copy(h).invert()),e.autoClear=!0,e.setRenderTarget(c),e.render(t,n),e.autoClear=!1,F.combined?(s||l||p)&&K(I.combined,d):(s&&K(I.horizon,u),(l||p)&&K(I.optical,d)),K(I.composite,v?m:A?null:f),!v&&!A&&(S.uImage.value=f.texture,K(D,null)),v){S.uImage.value=m.texture,S.uHistory.value=L?g.texture:m.texture,S.uWeight.value=Math.min(L/(L+1),1-1/F.history),K(E,_);let e=g;g=_,_=e,S.uImage.value=g.texture,L++,K(D,null)}R=!0}finally{v&&(h.copy(N),n.projectionMatrixInverse.copy(h).invert()),e.autoClear=z,j!==null&&e.setRenderTarget(j)}},resize:ee,setScale:function(e){e=k.clamp(e,.25,1),Math.abs(e-V)<1e-4||(V=e,ee(U.x,U.y))},setFocus:function(e){if(!Number.isFinite(e))return;let t=k.clamp(e,n.near,n.far);Math.abs(t-S.uFocus.value)>.01&&G(),S.uFocus.value=t},setQuality:function(t){if(F=cs[t],I=A[t],F.history&&!m)m=l(),g=l(),_=l();else if(!F.history&&m){for(let e of[m,g,_])e.dispose();m=g=_=null,S.uImage.value=S.uHistory.value=null}e.getDrawingBufferSize(M),ee(M.x,M.y)},invalidate:G,dispose:function(){for(let e of[c,u,d,f,m,g,_])e?.dispose();p.dispose(),y.dispose();for(let e of w)e.dispose()},get height(){return c.height},get focus(){return S.uFocus.value}}}(e,t,r,V,C),G,re,ae=!1;function se(){P.shadow.needsUpdate=!0,W.invalidate()}function le(t){let n={low:0,medium:512,high:1024,ultra:1536}[t];if(n===void 0)throw RangeError(`ENV quality: `+t);G=t,e.shadowMap.type=3,e.shadowMap.autoUpdate=!1,P.shadow.camera.view?.enabled&&P.shadow.camera.clearViewOffset(),P.shadow.mapSize.setScalar(Math.max(1,n)),P.shadow.focus=(t===`ultra`?.24:.185)/P.angle,P.shadow.blurSamples=t===`ultra`?9:t===`high`?5:3,P.shadow.radius=t===`ultra`?4.6:t===`high`?3.1:1.6,P.shadow.bias=-42e-5,P.shadow.normalBias=t===`medium`?.46:.32,P.shadow.autoUpdate=!1,re=void 0,A.quality(t),W.setQuality(t),se()}le(c);let ue={room:C.roomBox,lamp:g,chair:E,garments:D};return{object3d:p,render:function(t=0){if(ae)return;let n=G!==`low`&&V.shadows&&P.intensity>0;re!==n&&(re=n,e.shadowMap.enabled=P.castShadow=n,n||(I.stats.size=0),se());let r=n&&I.update(t,G,W.focus);r&&(se(),e.shadowMap.needsUpdate=!0),W.render(),r&&!P.shadow.needsUpdate&&I.stats.updates++},resize:function(t,n){let r=e.getPixelRatio();W.resize(t*r,n*r)},setScale:W.setScale,get renderHeight(){return W.height},setFocus:W.setFocus,setLamp:function(e){let{on:t,power:n,kelvin:r}=y.state;y.setLamp(e),A.update(),(t!==y.state.on||n!==y.state.power||r!==y.state.kelvin)&&W.invalidate()},setQuality:le,dispose:function(){ae||(ae=!0,W.dispose(),I.dispose(),P.shadow.dispose(),ds(p),C.dispose(),t.background=T.background,t.environment=T.environment,t.environmentIntensity=T.environmentIntensity,Object.assign(e.shadowMap,T.shadow))},passes:V,layers:ue,invalidateShadows:se,shadowStats:I.stats}}var ps=new q(0,1,0),ms=new q(1,0,0);function hs(e,t){return t<=6&&e>0?.066+.934*(e-1)/(t-1):(e/t)**1.28}function gs(e){let t=e.map(e=>new q(...e)),n=[0];for(let e=1;e<t.length;e++)n.push(n[e-1]+t[e-1].distanceTo(t[e]));return e=>{let r=e*n.at(-1),i=1;for(;i<n.length-1&&n[i]<r;)i++;return t[i-1].clone().lerp(t[i],(r-n[i-1])/(n[i]-n[i-1]||1))}}function _s(e,t){let n=e.clone().projectOnPlane(t);return n.lengthSq()<1e-5&&n.copy(ms).projectOnPlane(t),n.normalize()}function ec(e,t,n,r){let i=e(t);if(!i)throw Error(`Hair guide outside the skin sheet`);return e(i.p.clone().addScaledVector(_s(n,i.n),r))||i}function tc(e,t,n){return e(Math.min(1,t+n)).sub(e(Math.max(0,t-n))).normalize()}function nc(e,t,n,r,i,a,o,s,c,l,u,d){let f=i.p.clone(),p=new q,m=f.clone(),h=0;for(let g=1;g<=n;g++){let _=hs(g,n),v=(_+h)*.5,y=c+l*v*v,b=u+d*X(.06,1,v);p.copy(a).multiplyScalar(Math.sin(y)*Math.cos(b)).addScaledVector(o,Math.sin(b)),p.y=-Math.cos(y)*Math.cos(b),g===1&&p.addScaledVector(i.n,Math.max(0,.46-p.dot(i.n))).normalize(),m.copy(f),f.addScaledVector(p,(_-h)*s);let x=n<=6&&g>1&&g<=3?3:1;for(let e=1;e<=x;e++){let t=e/x;p.lerpVectors(m,f,t);let n=r(p);if(!n)continue;let i=p.sub(n.p).dot(n.n);i<.085&&f.addScaledVector(n.n,(.085-i)/t)}p.subVectors(f,i.p).toArray(e,t+3*(g-1)),h=_}}function rc({kind:e,head:t,project:n,writeRoot:r,seed:i,count:a,lower:o,segments:s,sex:c}){let l=new ca(i),u=18+3*s,d=e===`hairline`?a:2*(a+o),f=new Float32Array(u*d),p=0,m=c===`male`;function h(e,t,i,a,o,c,d){r(f,p,e.p,e.n,e.tex.x,e.tex.y,t,l.next(),l.next(),d),function(e,t,n,r,i,a,o,s,c){let l=o.clone(),u=i.p.clone(),d=i,f=0,p=0;for(let o=1;o<=n;o++){let m=hs(o,n),h=(m-p)*a,g=c(m);l.projectOnPlane(d.n).normalize().applyAxisAngle(d.n,s*(m-p));let _=J(g-f,-.94*h,.94*h),v=Math.sqrt(h*h-_*_),y=d.p.clone().addScaledVector(l,v),b=r(y);(!b||b.p.dot(l)-d.p.dot(l)<.55*v)&&(b={p:y,n:d.n});let x=b.p.clone().addScaledVector(b.n,f+_),S=h-u.distanceTo(x);if(Math.abs(S)>.015){let e=J(S*h/v,-.35*v,.35*v);b.p.addScaledVector(l,e),x.addScaledVector(l,e)}u.copy(x),x.sub(i.p).toArray(e,t+3*(o-1)),d=b,f+=_,p=m}}(f,p+18,s,n,e,i,a,o,c),p+=u}function g(e,r){let i=gs(t.curves[`brow_`+e]),o=l.range(0,2*Math.PI);for(let e=0;e<a;e++){let t=(e+l.next())/a,s=.012+.978*(.6*(1-(1-t)**.68)+.4*Math.acos(1-2*t)/Math.PI),c=X(.025,.34,s),u=X(.48,.96,s),d=l.chance(.052),f=J(l.normal(0,.49),-1.24,1.24)*(d?1.45:1),p=X(.45,1.27,Math.abs(f)),g=Math.sin(25*s+o)+.52*Math.sin(51*s-o),_=(6.35+2.75*X(0,.19,s)-1.15*c-5.85*u+.51*g)*(m?1.19:1),v=-2.15*(1-c)+.35*g+.75*u,y=ec(n,i(s),ps,v+f*_*.5),b=l.chance(.23+.49*p+.14*u),x=(b?l.range(.016,.029):l.range(.032,.047))*(m?1.09:1),S=(b?l.range(3.3,6.2):l.range(6.3,9.7))*(.71+.29*c-.27*u)*(d?1.19:1),C=Math.asin(tc(i,s,.067).y),w=Y(76*et,C+.17-.095*u,c)-f*(.55-.3*u)+l.normal(0,d?.42:.126)+.07*g,T=_s(ps,y.n),E=new q().crossVectors(T,y.n).multiplyScalar(r).multiplyScalar(Math.cos(w)).addScaledVector(T,Math.sin(w)),D=-r*(l.normal(.28,.16)+.64*(1-c)-.18*u-.21*f),O=b?8:l.range(5.6,7.3),k=l.range(.62,.85)*(d?1.32:1),A=l.range(.34,.72);h(y,x,S,E,D,e=>S*k/O*(1-Math.exp(-O*e)-A*X(.28,1,e)),(b?.68:1)*(1-.42*p)*(.57+.43*X(0,.13,s))*(1-.48*X(.81,1,s)))}}function _(e,i,a,o){let c=gs(t.curves[`lidMargin_`+e]),d=a?o>=90?3:2:1,m=l.range(0,2*Math.PI);for(let e=0;e<o;e++){let t=(e+l.range(.035,.965))/o,h=.065+.913*(.62*t+.38*Math.acos(1-2*t)/Math.PI)+.0038*Math.sin(88*t+m)+.0019*Math.sin(148*t-m),g=e%d,_=(a?.39+g*.225:-.64)+l.range(-.093,.093),v=tc(c,h,.038);v.y=0,v.normalize();let y=new q(-i*v.z,0,i*v.x),b=n(c(h).addScaledVector(ps,_).addScaledVector(y,a?.57+.23*g:.54))||n(c(h)),x=Math.sin(Math.PI*h**1.32),S=Math.sin(103*h+m)+.46*Math.sin(172*h+2*m),C=a?J(3.6+4.2*x+.3*S+l.normal(0,.6),3.2,8.4):J(1.8+1.7*x+l.normal(0,.4),1.5,4.2),w=(a?l.range(.034,.051):l.range(.017,.03))*(.79+.21*x),T=Y(a?-.29:-.17,.52,h**1.26)+.094*S+l.normal(0,a?.099:.132),E=l.normal(a?.05:0,.11)+.26*(h-.28),D=a?l.range(1.38,1.68)+.06*g:l.range(1.12,1.38),O=a?l.range(.78,1.18)+.07*S:l.range(.35,.75),k=(a?.9:.61)*(.57+.43*X(.055,.26,h))*(1-.33*X(.86,1,h))*(.93+.07*Math.sin(e*3.91+m));r(f,p,b.p,b.n,b.tex.x,b.tex.y,w,l.next(),l.next(),k),nc(f,p+18,s,n,b,v,y,C,T,E,D,O),p+=u}}if(e===`hairline`){let e=gs(t.curves.hairline),r=new q(...t.landmarks.vertex),i=l.range(0,Math.PI*2);for(let t=0;t<a;t++){let o=(t+l.next())/a,s=o+.061*Math.sin(2*Math.PI*(o-.5)),c=X(.24,.47,Math.abs(s-.5)),u=e(s),d=tc(e,s,.012),f=new q().crossVectors(n(u).n,d).normalize();f.dot(r.clone().sub(u))<0&&f.negate();let p=Math.sin(89*s+i)+.54*Math.sin(263*s-i),m=.35+(4.8+5.1*c)*l.next()**1.75+.54*p,g=ec(n,u,f,-Math.max(.04,m)),_=l.chance(.18+.17*c),v=(s<.5?1:-1)*(.22+.8*c)+.36*p,y=_s(f,g.n).applyAxisAngle(g.n,v+l.normal(0,_?.79:.25)),b=_?l.range(1.6,4.9):l.range(5.75,10.65),x=l.range(.085,_?.32:.175),S=(_?.57:.87)*(1-.5*X(2,8,m));h(g,_?l.range(.014,.024):l.range(.024,.041),b,y,l.normal(.3*p,.43),e=>b*x*(1-Math.exp(-4*e))*(1-.3*e),S)}}else for(let[t,n]of[[`l`,1],[`r`,-1]])e===`brows`?g(t,n):(_(t,n,!0,a),_(t,n,!1,o));return f}function ic(e,t,n){let r=e[t+3]-e[t],i=e[t+4]-e[t+1],a=e[t+5]-e[t+2],o=e[t+n]-e[t],s=e[t+n+1]-e[t+1],c=e[t+n+2]-e[t+2],l=i*c-a*s,u=a*o-r*c,d=r*s-i*o;return Math.sqrt(l*l+u*u+d*d)}function ac({head:e,maps:t,atlas:n,kind:r,limit:i,seed:a,emit:o}){if(!i)return;let s=r===`stubble`,c=e.landmarks,{P:l,N:u,mask:d,size:f}=n,p=e.face?.static0?.length===4*d.length?e.face:null,m=p?.static0??t.static0.image.data,h=p?.static2??t.static2.image.data,g=sa(a),_=sa(a^(s?0x4bc8139a:937578902)),v=function(e){let t=[`_r`,`_l`].map(t=>{let[n,r]=e[`gonion`+t],[i,a]=e[`zygion`+t],[o,s]=e[`cheilion`+t],c=Math.abs(o),l=e[`tragion`+t][2];return(t,o,u)=>{if(o>a)return 0;let d=Math.abs(t),f=J((d-Math.abs(n))/Math.max(1,Math.abs(i)-Math.abs(n))),p=X(0,8,Y(r,a,f)-o)*X(l-9,l+6,u),m=X(0,8,Y(Y(e.labiale_inferius[1]-1,s,X(c-9,c+3,d)),r+5,X(c+2,Math.abs(n)+5,d))-o),h=X(1,4,e.subnasale[1]-o)*X(-1,3,o-e.labiale_superius[1])*(1-X(c-3,c+4,d)),g=1-.45*X(2,22,e.menton[1]-o);return Math.max(p,m,h)*g}});return(e,n,r)=>t[+(e>0)](e,n,r)}(c),y=c.frontotemporale_l,b=new Uint32Array(d.length),x=s&&new Uint8Array(d.length),S=0;for(let e=0;e<d.length-f;e++){if(!d[e]||!d[e+1]||!d[e+f]||(e+1)%f===0||h[4*e]>3||h[4*e+1]>13)continue;let t=g(),n=e*3,r=l[n],i=l[n+1],a=l[n+2];if(s){let o=.9*ic(l,n,f*3);if(t>=o||t>=o*v(r,i,a)||x[e-1]||x[e-f])continue;x[e]=1}else{let a=m[4*e+2]/255;if(!a)continue;let o=J(Math.abs(r/y[0])),s=Y(c.trichion[1],y[1],o*o);if(i>=s)continue;let u=ic(l,n,f*3),d=X(.78,1,o)*X(c.endocanthion_l[1]-8,y[1],i);if(t<.9*u||1-t>(6.5+5*d)*a*u*X(0,5,s-i))continue}b[S++]=e}for(let e=0;e<Math.min(S,i);e++){let t=e+Math.floor((S-e)*_()),n=b[t],r=n*3;b[t]=b[e];let i=l[r],a=l[r+1],d=u[r],f=u[r+1],p=u[r+2],m=Math.sqrt(d*d+p*p),h=m>0?p/m:1,g=m>0?-d/m:0,v=Math.abs(i)>c.alare_l[0]&&a<c.endocanthion_l[1]&&a>c.labiale_inferius[1]-6,x=X(y[0]-8,y[0]+9,Math.abs(i))*X(c.endocanthion_l[1]-15,c.glabella[1],a),C=(s?Y(-.16,.72,X(c.stomion[1],c.labiale_superius[1],a)*(1-X(23,36,Math.abs(i)))):Y(.32,.68,X(-5,5,a-c.glabella[1]))-.8*x)*Math.tanh(i/9)+.17*Math.sin(i*.12+a*.17)+(_()+_()-1)*.85,w=s?.47+.68*_():.21+.47*_(),T=Math.sin(C)*Math.cos(w),E=Math.cos(C)*Math.cos(w),D=Math.sin(w),O=T*h-E*g*f+D*d,k=-E*m+D*f,A=T*g+E*h*f+D*p,j=s?.28+1.16*_()**1.32:(v?.42+.62*_():.3+.8*_()**1.7)+.45*x,M=s?.017+.015*_():.0034+.0042*_()+.0015*x,N=s?.035+.1*_():w*(.4+.48*_()),P=_(),F=P<(s?.23:.095+.12*x)?2:+(P<(s?.51:.3));o(n,O,k,A,j,M,N,_(),_(),F)}}var oc=`
  varying vec3 vTangent;
  varying vec3 vNormalSkin;
  varying vec3 vPosition;
  varying vec3 vPigment;
  varying vec3 vCoverage;
`,sc=`
  #include <common>
  #include <envmap_common_pars_fragment>
  #include <envmap_physical_pars_fragment>
  #include <lights_pars_begin>
  ${oc}

  // Two shifted Kajiya–Kay lobes. Approximate sin(theta)^m by a Gaussian
  // near its peak. The broader internal reflection picks up the hair colour.
  vec3 illuminate(vec3 L, vec3 energy, vec3 V, vec3 T, vec3 N) {
    vec3 H = L + V;
    H *= inversesqrt(max(dot(H, H), 1e-5));
    float th = dot(T, H);
    float nh = dot(N, H);
    float r = th - 0.09 * nh;
    float trt = th + 0.18 * nh;
    vec2 lobes = exp2(-vec2(83.0, 24.0) * vec2(r * r, trt * trt));
    float nl = dot(N, L);
    float wrap = saturate(0.53 + nl * 0.52);
    float transverse = sqrt(max(0.0, 1.0 - pow2(dot(T, L))));
    vec3 glints = vec3(0.047) * lobes.x + (0.008 + 0.14 * vPigment) * lobes.y;
    vec3 scatter = vPigment * (RECIPROCAL_PI * transverse);
    vec3 light = (scatter + glints) * wrap;
    #ifdef VELLUS
      float grazing = pow2(1.0 - abs(dot(N, V)));
      float forward = pow2(saturate(-dot(L, V)));
      light += vec3(1.0, 0.89, 0.73) * (0.49 * forward + 0.31 * grazing) * transverse;
    #endif
    return light * energy;
  }

  void main() {
    #ifdef CONTACT
      if (vCoverage.z <= 0.0) {
        float falloff = max(0.0, 1.0 - dot(vCoverage.xy, vCoverage.xy));
        gl_FragColor = vec4(vec3(0.018, 0.008, 0.005), -vCoverage.z * falloff * falloff);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        return;
      }
    #endif
    float coverage = saturate(vCoverage.y - abs(vCoverage.x)) * vCoverage.z;
    if (coverage < 0.002) discard;
    #ifndef FIELD
      // Soften the change in apparent density when the centre of a dark
      // filament moves from one pixel to two in the linear HDR buffer.
      coverage += 0.58 * coverage * (1.0 - coverage);
    #endif
    vec3 V = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(-vPosition);
    vec3 T = normalize(vTangent);
    vec3 N = normalize(vNormalSkin);
    vec3 ambient = ambientLightColor;
    #if NUM_HEMI_LIGHTS > 0
      for (int i = 0; i < NUM_HEMI_LIGHTS; i++) {
        ambient += getHemisphereLightIrradiance(hemisphereLights[i], N);
      }
    #endif
    #ifdef USE_ENVMAP
      ambient += getIBLIrradiance(N);
    #endif
    vec3 color = ambient * (RECIPROCAL_PI * vPigment);
    #if defined(USE_ENVMAP) && !defined(FIELD)
      color += 0.032 * getIBLRadiance(V, N, 0.48);
    #endif
    #if NUM_DIR_LIGHTS > 0
      for (int i = 0; i < NUM_DIR_LIGHTS; i++) {
        color += illuminate(directionalLights[i].direction, directionalLights[i].color, V, T, N);
      }
    #endif
    IncidentLight light;
    #if NUM_POINT_LIGHTS > 0
      for (int i = 0; i < NUM_POINT_LIGHTS; i++) {
        getPointLightInfo(pointLights[i], vPosition, light);
        color += illuminate(light.direction, light.color, V, T, N);
      }
    #endif
    #if NUM_SPOT_LIGHTS > 0
      for (int i = 0; i < NUM_SPOT_LIGHTS; i++) {
        getSpotLightInfo(spotLights[i], vPosition, light);
        color += illuminate(light.direction, light.color, V, T, N);
      }
    #endif
    #if NUM_RECT_AREA_LIGHTS > 0
      for (int i = 0; i < NUM_RECT_AREA_LIGHTS; i++) {
        RectAreaLight lamp = rectAreaLights[i];
        vec3 D = lamp.position - vPosition;
        float d2 = max(dot(D, D), 0.01);
        vec3 L = D * inversesqrt(d2);
        float area = 4.0 * max(dot(cross(lamp.halfWidth, lamp.halfHeight), L), 0.0);
        color += illuminate(L, lamp.color * (area / (d2 + area * RECIPROCAL_PI)), V, T, N);
      }
    #endif
    gl_FragColor = vec4(color, coverage);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function cc(e,t,n,r,i){let a=new p,s=[],c=[],l=n>=8?2:1;for(let e=0;e<=n*l;e++){let t=e/l,i=r?t/n:hs(t,n);s.push(-1,i,t,1,i,t);let a=2*e;e&&c.push(a-2,a-1,a,a,a-1,a+1)}let u=e===`stubble`&&n>1||n>=6;if(u){let e=s.length/3;s.push(-1,-1,-1,1,-1,-1,-1,1,-1,1,1,-1),c.unshift(e,e+1,e+2,e+2,e+1,e+3)}a.setAttribute(`position`,new o(s,3)),a.setIndex(c);let f=r?22:18+n*3,m=new g(t,f);r&&m.setUsage(T);let h=(e,t,n)=>a.setAttribute(e,new lt(m,t,n));if(h(`iRoot`,4,0),h(`iNormal`,4,4),h(`iParam`,4,8),h(`iDu`,3,12),h(`iDv`,3,15),r)h(`iDirection`,4,18);else for(let e=18;e<f;e+=4)h(`iP`+(e-18)/4,Math.min(4,f-e),e);a.instanceCount=r?0:m.count;let _=new de(a,function(e,t,n,r,i){let a=new d({transparent:!0,side:2,depthWrite:!1,forceSinglePass:!0});a.name=`Hair_`+e,a.defines[e.toUpperCase()]=1,n&&(a.defines.FIELD=1),t>=8&&(a.defines.SMOOTH_CURVE=1),r&&(a.defines.CONTACT=1);let o=new sr;return a.onBeforeRender=e=>{i.uPixels.value=e.getCurrentViewport(o).w},a.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=function(e,t){let n=Array.from({length:Math.ceil(e*3/4)},(e,t)=>`attribute vec4 iP`+t+`;`),r=t?`attribute vec4 iDirection;`:n.join(`
`),i=e=>`iP`+Math.floor(e/4)+`.`+`xyzw`[e%4],a=Array.from({length:e},(e,t)=>{let n=t*3;return`vec3(`+[i(n),i(n+1),i(n+2)].join(`, `)+`)`});return`
    #include <common>
    uniform sampler2D uHeight;
    uniform vec3 uHairColor;
    uniform float uGrey;
    uniform float uStubble;
    uniform float uPixels;
    uniform float uRange;
    attribute vec4 iRoot;     // xyz, radius (mm)
    attribute vec4 iNormal;   // normal, pigment variation
    attribute vec4 iParam;    // root UV, greying threshold, opacity or tier + bend
    attribute vec3 iDu;
    attribute vec3 iDv;
    ${r}
    ${oc}

    // Minimal rotation carrying the reference normal to the displaced normal.
    vec3 tilt(vec3 x, vec3 axis, float inv) {
      return x + cross(axis, x + cross(axis, x) * inv);
    }

    void main() {
      float t = position.y;
      vec3 n = iNormal.xyz;
      vec2 st = iParam.xy;
      vec2 stepUV = 1.0 / vec2(textureSize(uHeight, 0));
      float h = textureLod(uHeight, st, 0.0).r;
      float hu = textureLod(uHeight, st + vec2(stepUV.x, 0.0), 0.0).r
               - textureLod(uHeight, st - vec2(stepUV.x, 0.0), 0.0).r;
      float hv = textureLod(uHeight, st + vec2(0.0, stepUV.y), 0.0).r
               - textureLod(uHeight, st - vec2(0.0, stepUV.y), 0.0).r;
      vec3 bent = normalize(n - hu * iDu - hv * iDv);
      vec3 spin = cross(n, bent);
      float inv = 1.0 / (1.0 + dot(n, bent));
      vec3 root = iRoot.xyz + n * h;
      float fade = 1.0;
      #ifdef FIELD
        float distanceToRoot = length((modelViewMatrix * vec4(root, 1.0)).xyz);
        float range = uRange * (0.5 + 0.25 * floor(iParam.w));
        fade = 1.0 - smoothstep(range * 0.69, range, distanceToRoot);
      #endif
      #ifdef CONTACT
        if (position.z < 0.0) {
          #ifdef STUBBLE
            vec3 axis = iDirection.xyz;
            vec3 patchSize = vec3(0.136, 0.164, 0.035);
            float strength = 0.19 * smoothstep(0.0, 0.32, uStubble);
          #else
            vec3 axis = iP0.xyz;
            #ifdef LASHES
              vec3 patchSize = vec3(0.54, 0.67, 0.13);
              float strength = 0.18 * iParam.w;
            #elif defined(BROWS)
              vec3 patchSize = vec3(0.58, 1.06, 0.43);
              float strength = 0.115 * iParam.w;
            #else
              vec3 patchSize = vec3(0.32, 0.64, 0.25);
              float strength = 0.095 * iParam.w;
            #endif
          #endif
          vec3 across = normalize(cross(n, axis));
          vec3 along = cross(across, n);
          vec3 patchOffset = across * position.x * patchSize.x + along * (patchSize.z + position.y * patchSize.y);
          vec3 contact = root + tilt(patchOffset, spin, inv) + bent * 0.038;
          vec3 viewP = (modelViewMatrix * vec4(contact, 1.0)).xyz;
          float facing = dot(normalMatrix * bent, normalize(-viewP));
          vCoverage = vec3(position.xy, -strength * fade * smoothstep(0.10, 0.48, facing));
          vPosition = viewP;
          vNormalSkin = vec3(0.0);
          vTangent = vec3(0.0);
          vPigment = vec3(0.0);
          gl_Position = projectionMatrix * vec4(viewP, 1.0);
          return;
        }
      #endif
      ${t?`
    vec3 axis = iDirection.xyz;
    vec3 down = (axis * dot(axis, n) - n) * fract(iParam.w);
    float len = iDirection.w;
    #ifdef STUBBLE
      len *= uStubble;
    #endif
    vec3 offset = normalize(axis + 0.5 * t * down) * (len * t);
    vec3 strand = axis + t * down;
  `:`
    vec3 path[${e+1}] = vec3[${e+1}](vec3(0.0), ${a.join(`, `)});
    int j = max(0, int(position.z));
    vec3 offset = path[j];
    vec3 strand = path[min(j + 1, ${e})] - path[max(0, j - 1)];
    #ifdef SMOOTH_CURVE
      // Cubic Hermite half steps round out the tight arc at the root.
      if (fract(position.z) > 0.0) {
        vec3 next = path[j + 1];
        vec3 m0 = j == 0 ? next : 0.5 * strand;
        vec3 m1 = j + 1 == ${e} ? next - offset : 0.5 * (path[min(j + 2, ${e})] - offset);
        strand = 1.5 * (next - offset) - 0.25 * (m0 + m1);
        offset = 0.5 * (offset + next) + 0.125 * (m0 - m1);
      }
    #endif
  `}
      vec3 center = root + tilt(offset, spin, inv);
      vec3 P = (modelViewMatrix * vec4(center, 1.0)).xyz;
      vec3 T = normalize(mat3(modelViewMatrix) * tilt(strand, spin, inv));
      vec3 V = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(-P);
      vec3 side = cross(T, V);
      if (dot(side, side) < 1e-8) side = cross(vec3(0.0, 1.0, 0.0), V);
      side = normalize(side);
      vNormalSkin = normalMatrix * bent;
      vPosition = P;
      vTangent = T;

      // The rasterized support includes the one-pixel footprint of the filter.
      // The integral of the coverage across the strip is its true diameter.
      float pxPerMm = 0.5 * uPixels * projectionMatrix[1][1] / (isOrthographic ? 1.0 : max(-P.z, 0.001));
      float taper = 1.0 - 0.94 * t * t;
      float alpha = 1.0 - 0.43 * t * t * t;
      #ifdef STUBBLE
        taper = 1.0 - 0.28 * t;
        alpha = (0.64 + 0.17 * iNormal.w) * (1.0 - 0.26 * t);
      #elif defined(VELLUS)
        alpha *= 0.39 + 0.16 * iNormal.w;
      #else
        alpha *= iParam.w;
        #ifdef LASHES
          taper = 1.0 - 0.96 * t * t * t;
        #endif
      #endif
      float diameter = 2.0 * iRoot.w * pxPerMm * taper * fade;
      float halfSupport = 0.5 * (max(1.0, diameter) + 1.0);
      float edge = position.x * halfSupport;
      vCoverage = vec3(edge, halfSupport, min(1.0, diameter) * alpha * fade);
      gl_Position = projectionMatrix * vec4(P + side * (edge / pxPerMm), 1.0);

      float dye = iNormal.w;
      float grey = uGrey;
      #ifdef LASHES
        grey = pow2(pow2(grey));
      #endif
      vec3 pigment = mix(uHairColor, vec3(0.59, 0.565, 0.528), 1.0 - step(grey, iParam.z));
      pigment *= mix(vec3(0.68, 0.655, 0.59), vec3(1.36, 1.43, 1.52), dye);
      #ifdef LASHES
        pigment *= 0.56;
      #endif
      #ifdef STUBBLE
        pigment = pigment * 0.75 + vec3(0.019, 0.011, 0.008);
      #endif
      #ifdef VELLUS
        pigment = mix(pigment, vec3(0.69, 0.555, 0.415), 0.88);
      #endif
      vPigment = pigment * mix(vec3(0.68, 0.60, 0.54), vec3(1.32, 1.37, 1.41), t);
    }
  `}(t,n),e.fragmentShader=sc},a.customProgramCacheKey=()=>`pore-hair-`+e+`-`+t,a}(e,n,r,u,i));return _.name=e,_.userData.total=m.count,_.frustumCulled=!1,_}var lc={low:{brows:150,upper:40,lower:20,hairline:0,steps:4,vellus:0,stubble:0,range:0},medium:{brows:320,upper:80,lower:34,hairline:320,steps:6,vellus:1e4,stubble:15e3,range:185},high:{brows:465,upper:119,lower:48,hairline:860,steps:8,vellus:4e4,stubble:4e4,range:264},ultra:{brows:640,upper:160,lower:70,hairline:1250,steps:10,vellus:1e5,stubble:9e4,range:350}};function uc({head:e,maps:t,quality:n=`high`}){let r=new _;r.name=`Hair`;let i=t.atlas??dn(e,t.static0.image.width),o=function(e){let{position:t,normal:n,uv:r,skin:i}=e.attributes,o=e.index.array,s=new Int32Array(t.count).fill(-1),c=new Int32Array(o.length);for(let e=0;e<o.length;e+=3)if(!(i.getX(o[e])<.5||i.getX(o[e+1])<.5||i.getX(o[e+2])<.5))for(let t=e;t<e+3;t++)c[t]=s[o[t]],s[o[t]]=t;let l=e=>Math.floor(e/2),u=(e,t,n)=>e+t*1024+n*1048576,d=new Map,f=new Int32Array(t.count),p=new q;for(let e=0;e<t.count;e++){if(s[e]<0)continue;p.fromBufferAttribute(t,e);let n=u(l(p.x),l(p.y),l(p.z));f[e]=d.get(n)??-1,d.set(n,e)}let m=new a,h=new q;return function(e){let i=function(e){let n=l(e.x),r=l(e.y),i=l(e.z),a=1/0,o=-1;for(let s=1;s<=4&&o<0;s++)for(let c=i-s;c<=i+s;c++)for(let i=r-s;i<=r+s;i++)for(let r=n-s;r<=n+s;r++)for(let n=d.get(u(r,i,c))??-1;n>=0;n=f[n]){let r=p.fromBufferAttribute(t,n).distanceToSquared(e);r<a&&(a=r,o=n)}return o}(e);if(i<0)return null;let a=new q,g=new q,_=new b,v=1/0;for(let l=s[i];l>=0;l=c[l]){let i=l-l%3,s=o[i],c=o[i+1],u=o[i+2];m.a.fromBufferAttribute(t,s),m.b.fromBufferAttribute(t,c),m.c.fromBufferAttribute(t,u),m.closestPointToPoint(e,p);let d=p.distanceToSquared(e);d>=v||!m.getBarycoord(p,h)||(v=d,a.copy(p),g.fromBufferAttribute(n,s).multiplyScalar(h.x).addScaledVector(p.fromBufferAttribute(n,c),h.y).addScaledVector(p.fromBufferAttribute(n,u),h.z).normalize(),_.set(r.getX(s)*h.x+r.getX(c)*h.y+r.getX(u)*h.z,r.getY(s)*h.x+r.getY(c)*h.y+r.getY(u)*h.z))}return v<1/0?{p:a,n:g,tex:_}:null}}(e.geometry),s=function(e,t){let{size:n,P:r,mask:i}=e,a=new q,o=new q,s=new q,c=new q,l=new q,u=.5*t/n;function d(e,t,a,o){let s=o>0&&i[t-a]?t-a:t,c=o<n-1&&i[t+a]?t+a:t;e.fromArray(r,c*3).sub(l.fromArray(r,s*3)),s!==t&&c!==t&&e.multiplyScalar(.5)}return function(e,t,r,i,l,f,p,m,h,g=0){let _=Math.min(n-1,Math.floor(l*n)),v=Math.min(n-1,Math.floor(f*n)),y=_+n*v;d(a,y,1,_),d(o,y,n,v),s.crossVectors(o,i),c.crossVectors(i,a);let b=a.dot(s),x=Math.abs(b)>1e-5?u/b:0;r.toArray(e,t),e[t+3]=p,i.toArray(e,t+4),e[t+7]=m,e[t+8]=l,e[t+9]=f,e[t+10]=h,e[t+11]=g,s.multiplyScalar(x).toArray(e,t+12),c.multiplyScalar(x).toArray(e,t+15)}}(i,t.height.texture.image.width),c=lc[n]||lc.high,l=e.variant??`female`,u=1,d=!1,f={uHeight:{value:t.height.texture},uHairColor:{value:new U(.075,.031,.015)},uGrey:{value:0},uStubble:{value:0},uPixels:{value:720},uRange:{value:c.range}},p=new Map,m=0;function g(e){p.delete(e.name),r.remove(e),e.geometry.dispose(),e.material.dispose()}function v(n,a){let{mesh:o,select:l}=function(e,t,n,r){let{atlas:i,limit:a,kind:o}=e,{size:s,P:c,N:l}=i,u=new q,d=new q,f=new Map,p=new Float32Array(a*22),m=0;ac({...e,emit(e,t,n,i,a,o,h,g,_,v){let y=m++*22;u.fromArray(c,3*e),d.fromArray(l,3*e),r(p,y,u,d,(e%s+.5)/s,(Math.floor(e/s)+.5)/s,o,g,_,h+v),p[y+18]=t,p[y+18+1]=n,p[y+18+2]=i,p[y+18+3]=a;let b=Math.floor(u.x/9),x=Math.floor(u.y/9),S=Math.floor(u.z/9),C=b+x*256+S*65536,w=f.get(C);w||(w={bounds:new me,normal:new q,offsets:[[],[],[]],count:0},f.set(C,w)),w.bounds.expandByPoint(u),w.normal.add(d),w.offsets[v].push(y),w.count++}});let h=[];for(let{bounds:e,normal:t,offsets:n,count:r}of f.values()){let i=new Float32Array(r*22),a=[],o=e.getBoundingSphere(new ct);t.normalize();let s=0,c=0;for(let e=2;e>=0;e--){for(let r of n[e])i.set(p.subarray(r,r+22),s),c=Math.max(c,t.distanceToSquared(d.fromArray(p,r+4))),s+=22;a[e]=s?i.subarray(0,s):null}h.push({sphere:o,normal:t,spread:Math.sqrt(c)+.42,levels:a,active:null})}let g=cc(o,new Float32Array(m*22),t,!0,n),_=g.geometry,v=_.attributes.iRoot.data;return{mesh:g,select:function(e,t){let r=!1;for(let i of h){let{sphere:a,normal:o,spread:s}=i,c=u.subVectors(e,a.center),l=c.length(),d=a.radius+10,f=n.uRange.value,p=null;if(l<=f+d&&o.dot(c)>=-s*l-d){let e=l<=.5*f+d?0:l<=.75*f+d?1:2;p=i.levels[e]}if(p){for(let e of t.planes)if(e.distanceToPoint(a.center)<-d){p=null;break}}p!==i.active&&(r=!0,i.active=p)}if(!r)return;let i=0;for(let e of h)e.active&&(v.array.set(e.active,i),i+=e.active.length);_.instanceCount=i/22,v.clearUpdateRanges(),i&&(v.addUpdateRange(0,i),v.needsUpdate=!0)}}}({head:e,maps:t,atlas:i,kind:n,seed:u,limit:c[n]},a,f,s);p.set(n,l),r.add(o),m=0}function y(){let e=c.stubble&&l===`male`&&f.uStubble.value>0,t=r.getObjectByName(`stubble`);e&&!t&&v(`stubble`,c===lc.ultra?2:1),!e&&t&&g(t)}function x(){for(let e of[...r.children])g(e);function t(t,n,i,a=0,d=c.steps){let m=cc(t,rc({kind:t,head:e,project:o,writeRoot:s,seed:u^n,count:i,lower:a,segments:d,sex:l}),d,!1,f),h=new me().setFromBufferAttribute(m.geometry.attributes.iRoot).expandByScalar(22);p.set(t,(e,t)=>{m.geometry.instanceCount=t.intersectsBox(h)?m.userData.total:0}),r.add(m)}m=0,t(`brows`,6498803,c.brows),t(`lashes`,2559473,c.upper,c.lower),c.hairline&&t(`hairline`,9418595,c.hairline,0,c===lc.ultra?6:5),c.vellus&&v(`vellus`,c===lc.ultra?3:c===lc.high?2:1),y()}let S=new q,C=new q,w=new q,T=new q,E=new or,D=new h,O=new h,k=new h;return x(),{object3d:r,update:function(e,t){if(p.size&&r.visible&&(r.updateWorldMatrix(!0,!1),t.updateWorldMatrix(!0,!1),D.multiplyMatrices(t.matrixWorldInverse,r.matrixWorld),O.copy(D).invert(),S.setFromMatrixPosition(O),w.setFromMatrixColumn(O,2).normalize(),!(m-->0&&S.distanceToSquared(C)<25&&w.dot(T)>.999&&t.projectionMatrix.equals(k)))){m=3,C.copy(S),T.copy(w),k.copy(t.projectionMatrix),O.multiplyMatrices(t.projectionMatrix,D),E.setFromProjectionMatrix(O,t.coordinateSystem,t.reversedDepth);for(let e of p.values())e(S,E)}},setPatient:function(e){if(d)return;let t=l;e.sex!==void 0&&(l=e.sex),e.hairColor&&f.uHairColor.value.fromArray(e.hairColor),e.grey!==void 0&&(f.uGrey.value=J(e.grey)),e.stubble!==void 0&&(f.uStubble.value=J(e.stubble)),l!==t||e.seed!==void 0&&e.seed>>>0!==u?(e.seed!==void 0&&(u=e.seed>>>0),x()):y()},setQuality:function(e){!d&&lc[e]&&lc[e]!==c&&(c=lc[e],f.uRange.value=c.range,x())},dispose:function(){d=!0;for(let e of[...r.children])g(e);r.removeFromParent()}}}var dc=`
  flat varying vec4 vFilmSide, vFilmBack;
  flat varying vec3 vFilmPeer;
`,fc=dc+`
  Hit intersectFilm(out vec4 paint, out float wet) {
    vec3 dp = (vBoard - vSphereA.xyz) / vSphereA.w;
    if (vFilmPeer.z > 0. || dot(vStretch.xyz, dp) > 0.) dp = unstretch(dp);
    vec2 uv = vec2(dot(dp,vFilmSide.xyz), dot(dp,vFilmBack.xyz));
    float r = length(uv);
    float len = vFilmBack.w;
    float kind = vLiquidA.x, amount = vLiquidA.y;
    vec2 slope;
    vec3 shade = vec3(0.031, 0.009, 0.006);
    if (vLiquidA.w < -1.5) {
      // Мягкая тень под широким основанием, сужающаяся вдоль лежащей нити.
      vec2 delta = uv - vec2(0., clamp(uv.y, 0., len));
      float taper = clamp(uv.y / (len + 0.5), 0., 1.);
      float d = length(delta) / (1. - 0.33*taper);
      float ao = 1. - smoothstep(0.72, 1.9, d);
      float pool = 1. - smoothstep(1.21, 1.65, d);
      wet = pool * (0.42 + 0.58*amount) * (1. - 0.38*taper);
      paint = vec4(mix(shade, vec3(0.26,0.137,0.065), 0.36*wet), 0.44*ao);
      slope = delta * (0.47 - 0.36 * smoothstep(1., 1.57, d));
    } else {
      // Только наружный край. Под сегментом контакт вычисляет сама линза.
      if (r < 1.) discard;
      float outside = vFilmPeer.z > 0. ? smoothstep(0., 0.15, length(uv-vFilmPeer.xy)-vFilmPeer.z) : 1.;
      float rim = 0.;
      float t = clamp((uv.y - 0.8) / (len + 0.2), 0., 1.);
      float width = 0.52 - t * 0.32 + 0.055 * sin(7.*t + 1.4);
      float tip = max(uv.y - 1. - len, 0.);
      float side = (uv.x + 0.04 * sin(5.*t)) / width;
      float film = (1. - smoothstep(0.63, 1., length(vec2(side, tip/0.17))))
                 * smoothstep(0.74, 0.96, uv.y) * smoothstep(0., 0.32, len) * outside;
      vec3 tint = vec3(0.75,0.48,0.25);
      float density = 0.14;
      if (kind > 0.5 && kind < 1.5) {
        tint = mix(vec3(0.96,0.82,0.51), vec3(0.77,0.17,0.20), amount);
        density = 0.61;
      } else if (kind > 1.5 && kind < 2.5) {
        tint = mix(vec3(0.29,0.003,0.014), vec3(0.82,0.31,0.33), amount*amount);
        density = mix(0.9, 0.48, amount);
        float crust = smoothstep(52., 110., vLiquidA.z) * (1. - 0.65*amount);
        float flake = sin(dot(uv, vec2(45., 62.))) * sin(dot(uv, vec2(-88., 39.)));
        rim = 0.87 * crust * outside * (1. - smoothstep(1.016, 1.072 + 0.02*flake, r));
      }
      paint = vec4(mix(shade, tint, film), max(rim, density*film*(1.-0.66*t)));
      wet = film;
      slope = vec2(side*0.27, tip*1.54) * film;
    }
    if (paint.a < 0.01) discard;
    Hit hit;
    // Сводим смещение к нулю на внешнем краю, чтобы в глубине для
    // экранного затенения не возникала ступенька в конце полутени.
    hit.p = vBoard - vPlaneA.xyz * (1. - smoothstep(0., 0.27, paint.a))
          * min(vLiquidA.w < -1.5 ? 0.024 : 0.012, 0.08*vFilmSide.w);
    hit.skin = vPlaneA.xyz;
    hit.normal = normalize(hit.skin + vFilmSide.xyz * slope.x + vFilmBack.xyz * slope.y);
    hit.liquid = vLiquidA.xyz;
    hit.height = hit.chord = 0.;
    hit.radius = vFilmSide.w;
    hit.edge = 1.;
    return hit;
  }
`,pc=`
  varying vec3 vBoard;
  flat varying vec4 vSphereA, vSphereB;  // центр сферы и R
  flat varying vec4 vPlaneA, vPlaneB;    // нормаль кожи и h-R
  flat varying vec4 vLiquidA;            // kind, mix, возраст, тип инстанса
  flat varying vec3 vLiquidB;
  flat varying vec4 vStretch;            // ось и коэффициент обратного растяжения
`;function mc(e=!1){return`
    #include <common>
    #include <fog_pars_vertex>
    #include <clipping_planes_pars_vertex>
    attribute vec4 aBase, aPlane, aLiquid, bBase, bPlane, bLiquid, aStretch;
    ${pc}
    ${e?`#define FLUID_SHADOW`:dc}
    #ifndef FLUID_SHADOW
      uniform float uPixelHeight;
      
  vec3 filmBoard(vec3 p) {
    float a = aBase.w;
    bool strand = aLiquid.x < -1.5;
    vec3 N = vPlaneA.xyz;
    vec3 tail = mat3(modelViewMatrix) * bBase.xyz;
    tail -= N * dot(tail, N);
    float speed = length(tail);
    vec3 helper = abs(N.z) < 0.9 ? vec3(0.,0.,1.) : vec3(0.,1.,0.);
    vec3 back = speed > 0.001 ? tail/speed : normalize(cross(N, helper));
    vec3 across = cross(back, N);
    float len = strand ? speed/a : min(2.4/a, min(speed * 0.19/a, 4.3));
    float extent = strand ? 1.92 : 1.14;
    vec2 uv = position.xy * extent;
    uv.y += (position.y * 0.5 + 0.5) * len;
    vFilmSide = vec4(across, a);
    vFilmBack = vec4(back, len);
    vec3 delta = mat3(modelViewMatrix) * (bPlane.xyz - aBase.xyz) / a;
    delta += vStretch.w * vStretch.xyz * dot(vStretch.xyz, delta);
    vFilmPeer = vec3(dot(delta, across), dot(delta, back), bPlane.w/a);
    vec3 offset = (across * uv.x + back * uv.y) * a;
    offset += aStretch.w * vStretch.xyz * dot(vStretch.xyz, offset);
    vSphereA = vec4(p + N * min(strand ? 0.024 : 0.012, 0.08*a), a);
    return vSphereA.xyz + offset;
  }

      // Выдержка ограничена в пикселях. Вытягиваем в проекции скорости,
      // чтобы брызга не исчезала при косом взгляде вдоль струи.
      void sprayBoard(vec3 c, out vec2 extent, out float bound) {
        vec3 axis = mat3(modelViewMatrix) * aPlane.xyz;
        vec3 dir = isOrthographic ? vec3(0.,0.,-1.) : normalize(c);
        axis -= dir * dot(axis, dir);
        float lateral = length(axis);
        axis /= max(lateral, 1e-6);
        float pixel = (isOrthographic ? 1. : max(0.001,-c.z)) * uPixelHeight / projectionMatrix[1][1];
        float blur = min(aPlane.w * 0.0011 * min(1., 1.6*lateral), 4.8 * pixel);
        float streak = smoothstep(0., 3.5, blur / pixel);
        float r = mix(aBase.w, max(min(aBase.w, 0.55*pixel), 0.41*aBase.w), streak);
        float extra = aBase.w + blur - r;
        vSphereA = vec4(c, r);
        vStretch = vec4(axis, r / (r + extra) - 1.);
        extent = vec2(r) + abs(axis.xy) * extra;
        bound = r + abs(axis.z) * extra;
      }
    #endif
    void main() {
      vLiquidA = aLiquid.yzwx;
      vLiquidB = bLiquid.yzw;
      vec3 p = (modelViewMatrix * vec4(aBase.xyz, 1.)).xyz;
      vec3 c = p;
      vec2 extent = vec2(0.);
      float bound = 0.;
      vSphereB = vec4(0.);
      vPlaneA = vec4(mat3(modelViewMatrix) * aPlane.xyz, aPlane.w);
      vPlaneB = vec4(mat3(modelViewMatrix) * bPlane.xyz, bPlane.w);
      vStretch = vec4(mat3(modelViewMatrix) * aStretch.xyz, -aStretch.w / (1. + aStretch.w));
      #ifdef FLUID_SHADOW
        if (aLiquid.x <= 0. || max(aBase.w, bBase.w) < 0.19) {
          gl_Position = vec4(2., 2., 2., 1.);
          return;
        }
      #else
        if (aLiquid.x < 0.) {
          // У мелкой капли достаточно корки на самом сегменте.
          float pixel = (isOrthographic ? 1. : -p.z) * uPixelHeight / projectionMatrix[1][1];
          if (aLiquid.x == -1. && aBase.w < 15. * pixel && dot(bBase.xyz,bBase.xyz) < 0.001) {
            gl_Position = vec4(2., 2., 2., 1.);
            return;
          }
          c = filmBoard(p);
        } else if (aLiquid.x == 0.) {
          sprayBoard(c, extent, bound);
        } else
      #endif
      {
        vSphereA = vec4(p + vPlaneA.xyz * aPlane.w, aLiquid.x);
        if (aPlane.w > 0.) c = vSphereA.xyz;
        bound = (aPlane.w > 0. ? aLiquid.x : aBase.w) * (1. + aStretch.w);
        extent = vec2(bound);
        if (bLiquid.x > 0.) {
          vec3 q = (modelViewMatrix * vec4(bBase.xyz, 1.)).xyz;
          vSphereB = vec4(q + vPlaneB.xyz * bPlane.w, bLiquid.x);
          vec3 c2 = bPlane.w > 0. ? vSphereB.xyz : q;
          float b2 = (bPlane.w > 0. ? bLiquid.x : bBase.w) * (1. + aStretch.w);
          vec3 lo = min(c - bound, c2 - b2);
          vec3 hi = max(c + bound, c2 + b2);
          c = 0.5 * (lo + hi);
          vec3 size = 0.515 * (hi - lo);
          extent = size.xy;
          bound = size.z;
        }
      }
      if (!isOrthographic) extent += (abs(c.xy) + extent) * bound / max(0.001, -c.z - bound);
      vBoard = c + vec3(position.xy * extent, 0.);
      vec4 mvPosition = vec4(vBoard, 1.);
      gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
      #include <clipping_planes_vertex>
    }
  `}var hc=pc+`
  uniform mat4 projectionMatrix;
  struct Hit {
    vec3 p;
    vec3 normal;
    vec3 skin;
    vec3 liquid;
    float height;     // расстояние до плоскости кожи
    float radius;
    float chord;
    float edge;       // высота / высота сегмента
  };
  void writeDepth(vec3 p) {
    vec4 clip = projectionMatrix * vec4(p, 1.);
    float z = clip.z / clip.w;
    #ifndef USE_REVERSED_DEPTH_BUFFER
      z = z * 0.5 + 0.5;
    #endif
    if (z < 0. || z > 1.) discard;
    gl_FragDepth = z;
  }

  // Матрица сжатия симметрична. Ей же умножается градиент при
  // возвращении из сферического пространства в пространство камеры.
  vec3 unstretch(vec3 v) {
    return v + vStretch.w * vStretch.xyz * dot(v, vStretch.xyz);
  }

  // f(t)=t²+2bt+c. Две сферы соединяем гладким минимумом их
  // неявных функций. В зоне |f1-f2|<k разность линейна по t.
  float frontRoot(float a, float b, float c) {
    float d = b*b - a*c;
    if (d < 0.) return 1e9;
    float s = sqrt(d);
    if (b < 0.) return c / (s - b);
    if (abs(a) < 1e-7) return 1e9;
    return (-b - s) / a;
  }
  Hit intersectFluid(vec3 dir) {
    vec3 o = unstretch(vBoard - vSphereA.xyz);
    vec3 d = unstretch(dir);
    float scale = inversesqrt(dot(d, d));
    d *= scale;
    float r = vSphereA.w;
    float b = dot(o, d);
    float c = dot(o, o) - r*r;
    float det = b*b - c;
    float t = det >= 0. ? -b - sqrt(max(0., det)) : 1e9;
    float blend = 0.;
    vec3 center = vSphereA.xyz;
    vec4 plane = vPlaneA;
    // Две половины с общей касательной. Только если первый корень
    // попал выше по склону, пересекаем луч ещё раз с круглой половиной.
    bool roundSide = false;
    if (vSphereB.w == 0. && vLiquidA.w > 0. && vStretch.w < 0. &&
        dot(o + t*d, vStretch.xyz) < 0.) {
      o = vBoard - center;
      d = dir;
      scale = 1.;
      t = frontRoot(1., dot(o,d), dot(o,o) - r*r);
      if (dot(o + t*d, vStretch.xyz) > 0.) discard;
      roundSide = true;
    }
    if (vSphereB.w > 0.) {
      vec3 o2 = unstretch(vBoard - vSphereB.xyz);
      float r2 = vSphereB.w;
      float b2 = dot(o2, d);
      float c2 = dot(o2, o2) - r2*r2;
      vec3 feet = vSphereA.xyz - vPlaneA.xyz*vPlaneA.w - vSphereB.xyz + vPlaneB.xyz*vPlaneB.w;
      float a1 = sqrt(max(1e-10, r*r - vPlaneA.w*vPlaneA.w));
      float a2 = sqrt(max(1e-10, r2*r2 - vPlaneB.w*vPlaneB.w));
      float gap = (length(unstretch(feet)) - a1 - a2) / min(a1, a2);
      float k = max(1e-8, 0.74 * min(a1*a1, a2*a2) * (1. - smoothstep(0., 0.23, gap)));
      float db = b - b2;
      float dc = c - c2;
      if (2.*db*t + dc > -k) t = 1e9;
      float t2 = frontRoot(1., b2, c2);
      if (t2 < t && 2.*db*t2 + dc >= k) {
        t = t2;
        blend = 1.;
      }
      float ts = frontRoot(1. - db*db/k, 0.5*(b+b2 - db*dc/k),
                           0.5*(c+c2) - 0.25*(k + dc*dc/k));
      float delta = 2.*db*ts + dc;
      if (ts < t && abs(delta) <= k) {
        t = ts;
        blend = clamp(0.5 + 0.5 * delta/k, 0., 1.);
      }
      r = mix(r, r2, blend);
      plane = mix(vPlaneA, vPlaneB, blend);
      center = mix(center, vSphereB.xyz, blend);
    }
    if (t > 1e8) discard;
    Hit hit;
    hit.p = vBoard + (t * scale) * dir;
    vec3 radial = hit.p - center;
    if (!roundSide) radial = unstretch(radial);
    hit.normal = normalize(roundSide ? radial : unstretch(radial));
    hit.liquid = mix(vLiquidA.xyz, vLiquidB, blend);
    hit.radius = r;
    hit.chord = max(0., -2. * dot(radial, d) * scale);
    if (vLiquidA.w == 0.) {
      hit.skin = -dir;
      hit.height = r;
      hit.edge = 1.;
    } else {
      hit.skin = normalize(plane.xyz);
      hit.height = dot(hit.p - center, hit.skin) + plane.w;
      if (hit.height < 0.) discard;
      if (vSphereB.w == 0.) {
        vec3 q = hit.p - center - hit.skin * (hit.height - plane.w);
        float rise = dot(vPlaneB.xyz, q) + vPlaneB.w * dot(q, q);
        hit.height = max(0., hit.height - clamp(rise, 0., 0.61 * (r + plane.w)));
      }
      hit.edge = hit.height / max(1e-6, r + plane.w);
    }
    return hit;
  }
`,gc=fe.shadowmap_pars_fragment.replaceAll(`varying `,``)+`
  #if NUM_SPOT_LIGHT_COORDS > 0
    uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
  #endif
  #ifdef USE_SHADOWMAP
    #if NUM_DIR_LIGHT_SHADOWS > 0
      uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
    #endif
    #if NUM_POINT_LIGHT_SHADOWS > 0
      uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
    #endif
  #endif
`,_c=`
  varying vec4 vStrandUv;   // оборот, дуга от кончика (мм), удаление от основания, окисление
  varying vec4 vStrandAxis; // касательная в view space, радиус сечения
  varying vec4 vStrandStyle; // вид, оттенок, влажность, радиус с учётом полусферы торца
`,el={low:[6,1,2],medium:[9,1,3],high:[10,1,3],ultra:[22,3,3]},tl={high:[24,2,5],ultra:[36,3,5]};function nl([e,t],n){let r=new p,i=[],a=[],s=[],c=[];for(let n=0;n<=t;n++)for(let r=0;r<=e;r++){let o=r%e*2*Math.PI/e;if(i.push(Math.cos(o),Math.sin(o),n/t),a.push(Math.cos(o),Math.sin(o),0),s.push(r/e,n/t),n===t||r===e)continue;let l=n*(e+1)+r,u=l+e+1;c.push(l,l+1,u,u,l+1,u+1)}r.setAttribute(`position`,new o(i,3)),r.setAttribute(`normal`,new o(a,3)),r.setAttribute(`uv`,new o(s,2)),r.setIndex(c);let l=new g(new Float32Array(n*32),32);l.setUsage(T);let u=(e,t,n=4)=>r.setAttribute(e,new lt(l,n,t));for(let e=0;e<2;e++)u(`sPoint`+e,14*e),u(`sDelta`+e,14*e+4),u(`sFrame`+e,14*e+8),u(`sInfo`+e,14*e+12,2);return u(`sStyle`,28),r.instanceCount=0,r}var rl=[`aBase`,`aPlane`,`aLiquid`,`bBase`,`bPlane`,`bLiquid`,`aStretch`],il=4*rl.length,{clamp:al,smoothstep:ol,DEG2RAD:sl}=k,cl=class{values=new Float32Array(12);axis=new q;stretch=0;peer=null;source=0;read(e,t,n){let r=e[t+6],i=e[t+9],a=e[t+7],o=e[t+8];if(!(r>0))return!1;if(!(o>0&&o<Math.PI)){if(!(a>0))return!1;o=2*Math.atan(2*Math.sinh(Math.asinh(3*r/(Math.PI*a*a*a))/3))}this.source=t,this.peer=null,this.stretch=0,this.axis.set(0,0,0);let s=this.values;if(s[4]=e[t+3],s[5]=e[t+4],s[6]=e[t+5],i===1){let e=ol(Math.cbrt(r),.24,1.45);o=al(o,40*sl,70*sl),o-=e*Math.max(0,o-44*sl);let t=n.x*s[4]+n.y*s[5]+n.z*s[6],i=this.axis.set(n.x-t*s[4],n.y-t*s[5],n.z-t*s[6]),a=i.length();a>1e-5&&(i.multiplyScalar(1/a),this.stretch=a*(.04+.17*e))}else i===2&&(o=Math.min(o,68*sl));let c=Math.tan(o*.5);(i===1||i===2||a<=0)&&(a=Math.cbrt(6*r/(Math.PI*c*(3+c*c)*(1+this.stretch))));let l=a*c,u=(a*a+l*l)/(2*l);return s[0]=e[t],s[1]=e[t+1],s[2]=e[t+2],s[3]=a,s[7]=l-u,s[8]=u,s[9]=i,s[10]=e[t+10],s[11]=e[t+11],this.bound=Math.max(a,l)*(1+2*this.stretch),this.left=s[0]-1.12*this.bound,this.right=s[0]+1.12*this.bound,!0}};function ll({maps:e,quality:t=`high`}={}){let n=new _;n.name=`Жидкости и пробки`;let r=[],i=[],a=new R,s=new q,c=function(e){let t={uBackground:{value:null},uLens:{value:0},uCrop:{value:new sr},uPixelHeight:{value:1/360}},n=new sr,r=new b,i=new h,a=new q,o,s,c,l=!1;function u(){o?.dispose(),o=null,t.uBackground.value=null,t.uLens.value=0}return{uniforms:t,capture:function(d,f,p){d.getCurrentViewport(n),t.uPixelHeight.value=2/Math.max(1,n.w),t.uLens.value=0;let m=d.getRenderTarget();if(!(!e.length||!m||m.samples||p!==c||f.overrideMaterial||m.isWebGLCubeRenderTarget||m.scissorTest||d.getActiveMipmapLevel()||n.x||n.y||n.z!==m.width||n.w!==m.height||m.texture.format!==1023||m.texture.colorSpace===`srgb`||m.texture.type!==1016&&m.texture.type!==1009||s!==`high`&&s!==`ultra`)){if(!l){let n=m.width,s=m.height,c=p.projectionMatrix,f=c.elements;i.multiplyMatrices(p.matrixWorldInverse,this.matrixWorld);let h=n,g=s,_=0,v=0;for(let t of e){a.fromArray(t.values).applyMatrix4(i);let e=t.bound*1.16;if(-a.z+e<p.near||-a.z-e>p.far)continue;let r=p.isOrthographicCamera?1:Math.max(.001,-a.z-e);a.applyMatrix4(c);let o=n*(.5+.5*a.x),l=s*(.5+.5*a.y),u=2+n*.5*e*(f[0]+Math.abs(a.x))/r,d=2+s*.5*e*(f[5]+Math.abs(a.y))/r;o+u<=0||l+d<=0||o-u>=n||l-d>=s||(h=Math.min(h,o-u),_=Math.max(_,o+u),g=Math.min(g,l-d),v=Math.max(v,l+d))}if(_<=h||v<=g)return;let y=(e,t,n)=>{let r=Math.min(t,k.ceilPowerOfTwo(Math.max(128,e+2)));return r<=n&&n<=t&&n<4*r?n:r},b=y(_-h,n,o?.image.width),x=y(v-g,s,o?.image.height),S=m.texture.type;o&&o.type===S&&o.image.width===b&&o.image.height===x||(u(),o=new re(b,x),o.type=S,o.magFilter=o.minFilter=O),r.set(k.clamp(Math.floor(.5*(h+_-b)),0,n-b),k.clamp(Math.floor(.5*(g+v-x)),0,s-x)),d.copyFramebufferToTexture(o,r),t.uCrop.value.set(n/b,s/x,-r.x/b,-r.y/x),t.uBackground.value=o,l=!0}t.uLens.value=s===`ultra`?2:1}},dispose:u,begin(e){c=e,l=!1},setQuality(e){s!==e&&u(),s=e,l=!1}}}(r),l=function(e){let t;function n(e){let n=new p;return n.setIndex([0,1,2,0,2,3]),n.setAttribute(`position`,new o([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t=new g(new Float32Array(e*il),il),t.setUsage(T),rl.forEach((e,r)=>{n.setAttribute(e,new lt(t,4,r*4))}),n.instanceCount=0,n}let r=new de(n(32),e);return r.name=`Капли, струя и контакт с кожей`,r.visible=r.frustumCulled=!1,r.receiveShadow=!0,r.renderOrder=11,r.customDepthMaterial=r.customDistanceMaterial=new nt({name:`FluidCapShadow`,glslVersion:te,vertexShader:mc(!0),fragmentShader:`
      ${hc}
      out vec4 shadowOut;
      void main() {
        
  vec3 rayDir = isOrthographic ? vec3(0., 0., -1.) : normalize(vBoard);
  Hit hit = intersectFluid(rayDir);
  writeDepth(hit.p);

        // У прозрачных жидкостей свет проходит через середину.
        if ((hit.liquid.x < 0.5 || hit.liquid.x > 2.5) && dot(hit.normal, -rayDir) > 0.72) discard;
        shadowOut = vec4(1.);
      }
    `}),{mesh:r,reserve(e){return e>t.count&&(r.geometry.dispose(),r.geometry=n(k.ceilPowerOfTwo(e))),t.array},commit(e){r.visible=e>0,r.geometry.instanceCount=e,e&&(t.clearUpdateRanges(),t.addUpdateRange(0,e*il),t.needsUpdate=!0)},dispose(){r.geometry.dispose(),e.dispose(),r.customDepthMaterial.dispose()}}}(function(e){let t=new d({transparent:!0,depthWrite:!0});return t.name=`FluidCaps`,t.shadowSide=0,t.customProgramCacheKey=()=>t.name,t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=mc(),t.fragmentShader=t.fragmentShader.replace(`varying vec3 vViewPosition;`,`vec3 vViewPosition;`).replace(`#include <shadowmap_pars_fragment>`,gc).replace(`#include <normal_pars_fragment>`,`
        uniform sampler2D uBackground;
        uniform int uLens;
        uniform vec4 uCrop;
        ${hc}
        ${fc}
        
  vec3 clotNoise(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx)*p.zyx) - 0.5;
  }
`).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>

  float suspension, thinLayer, rimLight;
  void liquidDirect(const in IncidentLight light, const in vec3 P, const in vec3 N,
                    const in vec3 V, const in vec3 coat, const in PhysicalMaterial m,
                    inout ReflectedLight reflected) {
    RE_Direct_Physical(light, P, N, V, coat, m, reflected);
    if (suspension + rimLight <= 0.) return;
    float nl = dot(N, light.direction);
    vec3 halfV = V + light.direction;
    float nh = saturate(dot(N, halfV) * inversesqrt(max(1.e-6, dot(halfV, halfV))));
    float wrap = saturate(0.65 - 0.48*nl);
    reflected.directDiffuse += light.color * m.diffuseColor * RECIPROCAL_PI
                             * suspension * (0.11 + 0.87*thinLayer) * wrap;
    float soft = pow(nh, 32.) * 0.28 * suspension;
    float wet = rimLight * (0.023 + 0.54 * pow(nh, 13.));
    reflected.directSpecular += light.color * (soft + wet) * saturate(0.48 + 0.52*nl);
  }
  #undef RE_Direct
  #define RE_Direct liquidDirect
`).replace(`#include <normal_fragment_begin>`,`
  vec3 rayDir = isOrthographic ? vec3(0., 0., -1.) : normalize(vBoard);
  bool film = vLiquidA.w < 0.;
  bool spray = vLiquidA.w == 0.;
  vec4 paint = vec4(0.);
  float wet = 0.;
  Hit hit;
  if (film) hit = intersectFilm(paint, wet);
  else hit = intersectFluid(rayDir);
  writeDepth(hit.p);

  float kind = hit.liquid.x;
  float dilution = saturate(hit.liquid.y);
  float age = hit.liquid.z;
  vec3 normal = hit.normal;
  vec3 nonPerturbedNormal = normal;
  float indexOfRefraction = 1.333;
  float crust = 0.;
  float ageing = 0.;
  float grain = 0.;
  vec3 extinction = vec3(0.);
  vec3 scatter;
  suspension = 0.;
  if (film) {
    scatter = paint.rgb;
    roughnessFactor = mix(0.88, 0.12, sqrt(wet));
  } else if (kind < 0.5) {
    indexOfRefraction = 1.47;
    scatter = vec3(0.88, 0.69, 0.38);
    extinction = vec3(0.25, 0.34, 0.65);
    roughnessFactor = 0.135;
  } else if (kind < 1.5) {
    indexOfRefraction = 1.40;
    suspension = 1.;
    float pink = 1. - exp(-3.8*dilution);
    scatter = mix(vec3(0.88,0.88,0.42), vec3(0.76,0.157,0.19), pink);
    extinction = mix(vec3(2.35,2.55,3.7), vec3(4.9,7.2,7.1), pink);
    roughnessFactor = 0.085;
    if (!spray) {
      // Оптически неоднородная взвесь под гладкой границей. Координаты
      // в мм относительно капли, блик остаётся непрерывным.
      vec3 q = ((vec4(hit.p - vSphereA.xyz, 0.)) * viewMatrix).xyz;
      vec3 swirl = 1.4 * sin(q.yzx*6. + q.zxy*3.);
      float cloud = dot(sin(q * vec3(7.,9.,13.) + swirl), vec3(0.61,0.42,0.31));
      extinction *= 1. + 0.08*cloud;
      scatter *= 1. + 0.025*cloud;
      // Граница тонкой взвеси и прозрачной плёнки чуть неоднородна.
      hit.edge *= 1. + 0.16*cloud;
      normal = normalize(normal + mat3(viewMatrix) * (0.021*swirl));
    } else {
      scatter = mix(scatter, vec3(1.,0.94,0.735), 0.31);
      extinction *= 1.85;
    }
  } else if (kind < 2.5) {
    indexOfRefraction = 1.35;
    ageing = (0.7 * smoothstep(10.,40.,age) + 0.3 * smoothstep(40.,112.,age)) * (1. - 0.38*dilution);
    if (!spray && age > 10.) {
      vec3 pos = ((vec4(hit.p - vSphereA.xyz, 0.)) * viewMatrix).xyz;
      float filterSize = length(fwidth(pos));
      vec3 grainAxis = pos + 0.37*pos.yzx - 0.51*pos.zxy;
      vec3 flake = clotNoise(floor(grainAxis * 23.)) * (1. - smoothstep(0.019, 0.07, filterSize));
      vec3 fine = clotNoise(floor(pos * 113.)) * (1. - smoothstep(0.005, 0.018, filterSize));
      grain = (flake.r + 0.57 * fine.b) * ageing;
      float margin = min(0.24, 0.21 * hit.radius) * (1. + 0.68 * grain);
      crust = smoothstep(52., 110., age) * (1. - smoothstep(0.03*margin, margin, hit.height))
            * (1. - 0.65*dilution);
      normal = normalize(normal + (0.056 * flake + 0.14 * fine) * (0.29 * ageing + crust));
    }
    float serum = dilution*dilution;
    extinction = mix(vec3(4.7,31.,22.) * (1. + 0.95*ageing), vec3(0.54,1.74,1.55), dilution);
    scatter = vec3(0.055,0.0013,0.0067) * (1. - 0.59*ageing + 0.12*grain);
    scatter = mix(scatter, vec3(0.9,0.35,0.39), serum*serum);
    roughnessFactor = 0.114 + 0.30*ageing + 0.36*crust + 0.075*grain;
  } else if (kind < 3.5) {
    indexOfRefraction = 1.344;
    scatter = vec3(0.91, 0.57, 0.15);
    extinction = vec3(0.047, 0.135, 0.48);
    roughnessFactor = 0.106;
  } else {
    scatter = vec3(0.56, 0.77, 0.91);
    extinction = vec3(0.023, 0.017, 0.011);
    roughnessFactor = 0.09;
  }

  // Крутая стенка линзы переходит в пологую плёнку. Блик чуть внутри
  // линии контакта, её ширина фильтруется в экранных пикселях.
  float pixel = min(0.28, fwidth(hit.edge));
  float fold = 1. - smoothstep(0., 0.18 + 0.10*suspension + pixel, hit.edge);
  rimLight = (1. - smoothstep(0., 0.066 + 0.62*pixel, abs(hit.edge - 0.131 - 0.06*suspension)))
           * (1. - 0.8*ageing) * (1. - crust);
  normal = normalize(normal + hit.skin * (1.4 * fold));
  roughnessFactor = mix(roughnessFactor, 0.096, 0.78*rimLight);
  float ndv = saturate(dot(normal, -rayDir));
  float f0 = pow2((indexOfRefraction - 1.) / (indexOfRefraction + 1.));
  float fresnel = f0 + (1. - f0) * pow(1. - ndv, 5.);
  vec3 inside = refract(rayDir, normal, 1. / indexOfRefraction);
  float planePath = hit.height / max(0.018, -dot(inside, hit.skin));
  float path = spray ? hit.chord : min(planePath, -2. * hit.radius * dot(inside, normal));
  path = max(0., path);
  thinLayer = exp(-5.4*path);
  vec3 transmissionRGB = exp(-extinction * path);
  if (!film && kind > 1.5 && kind < 2.5) {
    scatter += vec3(0.23,0.001,0.008) * thinLayer * (1. - dilution) * (1. - ageing);
    scatter = mix(scatter, vec3(0.041,0.0045,0.004) * (1. + 0.78*grain), crust);
    transmissionRGB *= 1. - crust;
  }
  float contact = 0.72 + 0.28 * smoothstep(0., 0.12 + 0.58*pixel, hit.edge);

  diffuseColor.rgb = scatter;
  vViewPosition = -hit.p;

  vec3 transformedNormal = normal;
  vec4 mvPosition = vec4(hit.p, 1.);
  vec4 worldPosition = vec4(((mvPosition - viewMatrix[3]) * viewMatrix).xyz, 1.);
  #define HAS_NORMAL
  #include <shadowmap_vertex>
`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
        material.specularColor = material.specularColorBlended = vec3(f0);`).replace(`vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;`,`
  vec3 outgoingLight;
  float opacityBody;
  vec3 gloss = totalSpecular * (1. - 0.72 * crust - 0.22 * ageing);
  if (film) {
    opacityBody = min(1., paint.a + wet * 0.8 * gloss.g);
    outgoingLight = totalDiffuse + gloss * wet / max(0.1, opacityBody);
  } else if (!spray && uLens > 0) {
    vec4 screen = projectionMatrix * vec4(hit.p + inside * path, 1.);
    vec2 at = (screen.xy / screen.w * 0.5 + 0.5) * uCrop.xy + uCrop.zw;
    vec3 background = texture2D(uBackground, at).rgb;
    if (uLens == 2) {
      vec4 entry = projectionMatrix * vec4(hit.p, 1.);
      vec2 shift = 0.012 * (at - (entry.xy / entry.w * 0.5 + 0.5) * uCrop.xy - uCrop.zw);
      background.r = texture2D(uBackground, at - shift).r;
      background.b = texture2D(uBackground, at + shift).b;
    }
    vec3 transmitted = background * (1. - fresnel);
    outgoingLight = mix(totalDiffuse, transmitted, transmissionRGB) * contact + gloss;
    opacityBody = 1.;
  } else {
    // Частицы и режим без копии: фон пропускает сам блендинг.
    float tr = dot(transmissionRGB, vec3(0.21, 0.72, 0.07));
    float shine = max(gloss.r, max(gloss.g, gloss.b));
    opacityBody = clamp(1. - tr * contact * (1. - fresnel) + 0.84 * shine, 0.065, 1.);
    outgoingLight = (totalDiffuse * (1. - tr) * contact + gloss) / opacityBody;
  }
  float silhouette = ndv*ndv;
  float coverage = smoothstep(0., max(0.0001, 0.56 * fwidth(silhouette)), silhouette);
  float feather = (film || spray) ? 1. : smoothstep(0., 0.035 + 0.5*pixel, hit.edge);
  diffuseColor.a = opacityBody * coverage * mix(0.55, 1., feather);
`)},t}(c.uniforms));l.mesh.onBeforeRender=c.capture;let u=function(){let e=new Int32Array(5),t=Array.from(e,()=>[]),n=new q,r=new Float32Array,i=0;return function(a,o,s,c,l){let u=a?.count??0,d=a?.data;e.fill(-1);for(let t=0;t<u*8;t+=8){let n=d[t+4];(e[n]<0||d[t+7]<d[e[n]+7])&&(e[n]=t)}for(let e of t)e.length=0;for(let n=0;n<u*8;n+=8){let r=d[n+4],i=t[r];if(d[n+7]>d[e[r]+7]+.002)continue;let a=0;for(;a<i.length;a++){let e=i[a],t=d[n]-d[e],r=d[n+1]-d[e+1],o=d[n+2]-d[e+2];if(t*t+r*r+o*o<1)break}a<8&&(a===i.length||d[n+7]<d[i[a]+7])&&(i[a]=n)}if(r.length<8*u){let e=new Float32Array(8*k.ceilPowerOfTwo(u));e.set(r),r=e}for(let e=0;e<u*8;e+=8){let a=d[e+3];if(a<=0)continue;let u=d[e+4],f=d[e+6],p=d[e+7],m=d[e],h=d[e+1],g=d[e+2],_=e<i*8&&u===r[e+3],v=p-r[e+4];n.set(m-r[e],h-r[e+1],g-r[e+2]);let y=n.lengthSq();if(_&&y<1e-12&&v===0)n.fromArray(r,e+5);else if(!_||v<=0||v>o+.002||y>(f*v*2.5+a)**2||y<1e-12){let e=1/0;for(let r of t[u]){if(d[r+7]>=p)continue;let t=m-d[r],i=h-d[r+1],a=g-d[r+2],o=t*t+i*i+a*a;o<e&&(e=o,n.set(t,i,a))}if(e===1/0){n.set(0,0,0);let e=(1+p*f*1.6)**2;for(let t of s){let r=t.values;if(r[9]!==u)continue;let i=m-r[0],a=h-r[1],o=g-r[2],s=i*i+a*a+o*o;s<e&&(e=s,n.set(i,a,o))}}}n.normalize();let b=l++*il;c[b]=r[e]=m,c[b+1]=r[e+1]=h,c[b+2]=r[e+2]=g,c[b+3]=a,n.toArray(c,b+4),c[b+7]=f,c[b+8]=0,c[b+9]=r[e+3]=u,c[b+10]=d[e+5],c[b+11]=r[e+4]=p,n.toArray(r,e+5)}return i=u,l}}(),m=function(e){let t=e?.atlas;if(!t?.P||!t.N||!t.mask)return{strands(){},relief(){}};let{P:n,N:r,mask:i,size:a}=t,o=new Map,s=(e,t,n)=>e+256*t+65536*n,c=e=>Math.floor(e/5);for(let e=0;e<a;e+=8)for(let t=0;t<a;t+=8){let r=e*a+t;if(!i[r])continue;let l=s(c(n[3*r]),c(n[3*r+1]),c(n[3*r+2])),u=o.get(l);u||o.set(l,u=[]),u.push(r)}function l(e,t,r){let l=s(c(e),c(t),c(r)),u=-1,d=25;function f(i){let a=3*i,o=n[a]-e,s=n[a+1]-t,c=n[a+2]-r,l=o*o+s*s+c*c;l<d&&(u=i,d=l)}for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=o.get(l+s(e,t,n));if(r)for(let e=0;e<r.length;e++)f(r[e])}if(u<0)return-1;for(let e=4;e>=1;e/=2){let t=u%a,n=Math.floor(u/a);for(let r=n-e;r<=n+e;r+=e)for(let n=t-e;n<=t+e;n+=e){let e=r*a+n;n>=0&&n<a&&i[e]&&f(e)}}return u}let u=new q,d=new q,f=new q,p=new q,m=new q,h=new q,g,_;function v(e,t,o,s){if(g=e%a+.5,_=Math.floor(e/a)+.5,u.fromArray(n,3*e),f.fromArray(r,3*e),d.set(t,o,s).sub(u),g+1<a&&i[e+1]&&i[e+a]){p.fromArray(n,3*(e+1)).sub(u),m.fromArray(n,3*(e+a)).sub(u);let t=p.dot(h.crossVectors(m,f));if(Math.abs(t)>1e-6)return g+=d.dot(h)/t,_+=d.dot(h.crossVectors(f,p))/t,!0}return!1}let y=new q;return{strands:function(t,n){if(!t?.count)return;let{headers:r,beads:i,beadCount:o}=t;for(let s=0;s<t.count*8;s+=8){if(r[s+2]!==0&&r[s+2]!==1)continue;let t=r[s]|0,c=Math.min(o,t+(r[s+1]|0));if(t<0||t>=c)continue;let u=8*t,p=i[u],m=i[u+1],h=i[u+2],y=i[u+3];if(y<=0)continue;let b=l(p,m,h);if(b<0)continue;v(b,p,m,h);let x=d.dot(f)-(e.sampleHeight?.(g/a,_/a)??0);if(x>1.3*y+.06||x<-.18)continue;let{x:S,y:C,z:w}=f,T=x>Math.min(.45*y,.05)?x:0,E=0,D=0,O=0,k=Math.min(1.45,5*y);for(let e=u+8;e<8*c;e+=8){let t=i[e]-p,n=i[e+1]-m,r=i[e+2]-h,a=t*S+n*C+r*w;if(a+T>1.7*y+.025||a+T<-.5*y)break;let o=Math.sqrt(Math.max(0,t*t+n*n+r*r-a*a)),s=o>k?k/o:1;if(E=(t-a*S)*s,D=(n-a*C)*s,O=(r-a*w)*s,o>=k)break}n(p-T*S,m-T*C,h-T*w,S,C,w,y,E,D,O,r[s+4])}},relief:function(t,n,r){if(!e.sampleHeight||t[3]<.17||t[9]!==1&&t[9]!==2)return;let i=l(t[0],t[1],t[2]);if(i<0||!v(i,t[0],t[1],t[2]))return;let o=t[3],s=g/a,c=_/a,u=o/(a*p.length()),d=o/(a*m.length()),b=e.sampleHeight(s-u,c),x=e.sampleHeight(s+u,c),S=e.sampleHeight(s,c-d),C=e.sampleHeight(s,c+d),w=e.sampleHeight(s,c),T=(.25*(b+x+S+C)-w)/(o*o);p.normalize(),m.normalize();let E=p.dot(h.crossVectors(m,f));Math.abs(E)<.1||(y.copy(h).multiplyScalar(x-b).addScaledVector(h.crossVectors(f,p),C-S),y.multiplyScalar(.5/(o*E)).toArray(n,r),n[r+3]=T)}}}(e),v=function(){let e=function(){let e=function(){let e=new Uint8Array(65536),t=1198252;function n(n,r,i){let a=new Uint8Array(r*i);for(let e=0;e<a.length;e++)t=Math.imul(1664525,t)+0x3c6ef35f,a[e]=t>>>24;for(let t=0;t<128;t++){let o=t*i/128,s=Math.floor(o),c=(s+1)%i,l=o-s;for(let i=0;i<128;i++){let o=i*r/128,u=Math.floor(o),d=(u+1)%r,f=o-u,p=a[s*r+u]*(1-f)+a[s*r+d]*f,m=a[c*r+u]*(1-f)+a[c*r+d]*f;e[4*(t*128+i)+n]=Math.round(p+(m-p)*l)}}}n(0,10,14),n(1,36,44),n(2,128,128),n(3,80,6);let r=new at(e,128,128,ut);return r.wrapS=r.wrapT=ee,r.magFilter=O,r.minFilter=f,r.generateMipmaps=!0,r.needsUpdate=!0,r}(),t=new d({name:`FluidStrands`,transparent:!0,depthWrite:!0,side:0}),n=new j,r=new A;for(let i of[t,n,r])i.customProgramCacheKey=()=>`pore-strands-v2`,i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
`+_c+`
  attribute vec4 sPoint0, sPoint1, sDelta0, sDelta1, sFrame0, sFrame1;
  attribute vec2 sInfo0, sInfo1;
  attribute vec4 sStyle;

  void strandVertex(out vec3 pos, out vec3 N) {
    float u = position.z;
    float v = 1.0 - u;
    vec4 frame = mix(sFrame0, sFrame1, u);
    vec4 center;
    vec3 T;
    float nr, nt;
    if (sStyle.w > 0.5) {
      // Две полусферы одного шарика образуют целую жемчужину.
      float phi = mix(sDelta0.w, sDelta1.w, u);
      T = normalize(sDelta0.xyz);
      nr = max(0.0, cos(phi));
      nt = sin(phi);
      center = vec4(sPoint0.xyz + T * sPoint0.w * nt, sPoint0.w * nr);
      frame.w += sPoint0.w * phi;
    } else {
      // Эрмит с производными Катмулла–Рома. Для меняющегося R
      // нормаль конуса отклонена на atan(dR/ds).
      center = mix(sPoint0, sPoint1, u * u * (3.0 - 2.0 * u))
             + u * v * (v * sDelta0 - u * sDelta1);
      vec4 d = 6.0 * u * v * (sPoint1 - sPoint0)
             + v * (1.0 - 3.0 * u) * sDelta0 + u * (3.0 * u - 2.0) * sDelta1;
      float speed = length(d.xyz);
      T = speed > 1e-7 ? d.xyz / speed : normalize(sDelta0.xyz);
      nr = max(speed, 1e-7);
      nt = -d.w;
    }
    vec3 X = frame.xyz - T * dot(frame.xyz, T);
    if (dot(X, X) < 1e-8) X = cross(T, abs(T.x) < 0.9 ? vec3(1,0,0) : vec3(0,1,0));
    X = normalize(X);
    vec3 radial = X * position.x + cross(T, X) * position.y;
    // Небольшая асимметрия сечения. Те же волны отклоняют нормаль
    // по окружности и вдоль оси, поэтому бугорки читаются и внутри силуэта.
    float turn = uv.x * 6.2831853;
    float wobble = sStyle.x < 0.5 ? 0.049 : (sStyle.x < 1.5 ? 0.032
                   : (abs(sStyle.x - 4.0) < 0.5 ? 0.037 : 0.006));
    vec2 wave = vec2(6.8, 10.3) * frame.w + vec2(1.0, -2.0) * turn;
    vec2 amp = vec2(wobble, 0.64 * wobble);
    float scaleR = 1.0 + dot(amp, sin(wave));
    vec2 slope = amp * cos(wave);
    float dArc = center.w * dot(slope, vec2(6.8, 10.3));
    float dTurn = dot(slope, vec2(1.0, -2.0)) / scaleR;
    N = normalize(nr * (radial - dTurn * cross(T, radial)) + (nt * scaleR - nr * dArc) * T);
    pos = center.xyz + radial * center.w * scaleR;
    vStrandUv = vec4(uv.x, frame.w, mix(sInfo0, sInfo1, u));
    vStrandAxis = vec4(normalMatrix * T, center.w);
    // У полюса торца сечение нулевое, но вдоль луча ещё есть материал.
    vStrandStyle = vec4(sStyle.xyz, sStyle.w > 0.5 ? sPoint0.w : center.w);
  }
`).replace(`void main() {`,`void main() {
          vec3 strandPosition, strandNormal;
          strandVertex(strandPosition, strandNormal);`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal = strandNormal;`).replace(`#include <begin_vertex>`,`vec3 transformed = strandPosition;`),i===t&&(n.uniforms.uStrandGrain={value:e},n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uStrandGrain;
`+_c).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>

  // Получаем уже ослабленный тенью свет из стандартного цикла Three.
  // LTC для площадных источников и PMREM сохраняются у всех материалов.
  void strandDirect(const in IncidentLight light, const in vec3 P, const in vec3 N,
                    const in vec3 V, const in vec3 coat, const in PhysicalMaterial m,
                    inout ReflectedLight reflected) {
    float k = vStrandStyle.x;
    if (abs(k - 2.0) < 0.5) {
      // Kajiya–Kay: углы к оси волоса, а не к нормали полигона.
      vec3 T = normalize(vStrandAxis.xyz);
      float tl = dot(T, light.direction), tv = dot(T, V);
      float sl = sqrt(max(0.0, 1.0 - tl * tl));
      float sv = sqrt(max(0.0, 1.0 - tv * tv));
      float s = saturate(sl * sv - tl * tv);
      float wet = vStrandStyle.z;
      float sheen = pow(s, mix(32.0, 85.0, wet)) * (0.085 + 0.17 * wet);
      reflected.directDiffuse += light.color * m.diffuseColor * (sl * RECIPROCAL_PI);
      reflected.directSpecular += light.color * vec3(1.0, 0.87, 0.76)
                               * sheen * (0.32 + 0.68 * saturate(dot(N, light.direction)));
      return;
    }
    RE_Direct_Physical(light, P, N, V, coat, m, reflected);
    // Приближение просвета на тонкой стенке и против света.
    float scatter = k < 0.5 ? 0.13 : (k < 1.5 ? 0.38 : (k < 3.5 ? 0.23 : 0.15));
    float path = vStrandStyle.w * saturate(dot(N, V));
    float wrap = saturate(0.44 - 0.56 * dot(N, light.direction));
    reflected.directDiffuse += light.color * m.diffuseColor * vec3(1.0, 0.84, 0.58)
                             * (RECIPROCAL_PI * scatter * wrap / (1.0 + 5.0 * path));
    if (abs(k - 1.0) < 0.5) {
      // Масляная плёнка даёт вдоль волокон вытянутый отблеск
      // даже когда узкий пик GGX на тонкой нити меньше пикселя.
      vec3 H = light.direction + V;
      H *= inversesqrt(max(1.e-6, dot(H,H)));
      float nh = saturate(dot(N,H));
      vec3 fiber = vStrandAxis.xyz - N * dot(N, vStrandAxis.xyz);
      float th = dot(fiber, H);
      float lobe = exp2(-39.0 * max(0.0, 1.0 - nh*nh - 0.966 * th*th));
      reflected.directSpecular += light.color * lobe * nh * (0.165 + 0.22 * vStrandStyle.z)
                                * saturate(dot(N, light.direction));
    }
  }
  #undef RE_Direct
  #define RE_Direct strandDirect
`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>

  float sk = vStrandStyle.x, tint = vStrandStyle.y, wet = vStrandStyle.z;
  float az = vStrandUv.x, arc = vStrandUv.y;
  float t = vStrandUv.z, oxide = vStrandUv.w;
  vec2 suv = vec2(az + 0.013 * sin(4.7 * arc), arc * 0.415 + 0.3 * tint);
  vec4 grain = texture2D(uStrandGrain, suv) - 0.5;
  // Шаг чешуек около 0.17 мм: несколько пикселей при макро 25–60 мм.
  float helix = 6.2831853 * (az + arc * 5.8);
  float resolved = 1.0 - smoothstep(1.2, 3.6, fwidth(helix));
  float mottling = grain.r + 0.52 * grain.g + 0.26 * grain.b;
  vec2 slope = vec2(grain.g, grain.b) * 0.04;
  vec3 albedo;
  if (sk < 1.5) {
    // Здесь t — расстояние в радиусах устья. Окисление задают шарики:
    // у открытого комедона уже 0.55 на кончике означает чёрную точку.
    float root = 1.0 - smoothstep(0.0, 1.55, t);
    float dark = smoothstep(0.10, 0.62, oxide + 0.21 * mottling);
    if (sk < 0.5) {
      float phase = helix + 4.3 * grain.r + 1.36 * grain.g + 1.28 * sin(arc * 15.7);
      float scaleMask = resolved * (0.34 + 0.66 * smoothstep(-0.31, 0.25, grain.r + 0.4 * grain.g));
      float crease = pow(0.5 + 0.5 * cos(phase), 4.0) * scaleMask;
      albedo = mix(vec3(0.94,0.89,0.76), vec3(0.76,0.66,0.50), tint);
      albedo *= 1.0 + 0.42 * mottling - 0.19 * crease;
      slope += vec2(0.22 * grain.r + 0.12 * sin(phase) * scaleMask, 0.18 * grain.g + 0.07 * grain.b);
      roughnessFactor = 0.64 - 0.16 * wet + 0.09 * mottling - 0.19 * root;
    } else {
      albedo = mix(vec3(0.93,0.81,0.42), vec3(0.71,0.51,0.24), tint);
      albedo *= 1.0 + 0.24 * mottling + 0.13 * grain.a;
      slope += vec2(0.095 * grain.r, 0.07 * grain.g + 0.045 * grain.a);
      roughnessFactor = 0.255 - 0.13 * wet + 0.045 * grain.r;
      // Просвет через тонкий слой, без отдельной копии кадра. Отражение
      // на поверхности масла при этом не ослабляем вместе с диффузным цветом.
      float chord = vStrandStyle.w * saturate(dot(normal, normalize(vViewPosition)));
      diffuseColor.a = mix(0.78 + 0.15 * smoothstep(0.0, 0.23, chord), 1.0, dark);
    }
    albedo = mix(albedo, vec3(0.044,0.034,0.027) * (1.0 + 0.65 * mottling), dark);
    albedo *= mix(vec3(1.0), vec3(0.72,0.64,0.55), root);
    roughnessFactor = mix(roughnessFactor, 0.56 - 0.13 * wet + 0.1 * grain.r, dark);
  } else if (sk < 2.5) {
    albedo = mix(vec3(0.013,0.008,0.006), vec3(0.081,0.034,0.014), tint);
    roughnessFactor = 0.47 - 0.17 * wet;
  } else if (sk < 3.5) {
    albedo = mix(vec3(0.93,0.89,0.79), vec3(0.85,0.73,0.49), tint);
    albedo *= 1.0 + 0.055 * mottling;
    slope += 0.064 * grain.rg;
    roughnessFactor = 0.30 - 0.17 * wet + 0.045 * grain.r;
  } else if (sk < 4.5) {
    // Продольные волокна и рваные сосудистые прожилки между ними.
    float vessel = sin(18.849556 * az + 1.14 * sin(arc * 3.9) + 1.8 * grain.r);
    float blood = (1.0 - smoothstep(0.035, 0.18, abs(vessel)))
                * smoothstep(-0.14, 0.23, grain.r + 0.31 * grain.a + tint * 0.16);
    albedo = mix(vec3(0.59,0.54,0.245), vec3(0.33,0.33,0.195), tint);
    albedo *= 1.0 + 0.26 * mottling + 0.27 * grain.a;
    albedo = mix(albedo, vec3(0.32,0.018,0.008), blood);
    slope += vec2(0.085 * grain.g, 0.26 * grain.a);
    roughnessFactor = 0.57 - 0.31 * wet + 0.10 * grain.a - 0.08 * blood;
  } else {
    albedo = mix(vec3(0.90,0.88,0.48), vec3(0.76,0.70,0.32), tint);
    albedo *= 1.0 + 0.06 * mottling;
    roughnessFactor = 0.2 - 0.12 * wet + 0.03 * grain.r;
  }
  vec3 along = normalize(vStrandAxis.xyz);
  float fade = smoothstep(0.0, 0.04, vStrandAxis.w);
  normal = normalize(normal + fade * (slope.x * along + slope.y * cross(normal, along)));
  if (sk > 1.5 && abs(sk - 3.0) > 0.5) albedo *= 0.78 + 0.22 * smoothstep(0.0, 0.075, t);
  diffuseColor.rgb = albedo * (1.0 - 0.085 * wet);
`).replace(`#include <opaque_fragment>`,`
          outgoingLight += totalSpecular * (1.0 / diffuseColor.a - 1.0);
          #include <opaque_fragment>`))};return{surface:t,depth:n,distance:r,dispose:function(){e.dispose(),t.dispose(),n.dispose(),r.dispose()}}}(),t=`high`,n=!0,r=tl.high,i=64,a=new de(nl(r,i),e.surface);a.name=`Пробки и нити`,a.renderOrder=8,a.frustumCulled=!1,a.customDepthMaterial=e.depth,a.customDistanceMaterial=e.distance,a.castShadow=a.receiveShadow=!0,a.visible=!1;function o(){a.geometry.dispose(),a.geometry=nl(r,i)}function s(){let e=n&&tl[t]||el[t];r!==e&&(r=e,o())}let c=new q,l=new q,u=new q,p=new R,m=new Float32Array(14),h=new Float32Array(14),g=new Float32Array(64),_=new Float32Array(64),v=new Float32Array(4),y=0;function b(e,t,n,r){v[3]=r,e.set(t,y),e.set(n,y+14),e.set(v,y+28),y+=32}function x(e,t,n){let i=r[2];for(let r=0;r<i;r++){let a=n<0?r-i:r,o=y;b(e,t,t,1),e[o+7]=a*Math.PI/(2*i),e[o+21]=(a+1)*Math.PI/(2*i)}}function S(e,r,i,a,o){l.set(0,0,1),u.set(1,0,0);let s=function(e,t,n,r){let i=(n-t)/8+1;i>g.length&&(g=new Float32Array(k.ceilPowerOfTwo(i)),_=new Float32Array(g.length));for(let n=1,r=t+8;n<i;n++,r+=8){let t=e[r]-e[r-8],i=e[r+1]-e[r-7],a=e[r+2]-e[r-6];g[n]=g[n-1]+Math.sqrt(t*t+i*i+a*a)}let a=g[i-1],o=k.smoothstep,s=Math.max(1e-4,e[t+3]),c=Math.max(1e-4,e[n+3]),l=o(a/s,.3,2.7);for(let n=0,u=t;n<i;n++,u+=8){let t=Math.max(0,e[u+3]);if(r===0||r===1){let e=a-g[n],i=1-o(g[n]/s,0,2.05),u=1-o(e/c,0,1.55),d=(1-i)*(1-u)*Math.sin(4.8*e+.53*Math.sin(3.1*e));t*=1+l*(.2*i+(r===0?.17*u+.045*d:.115*u+.073*d))}else r===5&&(t*=1+.52*o(e[u+4],.8,1));_[n]=t}return a}(r,i,a,o);for(let d=i,f=0;d<=a;d+=8,f++){let v=Math.max(i,d-8),y=Math.min(a,d+8),S=d===i||d===a,C=r[d],w=r[d+1],T=r[d+2],E=_[f];c.set(r[y]-r[v],r[y+1]-r[v+1],r[y+2]-r[v+2]);let D=c.length();if(D>1e-6?c.multiplyScalar(1/D):c.copy(l),p.setFromUnitVectors(l,c),u.applyQuaternion(p),l.copy(c),!n&&t!==`ultra`&&!S&&(a-d)/8%2&&D<.16){let e=C-.5*(r[v]+r[y]),t=w-.5*(r[v+1]+r[y+1]),n=T-.5*(r[v+2]+r[y+2]),i=E-.5*(_[f-1]+_[f+1]),a=Math.min(.007,.065*E);if(e*e+t*t+n*n+i*i<a*a&&Math.abs(r[d+5]-.5*(r[v+5]+r[y+5]))<.02)continue}let O=Math.max(1e-6,D*(S?1:.5)),k=S?0:E-_[f-1],A=S?0:_[f+1]-E,j=k*A>0?2*k*A/(k+A):0;h[0]=C,h[1]=w,h[2]=T,h[3]=E,h[4]=c.x*O,h[5]=c.y*O,h[6]=c.z*O,h[7]=j,u.toArray(h,8),h[11]=g[f]-s,h[12]=o<2?g[f]/Math.max(1e-4,_[0]):r[d+4],h[13]=r[d+5],d===i?x(e,h,-1):b(e,m,h,0),d===a&&x(e,h,1);let M=m;m=h,h=M}}return{object3d:a,update:function(e){let t=e?.count??0;if(a.visible=!1,a.geometry.instanceCount=0,!t||!e.beadCount)return;let{headers:c,beads:l,beadCount:u}=e;u>640?n=!1:u<480&&(n=!0),s();let d=0;for(let e=0;e<t*8;e+=8){let t=c[e]|0,n=Math.min(c[e+1]|0,u-t);t>=0&&n>0&&(d+=n-1+2*r[2])}d>i&&(i=k.ceilPowerOfTwo(d),o());let f=a.geometry.attributes.sPoint0.data;y=0;for(let e=0;e<t*8;e+=8){let t=c[e]|0,n=Math.min(c[e+1]|0,u-t);t<0||n<1||(v[0]=c[e+2],v[1]=c[e+3],v[2]=c[e+4],S(f.array,l,t*8,(t+n-1)*8,v[0]))}y&&(f.clearUpdateRanges(),f.addUpdateRange(0,y),f.needsUpdate=!0,a.geometry.instanceCount=y/32,a.visible=!0)},setQuality:function(e){t=el[e]?e:`high`,s()},dispose:function(){a.removeFromParent(),a.geometry.dispose(),e.dispose()}}}();n.add(l.mesh,v.object3d);let y,x;function S(e,t,n,r,i,a,o,s,c,l,u){let d=x++*il;y[d]=e,y[d+1]=t,y[d+2]=n,y[d+3]=o,y[d+4]=r,y[d+5]=i,y[d+6]=a,y[d+8]=-2,y[d+9]=0,y[d+10]=u,y[d+11]=0,y[d+12]=s,y[d+13]=c,y[d+14]=l,y[d+19]=y[d+27]=0}function C(e){c.setQuality(e),v.setQuality(e)}return C(t),{object3d:n,update:function(e,t,o=0){c.begin(t);let{drops:d,particles:f}=e,p=d?.count??0;if(y=l.reserve(p*2+(f?.count??0)+(e.strands?.count??0)),r.length=x=0,p){n.getWorldQuaternion(a),s.set(0,-1,0).applyQuaternion(a.invert());for(let e=0;e<p*16;e+=16){let t=i[r.length]??=new cl;t.read(d.data,e,s)&&r.push(t)}}m.strands(e.strands,S),x=function(e,t,n,r,i){e.sort((e,t)=>e.left-t.left);for(let t=0;t<e.length;t++){let n=e[t],r=n.values;if(n.peer||r[9]===2&&r[11]>=40)continue;let i=null,a=1/0;for(let o=t+1;o<e.length&&e[o].left<n.right;o++){let t=e[o],s=t.values;if(t.peer||r[9]!==s[9]||s[9]===2&&s[11]>=40)continue;let c=s[0]-r[0],l=s[1]-r[1],u=s[2]-r[2],d=r[3]>=s[3]?n:t,f=d.axis,p=c*f.x+l*f.y+u*f.z,m=c*c+l*l+u*u+p*p*(1/(1+d.stretch)**2-1),h=r[3]+s[3]+.23*Math.min(r[3],s[3]);m>=h*h||m>=a||r[4]*s[4]+r[5]*s[5]+r[6]*s[6]<.94||(i=t,a=m)}if(!i)continue;n.peer=i,i.peer=n;let o=r[3]>=i.values[3]?n:i,s=o.peer,c=Math.cbrt((1+s.stretch)/(1+o.stretch));s.values[3]*=c,s.values[7]*=c,s.values[8]*=c,s.axis.copy(o.axis),s.stretch=o.stretch;for(let e of[n,i]){let t=e.values,n=t[3]*e.stretch;t[0]+=e.axis.x*n,t[1]+=e.axis.y*n,t[2]+=e.axis.z*n,e.bound=Math.max(e.bound,t[3]+n)}}for(let i of e){let e=i.source;if(!t[e+12]&&!t[e+13]&&!t[e+14]&&!(t[e+9]===2&&t[e+11]>52))continue;let a=r++*il;n.set(i.values,a),n[a+8]=-1;let o=t[e+9]===2?1-ol(t[e+11],22,40):1;for(let r=0;r<3;r++)n[a+12+r]=-o*t[e+12+r];if(i.peer)for(let e=0;e<4;e++)n[a+16+e]=i.peer.values[e];else n[a+19]=0;i.axis.toArray(n,a+24),n[a+27]=i.peer?i.stretch:2*i.stretch}for(let t of e){if(t.peer&&t.peer.source<t.source)continue;let e=r++*il;n.set(t.values,e),t.peer?n.set(t.peer.values,e+12):(n.fill(0,e+12,e+24),i.relief(t.values,n,e+16)),t.axis.toArray(n,e+24),n[e+27]=t.peer?t.stretch:2*t.stretch}return r}(r,d?.data,y,x,m),l.commit(u(f,o,r,y,x)),l.mesh.castShadow=r.some(e=>e.values[3]>=.19),v.update(e.strands,t,o)},setQuality:C,dispose:function(){n.removeFromParent(),n.clear(),l.dispose(),v.dispose(),c.dispose()}}}var{sin:ul,cos:dl,PI:fl,exp:pl,max:ml,min:hl,abs:gl,pow:_l}=Math,eu=(e,t,n)=>k.smoothstep(n,e,t),tu=e=>pl(-e*e),nu=(e,t,n)=>new q(e,t,n),ru=k.lerp,iu={low:0,medium:1,high:2,ultra:3};function au(e,t){let n=hl(e.length-2,Math.floor(t)),r=t-n,i=e[ml(0,n-1)],a=e[n],o=e[n+1],s=e[hl(n+2,e.length-1)];return a.map((e,t)=>e+.5*r*(o[t]-i[t]+r*(2*i[t]-5*e+4*o[t]-s[t]+r*(3*(e-o[t])+s[t]-i[t]))))}function ou(e,t,n,r=!1,i=!1){let a=[],s=[],c=[],l=(n,r)=>n===0?0:!i&&n===t?1+(t-1)*e:1+(n-1)*e+r%e;for(let o=0;o<=t;o++){let u=n(o/t);for(let n=0;n<e;n++){if(o>0&&(i||o<t)||n===0){let t=(r?-1:1)*2*fl*n/e;u(dl(t),ul(t),t,a,s)}if(o===t)continue;let d=l(o,n),f=l(o,n+1),p=l(o+1,n),m=l(o+1,n+1);o>0&&c.push(d,f,p),(i||o<t-1)&&c.push(f,m,p)}}let u=new _e;return u.setIndex(c),u.setAttribute(`position`,new o(a,3)),s.length&&u.setAttribute(`digit`,new o(s,4)),u.computeVertexNormals(),u}var su=[[0,0,0,0,0],[.2,-1.65,2.15,1.95,0],[.85,-3.06,4.7,3.94,.06],[1.85,-4.08,6.73,5.5,.1],[3.5,-4.72,7.93,6.71,.08],[5.9,-4.96,8.83,7.37,0],[8.4,-4.71,9.49,7.62,-.16],[11.5,-3.87,10.16,7.46,-.44],[14.4,-2.6,10.95,7.12,-.92],[16.8,-1.34,11.91,7.04,-1.56],[18.6,-.14,12.94,7.19,-2.06],[20.3,.58,13.94,7.54,-2.63],[22.5,1.1,14.89,7.69,-3.38],[25,2.25,15.78,7.42,-4.52],[30,4.49,17.88,7.42,-7.1],[35,6.74,19.99,7.75,-9.62],[38.5,8.61,21.23,8.13,-11.35],[41,9.12,21.92,8.48,-12.35],[44,9,21.93,8.55,-13.05],[48,8.56,21.32,8.21,-13.63],[53,7.25,21.15,8.05,-14.07],[59,6.28,21.58,8.47,-14.65]],cu=[[0,0,0,0,0],[.22,-1.9,2.4,2.23,0],[.97,-3.65,5.14,4.68,-.03],[2.02,-4.83,7.17,6.34,-.04],[3.95,-5.84,8.65,7.93,-.04],[6.3,-6.22,9.71,8.91,0],[9,-6.09,10.37,9.25,-.06],[12.45,-5.46,11.15,9.13,-.41],[15.55,-4.6,11.83,8.95,-.95],[18.56,-3.52,12.5,8.71,-1.7],[21.3,-2.04,13.33,8.79,-2.68],[23.15,-1.14,14,9.12,-3.58],[25.15,-.84,14.27,9.32,-4.75],[27.62,-.6,14.16,9.06,-6.13],[32.61,-1.37,13.51,8.83,-9.23],[38,-3.27,12.39,9.2,-12.19],[43.2,-6.52,10.81,9.85,-14.33],[47,-10.58,9.15,10.68,-15.37],[51,-15.17,6.54,10.91,-15.76],[56,-19.26,2.67,11.03,-15.92],[62,-24.4,.17,11.63,-15.27],[69,-29.85,-3.68,13.72,-12.93],[76,-32.6,-5.45,15.64,-9.61],[88,-36.52,-10.77,17.23,-5.31],[100,-39.8,-17.66,16.1,-2.18],[111,-43.46,-25.87,12.3,.78],[120,-37,-37,0,2]];function lu(e,t){let n=_l(_l(gl(e/5.61),2.75)+_l(gl((t-8.78)/6.25),2.75),1/2.75);return .58*(1-eu(.86,1.04,n))-.14*tu((n-1.025)*12)+.12*tu((n-1.13)*9)}function uu(e,t){let n=new _e;n.setIndex(e.index);let r=e.attributes.position.clone();n.setAttribute(`position`,r);for(let e=0;e<r.count;e++)t(r,e,r.getX(e),r.getY(e),r.getZ(e));n.computeVertexNormals();for(let t of[`position`,`normal`]){let r=n.attributes[t],i=e.attributes[t].array;for(let e=0;e<i.length;e++)r.array[e]-=i[e];(e.morphAttributes[t]??=[]).push(r)}e.morphTargetsRelative=!0}var du=[0,6,10,14,36],fu=[5.1,4.28];function pu(e,t,n){return e>=0||n>=20?e:ru(t*Math.tanh(e/t),e,ml(eu(4.9,7,t),eu(13,20,n)))}var mu=fu.map(e=>du.map(t=>-pu(-e,ml(5e-4,t*.5),0)));function hu(e,t,n,r){let i=e===0&&(t===`loop`||t===`lancet`),a=[2.6,19.4,34.7][e],o=[59,62,67][e],s=[1,.947,.795][e],c=i?[[-6,10.7,7,0],[-4.3,10.9,6.8,4.74],[-.8,11.15,6.75,6.94],[5,11.34,7.33,7.48],[12.5,11.57,9.38,7.17],[17,11.58,11.15,7.66],[23.5,10.76,14.65,7.71],[31.5,8.8,21.42,7.77],[36,7.22,28.4,8.38],[37.1,6.13,35,8.34],[35.43,4.25,47.48,8.2],[33.25,a,o,8.42]]:[[7+e*2,a-1,o-7*s,0],[6.2+e*2,a-.4,o-9.5*s,5*s],[5.55+e*2,a+.1,o-14.5*s,6.96*s],[5.7+e*1.7,a+.92,o-21*s,7.3*s],[8.72+e*1.5,a+1.5,o-26*s,7.38*s],[14+e,a+1.98,o-29.8*s,7.25*s],[22,a+2.2,o-32.35*s,7.04*s],[30,a+2.14,o-33.54*s,7.55*s],[37.2-e*2.3,a+2,o-31.6*s,7.96*s],[40-e*2.5,a+1.6,o-25*s,7.8*s],[38-e*2.67,a+.91,o-13*s,7.78*s],[33.25-e*2.72,a,o,8.22*s]];if(i){let e=t===`loop`?-.59:.65;for(let t of c)t[1]+=e*(1-eu(5,26,t[0]))}else if(e===0&&t===`tweezers`)for(let e of c)e[0]+=6.8*(1-eu(9,29,e[0]));let l=0,u;return ou(n,r,e=>{let t=e*(c.length-1),n=au(c,t),r=nu(...n);u&&(l+=u.distanceTo(r)),u=r;let i=nu(...au(c,hl(c.length-1,t+.02))).sub(nu(...au(c,ml(0,t-.02)))).normalize(),a=nu(0,1,0).cross(i).normalize(),o=i.clone().cross(a),d=l/s;return(e,t,i,c,l)=>{let u=t*n[3]/s,f=-.27*(tu((d-19+.55*dl(3*i))/.85)+tu((d-41+.5*dl(2*i))/.8)),p=n[3]+f,m=r.clone().addScaledVector(a,e*p+lu(u,d)*eu(.2,.65,e)*s).addScaledVector(o,t*p*1.04);c.push(m.x,m.y,m.z),l.push(u,d,e,s)}},!1,!0)}function gu(e,t,n){let r=n?[[138,0,0],[137.6,19.2,28.9],[138.17,20.29,29.97],[139.14,20.75,30.4],[140.04,20.35,30.08],[140.68,19.1,28.81],[140.82,0,0]]:[[138,0,0],[139.45,18.52,28.4],[142,20.8,29.93],[150,22.3,30.2],[156,23.22,31.3],[157,26.3,33.22],[159,31.7,36.7],[165,34.5,39.42],[171,32.45,37.1],[180,35.7,39.7],[201,39.42,42.7],[230,40.4,43.7],[265,44.6,44.7],[275,0,0]];return ou(e,t,e=>{let[t,n,i]=au(r,e*(r.length-1));return(e,r,a,o)=>{let s=eu(154,169,t),c=(.42+2.53*s)*(ul(9*a+.065*t+ul(4*a))+.6*dl(15*a-.038*t)+.41*ul(6*a-.23*t));o.push(42+.435*(t-138)+e*(n+c),10+r*(i+c),t+(.52+2*s)*dl(4*a+.8))}})}var _u=Math.PI*2,ed=k.smoothstep,td={low:16,medium:24,high:40,ultra:64};function nd(e,t,n,r){let i=new de(n,r);return i.name=t,i.castShadow=i.receiveShadow=!0,e.add(i),i}function rd(e,t,n,{targets:r=[],closed:i=!1,mirror:a=!1}={}){let s=e+1,c=s*t,l=new _e,u=[],d=[],f=[],p=[],m=r=>{let i=new Float32Array(3*c);for(let a=0;a<t;++a)for(let t=0;t<=e;++t){let[o,c,l,u,p,m]=n(t/e,a,r),h=(a*s+t)*3;i[h]=o,i[h+1]=c,i[h+2]=l,r||(d.push(u,p),m&&f.push(m.r,m.g,m.b))}return new ie(i,3)},h=m(null);for(let n=0;n<t;++n){let t=n*s,r=t+e/2;p[n]=h.getX(t)===h.getX(r)&&h.getY(t)===h.getY(r)&&h.getZ(t)===h.getZ(r)}for(let n=0;n<t-1;++n)for(let t=0;t<e;++t){let e=n*s+t,r=e+s;p[n]||u.push(e,e+1,r),p[n+1]||u.push(r,e+1,r+1)}function g(n){let r=new _e().setIndex(l.index).setAttribute(`position`,n);r.computeVertexNormals();let a=r.attributes.normal,o=new q,u=new q;function d(e,t,n){o.setScalar(0);for(let r=e;r<=t;r+=n)o.add(u.fromBufferAttribute(a,r));o.normalize();for(let r=e;r<=t;r+=n)a.setXYZ(r,o.x,o.y,o.z)}for(let n=0;n<t;++n)d(n*s,n*s+e,p[n]?1:e);if(i)for(let t=0;t<=e;++t)d(t,t+c-s,c-s);return a}return a&&u.reverse(),l.setIndex(u),l.setAttribute(`uv`,new o(d,2)),f.length&&l.setAttribute(`color`,new o(f,3)),l.setAttribute(`position`,h),l.setAttribute(`normal`,g(h)),r.length&&(l.morphAttributes.position=r.map(m),l.morphAttributes.normal=l.morphAttributes.position.map(g)),l}function id(e,t){let n=0,r=t.map(([e,r,i],a)=>(a&&(n+=Math.hypot(e-t[a-1][0],r-t[a-1][1])),{z:e,r,v:n,color:i&&new U(i)}));return rd(e,r.length,(e,t)=>{let{z:n,r:i,v:a,color:o}=r[t],s=e*_u;return[i*Math.cos(s),i*Math.sin(s),n,e*_u*3.3,a,o]})}function ad(e,t,n,r){let i=e===`polymer`,a=e===`needle`,o=new S({name:`tools / `+e,color:i?0xffffff:a?0xdde1e3:0xc5cbcf,vertexColors:i,metalness:+!i,roughness:i?.32:a?.16:e===`wire`?.255:.27,anisotropy:i||t===`low`?0:a?.19:e===`wire`?.28:.37,ior:1.47}),s=t===`low`?``:e===`shaft`?`
  vec2 grid = vec2(vStock.x + p.z, vStock.x - p.z) * (29.0 / 3.3);
  float fade = smoothstep(16.7, 17.1, p.z) * (1.0 - smoothstep(54.8, 55.2, p.z));
  fade *= 1.0 - smoothstep(1.1, 3.4, fwidth(grid.x) + fwidth(grid.y));
  vec2 groove = smoothstep(vec2(0.38), vec2(1.0), cos(grid)) * fade;
  diffuseColor.rgb *= 1.0 - 0.18 * max(groove.x, groove.y);
  roughnessFactor += 0.09 * fade + 0.07 * (groove.x + groove.y);
  #ifdef USE_ANISOTROPY
    vec2 slope = groove * sin(grid) * 0.47;
    normal = normalize(normal + tbn[0] * (slope.x + slope.y) + tbn[1] * (slope.x - slope.y));
  #endif
`:e===`jaws`?`
  float outside = smoothstep(10.0, 10.22, vStock.x);
  float inside = smoothstep(1.0, 1.22, vStock.x) * (1.0 - smoothstep(9.0, 9.22, vStock.x));
  float fine = inside * (1.0 - smoothstep(4.4, 5.0, p.z));
  float grip = outside * smoothstep(19.0, 23.0, p.z) * (1.0 - smoothstep(51.0, 54.0, p.z));
  grip *= 1.0 - smoothstep(2.6, 3.2, abs(p.y));
  float groovePhase = (p.z + 0.12 * p.y * p.y) * 5.3;
  float toothPhase = p.z * 24.0;
  fine *= 1.0 - smoothstep(1.6, 3.0, fwidth(toothPhase));
  grip *= 1.0 - smoothstep(1.6, 3.0, fwidth(groovePhase));
  float stripe = fine * cos(toothPhase) + grip * cos(groovePhase);
  float honed = outside * (1.0 - smoothstep(0.42, 1.66, vStock.y));
  roughnessFactor += 0.11 * (fine + grip) + 0.07 * stripe - 0.065 * honed;
  diffuseColor.rgb *= 1.0 - 0.13 * (stripe + fine + grip);
  #ifdef USE_ANISOTROPY
    normal = normalize(normal + tbn[1] * (0.20 * fine * sin(toothPhase) + 0.095 * grip * sin(groovePhase)));
  #endif
`:``,c={wire:`p.z + 0.10 * max(0.0, p.y + 2.0)`,jaws:`p.z * 0.50`,needle:`p.z`,polymer:`p.z + length(p.xy) * 0.86 + uSleeve`}[e],l=c?`
    if (uResidue.a > 0.0) {
      float front = uResidue.a * 2.7 + 0.10 * sin(dot(p, vec3(9.1, 3.7, 4.9)))
                    + 0.045 * sin(dot(p, vec3(-3.2, 17.4, 12.3)));
      float film = smoothstep(-0.10, 0.13, front - (${c})) * min(1.0, uResidue.a * 9.0);
      diffuseColor.rgb = mix(diffuseColor.rgb, uResidue.rgb * 0.66, 0.93 * film);
      roughnessFactor = mix(roughnessFactor, 0.105, film);
      metalnessFactor *= 1.0 - 0.96 * film;
    }
  `:``;return o.customProgramCacheKey=()=>`pore-tools-`+e+(t===`low`?`-lite`:``),o.onBeforeCompile=e=>{e.uniforms.uResidue=n;let t=`varying vec3 vBlank; varying vec2 vStock;
`;e.vertexShader=t+e.vertexShader.replace(`#include <project_vertex>`,`vBlank = transformed; vStock = uv;
#include <project_vertex>`),e.fragmentShader=t+`uniform vec4 uResidue;
`+e.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
       {
         vec3 p = vBlank;
         ${s}
         ${l}
       }`),i&&(e.uniforms.uSleeve=r,e.fragmentShader=`uniform float uSleeve;
`+e.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
         float edgeLight = 1.0 - saturate(dot(normal, geometryViewDir));
         reflectedLight.indirectDiffuse *= 1.0 + 0.24 * edgeLight * edgeLight;`))},o}function od(e,t,n){let r=td[t],i=ad(`wire`,t,n),a=new _;a.name=`loop / rigid handle`,a.position.set(0,7,2.6),a.rotation.x=-56*Math.PI/180,e.add(a),nd(a,`loop / knurled stainless`,id({low:12,medium:20,high:32,ultra:48}[t],[[-.16,0],[-.16,.47],[-.12,.59],[.04,.67],[2.4,.89],[5.2,1.05],[9.8,1.33],[10.2,1.41],[11.5,1.94],[12.9,2.81],[13.5,3.11],[14,3.21],[14.1,3.09],[14.3,3.09],[14.4,3.24],[15.8,3.24],[15.9,3.1],[16.1,3.1],[16.25,3.24],[16.9,3.3],[55,3.3],[55.3,3.22],[55.5,3.05],[55.7,3.05],[55.9,3.22],[56.8,3.22],[57,3.05],[57.2,3.05],[57.4,3.22],[59,3.22],[65,3.02],[87,2.65],[110,2.78],[118,3.06],[120,3.06],[120.2,2.91],[120.4,2.91],[120.6,3.06],[124,3.06],[125,2.94],[126,2.37],[126.6,1.55],[126.9,.78],[127,0]]),ad(`shaft`,t,n));let o=[{wide:1,flex:0},{wide:0,flex:1}],s=Math.max(8,r/2),c=r*2,l=nd(e,`loop / 0.8 mm wire`,rd(s,c+1,(e,t,n)=>{let r=e*_u,i=t/c*_u,a=Math.cos(i),o=Math.sin(i),s=n?.wide?3:.75,l=.4*(1+Math.cos(r)),u=.4*(1-Math.sin(r))+(n?.flex?.34*Math.max(0,o)**2:0);return[(s+l)*a,(s*1.085+l)*o,u,r*.4,i*2.4]},{closed:!0,targets:o}),i),u=r/2,d=nd(e,`loop / flexible neck`,rd(s,u+1,(e,t,n)=>{let r=t/u,i=e*_u,a=.4+(n?.wide?3:.75)*1.085,o=n?.flex?.74:.4,s=7.2-a,c=2.735-o,l=Math.tan(34*Math.PI/180)*s,d=(3*c-l)*r*r+(l-2*c)*r**3,f=Math.atan2(2*(3*c-l)*r+3*(l-2*c)*r*r,s),p=.4+.05*r**3;return[p*Math.cos(i),a+s*r+p*Math.sin(i)*Math.sin(f),o+d-p*Math.sin(i)*Math.cos(f),.4*i,r*5]},{targets:[...o,{wide:1,flex:1}]}),i);return e=>{let t=(e.ringDiameter-1.5)/4.5,n=Math.sqrt(e.force/12);l.morphTargetInfluences[0]=t,l.morphTargetInfluences[1]=n,d.morphTargetInfluences[0]=t*(1-n),d.morphTargetInfluences[1]=(1-t)*n,d.morphTargetInfluences[2]=t*n}}function sd(e,t,n){let r=td[t],i=0xe4ecef,a=4689578,o=9553626,s=[[0,0,2637641],[0,.39,2637641],[0,.44,i],[0,.98,i],[.045,1.12,i],[.23,1.24,i],[2.5,1.64,i],[4.8,2.31,i],[6.8,3.36,i],[7.3,3.53,i],[7.55,3.54,i],[7.65,3.4,a],[7.78,3.4,a],[7.87,3.63,o],[8.1,3.81,o],[8.65,3.93,o],[11.5,4.3,o],[13.8,4.53,o],[14.5,4.6,o]];for(let e=0;e<16;++e){let t=15+e*1.8;s.push([t,4.6,o],[t+.17,4.52,o],[t+.32,4.41,o],[t+.65,4.41,o],[t+.81,4.53,o],[t+.98,4.6,o])}s.push([44,4.6,o],[44.4,4.54,o],[44.6,4.34,a],[45,4.34,a],[45.12,4.48,i],[45.35,4.54,i],[55,4.38,i],[71,4.14,i],[83,4.02,i],[83.25,3.98,i],[83.45,3.79,a],[83.72,3.79,a],[83.83,3.98,o],[84.12,4.02,o],[86.5,4.02,o],[87.1,3.91,o],[87.65,3.61,o],[88.04,3.12,o],[88.25,2.1,o],[88.32,0,o]);let c={value:0},l=nd(e,`lancet / fluted moulding`,id(r,s),ad(`polymer`,t,n,c)),u=rd(r,6,(e,t)=>{let n=e*_u,r=[0,.176,.18,.18,.18,0][t],i=e===.75?0:r*Math.cos(n),a=.18+r*Math.sin(n);return[i,a,t>=4?2.15:2.85*a+.7*Math.abs(i)+(t===3?.008:0),n*.18,[0,.176,.18,.188,2.15,2.33][t]]}),d=new q,f=new q;for(let e=0;e<=r;++e){let t=e*_u/r;f.set(Math.cos(t),Math.sin(t),0);let n=Math.abs(f.x)<1e-6?0:Math.sign(f.x);d.set(n*.7,2.85,-1).normalize();let i=u.attributes.normal;i.setXYZ(r+1+e,d.x,d.y,d.z),d.add(f).normalize(),i.setXYZ((r+1)*2+e,d.x,d.y,d.z),i.setXYZ((r+1)*3+e,f.x,f.y,f.z)}let p=nd(e,`lancet / 0.36 mm double bevel`,u,ad(`needle`,t,n));return e=>{c.value=l.position.z=e.depth,p.visible=e.depth>0}}function cd(e,t,n){let r=[[0,.68,0,.13,.026],[.028,.7,0,.15,.032],[.08,.715,0,.17,.04],[.55,.76,0,.28,.05],[1.65,.83,0,.46,.065],[3.6,.96,0,.63,.085],[4.45,1.03,0,.68,.09],[5.15,1.1,.028,.72,.095],[6.1,1.22,.17,.77,.1],[7.5,1.43,.46,.82,.11],[9.8,1.92,.96,.91,.13],[12.4,2.65,1.34,.96,.14],[15,3.29,1.57,1.02,.15],[18,3.75,1.78,1.04,.16],[21,3.97,1.91,1.06,.17],[25,4.1,2.01,1.08,.17],[29,4.15,2.05,1.08,.17],[33,4.16,2.06,1.08,.17],[37,4.16,2.04,1.09,.17],[42,4.15,2,1.1,.17],[47,4.12,1.92,1.1,.17],[52,4.06,1.77,1.1,.17],[57,4,1.57,1.1,.17],[62,3.91,1.33,1.1,.17],[67,3.83,1.045,1.1,.17],[72,3.76,.74,1.1,.17],[77,3.71,.46,1.1,.17],[81,3.69,.25,1.1,.17],[85,3.68,.09,1.1,.17],[88,3.68,.02,1.1,.17],[90,3.68,0,1.1,.17],[94,3.68,0,1.1,.17],[96.3,3.68,0,1.1,.17],[97.13,3.59,0,1.1,.17],[97.89,3.32,0,1.1,.17],[98.6,2.87,0,1.1,.17],[99.19,2.28,0,1.1,.17],[99.62,1.61,0,1.1,.17],[99.9,.85,0,1.1,.17],[99.98,.38,0,1.06,.15],[100,.19,0,1.02,.11]],i=ad(`jaws`,t,n),a=function(){let e=new j;return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <morphtarget_vertex>`,`
      #include <morphtarget_vertex>
      #ifdef SHADOWMAP_TYPE_VSM
        transformed.x += normal.x * 0.15 * (1.0 - smoothstep(1.5, 6.0, uv.y));
      #endif`)},e}(),o=r[0][1]-r[0][4],s=Math.tan(29*Math.PI/180),c={low:2,medium:3,high:4,ultra:6}[t],l=4*(c+1),u=[-1,1].map(t=>{let n=rd(l,r.length+2,(e,n,i)=>{let[a,u,d,f,p]=r[k.clamp(n-1,0,r.length-1)],m=n===0||n===r.length+1,h=Math.round(e*l)%l,g=Math.floor(h/(c+1)),_=(g+h%(c+1)/c)*Math.PI/2,v=g===0||g===3?1:-1,y=g<2?1:-1,b=i===`open`?-7*ed(a,3,81):0,x=i===`press`?.19*ed(a,5,18)*(1-ed(a,18,42)):0,S=f-(i===`press`?.03*(1-ed(a,0,4)):0),C=m?0:v*(S/2-p)+p*Math.cos(_),w=y<0?ed(a,0,.16):1,T=m?0:y*(u-p)+p*Math.sin(_)*w,E=d+b+x+S/2+C,D=T+o*(1-ed(a,0,14)),O=a+(o+T)*s*(1-ed(a,0,9)),A=[0,1,9,10][g]+.22*(h%(c+1))/c,j=e===1?18:A;return[E*t,D,O,j,a]},{targets:[`open`,`press`],mirror:t<0}),u=nd(e,`tweezers / arm `+(t<0?`L`:`R`),n,i);return u.customDepthMaterial=a,u});return e=>{u[0].position.x=-7*e.openness,u[1].position.x=7*e.openness;for(let t of u)t.morphTargetInfluences[0]=e.openness,t.morphTargetInfluences[1]=e.force/12}}var{sin:ld,cos:ud,PI:dd,abs:fd,max:pd,min:md,sqrt:hd}=Math,{smoothstep:gd,clamp:_d}=k,ef={low:[12,16,16,2,10],medium:[18,24,24,3,16],high:[24,32,40,3,20],ultra:[36,46,60,4,28]},tf=12.5,nf=12*.63;function rf(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}function af(e,t=null){let n=new S({color:0xfffcf3,roughness:.94,map:t,normalMap:t,side:t?2:0,alphaTest:t?.29:0});return n.customProgramCacheKey=()=>t?`gauze-weave`:`gauze-trim`,n.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=`
      attribute vec2 cottonData;
      varying vec2 vCotton;
    `+n.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      vCotton = cottonData;
    `),n.fragmentShader=`
      varying vec2 vCotton;
      uniform vec3 gauzeTint;
      uniform vec2 gauzeWet;
    `+n.fragmentShader.replace(`#include <map_fragment>`,`
      float wick = gauzeWet.x - vCotton.x;
      diffuseColor.rgb *= vCotton.y;
      #ifdef USE_MAP
        vec4 yarn = texture2D(map, vMapUv);
        wick += (yarn.b - 0.79) * 0.85;
      #endif
      float soaked = smoothstep(-0.87, 0.68, wick) * gauzeWet.y;
      #ifdef USE_MAP
        // Влага заполняет мелкие просветы, приглаживает ворс.
        diffuseColor.a *= yarn.a + 0.24 * soaked;
        diffuseColor.rgb *= yarn.b;
      #endif
      float pool = smoothstep(0.0, 4.7, wick);
      vec3 dye = mix(vec3(0.57), gauzeTint, 0.84 + 0.14 * pool);
      diffuseColor.rgb *= mix(vec3(1.0), dye * (0.77 - 0.18 * pool), soaked);
    `).replace(`#include <roughnessmap_fragment>`,`
      #include <roughnessmap_fragment>
      roughnessFactor = mix(roughnessFactor, 0.43, soaked);
    `).replace(`#include <opaque_fragment>`,`
      // Мягкое рассеяние в ворсе при скользящем свете.
      float grazing = 1.0 - saturate(dot(normal, geometryViewDir));
      outgoingLight += totalDiffuse * (0.27 * grazing * grazing * (1.0 - soaked));
      #include <opaque_fragment>
    `),t&&(n.fragmentShader=n.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      vec2 yarnXY = (yarn.rg * 2.0 - 1.0) * (0.79 - 0.33 * soaked);
      normal = normalize(tbn * vec3(yarnXY, 1.0));
    `))},n}var of=[[0,0,0,0,0,.54],[3,.15,3.4,0,0,.54],[6.1,.58,6.8,0,0,.54],[9,1.23,9.6,.28,-.17,.52],[11.45,1.97,11.84,.77,-.22,.48],[12.15,3.08,12.5,1.61,-.75,0],[11.23,4.23,11.32,2.34,-.55,-.47],[8.29,4.89,8.1,2.63,-1.15,-.94],[5.92,5.67,5.25,3.06,-3.25,-1.9],[4.45,8.35,3.43,5.92,-3.7,-1.44],[3.8,11.8,3.1,8.8,-3.35,-1.28],[3.75,14.6,3.08,11.5,-3.3,-1.3],[3.11,16.83,2.55,13.11,-2.67,-.72],[1.42,17.73,1.2,13.72,-.86,-.83],[0,17.38,0,13.47,0,-.9]];function sf(e,t){let n=of.map(([n,r,i,a,o,s])=>{let c=e*(t?.66:1);return new q((t?i:n)+c*o,0,(t?a:r)+c*s)}),r=n.slice(1).reverse().map(({x:e,z:t})=>new q(-e,0,t));return new oe(r.concat(n),!1,`catmullrom`,.45)}function cf(e,t,n){let r=[],i=[],a=[],s=[],c=[];return{vertex:function(e,t,n,o,c,l){r.push(e.x,e.y,e.z),i.push(t.x,t.y,t.z);let u=c?-.117:.027;a.push((n+u*o+.13*ld(o*.52+n*.2)+c*1.34)/nf,(o-u*n+.14*ud(n*.32+o*.2)+c*1.87)/nf),s.push(function(e,t,n){let r=e.x,i=.58*ld(1.57*r-.51*t)+.38*ud(t*2.13-r)+.53*ld(.65*r+1.14*t+n),a=gd(fd(t),10.7,tf)*(1.6+1.35*ud(.95*r+1.7*n));return Math.hypot(r,t*.87,e.z*.6)+.28*n+i-a}(e,o,c),l)},quad:function(e,t,n,r){c.push(e,t,n,n,t,r)},finish:function(){let l=new _e;l.setIndex(c),l.setAttribute(`position`,new o(i,3)),l.computeVertexNormals(),l.morphAttributes.position=[l.attributes.position],l.morphAttributes.normal=[l.attributes.normal],l.deleteAttribute(`normal`),l.setAttribute(`position`,new o(r,3)),l.computeVertexNormals(),l.setAttribute(`uv`,new o(a,2)),l.setAttribute(`cottonData`,new o(s,2));let u=new de(l,n);return u.name=t,u.castShadow=u.receiveShadow=!0,e.add(u),u},count:()=>r.length/3}}var lf=[`finger`,`loop`,`lancet`,`tweezers`,`gauze`],uf=k.clamp,df=k.degToRad(56),ff={loop(e){return e.rotation.x=-df,e.position.set(0,7+40*Math.sin(df),2.6+40*Math.cos(df)),3.3},lancet(e,t){return e.position.z=26+t.depth,4.6},tweezers(e,t){return e.position.z=36,3.1+3.5*t.openness}};function pf(e){e.removeFromParent();let t=new Set;e.traverse(({geometry:e,material:n,customDepthMaterial:r})=>{e&&(t.add(e),t.add(n),r&&t.add(r),n.map&&t.add(n.map),n.userData.grain&&t.add(n.userData.grain))});for(let e of t)e.dispose()}function mf({quality:e=`high`}={}){let t=lf.map(t=>function(e,t){let n=new _;n.name=e;let r={force:0,gap:14,depth:1.6,openness:.52,ringDiameter:3,wetness:0,tint:[.43,.019,.011],glove:1,ghost:null},i,a,s,c=!1;function l(t){c||(i&&pf(i),i=new _,n.add(i),a=e===`finger`?null:e===`gauze`?function(e,t){let[n,r,i,a,o]=ef[t],s={gauzeWet:{value:new b},gauzeTint:{value:new U}},c=cf(e,`gauze.fold`,af(s,function(e){let t=e*12,n=new Float32Array(t*t),r=new Uint8Array(t*t*4),i=2*dd/12,a=rf(145);for(let o=0,s=0;o<t;o++)for(let c=0;c<t;c++,s++){let t=(c+.5)/e,l=(o+.5)/e,u=t+.113*ld(i*(l*2+t))+.052*ld(i*(l*5-t*3)),d=l+.097*ud(i*(t-l*2))+.067*ud(i*(t*7+l*3)),f=Math.round(u),p=Math.round(d),m=a()-.5,h=ld(2*dd*(u*6+d))+.48*ud(2*dd*(u*4-d)),g=ud(2*dd*(d*7-u))+.43*ld(2*dd*(d*4+u)),_=fd(u-f)/(.208+.022*ld(i*(f*5+l*7))+.013*h),v=fd(d-p)/(.202+.024*ud(i*(p*3-t*8))+.012*g),y=.31*ud(f*dd)*ud(d*dd),b=pd(hd(pd(0,1-_*_))+y+.09*h,hd(pd(0,1-v*v))-y+.09*g);n[s]=b+.15*m;let x=md(_,v)-.41*m;r[4*s+2]=_d(176+48*b+21*m,0,255),r[4*s+3]=255*(1-gd(x,.74,1.62))}if(e>=16)for(let i=0;i<168;i++){let o=Math.floor(12*a()),s=12*a(),c=(.33+.39*a())*(a()<.5?-1:1),l=.94*(a()-.5),u=.23*(a()-.5);for(let a=0;a<e;a++){let d=a/e,f=Math.floor((12+o+c*d)*e)%t,p=Math.floor((12+s+l*d+u*ld(d*dd))*e)%t,m=i%2?f+p*t:p+f*t;r[4*m+3]>145||(r[4*m+3]=pd(r[4*m+3],172-100*d),r[4*m+2]=215,n[m]=.44)}}for(let e=0;e<n.length;e++){let i=e%t,a=n[i?e-1:e+t-1]-n[i===t-1?e-t+1:e+1],o=n[(e+n.length-t)%n.length]-n[(e+t)%n.length];r[4*e]=_d(128+a*85,0,255),r[4*e+1]=_d(128+o*85,0,255)}let o=new at(r,t,t);return o.name=`gauze.cotton`,o.wrapS=o.wrapT=ee,o.generateMipmaps=!0,o.magFilter=O,o.minFilter=f,o.needsUpdate=!0,o}(o))),l=cf(e,`gauze.fringe`,af(s)),u=[0,1].map(e=>[sf(e,0),sf(e,1)]),d=(e,t,n,r)=>function(e,t,n,r,i){let a=e.getPoint(.5+.5*n),o=fd(n),s=(r/tf)**2,c=gd(o,.43,.87),l=Math.sign(n)*gd(o,0,.36)*(1-gd(o,.81,1)),u=ld(.68*r+o*7)+.44*ld(r*1.38-o*3.7),d=ld(3.42*a.x+.51*r+.75*ld(.83*r)),f=s*(.4+.63*i)*ld(.94*a.x+.47*r+.37*t);a.x+=(.25+.36*s)*c*u+.17*l*u+l*s*(.23+c*(.95-.87*t))+(.1+.07*i)*d*c,a.y=r*(1-.065*c)+.32*ld(a.x*.58)*(1-s)+s*(.19*ld(1.47*a.x+t*3.47)+.37*c*u-.19*Math.sign(r));let p=gd(o,.13,.35);return a.z+=(1.42-i)*s*s+(.37+.21*u)*s*(1-.86*i)+p*((.17+.37*c)*u+(.44+.56*c)*f)+c*(.33*ud(.85*r-a.x*1.47)+.23*d+.38*l)-c*s*(6.1-1.15*i+.85*ld(.37*r))+c*l*(.37+.57*i)*ld(1.43*a.z+.69*r),a.z=pd(0,a.z),a}(u[e][r],e,t,n,r),p=u.map(([e])=>{let t=e.getLengths(2*n);return t.map(e=>e-t[n])});for(let e=0;e<2;e++){let t=c.count();for(let t=0;t<=2*n;t++){let i=t/n-1;for(let n=0;n<=r;n++){let a=tf*(2*n/r-1);c.vertex(d(e,i,a,0),d(e,i,a,1),p[e][t],a,e,1-.13*e)}}for(let e=0;e<n;e++)for(let i of[e,2*n-1-e])for(let e=0;e<r;e++){let n=t+i*(r+1)+e,a=n+r+1;c.quad(n,n+1,a,a+1)}}let m=rf(73);function h(e,t,r){let i=n*(t+1),o=md(2*n-1,Math.floor(i)),s=t=>d(e,o/n-1,r,t).lerp(d(e,(o+1)/n-1,r,t),i-o),c=s(0),u=s(1),f=.022+.038*m(),h=.35+1.07*m()**2,g=new q(m()-.5,Math.sign(r),m()-.5).normalize(),_=new q(1,0,0).cross(g).normalize(),v=new q().crossVectors(g,_),y=dd*2*m(),b=k.lerp(p[e][o],p[e][o+1],i-o);for(let t=0;t<=a;t++){let n=t/a,i=f*(1-n*n*.81),o=g.clone().multiplyScalar((n-.12)*h).addScaledVector(_,n*.19*ud(y+4*n)).addScaledVector(v,n*.23*ld(y+5*n)),s=l.count();for(let n=0;n<3;n++){let d=2*dd*n/3,f=o.clone().addScaledVector(_,i*ud(d)).addScaledVector(v,i*ld(d)),p=c.clone().add(f),m=u.clone().add(f);if(p.z=pd(p.z,.02),m.z=pd(m.z,.02),l.vertex(p,m,b,r,e,.93-e*.055),t<a){let e=s+n,t=s+(n+1)%3;l.quad(e,t,e+3,t+3)}}}}for(let e=0;e<2;e++)for(let t of[-1,1])for(let n=0;n<i;n++)h(e,2*(n+m())/i-1,t*tf);let g=c.finish(),_=l.finish();return({force:e,wetness:t,tint:n})=>{g.morphTargetInfluences[0]=_.morphTargetInfluences[0]=Math.cbrt(e/12),s.gauzeWet.value.set(14.5*hd(t),md(1,32*t)),s.gauzeTint.value.fromArray(n)}}(i,t):function(e,t,n){let r={value:new sr},i={loop:od,lancet:sd,tweezers:cd}[e](t,n,r);return e=>{r.value.set(e.tint[0],e.tint[1],e.tint[2],e.wetness),i(e)}}(e,i,t),s=function(e,t,n,r){let i=new _;i.name=`hand`,e.add(i);let a=iu[n],s=t===`finger`,c=t===`gauze`,l=function(e,t){let n=new U(4746940),r=new U(0xdda383),i={uGrain:{value:function(){let e=new Uint8Array(32768),t=3927;function n(){return(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)>>>24}let r=Uint8Array.from({length:256},n),i=(e,t)=>r[(e&15)+16*(t&15)],a=k.lerp;for(let t=0,r=0;t<128;++t)for(let o=0;o<128;++o){let s=o>>3,c=t>>3,l=(o&7)/8;e[r++]=n(),e[r++]=a(a(i(s,c),i(s+1,c),l),a(i(s,c+1),i(s+1,c+1),l),(t&7)/8)}let o=new at(e,128,128,H);return o.wrapS=o.wrapT=ee,o.magFilter=O,o.minFilter=f,o.generateMipmaps=o.needsUpdate=!0,o}()},uGlove:{value:1},uPress:{value:0},uGhost:{value:-1},uWet:{value:0},uGap:{value:0},uTint:{value:new U},uFootprint:{value:new sr}},a={color:n,roughness:.41,ior:1.47},o=new S(a),s=new S({color:0xd4e4e7,roughness:.84,sheen:.27,sheenColor:new U(0xc3d5e1)}),c=new S({color:4349868,roughness:.27});function l(t){let n=new S(a),r=e!==`low`;return n.userData.grain=i.uGrain.value,t&&(n.defines.CONTACT_PAD=1),n.customProgramCacheKey=()=>`pore-digit-`+Number(t)+`-`+Number(r),n.onBeforeCompile=e=>{Object.assign(e.uniforms,i);let n=`varying vec4 vDigit;`+(t?` varying vec3 vPoint, vFoot;`:``);e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 digit; `+n).replace(`#include <project_vertex>`,`#include <project_vertex>
          vDigit = digit;
          #ifdef CONTACT_PAD
            vPoint = transformed;
            vec3 toEye = (isOrthographic ? vec3(0.,0.,1.) : -mvPosition.xyz) * mat3(modelViewMatrix);
            vFoot = vec3(transformed.xy*toEye.z-transformed.z*toEye.xy,toEye.z);
          #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          ${n}
          uniform sampler2D uGrain;
          uniform vec4 uFootprint;
          uniform vec3 uTint;
          uniform float uGlove, uPress, uWet, uGap, uGhost;`).replace(`#include <color_fragment>`,`#include <color_fragment>

  // Local, undeformed coordinates prevent the skin print sliding on flexion.
  vec3 p = vDigit.xyz;
  #ifdef CONTACT_PAD
    // The game previously set opacity=.4 on the entire pinch. Treat that
    // as a request for the same falloff as ghost=1, until the caller opts in.
    float ghostK = uGhost < 0. ? saturate((1.-opacity)/.6) : uGhost;
    vec3 delta = vec3(abs(vPoint.x)-uGap*.5, vPoint.y, vPoint.z);
    // Let the raised nail bed remain legible a little beyond the pad.
    float reach = length(delta * vec3(.61,.67,1.-.16*smoothstep(.25,.9,p.z)));
    float coverage = 1.-smoothstep(4.,17.5,reach);
    float visibility = min(1.,opacity*2.5)*mix(1.,coverage,ghostK);
    if (visibility < .003) discard;
  #else
    // A folded finger isn't a working tip, even if the controller shared
    // its translucent material with the middle finger.
    if (uGhost < 0.) {
      diffuseColor.a *= smoothstep(.4,.94,opacity);
      if (diffuseColor.a < .003) discard;
    }
  #endif
  float bend = p.y + .11*p.x + .56*sin(p.x*.44 + p.z*2.5);
  vec2 joint = (vec2(bend) - vec2(20.3,41.0)) * vec2(.25,.19);
  float flex = max(0.,1. - min(dot(joint.xx,joint.xx), dot(joint.yy,joint.yy))*.44);
  float folds = sin(4.54*bend + 1.06*sin(p.x*1.2+.3*p.y));
  float crease = flex * smoothstep(.23,.99,folds);
  float creaseFade = 1.-smoothstep(.25,.94,fwidth(bend));
  float pad = (1.-smoothstep(-.56,.52,p.z)) * (1.-smoothstep(13.,19.,p.y));
  vec2 d = abs(vec2(p.x/5.61,(p.y-8.78)/6.25));
  vec2 curves = pow(d,vec2(2.75));
  float nailDist = curves.x + curves.y;
  float dorsal = smoothstep(.18,.62,p.z);
  float plate = (1.-smoothstep(.83,1.04,nailDist))*dorsal;
  float cuticle = dorsal*(1.-smoothstep(.0,.18,abs(nailDist-1.09)));
  float arc = p.y + .042*p.x*p.x;
  float lunula = smoothstep(12.7,13.52,arc);
  float edge = 1.-smoothstep(3.41,3.73,p.y-.033*p.x*p.x);
  vec2 grainUv = vec2(p.x + p.z*2.7,p.y+.34*p.z)*.093;
  vec2 ridgeUV = vec2(p.x*.91,p.y-7.58);
  #ifdef CONTACT_PAD
    // Wrap the ridges around the tip, including the compressed flat oval.
    float tip = 1.-smoothstep(1.,4.5,p.y);
    pad = max(pad,tip);
    ridgeUV = vec2(delta.y*.94,delta.z-.81*delta.x-5.3)/vDigit.w;
    grainUv = vec2(delta.y-.67*delta.x, delta.z+.34*delta.x)*.104;
    // The stretched film is smooth on the nail and gathered at the sides.
    float line = p.y+.33*p.x+1.24*p.z+.34*sin(.82*p.x+.61*p.y);
    float side = (1.-plate)*smoothstep(1.2,4.,p.y)*(1.-smoothstep(15.,18.,p.y));
    float tension = abs(line - (10.2-1.8*uPress));
    float gather = sin(3.52*line+.056*line*line+.7*sin(1.47*line-.43*p.x));
    crease += side*(1.-smoothstep(0.,5.1,tension))*(.33+.67*uPress)
      * smoothstep(.17,1.,gather) * (.20+.8*uGlove);
  #endif
  vec2 grain = texture2D(uGrain,grainUv).rg - .5;
  float speckle = grain.r, noise = grain.g;
  float ridges = 0., printFade = 0.;
  if (uGlove < 1.) {
    float whorl = length(ridgeUV) + .22*sin(.71*ridgeUV.x-.18*ridgeUV.y)+.24*sin(ridgeUV.x*.96+.46*ridgeUV.y);
    ridges = (1.-uGlove)*(1.-plate)*sin(whorl*13.72)*pad;
    printFade = 1.-smoothstep(.11,.28,fwidth(whorl));
    vec3 nailColor = mix(vec3(.71,.331,.27), vec3(.91,.69,.584),
      clamp(.57*lunula+.97*edge+.48*uPress,0.,1.));
    vec3 blush = vec3(.042,-.034,-.032)*max(pad,flex);
    diffuseColor.rgb += (blush + vec3(.063,.024,.013)*noise)*(1.-uGlove);
    diffuseColor.rgb = mix(diffuseColor.rgb,nailColor,plate*(1.-uGlove));
  }
  diffuseColor.rgb *= 1. + (.12 + uPress*.12)*plate*uGlove
    - cuticle*(.24-.11*uGlove) - .18*crease*creaseFade + speckle*.085 + noise*.065
    + .072*ridges*printFade;
  vec3 heights = vec3((.012+.005*uGlove)*speckle*(1.-.73*plate) - .044*cuticle + .028*plate,
                      .019*ridges, -.081*crease);
  #ifdef CONTACT_PAD
    // Looking down at a tilted pad, the z=0 rim is behind the visible skin.
    // Trace the view ray to that plane to show the compressed patch through
    // the ghost. No extra mesh, depth readback or screen-space decal.
    vec2 foot = vFoot.xy * (sign(vFoot.z)/max(abs(vFoot.z),.0001));
    foot.x = foot.x*sign(vPoint.x)-uGap*.5;
    foot.y /= 1.12;
    vec2 axes = vDigit.w > 1.1 ? uFootprint.xz : uFootprint.yw;
    foot.x = max(foot.x,0.) + min(foot.x,0.)*axes.y;
    float rimDistance = length(foot)-axes.x;
    float width = clamp(fwidth(rimDistance),.035,.32);
    float edgeK = smoothstep(.0,.30,uPress)*mix(1.-smoothstep(.02,.46,vPoint.z),1.,ghostK);
    // The compression crease is strongest towards the pinch, softening
    // into the outer shoulder instead of outlining a complete circle.
    float rimLine = edgeK*(1.-smoothstep(.025,.14+width,abs(rimDistance)))
      * (1.-smoothstep(-1.6,2.8,foot.x)) * (1.-.75*plate);
    float pressed = edgeK*(1.-smoothstep(-.65,.08+width,rimDistance));
    diffuseColor.rgb *= 1.-.22*rimLine+.11*pressed;
    float facing = saturate(dot(normalize(vNormal),normalize(vViewPosition)));
    float lip = (1.-smoothstep(.0,.31,facing))*(1.-smoothstep(3.,10.,vPoint.z));
    diffuseColor.rgb *= 1.+(.12+.20*uPress)*lip;
    float localAlpha = .73+.12*pressed+.08*rimLine+.16*plate+.09*lip;
    localAlpha *= .46+.54*smoothstep(.2,1.65,abs(vPoint.x));
    diffuseColor.a = visibility*mix(1.,min(1.,localAlpha),ghostK);
    float spread = 11.3*sqrt(uWet);
    float relative = length(delta*vec3(.98,.84,1.04))+.76*noise+.16*speckle;
    float damp = (1.-smoothstep(.67*spread,spread+.22,relative))*min(1.,uWet*16.);
    diffuseColor.rgb = mix(diffuseColor.rgb, .14*diffuseColor.rgb + .68*uTint,damp);
  #else
    float damp = 0.;
  #endif
`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
          roughnessFactor = mix(roughnessFactor + .083*speckle - plate*(.18-.073*uGlove)
            - .035*pad + .046*crease*creaseFade, .138, damp);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+(r?`
  vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
  vec3 rx = cross(dy,normal), ry = cross(normal,dx);
  float detHand = dot(dx,rx);
  vec3 attenuation = vec3(1.,printFade,creaseFade) * (1.-.6*damp);
  vec3 slope = dot(dFdx(heights),attenuation)*rx + dot(dFdy(heights),attenuation)*ry;
  normal = normalize(normal - sign(detHand)*slope/max(abs(detHand),1.e-8));
`:``)).replace(`#include <opaque_fragment>`,`
          float scatter = (1.-uGlove)*(1.-plate)*pow(1.-saturate(dot(normal,geometryViewDir)),2.);
          outgoingLight += totalDiffuse*vec3(.17,.054,.027)*scatter;
          #include <opaque_fragment>`)},n}let u=l(!1),d=t?l(!0):u,p=t?[u,d,o,c,s]:[u,o,c,s];return{finger:u,pad:d,palm:o,rim:c,coat:s,setGhost:function(e){i.uGhost.value=e;for(let n of p){let r=e>0;n.transparent!==r&&(n.transparent=r,n.needsUpdate=!0),n.depthWrite=!r,n.opacity=t&&n===d?1:1-e}},footprint:i.uFootprint.value,update(e,a){t&&(i.uGlove.value=e.glove,i.uWet.value=e.wetness,i.uTint.value.fromArray(e.tint),i.uGap.value=e.gap,i.uPress.value=a,o.color.lerpColors(r,n,e.glove),d.color.copy(o.color),u.color.copy(o.color),c.color.lerpColors(s.color,n,e.glove),c.roughness=.8-.53*e.glove)}}}(n,s),u=new _;u.name=`proximal`,i.add(u);let d=(e,t,n)=>{let r=new de(t,n);return r.castShadow=r.receiveShadow=!0,r.name=`hand.`+e,(s&&n===l.pad?i:u).add(r),r},p=(s?[24,36,56,72]:[16,24,32,48])[a],m=[-1,1].map(e=>{let n=function(e,t,n,r){let i=t!==`finger`,a=e?cu:su,o=e?-1:1,s=e?1.19:1,c=e?6.22:4.96,l=[0];i||l.push(0);for(let e=1;e<a.length;++e){let t=e<=10?r:Math.ceil(r*.5);for(let n=1;n<=t;++n)l.push(e-1+n/t)}let u=l.length-1,d=ou(n,u,n=>{let r=Math.round(n*u);if(!i&&r===1)return(e,t,n,r,i)=>{r.push(o*e*1e-4,t*1e-4,0),i.push(t*1e-4,0,e,s)};let[d,f,p,m,h]=au(a,l[r]),g=d/s,_=eu(24,59,d),v=i?0:(e?.79:.68)*(1-eu(14,32,g)),y=dl(v),b=ul(v);return(n,r,a,l,u)=>{let v=n*y+r*b,x=(r*y-n*b)*m/s,S=eu(.18,.62,v),C=g+.27*dl(2.7*a)+.115*x,w=tu((C-20.35)/.52)+.44*tu((C-21.75)/.46)+(e?.4:1)*tu((C-41)/.81),T=.17*ul(2.83*C+.53*dl(a*4))*(tu((g-20)/3.4)+tu((g-41)/4.2))*(.64+.33*r)-(.29-.14*n)*w,E=-.106*tu((g-9)/12),D=S*(lu(x,g)*s+E*x),O=ru(f,p,.5+.5*n)+(.86*n+.28)*r*r*eu(.7,6,g)*(1-_)+n*T,k=ru(i?c:0,e?8:12,_),A=h;if(e&&t===`loop`){let e=eu(52,75,d)*(1-eu(83,110,d));k-=4.55*e,A-=2.2*e}e&&t===`tweezers`&&(A-=.87*tu((d-63)/10)),l.push(o*(k+O+y*D),A+(m+T)*r+b*D,d),u.push(x,g,v,s)}},e,!e);if(!i){let e=l.findIndex(e=>a[Math.floor(e)][0]>=24);d.userData.tipCount=(e*2-1)*n*3}return d}(e<0,t,p,(s?[1,2,4,6]:[1,2,2,4])[a]);return function(e,t,n,r){if(n){uu(e,(e,n,r,i,a)=>e.setX(n,r+t*(1-eu(12,57,a))));return}let i=fu[t<0?0:1];for(let n of[!1,!0])for(let a of du)uu(e,(o,s,c,l,u)=>{let d=ml(5e-4,a*.5)*(1-eu(13,57,u)),f=c*t;if(n&&s&&u<32){let n=t*2*fl*((s-1)%r)/r,a=i*ml(0,1-Math.hypot(c,l)/(2.86*i))**2*(1-eu(1,8,u)),o=1-.75*eu(.05,.9,e.attributes.digit.getZ(s)),d=.105*tu((u-7)/3)*ul(3.95*u+.48*l+.2*f),p=.15*eu(.65,4.4,u)*tu((u-4.65)/4.6)*o;f=f*(1+p)+dl(n)*a,l=l*(1+p+.12*d*o)+1.12*ul(n)*a,u-=hl(.78*u,i*.34)*(1-eu(5,30,u))}o.setXYZ(s,t*(d+pu(f,d,u)),l,u)})}(n,e,!s,p),d(e<0?`thumb`:`index`,n,l.pad)}),h=[12,16,20,28][a],g=[[m[1].geometry,p]];for(let e=0;e<3;e++){let n=hu(e,t,h,[16,22,32,48][a]);d([`middle`,`ring`,`little`][e],n,l.finger),g.push([n,h])}d(`palm`,function(e,t){let n=[[70,26.47,10.11,14.94,35.3],[82,24.67,11.6,15.9,37.16],[95,26.15,11.71,16.64,35.54],[108,29.95,11.46,17.84,31.92],[121,34.89,10.27,18.37,28.6],[130,38.54,10.01,17.96,27.47],[136,40.99,10,18.7,27.9],[143,43.9,10,19.4,28.7],[150,46,10,17,25]],r=[-fl/2,-.48,.02,.51,fl/2],i=[],a=[],s=new Map,c=[];e.forEach(([e,o],l)=>{let{position:u,normal:d}=e.attributes,f;for(let e=-5;e<=t;e++){let p=[],m=hl(1,1+e/5),[h,g,_,v,y]=au(n,ml(0,e/t)*(n.length-1));for(let t=0;t<o;t++){let n=t*2*fl/o,a=ul(n)>0?l+1:l,f=a===0||a===4,b=gl(dl(n))<1e-5;if(e>0&&!f&&b){p.push(-1);continue}let x=Math.asin(ul(n)),S=fl/2-(f?0:2*fl/o),C=hl(1,gl(x)/S),w=ru((r[l]+r[l+1])/2,r[a],C),T=ul(w),E=b?0:Math.sign(dl(n))*dl(w),D=!f&&C>.999,O=[a,e,Math.sign(E)].join(`/`);if(e>=0&&D&&s.has(O)){p.push(s.get(O));continue}let k=i.length/3;p.push(k),e>=0&&D&&s.set(O,k);let A=h+(1-eu(70,103,h))*(2+5*T+5*T*T),j=tu((h-72)/22)*eu(-.2,.8,E),M=1.49*dl(13.3*T+2.93+.017*(h-72))*j,N=-5.2*T*T*tu((h-77)/32)-3.9*tu((T+.66)/.38)*tu((h-82)/21),P=ul(2.18*h+2.1*ul(3*w)+1.7*T)*tu((h-132)/7),F=u.count-o+t,I=m*m*(3-2*m);i.push(ru(u.getX(F),g+E*(v+.51*P)+N+M,I),ru(u.getY(F),_+T*(y+.43*P),I),ru(u.getZ(F),A,m)),e===-5&&c.push([k,d,F])}if(f)for(let t=0;t<o;t++){let n=(t+1)%o;e>0&&(l<3&&gl(t+.5-o/4)<1||l>0&&gl(t+.5-3*o/4)<1)||a.push(f[t],f[n],p[t],f[n],p[n],p[t])}f=p}});let l=new _e().setIndex(a);l.setAttribute(`position`,new o(i,3)),l.computeVertexNormals();for(let[e,t,n]of c)l.attributes.normal.copyAt(e,t,n);return l}(g,h),l.palm),d(`bead`,gu(h*2,[6,8,10,12][a],!0),l.rim),d(`coat`,gu(h*2,[13,19,27,40][a],!1),l.coat);let v=null;return e=>{if(v!==e.ghost){if(u.visible=e.ghost!==1,s)for(let{geometry:t}of m)t.setDrawRange(0,e.ghost===1?t.userData.tipCount:1/0);l.setGhost(e.ghost),v=e.ghost}let t=Math.cbrt(e.force/12);if(s){let n=m,r=e.gap,i=l.footprint,a=1;for(;a<du.length-1&&r>du[a];)a++;let o=(r-du[a-1])/(du[a]-du[a-1]);for(let e=0;e<2;++e){let r=n[e].morphTargetInfluences;r.fill(0),r[a-1]=(1-o)*(1-t),r[a]=o*(1-t),r[du.length+a-1]=(1-o)*t,r[du.length+a]=o*t;let s=ru(mu[e][a-1],mu[e][a],o);i.setComponent(e,fu[e]*t),i.setComponent(e+2,fu[e]/s)}}else{let n;c?(i.position.z=12-3*t-6,n=3.8-.7*t):n=r(i,e);for(let e of m)e.morphTargetInfluences[0]=n}l.update(e,t)}}(i,e,t,ff[e]),a?.(r),s(r))}return l(t),{tool:{id:e,object3d:n,setState:function(t){if(!c){if(r.force=uf(t.force??r.force,0,12),r.gap=Math.max(0,t.gap??r.gap),r.depth=uf(t.depth??r.depth,0,2),r.openness=uf(t.openness??r.openness,0,1),r.ringDiameter=uf(t.ringDiameter??r.ringDiameter,1.5,6),r.wetness=uf(t.wetness??r.wetness,0,1),t.ghost!=null&&(r.ghost=uf(+t.ghost,0,1)),e===`finger`&&(r.glove=uf(t.glove??r.glove,0,1)),t.tint)for(let e=0;e<3;e++)r.tint[e]=t.tint[e];a?.(r),s(r)}},dispose:function(){c||(c=!0,pf(i),i=a=s=null)}},build:l}}(t,e));return{tools:Object.fromEntries(t.map(({tool:e})=>[e.id,e])),setQuality(n){if(n!==e){for(let e of t)e.build(n);e=n}},dispose(){for(let e of t)e.tool.dispose()}}}function hf(e,{chunk:t=32,strides:n=[1,2,4,8],minEdgePx:r=2.4,margin:i=12,lesionMargin:a=8,coneSlack:o=.25}={}){let s=e.geometry,c=e.grid;if(!c)throw Error(`createHeadLod: у головы нет head.grid`);let{w:l,h:u}=c,d=Math.max(...n);if(l%t||u%t||t%d)throw Error(`createHeadLod: сетка ${l}×${u} не делится на куски ${t}`);let f=l+1,p=s.attributes.position.array,m=s.attributes.normal.array,g=s.index.array,_=6*l*u,v=g.length-_,y=l/t,b=u/t,x=y*b,S=0,C=0;for(let e=0;e<u;e+=7)for(let t=0;t<l;t+=7){let n=e*f+t,r=n+1,i=n+f;S+=Math.hypot(p[3*r]-p[3*n],p[3*r+1]-p[3*n+1],p[3*r+2]-p[3*n+2]),S+=Math.hypot(p[3*i]-p[3*n],p[3*i+1]-p[3*n+1],p[3*i+2]-p[3*n+2]),C+=2}let w=S/C,E=new Map;for(let e of n){let n=t/e,r=n*n*6,i=new Uint32Array(r*x);for(let n=0;n<b;n++)for(let a=0;a<y;a++){let o=(n*y+a)*r;if(e===1)for(let e=0;e<t;e++){let r=6*((n*t+e)*l+a*t);i.set(g.subarray(r,r+6*t),o),o+=6*t}else for(let r=0;r<t;r+=e)for(let s=0;s<t;s+=e){let c=(n*t+r)*f+a*t+s,l=c+e,u=c+e*f,d=u+e;(p[3*c]-p[3*d])**2+(p[3*c+1]-p[3*d+1])**2+(p[3*c+2]-p[3*d+2])**2<=(p[3*l]-p[3*u])**2+(p[3*l+1]-p[3*u+1])**2+(p[3*l+2]-p[3*u+2])**2?(i[o++]=c,i[o++]=l,i[o++]=d,i[o++]=c):(i[o++]=c,i[o++]=l,i[o++]=u,i[o++]=l),i[o++]=d,i[o++]=u}}E.set(e,{data:i,len:r})}let D=new Float32Array(x*3),O=new Float32Array(x),A=new Float32Array(x*4);for(let e=0;e<b;e++)for(let n=0;n<y;n++){let r=1/0,i=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0;for(let a=0;a<=t;a+=2)for(let o=0;o<=t;o+=2){let d=((e*t+a)*f+n*t+o)*3;p[d]<r&&(r=p[d]),p[d]>c&&(c=p[d]),p[d+1]<i&&(i=p[d+1]),p[d+1]>l&&(l=p[d+1]),p[d+2]<s&&(s=p[d+2]),p[d+2]>u&&(u=p[d+2])}let d=e*y+n;D[3*d]=(r+c)/2,D[3*d+1]=(i+l)/2,D[3*d+2]=(s+u)/2,O[d]=Math.hypot(c-r,l-i,u-s)/2+a;let h=0,g=0,_=0;for(let r=0;r<=t;r+=4)for(let i=0;i<=t;i+=4){let a=((e*t+r)*f+n*t+i)*3;h+=m[a],g+=m[a+1],_+=m[a+2]}let v=Math.hypot(h,g,_)||1;h/=v,g/=v,_/=v;let b=1;for(let r=0;r<=t;r+=2)for(let i=0;i<=t;i+=2){let a=((e*t+r)*f+n*t+i)*3;b=Math.min(b,h*m[a]+g*m[a+1]+_*m[a+2])}A[4*d]=h,A[4*d+1]=g,A[4*d+2]=_,A[4*d+3]=Math.acos(Math.max(-1,Math.min(1,b)))+o}let j=new Uint32Array(g.length);j.set(g.subarray(_),0);let M=new ie(j,1);M.usage=T;let N=new _e;for(let e of Object.keys(s.attributes))N.setAttribute(e,s.attributes[e]);N.setIndex(M),N.boundingBox=s.boundingBox,N.boundingSphere=s.boundingSphere,N.setDrawRange(0,g.length),j.set(g.subarray(0,_),v);let P=new or,F=new h,I=new h,L=new q,R=new ct,z=new Uint8Array(x),B=new Uint8Array(x),V=1,H=0,U=!0,W=!0,G={stride:1,chunks:x,triangles:g.length/3,edgePx:0,updates:0};return{geometry:N,edgeMm:w,stats:G,get enabled(){return U},setEnabled(e){(U=!!e)||(j.set(g.subarray(0,_),v),M.clearUpdateRanges(),M.addUpdateRange(0,g.length),M.needsUpdate=!0,N.setDrawRange(0,g.length),G.triangles=g.length/3,G.stride=1,G.chunks=x),W=!0},update(e,t,a){if(!U)return G;F.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(t.matrixWorld),P.setFromProjectionMatrix(F),I.copy(t.matrixWorld).invert(),L.setFromMatrixPosition(e.matrixWorld).applyMatrix4(I);let o=1/0,s=0;for(let t=0;t<x;t++){R.center.set(D[3*t],D[3*t+1],D[3*t+2]),R.radius=O[t];let n=L.x-D[3*t],r=L.y-D[3*t+1],a=L.z-D[3*t+2],c=Math.hypot(n,r,a)||1,l=(A[4*t]*n+A[4*t+1]*r+A[4*t+2]*a)/c,u=A[4*t+3]+Math.asin(Math.min(1,O[t]/c));if(u<Math.PI/2&&l<-Math.sin(u)){z[t]=0;continue}if(!P.intersectsSphere(R)){if(R.radius+=i,!P.intersectsSphere(R)){z[t]=0;continue}z[t]=1,s++;continue}z[t]=1,s++;let d=Math.max(e.near,R.center.distanceTo(L)-O[t]);d<o&&(o=d)}o===1/0&&(o=e.far);let c=2*o*Math.tan(k.degToRad(e.fov)/2)/Math.max(1,a),l=w/c;V=function(e,t){let i=n[n.length-1];for(let t of n)if(e*t>=r){i=t;break}if(i===t)return i;let a=e*t;return i>t&&a>r*.8||i<t&&e*i<r*1.2&&a<r*2.4?t:i}(l,V),G.edgePx=l;let u=W||V!==H;if(!u){for(let e=0;e<x;e++)if(z[e]!==B[e]){u=!0;break}}return u&&function(e){let{data:t,len:n}=E.get(V),r=v;for(let e=0;e<x;e++)z[e]&&(j.set(t.subarray(e*n,(e+1)*n),r),r+=n);M.clearUpdateRanges(),M.addUpdateRange(v,Math.max(0,r-v)),M.needsUpdate=!0,N.setDrawRange(0,r),B.set(z),H=V,W=!1,G.triangles=r/3,G.stride=V,G.chunks=e,G.updates++}(s),G}}}function gf(e,t,{leafSize:n=6,filter:r=null}={}){let i=t.length/3,a=0,o=new Uint32Array(i);for(let e=0;e<i;e++)(!r||r(t[e*3],t[e*3+1],t[e*3+2]))&&(o[a++]=e);let s=o.subarray(0,a),c=new Float32Array(i*3),l=new Float32Array(i*3),u=new Float32Array(i*3);for(let n=0;n<a;n++){let r=s[n],i=t[r*3]*3,a=t[r*3+1]*3,o=t[r*3+2]*3;for(let t=0;t<3;t++){let n=e[i+t],s=e[a+t],d=e[o+t],f=Math.min(n,s,d),p=Math.max(n,s,d);l[r*3+t]=f,u[r*3+t]=p,c[r*3+t]=(n+s+d)/3}}let d=2*Math.ceil(a/Math.max(1,Math.floor(n/2)))+8,f=new Float32Array(d*6),p=new Int32Array(d).fill(-1),m=new Int32Array(d),h=new Int32Array(d),g=1,_=[[0,0,a]];for(;_.length;){let[e,t,r]=_.pop(),i=1/0,a=1/0,o=1/0,d=-1/0,v=-1/0,y=-1/0,b=1/0,x=1/0,S=1/0,C=-1/0,w=-1/0,T=-1/0;for(let e=t;e<r;e++){let t=s[e]*3;l[t]<i&&(i=l[t]),u[t]>d&&(d=u[t]),l[t+1]<a&&(a=l[t+1]),u[t+1]>v&&(v=u[t+1]),l[t+2]<o&&(o=l[t+2]),u[t+2]>y&&(y=u[t+2]);let n=c[t],r=c[t+1],f=c[t+2];n<b&&(b=n),n>C&&(C=n),r<x&&(x=r),r>w&&(w=r),f<S&&(S=f),f>T&&(T=f)}let E=e*6;if(f[E]=i,f[E+1]=a,f[E+2]=o,f[E+3]=d,f[E+4]=v,f[E+5]=y,r-t<=n){m[e]=t,h[e]=r-t;continue}let D=C-b,O=w-x,k=T-S,A=D>=O&&D>=k?0:O>=k?1:2,j=t+r>>1;_f(s,c,A,t,r-1,j);let M=g;g+=2,p[e]=M,_.push([M,t,j],[M+1,j,r])}return{pos:e,idx:t,ids:s,bounds:f,child:p,start:m,count:h,nodes:g,triCount:a}}function _f(e,t,n,r,i,a){for(;i>r;){let o=t[e[r+i>>1]*3+n],s=r,c=i;for(;s<=c;){for(;t[e[s]*3+n]<o;)s++;for(;t[e[c]*3+n]>o;)c--;if(s<=c){let t=e[s];e[s]=e[c],e[c]=t,s++,c--}}if(a<=c)i=c;else if(a>=s)r=s;else return}}var ep=new Int32Array(128),tp={t:1/0,tri:-1,u:0,v:0,x:0,y:0,z:0,nx:0,ny:0,nz:1,back:!1};function np(e,t,n,r,i,a,o,s=1/0,{backfaces:c=!1}={}){let{pos:l,idx:u,ids:d,bounds:f,child:p,start:m,count:h}=e,g=1/i,_=1/a,v=1/o,y=s,b=-1,x=0,S=0,C=!1,w=0;for(ep[w++]=0;w;){let e=ep[--w],s=e*6,T=((g>=0?f[s]:f[s+3])-t)*g,E=((g>=0?f[s+3]:f[s])-t)*g,D=((_>=0?f[s+1]:f[s+4])-n)*_,O=((_>=0?f[s+4]:f[s+1])-n)*_;D>T&&(T=D),O<E&&(E=O);let k=((v>=0?f[s+2]:f[s+5])-r)*v,A=((v>=0?f[s+5]:f[s+2])-r)*v;if(k>T&&(T=k),A<E&&(E=A),E<(T>0?T:0)||T>y)continue;let j=p[e];if(j>=0){let e=j*6,t=(j+1)*6;(f[e]+f[e+3])*i+(f[e+1]+f[e+4])*a+(f[e+2]+f[e+5])*o<=(f[t]+f[t+3])*i+(f[t+1]+f[t+4])*a+(f[t+2]+f[t+5])*o?(ep[w++]=j+1,ep[w++]=j):(ep[w++]=j,ep[w++]=j+1);continue}let M=m[e],N=M+h[e];for(let e=M;e<N;e++){let s=d[e],f=u[s*3]*3,p=u[s*3+1]*3,m=u[s*3+2]*3,h=l[f],g=l[f+1],_=l[f+2],v=l[p]-h,w=l[p+1]-g,T=l[p+2]-_,E=l[m]-h,D=l[m+1]-g,O=l[m+2]-_,k=a*O-o*D,A=o*E-i*O,j=i*D-a*E,M=v*k+w*A+T*j;if(M>-1e-12&&M<1e-12)continue;let N=M<0;if(N&&!c)continue;let P=1/M,F=t-h,I=n-g,L=r-_,R=(F*k+I*A+L*j)*P;if(R<0||R>1)continue;let z=I*T-L*w,B=L*v-F*T,V=F*w-I*v,H=(i*z+a*B+o*V)*P;if(H<0||R+H>1)continue;let U=(E*z+D*B+O*V)*P;U>1e-7&&U<y&&(y=U,b=s,x=R,S=H,C=N)}}return b<0?null:(tp.t=y,tp.tri=b,tp.u=x,tp.v=S,tp.back=C,tp.x=t+i*y,tp.y=n+a*y,tp.z=r+o*y,tp)}function rp(e,t,n,r,i){let a=r.tri,o=e.idx[a*3],s=e.idx[a*3+1],c=e.idx[a*3+2],l=1-r.u-r.v;for(let e=0;e<n;e++)i[e]=l*t[o*n+e]+r.u*t[s*n+e]+r.v*t[c*n+e];return i}var ip={d2:1/0,tri:-1,x:0,y:0,z:0,u:0,v:0};function ap(e,t,n,r,i=1/0){let{pos:a,idx:o,ids:s,bounds:c,child:l,start:u,count:d}=e,f=i*i,p=-1,m=0,h=0,g=0,_=0,v=0,y=0;for(ep[y++]=0;y;){let e=ep[--y],i=e*6,b=Math.max(c[i]-t,0,t-c[i+3]),x=Math.max(c[i+1]-n,0,n-c[i+4]),S=Math.max(c[i+2]-r,0,r-c[i+5]);if(b*b+x*x+S*S>f)continue;let C=l[e];if(C>=0){ep[y++]=C,ep[y++]=C+1;continue}let w=u[e],T=w+d[e];for(let e=w;e<T;e++){let i=s[e],c=o[i*3]*3,l=o[i*3+1]*3,u=o[i*3+2]*3;sp(t,n,r,a[c],a[c+1],a[c+2],a[l],a[l+1],a[l+2],a[u],a[u+1],a[u+2],op);let d=(op[0]-t)**2+(op[1]-n)**2+(op[2]-r)**2;d<f&&(f=d,p=i,m=op[0],h=op[1],g=op[2],_=op[3],v=op[4])}}return p<0?null:(ip.d2=f,ip.tri=p,ip.x=m,ip.y=h,ip.z=g,ip.u=_,ip.v=v,ip)}var op=new Float64Array(5);function sp(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=o-r,m=s-i,h=c-a,g=l-r,_=u-i,v=d-a,y=e-r,b=t-i,x=n-a,S=p*y+m*b+h*x,C=g*y+_*b+v*x;if(S<=0&&C<=0){f[0]=r,f[1]=i,f[2]=a,f[3]=0,f[4]=0;return}let w=e-o,T=t-s,E=n-c,D=p*w+m*T+h*E,O=g*w+_*T+v*E;if(D>=0&&O<=D){f[0]=o,f[1]=s,f[2]=c,f[3]=1,f[4]=0;return}let k=S*O-D*C;if(k<=0&&S>=0&&D<=0){let e=S/(S-D);f[0]=r+e*p,f[1]=i+e*m,f[2]=a+e*h,f[3]=e,f[4]=0;return}let A=e-l,j=t-u,M=n-d,N=p*A+m*j+h*M,P=g*A+_*j+v*M;if(P>=0&&N<=P){f[0]=l,f[1]=u,f[2]=d,f[3]=0,f[4]=1;return}let F=N*C-S*P;if(F<=0&&C>=0&&P<=0){let e=C/(C-P);f[0]=r+e*g,f[1]=i+e*_,f[2]=a+e*v,f[3]=0,f[4]=e;return}let I=D*P-N*O;if(I<=0&&O-D>=0&&N-P>=0){let e=(O-D)/(O-D+(N-P));f[0]=o+e*(l-o),f[1]=s+e*(u-s),f[2]=c+e*(d-c),f[3]=1-e,f[4]=e;return}let L=1/(I+F+k),R=F*L,z=k*L;f[0]=r+p*R+g*z,f[1]=i+m*R+_*z,f[2]=a+h*R+v*z,f[3]=R,f[4]=z}function cp(e,{atlasSize:t=1024,bvh:n=!0}={}){let r=e.geometry,i=r.attributes.position.array,a=r.attributes.normal.array,o=r.attributes.uv.array,s=r.index.array,c=r.attributes.skin.array,l=n?gf(i,s,{filter:(e,t,n)=>c[e]>.5&&c[t]>.5&&c[n]>.5}):null,u=dn(e,t),d=t,{P:f,N:p,mask:m}=u,h=[0,0],g=[0,0,0],_=e=>e<0?0:e>=d?d-1:e;function v(e,t,n){let r=e*d-.5,i=t*d-.5,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=0,u=0,h=0,g=0,v=0,y=0,b=0;for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=_(a+t),r=_(o+e)*d+n;if(!m[r])continue;let i=(t?s:1-s)*(e?c:1-c);l+=i,u+=i*f[r*3],h+=i*f[r*3+1],g+=i*f[r*3+2],v+=i*p[r*3],y+=i*p[r*3+1],b+=i*p[r*3+2]}if(l<1e-6)return!1;let x=1/l;n.x=u*x,n.y=h*x,n.z=g*x;let S=Math.hypot(v,y,b)||1;return n.nx=v/S,n.ny=y/S,n.nz=b/S,n.cover=l,!0}return{head:e,bvh:l,atlas:u,size:d,pick:function(e,t,n,r,i,s,c=1/0){let u=np(l,e,t,n,r,i,s,c);if(!u)return null;rp(l,o,2,u,h),rp(l,a,3,u,g);let d=Math.hypot(g[0],g[1],g[2])||1;return{x:u.x,y:u.y,z:u.z,nx:g[0]/d,ny:g[1]/d,nz:g[2]/d,u:h[0],v:h[1],tri:u.tri,t:u.t}},segment:function(e,t,n,r,i,a){let o=r-e,s=i-t,c=a-n;return o||s||c?np(l,e,t,n,o,s,c,1):null},nearestPoint:function(e,t,n,r=1/0){let i=ap(l,e,t,n,r);if(!i)return null;rp(l,o,2,{tri:i.tri,u:i.u,v:i.v},h),rp(l,a,3,{tri:i.tri,u:i.u,v:i.v},g);let s=Math.hypot(g[0],g[1],g[2])||1;return{x:i.x,y:i.y,z:i.z,nx:g[0]/s,ny:g[1]/s,nz:g[2]/s,u:h[0],v:h[1],d:Math.sqrt(i.d2)}},sample:v,frame:function(e,t){let n={x:0,y:0,z:0,nx:0,ny:0,nz:1,cover:0};if(!v(e,t,n))return null;let r=2/d,i={x:0,y:0,z:0,nx:0,ny:0,nz:0,cover:0},a={...i},o={...i},s={...i},c=v(e+r,t,i)&&v(e-r,t,a),l=v(e,t+r,o)&&v(e,t-r,s),u=i.x-a.x,f=i.y-a.y,p=i.z-a.z,m=o.x-s.x,h=o.y-s.y,g=o.z-s.z;c||(u=1,p=f=0),l||(m=0,h=1,g=0);let _=Math.hypot(u,f,p)/4,y=Math.hypot(m,h,g)/4,b=Math.hypot(u,f,p)||1,x=Math.hypot(m,h,g)||1;return{...n,tux:u/b,tuy:f/b,tuz:p/b,tvx:m/x,tvy:h/x,tvz:g/x,mmU:_,mmV:y}},mask:m,P:f,N:p}}var lp={tauFast:.08,tauSlow:5.5,fastShare:.68};function up(e,t){let n=e.derm,r=Math.max(e.fat,.2),i=e.Ed,a=.5*n/i,o=.7*n+.3,s=r/(8*(1+1.5*(t/r)**2)),c=Math.hypot(.6*r,.5*t)+1,l=.006+.003*r,u=9+.8*r,d=Math.max(.35,.8*(n+r)),f=Math.min(.62,.25+.04*r),p=.7*t+.3*c;return{soft:Math.min(1.5,Math.max(.55,a/.003)),Cd:a,sd:o,Cf:s,sf:c,Cs:l,ss:u,wStop:d,beta:f,sigRing:p}}function dp(e,t=3){let n=Math.sqrt(12*e*e/t+1),r=Math.floor(n);r%2==0&&r--;let i=r+2,a=Math.round((12*e*e-t*r*r-4*t*r-3*t)/(-4*r-4)),o=[];for(let e=0;e<t;e++)o.push(((e<a?r:i)-1)/2);return o}function fp(e,t,n,r,i,a,o,s,c,l){let u=1/(2*l+1);for(let d=s;d<c;d++){let s=d*n,c=0;for(let t=Math.max(r,a-l);t<Math.min(i,a+l);t++)c+=e[s+t];for(let n=a;n<o;n++){let a=n+l,o=n-l;a>=r&&a<i&&(c+=e[s+a]),t[s+n]=c*u,o>=r&&o<i&&(c-=e[s+o])}}}function pp(e,t,n,r,i,a,o,s,c,l){let u=1/(2*l+1);for(let d=s;d<c;d++){let s=0;for(let t=Math.max(r,a-l);t<Math.min(i,a+l);t++)s+=e[t*n+d];for(let c=a;c<o;c++){let a=c+l,o=c-l;a>=r&&a<i&&(s+=e[a*n+d]),t[c*n+d]=s*u,o>=r&&o<i&&(s-=e[o*n+d])}}}function mp(e,t,n,r,i,a,o,s,c){if(c<.5){for(let n=a;n<s;n++)for(let a=i;a<o;a++)t[n*r+a]=e[n*r+a];return[i,a,o,s]}let l=dp(c),u=i,d=o,f=Math.max(0,u-l[0]),p=Math.min(r,d+l[0]);fp(e,n,r,u,d,f,p,a,s,l[0]),u=f,d=p,f=Math.max(0,u-l[1]),p=Math.min(r,d+l[1]),fp(n,t,r,u,d,f,p,a,s,l[1]),u=f,d=p,f=Math.max(0,u-l[2]),p=Math.min(r,d+l[2]),fp(t,n,r,u,d,f,p,a,s,l[2]),u=f,d=p;let m=a,h=s,g=Math.max(0,m-l[0]),_=Math.min(r,h+l[0]);return pp(n,t,r,m,h,g,_,u,d,l[0]),m=g,h=_,g=Math.max(0,m-l[1]),_=Math.min(r,h+l[1]),pp(t,n,r,m,h,g,_,u,d,l[1]),m=g,h=_,g=Math.max(0,m-l[2]),_=Math.min(r,h+l[2]),pp(n,t,r,m,h,g,_,u,d,l[2]),[u,g,d,_]}var hp=1024;hp/16,hp/4;function gp(e,t,n,r){let i=t-e.x,a=n-e.y,o=r-e.z,s=i*e.ex[0]+a*e.ex[1]+o*e.ex[2],c=i*e.ey[0]+a*e.ey[1]+o*e.ey[2];if(e.kind===`hertz`){let t=(s/e.a)**2+(c/e.b)**2;return t>=1?0:3e3*e.F/(2*Math.PI*e.a*e.b)*Math.sqrt(1-t)}if(e.kind===`ring`){let t=(Math.hypot(s,c)-e.a)/e.b;return t>4||t<-4?0:1e3*e.F/(2*Math.PI*e.a*Math.sqrt(2*Math.PI)*e.b)*Math.exp(-.5*t*t)}let l=Math.max(e.a,.01),u=s*s+c*c;return u>16*l*l?0:1e3*e.F/(2*Math.PI*l*l)*Math.exp(-u/(2*l*l))}function _p(e,t,n,r,i){let a=t-e.x,o=n-e.y,s=r-e.z,c=a*e.ex[0]+o*e.ex[1]+s*e.ex[2],l=a*e.ey[0]+o*e.ey[1]+s*e.ey[2],u=c*c+l*l,d=Math.sqrt(u),f=e.reach||3,p=Math.sqrt(f*f+.49*i*i),m,h;if(e.kind===`ring`){let t=i*i+e.b*e.b;m=1e3*e.F/(2*Math.PI*t)*Math.exp(-(u+e.a*e.a)/(2*t))*function(e){let t=Math.abs(e);if(t<3.75){let t=(e/3.75)**2;return 1+t*(3.5156229+t*(3.0899424+t*(1.2067492+t*(.2659732+t*(.0360768+t*.0045813)))))}let n=3.75/t;return Math.exp(t)/Math.sqrt(t)*(.39894228+n*(.01328592+n*(.00225319+n*(-.00157565+n*(.00916281+n*(-.02057706+n*(.02635537+n*(-.01647633+n*.00392377))))))))}(d*e.a/t);let n=Math.min(450,1e3*e.F/(2*Math.PI*e.a*Math.max(2.5*e.b,.5))),r=Math.max(0,Math.abs(d-e.a)-1.25*e.b);h=.5*n*Math.exp(-r/p)*(d<e.a?1.35:1)}else{let t=e.kind===`hertz`,n=e.a,r=t?e.b:e.a,a=(t?.2*n*r:n*n)+i*i;m=1e3*e.F/(2*Math.PI*a)*Math.exp(-u/(2*a));let o=t?Math.sqrt((c/n)**2+(l/r)**2):d/(2*n),s=o>1e-6?d/o:Math.max(n,r),f=Math.min(450,t?1e3*e.F/(Math.PI*n*r):1e3*e.F/(Math.PI*4*n*n)),g=Math.max(0,d-s);h=.5*f*Math.exp(-g/p)}return m>h?m:h}function em(e){return e.kind===`hertz`?{s2:.2*e.a*e.b,rad:Math.max(e.a,e.b)}:e.kind===`ring`?{s2:.5*e.a*e.a+e.b*e.b,rad:e.a+2*e.b}:{s2:Math.max(e.a,.35)**2,rad:3*e.a}}var tm=(e,t)=>e<0?-t*Math.tanh(-e/t):e;function nm({surface:e,tissue:t}){let{P:n,mask:r}=e.atlas,i=hp,a=new Float32Array(i*i),o=new Float32Array(i*i),s=new Float32Array(i*i),c=new Float32Array(i*i),l=new Float32Array(i*i),u=new Float32Array(i*i),d=new Float32Array(i*i),f=new Float32Array(65536),p=new Float32Array(65536),m=new Float32Array(65536),h=new Float32Array(65536).fill(3),g=new Float32Array(65536),_=new Float32Array(65536),v=new Float32Array(65536),y=new Float32Array(65536),b=new Float32Array(196608),x=new Float32Array(65536);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let a=0,o=0,s=0,c=0;for(let l=0;l<4;l++)for(let u=0;u<4;u++){let d=(e*4+l)*i+t*4+u;r[d]&&(a++,o+=n[d*3],s+=n[d*3+1],c+=n[d*3+2])}let l=e*256+t;x[l]=a/16,a&&(b[l*3]=o/a,b[l*3+1]=s/a,b[l*3+2]=c/a)}let S=new Uint8Array(4096),C=new Uint8Array(256),w=new Uint8Array(4096),T=new Uint8Array(256),E=new Uint8Array(4096),D=new Uint8Array(256),O=new Uint8Array(256),k=new Float32Array(i*i),A=new Float32Array(i*i),j=new Float32Array(i*i),M={sig:4,beta:.4},N=new Uint8Array(4096),P={peakPressure:0,contactArea:0,maxDepth:0},F=mp,I=(e,t,n,r,i,a)=>{let o=Math.max(0,Math.floor(n/16)),s=Math.min(t-1,Math.floor((i-1)/16)),c=Math.max(0,Math.floor(r/16)),l=Math.min(t-1,Math.floor((a-1)/16));for(let n=c;n<=l;n++)for(let r=o;r<=s;r++)e[n*t+r]=1},L=(e,t,n)=>{for(let r=Math.max(0,n[1]);r<Math.min(t,n[3]);r++)e.fill(0,r*t+Math.max(0,n[0]),r*t+Math.min(t,n[2]))},R=[],z=[],B=(e,t)=>{for(let n=-1;n<=4;n++)for(let r=-1;r<=4;r++){let i=t*4+n,a=e*4+r;i>=0&&i<64&&a>=0&&a<64&&(N[i*64+a]=1)}},V=[];function H(e,t){let n=(e-1.5)/4,r=(t-1.5)/4,a=Math.max(0,Math.min(254,Math.floor(n))),o=Math.max(0,Math.min(254,Math.floor(r))),s=Math.max(0,Math.min(1,n-a)),c=Math.max(0,Math.min(1,r-o)),l=o*256+a,u=v[l]*(1-s)*(1-c)+v[l+1]*s*(1-c)+v[l+256]*(1-s)*c+v[l+256+1]*s*c,f=Math.max(0,Math.min(1022,Math.floor(e))),p=Math.max(0,Math.min(1022,Math.floor(t))),m=Math.max(0,Math.min(1,e-f)),h=Math.max(0,Math.min(1,t-p)),g=p*i+f;return u+(d[g]*(1-m)*(1-h)+d[g+1]*m*(1-h)+d[g+i]*(1-m)*h+d[g+i+1]*m*h)}return{step:function(e,H){(function(e){R.length=0,z.length=0,P.peakPressure=0,P.contactArea=0;for(let a of e){if(!a.pads.length)continue;let e=0,o=0,s=0,c=0,d=0;for(let t of a.pads)e+=t.x*t.F,o+=t.y*t.F,s+=t.z*t.F,c+=t.F,d=Math.max(d,em(t).rad);if(c<=1e-6)continue;e/=c,o/=c,s/=c;let f=t.props(e,o,s),p=up(f,d*.9);a.params=p,a.props=f,M.sig=p.sigRing,M.beta=p.beta;let g=a.pads.map(e=>({pad:e,...em(e)})),_=Math.max(...g.map(e=>e.rad)),v=1/0,y=-1/0,S=1/0,C=-1/0,E=a.folds||[],D=E.length?Math.max(...E.map(e=>3*Math.max(e.sx,e.sy))):0,O=Math.max(_,D)+3.5*p.sd;for(let e of a.pads){let t=e.u*i-.5,n=e.v*i-.5,r=O/Math.min(e.mmU,e.mmV)+2;v=Math.min(v,t-r),y=Math.max(y,t+r),S=Math.min(S,n-r),C=Math.max(C,n+r)}let N=Math.max(0,Math.floor(v)),L=Math.min(i,Math.ceil(y)+1),B=Math.max(0,Math.floor(S)),V=Math.min(i,Math.ceil(C)+1),H=a.pads[0].mmU*a.pads[0].mmV;for(let e=B;e<V;e++)for(let t=N;t<L;t++){let o=e*i+t;if(!r[o]){k[o]=0;continue}let s=n[o*3],c=n[o*3+1],l=n[o*3+2],u=0;for(let e of a.pads)u+=gp(e,s,c,l);k[o]=u,u>P.peakPressure&&(P.peakPressure=u),u>.5&&(P.contactArea+=H)}let U=Math.max(.6,p.sd/a.pads[0].mmU),W=F(k,A,j,i,N,B,L,V,U);for(let e=W[1];e<W[3];e++)for(let t=W[0];t<W[2];t++){let n=e*i+t;r[n]&&(u[n]-=p.Cd*A[n])}for(let e of a.pads){if(e.kind!==`ring`)continue;let t=.34*Math.tanh(e.F/2.6)*p.soft;if(t<.01)continue;let a=.55*e.b+.22,o=1.5*a;for(let s=W[1];s<W[3];s++)for(let c=W[0];c<W[2];c++){let u=s*i+c;if(!r[u])continue;let d=n[u*3]-e.x,f=n[u*3+1]-e.y,p=n[u*3+2]-e.z,m=d*e.ex[0]+f*e.ex[1]+p*e.ex[2],h=d*e.ey[0]+f*e.ey[1]+p*e.ey[2],g=Math.hypot(m,h)-e.a;if(g>3.2*a+2.4*o||g<-(3.2*a+2.4*o))continue;let _=g/a,v=(Math.abs(g)-2.1*a)/o;l[u]-=t*Math.exp(-.5*_*_)-.3*t*Math.exp(-.5*v*v)}}for(let e of E)for(let t=B;t<V;t++)for(let a=N;a<L;a++){let o=t*i+a;if(!r[o])continue;let s=n[o*3]-e.x,c=n[o*3+1]-e.y,l=n[o*3+2]-e.z,d=s*e.ex[0]+c*e.ex[1]+l*e.ex[2],f=s*e.ey[0]+c*e.ey[1]+l*e.ey[2],p=(d/e.sx)**2+(f/e.sy)**2;p<18&&(u[o]+=e.h*Math.exp(-.5*p))}R.push(W),I(w,64,W[0],W[1],W[2],W[3]);let G=p.Cf+.5*p.Cs,ee=_+3.2*p.sf;v=1/0,y=-1/0,S=1/0,C=-1/0;for(let e of a.pads){let t=(e.u*i-.5)/4,n=(e.v*i-.5)/4,r=ee/(4*Math.min(e.mmU,e.mmV))+2;v=Math.min(v,t-r),y=Math.max(y,t+r),S=Math.min(S,n-r),C=Math.max(C,n+r)}let K=Math.max(0,Math.floor(v)),te=Math.min(256,Math.ceil(y)+1),ne=Math.max(0,Math.floor(S)),re=Math.min(256,Math.ceil(C)+1);for(let e=ne;e<re;e++)for(let t=K;t<te;t++){let n=e*256+t;if(x[n]<.25)continue;let r=b[n*3],i=b[n*3+1],a=b[n*3+2],o=0,s=1/0;for(let e of g){let t=e.pad,n=(r-t.x)**2+(i-t.y)**2+(a-t.z)**2,c=e.s2+p.sf*p.sf;o+=1e3*t.F/(2*Math.PI*c)*Math.exp(-n/(2*c)),n<s&&(s=n)}let c=Math.min(1,Math.max(0,(ee-Math.sqrt(s))/(.2*ee)));m[n]-=G*o*(c*c*(3-2*c)),h[n]=p.wStop}z.push([K,ne,te,re]),I(T,16,K,ne,te,re)}})(H),function(e){let t=1-Math.exp(-e/lp.tauFast),n=1-Math.exp(-e/lp.tauSlow),r=lp.fastShare,d=1-lp.fastShare;for(let e=0;e<4096;e++)w[e]&&(S[e]=1);for(let e=0;e<256;e++)T[e]&&(C[e]=1);for(let e=0;e<64;e++)for(let f=0;f<64;f++){let p=e*64+f;if(!S[p])continue;let m=0;for(let p=e*16;p<e*16+16;p++){let e=p*i;for(let i=f*16;i<f*16+16;i++){let f=e+i,p=u[f],h=a[f]+(r*p-a[f])*t,g=o[f]+(d*p-o[f])*n;a[f]=h,o[f]=g;let _=l[f],v=s[f]+(r*_-s[f])*t,y=c[f]+(d*_-c[f])*n;s[f]=v,c[f]=y;let b=Math.abs(h)+Math.abs(g)+Math.abs(v)+Math.abs(y);b>m&&(m=b)}}if(m<4e-4&&!w[p]){S[p]=0;for(let t=e*16;t<e*16+16;t++){let e=t*i+f*16;a.fill(0,e,e+16),o.fill(0,e,e+16),s.fill(0,e,e+16),c.fill(0,e,e+16)}}}for(let e=0;e<16;e++)for(let i=0;i<16;i++){let a=e*16+i;if(!C[a])continue;let o=0;for(let a=e*16;a<e*16+16;a++){let e=a*256;for(let a=i*16;a<i*16+16;a++){let i=e+a,s=m[i],c=f[i]+(r*s-f[i])*t,l=p[i]+(d*s-p[i])*n;f[i]=c,p[i]=l;let u=Math.abs(c)+Math.abs(l);u>o&&(o=u)}}if(o<4e-4&&!T[a]){C[a]=0;for(let t=e*16;t<e*16+16;t++)f.fill(0,t*256+i*16,t*256+i*16+16),p.fill(0,t*256+i*16,t*256+i*16+16)}}for(let e of R)L(u,i,e),L(l,i,e);for(let e of z)L(m,256,e);w.fill(0),T.fill(0)}(e),N.fill(0),function(){O.fill(0);let e=!1;for(let t=0;t<16;t++)for(let n=0;n<16;n++)if(C[t*16+n]||D[t*16+n]){e=!0;for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++){let i=t+e,a=n+r;i>=0&&i<16&&a>=0&&a<16&&(O[i*16+a]=1)}}if(!e)return;let t=256,n=256,r=0,s=0;for(let e=0;e<16;e++)for(let i=0;i<16;i++)O[e*16+i]&&(t=Math.min(t,i*16),n=Math.min(n,e*16),r=Math.max(r,i*16+16),s=Math.max(s,e*16+16));for(let e=n;e<s;e++)_.fill(0,e*256+t,e*256+r);let c=0;for(let e=0;e<16;e++)for(let t=0;t<16;t++)if(C[e*16+t])for(let n=e*16;n<e*16+16;n++)for(let e=t*16;e<t*16+16;e++){let t=n*256+e,r=0;for(let t=0;t<4;t++){let s=(n*4+t)*i+e*4;for(let e=0;e<4;e++)r+=a[s+e]+o[s+e]}let s=r/16+f[t]+p[t],l=h[t],u=s<0?l*Math.tanh(-s/l):0;_[t]=u,u>c&&(c=u)}P.maxDepth=c;let l=Math.max(1.2,M.sig/.96);F(_,k,A,256,t,n,r,s,l);for(let e=n;e<s;e++)g.fill(0,e*256+t,e*256+r);let u=Math.max(1,t),d=Math.min(255,r),m=Math.max(1,n),b=Math.min(255,s);for(let e=m;e<b;e++)for(let t=u;t<d;t++){let n=e*256+t,r=(k[n+1]+k[n-1]+k[n+256]+k[n-256]-4*k[n])/.9216,i=M.beta*(k[n]+.5*(l*.96)**2*r);g[n]=i>0?i:0}for(let e=0;e<16;e++)for(let t=0;t<16;t++){if(!O[e*16+t])continue;let n=0,r=0;for(let i=e*16;i<e*16+16;i++)for(let e=t*16;e<t*16+16;e++){let t=i*256+e,a=tm(f[t]+p[t],h[t])+g[t],o=Math.abs(a-v[t]);o>n&&(n=o),y[t]=v[t],v[t]=a,(a>1e-5||a<-1e-5)&&(r=1)}D[e*16+t]=r,n>3e-4&&B(t,e)}}(),function(){for(let e=0;e<64;e++)for(let t=0;t<64;t++){let n=e*64+t;if(!S[n]&&!E[n])continue;let l=0,u=0;for(let n=e*16;n<e*16+16;n++){let e=(n-1.5)/4,m=Math.max(0,Math.min(254,Math.floor(e))),g=Math.max(0,Math.min(1,e-m));for(let e=t*16;e<t*16+16;e++){let t=n*i+e;if(!r[t]){d[t]=0;continue}let _=a[t]+o[t],v=s[t]+c[t];if(_!==0){let t=(e-1.5)/4,n=Math.max(0,Math.min(254,Math.floor(t))),r=Math.max(0,Math.min(1,t-n)),i=m*256+n,a=(1-r)*(1-g),o=r*(1-g),s=(1-r)*g,c=r*g,l=(f[i]+p[i])*a+(f[i+1]+p[i+1])*o+(f[i+256]+p[i+256])*s+(f[i+256+1]+p[i+256+1])*c,u=h[i]*a+h[i+1]*o+h[i+256]*s+h[i+256+1]*c;v+=tm(_+l,u)-tm(l,u)}let y=Math.abs(v-d[t]);y>u&&(u=y),d[t]=v,(v>1e-5||v<-1e-5)&&(l=1)}}E[n]=l,(u>3e-4||!l&&!S[n]&&u>0)&&(N[n]=1)}}(),V.length=0;for(let e=0;e<64;e++)for(let t=0;t<64;t++){let n=N[e*64+t];if(!n)for(let r=-1;r<=1&&!n;r++)for(let i=-1;i<=1;i++){let a=e+r,o=t+i;if(a>=0&&a<64&&o>=0&&o<64&&N[a*64+o]===1){n=2;break}}n&&V.push(e*64+t)}return P},sample:H,sampleOut:(e,t)=>H(e*i-.5,t*i-.5),reset:function(){for(let e of[a,o,s,c,l,u,d,f,p,m,g,_,v,y,S,C,w,T,E,D])e.fill(0);h.fill(3)},W1:v,d0:d,fineOn:E,changedList:V,TILE:16,TILES:64,LATTICE:i,S1:256,STR:4,diag:P}}var rm=2048;function im({maps:e,response:t}){let n=e.height.cpu,r=new Float32Array(rm*rm),i=new Float32Array(rm*rm),a=new Uint8Array(4096),o=t.S1,s=t.STR,c=new Int32Array(32),l=new Float32Array(32),u=new Int32Array(32),d=new Float32Array(32),f=[];function p(e){let a=e%64,f=e/64|0,p=t.W1,m=t.d0;for(let e=0;e<32;e++){let t=(a*32+e)*.5-.25,n=(t-1.5)/s,r=Math.max(0,Math.min(o-2,Math.floor(n)));c[e]=r,l[e]=Math.max(0,Math.min(1,n-r));let i=Math.max(0,Math.min(hp-2,Math.floor(t)));u[e]=i,d[e]=Math.max(0,Math.min(1,t-i))}for(let e=0;e<32;e++){let t=f*32+e,h=t*.5-.25,g=(h-1.5)/s,_=Math.max(0,Math.min(o-2,Math.floor(g))),v=Math.max(0,Math.min(1,g-_)),y=Math.max(0,Math.min(hp-2,Math.floor(h))),b=Math.max(0,Math.min(1,h-y)),x=_*o,S=y*hp,C=t*rm;for(let e=0;e<32;e++){let t=a*32+e,s=x+c[e],f=l[e],h=p[s]+(p[s+1]-p[s])*f,g=h+(p[s+o]+(p[s+o+1]-p[s+o])*f-h)*v,_=S+u[e],y=d[e],w=m[_]+(m[_+1]-m[_])*y,T=w+(m[_+hp]+(m[_+hp+1]-m[_+hp])*y-w)*b;n[C+t]=r[C+t]+i[C+t]+g+T}}}return{persist:r,lesion:i,markRect:function(e,t,n,r){let i=Math.max(0,Math.floor(e/32)),o=Math.min(63,Math.floor((n-1)/32)),s=Math.max(0,Math.floor(t/32)),c=Math.min(63,Math.floor((r-1)/32));for(let e=s;e<=c;e++)for(let t=i;t<=o;t++)a[e*64+t]=1},compose:function(){f.length=0;for(let e of t.changedList)a[e]||f.push(e);for(let e=0;e<a.length;e++)a[e]&&(f.push(e),a[e]=0);if(!f.length)return 0;for(let t of f){p(t);let n=t%64,r=t/64|0;e.commitHeight(n*32,r*32,n*32+32,r*32+32)}return f.length},reset:function(){r.fill(0),i.fill(0),n.fill(0),e.commitAllHeight()},size:rm}}var am=Math.PI;function om(e,t,n){if(e<=0)return 0;if(n<=1e-12)return e/t;let r=Math.min(e/t,Math.cbrt(e/n));for(let i=0;i<12;i++){let i=(t*r+n*r*r*r-e)/(t+3*n*r*r);if(r-=i,Math.abs(i)<1e-7)break}return r}var sm=(e,t)=>am*e*e*t/3;function cm(e,t,n,r=t){return e>=0?t*e:n<=1e-9?0:-n*Math.tanh(-r*e/n)}function lm(e,t,n,r){let i=t.V0+cm(e-n,t.Cw,t.Vsq,t.Cc);if(!t.hasCap)return i;let a=om(e-r,t.kc,t.kc3);return i+sm(t.a,a)}function um(e,t,n,r,i){if(e<=0)return 0;let a=2*r*n/t;if(e<=a)return 0;let o=a/e,s=1-4/3*o+o*o*o*o/3;return am*t*t*t*t*e/(8*i*n)*s}function dm(e,t,n,r){if(e<=0)return 0;let i=e*Math.max(t,(t*t+n*n)/(2*Math.max(n,.001)))/(2*r),a=.75*e*(t/r)*(t/r);return Math.min(i,a)}var fm=[`keratin`,`sebum`,`pus`,`blood`,`serum`],pm={keratin:{tauY:3,mu:.02,rho:1.1},sebum:{tauY:.05,mu:4e-5,rho:.92},pus:{tauY:.02,mu:2e-4,rho:1.03},blood:{tauY:0,mu:4e-6,rho:1.06},serum:{tauY:0,mu:15e-7,rho:1}},$={SEBUM:0,PUS:1,BLOOD:2,SERUM:3,WATER:4},mm={HORN:0,SEBUM:1,HAIR:2,PEARL:3,CORE:4,PUS:5};function hm(e){return e.keratin+e.sebum+e.pus+e.blood+e.serum}function gm(e,t={}){let n=hm(e);if(n<=1e-9)return t.V=0,t.tauY=0,t.mu=pm.serum.mu,t.rho=1,t;let r=0,i=0,a=0;for(let t of fm){let o=e[t]/n;if(o<=0)continue;let s=pm[t];r+=t===`keratin`?s.tauY*o**1.5:s.tauY*o,i+=o*Math.log(s.mu),a+=o*s.rho}return t.V=n,t.tauY=r,t.mu=Math.exp(i),t.rho=a,t}var _m={0:1,1:1.3,2:.95,3:.75,4:.6},eh=Math.PI,th=[`keratin`,`sebum`,`pus`,`blood`,`serum`];function nh(e,t){return{kind:e,x:t.x||0,y:t.y||0,R:t.R,L:t.L,open:!0,tauMul:t.tauMul??1,plugLen:t.plugLen||0,plugRem:t.plugLen||0,oxid:t.oxid||0,extruded:0,emitted:0,flow:0,speed:0,p:0,drive:0}}function rh(e,t,n=0){let r={V0:e.V0,Cw:e.Cw,Cc:e.Cc,Vsq:e.Vsq,hasCap:e.hasCap,a:e.a,kc:e.kc,kc3:e.kc3},i={id:n,type:e.type,spec:e,cav:r,x:t.x,y:t.y,z:t.z,nx:t.nx,ny:t.ny,nz:t.nz,ex:t.ex,ey:t.ey,tu:t.tu||[1,0,0],tv:t.tv||[0,1,0],u:t.u,v:t.v,mmU:t.mmU,mmV:t.mmV,region:t.region||``,content:{...e.content},exits:[],Vf:0,Vf0:0,P:e.pRest,S:0,pCap:0,sigmaCap:0,tEff:e.cap.t,H:0,Htarget:0,capD:0,wallD:0,capOpen:!1,wallOpen:!1,leaked:0,emittedTotal:0,bloodTotal:0,inflam:e.inflam,react:0,dmg:0,bruise:0,swell:e.swell||0,wound:{open:!1,t0:0,clot:0,bleed:0,scab:0,hits:0},pain:0,active:!0,sleepT:0,age:0,sources:[],events:[],vis:null,dirty:!0,drained:!1,freed:!1,pearlOut:!1};if(e.pore){let t=e.pore,n=(t.plug||0)*t.L;i.exits.push(nh(`pore`,{x:t.x,y:t.y,R:t.R,L:t.L,tauMul:t.tauMul,plugLen:n,oxid:t.oxid}))}return i.Vf=hm(i.content),i.Vf0=i.Vf,e.hasCap&&(i.H=om(Math.max(0,e.pRest),e.kc,e.kc3),i.tEff=e.cap.t/(1+i.H/e.a*(i.H/e.a))),i.vis={dome:0,domeRad:0,bump:0,bumpRad:0,crater:0,craterRad:0,erythema:0,edema:0,bruiseFresh:0,bruiseOld:0,content:0,pus:0,blood:0,capThin:0,plug:0,plugX:0,plugY:0,plugRad:0,scab:0,abrasion:0,abrasionRad:0,haloRad:0},ig(i,0),i}function ih(e,t,n=[0,0,0]){return n[0]=e.x+e.ex[0]*t.x+e.ey[0]*t.y,n[1]=e.y+e.ex[1]*t.x+e.ey[1]*t.y,n[2]=e.z+e.ex[2]*t.x+e.ey[2]*t.y,n}var ah={};function oh(e,t,n){let r=0;for(let i of e.exits)i.open&&(r+=ch(i,t-i.p,n));return e.wallOpen&&(r+=sh*Math.max(0,t-.8)),r}var sh=1.2;function ch(e,t,n){if(t<=0)return 0;let r=e.plugRem,i=e.plugLen>0?n.tauY:n.tauY*e.tauMul,a=e.L>0?J(r/e.L):0,o=e.plugLen===0&&e.kind===`pore`?Math.min(e.L,Math.max(.3,n.V/(eh*e.R*e.R))):e.L,s=pm.keratin.tauY*e.tauMul*a+i*(1-a),c=Math.exp(a*Math.log(pm.keratin.mu)+(1-a)*Math.log(n.mu));return function(e,t,n,r,i){if(e<=0||t<=0)return 0;let a=2*r*n/t;if(e<=a)return 0;let o=am*t*t,s=a,c=e;for(let a=0;a<40;a++){let a=.5*(s+c),l=um(a,t,n,r,i);if(a+l/o*15e-7*(l/o)<e?s=a:c=a,c-s<1e-7*e)break}return um(.5*(s+c),t,n,r,i)}(t,e.R,o,s,c)}var lh={keratin:0,sebum:0,pus:0,blood:0,serum:0};function uh(e,t,n){for(let e of th)lh[e]=0;let r=e.content,i=n;if(t.plugRem>0){let e=eh*t.R*t.R,n=Math.min(i,e*t.plugRem),a=n;for(let e of[`keratin`,`sebum`]){let t=Math.min(r[e],a);r[e]-=t,lh[e]+=t,a-=t}let o=n-a;t.plugRem=Math.max(0,t.plugRem-n/e),t.extruded+=o/e,i-=o,a>1e-12&&(t.plugRem=0,i-=0)}if(i>1e-12){let e=hm(r);if(e>1e-12){let n=Math.min(1,i/e);for(let e of th){let t=r[e]*n;r[e]-=t,lh[e]+=t}t.plugLen===0&&t.tauMul>0&&ah.tauY*t.tauMul>.3&&(t.extruded+=n*e/(eh*t.R*t.R))}}return lh}function dh(e,t){let n=.65*t.cav.a,{x:r,y:i,z:a,ex:o,ey:s}=t,c=gp(e,r,i,a);return c+=gp(e,r+o[0]*n,i+o[1]*n,a+o[2]*n),c+=gp(e,r-o[0]*n,i-o[1]*n,a-o[2]*n),c+=gp(e,r+s[0]*n,i+s[1]*n,a+s[2]*n),(c+=gp(e,r-s[0]*n,i-s[1]*n,a-s[2]*n))*.2}function fh(e,t,n){e.age+=t,e.sources.length=0,e.events.length=0;let r=e.spec,i=n.pads||[],a=0,o=0,s=0;for(let t of i){let n=e.x-t.x,i=e.y-t.y,c=e.z-t.z,l=3*Math.max(t.a,t.b||t.a)+(t.kind===`ring`?2*t.b:0)+4.5*(t.reach||3)+2*r.sigmaM+e.cav.a+4;n*n+i*i+c*c>l*l||(a+=_p(t,e.x,e.y,e.z,r.sigmaM),o+=dh(t,e),s=Math.max(s,gp(t,e.x,e.y,e.z)))}e.S=a,e.pCap=o;let c=r.kappa*a;for(let t of e.exits){let n=0;if(i.length){let r=e.x+e.ex[0]*t.x+e.ey[0]*t.y,a=e.y+e.ex[1]*t.x+e.ey[1]*t.y,o=e.z+e.ex[2]*t.x+e.ey[2]*t.y;for(let e of i)n+=gp(e,r,a,o)}t.p=n}let l=a>.3||o>.3,u=e.cav;e.Vf=hm(e.content),gm(e.content,ah);let d=e.exits.some(e=>e.open)||e.wallOpen,f=u.hasCap&&!e.capOpen,p=f?u:{...u,hasCap:!1},m=function(e,t,n,r){if(lm(0,t,n,r)>=e)return 0;let i=0,a=Math.max(20,n+r+10);for(;lm(a,t,n,r)<e&&a<2e4;)a*=2;for(let o=0;o<46;o++){let o=.5*(i+a);if(lm(o,t,n,r)<e?i=o:a=o,a-i<1e-5*Math.max(1,a))break}return .5*(i+a)}(e.Vf,p,c,o),h=0;if(d&&m>1e-4&&e.Vf>1e-9){let n=0,r=m;for(let i=0;i<26;i++){let i=.5*(n+r);lm(i,p,c,o)+t*oh(e,i,ah)-e.Vf<0?n=i:r=i}let i=.5*(n+r),a=0;for(let n of e.exits)n.open?(n.flow=ch(n,i-n.p,ah),a+=n.flow*t):n.flow=0;let s=e.wallOpen?sh*Math.max(0,i-.8)*t:0;a+=s;let l=e.Vf*.9999,u=a>l?l/a:1;for(let n of e.exits)!n.open||n.flow<=0||ph(e,n,n.flow*t*u,t);s>0&&function(e,t){let n=hm(uh(e,{plugRem:0,plugLen:0,R:1,tauMul:0,extruded:0},t));e.leaked+=n,e.inflam=Math.min(1,e.inflam+.9*n/Math.max(.5,e.cav.V0)),e.swell=Math.min(1.4,e.swell+.7*n/Math.max(.5,e.cav.V0+1)),e.dirty=!0}(e,s*u),m=i,h=a/t}else for(let t of e.exits)t.flow=0,t.speed=0;e.P=m;let g=0;if(f){g=om(Math.max(0,m-o),u.kc,u.kc3);let i=1-Math.exp(-t/.11);e.H+=(g-e.H)*i,e.tEff=r.cap.t/(1+e.H/u.a*(e.H/u.a));let a=r.cap.t/(1+g/u.a*(g/u.a)),s=dm(Math.max(0,m-o),u.a,g,a);e.sigmaCap=s;let c=s/r.cap.uts;c>.45?e.capD+=t/.4*c**7:e.capD>0&&(e.capD=Math.max(0,e.capD-t*.00625)),e.capD>=1&&function(e,t,n){e.capOpen=!0,e.capD=1;let r=e.spec,i=e.cav.a,a=t.rng,o=J(i*(.14+.1*(a?a.next():.5)),.1,.9),s=mh(e,`cap`,{x:r.weak.x,y:r.weak.y,R:o,L:Math.max(.03,e.tEff),tauMul:1});s.grow=!0,hh(e,t.time||0),e.dmg=Math.min(1,e.dmg+.05),e.events.push({type:`capRupture`,lesion:e.id,pressure:n,radius:o}),e.dirty=!0}(e,n,m)}else e.H+=(0-e.H)*(1-Math.exp(-t/.11)),e.sigmaCap=0;if(!e.wallOpen&&r.rupP>0&&e.Vf>1e-6){let i=m/r.rupP;i>.5?e.wallD+=t/.6*i**7:e.wallD>0&&(e.wallD=Math.max(0,e.wallD-t/300)),e.wallD>=1&&function(e,t,n){e.wallOpen=!0,e.wallD=1,e.dmg=Math.min(1,e.dmg+.38);let r=e.spec;e.inflam=Math.min(1,e.inflam+.45),e.react=Math.min(1,e.react+.8),e.swell=Math.min(1.4,e.swell+.35),e.bruiseSrc=Math.min(1,(e.bruiseSrc||0)+.6*r.vasc),e.events.push({type:`wallRupture`,lesion:e.id,pressure:n}),e.dirty=!0}(e,n,m)}return function(e,t,n,r){let i=e.spec,a=Math.min(4,Math.max(0,e.S-42)/42);a>0&&(e.dmg=Math.min(1,e.dmg+t*.012*a*a),e.react=Math.min(1,e.react+t*.12*a));let o=J(e.S/60),s=J(i.tender*(.25+e.inflam)*o*1.3+(e.wound.open?.15*e.pCap/40:0)+(e.capOpen?.12:0));e.pain+=(s-e.pain)*(1-Math.exp(-t/.25)),e.react=Math.max(0,e.react-t/40);let c=e.bruiseSrc||0,l=J(e.dmg*i.vasc*1.5+c);e.bruise+=(l-e.bruise)*(1-Math.exp(-t/14)),e.hair&&e.hair.freed?e.inflam=Math.max(.03,e.inflam-t/120):e.inflam>i.inflam&&(e.inflam=Math.max(i.inflam,e.inflam-t/900)),e.swell>0&&(e.swell=Math.max(0,e.swell-t/700))}(e,t,n,s),function(e,t,n,r){let i=e.wound,a=e.spec;if(!i.open){i.bleed=0;return}if(i.bed=X(.55,.95,e.Vf0<.06?1:J(1-e.Vf/e.Vf0)),i.bed<.02&&!i.tb){i.bleed=0,i.clot=0;return}(i.tb===void 0||i.tb===null||i.tb===0)&&(i.tb=n.time||.001);let o=(n.time||0)-i.tb,s=n.pads&&n.pads.length,c=e.pCap+(r||0)*.6,l=1-X(1.8,9.9,c),u=a.angioma?110:22,d=Math.exp(-(o-i.hits)/u),f=eh*Math.max(.3,e.cav.a)**2,p=(a.angioma?1.6:.05)*(f/3)**.7*a.vasc*(.25+4*e.dmg+(e.wallOpen?.8:0))*d*l*i.bed;if(s&&c>13.5&&(p=0),i.clot=1-d,i.bleed=p,p>1e-5){let n=p*t;e.bloodTotal+=n,e.sources.push({lesion:e.id,exit:-1,form:`ooze`,strand:-1,kind:$.BLOOD,mix:.1,volume:n,rate:p,speed:3,radius:Math.max(.15,.25*e.cav.a),oxid:0,extruded:0,comp:{keratin:0,sebum:0,pus:0,blood:n,serum:0},pos:ih(e,e.exits.find(e=>e.kind!==`pore`&&e.open)||{x:0,y:0},[0,0,0]),n:[e.nx,e.ny,e.nz]})}d<.12&&p<.004&&(i.scab=Math.min(1,i.scab+t/240)),i.scab>.02&&r>8&&(i.scab=Math.max(0,i.scab-t*.3))}(e,t,n,s),function(e){let t=e.spec;if(e.drained)return;let n=hm(e.content);e.exits.some(e=>e.open&&e.emitted>0)&&n<.04*Math.max(e.Vf0,.05)&&(e.drained=!0,e.events.push({type:`drained`,lesion:e.id}),!e.wound.open&&(e.capOpen||t.pore)&&hh(e,0))}(e),ig(e,t),e.activeNow=l||h>0||e.wound.open||e.react>.01||Math.abs(e.H-g)>.001||e.capD>.002,e.activeNow}function ph(e,t,n,r){if(n<=1e-12)return;let i=uh(e,t,n),a=hm(i);if(a<=1e-12)return;let o=eh*t.R*t.R,s=t.flow/o;t.speed=s,t.emitted+=a,e.emittedTotal+=a;let c=function(e){let t=hm(e);if(t<=0)return{kind:$.SERUM,mix:0};let n=e.blood/t,r=e.pus/t,i=(e.sebum+e.keratin)/t,a=e.serum/t;return n>.55?{kind:$.BLOOD,mix:Math.min(1,a/Math.max(1e-6,n+a))}:r>.3?{kind:$.PUS,mix:Math.min(1,n/Math.max(1e-6,r+n))}:i>.4?{kind:$.SEBUM,mix:0}:a>.5?{kind:$.SERUM,mix:0}:{kind:$.PUS,mix:Math.min(1,n/Math.max(1e-6,r+n+1e-6))}}(i),l=ah.tauY*(t.plugLen>0||t.plugRem>0?Math.max(1,t.tauMul):t.tauMul)>.25||i.keratin/a>.45,u=i.pus/a>.4,d=`jet`;l?d=`paste`:(s<35||i.pus/a>.3||(i.sebum+i.keratin)/a>.5)&&(d=`thread`);let f={lesion:e.id,exit:e.exits.indexOf(t),form:d,strand:l?i.keratin/a>.5?mm.HORN:mm.SEBUM:u&&d===`thread`?mm.PUS:-1,kind:c.kind,mix:c.mix,volume:a,rate:a/r,speed:s,radius:t.R,oxid:t.oxid,extruded:t.extruded,comp:{keratin:i.keratin,sebum:i.sebum,pus:i.pus,blood:i.blood,serum:i.serum},pos:ih(e,t,[0,0,0]),n:[e.nx,e.ny,e.nz]};e.sources.push(f),e.bloodTotal+=i.blood,e.dirty=!0}function mh(e,t,n){let r=nh(t,n);return r.p=0,e.exits.push(r),r}function hh(e,t){let n=e.wound;n.open||(n.open=!0,n.t0=t,n.clot=0,n.scab=0,n.hits=0,n.tb=0,n.bed=0)}function gh(e,t=.5,n=0){let r=e.wound;r.open&&(r.hits=Math.max(0,n-(r.tb||n)-(1-t)*18),r.scab=Math.max(0,r.scab-t),e.dirty=!0)}function _h(e,t,n,r,i,a={}){let o=e.spec,s=e.cav.a,c=Math.hypot(t,n),l={ok:!1,opened:!1,hit:c<s*1.05};e.dmg=Math.min(1,e.dmg+.06+.05*(1-Math.min(1,c/Math.max(s,.2)))),e.react=Math.min(1,e.react+.25),hh(e,a.time||0);let u=Math.max(.12,o.depth*.9);if(c<s*1.05&&r>=Math.min(u,o.cap.t+.05)&&!e.exits.some(e=>e.kind!==`pore`&&e.open&&Math.hypot(e.x-t,e.y-n)<i)){let a=J(i*.5,.1,.45),s=mh(e,`track`,{x:t,y:n,R:a,L:o.hasCap&&!e.capOpen?Math.max(.05,e.tEff):Math.max(.15,Math.min(o.depth,r)),tauMul:1});s.p=0;let c=eg(e);c&&!c.freed&&(c.exposed=!0,c.exit=e.exits.indexOf(s)),l.ok=!0,l.opened=!0,e.events.push({type:`puncture`,lesion:e.id,x:t,y:n,radius:a}),o.hasCap&&!e.capOpen&&(e.capOpen=!0,e.capD=1)}else l.ok=!0;return e.dirty=!0,l}function eg(e){let t=e.spec.solid;return!t||t.kind!==`hair`?null:e.hair||={L:t.L,pulled:0,exposed:!1,freed:!1,exit:-1}}function tg(e){let t=eg(e);return t&&t.exposed&&!t.freed?t.L-t.pulled:0}function ng(e,t){return!t||!t.open||t.kind!==`pore`?0:t.plugRem>.02?t.plugRem:(gm(e.content,ah),ah.tauY*t.tauMul<=.25?0:Math.min(t.L,hm(e.content)/(eh*t.R*t.R)))}function rg(e,t,n,r,i={}){let a=e.exits[t],o={moved:0,freed:!1,friction:0,ok:!1},s=ng(e,a);if(s<=.02)return o;let c=eh*a.R*a.R,l=.011*Math.max(.6,a.tauMul)*2*eh*a.R*s+.2*c*s;if(o.friction=l,o.ok=!0,n<l||r<=0)return o;let u=Math.min(r,s),d=i.dt||1/60;gm(e.content,ah);let f=a.flow;a.flow=u*c/Math.max(d,.001),ph(e,a,u*c,d),a.flow=f,o.moved=u,a.p=0,e.dmg=Math.min(1,e.dmg+.01*u*(1+4*(a.R/.35))),e.react=Math.min(1,e.react+.05*u);let p=a.plugRem>.02?a.plugRem<=1e-4:u>=s-1e-6||hm(e.content)<.03*Math.max(e.Vf0,.05);return a.plugRem<=1e-4&&(a.plugRem=0,a.plugLen=0),p&&(o.freed=!0,e.events.push({type:`plugOut`,lesion:e.id})),e.dirty=!0,o}function ig(e,t){let n=e.spec,r=e.vis,i=e.cav,a=hm(e.content),o=J(a/Math.max(e.Vf0,.02),0,1.2),s=i.a;r.dome=e.H,r.domeRad=s;let c=.35+.65*J(o);r.bump=n.bump.H*c*(1+.35*e.swell)+.35*e.swell*Math.min(1,s/3),r.bumpRad=n.bump.rad;let l=J(1-o);if(r.crater=e.capOpen||e.drained?l*Math.min(.28,.1+.05*s)*(n.depth>.3?1:.5):0,r.craterRad=s*.85,n.type===`comedoneOpen`||n.type===`filament`){let t=e.exits[0];r.crater=0,t&&(r.holeOpen=+(t.plugRem===0&&t.extruded>.2))}let u=e.inflam;r.erythema=J(.1+.9*u+.5*e.react)*(.5+.5*n.vasc),r.edema=J(.8*u*(.4+.6*J(o))+.6*e.swell),r.bruiseFresh=J(e.bruise),r.bruiseOld=0,r.haloRad=n.halo*(1+.45*e.swell);let d=Math.max(a,1e-9),f=J((e.content.pus+.35*e.content.serum)/d),p=J(e.content.blood/d),m=J(1-e.tEff/Math.max(n.cap.t,.001)*.6-(n.hasCap?0:.25));r.capThin=n.hasCap?J(.25+.55*(1-n.cap.t/.2)+.35*(e.H/Math.max(s,.5))+.25*e.capD):J(.1+.5*m*(n.depth<.6?1:.2)),r.content=J(J(o)*(n.hasCap?.35+.65*n.ripe:n.depth<.7?.6:.12)*(1-.5*X(.25,.9,n.depth))),r.pus=f,r.blood=p;let h=0,g=0,_=e.exits[0];if(_&&_.kind===`pore`){g=_.R;let t=J(a/Math.max(e.Vf0,.02));h=_.oxid*J(1-_.extruded/(.6+1.4*_.R))*X(.02,.2,t),(n.type===`pustule`||n.type===`epidermoid`||n.type===`comedoneOpen`||n.type===`filament`||n.type===`hyperplasia`)&&(r.plugX=_.x,r.plugY=_.y)}r.plug=h,r.plugRad=g,r.scab=e.wound.scab,r.abrasion=e.wound.open?J(.14+(.41+.4*(1-e.wound.clot))*(e.wound.bed||0))*(1-.8*e.wound.scab):0,r.abrasionRad=e.capOpen||e.exits.some(e=>e.kind===`track`)?s*.9:Math.max(.25,(_?_.R:.25)*1.6)}var ag=e=>Math.round(J(e)*255),og=[`dome`,`bump`,`crater`,`erythema`,`edema`,`bruiseFresh`,`content`,`pus`,`blood`,`capThin`,`plug`,`scab`,`abrasion`],sg={dome:.004,bump:.01,crater:.01,erythema:.01,edema:.01,bruiseFresh:.01,content:.01,pus:.01,blood:.01,capThin:.01,plug:.01,scab:.01,abrasion:.01};function cg({maps:e,layers:t,marks:n=null}){let r=t.lesion,i=e.dynCpu,a=new Map;function o(e){let t=a.get(e.id),n=e.vis;if(!t)return!0;for(let e of og)if(Math.abs(n[e]-t[e])>sg[e])return!0;return!1}return{paint:function(s,c=!1){return!c&&!o(s)?!1:(function(e){let n=e.vis,i=Math.max(n.domeRad,n.bumpRad,n.craterRad)*1.04+.1,a=e.mmU*.5,o=e.mmV*.5,s=e.u*2048,c=e.v*2048,l=Math.ceil(i/a)+1,u=Math.ceil(i/o)+1,d=Math.max(0,Math.floor(s-l)),f=Math.min(2047,Math.ceil(s+l)),p=Math.max(0,Math.floor(c-u)),m=Math.min(2047,Math.ceil(c+u)),h=Math.max(n.domeRad,.05),g=Math.max(n.bumpRad,.05),_=Math.max(n.craterRad,.05);for(let e=p;e<=m;e++){let t=(e+.5-c)*o,i=e*2048;for(let e=d;e<=f;e++){let o=(e+.5-s)*a,c=o*o+t*t,l=0;if(c<h*h&&n.dome>1e-4){let e=1-c/(h*h);l+=n.dome*e*e}if(c<g*g&&n.bump>1e-4){let e=1-c/(g*g);l+=n.bump*e*e}if(c<_*_&&n.crater>1e-4){let e=1-c/(_*_);l-=n.crater*e*e}r[i+e]=l}}t.markRect(d,p,f+1,m+1)}(s),function(t){let r=t.vis,a=t.mmU,o=t.mmV,s=t.u*1024,c=t.v*1024,l=Math.max(r.haloRad,.3),u=Math.max(r.domeRad,.2),d=l*1.05,f=Math.ceil(d/a)+1,p=Math.ceil(d/o)+1,m=Math.max(0,Math.floor(s-f)),h=Math.min(1023,Math.ceil(s+f)),g=Math.max(0,Math.floor(c-p)),_=Math.min(1023,Math.ceil(c+p)),v=t._harm||=function(e){let t=t=>(Math.sin(e*12.9898+t*78.233)*43758.5453%1+1)%1;return[t(1)*6.283,t(2)*6.283,t(3)*6.283]}(t.id);t.exits[0];let y=function(e,t,n,r,i){let a=t*(e.ex[0]*e.tu[0]+e.ex[1]*e.tu[1]+e.ex[2]*e.tu[2])+n*(e.ey[0]*e.tu[0]+e.ey[1]*e.tu[1]+e.ey[2]*e.tu[2]),o=t*(e.ex[0]*e.tv[0]+e.ex[1]*e.tv[1]+e.ex[2]*e.tv[2])+n*(e.ey[0]*e.tv[0]+e.ey[1]*e.tv[1]+e.ey[2]*e.tv[2]);return[a/r,o/i]}(t,r.plugX||0,r.plugY||0,a,o),b=s+y[0],x=c+y[1],S=Math.max(r.plugRad,.08)*1.25,C=Math.max(r.abrasionRad,.15),w=i[0],T=i[1],E=i[2],D=i[3],O=u*1.08;for(let e=g;e<=_;e++){let t=(e+.5-c)*o;for(let i=m;i<=h;i++){let c=(i+.5-s)*a,d=Math.sqrt(c*c+t*t),f=(e*1024+i)*4,p=Math.atan2(t,c),m=1+.12*Math.sin(2*p+v[0])+.09*Math.sin(3*p+v[1])+.06*Math.sin(5*p+v[2]),h=1-X(.2,1,d/l),g=ag(r.erythema*h*h),_=g;if(n){n.eryL[f>>2]=g;let e=ag(n.layer[f>>2]);e>_&&(_=e)}w[f]=_;let y=1-X(.1,.95,d/(.9*l*m));w[f+1]=ag(r.bruiseFresh*y),w[f+2]=0,w[f+3]=ag(r.edema*(1-X(.35,1,d/(1.3*Math.max(r.bumpRad,u)))));let k=1-X(.7,1,d/O),A=1-Math.min(1,d/O)**4;T[f]=ag(r.content*A*k),T[f+1]=ag(r.pus*k),T[f+2]=ag(r.blood*k),T[f+3]=ag(r.capThin*(1-.45*(d/O)**2)*k);let j=Math.hypot((i+.5-b)*a,(e+.5-x)*o);E[f]=ag(r.plug*(1-X(.55*S,S,j)));let M=d/(C*m),N=1-X(.7,1,M);E[f+1]=ag(r.scab*N),D[f+2]=ag(r.abrasion*(1-X(.55,1,M)))}}for(let t=0;t<4;t++)e.commitDyn(t,m,g,h+1,_+1)}(s),function(e){let t=a.get(e.id)||{};for(let n of og)t[n]=e.vis[n];a.set(e.id,t)}(s),!0)},clear:function(){r.fill(0),a.clear()},changed:o}}var lg=1024,ug=lg/16;function dg({maps:e,surface:t}){let n=new Float32Array(lg*lg),r=new Uint8Array(lg*lg),i=e.dynCpu[0],a=new Uint8Array(4096),o=0;function s(t,a,o,s){t=Math.max(0,t),a=Math.max(0,a),o=Math.min(1023,o),s=Math.min(1023,s);for(let e=a;e<=s;e++)for(let a=t;a<=o;a++){let t=e*lg+a,o=Math.round(Math.min(1,n[t])*255),s=r[t];i[t*4]=o>s?o:s}e.commitDyn(0,t,a,o+1,s+1)}return{layer:n,eryL:r,press:function(e,r){if(e.kind===`point`||e.F<.4)return;let i=t.frame(e.u,e.v);if(!i)return;let o=e.kind===`ring`,c=o?e.a+2*e.b+.6:Math.max(e.a,e.b)*1.25,l=i.mmU||e.mmU,u=i.mmV||e.mmV,d=e.u*lg,f=e.v*lg,p=Math.ceil(c/l)+1,m=Math.ceil(c/u)+1,h=Math.max(0,Math.floor(d-p)),g=Math.min(1023,Math.ceil(d+p)),_=Math.max(0,Math.floor(f-m)),v=Math.min(1023,Math.ceil(f+m)),y=.3*Math.min(1.5,e.F/4)*r;for(let t=_;t<=v;t++){let r=(t+.5-f)*u;for(let a=h;a<=g;a++){let s=(a+.5-d)*l,c=s*i.tux+r*i.tvx,u=s*i.tuy+r*i.tvy,f=s*i.tuz+r*i.tvz,p=c*e.ex[0]+u*e.ex[1]+f*e.ex[2],m=c*e.ey[0]+u*e.ey[1]+f*e.ey[2],h;if((h=o?Math.abs(Math.hypot(p,m)-e.a)/(1.6*e.b+.3):Math.hypot(p/e.a,m/e.b))>=1)continue;let g=1-h,_=g*g*(3-2*g),v=t*lg+a,b=n[v]+y*_;n[v]=b>.72?.72:b}}for(let e=Math.floor(_/16);e<=Math.floor(v/16);e++)for(let t=Math.floor(h/16);t<=Math.floor(g/16);t++)a[e*ug+t]=1;s(h,_,g,v)},step:function(e){if((o+=e)<.25)return;let t=Math.exp(-o/45);o=0;for(let e=0;e<a.length;e++){if(!a[e])continue;let r=e%ug,i=e/ug|0,o=0;for(let e=i*16;e<i*16+16;e++)for(let i=r*16;i<r*16+16;i++){let r=e*lg+i,a=n[r];a<=0||((a*=t)<.004&&(a=0),n[r]=a,a>o&&(o=a))}s(r*16,i*16,r*16+16-1,i*16+16-1),o===0&&(a[e]=0)}},reset:function(){n.fill(0),r.fill(0),a.fill(0),o=0},compose:s}}var fg=1024,pg=fg/16,mg={[$.SEBUM]:3,[$.PUS]:1,[$.BLOOD]:2,[$.SERUM]:0,[$.WATER]:0},hg=[0,85,170,255],gg=[1/18,1/80,1/38,.0025],_g=[.012,.012,.012,.006],e_=e=>Math.max(0,Math.min(255,Math.round(e*255)));function t_({maps:e,surface:t}){let n=new Float32Array(fg*fg),r=new Uint8Array(fg*fg),i=e.dynCpu[2],a=new Uint8Array(4096),o=new Uint8Array(4096),s=0;function c(e){let t=n[e];i[e*4+2]=e_(t),i[e*4+3]=t>.004?hg[r[e]]:0}function l(t){let n=t%pg,r=t/pg|0;e.commitDyn(2,n*16,r*16,n*16+16,r*16+16)}function u(){for(let e=0;e<o.length;e++)o[e]&&(o[e]=0,l(e))}return{th:n,cat:r,stamp:function(e,i,s,l,u){if(!(l>.004))return;let d=t.frame(e,i);if(!d)return;let f=d.mmU||.24,p=d.mmV||.24,m=Math.min(4,Math.max(.1,s)),h=e*fg,g=i*fg,_=m/f,v=m/p,y=Math.max(0,Math.floor(h-_-1)),b=Math.min(1023,Math.ceil(h+_+1)),x=Math.max(0,Math.floor(g-v-1)),S=Math.min(1023,Math.ceil(g+v+1)),C=mg[u]??0;for(let e=x;e<=S;e++){let t=(e+.5-g)/v;for(let i=y;i<=b;i++){let a=(i+.5-h)/_,o=Math.sqrt(a*a+t*t);if(o>=1.15)continue;let s=l*(1-X(.45,1,o)),u=e*fg+i;s>n[u]&&(n[u]=s,r[u]=C,c(u))}}for(let e=Math.floor(x/16);e<=Math.floor(S/16);e++)for(let t=Math.floor(y/16);t<=Math.floor(b/16);t++)a[e*pg+t]=1,o[e*pg+t]=1},wipe:function(e,r,i,s,l){let u=t.frame(e,r);if(!u)return 0;let d=u.mmU||.24,f=u.mmV||.24,p=e*fg,m=r*fg,h=i/d,g=i/f,_=Math.max(0,Math.floor(p-h-1)),v=Math.min(1023,Math.ceil(p+h+1)),y=Math.max(0,Math.floor(m-g-1)),b=Math.min(1023,Math.ceil(m+g+1)),x=0,S=4*s*l;for(let e=y;e<=b;e++){let t=(e+.5-m)/g;for(let r=_;r<=v;r++){let i=(r+.5-p)/h,a=Math.sqrt(i*i+t*t);if(a>=1)continue;let o=e*fg+r,s=n[o];if(s<=0)continue;let l=Math.exp(-S*(1-.6*X(.5,1,a))),u=s*l<.01?0:s*l;x+=s-u,n[o]=u,c(o)}}if(x>0)for(let e=Math.floor(y/16);e<=Math.floor(b/16);e++)for(let t=Math.floor(_/16);t<=Math.floor(v/16);t++)a[e*pg+t]=1,o[e*pg+t]=1;return x},step:function(e){if((s+=e)<.25){u();return}let t=s;s=0;for(let e=0;e<a.length;e++){if(!a[e])continue;let i=e%pg,s=e/pg|0,l=!1;for(let e=s*16;e<s*16+16;e++)for(let a=i*16;a<i*16+16;a++){let i=e*fg+a,o=n[i];if(o<=0)continue;let s=r[i],u=o*Math.exp(-gg[s]*t)-_g[s]*t;u<.01&&(u=0),n[i]=u,c(i),u>0&&(l=!0)}o[e]=1,l||(a[e]=0)}u()},reset:function(){n.fill(0),r.fill(0),a.fill(0),o.fill(0),s=0}}}var n_=Math.PI;function r_(e,t,n,r=1500){let i=e.a,a=e.cap.t,o=r*a*a*a/11;e.kc=4*t/(i*i)+64*o/i**4,e.kc3=8/3*n/i**4}function i_(e,t,n,r){return{type:e,a:t,depth:.4,hasCap:!1,V0:.1,Cw:.001,Cc:.01,Vsq:.09,kc:3,kc3:1,cap:{t:.1,uts:400},popP:1e9,content:{keratin:0,sebum:0,pus:0,blood:0,serum:0},capsule:null,pore:null,solid:null,weak:{x:n.normal(0,.15*t),y:n.normal(0,.15*t)},kappa:.6,sigmaM:.8,rupP:90,inflam:.2,vasc:J(r.vascular*.8+.1,0,1),tender:.2,bump:{H:0,rad:t*1.4},swell:0,squeezable:!0,ripe:.5,pRest:0,halo:t*2.2}}function a_(e,t,n){e.Ks=t,e.Kc=n,e.Cw=e.V0/t,e.Cc=e.V0/n,e.Vsq=.92*e.V0}function o_(e,t){if(e.popP<1e8){e.cap.uts=function(e,t){let n=om(t,e.kc,e.kc3),r=e.cap.t/(1+n/e.a*(n/e.a));return dm(t,e.a,n,r)}(e,e.popP);let t=1.6*sm(e.a,om(1.3*e.popP,e.kc,e.kc3));e.V0<t&&(e.V0=t,a_(e,e.Ks,e.Kc))}let n={V0:e.V0,Cw:e.Cw,Cc:e.Cc,Vsq:e.Vsq,hasCap:e.hasCap,a:e.a,kc:e.kc,kc3:e.kc3};e.Vf0=lm(e.pRest,n,0,0);for(let n of Object.keys(t))e.content[n]=e.Vf0*t[n];return e}var s_=(e,t,n,r,i)=>J(e.logNormal(t,n),r,i),c_={comedoneOpen:{label:`Открытый комедон`,density:e=>e.gland/900*(.4+.9*e.pore)*e.ok*(e.region===`noseTip`?2.2:e.region===`noseDorsum`?1.6:e.region===`chin`?1.4:1),make(e,t){let n=e.range(.18,.5),r=e.range(1.4,3.4),i=i_(`comedoneOpen`,n+.3,e,t);i.depth=r*.5,i.pore={R:n,L:r,x:0,y:0,open:!0,oxid:e.range(.55,1),tauMul:s_(e,1,.4,.5,2.4)},i.V0=n_*n*n*r*e.range(1,1.5),a_(i,e.range(80,160),e.range(10,24)),i.kappa=.62,i.sigmaM=.4+.5*i.depth,i.rupP=s_(e,110,.3,55,220),i.inflam=e.range(0,.1),i.tender=.1,i.halo=n*3.2;let a=e.range(.55,.8);return o_(i,{keratin:a,sebum:1-a})}},comedoneClosed:{label:`Закрытый комедон`,density:e=>e.gland/900*(.5+.8*e.oil)*e.ok*(e.region===`forehead`?1.5:e.region===`chin`?1.3:e.region===`cheek`?.9:.8),make(e,t){let n=e.range(.35,1.1),r=i_(`comedoneClosed`,n,e,t);r.hasCap=!0,r.depth=e.range(.25,.6),r.cap={t:e.range(.15,.3),uts:1},r_(r,e.range(3,8),e.range(220,420)),r.V0=n_*n*n*e.range(.5,.9),a_(r,e.range(80,150),e.range(12,30)),r.pRest=e.range(.1,.6),r.bump={H:e.range(.1,.26)*(.55+n),rad:n*1.3},r.ripe=.85,r.popP=s_(e,75,.35,35,160),r.kappa=.6,r.sigmaM=.4+.6*r.depth,r.rupP=s_(e,70,.3,35,140),r.inflam=e.range(0,.1),r.tender=.1,r.halo=n*1.8;let i=e.range(.5,.75);return o_(r,{keratin:i,sebum:1-i})}},papule:{label:`Папула`,density:e=>e.gland/900*e.ok*(.6+.6*e.vascular),make(e,t){let n=e.range(1.1,3),r=i_(`papule`,n,e,t);return r.squeezable=!1,r.depth=e.range(.8,1.6),r.V0=e.range(.4,2.2),a_(r,e.range(60,120),e.range(30,60)),r.pRest=.4,r.bump={H:e.range(.5,1.1)*(n/2),rad:n*1.15},r.inflam=e.range(.55,.9),r.tender=e.range(.5,.8),r.rupP=s_(e,200,.2,130,400),r.kappa=.7,r.sigmaM=.5+.6*r.depth,r.halo=n*2.6,o_(r,{keratin:0,sebum:0,pus:0,blood:0,serum:1})}},pustule:{label:`Пустула`,density:e=>e.gland/900*e.ok*(.5+.7*e.oil)*(e.region===`cheek`?1.3:e.region===`chin`?1.4:e.region===`jaw`?1.2:1),make(e,t){let n=J(e.logNormal(1.5,.26),.85,2.6),r=e.range(.15,1),i=i_(`pustule`,n,e,t);i.hasCap=!0,i.ripe=r,i.depth=e.range(.35,.8),i.cap={t:Y(.15,.07,r),uts:1},r_(i,e.range(.8,2),e.range(45,110),800),i.V0=sm(n,1)*e.range(.3,.8),a_(i,e.range(70,140),e.range(8,20)),i.pRest=Y(.3,1.4,r),i.popP=Y(30,9,r)*e.range(.85,1.2),i.kappa=.58,i.sigmaM=.5+.5*i.depth,i.rupP=s_(e,80,.25,45,150),i.inflam=Y(.5,.9,r),i.tender=e.range(.5,.85),i.halo=n*e.range(2,3),i.pore={R:e.range(.04,.08),L:e.range(1,2),x:0,y:0,open:!1,oxid:0,tauMul:3,plug:.8};let a=e.range(0,.1),o=e.range(0,.1);return o_(i,{pus:1-a-o,blood:a,serum:o})}},nodule:{label:`Узел`,density:e=>e.gland/900*e.ok*(e.region===`jaw`?2:e.region===`chin`?1.5:e.region===`cheek`?1:.3),make(e,t){let n=e.range(3,7),r=i_(`nodule`,n,e,t);return r.squeezable=!1,r.depth=e.range(2.5,5),r.V0=4/3*n_*(n*.55)**3*e.range(.4,.8),a_(r,e.range(60,120),e.range(25,50)),r.pRest=.6,r.bump={H:e.range(.9,2.2),rad:n*1.05},r.rupP=s_(e,70,.3,35,140),r.capsule={uts:r.rupP},r.kappa=.8,r.sigmaM=1.2+.5*r.depth,r.inflam=e.range(.7,1),r.tender=e.range(.8,1),r.halo=n*2,o_(r,{pus:.5,serum:.3,keratin:.2})}},cyst:{label:`Киста`,density:e=>e.gland/900*e.ok*(e.region===`jaw`?1.8:e.region===`cheek`?1.3:e.region===`chin`?1.2:.25),make(e,t){let n=e.range(5,11),r=i_(`cyst`,n,e,t);r.squeezable=!1,r.depth=e.range(3,6),r.V0=4/3*n_*(n*.6)**3*e.range(.3,.6),a_(r,e.range(50,100),e.range(18,40)),r.pRest=1,r.bump={H:e.range(1.2,3),rad:n*1.15},r.rupP=s_(e,38,.35,16,80),r.capsule={uts:r.rupP},r.kappa=.85,r.sigmaM=1.5+.5*r.depth,r.inflam=e.range(.2,.6),r.tender=e.range(.5,.9),r.halo=n*1.6;let i=e.range(.2,.5);return o_(r,{keratin:i,sebum:.35,pus:.65-i})}},milium:{label:`Милиум`,density:e=>(e.region===`periorbital`?3:e.region===`eyelid`?1:e.region===`cheek`?1.3:e.region===`temple`?.8:.4)*e.ok*.6,make(e,t){let n=e.range(.35,.95),r=i_(`milium`,n+.15,e,t);return r.hasCap=!0,r.solid={kind:`pearl`,r:n,L:n*2},r.depth=e.range(.25,.5),r.cap={t:e.range(.1,.18),uts:1},r_(r,10,e.range(300,600)),r.V0=4/3*n_*n*n*n*1.05,a_(r,200,80),r.pRest=.1,r.popP=s_(e,260,.3,160,600),r.bump={H:e.range(.16,.36)*(.6+n),rad:n*1.35},r.ripe=.9,r.kappa=.5,r.sigmaM=.5,r.rupP=400,r.inflam=0,r.tender=.05,r.halo=n*1.2,o_(r,{keratin:.98,sebum:.02})}},filament:{label:`Сальная нить`,density:e=>e.gland/900*(.2+e.pore)*e.ok*(e.region===`noseTip`?3:e.region===`noseDorsum`?2.2:e.region===`chin`?1.5:.4),make(e,t){let n=e.range(.12,.28),r=e.range(1,2.2),i=i_(`filament`,n+.2,e,t);return i.pore={R:n,L:r,x:0,y:0,open:!0,oxid:e.range(0,.25),tauMul:e.range(.12,.4)},i.V0=n_*n*n*r*1.1,a_(i,120,20),i.kappa=.6,i.sigmaM=.4+.3*r,i.rupP=150,i.inflam=0,i.tender=.05,i.halo=n*3,o_(i,{keratin:.12,sebum:.88})}},ingrown:{label:`Вросший волос`,density:e=>e.vellus*e.ok*(e.region===`jaw`?2.2:e.region===`chin`?1.8:e.region===`neck`?1.6:e.region===`upperLipSkin`?1.2:.15),make(e,t){let n=e.range(1,2.2),r=i_(`ingrown`,n,e,t);return r.squeezable=!1,r.depth=e.range(.4,.9),r.V0=e.range(.2,.8),a_(r,80,30),r.pRest=.2,r.bump={H:e.range(.4,.9),rad:n},r.solid={kind:`hair`,r:.035,L:e.range(3,7),x:e.range(-.4,.4),y:e.range(-.4,.4),freed:!1},r.inflam=e.range(.5,.85),r.tender=e.range(.45,.8),r.rupP=220,r.kappa=.7,r.sigmaM=.7,r.halo=n*2.4,o_(r,{keratin:0,sebum:0,pus:.5,blood:0,serum:.5})}},furuncle:{label:`Фурункул`,density:e=>e.gland/900*e.ok*(e.region===`neck`?1.8:e.region===`jaw`?1.3:e.region===`cheek`?.7:.35)*.18,make(e,t){let n=e.range(3.5,6.5),r=e.range(.25,1),i=i_(`furuncle`,n,e,t);return i.hasCap=!0,i.ripe=r,i.depth=e.range(1.5,3),i.cap={t:Y(.3,.15,r),uts:1},r_(i,e.range(2,5),e.range(300,550),900),i.V0=sm(n,1)*e.range(.6,1.2),a_(i,e.range(60,110),e.range(10,24)),i.pRest=Y(1,4,r),i.popP=Y(65,22,r)*e.range(.85,1.2),i.rupP=s_(e,100,.25,60,190),i.capsule={uts:i.rupP},i.solid={kind:`core`,r:e.range(.9,1.5),L:e.range(3,5.5)},i.kappa=.75,i.sigmaM=1+.5*i.depth,i.bump={H:e.range(1.2,2.4),rad:n*1.1},i.inflam=e.range(.85,1),i.tender=1,i.halo=n*2.4,i.vasc=.85,o_(i,{pus:.75,blood:.12,serum:.13})}},epidermoid:{label:`Киста с точкой`,density:e=>e.gland/900*e.ok*(e.region===`cheek`?.7:e.region===`jaw`||e.region===`neck`?.9:e.region===`temple`?.7:.25)*.22,make(e,t){let n=e.range(3,8),r=i_(`epidermoid`,n,e,t);r.hasCap=!0,r.depth=e.range(1.5,3.5),r.cap={t:e.range(.3,.5),uts:1},r_(r,e.range(4,12),e.range(500,900)),r.V0=sm(n,1)*e.range(1.2,3),a_(r,e.range(60,120),e.range(15,35)),r.pRest=e.range(.5,1.5),r.popP=s_(e,150,.25,90,300),r.rupP=s_(e,42,.35,20,110),r.capsule={uts:r.rupP},r.pore={R:e.range(.25,.55),L:e.range(1.5,3.2),x:e.normal(0,.1*n),y:e.normal(0,.1*n),open:!0,oxid:e.range(.2,.7),tauMul:s_(e,1.3,.45,.5,3),plug:1},r.kappa=.8,r.sigmaM=1+.5*r.depth,r.bump={H:e.range(.4,1),rad:n*1.05},r.inflam=e.range(.05,.3),r.tender=.3,r.halo=n*1.4;let i=e.range(.6,.85);return o_(r,{keratin:i,sebum:1-i})}},angioma:{label:`Ангиома`,density:e=>e.vascular*e.ok*.12*(e.region===`forehead`||e.region===`cheek`?1.2:.8),make(e,t){let n=e.range(.5,1.8),r=i_(`angioma`,n,e,t);return r.squeezable=!1,r.depth=.3,r.V0=n_*n*n*.4,a_(r,60,20),r.pRest=.5,r.bump={H:e.range(.2,.7),rad:n*.9},r.inflam=0,r.tender=.05,r.vasc=1,r.rupP=s_(e,110,.3,60,220),r.kappa=.5,r.sigmaM=.5,r.halo=n*1.1,r.angioma=!0,o_(r,{keratin:0,sebum:0,pus:0,blood:1,serum:0})}},hyperplasia:{label:`Сальная гиперплазия`,density:e=>e.gland/900*e.ok*(e.region===`forehead`?1.5:e.region===`cheek`||e.region===`noseDorsum`?1:.3)*.2,make(e,t){let n=e.range(.9,1.9),r=i_(`hyperplasia`,n,e,t);return r.squeezable=!1,r.depth=.6,r.V0=n_*n*n*.5,a_(r,100,40),r.pRest=.1,r.bump={H:e.range(.35,.8),rad:n},r.pore={R:.2,L:1.2,x:0,y:0,open:!0,oxid:0,tauMul:30,plug:1},r.inflam=.05,r.tender=.1,r.rupP=150,r.kappa=.5,r.sigmaM=.8,r.halo=n*1.3,o_(r,{keratin:0,sebum:1,pus:0,blood:0,serum:0})}}},l_=Object.keys(c_);function u_(e,t,n,r=0){let i=0,a=1,o=0,s=i*e+a*t+o*n,c=[i-s*e,a-s*t,o-s*n],l=Math.hypot(c[0],c[1],c[2]);l<1e-4&&(i=1,o=a=0,s=e,c=[1-s*e,-s*t,-s*n],l=Math.hypot(c[0],c[1],c[2])),c=[c[0]/l,c[1]/l,c[2]/l];let u=[c[1]*n-c[2]*t,c[2]*e-c[0]*n,c[0]*t-c[1]*e],d=Math.cos(r),f=Math.sin(r);return{ex:[d*u[0]+f*c[0],d*u[1]+f*c[1],d*u[2]+f*c[2]],ey:[-f*u[0]+d*c[0],-f*u[1]+d*c[1],-f*u[2]+d*c[2]],n:[e,t,n]}}function d_(e,t,n,r,i,a){let o=u_(t.nx,t.ny,t.nz,n),s=t.x,c=t.y,l=t.z,u=t.nx,d=t.ny,f=t.nz,p=t.u,m=t.v;if(r||i){let t=s+o.ex[0]*r+o.ey[0]*i,n=c+o.ex[1]*r+o.ey[1]*i,a=l+o.ex[2]*r+o.ey[2]*i,h=e.nearestPoint(t,n,a,6);h?(s=h.x,c=h.y,l=h.z,u=h.nx,d=h.ny,f=h.nz,p=h.u,m=h.v):(s=t,c=n,l=a)}let h=u_(u,d,f,n),g=e.frame(p,m)||{mmU:.24,mmV:.24};return{kind:a.kind,a:a.a,b:a.b??a.a,F:a.F,reach:a.reach||3,x:s,y:c,z:l,ex:h.ex,ey:h.ey,n:h.n,u:p,v:m,mmU:g.mmU,mmV:g.mmV}}var f_={mixed:{label:`Смешанная`,mix:{comedoneOpen:1,comedoneClosed:1,papule:.9,pustule:.9,nodule:.25,cyst:.08,milium:.5,filament:.8,ingrown:.3,furuncle:.05,epidermoid:.12,angioma:.2,hyperplasia:.2},count:42},blackheads:{label:`Комедоны`,mix:{comedoneOpen:3,comedoneClosed:1.6,papule:.3,pustule:.2,filament:2,milium:.6,hyperplasia:.3},count:55},inflamed:{label:`Воспалённая`,mix:{pustule:2.5,papule:2,nodule:.9,comedoneClosed:.8,comedoneOpen:.5,cyst:.2,furuncle:.1,ingrown:.4},count:38},cystic:{label:`Кистозная`,mix:{nodule:1.6,cyst:.7,pustule:.8,papule:.8,epidermoid:.3,furuncle:.15,comedoneClosed:.4},count:26}};function p_(e,t,n=400){let r=e.size,i=e.mask;for(let e=0;e<n;e++){let e=t.int(r),n=t.int(r),a=n*r+e;if(i[a])return{x:e,y:n,k:a}}return null}function m_(e,t,n,r){let i=e.size,a=e.mask,o=Math.max(2,Math.ceil(r));for(let e=0;e<8;e++){let r=e*Math.PI/4,s=Math.round(t+Math.cos(r)*o),c=Math.round(n+Math.sin(r)*o);if(s<0||c<0||s>=i||c>=i||!a[c*i+s])return!1}return!0}var h_=(e,t)=>1.1*(e.cav.a+t.cav.a)+.35*(e.spec.halo+t.spec.halo)*.5+.8;function g_({surface:e,tissue:t,seed:n=1,profile:r=`mixed`,count:i,keepOut:a=[]}){let o=new ca(n*7919+13),s=f_[r]||f_.mixed,c=i??s.count,l=[],u=e.size,d=0;for(;l.length<c&&d++<c*40;){let n=[];for(let r=0;r<24;r++){let r=p_(e,o);if(!r)continue;let i=(r.x+.5)/u,c=(r.y+.5)/u,l=e.frame(i,c);if(!l||l.cover<.99)continue;let d=t.props(l.x,l.y,l.z);if(d.ok<.2||!m_(e,r.x,r.y,3.5/Math.max(.1,l.mmU)))continue;let f=!1;for(let e of a)if(Math.hypot(l.x-e.x,l.y-e.y,l.z-e.z)<e.r){f=!0;break}if(f)continue;let p={},m=0;for(let e of l_){let t=s.mix[e]||0,n=t>0?c_[e].density(d)*t:0;p[e]=Math.max(0,n),m+=p[e]}m<=0||n.push({fr:l,p:d,w:p,sum:m,u:i,v:c})}if(!n.length)continue;let r=o.weighted(n,e=>e.sum),i=o.weighted(l_,e=>r.w[e]),c=c_[i].make(o,r.p),{fr:d}=r,f=u_(d.nx,d.ny,d.nz,0),p={type:i,spec:c,cav:{a:c.a},place:{x:d.x,y:d.y,z:d.z,nx:d.nx,ny:d.ny,nz:d.nz,ex:f.ex,ey:f.ey,tu:[d.tux,d.tuy,d.tuz],tv:[d.tvx,d.tvy,d.tvz],u:r.u,v:r.v,mmU:d.mmU,mmV:d.mmV,region:r.p.region}};if(!m_(e,Math.round(r.u*u),Math.round(r.v*u),(c.halo*.8+.5)/Math.max(.1,d.mmU)))continue;let m=!0;for(let e of l)if(Math.hypot(e.place.x-p.place.x,e.place.y-p.place.y,e.place.z-p.place.z)<h_(e,p)){m=!1;break}m&&l.push(p)}return l}var __=Math.PI;function e1(e,t){let n=Math.sin(t),r=Math.cos(t);return n<1e-4?0:__*e*e*e*(2+r)*(1-r)*(1-r)/(3*n*n*n)}function t1(e,t){let n=Math.sin(t),r=Math.cos(t);return Math.cbrt(3*e*n*n*n/(__*(2+r)*(1-r)*(1-r)))}function n1(e,t){let n=.06,r=3;for(let i=0;i<22;i++){let i=.5*(n+r);e1(t,i)<e?n=i:r=i}return .5*(n+r)}var r1={0:.8,1:.9,2:.6,3:.4,4:.3},i1={0:2.5,1:1.4,2:.25,3:.08,4:.05},a1={0:3,1:4,2:30,3:60,4:120},o1={0:1.2,1:.9,2:.2,3:.1,4:.06},s1={0:25e-5,1:.0025,2:.0022,3:.003,4:.012},c1={0:.92,1:1.03,2:1.06,3:1,4:.95},l1={0:.032,1:.05,2:.055,3:.06,4:.07};function u1({surface:e,maps:t,rng:n,recline:r=38*Math.PI/180,onFilm:i}){let a=t.height.cpu,o=2048,s=[0,-Math.cos(r)*9810,-Math.sin(r)*9810],c={count:0,data:new Float32Array(5760)},l=new Float32Array(360),u=new Float32Array(360),d=new Uint8Array(360),f=new Int32Array(360).fill(-1),p={count:0,data:new Float32Array(7200)},m=new Float32Array(2700),h={count:0,headers:new Float32Array(384),beadCount:0,beads:new Float32Array(16896)},g=[],_={x:0,y:0,z:0,nx:0,ny:0,nz:1,cover:0},v={emitted:0,absorbed:0,wiped:0,dropped:0,lastKind:2};function y(e,t){let n=e*o-.5,r=t*o-.5,i=Math.max(0,Math.min(2046,Math.floor(n))),s=Math.max(0,Math.min(2046,Math.floor(r))),c=J(n-i),l=J(r-s),u=s*o+i;return a[u]*(1-c)*(1-l)+a[u+1]*c*(1-l)+a[u+o]*(1-c)*l+a[u+o+1]*c*l}function b(t,n,r){if(!e.sample(t,n,_))return!1;let i=y(t,n);return r.x=_.x+_.nx*i,r.y=_.y+_.ny*i,r.z=_.z+_.nz*i,r.nx=_.nx,r.ny=_.ny,r.nz=_.nz,!0}let x={x:0,y:0,z:0,nx:0,ny:0,nz:1};function S(e){return e*16}function C(e){let t=S(e),n=c.data;return b(l[e],u[e],x)?(n[t]=x.x,n[t+1]=x.y,n[t+2]=x.z,n[t+3]=x.nx,n[t+4]=x.ny,n[t+5]=x.nz,!0):!1}function w(e,t,n,r,i,a=-1,o=0){if(n<=1e-6)return-1;let s=c.count;if(s>=360){let e=0,t=1/0;for(let n=0;n<c.count;n++){let r=c.data[S(n)+6];r<t&&(t=r,e=n)}if(t>=n)return v.absorbed+=n,-1;T(e),s=c.count}c.count++,l[s]=e,u[s]=t,d[s]=0,f[s]=a;let p=S(s),m=c.data;return m.fill(0,p,p+16),m[p+6]=n,m[p+9]=r,m[p+10]=i,m[p+11]=o,m[p+7]=0,function(e){let t=S(e),n=c.data,r=n[t+6],i=t1(r,_m[n[t+9]|0]??.9),a=n[t+7];a>0||(a=i),n[t+7]=a,n[t+8]=n1(r,Math.max(a,.001))}(s),C(s)?s:(c.count--,-1)}function T(e){let t=c.count-1;e!==t&&(c.data.copyWithin(S(e),S(t),S(t)+16),l[e]=l[t],u[e]=u[t],d[e]=d[t],f[e]=f[t]),c.count--}function E(e,t,n,r,i,a,o,s,c){if(p.count>=900){v.dropped+=4/3*__*o*o*o;return}let l=p.count++,u=l*8,d=p.data;d[u]=e,d[u+1]=t,d[u+2]=n,d[u+3]=o,d[u+4]=s,d[u+5]=c,d[u+6]=Math.hypot(r,i,a),d[u+7]=0,m[l*3]=r,m[l*3+1]=i,m[l*3+2]=a}function D(e){let t=p.count-1;e!==t&&(p.data.copyWithin(e*8,t*8,t*8+8),m[e*3]=m[t*3],m[e*3+1]=m[t*3+1],m[e*3+2]=m[t*3+2]),p.count--}function O(e){return{id:e.id,kind:e.kind,radius:e.radius,tint:e.tint??.43,wet:e.wet??.4,oxid:e.oxid??0,u:e.u,v:e.v,rootFrac:0,pinned:!0,n:1,ds:Math.max(.12,e.radius*.9),p:new Float32Array(132),q:new Float32Array(132),ox:new Float32Array(44),seg0:0,origin:[0,0,0],nrm:[0,0,1],age:0,length:0,stiff:e.stiff??.55,free:!1,rest:0}}function k(e){for(let t of g)if(t.id===e&&t.pinned)return t;return null}function A(e,t,n,r){let i=t*16+e.exit,a=k(i),o=e.strand>=0?e.strand:mm.HORN;if(!a){if(g.length>=48||!b(n,r,x))return;a=O({id:i,kind:o,radius:Math.max(o===mm.HAIR?.03:.07,e.radius*.97),u:n,v:r,oxid:e.oxid,stiff:o===mm.HORN?.32:o===mm.HAIR?.7:.14}),g.push(a),a.origin=[x.x,x.y,x.z],a.nrm=[x.nx,x.ny,x.nz],a.p[0]=x.x,a.p[1]=x.y,a.p[2]=x.z,a.p[3]=x.x+x.nx*.001,a.p[4]=x.y+x.ny*.001,a.p[5]=x.z+x.nz*.001,a.q.set(a.p.subarray(0,6)),a.ox[0]=.03,a.ox[1]=e.oxid,a.n=2,a.seg0=.001,a.feedTotal=e.expose?e.extruded:0,a.inserted=0}a.u=n,a.v=r;let s=e.extruded,c=Math.max(0,s-a.feedTotal);a.feedTotal=s,j(a,c)}function j(e,t){for(e.seg0+=t;e.seg0>=e.ds&&e.n<44;){for(let t=e.n;t>1;t--)e.p[t*3]=e.p[(t-1)*3],e.p[t*3+1]=e.p[(t-1)*3+1],e.p[t*3+2]=e.p[(t-1)*3+2],e.q[t*3]=e.q[(t-1)*3],e.q[t*3+1]=e.q[(t-1)*3+1],e.q[t*3+2]=e.q[(t-1)*3+2],e.ox[t]=e.ox[t-1];let t=e.p[6]-e.p[0],n=e.p[7]-e.p[1],r=e.p[8]-e.p[2],i=Math.hypot(t,n,r)||1;t/=i,n/=i,r/=i,e.p[3]=e.p[0]+t*.001,e.p[4]=e.p[1]+n*.001,e.p[5]=e.p[2]+r*.001,e.q[3]=e.p[3],e.q[4]=e.p[4],e.q[5]=e.p[5],e.ox[1]=e.oxid*Math.max(0,1-(e.inserted+1)/3)*.9+.03,e.inserted++,e.n++,e.seg0-=e.ds,e.seg0<.001&&(e.seg0=.001)}e.length=(e.n-2)*e.ds+e.seg0,e.n>=44&&(e.seg0=Math.min(e.seg0,e.ds))}let M=(t,n,r)=>{let i=n?n.x:0,a=n?n.y:0,o=i*(t.ex[0]*t.tu[0]+t.ex[1]*t.tu[1]+t.ex[2]*t.tu[2])+a*(t.ey[0]*t.tu[0]+t.ey[1]*t.tu[1]+t.ey[2]*t.tu[2]),s=i*(t.ex[0]*t.tv[0]+t.ex[1]*t.tv[1]+t.ex[2]*t.tv[2])+a*(t.ey[0]*t.tv[0]+t.ey[1]*t.tv[1]+t.ey[2]*t.tv[2]);return r.u=t.u+o/t.mmU/e.size,r.v=t.v+s/t.mmV/e.size,r},N={u:0,v:0};function P(e,t,r){if(!b(r.u,r.v,x))return;let i=[x.nx,x.ny,x.nz],a=0,o=1;Math.abs(i[1])>.9&&(a=1,o=0);let s=o*i[2]-0*i[1],l=0*i[0]-a*i[2],u=a*i[1]-o*i[0],p=Math.hypot(s,l,u)||1;s/=p,l/=p,u/=p;let m=i[1]*u-i[2]*l,h=i[2]*s-i[0]*u,g=i[0]*l-i[1]*s,_=J(1.9*Math.max(.08,t.radius)*.5,.06,.55),v=4/3*__*_**3,y=t.volume,C=0,T=Math.min(t.speed,450);for(;y>v*.4&&C<28;){let e=_*(.75+.5*n.next()),r=4/3*__*e**3;y-=r,C++;let a=.18+.1*n.next(),o=n.next()*2*__,c=a*Math.sqrt(n.next()),d=Math.cos(o)*c,f=Math.sin(o)*c,p=i[0]+s*d+m*f,v=i[1]+l*d+h*f,b=i[2]+u*d+g*f,S=Math.hypot(p,v,b)||1,w=T*(.7+.45*n.next()),D=.04+.05*n.next();E(x.x+i[0]*D,x.y+i[1]*D,x.z+i[2]*D,p/S*w,v/S*w,b/S*w,e,t.kind,t.mix)}if(y>1e-4){let n=e.id*16+(t.exit>=0?t.exit:15),i=-1;for(let e=0;e<c.count;e++)if(f[e]===n&&!d[e]){i=e;break}i<0?w(r.u,r.v,y,t.kind,t.mix,n,0):c.data[S(i)+6]+=y}}let F={absorbed:0},I={},L=[0,0,0],R=0;function z(e,t){let n=e.string;if(n.t+=t,!b(e.u,e.v,x))e.dead=!0;else if(n.phase===0){let r=n.speed*t*(1-.4*(n.L/n.Lmax));n.L+=r,j(e,r);let i=x.nx,a=x.ny,o=x.nz,s=n.L*.97;e.hold[0]=x.x+(i*.92+n.dir[0]*.38)*s,e.hold[1]=x.y+(a*.92+n.dir[1]*.38)*s,e.hold[2]=x.z+(o*.92+n.dir[2]*.38)*s,e.held=!0,e.neck=J((n.L/n.Lmax)**2),n.L>=n.Lmax&&(n.phase=1,n.t=0,e.held=!1,e.hold=null)}else if(e.neck=Math.max(0,e.neck-t*1.5),n.t>.18){for(n.retract+=28*t;n.retract>=1&&e.n>3;)e.n--,n.retract--;e.n<=3&&(e.dead=!0)}}return{state:{drops:c,particles:p,strands:h},ingest:function(e,t){for(let t of e.sources){let n=t.exit>=0?e.exits[t.exit]:e.exits.find(e=>e.kind!==`pore`&&e.open)||null;if(M(e,n,N),v.emitted+=t.volume,t.form===`paste`){A(t,e.id,N.u,N.v);continue}if(t.form===`jet`&&t.speed>35){P(e,t,N);continue}let r=e.id*16+(t.exit>=0?t.exit:15),i=-1;for(let e=0;e<c.count;e++)if(f[e]===r&&!d[e]){i=e;break}if(i<0)i=w(N.u,N.v,t.volume,t.kind,t.mix,r,0);else{let e=S(i),n=c.data[e+6],r=n+t.volume;c.data[e+10]=(c.data[e+10]*n+t.mix*t.volume)/r,c.data[e+6]=r,t.kind===$.BLOOD&&c.data[e+9]!==$.BLOOD&&n<t.volume*2&&(c.data[e+9]=$.BLOOD)}}},expose:function(e,t,n=null){let r=e.exits[t];return r?(M(e,r,N),A({exit:t,strand:r.oxid>.12||e.content.keratin>e.content.sebum?mm.HORN:mm.SEBUM,radius:r.R,oxid:r.oxid,extruded:r.extruded,expose:!0,...n},e.id,N.u,N.v),k(e.id*16+t)):null},step:function(t){for(let e in I)I[e].age+=t;(function(t){let n=p.data;for(let r=0;r<p.count;r++){let i=r*8,a=m[r*3],o=m[r*3+1],c=m[r*3+2],l=n[i+3],u=Math.hypot(a,o,c),d=22e-5/Math.max(l,.05)*u;a+=(s[0]-d*a)*t,o+=(s[1]-d*o)*t,c+=(s[2]-d*c)*t;let f=n[i],p=n[i+1],h=n[i+2],g=f+a*t,_=p+o*t,y=h+c*t;n[i+7]+=t;let b=e.pick(f,p,h,g-f,_-p,y-h,1);if(b){let e=4/3*__*l*l*l;w(b.u,b.v,e,n[i+4]|0,n[i+5],-1,0),D(r),r--}else n[i]=g,n[i+1]=_,n[i+2]=y,n[i+6]=u,m[r*3]=a,m[r*3+1]=o,m[r*3+2]=c,(n[i+7]>2.5||_<-400)&&(v.dropped+=4/3*__*l*l*l,D(r),r--)}})(t),function(t){let n=c.data;for(let r=0;r<c.count;r++){let a=S(r),o=n[a+6],c=n[a+9]|0;n[a+11]+=t;let f=n[a+11];c===$.BLOOD&&f>40&&(d[r]=1);let p=n[a+7],m=s1[c]*__*p*p*t*(d[r]?.2:1);if(o-=m,v.absorbed+=Math.min(m,n[a+6]),o<=2e-4){T(r),r--;continue}n[a+6]=o;let h=_m[c]??.9,g=t1(o,h),_=(i1[c]??.2)*(d[r]?8:1),y=n[a+7];y+=(g-y)*(1-Math.exp(-t/_)),n[a+7]=y,n[a+8]=n1(o,Math.max(y,.001));let b=n[a+3],x=n[a+4],w=n[a+5],E=s[0]*b+s[1]*x+s[2]*w,D=s[0]-E*b,O=s[1]-E*x,k=s[2]-E*w,A=Math.hypot(D,O,k),j=c1[c]*.001*o*A*.001,M=2*Math.max(y,.05)*(l1[c]??.05)*(r1[c]??.5),N=0,P=0,F=0;if(!d[r]&&j>M&&A>1){let e=(j-M)/Math.max(1e-6,j),t=Math.min(60,(a1[c]??25)*e*Math.sqrt(y+.2));N=D/A*t,P=O/A*t,F=k/A*t}let I=1-Math.exp(-t/(o1[c]??.3)),L=n[a+12]+(N-n[a+12])*I,R=n[a+13]+(P-n[a+13])*I,z=n[a+14]+(F-n[a+14])*I;if(L*L+R*R+z*z<1e-4)L=R=z=0;else{let n=e.frame(l[r],u[r]);if(n){let a=(L*n.tux+R*n.tuy+z*n.tuz)*t/n.mmU/e.size,s=(L*n.tvx+R*n.tvy+z*n.tvz)*t/n.mmV/e.size;l[r]+=a,u[r]+=s,i&&i(l[r],u[r],Math.max(.12,.94*y),.035+.16*Math.min(1,o),c)}}n[a+12]=L,n[a+13]=R,n[a+14]=z,C(r)||(T(r),r--)}{let e=c.data;for(let t=0;t<c.count;t++){let n=S(t);for(let r=t+1;r<c.count;r++){let i=S(r),a=e[n]-e[i],o=e[n+1]-e[i+1],s=e[n+2]-e[i+2],c=.85*(e[n+7]+e[i+7]);if(a*a+o*o+s*s>c*c||d[t]&&d[r]&&(e[n+9]|0)==2&&(e[i+9]|0)==2&&e[n+11]>40&&e[i+11]>40)continue;let p=e[n+6],m=e[i+6],h=p+m,g=p/h,_=m/h,v=e[n+9]|0,y=e[i+9]|0,b=v,x=e[n+10];if(v!==y){let n=p>=m?t:r,i=n===t?r:t,a=S(n),o=S(i),s=e[a+9]|0,c=e[o+9]|0,l=e[a+6],u=e[o+6];if(s===$.PUS&&c===$.BLOOD||s===$.BLOOD&&c===$.PUS){let e=(s===$.BLOOD?l:0)+(c===$.BLOOD?u:0);e>h*.55?(b=$.BLOOD,x=0):(b=$.PUS,x=e/h)}else b=s,x=e[a+10]}else x=e[n+10]*g+e[i+10]*_;let w=l[t]*g+l[r]*_,E=u[t]*g+u[r]*_;e[n+6]=h,e[n+9]=b,e[n+10]=x,e[n+11]=e[n+11]*g+e[i+11]*_,e[n+7]=Math.max(e[n+7],e[i+7]),l[t]=w,u[t]=E,f[t]<0&&(f[t]=f[r]),d[t]=d[t]&&d[r]?1:0,C(t),T(r),r=t}}}}(t),function(t){let n=t/5;for(let r=0;r<g.length;r++){let i=g[r];i.age+=t,i.string&&z(i,t);let a=i.n,o=i.p,c=i.q;if(i.pinned)b(i.u,i.v,x)&&(i.origin=[x.x,x.y,x.z],i.nrm=[x.nx,x.ny,x.nz]);else if(a>0){let n=(a>>1)*3,r=e.nearestPoint(o[n],o[n+1],o[n+2],6);r?(i.origin=[r.x,r.y,r.z],i.nrm=[r.nx,r.ny,r.nz],i.away=0):i.held||(i.away=(i.away||0)+t)}let l=i.origin[0],u=i.origin[1],d=i.origin[2],f=i.nrm[0],p=i.nrm[1],m=i.nrm[2],h=+!!i.pinned,_=.985**(n*60);for(let e=0;e<5;e++){for(let e=h;e<a;e++){let t=e*3,r=(o[t]-c[t])*_,i=(o[t+1]-c[t+1])*_,a=(o[t+2]-c[t+2])*_;c[t]=o[t],c[t+1]=o[t+1],c[t+2]=o[t+2],o[t]+=r+s[0]*n*n,o[t+1]+=i+s[1]*n*n,o[t+2]+=a+s[2]*n*n}for(let e=0;e<6;e++){if(i.pinned&&(o[0]=i.origin[0],o[1]=i.origin[1],o[2]=i.origin[2]),i.held&&i.hold){let e=(a-1)*3;o[e]=i.hold[0],o[e+1]=i.hold[1],o[e+2]=i.hold[2]}for(let t=0;t<a-1;t++){let n=e&1?a-2-t:t,r=n*3,s=(n+1)*3,c=n===0&&i.pinned?i.seg0:i.ds,l=o[s]-o[r],u=o[s+1]-o[r+1],d=o[s+2]-o[r+2],f=Math.hypot(l,u,d)||1e-6,p=(f-c)/f,m=n===0&&i.pinned?0:.5,h=n===0&&i.pinned?1:.5;o[r]+=l*p*m,o[r+1]+=u*p*m,o[r+2]+=d*p*m,o[s]-=l*p*h,o[s+1]-=u*p*h,o[s+2]-=d*p*h}let t=i.stiff*.5;for(let e=0;e<a-2;e++){let n=e*3,r=(e+1)*3,i=(e+2)*3,a=o[n]+2*(o[r]-o[n]),s=o[n+1]+2*(o[r+1]-o[n+1]),c=o[n+2]+2*(o[r+2]-o[n+2]);o[i]+=(a-o[i])*t*.5,o[i+1]+=(s-o[i+1])*t*.5,o[i+2]+=(c-o[i+2])*t*.5,o[r]-=(a-o[i])*t*.1,o[r+1]-=(s-o[i+1])*t*.1,o[r+2]-=(c-o[i+2])*t*.1}if(i.pinned&&a>2){let e=.55*i.stiff,t=i.origin[0]+f*i.seg0,n=i.origin[1]+p*i.seg0,r=i.origin[2]+m*i.seg0;o[3]+=(t-o[3])*e,o[4]+=(n-o[4])*e,o[5]+=(r-o[5])*e}for(let e=h;e<a;e++){let t=e*3,n=(o[t]-l)*f+(o[t+1]-u)*p+(o[t+2]-d)*m-i.radius*.9;if(n<0){o[t]-=n*f,o[t+1]-=n*p,o[t+2]-=n*m;let e=o[t]-c[t],r=o[t+1]-c[t+1],i=o[t+2]-c[t+2],a=e*f+r*p+i*m;c[t]=o[t]-(e-a*f)*.4-a*f,c[t+1]=o[t+1]-(r-a*p)*.4-a*p,c[t+2]=o[t+2]-(i-a*m)*.4-a*m}}}}for(let e=0;e<a;e++)i.ox[e]<.95*i.oxid&&(i.ox[e]=Math.min(i.oxid,i.ox[e]+t*.003))}}(t),function(){for(let e=0;e<g.length;e++){let t=g[e];if(!t.pinned)continue;let n=t.string?99:t.kind===mm.HORN?5.2:t.kind===mm.SEBUM?3.2:4;if(t.length<=n||t.n<6)continue;let r=Math.max(3,Math.floor(t.n*.35));if(g.length>=48)continue;let i=O({id:-1,kind:t.kind,radius:t.radius,oxid:t.oxid,u:t.u,v:t.v,stiff:.4});i.pinned=!1,i.free=!0;let a=t.n-r;i.n=a;for(let e=0;e<a;e++){let n=(r+e)*3;i.p.set(t.p.subarray(n,n+3),e*3),i.q.set(t.q.subarray(n,n+3),e*3),i.ox[e]=t.ox[r+e]}i.ds=t.ds,i.origin=t.origin.slice(),i.nrm=t.nrm.slice(),g.push(i),t.n=r,t.length=(t.n-2)*t.ds+t.seg0}}(),function(){let e=0,t=0,n=h.headers,r=h.beads;for(let i of g){if(t>=48)break;let a=t*8;n[a]=e,n[a+1]=i.n,n[a+2]=i.kind,n[a+3]=i.tint,n[a+4]=i.wet,n[a+5]=n[a+6]=n[a+7]=0;for(let t=0;t<i.n;t++){let n=e*8;r[n]=i.p[t*3],r[n+1]=i.p[t*3+1],r[n+2]=i.p[t*3+2];let a=i.n>1?t/(i.n-1):0;r[n+3]=i.radius*(1-.1*a)*(1-.72*(i.neck||0)*Math.sin(Math.PI*a)),r[n+4]=a,r[n+5]=i.ox[t]*(i.kind===mm.HORN?1:.6),r[n+6]=r[n+7]=0,e++}t++}h.count=t,h.beadCount=e}();for(let e=g.length-1;e>=0;e--){let t=g[e];if(t.dead){g.splice(e,1);continue}if(t.pinned)continue;let n=(t.n>>1)*3,r=t.away>5&&Math.hypot(t.p[n]-t.origin[0],t.p[n+1]-t.origin[1],t.p[n+2]-t.origin[2])>50;(t.age>900||r)&&g.splice(e,1)}},wipe:function(e,t,n,r,i,a){let o=0,s=c.data;for(let l=0;l<c.count;l++){let c=S(l),u=s[c]-e,d=s[c+1]-t,f=s[c+2]-n,p=r+s[c+7];if(u*u+d*d+f*f>p*p)continue;let m=Math.min(s[c+6],s[c+6]*(1-Math.exp(-i*a*8))+.002*i);s[c+6]-=m,o+=m,m>0&&(v.lastKind=s[c+9]|0),s[c+6]<=2e-4&&(T(l),l--)}for(let i=0;i<p.count;i++){let a=i*8,o=p.data[a]-e,s=p.data[a+1]-t,c=p.data[a+2]-n;o*o+s*s+c*c<r*r&&(D(i),i--)}for(let i=g.length-1;i>=0;i--){let a=g[i];if(a.pinned)continue;let o=(a.n>>1)*3,s=a.p[o]-e,c=a.p[o+1]-t,l=a.p[o+2]-n;s*s+c*c+l*l<r*r*1.4&&g.splice(i,1)}return F.absorbed+=o,v.wiped+=o,o},press:function(t,n){if(!(t.F>.25)||!(n>0))return 0;let r=t.kind===`ring`,a=I[t.kind],o=0;a&&a.age<.15&&(o=Math.hypot(t.x-a.x,t.y-a.y,t.z-a.z)/n),I[t.kind]={x:t.x,y:t.y,z:t.z,age:0};let s=r?t.b+.1:0,d=Math.min(t.a,t.b),f=c.data,p=0;for(let a=0;a<c.count;a++){let c=S(a),m=f[c]-t.x,h=f[c+1]-t.y,g=f[c+2]-t.z;if(m*m+h*h+g*g>(t.a+t.b+2*f[c+7]+2)**2)continue;let _=m*t.ex[0]+h*t.ex[1]+g*t.ex[2],y=m*t.ey[0]+h*t.ey[1]+g*t.ey[2],b=Math.hypot(_,y),x,w,E;if(r){let e=b-t.a,n=e<0?-1:1;x=Math.abs(e)-s,w=b>1e-6?_/b*n:1,E=b>1e-6?y/b*n:0}else x=(Math.hypot(_/t.a,y/t.b)-1)*d,w=b>1e-6?_/b:1,E=b>1e-6?y/b:0;let D=f[c+7],O=.55*D+.05;if(x>O)continue;let k=O-x,A=(k+.03)*(1-Math.exp(-n*9));L[0]=t.ex[0]*w+t.ey[0]*E,L[1]=t.ex[1]*w+t.ey[1]*E,L[2]=t.ex[2]*w+t.ey[2]*E;let j=e.frame(l[a],u[a]);j&&(l[a]+=A*(L[0]*j.tux+L[1]*j.tuy+L[2]*j.tuz)/j.mmU/e.size,u[a]+=A*(L[0]*j.tvx+L[1]*j.tvy+L[2]*j.tvz)/j.mmV/e.size),f[c+12]=f[c+13]=f[c+14]=0;let M=f[c+6],N=f[c+9]|0,P=0;r?o>.8&&(P=M*(1-Math.exp(-n*Math.min(12,.8*o)*Math.min(1,k/(.5*D+.05))))):P=M*(1-Math.exp(-n*1.6*Math.min(1.5,k/Math.max(.2,D)))),P>0&&(f[c+6]=M-P,r?(p+=P,v.lastKind=N,v.wiped+=P,i&&i(l[a],u[a],Math.max(.25,.7*D),.05+.25*Math.min(1,P*5),N)):i&&i(l[a],u[a],Math.max(.2,.9*D),.04+.2*Math.min(1,P*6),N)),f[c+6]<=2e-4?(T(a),a--):C(a)}if(r&&o>.8)for(let e=g.length-1;e>=0;e--){let n=g[e];if(n.pinned)continue;let r=!1;for(let e=0;e<n.n&&!r;e++){let i=n.p[e*3]-t.x,a=n.p[e*3+1]-t.y,o=n.p[e*3+2]-t.z,c=i*t.ex[0]+a*t.ex[1]+o*t.ex[2],l=i*t.ey[0]+a*t.ey[1]+o*t.ey[2];Math.abs(Math.hypot(c,l)-t.a)<s+n.radius+.1&&(r=!0)}r&&g.splice(e,1)}return p},nearDrop:function(e,t,n,r){let i=-1,a=0,o=c.data;for(let s=0;s<c.count;s++){let c=S(s),l=o[c+9]|0;if(l!==$.PUS&&l!==$.SEBUM)continue;let u=o[c]-e,d=o[c+1]-t,f=o[c+2]-n;u*u+d*d+f*f>(r+o[c+7])**2||o[c+6]>a&&(a=o[c+6],i=s)}return i},startString:function(e,t,n,r,i,a,o){if(e<0||g.length>=48)return!1;let s=S(e),d=c.data,f=d[s+6],p=d[s+9]|0;if(f<.2||!b(l[e],u[e],x))return!1;let m=O({id:-++R,kind:mm.PUS,radius:J(.08+.05*Math.cbrt(f),.09,.19),u:l[e],v:u[e],stiff:.05});m.ds=.2,m.tint=.1,m.wet=.9,m.neck=0,m.origin=[x.x,x.y,x.z],m.nrm=[x.nx,x.ny,x.nz],m.p[0]=x.x,m.p[1]=x.y,m.p[2]=x.z,m.p[3]=x.x+x.nx*.001,m.p[4]=x.y+x.ny*.001,m.p[5]=x.z+x.nz*.001,m.q.set(m.p.subarray(0,6)),m.n=2,m.seg0=.001,m.feedTotal=0,m.inserted=0,m.oxid=0;let h=p===$.PUS?1:.65;return m.string={L:0,Lmax:Math.min(41*m.ds,(3+4.2*J(f/2.5))*h),speed:8+4*(.5+.5*Math.sin(R*12.9898)),dir:[i,a,o],phase:0,t:0,retract:0},m.hold=[x.x,x.y,x.z],g.push(m),!0},pluckStrand:function(e){for(let t=0;t<g.length;t++)if(g[t].id===e&&g[t].pinned)return g.splice(t,1),!0;return!1},strandNear:function(e,t,n,r){let i=null,a=r*r;for(let r of g){let o=r.pinned?r.n-1:0;for(let s=o;s<r.n;s++){let o=r.p[s*3]-e,c=r.p[s*3+1]-t,l=r.p[s*3+2]-n,u=o*o+c*c+l*l;u<a&&(a=u,i=r)}}return i},holdStrand:function(e,t,n,r){e.hold=e.hold||[0,0,0],e.hold[0]=t,e.hold[1]=n,e.hold[2]=r,e.held=!0},releaseStrand:function(e){e.held=!1,e.hold=null},detachStrand:function(e){e.pinned=!1,e.free=!0,e.id=-1},addDrop:w,emitParticle:E,clear:function(){c.count=0,p.count=0,g.length=0,h.count=0,h.beadCount=0,F.absorbed=0;for(let e of Object.keys(v))v[e]=0},volumes:function(){let e=0,t=0;for(let t=0;t<c.count;t++)e+=c.data[S(t)+6];for(let e=0;e<p.count;e++)t+=4/3*__*p.data[e*8+3]**3;return{drops:e,particles:t}},stats:v,gauze:F,strands:g,gravity:s,heightAt:y,place:b,dropAt:S,exitUV:M}}function d1({head:e,seed:t=1,profile:n=`mixed`,surface:r,maps:i,tissue:a,onFilm:o}={}){r||=cp(e),a||=hn(e),i||=er(e,{seed:t});let s=nm({surface:r,tissue:a}),c=im({maps:i,response:s}),l=dg({maps:i,surface:r}),u=cg({maps:i,layers:c,marks:l}),d=new ca(t*31+7),f=t_({maps:i,surface:r}),p=u1({surface:r,maps:i,rng:d.fork(11),recline:tr,onFilm:(e,t,n,r,i)=>{f.stamp(e,t,n,r,i),o&&o(e,t,n,r,i)}}),m={head:e,surface:r,tissue:a,maps:i,response:s,layers:c,painter:u,marks:l,films:f,fluid:p,rng:d,lesions:[],time:0,seed:t,profile:n,stats:{pain:0,painPeak:0,damage:0,bloodLoss:0,internalRuptures:0,extracted:0,caps:0,punctures:0,wipes:0},events:[],patient:null,kick:0,lastStep:{pads:0,painted:0,lesionsStepped:0,ms:0}},h=(e,t)=>{for(let n of t){let t=1.2*Math.max(n.a,n.b||n.a)+4.1*(n.reach||3)+e.cav.a+1.5,r=e.x-n.x,i=e.y-n.y,a=e.z-n.z;if(r*r+i*i+a*a<t*t)return!0}return!1};m.newPatient=function({seed:e=m.seed,profile:t=m.profile,count:n}={}){m.seed=e,m.profile=t,m.time=0,s.reset(),c.reset(),u.clear(),l.reset(),f.reset();for(let e of i.dynCpu)e.fill(0);p.clear();for(let e of Object.keys(m.stats))m.stats[e]=0;m.lesions.length=0,g_({surface:r,tissue:a,seed:e,profile:t,count:n}).forEach((e,t)=>{let n=rh(e.spec,e.place,t);m.lesions.push(n),u.paint(n,!0)}),c.compose();for(let e=0;e<4;e++)i.commitAllDyn(e);let o=new ca(e*977+5);return m.patient={seed:e,profile:t,phototype:1+o.int(4),flush:o.range(.3,.7),age:Math.round(o.range(17,38)),sebum:o.range(.45,.9),lesions:m.lesions.length},m.patient},m.pickLesion=function(e,t,n,r=3){let i=null,a=1/0;for(let r of m.lesions){let o=Math.hypot(r.x-e,r.y-t,r.z-n)-r.cav.a;o<a&&(a=o,i=r)}return i&&a<=r?{lesion:i,dist:a}:null},m.localOf=function(e,t,n,r){let i=t-e.x,a=n-e.y,o=r-e.z;return[i*e.ex[0]+a*e.ex[1]+o*e.ex[2],i*e.ey[0]+a*e.ey[1]+o*e.ey[2]]},m.puncture=function(e,t,n,r,i,a){let[o,s]=m.localOf(e,t,n,r),c=_h(e,o,s,i,a,{time:m.time});return c.opened&&m.stats.punctures++,c},m.widen=(e,t,n)=>function(e,t,n){let r=e.exits[t];r&&(r.R=Math.min(n,.6*e.cav.a+.2))}(e,t,n),m.painKick=e=>{m.kick=Math.max(m.kick,Math.min(1,e))},m.prick=function(e,t,n){let i=r.nearestPoint(e,t,n,4);if(!i)return!1;let a=.012+.025*d.next();return p.addDrop(i.u,i.v,a,$.BLOOD,0,-1,0),m.stats.bloodLoss+=a,m.stats.pricks=(m.stats.pricks||0)+1,m.painKick(.42),m.damageExtra=(m.damageExtra||0)+.04,!0};let g=[0,0,0];return m.exposePlug=function(e,t,n,r=.95){let i=null,a=r;for(let r of m.lesions)Math.hypot(r.x-e,r.y-t,r.z-n)>r.cav.a+4||r.exits.forEach((o,s)=>{if(ng(r,o)<=.15)return;ih(r,o,g);let c=Math.hypot(g[0]-e,g[1]-t,g[2]-n);c<a&&(a=c,i=[r,s])});for(let r of m.lesions){if(Math.hypot(r.x-e,r.y-t,r.z-n)>r.cav.a+4||tg(r)<=.1||r.hair.exit<0)continue;let o=r.exits[r.hair.exit];if(!o)continue;ih(r,o,g);let s=Math.hypot(g[0]-e,g[1]-t,g[2]-n);s<a&&(a=s,i=[r,r.hair.exit,!0])}return i?i[2]?p.expose(i[0],i[1],{strand:mm.HAIR,radius:.055,oxid:0,extruded:i[0].hair.pulled}):p.expose(i[0],i[1]):null},m.pull=function(e,t,n,r,i){let a=m.lesions[e];if(!a)return null;if(a.hair&&a.hair.exit===t&&tg(a)>0){let e=function(e,t,n){let r=eg(e),i={moved:0,freed:!1,friction:0,ok:!1};if(!r||!r.exposed||r.freed)return i;let a=r.L-r.pulled,o=.07+.012*a+.12*e.react+.1*e.swell;if(i.friction=o,i.ok=!0,t<o||n<=0)return i;let s=Math.min(n,a);return r.pulled+=s,i.moved=s,e.dmg=Math.min(1,e.dmg+.004*s),e.react=Math.min(1,e.react+.03*s),r.L-r.pulled<=.001&&(r.freed=!0,i.freed=!0,e.inflam=Math.min(e.inflam,.12)*.5,e.swell*=.4,e.relief=1,e.events.push({type:`hairOut`,lesion:e.id})),e.dirty=!0,i}(a,n,r);return e.hair=!0,e.moved>0&&(m.painKick(.1+.25*Math.min(1,e.moved)),a.sources.push({lesion:a.id,exit:t,form:`paste`,strand:mm.HAIR,kind:0,mix:0,volume:0,rate:0,speed:0,radius:.055,oxid:0,extruded:a.hair.pulled,comp:null,pos:null,n:null}),p.ingest(a,i),a.sources.length=0),e}let o=rg(a,t,n,r,{dt:i,time:m.time});return o.moved>0&&(m.painKick(.18+.4*Math.min(1,o.moved)),p.ingest(a,i),a.sources.length=0),o},m.wipe=function(e,t,n,i,a,o){let s=m.fluid.wipe(e,t,n,i,a,o),c=r.nearestPoint(e,t,n,i+3);if(c){let e=f.wipe(c.u,c.v,i,a,o);s>.002&&f.stamp(c.u,c.v,.7*i,.07,p.stats.lastKind),e>0&&(m.stats.wiped=(m.stats.wiped||0)+e)}for(let r of m.lesions)r.wound.open&&Math.hypot(r.x-e,r.y-t,r.z-n)<i+r.cav.a&&gh(r,Math.min(1,.4*a),m.time);return m.stats.wipes+=+(s>0),s},m.step=function(e,t=[]){let n=performance.now();m.time+=e,m.events.length=0;let r=[];for(let e of t)for(let t of e.pads)r.push(t);s.step(e,t);for(let t of r)l.press(t,e);for(let t of r)p.press(t,e);l.step(e),f.step(e);let i=0,a=0,o=0,g=0;for(let t of m.lesions){let n=r.length&&h(t,r),s=e;if(!n&&!t.activeNow&&!t.dirty){if(t.sleepT+=e,t.sleepT<.25){o=Math.max(o,t.pain),g+=t.dmg;continue}s=t.sleepT,t.sleepT=0}else t.sleepT=0;if(fh(t,s,{pads:n?r:[],rng:d,time:m.time}),a++,t.sources.length){p.ingest(t,s);for(let e of t.sources)e.form===`ooze`&&(m.stats.bloodLoss+=e.volume)}for(let e of t.events){let n={...e,type:e.type,lesion:t.id,lesionType:t.type,time:m.time,x:t.x,y:t.y,z:t.z};m.events.push(n),e.type===`wallRupture`&&m.stats.internalRuptures++,e.type===`capRupture`&&m.stats.caps++,(e.type===`drained`||e.type===`hairOut`)&&m.stats.extracted++}(t.dirty||t.activeNow||t.vis)&&(i<8&&u.paint(t)&&i++,t.dirty=!1),o=Math.max(o,t.pain),g+=t.dmg}c.compose(),p.step(e);let _=s.diag.peakPressure||0,v=Math.max(0,Math.min(1,(_-70)/230))*.7;m.kick*=Math.exp(-e/.8);let y=Math.max(o,v,m.kick);return m.stats.pain+=(y-m.stats.pain)*(1-Math.exp(-e/.2)),m.stats.painPeak=Math.max(m.stats.painPeak,m.stats.pain),m.stats.damage=g+(m.damageExtra||0),m.lastStep={pads:r.length,painted:i,lesionsStepped:a,ms:performance.now()-n},m.events},m.contacts=function(e,t=[]){t.length=0;for(let n of e)for(let e of n.pads){if(t.length>=4)return t;let n=e.kind===`ring`;t.push({x:e.x,y:e.y,z:e.z,r:n?1.3*e.b+.6:Math.max(e.a,e.b||e.a),R:n?e.a:0,k:Math.min(1,e.F/(n?2.2:6))})}return t},m.lesionReport=function(e){let t=e.spec,n=hm(e.content),r=e.wallOpen?`разорван внутрь`:e.hair&&e.hair.freed?`волос извлечён`:e.drained?`опорожнён`:e.hair&&e.hair.exposed?`надрез, волос виден`:!m.treatable(e)&&!e.capOpen&&!e.exits.some(e=>e.kind===`track`)&&!e.exits.some(e=>e.emitted>0)?`не требует вмешательства`:e.capOpen||e.exits.some(e=>e.kind===`track`)?`вскрыт`:e.exits.some(e=>e.emitted>0)?`частично выдавлен`:`не тронут`;return{id:e.id,region:e.region,type:e.type,label:c_[e.type].label,state:r,left:n,initial:e.Vf0,emitted:e.emittedTotal,leaked:e.leaked,damage:e.dmg,bruise:e.bruise,inflammation:e.inflam,bleeding:e.wound.bleed,squeezable:t.squeezable}},m.treatable=e=>e.spec.squeezable||e.type===`milium`||!!e.spec.solid,m.isDone=e=>e.drained||!!(e.hair&&e.hair.freed),m.score=function(){let e=0,t=0,n=0,r=0,i=0,a=0,o=0;for(let s of m.lesions)i++,r+=s.dmg,s.wallOpen&&n++,m.treatable(s)&&(a++,m.isDone(s)&&(t++,e+=1-Math.min(.7,s.dmg))),s.inflam>s.spec.inflam+.25&&o++;return{points:Math.max(0,Math.round(1e3*e/Math.max(1,a)-450*r/Math.max(1,i)*4-120*n-40*o)),drained:t,internalRuptures:n,damage:r,bloodLoss:m.stats.bloodLoss,total:a,all:i}},m}var f1=[`finger`,`loop`,`lancet`,`tweezers`,`gauze`],p1={finger:`Пальцы`,loop:`Петля Унны`,lancet:`Ланцет`,tweezers:`Пинцет`,gauze:`Марля`},m1={finger:.9,loop:.7,lancet:.65,tweezers:.65,gauze:.5},h1={finger:{key:`spread`,label:`Зазор между пальцами`,unit:`мм`,min:1.5,max:14,step:.5,def:3.5},loop:{key:`ring`,label:`Диаметр петли`,unit:`мм`,min:1.5,max:6,step:.25,def:3.5},lancet:{key:`depth`,label:`Глубина укола`,unit:`мм`,min:.2,max:1.8,step:.1,def:.8},tweezers:{key:`grip`,label:`Раскрытие`,unit:``,min:.15,max:1,step:.05,def:.52},gauze:{key:`wet`,label:`Влажность`,unit:``,min:0,max:1,step:.1,def:0}};function g1({physics:e,group:t,camera:n,dom:r,kit:i,skin:a,controls:o=null,onMessage:s=()=>{}}){let c=e.surface,l=e.tissue,u=e.fluid,d=null,f=null,p=null,m=null,g=new _;g.name=`ToolMount`,t.add(g);for(let e of f1)i.tools[e].object3d.visible=!1,g.add(i.tools[e].object3d);let v={tool:`finger`,theta:0,rot:0,force:0,down:!1,shift:!1,param:Object.fromEntries(f1.map(e=>[e,h1[e].def])),ndc:new b(0,0),hasPointer:!1,tilt:0,tiltScale:1,hit:null,point:[0,0,0],normal:[0,0,1],contact:0,glove:1,gap:17,openness:.52,depthVis:0,depthPen:0,sink:0,stab:null,pressure:0,lesion:null,patches:[],grab:null,wet:0,tint:[.43,.019,.011],stain:0,gauzeVol:0,lastHit:null,wipeCarry:0},y={o:new q,d:new q,p:new q,inv:new h};new h;let x=new h,S=new q,C=new q,w=new q,T=new Map,E=1,D=r,O=e=>{let t=D.getBoundingClientRect();v.ndc.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height*2-1)),v.hasPointer=!0};D.addEventListener(`pointermove`,e=>{O(e)}),D.addEventListener(`pointerleave`,()=>{v.hasPointer=!1}),D.addEventListener(`pointerdown`,e=>{if(e.button===0){O(e);try{D.setPointerCapture?.(e.pointerId)}catch{}v.down=!0,function(){v.hit||=I();let e=v.hit;e&&(v.tool===`lancet`?v.stab||={t:0,phase:0,did:!1,hit:{...e}}:v.tool===`tweezers`&&(v.grab={closing:!0,strand:null,t:0,root:null,lesion:-1,exit:-1,base:[e.x,e.y,e.z]}))}()}});let k=e=>{(e.button===0||e.type===`pointercancel`)&&v.down&&(v.down=!1,z())};D.addEventListener(`pointerup`,k),D.addEventListener(`pointercancel`,k),D.addEventListener(`contextmenu`,e=>e.preventDefault()),D.addEventListener(`wheel`,e=>{(e.shiftKey||e.altKey)&&(e.preventDefault(),e.stopImmediatePropagation(),F(e.deltaY<0?1:-1))},{capture:!0,passive:!1});let A=e=>{if(e.repeat&&!/Key[QE]/.test(e.code)||e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;let t=Number(e.key);t>=1&&t<=f1.length?P(f1[t-1]):e.code===`KeyZ`?F(-1):e.code===`KeyX`?F(1):e.code===`KeyG`?(v.glove=+!v.glove,s(v.glove?`Перчатки надеты`:`Голые руки: больше чувствительность, выше риск инфекции`)):e.code===`KeyH`?(E=(E+1)%3,s(`Руки: `+[`сплошные`,`прозрачные вблизи`,`скрыты`][E])):e.code===`KeyW`?(v.param.gauze=v.param.gauze>.5?0:1,v.wet=v.param.gauze,s(v.param.gauze>.5?`Марля смочена антисептиком`:`Сухая марля`)):(e.code===`ShiftLeft`||e.code===`ShiftRight`)&&(v.shift=!0)},j=e=>{(e.code===`ShiftLeft`||e.code===`ShiftRight`)&&(v.shift=!1)};addEventListener(`keydown`,A),addEventListener(`keyup`,j);let M=new Set;addEventListener(`keydown`,e=>{/Key[QE]/.test(e.code)&&M.add(e.code)}),addEventListener(`keyup`,e=>{M.delete(e.code)});let N=()=>{v.shift=!1,M.clear(),v.down&&(v.down=!1,z())};addEventListener(`blur`,N),document.addEventListener(`visibilitychange`,()=>{document.hidden&&N()});function P(e){f1.includes(e)&&e!==v.tool&&(v.down&&(v.down=!1,z()),i.tools[v.tool].object3d.visible=!1,v.tool=e,v.force=0,v.contact=0,v.stab=null,v.grab=null,v.wipeCarry=0,s(p1[e]))}function F(e){let t=h1[v.tool],n=J(v.param[v.tool]+e*t.step,t.min,t.max);v.param[v.tool]=n,v.tool===`gauze`&&(v.wet=n)}function I(){if(!v.hasPointer)return null;t.updateMatrixWorld(!0),y.inv.copy(t.matrixWorld).invert(),y.o.copy(n.position).applyMatrix4(y.inv),y.p.set(v.ndc.x,v.ndc.y,.5).unproject(n).applyMatrix4(y.inv),y.d.copy(y.p).sub(y.o).normalize();let e=c.pick(y.o.x,y.o.y,y.o.z,y.d.x,y.d.y,y.d.z,2e3);return e?(u.place(e.u,e.v,L)&&(e.x=L.x,e.y=L.y,e.z=L.z),e):null}let L={x:0,y:0,z:0,nx:0,ny:0,nz:1};function z(){v.grab&&=(v.grab.strand&&u.releaseStrand(v.grab.strand),null)}return v.wetVis=0,{update:function(r){v.hit=I();let a=v.hit;{let e=v.tool,t=e===`loop`?8:e===`gauze`?7:12,n=(v.shift?.7:2.3)*(e===`gauze`?1.6:1),i=v.down&&v.hit&&(e===`finger`||e===`loop`||e===`gauze`);i?v.force=Math.min(t,v.force+n*r):v.force=Math.max(0,v.force-24*r),v.hit||(v.force=Math.max(0,v.force-40*r));let a=v.wasPressing;if(v.wasPressing=i&&v.force>1.2,a&&!v.wasPressing&&v.hit&&(e===`finger`||e===`loop`)){let t=v.hit,n=u.nearDrop(t.x,t.y,t.z,e===`finger`?4.5:2.6);if(n>=0){let e=u_(t.nx,t.ny,t.nz,v.theta);u.startString(n,t.nx,t.ny,t.nz,e.ey[0],e.ey[1],e.ey[2])}}M.has(`KeyQ`)&&(v.rot-=1.6*r),M.has(`KeyE`)&&(v.rot+=1.6*r),v.theta=v.rot}let h=v.tool,_=i.tools[h],y=[];if(v.pressure=0,v.lesion=null,!a)return _.object3d.visible=!1,v.patches=y,y;_.object3d.visible=!0;let b=function(e){let t=(e.u*64|0)*64+(e.v*64|0),n=T.get(t);if(n===void 0){let r=l.props(e.x,e.y,e.z);n=.35*((r.derm||1.2)+(r.fat||1.5))+.8,T.set(t,n)}return n}(a),D=v.force;if(h===`finger`){let t=e.pickLesion(a.x,a.y,a.z,6),n=t?Math.max(v.param.finger,2*t.lesion.cav.a+.8):v.param.finger,r=function(e,t,n,r,i,a){let{aT:o,aI:s,gap:c}=function(e,t){let n=Math.max(.6,Math.cbrt(Math.max(e,.05)/12)),r=5.1*n,i=4.28*n;return{aT:r,aI:i,gap:t+r+i}}(r,i),l=(o-s)/2;return{pads:[d_(e,t,n,-c/2+l,0,{kind:`hertz`,a:o,b:1.12*o,F:r,reach:a}),d_(e,t,n,c/2+l,0,{kind:`hertz`,a:s,b:1.12*s,F:r,reach:a})],gap:c}}(c,a,v.theta,D,n,b);v.gap=r.gap,D>.03&&y.push({pads:r.pads}),_.setState({force:D,gap:v.gap,glove:v.glove})}else if(h===`loop`){let e=v.param.loop,t=0;if(D>.03){let n=d_(c,a,v.theta,0,0,{kind:`ring`,a:e/2+.4,b:.5,F:D,reach:b});y.push({pads:[n]}),t=function(e,t){let n=c.frame(t.u,t.v);if(!n)return 0;let r=c.size,i=0;for(let a=0;a<10;a++){let o=Math.cos(a/10*2*Math.PI)*e.a,s=Math.sin(a/10*2*Math.PI)*e.a,c=e.ex[0]*o+e.ey[0]*s,l=e.ex[1]*o+e.ey[1]*s,d=e.ex[2]*o+e.ey[2]*s,f=(c*n.tux+l*n.tuy+d*n.tuz)/n.mmU/r,p=(c*n.tvx+l*n.tvy+d*n.tvz)/n.mmV/r;i+=u.heightAt(t.u+f,t.v+p)}return Math.min(0,i/10-u.heightAt(t.u,t.v))+.22}(n,a)}v.sink+=(t-v.sink)*(1-Math.exp(-r*30)),_.setState({force:D,ringDiameter:e})}else h===`lancet`?(function(t,n,r,i){let a=v.stab,o=v.param.lancet;if(!a){v.depthVis+=(0-v.depthVis)*(1-Math.exp(-t*20)),v.depthPen=0;return}a.t+=t;let c=X(0,.1,a.t),l=1-X(.22,.36,a.t),u=o*Math.min(c,l);if(v.depthPen=u,v.depthVis=.8+o*.6*Math.min(c,l),!a.did&&a.t>=.1){a.did=!0;let t=e.pickLesion(n.x,n.y,n.z,1.2),r=t&&t.dist<=.6?t.lesion:null;r?e.puncture(r,n.x,n.y,n.z,o,.36+.18*o).opened?s(`Прокол: `+(c_[r.type]?.label||r.type).toLowerCase()):s(`Укол слишком мелкий — вскрытия нет`):(e.prick(n.x,n.y,n.z),s(`Укол здоровой кожи`))}a.t>.4&&(v.stab=null)}(r,a,y,b),_.setState({depth:v.depthVis})):h===`tweezers`?(function(t,n,r,i){let a=v.grab,o=a?0:v.param.tweezers;if(v.openness+=(o-v.openness)*(1-Math.exp(-t*16)),a){if(a.t+=t,a.closing&&v.openness<.06){a.closing=!1;let t=u.strandNear(a.base[0],a.base[1],a.base[2],1.1)||e.exposePlug(a.base[0],a.base[1],a.base[2]);if(t){a.strand=t,a.tip=[0,0,0];let e=(t.n-1)*3;a.tip[0]=t.p[e],a.tip[1]=t.p[e+1],a.tip[2]=t.p[e+2],a.lesion=t.id>=0?Math.floor(t.id/16):-1,a.exit=t.id>=0?t.id%16:-1,a.root=t.pinned?[t.origin[0],t.origin[1],t.origin[2]]:null,a.grabHit=[n.x,n.y,n.z],a.dragged=0,s(t.pinned?t.kind===2?`Волос зажат`:`Пробка зажата`:`Подняли кусок пробки`)}else{a.pinch=!0;let t=d_(c,n,v.theta,0,0,{kind:`hertz`,a:.9,b:1.1,F:.5,reach:i});r.push({pads:[t]}),e.painKick(.3)}}if(a.pinch&&r.push({pads:[d_(c,n,v.theta,0,0,{kind:`hertz`,a:.9,b:1.1,F:.5,reach:i})]}),a.strand){let r=a.strand,i=n.x-a.grabHit[0],o=n.y-a.grabHit[1],c=n.z-a.grabHit[2],l=.8+.9*Math.hypot(i,o,c),d=[n.x+n.nx*l,n.y+n.ny*l,n.z+n.nz*l],f=a.root;if(r.pinned&&f){let n=d[0]-f[0],i=d[1]-f[1],o=d[2]-f[2],c=Math.hypot(n,i,o),l=r.length,p=Math.max(0,c-l);if(p>.02&&a.lesion>=0){let n=.09*p*(1+.5*Math.min(1,a.t)),i=e.pull(a.lesion,a.exit,n,Math.min(p,4.5*t),t);i&&i.freed?(u.detachStrand(r),s(i.hair?`Волос извлечён целиком`:`Пробка вынута`),a.root=null):i&&!i.ok&&p>.45&&(u.detachStrand(r),s(`Нить снята`),a.root=null)}let m=a.root?Math.min(c,l+.25):c,h=c>1e-6?m/c:0;a.tip[0]=f[0]+n*h,a.tip[1]=f[1]+i*h,a.tip[2]=f[2]+o*h}else a.tip[0]=d[0],a.tip[1]=d[1],a.tip[2]=d[2];u.holdStrand(r,a.tip[0],a.tip[1],a.tip[2])}}}(r,a,y,b),_.setState({openness:v.openness,force:v.grab?4:0})):h===`gauze`&&(function(t,n,r,i){let a=v.force;if(v.wetVis+=(J(v.wet+.9*J(v.gauzeVol/1.2))-v.wetVis)*(1-Math.exp(-t*4)),a<=.03){v.lastHit=null;return}let o=6.2*Math.cbrt(Math.max(a,.1)/6);r.push({pads:[d_(c,n,v.theta,0,0,{kind:`hertz`,a:o,b:o,F:a,reach:i*.8})]});let s=0;v.lastHit&&(s=Math.hypot(n.x-v.lastHit[0],n.y-v.lastHit[1],n.z-v.lastHit[2])),v.lastHit=[n.x,n.y,n.z];let l=(.5+.12*s/Math.max(t,.001)*.03+.12*a)*(.6+.8*v.wetVis),d=e.wipe(n.x,n.y,n.z,o*.9,l,t);if(d>0){v.gauzeVol+=d;let e=J(d/Math.max(.2,v.gauzeVol)),t=u.stats.lastKind??$.BLOOD,n=t===$.BLOOD?[.43,.019,.011]:t===$.PUS?[.56,.42,.12]:[.5,.4,.2];for(let t=0;t<3;t++)v.tint[t]+=(n[t]-v.tint[t])*e}}(r,a,y,b),_.setState({force:D,wetness:v.wetVis,tint:v.tint}));{let e=X(200,380,n.position.distanceTo(o?o.target:g.position)),t=i.tools[h];t.setState({ghost:E===1?1-e:0});let r=t.object3d.getObjectByName(`hand`);r&&(r.visible=E!==2)}let O=h===`lancet`?+!!v.stab:D>.03||v.grab?1:0;v.contact+=(O-v.contact)*(1-Math.exp(-r*(O>v.contact?14:8)));let k=11*(1-X(0,1,v.contact))-(h===`lancet`?v.depthPen:0)+(h===`loop`?v.sink:0),A=a.x,j=a.y,N=a.z,P=u_(a.nx,a.ny,a.nz,v.theta);h===`tweezers`&&v.grab&&v.grab.strand&&(A=v.grab.tip[0],j=v.grab.tip[1],N=v.grab.tip[2],k=0),g.position.set(A+a.nx*k,j+a.ny*k,N+a.nz*k),S.set(P.ex[0],P.ex[1],P.ex[2]),C.set(P.ey[0],P.ey[1],P.ey[2]),w.set(a.nx,a.ny,a.nz),x.makeBasis(S,C,w),g.quaternion.setFromRotationMatrix(x),d||(d=new q,f=new R,p=new R,m=new q(1,0,0)),d.set(0,-1,0).applyQuaternion(n.quaternion),t.getWorldQuaternion(p).invert(),d.applyQuaternion(p);let F=d.x*w.x+d.y*w.y+d.z*w.z;d.addScaledVector(w,-F);let L=d.length(),z=L>1e-4?Math.tanh(4*(C.x*d.x+C.y*d.y+C.z*d.z)/L):0,B=(v.tiltScale??1)*m1[h]*-z;v.tilt+=(B-v.tilt)*(1-Math.exp(-r*7)),f.setFromAxisAngle(m,v.tilt),g.quaternion.multiply(f);let V=e,H=null,U=V.pickLesion(a.x,a.y,a.z,7);return U&&(H=U.lesion),v.lesion=H,H&&(v.pressure=H.P),v.patches=y,y},select:P,state:function(){return{tool:v.tool,force:v.force,pressure:v.pressure,lesion:v.lesion,param:v.param,patches:v.patches,hasHit:!!v.hit,theta:v.theta}},adjust:F,dispose:function(){removeEventListener(`keydown`,A),removeEventListener(`keyup`,j),t.remove(g)},st:v,PARAMS:h1,refreshHands:()=>{}}}var _1=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.innerHTML=n),r};function e0({root:e=document.body,onTool:t,onNew:n,onFinish:r,onClose:i,onImage:a,imageMode:o=`auto`}){let s=_1(`style`);s.textContent=`
#ui { position: fixed; inset: 0; pointer-events: none; font: 13px/1.4 "Segoe UI", system-ui, sans-serif; color: #e9e4de; user-select: none; }
#ui * { box-sizing: border-box; }
#ui .panel { background: rgba(14,14,18,.72); border: 1px solid rgba(255,255,255,.08); border-radius: 10px; backdrop-filter: blur(6px); }
#ui .tools { position: absolute; left: 14px; top: 14px; display: flex; flex-direction: column; gap: 4px; padding: 6px; pointer-events: auto; }
#ui .tool { display: flex; align-items: center; gap: 10px; padding: 7px 12px 7px 8px; border-radius: 7px; cursor: pointer; border: 1px solid transparent; min-width: 150px; }
#ui .tool:hover { background: rgba(255,255,255,.07); }
#ui .tool.on { background: rgba(214,160,130,.18); border-color: rgba(214,160,130,.45); }
#ui .tool b { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 5px; background: rgba(255,255,255,.1); font-size: 12px; }
#ui .param { position: absolute; left: 14px; top: 236px; padding: 9px 12px; min-width: 190px; }
#ui .param .k { color: #a9a29a; font-size: 11px; text-transform: uppercase; letter-spacing: .06em; }
#ui .param .v { font-size: 17px; margin-top: 1px; }
#ui .top { position: absolute; right: 14px; top: 14px; padding: 10px 14px; min-width: 230px; pointer-events: auto; }
#ui .top .row { display: flex; justify-content: space-between; gap: 14px; }
#ui .top button, #ui .report button { margin-top: 8px; width: 100%; padding: 7px 10px; border-radius: 7px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.08); color: inherit; font: inherit; cursor: pointer; }
#ui .top button:hover, #ui .report button:hover { background: rgba(214,160,130,.25); }
#ui .gauges { position: absolute; left: 50%; bottom: 22px; transform: translateX(-50%); display: flex; gap: 18px; padding: 10px 16px; align-items: flex-end; }
#ui .g { width: 120px; }
#ui .g .l { display: flex; justify-content: space-between; font-size: 11px; color: #b6afa7; margin-bottom: 3px; }
#ui .bar { height: 7px; border-radius: 4px; background: rgba(255,255,255,.1); overflow: hidden; }
#ui .bar i { display: block; height: 100%; width: 0; background: #d9a584; transition: width .06s linear; }
#ui .bar.pain i { background: #e0605a; }
#ui .bar.dmg i { background: #c9a14a; }
#ui .bar.pr i { background: #8fb8d8; }
#ui .img { margin-top: 8px; font-size: 11px; color: #a9a29a; }
#ui .img .seg { display: flex; gap: 3px; margin-top: 3px; }
#ui .img .seg button { margin: 0; width: auto; flex: 1; padding: 4px 4px; font-size: 12px; }
#ui .img .seg button.on { background: rgba(214,160,130,.28); border-color: rgba(214,160,130,.55); }
#ui .img .st { margin-top: 3px; }
#ui .insp { position: absolute; right: 14px; top: 190px; padding: 10px 14px; min-width: 230px; display: none; }
#ui .insp h4 { margin: 0 0 4px; font-size: 14px; font-weight: 600; }
#ui .insp .s { color: #b6afa7; font-size: 12px; }
#ui .toast { position: absolute; left: 50%; bottom: 96px; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 5px; }
#ui .toast div { padding: 6px 14px; border-radius: 16px; background: rgba(14,14,18,.8); border: 1px solid rgba(255,255,255,.1); animation: fade 3.6s forwards; white-space: nowrap; }
#ui .toast div.bad { border-color: rgba(224,96,90,.6); color: #ffcfca; }
#ui .toast div.good { border-color: rgba(120,200,140,.55); }
@keyframes fade { 0% { opacity: 0; transform: translateY(6px); } 8% { opacity: 1; transform: none; } 80% { opacity: 1; } 100% { opacity: 0; } }
#ui .help { position: absolute; left: 14px; bottom: 14px; padding: 9px 12px; max-width: 330px; color: #c9c2ba; font-size: 12px; pointer-events: auto; }
#ui .help kbd { background: rgba(255,255,255,.12); border-radius: 4px; padding: 0 5px; font-family: inherit; }
#ui .vignette { position: absolute; inset: 0; background: radial-gradient(ellipse at center, transparent 55%, rgba(150,10,10,.65) 100%); opacity: 0; }
#ui .report { position: absolute; inset: 0; display: none; place-items: center; background: rgba(8,8,10,.62); pointer-events: auto; }
#ui .report .box { width: min(760px, 92vw); max-height: 86vh; overflow: auto; padding: 18px 22px; }
#ui .report h2 { margin: 0 0 4px; font-size: 20px; font-weight: 600; }
#ui .report table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 12.5px; }
#ui .report th { text-align: left; color: #a9a29a; font-weight: 500; border-bottom: 1px solid rgba(255,255,255,.12); padding: 4px 6px; }
#ui .report td { padding: 4px 6px; border-bottom: 1px solid rgba(255,255,255,.05); }
#ui .report .pts { font-size: 34px; font-weight: 600; color: #e8c4a8; }
`,document.head.appendChild(s);let c=_1(`div`);c.id=`ui`,e.appendChild(c);let l=_1(`div`,`vignette`);c.appendChild(l);let u=_1(`div`,`panel tools`),d={};f1.forEach((e,n)=>{let r=_1(`div`,`tool`,`<b>${n+1}</b><span>${p1[e]}</span>`);r.onclick=()=>t(e),u.appendChild(r),d[e]=r}),c.appendChild(u);let f=_1(`div`,`panel param`,`<div class="k"></div><div class="v"></div>`);c.appendChild(f);let p=_1(`div`,`panel top`);p.innerHTML=`<div class="row"><span style="color:#a9a29a">Пациент</span><b data-k="patient">—</b></div>
    <div class="row"><span style="color:#a9a29a">Очагов</span><b data-k="count">—</b></div>
    <div class="row"><span style="color:#a9a29a">Обработано</span><b data-k="done">—</b></div>
    <div class="row"><span style="color:#a9a29a">Кровопотеря</span><b data-k="blood">—</b></div>
    <button data-k="finish">Закончить приём (Enter)</button><button data-k="new">Следующий пациент</button>`;let m=_1(`div`,`img`,`<div>Картинка</div><div class="seg"></div><div class="st"></div>`),h=m.querySelector(`.seg`),g=m.querySelector(`.st`),_={};for(let[e,t,n]of[[`auto`,`Авто`,`Разрешение подбирается по скорости`],[`sharp`,`Чётко`,`Полное разрешение, кадров может быть меньше`],[`fast`,`Быстро`,`Сниженное разрешение, больше кадров`]]){let r=_1(`button`,``,t);r.title=n,r.onclick=()=>{for(let t in _)_[t].classList.toggle(`on`,t===e);a?.(e)},h.appendChild(r),_[e]=r}_[o]?.classList.add(`on`),p.appendChild(m),c.appendChild(p);let v=e=>p.querySelector(`[data-k=${e}]`);v(`finish`).onclick=()=>r(),v(`new`).onclick=()=>n();let y=_1(`div`,`panel insp`);c.appendChild(y);let b=_1(`div`,`panel gauges`);b.innerHTML=`
    <div class="g"><div class="l"><span>Усилие</span><b data-k="force">0 Н</b></div><div class="bar"><i data-b="force"></i></div></div>
    <div class="g"><div class="l"><span>Давление в очаге</span><b data-k="press">—</b></div><div class="bar pr"><i data-b="press"></i></div></div>
    <div class="g"><div class="l"><span>Боль</span><b data-k="pain">0</b></div><div class="bar pain"><i data-b="pain"></i></div></div>
    <div class="g"><div class="l"><span>Повреждение</span><b data-k="dmg">0</b></div><div class="bar dmg"><i data-b="dmg"></i></div></div>`,c.appendChild(b);let x=e=>b.querySelector(`[data-k=${e}]`),S=_1(`div`,`toast`);c.appendChild(S);let C=_1(`div`,`panel help`);C.innerHTML=`<b>Управление</b><br><kbd>ЛКМ</kbd> действие (удерживайте — усилие растёт), <kbd>ПКМ</kbd> камера, колесо — приближение,
    <kbd>Shift</kbd>+колесо / <kbd>Z</kbd><kbd>X</kbd> параметр, <kbd>Q</kbd><kbd>E</kbd> поворот, <kbd>1</kbd>–<kbd>5</kbd> инструмент,
    <kbd>W</kbd> смочить марлю, <kbd>G</kbd> перчатки, <kbd>Shift</kbd> при нажатии — медленнее, <kbd>F1</kbd> скрыть подсказку.`,c.appendChild(C);let w=_1(`div`,`report`);c.appendChild(w),addEventListener(`keydown`,e=>{e.code===`F1`&&(e.preventDefault(),C.style.display=C.style.display===`none`?``:`none`),e.code===`Enter`&&w.style.display!==`grid`&&r(),e.code===`Escape`&&w.style.display===`grid`&&(w.style.display=`none`,i?.())});let T={},E=(e,t,n)=>{T[e]!==n&&(T[e]=n,t.textContent=n)},D=(e,t)=>{let n=Math.round(Math.max(0,Math.min(1,t))*1e3)/10+`%`;T[`b`+e]!==n&&(T[`b`+e]=n,(e=>b.querySelector(`[data-b=${e}]`))(e).style.width=n)};return{update(e){for(let t of f1)d[t].classList.toggle(`on`,t===e.tool);let t=e.paramInfo;if(f.querySelector(`.k`).textContent=t.label,f.querySelector(`.v`).textContent=t.text,E(`patient`,v(`patient`),`№ ${e.patientNo} · ${e.sex} ${e.age}`),E(`count`,v(`count`),String(e.all??e.total)),E(`done`,v(`done`),`${e.drained} из ${e.total}`),E(`blood`,v(`blood`),e.blood.toFixed(2)+` мм³`),E(`force`,x(`force`),e.force.toFixed(1)+` Н`),D(`force`,e.force/12),E(`press`,x(`press`),e.pressure===null?`—`:e.pressure.toFixed(0)+` кПа`),D(`press`,e.pressure===null?0:e.pressure/120),E(`pain`,x(`pain`),Math.round(e.pain*100)+`%`),D(`pain`,e.pain),E(`dmg`,x(`dmg`),Math.round(e.damage*100)+`%`),D(`dmg`,e.damage),l.style.opacity=String(Math.max(0,e.pain-.35)*1.3),e.lesionInfo){let t=e.lesionInfo;y.style.display=`block`;let n=`<h4>${t.label}</h4><div class="s">${t.region} · ${t.state}</div>
          <div class="s">Осталось ${t.left.toFixed(2)} из ${t.initial.toFixed(2)} мм³</div>`;T.insp!==n&&(T.insp=n,y.innerHTML=n)}else y.style.display!==`none`&&(y.style.display=`none`,T.insp=``)},setImageInfo(e){T.img!==e&&(T.img=e,g.textContent=e)},message(e,t=``){let n=_1(`div`,t,e);for(S.appendChild(n);S.children.length>4;)S.removeChild(S.firstChild);setTimeout(()=>n.remove(),3700)},showReport(e){let t=e.rows.map(e=>`<tr><td>${e.label}</td><td>${e.region}</td><td>${e.state}</td><td>${e.left.toFixed(2)} / ${e.initial.toFixed(2)}</td><td>${Math.round(e.damage*100)}%</td></tr>`).join(``);w.innerHTML=`<div class="panel box"><h2>Итог приёма</h2><div class="pts">${e.points} очков</div>
        <div style="color:#b6afa7">Обработано: ${e.drained} из ${e.total} очагов, требовавших вмешательства (всего очагов ${e.all??e.total}) · внутренних разрывов: ${e.internalRuptures} · кровопотеря: ${e.bloodLoss.toFixed(2)} мм³</div>
        <table><tr><th>Очаг</th><th>Область</th><th>Состояние</th><th>Осталось, мм³</th><th>Травма</th></tr>${t}</table>
        <button data-k="next">Следующий пациент</button><button data-k="back" style="margin-left:0;margin-top:6px">Вернуться к пациенту (Esc)</button></div>`,w.style.display=`grid`,w.querySelector(`[data-k=next]`).onclick=()=>{w.style.display=`none`,n()},w.querySelector(`[data-k=back]`).onclick=()=>{w.style.display=`none`,i?.()}},hideReport(){w.style.display=`none`},get reportOpen(){return w.style.display===`grid`}}}function t0({h:e,physics:t,tools:n,newPatient:r}){let i=e.renderer.domElement,a=e.camera,o=e.controls,s={focus(n=()=>!0,r=110,i=0){let c=typeof n==`number`?t.lesions[n]:t.lesions.find(n);if(!c)return null;let l=e.toWorld([c.x,c.y,c.z]),u=e.toWorld([c.nx,c.ny,c.nz]).sub(e.toWorld([0,0,0])).normalize();if(i){let e=new q().crossVectors(u,new q(0,1,0)).normalize();u.applyAxisAngle(e,i)}return o.target.copy(l),a.position.copy(l).addScaledVector(u,r),o.update(),s.lesion=c,{id:c.id,type:c.type,region:c.region,a:c.cav.a,popP:c.spec.popP}},screenOf(t=s.lesion,n=0,r=0){let o=e.toWorld([t.x,t.y,t.z]).project(a),c=i.getBoundingClientRect();return[c.left+(o.x*.5+.5)*c.width+n,c.top+(-o.y*.5+.5)*c.height+r]},move(e=0,t=0,n=s.lesion){let[r,a]=s.screenOf(n,e,t);s.px=r,s.py=a,i.dispatchEvent(new PointerEvent(`pointermove`,{clientX:r,clientY:a,pointerId:7,bubbles:!0}))},press(){i.dispatchEvent(new PointerEvent(`pointerdown`,{button:0,buttons:1,clientX:s.px,clientY:s.py,pointerId:7,bubbles:!0}))},release(){i.dispatchEvent(new PointerEvent(`pointerup`,{button:0,buttons:0,clientX:s.px,clientY:s.py,pointerId:7,bubbles:!0}))},key(e,t=!0){dispatchEvent(new KeyboardEvent(t?`keydown`:`keyup`,{code:e,key:e.startsWith(`Digit`)?e.slice(5):e,bubbles:!0}))},tool(e){n.select(e)},wait:e=>new Promise(t=>setTimeout(t,e)),state(){let e=s.lesion,r=t.fluid.state;return{t:+t.time.toFixed(2),force:+n.st.force.toFixed(2),P:e?+e.P.toFixed(1):null,report:e?t.lesionReport(e):null,drops:r.drops.count,particles:r.particles.count,strands:r.strands.count,stats:{...t.stats},fps:s.fps}},newPatient:r},c=0,l=performance.now();return e.onFrame(()=>{c++;let e=performance.now();e-l>1e3&&(s.fps=+(c*1e3/(e-l)).toFixed(1),c=0,l=e)}),window.__dev=s,s}function n0({h:e,env:t,target:n=42,onChange:r=()=>{}}){let i=e.renderer.getContext(),a=i.getExtension(`EXT_disjoint_timer_query_webgl2`),o=[],s=null,c=[],l={gpu:0,scale:e.renderScale,step:0,timer:!!a,fps:0,mode:`авто`},u=!1,d=1,f=0,p=0,m=3,h=[],g=!1,_=0,v=[{dof:!0,ssao:!0},{dof:!1,ssao:!0},{dof:!1,ssao:!1}];function y(e){let n=v[e];t.passes.dof=n.dof,t.passes.ssao=n.ssao,l.step=e}function b(t){return t=Math.max(.649,Math.min(1,Math.round(t*20)/20)),Math.abs(t-e.renderScale)<1e-6?!1:(e.setRenderScale(t),l.scale=t,r(l),!0)}let x=(e,t)=>e[Math.min(e.length-1,Math.floor(e.length*t))];return{begin:function(){if(!a||s||o.length>6)return;let e=i.createQuery();i.beginQuery(a.TIME_ELAPSED_EXT,e),s=e},end:function(){s&&=(i.endQuery(a.TIME_ELAPSED_EXT),o.push(s),null)},update:function(){if(g||u){_=performance.now();return}let t=performance.now(),s=_?t-_:0;if(_=t,document.hidden||s>400){f=0,h=[],c=[],m=Math.max(m,1);return}if(a&&function(){for(;o.length;){let e=o[0];if(!i.getQueryParameter(e,i.QUERY_RESULT_AVAILABLE))break;o.shift(),i.getParameter(a.GPU_DISJOINT_EXT)||c.push(i.getQueryParameter(e,i.QUERY_RESULT)/1e6),i.deleteQuery(e)}}(),h.push(s),(f+=s/1e3)<1.6)return;f=0;let d=h.slice().sort((e,t)=>e-t),S=d.length?x(d,.6):0;l.fps=d.length/Math.max(.001,d.reduce((e,t)=>e+t,0)/1e3);let C=S*.8;if(c.length>=6){let e=c.slice().sort((e,t)=>e-t);C=Math.min(x(e,.6),S*1.1)}if(c=[],h=[],l.gpu=C,m>0){m--;return}if(!C||d.length<12)return;let w=e.renderScale;if(C>n*1.1){if(p=0,w>.651){let e=w*Math.sqrt(n*.95/C);if(b(Math.min(e,w-.05))){m=1;return}}C>n*1.4&&l.step<v.length-1&&(y(l.step+1),m=2,r(l))}else if(w<1&&C*((w+.05)/w)**2<n*.93||w>=1&&l.step>0&&C<n*.7){if(++p>=3){if(p=0,l.step>0)y(l.step-1),m=2,r(l);else if(w<1){let e=w*Math.sqrt(n*.9/C);b(Math.max(w+.05,Math.min(1,e))-.001)&&(m=2)}}}else p=0},settle:function(t){if(!g){if(t&&!u){if(m>0||!l.gpu)return;let t=Math.min(1,Math.floor(e.renderScale*Math.sqrt(80/l.gpu)*20)/20);if(t<=e.renderScale+.04)return;d=e.renderScale,u=!0,e.setRenderScale(t),l.scale=t}else!t&&u&&(u=!1,e.setRenderScale(d),l.scale=d,f=0,h=[],c=[],m=Math.max(m,1))}},info:l,setMode:function(t){u=!1,l.mode={auto:`авто`,sharp:`чётко`,fast:`быстро`}[t]||`авто`,g=t!==`auto`,f=0,p=0,m=3,h=[],c=[],t===`sharp`?(y(0),e.setRenderScale(1)):t===`fast`&&e.setRenderScale(.6),l.scale=e.renderScale,r(l)},setManual(e){g=e,l.mode=e?`ручной`:`авто`}}}var r0={forehead:`лоб`,glabella:`межбровье`,temple:`висок`,eyelid:`веко`,periorbital:`вокруг глаза`,cheek:`щека`,noseDorsum:`спинка носа`,noseTip:`кончик носа`,upperLipSkin:`над губой`,lips:`губы`,chin:`подбородок`,jaw:`челюсть`,neck:`шея`,ear:`ухо`},i0=[`mixed`,`blackheads`,`inflamed`,`cystic`],a0=[[.075,.031,.015],[.035,.016,.01],[.17,.085,.035],[.012,.01,.009],[.25,.12,.05]],o0=new URLSearchParams(location.search),s0=document.getElementById(`boot`),c0=e=>{s0&&(s0.textContent=e)};(async function(){c0(`загрузка головы…`);let e=[`low`,`medium`,`high`,`ultra`].includes(o0.get(`quality`))?o0.get(`quality`):`ultra`,t=o0.get(`sex`)===`female`?`female`:`male`,n=await rr({parent:document.getElementById(`stage`),title:`Пора`,quality:e,fallbackSkin:!1,headOptions:{family:o0.get(`head`)||`h1`,variant:t},splitScale:!0}),{renderer:r,scene:i,world:a,camera:o,controls:s,head:c,maps:l}=n;n.hud.style.display=o0.has(`debug`)?``:`none`,addEventListener(`keydown`,e=>{e.code===`F2`&&(n.hud.style.display=n.hud.style.display===`none`?``:`none`)}),s.mouseButtons={LEFT:-1,MIDDLE:D.PAN,RIGHT:D.ROTATE},s.minPolarAngle=.15,s.maxPolarAngle=Math.PI*.78,s.minDistance=30,s.maxDistance=900,c0(`физика…`),a.remove(n.mesh),n.mesh.material.dispose();let u=d1({head:c,maps:l,seed:Number(o0.get(`seed`))||1+Math.floor(Math.random()*99999),profile:o0.get(`profile`)||`mixed`});c0(`кожа и кабинет…`);let d=mi(n);a.add(d.object3d),i.remove(...i.children.filter(e=>e.isLight));let f=fs(n);n.onResize(f.resize),n.onResize(()=>f.setScale(n.renderScale)),f.setScale(n.renderScale);let p=uc({head:c,maps:l,quality:e});a.add(p.object3d);let m=ll({scene:i,head:c,maps:l,quality:e});a.add(m.object3d);let h=mf({quality:e}),g=null;try{g=hf(c),d.mesh.geometry=g.geometry}catch(e){console.warn(`LOD отключён:`,e.message)}n.onQuality(e=>{d.setQuality(e),f.setQuality(e),p.setQuality(e),m.setQuality(e),h.setQuality(e),x.refreshHands()});let _={patientNo:0,finished:!1,sex:t,drainedCache:0,lastEvent:``,treatTotal:0},v=(()=>{try{let e=localStorage.getItem(`pore.image`);return[`auto`,`sharp`,`fast`].includes(e)?e:`auto`}catch{return`auto`}})(),y=e0({onTool:e=>x.select(e),onNew:()=>S(),onFinish:()=>C(),onClose:()=>{_.finished=!1},imageMode:v,onImage:e=>{try{localStorage.setItem(`pore.image`,e)}catch{}k.setMode(e)}}),x=g1({physics:u,group:a,camera:o,dom:r.domElement,kit:h,skin:d,controls:s,onMessage:e=>y.message(e)});function S(){_.patientNo++,_.finished=!1;let e=_.patientNo===1&&o0.get(`seed`)?Number(o0.get(`seed`)):1+Math.floor(Math.random()*99999),n=_.patientNo===1&&o0.get(`profile`)?o0.get(`profile`):i0[(_.patientNo-1)%i0.length],r=u.newPatient({seed:e,profile:n});_.treatTotal=u.lesions.filter(u.treatable).length,d.setPatient({phototype:r.phototype,flush:r.flush,age:r.age,sebum:r.sebum});let i=e*7919%a0.length;p.setPatient({sex:t,hairColor:a0[i],grey:Math.max(0,(r.age-30)/20),stubble:t===`male`?.3:0,seed:e}),_.age=r.age,y.hideReport(),y.message(`Пациент № ${_.patientNo}: ${r.lesions} очагов, вмешательства требуют ${_.treatTotal}`)}S();function C(){let e=u.score(),t=u.lesions.map(e=>({...u.lesionReport(e),region:r0[e.region]||e.region||``}));y.showReport({...e,rows:t}),_.finished=!0}let w={capRupture:[`Крышка лопнула`,``],wallRupture:[`Внутренний разрыв — содержимое ушло в ткани`,`bad`],drained:[`Очаг опорожнён`,`good`],puncture:[`Прокол`,``],plugOut:[`Пробка удалена`,`good`],hairOut:[`Волос извлечён, воспаление спадёт`,`good`]},T=new Map,E=0,O=new b;n.onFrame(e=>{y.reportOpen&&(e=0);let n=x.update(e);if(e>0){let t=u.step(Math.min(e,1/30),n);t.length&&function(e){for(let t of e){let e=w[t.type];if(!e)continue;let n=t.type+t.lesion;(T.get(n)||-9)>u.time-2||(T.set(n,u.time),y.message(`${e[0]} · ${t.lesionType&&u.lesions[t.lesion]?.spec.label||``}`.replace(/ · $/,``),e[1]))}}(t)}d.setContacts(u.contacts(n)),p.update(e,o),m.update(u.fluid.state,o,e),g&&g.update(o,d.mesh,f.renderHeight),f.setFocus(o.position.distanceTo(s.target)),(E+=e)>.05&&(E=0,function(){let e=x.state(),n=x.PARAMS[e.tool],r=e.param[e.tool],i;i=e.tool===`tweezers`?r>.6?`широко`:r>.3?`средне`:`узко`:e.tool===`gauze`?r>.5?`смочена`:`сухая`:r.toFixed(1)+` `+n.unit;let a=0;for(let e of u.lesions)u.isDone(e)&&a++;let o=null;if(e.lesion&&e.hasHit){let t=u.lesionReport(e.lesion);o={label:t.label,state:t.state,left:t.left,initial:t.initial,region:r0[e.lesion.region]||``}}y.update({tool:e.tool,force:e.force,pressure:o&&e.force>.05?e.pressure:null,pain:u.stats.pain,damage:Math.min(1,u.stats.damage/Math.max(8,u.lesions.length*.6)),patientNo:_.patientNo,sex:t===`male`?`м`:`ж`,age:_.age||0,total:_.treatTotal,all:u.lesions.length,drained:a,blood:u.stats.bloodLoss,paramInfo:{label:n.label+` (Shift+колесо)`,text:i},lesionInfo:o})}())});let k=n0({h:n,env:f});o0.get(`fixed`)===`1`&&k.setManual(!0),v!==`auto`&&o0.get(`fixed`)!==`1`&&k.setMode(v);let A=0,j=0,M=()=>{A=performance.now()};for(let e of[`pointermove`,`wheel`,`keydown`,`keyup`])addEventListener(e,M,{passive:!0});addEventListener(`pointerdown`,()=>{j++,M()}),addEventListener(`pointerup`,()=>{j=Math.max(0,j-1),M()});let N=new q,P=new q;n.onFrame(()=>{let e=N.distanceToSquared(o.position)+P.distanceToSquared(s.target)>1e-6;N.copy(o.position),P.copy(s.target),e&&M(),k.settle(!j&&performance.now()-A>450&&!_.finished),k.update();let t=r.getDrawingBufferSize(O);y.setImageInfo(Math.round(t.x*n.renderScale)+`×`+Math.round(t.y*n.renderScale)+` → `+t.x+`×`+t.y+(k.info.fps?` · `+k.info.fps.toFixed(0)+` к/с`:``))}),n.onPreRender((e,t)=>{k.begin(),d.preRender(e,t)}),n.setRender(e=>{f.render(e),k.end()}),s0?.remove(),t0({h:n,physics:u,tools:x,newPatient:S}),window.__game={gov:k,h:n,physics:u,skin:d,env:f,hair:p,fluids:m,kit:h,tools:x,hud:y,lod:g,game:_,newPatient:S,finish:C}})().catch(e=>{console.error(e);let t=document.getElementById(`boot`);t&&(t.textContent=`Ошибка запуска: `+e.message)});