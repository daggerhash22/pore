(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var rn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},er={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dl=1e3,lu=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,M=1031,N=1033,P=33776,F=33777,I=33778,L=33779,R=35840,z=35841,B=35842,V=35843,H=36196,U=37492,ee=37496,te=37488,W=37489,ne=37490,G=37491,re=37808,ie=37809,ae=37810,oe=37811,se=37812,ce=37813,le=37814,ue=37815,de=37816,fe=37817,pe=37818,me=37819,he=37820,ge=37821,_e=36492,ve=36494,ye=36495,be=36283,xe=36284,Se=36285,Ce=36286,we=2300,Te=2301,K=2302,Ee=2303,et=2400,tt=2401,q=2402,nt=3200,rt=`srgb`,J=`srgb-linear`,it=`linear`,at=`srgb`,ot=7680,st=35044,ct=35048,lt=2e3;function ut(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var dt={};function ft(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function pt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Y(...e){e=pt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function mt(...e){e=pt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ht(...e){let t=e.join(` `);t in dt||(dt[t]=!0,Y(...e))}var gt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},_t=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},vt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),yt=1234567,bt=Math.PI/180,xt=180/Math.PI;function St(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(vt[e&255]+vt[e>>8&255]+vt[e>>16&255]+vt[e>>24&255]+`-`+vt[t&255]+vt[t>>8&255]+`-`+vt[t>>16&15|64]+vt[t>>24&255]+`-`+vt[n&63|128]+vt[n>>8&255]+`-`+vt[n>>16&255]+vt[n>>24&255]+vt[r&255]+vt[r>>8&255]+vt[r>>16&255]+vt[r>>24&255]).toLowerCase()}function Ct(e,t,n){return Math.max(t,Math.min(n,e))}function wt(e,t){return(e%t+t)%t}function Tt(e,t,n){return(1-n)*e+n*t}function Et(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function en(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function tn(e,t){if(t.constructor===Float32Array)return e;let n=en(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function nn(e,t){if(t.constructor===Float32Array)return e;let n=en(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var e={DEG2RAD:bt,RAD2DEG:xt,generateUUID:St,clamp:Ct,euclideanModulo:wt,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Tt,damp:function(e,t,n,r){return Tt(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(wt(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(yt=e);let t=yt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*bt},radToDeg:function(e){return e*xt},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:Et,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:Y(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:nn,denormalize:tn},X=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Y(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return on.copy(this).projectOnVector(e),this.sub(on)}reflect(e){return this.sub(on.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},on=new Z,sn=new an,cn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ht(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ln.makeScale(e,t)),this}rotate(e){return ht(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ln.makeRotation(-e)),this}translate(e,t){return ht(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ln.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ln=new cn,un=new cn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dn=new cn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),fn=function(){let e={enabled:!0,workingColorSpace:J,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=pn(e.r),e.g=pn(e.g),e.b=pn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=mn(e.r),e.g=mn(e.g),e.b=mn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?it:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[J]:{primaries:t,whitePoint:r,transfer:it,toXYZ:un,fromXYZ:dn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:rt},outputColorSpaceConfig:{drawingBufferColorSpace:rt}},[rt]:{primaries:t,whitePoint:r,transfer:at,toXYZ:un,fromXYZ:dn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:rt}}}),e}();function pn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function mn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var hn,gn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hn===void 0&&(hn=ut(`canvas`)),hn.width=e.width,hn.height=e.height;let t=hn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=hn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ut(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=pn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(pn(t[e]/255)*255):t[e]=pn(t[e]);return{data:t,width:e.width,height:e.height}}return Y(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},_n=0,vn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_n++}),this.uuid=St(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(yn(r[t].image)):e.push(yn(r[t]))}else e=yn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function yn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?gn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Y(`Texture: Unable to serialize Texture.`),{})}var bn=0,xn=new Z,Sn=class e extends _t{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=lu,i=lu,a=c,o=u,s=E,l=d,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bn++}),this.uuid=St(),this.name=``,this.source=new vn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=s,this.internalFormat=null,this.type=l,this.offset=new X(0,0),this.repeat=new X(1,1),this.center=new X(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new cn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xn).x}get height(){return this.source.getSize(xn).y}get depth(){return this.source.getSize(xn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Y(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Y(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dl:e.x-=Math.floor(e.x);break;case lu:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case dl:e.y-=Math.floor(e.y);break;case lu:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null,Sn.DEFAULT_MAPPING=300,Sn.DEFAULT_ANISOTROPY=1;var Cn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wn=class extends _t{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Cn(0,0,e,t),this.scissorTest=!1,this.viewport=new Cn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Sn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new vn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Tn=class extends wn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},En=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=lu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=lu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},tr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/nr.setFromMatrixColumn(e,0).length(),i=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ir,e,ar)}lookAt(e,t,n){let r=this.elements;return cr.subVectors(e,t),cr.lengthSq()===0&&(cr.z=1),cr.normalize(),or.crossVectors(n,cr),or.lengthSq()===0&&(Math.abs(n.z)===1?cr.x+=1e-4:cr.z+=1e-4,cr.normalize(),or.crossVectors(n,cr)),or.normalize(),sr.crossVectors(cr,or),r[0]=or.x,r[4]=sr.x,r[8]=cr.x,r[1]=or.y,r[5]=sr.y,r[9]=cr.y,r[2]=or.z,r[6]=sr.z,r[10]=cr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=nr.set(r[0],r[1],r[2]).length(),o=nr.set(r[4],r[5],r[6]).length(),s=nr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),rr.copy(this);let c=1/a,l=1/o,u=1/s;return rr.elements[0]*=c,rr.elements[1]*=c,rr.elements[2]*=c,rr.elements[4]*=l,rr.elements[5]*=l,rr.elements[6]*=l,rr.elements[8]*=u,rr.elements[9]*=u,rr.elements[10]*=u,t.setFromRotationMatrix(rr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=lt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=lt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new Z,rr=new tr,ir=new Z(0,0,0),ar=new Z(1,1,1),or=new Z,sr=new Z,cr=new Z,lr=new tr,ur=new an,dr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ct(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Y(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ur.setFromEuler(this),this.setFromQuaternion(ur,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dr.DEFAULT_ORDER=`XYZ`;var fr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pr=0,mr=new Z,hr=new an,gr=new tr,_r=new Z,vr=new Z,yr=new Z,br=new an,xr=new Z(1,0,0),Sr=new Z(0,1,0),Cr=new Z(0,0,1),wr={type:`added`},Tr={type:`removed`},Er={type:`childadded`,child:null},ei={type:`childremoved`,child:null},ti=class e extends _t{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=St(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new dr,r=new an,i=new Z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tr},normalMatrix:{value:new cn}}),this.matrix=new tr,this.matrixWorld=new tr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(xr,e)}rotateY(e){return this.rotateOnAxis(Sr,e)}rotateZ(e){return this.rotateOnAxis(Cr,e)}translateOnAxis(e,t){return mr.copy(e).applyQuaternion(this.quaternion),this.position.add(mr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xr,e)}translateY(e){return this.translateOnAxis(Sr,e)}translateZ(e){return this.translateOnAxis(Cr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(vr,_r,this.up):gr.lookAt(_r,vr,this.up),this.quaternion.setFromRotationMatrix(gr),r&&(gr.extractRotation(r.matrixWorld),hr.setFromRotationMatrix(gr),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?mt(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null):mt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tr),ei.child=e,this.dispatchEvent(ei),ei.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gr.multiply(e.parent.matrixWorld)),e.applyMatrix4(gr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,yr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,br,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ti.DEFAULT_UP=new Z(0,1,0),ti.DEFAULT_MATRIX_AUTO_UPDATE=!0,ti.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=class extends ti{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ri={type:`move`},ii=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ri)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ai={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},oi={h:0,s:0,l:0},si={h:0,s:0,l:0};function ci(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var li=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,fn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=fn.workingColorSpace){return this.r=e,this.g=t,this.b=n,fn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=fn.workingColorSpace){if(e=wt(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ci(i,r,e+1/3),this.g=ci(i,r,e),this.b=ci(i,r,e-1/3)}return fn.colorSpaceToWorking(this,r),this}setStyle(e,t=rt){function n(t){t!==void 0&&parseFloat(t)<1&&Y(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Y(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Y(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rt){let n=ai[e.toLowerCase()];return n===void 0?Y(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}copyLinearToSRGB(e){return this.r=mn(e.r),this.g=mn(e.g),this.b=mn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rt){return fn.workingToColorSpace(ui.copy(this),e),Math.round(Ct(ui.r*255,0,255))*65536+Math.round(Ct(ui.g*255,0,255))*256+Math.round(Ct(ui.b*255,0,255))}getHexString(e=rt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=fn.workingColorSpace){fn.workingToColorSpace(ui.copy(this),t);let n=ui.r,r=ui.g,i=ui.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=fn.workingColorSpace){return fn.workingToColorSpace(ui.copy(this),t),e.r=ui.r,e.g=ui.g,e.b=ui.b,e}getStyle(e=rt){fn.workingToColorSpace(ui.copy(this),e);let t=ui.r,n=ui.g,r=ui.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(si);let n=Tt(oi.h,si.h,t),r=Tt(oi.s,si.s,t),i=Tt(oi.l,si.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new li;li.NAMES=ai;var di=class extends ti{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new Z,pi=new Z,mi=new Z,hi=new Z,gi=new Z,_i=new Z,vi=new Z,yi=new Z,bi=new Z,xi=new Z,Si=new Cn,Ci=new Cn,wi=new Cn,Ti=class e{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fi.subVectors(e,t),r.cross(fi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){fi.subVectors(r,t),pi.subVectors(n,t),mi.subVectors(e,t);let a=fi.dot(fi),o=fi.dot(pi),s=fi.dot(mi),c=pi.dot(pi),l=pi.dot(mi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hi)!==null&&hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,hi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,hi.x),s.addScaledVector(a,hi.y),s.addScaledVector(o,hi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Si.setScalar(0),Ci.setScalar(0),wi.setScalar(0),Si.fromBufferAttribute(e,t),Ci.fromBufferAttribute(e,n),wi.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Si,i.x),a.addScaledVector(Ci,i.y),a.addScaledVector(wi,i.z),a}static isFrontFacing(e,t,n,r){return fi.subVectors(n,t),pi.subVectors(e,t),fi.cross(pi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),fi.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;gi.subVectors(r,n),_i.subVectors(i,n),yi.subVectors(e,n);let s=gi.dot(yi),c=_i.dot(yi);if(s<=0&&c<=0)return t.copy(n);bi.subVectors(e,r);let l=gi.dot(bi),u=_i.dot(bi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(gi,a);xi.subVectors(e,i);let f=gi.dot(xi),p=_i.dot(xi);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_i,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return vi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(vi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(gi,a).addScaledVector(_i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ei=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ta.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ta.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ta.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ta):ta.fromBufferAttribute(r,t),ta.applyMatrix4(e.matrixWorld),this.expandByPoint(ta);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ta),ta.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(la),ua.subVectors(this.max,la),ra.subVectors(e.a,la),ia.subVectors(e.b,la),aa.subVectors(e.c,la),oa.subVectors(ia,ra),sa.subVectors(aa,ia),ca.subVectors(ra,aa);let t=[0,-oa.z,oa.y,0,-sa.z,sa.y,0,-ca.z,ca.y,oa.z,0,-oa.x,sa.z,0,-sa.x,ca.z,0,-ca.x,-oa.y,oa.x,0,-sa.y,sa.x,0,-ca.y,ca.x,0];return!pa(t,ra,ia,aa,ua)||(t=[1,0,0,0,1,0,0,0,1],!pa(t,ra,ia,aa,ua))?!1:(da.crossVectors(oa,sa),t=[da.x,da.y,da.z],pa(t,ra,ia,aa,ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ta).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ta).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ea)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ea=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ta=new Z,na=new Ei,ra=new Z,ia=new Z,aa=new Z,oa=new Z,sa=new Z,ca=new Z,la=new Z,ua=new Z,da=new Z,fa=new Z;function pa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fa.fromArray(e,a);let o=i.x*Math.abs(fa.x)+i.y*Math.abs(fa.y)+i.z*Math.abs(fa.z),s=t.dot(fa),c=n.dot(fa),l=r.dot(fa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ma=new Z,ha=new X,ga=0,_a=class extends _t{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ga++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=st,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:en(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXYZ(t,ma.x,ma.y,ma.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix4(e),this.setXYZ(t,ma.x,ma.y,ma.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyNormalMatrix(e),this.setXYZ(t,ma.x,ma.y,ma.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.transformDirection(e),this.setXYZ(t,ma.x,ma.y,ma.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?tn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?nn(e,this.array):Math.round(e*t)}},va=class extends _a{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ya=class extends _a{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ba=class extends _a{constructor(e,t,n){super(new Float32Array(e),t,n)}},xa=new Ei,Sa=new Z,Ca=new Z,wa=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?xa.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sa.subVectors(e,this.center);let t=Sa.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Sa,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sa.copy(e.center).add(Ca)),this.expandByPoint(Sa.copy(e.center).sub(Ca)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ta=0,Ea=new tr,eo=new ti,to=new Z,no=new Ei,ro=new Ei,io=new Z,ao=class e extends _t{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ta++}),this.uuid=St(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ya:va)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new cn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ea.makeRotationFromQuaternion(e),this.applyMatrix4(Ea),this}rotateX(e){return Ea.makeRotationX(e),this.applyMatrix4(Ea),this}rotateY(e){return Ea.makeRotationY(e),this.applyMatrix4(Ea),this}rotateZ(e){return Ea.makeRotationZ(e),this.applyMatrix4(Ea),this}translate(e,t,n){return Ea.makeTranslation(e,t,n),this.applyMatrix4(Ea),this}scale(e,t,n){return Ea.makeScale(e,t,n),this.applyMatrix4(Ea),this}lookAt(e){return eo.lookAt(e),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ba(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Y(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)mt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];no.setFromBufferAttribute(n),this.morphTargetsRelative?(io.addVectors(this.boundingBox.min,no.min),this.boundingBox.expandByPoint(io),io.addVectors(this.boundingBox.max,no.max),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(no.min),this.boundingBox.expandByPoint(no.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)mt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Z,1/0);else if(e){let n=this.boundingSphere.center;if(no.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ro.setFromBufferAttribute(n),this.morphTargetsRelative?(io.addVectors(no.min,ro.min),no.expandByPoint(io),io.addVectors(no.max,ro.max),no.expandByPoint(io)):(no.expandByPoint(ro.min),no.expandByPoint(ro.max))}no.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)io.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(io));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)io.fromBufferAttribute(a,t),o&&(to.fromBufferAttribute(e,t),io.add(to)),r=Math.max(r,n.distanceToSquared(io))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&mt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _a(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Z,s[e]=new Z;let l=new Z,u=new Z,d=new Z,f=new X,p=new X,m=new X,h=new Z,g=new Z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Z,b=new Z,x=new Z,S=new Z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _a(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Z,i=new Z,a=new Z,o=new Z,s=new Z,c=new Z,l=new Z,u=new Z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)io.fromBufferAttribute(e,t),io.normalize(),e.setXYZ(t,io.x,io.y,io.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _a(a,r,i)}if(this.index===null)return Y(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},oo=new Z,so=new Z,co=new cn,lo=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=oo.subVectors(n,t).cross(so.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(oo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||co.getNormalMatrix(e),r=this.coplanarPoint(oo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},uo=0,fo=class extends _t{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=St(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new li(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ot,this.stencilZFail=ot,this.stencilZPass=ot,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Y(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Y(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new li().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new lo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new X().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new X().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},po=new Z,mo=new Z,ho=new Z,go=new Z,_o=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,po)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=po.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(po.copy(this.origin).addScaledVector(this.direction,t),po.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mo.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),go.copy(this.origin).sub(mo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ho),o=go.dot(this.direction),s=-go.dot(ho),c=go.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mo).addScaledVector(ho,d),f}intersectSphere(e,t){if(e.radius<0)return null;po.subVectors(e.center,this.origin);let n=po.dot(this.direction),r=po.dot(po)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,po)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,z=O-P*A,B=k-F*A,V=j-P*N,H=M-F*N,U=V*B-H*z,ee=L*H-R*V,te=z*R-B*L;if(r){if(U<0||ee<0||te<0)return null}else if((U<0||ee<0||te<0)&&(U>0||ee>0||te>0))return null;let W=U+ee+te;if(W===0)return null;let ne=I*(U*D+ee*A+te*N);return(W>0?ne<0:ne>0)?null:this.at(ne/W,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vo=class extends fo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new li(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yo=new tr,bo=new _o,xo=new wa,So=new Z,Co=new Z,wo=new Z,To=new Z,Eo=new Z,es=new Z,ts=new Z,ns=new Z,rs=class extends ti{constructor(e=new ao,t=new vo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){es.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Eo.fromBufferAttribute(s,e),a?es.addScaledVector(Eo,r):es.addScaledVector(Eo.sub(t),r))}t.add(es)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(i),bo.copy(e.ray).recast(e.near),xo.containsPoint(bo.origin)===!1&&(bo.intersectSphere(xo,So)===null||bo.origin.distanceToSquared(So)>(e.far-e.near)**2)||(yo.copy(i).invert(),bo.copy(e.ray).applyMatrix4(yo),(n.boundingBox===null||bo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=is(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=is(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=is(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=is(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function is(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Co),e.getVertexPosition(c,wo),e.getVertexPosition(l,To);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ns.copy(s),ns.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ns);return c<n.near||c>n.far?null:{distance:c,point:ns.clone(),object:e}}(e,t,n,r,Co,wo,To,ts);if(u){let e=new Z;Ti.getBarycoord(ts,Co,wo,To,e),i&&(u.uv=Ti.getInterpolatedAttribute(i,s,c,l,e,new X)),a&&(u.uv1=Ti.getInterpolatedAttribute(a,s,c,l,e,new X)),o&&(u.normal=Ti.getInterpolatedAttribute(o,s,c,l,e,new Z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Z,materialIndex:0};Ti.getNormal(Co,wo,To,t.normal),u.face=t,u.barycoord=e}return u}var as=class extends Sn{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},os=class extends _a{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ss=new tr,cs=new tr,ls=[],us=new Ei,ds=new tr,fs=new rs,ps=new wa,ms=class extends rs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ds)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),us.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(us)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),ps.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(n),e.ray.intersectsSphere(ps)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ss),cs.multiplyMatrices(n,ss),fs.matrixWorld=cs,fs.raycast(e,ls);for(let e=0,n=ls.length;e<n;e++){let n=ls[e];n.instanceId=i,n.object=this,t.push(n)}ls.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new as(new Float32Array(r*this.count),r,this.count,k,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hs=new wa,gs=new X(.5,.5),_s=new Z,vs=class{constructor(e=new lo,t=new lo,n=new lo,r=new lo,i=new lo,a=new lo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=lt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){return hs.center.set(0,0,0),hs.radius=.7071067811865476+gs.distanceTo(e.center),hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_s.x=r.normal.x>0?e.max.x:e.min.x,_s.y=r.normal.y>0?e.max.y:e.min.y,_s.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_s)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ys=new tr,bs=class e{constructor(){this.coordinateSystem=lt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ys.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vs),n[e].setFromProjectionMatrix(ys,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vs),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},xs=class extends Sn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ss=class extends Sn{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cs=class extends Ss{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ws=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ts=class e extends ao{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ba(c,3)),this.setAttribute(`normal`,new ba(l,3)),this.setAttribute(`uv`,new ba(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Es=class e extends ao{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new Z,_=new Z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ba(u,3)),this.setAttribute(`normal`,new ba(d,3)),this.setAttribute(`uv`,new ba(f,2));function _(n){let i=p,a=new X,m=new Z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ec=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Y(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new X:new Z);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Z,r=[],i=[],a=[],o=new Z,s=new tr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Z)}i[0]=new Z,a[0]=new Z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Ct(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Ct(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function tc(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var nc=class extends ec{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(tc(e,n.x,r.x,i.x,a.x),tc(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};function rc(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ic(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ic(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(hc(o))}i.sort(dc);for(let e=0;e<i.length;e++)n=fc(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return oc(a,o,n,s,c,l,0),o}function ic(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ec(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ec(i/r|0,e[i],e[i+1],a);return a&&bc(a,a.next)&&(el(a),a=a.next),a}function ac(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(bc(n,n.next)||yc(n.prev,n,n.next)===0)){if(el(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function oc(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=mc(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?cc(e,r,i,a):sc(e))t.push(c.i,e.i,l.i),el(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=lc(ac(e),t),oc(e,t,n,r,i,a,2)):o===2&&uc(e,t,n,r,i,a):oc(ac(e),t,n,r,i,a,1);break}}}function sc(e){let t=e.prev,n=e.next;if(yc(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&_c(r,o,i,s,a,c,p.x,p.y)&&yc(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cc(e,t,n,r){let i=e.prev,a=e.next;if(yc(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=mc(f,p,t,n,r),_=mc(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_c(o,l,s,u,c,d,v.x,v.y)&&yc(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_c(o,l,s,u,c,d,y.x,y.y)&&yc(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_c(o,l,s,u,c,d,v.x,v.y)&&yc(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_c(o,l,s,u,c,d,y.x,y.y)&&yc(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lc(e,t){let n=e;do{let r=n.prev,i=n.next.next;!bc(r,i)&&xc(r,n,n.next,i)&&wc(r,i)&&wc(i,r)&&(t.push(r.i,n.i,i.i),el(n),el(n.next),n=e=i),n=n.next}while(n!==e);return ac(n)}function uc(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&vc(o,e)){let s=Tc(o,e);o=ac(o,o.next),s=ac(s,s.next),oc(o,t,n,r,i,a,0),oc(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function dc(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function fc(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(bc(e,n))return n;do{if(bc(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&gc(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);wc(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&pc(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Tc(n,e);return ac(r,r.next),ac(n,n.next)}function pc(e,t){return yc(e.prev,e,t.prev)<0&&yc(t.next,e,e.next)<0}function mc(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function hc(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function gc(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function _c(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&gc(e,t,n,r,i,a,o,s)}function vc(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&xc(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(wc(e,t)&&wc(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(yc(e.prev,e,t.prev)||yc(e,t.prev,t))||bc(e,t)&&yc(e.prev,e,e.next)>0&&yc(t.prev,t,t.next)>0)}function yc(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function bc(e,t){return e.x===t.x&&e.y===t.y}function xc(e,t,n,r){let i=Cc(yc(e,t,n)),a=Cc(yc(e,t,r)),o=Cc(yc(n,r,e)),s=Cc(yc(n,r,t));return!!(i!==a&&o!==s||i===0&&Sc(e,n,t)||a===0&&Sc(e,r,t)||o===0&&Sc(n,e,r)||s===0&&Sc(n,t,r))}function Sc(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Cc(e){return e>0?1:e<0?-1:0}function wc(e,t){return yc(e.prev,e,e.next)<0?yc(e,t,e.next)>=0&&yc(e,e.prev,t)>=0:yc(e,t,e.prev)<0||yc(e,e.next,t)<0}function Tc(e,t){let n=tl(e.i,e.x,e.y),r=tl(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ec(e,t,n,r){let i=tl(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function el(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function tl(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var nl=class{static triangulate(e,t,n=2){return rc(e,t,n)}},rl=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];il(e),al(n,e);let a=e.length;t.forEach(il);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,al(n,t[e]);let o=nl.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function il(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function al(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ol=class e extends ao{constructor(e=[new X(0,-.5),new X(.5,0),new X(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ct(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new Z,d=new X,f=new Z,p=new Z,m=new Z,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new ba(a,3)),this.setAttribute(`uv`,new ba(o,2)),this.setAttribute(`normal`,new ba(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},sl=class e extends ao{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ba(p,3)),this.setAttribute(`normal`,new ba(m,3)),this.setAttribute(`uv`,new ba(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},cl=class e extends ao{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Z,d=new Z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ba(p,3)),this.setAttribute(`normal`,new ba(m,3)),this.setAttribute(`uv`,new ba(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ll=class e extends ao{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new Z,f=new Z,p=new Z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ba(c,3)),this.setAttribute(`normal`,new ba(l,3)),this.setAttribute(`uv`,new ba(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ul(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fl(i))i.isRenderTargetTexture?(Y(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(fl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=ul(e[n]);for(let e in r)t[e]=r[e]}return t}function fl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fn.workingColorSpace}var ml={clone:ul,merge:n},hl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_l=class extends fo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hl,this.fragmentShader=gl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ul(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new li().setHex(r.value);break;case`v2`:this.uniforms[n].value=new X().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Cn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new cn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new tr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vl=class extends _l{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},yl=class extends fo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new li(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new li(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bl=class extends yl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new X(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new li(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new li(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new li(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ht(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ht(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},xl=class extends fo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=nt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends fo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function wl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Tl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},El=class extends Tl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:et,endingEnd:et}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tt:i=e,o=2*t-n;break;case q:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case tt:a=e,s=2*n-t;break;case q:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},eu=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},tu=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nu=class extends Tl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=au(n,t,g,y,r);i[p]=ru(x,o,_,b,m)}return i}};function ru(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function iu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function au(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ru(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=iu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ou=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Cl(t,this.TimeBufferType),this.values=Cl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cl(e.times,Array),values:Cl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),wl(e.settings)&&(n.settings={inTangents:Cl(e.settings.inTangents,Array),outTangents:Cl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case we:t=this.InterpolantFactoryMethodDiscrete;break;case Te:t=this.InterpolantFactoryMethodLinear;break;case K:t=this.InterpolantFactoryMethodSmooth;break;case Ee:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Y(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return we;case this.InterpolantFactoryMethodLinear:return Te;case this.InterpolantFactoryMethodSmooth:return K;case this.InterpolantFactoryMethodBezier:return Ee}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;wl(this.settings)&&(su(this.settings.inTangents,e),su(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;wl(this.settings)&&(cu(this.settings.inTangents,e),cu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(mt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){mt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){mt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){mt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===K,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,wl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function su(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function cu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ou.prototype.ValueTypeName=``,ou.prototype.TimeBufferType=Float32Array,ou.prototype.ValueBufferType=Float32Array,ou.prototype.DefaultInterpolation=Te;var r=class extends ou{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=we,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var uu=class extends ou{constructor(e,t,n,r){super(e,t,n,r)}};uu.prototype.ValueTypeName=`color`;var du=class extends ou{constructor(e,t,n,r){super(e,t,n,r)}};du.prototype.ValueTypeName=`number`;var fu=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)an.slerpFlat(i,0,a,c-o,a,c,s);return i}},pu=class extends ou{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new fu(this.times,this.values,this.getValueSize(),e)}};pu.prototype.ValueTypeName=`quaternion`,pu.prototype.InterpolantFactoryMethodSmooth=void 0;var mu=class extends ou{constructor(e,t,n){super(e,t,n)}};mu.prototype.ValueTypeName=`string`,mu.prototype.ValueBufferType=Array,mu.prototype.DefaultInterpolation=we,mu.prototype.InterpolantFactoryMethodLinear=void 0,mu.prototype.InterpolantFactoryMethodSmooth=void 0;var hu=class extends ou{constructor(e,t,n,r){super(e,t,n,r)}};hu.prototype.ValueTypeName=`vector`;var gu=class extends ti{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new li(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_u=new tr,vu=new Z,yu=new Z,bu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new X(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new tr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new X(1,1),this._viewportCount=1,this._viewports=[new Cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(vu),yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){_u.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_u,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xu=new Z,Su=new an,Cu=new Z,wu=class extends ti{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new tr,this.projectionMatrix=new tr,this.projectionMatrixInverse=new tr,this.coordinateSystem=lt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xu,Su,Cu),Cu.x===1&&Cu.y===1&&Cu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xu,Su,Cu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(xu,Su,Cu),Cu.x===1&&Cu.y===1&&Cu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xu,Su,Cu.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Tu=new Z,Eu=new X,ed=new X,td=class extends wu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xt*2*Math.atan(Math.tan(bt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tu.x,Tu.y).multiplyScalar(-e/Tu.z),Tu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tu.x,Tu.y).multiplyScalar(-e/Tu.z)}getViewSize(e,t){return this.getViewBounds(e,Eu,ed),t.subVectors(ed,Eu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nd=class extends wu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rd=class extends bu{constructor(){super(new nd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},id=class extends gu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ti.DEFAULT_UP),this.updateMatrix(),this.target=new ti,this.shadow=new rd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ad=-90,od=1,sd=class extends ti{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new td(ad,od,e,t);r.layers=this.layers,this.add(r);let i=new td(ad,od,e,t);i.layers=this.layers,this.add(i);let a=new td(ad,od,e,t);a.layers=this.layers,this.add(a);let o=new td(ad,od,e,t);o.layers=this.layers,this.add(o);let s=new td(ad,od,e,t);s.layers=this.layers,this.add(s);let c=new td(ad,od,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cd=class extends td{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ld=RegExp(`[\\[\\]\\.:\\/]`,`g`),ud=`[^\\[\\]\\.:\\/]`,dd=`((?:WC+[\\/:])*)`.replace(`WC`,ud),fd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ud),pd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ud),md=RegExp(`^`+dd+`([^\\[\\]:\\/]+)?`+fd+pd+`$`),hd=[`material`,`materials`,`bones`,`map`],gd=class{constructor(e,t,n){let r=n||_d.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_d=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ld,``)}static parseTrackName(e){let t=md.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);hd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Y(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){mt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){mt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){mt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){mt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){mt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){mt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){mt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){mt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){mt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){mt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_d.Composite=gd,_d.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_d.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_d.prototype.GetterByBindingType=[_d.prototype._getValue_direct,_d.prototype._getValue_array,_d.prototype._getValue_arrayElement,_d.prototype._getValue_toArray],_d.prototype.SetterByBindingTypeAndVersioning=[[_d.prototype._setValue_direct,_d.prototype._setValue_direct_setNeedsUpdate,_d.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_d.prototype._setValue_array,_d.prototype._setValue_array_setNeedsUpdate,_d.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_d.prototype._setValue_arrayElement,_d.prototype._setValue_arrayElement_setNeedsUpdate,_d.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_d.prototype._setValue_fromArray,_d.prototype._setValue_fromArray_setNeedsUpdate,_d.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vd=new tr,yd=class{constructor(e,t,n=0,r=1/0){this.ray=new _o(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return vd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(e,t=!0,n=[]){return xd(e,this,n,t),n.sort(bd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)xd(e[r],this,n,t);return n.sort(bd),n}};function bd(e,t){return e.distance-t.distance}function xd(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)xd(r[e],t,n,!0)}}var Sd=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ct(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Cd=class extends _t{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function wd(e,t,n,r){let i=function(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case j:case M:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case N:return e*t*4/i.components*i.byteLength;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case z:case V:return Math.max(e,16)*Math.max(t,8)/4;case R:case B:return Math.max(e,8)*Math.max(t,8)/2;case H:case U:case te:case W:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ee:case ne:case G:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ae:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case oe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case se:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ce:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case le:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ue:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case de:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case me:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case he:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ge:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case _e:case ve:case ye:return Math.ceil(e/4)*Math.ceil(t/4)*16;case be:case xe:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Se:case Ce:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?Y(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Td(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ed(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var ef={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new li(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new cn}},envmap:{envMap:{value:null},envMapRotation:{value:new cn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new cn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new cn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new cn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new cn},normalScale:{value:new X(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new cn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new cn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new cn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new cn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new li(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new li(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0},uvTransform:{value:new cn}},sprite:{diffuse:{value:new li(0xffffff)},opacity:{value:1},center:{value:new X(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}}},tf={basic:{uniforms:n([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:ef.meshbasic_vert,fragmentShader:ef.meshbasic_frag},lambert:{uniforms:n([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new li(0)},envMapIntensity:{value:1}}]),vertexShader:ef.meshlambert_vert,fragmentShader:ef.meshlambert_frag},phong:{uniforms:n([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new li(0)},specular:{value:new li(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ef.meshphong_vert,fragmentShader:ef.meshphong_frag},standard:{uniforms:n([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new li(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ef.meshphysical_vert,fragmentShader:ef.meshphysical_frag},toon:{uniforms:n([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new li(0)}}]),vertexShader:ef.meshtoon_vert,fragmentShader:ef.meshtoon_frag},matcap:{uniforms:n([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:ef.meshmatcap_vert,fragmentShader:ef.meshmatcap_frag},points:{uniforms:n([Q.points,Q.fog]),vertexShader:ef.points_vert,fragmentShader:ef.points_frag},dashed:{uniforms:n([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ef.linedashed_vert,fragmentShader:ef.linedashed_frag},depth:{uniforms:n([Q.common,Q.displacementmap]),vertexShader:ef.depth_vert,fragmentShader:ef.depth_frag},normal:{uniforms:n([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:ef.meshnormal_vert,fragmentShader:ef.meshnormal_frag},sprite:{uniforms:n([Q.sprite,Q.fog]),vertexShader:ef.sprite_vert,fragmentShader:ef.sprite_frag},background:{uniforms:{uvTransform:{value:new cn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ef.background_vert,fragmentShader:ef.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new cn}},vertexShader:ef.backgroundCube_vert,fragmentShader:ef.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ef.cube_vert,fragmentShader:ef.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ef.equirect_vert,fragmentShader:ef.equirect_frag},distance:{uniforms:n([Q.common,Q.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ef.distance_vert,fragmentShader:ef.distance_frag},shadow:{uniforms:n([Q.lights,Q.fog,{color:{value:new li(0)},opacity:{value:1}}]),vertexShader:ef.shadow_vert,fragmentShader:ef.shadow_frag}};tf.physical={uniforms:n([tf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new cn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new cn},clearcoatNormalScale:{value:new X(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new cn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new cn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new cn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new cn},sheen:{value:0},sheenColor:{value:new li(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new cn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new cn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new cn},transmissionSamplerSize:{value:new X},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new cn},attenuationDistance:{value:0},attenuationColor:{value:new li(0)},specularColor:{value:new li(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new cn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new cn},anisotropyVector:{value:new X},anisotropyMap:{value:null},anisotropyMapTransform:{value:new cn}}]),vertexShader:ef.meshphysical_vert,fragmentShader:ef.meshphysical_frag};var nf={r:0,b:0,g:0},rf=new tr,af=new cn;af.set(-1,0,0,0,1,0,0,0,1);function of(e,t,n,r,i,a){let o=new li(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(nf,pl(e)),n.buffers.color.setClear(nf.r,nf.g,nf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new rs(new Ts(1,1,1),new _l({name:`BackgroundCubeMaterial`,uniforms:ul(tf.backgroundCube.uniforms),vertexShader:tf.backgroundCube.vertexShader,fragmentShader:tf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(af),l.material.toneMapped=fn.getTransfer(i.colorSpace)!==at,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new rs(new sl(2,2),new _l({name:`BackgroundMaterial`,uniforms:ul(tf.background.uniforms),vertexShader:tf.background.vertexShader,fragmentShader:tf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=fn.getTransfer(i.colorSpace)!==at,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function sf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function cf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lf(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(Y(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&Y(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&Y(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function uf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new lo,s=new cn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var df=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ts(5,5,5),i=new _l({name:`CubemapFromEquirect`,uniforms:ul(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new rs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new sd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ff=256,pf=3,mf=20,hf=256,gf=16,_f=3,vf=new Z,yf=new li,bf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sd(1,10,null),this._boxMesh=new rs(new Ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=vf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(yf));let h=new sd(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ff,Et(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ff:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xf(e,!1,!1),n=Math.log2(e)-pf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=Sf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/gf);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-_f)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(hf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function xf(e,t,n){return new df(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:J,depthBuffer:n})}function Sf(e,t,n){return new _l({name:e,uniforms:t,vertexShader:ef.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Cf(){return Sf(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wf(){return Sf(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new bf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new bf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new df(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Ef(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ht(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ep(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ya:va)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function tp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function np(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:mt(`WebGLInfo: Unknown draw mode:`,r)}}}}function rp(e,t,n){let r=new WeakMap,i=new Cn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new En(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new X(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ip(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ap={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function op(e,t,n,r,i,a){let o=new Tn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ao;u.setAttribute(`position`,new ba([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ba([0,2,0,0,2,0],2));let d=new vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new rs(u,d),p=new nd(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new Tn(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new Tn(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ss(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},fn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ap[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var sp=new Sn,cp=new Ss(1,1),lp=new Cs(1),up=new En,dp=new t,fp=new xs,pp=[],mp=[],hp=new Float32Array(16),gp=new Float32Array(9),_p=new Float32Array(4);function vp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=pp[i];if(a===void 0&&(a=new Float32Array(i),pp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function yp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function bp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function xp(e,t){let n=mp[t];n===void 0&&(n=new Int32Array(t),mp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Sp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yp(n,t))return;e.uniform2fv(this.addr,t),bp(n,t)}}function wp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(yp(n,t))return;e.uniform3fv(this.addr,t),bp(n,t)}}function Tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yp(n,t))return;e.uniform4fv(this.addr,t),bp(n,t)}}function Ep(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),bp(n,t)}else{if(yp(n,r))return;_p.set(r),e.uniformMatrix2fv(this.addr,!1,_p),bp(n,r)}}function em(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),bp(n,t)}else{if(yp(n,r))return;gp.set(r),e.uniformMatrix3fv(this.addr,!1,gp),bp(n,r)}}function tm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),bp(n,t)}else{if(yp(n,r))return;hp.set(r),e.uniformMatrix4fv(this.addr,!1,hp),bp(n,r)}}function nm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function rm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yp(n,t))return;e.uniform2iv(this.addr,t),bp(n,t)}}function im(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yp(n,t))return;e.uniform3iv(this.addr,t),bp(n,t)}}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yp(n,t))return;e.uniform4iv(this.addr,t),bp(n,t)}}function om(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yp(n,t))return;e.uniform2uiv(this.addr,t),bp(n,t)}}function cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yp(n,t))return;e.uniform3uiv(this.addr,t),bp(n,t)}}function lm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yp(n,t))return;e.uniform4uiv(this.addr,t),bp(n,t)}}function um(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function dm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?um(cp):sp,n.setTexture2D(t||a,i)}function fm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||dp,i)}function pm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?um(lp):fp,n.setTextureCube(t||a,i)}function mm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||up,i)}function hm(e,t){e.uniform1fv(this.addr,t)}function gm(e,t){let n=vp(t,this.size,2);e.uniform2fv(this.addr,n)}function _m(e,t){let n=vp(t,this.size,3);e.uniform3fv(this.addr,n)}function vm(e,t){let n=vp(t,this.size,4);e.uniform4fv(this.addr,n)}function ym(e,t){let n=vp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function bm(e,t){let n=vp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function xm(e,t){let n=vp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sm(e,t){e.uniform1iv(this.addr,t)}function Cm(e,t){e.uniform2iv(this.addr,t)}function wm(e,t){e.uniform3iv(this.addr,t)}function Tm(e,t){e.uniform4iv(this.addr,t)}function Em(e,t){e.uniform1uiv(this.addr,t)}function eh(e,t){e.uniform2uiv(this.addr,t)}function th(e,t){e.uniform3uiv(this.addr,t)}function nh(e,t){e.uniform4uiv(this.addr,t)}function rh(e,t,n){let r=this.cache,i=t.length,a=xp(n,i),o;yp(r,a)||(e.uniform1iv(this.addr,a),bp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?um(cp):sp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ih(e,t,n){let r=this.cache,i=t.length,a=xp(n,i);yp(r,a)||(e.uniform1iv(this.addr,a),bp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||dp,a[e])}function ah(e,t,n){let r=this.cache,i=t.length,a=xp(n,i),o;yp(r,a)||(e.uniform1iv(this.addr,a),bp(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?um(lp):fp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function oh(e,t,n){let r=this.cache,i=t.length,a=xp(n,i);yp(r,a)||(e.uniform1iv(this.addr,a),bp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||up,a[e])}var sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Sp;case 35664:return Cp;case 35665:return wp;case 35666:return Tp;case 35674:return Ep;case 35675:return em;case 35676:return tm;case 5124:case 35670:return nm;case 35667:case 35671:return rm;case 35668:case 35672:return im;case 35669:case 35673:return am;case 5125:return om;case 36294:return sm;case 36295:return cm;case 36296:return lm;case 35678:case 36198:case 36298:case 36306:case 35682:return dm;case 35679:case 36299:case 36307:return fm;case 35680:case 36300:case 36308:case 36293:return pm;case 36289:case 36303:case 36311:case 36292:return mm}}(t.type)}},ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return hm;case 35664:return gm;case 35665:return _m;case 35666:return vm;case 35674:return ym;case 35675:return bm;case 35676:return xm;case 5124:case 35670:return Sm;case 35667:case 35671:return Cm;case 35668:case 35672:return wm;case 35669:case 35673:return Tm;case 5125:return Em;case 36294:return eh;case 36295:return th;case 36296:return nh;case 35678:case 36198:case 36298:case 36306:case 35682:return rh;case 35679:case 36299:case 36307:return ih;case 35680:case 36300:case 36308:case 36293:return ah;case 36289:case 36303:case 36311:case 36292:return oh}}(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function dh(e,t){e.seq.push(t),e.map[t.id]=t}function fh(e,t,n){let r=e.name,i=r.length;for(uh.lastIndex=0;;){let a=uh.exec(r),o=uh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){dh(n,l===void 0?new sh(s,e,t):new ch(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new lh(s),dh(n,e)),n=e}}}var ph=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function mh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var hh=37297,gh=0,_h=new cn;function vh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var yh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},bh=new Z;function xh(e){return e!==``}function Sh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ch(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(e){return e.replace(wh,Eh)}function Eh(e,t){let n=ef[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Th(n)}var eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tg(e){return e.replace(eg,ng)}function ng(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function rg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ig={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ag={302:`ENVMAP_MODE_REFRACTION`},og={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function sg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ig[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ag[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:og[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(xh).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(xh).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(xh).join(`
`)).length>0&&(g+=`
`)):(h=[rg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(xh).join(`
`),g=[rg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ef.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=yh[t];return n===void 0?(Y(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ef.colorspace_pars_fragment,function(e,t){let n=function(e){fn._getMatrix(_h,fn.workingColorSpace,e);let t=`mat3( ${_h.elements.map(e=>e.toFixed(4))} )`;switch(fn.getTransfer(e)){case it:return[t,`LinearTransferOETF`];case at:return[t,`sRGBTransferOETF`];default:return Y(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(fn.getLuminanceCoefficients(bh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${bh.x.toFixed(4)}, ${bh.y.toFixed(4)}, ${bh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(xh).join(`
`)),o=Th(o),o=Sh(o,n),o=Ch(o,n),s=Th(s),s=Sh(s,n),s=Ch(s,n),o=tg(o),s=tg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=mh(i,i.VERTEX_SHADER,v),x=mh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=vh(i,b,`vertex`),n=vh(i,x,`fragment`);mt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Y(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ph(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,hh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var cg=0,lg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ug(e),t.set(e,n)),n}},ug=class{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}};function dg(e,t,n,r,i,a){let o=new fr,s=new lg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&Y(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=tf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,z=!!i.aoMap,B=!!i.lightMap,V=!!i.bumpMap&&i.wireframe===!1,H=!!i.normalMap,U=!!i.displacementMap,ee=!!i.emissiveMap,te=!!i.metalnessMap,W=!!i.roughnessMap,ne=i.anisotropy>0,G=i.clearcoat>0,re=i.diffuseRoughness>0,ie=i.dispersion>0,ae=i.retroreflectivity>0,oe=i.iridescence>0,se=i.sheen>0,ce=i.transmission>0,le=ne&&!!i.anisotropyMap,ue=G&&!!i.clearcoatMap,de=G&&!!i.clearcoatNormalMap,fe=G&&!!i.clearcoatRoughnessMap,pe=re&&!!i.diffuseRoughnessMap,me=oe&&!!i.iridescenceMap,he=oe&&!!i.iridescenceThicknessMap,ge=se&&!!i.sheenColorMap,_e=se&&!!i.sheenRoughnessMap,ve=!!i.specularMap,ye=!!i.specularColorMap,be=!!i.specularIntensityMap,xe=ce&&!!i.transmissionMap,Se=ce&&!!i.thicknessMap,Ce=!!i.gradientMap,we=!!i.alphaMap,Te=i.alphaTest>0,K=!!i.alphaHash,Ee=!!i.extensions,et=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(et=e.toneMapping);let tt=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,q={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:fn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?tt.length-1:null,envMapSize:R?tt[0].width:null,aoMap:z,lightMap:B,bumpMap:V,normalMap:H,displacementMap:U,emissiveMap:ee,normalMapObjectSpace:H&&i.normalMapType===1,normalMapTangentSpace:H&&i.normalMapType===0,packedNormalMap:H&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:te,roughnessMap:W,anisotropy:ne,anisotropyMap:le,clearcoat:G,clearcoatMap:ue,clearcoatNormalMap:de,clearcoatRoughnessMap:fe,diffuseRoughness:re,diffuseRoughnessMap:pe,dispersion:ie,retroreflection:ae,iridescence:oe,iridescenceMap:me,iridescenceThicknessMap:he,sheen:se,sheenColorMap:ge,sheenRoughnessMap:_e,specularMap:ve,specularColorMap:ye,specularIntensityMap:be,transmission:ce,transmissionMap:xe,thicknessMap:Se,gradientMap:Ce,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:we,alphaTest:Te,alphaHash:K,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:z&&p(i.aoMap.channel),lightMapUv:B&&p(i.lightMap.channel),bumpMapUv:V&&p(i.bumpMap.channel),normalMapUv:H&&p(i.normalMap.channel),displacementMapUv:U&&p(i.displacementMap.channel),emissiveMapUv:ee&&p(i.emissiveMap.channel),metalnessMapUv:te&&p(i.metalnessMap.channel),roughnessMapUv:W&&p(i.roughnessMap.channel),anisotropyMapUv:le&&p(i.anisotropyMap.channel),clearcoatMapUv:ue&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:de&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:me&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:_e&&p(i.sheenRoughnessMap.channel),specularMapUv:ve&&p(i.specularMap.channel),specularColorMapUv:ye&&p(i.specularColorMap.channel),specularIntensityMapUv:be&&p(i.specularIntensityMap.channel),transmissionMapUv:xe&&p(i.transmissionMap.channel),thicknessMapUv:Se&&p(i.thicknessMap.channel),alphaMapUv:we&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(H||ne),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||we),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&H===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:et,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&fn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ee&&i.emissiveMap.isVideoTexture===!0&&fn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ee&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ee&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return q.vertexUv1s=c.has(1),q.vertexUv2s=c.has(2),q.vertexUv3s=c.has(3),c.clear(),q},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=tf[t];n=ml.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new sg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function fg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function pg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||pg),r.length>1&&r.sort(t||mg),i.length>1&&i.sort(t||mg)}}}function gg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new hg,e.set(t,[i])):n>=r.length?(i=new hg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function _g(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Z,color:new li};break;case`SpotLight`:n={position:new Z,direction:new Z,color:new li,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Z,color:new li,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Z,skyColor:new li,groundColor:new li};break;case`RectAreaLight`:n={color:new li,position:new Z,halfWidth:new Z,halfHeight:new Z}}return e[t.id]=n,n}}}var vg=0;function yg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function bg(e){let t=new _g,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Z);let i=new Z,a=new tr,o=new tr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(yg);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=vg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function xg(e){let t=new bg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Sg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new xg(e),t.set(n,[a])):r>=i.length?(a=new xg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Tg=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Eg=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],e_=new tr,t_=new Z,n_=new Z;function r_(e,t,n){let r=new vs,i=new X,o=new X,s=new Cn,l=new xl,u=new Sl,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new _l({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new X},radius:{value:4}},vertexShader:Cg,fragmentShader:wg}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new ao;y.setAttribute(`position`,new _a(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new rs(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(Y(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){Y(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){Y(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Tn(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ss(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new df(i.x),p.map.depthTexture=new Cs(i.x,g)):(p.map=new Tn(i.x,i.y),p.map.depthTexture=new Ss(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),t_.setFromMatrixPosition(d.matrixWorld),e.position.copy(t_),n_.copy(e.position),n_.add(Tg[t]),e.up.copy(Eg[t]),e.lookAt(n_),e.updateMatrixWorld(),n.makeTranslation(-t_.x,-t_.y,-t_.z),e_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(e_,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Tn(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function i_(e,t){let n=new function(){let t=!1,n=new Cn,r=null,i=new Cn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?V(e.DEPTH_TEST):H(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=gt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?V(e.STENCIL_TEST):H(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new li(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new Cn().fromArray(F),R=new Cn().fromArray(I);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),V(e.DEPTH_TEST),r.setFunc(3),W(!1),ne(1),V(e.CULL_FACE),te(0);function V(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function H(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let U={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};U[103]=e.MIN,U[104]=e.MAX;let ee={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function te(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(H(e.BLEND),p=!1);else if(p===!1&&(V(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:mt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:mt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:mt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:mt(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(U[n],U[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ee[r],ee[i],ee[o],ee[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function W(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ne(t){t===0?H(e.CULL_FACE):(V(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function G(t,n,i){t?(V(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):H(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:V,disable:H,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:te,setMaterial:function(t,a){t.side===2?H(e.CULL_FACE):V(e.CULL_FACE);let o=t.side===1;a&&(o=!o),W(o),t.blending===1&&t.transparent===!1?te(0):te(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),G(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?V(e.SAMPLE_ALPHA_TO_COVERAGE):H(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:W,setCullFace:ne,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:G,setScissorTest:function(t){t?V(e.SCISSOR_TEST):H(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){mt(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){mt(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){mt(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){mt(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){mt(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){mt(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){mt(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){mt(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){mt(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){mt(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new li(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function a_(e,t,n,r,d,f,p){let m=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new X,_=new WeakMap,v=new Set,y,b=new WeakMap,x=new Set,S=new FinalizationRegistry(e=>x.delete(e)),C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):ut(`canvas`)}function T(e,t,n){let r=1,i=fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);y===void 0&&(y=w(n,a));let o=t?w(n,a):y;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Y(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Y(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Y(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||Y(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?it:fn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Y(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);r.get(e).__ref=t,x.add(t),S.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(x.delete(t),S.unregister(t))}function F(e){L(e.target)}function I(e){R(e.target)}function L(e){e.removeEventListener(`dispose`,F),P(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=b.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&z(e),Object.keys(i).length===0&&b.delete(n)}r.remove(e)}(e),e.isVideoTexture&&_.delete(e),e.isHTMLTexture&&v.delete(e)}function R(t){t.removeEventListener(`dispose`,I),P(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&L(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),p.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function z(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=b.get(i);delete a[n.__cacheKey],p.memory.textures--}let B=0;function V(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=p.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Y(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Y(`WebGLRenderer: Texture marked for update but image is incomplete`);else{re(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function H(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ne(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=fn.getPrimaries(fn.workingColorSpace),r=i.colorSpace===``?null:fn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=T(i.image[e],!0,d.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=de(i,m[e]);let h=m[0],g=f.convert(i.format,i.colorSpace),_=f.convert(i.type),v=A(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=M(i,h),C;if(W(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=j(i.format===O,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?Y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=fe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(i)&&i.mipmapsAutoUpdate===!0&&D(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let U={[dl]:e.REPEAT,[lu]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},ee={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function W(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&Y(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,U[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,U[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,U[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,d.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ne(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,F),N(n));let i=n.source,a=b.get(i);a===void 0&&(a={},b.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},p.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&z(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function G(e,t,n){return Math.floor(Math.floor(e/n)/t)}function re(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ne(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=fn.getPrimaries(fn.workingColorSpace),r=i.colorSpace===``?null:fn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=T(i.image,!1,d.maxTextureSize);t=de(i,t);let r=f.convert(i.format,i.colorSpace),u=f.convert(i.type),p=A(i.internalFormat,r,u,i.normalized,i.colorSpace,i.isVideoTexture);W(o,i);let m,h=i.mipmaps,g=i.isVideoTexture!==!0,_=l.__version===void 0||s===!0,y=c.dataReady,b=M(i,t);if(i.isDepthTexture)p=j(i.format===O,i.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,u,null));else if(i.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,u,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,u,m.data);i.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=G(n.start,r.width,4),c=G(t.start,r.width,4);n.start<=i+1&&a===c&&G(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,u)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,u,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(g){if(y){if(i.layerUpdates.size>0){let t=wd(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else Y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,u,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,u,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,u,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,u,m.data):r===null?Y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=wd(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,u,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,u,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,u,t.data)}else if(i.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,u,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,u,t.data);else if(i.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,u,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),v.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of v)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=fe(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,u,m):n.texImage2D(e.TEXTURE_2D,t,p,r,u,m);i.generateMipmaps=!1}else if(g){if(_){let r=fe(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,u,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,u,t);E(i)&&i.mipmapsAutoUpdate===!0&&D(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ie(t,i,a,o,s,c){let l=f.convert(a.format,a.colorSpace),u=f.convert(a.type),d=A(a.internalFormat,l,u,a.normalized,a.colorSpace),p=r.get(i),h=r.get(a);if(h.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ue(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,le(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ae(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=f.convert(a.format,a.colorSpace),s=f.convert(a.type),c=A(a.internalFormat,o,s,a.normalized,a.colorSpace);ue(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function oe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?H(i.depthTexture,0):V(i.depthTexture,0);let l=s.__webglTexture,u=le(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ue(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ue(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)oe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?oe(i.__webglFramebuffer[0],t,0):oe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ae(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ae(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ce=[];function le(e){return Math.min(d.maxSamples,e.samples)}function ue(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function de(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(fn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Y(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):mt(`WebGLTextures: Unsupported texture color space:`,n)),t}function fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=B;return e>=d.maxTextures&&Y(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),B+=1,e},this.resetTextureUnits=function(){B=0},this.getTextureUnits=function(){return B},this.setTextureUnits=function(e){B=e},this.setTexture2D=V,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=H,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ie(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&se(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,I),N(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,p.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),p.memory.textures++)}if(t.samples>0&&ue(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=A(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ae(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),W(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ie(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ie(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)?D(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),W(l,o),ie(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),E(o)&&D(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),W(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ie(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ie(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)?D(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ue(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),h===!0&&(ce.length=0,ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ce.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&h){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=ue,this.dispose=function(){for(let e of x){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?R(t):L(t))}x.clear(),v.clear()}}function o_(e,t){return{convert:function(n,r=``){let i,a=fn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var s_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,l_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ws(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _l({vertexShader:s_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rs(new sl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},u_=class extends _t{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new l_,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new X,k=null,A=null,j=new td;j.viewport=new Cn;let M=new td;M.viewport=new Cn;let N=[j,M],P=new cd,F=null,I=null;function L(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,z);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,H.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function z(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function B(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ii,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ii,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ii,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Y(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Y(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,z),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Tn(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new Ss(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Tn(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),H.setContext(r),H.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;B(P,i);for(let e=0;e<a.length;e++)B(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=xt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let V=null,H=new Td;H.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new td,o.layers.enable(n),o.viewport=new Cn,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ws,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}V&&V(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){V=e},this.dispose=function(){}}},d_=new tr,f_=new cn;f_.set(-1,0,0,0,1,0,0,0,1);function p_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(f_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,pl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function m_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Y(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Y(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var h_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),g_=null,__=class{constructor(e={}){let{canvas:t=function(){let e=ut(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:_=d}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=_,w=new Set([N,M,A]),T=new Set([d,g,m,x,y,b]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[]},k=null,P=null,F=[],I=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,z=!1,B=null,V=null,H=null,U=null;this._outputColorSpace=rt;let ee=0,te=0,W=null,ne=-1,G=null,re=new Cn,ie=new Cn,ae=null,oe=new li(0),se=0,ce=t.width,le=t.height,ue=1,de=null,fe=null,pe=new Cn(0,0,ce,le),me=new Cn(0,0,ce,le),he=!1,ge=new vs,_e=new bs,ve=!1,ye=!1,be=new tr,xe=new Z,Se=new Cn,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return W===null?ue:1}let K=n;function Ee(e,n){return t.getContext(e,n)}let et,tt,q,nt,J,it,at,ot,st,ct,dt,pt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,tn,!1),t.addEventListener(`webglcontextrestored`,nn,!1),t.addEventListener(`webglcontextcreationerror`,rn,!1),K===null){let t=`webgl2`;if((K=Ee(t,e))===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Et()}catch(e){throw t.removeEventListener(`webglcontextlost`,tn,!1),t.removeEventListener(`webglcontextrestored`,nn,!1),t.removeEventListener(`webglcontextcreationerror`,rn,!1),mt(`WebGLRenderer: `+e.message),e}function Et(){et=new Ef(K),et.init(),Ct=new o_(K,et),tt=new lf(K,et,e,Ct),q=new i_(K,et),tt.reversedDepthBuffer&&h&&q.buffers.depth.setReversed(!0),V=K.createFramebuffer(),H=K.createFramebuffer(),U=K.createFramebuffer(),nt=new np(K),J=new fg,it=new a_(K,et,q,J,tt,Ct,nt),at=new Tf(R),ot=new Ed(K),wt=new sf(K,ot),st=new ep(K,ot,nt,wt),ct=new ip(K,st,ot,wt,nt),bt=new rp(K,tt,it),_t=new uf(J),dt=new dg(R,at,et,tt,wt,_t),pt=new p_(R,J),ht=new gg,gt=new Sg(et),yt=new of(R,at,q,ct,S,s),vt=new r_(R,ct,tt),Tt=new m_(K,nt,tt,q),xt=new cf(K,et,nt),St=new tp(K,et,nt),nt.programs=dt.programs,R.capabilities=tt,R.extensions=et,R.properties=J,R.renderLists=ht,R.shadowMap=vt,R.state=q,R.info=nt}C!==1009&&(L=new op(C,t.width,t.height,o,r,i));let en=new u_(R,K);function tn(e){e.preventDefault(),ft(`WebGLRenderer: Context Lost.`),z=!0}function nn(){ft(`WebGLRenderer: Context Restored.`),z=!1;let e=nt.autoReset,t=vt.enabled,n=vt.autoUpdate,r=vt.needsUpdate,i=vt.type;Et(),nt.autoReset=e,vt.enabled=t,vt.autoUpdate=n,vt.needsUpdate=r,vt.type=i}function rn(e){mt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function X(e){let t=e.target;t.removeEventListener(`dispose`,X),function(e){(function(e){let t=J.get(e).programs;t!==void 0&&(t.forEach(function(e){dt.releaseProgram(e)}),e.isShaderMaterial&&dt.releaseShaderCache(e))})(e),J.remove(e)}(t)}function an(e,t,n,r){B!==null&&e.isNodeMaterial&&B.setObject(r,e),ve===!0&&_t.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,_n(e,t,r),e.side=0,e.needsUpdate=!0,_n(e,t,r),e.side=2):_n(e,t,r)}this.xr=en,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let e=et.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=et.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){en.isPresenting?Y(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)mt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Y(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}L.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),q.viewport(re.copy(pe).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),q.scissor(ie.copy(me).multiplyScalar(Te()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){q.setScissorTest(he=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(W!==null){let t=W.texture.format;e=w.has(t)}if(e){let e=W.texture.type,t=T.has(e),n=yt.getClearColor(),r=yt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,K.clearBufferuiv(K.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,K.clearBufferiv(K.COLOR,0,D))}else r|=K.COLOR_BUFFER_BIT}t&&(r|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&K.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),B=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tn,!1),t.removeEventListener(`webglcontextrestored`,nn,!1),t.removeEventListener(`webglcontextcreationerror`,rn,!1),yt.dispose(),ht.dispose(),gt.dispose(),it.dispose(),J.dispose(),at.dispose(),ct.dispose(),st.dispose(),wt.dispose(),Tt.dispose(),dt.dispose(),en.dispose(),en.removeEventListener(`sessionstart`,sn),en.removeEventListener(`sessionend`,cn),ln.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=Ce),it.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:fn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=at.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(g=R.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=_===void 0?0:_.length,b=J.get(r),x=P.state.lights;if(ve===!0&&(ye===!0||e!==G)){let t=e===G&&r.id===ne;_t.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==_t.numPlanes||b.numIntersection!==_t.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===gn(P.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=J.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=_n(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):_n(r,t,i),B&&r.isNodeMaterial&&B.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),A=b.uniforms;if(q.useProgram(w.program)&&(D=E=T=!0),r.id!==ne&&(ne=r.id,E=!0),T||G!==e){q.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(K,`projectionMatrix`,e.projectionMatrix),k.setValue(K,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(K,xe.setFromMatrixPosition(e.matrixWorld)),tt.logarithmicDepthBuffer&&k.setValue(K,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(K,`isOrthographic`,e.isOrthographicCamera===!0),G!==e&&(G=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(K,`sunShadowMap`,x.state.sunShadowMap,it),x.state.directionalShadowMap.length>0&&k.setValue(K,`directionalShadowMap`,x.state.directionalShadowMap,it),x.state.spotShadowMap.length>0&&k.setValue(K,`spotShadowMap`,x.state.spotShadowMap,it),x.state.pointShadowMap.length>0&&k.setValue(K,`pointShadowMap`,x.state.pointShadowMap,it)),i.isSkinnedMesh){k.setOptional(K,i,`bindMatrix`),k.setOptional(K,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(K,`boneTexture`,e.boneTexture,it))}i.isBatchedMesh&&(k.setOptional(K,i,`batchingTexture`),k.setValue(K,`batchingTexture`,i._matricesTexture,it),k.setOptional(K,i,`batchingIdTexture`),k.setValue(K,`batchingIdTexture`,i._indirectTexture,it),k.setOptional(K,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(K,`batchingColorTexture`,i._colorsTexture,it));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&bt.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(K,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(g_===null&&(g_=new as(h_,16,16,j,v),g_.name=`DFG_LUT`,g_.minFilter=c,g_.magFilter=c,g_.wrapS=lu,g_.wrapT=lu,g_.generateMipmaps=!1,g_.needsUpdate=!0),g_)),E){if(k.setValue(K,`toneMappingExposure`,R.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&pt.refreshFogUniforms(A,a),pt.refreshMaterialUniforms(A,r,ue,le,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}ph.upload(K,vn(b),A,it)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ph.upload(K,vn(b),A,it),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(K,`center`,i.center),k.setValue(K,`modelViewMatrix`,i.modelViewMatrix),k.setValue(K,`normalMatrix`,i.normalMatrix),k.setValue(K,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Tt.update(n,w),Tt.bind(n,w)}}return w}(e,t,n,r,i);q.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=st.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;wt.setup(i,r,s,n,l);let g,_=xt;if(l!==null&&(g=ot.get(l),(_=St).setIndex(g)),i.isMesh)r.wireframe===!0?(q.setLineWidth(r.wireframeLinewidth*Te()),_.setMode(K.LINES)):_.setMode(K.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),q.setLineWidth(e*Te()),i.isLineSegments?_.setMode(K.LINES):i.isLineLoop?_.setMode(K.LINE_LOOP):_.setMode(K.LINE_STRIP)}else i.isPoints?_.setMode(K.POINTS):i.isSprite&&_.setMode(K.TRIANGLES);if(i.isBatchedMesh){if(et.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?ot.get(l).bytesPerElement:1,o=J.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(K,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(p,h,t)}else _.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),B!==null&&B.renderStart(e,t,n),P=gt.get(n),P.init(t),I.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),B!==null&&B.updateLights(P.state.lightsArray),ye=this.localClippingEnabled,(ve=_t.init(this.clippingPlanes,ye))===!0&&_t.setGlobalState(this.clippingPlanes,t),B!==null&&vt.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];an(o,n,t,e),r.add(o)}else an(i,n,t,e),r.add(i)}}),P=I.pop(),B!==null&&B.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=J.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}et.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let on=null;function sn(){ln.stop()}function cn(){ln.start()}let ln=new Td;function un(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let i=ct.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Se.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Se.z,s,t)}}else a.visible&&k.push(e,i,a,n,Se.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)un(i[e],t,n,r)}function dn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),ve===!0&&_t.setGlobalState(R.clippingPlanes,n),r&&q.viewport(re.copy(r)),i.length>0&&mn(i,t,n),a.length>0&&mn(a,t,n),o.length>0&&mn(o,t,n),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function pn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=et.has(`EXT_color_buffer_half_float`)||et.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new Tn(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,tt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fn.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*R.transmissionResolutionScale,o.w*R.transmissionResolutionScale);let s=R.getRenderTarget(),c=R.getActiveCubeFace(),l=R.getActiveMipmapLevel();R.setRenderTarget(a),R.getClearColor(oe),(se=R.getClearAlpha())<1&&R.setClearColor(0xffffff,.5),R.clear(),we&&yt.render(n);let f=R.toneMapping;R.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),ve===!0&&_t.setGlobalState(R.clippingPlanes,r),mn(e,n,r),it.updateMultisampleRenderTarget(a),it.updateRenderTargetMipmap(a),et.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,hn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(it.updateMultisampleRenderTarget(a),it.updateRenderTargetMipmap(a))}R.setRenderTarget(s,c,l),R.setClearColor(oe,se),p!==void 0&&(r.viewport=p),R.toneMapping=f}function mn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&hn(o,t,n,s,l,c)}}function hn(e,t,n,r,i,a){B!==null&&i.isNodeMaterial&&B.setObject(e,i),e.onBeforeRender(R,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(R,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=2):R.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(R,t,n,r,i,a)}function gn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function _n(e,t,n){t.isScene!==!0&&(t=Ce);let r=J.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=dt.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=dt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=at.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,X),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return yn(e,s),d}else s.uniforms=dt.getUniforms(e),B!==null&&e.isNodeMaterial&&B.build(e,n,s),e.onBeforeCompile(s,R),d=dt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=_t.uniform),yn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=gn(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function vn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ph.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function yn(e,t){let n=J.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function bn(e){let t=J.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=tt.textureFormatReadable(e.format),t.__typeReadable=tt.textureTypeReadable(e.type)),t}ln.setAnimationLoop(function(e){on&&on(e)}),typeof self<`u`&&ln.setContext(self),this.setAnimationLoop=function(e){on=e,en.setAnimationLoop(e),e===null?ln.stop():ln.start()},en.addEventListener(`sessionstart`,sn),en.addEventListener(`sessionend`,cn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){mt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(z===!0)return;B!==null&&B.renderStart(e,t);let n=en.enabled===!0&&en.isPresenting===!0,r=L!==null&&(W===null||n)&&L.begin(R,W);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),en.enabled===!0&&en.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(en.cameraAutoUpdate===!0&&en.updateCamera(t),t=en.getCamera()),e.isScene===!0&&e.onBeforeRender(R,e,t,W),P=gt.get(e,I.length),P.init(t),P.state.textureUnits=it.getTextureUnits(),I.push(P),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(be,lt,t.reversedDepth),ye=this.localClippingEnabled,ve=_t.init(this.clippingPlanes,ye),k=ht.get(e,F.length),k.init(),F.push(k),this.info.render.frame++,en.enabled===!0&&en.isPresenting===!0){let e=R.xr.getDepthSensingMesh();e!==null&&un(e,t,-1/0,R.sortObjects)}un(e,t,0,R.sortObjects),k.finish(),B!==null&&B.updateLights(P.state.lightsArray),R.sortObjects===!0&&k.sort(de,fe),(we=en.enabled===!1||en.isPresenting===!1||en.hasDepthSensing()===!1)&&yt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&_t.beginShadows();let i=P.state.shadowsArray;if(vt.render(i,e,t),ve===!0&&_t.endShadows(),(r&&L.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)pn(n,r,e,i[t]);we&&yt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];dn(k,e,n,n.viewport)}}else r.length>0&&pn(n,r,e,t),we&&yt.render(e),dn(k,e,t)}W!==null&&te===0&&(it.updateMultisampleRenderTarget(W),it.updateRenderTargetMipmap(W)),r&&L.end(R),e.isScene===!0&&e.onAfterRender(R,e,t),wt.resetDefaultState(),ne=-1,G=null,I.pop(),I.length>0?(P=I[I.length-1],it.setTextureUnits(P.state.textureUnits),ve===!0&&_t.setGlobalState(R.clippingPlanes,P.state.camera)):P=null,F.pop(),k=F.length>0?F[F.length-1]:null,B!==null&&B.renderEnd()},this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(e,t,n){let r=J.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),J.get(e.texture).__webglTexture=t,J.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=J.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){W=e,ee=t,te=n;let r=null,i=!1,a=!1;if(e){let o=J.get(e);if(o.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(K.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,q.viewport(re),q.scissor(ie),q.setScissorTest(ae),ne=-1;return}if(o.__webglFramebuffer===void 0)it.setupRenderTarget(e);else if(o.__hasExternalTextures)it.rebindTextures(e,J.get(e.texture).__webglTexture,J.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&J.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);it.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=J.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&it.useMultisampledRTT(e)===!1?J.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(pe).multiplyScalar(ue).floor(),ie.copy(me).multiplyScalar(ue).floor(),ae=he;if(n!==0&&(r=V),q.bindFramebuffer(K.FRAMEBUFFER,r)&&q.drawBuffers(e,r),q.viewport(re),q.scissor(ie),q.setScissorTest(ae),i){let r=J.get(e.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=J.get(e.textures[r]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=J.get(e.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,t.__webglTexture,n)}ne=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){mt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=J.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){q.bindFramebuffer(K.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+s);let u=bn(o);if(u.__formatReadable===!1){mt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){mt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&K.readPixels(t,n,r,i,Ct.convert(c),Ct.convert(l),a)}finally{let e=W===null?null:J.get(W).__webglFramebuffer;q.bindFramebuffer(K.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=J.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){q.bindFramebuffer(K.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+s);let d=bn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,f),K.bufferData(K.PIXEL_PACK_BUFFER,a.byteLength,K.STREAM_READ),K.readPixels(t,n,r,i,Ct.convert(l),Ct.convert(u),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let p=W===null?null:J.get(W).__webglFramebuffer;q.bindFramebuffer(K.FRAMEBUFFER,p);let m=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(K,m,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,f),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,a),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(f),K.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;it.setTexture2D(e,0),K.copyTexSubImage2D(K.TEXTURE_2D,n,0,0,o,s,i,a),q.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Ct.convert(t.format),_=Ct.convert(t.type),v;t.isData3DTexture?(it.setTexture3D(t,0),v=K.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(it.setTexture2DArray(t,0),v=K.TEXTURE_2D_ARRAY):(it.setTexture2D(t,0),v=K.TEXTURE_2D),q.activeTexture(K.TEXTURE0),q.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,t.flipY),q.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),q.pixelStorei(K.UNPACK_ALIGNMENT,t.unpackAlignment);let y=q.getParameter(K.UNPACK_ROW_LENGTH),b=q.getParameter(K.UNPACK_IMAGE_HEIGHT),x=q.getParameter(K.UNPACK_SKIP_PIXELS),S=q.getParameter(K.UNPACK_SKIP_ROWS),C=q.getParameter(K.UNPACK_SKIP_IMAGES);q.pixelStorei(K.UNPACK_ROW_LENGTH,h.width),q.pixelStorei(K.UNPACK_IMAGE_HEIGHT,h.height),q.pixelStorei(K.UNPACK_SKIP_PIXELS,l),q.pixelStorei(K.UNPACK_SKIP_ROWS,u),q.pixelStorei(K.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=J.get(e),r=J.get(t),h=J.get(n.__renderTarget),g=J.get(r.__renderTarget);q.bindFramebuffer(K.READ_FRAMEBUFFER,h.__webglFramebuffer),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,J.get(e).__webglTexture,i,d+n),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,J.get(t).__webglTexture,a,m+n)),K.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,K.DEPTH_BUFFER_BIT,K.NEAREST);q.bindFramebuffer(K.READ_FRAMEBUFFER,null),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||J.has(e)){let n=J.get(e),r=J.get(t);q.bindFramebuffer(K.READ_FRAMEBUFFER,H),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,U);for(let e=0;e<c;e++)w?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,n.__webglTexture,i),T?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,r.__webglTexture,a),i===0?T?K.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):K.copyTexSubImage2D(v,a,f,p,l,u,o,s):K.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,K.COLOR_BUFFER_BIT,K.NEAREST);q.bindFramebuffer(K.READ_FRAMEBUFFER,null),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?K.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?K.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):K.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):K.texSubImage2D(K.TEXTURE_2D,a,f,p,o,s,g,_,h);q.pixelStorei(K.UNPACK_ROW_LENGTH,y),q.pixelStorei(K.UNPACK_IMAGE_HEIGHT,b),q.pixelStorei(K.UNPACK_SKIP_PIXELS,x),q.pixelStorei(K.UNPACK_SKIP_ROWS,S),q.pixelStorei(K.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&K.generateMipmap(v),q.unbindTexture()},this.initRenderTarget=function(e){J.get(e).__webglFramebuffer===void 0&&it.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?it.setTextureCube(e,0):e.isData3DTexture?it.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?it.setTexture2DArray(e,0):it.setTexture2D(e,0),q.unbindTexture()},this.resetState=function(){ee=0,te=0,W=null,q.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return lt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=fn._getDrawingBufferColorSpace(e),t.unpackColorSpace=fn._getUnpackColorSpace()}},v_={type:`change`},y_={type:`start`},b_={type:`end`},x_=new _o,S_=new lo,C_=Math.cos(70*e.DEG2RAD),w_=new Z,T_=2*Math.PI,E_={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},e1=1e-6,t1=class extends Cd{constructor(e,t=null){super(e,t),this.state=E_.NONE,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:rn.ROTATE,MIDDLE:rn.DOLLY,RIGHT:rn.PAN},this.touches={ONE:er.ROTATE,TWO:er.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new an,this._lastTargetPosition=new Z,this._quat=new an().setFromUnitVectors(e.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Sd,this._sphericalDelta=new Sd,this._scale=1,this._panOffset=new Z,this._rotateStart=new X,this._rotateEnd=new X,this._rotateDelta=new X,this._panStart=new X,this._panEnd=new X,this._panDelta=new X,this._dollyStart=new X,this._dollyEnd=new X,this._dollyDelta=new X,this._dollyDirection=new Z,this._mouse=new X,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=r1.bind(this),this._onPointerDown=n1.bind(this),this._onPointerUp=i1.bind(this),this._onContextMenu=d1.bind(this),this._onMouseWheel=s1.bind(this),this._onKeyDown=c1.bind(this),this._onTouchStart=l1.bind(this),this._onTouchMove=u1.bind(this),this._onMouseDown=a1.bind(this),this._onMouseMove=o1.bind(this),this._interceptControlDown=f1.bind(this),this._interceptControlUp=p1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=E_.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(v_),this.update(),this.state=E_.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;w_.copy(t).sub(this.target),w_.applyQuaternion(this._quat),this._spherical.setFromVector3(w_),this.autoRotate&&this.state===E_.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=T_:n>Math.PI&&(n-=T_),r<-Math.PI?r+=T_:r>Math.PI&&(r-=T_),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(w_.setFromSpherical(this._spherical),w_.applyQuaternion(this._quatInverse),t.copy(this.target).add(w_),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=w_.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new Z(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new Z(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=w_.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(x_.origin.copy(this.object.position),x_.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(x_.direction))<C_?this.object.lookAt(this.target):(S_.setFromNormalAndCoplanarPoint(this.object.up,this.target),x_.intersectPlane(S_,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>e1||8*(1-this._lastQuaternion.dot(this.object.quaternion))>e1||this._lastTargetPosition.distanceToSquared(this.target)>e1?(this.dispatchEvent(v_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?T_/60/60*this.autoRotateSpeed:T_/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){w_.setFromMatrixColumn(t,0),w_.multiplyScalar(-e),this._panOffset.add(w_)}_panUp(e,t){this.screenSpacePanning===!0?w_.setFromMatrixColumn(t,1):(w_.setFromMatrixColumn(t,0),w_.crossVectors(this.object.up,w_)),w_.multiplyScalar(e),this._panOffset.add(w_)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;w_.copy(r).sub(this.target);let i=w_.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(T_*this._rotateDelta.x/t.clientHeight),this._rotateUp(T_*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(T_*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-T_*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(T_*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-T_*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(T_*this._rotateDelta.x/t.clientHeight),this._rotateUp(T_*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new X,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function n1(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function r1(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function i1(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(b_),this.state=E_.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function a1(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case rn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=E_.DOLLY;break;case rn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=E_.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=E_.ROTATE}break;case rn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=E_.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=E_.PAN}break;default:this.state=E_.NONE}this.state!==E_.NONE&&this.dispatchEvent(y_)}function o1(e){switch(this.state){case E_.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case E_.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case E_.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function s1(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===E_.NONE&&(e.preventDefault(),this.dispatchEvent(y_),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(b_))}function c1(e){this.enabled!==!1&&this._handleKeyDown(e)}function l1(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case er.ROTATE:if(this.enableRotate===!1){this.state=E_.NONE;break}this._handleTouchStartRotate(e),this.state=E_.TOUCH_ROTATE;break;case er.PAN:if(this.enablePan===!1){this.state=E_.NONE;break}this._handleTouchStartPan(e),this.state=E_.TOUCH_PAN;break;default:this.state=E_.NONE}break;case 2:switch(this.touches.TWO){case er.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=E_.TOUCH_DOLLY_PAN;break;case er.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=E_.TOUCH_DOLLY_ROTATE;break;default:this.state=E_.NONE}break;default:this.state=E_.NONE}this.state!==E_.NONE&&this.dispatchEvent(y_)}function u1(e){switch(this._trackPointer(e),this.state){case E_.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case E_.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case E_.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case E_.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=E_.NONE}}function d1(e){this.enabled!==!1&&e.preventDefault()}function f1(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function p1(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var m1=27,h1=[-4.6,-3.4,-2.5,-1.85,-1.3,-.8,-.4,-.13,0],g1={pustule:{title:`Pustule`,layers:h1,maturity:.88,epi:.13,dermis:1.9,sac:{y:-.72,rx:1.15,ry:.55},dome:{h:.75,r:1.45},orifice:.3,channel:.24,volume:3.2,open:!1,redness:1},blackhead:{title:`Blackheads`,layers:[-3.6,-3,-2.45,-1.95,-1.45,-.95,-.5,-.14,0],maturity:.95,epi:.14,dermis:2.5,sac:{y:-1.25,rx:.62,ry:.75},dome:{h:.06,r:2.2},orifice:0,channel:0,volume:0,open:!0,redness:.14,comedones:!0},closed:{title:`Closed comedone`,layers:h1,maturity:.75,epi:.13,dermis:1.9,sac:{y:-.84,rx:.56,ry:.66},dome:{h:.52,r:.95},orifice:.32,channel:.29,volume:.45,open:!1,redness:.23,comedo:!0,paste:{thick:[.93,.74,.49],thin:[.9,.6,.3]}}},_1=e=>7*(.55*e+.45*e*e*e);function v1(e,t=181){let{X:n,N:r,NY:i,id:a,pos:o}=e,s=new Int32Array(t*4),c=new Float32Array(t*4);for(let e=0;e<t;e++){let i=-7+14*e/(t-1),a=0;for(;a<r-2&&i>n[a+1];)a++;let o=Math.min(1,Math.max(0,(i-n[a])/(n[a+1]-n[a]))),l=o*o,u=l*o,d=[-.5*u+l-.5*o,1.5*u-2.5*l+1,-1.5*u+2*l+.5*o,.5*u-.5*l];for(let t=0;t<4;t++)s[e*4+t]=Math.min(r-1,Math.max(0,a-1+t)),c[e*4+t]=d[t]}let l=new Float32Array(t*t*3),u=new Float32Array(t*r*3),d=new Float32Array(t*t),f=14/(t-1),p=t-1,m=new Float64Array(3),h=new Float64Array(t);for(let e=0;e<t;e++)for(let t=0;t<4;t++)h[e]+=n[s[e*4+t]]*c[e*4+t];let g=new Int32Array(t*4);for(let e=0;e<t*4;e++)g[e]=a(s[e],i-1,0)*3;let _=new Float64Array(t);for(let e=0;e<t;e++)_[e]=e*f-7;function v(e,n,r){let i=(e+7)/f,a=(n+7)/f;for(let o=0;o<6;o++){i=Math.max(0,Math.min(p,i)),a=Math.max(0,Math.min(p,a));let s=Math.min(p-1,i|0),c=Math.min(p-1,a|0),u=i-s+a-c>1,d=u?-3:3,m=((c+u)*t+s+u)*3,h=m+d,g=m+d*t,_=u?s+1-i:i-s,v=u?c+1-a:a-c,y=l[h]-l[m],b=l[h+2]-l[m+2],x=l[g]-l[m],S=l[g+2]-l[m+2],C=e-l[m]-y*_-x*v,w=n-l[m+2]-b*_-S*v;if(C*C+w*w<1e-12||o===5)return r[0]=i*f-7,r[1]=l[m+1]*(1-_-v)+l[h+1]*_+l[g+1]*v,r[2]=a*f-7,r;let T=y*S-b*x;if(T>1e-5){let e=(u?-1:1)/T;i+=(S*C-x*w)*e,a+=(y*w-b*C)*e}else i+=C/f,a+=w/f}}return{M:t,out:l,puff:d,sample:function(e,n,r){let i=Math.max(0,Math.min(p,(e+7)/f)),a=Math.max(0,Math.min(p,(n+7)/f)),o=Math.min(p-1,i|0),s=Math.min(p-1,a|0),c=i-o+a-s>1,u=c?-3:3,d=((s+c)*t+o+c)*3,m=d+u,h=d+u*t,g=c?o+1-i:i-o,_=c?s+1-a:a-s;for(let e=0;e<3;e++)r[e]=l[d+e]*(1-g-_)+l[m+e]*g+l[h+e]*_;return r},material:v,height(e,t){return v(e,t,m)[1]},update(){let e=r*i*3;for(let i=0;i<t;i++){let a=i*4,s=g[a],l=g[a+1],d=g[a+2],f=g[a+3],p=c[a],m=c[a+1],_=c[a+2],v=c[a+3],y=h[i];for(let a=0,c=i*3,h=0;a<r;a++,c+=t*3,h+=e){let e=h+s,t=h+l,r=h+d,i=h+f,g=n[a];u[c]=o[e]*p+o[t]*m+o[r]*_+o[i]*v-y,u[c+1]=o[e+1]*p+o[t+1]*m+o[r+1]*_+o[i+1]*v,u[c+2]=o[e+2]*p+o[t+2]*m+o[r+2]*_+o[i+2]*v-g*(p+m+_+v)}}for(let e=0,n=0;e<t;e++){let r=e*4,i=s[r]*t*3,a=s[r+1]*t*3,o=s[r+2]*t*3,f=s[r+3]*t*3,p=c[r],m=c[r+1],h=c[r+2],g=c[r+3],v=_[e];for(let r=0,s=0;r<t;r++,n+=3,s+=3)l[n]=_[r]+u[i+s]*p+u[a+s]*m+u[o+s]*h+u[f+s]*g,l[n+1]=u[i+s+1]*p+u[a+s+1]*m+u[o+s+1]*h+u[f+s+1]*g+d[e*t+r],l[n+2]=v+u[i+s+2]*p+u[a+s+2]*m+u[o+s+2]*h+u[f+s+2]*g}}}}var y1={tip:.87,max:1.3,axis:[-.4008,.9162,0],radius:e=>.018+.092*Math.min(1,e/.87)},b1=.3,x1=.55,S1=.06,C1=.016;function w1(e,t){let n=Math.max(0,Math.min(1,Math.min(e.arc[t],e.length-e.arc[t])/Math.max(.12,Math.min(.75,e.length*.45))));return n*(2-n)}function T1(e,t){let n=a0(2*Math.min(e.arc[t],e.length-e.arc[t])/(e.length||1),0,1),r=n*(2-n),i=e.points.length-1,[a,o]=e.points[Math.max(0,t-5)],[s,c]=e.points[t],[l,u]=e.points[Math.min(i,t+5)];if(t>0&&t<i){let n=a0((Math.abs(s0(Math.atan2(u-c,l-s)-Math.atan2(c-o,s-a)))-.3)/.9,0,1);r+=(w1(e,t)-r)*n}return r}var E1=(e,t)=>(.027+.012*e.dig[t])*T1(e,t)*a0(e.length/4.5,.12,1)+(e.gaping?e.half[t]:0),e0=.027,t0=.045,n0=e=>Math.sqrt(Math.max(0,e*e-e0*e0)),r0=.08,i0=1600,a0=(e,t,n)=>Math.max(t,Math.min(n,e)),o0=e=>a0(128+e*420,0,255),s0=e=>Math.atan2(Math.sin(e),Math.cos(e)),c0=Float32Array.from({length:65536},(e,t)=>{let n=Math.sin((t&255)*127.1+(t>>8)*311.7)*43758.5453;return n-Math.floor(n)});function $(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=n&255,l=n+1&255,u=(r&255)<<8,d=(r+1&255)<<8;return(c0[u|c]*(1-o)+c0[u|l]*o)*(1-s)+(c0[d|c]*(1-o)+c0[d|l]*o)*s}function l0(){let e=[],t=[],n=[],r=0,i=0,a=!1,o=9173,s=0,c=0,l=!1,u=1.2,d=!0,f=()=>{r++,i++,d=!0},p=()=>{r++,i++},m=[],h=[],g=!1,_=0,v=0,y=0,b=()=>(o=o*16807%0x7fffffff)/0x7fffffff;function x(e,t,r,i={}){n.push({points:[[e,t]],angle:r,heading:r,length:0,budget:0,live:!0,max:1.05,first:.42,goal:null,...i})}function S(e,t,n,r,i){for(let a of m){let o=a===e?a.points.length-5:a.points.length;for(let e=1;e<o;e++){let[o,s]=a.points[e-1],[c,l]=a.points[e],u=r-t,d=i-n,p=c-o,m=l-s,g=u*m-d*p;if(Math.abs(g)<1e-9)continue;let _=((o-t)*m-(s-n)*p)/g,v=((o-t)*d-(s-n)*u)/g;if(_<0||_>1||v<0||v>1)continue;let y=t+u*_,b=n+d*_;h.some(e=>Math.hypot(e[0]-y,e[1]-b)<.3)||(h.push([y,b]),f())}}}function C(e,t){let n=0;for(let[r,i]of h)n=Math.max(n,1-Math.hypot(e-r,t-i)/.9);return a0(n*1.6,0,1)}function w(e){e.crossings!==h.length&&(e.crossings=h.length,e.close=[]);for(let t=e.close.length;t<e.points.length;t++)e.close.push(C(...e.points[t]));return e.close}function T(e,t,r){for(let i of n)if(i!==e){for(let e=2;e<i.points.length;e++)if(Math.hypot(i.points[e][0]-t,i.points[e][1]-r)<.05)return!0}return!1}function E(e,t){return(1-Math.min(1,t/(e.length+.04)))**.8*Math.min(1,.5+e.length)*(.022+.095*c+.055*y+(l?.022:0))}function D(){let r=[];for(let t of e)t.r>0&&!t.held&&(t.lesion||a||v)&&r.push([t.u,t.v,t.r,Math.PI*t.r*t.r]);for(let e of t)r.push([e.u,e.v,e.r,Math.PI*e.r*e.r]);for(let e of n){let t=0;for(let n=1;n<e.points.length;n++){let[i,a]=e.points[n-1],[o,s]=e.points[n],c=Math.hypot(o-i,s-a),l=E(e,t+c/2);r.push([(i+o)/2,(a+s)/2,l,2*l*c]),t+=c}}for(let e of m)for(let t=1;t<e.points.length;t++){if(!e.deep[t])continue;let[n,i]=e.points[t-1],[a,o]=e.points[t],s=Math.hypot(a-n,o-i),c=Math.max(.018,e.half[t]*.8);r.push([(n+a)/2,(i+o)/2,c,2*c*s])}return r}function O(){return n.map(e=>{let t=0;return e.points.map(([n,r],i)=>(i&&(t+=Math.hypot(n-e.points[i-1][0],r-e.points[i-1][1])),[n,r,E(e,t)]))}).filter(e=>e.length>1)}let k=null,A=null,j=14/768,M=null;function N(e,t,n,r){for(let i=t;i<=r;i++)for(let t=(i*768+e)*4,r=(i*768+n)*4;t<=r;t+=4)k[t]=k[t+1]=255,k[t+2]=0,k[t+3]=255}function P(e,t,n,r,i,a,o,s=!1,c=!0){let l=r-e,u=i-t,d=1/(l*l+u*u||1e-9),f=Math.max(n,a),p=f+b1,m=a0(Math.floor((Math.min(e,r)-p+7)/j),0,767),h=a0(Math.ceil((Math.max(e,r)+p+7)/j),0,767),g=a0(Math.floor((Math.min(t,i)-p+7)/j),0,767),_=a0(Math.ceil((Math.max(t,i)+p+7)/j),0,767);A?(A[0]=Math.min(A[0],m),A[1]=Math.min(A[1],g),A[2]=Math.max(A[2],h),A[3]=Math.max(A[3],_)):A=[m,g,h,_];let v=(f+.45)**2,y=255*o;for(let r=g;r<=_;r++){let i=(r+.5)*j-7;for(let o=m,f=r*768+m;o<=h;o++,f++){let r=(o+.5)*j-7,p=((r-e)*l+(i-t)*u)*d;p=p<0?0:p>1?1:p;let m=r-e-l*p,h=i-t-u*p,g=m*m+h*h;if(g>v)continue;let _=Math.sqrt(g)-(n+(a-n)*p),b=f*4,x=o0(_);c&&x<k[b]&&(k[b]=x,k[b+1]=s?0:255);let S=1-_/M[f];if(S>0){let e=y*(S<1?S*S:1);e>k[b+2]&&(k[b+2]=e)}}}}function F(e,t){let n=t=>Math.max(t0,E1(e,t))+.007;for(let r=t;r<e.points.length;r++)P(...e.points[r-1],n(r-1),...e.points[r],n(r),e.gaping?Math.min(.6,.26+3*e.half[r]):.26,!0);e.painted=e.points.length}return{holes:e,pores:t,cracks:n,cuts:m,crosses:h,puncture:function(t,n){let r=e.find(e=>Math.hypot(e.u-t,e.v-n)<.08);if(r)return r;let i={u:t,v:n,r:0,max:0,tone:0,depth:0,sunk:0,lesion:!1,held:!1,age:0,bled:0,debt:0};return e.push(i),i},widen:function(e,t){(!e.r||e.depth-e.tone>.15)&&(e.tone=e.depth,f()),e.r=t,e.max=Math.max(e.max,t)},seal:function(t,n,r){for(let i=e.length-1;i>=0;i--)Math.hypot(e[i].u-t,e[i].v-n)<r&&e.splice(i,1);f()},tear:function(e,n,r={}){a=!0,u=n,f();let i=e.length?e:[{u:0,v:0}];l=e.length>=5;for(let e of i)t.push({u:e.u,v:e.v,r:.04,goal:(i.length>1?.07:.15)*(.8+.4*b())});if(i.length===1){let{u:e,v:t}=i[0];if(r.type===`fingers`){let n=Math.PI/2+(b()-.5)*.5;x(e,t,n),x(e,t,n+Math.PI+(b()-.5)*.4),x(e,t,n+(b()<.5?1:-1)*(1.3+.4*b()),{max:.5,first:.22})}else{let n=e-(r.x??e),i=t-(r.z??t),a=Math.hypot(n,i)>.12?Math.atan2(i,n)+(b()-.5)*.5:b()*6.28;x(e,t,a),x(e,t,a+2.1+(b()-.5)*.6),x(e,t,a-2.2+(b()-.5)*.6,{first:.34})}return}let o=[i[0]],s=i.slice(1);for(;s.length;){let e=1e9,t,n;for(let r of o)for(let i=0;i<s.length;i++){let a=Math.hypot(r.u-s[i].u,r.v-s[i].v);a<e&&(e=a,t=r,n=i)}let r=s.splice(n,1)[0];o.push(r),e<=1.3&&x(t.u,t.v,Math.atan2(r.v-t.v,r.u-t.u),{goal:r,max:e+.3,first:e})}let c=i.reduce((e,t)=>e+t.u,0)/i.length,d=i.reduce((e,t)=>e+t.v,0)/i.length;for(let e of i)if(x(e.u,e.v,Math.atan2(e.v-d,e.u-c)+(b()-.5)*1.2,{first:.2+.2*b(),max:.9}),l)for(let t=0;t<2;t++)x(e.u,e.v,b()*6.28,{first:.18+.2*b(),max:.4})},rip:function(e,t,r){let i=e=>e.points[e.points.length-1],a=n.find(n=>n.length>.1&&n.length<2.2&&Math.hypot(i(n)[0]-e,i(n)[1]-t)<.4);if(a)a.max=a.first=a.length+.22+.34*b(),a.heading=a.angle+s0(r-a.angle)*.6,a.goal=null,a.live=!0;else if(n.length<22){let n=.28+.42*b();x(e,t,r+(b()-.5)*.9,{first:n,max:n})}if(++v%3==0&&n.length<26){let e=n[Math.floor(b()*n.length)],[t,r]=e.points[Math.floor(e.points.length*(.2+.6*b()))],i=.16+.26*b();x(t,r,e.angle+(b()<.5?1.5:-1.5)+(b()-.5)*.6,{first:i,max:i})}v>=6&&(l=!0),y=Math.min(1,y+.09),f()},incise:function(e,t,n,r=0){let i={points:[[e,t]],arc:[0],half:[0],drawn:[0],loose:[0],over:[0],deep:[!1],dig:[n],owe:[],gave:[],born:[r],depth:n,length:0,held:!0,gaping:!1,painted:0};return m.push(i),p(),i},slice:function(e,t,n,r,i=0){let[a,o]=e.points[e.points.length-1],s=Math.hypot(t-a,n-o);e.depth=Math.max(e.depth,r);let c=Math.min(Math.floor(s/r0),i0-_),l=[];for(let u=1;u<=c;u++){let d=a+(t-a)*u/c,f=o+(n-o)*u/c,[p,m]=e.points[e.points.length-1];S(e,p,m,d,f),e.points.push([d,f]),e.length+=s/c,e.arc.push(e.length),e.half.push(0),e.drawn.push(0),e.loose.push(0),e.over.push(0),e.deep.push(!1),e.dig.push(r),e.born.push(i),l.push(e.points.length-1),_++}for(let t of l){let n=t-1;if(n<1)continue;let r=e.points[n-1],i=e.points[n],a=e.points[t];e.points[n]=[.25*r[0]+.5*i[0]+.25*a[0],.25*r[1]+.5*i[1]+.25*a[1]]}let u=e.points.length-1;return!l.length&&r>e.dig[u]+.02&&(e.dig[u]=r,p()),l.length&&p(),l},deepen:function(e,t){t<=e.depth+.015||(e.depth=t,e.dig.fill(t),p())},restart:function(e,t,n){_-=e.points.length-1,Object.assign(e,{points:[[t,n]],arc:[0],half:[0],drawn:[0],loose:[0],over:[0],deep:[!1],dig:[e.depth],born:[e.born[0]],length:0,painted:0,crossings:-1}),f()},raise:function(e){e.held=!1,f()},lance:function(e,t){e.deep[t]=!0,g=!0,f()},loosen:function(e,t,n,r=!1){let i=w(e)[t],a=i>.05?1:.85;r&&i<=.05||(e.loose[t]=Math.min(a,e.loose[t]+n*(i>.05?1:.22)))},crossed:C,part:function(e,t,n){let r=!1,i=!1;for(let a of m){let o=0,s=w(a),c=.024*a0((a.length-1.2)/2.3,0,1)*Math.min(1,a.depth/.35);for(let r=0;r<a.points.length;r++){let[i,l]=a.points[r],u=a.over[r]=t(i,l),d=s[r],f=T1(a,r)*(u*(.03+.16*a.depth+.04*n)+a.loose[r]*(.045+.045*d)+.008*d+c);a.half[r]+=(f-a.half[r])*Math.min(1,e*7),o=Math.max(o,a.half[r])}let l=o>C1,u=l!==a.gaping;if(l&&!u)for(let e=0;e<a.half.length&&!u;e++)u=Math.abs(a.half[e]-a.drawn[e])>.007;u&&(l&&a.half.every((e,t)=>e>a.drawn[t]-.01)?(a.painted=1,r=!0):i=!0,a.gaping=l,a.drawn=[...a.half])}i?f():r&&p()},points:function(){let r=[];for(let t of e)t.r&&r.push([t.u,t.v]);for(let e of t)r.push([e.u,e.v]);for(let e of n)for(let t=e.points.length-1;t>=0;t-=3)r.push(e.points[t]);return r},damage:function(){return e.reduce((e,t)=>e+(t.r?.15:0),0)+t.length*.2+n.reduce((e,t)=>e+t.length,0)+m.reduce((e,t)=>e+t.length*.2,0)},grow:function(t,r){for(let i of n)if(i.live)for(i.budget=Math.min(i.budget+t*12,.2);i.budget>=S1&&i.live;){let[t,n]=i.points[i.points.length-1],a=Math.hypot(t,n)/u,o=.9+1.25*i.length+.8*a*a+.6*($(t*6,n*6)-.5);if(i.length>=i.max||i.length>=i.first&&r<o)break;i.budget-=S1;let s=i.heading+(b()-.5)*2;if(i.goal){let e=Math.hypot(i.goal.u-t,i.goal.v-n);if(e<S1*1.3){i.points.push([i.goal.u,i.goal.v]),i.length+=e,i.live=!1,f();break}s=Math.atan2(i.goal.v-n,i.goal.u-t)+(b()-.5)*1.3}else for(let r of e){let e=r.u-t,a=r.v-n,o=Math.hypot(e,a);o>.1&&o<.6&&Math.abs(s0(Math.atan2(a,e)-i.angle))<1.1&&(i.heading+=s0(Math.atan2(a,e)-i.heading)*.4,s+=s0(Math.atan2(a,e)-s)*.6)}i.angle+=s0(s-i.angle)*.7;let c=i.goal?s:i.angle,l=t+Math.cos(c)*S1,d=n+Math.sin(c)*S1;i.points.push([l,d]),i.length+=S1,f(),i.length>.2&&!i.goal&&T(i,l,d)&&(i.live=!1)}},load:function(e,t){let n=a0(t,0,1);s+=(n-s)*Math.min(1,e*(n>s?14:.7)),(a||v)&&Math.abs(s-c)>.05&&(c=s,f())},step:function(n){for(let t of e)t.held||t.r<=t.max*x1||(t.r=Math.max(t.max*x1,t.r-n*t.max*.7));for(let e of t)e.r<e.goal&&(e.r=Math.min(e.goal,e.r+n*e.goal*5),f())},openings:D,radius:function(){let e=0;for(let t of D())e+=t[3];return Math.sqrt(e/Math.PI)},exit:function(e){let t=D(),n=0;for(let e of t)n+=e[3];let r=e*n;for(let e of t)if((r-=e[3])<=0)return e;return t[t.length-1]??[0,0,.05,0]},sweep:function(e){let t=null;for(let e of n)(!t||e.length>t.length)&&(t=e);let r=t?.points;if(!r)for(let e of m){let t=e.points.filter((t,n)=>e.deep[n]);t.length>(r?.length??1)&&(r=t)}if(!r||r.length<2)return null;let i=r.length-1,a=e%(2*i),[o,s]=r[a>i?2*i-a:a];return[o,s,.03,0]},arms:O,paint:function(){if(!k){k=new Uint8Array(2359296),M=new Float32Array(589824);for(let e=0,t=0;e<768;e++)for(let n=0;n<768;n++,t++)M[t]=.24+.2*$(((n+.5)*j-7)*9,((e+.5)*j-7)*9);N(0,0,767,767),d=!0}if(!d){for(let e of m)e.painted<e.points.length&&F(e,Math.max(1,e.painted));return k}d=!1,A&&N(...A),A=null;for(let t of e)t.r&&P(t.u,t.v,t.max,t.u,t.v,t.max,a0(t.depth*1.6,.25,.85),!1,!1);for(let e of t)P(e.u,e.v,e.r*.9,e.u,e.v,e.r*.9,.7);for(let e of O())for(let t=1;t<e.length;t++)P(...e[t-1],...e[t],.85);for(let e of m)F(e,1);return k},get revision(){return r},get shape(){return i},get lanced(){return g},get torn(){return a},get mush(){return l},get ripped(){return v}}}var u0=[[1,0],[.93,.035],[.855,.12],[.8,.28],[.73,.52],[.6,.8],[.35,.97],[0,1]],d0=[[1,0],[.91,.1],[.82,.27],[.72,.47],[.59,.68],[.43,.85],[.23,.96],[0,1]];function f0(e,t=u0){for(let n=1;n<t.length;n++)if(e<=t[n][1]){let[r,i]=t[n-1],[a,o]=t[n];return r+(a-r)*(e-i)/(o-i)}return 0}var p0=(e,t,n)=>1+(e.torn?.3:.1)*($(t*2.6+e.seed,n*2.6+4)-.5),m0=e=>Math.max(e.socket||0,e.free?e.r:e.mouth),h0={reach:1.8,depth:.55},g0=e=>h0.depth*Math.max(0,Math.min(1,(h0.reach-e)/(h0.reach-1)))**2,_0=e=>e>1&&e<h0.reach?-2*h0.depth*(h0.reach-e)/(h0.reach-1)**2:0;function v0(e,t){let n=e-1,r=14/n,i=(t.span||t.r0)+.16,a=[],o=e=>Math.max(0,Math.floor((e-i+7)/r)),s=e=>Math.min(n-1,Math.floor((e+i+7)/r));for(let e=o(t.v);e<=s(t.v);e++)for(let c=o(t.u);c<=s(t.u);c++)Math.hypot((c+.5)*r-7-t.u,(e+.5)*r-7-t.v)<i&&a.push(e*n+c);return a}var y0={R:1.45,r:.2},b0=1.7,x0=(e,t,n)=>[t*Math.cos(e)-n*Math.sin(e),t*Math.sin(e)+n*Math.cos(e)],S0=(e,t,n)=>[t*Math.cos(e)+n*Math.sin(e),n*Math.cos(e)-t*Math.sin(e)],C0=y0.r+.05,w0=1.4,T0=C0/Math.sqrt(2.96),E0=1.05,ev=C0/Math.sqrt(2.1025),tv=b0*.7,nv=Math.sqrt(b0*b0-tv*tv),rv=tv/nv,iv=1.65,av=.55,ov=.85,sv=(e,t)=>Math.hypot(Math.max(0,Math.abs(e)-iv),Math.max(0,Math.abs(t)-iv)),cv=e=>e<av?e*e*ov/(2*av):(e-av/2)*ov,lv=e=>e*e,uv=(e,t,n)=>Math.max(t,Math.min(n,e)),dv=(e,t,n,r)=>e+uv(t-e,-n*r,n*r);function fv(e,t,n,r,i){r[0]=t[0],r[1]=t[1],r[2]=t[2],i&&(i[0]=i[1]=i[2]=0);let a=t[0]-e.x,o=t[2]-e.z;if(e.type===`loop`){let s=Math.hypot(a,o);if(s<.4)return r;let c=e.x+a/s*y0.R,l=e.z+o/s*y0.R,u=t[0]-c,d=t[1]-e.y,f=t[2]-l,p=Math.hypot(u,d,f)||1e-6,m=(y0.r+n)/p;r[0]=c+u*m,r[1]=e.y+d*m,r[2]=l+f*m,i&&(i[0]=-o/s,i[2]=a/s)}else if(e.type===`fingers`){let[i,s]=x0(e.yaw||0,a,o),c=(Math.sign(i)||1)*(e.gap*.5+b0*.8),l=i-c,u=t[1]-e.y-b0,d=s*.8,f=Math.hypot(l,u,d)||1e-6,p=(b0+n)/f,[m,h]=S0(e.yaw||0,c+l*p,d*p/.8);r[0]=e.x+m,r[1]=e.y+b0+u*p,r[2]=e.z+h}return r}var pv=[.8,.69,.37],mv=[.74,.52,.15],hv=[[.85,.71,.31],[.8,.68,.36],[.17,.003,.002]],gv=.0085,_v=1600,vv=Math.cbrt(gv),yv=.09,bv=.398,xv=[0,-9810,0],Sv=7.5,Cv=.055,wv=.28,Tv=3.2,Ev=.075,ey=e=>e*e,ty=(e,t)=>Math.max(-t,Math.min(t,e)),ny=(e,t=1)=>Math.max(0,Math.min(t,e)),ry=(e,t,n)=>{let r=ny((n-e)/(t-e));return r*r*(3-2*r)};function iy(e,t,n,r){let i=2*(1.2+.9*(1-r))*n/t;if(e<=i)return 0;let a=i/e,o=.125+.16*(1-r);return Math.PI*t**4*e/(8*o*n)*(1-4*a/3+a**4/3)}function ay(e,t,n,r,i,a,o){let s=n.volume>0?i.left/n.volume:1,c=n.volume===0,l=c?r.stress:function(e,t,n,r,i){let a=.76*t.stress,o=ny(t.strain,.6)+.068*i*i,s=n.open?0:.11*e.maturity,c=0,l=a+360;for(let e=0;e<14;e++){let e=(c+l)*.5;.77*Math.tanh((e-a)/145)+s*Math.tanh(Math.max(0,e-r)/57)>o?l=e:c=e}return .5*(c+l)}(n,r,i,a.cover,s);i.P+=(l-i.P)*(1-Math.exp(-e*32));let u=Math.max(0,i.P-a.cover);if(i.pain+=(ny((c?.022:.006)*(i.P+.3*a.cover)+.7*i.edema)-i.pain)*(1-Math.exp(-e*4)),!c&&!i.open&&!i.internal){let t=n.maturity,a=u/(n.comedo?70:115-63*t)+.6*ny(r.stretch);i.stretch+=(ny(a)-i.stretch)*(1-Math.exp(-e*9)),r.inflation=i.stretch**2;let o=i.P/(45+75*t),s=Math.max(a,o);i.damage=ny(i.damage+e*(s>.63?Math.min(9,3*s**6):-.16)),i.damage>=1&&(t<.48||o>a&&!n.comedo?i.internal=!0:n.comedo?i.open=i.burst=!0:(i.open=i.torn=!0,i.orifice=n.orifice*1.2))}else r.inflation=0,i.stretch*=Math.exp(-e*6);if(i.internal){let t=Math.min(i.left,e*(i.left*.1+i.P*.012));i.left-=t,i.leaked+=t,i.spread=Math.min(1,i.spread+e*(.07+.0035*i.P)*(1-.55*i.spread)),r.inflammation=1}if(i.edema=r.edema,c||!i.open)return;let d=Math.min(i.orifice,n.channel*(i.torn||i.lanced?1.1:1)),f=Math.max(.22,-n.sac.y-.62*n.sac.ry);if(i.internal){let t=i.left+i.leaked,n=Math.min(.6,iy(u,d,f,.2)*.4+(u>4?.003*u/20:.001)),r=Math.min(t,n*e),a=Math.min(i.left,r);i.left-=a,i.leaked-=r-a,i.emitted+=r,i.debt+=r;let s=Math.min(r*.7,Math.max(0,.6-i.blood));i.blood+=s,i.bloodDebt+=s,o((r+s)/e);return}let p=i.torn||n.comedo?0:(i.lanced?.03:.0045)*Math.min(1,s*1.5),m=Math.min(2.6,Math.max(p,iy(u,d,f,n.maturity)))*(n.comedo?i.seep:1),h=a.down&&(a.type===`loop`||a.type===`fingers`),g=ny(.85-.35*i.orifice,.83)+.001,_=Math.max(0,s-Math.max(.78,g))*1.4,v=Math.min(i.left,(i.lanced&&!i.torn&&!h?Math.max(_,Math.min(m,.02)):m)*e);i.left-=v,i.emitted+=v,i.debt+=v,i.bed=ry(.57,.93,1-i.left/n.volume),i.bed>.02&&i.tb===null&&(i.tb=t);let y=a.cover>10;y&&i.tb!==null&&(i.tb-=e*2.5);let b=i.tb===null||y?0:(n.comedo?.04:.12)*i.bed*Math.exp(-(t-i.tb)/7)*Math.max(0,1-i.blood/.55);i.bleed=b<.0015?0:b;let x=i.bleed*e;i.blood+=x,i.bloodDebt+=x,o((v+x)/e)}var oy=.2,sy=24,cy=11,ly=.3,uy=(e,t,n)=>Math.max(t,Math.min(n,e)),dy=(e,t,n)=>{let r=uy((n-e)/(t-e),0,1);return r*r*(3-2*r)};function fy(e){let t=e-1,n=t*3+1,r=14/(n-1),i=new Float32Array(n*n),a=new Float32Array(n*n),o=new Float32Array(n*n),s=new Float32Array(n*n).fill(10),c=new Uint8Array(n*n),l=new Uint8Array(t*t),u=[],d=0,f=Math.ceil(n/sy),p=new Float64Array(f*f),m=new Float64Array(f*f),h=new Uint8Array(f*f),g=new Float64Array(cy*4096),_=0;function v(...e){if(_+cy>g.length){let e=new Float64Array(g.length*2);e.set(g),g=e}for(let t=0;t<cy;t++)g[_+t]=e[t];_+=cy}let y=[0,0,0,0];function b(e){let t=g[e],i=g[e+1],a=g[e+5],o=g[e+6],s=Math.max(g[e+2],g[e+7]),c=Math.max(s*1.5+oy,s+ly);return y[0]=Math.max(0,Math.ceil((Math.min(t,a)-c+7)/r)),y[1]=Math.max(0,Math.ceil((Math.min(i,o)-c+7)/r)),y[2]=Math.min(n-1,Math.floor((Math.max(t,a)+c+7)/r)),y[3]=Math.min(n-1,Math.floor((Math.max(i,o)+c+7)/r)),c}function x(e,t,l,u,d,f){let p=g[e],m=g[e+1],h=g[e+2],_=g[e+3],v=g[e+4],y=g[e+5],b=g[e+6],x=g[e+7],S=g[e+8],C=g[e+9],w=g[e+10],T=y-p,E=b-m,D=T*T+E*E||1e-9,O=w<=0,k=-w,A=w>=2,j=_>.008||S>.008;for(let e=u;e<=f;e++){let u=e*r-7;for(let f=l;f<=d;f++){let l=f*r-7,d=uy(((l-p)*T+(u-m)*E)/D,0,1),g=l-p-T*d,y=u-m-E*d,b=Math.sqrt(g*g+y*y);if(b>t)continue;let M=h+(x-h)*d;A?b*=.75+.5*$(l*17+3,u*17):w===1&&(M*=.65+.9*$(l*14+2,u*14+7));let N=e*n+f;if(j&&b<M+ly&&b-M<s[N]&&(s[N]=b-M),b<M){let e=b/M,t=_+(S-_)*d,n=(1-e*e)*Math.sqrt(1-e*e),r=t*(w===3?1-e**6:O?n+(Math.sqrt(1-e**4)-n)*k:Math.sqrt(1-e*e));if(r<=.002)continue;r>i[N]&&(i[N]=r,c[N]=+!!O),w!==3&&r>a[N]&&(a[N]=r)}else if(!O&&b<M+oy){let e=(b-M-.04)/.055,t=(v+(C-v)*d)*Math.exp(-e*e)*dy(M,M+.03,b);t>.01&&t>o[N]&&(o[N]=t)}}}}function S(e){for(let t=0;t<2;t++){let t=[e[0]];for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n];for(let e of[.25,.75])t.push([r[0]+(i[0]-r[0])*e,r[1]+(i[1]-r[1])*e,r[2]+(i[2]-r[2])*e])}t.push(e[e.length-1]),e=t}return e}function C(e,t,n){let r=w1(e,t),i=e.dig[t],a=e.gaping?e.half[t]:0,o=Math.min(1,a/.07);return n[0]=Math.hypot(E1(e,t),e0),n[1]=i*(.1+.9*r)*(.7+.3*o),n[2]=o,n}let w=[0,0,0],T=[0,0,0],E=[1e3,1e3,500,100,10,1e3,1e3,500,100,10,20];function D(e,t,i){let a=uy((t+7)/r,0,n-1.001),o=uy((i+7)/r,0,n-1.001),s=a|0,c=o|0,l=a-s,u=o-c,d=c*n+s;return(e[d]*(1-l)+e[d+1]*l)*(1-u)+(e[d+n]*(1-l)+e[d+n+1]*l)*u}return{N:n,depth:i,rim:o,edge:s,clean:c,cells:u,build:function(e){let{wounds:D,spec:O,les:k}=e;_=0;for(let e of D.arms()){let t=S(e);for(let e=1;e<t.length;e++){let n=t[e-1],r=t[e];v(n[0],n[1],.022+n[2],Math.min(.46,.03+2.3*n[2]),Math.min(1,n[2]/.03),r[0],r[1],.022+r[2],Math.min(.46,.03+2.3*r[2]),Math.min(1,r[2]/.03),1)}}for(let e of D.cuts){C(e,0,w);for(let t=+(e.points.length>1);t<e.points.length;t++){C(e,t,T);let[n,r]=e.points[Math.max(0,t-1)],[i,a]=e.points[t];(w[1]>.008||T[1]>.008)&&v(n,r,w[0],w[1],0,i,a,T[0],T[1],0,-Math.round((w[2]+T[2])*10)/20),w[0]=T[0],w[1]=T[1],w[2]=T[2]}}let A=(e,t,n,r,i,a)=>v(e,t,n,r,i,e,t,n,r,i,a);for(let e of D.pores)A(e.u,e.v,e.r*1.2,.24,.6,2);O.open&&k.orifice>0&&A(0,0,k.orifice*1.1,.6,.6,3),function(){m.fill(0);for(let e=0;e<_;e+=cy){let t=17;for(let n=0;n<cy;n++)t=Math.imul(t,31)+Math.round(g[e+n]*E[n])|0;b(e);for(let e=y[1]/sy|0;e<=(y[3]/sy|0);e++)for(let n=y[0]/sy|0;n<=(y[2]/sy|0);n++)m[e*f+n]+=t>>>0}let e=!1;for(let t=0;t<m.length;t++){if(h[t]=m[t]===p[t]?0:1,!h[t])continue;e=!0,p[t]=m[t];let r=t%f*sy,l=Math.min(n,r+sy);for(let e=(t/f|0)*sy,u=Math.min(n,e+sy);e<u;e++)i.fill(0,e*n+r,e*n+l),a.fill(0,e*n+r,e*n+l),o.fill(0,e*n+r,e*n+l),s.fill(10,e*n+r,e*n+l),c.fill(0,e*n+r,e*n+l)}if(!e)return;for(let e=0;e<_;e+=cy){let t=b(e),n=y[0],r=y[1],i=y[2],a=y[3];for(let o=r/sy|0;o<=(a/sy|0);o++)for(let s=n/sy|0;s<=(i/sy|0);s++)h[o*f+s]&&x(e,t,Math.max(n,s*sy),Math.max(r,o*sy),Math.min(i,s*sy+sy-1),Math.min(a,o*sy+sy-1))}let v=1.5*r;for(let e=0;e<h.length;e++){if(!h[e])continue;let r=Math.max(0,Math.floor(e%f*sy/3)-1),a=Math.min(t-1,Math.ceil((e%f+1)*sy/3)),c=Math.max(0,Math.floor((e/f|0)*sy/3)-1),u=Math.min(t-1,Math.ceil(((e/f|0)+1)*sy/3));for(let e=c;e<=u;e++)for(let c=r;c<=a;c++){let r=0;for(let t=e*3;!r&&t<=e*3+3;t++)for(let e=t*n+c*3,a=e+3;e<=a;e++)if(i[e]>0||o[e]>0||s[e]<v){r=1;break}l[e*t+c]=r}}u.length=0;for(let e=0;e<l.length;e++)l[e]&&u.push(e);d++}()},floor:function(e,t){if(!u.length)return 0;let i=uy((e+7)/r,0,n-1.001),o=(uy((t+7)/r,0,n-1.001)+.5|0)*n+(i+.5|0);return a[o]?Math.min(0,-D(a,e,t)):0},depthAt:(e,t)=>u.length?D(i,e,t):0,rimAt:(e,t)=>u.length?D(o,e,t):0,edgeAt:(e,t)=>u.length?D(s,e,t):10,get segments(){return{list:g,count:_,SEG:cy}},get version(){return d}}}var py=e=>Math.min(1,Math.max(0,e)),my=(e,t,n)=>e+(t-e)*n;function hy(e=47217){return()=>(e=e*16807%0x7fffffff)/0x7fffffff}function gy(e,t){let n=(e-Math.round(e))*t;return Math.max(0,1-n*n)**2}function _y(e){let t=function(e,t){let n=Float32Array.from({length:e*e},()=>t()-.5);return(t,r)=>{let i=Math.floor(t),a=Math.floor(r),o=t-i,s=r-a;o*=o*(3-2*o),s*=s*(3-2*s);let c=(a&511)*e,l=(a+1&511)*e,u=i+1&511;return my(my(n[c+(i&511)],n[c+u],o),my(n[l+(i&511)],n[l+u],o),s)}}(512,e),n=Float32Array.from({length:8192},()=>.1+.8*e()),r={hue:0,blush:0,patches:0,fine:0,furrow:0,net:0,d1:0};return{noise:t,at:function(e,i){let a=t(e*.59,i*.59),o=t(e*2.1,i*2.1),s=t(e*4.3+9,i*4.3),c=t(e*14,i*14),l=e*2.75+i*1.52+.87*t(e*1.7,i*1.7)+.42*s+.07*c,u=e*2.12-i*2.92+.62*t(i*1.8+4,e*1.8)-.33*s+.055*c,d=gy(l,6+2*o)*(.63+.82*s+.35*a)+gy(u,7-2*a)*(.47+.7*o-.48*s)+gy(2.3*u+c,6)*.12+gy(1.9*l-c*.5,8)*.18,f=e*3.1+.9*t(e*2.3+17,i*2.3),p=i*3.1+.9*t(e*2.3,i*2.3+31),m=Math.floor(f),h=Math.floor(p),g=9,_=9;for(let e=h-1;e<=h+1;e++)for(let t=m-1;t<=m+1;t++){let r=((e&63)*64+(t&63))*2,i=t+n[r]-f,a=e+n[r+1]-p,o=i*i+a*a;o<g?(_=g,g=o):o<_&&(_=o)}return r.hue=a,r.blush=o,r.patches=s,r.fine=c,r.furrow=d,r.net=py(1-(Math.sqrt(_)-Math.sqrt(g))*7.5),r.d1=g,r}}}var vy=384,yy=14/vy,by=yy*yy,xy=1/30,Sy=.011,Cy=.0012,wy=null,Ty=900,Ey=.68,e2=.5,t2=.06,n2=[1,2,4],r2=(e,t,n)=>Math.max(t,Math.min(n,e)),i2=(e,t,n)=>{let r=r2((n-e)/(t-e),0,1);return r*r*(3-2*r)};function a2(e,t){let n=1+.14*($(t*9+e.seed,e.seed*3)-.5);return e.pale?(.95-.34*t)*(1-.3*i2(.6,1,t))*(1+.3*($(t*6+e.seed,e.seed)-.5)):e.old?.94*(1-.18*t-.18*i2(.78,1,t))*n:(.94-.14*t)*(1-.36*i2(.55,1,t))*n}function o2(e,t,n,r,i=0,a=null){let o=i%0x7ffffffe+7919,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<4;e++)s();let c=0,l=(e,t,n)=>({id:c++,pore:e,from:t,n,seated:!1,gone:!1,stamp:0,stroke:0,age:0,slit:null,tornHead:!1,tornTail:!1,holes:0,shown:new Float32Array(9),x:new Float32Array(42),prev:new Float32Array(42),flat:new Float32Array(14),radius:new Float32Array(14),bend:[new Float32Array(14),new Float32Array(14)]}),u=[`slow`,`pop`,`slow`,`stubborn`,`pop`,`slow`,`pop`,`stubborn`,`slow`,`pop`,`slow`,`stubborn`,`pop`,`slow`],d=[`level`,`round`,`flat`,`level`,`flat`,`round`,`round`,`flat`,`level`,`round`,`flat`,`level`,`round`,`flat`],f=[],p=[];function m(e,t,n,r){let i=u[f.length%u.length],a=d[f.length%d.length],o=i===`stubborn`?s()<.7:s()<.22,c=(o?.28+.32*s():.62+.75*s())*(.55+2.6*n),m={u:e,v:t,r0:n,r:n,kind:i,old:o,length:c,face:a,strength:o?1:i===`slow`?.3:.6,hold:i===`pop`?.17+.08*s():i===`slow`?.27+.12*s():.58+.08*s(),lift:((a===`round`?-.3:a===`flat`?-.65:-.34)-.06*s())*n,lean:s()*6.2832,curl:.5+1.3*s(),seed:s()*50,out:0,speed:0,broke:!1,loose:!1,free:!1,depth:.4,stamp:0,mouth:n,hollow:r2(.2+2.4*n,.36,.7),lip:1,wear:0,pricks:0,step:c/13,hidden:!1,gape:1,pale:!1,socket:0,goal:0,torn:!1,span:0,tear:0,fill:0,prime:0,nick:!1,nicked:!1,push:new Float32Array(42),body:null,get x(){return this.body.x},get flat(){return this.body.flat},get radius(){return this.body.radius},get gone(){return this.free&&this.body.gone}};r&&(Object.assign(m,r),m.step=m.length/13);let h=l(m,0,14);h.seated=!0;for(let e=0;e<14;e++)h.radius[e]=m.r*a2(m,e/13);m.body=h,f.push(m),p.push(h)}a?m(0,0,a.r,{kind:`slow`,old:!1,face:`round`,strength:.45,hold:.3,lift:-.62*a.r,length:a.length,hollow:.55,pale:!0,hidden:!0,gape:.35,span:2.4*a.r}):m(.02,0,.19+.03*s());for(let e=0;!a&&f.length<14&&e<900;e++){let e=s()*6.2832,t=.55+2.3*Math.sqrt(s()),n=t*Math.cos(e),r=t*Math.sin(e),i=.065+.15*s()**1.7;f.some(e=>Math.hypot(e.u-n,e.v-r)<e.r0+i+.34)||m(n,r,i)}let h=[0,0,0],g=[0,0,0],_=[0,0,0],v=[0,0,0],y={p:[0,0,0],n:[0,1,0]};function b(t,n){let r=Math.max(.08,t.r);e.sample(t.u,t.v,n.p),e.sample(t.u+r,t.v,g),e.sample(t.u-r,t.v,_);let i=g[0]-_[0],a=g[1]-_[1],o=g[2]-_[2];e.sample(t.u,t.v+r,g),e.sample(t.u,t.v-r,_);let s=g[0]-_[0],c=g[1]-_[1],l=g[2]-_[2],u=c*o-l*a,d=l*i-s*o,f=s*a-c*i,p=1/(Math.hypot(u,d,f)||1);return n.n[0]=u*p,n.n[1]=d*p,n.n[2]=f*p,n}function x(e,t,r){if(!n.down)return 0;let i=t-n.x,a=r-n.z;if(n.type===`loop`){let t=Math.hypot(i,a),r=r2(n.reaction/1.1,0,1),o=r*(1-i2(y0.R-.55,y0.R-.2,t))*(1-.1*(t/y0.R)**2),s=e.broke||e.loose?.85*r*(1-i2(.3,.6,Math.abs(t-y0.R))):0;return Math.max(o,s)}if(n.type===`fingers`){let[e,i]=x0(n.yaw||0,t-n.x,r-n.z),a=1-i2(n.gap/2+.25,n.gap/2+.75,Math.abs(e));return .76*r2(n.reaction/3.4,0,1)*a*(1-i2(.9,1.8,Math.abs(i)))*i2(4.6,2.8,n.gap)}return 0}let S=(e,t)=>t*e.step-e.out-e.lift;function C(e){let t=e.body,n=b(e,y),r=n.p,i=n.n,a=r2((e.out+e.lift)/e.step-t.from,0,t.n-1),o=a|0,s=a-o;e.mouth=Math.min(e.r,.96*(t.radius[o]*(1-s)+t.radius[Math.min(t.n-1,o+1)]*s))*e.gape;let c=Math.cos(e.lean),l=Math.sin(e.lean),u=0,d=0,f=0;for(let n=13;n>=t.from;n--){let a=S(e,n),o=3*(n-t.from),s=3*n,p,m;if(a>=0)p=-a,m=.16*a,e.push[s]=e.push[s+1]=e.push[s+2]=0;else{let t=-a-u,n=u+t/2,r=Math.min(1.7,e.curl*n*(.3+1.6*n),n/(1.8*e.r0));u=-a,d+=Math.cos(r)*t,f+=Math.sin(r)*t,p=d,m=f}t.x[o]=r[0]+i[0]*p+c*m+e.push[s],t.x[o+1]=r[1]+i[1]*p+e.push[s+1],t.x[o+2]=r[2]+i[2]*p+l*m+e.push[s+2]}}let w=e=>Math.max(3,Math.min(5,Math.round(1.6*e.r0/e.step)));function T(e,t,n=1.2){if(t<1||t>=e.n||p.length>=48)return null;let r=e.pore;e.seated&&C(r);let i=l(r,e.from,t),a=e.n-t;i.tornHead=e.tornHead,i.tornTail=!0,i.holes=e.holes,i.stroke=e.stroke,i.slit=e.slit&&{...e.slit},e.slit&&=e.slit.deep>t*r.step?{...e.slit,deep:e.slit.deep-t*r.step}:null;for(let n=0;n<t;n++){let t=3*n;for(let n=0;n<3;n++)i.x[t+n]=e.x[t+n];i.flat[n]=e.flat[n],i.radius[n]=e.radius[n];for(let t=0;t<2;t++)i.bend[t][n]=e.seated?r.step*n2[t+1]:e.bend[t][n]}for(let n=0;n<a;n++){let r=3*n,i=r+3*t;for(let t=0;t<3;t++)e.x[r+t]=e.x[i+t],e.prev[r+t]=e.prev[i+t];e.flat[n]=e.flat[n+t],e.radius[n]=e.radius[n+t];for(let r=0;r<2;r++)e.bend[r][n]=e.bend[r][n+t]}e.from+=t,e.n=a,e.tornHead=!0,e.holes=0,e.stamp++;let o=s()*6.2832;for(let e=0;e<t;e++)i.x[3*e+1]+=.02;i.prev.set(i.x);for(let e=0;e<t;e++)i.prev[3*e]-=Math.cos(o)*n/120,i.prev[3*e+1]-=n/90,i.prev[3*e+2]-=Math.sin(o)*n/120;return p.push(i),r.stamp++,i}function E(e){let t=0;for(;t<e.body.n&&S(e,e.body.from+t)<0;)t++;return t}function D(e,t){let n=e.body,r=Math.min(n.n-1,Math.max(E(e),w(e)));return e.wear=0,T(n,r,t)}function O(e){let t=!1,n=[0,e.n>>1,e.n-1];for(let r=0;r<3;r++)for(let i=0;i<3;i++)Math.abs(e.x[3*n[r]+i]-e.shown[3*r+i])>.002&&(t=!0);if(t)for(let t=0;t<3;t++)for(let r=0;r<3;r++)e.shown[3*t+r]=e.x[3*n[t]+r];return t}function k(r,i,a,o,s){let c=r.body;if(r.hidden){C(r),O(c)&&c.stamp++;return}r.gape<1&&!r.nicked&&(r.gape=Math.min(1,r.gape+i*3),r.stamp++),e.sample(r.u,r.v,h);let l=x(r,h[0],h[2]);r.socket&&r.tear<1&&l>.15&&A(r,Math.min(1,r.tear+i*(l-.15)*1.25)),r.nicked&&l>r.hold&&(r.nicked=!1,r.torn=!0,r.goal=r.socket=r.r0*1.6,r.prime=t2,A(r,.45));let u=r.broke&&r.kind===`pop`?r.hold*.3:r.hold,d=0;l>u&&!(r.prime>0)&&(r.broke=!0,d=r.kind===`pop`?7:(l-u*.8)*(r.pale?.75:r.kind===`slow`?.9:.7)),r.speed+=(d-r.speed)*(1-Math.exp(-i*14));let f=r.socket?(.1+r.tear)*r.length:1/0;if(r.speed>.002&&(r.out=Math.max(r.out,Math.min(r.length-r.lift,f,r.out+i*r.speed))),r.out+r.lift>=r.length*(r.old?.93:.82)){let e=r.body;C(r),r.free=!0,e.seated=!1,r.depth=r.hollow,r.r=Math.max(r.r0*.8,Math.min(r.r0,r.mouth*1.25));let t=b(r,y),n=r.kind===`pop`?26:2;e.prev.set(e.x);for(let a=0;a<e.n;a++){let o=3*a;e.prev[o]-=(t.n[0]*n+Math.cos(r.lean)*n*.35)*i,e.prev[o+1]-=t.n[1]*n*i,e.prev[o+2]-=(t.n[2]*n+Math.sin(r.lean)*n*.35)*i}for(let t=1;t<3;t++)for(let n=0,i=n2[t];n+i<e.n;n++){let a=Math.hypot(e.x[3*(n+i)]-e.x[3*n],e.x[3*(n+i)+1]-e.x[3*n+1],e.x[3*(n+i)+2]-e.x[3*n+2]);e.bend[t-1][n]=a+(r.step*i-a)*.5}e.stamp++,r.stamp++}else{C(r),n.down&&n.type!==`needle`&&n.type!==`scalpel`&&(function(e,r,i){let a=e.body;n.type===`gauze`||r<.002||a.n<3||t.solidAt(i[0],i[2])>Math.max(a.x[1]+a.radius[0]*.5,i[1])+.12||(e.wear+=r*(n.type===`loop`?1:.6)*(.4+n.force),e.wear>1+3*e.strength&&D(e,.6))}(r,s,h),function(r,i,a,o){let s=r.body,c=s.x,l=Math.hypot(a,o),u=E(r);if(n.type===`gauze`){(function(e,n){let r=e.body;if(e.out<.1||n<1)return;let i=3*Math.min(n,r.n)-3;t.solidAt(r.x[0],r.x[2])>r.x[1]+r.radius[0]&&t.solidAt(r.x[i],r.x[i+2])>r.x[i+1]+r.radius[n-1]||(e.push.fill(0),T(r,Math.min(r.n-1,n+1),0))})(r,u);return}let d=Math.exp(-i*2.5);for(let e=0;e<r.push.length;e++)r.push[e]=r2(r.push[e]*d,-.3,.3);let f=0,p=-1;for(let d=0;d<u;d++){let u=3*d,m=3*(s.from+d),h=s.radius[d]*(1-.72*s.flat[d]),g=c[u],_=c[u+1],v=c[u+2];n.type===`loop`&&t.collide(c,u);let y=t.solidAt(c[u],c[u+2]);c[u+1]+h>y&&(s.flat[d]<.75?(s.flat[d]+=i*1.6,s.stamp++):l>2&&d+1>=w(r)&&d+1<=s.n-w(r)&&(p=d+1),n.type===`fingers`&&(c[u]+=a*i*.7,c[u+2]+=o*i*.7));let b=e.height(c[u],c[u+2])+h*.6;c[u+1]<b&&_>=b&&(c[u+1]=b),r.push[m]+=c[u]-g,r.push[m+1]+=c[u+1]-_,r.push[m+2]+=c[u+2]-v;let x=Math.hypot(r.push[m],r.push[m+2]);f=Math.max(f,x/(Math.max(0,-S(r,s.from+d))+r.r0*1.5))}p>0?T(s,p):u>=w(r)&&f>.65+.8*r.strength&&(T(s,Math.min(s.n-1,u),.6),r.push.fill(0))}(r,i,a,o));for(let t=0;t<c.n;t++){if(S(r,c.from+t)>-.08)continue;let n=3*t;c.x[n+1]=Math.max(c.x[n+1],e.height(c.x[n],c.x[n+2])+.4*c.radius[t])}O(c)&&(c.stamp++,r.stamp++)}}function A(e,t){e.tear=t,e.lip=.5*i2(0,.8,t),e.stamp++,e.body.stamp++}let j=null,M=0;function N(e,t){let n=null,r=0,i=.1;for(let a of p)if(!(a.seated||a.gone))for(let o=0;o<a.n;o++){let s=Math.hypot(a.x[3*o]-e,a.x[3*o+2]-t)-a.radius[o];s<i&&(i=s,n=a,r=o)}return n&&{piece:n,at:r}}function P(e,t){return f.find(n=>!n.free&&!n.hidden&&Math.hypot(n.u-e,n.v-t)<n.r+.1)}function F(e,t,n,r,i,a,o){let s=e.pore,c=e.x[0],l=e.x[2],u=r2(((c-t)*r+(l-n)*i)/a,0,1);if(Math.hypot(t+r*u-c,n+i*u-l)>.8*e.radius[0])return!1;let d=Math.min(e.x[1]+.3*e.radius[0]-o,.6*(e.n-1)*s.step);if(d<.06)return!1;let f=Math.sqrt(a);return e.slit||(e.slit={x:r/f,z:i/f,deep:0},s.hidden&&(s.nick=!0),s.loose=!0,s.hold*=.6),d>e.slit.deep+.01&&(e.slit.deep=d,e.stamp++,s.stamp++),!0}let I=n.x,L=n.z,R=new Float64Array(42);function z(r,i,a,o){let s=r.pore,c=r.x,l=r.prev,u=r.n*3,d=0,f=!1,p=-1,m=!1,h=!1,g=n.down&&(n.type===`loop`||n.type===`fingers`);for(let e=0;e<u;e+=3){let t=(c[e]-l[e])*.97,n=(c[e+1]-l[e+1])*.97,r=(c[e+2]-l[e+2])*.97;l[e]=c[e],l[e+1]=c[e+1],l[e+2]=c[e+2],c[e]+=t,c[e+1]+=n-Ty*i*i,c[e+2]+=r}let _=j?.piece===r?Math.min(j.at,r.n-1):-1;R.set(l.subarray(0,u));for(let t=0;t<9;t++){_>=0&&(c[3*_]=n.x,c[3*_+2]=n.z,c[3*_+1]=Math.max(e.height(n.x,n.z),n.y)+r.radius[_]+.06);for(let e=0;e<3;e++)for(let t=0,n=n2[e];t+n<r.n;t++){let i=3*t,a=i+3*n,o=1+.3*(r.flat[t]+r.flat[t+n])/2,l=(e===0?s.step:r.bend[e-1][t])*o,u=c[a]-c[i],d=c[a+1]-c[i+1],f=c[a+2]-c[i+2],p=Math.hypot(u,d,f)||1e-6,m=e===0?.5:(e===1?.4:.22)*(1-.8*r.flat[t])*(.25+.75*Math.min(1,r.radius[t+n]/s.r0)),h=(p-l)/p*m;c[i]+=u*h,c[i+1]+=d*h,c[i+2]+=f*h,c[a]-=u*h,c[a+1]-=d*h,c[a+2]-=f*h}}let v=_<0&&(r.n-1)*s.step<1.1*r.radius[0];for(let u=0;u<r.n;u++){let d=3*u,_=(v?.03:r.radius[u])*(1-.72*r.flat[u]),y=e.height(c[d],c[d+2]);if(g){let e=t.solidAt(c[d],c[d+2]);if(e<c[d+1]+_){let t=Math.max(0,e-y),l=2*_;t<l&&r.flat[u]<.85&&(r.flat[u]=Math.min(.85,r.flat[u]+i*4*(1-t/l))),r.flat[u]>.8&&n.type===`fingers`&&Math.hypot(a,o)>5&&u>=w(s)&&u<=r.n-w(s)&&(p=u),c[d+1]=Math.max(y+_,e-_),c[d]+=a*i*.6,c[d+2]+=o*i*.6,f=!0}}if(n.type===`loop`&&Math.abs(c[d]-n.x)<2&&Math.abs(c[d+2]-n.z)<2&&t.collide(c,d)&&(f=!0),c[d+1]<y+_){h=!0,y+_-c[d+1]>.002&&(m=!0),c[d+1]=y+_;let e=f?.25:.55;l[d]+=(c[d]-l[d])*e,l[d+2]+=(c[d+2]-l[d+2])*e,l[d+1]=c[d+1]}}if(v&&h){let t=0,n=0;for(let e=0;e<u;e+=3)t+=c[e]/r.n,n+=c[e+2]/r.n;let i=e.height(t,n)+.03;for(let e=0;e<r.n;e++){let a=3*e,o=c[a]-l[a],u=c[a+2]-l[a+2];c[a]=t,c[a+2]=n,c[a+1]=i+(r.n-1-e)*s.step,l[a]=t-o,l[a+2]=n-u,l[a+1]=c[a+1]}}if(_<0)for(let e=0;e<u;e+=3){let t=c[e]-R[e],n=c[e+2]-R[e+2],r=Math.hypot(t,n),a=3.5*i;if(r<=a)continue;let o=a/r;c[e]=R[e]+t*o,c[e+2]=R[e+2]+n*o,l[e]=c[e]-t*o,l[e+2]=c[e+2]-n*o}if(_<0){let e=h?.75:f?.55:0;for(let t=0;t<u;t+=3){l[t]+=(c[t]-l[t])*e,l[t+2]+=(c[t+2]-l[t+2])*e,h&&Math.hypot(c[t]-l[t],c[t+2]-l[t+2])<.004&&(l[t]=c[t],l[t+2]=c[t+2]);for(let e of[t,t+2])Math.abs(c[e])>6.7&&(c[e]=l[e]=Math.sign(c[e])*6.7)}}for(let t=0;t<r.n;t++){if(t===_)continue;let n=3*t,i=(v?.03:r.radius[t])*(1-.72*r.flat[t]),a=e.height(c[n],c[n+2])+i;c[n+1]<a-1e-4&&(c[n+1]=l[n+1]=a,m=h=!0)}for(let e=0;e<u;e++)d=Math.max(d,Math.abs(c[e]-l[e]));d<=.0015&&!f&&!m&&_<0&&l.set(c),(O(r)||d>.0015||f||_>=0)&&r.stamp++,r.age+=i,p>0&&r.age>.25&&T(r,p,.5)&&(r.age=0)}function B(e){if(n.type!==`gauze`||!n.down)return;let i=!1;for(let n=0;n<e.n&&!i;n++){let r=3*n;i=t.solidAt(e.x[r],e.x[r+2])<=e.x[r+1]+e.radius[n]+.03}if(i){e.gone=!0,e.stamp++;for(let t=0;t<e.n;t+=2){let i=3*t,a=!e.pore.pale&&(e.from+t<3||e.pore.old);r.deposit(e.x[i]-n.x,e.x[i+2]-n.z,.006+.3*e.radius[t]**2,0,a?1:.45)}}}let V=!1;for(let e of f)C(e);return{list:f,pieces:p,step:function(t){let r=r2((n.x-I)/t,-24,24),i=r2((n.z-L)/t,-24,24),a=Math.min(.4,Math.hypot(n.x-I,n.z-L));I=n.x,L=n.z,n.down&&!V&&M++,V=n.down,function(){if(n.type!==`needle`||!n.down){j=null;return}if(!j){n.y<=e.height(n.x,n.z)+.25&&(j=function(){let t=N(n.x,n.z);if(t)return t.piece.holes++,t.piece.stamp++,t;let r=e.material(n.x,n.z,v),i=P(r[0],r[2]);return i?(i.loose||(i.loose=!0,i.hold*=.55),i.body.holes++,i.body.stamp++,i.stamp++,++i.pricks>1+Math.round(2*i.strength)?(i.pricks=0,D(i,2),{}):{pore:i,x:n.x,z:n.z}):{}}());return}let t=j.pore;if(t&&!t.free&&Math.hypot(n.x-j.x,n.z-j.z)>.2+.45*t.strength){let e=D(t,0);j=e?{piece:e,at:e.n>>1}:{}}}();for(let e of f){if(!e.free){k(e,t,r,i,a);continue}let n=e.r0*Ey;(Math.abs(e.r-n)>.002||e.lip>.51)&&(e.r+=(n-e.r)*Math.min(1,t*.5),e.lip+=(e2-e.lip)*Math.min(1,t*.8),e.stamp++)}for(let e=0;e<p.length;e++){let n=p[e];n.seated||n.gone||(z(n,t,r,i),B(n))}for(let e=p.length-1;e>=0;e--)p[e].gone&&p[e]!==p[e].pore.body&&p.splice(e,1)},slice:function(e,t,n,r,i){let a=n-e,o=r-t,s=a*a+o*o;if(s<1e-8)return 0;let c=0;for(let n=p.length-1;n>=0;n--){let r=p[n];if(r.gone||r.n<2)continue;if(r.seated){F(r,e,t,a,o,s,i)&&c++;continue}if(r.stroke===M)continue;let l=[];for(let n=0;n<r.n;n++){let c=3*n,u=r2(((r.x[c]-e)*a+(r.x[c+2]-t)*o)/s,0,1);Math.hypot(e+a*u-r.x[c],t+o*u-r.x[c+2])>r.radius[n]+.03||r.x[c+1]>i&&l.push(n)}l.length&&(r.stroke=M,T(r,r2(l[l.length>>1],1,r.n-1),.25)&&c++)}return c},surface:b,reveal(e,t=!1){e.hidden=!1,e.torn=t,e.goal=e.socket=e.r0*(t?1.75:1.35),e.depth=.45,e.fill=.07,e.prime=t2,t&&(e.broke=!0,e.hold=.1),A(e,t?.05:.25)},nicked(e){e.hidden=!1,e.nicked=!0,e.depth=.45,e.stamp++,e.body.stamp++},pressed(t){return e.sample(t.u,t.v,h),x(t,h[0],h[2])>t.hold},covers(e,t){return j?!!(j.piece||j.pore):!!(P(e,t)||N(n.x,n.z))},get skewered(){return!!(j&&(j.pore||j.piece?.seated))},get extracted(){return f.filter(e=>e.free).length}}}var s2=.007,c2=.035,l2=320,u2=(e,t,n)=>Math.max(t,Math.min(n,e));function d2(e,t){let n=1,r=0,i=0;for(let a=0;a<e.n;a++){let o=3*Math.max(0,a-1),s=3*Math.min(e.n-1,a+1),c=e.x[s]-e.x[o],l=e.x[s+1]-e.x[o+1],u=e.x[s+2]-e.x[o+2],d=Math.hypot(c,l,u);d<1e-5&&(c=0,l=-1,u=0,d=1),c/=d,l/=d,u/=d;let f=n*c+r*l+i*u,p=n-c*f,m=r-l*f,h=i-u*f,g=Math.hypot(p,m,h);g<.001&&(p=-c*u,m=-l*u,h=1-u*u,g=Math.hypot(p,m,h)||1),n=p/g,r=m/g,i=h/g;let _=9*a;t[_]=c,t[_+1]=l,t[_+2]=u,t[_+3]=n,t[_+4]=r,t[_+5]=i,t[_+6]=r*u-i*l,t[_+7]=i*c-n*u,t[_+8]=n*l-r*c}return t}var f2=4/48,p2=f2*f2*.22,m2=2,h2=12e5,g2=(e,t,n)=>Math.max(t,Math.min(n,e));function _2(e,t,n,r){let i=Math.atan2(n,t),a=e.sac.rx*(.82+.3*$(Math.cos(i)*2.3+7,Math.sin(i)*2.3+2)),o=Math.hypot(t,n)/a,s=e.sac.y+e.sac.ry,c=1+.45*($(t*3.4+1,n*3.4+5)-.5)+.2*($(t*9,n*9)-.5);return{rim:a,q:o,ceil:s,floor:s-(o<1?2*e.sac.ry*r*Math.sqrt(1-o*o)*c:0)}}var v2=30,y2=(e,t,n)=>Math.max(t,Math.min(n,e)),b2=(e,t,n)=>{let r=y2((n-e)/(t-e),0,1);return r*r*(3-2*r)},x2=.18,S2={loop:`Unna loop`,fingers:`Fingers`,needle:`Needle`,scalpel:`Scalpel`,gauze:`Gauze`},C2=(e,t)=>Math.max(-t,Math.min(t,e));function w2(e=`pustule`,t={}){let n=function(e,t){let n=g1[e];if(!n)throw RangeError(`Unknown specimen `+e);let r=t.seed??0,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,a=Math.max(.8,Math.min(1.14,t.scale??(r?.82+.32*i():1))),o=ny(t.maturity??(r?.16+.84*i():n.maturity)),s=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t*a]));return{...n,name:e,scale:a,maturity:o,sac:s(n.sac),dome:s(n.dome),channel:n.channel*a,orifice:n.orifice*a,volume:n.volume*a**3}}(e,t),r=function(e){let t=e.layers,n=t.length,r=m1*n*m1,i=new Float64Array(m1);for(let e=0;e<m1;e++)i[e]=_1(e/26*2-1);let a=(e,t,r)=>(r*n+t)*m1+e,o=new Float64Array(r*3),s=new Float64Array(r*3),c=new Float64Array(r*3),l=new Float32Array(r),u=new Float32Array(r),d=new Float32Array(r),f=new Float32Array(r),p=new Float32Array(r),m=new Float32Array(r),h=new Float32Array(r),g=new Float32Array(729),_=new Float64Array(729),v=t.map((e,n)=>n?(e-t[n-1])*.24:0),y=t.map(e=>t[0]+.24*(e-t[0])),{sac:b}=e,x=1,S=(e,t,n,r=1)=>(e*e+n*n)/(b.rx*b.rx)+(t-b.y)**2/(b.ry*b.ry)<r*r;for(let r=0;r<m1;r++)for(let o=0;o<m1;o++){let s=i[o]*i[o]+i[r]*i[r],p=s/e.dome.r**2;for(let m=0;m<n;m++){let n=a(o,m,r),g=n*3,_=Math.max(0,1+t[m]/Math.max(1.6,-b.y));u[n]=e.dome.h*Math.exp(-p*p)*_,f[n]=.28*Math.exp(-2.2*p)*_**2,d[n]=.42*Math.exp(-.5*p)*Math.max(0,1+t[m]/3),h[n]=.62*Math.exp(-((s/5.3)**1.6))*Math.max(0,1+t[m]/3),c[g]=i[o],c[g+1]=t[m]+u[n],c[g+2]=i[r],l[n]=m===0||o===0||o===26||r===0||r===26?0:1}}o.set(c),s.set(c);let C=[],w=[],T=[],E=[],D=(e,t,n)=>{(l[e]||l[t])&&(C.push(e*3),w.push(t*3),E.push(n),T.push(Math.hypot(c[e*3]-c[t*3],c[e*3+1]-c[t*3+1],c[e*3+2]-c[t*3+2])))},O=[],k=[],A=[],j=[],M=[],N=0;for(let r=0;r<m1;r++)for(let o=0;o<n;o++)for(let s=0;s<m1;s++){let l=t[o]>-e.epi-.01,u=t[o]>-e.dermis,d=l?.55:u?.36:.13,f=l?.3:u?.2:.07,p=S(i[s],t[o],i[r])?.35:1,m=a(s,o,r);s<26&&D(m,m+1,d*p),o<n-1&&D(m,m+m1,d*p),r<26&&D(m,m+m1*n,d*p);let h=Math.hypot(i[s],i[r]);if(o<n-1&&o>0&&s>0&&r>0&&s<26&&r<26){let e=(t[o]+t[o+1])/2,n=(h-b.rx)/(.52+.4*b.ry),a=(e-b.y*.55)/(.47+b.ry),d=Math.exp(-n*n-a*a);if(d>.08){let e=d*(i[s+1]-i[s-1])*(i[r+1]-i[r-1])*(t[o+1]-t[o]),n=c[(m+m1)*3+1]-c[m*3+1];j.push({n:m,weight:e,inv:1/n,modulus:l?220:u?155:35}),N+=e}}if(o===n-1&&h<e.dome.r*.85)for(let e of[1,m1*n]){let t=m*3,n=(m+e)*3;M.push({a:t,b:n,inv:1/Math.hypot(c[n]-c[t],c[n+1]-c[t+1],c[n+2]-c[t+2])})}if(s<26&&o<n-1&&r<26){let n=[];for(let e=0;e<8;e++)n.push(a(s+(e&1),o+(e>>1&1),r+(e>>2))*3);for(let e=0;e<4;e++)D(n[e]/3,n[7-e]/3,f*p);let c=(i[s]+i[s+1])/2,l=(t[o]+t[o+1])/2;S(c,l,(i[r]+i[r+1])/2,1.12)&&k.push(A.length),O.push(...n),A.push(l>-e.dermis?.55:.3)}}let P=Int32Array.from(C),F=Int32Array.from(w),I=Float32Array.from(T),L=Float32Array.from(E),R=Int32Array.from(O),z=Int32Array.from(k),B=Float32Array.from(A),V=Float64Array.from(P,e=>l[e/3]),H=Float64Array.from(F,e=>l[e/3]),U=V.map((e,t)=>1/(e+H[t])),ee=Float64Array.from(I,e=>1/e),te=B.length,W=new Float32Array(te),ne=new Float32Array(te),G=new Float64Array(12);function re(e,t){let n=e*8,r=R[n],i=R[n+1],a=R[n+2],s=R[n+3],c=R[n+4],u=R[n+5],d=R[n+6],f=R[n+7],p=o[f]-o[r],m=o[d]-o[i],h=o[u]-o[a],g=o[c]-o[s],_=o[f+1]-o[r+1],v=o[d+1]-o[i+1],y=o[u+1]-o[a+1],b=o[c+1]-o[s+1],x=o[f+2]-o[r+2],S=o[d+2]-o[i+2],C=o[u+2]-o[a+2],w=o[c+2]-o[s+2],T=(p-m+h-g)*.25,E=(_-v+y-b)*.25,D=(x-S+C-w)*.25,O=(p+m-h-g)*.25,k=(_+v-y-b)*.25,A=(x+S-C-w)*.25,j=(p+m+h+g)*.25,M=(_+v+y+b)*.25,N=(x+S+C+w)*.25,P=k*N-A*M,F=A*j-O*N,I=O*M-k*j,L=T*P+E*F+D*I;if(!t||Math.abs(L-ne[e])<2e-4*W[e])return L;let z=M*D-N*E,V=N*T-j*D,H=j*E-M*T,U=E*A-D*k,ee=D*O-T*A,te=T*k-E*O,re=0;for(let e=0;e<4;e++){let t=R[n+e],r=R[n+7-e],i=e&1?-1:1,a=e&2?-1:1,o=i*P+a*z+U,s=i*F+a*V+ee,c=i*I+a*H+te;G[e*3]=o,G[e*3+1]=s,G[e*3+2]=c,re+=(l[t/3]+l[r/3])*(o*o+s*s+c*c)}if(re<1e-9)return L;let ie=4*B[e]*(L-ne[e])/re;for(let e=0;e<4;e++){let t=R[n+e],r=R[n+7-e],i=ie*l[t/3],a=ie*l[r/3],s=G[e*3],c=G[e*3+1],u=G[e*3+2];o[t]+=i*s,o[t+1]+=i*c,o[t+2]+=i*u,o[r]-=a*s,o[r+1]-=a*c,o[r+2]-=a*u}return L}for(let e=0;e<te;e++)ne[e]=W[e]=re(e,!1);let ie=0;for(let e of z)ie+=W[e],B[e]=.12;function ae(e,t){let n=c[t]-c[e],r=c[t+2]-c[e+2],i=o[t]-o[e]-n,a=o[t+2]-o[e+2]-r,s=i*i+a*a,u=(n*n+r*r)*.14;if(s<=u)return;let d=l[e/3],f=l[t/3],p=(1-Math.sqrt(u/s))/(d+f);o[e]+=i*p*d,o[e+2]+=a*p*d,o[t]-=i*p*f,o[t+2]-=a*p*f}let oe={spec:e,N:m1,NY:n,X:i,Y:t,pos:o,rest:c,w:l,id:a,count:r,marks:g,strain:0,volumeRatio:1,stress:0,stretch:0,edema:0,inflation:0,inflammation:0,swelling:0,slack:0,setFill(e){x=.08+.92*e},step(e,t,i=1/180){let b=.3+.7*e,S=1-Math.exp(-i/1.7),C=Math.exp(-i*36),w=26*i;for(let e=0,t=0;t<r;t++,e+=3){if(!l[t])continue;let n=u[t]*(x-1)+oe.edema*d[t]+oe.inflation*f[t]+oe.swelling*h[t]*(1-.72*oe.slack);p[t]+=S*((o[e+1]-c[e+1]-n)*.35-p[t]);let r=m[t]=n+p[t];for(let t=0;t<3;t++){let n=Math.max(-w,Math.min(w,(o[e+t]-s[e+t])*C));s[e+t]=o[e+t],o[e+t]+=n+(c[e+t]-o[e+t])*.012}o[e+1]-=r*.988}for(let e=0,t=P.length;e<t;e++){let t=P[e],n=F[e],r=o[n]-o[t],i=o[n+1]-o[t+1],a=o[n+2]-o[t+2],s=Math.sqrt(r*r+i*i+a*a)||1e-6,c=s-I[e],l=c*ee[e],u=L[e]*(1+4*l*l);u>.92&&(u=.92);let d=u*c*U[e]/s,f=d*V[e],p=d*H[e];o[t]+=r*f,o[t+1]+=i*f,o[t+2]+=a*f,o[n]-=r*p,o[n+1]-=i*p,o[n+2]-=a*p}for(let e=0;e<r;e++)o[e*3+1]+=m[e];for(let e of z)ne[e]=W[e]*b;for(let e=0;e<te;e++)re(e,!0);for(let e=1;e<26;e++)for(let t=1;t<26;t++){let r=a(t,n-1,e)*3;ae(r,r+3),ae(r,r+81*n),t===1&&ae(r,r-3),e===1&&ae(r,r-81*n),_[e*m1+t]=o[r+1]}for(let e=25;e>0;e--)for(let t=25;t>0;t--){let r=a(t,n-1,e)*3;ae(r,r-3),ae(r,r-81*n)}t&&t(o,l);let T=Math.exp(-i/22),E=0;for(let e=1;e<26;e++)for(let t=1;t<26;t++){let r=e*m1+t,s=a(t,n-1,e),c=Math.max(0,_[r]-o[s*3+1]);for(let e=n-1,t=s*3+1;e>1;e--,t-=81){let n=o[t]-v[e];o[t-81]=Math.max(y[e-1],Math.min(n,o[t-81]))}let l=Math.min(1,c*18);g[r]=Math.min(1,g[r]*T+i*l*.72),E+=l*d[s]}oe.edema+=i*(Math.min(1,E/7)*.085+oe.inflammation*.55)*(1-oe.edema),oe.edema*=Math.exp(-i/17),function(e){let t=0,n=0,r=0;for(let e of z)t+=re(e,!1);for(let e=0;e<j.length;e++){let{n:t,weight:r,inv:i,modulus:a}=j[e],s=o[(t+m1)*3+1]-o[t*3+1]-(m[t+m1]-m[t]),c=Math.min(.85,Math.max(0,1-s*i));n+=r*a*c*(1+4*c*c)}for(let e=0;e<M.length;e++){let{a:t,b:n,inv:i}=M[e],a=o[n]-o[t],s=o[n+1]-o[t+1],c=o[n+2]-o[t+2],l=Math.max(0,Math.sqrt(a*a+s*s+c*c)*i-1);r+=l*l}oe.volumeRatio=t/ie,oe.strain=e-oe.volumeRatio,oe.stress=n/N,oe.stretch=Math.sqrt(r/M.length)}(b)},weights(e,n,r){let o=(e,t)=>{let n=0;for(;n<e.length-2&&t>e[n+1];)n++;return[n,Math.min(1,Math.max(0,(t-e[n])/(e[n+1]-e[n])))]},[s,c]=o(i,e),[l,u]=o(t,n),[d,f]=o(i,r),p=[],m=[];for(let e=0;e<8;e++)p.push(a(s+(e&1),l+(e>>1&1),d+(e>>2))*3),m.push((e&1?c:1-c)*(e&2?u:1-u)*(e&4?f:1-f));return{n:p,f:m}},map(e,r,s,c){let l=0,u=0,d=0;for(;l<25&&e>i[l+1];)l++;for(;u<n-2&&r>t[u+1];)u++;for(;d<25&&s>i[d+1];)d++;let f=Math.min(1,Math.max(0,(e-i[l])/(i[l+1]-i[l]))),p=Math.min(1,Math.max(0,(r-t[u])/(t[u+1]-t[u]))),m=Math.min(1,Math.max(0,(s-i[d])/(i[d+1]-i[d]))),h=a(l,u,d)*3,g=h+81,_=h+m1*n*3,v=g+m1*n*3;for(let e=0;e<3;e++){let t=(o[h+e]*(1-f)+o[h+e+3]*f)*(1-p)+(o[g+e]*(1-f)+o[g+e+3]*f)*p,n=(o[_+e]*(1-f)+o[_+e+3]*f)*(1-p)+(o[v+e]*(1-f)+o[v+e+3]*f)*p;c[e]=t*(1-m)+n*m}return c},insideSac:S};return oe}(n),i=v1(r),a=function(e){let t=e?.thick??pv,n=e?.thin??mv,r=0,i=0,a=0,o=0,s=0,c=!0,l,u,d,f,p=[];function m(e){if(e.length!==_v&&e.length!==_v*3)throw Error(`Wrong particle array size`);return p.push(e),e}let h=()=>m(new Uint8Array(_v)),g=()=>m(new Float32Array(_v)),_=()=>m(new Float32Array(_v*3)),v=_(),y=_(),b=_(),x=h(),S=h(),C=h(),w=m(new Float64Array(_v)),T=g(),E=g(),D=g(),O=g(),k=h(),A=g(),j=g(),M=g(),N=g(),P=_(),F=h(),I=h(),L=_(),R=g(),z=[],B=[],V=[],H=new Set,U=h(),ee=g(),te=new Float32Array(_v*3),W=new Float32Array(_v*3),ne=new Float32Array(_v),G=new Float32Array(_v),re=new Float32Array(_v),ie=[],ae=new Float32Array(_v),oe=new Float32Array(_v),se=new Float64Array(2704),ce=new Uint8Array(_v),le=e=>Math.max(1,Math.min(50,Math.floor((e+7)/.3)+2)),ue=(e,t)=>le(e)*52+le(t),de=new Int32Array(_v),fe=new Int32Array(_v*80),pe=new Int32Array(_v*80),me=new Uint16Array(_v*80),he=new Int32Array(32**3),ge=new Int32Array(_v),_e=new Uint16Array(_v*40),ve=new Uint16Array(_e.length),ye=new Float32Array(_e.length),be=[0,0,0],xe=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=Math.hypot(e,t,n)*vv;r>0&&r<bv&&(xe+=ey(1-r/bv))}function Se(n,a,s,l,u=0,d=0,f=0){if(i>=_v)return-1;let m=i++,h=m*3;for(let e of p)e.length===_v?e[m]=0:e[h]=e[h+1]=e[h+2]=0;return v[h]=n,v[h+1]=a,v[h+2]=s,y[h]=u,y[h+1]=d,y[h+2]=f,w[m]=gv,x[m]=l,ee[m]=.8+.5*(r++*.6180339887%1),b.set(l===0&&e?t:hv[l],h),A[m]=+(l===2),N[m]=l===0?.35:0,l===0&&(j[m]=Math.sin(m*2.41+s*5.2)*Math.cos(m*.73+a*4.1),we(m)),c=!1,o++,m}let Ce=(e,r)=>{for(let i=0;i<3;i++)r[i]=t[i]+(n[i]-t[i])*e;return r};function we(e){let r=e*3,i=A[e],a=j[e]*(1-i),o=D[e],s=O[e],c=N[e],l=t[0]+(n[0]-t[0])*c,u=t[1]+(n[1]-t[1])*c,d=t[2]+(n[2]-t[2])*c;b[r]=(l+.06*a)*Math.exp(-1.536*i-.75*o-.8*s*i),b[r+1]=(u+.05*a)*Math.exp(-5.48*i-.9*o*i),b[r+2]=(d+.08*a)*Math.exp(-5.04*i)+i*(.004*o+.003*s)}function Te(e){C[e]=I[e]=F[e]=0,c=!1}let K=(e,t,n,r)=>r.height(e-.3,t)>n-.14&&r.height(e+.3,t)>n-.14&&r.height(e,t-.3)>n-.14&&r.height(e,t+.3)>n-.14;function Ee(e,t){return e*=3,t*=3,Math.sqrt(ey(v[t]-v[e])+ey(v[t+1]-v[e+1])+ey(v[t+2]-v[e+2]))}function et(e,t){let n=e*3;t.grid?.material?(t.grid.material(v[n],v[n+2],be),P[n]=be[0],P[n+1]=v[n+1]-be[1],P[n+2]=be[2]):(P[n]=v[n],P[n+1]=v[n+1]-t.height(v[n],v[n+2]),P[n+2]=v[n+2]),F[e]=1}function tt(e,t){let n=e*3;t.grid?.sample?(t.grid.sample(P[n],P[n+2],be),v[n]=be[0],v[n+1]=be[1]+P[n+1],v[n+2]=be[2]):v[n+1]=t.height(P[n],P[n+2])+P[n+1]}let q=e=>e?.type===`fingers`&&e.yaw||0;function nt(e,t){let n=e*3,[r,a]=x0(q(t),v[n]-t.x,v[n+2]-t.z),o=t.type===`fingers`?Math.sign(r)*.5:0,s=w[e];for(let t=0;t<i;t++)if(I[t]&&R[t]===o){if(Ee(e,t)<.13)return;s+=w[t]}s>Ev||(R[e]=o,L[n]=r-o*(t.gap||0),L[n+1]=v[n+1]-t.y,L[n+2]=a,F[e]=0,I[e]=1,C[e]=2)}let rt=[0,0,0];function J(e,t,n){let r=t.type===`loop`,i=q(t),[a,o]=x0(i,v[e]-t.x,v[e+2]-t.z),s=Math.sign(a)||1,c=r?0:s*(t.gap*.5+b0*.8),l=t.y+(r?0:b0),u=r?1:.8,d=a-c,f=o*u,p=Math.sqrt(d*d+f*f),m=r?y0.R:0,h=p?d/p:s,g=p?f/(p*u):0,_=(r?y0.r:b0)+yv+1e-5,y=p<m?-1:1,b=Math.atan2(v[e+1]-l,Math.abs(p-m)),x=r?.23:.095,S=e=>{let r=m+y*_*Math.cos(e),a=l+_*Math.sin(e),[o,s]=S0(i,c+h*r,g*r),u=t.x+o,d=t.z+s;return a<n.height(u,d)+yv?!1:(rt[0]=u,rt[1]=a,rt[2]=d,!0)};for(let t=b,n=b;t<Math.PI/2+x;n=t,t+=x)if(S(t)){for(let e=0,r=n,i=t;e<5&&i>r;e++){let e=(r+i)/2;S(e)?i=e:r=e}return v[e]=rt[0],v[e+1]=rt[1],v[e+2]=rt[2],!0}return!1}let it=new Uint8Array(_v);return{x:v,v:y,col:b,kind:x,held:S,contact:C,volume:w,depth:T,anchor:P,attached:I,age:E,clot:D,dried:O,body:M,threads:B,add:Se,addDrop:function(e,t,n,r=1.5,a=0){let o=Math.min(_v-i,Math.ceil(r/gv));if(o<=0)return 0;let c=[],l=Math.ceil(Math.cbrt(o)),u=a===2?.7:.42,d=u*Math.cbrt(3*r/(Math.PI*(2+u)*ey(1-u)));for(let e=0;e<=l;e++)for(let t=-l;t<=l;t++)for(let n=-l;n<=l;n++)c.push([t*vv,yv+e*vv,n*vv,ey(t*vv)+ey(d+yv+e*vv)+ey(n*vv)]);c.sort((e,t)=>e[3]-t[3]);for(let r=0;r<o;r++){let i=c[r];Se(e+i[0],t+i[1],n+i[2],a)}return s+=o*gv,o*gv},remove:function(e){let t=new Int32Array(i).fill(-1),n=0;for(let r=0;r<i;r++)if(!e(v[r*3],v[r*3+1],v[r*3+2],r)){if(n!==r)for(let e of p)e.length===_v?e[n]=e[r]:e.copyWithin(n*3,r*3,r*3+3);t[r]=n++}if(i===n)return 0;H.clear(),U.fill(0);for(let e of[z,B,V]){let n=0;for(let r of e)r.a=t[r.a],r.b=t[r.b],r.a>=0&&r.b>=0&&(e[n++]=r);e.length=n}for(let e of V)H.add(Math.min(e.a,e.b)*_v+Math.max(e.a,e.b)),U[e.a]++,U[e.b]++;let r=i-n;return i=n,c=!1,o++,r},bind:function(e){for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n],a=Ee(r,i);a<.42&&z.push({a:r,b:i,length:a})}},grow:function(e,t){E[e]*=w[e]/(w[e]+t),w[e]+=t,c=!1,o++},drain:function(e,t){w[e]-=t,o++},wake:Te,track:m,step:function(e,t){if(!i||e<=0)return;let n=t.tool,r=t.gravity||xv,s=n?.type!==l;l=n?.type;let p=!c||s||r[0]!==u||r[1]!==d||r[2]!==f;u=r[0],d=r[1],f=r[2];let m=!1,h=0;for(let r=0;r<i;r++){if(S[r]===3)continue;if(E[r]+=e,x[r]===2&&D[r]===1&&O[r]<1){let e=Math.min(1,Math.max(0,(E[r]*ee[r]-30)/60)),t=Math.floor(e*32)!==Math.floor(O[r]*32);O[r]=e,t&&(we(r),m=!0)}if(x[r]===2&&D[r]<1){let e=Math.min(1,Math.max(0,(E[r]*ee[r]-4)/16)),t=e*e*(3-2*e),n=Math.floor(t*32)!==Math.floor(D[r]*32);D[r]=t,n&&(we(r),m=!0)}if(S[r]){p=m=!0;continue}let i=r*3,a=v[i],o=v[i+1],c=v[i+2];if(I[r]&&s&&Te(r),I[r]){let[t,s]=S0(q(n),L[i]+R[r]*(n.gap||0),L[i+2]);if(v[i]=n.x+t,v[i+1]=n.y+L[i+1],v[i+2]=n.z+s,ey(v[i]-a)+ey(v[i+1]-o)+ey(v[i+2]-c)>ey(e*(x[r]===0?105:58))){v[i]=a,v[i+1]=o,v[i+2]=c,Te(r),p=!0;continue}h++}else F[r]?(tt(r,t),Math.abs(v[i+1]-o)>.0025&&(p=!0)):p=!0;let l=v[i]!==a||v[i+1]!==o||v[i+2]!==c;m||=l,I[r]&&l&&(p=!0),!p&&!I[r]&&(t.collide?.(v,i,r)||t.body?.(v,i))&&(v[i]=a,v[i+1]=o,v[i+2]=c,p=!0)}if(!p&&!B.length)m&&o++;else{c=!0,te.set(v.subarray(0,i*3));for(let e=0;e<i;e++)S[e]!==3&&(ne[e]=t.height(v[e*3],v[e*3+2])+yv,k[e]=t.dip&&t.dip()<-.08?1:0);(function(){he.fill(-1),G.fill(0,0,i),a=0;for(let e=0;e<i;e++){if(S[e]===1||S[e]===3)continue;let t=3*e,n=Math.floor(v[t]/bv),r=Math.floor(v[t+1]/bv),i=Math.floor(v[t+2]/bv);for(let o=n-1;o<=n+1;o++)for(let n=r-1;n<=r+1;n++){let r=(o&31)<<10|(n&31)<<5;for(let n=i-1;n<=i+1;n++)for(let i=he[r|n&31];i>=0;i=ge[i]){let n=3*i,r=ey(v[t]-v[n])+ey(v[t+1]-v[n+1])+ey(v[t+2]-v[n+2]);if(r>=bv*bv||a>=_e.length)continue;let o=Math.sqrt(r),s=ey(1-o/bv);G[e]+=s,G[i]+=s,_e[a]=e,ve[a]=i,ye[a++]=o}}let o=(n&31)<<10|(r&31)<<5|i&31;ge[e]=he[o],he[o]=e}{let e=0;ce.fill(0,0,i);for(let t of ie)t<i&&S[t]!==1&&S[t]!==3&&!ce[t]&&(ie[e++]=t,ce[t]=1);ie.length=e;for(let e=0;e<i;e++)ae[e]=v[e*3+1]-ne[e],re[e]=9,S[e]!==1&&S[e]!==3&&((I[e]||S[e]||ae[e]<=.035)&&(re[e]=0),ce[e]||ie.push(e));for(let e=1;e<ie.length;e++){let t=ie[e],n=ae[t],r=e-1;for(;r>=0&&ae[ie[r]]>n;r--)ie[r+1]=ie[r];ie[r+1]=t}de.fill(-1,0,i);let t=0,n=(e,n,r)=>{fe[t]=de[e],pe[t]=r,me[t]=n,de[e]=t++};for(let e=0;e<a&&t+2<=fe.length;e++)ye[e]>=.34||(n(_e[e],ve[e],e),n(ve[e],_e[e],e));for(let e=0;e<2;e++)for(let e of ie)for(let t=de[e];t>=0;t=fe[t]){let n=me[t],r=ye[pe[t]],i=v[e*3+1]-v[n*3+1],a=k[e]?9:i>-.2*r?r:9,o=I[n]?r:i>.8*r?0:i>.3*r?.45*r:a;re[n]+o<re[e]&&(re[e]=re[n]+o)}se.fill(0);for(let e of ie){if(I[e]||S[e]||re[e]>.24)continue;let t=ue(v[e*3],v[e*3+2]);ae[e]>se[t]&&(se[t]=ae[e])}for(let e=0;e<i;e++){let t=ue(v[e*3],v[e*3+2]),n=ae[e];for(let e=-52;e<=52;e+=52)for(let r=-1;r<=1;r++)se[t+e+r]>n&&(n=se[t+e+r]);oe[e]=n}}})(),function(e){W.fill(0,0,3*i),it.fill(0,0,i);for(let t=0;t<a;t++){let n=_e[t],r=ve[t],i=n*3,a=r*3;if(x[n]===1&&x[r]===1)continue;let o=ye[t],s=1-o/bv;if(o<.22&&x[n]!==1&&x[r]!==1){let e=ne[r]-ne[n];e>.1*o?it[n]=1:e<-.1*o&&(it[r]=1)}let c=(G[n]+G[r])*(.5/xe)-1,l=x[n]===2&&x[r]===2?.82*(1-Math.max(D[n],D[r])):0,u=Math.min(1,Math.max(0,-c*2.8))*(1-l),d=Math.max(0,vv-o)*.28+Math.max(0,c)*s*.019-u*s*Math.min(.009,Math.max(0,o-vv*.92)*.105),f=Math.min(.07,d)/Math.max(1e-4,o),p=x[n]===2||x[r]===2,m=Math.max(x[n]===2?M[n]:1,x[r]===2?M[r]:1),h=s*(p?.032+.085*m+.05*(D[n]+D[r]):.135-.11*((N[n]+N[r])/2-.35));if(p&&x[n]!==x[r]&&x[n]!==1&&x[r]!==1){let t=.043*e*s*(1-Math.max(D[n],D[r])),i=(A[r]-A[n])*t*Math.min(w[n],w[r]);A[n]+=i/w[n],A[r]-=i/w[r]}if(U[n]<3&&U[r]<3&&o<.27&&(x[n]===2&&x[r]===2&&D[n]>.45&&D[r]>.45||x[n]===0&&x[r]===0&&N[n]<.25&&N[r]<.25&&!S[n]&&!S[r]&&!I[n]&&!I[r])){let e=Math.min(n,r)*_v+Math.max(n,r);H.has(e)||(H.add(e),U[n]++,U[r]++,V.push({a:n,b:r,length:Math.max(.12,o)}))}for(let e=0;e<3;e++){let t=(v[a+e]-v[i+e])*f;W[i+e]-=t,W[a+e]+=t;let o=(y[a+e]-y[i+e])*h;!S[n]&&!I[n]&&(y[i+e]+=o),!S[r]&&!I[r]&&(y[a+e]-=o)}}for(let e=0;e<i;e++)A[e]>0&&we(e)}(e),(h||B.length)&&function(e){if(B.length<4)for(let e=0;e<a;e++){let t=_e[e],n=ve[e],r=x[t]===2&&x[n]===2&&D[t]>.45&&D[n]>.45;if(!(I[t]===I[n]||ye[e]>.34||!r&&(x[t]!==0||x[n]!==0))){if(I[n]){let e=n;n=t,t=e}if(!(!F[n]||S[n]||w[t]+w[n]<1.5*.0085)&&!B.some(e=>e.b===n||Ee(t,e.a)<.7)&&(B.push({a:t,b:n,length:ye[e],radius:.14,age:0}),B.length>=4))break}}for(let t=B.length-1;t>=0;t--){let n=B[t],{a:r,b:i}=n,a=Ee(r,i);a>.4&&(n.age+=e*(a>1.2?1.5:.2));let o=(w[r]+w[i])*Math.exp(-1.5*n.age)/Math.max(.2,a);if(n.radius=Math.min(.16,Math.sqrt(o/Math.PI)),!I[r]||I[i]||n.radius<.029||a>(x[r]===2?1.1:2.1)){B.splice(t,1);continue}let s=Math.min((.025*n.radius+Math.max(0,a-n.length)*.03)/Math.max(.4,a),.0035/Math.max(1e-6,a));n.length=a;for(let e=0;e<3;e++)W[i*3+e]+=(v[r*3+e]-v[i*3+e])*s}}(e),function(e,t,n){let r=Math.sqrt(ey(t[0])+ey(t[1])+ey(t[2]));for(let a=0;a<i;a++){if(S[a]||I[a])continue;let i=a*3,o=re[a]<=.24;if(I[a]){for(let e=0;e<3;e++)v[i+e]+=W[i+e];continue}let s=x[a]===2?(1-D[a])*(1-Math.max(M[a],1-A[a])):0,c=v[i+1]-ne[a],l=.001*r*Math.max(vv,(x[a]===1?c:oe[a])+vv),u=n.loose||0,d=x[a]===0?N[a]-.35:0,f=d<0?1-4*d:1-.75*d,p=x[a]===1?32:(Sv-6.8*s)*(1-.28*u)*f,m=x[a]!==1&&n.wet?n.wet(v[i],v[i+2])*(x[a]===2?1:.45):0,h=o?Math.max(0,1-p*(1-.6*m)/Math.max(.001,l)):1,g=1/(1+e*(o?165-90*s:215)),_=e*e*h*(o?Cv*(1+6*s*s+2*u+7*h*h+(h>0?1.5:0))*(1+3*Math.max(0,d)):g),b=x[a]===1?1:Math.max(0,1-14*h);for(let n=0;n<3;n++)W[i+n]+=y[i+n]*e*g+t[n]*_;let w=0,T=1,E=0,O=!1;if(c<.12&&x[a]!==1){let e=ne[a]-yv,t=k[a]?(n.height(v[i]-.05,v[i+2])-n.height(v[i]+.05,v[i+2]))*10:(e-n.height(v[i]+.05,v[i+2]))*20,r=k[a]?(n.height(v[i],v[i+2]-.05)-n.height(v[i],v[i+2]+.05))*10:(e-n.height(v[i],v[i+2]+.05))*20;T=1/Math.sqrt(1+t*t+r*r),w=t*T,E=r*T,O=!0}if(O&&o){let e=(t[0]*w+t[1]*T+t[2]*E)*_,n=Math.sqrt(w*w+E*E),r=k[a]?0:x[a]===2?.36:.55,o=n>r&&(it[a]||k[a])?(n-r)/n:0,c=Math.min(1,Math.max(0,(oe[a]-.02)/.1))*(k[a]?.25:1),l=1-o*(x[a]===2?.08+(.34+.12*s)*c:.05+.25*c);W[i]-=l*(t[0]*_-e*w),W[i+1]-=l*(t[1]*_-e*T),W[i+2]-=l*(t[2]*_-e*E)}if(x[a]!==1&&c<.12&&c>0){let e=(C[a]&1?.67:.37)+s*.27+.25*m,t=Math.min(c*T,.015*(1+e)*ey(1-c*T/.12));W[i]-=t*w,W[i+1]-=t*T,W[i+2]-=t*E}if(o){let e=c<.035,t=(e?.009:.0035)*(1-s*.8)*(1-.65*m)*(d<0?1-7*d:1-.9*d)*b,n=W[i]*w+W[i+1]*T+W[i+2]*E,r=Math.sqrt(Math.max(0,ey(W[i])+ey(W[i+1])+ey(W[i+2])-n*n)),a=r>t?1-t/r:0,o=(e&&n>0?.018:.0038*b)*(1-s*.76)*(1-.5*m)*(d<0?1-4*d:1),l=(n>0?Math.max(0,n-o):Math.max(n,-Math.max(0,c)*T))-a*n;W[i]=a*W[i]+w*l,W[i+1]=a*W[i+1]+T*l,W[i+2]=a*W[i+2]+E*l}if(o&&x[a]!==1&&c<.4&&!k[a]){if(!O){let e=ne[a]-yv,t=(e-n.height(v[i]+.05,v[i+2]))*20,r=(e-n.height(v[i],v[i+2]+.05))*20;T=1/Math.sqrt(1+t*t+r*r),w=t*T,E=r*T}let t=Math.sqrt(w*w+E*E);if(t>wv){let n=x[a]===0?Math.max(.35,1+2.5*d):1-D[a],r=(t-wv)*Tv*n*e/t;W[i]+=w*r,W[i+2]+=E*r,W[i+1]-=(w*w+E*E)/Math.max(.3,T)*r}}for(let e=0;e<3;e++)v[i+e]+=ty(W[i+e],o?.07+.05*s:.17)}for(let t=V.length-1;t>=0;t--){let n=V[t],r=n.a*3,i=n.b*3,a=Ee(n.a,n.b);if(a>Math.max(.5,n.length*2.6)){V.splice(t,1),H.delete(Math.min(n.a,n.b)*_v+Math.max(n.a,n.b)),U[n.a]--,U[n.b]--;continue}let o=e=>!S[e]&&!I[e],s=.14*(a-n.length)/Math.max(a,1e-6),c=o(n.a),l=o(n.b);for(let e=0;e<3;e++){let t=(v[i+e]-v[r+e])*s;c&&(v[r+e]+=l?t:2*t),l&&(v[i+e]-=c?t:2*t)}n.length+=(a-n.length)*Math.min(1,e*.6)}for(let e=0;e<2;e++)for(let e of z){if(S[e.a]||S[e.b])continue;let t=e.a*3,n=e.b*3,r=Ee(e.a,e.b),i=.43*(r-e.length)/Math.max(r,1e-6);for(let e=0;e<3;e++){let r=(v[n+e]-v[t+e])*i;v[t+e]+=r,v[n+e]-=r}}}(e,r,t);for(let r=0;r<i;r++){if(S[r]===3)continue;if(S[r]){c=!1;continue}let i=r*3;v[i]=ty(v[i],7),v[i+2]=ty(v[i+2],7);let a=t.collide?.(v,i,r);I[r]||t.body?.(v,i);let o=t.height(v[i],v[i+2])+yv;if(!I[r]&&o-te[i+1]>.14&&o-ne[r]>.14&&!K(te[i],te[i+2],o,t)&&(v[i]=te[i],v[i+2]=te[i+2],o=t.height(v[i],v[i+2])+yv),x[r]===2&&!I[r]&&t.dip&&t.grid?.height){let e=t.grid.height(v[i],v[i+2])+yv;e-o>.1&&K(v[i],v[i+2],e,t)&&(o=Math.min(e-.08,Math.max(o,te[i+1]+.012)))}let s=l===`loop`||l===`fingers`;v[i+1]<o&&(!a&&!I[r]&&(v[i+1]=o,a=t.collide?.(v,i,r)),s&&(a||I[r])&&(J(i,n,t)||(Te(r),a=!1),o=t.height(v[i],v[i+2])+yv),v[i+1]<o&&(v[i+1]=o));let u=v[i+1]<o+.035;if(C[r]=+!!u|(a||I[r]?2:0),a&&!I[r]&&x[r]!==1&&s&&nt(r,n),I[r]&&s){let[e,t]=x0(q(n),v[i]-n.x,v[i+2]-n.z);L[i]=e-R[r]*(n.gap||0),L[i+1]=v[i+1]-n.y,L[i+2]=t}let d=v[i]-te[i],f=v[i+1]-te[i+1],p=v[i+2]-te[i+2],m=Math.sqrt(d*d+f*f+p*p),h=!I[r]&&(u||re[r]<=.24);h&&(!F[r]||m>1e-6)&&et(r,t),h||(F[r]=0);let g=I[r]||m<15e-6?0:Math.min(1/e,26/m)*(a?.1:u?.36:.86);y[i]=d*g,y[i+1]=f*g,y[i+2]=p*g,(m>15e-6||!I[r]&&!h)&&(c=!1)}o++}},pigment:A,pace:ee,runny:N,tint:we,pusColor:Ce,get count(){return i},get free(){let e=0;for(let t=0;t<i;t++)S[t]!==3&&e++;return e},get addedVolume(){return s},get carrying(){for(let e=0;e<i;e++)if(I[e])return!0;return!1},stir(){c=!1},get resting(){return c},get revision(){return o},clear(){i=s=r=0,z.length=B.length=V.length=0,H.clear(),c=!0,o++},stats(){return{n:i,springs:z.length,bridges:B.length,pairs:a,resting:c}}}}(n.paste);r.step(1,null),i.update();let o={open:n.open,orifice:n.open?n.orifice:0,torn:!1,internal:!1,spread:0,stretch:0,damage:0,pain:0,edema:0,leaked:0,left:n.volume,P:0,emitted:0,debt:0,plugged:!!n.comedo,bed:0,tb:null,bleed:0,blood:0,bloodDebt:0,seep:.35,surge:.11,cavity:1,trauma:0,lanced:!1},s={type:`loop`,x:2.5,z:0,force:.55,down:!1,y:2,gap:6,press:0,reaction:0,load:0,cover:0,absorbed:0,absorbedBlood:0},c={angle:0,cut:null,speed:0},l=function(e,t,n){let{N:r,NY:i,X:a,id:o,rest:s,spec:c}=e,l=a.map((e,t)=>t&&t<r-1?(a[t+1]-a[t-1])*.5:0),u=n,d=u.gap,f=u.x,p=u.z;function m(e,t){let n=e-u.x,r=t-u.z;if(u.type===`loop`){if(Math.abs(r)>y0.R+2||n>y0.R+2||n<-6.5)return 1/0;let e=Math.sqrt(n*n+r*r)-y0.R,t=Math.abs(e),i=e>0?E0:w0,a=e>0?ev:T0,o=t<i*a?u.y-Math.sqrt(C0*C0-t*t):u.y-a+i*(t-i*a);if(n>=-y0.R||Math.abs(r)>1.6)return o;let s=Math.min(1,(-n-y0.R)/(3.2-y0.R)),c=Math.max(0,(-n-3.2)/2.8),l=uv((-n-2.9)/.6,0,1),d=.9*s+1.9*c,f=C0+(.36-C0)*l+.25*c,p=Math.abs(r-.2*c),m=f*.74,h=p<m?-Math.sqrt(f*f-p*p):(p-m)*1.1-f*.673;return Math.min(o,u.y+d+h*(1.13+.09*l))}if(u.type===`fingers`){let[e,t]=x0(u.yaw||0,n,r),i=lv(Math.abs(e)-(u.gap/2+b0*.8))+lv(t*.8);return i<tv*tv?u.y+b0-Math.sqrt(b0*b0-i):i<16?u.y+b0-nv+rv*(Math.sqrt(i)-tv):1/0}if(u.type!==`gauze`)return 1/0;let i=sv(n,r);return i<3?u.y+cv(i):1/0}let h=u.x,g=u.y,_=u.z,v=u.gap,y=u.type;function b(e,t,n,r,i,a){let o=e[t]-n,s=e[t+2]-i,c=e[t+1]-r;if(u.type===`loop`){let n=y0.r+.09;if(Math.abs(c)>n)return!1;let r=Math.sqrt(o*o+s*s)||1e-6,i=r-y0.R,a=Math.sqrt(i*i+c*c);if(a>=n)return!1;if(a<1e-6)e[t+1]+=n;else{let l=n/a-1;e[t]+=o/r*i*l,e[t+2]+=s/r*i*l,e[t+1]+=c*l}return!0}let l=u.yaw||0,[d,f]=x0(l,o,s),p=d-(Math.sign(d)||1)*(a*.5+b0*.8),m=c-b0,h=Math.sqrt(p*p+m*m+lv(f*.8));if(h>=1.79)return!1;let g=1.79/(h||1e-6)-1,[_,v]=S0(l,p*g,f*g);return e[t]+=_,e[t+1]+=m*g,e[t+2]+=v,!0}return{move:function(e,t){let n=u.type===`loop`,r=u.type===`fingers`,i=n?1.1:r?5.4:1.4;if(u.load=u.down?i*u.force*u.press:0,u.down){let t=n?3.8:5,r=(u.load-u.reaction)/i,a=u.reaction<1e-5?-t:uv(-r*15,-t,t),o=Math.min(1.6,-c.layers[0]*.39);u.y=Math.max(-o+(n?y0.r:0),u.y+e*a)}else u.y=dv(u.y,t?5.7:1.65,8,e);if(r){let t=Math.max(0,(u.load-.35*u.reaction)/i);u.gap=dv(u.gap,u.down?3.6-2.7*t:6,u.down?3.8:12,e)}},ceiling:m,solidAt:function(e,t){let n=e-u.x,r=t-u.z;if(u.type===`loop`){let e=Math.abs(Math.sqrt(n*n+r*r)-y0.R);return e<C0?u.y-Math.sqrt(C0*C0-e*e):1/0}if(u.type===`fingers`){let[e,t]=x0(u.yaw||0,n,r),i=lv(Math.abs(e)-(u.gap/2+b0*.8))+lv(t*.8);return i<tv*tv?u.y+b0-Math.sqrt(b0*b0-i):1/0}return u.type===`gauze`&&sv(n,r)<av*.5?u.y:1/0},project:function(e){let t=uv((u.gap-d)*.5,-.05,.05),n=uv(u.x-f,-.04,.04),h=uv(u.z-p,-.04,.04);d=u.gap,f=u.x,p=u.z;let g=0,_=0;if(u.type!==`needle`&&u.type!==`scalpel`)for(let d=1;d<r-1;d++)for(let f=1;f<r-1;f++){let p=o(f,i-1,d)*3,v=m(e[p],e[p+2]);if(e[p+1]<v-.003)continue;let y=Math.max(0,s[p+1]-v),b=315/-c.layers[0]*y*(1+.38*y*y),x=u.type===`loop`?Math.abs(Math.sqrt(lv(e[p]-u.x)+lv(e[p+2]-u.z))-y0.R):0,S=u.type===`loop`?uv((.32-x)/.14,0,1):u.type===`gauze`?uv(1-sv(e[p]-u.x,e[p+2]-u.z)/av,0,1):1,C=b*l[f]*l[d]*S;g+=C;let w=lv(a[f])+lv(a[d]),T=Math.max(.42,c.sac.rx*.54);if(w<T*T&&(_+=C/(Math.PI*T*T)),u.type===`fingers`){let n=u.yaw||0,r=Math.sign(x0(n,e[p]-u.x,e[p+2]-u.z)[0])*t*.86;e[p]+=r*Math.cos(n),e[p+2]-=r*Math.sin(n)}e[p]+=n*.52,e[p+2]+=h*.52;let E=Math.min(v,m(e[p],e[p+2]));for(let t=0;t<3;t++){let n=p-t*r*3;e[n+1]=Math.min(e[n+1],E-t*.08)}}u.reaction+=(g*.001-u.reaction)*.32,u.cover=_},trim:function(){if(u.type===`needle`||u.type===`scalpel`)return;let e=t.out,n=u.y-(u.type===`loop`?C0*1.13:0);for(let t=0;t<e.length;t+=3)e[t+1]>n&&(e[t+1]=Math.min(e[t+1],m(e[t],e[t+2])))},collide:function(e,t){if(u.type!==`loop`&&u.type!==`fingers`)return!1;let n=u.type===`fingers`,r=u.x-h,i=u.y-g,a=u.z-_,o=n?u.gap-v:0,s=Math.abs(r)+Math.abs(i)+Math.abs(a)+Math.abs(o)*.5,c=n?.6:.18;if(s<=c||s>6||y!==u.type)return b(e,t,u.x,u.y,u.z,u.gap);let l=(n?6.5:y0.R+.4)+s;if(Math.abs(e[t]-u.x)>l||Math.abs(e[t+2]-u.z)>l)return!1;let d=!1;for(let n=1,l=Math.ceil(s/c);n<=l;n++){let s=n/l;b(e,t,h+r*s,g+i*s,_+a*s,v+o*s)&&(d=!0)}return d},settled:()=>{h=u.x,g=u.y,_=u.z,v=u.gap,y=u.type}}}(r,i,s),u=l0(),d=function(){let e=function(){if(wy)return wy;let e=_y(hy());wy=new Float32Array(vy*vy);for(let t=0;t<vy;t++)for(let n=0;n<vy;n++){let r=e.at((n+.5)*yy,(t+.5)*yy);wy[t*vy+n]=.007*r.furrow+.0065*r.net}return wy}(),t=new Float32Array(vy*vy),n=new Float32Array(vy*vy),r=new Float32Array(vy*vy),i=new Float32Array(vy*vy),a=new Float32Array(vy*vy),o=null,s=0,c=0,l=0,u={amount:new Float32Array(vy*vy),blood:new Float32Array(vy*vy),set:new Float32Array(vy*vy)},d=new Float32Array(vy*vy),f=null,p=0,m=0,h=e=>Math.max(1,Math.min(382,e)),g=e=>Math.floor((e+7)/yy);function _(e,t,n,r){o?(o[0]=Math.min(o[0],e),o[1]=Math.min(o[1],t),o[2]=Math.max(o[2],n),o[3]=Math.max(o[3],r)):o=[e,t,n,r]}function v(e,i,a,o){let s=t[e]+i;s<=0||(n[e]+=(a-n[e])*i/s,r[e]+=(o-r[e])*i/s,t[e]=s)}let y=(e,t)=>h(g(t))*vy+h(g(e));return{amount:t,blood:n,set:r,depth:e,add:function(n,r,i,a,o=.1,s=0){let u=h(g(n-o)),d=h(g(n+o)),f=h(g(r-o)),p=h(g(r+o)),m=0,y=(e,t)=>Math.max(0,1-(((e+.5)*yy-7-n)**2+((t+.5)*yy-7-r)**2)/(o*o));for(let n=f;n<=p;n++)for(let r=u;r<=d;r++)m+=y(r,n)*+(t[n*vy+r]<.014+e[n*vy+r]);if(!m)return 0;let b=i/(m*by),x=0;for(let n=f;n<=p;n++)for(let r=u;r<=d;r++){let i=n*vy+r,o=.014+e[i]-t[i];if(o<=0)continue;let c=Math.min(o,y(r,n)*b);v(i,c,a,s),x+=c*by}return l+=x,x&&(_(u,f,d,p),c++),x},coat:function(e,t,n,r,i=.12,a=0){let o=h(g(e-i)),s=h(g(e+i)),c=h(g(t-i)),p=h(g(t+i)),{amount:_,blood:v,set:y}=u,b=(n,r)=>Math.max(0,1-(((n+.5)*yy-7-e)**2+((r+.5)*yy-7-t)**2)/(i*i)),x=0,S=0;for(let e=c;e<=p;e++)for(let t=o;t<=s;t++)_[e*vy+t]<.014&&(x+=b(t,e));if(!x)return 0;let C=n/(x*by);for(let e=c;e<=p;e++)for(let t=o;t<=s;t++){let n=e*vy+t,i=Math.min(.014-_[n],b(t,e)*C);if(i<=0)continue;let o=_[n]+i;v[n]+=(r-v[n])*i/o,y[n]+=(a-y[n])*i/o,_[n]=o,d[n]=Math.max(d[n],o),S+=i*by}return l+=S,S&&(f?(f[0]=Math.min(f[0],o),f[1]=Math.min(f[1],c),f[2]=Math.max(f[2],s),f[3]=Math.max(f[3],p)):f=[o,c,s,p],m++),S},step:function(l){(p+=l)>=.5&&(f&&function(e){let{amount:t,blood:n,set:r}=u,[i,a,o,s]=f;for(let c=a;c<=s;c++)for(let a=i;a<=o;a++){let i=c*vy+a;t[i]>1e-6&&(r[i]=Math.min(1,r[i]+e/(n[i]>.4?90:200)))}m++}(p),p=0),(s+=l)<xy||(o&&function(s){let[l,u,d,f]=o;l=h(l-1),u=h(u-1),d=h(d+1),f=h(f+1);let p=vy,m=vy,g=-1,_=-1;for(let e=u;e<=f;e++)for(let t=l;t<=d;t++)a[e*vy+t]=0;let v=[-1,1,-384,vy,-385,-383,383,385];for(let o=u;o<=f;o++)for(let c=l;c<=d;c++){let l=o*vy+c,u=t[l];if(u<=Cy)continue;let d=(1-r[l])*(.03+.97*n[l]*n[l]);if(d<.02)continue;let f=u-e[l]*1.6,p=u-Cy;for(let o=0;o<8;o++){let c=l+v[o],u=t[c],m=u>Cy||i[c]>.4?0:Math.max(.001,Sy-e[c]*.85),h=f-(u-e[c]*1.6)-m;if(h<=0)continue;let g=Math.min(p,h*(o<4?.13:.08)*d*Math.min(1,s/xy));if(g<=0)continue;p-=g,a[l]-=g;let _=g/(u+a[c]+g||1);n[c]+=(n[l]-n[c])*Math.min(1,_),r[c]+=(r[l]-r[c])*Math.min(1,_),a[c]+=g}}for(let e=Math.max(1,u-1);e<=Math.min(382,f+1);e++)for(let o=Math.max(1,l-1);o<=Math.min(382,d+1);o++){let c=e*vy+o;o>=l&&o<=d&&e>=u&&e<=f?t[c]+=a[c]:a[c]&&(t[c]+=a[c],a[c]=0),t[c]<=1e-6&&i[c]<=.02||(t[c]>.0015?i[c]+=(1-i[c])*Math.min(1,s/2.5):i[c]*=Math.exp(-s/40),t[c]>1e-6&&(r[c]=Math.min(1,r[c]+s/(n[c]>.4?38:120)*(t[c]<.006?2:1))),o<p&&(p=o),o>g&&(g=o),e<m&&(m=e),e>_&&(_=e))}o=g<0?null:[p,m,g,_],c++}(s),s=0)},wipe:function(a,o,s,p,y,b,x,S,C){let w=h(g(a-s)),T=h(g(a+s)),E=h(g(o-s)),D=h(g(o+s)),O=0,k=0,A=Math.hypot(p,y),j=Math.min(.85,A/yy*.5),M=Math.max(1,Math.min(8,Math.round(A/yy*2.5))),N=A?Math.round(p/A*M):0,P=A?Math.round(y/A*M):0,F=N>0?-1:1,I=P>0?-1:1;for(let a=I>0?E:D;a>=E&&a<=D;a+=I)for(let o=F>0?w:T;o>=w&&o<=T;o+=F){let s=a*vy+o;if(t[s]<=0||!S((o+.5)*yy-7,(a+.5)*yy-7))continue;let c=Math.max(0,t[s]-e[s]*(x?.2:.45)-3e-4)*(1-(x?.45:.7)*r[s]);if(x){let e=c*Math.min(1,b*9);t[s]-=e,O+=e*by,k+=e*by*n[s],C?.((o+.5)*yy-7,(a+.5)*yy-7,e*by,n[s])}if(N||P){let c=h(a+P)*vy+h(o+N),l=Math.max(0,t[s]-e[s]*.45)*j*(1-.8*r[s]);l>0&&c!==s&&(v(c,l,n[s],r[s]),t[s]-=l,i[c]=Math.max(i[c],.6))}}if(x&&f&&A>0){let{amount:e,blood:t}=u,n=A/(2*s)/3;for(let r=E;r<=D;r++)for(let i=w;i<=T;i++){let a=r*vy+i;if(e[a]<=1e-6||!S((i+.5)*yy-7,(r+.5)*yy-7))continue;let o=Math.min(e[a],d[a]*n);e[a]-=o,O+=o*by,k+=o*by*t[a],e[a]<d[a]*.04&&(O+=e[a]*by,k+=e[a]*by*t[a],e[a]=d[a]=0),C?.((i+.5)*yy-7,(r+.5)*yy-7,o*by,t[a]),m++}}return l-=O,_(h(w+Math.min(0,N)),h(E+Math.min(0,P)),h(T+Math.max(0,N)),h(D+Math.max(0,P))),c++,[O,k]},inner:{...u,get box(){return f},get revision(){return m}},wetness:(e,t)=>i[y(e,t)],thickness:(e,n)=>t[y(e,n)],get box(){return o},get revision(){return c},get volume(){return l}}}(),f=function(){let e=2304,t=new Float32Array(e),n=new Float32Array(e),r=new Float32Array(e),i=new Float32Array(e);for(let e=0,t=0;e<48;e++)for(let n=0;n<48;n++,t++)i[t]=p2*(.45+1.1*$(n*.37+3,e*.37+8));let a=0,o=0,s=0;for(let t=0;t<e;t++)s+=i[t];let c=e=>t[e]+n[e]+r[e],l=48,u=48,d=-1,f=-1;function p(e,t){e<l&&(l=e),e>d&&(d=e),t<u&&(u=t),t>f&&(f=t)}let m=()=>{l=u=48,d=f=-1};return{pus:t,blood:n,sebum:r,deposit:function(e,i,s,c=0,l=0){if(!(s>0))return;let u=Math.max(1,Math.min(46,Math.floor((e+2)/f2))),d=Math.max(1,Math.min(46,Math.floor((i+2)/f2))),f=d*48+u;a+=s,o++,n[f]+=s*c,r[f]+=s*l,t[f]+=s*Math.max(0,1-c-l),p(u,d)},settle:function(){if(d<0)return;if(a>s)return m();let e=!1;for(let a=0;a<m2;a++){let o=l,s=u,h=d,g=f,_=a&1;m(),e=!1;for(let a=s;a<=g;a++)for(let l=o;l<=h;l++){let u=_?o+h-l:l,d=_?s+g-a:a,f=d*48+u,m=c(f),v=m-i[f];if(v<=30555555555555554e-21)continue;let y=v/m/4*(m>i[f]*3?1:.75),b=t[f]*y,x=n[f]*y,S=r[f]*y,C=0;u>0&&(t[f-1]+=b,n[f-1]+=x,r[f-1]+=S,p(u-1,d),C++),u<47&&(t[f+1]+=b,n[f+1]+=x,r[f+1]+=S,p(u+1,d),C++),d>0&&(t[f-48]+=b,n[f-48]+=x,r[f-48]+=S,p(u,d-1),C++),d<47&&(t[f+48]+=b,n[f+48]+=x,r[f+48]+=S,p(u,d+1),C++),t[f]-=b*C,n[f]-=x*C,r[f]-=S*C,p(u,d),e=!0}if(!e)break}e&&o++},reset:function(){a&&(t.fill(0),n.fill(0),r.fill(0),a=0,o++,m())},get volume(){return a},get revision(){return o}}}(),p=n.comedones||n.comedo?o2(i,l,s,f,t.seed??0,n.comedo?{r:.82*n.channel,length:1.15*n.scale}:null):null,m=n.comedo?p.list[0]:null,h=m?function(e,t,n,r,i,a,o,s){let c=new Float64Array(224),l=new Float64Array(224),u=new Uint8Array(14),d=new Float32Array(126),f=0,p=null,m=0,h=0,g=(t,n)=>2*Math.PI*Math.max(.03,t.radius[n])/16*e.step,_=(t,n)=>!t.seated||(t.from+n)*e.step-e.out-e.lift<.02,v=t=>t.pore===e&&!t.gone&&!(t.seated&&e.hidden);function y(t){if(t.seated&&e.socket)for(let n=0;n<t.n;n++){let r=t.from+n;if(!u[r]&&_(t,n)){u[r]=1;for(let i=0;i<16;i++){let a=i/16*2*Math.PI,o=.004+.14*Math.max(0,$(Math.cos(a)*2.3+e.seed,Math.sin(a)*2.3+r*.16)-.33)+(r<3?.035:0),l=Math.min(s.left,Math.max(0,o*g(t,n)-c[r*16+i]));c[r*16+i]+=l,s.left-=l,s.emitted+=l}m++}}}function b(e,t,n,r,i){if(n<=0)return;f+=n;let a=t/16*2*Math.PI,o=9*i,s=r.radius[i]+.08;p=[r.x[3*i]+(d[o+3]*Math.cos(a)+d[o+6]*Math.sin(a))*s,r.x[3*i+2]+(d[o+5]*Math.cos(a)+d[o+8]*Math.sin(a))*s]}function x(t,r){d2(t,d),l.fill(0);let i=0;for(let a=0;a<t.n;a++){let o=t.from+a,s=9*a,u=g(t,a),f=2*Math.PI*t.radius[a]/16,p=_(t,a),m=!t.seated&&t.x[3*a+1]-n.height(t.x[3*a],t.x[3*a+2])<t.radius[a]+.08;for(let n=0;n<16;n++){let h=o*16+n,g=c[h];if(g<=0||!p)continue;let v=n/16*2*Math.PI,y=Math.cos(v),x=Math.sin(v);if(m&&d[s+4]*y+d[s+7]*x<-.55){let e=g*Math.min(1,r*1.2);l[h]-=e,b(o,n,e,t,a);continue}let S=g/u,C=(S-s2)*u;for(let e of[o*16+(n+1)%16,a+1<t.n&&_(t,a+1)?h+16:-1]){if(e<0)continue;let t=(g-c[e])*Math.min(.2,r*2.2);l[h]-=t,l[e]+=t}if(C<=0)continue;let w=-d[s+1],T=x*d[s+4]-y*d[s+7],E=l2*S*S,D=.25+1.6*$(n*1.3+e.seed,2.2),O=Math.min(.4,E*Math.abs(w)*D*r/e.step),k=Math.min(.25,E*Math.abs(T)*r/Math.max(.02,f));if(O>0){let e=a+Math.sign(w),r=C*O;e>=0&&e<t.n&&_(t,e)?(l[h]-=r,l[(t.from+e)*16+n]+=r):w>0&&(l[h]-=r*.5,b(o,n,r*.5,t,a)),i+=r}if(k>0){let e=C*k;l[h]-=e,l[o*16+(n+(T>0?1:15))%16]+=e,i+=e}}}for(let e=t.from*16;e<(t.from+t.n)*16;e++)l[e]&&(c[e]+=l[e]);i>2e-7&&m++}let S={s:null,k:0,x:0,y:0,z:0,d:0,r:0};function C(n,r,i,a){let o=a;S.s=null;for(let a of t.pieces){if(!v(a))continue;let t=3*(a.n>>1);if(!(Math.abs(n-a.x[t])>e.length+.5||Math.abs(i-a.x[t+2])>e.length+.5))for(let e=0;e<Math.max(1,a.n-1);e++){let t=3*e,s=3*Math.min(a.n-1,e+1),c=a.x[s]-a.x[t],l=a.x[s+1]-a.x[t+1],u=a.x[s+2]-a.x[t+2],d=u2(((n-a.x[t])*c+(r-a.x[t+1])*l+(i-a.x[t+2])*u)/(c*c+l*l+u*u||1),0,1),f=d<.5?e:Math.min(a.n-1,e+1);if(!_(a,f))continue;let p=a.x[t]+c*d,m=a.x[t+1]+l*d,h=a.x[t+2]+u*d,g=a.radius[f]*(1-.5*a.flat[f]),v=Math.hypot(n-p,r-m,i-h);v-g>=o||(o=v-g,S.s=a,S.k=f,S.x=p,S.y=m,S.z=h,S.d=v,S.r=g)}}return S.s?S:null}function w(e,t){for(let n=0;n<e.n;n++){let r=3*n;if(e.gone||i.type===`gauze`&&i.down&&a.solidAt(e.x[r],e.x[r+2])<=e.x[r+1]+e.radius[n]+.08)for(let a=0;a<16;a++){let s=(e.from+n)*16+a;if(c[s]<=0)continue;let l=e.gone||c[s]<1e-5?c[s]:c[s]*Math.min(1,t*8);c[s]-=l,i.absorbed+=l,m++,o.deposit(e.x[r]-i.x,e.x[r+2]-i.z,l,0,0)}}}return{step:function(i){for(let n of t.pieces)n.pore===e&&(v(n)||n.gone)&&(n.gone||y(n),w(n,i));if((h+=i)<1/45)return;let a=Math.min(h,.05);h=0;for(let e of t.pieces)v(e)&&x(e,a);if(function(e){let t=!1;for(let i=0;i<r.count;i++){if(r.kind[i]!==0||r.held[i]||r.attached[i]||r.age[i]<.6)continue;let a=C(r.x[3*i],r.x[3*i+1],r.x[3*i+2],.13);if(!a)continue;let{s:o,k:s}=a,l=9*s;d2(o,d);let u=r.x[3*i+1]-n.height(r.x[3*i],r.x[3*i+2])>.2,f=u?2*c2:c2,p=u?6:1.5,h=r.x[3*i]-a.x,_=r.x[3*i+1]-a.y,v=r.x[3*i+2]-a.z,y=Math.atan2(h*d[l+6]+_*d[l+7]+v*d[l+8],h*d[l+3]+_*d[l+4]+v*d[l+5]),b=Math.round((y/(2*Math.PI)+1)*16)%16,x=g(o,s);for(let n of[b,(b+1)%16,(b+16-1)%16]){let a=(o.from+s)*16+n,l=f*x-c[a],u=Math.min(l,r.volume[i]*Math.min(1,e*p));u<=1e-7||(c[a]+=u,r.drain(i,u),m++,r.volume[i]<68e-5&&(t=!0))}}t&&r.remove((e,t,n,i)=>r.kind[i]!==0||r.held[i]||r.attached[i]||r.volume[i]>=68e-5?!1:(f+=r.volume[i],!0))}(a),f>=.0085&&p){let[e,t]=p,i=r.add(e,n.height(e,t)+.09,t,0);i>=0&&(f-=r.volume[i])}},collide:function(e,t){let n=C(e[t],e[t+1],e[t+2],.04);if(!n||n.d<1e-5)return!1;let r=n.r+.04;if(n.d>=r)return!1;let i=r/n.d;return e[t]=n.x+(e[t]-n.x)*i,e[t+1]=n.y+(e[t+1]-n.y)*i,e[t+2]=n.z+(e[t+2]-n.z)*i,!0},thickness:function(e,t,n){return c[(e.from+t)*16+n]/g(e,t)},cells:c,get version(){return m},get volume(){let e=f;for(let t=0;t<c.length;t++)e+=c[t];return e}}}(m,p,i,a,s,l,f,o):null,g={tip:[s.x,s.y,s.z],inside:!1,hole:null,s:0,press:null,jab:0,dent:{u:0,v:0,z:0}},_=n.volume?function(e,t,n){let r=t.kind.length,i=t.track(new Float32Array(r)),a=t.track(new Float32Array(r)),o=t.track(new Float32Array(r)),s=e.sac.rx*1.25,c=2*s/29,l=c*c,u=e.sac.y+e.sac.ry,d=new Float32Array(900),f=new Uint8Array(900),p=new Float32Array(900),m=new Float32Array(900),h=new Float32Array(900),g=new Float32Array(900),_=-1,v=0,y=1,b=!0,x=e=>y2((e+s)/c,0,28.999),S=()=>{if(!(Math.abs(n.cavity-_)<.02)){_=n.cavity;for(let t=0;t<v2;t++)for(let n=0;n<v2;n++){let r=_2(e,n*c-s,t*c-s,_),i=t*v2+n;f[i]=+(r.q<1),d[i]=r.floor}y=Math.max(y,.6),b=!0}};function C(){p.fill(0),m.fill(0);for(let e=0;e<t.count;e++){if(t.held[e]!==3)continue;let n=x(i[e]),r=x(a[e]),o=n|0,s=r|0,c=n-o,l=r-s,u=s*v2+o,d=t.volume[e],f=t.runny[e]*d;p[u]+=d*(1-c)*(1-l),p[u+1]+=d*c*(1-l),p[u+v2]+=d*(1-c)*l,p[u+v2+1]+=d*c*l,m[u]+=f*(1-c)*(1-l),m[u+1]+=f*c*(1-l),m[u+v2]+=f*(1-c)*l,m[u+v2+1]+=f*c*l}for(let e of[p,m])for(let t=0;t<2;t++){for(let t=0;t<900;t+=v2){g[t]=e[t],g[t+v2-1]=e[t+v2-1];for(let n=t+1;n<t+v2-1;n++)g[n]=(e[n-1]+2*e[n]+e[n+1])/4}for(let t=v2;t<870;t++)e[t]=(g[t-v2]+2*g[t]+g[t+v2])/4}for(let e=0;e<900;e++)h[e]=d[e]+p[e]/l;b=!1}let w=(e,t,n)=>{let r=x(t),i=x(n),a=r|0,o=i|0,s=r-a,c=i-o,l=o*v2+a;return(e[l]*(1-s)+e[l+1]*s)*(1-c)+(e[l+v2]*(1-s)+e[l+v2+1]*s)*c},T=()=>{v++,b=!0};return{fill:function(){S();let n=Math.ceil(e.volume/gv),r=e.volume/n,c=2*e.sac.ry*1.35,l=0,u=e=>{let t=1,n=0;for(let r=l;r>0;r=r/e|0)t/=e,n+=r%e*t;return n};for(let d=0;d<n&&l<n*20;){l++;let n=(u(2)-.5)*2*s,f=(u(3)-.5)*2*s,p=_2(e,n,f,1);if(p.q>=.97||u(5)*c>p.ceil-p.floor)continue;let m=u(7),h=t.add(n,p.floor+(p.ceil-p.floor)*m,f,0);if(h<0)break;t.volume[h]=r,t.held[h]=3,i[h]=n,a[h]=f,o[h]=m,t.runny[h]=b2(.62,.9,.5*$(n*2.7+3,f*2.7+9)+.2*$(n*6+11,f*6)+.25*p.q+.3*m),t.tint(h),d++}y=1.5,T()},step:function(e){if(S(),function(){let e=0;for(let n=0;n<t.count;n++)t.held[n]===3&&(e+=t.volume[n]);let r=e-n.left-n.debt;if(!(r<2e-4)){for(;r>1e-7;){let e=-1,n=-1e9;for(let r=0;r<t.count;r++){if(t.held[r]!==3||t.volume[r]<=1e-7)continue;let s=o[r]+.4*t.runny[r]-.3*Math.hypot(i[r],a[r]);s>n&&(n=s,e=r)}if(e<0)break;let s=Math.min(r,t.volume[e]);t.volume[e]-=s,r-=s}t.remove((e,n,r,i)=>t.held[i]===3&&t.volume[i]<=1e-7),y=1.5,T()}}(),y<=0)return;y-=e,C();let r=0;for(let n=0;n<t.count;n++){if(t.held[n]!==3)continue;let o=i[n],s=a[n],l=(Math.min(u,w(h,o+c,s))-Math.min(u,w(h,o-c,s)))/(2*c),f=(Math.min(u,w(h,o,s+c))-Math.min(u,w(h,o,s-c)))/(2*c),p=t.runny[n],m=Math.hypot(l,f),g=m-.04-.5*(1-p)*(1-p);if(g<=0)continue;let _=Math.min(c*.4,(.25+2.8*p*p)*g*e),v=o-l/m*_,y=s-f/m*_;w(d,v,y)>u-.03&&(v=o,y=s),i[n]=v,a[n]=y,r=Math.max(r,_)}r>4e-4&&(T(),y<.2&&(y=.2))},take:function(e,n,r){let s=-1,c=1e9;for(let r=0;r<t.count;r++){if(t.held[r]!==3)continue;let l=Math.hypot(i[r]-e,a[r]-n)-.55*t.runny[r]-.3*o[r];l<c&&(c=l,s=r)}if(s<0)return-1;if(y=1.5,T(),t.volume[s]<=r*1.25)return s;let l=t.add(t.x[3*s],t.x[3*s+1],t.x[3*s+2],0);return l<0?s:(t.volume[l]=r,t.volume[s]-=r,t.runny[l]=t.runny[s],t.held[l]=3,i[l]=i[s],a[l]=a[s],o[l]=o[s],t.tint(l),l)},where:function(e){b&&C();let t=i[e],n=a[e],r=w(d,t,n);return[t,-(r+(Math.min(u,w(h,t,n))-r)*o[e]),n]},receive:function(e,r,s){t.held[e]=3,i[e]=r,a[e]=s,o[e]=1,n.left+=t.volume[e],y=1.5,T()},sample(e,t,n){b&&C();let r=w(d,e,t),i=w(p,e,t);return n.floor=r,n.depth=Math.max(0,Math.min(u,r+i/l)-r),n.runny=i>1e-7?w(m,e,t)/i:0,n},get revision(){return v}}}(n,a,o):null,v=_?function(e){let t=e.sac.rx*1.25,n=2*t/64,r=0;for(let i=0;i<64;i++)for(let a=0;a<64;a++){let o=_2(e,(i+.5)*n-t,(a+.5)*n-t,1);r+=(o.ceil-o.floor)*n*n}return r}(n):0,y=()=>Math.max(.04,Math.min(1,(o.left+o.debt)/v));_&&(o.cavity=y()),_?.fill();let b=n.sac?n.sac.y+n.sac.ry-.025:0,x=(e,t,r=1)=>!!_&&o.left>.25&&_2(n,e,t,1).q<r,S=(e,t)=>{let n=M.floor(e,t);if(m?.socket){let r=Math.hypot(e-m.u,t-m.v)/m.socket;if(r<h0.reach){let e=m.socket*m.lip,t=h0.depth*e;n=Math.min(n,r>=1?-g0(r)*e:-(t+Math.max(0,m.depth-t)*(1-r*r))),m.fill&&(n=Math.max(n,-m.fill))}}return n<b&&x(e,t)?b:n},C=(e,t)=>!!_&&o.cavity>.02&&M.edgeAt(e,t)<-.07&&_2(n,e,t,1).q<1,w=[0,0,0];function T(e,t,n){return!_||o.cavity<=.02||t>=i.height(e,n)-.15?!1:(i.material(e,n,w),C(w[0],w[2]))}function E(){if(!(!_||s.down||o.debt>1e-4||o.cavity<=.02))for(let e=0;e<a.count;e++)a.kind[e]!==0||a.held[e]||a.attached[e]||T(a.x[3*e],a.x[3*e+1],a.x[3*e+2])&&_.receive(e,w[0],w[2])}let D=[],O={volume:0},k=0,A=0,j=0,M=fy(i.M),N=[0,0,0],P=0;function F(e,t){let n=i.material(e,t,N);return P=S(n[0],n[2]),n[1]+P}let I=0,L=o.orifice,R=0;function z(){I===u.shape&&Math.abs(L-o.orifice)<=.006||M.version&&++R<3||(R=0,I=u.shape,L=o.orifice,M.build(yn))}let B={grid:i,height:F,dip:()=>P,collide:l.collide,body:h?.collide,tool:s,wet:d.wetness,gravity:t.gravity??[0,-9810,0]},V=[0,0,0],H=[0,0,0],U=0,ee=0,te=s.type,W=!1,ne=12345,G=()=>(ne=ne*16807%0x7fffffff)/0x7fffffff;function re(e,t,n,r,i=0){if(!(r>0))return!0;let o=a.add(e,t,n,i);return o<0?!1:(a.volume[o]=r,!0)}function ie(e,t,n){O.volume&&re(e,t,n,O.volume)&&(O.volume=0)}function ae(e,t){let r=u.puncture(e,t);r.r||(r.sunk=-M.floor(e,t));let i=n.sac.rx*(.85+.6*o.spread);r.lesion=n.volume>0&&Math.hypot(r.u,r.v)<i,r.held=!0,g.inside=!0,g.hole=r,g.dragged=null,g.press=null,g.dent.u=r.u,g.dent.v=r.v}function oe(e){if(g.inside=!1,e.held=!1,e.lesion&&e.depth>=x2&&n.volume&&!m&&o.left>.02){let t=Math.min(.008,o.left);o.left-=t,o.emitted+=t,D.push({hole:e,volume:t,age:0,length:0,from:[0,0,0]})}}function se(e,t){if(n.comedones)return 0;let r=Math.min(1,n.dome.h/.5),i=Math.hypot(e,t)/(n.sac.rx*1.15),a=n.volume?Math.min(1,(o.left+o.leaked)/n.volume):1;return r*Math.exp(-(i**4))*(.15+.85*a)}let ce=Math.max(n.epi,-(n.sac.y+n.sac.ry));function le(e,t,r){for(let i of t){let[t,a]=e.points[i],s=Math.hypot(t,a);o.trauma=Math.min(1,o.trauma+(_&&s<n.sac.rx?5e-4:.004)),r<ce||n.volume>0&&s<n.sac.rx*.85&&(u.lance(e,i),o.lanced=!0,o.open=!0)}}let ue=0;function de(e){if((ue+=e)<.1)return;ue=0;let{puff:t,M:r}=i,a=14/(r-1);if(u.cuts.length){t.fill(0);for(let e of u.cuts)for(let i=0;i<e.points.length;i+=2){let o=(.07+.08*Math.min(1,e.half[i]/.12))*Math.min(1,e.dig[i]/.35)*(.45+.55*w1(e,i))*ry(0,4,U-e.born[i]);if(!(o>.002))continue;let[s,c]=e.points[i];if(_&&(o*=ry(.7*n.sac.rx,1.8*n.sac.rx,Math.hypot(s,c))),!(o>.002))continue;let l=Math.max(1,Math.ceil((s-1.3+7)/a)),u=Math.min(r-2,Math.floor((s+1.3+7)/a)),d=Math.max(1,Math.ceil((c-1.3+7)/a)),f=Math.min(r-2,Math.floor((c+1.3+7)/a));for(let e=d;e<=f;e++){let n=e*a-7-c;for(let i=l;i<=u;i++){let c=i*a-7-s,l=o*Math.exp(-(c*c+n*n)/(.55*.55)),u=e*r+i;l>t[u]&&(t[u]=l)}}}}}function fe(){c.cut&&u.raise(c.cut),c.cut=null,c.speed=0}let pe=s.x,me=s.z,he=s.x,ge=s.z,_e=0,ve=null,ye=(e,t)=>r0*(.032+.09*e.dig[t])*e.dig[t]*.6;function be(e,t){return .12+4.4*ry(.4,.72,.65*$(e*1.9+11.3,t*1.9+4.1)+.35*$(e*5.3+2.7,t*5.3+8.6))}function xe(e){for(let t=0;t<u.cuts.length;t++){let n=u.cuts[t],r=1+.2/Math.max(.2,n.length);for(let i=0;i<n.points.length;i++){let[s,c]=n.points[i],l=be(s,c),u=(r0*(.03+.35*n.dig[i]**2)*r+ye(n,i))*l*(n.deep[i]&&o.left>.05?.3:1),d=n.gave[i]||0,f=u-d;if(f>1e-7&&a.free<=1100){let r=.2+.8*ry(0,1.6,U-n.born[i]),a=(1+.3*Math.sin(U*7.4+t*2.1+l*5))*r*(.12+.16*l),o=f<2e-4?f:f*(1-Math.exp(-e*a));n.gave[i]=d+o,n.owe[i]=(n.owe[i]||0)+o,k+=o}let p=n.owe[i];(p>=.0012||p>0&&u-(n.gave[i]||0)<=1e-7)&&J(3e3+t*64+(i>>2)%64,s,c,p,0)&&(n.owe[i]=0)}}}function Se(e){for(let t=D.length-1;t>=0;t--){let n=D[t];n.age+=e,i.sample(n.hole.u,n.hole.v,n.from),n.length=Math.hypot(g.tip[0]-n.from[0],g.tip[1]-n.from[1],g.tip[2]-n.from[2]);let r=s.type!==`needle`;if(!r&&n.length<.8&&n.age<.8)continue;let a=r?n.volume:n.volume/2;re(n.from[0],n.from[1]+.05,n.from[2],a)||(o.left+=a),O.volume+=n.volume-a,D.splice(t,1)}O.volume&&s.type!==`needle`&&ie(g.tip[0],i.height(g.tip[0],g.tip[2])+.06,g.tip[2])}let Ce=[],we=[0,0,0];function Te(e){let t=s,n=3*e;return t.type===`scalpel`?Math.hypot(a.x[n]-t.x,a.x[n+2]-t.z)<.32&&a.x[n+1]-t.y>-.25&&a.x[n+1]-t.y<.55:(a.contact[e]&2)>0}function K(e,t){let[n,r]=S0(e.tool===`fingers`&&s.yaw||0,e.at[0]+e.side*s.gap,e.at[2]);return t[0]=s.x+n,t[1]=s.y+e.at[1],t[2]=s.z+r,t}let Ee=[],et=[];function tt(e,t){Ee.length=et.length=0;for(let t=0;t<a.count;t++){if(a.kind[t]!==e.kind||a.held[t]||a.attached[t])continue;let n=Math.hypot(a.x[3*t]-e.from[0],a.x[3*t+2]-e.from[2]);if(n>=1.6||Ee.length===6&&n>=et[5])continue;let r=Math.min(Ee.length,5);for(;r>0&&et[r-1]>n;r--)Ee[r]=Ee[r-1],et[r]=et[r-1];Ee[r]=t,et[r]=n}if(Ee.length)for(let e of Ee)a.grow(e,t/Ee.length);else re(e.from[0],e.from[1]+.09,e.from[2],t,e.kind)||(o.left+=t)}function q(e,t){for(let n=0;n<a.count;n++){if(a.held[n]||a.attached[n]||a.kind[n]!==t)continue;let r=3*n;if(Math.abs(a.x[r]-e[0])<.34&&Math.abs(a.x[r+2]-e[2])<.34&&Math.hypot(a.x[r]-e[0],a.x[r+2]-e[2])<.34&&a.x[r+1]+.16>e[1])return!0}return!1}function nt(e){let t=s;if((t.type===`loop`||t.type===`fingers`||t.type===`scalpel`)&&t.y<1.2)for(let n=0;n<a.count;n++){let r=a.kind[n],o=3*n;if(r===1||a.held[n]||a.attached[n]||a.volume[n]<.002975||r===2&&a.clot[n]<.5&&a.pigment[n]>.75||!Te(n))continue;let[s,c]=x0(t.type===`fingers`&&t.yaw||0,a.x[o]-t.x,a.x[o+2]-t.z),l=t.type===`fingers`?Math.sign(s)*.5:0,u=a.x[o+1]-t.y,d=[s-l*t.gap,u,c],f=Ce.find(e=>e.snap===void 0&&e.tool===t.type&&e.side===l&&e.kind===r&&Math.hypot(e.at[0]-d[0],e.at[2]-d[2])<.5);if(!f){if(Ce.filter(e=>e.snap===void 0).length>=3||Ce.length>=6)continue;let e=i.material(a.x[o],a.x[o+2],we);f={tool:t.type,side:l,kind:r,at:d,u:e[0],v:e[2],high:Math.max(0,a.x[o+1]-e[1]-M.floor(e[0],e[2])),volume:0,length:0,age:0,from:[a.x[o],a.x[o+1],a.x[o+2]],to:[0,0,0]},Ce.push(f)}if(f.length>.45)continue;let p=Math.min(.03-f.volume,a.volume[n]*Math.min(.5,e*2.5));p>1e-6&&(a.drain(n,p),f.volume+=p)}for(let n=Ce.length-1;n>=0;n--){let r=Ce[n];if(r.snap!==void 0){r.snap+=e;let t=r.snap<.45?Math.min(r.volume,r.whole*e/.45):r.volume;t>0&&(tt(r,t),r.volume-=t),r.snap>=.45&&Ce.splice(n,1);continue}let a=r.tool!==t.type;if(a||K(r,r.to),r.merged=!a&&q(r.to,r.kind),r.merged){let e=i.material(r.to[0],r.to[2],we);r.u=e[0],r.v=e[2],r.age=0,r.high=Math.max(.05,r.to[1]-e[1]-M.floor(e[0],e[2]))}i.sample(r.u,r.v,r.from),r.from[1]+=M.floor(r.u,r.v)+Math.max(.05,r.high),r.length=Math.hypot(r.to[0]-r.from[0],r.to[1]-r.from[1],r.to[2]-r.from[2]),r.length>.45&&(r.age+=e),!a&&r.length<.25+70*r.volume&&r.age<.6+120*r.volume||(r.snap=0,r.whole=r.volume)}}let rt=a.track(new Uint16Array(a.kind.length));function J(e,t,n,r,o){i.sample(t,n,H),H[1]+=M.floor(t,n);for(let t=a.count-1;t>=0&&r>1e-10;t--){if(rt[t]!==e)continue;if(a.volume[t]>=.0085-1e-9||a.held[t]||a.attached[t]||Math.hypot(a.x[3*t]-H[0],a.x[3*t+2]-H[2])>.3){rt[t]=0;continue}let n=Math.min(r,gv-a.volume[t]);a.grow(t,n),r-=n}for(;r>1e-10;){let t=a.add(H[0]+(G()-.5)*.06,H[1]+.09,H[2]+(G()-.5)*.06,2);if(t<0)return!1;a.volume[t]=Math.min(r,gv),r-=a.volume[t],a.body[t]=o,rt[t]=e}return!0}function it(e){for(let t=0;t<u.holes.length;t++){let r=u.holes[t];if(g.inside&&g.hole===r)continue;let i=r.lesion&&n.volume>0,a=(m?.12:1)*(r.sunk>.08?.5:1)*(i?r.depth>.45?.008+.09*Math.min(1,(r.depth-.45)/.7)**2:0:r.depth>.07?.005+.07*Math.min(1,r.depth/1.15)**2:0);if(r.bled>=a||(r.age+=e,r.age<.12))continue;let s=(a-r.bled)*(1-Math.exp(-e/1.7))*(r.held?.35:1);a-r.bled-s<a*.02&&(s=a-r.bled),r.bled+=s,k+=s,J(t+1,r.u,r.v,s,i&&o.left>.1?.55:0)||(r.debt+=s)}}let at=s.x,ot=s.z,st=0,ct=0,lt=null,ut=0,dt=1,ft=0;function pt(e){let t=s,r=C2(t.x-at,.25),a=C2(t.z-ot,.25);at=t.x,ot=t.z;let c=u.damage();ct=Math.min(.05+.3*Math.min(2.5,c),ct+e*.02*Math.min(2,c)),ut+=e;let l=t.type===`loop`,d=t.type===`fingers`,f=t.down?l?t.reaction/1.1:d?t.reaction/5.4:t.type===`gauze`?t.press*t.force*.8:0:0;if(f<.08||!c){st=0;return}i.material(t.x,t.z,H);let p=H[0],m=H[2],h=t.gap/2+b0*.8,g=(e,n)=>l?Math.hypot(e-p,n-m)<y0.R+.55:d?Math.abs(x0(t.yaw||0,e-p,n-m)[0])<h+.6&&Math.abs(x0(t.yaw||0,e-p,n-m)[1])<1.4:Math.hypot(e-p,n-m)<1.7,_=Math.hypot(r,a),v=[];for(let n of u.cuts)for(let r=0;r<n.points.length;r++){let[i,a]=n.points[r];g(i,a)&&(u.loosen(n,r,f*(Math.min(.3,_)*.45+e*.06),t.type===`gauze`),v.push(n.points[r]))}if(t.type===`gauze`)return;let y=u.points().filter(([e,t])=>g(e,t));for(let e of v)se(e[0],e[1])>.2&&y.push(e);if(!y.length){st=0,v.length&&mt(v[Math.floor(G()*v.length)],Math.min(ct,f*f*.012*e));return}if((!lt||ut>.7||!y.some(e=>e[0]===lt[0]&&e[1]===lt[1]))&&(lt=y[Math.floor(G()*y.length)],ut=0),_>.004&&(dt+=(r/_-dt)*.3,ft+=(a/_-ft)*.3),f>.4&&(st+=_*f),st>2.6){st=0;let e=([e,t])=>Math.abs(l?Math.hypot(e-p,t-m)-y0.R:Math.abs(e-p)-h),t=y.reduce((t,n)=>e(n)+.5*G()<e(t)+.25?n:t,y[0]);u.rip(t[0],t[1],Math.atan2(ft,dt)),lt=t,ut=0,o.trauma=Math.min(1,o.trauma+.07),ct+=.05,mt(t,Math.min(ct,.016)),n.volume&&Math.hypot(t[0],t[1])<n.sac.rx&&!o.torn&&(o.open=o.torn=!0)}let b=n.volume&&Math.hypot(lt[0],lt[1])<n.sac.rx?ry(.55,.15,o.left/n.volume):1,x=f*f*(.014+.03*Math.min(1,c/2.5)+.05*Math.min(1,_/e/6))*b;mt(lt,Math.min(ct,x*e))}let Y=0;function mt([e,t],n){n>0&&(Y+=n,ct-=n,k+=n,Y<.0012||J(1500,e,t,Y,0)&&(Y=0))}function ht(e){let t=s.down&&(s.type===`loop`||s.type===`fingers`);!o.torn&&o.open&&!o.lanced&&!m&&n.volume&&t&&(A=o.P>34?A+e:Math.max(0,A-e))>.12&&(o.torn=!0),o.torn&&!u.torn&&(u.tear(u.holes.filter(e=>e.lesion),n.sac.rx*.9,s),o.trauma=Math.min(1,o.trauma+.3)),u.step(e);let i=s.down&&s.type===`needle`&&g.inside&&g.dragged;(u.torn||u.ripped)&&(t||i)&&u.grow(e,t?o.P/34:1),u.load(e,(t?o.P/60:0)+.6*yt),u.cuts.length&&u.part(e,se,t?Math.min(1,o.P/60):0),function(e,t){t&&(o.trauma=Math.min(1,o.trauma+e*.16*Math.min(1,o.P/50))),o.trauma*=Math.exp(-e/320),o.internal&&(o.trauma=Math.max(o.trauma,(n.volume?.75:.45)*o.spread)),r.swelling+=(o.trauma-r.swelling)*Math.min(1,e/2.2);let i=n.volume?o.left/n.volume:1;o.cavity+=((_?y():i>.04?.35+.65*i:.08)-o.cavity)*Math.min(1,e/.35),r.slack=_&&o.open?1-i:0}(e,t),m?o.orifice=o.open?o.plugged?.7*m.r:Math.max(u.radius(),m.r):0:n.open||(o.orifice=o.open?u.radius():0)}function gt(e){let t=s;t.type!==te&&(g.inside&&oe(g.hole),g.press=null,fe(),pe=t.x,me=t.z,t.type===`gauze`&&f.reset(),te=t.type,t.y=1.65,t.reaction=t.press=0,W=!1),t.type!==`needle`&&(g.dent.z*=Math.exp(-e*14)),t.press+=(+!!t.down-t.press)*(1-Math.exp(-e*(t.down?6:14))),t.type===`needle`?function(e){let t=s,r=y1.axis,a=g.dent,c=(t,n)=>{a.z+=(t-a.z)*(1-Math.exp(-e*n))};if(t.load=0,g.press){{let t=s,n=g.press,r=y1.axis;if(n.d=t.down?n.d+e*(.55+1.1*t.force)*Math.min(1,t.press*1.6):n.d-e*2.5,!t.down&&n.d<=0||Math.hypot(t.x-n.x,t.z-n.z)>.25)g.press=null,g.s=0;else{g.s=Math.max(0,n.d),i.sample(n.u,n.v,V);for(let e=0;e<3;e++)g.tip[e]=V[e]-r[e]*g.s;g.tip[1]-=n.sunk,t.y=g.tip[1],t.reaction=.03+.6*g.s,g.dent.u=n.u-r[0]*g.s,g.dent.v=n.v,g.dent.z=r[1]*g.s,n.d>=.24&&(ae(n.u,n.v),g.jab=.05)}}return}if(!g.inside){c(0,14);let n=F(t.x,t.z),r=p?.skewered?.24*Math.min(1,.4+t.force):0,a=t.down?n-r:Math.max(i.height(t.x,t.z),0)+1.15;t.y+=C2(a-t.y,e*(r&&t.y<=n?1.2:9)),g.tip[0]=t.x,g.tip[1]=t.y,g.tip[2]=t.z,t.reaction=0,t.down&&t.y<n+.01&&function(){let e=i.material(s.x,s.z,H),t=e[0],n=e[2];if(p?.covers(t,n))return;ie(s.x,s.y+.06,s.z);let r=M.floor(t,n);g.s=0,r<-.12||u.holes.some(e=>Math.hypot(e.u-t,e.v-n)<.08)?ae(t,n):g.press={u:t,v:n,x:s.x,z:s.z,sunk:-r,d:0}}();return}let l=g.hole;g.jab-=e,g.s=t.down?Math.min(y1.max,g.s+e*(g.jab>0?4:(.25+1.5*t.force)*Math.min(1,t.press*1.6))):Math.max(0,g.s-e*2.2),i.sample(l.u,l.v,V);for(let e=0;e<3;e++)g.tip[e]=V[e]-r[e]*g.s;g.tip[1]-=l.sunk,t.y=g.tip[1],t.reaction=.03+.22*g.s,a.u=l.u,a.v=l.v,t.down?c(.045,26):c(-.13*ry(0,.25,g.s),18),u.widen(l,t.down?y1.radius(g.s):Math.max(y1.radius(g.s),.75*l.max)),t.down&&function(e){if(e.depth<.12||se(e.u,e.v)<.2)return;let t=i.material(s.x,s.z,H),r=t[0],a=t[2],[c,l]=g.dragged||[e.u,e.v];Math.hypot(r-c,a-l)<.4||(g.dragged=[r,a],u.rip(c,l,Math.atan2(a-l,r-c)),o.trauma=Math.min(1,o.trauma+.07),mt([c,l],.012),n.volume&&Math.hypot(c,l)<n.sac.rx&&!o.torn&&(o.open=o.torn=!0))}(l);let d=g.s*r[1];d>l.depth&&(o.trauma=Math.min(1,o.trauma+(d-l.depth)*.06)),l.depth=Math.max(l.depth,d),l.lesion&&d>=x2&&!o.open&&(o.open=!0),!t.down&&g.s===0&&(t.y=V[1]-l.sunk,oe(l))}(e):t.type===`scalpel`?function(e){let t=s,n=i.height(t.x,t.z),r=.15+.45*t.force;t.load=0;let a=t.down?n-r*Math.min(1,t.press*1.4):Math.max(n,0)+.9;t.y+=C2(a-t.y,e*9);let o=t.x-pe,l=t.z-me,d=Math.hypot(o,l);t.down&&p?.slice(pe,me,t.x,t.z,t.y),pe=t.x,me=t.z;let f=t.x-he,m=t.z-ge,h=Math.hypot(f,m);h>.09&&(_e=Math.atan2(m,f),he=t.x-f/h*.09,ge=t.z-m/h*.09);let g=_e-c.angle;c.angle+=Math.atan2(Math.sin(g),Math.cos(g))*Math.min(1,e*24),c.speed+=(d/e-c.speed)*Math.min(1,e*12);let _=n-t.y;if(t.reaction=t.down&&_>0?.04+.25*_:0,!t.down){fe();return}if(_<.04)return;let v=i.material(t.x,t.z,H),y=v[0],b=v[2];if(!c.cut){let e=Math.cos(c.angle)*.13,n=Math.sin(c.angle)*.13;c.cut=u.incise(y-e,b-n,_,U),u.slice(c.cut,y+e,b+n,_,U),ve=[y,b];let r=Math.cos(c.angle)*.13,i=Math.sin(c.angle)*.13;p?.slice(t.x-r,t.z-i,t.x+r,t.z+i,t.y),le(c.cut,[...c.cut.points.keys()],_);return}if(ve){if(Math.hypot(y-ve[0],b-ve[1])<.15){u.deepen(c.cut,_);let e=Math.cos(c.angle)*.13,n=Math.sin(c.angle)*.13;p?.slice(t.x-e,t.z-n,t.x+e,t.z+n,t.y),_>=ce&&!c.cut.deep.includes(!0)&&le(c.cut,[...c.cut.points.keys()],_);return}u.restart(c.cut,...ve),le(c.cut,[0],_),ve=null}let x=u.slice(c.cut,y,b,_,U);le(c.cut,x,_),_>=ce&&c.cut.points.length<4&&le(c.cut,[...c.cut.points.keys()],_)}(e):(t.down?W=!1:t.press>.05&&a.free&&t.type!==`gauze`?W=!0:W&&t.y>1.65&&!a.threads.length&&!a.carrying&&(W=!1),l.move(e,W))}let _t=a.track(new Float32Array(a.x.length)),vt=a.track(new Float32Array(a.x.length)),yt=0,bt=null,xt=0;function St(){if(!m||m.hidden||m.nicked||u.radius()>.01&&G()<.5)return u.exit(G());let e=m.socket||m.r;if(m.prime>0){let e=G()*2*Math.PI,t=m.r*1.2*Math.sqrt(G());return[m.u+Math.cos(e)*t,m.v+Math.sin(e)*t,m.r*.8]}let t=m.seed+9*o.emitted+(G()-.5)*1.1,n=m.free?e*.5*Math.sqrt(G()):m.r+Math.max(0,e-m.r)*(.05+.35*G());return[m.u+Math.cos(t)*n,m.v+Math.sin(t)*n,m.r*.8]}function Ct(e){yt=e;for(let t of[0,2]){let i=t===0?`debt`:`bloodDebt`,s=t===0?!o.left&&!o.leaked:!o.bleed;if(t===2&&o.left<=.03&&o.bloodDebt>0){bt??=St(),J(1e3,bt[0],bt[1],o.bloodDebt,0)&&(o.bloodDebt=0),++xt>90&&(xt=0,bt=null);continue}let c=o.torn?gv:.0042;for(;o[i]>=c||s&&o[i]>1e-10;){let s=ee++*2.39996,l=Math.sqrt(G())*n.channel*.76,d=Math.cos(s)*l,f=Math.sin(s)*l,p=-n.sac.y-n.sac.ry*.68,[m,h,g]=o.torn&&e<.35&&u.sweep(ee>>2)||St(),v=t===0&&_?_.take(m,h,Math.min(o[i],c)):-1,y=v>=0,b=p,x=d,S=f;if(y){let[e,t,n]=_.where(v);x=e,S=n,b=Math.min(.6,t)}if(r.map(x,-b,S,H),y)a.x.set(H,3*v),a.wake(v);else{if((v=a.add(H[0],H[1],H[2],t))<0)return;a.volume[v]=Math.min(o[i],c)}let C=Math.min(g,.1);vt[3*v]=m+(G()-.5)*C,vt[3*v+2]=h+(G()-.5)*C,a.held[v]=2,a.depth[v]=b,_t[3*v]=x,_t[3*v+2]=S,o[i]-=a.volume[v],t===2&&(a.body[v]=o.left>.03?.6:0)}}}function wt(e){if(!o.open||!n.volume||!a.count)return;let t=Math.max(.75,yt/(Math.PI*n.channel**2));r.map(0,0,0,V);let s=2*Math.PI*o.emitted/n.volume,c=o.torn?.96:.1,l=c*(-.8-.96*Math.sin(s*1.6+.32)),u=c*(.42*Math.cos(s*1.3)+.23);for(let s=0;s<a.count;s++){let c=s*3;if(a.held[s]===2){let i=a.depth[s]-=e*t,d=ry(-n.sac.y-n.sac.ry*.68,.04,i),f=_t[c]+(vt[c]-_t[c])*d,p=_t[c+2]+(vt[c+2]-_t[c+2])*d;if(a.kind[s]===2){let e=1.05+_t[c]*7,t=Math.min(n.channel*.84,o.orifice*.6);f+=d*Math.cos(e)*t,p+=d*Math.sin(e)*t}r.map(f,Math.min(0,-i),p,H),a.x[c]=H[0],a.x[c+1]=H[1]+Math.max(0,-i),a.x[c+2]=H[2],a.v[c+1]=t,a.kind[s]===0&&i<0&&(a.v[c]=t*l,a.v[c+2]=t*u);let m=-S(f,p);m>.12&&i<=m-.09?(a.held[s]=0,a.v[c]=a.v[c+1]=a.v[c+2]=0):i<=-.16&&(a.held[s]=0)}else if(yt>.02&&!a.held[s]&&!a.attached[s]){let r=a.x[c]-V[0],d=a.x[c+2]-V[2],f=a.x[c+1]-V[1],p=Math.max(0,f),m=((r-.42*p*l)**2+(d-.42*p*u)**2)/(4.5*n.channel**2)+p*p/.45;if(a.kind[s]===2&&o.bleed>0&&r*r+d*d<n.sac.rx**2){let e=a.x[c+1]-i.height(a.x[c],a.x[c+2]),t=Math.sqrt(r*r+d*d)||1e-6,l=Math.min(5,o.bleed/(.08*t))*ry(.48,.12,e)*ry(n.sac.rx,.74*n.sac.rx,t)*(1-a.clot[s]);if(l>.25){a.wake(s),a.v[c]=r/t*l,a.v[c+2]=d/t*l;continue}}if(a.kind[s]===0&&yt>.16&&p>.07){let t=ry(.07,.43,p)*ry(1.85,.85,Math.sqrt(r*r+d*d)),i=Math.min(2.1,p*1.9),o=yt*e*t/(Math.PI*(.61*n.scale)**2);a.x[c]+=o*(l*.64-.38*i),a.x[c+1]-=o*.3*i,a.x[c+2]+=o*u*.75,a.wake(s)}if(m<1){a.wake(s);let e=(1-m)*t/Math.sqrt(1+l**2+u**2);a.v[c+1]=Math.max(a.v[c+1],e);let n=e*ry(.03,.28,p);a.v[c]+=(n*l-a.v[c])*.78,a.v[c+2]+=(n*u-a.v[c+2])*.78}}}}let Tt=a.track(new Float32Array(a.kind.length)),Et=a.track(new Float32Array(a.kind.length)),en=a.track(new Uint8Array(a.kind.length)),tn=0;function nn(e){if(d.step(e),(tn+=e)<.05)return;let t=tn;tn=0;let n=!1;for(let e=0;e<a.count;e++){let r=3*e,o=a.kind[e];if(!(o!==1&&!a.held[e]&&(a.contact[e]&1||a.x[r+1]-i.height(a.x[r],a.x[r+2])<.14))){en[e]=0;continue}if(i.material(a.x[r],a.x[r+2],H),S(H[0],H[2])<-.03){if(en[e]=0,a.volume[e]>.0085*.1){let t=d.coat(H[0],H[2],a.volume[e]*.25,a.pigment[e],.12,a.clot[e]*.8);t&&a.drain(e,t)}continue}let s=H[0],c=H[2],l=o===2,u=(1-a.clot[e])*(l?1:.12+a.pigment[e]*.3),f=en[e]?Math.hypot(s-Tt[e],c-Et[e]):0,p=Math.min(.5,(.07*t+Math.min(.4,f*.8))*u);if(p>5e-4&&a.volume[e]>0){let t=a.clot[e]*.8,r=a.volume[e]*p,i=d.add(s,c,r,a.pigment[e],.1,t);f>.07&&(i+=d.add((s+Tt[e])/2,(c+Et[e])/2,r-i,a.pigment[e],.09,t)),a.drain(e,Math.min(a.volume[e],i)),a.volume[e]<.0085*.05&&(n=!0)}Tt[e]=s,Et[e]=c,en[e]=1}n&&a.remove((e,t,n,r)=>{if(a.volume[r]>=.0085*.05||a.kind[r]===1||a.held[r])return!1;i.material(e,n,H);let o=a.volume[r]-d.add(H[0],H[2],a.volume[r],a.pigment[r],.2,a.clot[r]);return o>1e-9?(a.volume[r]=o,!1):!0})}let rn=s.x,X=s.z;function an(e){let t=s,n=C2(t.x-rn,.3),r=C2(t.z-X,.3);if(rn=t.x,X=t.z,!t.down||!(t.reaction>.02)||t.type!==`loop`&&t.type!==`fingers`||Math.abs(n)+Math.abs(r)<1e-4)return;i.material(t.x,t.z,H);let a=H[0],o=H[2],c=t.gap/2+b0*.8;d.wipe(a,o,t.type===`loop`?y0.R+.3:c+1,n,r,e,!1,t.type===`loop`?(e,t)=>Math.abs(Math.hypot(e-a,t-o)-y0.R)<.28:(e,n)=>{let[r,i]=x0(t.yaw||0,e-a,n-o);return Math.hypot(Math.abs(r)-c,i)<.95})}let Z=a.track(new Float32Array(a.kind.length)),on=s.x,sn=s.z;function cn(e){let t=s,n=C2((t.x-on)/e,24),r=C2((t.z-sn)/e,24);if(on=t.x,sn=t.z,t.type!==`gauze`||!t.down)return;i.material(t.x,t.z,H);let o=H[0],c=H[2],[l,u]=d.wipe(o,c,2,n*e,r*e,e*(.4+.6*t.press),t.press>.3,(e,t)=>Math.abs(e-o)<2&&Math.abs(t-c)<2,(e,t,n,r)=>f.deposit(e-o,t-c,n,r));if(t.absorbed+=l,t.absorbedBlood+=u,!a.count)return;let p=!1;for(let i=0;i<a.count;i++){let o=i*3,s=a.x[o],c=a.x[o+1],l=a.x[o+2];if(a.held[i]||Math.abs(s-t.x)>2||Math.abs(l-t.z)>2||c<t.y-.6)continue;let u=a.kind[i]===2;Z[i]+=e*(u?3.7:1.9)*(.62+.65*t.press),Z[i]>.34+.65*(i*.618%1)?(Z[i]=2,p=!0):Math.abs(n)+Math.abs(r)>.01&&(a.wake(i),a.v[o]=n*.72,a.v[o+2]=r*.72)}p&&a.remove((e,n,r,i)=>{if(Z[i]<2)return!1;t.absorbed+=a.volume[i],a.kind[i]===2&&(t.absorbedBlood+=a.volume[i]);let o=a.kind[i]===2?1:Math.max(0,Math.min(1,(hv[0][1]-a.col[3*i+1])/(hv[0][1]-hv[2][1])));return f.deposit(e-t.x,r-t.z,a.volume[i],o,0),!0})}let ln=[],un=[],dn=!1,fn=0,pn=[[0,.14,36,.36],[.3,.12,29,.22],[.6,.1,21,.13]];function mn(){dn=!0;let[e,t]=St(),n=s.yaw||0,r=s.type===`fingers`?Math.atan2(Math.cos(n),Math.sin(n))+(G()<.5?Math.PI:0):G()*2*Math.PI;for(let[n,i,a,o]of pn)un.push({u:e,v:t,wait:n+.04*G(),time:i,age:0,owed:0,volume:o,speed:a*(.85+.3*G()),aim:r+(G()-.5)*.7,rise:.9+.25*G(),id:++fn})}function hn(e){for(let t=un.length-1;t>=0;t--){let n=un[t];if(n.wait>0){n.wait-=e;continue}let r=Math.min(e,n.time-n.age)/n.time;n.age+=e,n.owed+=n.volume*r;let s=0,c=0,l=[];for(;_&&n.owed>.0085*.4&&o.left>.0085;){let e=_.take(n.u,n.v,Math.min(n.owed,gv));if(e<0)break;let t=a.volume[e];s+=t,c+=t*a.runny[e],n.owed-=t,a.held[e]=9,l.push(e),o.left=Math.max(0,o.left-t),o.emitted+=t}if(l.length&&a.remove((e,t,n,r)=>a.held[r]===9),s>0){let e=Math.min(1,n.age/n.time),t=n.speed*(1-.45*e),r=n.aim+.16*Math.sin(e*7+n.id),a=Math.cos(n.rise)*t,o=i.sample(n.u,n.v,[0,0,0]);ln.push({x:o[0],y:o[1]+.08,z:o[2],volume:s,runny:c/s,jet:n.id,vx:Math.cos(r)*a,vy:Math.sin(n.rise)*t,vz:Math.sin(r)*a})}n.age>=n.time&&un.splice(t,1)}}function gn(e){for(let t=ln.length-1;t>=0;t--){let n=ln[t],r=n.y;n.vy-=260*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e;let i=l.solidAt(n.x,n.z);r<=i&&n.y>i&&(n.y=i-.02,n.vy=Math.min(0,n.vy),n.vx*=.4,n.vz*=.4);let s=F(n.x,n.z)+.09;if(n.vy<0&&n.y<=s){let e=Math.max(1,Math.round(n.volume/gv)),r=Math.hypot(n.vx,n.vz)||1;for(let t=0;t<e;t++){let i=(t-(e-1)/2)*.09,s=n.x+n.vx/r*i,c=n.z+n.vz/r*i,l=a.add(s,F(s,c)+.09,c,0);l<0?o.left+=n.volume/e:(a.volume[l]=n.volume/e,a.runny[l]=n.runny,a.tint(l))}ln.splice(t,1)}}}let _n=0,vn=0,yn={immersed:q,field:M,floorAt:F,syncField:z,cavity:_,sunk:T,steep:function(e,t){return m?.socket?(i.material(e,t,w),Math.hypot(w[0]-m.u,w[2]-m.v)<h0.reach*m.socket):!1},opening:C,bedAt:S,filled:x,spec:n,tissue:r,grid:i,goo:a,les:o,tool:s,flying:ln,wounds:u,smear:d,pad:f,coat:h,comedones:p,needle:g,blade:c,strings:D,tethers:Ce,bead:O,step:function(e){if(!(e>0))return;let t=Math.max(1,Math.min(3,Math.round(e*180))),c=e/t;for(let e=0;e<t;e++){U+=c,gt(c);let f=n.volume?o.left/n.volume:1;if(r.setFill(n.volume?Math.min(1,f+.85*o.leaked/n.volume):f),r.step(f,l.project,c),e===t-1&&(i.update(),l.trim()),m){if(m.hidden&&(o.open||o.torn)&&!g.inside){let e=o.lanced&&!o.burst&&!o.torn;if(e&&!m.nick&&p.pressed(m)&&(o.burst=!0),e&&m.nick&&!o.burst)p.nicked(m);else if((!e||o.burst)&&(p.reveal(m,!!o.burst),u.seal(m.u,m.v,1.8*m.r),o.burst)){let e=Math.min(o.left,.015);o.left-=e,o.emitted+=e,o.debt+=e}}!m.hidden&&!m.nicked&&o.emitted>j&&o.left>.02&&yt>.01&&s.type!==`gauze`&&(o.left-=d.coat(m.u,m.v,Math.min(o.left,.02*c),0,m.socket||m.r)),j=o.emitted,o.plugged=!m.free,o.seep=m.socket?m.free?.6:m.prime>0?0:.12:.35;let e=m.prime>0,t=e?m.prime:m.free&&m.socket?o.surge:0;if(t>0&&!m.hidden&&p.pressed(m)){let n=Math.min(o.left,t,(e?.09:.13)*c);o.left-=n,o.emitted+=n,o.debt+=n;let r=o.left>1e-6?t-n:0;e?m.prime=r:o.surge=r}if(m.socket){let e=1-Math.max(0,Math.min(1,o.left/n.volume)),t=h0.depth*m.socket*m.lip+.035;m.fill+=(Math.max(t,.05+(m.depth-.05)*e**1.5)-m.fill)*Math.min(1,c*8),(Math.abs(m.fill-_n)>.006||Math.abs(m.tear-vn)>.02)&&(_n=m.fill,vn=m.tear,a.stir())}}ay(c,U,n,r,o,s,Ct),ht(c),pt(c),B.loose=o.open?ry(.05,.6,yt):0,o.torn&&!dn&&mn(),hn(c),it(c),xe(c),de(c),Se(c),gn(c),wt(c),_?.step(c),E(),p?.step(c),h?.step(c),cn(c),an(c),nn(c),a.count&&a.step(c,B),l.settled(),nt(c)}f.settle(),z()},balance:function(){let e={inside:o.left+o.debt+o.bloodDebt+o.leaked,outside:0,tools:0,absorbed:s.absorbed,initial:n.volume+a.addedVolume,suppliedBlood:o.blood+k};for(let t of D)e.tools+=t.volume;for(let t of Ce)e.tools+=t.volume;e.tools+=O.volume;for(let t of u.holes)e.inside+=t.debt;for(let t of u.cuts)for(let n of t.owe)e.inside+=n||0;e.inside+=Y;for(let t of ln)e.outside+=t.volume;e.outside+=d.volume+(h?.volume??0);for(let t=0;t<a.count;t++)a.held[t]!==3&&(e[a.held[t]===2?`inside`:a.attached[t]?`tools`:`outside`]+=a.volume[t]);return e},ceiling:l.ceiling,solid:l.solidAt,gravity:B.gravity,get time(){return U},HALF:7};return yn}var T2=new Z;function E2(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;T2.copy(t),T2[r]=0,T2.normalize();let l=.5*o/(o+s),u=1-T2.angleTo(e)/c;return Math.sign(T2[n])===1?u*l:s/(o+s)+l+l*(1-u)}var e4=class e extends Ts{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new Z,c=new Z,l=new Z(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new Z,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=E2(m,c,`z`,`y`,i,n),f[a+1]=1-E2(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-E2(m,c,`z`,`y`,i,n),f[a+1]=1-E2(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-E2(m,c,`x`,`z`,i,e),f[a+1]=E2(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-E2(m,c,`x`,`z`,i,e),f[a+1]=1-E2(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-E2(m,c,`x`,`y`,i,e),f[a+1]=1-E2(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=E2(m,c,`x`,`y`,i,e),f[a+1]=1-E2(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},t4=e=>Math.min(1,Math.max(0,e)),n4=(e,t,n)=>e+(t-e)*n;function r4(e=1536){let t=hy(),n=_y(t),r=n.noise,i=new Uint8ClampedArray(e*e*4),a=new Uint8ClampedArray(e*e*4),o=new Float32Array(e*e),s=14/e;for(let c=0;c<e;c++)for(let l=0;l<e;l++){let u=l*s,d=c*s,f=c*e+l,p=4*f,{hue:m,blush:h,patches:g,fine:_,furrow:v,net:y,d1:b}=n.at(u,d),x=t()-.5,S=r(u*.86-1,d*.86+41)+.65*g+.35*_,C=_*8+x*5+5*g-7*v-7*y+3*t4(.45-b),w=19*m+10*h+6*r(u*7,d*7);i[p]=207+C+w*.44,i[p+1]=148+C+w+16*g,i[p+2]=129+C+w*.88+13*g,i[p+3]=255*(.53+.66*S-.29*v),o[f]=-.007*v-.0065*y+.0024*t4(.6-b)+.0038*_+.0012*x+.0022*r(u*32,d*32),a[p+3]=127+135*h+100*g+46*_}(function(e,t,n){let r=e/14;function i(a,o,s,c,l,u){for(let d=0;d<c;d++){s+=(n()-.5)*.85,a+=.022*Math.cos(s),o+=.022*Math.sin(s);let f=(.038+.035*l)*r,p=r*a,m=r*o,h=.14*l*Math.sin((d+.5)/c*Math.PI);for(let n=Math.max(0,Math.floor(m-f));n<=Math.min(m+f,e-1);n++)for(let r=Math.max(0,Math.floor(p-f));r<=Math.min(p+f,e-1);r++){let i=((r-p)**2+(n-m)**2)/(f*f);if(i>=1)continue;let a=(1-i)**3*h,o=(n*e+r)*4;t[o]+=a*3,t[o+1]-=a*52,t[o+2]-=a*37}u&&n()<.025&&i(a,o,s+(n()<.5?-1:1),25+n()*28,l*.56,!1)}}for(let e=0;e<75;e++){let t=n()*6.2832,r=e<18?.55+1.7*n():1.9+5.8*n();i(7+r*Math.cos(t),7+r*Math.sin(t),t+n()*2-1,50+n()*90,.42+.58*n(),!0)}})(e,i,t);let l=[],u=[];for(let n=0;n<1020;n++){let n=(t()*2-1)*7,c=(t()*2-1)*7,d=.032+.09*t()**2.3;if(n*n+c*c<.75||l.some(e=>(e.x-n)**2+(e.z-c)**2<(e.r+d+.12)**2))continue;l.push({x:n,z:c,r:d});let f=t()*6.2832,p=Math.cos(f),m=Math.sin(f),h=.66+.38*t(),g=t()>.73,_=.32+.61*t();!g&&t()<.29&&u.push({x:n,z:c,length:.26+t()**2*1.13,angle:.46+.6*r(n,c)+(t()-.5)*1.65,seed:t()});let v=d/s,y=(n+7)/s,b=(c+7)/s;for(let t=Math.max(0,Math.floor(b-2.3*v));t<=Math.min(e-1,b+2.3*v);t++)for(let n=Math.max(0,Math.floor(y-2.3*v));n<=Math.min(e-1,y+2.3*v);n++){let s=(n-y)/v,c=(t-b)/v,l=s*p+c*m,u=(c*p-s*m)/h,f=Math.sqrt(l*l+u*u)+.1*r(n*.16,t*.16);if(f>2.2)continue;let x=t*e+n,S=4*x,C=t4(1.18-f)**1.4,w=t4(1-((f-1.19)*1.32)**2)**2,T=g?t4(1.55-3.6*((l-.11)**2+(u+.08)**2)):0,E=d*(C*.68-T*.34);o[x]+=d*.064*w-E,a[S+2]=t4(E/.085)*255;let D=C*_*(d>.085?.8:.5),O=w*(5-2*u);i[S]=n4(i[S]-123*D+O,173+26*_,T*.78),i[S+1]=n4(i[S+1]-105*D+O,131+29*_,T*.78),i[S+2]=n4(i[S+2]-90*D+O,92+30*_,T*.78),i[S+3]+=70*w-165*C+190*T}}for(let n=0;n<260;n++){let a=t()*6.2832,c=(n<120?1+t()*1.6:1+t()*7)/s,l=e/2+c*Math.cos(a),u=e/2+c*Math.sin(a),d=(.025+.079*t()**2)/s,f=t()*6.2832,p=Math.cos(f),m=Math.sin(f),h=.29+.68*t();for(let t=Math.max(0,Math.floor(u-d));t<=Math.min(e-1,u+d);t++)for(let n=Math.max(0,Math.floor(l-d));n<=Math.min(e-1,l+d);n++){let a=((n-l)*p+(t-u)*m)/d,s=((n-l)*m-(t-u)*p)/d,c=h*t4((1-(a*a+3.1*s*s+r(n*.41,t*.41)*.62))*4)*(.51+.46*a),f=t*e+n,g=4*f;o[f]+=.016*c,i[g]+=30*c,i[g+1]+=40*c,i[g+2]+=20*c,i[g+3]*=1-c}}for(let t=0;t<o.length;t++){let n=127/(2*s);a[4*t]=128-n*((o[t+1]??0)-(o[t-1]??0)),a[4*t+1]=128-n*((o[t+e]??0)-(o[t-e]??0))}function d(t){let n=new as(new Uint8Array(t.buffer),e,e);return n.magFilter=c,n.minFilter=1008,n.generateMipmaps=!0,n.anisotropy=2,n.needsUpdate=!0,n}let f=d(i),p=d(a);return f.colorSpace=rt,{map:f,normalMap:p,roots:u}}var i4=[.6,.27,.21],a4=[.42,.055,.042],o4=[.22,.016,.012],s4=(e,t,n)=>Math.max(t,Math.min(n,e)),c4=(e,t,n)=>{let r=s4((n-e)/(t-e),0,1);return r*r*(3-2*r)},l4={round:[[0,.62],[.3,.593],[.54,.522],[.74,.42],[.88,.295],[.97,.15]],level:[[0,.26],[.34,.247],[.6,.214],[.8,.16],[.93,.09]],flat:[[0,.05],[.34,.05],[.62,.048],[.84,.042],[.95,.024]]},u4=[[.87,.42],[.55,.72],[0,.86]],d4=[0,.16,.32,.48,.63,.77,.89,.97],f4=d4.map(e=>[e,0]),p4=f4.slice().reverse(),m4=14+d4.length*2,h4=[1.8,1.58,1.4,1.25,1.13,1.05,1],g4=u0.slice(1,-1),_4=d0.slice(1,-1),v4=2+h4.length,y4=v4+g4.length,b4=v4+3,x4=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),S4=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function C4(e,t,n){return n?x4([.87,.57,.22],[.93,.7,.38],S4(0,.3,t)):e?x4([.028,.014,.006],[.17,.08,.022],S4(.25,.95,t)):x4(x4(x4([.045,.021,.008],[.4,.2,.048],S4(.08,.27,t)),[.66,.47,.19],S4(.24,.42,t)),[.83,.74,.5],S4(.42,.7,t))}function w4(e,t){let n=e-1,r=v0(e,t),i=new Set(r),a=new Map;for(let t of r){let r=t%n,o=t/n|0,s=o*e+r,c=s+1,l=s+e,u=l+1;o!==0&&i.has(t-n)||a.set(s,c),r!==n-1&&i.has(t+1)||a.set(c,u),o!==n-1&&i.has(t+n)||a.set(u,l),r!==0&&i.has(t-1)||a.set(l,s)}let o=[],s=a.keys().next().value;for(let e=s;o.length<2*a.size;e=a.get(e))o.push([e,e],[e,a.get(e)]);return{cells:r,loop:o}}function T4(e,t){let n=()=>{let e=new ao,t=m4*37,n=new Float32Array(t*3),r=new Float32Array(t*3),i=[];for(let e=0;e+1<m4;e++)for(let t=0;t<36;t++){let n=e*37+t,r=n+36+1;i.push(n,n+1,r,n+1,r+1,r)}return e.setAttribute(`position`,new _a(n,3).setUsage(ct)),e.setAttribute(`color`,new _a(r,3).setUsage(ct)),e.setAttribute(`normal`,new _a(new Float32Array(t*3),3).setUsage(ct)),e.setAttribute(`grain`,new _a(new Float32Array(t*4),4).setUsage(ct)),e.setAttribute(`gash`,new _a(new Float32Array(t*3),3).setUsage(ct)),e.setIndex(i),e},r=new bl({vertexColors:!0,roughness:.62,specularIntensity:.4,envMapIntensity:.2,side:2});r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 grain; attribute vec3 gash; varying vec3 vGrain; varying float vTorn; varying vec3 vGash;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGrain = grain.xyz; vTorn = grain.w; vGash = gash;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vGrain; varying float vTorn; varying vec3 vGash;
      float fleck(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      float grit(vec3 p) {
        vec3 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.0-15.0)+10.0);
        return mix(mix(mix(fleck(i), fleck(i+vec3(1,0,0)), f.x), mix(fleck(i+vec3(0,1,0)), fleck(i+vec3(1,1,0)), f.x), f.y),
          mix(mix(fleck(i+vec3(0,0,1)), fleck(i+vec3(1,0,1)), f.x), mix(fleck(i+vec3(0,1,1)), fleck(i+vec3(1,1,1)), f.x), f.y), f.z);
      }
      const mat3 TILT = mat3(0.00, 0.80, 0.60, -0.80, 0.36, -0.48, -0.60, -0.48, 0.64);`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 at = TILT * vGrain;
        // Мелкий слой гаснет, когда его зерно становится меньше пикселя.
        float near = clamp(1.6 - 34.0 * length(fwidth(vGrain)), 0.0, 1.0);
        float patchy = grit(at * 11.0 + 3.0), rough = mix(0.5, grit(TILT * at * 27.0 + 7.0), near);
        diffuseColor.rgb *= 0.74 + 0.34 * patchy + 0.18 * rough;
        diffuseColor.rgb *= 0.86 + 0.28 * grit(TILT * vGrain * 15.0 + 41.0);
        // Обрыв: сырое сало крупинками — светлые творожистые зёрна и тёмные
        // щербинки между ними.
        float curd = grit(at * 23.0 + 5.0), grain = mix(0.5, grit(TILT * at * 47.0 + 13.0), near);
        vec3 torn = diffuseColor.rgb * (0.45 + 0.75 * smoothstep(0.25, 0.75, curd) + 0.45 * grain);
        torn += vec3(0.2, 0.15, 0.06) * smoothstep(0.6, 0.82, grit(at * 31.0 + 11.0)) * grain;
        diffuseColor.rgb = mix(diffuseColor.rgb, torn, vTorn);
        // Восковые пятна ороговевшего сала.
        diffuseColor.rgb += vec3(0.022, 0.012, 0.003) * smoothstep(0.5, 0.85, grit(at * 19.0 + 19.0)) * (0.4 + 1.2 * rough);
        // Жёлтое сало под холодным небом уходит в болотный: комедону теплее.
        diffuseColor.rgb *= mix(vec3(1.0), vec3(1.14, 0.94, 0.86), vGash.z);
        // Щель лезвия: по краям светлое нутро, посередине чёрная щель.
        float away = abs(vGash.x) + 0.05 * (curd - 0.5);
        float face = vGash.y * (1.0 - smoothstep(0.12, 0.3, away));
        diffuseColor.rgb = mix(diffuseColor.rgb, (diffuseColor.rgb * 0.3 + mix(vec3(0.3, 0.16, 0.045), vec3(0.62, 0.48, 0.24), vGash.z)) * (0.6 + 0.5 * curd), face);
        diffuseColor.rgb *= 1.0 - 0.85 * vGash.y * (1.0 - smoothstep(0.03, 0.12, away));`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(0.52 + 0.3 * patchy, 0.3 + 0.4 * curd, vTorn) * mix(1.0, 0.62, vGash.z);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        vec3 crumbAt = TILT * vGrain * 30.0;
        vec3 crumb = vec3(grit(crumbAt), grit(crumbAt + 31.7), grit(crumbAt + 57.3)) - 0.5;
        float crumbNear = clamp(1.6 - 26.0 * length(fwidth(vGrain)), 0.0, 1.0);
        vec3 lumpAt = TILT * vGrain * 17.0;
        vec3 lumps = vec3(grit(lumpAt + 3.1), grit(lumpAt + 71.9), grit(lumpAt + 13.3)) - 0.5;
        normal = normalize(normal + mat3(viewMatrix) * (crumb * mix(0.42, 0.7, vTorn) + lumps * 0.8 * vTorn) * crumbNear);`)};let i=t=>(t.frustumCulled=!1,t.visible=!1,t.receiveShadow=!0,e.add(t),t),a=new ao,o=new ao,s=null,c=null,l=[],u=null,d=null,f=[],p=e=>{for(;f.length<=e;){let e=i(new rs(n(),r));e.castShadow=!0,f.push({mesh:e,piece:null,stamp:-1})}return f[e]};for(let e=0;e<14;e++)p(e);let m=new Float32Array(3),h=new Z,g=new Z,_=new Z,v=new Z,y=new Float32Array(126);function b(e,t){let n=e.pore,r=e.n,i=e.tornHead?f4:l4[n.face],a=e.tornTail?p4:u4,o=r+i.length+a.length,s=t.geometry,c=s.attributes.position.array,l=s.attributes.color.array,u=s.attributes.grain.array;d2(e,y);let d=e.slit,f=s.attributes.gash.array;for(let t=0;t<o;t++){let o=t<i.length?i[t]:t>=i.length+r?a[t-i.length-r]:null,s=t<i.length?-1:1,p=o&&(s<0?e.tornHead:e.tornTail),b=Math.max(0,Math.min(r-1,t-i.length)),x=3*b;h.fromArray(y,9*b),g.fromArray(y,9*b+3),_.fromArray(y,9*b+6);let S=(e.flat[Math.max(0,b-1)]+2*e.flat[b]+e.flat[Math.min(r-1,b+1)])/4,C=e.radius[b],w=o?o[0]:1,T=o?s*C*o[1]*(1-S):0,E=e.holes>0&&s<0&&o;E&&o[0]===0&&(T=C*Math.min(.9,.35+.2*e.holes)),m[0]=e.x[x]+h.x*T,m[1]=e.x[x+1]+h.y*T,m[2]=e.x[x+2]+h.z*T;let D=-h.z,O=h.x,k=Math.hypot(D,O);k<.2?(D=1,O=0):(D/=k,O/=k);let A=(e.from+b)/13,j=p?x4(C4(n.old,Math.min(1,A+.2),n.pale),n.pale?[.7,.55,.26]:n.old?[.1,.048,.014]:[.32,.2,.065],n.pale?.3:.75):C4(n.old,A,n.pale);for(let r=0;r<=36;r++){let a=r%36/36*2*Math.PI,y=Math.cos(a),x=Math.sin(a),k=y*C*w,A=x*C*w,M=(e.from+b)*n.step,N=M+T,P=1+(n.pale?.17*($(y*2.3+M*7+n.seed,x*2.3-M*5)-.5)+.13*($(M*13+e.id,n.seed)-.5):0)+.07*($(k*7+n.seed+M*1.5,A*7+M*2)-.5)*(p?1.1:1+.5*S),F=C*w*P,I=(g.x*y+_.x*x)*F,L=(g.y*y+_.y*x)*F,R=(g.z*y+_.z*x)*F;if(S>0){let e=I*D+R*O;I+=D*e*.55*S,R+=O*e*.55*S,L*=1-.72*S}let z=3*(t*37+r),B=1,V=1,H=0;if(d&&!p&&(H=1-S4(.7*d.deep,d.deep,Math.max(0,t-i.length)*n.step))>0){v.set(d.x,0,d.z).cross(h).normalize(),V=(I*v.x+L*v.y+R*v.z)/(C||1);let e=Math.abs(V),n=1-S4(0,.42,e),r=S4(0,.3,e)*(1-S4(.3,.85,e)),a=Math.sign(Math.round(V*1e4))*C*.04*r*H;if(I+=v.x*a,L+=v.y*a,R+=v.z*a,t<i.length){let e=Math.min(d.deep,.3*C)*n*H;I+=h.x*e,L+=h.y*e,R+=h.z*e}else{let e=1-.1*n*H;I*=e,L*=e,R*=e}}if(f[3*t*37+3*r]=V,f[3*t*37+3*r+1]=H,f[3*t*37+3*r+2]=+!!n.pale,p){let t=y*w,r=x*w,i=.3*($(t*1.6+e.id*1.7,r*1.6+n.seed)-.5)+.08*($(t*3+n.seed,r*3+e.id)-.5),a=.18*S4(.55,.95,w)*Math.max(0,$(y*2.2+e.id,x*2.2+n.seed)-.4),o=s*C*(1-S)*(i+a-.1*(1-w*w));I+=h.x*o,L+=h.y*o,R+=h.z*o,B=Math.max(.6,Math.min(1.25,1+1.7*(i+a-.04)))}let U=t<i.length&&!p&&n.face===`flat`?$(y*w*3.3+n.seed,x*w*3.3):0;c[z]=m[0]+I,c[z+1]=m[1]+L,c[z+2]=m[2]+R;let ee=z/3*4;u[ee]=k+n.seed,u[ee+1]=N,u[ee+2]=A,u[ee+3]=+!!p;let te=(t<i.length&&!p&&!n.pale?.68+.32*w*w:1)*(E?o[0]===0?.08:o[0]<.6?.35:1:1);l[z]=j[0]*te*B+.075*U,l[z+1]=j[1]*te*B+.045*U,l[z+2]=j[2]*te*B+.017*U}}s.setDrawRange(0,(o-1)*36*6),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=s.attributes.grain.needsUpdate=s.attributes.gash.needsUpdate=!0;for(let e=o;e<m4;e++)c.copyWithin(3*e*37,3*(o-1)*37,3*o*37);s.computeVertexNormals();let p=s.attributes.normal.array,b=e=>{let t=0,n=0,r=0;for(let i of e)t+=p[i],n+=p[i+1],r+=p[i+2];let i=1/(Math.hypot(t,n,r)||1);for(let a of e)p[a]=t*i,p[a+1]=n*i,p[a+2]=r*i};for(let e=0;e<o;e++)b([3*e*37,3*(e*37+36)]);for(let[e,t]of[[0,i[0]],[o-1,a[a.length-1]]])t[0]===0&&b(Array.from({length:37},(t,n)=>3*(e*37+n)))}let x=[0,0,0],S=(m4-1)*3+1;function C(e,t){if(e.coat)return e.coat;let n=new ao,r=S*37,a=[];for(let[e,t]of[[`position`,3],[`normal`,3],[`color`,3],[`media`,4]])n.setAttribute(e,new _a(new Float32Array(r*t),t).setUsage(ct));for(let e=0;e+1<S;e++)for(let t=0;t<36;t++){let n=e*37+t,r=n+36+1;a.push(n,r,n+1,n+1,r,r+1)}return n.setIndex(a),e.coat=i(new rs(n,t))}let w=new Float32Array(m4*16),T=new Float32Array(m4);function E(e,t,n,r,i){let a=e.pore,o=e.tornHead?f4:l4[a.face],s=n.drawRange.count/216+1,c=n.attributes.position.array,l=n.attributes.normal.array,u=t.geometry.attributes.position.array,d=t.geometry.attributes.color.array,f=t.geometry.attributes.media.array;i.pusColor(.35,x),x[1]*=.96,x[2]*=.86;for(let t=0;t<s;t++){let n=Math.max(0,Math.min(e.n-1,t-o.length));T[t]=(e.from+t-o.length)*a.step;for(let i=0;i<16;i++){let a=(i+1)%16,o=(i+16-1)%16;w[t*16+i]=(2*r.thickness(e,n,i)+r.thickness(e,n,a)+r.thickness(e,n,o)+r.thickness(e,Math.max(0,n-1),i)+r.thickness(e,Math.min(e.n-1,n+1),i))/6}}let p=!1,m=(s-1)*3+1;for(let e=0;e<m;e++){let t=Math.min(s-2,e/3|0),n=e/3-t,r=T[t]+(T[t+1]-T[t])*n;for(let i=0;i<=36;i++){let o=i%36/36,s=o*16,m=s|0,h=S4(0,1,s-m),g=(m+1)%16,_=(w[t*16+m]*(1-h)+w[t*16+g]*h)*(1-n)+(w[(t+1)*16+m]*(1-h)+w[(t+1)*16+g]*h)*n,v=Math.cos(o*2*Math.PI),y=Math.sin(o*2*Math.PI),b=$(v*1.4+a.seed,y*1.4+r*2.2)-.5,S=Math.max(0,Math.min(1,(_-.019-.018*b)/.022)),C=Math.sqrt(S*(2-S)),T=C*(.004+.55*_)-.012*(1-S4(0,.3,S));S>.3&&(p=!0);let E=e*37+i,D=3*(t*37+i),O=D+111;for(let e=0;e<3;e++){let t=-(l[D+e]*(1-n)+l[O+e]*n);u[3*E+e]=c[D+e]*(1-n)+c[O+e]*n+t*T}d.set(x,3*E),f[4*E]=.008+.075*C,f[4*E+1]=0,f[4*E+2]=0,f[4*E+3]=-.35}}if(t.visible=p,!p)return;t.geometry.setDrawRange(0,(m-1)*36*6);for(let e=m;e<S;e++)u.copyWithin(3*e*37,3*(m-1)*37,3*m*37);t.geometry.computeVertexNormals();let h=t.geometry.attributes.normal.array,g=e=>{let t=0,n=0,r=0;for(let i of e)t+=h[3*i],n+=h[3*i+1],r+=h[3*i+2];let i=1/(Math.hypot(t,n,r)||1);for(let a of e)h[3*a]=t*i,h[3*a+1]=n*i,h[3*a+2]=r*i};for(let e=0;e<m;e++)g([e*37,e*37+36]);for(let e of[0,m-1])g(Array.from({length:37},(t,n)=>e*37+n));for(let e of Object.values(t.geometry.attributes))e.needsUpdate=!0}let D=[0,0,0],O=[0,0,0],k=e=>e.free?0:Math.max(0,e.out-e.body.from*e.step);function A(e,t,n){let r=e.r0+.12;for(let i=0;i<5;i++){let a=e.u+(i===1?r:i===2?-r:0),o=e.v+(i===3?r:i===4?-r:0);t.sample(a,o,O),n.set(O,3*i)}n[15]=m0(e),n[16]=e.depth,n[17]=k(e),n[20]=e.lip*.1;let i=e.free?0:3*Math.max(0,Math.min(e.body.n-1,Math.round((e.out+e.lift)/e.step-e.body.from)));return n[18]=e.free?0:e.body.x[i],n[19]=e.free?0:e.body.x[i+2],n}function j(e,t,n,r){let{position:i,normal:a,uv:o,raw:s}=u,c=i.array,l=e.loop.length,d=n.out,f=m0(t),p=t.socket>0,m=p?0:.3*f*S4(0,.18,k(t)),h=p?1:1-.05*S4(0,.12,k(t)),g=p?(e,n)=>p0(t,e,n):()=>1,_=null;if(!t.free&&!p){let e=t.body,n=Math.max(0,Math.min(e.n-1,(t.out+t.lift)/t.step-e.from)),r=n|0,i=Math.min(e.n-1,r+1),a=n-r;_=[e.x[3*r]*(1-a)+e.x[3*i]*a,e.x[3*r+2]*(1-a)+e.x[3*i+2]*a]}for(let r=0;r<y4;r++)for(let i=0;i<l;i++){let a=e.first+r*l+i,u=3*a,[v,y]=e.loop[i];if(r===0){for(let e=0;e<3;e++)c[u+e]=(d[3*v+e]+d[3*y+e])/2;continue}let b=e.angle[i]-e.skew[i]*Math.max(0,1-(r-1)/4),x=Math.cos(b),S=Math.sin(b),C=e.edge[2*i],w=e.edge[2*i+1],T=Math.min(.8*f,.7*(Math.hypot(C-t.u,w-t.v)-f)),E,O,k=0,A=1,j=1;if(r<v4){A=h4[Math.max(0,r-2)];let e=f*h*(1+(g(x,S)-1)*S4(1.5,1,A))+T*(A-1)/.8;j=e,E=t.u+x*e,O=t.v+S*e,r===1&&(E=(E+C)/2,O=(O+w)/2,A=3),k=A<h0.reach?.006*(A===1)+g0(A)*f*t.lip:0}else{let[e,n]=(p?_4:g4)[r-v4],i=1+.3*n*($(x*2.3+t.seed+r,S*2.3+t.seed)-.5),a=f*e*h*i*(1+(g(x,S)-1)*(1-n));j=a,E=t.u+x*a,O=t.v+S*a;let o=h0.depth*f*t.lip;k=.006+o+n*Math.max(.02,t.depth-o)}n.sample(E,O,D);let M=A<2.2?Math.exp(-(((A-1.16)/.3)**2)):0,N=_&&r>1?1-S4(1.04,1.6,A):0;N>0&&(D[0]+=(_[0]+x*j-D[0])*N,D[2]+=(_[1]+S*j-D[2])*N),c[u]=D[0],c[u+1]=D[1]-k+m*M,c[u+2]=D[2],o.array[2*a]=E/14+.5,o.array[2*a+1]=O/14+.5,s.array[2*a+1]=Math.max(0,k-.006),s.array[2*a]=p?-2:2}let v=e.first+y4*l;n.sample(t.u,t.v,D),c[3*v]=D[0],c[3*v+1]=D[1]-.006-t.depth,c[3*v+2]=D[2],s.array[2*v+1]=t.depth,s.array[2*v]=p?-2:2;let y=v+1,b=a.array;b.fill(0,3*e.first,3*y);for(let t of[e.skin,e.wall])for(let e=0;e<t.length;e+=3){let n=3*t[e],r=3*t[e+1],i=3*t[e+2],a=c[r]-c[n],o=c[r+1]-c[n+1],s=c[r+2]-c[n+2],l=c[i]-c[n],u=c[i+1]-c[n+1],d=c[i+2]-c[n+2],f=o*d-s*u,p=s*l-a*d,m=a*u-o*l;for(let e of[n,r,i])b[e]+=f,b[e+1]+=p,b[e+2]+=m}for(let t=e.first;t<y;t++){let n=3*t;if(t<e.first+l){let[i,a]=e.loop[t-e.first];for(let e=0;e<3;e++)b[n+e]=r[3*i+e]+r[3*a+e]}let i=1/(Math.hypot(b[n],b[n+1],b[n+2])||1);b[n]*=i,b[n+1]*=i,b[n+2]*=i}for(let t of[i,a,o,s])t.addUpdateRange(e.first*t.itemSize,(y-e.first)*t.itemSize)}let M=new Float32Array(21),N=null,P=null,F=null,I=()=>N?.list.map(e=>+!!e.hidden).join(``)??``;return{load:function(n,r){for(let e of f)e.mesh.visible=!1,e.piece=null,e.coat&&(e.coat.visible=!1);F=r,t.uPoreReach.value=0;for(let e of t.uPore.value)e.set(0,0,0,0);l=[],s&&(s.visible=c.visible=!1),N=n.comedones,n.comedones&&function(e,t){let n=e.grid.M,r=14/(n-1);l=[];let f=0;for(let t of e.comedones.list){let{cells:e,loop:i}=w4(n,t),a=i.length,o=new Float32Array(2*a),s=new Float32Array(a),c=new Float32Array(a+1);i.forEach(([e,t],i)=>{o[2*i]=(e%n+t%n)/2*r-7,o[2*i+1]=((e/n|0)+(t/n|0))/2*r-7});for(let e=1;e<=a;e++)c[e]=c[e-1]+Math.hypot(o[e%a*2]-o[2*e-2],o[e%a*2+1]-o[2*e-1]);let u=0,d=0;for(let e=0;e<a;e++){let n=Math.atan2(o[2*e+1]-t.v,o[2*e]-t.u)-2*Math.PI*c[e]/c[a];u+=Math.sin(n),d+=Math.cos(n)}let p=Math.atan2(u,d),m=new Float32Array(a);for(let e=0;e<a;e++){s[e]=p+2*Math.PI*c[e]/c[a];let n=s[e]-Math.atan2(o[2*e+1]-t.v,o[2*e]-t.u);m[e]=Math.atan2(Math.sin(n),Math.cos(n))}let h=[],g=[],_=f;for(let e=0;e<a;e+=2){let t=_+e,n=_+(e+2)%a,r=_+a+e,i=_+a+e+1,o=_+a+(e+2)%a;h.push(t,r,i,t,i,n,n,i,o)}for(let e=1;e+1<y4;e++)for(let n=0;n<a;n++){let r=_+e*a+n,i=_+e*a+(n+1)%a;(e+1<(t.span?v4:b4)?h:g).push(r,r+a,i,i,r+a,i+a)}let v=_+y4*a;for(let e=0;e<a;e++)g.push(_+(y4-1)*a+e,v,_+(y4-1)*a+(e+1)%a);l.push({cells:e,loop:i,edge:o,angle:s,skew:m,first:_,skin:h,wall:g,at:new Float32Array(21),stamp:!1}),f=v+1}let p=(e,t=Float32Array)=>new _a(new t(f*e),e).setUsage(ct);u={position:p(3),normal:p(3),uv:p(2),raw:p(2)};for(let[t,n]of l.entries()){let r=e.comedones.list[t],i=n.loop.length,a=u.uv.array,o=u.raw.array;for(let e=0;e<i;e++)a[2*(n.first+e)]=n.edge[2*e]/14+.5,a[2*(n.first+e)+1]=n.edge[2*e+1]/14+.5;let s=n.first+y4*i;a[2*s]=r.u/14+.5,a[2*s+1]=r.v/14+.5;for(let e=n.first;e<=s;e++)o[2*e]=2}for(let[e,t]of[[a,{uv:`uv`,raw:`raw`}],[o,{uv:`raw`,skin:`uv`}]]){e.dispose();for(let t of[`position`,`normal`])e.setAttribute(t,u[t]);for(let[n,r]of Object.entries(t))e.setAttribute(n,u[r])}s||(s=i(new rs(a,t.skin)),c=i(new rs(o,t.wall))),d=null}(n,r),(P??=function(e,t){let n=(e,t)=>new _a(new Float32Array(e*t),t).setUsage(ct),r=1274,i={position:n(r,3),normal:n(r,3),uv:n(r,2),raw:n(r,2)},a={position:n(r,3),normal:n(r,3),color:n(r,3)},o={position:n(819,3),normal:n(819,3),color:n(819,3)},s=[],c=[],l=[],u=[],d=[];for(let e=0;e<7;e++){let t=e*14*13,n=(e,n)=>t+e*13+n;for(let e=0;e+1<14;e++)for(let t=0;t+1<13;t++){let r=n(e,t);s.push(r,r+13,r+1,r+1,r+13,r+13+1),c.push(r,r+1,r+13,r+1,r+13+1,r+13)}for(let e=0;e<14;e++)u.push(n(e,0)),d.push(n(e,1));for(let e=1;e<13;e++)u.push(n(13,e)),d.push(n(12,e));for(let e=12;e>=0;e--)u.push(n(e,12)),d.push(n(e,11));for(let t=0;t+1<39;t++)for(let n=0;n+1<3;n++){let r=(e*39+t)*3+n,i=r+3;l.push(r,i,r+1,i,i+1,r+1)}}let f=(e,t,n)=>{let r=new ao;for(let[n,i]of Object.entries(t))r.setAttribute(n,e[i]);return r.setIndex(n),r},p=new bl({vertexColors:!0,roughness:.36,specularIntensity:.55,envMapIntensity:.16,side:2});p.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal *= faceDirection;`)};let m={position:`position`,normal:`normal`,color:`color`},h=new rs(f(i,{position:`position`,normal:`normal`,uv:`uv`},s),t.skin),g=new rs(f(a,m,c),p),_=new rs(f(o,m,l),p),v={position:n(193,3),normal:n(193,3),color:n(193,3),media:n(193,4)},y=[];for(let e=0;e<32;e++)y.push(192,(e+1)%32,e);for(let e=0;e+1<6;e++)for(let t=0;t<32;t++){let n=e*32+t,r=e*32+(t+1)%32;y.push(n,r,n+32,r,r+32,n+32)}let b=new rs(f(v,{position:`position`,normal:`normal`,color:`color`,media:`media`},y),t.pus);h.name=`lid`,g.name=`lidBack`,b.name=`lidPool`;for(let t of[h,g,_,b])t.frustumCulled=!1,t.receiveShadow=!0,t.visible=!1,e.add(t);let x=[0,0,0],S=[0,0,0],C=[0,0,0],w=new Float32Array(11),T=!1,E=0,D=(e,t)=>2*Math.PI*(t+.85*($(t%7*2.7+e.seed,3.1)-.5))/7+e.lean,O=(e,t,n)=>{let r=t%7;return(.055*($(n*4.5+r*7.3,e.seed+r)-.5)+.026*($(n*13+r*3.1,e.seed*2)-.5))*c4(0,.12,n)};function k(e,t,n,r,i){let a=e.array,o=t.array;for(let e=0;e<r;e++)for(let t=0;t<i;t++){let s=n+e*i+t,c=3*(n+Math.max(0,e-1)*i+t),l=3*(n+Math.min(r-1,e+1)*i+t),u=3*(n+e*i+Math.max(0,t-1)),d=3*(n+e*i+Math.min(i-1,t+1));for(let e=0;e<3;e++)S[e]=a[l+e]-a[c+e],C[e]=a[d+e]-a[u+e];let f=S[1]*C[2]-S[2]*C[1],p=S[2]*C[0]-S[0]*C[2],m=S[0]*C[1]-S[1]*C[0],h=1/(Math.hypot(f,p,m)||1);o[3*s]=f*h,o[3*s+1]=p*h,o[3*s+2]=m*h}}let A=new Float32Array(13),j=new Float32Array(13),M=[0,0,0],N=[new Float32Array(3),new Float32Array(3),new Float32Array(3),new Float32Array(3)];function P(e,t,n,r,i){for(let i=0;i<4;i++){let a=n+(i===2?.08:i===3?-.08:0),o=r+(i===0?.025:i===1?-.025:0);t.sample(e.u+Math.cos(a)*o,e.v+Math.sin(a)*o,x),N[i].set(x),N[i][1]-=g0(o/r*1.04)*e.socket*e.lip}for(let e=0;e<3;e++)S[e]=N[0][e]-N[1][e],C[e]=N[2][e]-N[3][e];let a=C[1]*S[2]-C[2]*S[1],o=C[2]*S[0]-C[0]*S[2],s=C[0]*S[1]-C[1]*S[0],c=(o<0?-1:1)/(Math.hypot(a,o,s)||1);i[0]=a*c,i[1]=o*c,i[2]=s*c}let F=(e,t,n,r,i,a)=>{for(let o=0;o<3;o++)e.color.array[3*t+o]=(n[o]+(r[o]-n[o])*i)*a},I=new Float32Array(11);return{update:function(e,t){let n=!!e&&!e.hidden&&!e.nicked&&e.socket>0;if(h.visible=g.visible=_.visible=n,b.visible=n&&e.fill<e.depth-.03,!n){T=!1,E=0;return}E=s4(E+(e.free?.04:-.04),0,1),t.sample(e.u,e.v,x),I.set([x[0],x[1],x[2],e.tear,e.socket,e.fill,e.lip,e.free?-1:e.out+e.lift]),t.sample(e.u+e.socket,e.v,x),I[8]=x[1],I[9]=e.free?0:e.body.x[0]+e.body.x[2],I[10]=E;let s=!T;for(let e=0;e<I.length&&!s;e++)s=Math.abs(I[e]-w[e])>.003;s&&(w.set(I),T=!0,function(e,t){let n=e.tear,s=e.socket,c=g0(1.04)*s*e.lip,l=Math.atan(-_0(1.04)*e.lip),f=e.body,p=e.free?0:e.out+e.lift,m=s4(Math.round(p/e.step-f.from),0,f.n-1),h=e.free?0:f.radius[m]*c4(-.14,.04,p),g=e.free?0:f.x[3*m]-t.sample(e.u,e.v,x)[0],_=e.free?0:f.x[3*m+2]-x[2];for(let r=0;r<7;r++){let a=D(e,r),o=D(e,r+1),u=o-a,d=n*(.7+.6*$(r*1.9+e.seed,8.4)),f=c4(0,.4,d),p=1.1*($(r*3.7+e.seed,1.6)-.5),m=.02+(.2+.22*$(r*5.1,e.seed))*f,v=1-.3*d;A.fill(0),j.fill(0);for(let n=0;n<14;n++){let y=n/13;for(let b=0;b<13;b++){let S=r*14*13+n*13+b,C=b/12,w=2*C-1,T=a+C*u,D=s*p0(e,Math.cos(T),Math.sin(T))*1.04,k=1-f*(.22*$(b*.9+r*4.7,e.seed)+.1*$(b*2.3+r,e.seed*3)),M=(1-m)*k,N=D*(1-M*y),P=D*M*v/13;if(n){let e=y-.5/13,t=Math.min(2.4,d*(.35+1.9*e)*(.8+.55*w*w+p*w)),n=t+(-d*(.2+.9*e)-t)*E-.7*l*(1-c4(0,.4,e));A[b]+=Math.cos(n)*P,j[b]+=Math.sin(n)*P}let F=(.004+.034*f*y)/Math.max(.06,N),I=a+O(e,r,y)/Math.max(.1,N)+F,L=o+O(e,r+1,y)/Math.max(.1,N)-F,R=L>I?I+(L-I)*C:(I+L)/2,z=Math.max(D-A[b],Math.min(h*1.08,D-.04)),B=c4(.4,1,y);t.sample(e.u+g*B+Math.cos(R)*z,e.v+_*B+Math.sin(R)*z,x);let V=.035*Math.sin(Math.PI*.5*y)*(1-c4(0,.5,d)),H=.022*f*y*($(y*6+r*2.9,C*5+e.seed)-.5);i.position.array.set([x[0],x[1]-c+j[b]+V+H+.004,x[2]],3*S);let U=I>L?R:T+(O(e,r,y)*(1-C)+O(e,r+1,y)*C)/Math.max(.1,N);i.uv.array[2*S]=(e.u+Math.cos(U)*N)/14+.5,i.uv.array[2*S+1]=(e.v+Math.sin(U)*N)/14+.5}}k(i.position,i.normal,r*14*13,14,13);for(let n=0;n<13;n++){let o=a+n/12*u;P(e,t,o,s*p0(e,Math.cos(o),Math.sin(o))*1.04,M);for(let e=0;e<3;e++){let t=3*(r*14*13+e*13+n),a=i.normal.array,o=1-e/3,s=0;for(let e=0;e<3;e++)a[t+e]+=(M[e]-a[t+e])*o,s+=a[t+e]*a[t+e];for(let e=0;e<3;e++)a[t+e]/=Math.sqrt(s)||1}}}let v=i.position.array,y=i.normal.array,b=t.sample(e.u,e.v,x)[1]-c;for(let t=0;t<r;t++){let n=(t/13|0)%14/13,r=.008+.042*(1-n)**1.4;for(let e=0;e<3;e++)a.position.array[3*t+e]=v[3*t+e]-y[3*t+e]*r,a.normal.array[3*t+e]=-y[3*t+e];let i=v[3*t],o=v[3*t+2],s=.7+.45*$(i*24+e.seed,o*24)+.25*$(i*70,o*70+e.seed);F(a,t,a4,o4,s4(n*1.1,0,1),s*(1-.35*c4(0,.2,b-v[3*t+1])))}for(let t=0;t<u.length;t++){let n=u[t],r=d[t],i=.008+.042*(1-(n/13|0)%14/13)**1.4,a=v[3*n]-v[3*r],s=v[3*n+1]-v[3*r+1],c=v[3*n+2]-v[3*r+2],l=1/(Math.hypot(a,s,c)||1);a*=l,s*=l,c*=l;let f=[a,s,c],p=.8+.4*$(v[3*n]*55+e.seed,v[3*n+2]*55);for(let e=0;e<3;e++){let r=t*3+e,a=e/2,s=e===1?.45*i:0,c=0;for(let t=0;t<3;t++){o.position.array[3*r+t]=v[3*n+t]-y[3*n+t]*i*a+f[t]*s;let l=y[3*n+t]*(1-2*a)+f[t]*(e===1?1:.6);o.normal.array[3*r+t]=l,c+=l*l}for(let e=0;e<3;e++)o.normal.array[3*r+e]/=Math.sqrt(c)||1;F(o,r,e===0?i4:a4,e===0?a4:o4,e===0?.25*(p-.8):e===1?0:.8,p)}}for(let e of[i,a,o])for(let t of Object.values(e))t.needsUpdate=!0}(e,t),function(e,t){let n=e.socket,r=h0.depth*n*e.lip,i=e.fill,a=1;a=i<r?h0.reach-(h0.reach-1)*Math.sqrt(i/(n*e.lip*h0.depth)):f0(s4((i-r)/Math.max(.02,e.depth-r),0,.97),d0);let o=.12+.75*c4(.04,.4,i),s=v.position.array,c=v.color.array,l=v.media.array;for(let r=0;r<=6;r++)for(let u=0;u<(r<6?32:1);u++){let d=r*32+u,f=2*Math.PI*u/32,p=Math.cos(f),m=Math.sin(f),h=1-r/6,g=n*a*p0(e,p,m)*1.03*h,_=e.u+p*g,v=e.v+m*g;t.sample(_,v,x);let y=.03*($(_*11+e.seed,v*11)-.5)+.02*Math.exp(-(((g-e.r0*.95)/.09)**2));s[3*d]=x[0],s[3*d+1]=x[1]-i+y*+!!r,s[3*d+2]=x[2];let b=c4(.35,.7,$(_*6+3,v*6+e.seed)),S=1-.3*c4(.6,1,h);c[3*d]=(.7+.12*b)*(1-.4*o)*S,c[3*d+1]=(.57+.17*b)*(1-.46*o)*S,c[3*d+2]=(.24+.2*b)*(1-.5*o)*S,l[4*d]=1.6,l[4*d+1]=-.6*o,l[4*d+2]=0,l[4*d+3]=-.3}let u=v.normal.array;for(let e=0;e<6;e++)for(let t=0;t<32;t++){let n=e*32+t,r=3*(e*32+(t+32-1)%32),i=3*(e*32+(t+1)%32),a=3*(Math.max(0,e-1)*32+t),o=3*(e+1<6?n+32:192);for(let e=0;e<3;e++)S[e]=s[o+e]-s[a+e],C[e]=s[i+e]-s[r+e];let c=S[1]*C[2]-S[2]*C[1],l=S[2]*C[0]-S[0]*C[2],d=S[0]*C[1]-S[1]*C[0],f=(l<0?-1:1)/(Math.hypot(c,l,d)||1);u[3*n]=c*f,u[3*n+1]=l*f,u[3*n+2]=d*f}u.set([0,1,0],576);for(let e of Object.values(v))e.needsUpdate=!0}(e,t))},hide:function(){T=!1,E=0,h.visible=g.visible=_.visible=b.visible=!1}}}(e,r)).hide()},update:function(e,n,r){let i=e.comedones;if(!i)return;let m=0,h=r.join()+`|`+I();if(h!==d){d=h;for(let[e,t]of[[a,`skin`],[o,`wall`]]){let n=l.flatMap((e,n)=>r.includes(n)||i.list[n].hidden?[]:e[t]);e.setIndex(n.length?new va(n,1):[])}s.visible=c.visible=i.list.some((e,t)=>!e.hidden&&!r.includes(t));for(let e of l)e.stamp=!1}for(let e of Object.values(u))e.clearUpdateRanges();let g=!1;for(let a=0;a<i.list.length;a++){let o=i.list[a],s=l[a];if(t.uPore.value[a].set(o.u,o.v,o.hidden||o.nicked||o.socket?0:m0(o),o.free?.5:1),m=Math.max(m,Math.hypot(o.u,o.v)+o.r*2.5),o.hidden||r.includes(a))continue;A(o,e.grid,M);let c=!s.stamp;for(let e=0;e<M.length&&!c;e++)c=Math.abs(M[e]-s.at[e])>.003;let d=e.grid.out,f=u.position.array;for(let e=0;e<s.loop.length&&!c;e+=2){let t=3*s.loop[e][0],n=3*(s.first+e);c=Math.abs(d[t]-f[n])+Math.abs(d[t+1]-f[n+1])+Math.abs(d[t+2]-f[n+2])>2e-4}c&&(s.at.set(M),s.stamp=!0,g=!0,j(s,o,e.grid,n))}if(g)for(let e of[`position`,`normal`,`uv`,`raw`])u[e].needsUpdate=!0;let _=0;for(let t of i.pieces){if(t.gone||t.seated&&t.pore.hidden)continue;let n=p(_++);n.mesh.visible=!0;let r=n.piece!==t||n.stamp!==t.stamp;if(r&&(n.piece=t,n.stamp=t.stamp,b(t,n.mesh)),e.coat&&t.pore.pale){let i=C(n,F.goo);(r||n.wet!==e.coat.version)&&(n.wet=e.coat.version,E(t,i,n.mesh.geometry,e.coat,e.goo))}else n.coat&&(n.coat.visible=!1)}for(let e=_;e<f.length;e++)f[e].mesh.visible=!1,f[e].piece=null,f[e].coat&&(f[e].coat.visible=!1);t.uPoreReach.value=m,P?.update(i.list.find(e=>e.span),e.grid)},materials:[r],get key(){return I()},get cells(){return l.flatMap((e,t)=>N.list[t].hidden?[]:e.cells)}}}var E4=`
  vec3 lensLamp(vec3 n, vec3 eye, float gloss) {
    vec3 r = reflect(-eye, n);
    vec2 q = r.xy - vec2(-0.38,0.39);
    vec2 b = r.xy - vec2(0.30,0.53);
    float k = 0.64 + gloss*1.9;
    float a = exp(-dot(q,q*vec2(23.0,145.0))*k);
    float e = exp(-dot(b,b*vec2(95.0,21.0))*k);
    return vec3(1.0,0.98,0.94) * max(0.0,r.z) * (a+e*0.72) * gloss * gloss;
  }`,e3=e=>{let t=180 .toFixed(1);return`float dimpleNode(vec2 i) { return textureLod(${e}, i / ${t}, 0.0).b; }
    float dimple(vec2 at) {
      vec2 g = at * ${t}, i = floor(g), f = g - i;
      // Выход из функции один: на ранний return компилятор Direct3D ругается.
      bool upper = f.x + f.y >= 1.0;
      vec2 o = i + (upper ? vec2(1.0) : vec2(0.0)), w = upper ? 1.0 - f : f;
      float s = upper ? -1.0 : 1.0, a = dimpleNode(o);
      return a + (dimpleNode(o + vec2(s, 0.0)) - a) * w.x + (dimpleNode(o + vec2(0.0, s)) - a) * w.y;
    }`},t3=`
  uniform vec4 uHole[24]; uniform float uHoleReach;
  // Ход иглы под кожу: на миллиметр вглубь ось уходит на столько по x (NEEDLE.axis).
  const float LEAN = 0.437;
  vec3 stabColor = vec3(0.0), stabNormal = vec3(0.0, 1.0, 0.0);
  float stabShade = 1.0;
  // Стенка воронки: широкий скруглённый вход, ниже узкий ход по толщине иглы.
  float stabWidth(float z, float mouth, float deep) {
    float k = 1.0 - clamp(z / (0.7 * deep), 0.0, 1.0);
    return mouth * (0.34 + 0.66 * k * k);
  }
  // Луч взгляда уходит под кожу, пока не упрётся в стенку наклонного хода.
  // d — место входа от середины устья, view — луч в мире, up — нормаль кожи.
  void stabTrace(vec2 d, float mouth, float deep, vec3 view, vec3 up) {
    float down = max(-dot(view, up), 0.12);
    vec2 drift = (view + up * down).xz / down - vec2(LEAN, 0.0);
    float z = 0.0, hit = 0.0;
    if (length(d) < mouth) {
      hit = deep;
      for (int j = 1; j <= 16; j++) {
        float next = deep * float(j) / 16.0;
        if (length(d + drift * next) >= stabWidth(next, mouth, deep)) { hit = next; break; }
        z = next;
      }
      if (hit < deep) for (int j = 0; j < 5; j++) {
        float mid = 0.5 * (z + hit);
        if (length(d + drift * mid) >= stabWidth(mid, mouth, deep)) hit = mid; else z = mid;
      }
    }
    vec2 w = d + drift * hit;
    vec2 e = w / max(length(w), 1e-4);
    float slant = (stabWidth(hit + 0.008, mouth, deep) - stabWidth(max(hit - 0.008, 0.0), mouth, deep)) / 0.016;
    // Нормаль стенки смотрит внутрь хода; на самом дне — вверх.
    stabNormal = hit >= deep ? up : normalize(vec3(-e.x, max(0.15, -(e.x * LEAN + slant)), -e.y) + vec3(up.x, 0.0, up.z));
    float low = hit / deep;
    stabColor = mix(mix(vec3(0.42, 0.095, 0.072), vec3(0.19, 0.01, 0.008), smoothstep(0.0, 0.4, low)),
      vec3(0.01, 0.0, 0.0), smoothstep(0.5, 0.92, low));
    stabShade = mix(0.92, 0.14, smoothstep(0.0, 0.75, low));
  }
  // x — внутри устья, y — краснота вокруг, zw — наклон скруглённой кромки.
  vec4 stab(vec2 at, vec3 view, vec3 up) {
    vec4 got = vec4(0.0);
    float pixel = fwidth(at.x) + fwidth(at.y);
    if (length(at) > uHoleReach) return got;
    for (int i = 0; i < 24; i++) {
      vec4 h = uHole[i];
      if (h.z <= 0.0) continue;
      // Игла входит наклонно: устье чуть вытянуто по её ходу.
      vec2 d = (at - h.xy) * vec2(0.91, 1.0);
      float r = length(d), q = r / h.z;
      if (q > 3.0) continue;
      float soft = clamp(pixel / h.z, 0.06, 0.5);
      float inside = 1.0 - smoothstep(1.0 - soft, 1.0 + soft, q);
      got.y = max(got.y, (1.0 - smoothstep(1.0, 2.2, q)) * (1.0 - inside));
      got.zw += d / max(r, 1e-4) * exp(-(q - 1.18) * (q - 1.18) * 6.0) * 0.55 * (1.0 - inside);
      if (inside > got.x) {
        got.x = inside;
        stabTrace(d, h.z, clamp((h.w - 0.35) * 0.75, 0.16, 0.5), view, up);
      }
    }
    return got;
  }
`;function n3(e={value:0}){let t=new bl({vertexColors:!0,roughness:.12,ior:1.42,transparent:!0,depthWrite:!0});return t.onBeforeCompile=t=>{t.uniforms.uMatte=e,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 media; varying vec4 vMedia; varying vec3 vLab;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMedia=media; vLab=position;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec4 vMedia; varying vec3 vLab;
        uniform float uMatte;
        ${E4}
        vec3 labHash(vec3 p) {
          p = fract(p*vec3(0.1031,0.1030,0.0973));
          p += dot(p,p.yxz+33.33);
          return fract((p.xxy+p.yxx)*p.zyx);
        }
        // Плавный шум без полос: комки и крупинки не складываются в узор.
        float labNoise(vec3 p) {
          vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(mix(labHash(i).x, labHash(i+vec3(1,0,0)).x, f.x), mix(labHash(i+vec3(0,1,0)).x, labHash(i+vec3(1,1,0)).x, f.x), f.y),
            mix(mix(labHash(i+vec3(0,0,1)).x, labHash(i+vec3(1,0,1)).x, f.x), mix(labHash(i+vec3(0,1,1)).x, labHash(i+vec3(1,1,1)).x, f.x), f.y), f.z) * 2.0 - 1.0;
        }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float horn = max(0.0, vMedia.y), hidden = max(0.0, -vMedia.y), blood = vMedia.z, clot = clamp(vMedia.w, 0.0, 1.0), runny = clamp(-vMedia.w, 0.0, 1.0), crust = clamp(vMedia.w - 1.0, 0.0, 1.0) * blood;
        vec3 p = vLab * 4.9;
        vec3 seed = labHash(floor(p));
        float r = length(fract(p) - 0.27 - 0.46 * seed);
        float bubble = (1.0 - smoothstep(0.15,0.22,r)) * step(0.975,seed.x) * (1.0 - blood) * (1.0 - horn);
        float wall = (1.0 - smoothstep(0.02,0.075,abs(r-0.145))) * bubble;
        // Волокна есть только у роговой пробки: на гное полосы читаются муаром.
        float fib = mix(labNoise(vLab*5.5+31.0), sin(dot(vLab,vec3(37.0,19.0,-13.0)) + 3.0*sin(dot(vLab,vec3(8.1,21.0,3.1)))), horn);
        float curd = clamp((vColor.b - 0.31 + 0.31*blood) * 6.6,-1.0,1.0);
        diffuseColor.rgb *= 1.0 + (vec3(0.16,0.20,0.32) + 0.055*fib) * curd * (1.0-horn) + 0.085*fib*horn;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.28,0.009,0.004),
          smoothstep(0.11,0.78,blood + 0.095*fib) * (1.0-smoothstep(0.58,1.0,blood)) * 0.86);
        diffuseColor.rgb = diffuseColor.rgb * (1.0 - 0.30 * bubble) + vec3(0.34,0.31,0.23)*wall;
        float depth = max(0.0,vMedia.x) * (0.27 + 0.73 * abs(dot(normalize(vNormal), normalize(vViewPosition))));
        float thick = 1.0 - exp(-depth * (4.75 + 2.4*blood));
        // Корка трескается на мелкие чешуйки.
        float crack = 0.0;
        if (crust > 0.02) {
          // Изгиб сетки: трещины кривые и идут не везде.
          vec2 cell = vLab.xz * 7.5 + 0.55 * vec2(sin(vLab.z * 11.0 + 2.0 * sin(vLab.x * 7.0)), sin(vLab.x * 13.0 + 2.0 * sin(vLab.z * 5.0)));
          vec2 base = floor(cell), local = fract(cell);
          float broken = smoothstep(-0.2, 0.6, sin(vLab.x * 5.3 + 1.7 * sin(vLab.z * 3.9)) + sin(vLab.z * 6.1 + vLab.x * 2.2));
          float near = 8.0, next = 8.0;
          for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
            vec2 at = vec2(float(i), float(j));
            float far = length(at + labHash(vec3(base + at, 3.0)).xy - local);
            if (far < near) { next = near; near = far; } else next = min(next, far);
          }
          crack = (1.0 - smoothstep(0.01, 0.07, next - near)) * smoothstep(0.5, 1.0, crust) * broken;
          diffuseColor.rgb *= 1.0 - 0.4 * crack;
        }
        // В глубине раны свет доходит хуже.
        // Лужа крови в ране остаётся тёмно-красной и блестящей, а не чёрной дырой.
        float paste = uMatte * (1.0 - blood);
        diffuseColor.rgb *= 1.0 - (vec3(0.64, 0.78, 0.82) - 0.36 * blood) * hidden * (1.0 - 0.55 * paste);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(1.12, 0.93, 0.8), paste);
        // Сало комковатое: крупные творожистые комки, между ними желтее и темнее.
        // Вокруг пробки и у неё под боком тень.
        float clump = 0.65 * labNoise(vLab * 10.0 + 41.0) + 0.35 * labNoise(vLab * 26.0 + 7.0);
        float crease = 1.0 - smoothstep(0.0, 0.2, abs(labNoise(vLab * 8.0 + 13.0) + 0.25 * labNoise(vLab * 23.0)));
        diffuseColor.rgb *= 1.0 + paste * clump * vec3(0.45, 0.6, 0.85);
        diffuseColor.rgb *= 1.0 - paste * crease * vec3(0.2, 0.3, 0.44);
        diffuseColor.rgb *= 1.0 - paste * 0.34 * (1.0 - smoothstep(0.2, 0.46, length(vLab.xz)));
        // Кровь непрозрачна, гной почти тоже: жидкий просвечивает чуть больше густого.
        diffuseColor.a = mix(0.975 + 0.025*thick - 0.07*runny*(1.0-thick), 1.0, max(max(horn,clot), smoothstep(0.08,0.45,blood))) * smoothstep(0.0, mix(0.035, 0.025, blood), vMedia.x);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        // Кровь глянцевая, гной жирный и матовее, с крупинками.
        roughnessFactor = clamp(mix(0.105 + 0.018*fib + 0.05*curd + 0.06*clot + 0.24*horn + (1.0 - blood) * (0.13 + 0.09*abs(curd)), 0.6 + 0.04*fib, crust), 0.065, 0.66);
        roughnessFactor = mix(roughnessFactor, 0.6, paste);`).replace(`#include <normal_fragment_maps>`,`
        // Свернувшееся идёт мелкими комками.
        float knot = labNoise(vLab * 9.0), grain = 0.7 * labNoise(vLab * 7.0 + 19.0) + 0.3 * labNoise(vLab * 17.0 + 5.0);
        float relief = 0.0006 * fib + 0.004 * (wall - bubble) + 0.008*curd + 0.012 * grain * (1.0 - blood) * (1.0 - horn) + 0.01 * clot * knot * (1.0 - 0.7*crust) - 0.006 * crack
          + uMatte * (1.0 - blood) * (0.04 * labNoise(vLab * 10.0 + 41.0) + 0.012 * labNoise(vLab * 26.0 + 7.0));
        vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
        vec3 rx = cross(dy,normal), ry = cross(normal,dx);
        float det = dot(dx,rx);
        normal = normalize(max(abs(det),1e-10)*normal - sign(det)*(rx*dFdx(relief)+ry*dFdy(relief)));`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= 1.0 - 0.45 * hidden;
        reflectedLight.indirectSpecular *= 1.0 - (0.85 - 0.35 * blood) * hidden;
        reflectedLight.directSpecular *= 1.0 - 0.75 * hidden;
        reflectedLight.indirectSpecular += 1.8 * (1.0 - 0.85 * hidden) * (1.0 - 0.8 * crust) * lensLamp(normal,normalize(vViewPosition),1.0-roughnessFactor);
        // Холодное небо в матовой пасте не отражается: иначе она болотная.
        reflectedLight.indirectSpecular *= 1.0 - 0.8 * paste;
        #if NUM_DIR_LIGHTS > 0
          float cosine = dot(normal, directionalLights[0].direction);
          vec3 back = vec3(1.0,0.94,0.59) * (0.035 + (0.07 + 0.1 * runny) * (1.0-thick));
          float wrap = 0.5 * (1.0 + cosine) - max(0.0,cosine);
          reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb *
            RECIPROCAL_PI * (0.46 * wrap + back * max(0.0,-cosine)) * (1.0 - 0.8 * horn) * (1.0 - hidden);
        #endif`)},t}var r3=(e,t,n)=>{let r=((e,t,n)=>Math.max(t,Math.min(n,e)))((n-e)/(t-e),0,1);return r*r*(3-2*r)};function i3(e=181){let t=e-1,n={position:new Float32Array(6e5),normal:new Float32Array(6e5),uv:new Float32Array(4e5),raw:new Float32Array(4e5),index:new Uint32Array(h2),vertices:0,indices:0,rawStart:h2,rawIndices:0},r=function(e,t){let n=e-1,r=n*2+1,i=14/(r-1),a=Math.ceil(1.6/i)+2,o=e=>(.5-e)*i,s=new Uint8Array(n*n),c=new Map,l=new Map,u=[],d=[],f=[],p=new Int32Array(r*r).fill(-1),m=0,h,g,_,v,y,b;function x(e){if(e<=m)return;m=Math.min(r*r,Math.ceil(e*1.5));let t=new Int32Array(m);h&&t.set(h),h=t,g=new Float32Array(m*a),_=new Int32Array(m*a),v=new Int8Array(m),y=new Uint8Array(m),b=new Int32Array(m*6)}x(4096);let S=new Float32Array(6e5),C=new Float32Array(6e5),w=new Float32Array(2e5),T=new Int32Array(2e5),E=new Float32Array(8e5),D=new Float32Array(2e5),O=new Float32Array(6e5),k=0,A=new Float64Array(256),j=[0,0],M=new Float64Array(24);function N(e,t,n,r,a){j[0]=e,j[1]=t;let o=.11,s=0;for(let c=r*6,l=c+6;c<l&&b[c];c++){let r=b[c]-1,l=a[r],u=a[r+1],d=a[r+5]-l,f=a[r+6]-u,p=((e-l)*d+(t-u)*f)/(d*d+f*f||1e-9);p=p<0?0:p>1?1:p;let m=e-l-d*p,h=t-u-f*p,g=Math.sqrt(m*m+h*h);if(g>=.11)continue;g<o&&(o=g);let _=a[r+2]+(a[r+7]-a[r+2])*p,v=a[r+3]+(a[r+8]-a[r+3])*p,y=_>.045?_:t0,x=n0(_),S=g<=y?g*x/y:x+(g-y)*(.11-x)/(.11-y);M[s]=g,M[s+1]=g>1e-6?(S/g-1)*g2((v+2*i+n)/i,0,1):0,M[s+2]=m,M[s+3]=h,s+=4}let c=0,l=0,u=0;for(let e=0;e<s;e+=4){let t=M[e]-o;if(t>.06)continue;let n=t<1e-4?1:Math.exp(-t/.015);c+=n*M[e+1]*M[e+2],l+=n*M[e+1]*M[e+3],u+=n}return u&&(j[0]+=c/u,j[1]+=l/u),j}let P=new Float32Array(8),F=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7];function I(e,t,n,r,i){if(D[e]=O[3*e]=O[3*e+1]=O[3*e+2]=0,!t)return;let a=m0(t),o=n-t.u,s=i-t.v,c=Math.hypot(o,s)||1e-6,l=c/a,u=g2(1+r/(t.depth||1e-6),0,1),d=(t.lip??1)*u,f=g0(l);if(!(f*d>0))return;D[e]=f*a*d;let p=_0(l)*d;O[3*e]=-p*o/c,O[3*e+2]=-p*s/c,u<1&&(O[3*e+1]=-f*a*(t.lip??1)/(t.depth||1e-6))}let L=0,R=h2;function z(e,n,r){if(L+3>R-3)return;let a=3*e,o=3*n,s=3*r,c=S[o]-S[a],l=S[o+1]-S[a+1],u=S[o+2]-S[a+2],d=S[s]-S[a],f=S[s+1]-S[a+1],p=S[s+2]-S[a+2];if((l*p-u*f)*(C[a]+C[o]+C[s])+(u*d-c*p)*(C[a+1]+C[o+1]+C[s+1])+(c*f-l*d)*(C[a+2]+C[o+2]+C[s+2])<0){let e=n;n=r,r=e}let m=e=>S[3*e+1]>(t.raw[2*e]===-2?-.01:-1.6*i);m(e)&&m(n)&&m(r)?(t.index[L++]=e,t.index[L++]=n,t.index[L++]=r):(R-=3,t.index[R]=e,t.index[R+1]=n,t.index[R+2]=r)}let B=(e,t,n,r)=>{e<0||t<0||n<0||r<0||(z(e,t,n),z(e,n,r))};return{rebuild:function(M){M.comedones||(u.length=0);let{list:z,count:V,SEG:H}=M.field.segments,U=function(t,r,a,o){s.fill(0),c.clear();let p=14/n,m=(e,t,n,r,i,a)=>{let o=i-n,s=a-r,c=g2(((e-n)*o+(t-r)*s)/(o*o+s*s||1e-9),0,1);return Math.hypot(e-n-o*c,t-r-s*c)},{spec:h,wounds:g,les:_}=t,v=h.volume?h.sac:null,y=!!(v&&g.torn);for(let e=0;e<a;e+=o){let t=r[e],a=r[e+1],o=r[e+5],l=r[e+6],u=r[e+10],d=Math.max(r[e+2],r[e+7]),f=u<=0?Math.max(d+i,.11):d*1.55+.2+2*i,h=Math.max(0,Math.floor((Math.min(t,o)-f+7)/p)),g=Math.min(n-1,Math.floor((Math.max(t,o)+f+7)/p)),_=Math.max(0,Math.floor((Math.min(a,l)-f+7)/p)),b=Math.min(n-1,Math.floor((Math.max(a,l)+f+7)/p));for(let r=_;r<=b;r++)for(let i=h;i<=g;i++){if(m((i+.5)*p-7,(r+.5)*p-7,t,a,o,l)>f+.71*p)continue;let u=r*n+i;s[u]=1;let d=c.get(u);d||c.set(u,d=[]),d.push(e)}v&&Math.max(r[e+3],r[e+8])>-(v.y+v.ry)&&Math.hypot(t,a)<v.rx*1.2&&(y=!0)}if(y&&_.cavity>.02){let e=v.rx*1.15;for(let t=0;t<n;t++)for(let r=0;r<n;r++)Math.hypot((r+.5)*p-7,(t+.5)*p-7)<e&&(s[t*n+r]=1)}l.clear(),f=[];let b=t.comedones?.list??[];for(let t=0;t<b.length;t++){let n=u[t]??=v0(e,b[t]);if(!b[t].hidden&&n.some(e=>s[e])){for(let e of n)s[e]=1,l.set(e,b[t]);f.push(t)}}d=[];for(let e=0;e<s.length;e++)s[e]&&d.push(e);return y?v:null}(M,z,V,H);(function(){for(let e=0;e<k;e++)p[h[e]]=-1;k=0;for(let e of d){let t=e%n,i=e/n|0;for(let e=Math.max(0,i*2-1);e<=Math.min(r-1,i*2+2+1);e++)for(let n=Math.max(0,t*2-1);n<=Math.min(r-1,t*2+2+1);n++){let t=e*r+n;p[t]>=0||(k>=m&&x(k+1),p[t]=k,h[k++]=t)}}})(),function(e,t,s){let{spec:u,les:d}=e;for(let e=0;e<k;e++){let f=h[e]%r,p=h[e]/r|0,m=f*i-7,_=p*i-7,x=Math.min(n-1,p/2|0)*n+Math.min(n-1,f/2|0),S=c.get(x),C=l.get(x),w=0,T=0,E=1e9,D=0,O=0;if(S)for(let t of S){if(w>=63)break;let n=s[t],r=s[t+1],a=s[t+5]-n,o=s[t+6]-r,c=s[t+10],l=g2(((m-n)*a+(_-r)*o)/(a*a+o*o||1e-9),0,1),u=Math.hypot(m-n-a*l,_-r-o*l),d=s[t+2]+(s[t+7]-s[t+2])*l,f=s[t+3]+(s[t+8]-s[t+3])*l,p=c>=2,h=c<=0;if(h&&(d=Math.max(d,t0),u<.11+i&&O<6&&(b[e*6+O++]=t+1)),p?u*=.8+.4*$(m*17+3,_*17):h||(d*=.65+.9*$(m*14+2,_*14+7)),u>d*1.6+2*i)continue;let g=w++*4;A[g]=u,A[g+1]=d,A[g+2]=f,A[g+3]=h?4:2,T=Math.max(T,f),u-d<E&&(E=u-d,D=+!!h)}if(C){let e=Math.hypot(m-C.u,_-C.v),t=C.socket>0,n=m0(C)*(t?p0(C,(m-C.u)/(e||1e-6),(_-C.v)/(e||1e-6)):1),r=w++*4;A[r]=e,A[r+1]=n,A[r+2]=C.depth,A[r+3]=t?5:3,T=Math.max(T,C.depth),(t?e-n<i:e-n<E)&&(E=e-n,D=t?-2:2)}O<6&&(b[e*6+O]=0),v[e]=D;let k=0,j=0,M=-1;if(t){let e=_2(u,m,_,d.cavity);M=(e.q-1)*e.rim,k=e.ceil,j=e.floor,M<2*i&&(T=Math.max(T,-j))}let N=Math.min(a-1,Math.ceil(T/i)+3),P=e*a,F=0;for(let e=0;e<=N;e++){let n=o(e),r=n;if(w){let e=1e9;for(let t=0;t<w*4;t+=4){let r=A[t+2],i=g2(-n/(r||1e-6),0,1),a=A[t+3],o=a===3?f0(i):a===5?f0(i,d0):Math.sqrt(a===4?1-i*i*i*i:1-i*i);e=Math.min(e,Math.max(A[t]-A[t+1]*o,-n-r))}r=Math.max(r,-e)}t&&(r=Math.max(r,-Math.max(M,n-k,j-n))),r>0&&(F=e),g[P+e]=r===0?-1e-5:r}y[e]=F;for(let e=N+1;e<a;e++)g[P+e]=-1}}(M,U,z),function(s,c,u,d){let f=0,{spec:m,les:b}=s;for(let s=0;s<k;s++){let x=h[s],O=x%r,k=x/r|0;if(_.fill(-1,s*a,s*a+a),O>=r-1||k>=r-1)continue;let A=p[x+1],M=p[x+r],L=p[x+r+1];if(!(A<0||M<0||L<0))for(let r=0,p=Math.min(a-1,Math.max(y[s],y[A],y[M],y[L])+1);r<p;r++){P[0]=g[s*a+r],P[1]=g[A*a+r],P[2]=g[s*a+r+1],P[3]=g[A*a+r+1],P[4]=g[M*a+r],P[5]=g[L*a+r],P[6]=g[M*a+r+1],P[7]=g[L*a+r+1];let p=0;for(let e=0;e<8;e++)P[e]>0&&(p|=1<<e);if(p===0||p===255||f>=2e5)continue;let h=0,y=0,x=0,R=0;for(let e=0;e<24;e+=2){let t=F[e],n=F[e+1];if(P[t]>0==P[n]>0)continue;let r=P[t]/(P[t]-P[n]);h+=(t&1)+((n&1)-(t&1))*r,y+=(t>>1&1)+((n>>1&1)-(t>>1&1))*r,x+=(t>>2)+((n>>2)-(t>>2))*r,R++}let z=(O+h/R)*i-7,B=o(r)-y/R*i,V=(k+x/R)*i-7,H=P[1]+P[3]+P[5]+P[7]-P[0]-P[2]-P[4]-P[6],U=P[0]+P[1]+P[4]+P[5]-P[2]-P[3]-P[6]-P[7],ee=P[4]+P[5]+P[6]+P[7]-P[0]-P[1]-P[2]-P[3],te=1/(Math.hypot(H,U,ee)||1),W=3*f,ne=B>-.004&&U*te>.9;S[W]=z,S[W+1]=ne?-.0015:B,S[W+2]=V,C[W]=H*te,C[W+1]=U*te,C[W+2]=ee*te,w[f]=B>-.06?u.rimAt(z,V):0,N(z,V,B,s,d);let G=j[0],re=j[1],ie=g2((G+7)/14*n,0,n-1e-4),ae=g2((re+7)/14*n,0,n-1e-4),oe=ie|0,se=ae|0,ce=ie-oe,le=ae-se,ue=4*f;T[f]=se*e+oe,ce+le<=1?(E[ue]=1-ce-le,E[ue+1]=ce,E[ue+2]=le,E[ue+3]=0):(E[ue]=0,E[ue+1]=1-le,E[ue+2]=1-ce,E[ue+3]=ce+le-1);let de=v[s];if(c&&B<-.05){let e=_2(m,z,V,b.cavity);Math.abs(Math.max((e.q-1)*e.rim,B-e.ceil,e.floor-B))<1.2*i&&(de=-1)}I(f,l.size?l.get(Math.min(n-1,k/2|0)*n+Math.min(n-1,O/2|0)):void 0,z,B,V),t.uv[2*f]=z/14+.5,t.uv[2*f+1]=V/14+.5,t.raw[2*f]=de,t.raw[2*f+1]=Math.max(0,-B)+(de===-2?D[f]:0),_[s*a+r]=f++}}t.vertices=f}(M,U,M.field,z),function(){L=0,R=h2;let e=(e,t)=>{let n=e<0?-1:p[e];return n<0?-1:_[n*a+t]};for(let t=0;t<k;t++){let n=h[t],i=n%r,o=n/r|0,s=t*a,c=i<r-1?p[n+1]:-1,l=o<r-1?p[n+r]:-1,u=Math.min(a-1,Math.max(y[t],c<0?0:y[c],l<0?0:y[l])+1);for(let t=0;t<u;t++){let u=g[s+t]>0;t&&c>=0&&o&&u!==g[c*a+t]>0&&B(e(n-r,t-1),e(n-r,t),e(n,t),e(n,t-1)),i&&o&&u!==g[s+t+1]>0&&B(e(n-r-1,t),e(n-r,t),e(n,t),e(n-1,t)),t&&l>=0&&i&&u!==g[l*a+t]>0&&B(e(n-1,t-1),e(n,t-1),e(n,t),e(n-1,t))}}t.indices=L,t.rawStart=R,t.rawIndices=h2-R}(),function(){for(let e=0;e<t.vertices;e++){if(!D[e])continue;let t=3*e,n=C[t+1]/Math.max(.3,1+O[t+1]),r=C[t]-O[t]*n,i=C[t+2]-O[t+2]*n,a=1/(Math.hypot(r,n,i)||1);C[t]=r*a,C[t+1]=n*a,C[t+2]=i*a}}()},lay:function(n,r,i){let a=n.grid.out,o=.02+.09*i,s=e*3;for(let e=0;e<t.vertices;e++){let n=T[e]*3,i=4*e,c=3*e,l=E[i],u=E[i+1],d=E[i+2],f=E[i+3],p=n+3,m=n+s,h=m+3;t.position[c]=a[n]*l+a[p]*u+a[m]*d+a[h]*f,t.position[c+1]=a[n+1]*l+a[p+1]*u+a[m+1]*d+a[h+1]*f+S[c+1]-D[e]+o*w[e],t.position[c+2]=a[n+2]*l+a[p+2]*u+a[m+2]*d+a[h+2]*f;let g=r[n]*l+r[p]*u+r[m]*d+r[h]*f,_=r[n+1]*l+r[p+1]*u+r[m+1]*d+r[h+1]*f||1,v=r[n+2]*l+r[p+2]*u+r[m+2]*d+r[h+2]*f,y=C[c+1],b=1/(Math.hypot(g,_,v)||1),x=C[c]+g*b*y,O=y*_*b,k=C[c+2]+v*b*y,A=1/(Math.hypot(x,O,k)||1);t.normal[c]=x*A,t.normal[c+1]=O*A,t.normal[c+2]=k*A}},forget:()=>{u.length=0},get cells(){return d},get pores(){return f}}}(e,n),i=1936,a={position:new Float32Array(i*3),normal:new Float32Array(i*3),color:new Float32Array(i*3),media:new Float32Array(i*4),index:new Uint16Array(11094),indices:0},o=new Float32Array(i),s={floor:0,depth:0,runny:0},c=new Float32Array(i),l=[0,0,0],u=new Set,d=-1,f=!1,p=1,m=-1,h=[],g=null,_=[],v=[0,0,0],y=new Float32Array(i),b=new Float32Array(i),x=new Float32Array(i),S=new Float32Array(i),C=null;return{patch:n,pus:a,update:function(n,i,{swelling:w,open:T,level:E}){n.syncField();let D=d!==n.field.version||u.size>0&&Math.abs(p-T)>.08||(e=>r.pores.some((t,n)=>{let r=e.comedones.list[t];return Math.abs(m0(r)-h[2*n])>.006||Math.abs(r.depth-h[2*n+1])>.02}))(n);D&&(d=n.field.version,p=T,r.rebuild(n),u=new Set(r.cells),h=r.pores.flatMap(e=>[m0(n.comedones.list[e]),n.comedones.list[e].depth])),(f=function(n,r){let i=n.out;g??=new Float32Array(e*e*3);let a=r.length!==_.length||r.some((e,t)=>Math.abs(e-_[t])>.002);for(let n of u){if(a)break;let r=((n/t|0)*e+n%t)*3;for(let t of[r,r+3,r+3*e,r+3*e+3])if(Math.abs(i[t]-g[t])>.002||Math.abs(i[t+1]-g[t+1])>.002||Math.abs(i[t+2]-g[t+2])>.002){a=!0;break}}if(!a)return!1;_=r;for(let n of u){let r=((n/t|0)*e+n%t)*3;for(let t of[r,r+3,r+3*e,r+3*e+3])g[t]=i[t],g[t+1]=i[t+1],g[t+2]=i[t+2]}return!0}(n.grid,[w,T,E])||D)&&r.lay(n,i,w);let O=n.cavity?.revision??-1;return n.cavity&&(f||O!==m)&&(function(e){let{grid:t,tissue:n,spec:r,cavity:i}=e,u=r.sac.rx*1.22,d=2*u/43;C!==r&&function(e,t,n){C=e;for(let r=0,i=0;r<44;r++)for(let a=0;a<44;a++,i++){let o=a*n-t,s=r*n-t;y[i]=.2*($(o*4+9,s*4)-.5)+.1*($(o*11,s*11+3)-.5);let c=o+.45*($(o*3.3+5,s*3.3)-.5),l=s+.45*($(o*3.3,s*3.3+5)-.5),u=1-Math.abs(2*$(c*3.1+2,l*3.1+8)-1),d=r3(.62,1,Math.hypot(o,s)/e.sac.rx);b[i]=Math.max(.6*r3(.84,.99,u)*r3(.35,.75,$(c*2+11,l*2+3)),.33*d),x[i]=.5*($(c*5+1,l*5+4)-.5),S[i]=.5+$(c*7,l*7)}}(r,u,d),c.fill(0);let{goo:f}=e;for(let n=0;n<f.count;n++){let r=3*n;if(f.kind[n]!==2||f.held[n]||!e.sunk(f.x[r],f.x[r+1],f.x[r+2]))continue;t.material(f.x[r],f.x[r+2],l);let i=Math.round((l[0]+u)/d),a=Math.round((l[2]+u)/d);for(let e=Math.max(0,a-3);e<=Math.min(43,a+3);e++)for(let t=Math.max(0,i-3);t<=Math.min(43,i+3);t++)c[e*44+t]+=f.volume[n]*Math.max(0,1-Math.hypot(t-i,e-a)/4)*14}let p=r.sac.y+r.sac.ry-.025,m=a.position,h=a.normal,g=a.color,_=a.media;for(let r=0,a=0;r<44;r++)for(let l=0;l<44;l++,a++){let f=l*d-u,h=r*d-u,C=i.sample(f,h,s),{floor:w,runny:T}=C,E=e.filled(f,h,1.3)?Math.max(C.depth,.06):0;if(o[a]=E,E<=0){n.map(f,w,h,v),m[3*a]=v[0],m[3*a+2]=v[2],m[3*a+1]=Math.min(v[1],t.height(v[0],v[2])-.105,e.solid(v[0],v[2])-.012),_[4*a]=0;continue}let D=(y[a]-.08)*.6*(1-.85*T);n.map(f,p+Math.min(0,D),h,v);let O=t.height(v[0],v[2])-.09;m[3*a]=v[0],m[3*a+1]=Math.min(O-.015,v[1],e.solid(v[0],v[2])-.012),m[3*a+2]=v[2];let k=Math.max(b[a],Math.min(.9,c[a]*S[a])),A=r3(.3,.75,1-T+x[a]),j=-e.field.edgeAt(f,h),M=Math.max(r3(.02,.55,O+.09-m[3*a+1]),.32+.5*(1-r3(0,.3,j)));g[3*a]=((.68+.14*A)*(1-k)+.26*k)*(1-.4*M),g[3*a+1]=((.55+.19*A)*(1-k)+.03*k)*(1-.46*M),g[3*a+2]=((.2+.24*A)*(1-k)+.018*k)*(1-.5*M),_[4*a]=E*3.5,_[4*a+1]=-.75*M,_[4*a+2]=.16*k,_[4*a+3]=-T}let w=0;for(let e=0;e<43;e++)for(let t=0;t<43;t++){let n=e*44+t,r=n+44;if(!(Math.max(o[n],o[n+1],o[r],o[r+1])<.006))for(let e of[n,r,n+1,n+1,r,r+1])a.index[w++]=e}a.indices=w;for(let e=0,t=0;e<44;e++)for(let n=0;n<44;n++,t++){let r=3*(n?t-1:t),i=3*(n<43?t+1:t),a=3*(e?t-44:t),o=3*(e<43?t+44:t),s=m[i]-m[r],c=m[i+1]-m[r+1],l=m[i+2]-m[r+2],u=m[o]-m[a],d=m[o+1]-m[a+1],f=m[o+2]-m[a+2],p=d*l-f*c,g=f*s-u*l,_=u*c-d*s,v=1/(Math.sqrt(p*p+g*g+_*_)||1);h[3*t]=p*v,h[3*t+1]=g*v,h[3*t+2]=_*v}}(n),m=O,a.changed=!0),D},reset:function(){d=-1,_=[],u=new Set,h=[],r.forget(),m=-1,a.indices=0,C=null,n.vertices=n.indices=n.rawIndices=0,n.rawStart=h2},get cells(){return u},get pores(){return r.pores},get moved(){return f}}}var a3={wide:.46},o3=(e,t,n)=>Math.max(t,Math.min(n,e)),s3=.012,c3=.034,l3=function(){let e=null,t,n,r,i,a=!1,o=null,s={},c=0,l=0,u=0;try{a=localStorage.getItem(`pore-mute`)===`1`}catch{}function d(t=!1){let r=e.createBufferSource();return r.buffer=n,r.loop=t,r}function f(n,r,i,a,o=.4,s=0){let c=e.currentTime+s,l=d(),u=e.createBiquadFilter(),f=e.createGain();u.type=`bandpass`,u.Q.value=r,u.frequency.setValueAtTime(n,c),u.frequency.exponentialRampToValueAtTime(n*o,c+a),f.gain.setValueAtTime(i,c),f.gain.exponentialRampToValueAtTime(.001,c+a),l.connect(u),u.connect(f),f.connect(t),l.start(c,Math.random()),l.stop(c+a+.02)}function p(n,r,i){let a=e.currentTime,o=e.createOscillator(),s=e.createGain();o.frequency.setValueAtTime(n,a),o.frequency.exponentialRampToValueAtTime(n*.35,a+i),s.gain.setValueAtTime(r,a),s.gain.exponentialRampToValueAtTime(.001,a+i),o.connect(s),s.connect(t),o.start(a),o.stop(a+i+.02)}return{unlock:function(){if(!e){e=new AudioContext,t=e.createGain(),t.gain.value=a?0:.7,t.connect(e.destination),n=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let o=n.getChannelData(0);for(let e=0;e<o.length;e++)o[e]=Math.random()*2-1;r=e.createBiquadFilter(),r.type=`bandpass`,r.Q.value=3.5,r.frequency.value=700,i=e.createGain(),i.gain.value=0;let s=d(!0);s.connect(r),r.connect(i),i.connect(t),s.start()}e.state===`suspended`&&e.resume()},update:function(t){let n=t.les,a={open:n.open,torn:n.torn,internal:n.internal,plug:t.comedones?.extracted??0,stab:t.needle.inside},d=n.emitted+n.blood;t!==o&&(o=t,s=a,c=d,l=t.time,u=0);let m=t.time-l;if(m>0&&(u+=(Math.max(0,d-c)/m-u)*Math.min(1,m*14),c=d,l=t.time),e&&e.state===`running`){a.torn&&!s.torn?(f(2600,1.1,1.1,.07,.25),f(900,4,.8,.16,.45,.012),p(150,.8,.18)):a.open&&!s.open&&f(4200,3,.45,.035,.6),a.stab&&!s.stab&&f(5200,2,.2,.025,.5),a.internal&&!s.internal&&p(90,.9,.3),a.plug>s.plug&&(f(700,6,.9,.11,2.4),p(220,.35,.09));let n=e.currentTime,o=Math.min(1,u*1.1);i.gain.setTargetAtTime(o*(.08+.3*Math.random()),n,.025),r.frequency.setTargetAtTime(380+1100*Math.random()*Math.random(),n,.018),m>0&&t.blade.cut&&t.blade.speed>.4&&Math.random()<.35&&f(2600+1800*Math.random(),1.6,.05+.05*Math.min(1,t.blade.speed/8),.05,.8),m>0&&Math.random()<o*.22&&f(500+1900*Math.random(),9,.2+.4*o,.022,.55)}s=a},toggle:function(){a=!a,t&&(t.gain.value=a?0:.7);try{localStorage.setItem(`pore-mute`,a?`1`:`0`)}catch{}},get muted(){return a}}}(),u3=function(e){let t=new __({antialias:!0,powerPreference:`high-performance`});t.setPixelRatio(Math.min(devicePixelRatio,1.5)),t.toneMapping=4,t.toneMappingExposure=.99,t.shadowMap.enabled=!0,t.shadowMap.type=1,e.prepend(t.domElement);let n=new di;n.background=new li(1188137);let r=function(e,t){let n=new di;function r(e,t,r,i,a,o,s){let c=new rs(new sl(i,a),new vo({color:new li(s).multiplyScalar(o)}));c.position.set(e,t,r),c.lookAt(0,0,0),n.add(c)}n.background=new li(.26,.29,.34),r(-4,6,-4,8,2.4,6.8,0xfff7ef),r(-4,6,-1.5,7,.5,4,0xfff7ef),r(5,2,-4,1.5,8,4.5,0xd6eeff),r(-5,2,3,4,4,1.6,0xffebda),r(0,-3,0,22,17,.4,0x9f634c);let i=new bf(e);t.environment=i.fromScene(n,.02,.1,30).texture,i.dispose();for(let e of n.children)e.geometry.dispose(),e.material.dispose();t.environmentIntensity=.65;let a=new id(0xfff1e5,1.95);a.position.set(-9,12,5),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:2,far:40}),a.shadow.bias=-45e-5,a.shadow.normalBias=.025,a.shadow.radius=3.5,a.shadow.intensity=.76,t.add(a);let o=new id(0xe1f1ff,.76);return o.position.set(7,5,-8),t.add(o),a}(t,n),i=new td(32,1,.2,300);i.position.set(0,11,11);let a=r4(),o=new Uint8Array(589824),s=new Uint8Array(147456),l=new as(o,384,384),u=new as(s,384,384,k);for(let e of[l,u])e.magFilter=e.minFilter=c,e.needsUpdate=!0;let d=null,f=-1,p=function(e,t,n){let r=new Uint8Array(65536),i=new as(r,128,128);i.generateMipmaps=!0,i.magFilter=c,i.minFilter=1008;let a={uWet:{value:t},uOrifice:{value:0},uRedness:{value:1},uCap:{value:0},uSac:{value:1},uTool:{value:new Cn},uAxis:{value:new X(1,0)},uPress:{value:0},uFlux:{value:i},uState:{value:new Cn},uPale:{value:0},uNose:{value:0},uWound:{value:null},uNeedle:{value:new Cn},uHole:{value:Array.from({length:24},()=>new Cn)},uHoleReach:{value:0},uDry:{value:null},uInner:{value:null},uSpread:{value:0},uPore:{value:Array.from({length:16},()=>new Cn)},uPoreReach:{value:0}},o=new bl({map:e.map,normalMap:e.normalMap,roughness:.5,ior:1.43,specularIntensity:.76});o.onBeforeCompile=e=>{Object.assign(e.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      uniform sampler2D uWet; uniform float uPress; uniform vec4 uNeedle;
      varying vec2 vRest;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vRest = (uv - 0.5) * ${14 .toFixed(1)};
        transformed.y -= 0.046 * dimple(uv);
        // Под остриём кожа прогибается воронкой, за выходящей иглой тянется.
        float near = max(0.0, 1.0 - length(vRest - uNeedle.xy) / max(uNeedle.w, 0.01));
        transformed.y -= uNeedle.z * near * near;`).replace(`#include <common>`,`#include <common>
uniform sampler2D normalMap;
${e3(`normalMap`)}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vRest;
        ${E4}
        uniform sampler2D uWet, uFlux, uWound, uDry;
        uniform float uOrifice, uRedness, uCap, uSac, uPress, uPale, uNose, uSpread;
        float cloudNoise(vec2 p){
          vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          vec4 h = fract(sin(vec4(dot(i, vec2(127.1,311.7)), dot(i+vec2(1,0), vec2(127.1,311.7)),
            dot(i+vec2(0,1), vec2(127.1,311.7)), dot(i+vec2(1,1), vec2(127.1,311.7)))) * 43758.5453);
          return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y);
        }
        uniform vec4 uTool, uState, uNeedle;
        uniform vec2 uAxis;
        uniform vec4 uPore[16]; uniform float uPoreReach;
        ${t3}`).replace(`#include <map_fragment>`,`#include <map_fragment>
        vec4 pierced = stab(vRest, inverseTransformDirection(normalize(-vViewPosition), viewMatrix),
          inverseTransformDirection(normalize(vNormal), viewMatrix));
        // Поры чёрных точек: тесное тёмное кольцо у устья и блик на валике.
        // Само устье и валик — геометрия кожи.
        float poreLip = 0.0, poreShade = 1.0, poreDeep = 1.0;
        if (length(vRest) < uPoreReach) for (int i = 0; i < 16; i++) {
          vec4 p = uPore[i];
          if (p.z <= 0.0) continue;
          vec2 d = vRest - p.xy;
          float away = length(d), q = away / p.z;
          if (q > 2.4) continue;
          float bump = exp(-(q - 1.6) * (q - 1.6) / 0.16);
          poreLip = max(poreLip, bump * p.w);
          // Тень сгущается по мере того, как кожа заворачивает внутрь, без кольца.
          poreShade = min(poreShade, smoothstep(0.75, 1.75, q));
          // Завернувшаяся в канал кожа темнеет дальше, к цвету стенок.
          if (p.w > 0.0) poreDeep = min(poreDeep, smoothstep(0.7, 1.04, q));
        }
        vec4 relief = texture2D(normalMap, vNormalMapUv);
        vec4 film = texture2D(uWet, vMapUv);
        vec4 dermis = texture2D(uFlux, vMapUv);
        float rr = length(vRest), jitter = relief.a - 0.5;
        float opening = uOrifice;
        float haloR = (0.85 + uSac * 1.15 + uState.y * 0.34);
        float broad = (rr + 0.34 * jitter) / haloR;
        float halo = exp(-broad * broad) * uRedness;
        // След от 27 узлов растекается по капиллярной сети.
        vec4 shallow = textureLod(uFlux, vMapUv, 1.0);
        vec4 deep = textureLod(uFlux, vMapUv, 2.8);
        float trace = mix(shallow.g, deep.g, 0.36);
        // Воспаление пятнистое: по капиллярам, а не ровным кругом.
        float blotch = cloudNoise(vRest * 1.9 + 3.1), speckle = cloudNoise(vRest * 6.7 + 11.0);
        float mottle = 1.16 + 0.42 * (blotch - 0.5) + 0.22 * (speckle - 0.5);
        float blush = saturate((halo * (0.94 - jitter * 0.32) + (0.45 + 0.20*jitter) * smoothstep(0.05, 0.8, trace)) * mottle);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.98, 0.42, 0.43), blush);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.66, 0.38, 0.70), uState.z * halo);
        float head = (1.0 - smoothstep(0.21, 0.77 + 0.13 * uState.x,
          (rr + 0.27*jitter + 0.042*sin(vRest.x*9.0 + vRest.y*3.0)) / (uSac * mix(1.0, 0.74, uPale)))) * uCap;
        // Тонкая крышка пропускает свет от содержимого. В центре путь короче.
        vec3 contents = vec3(0.92,0.81,0.41);
        float cover = saturate(head * (0.89 + 0.11*uState.x));
        if (uPale > 0.5) {
          // Белый комедон: под крышкой лежит комковатое зерно сала, оно чуть
          // в стороне от середины и просвечивает неровно, сквозь рисунок кожи.
          float curds = cloudNoise(vRest * 11.0 + 2.0), flecks = cloudNoise(vRest * 27.0 + 9.0);
          float grain = 1.0 - smoothstep(0.13, 0.34, length(vRest - vec2(0.03, -0.02)) + 0.22 * (curds - 0.5) + 0.06 * (flecks - 0.5));
          contents = mix(vec3(0.82,0.62,0.46), vec3(0.82,0.62,0.27), grain) * (0.86 + 0.3 * curds);
          contents *= mix(vec3(1.0), diffuseColor.rgb / vec3(0.56, 0.31, 0.25), 0.3);
          cover = saturate(head * 0.42 + grain * uCap * 0.95);
        }
        vec3 transmitted = contents * (0.95 + jitter * 0.36) + vec3(0.02,0.05,0.15) * head * (1.0 - uPale);
        diffuseColor.rgb = mix(diffuseColor.rgb, transmitted, cover);
        // Внутренний разрыв: под кожей растекается мутное пятно, гной
        // мешается с кровью, по краю проступает синева.
        float bleedOut = 0.0;
        if (uSpread > 0.001) {
          vec2 wander = vRest + 0.3 * vec2(cloudNoise(vRest * 3.1), cloudNoise(vRest * 3.1 + 7.3));
          float cloud = cloudNoise(wander * 1.7), lumps = 0.65 * cloudNoise(wander * 4.3) + 0.35 * cloudNoise(wander * 9.7);
          float reachOut = uSac * (0.6 + 1.2 * uSpread);
          float d = rr / reachOut + (cloud - 0.5) * 0.9 + (lumps - 0.5) * 0.45;
          float fadeIn = smoothstep(0.0, 0.3, uSpread);
          float area = (1.0 - smoothstep(0.45, 1.1, d)) * fadeIn;
          float red = smoothstep(0.62 - 0.6 * uSpread, 1.2 - 0.52 * uSpread, 0.5 + (lumps - 0.5) * 1.5 + (cloud - 0.5) * 0.9);
          // Гной, гной с кровью, кровь: переходы мягкие, всё видно сквозь кожу.
          vec3 blot = red < 0.5 ? mix(vec3(0.66, 0.42, 0.13), vec3(0.34, 0.075, 0.032), red * 2.0)
            : mix(vec3(0.34, 0.075, 0.032), vec3(0.14, 0.006, 0.016), red * 2.0 - 1.0);
          blot = mix(blot * (0.94 + 0.3 * jitter), diffuseColor.rgb * blot * 1.5, 0.3);
          diffuseColor.rgb = mix(diffuseColor.rgb, blot, area * (0.78 - 0.3 * smoothstep(0.2, 1.0, d)));
          float rimBruise = smoothstep(0.55, 0.9, d) * (1.0 - smoothstep(0.95, 1.45, d)) * fadeIn;
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.66, 0.36, 0.62), rimBruise * 0.75);
          bleedOut = area;
        }
        float rim = uOrifice > 0.0 ? 1.0 - smoothstep(opening, opening + 0.16, rr) : 0.0;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.23, 0.035, 0.026), rim * 0.68);
        float td = uTool.w > 1.5 ? min(distance(vRest, uTool.xy + uAxis * uTool.z), distance(vRest, uTool.xy - uAxis * uTool.z)) - 1.1
                 : abs(distance(vRest, uTool.xy) - uTool.z);
        float blanch = (1.0 - smoothstep(0.04, 0.69, td)) * uPress;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.73,0.47,0.36), blanch * 0.66);
        float dry = texture2D(uDry, vMapUv).r;
        diffuseColor.rgb = mix(diffuseColor.rgb, film.rgb, film.a * 0.92);
        diffuseColor.rgb *= 1.0 - 0.46*dermis.a;
        // Края прокола и разрыва: воспалённый ободок, надорванный эпидермис и сырая дерма.
        vec3 cut = texture2D(uWound, vMapUv).rgb;
        float edge = cut.r * (255.0/420.0) - 128.0/420.0;
        float gore = 0.0;
        // clean = 1 у пореза лезвием: ни бахромы, ни лоскутков.
        float clean = 1.0 - cut.g;
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.93, 0.34, 0.33), cut.b * 0.8);
        if (edge < 0.14) {
          float grain = 0.55 * (cloudNoise(vRest * 13.0) - 0.5) * (1.0 - 0.9 * clean);
          float fibre = 0.55 * (cloudNoise(vRest * vec2(31.0, 11.0) + 5.0) - 0.5) * (1.0 - 0.9 * clean);
          float sore = 1.0 - smoothstep(0.0, mix(0.12, 0.07, clean), edge + 0.09 * grain);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.42, 0.05, 0.045), sore * mix(0.55, 0.3, clean));
          float patchy = 0.3 + 0.6 * cloudNoise(vRest * 7.0 + 17.0);
          float flap = smoothstep(0.006, 0.016, edge + 0.012 * fibre) * (1.0 - smoothstep(0.018, 0.034, edge - 0.04 * grain))
            * smoothstep(0.58, 0.8, patchy + 0.3 * fibre) * (1.0 - clean);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.66, 0.38, 0.31) * (1.0 + 0.5 * grain), flap * 0.25);
          gore = 1.0 - smoothstep(mix(0.004, 0.0, clean), mix(0.02, 0.008, clean), edge + 0.008 * fibre);
          // У пореза это та же кровь, что стоит в щели (woundMaterial).
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.24, 0.014, 0.012) * (1.0 + 0.8 * fibre), vec3(0.135, 0.0025, 0.002), clean), gore);
        }
        diffuseColor.rgb *= mix(vec3(1.0), vec3(1.06, 0.97, 0.95), poreLip);
        diffuseColor.rgb *= mix(vec3(0.74, 0.55, 0.5), vec3(1.0), poreShade) * mix(vec3(0.6, 0.62, 0.66), vec3(1.0), poreDeep);
        // Под остриём кожа бледнеет, на дне воронки тень.
        float prod = clamp(uNeedle.z * 5.0, 0.0, 1.0), from = length(vRest - uNeedle.xy);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.76, 0.5, 0.41), 0.6 * prod * exp(-from * from / 0.07));
        diffuseColor.rgb *= 1.0 - 0.5 * prod * exp(-from * from / 0.006);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.45, 0.09, 0.07), 0.45 * pierced.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, stabColor * stabShade, pierced.x);
        float wet = smoothstep(0.3,0.95,film.a);
        float tight = max(max(head, 0.6 * bleedOut), 0.42 * uState.y * halo);
        float oil = saturate(sampledDiffuseColor.a + 0.16 * uNose + 0.14 * halo);
        diffuseColor.a = 1.0;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(mix(0.71, 0.28, oil), 0.24, max(tight, rim * 0.7));
        // На скруглённой кромке поры блик не рассыпается искрами.
        roughnessFactor = max(roughnessFactor, 0.66 * max(poreLip, 1.0 - poreShade));
        // Сухая кромка разрыва не бликует сплошной нитью.
        roughnessFactor = mix(roughnessFactor, 0.55, (1.0 - smoothstep(0.02, 0.11, edge)) * (1.0 - gore) * (1.0 - 0.85 * (1.0 - cut.g)));
        roughnessFactor = mix(roughnessFactor, mix(0.2, 0.09, 1.0 - cut.g), gore);
        roughnessFactor = mix(roughnessFactor, mix(0.12, 0.52, dry), wet);
        roughnessFactor = mix(roughnessFactor, 0.56, pierced.x * (1.0 - wet));`).replace(`#include <normal_fragment_maps>`,`
        vec2 slope = (relief.rg - 0.502) * 2.0;
        slope *= (1.0 - 0.55 * tight) * (1.0 - 0.75 * wet * (1.0 - dry));
        // В воронке поры борозды кожи сжимались бы в полоски.
        slope *= 1.0 - 0.85 * max(poreLip, 1.0 - poreShade);
        // Мениск и блестящий валик по границе следа. Высота в миллиметрах.
        vec2 delta = 1.0 / vec2(textureSize(uWet, 0));
        vec2 nextWet = vec2(texture2D(uWet,vMapUv+vec2(delta.x,0.0)).a, texture2D(uWet,vMapUv+vec2(0.0,delta.y)).a);
        slope -= 0.004 * (nextWet - vec2(film.a)) / (delta * ${14 .toFixed(1)});
        vec2 away = vRest - uNeedle.xy;
        float reach = length(away), width = max(uNeedle.w, 0.01);
        slope -= away / max(reach, 1e-4) * (2.0 * uNeedle.z / width * max(0.0, 1.0 - reach / width));
        // Края прокола завёрнуты внутрь: свет ложится на одну сторону, тень на другую.
        slope -= pierced.zw * (1.0 - wet);
        // Края разреза чуть приподняты: по обе стороны ниточки ложатся блик и тень.
        if (edge < 0.05) {
          vec2 texel = 1.0 / vec2(textureSize(uWound, 0));
          vec2 rise = vec2(texture2D(uWound, vMapUv + vec2(texel.x, 0.0)).r - texture2D(uWound, vMapUv - vec2(texel.x, 0.0)).r,
            texture2D(uWound, vMapUv + vec2(0.0, texel.y)).r - texture2D(uWound, vMapUv - vec2(0.0, texel.y)).r);
          slope -= rise * mix(1.2, 5.0, cut.g) * (1.0 - smoothstep(0.0, 0.05, edge));
        }
        normal = normalize(tbn * vec3(slope,1.0));
        // Внутри прокола свет ложится на стенки самого хода.
        normal = normalize(mix(normal, normalize((viewMatrix * vec4(stabNormal, 0.0)).xyz), pierced.x * (1.0 - wet)));`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
        reflectedLight.indirectSpecular += lensLamp(normal,normalize(vViewPosition),1.0-roughnessFactor) * 0.42;
        #if NUM_DIR_LIGHTS > 0
          // Рассеяние в эпидермисе и дерме. Красный свет проходит дальше.
          float nearE = shallow.r;
          float farE = deep.r;
          float sharpE = max(0.0, dot(normal, directionalLights[0].direction));
          vec3 deltaE = (nearE - sharpE) * vec3(0.57,0.38,0.24)
                      + (farE - nearE) * vec3(0.36,0.13,0.055);
          vec3 correction = deltaE * directionalLights[0].color * RECIPROCAL_PI * diffuseColor.rgb;
          reflectedLight.directDiffuse += max(-0.56 * reflectedLight.directDiffuse, correction * (1.0 - 0.7*wet));
        #endif`)};let s=n.position.clone().normalize(),l,u,d=[0,0,0],f=new Float32Array(16384),p=new Float32Array(16384),m=new Int32Array(16384);for(let e=0,t=0;e<128;e++)for(let n=0;n<128;n++,t++){let r=($(n*.11,e*.11)-.5)*9+($(n*.31+7,e*.31)-.5)*4,i=($(n*.11+19,e*.11+5)-.5)*9+($(n*.31,e*.31+11)-.5)*4;m[t]=Math.max(0,Math.min(127,Math.round(e+i)))*128+Math.max(0,Math.min(127,Math.round(n+r)))}function h(e,t,n,r){for(let i=0;i<128;i++){let a=i*r,o=0;for(let t=-5;t<=5;t++)o+=e[a+Math.max(0,t)*n];for(let r=0;r<128;r++)t[a+r*n]=o/11,o+=e[a+Math.min(127,r+5+1)*n]-e[a+Math.max(0,r-5)*n]}}return{skin:o,uniforms:a,update:function(e,t){let{M:n}=e.grid,{N:a,X:o,marks:c}=e.tissue;if(!l||l.M!==n){l=new Float32Array(128),l.M=n,u=new Float32Array(128);for(let e=0;e<128;e++){let t=(e+.5)/128,r=(2*t-1)*7;l[e]=Math.min(n-1.001,t*(n-1));let i=0;for(;i<a-2&&o[i+1]<r;)i++;u[e]=i+(r-o[i])/(o[i+1]-o[i])}}let g=!1;for(let e=0,t=0;e<128;e++){let n=u[e]|0,r=u[e]-n;for(let e=0;e<128;e++,t++){let i=u[e]|0,o=u[e]-i,s=n*a+i,l=c[s]+(c[s+1]-c[s])*o,d=c[s+a]+(c[s+a+1]-c[s+a])*o;f[t]=l+(d-l)*r,f[t]>.002&&(g=!0)}}if(g)for(let e=0;e<2;e++)h(f,p,1,128),h(p,f,128,1);for(let e=0,i=0,a=0;e<128;e++){let o=l[e]|0,c=l[e]-o;for(let e=0;e<128;e++,i+=4,a++){let u=l[e]|0,d=l[e]-u,p=(o*n+u)*3,h=p+3*n,_=(1-d)*(1-c),v=d*(1-c),y=(1-d)*c,b=d*c;r[i]=255*Math.max(0,s.x*(t[p]*_+t[p+3]*v+t[h]*y+t[h+3]*b)+s.y*(t[p+1]*_+t[p+4]*v+t[h+1]*y+t[h+4]*b)+s.z*(t[p+2]*_+t[p+5]*v+t[h+2]*y+t[h+5]*b)),r[i+1]=g?Math.min(255,255*f[m[a]]):0,r[i+2]=0,r[i+3]=0}}let{goo:_}=e;for(let t=0;t<_.count;t++){if(_.held[t])continue;let n=3*t;e.grid.material(_.x[n],_.x[n+2],d);let i=Math.max(0,_.x[n+1]-d[1]);if(i>.85)continue;let a=(.5+d[0]/14)*128,o=(.5+d[2]/14)*128,s=(.29+i*.24)*128/14,c=.5*Math.exp(-i*4);for(let e=Math.max(0,Math.floor(o-s));e<Math.min(128,o+s);e++)for(let t=Math.max(0,Math.floor(a-s));t<Math.min(128,a+s);t++){let n=4*(e*128+t)+3,i=((t+.5-a)**2+(e+.5-o)**2)/(s*s);i<1&&(r[n]+=(255-r[n])*c*(1-i)**2)}}i.needsUpdate=!0}}}(a,l,r),{skin:m,uniforms:h}=p;h.uDry.value=u;let g=new Uint8Array(589824),_=new as(g,384,384);_.magFilter=_.minFilter=c,_.needsUpdate=!0,h.uInner.value=_;let v=function(e,t){let n=function(e,t,n,r){let i=new ao,a=e*7*n,o=new Float32Array(a*3),s=new Float32Array(a*3),c=[],l=[],u=[];for(let e=0;e<n;e++){let t=e*Math.PI*2/n;l.push(Math.cos(t)),u.push(Math.sin(t))}for(let r=0;r<e;r++)for(let e=0;e<t;e++)for(let t=0;t<n;t++){let i=(r*7+e)*n,a=i+t,o=i+(t+1)%n;c.push(a,o,a+n,o,o+n,a+n)}i.setIndex(c),i.setAttribute(`position`,new _a(o,3).setUsage(ct)),i.setAttribute(`normal`,new _a(s,3).setUsage(ct));let d=new rs(i,r);d.frustumCulled=!1;let f=new Z,p=new Z,m=new Z,h=new Float32Array(21),g=new Float32Array(7);return{mesh:d,write:function(e){let r=e*7*n*3;for(let e=0;e<=t;e++){let i=Math.max(0,e-1)*3,a=Math.min(t,e+1)*3;f.set(h[a]-h[i],h[a+1]-h[i+1],h[a+2]-h[i+2]),f.lengthSq()<1e-12&&f.set(0,1,0),f.normalize(),(!e||Math.abs(f.dot(p))>.99)&&(Math.abs(f.x)<.85?p.set(1,0,0):p.set(0,0,1)),m.crossVectors(f,p).normalize(),p.crossVectors(m,f);let c=g[e];for(let t=0;t<n;t++,r+=3)s[r]=p.x*l[t]+m.x*u[t],s[r+1]=p.y*l[t]+m.y*u[t],s[r+2]=p.z*l[t]+m.z*u[t],o[r]=h[e*3]+s[r]*c,o[r+1]=h[e*3+1]+s[r+1]*c,o[r+2]=h[e*3+2]+s[r+2]*c}},upload:function(e){d.visible=e>0,e&&(i.setDrawRange(0,e*t*n*6),i.attributes.position.needsUpdate=i.attributes.normal.needsUpdate=!0)},points:h,radius:g,steps:t}}(t.length,6,4,new yl({color:0xc8a98a,roughness:.4,transparent:!0,opacity:.42,depthWrite:!1})),r=new bl({color:0xe6d27a,emissive:2761736,roughness:.1,ior:1.36}),i={mesh:new rs(new cl(1,16,12),r)},a=new Z(0,1,0),o=new Z,s=[n,i].map(e=>e.mesh);for(let t of s)t.receiveShadow=!0,e.add(t);n.mesh.renderOrder=3,i.mesh.castShadow=!0;let c=[0,0,0];return{update:function(e){let{grid:r,field:s,comedones:l,needle:{tip:u}}=e;for(let i=0;i<t.length;i++){let{x:a,z:o,angle:u,length:d,seed:f}=t[i];r.sample(a,o,c);let p=s.depthAt(a,o)>.02||l?.list.some(e=>Math.hypot(e.u-a,e.v-o)<e.r*1.3);for(let t=0;t<=n.steps;t++){let r=Math.max(0,t-1)/(n.steps-1),i=.62*d*r,a=u+(f-.5)*r*2.6,o=c[0]+Math.sin(a)*i,s=c[2]+Math.cos(a)*i,l=c[1]-.04+(.95+f*.5-.95*r)*i;n.points[3*t]=t?o:c[0]-Math.sin(u)*.07,n.points[3*t+1]=t?Math.min(e.ceiling(o,s),l):c[1]-.22,n.points[3*t+2]=t?s:c[2]-Math.cos(u)*.07,n.radius[t]=p?0:(.0075+.005*f)*(1-.89*r*r)}n.write(i)}if(n.upload(t.length),i.mesh.visible=e.bead.volume>0&&e.tool.type===`needle`,i.mesh.visible){let t=Math.cbrt(e.bead.volume*.239);i.mesh.scale.set(t*.72,t*1.35,t*.72),i.mesh.quaternion.setFromUnitVectors(a,o.fromArray(y1.axis)),i.mesh.position.set(u[0]+y1.axis[0]*t,u[1]+y1.axis[1]*t,u[2])}},materials:s.map(e=>e.material)}}(n,a.roots),y=null,b=null,x=i3(),S=(e,t)=>new _a(e,t).setUsage(ct),C=new ao,w=new ao,T={position:S(x.patch.position,3),normal:S(x.patch.normal,3),uv:S(x.patch.uv,2),raw:S(x.patch.raw,2),index:S(x.patch.index,1)};for(let e of[`position`,`normal`,`uv`])C.setAttribute(e,T[e]);C.setIndex(T.index);for(let[e,t]of[[`position`,`position`],[`normal`,`normal`],[`uv`,`raw`],[`skin`,`uv`]])w.setAttribute(e,T[t]);w.setIndex(T.index);let E=(e,t,n)=>{n&&(e.addUpdateRange(t,n),e.needsUpdate=!0)},D=new ao;D.setAttribute(`position`,S(x.pus.position,3)),D.setAttribute(`normal`,S(x.pus.normal,3)),D.setAttribute(`color`,S(x.pus.color,3)),D.setAttribute(`media`,S(x.pus.media,4)),D.setIndex(S(x.pus.index,1));let O=function(e,t){let n=new bl({roughness:.42,specularIntensity:.42,envMapIntensity:.16,side:2});return n.onBeforeCompile=n=>{Object.assign(n.uniforms,{uSkin:{value:e},uNeedle:t.uNeedle,uHole:t.uHole,uHoleReach:t.uHoleReach,uPore:t.uPore,uPoreReach:t.uPoreReach,uInner:t.uInner}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec2 skin; uniform sampler2D uSkin; uniform vec4 uNeedle;
      varying vec2 vCut, vSkin; varying vec3 vSpot;
      ${e3(`uSkin`)}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vCut = uv; vSpot = position; vSkin = (skin - 0.5) * ${14 .toFixed(1)};
        // У лунки комедона стенка начинается у самой кромки: там без подъёма.
        transformed.y += (uv.x < -1.5 ? 0.0 : 0.004) - 0.046 * dimple(skin);
        float near = max(0.0, 1.0 - length((skin - 0.5) * ${14 .toFixed(1)} - uNeedle.xy) / max(uNeedle.w, 0.01));
        transformed.y -= uNeedle.z * near * near;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec2 vCut, vSkin; varying vec3 vSpot;
      uniform sampler2D uInner;
      ${t3}
      float cell(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      float grain(vec3 p) {
        vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(mix(cell(i), cell(i+vec3(1,0,0)), f.x), mix(cell(i+vec3(0,1,0)), cell(i+vec3(1,1,0)), f.x), f.y),
          mix(mix(cell(i+vec3(0,0,1)), cell(i+vec3(1,0,1)), f.x), mix(cell(i+vec3(0,1,1)), cell(i+vec3(1,1,1)), f.x), f.y), f.z);
      }`).replace(`#include <color_fragment>`,`
        vec3 bent = vSpot + 0.07 * vec3(grain(vSpot * 11.0), grain(vSpot * 11.0 + 7.0), grain(vSpot * 11.0 + 13.0));
        float fine = grain(vSpot * 47.0), bumps = grain(bent * 21.0 + 2.0), coarse = grain(bent * 8.0 + 4.0);
        float fibre = grain(bent * vec3(46.0, 9.0, 17.0) + 5.0), depth = vCut.y + 0.03 * (coarse - 0.5);
        // Сырая дерма: зерно грануляций и светлые волокна.
        vec3 flesh = mix(vec3(0.24, 0.012, 0.012), vec3(0.47, 0.055, 0.04), smoothstep(0.32, 0.75, bumps));
        flesh = mix(flesh, vec3(0.56, 0.2, 0.15), smoothstep(0.62, 0.84, fibre) * (1.0 - smoothstep(0.08, 0.24, depth)) * 0.8);
        flesh += vec3(0.1, 0.02, 0.012) * smoothstep(0.66, 0.9, fine);
        // Дольки жира в самой глубине, в крови.
        float fat = smoothstep(0.26, 0.4, depth) * smoothstep(0.58, 0.72, grain(bent * 13.0 + 9.0));
        flesh = mix(flesh, mix(vec3(0.62, 0.2, 0.06), vec3(0.8, 0.38, 0.14), bumps), fat * 0.6);
        // Натёкшая и свернувшаяся кровь.
        float clot = smoothstep(0.54, 0.74, grain(bent * 4.6 + 21.0) + 0.45 * smoothstep(0.08, 0.38, depth) - 0.18);
        flesh = mix(flesh, vec3(0.085, 0.002, 0.004) * (0.8 + 0.6 * bumps), clot * 0.88);
        flesh *= 1.0 - 0.46 * smoothstep(0.07, 0.46, depth) * (1.0 - 0.5 * fat);
        // Тонкая светлая кромка эпидермиса и под ней розовая дерма.
        flesh = mix(vec3(0.46, 0.09, 0.07) * (0.8 + 0.4 * fibre), flesh, smoothstep(0.01, 0.05, depth));
        diffuseColor.rgb = mix(vec3(0.6, 0.24, 0.18), flesh, smoothstep(0.002, 0.012, depth));
        // Порез лезвием ровный и залит кровью до самой кромки, в глубине раскрытой
        // щели видна дерма.
        // 2 — растянутая пора комедона: гладкие стенки цвета кожи, темнеющие вглубь.
        float pore = smoothstep(1.2, 1.8, vCut.x);
        float blade = smoothstep(0.35, 0.65, vCut.x) * (1.0 - pore);
        // Стенка пореза — это срез самих слоёв: светлая кромка эпидермиса, плотная
        // розовая дерма с белёсыми пучками коллагена, под ней дольки жира.
        float ragged = depth + 0.045 * (coarse - 0.5);
        vec3 section = mix(vec3(0.78, 0.47, 0.38), vec3(0.72, 0.22, 0.17), smoothstep(0.025, 0.065, ragged));
        section = mix(section, vec3(0.56, 0.09, 0.07), smoothstep(0.12, 0.32, ragged));
        float bundle = smoothstep(0.5, 0.74, grain(bent * vec3(13.0, 34.0, 13.0) + 17.0)) * smoothstep(0.05, 0.09, ragged) * (1.0 - smoothstep(0.24, 0.34, ragged));
        section = mix(section, vec3(0.84, 0.5, 0.4), bundle * 0.7);
        // Жёлтые дольки с тонкими перегородками.
        float lobe = grain(bent * 29.0 + 9.0), deepFat = smoothstep(0.4, 0.62, ragged);
        vec3 adipose = mix(vec3(0.44, 0.055, 0.042), mix(vec3(0.66, 0.24, 0.1), vec3(0.78, 0.4, 0.18), bumps), smoothstep(0.42, 0.78, lobe));
        section = mix(section, adipose, deepFat * 0.55);
        // Кровь выступает из перерезанных сосудов отдельными точками и потёками.
        float bleed = smoothstep(0.66, 0.82, grain(bent * vec3(12.0, 4.0, 12.0) + 3.0)) * smoothstep(0.06, 0.14, depth);
        section = mix(section, vec3(0.2, 0.004, 0.003), bleed * 0.85);
        section *= (0.9 + 0.2 * bumps) * (1.0 - 0.22 * smoothstep(0.3, 0.9, depth));
        diffuseColor.rgb = mix(diffuseColor.rgb, section, blade);
        // Изнутри полость выстлана воспалённой оболочкой с налётом гноя.
        float sacWall = 1.0 - smoothstep(-0.8, -0.2, vCut.x);
        vec3 lining = mix(vec3(0.36, 0.05, 0.04), vec3(0.55, 0.16, 0.1), bumps);
        lining = mix(lining, vec3(0.72, 0.42, 0.2), smoothstep(0.52, 0.74, grain(bent * 6.0 + 31.0)) * 0.6);
        diffuseColor.rgb = mix(diffuseColor.rgb, lining * (1.0 - 0.3 * smoothstep(0.4, 1.2, depth)), sacWall);
        // Лунка комедона: у края тон воспалённой кожи, ко дну сырая ткань с
        // белёсыми прожилками гноя.
        float socket = 1.0 - smoothstep(-1.8, -1.2, vCut.x);
        vec3 crater = mix(vec3(0.55, 0.22, 0.17), vec3(0.3, 0.038, 0.032), smoothstep(0.03, 0.34, depth + 0.1 * (coarse - 0.5)));
        // Тонкая светлая кромка порванного эпидермиса.
        crater = mix(vec3(0.66, 0.36, 0.3), crater, smoothstep(0.008, 0.045, depth + 0.03 * (fine - 0.5)));
        crater *= 0.86 + 0.28 * bumps;
        crater = mix(crater, vec3(0.7, 0.52, 0.29), smoothstep(0.58, 0.78, grain(bent * 7.5 + 3.0)) * smoothstep(0.18, 0.42, depth) * 0.75);
        diffuseColor.rgb = mix(diffuseColor.rgb, crater * (1.0 - 0.45 * smoothstep(0.22, 0.55, depth)), socket);
        // У устья стенка цвета кожи и темнеет постепенно.
        vec3 wall = mix(vec3(0.55, 0.26, 0.2), vec3(0.34, 0.13, 0.095), smoothstep(0.05, 0.24, depth));
        wall = mix(wall, vec3(0.085, 0.032, 0.022), smoothstep(0.2, 0.55, depth)) * (0.93 + 0.14 * bumps);
        // Ороговевшие чешуйки и сальный налёт на стенках.
        float waxy = smoothstep(0.6, 0.8, grain(vSpot * 23.0 + 41.0)) * smoothstep(0.02, 0.07, depth) * (1.0 - smoothstep(0.22, 0.4, depth));
        wall = mix(wall, vec3(0.44, 0.29, 0.11), waxy * 0.34) * (0.82 + 0.36 * fine);
        diffuseColor.rgb = mix(diffuseColor.rgb, wall, pore);
        float relief = (0.0035 * fine + 0.011 * bumps * (1.0 - clot) + 0.014 * coarse + 0.004 * fibre) * (1.0 - 0.8 * max(blade, pore))
          // На срезе выступают дольки и пучки волокон.
          + blade * (0.01 * smoothstep(0.46, 0.7, lobe) * deepFat + 0.005 * bundle + 0.002 * fine);
        // Тонкая рваная кромка крышки: на ней бугорки рассыпаются в серую крошку.
        relief *= mix(1.0, smoothstep(0.015, 0.06, depth), socket);
        // Налёт крови и гноя на стенках и дне: лежит пятнами и потёками, гуще в
        // глубине, у самой кромки тоньше.
        vec4 stain = texture2D(uInner, vSkin / ${14 .toFixed(1)} + 0.5);
        float blot = smoothstep(0.2, 0.75, grain(bent * vec3(9.0, 4.0, 9.0) + 27.0) + 0.3 * grain(vSpot * 31.0));
        float coated = stain.a * clamp(0.72 + 0.3 * blot + 0.15 * smoothstep(0.04, 0.3, depth), 0.0, 0.96) * smoothstep(0.004, 0.03, depth);
        // Гной на стенках кремовый, как сам гной, а не горчичный.
        vec3 tone = mix(stain.rgb, vec3(0.86, 0.76, 0.52), smoothstep(0.2, 0.55, stain.g));
        diffuseColor.rgb = mix(diffuseColor.rgb, tone * (0.85 + 0.3 * fine), coated);
        vec4 pierced = stab(vSkin, vec3(0.0, -1.0, 0.0), vec3(0.0, 1.0, 0.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, stabColor * stabShade, pierced.x);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(0.55, mix(0.46, 0.16, max(clot, smoothstep(0.5, 0.8, coarse))), smoothstep(0.02, 0.1, depth));
        roughnessFactor = mix(roughnessFactor, 0.18, sacWall);
        roughnessFactor = mix(roughnessFactor, 0.34, socket);
        // Срез влажный, но не зеркальный: блестит там, где натекла кровь.
        roughnessFactor = mix(roughnessFactor, mix(0.36, 0.17, bleed), blade * smoothstep(0.02, 0.08, depth));
        roughnessFactor = mix(roughnessFactor, 0.72, pore);
        roughnessFactor = mix(roughnessFactor, 0.3, coated);`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
        normal *= faceDirection;`).replace(`#include <normal_fragment_maps>`,`
        vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
        vec3 rx = cross(dy, normal), ry = cross(normal, dx);
        float det = dot(dx, rx);
        normal = normalize(max(abs(det), 1e-10) * normal - sign(det) * (rx * dFdx(relief) + ry * dFdy(relief)));`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        float dim = smoothstep(0.012, 0.44, vCut.y) * (1.0 - 0.35 * (1.0 - smoothstep(-0.8, -0.2, vCut.x)));
        reflectedLight.directDiffuse *= 1.0 - dim * vec3(0.34, 0.54, 0.56);
        reflectedLight.indirectDiffuse *= 1.0 - dim * vec3(0.2, 0.42, 0.44);
        reflectedLight.directSpecular *= 1.0 - 0.7 * dim;
        reflectedLight.indirectSpecular *= 1.0 - 0.75 * dim;
        // Канал поры узкий и глубокий: ко дну света почти не остаётся.
        float shaft = 1.0 - 0.82 * pore * smoothstep(0.06, 0.48, vCut.y);
        reflectedLight.directDiffuse *= shaft; reflectedLight.indirectDiffuse *= shaft;
        // Стенка канала матовая: блик на ней читается как стеклянное кольцо.
        reflectedLight.directSpecular *= shaft * (1.0 - 0.65 * pore); reflectedLight.indirectSpecular *= shaft * (1.0 - 0.65 * pore);`)},n}(a.normalMap,h),A=new rs(C,m),j=new rs(w,O),M=n3(),N=function(e,t){let n=18816,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Float32Array(n*4),s=[];for(let e=0;e<32;e++)for(let t=0;t<48;t++)for(let n=0;n<12;n++){let r=(e*49+t)*12,i=r+n,a=r+(n+1)%12;s.push(i,a,i+12,a,a+12,i+12)}let c=new ao;c.setIndex(s);let l=(e,t,n)=>c.setAttribute(e,new _a(t,n).setUsage(ct));l(`position`,r,3),l(`normal`,i,3),l(`color`,a,3),l(`media`,o,4);let u=new rs(c,t);u.frustumCulled=!1,u.receiveShadow=!0,e.add(u);let d=new Float32Array(147),f=new Float32Array(49),p=new Float32Array(49),m=new Z,h=new Z,g=new Z,_=new Z,v=new Map,y=[],b=[0,0,0],x=null,S=0;function C(e,t,n,r){let{goo:i}=e,a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0;for(let e=0;e<i.count;e++){if(i.held[e]||i.attached[e]||i.kind[e]===2!==t.blood)continue;let p=i.x[3*e]-n,m=i.x[3*e+2]-r,h=1-(p*p+m*m)/.45;if(h<=0)continue;let g=i.volume[e]*h*h;a+=g,o+=g*i.x[3*e],s+=g*i.x[3*e+2],c+=g*i.col[3*e],l+=g*i.col[3*e+1],u+=g*i.col[3*e+2],d+=g*(i.runny[e]??0),f+=g*(i.clot[e]+i.dried[e])}return a>0&&(t.tx=o/a,t.tz=s/a,t.col[0]=c/a,t.col[1]=l/a,t.col[2]=u/a,t.runny=d/a,t.clot=f/a,!0)}function w(e,t,n,r,i,a,o,s=.13){let c=v.get(t);c||(v.set(t,c={blood:n,x:r[0],z:r[2],tx:r[0],tz:r[2],col:[...hv[n?2:0]],runny:0,clot:0,to:[0,0,0],reach:[0,0,0],neck:a,lift:0,full:0,length:0,there:!1,snap:-1,base:null,near:0,seen:0}),C(e,c,r[0],r[2]),c.x=c.tx,c.z=c.tz),c.seen=S,c.snap=-1;let l=C(e,c,r[0],r[2]);l||(c.tx=r[0],c.tz=r[2]);let u=1-Math.exp(-o*8);c.x+=(c.tx-c.x)*u,c.z+=(c.tz-c.z)*u;let{tool:d}=e;fv(d,i,-.02,c.to),c.reach[0]=i[0]-d.x,c.reach[1]=i[1]-d.y,c.reach[2]=i[2]-d.z,c.neck=a,c.wide=s,c.length=Math.hypot(i[0]-c.x,i[1]-(c.base??r[1]),i[2]-c.z),c.there=l,c.full=l?Math.min(.26,.22*Math.max(0,c.length-.1)):0,c.lift+=(c.full-c.lift)*(1-Math.exp(-o*12))}function T(e){let{goo:t,needle:n}=e;x!==t&&(x=t,v.clear());let r=Math.min(.1,Math.max(0,e.time-(T.time??e.time)));T.time=e.time,S++;for(let n of t.threads){let i=3*n.a,a=3*n.b;e.immersed([t.x[i],t.x[i+1],t.x[i+2]],t.kind[n.a])?v.delete(n):w(e,n,t.kind[n.a]===2,[t.x[a],t.x[a+1],t.x[a+2]],[t.x[i],t.x[i+1],t.x[i+2]],o3(n.radius*.5,.028,.085),r)}for(let t of e.tethers)t.merged?v.delete(t):t.snap!==void 0||t.length<.12||t.volume<4e-4||w(e,t,t.kind===2,t.from,t.to,o3(.8*Math.sqrt(t.volume/(Math.PI*Math.max(.35,t.length))),.028,.085),r);for(let t of e.strings)w(e,t,!1,t.from,n.tip,.014+.022*Math.max(.3,1-t.length/1.9),r,.06);y.length=0;let i=0;for(let[e,t]of v){if(t.seen!==S){if(t.snap=t.snap<0?0:t.snap+r/.45,t.snap>=1){v.delete(e);continue}t.lift=t.full*(1-t.snap)**2}t.lift>.004&&(y.push(t),i=Math.imul(i,31)+Math.round(t.x*150)*7+Math.round(t.z*150)*13+Math.round(t.lift*200)|0)}return i*31+y.length}function E(e,t,n){let s=n.grid.height,c=+!!t.blood,l=t.blood?t.clot:-t.runny,u=e*49*12;for(let e=0;e<=48;e++){let v=Math.max(0,e-1),y=Math.min(48,e+1);m.set(d[3*y]-d[3*v],d[3*y+1]-d[3*v+1],d[3*y+2]-d[3*v+2]);let b=m.length();b<1e-9?m.set(0,1,0):m.divideScalar(b),(!e||Math.abs(m.dot(h))>.95)&&h.set(+(Math.abs(m.x)<.85),0,Math.abs(m.x)<.85?0:1),g.crossVectors(m,h).normalize(),h.crossVectors(g,m);let x=f[e],S=b>1e-9?o3((f[y]-f[v])/b,-3,3):0,C=d[3*e],w=d[3*e+1],T=d[3*e+2],E=Math.max(0,s.call(n.grid,C,T)-w),D=Math.min(1,Math.max(0,(E-.02)/.6));for(let n=0;n<12;n++,u++){let s=Math.cos(n*Math.PI*2/12),d=Math.sin(n*Math.PI*2/12),f=h.x*s+g.x*d,v=h.y*s+g.y*d,y=h.z*s+g.z*d;r[3*u]=C+f*x,r[3*u+2]=T+y*x,_.set(f-S*m.x,v-S*m.y,y-S*m.z).normalize(),r[3*u+1]=w+v*x*(1-.6*p[e]),_.setY(_.y+1.2*p[e]).normalize(),i[3*u]=_.x,i[3*u+1]=_.y,i[3*u+2]=_.z,a[3*u]=t.col[0],a[3*u+1]=t.col[1],a[3*u+2]=t.col[2],o[4*u]=Math.max(.35,6*x),o[4*u+1]=-D*(2-D),o[4*u+2]=c,o[4*u+3]=l}}}let D=(e,t)=>e<=t?1:Math.sqrt(Math.max(0,1-((e-t)/(48-t))**2)),O=[],k={blood:!1,col:[0,0,0],runny:0,clot:0},A=[],j=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z);function M(e,t,n){let r=n.length-1,i=0;for(let e=0;e<=r;e++){let t=n[e],a=((e?j(t,n[e-1]):0)+(e<r?j(t,n[e+1]):0))/(e&&e<r?2:1);A[e]=o3(.7*Math.sqrt(t.volume/(Math.PI*Math.max(.1,a))),.025,.115),i+=t.runny}k.runny=i/n.length,t.goo.pusColor(k.runny,k.col);for(let e=0;e<=48;e++){let t=e/48*r,i=Math.min(r-1,t|0),a=t-i,o=n[Math.max(0,i-1)],s=n[i],c=n[i+1],l=n[Math.min(r,i+2)],u=a*a,m=u*a,h=-.5*m+u-.5*a,g=1.5*m-2.5*u+1,_=-1.5*m+2*u+.5*a,v=.5*m-.5*u;d[3*e]=o.x*h+s.x*g+c.x*_+l.x*v,d[3*e+1]=o.y*h+s.y*g+c.y*_+l.y*v,d[3*e+2]=o.z*h+s.z*g+c.z*_+l.z*v;let y=Math.min(e,48-e)/5,b=1.3-.65*e/48;f[e]=(A[i]+(A[i+1]-A[i])*a)*b*(1+.1*Math.sin(t*1.6+n[0].jet))*(y<1?Math.sqrt(y*(2-y)):1),p[e]=0}E(e,k,t)}return{plan:T,draw:function(e,t){let n=0,r=(t,n)=>e.grid.height(t,n)+e.field.floor(t,n);for(let i of v.values()){if(n>=32)break;let a=Math.min(1,i.length/1.2),o=i.neck+(Math.min(.11,1.7*i.neck+.02)-i.neck)*a*a;if(i.snap>=0){let{tool:t}=e,a=(1-i.snap)**2,o=Math.min(.45,.3*i.length)*a;fv(t,[t.x+i.reach[0],t.y+i.reach[1],t.z+i.reach[2]],-.03,b);let s=i.x-b[0],c=i.z-b[2],l=Math.hypot(s,c)||1;for(let e=0;e<=48;e++){let t=e/48,n=b[0]+s/l*o*t*.7,u=b[2]+c/l*o*t*.7;f[e]=i.neck*(1.9-1.3*t)*(.35+.65*a)*D(e,40),d[3*e]=n,d[3*e+2]=u,d[3*e+1]=Math.max(r(n,u)+.6*f[e],b[1]-o*t*t),p[e]=0}E(n++,i,e);continue}let s=r(i.x,i.z),c=Math.max(t(i.x,i.z)-.02,s+.04),l=i.there?o3(.04+.45*(c-s),i.neck,Math.max(i.neck,Math.min(i.wide,i.neck+.08*(i.length-.25)))):1.4*i.neck,u=i.to[0]-i.x,m=i.to[2]-i.z,h=c-.3,g=c+Math.min(.24+.06*i.length,.05+.5*Math.max(0,i.to[1]-c)),_=i.x+.4*u,y=i.z+.4*m,x=c+.45*(i.to[1]-c),S=.05*i.length+.05*Math.max(0,i.length-.9),C=0,w=0,T=0;for(let e of v.values()){if(e===i||e.snap>=0||e.blood!==i.blood)continue;let t=(e.x+e.to[0])/2-(i.x+i.to[0])/2,n=(e.z+e.to[2])/2-(i.z+i.to[2])/2,r=1-Math.hypot(t,n)/1.1;r>0&&(C+=t*r,w+=n*r,T+=r)}let O=T?.5/(1+T)*Math.min(1,i.length/1.5):0,k=-1;for(let e=0;e<=48;e++){let n=.5-.5*Math.cos(Math.PI*e/48),a=1-n,o=4*n*a,s=a*a*a,c=3*a*a*n,l=3*a*n*n,u=n*n*n,f=(s+c)*i.x+l*_+u*i.to[0]+C*O*o,p=(s+c)*i.z+l*y+u*i.to[2]+w*O*o,m=s*h+c*g+l*x+u*i.to[1]-o*S,v=t(f,p);k<0&&n>.06&&m>v+.12&&(k=e),d[3*e]=f,d[3*e+2]=p,d[3*e+1]=n<.06?m:Math.max(r(f,p)+.6*i.neck,v-.06,m)}for(let e=0;e<8;e++)for(let e=1,t=d[1];e<48;e++){let n=d[3*e+1];d[3*e+1]=.25*t+.5*n+.25*d[3*e+4],t=n}let A=0,j=0;for(let e=0;e<=48;e++)e&&(j+=Math.hypot(d[3*e]-d[3*e-3],d[3*e+1]-d[3*e-2],d[3*e+2]-d[3*e-1])),e===Math.max(0,k)&&(A=j),f[e]=j;for(let e=0;e<=48;e++){let t=Math.max(0,f[e]-A),n=j-f[e],r=(l-i.neck)*Math.max(0,1-t/Math.min(.55,.6*i.length+.05))**2,a=(o-i.neck)*Math.max(0,1-n/.4)**2,s=Math.max(0,(.1-n)/.1),c=Math.min(1,f[e]/(A+.08)),u=(i.neck*(1+.16*Math.sin(t*7+i.x*13))+r+a)*Math.sqrt(Math.max(0,1-s*s))*c*c*(3-2*c);p[e]=Math.max(0,1-t/.55)*Math.min(1,n/.3),f[e]=e===0||e===48?0:u}E(n++,i,e)}if(n=function(e,t){O.length=0;let n=new Map;for(let e of t.flying){let t=n.get(e.jet);t||n.set(e.jet,t=[]),t.push(e)}for(let r of n.values())for(let n=1,i=0;n<=r.length;n++)if(!(n<r.length&&j(r[n-1],r[n])<.9)){if(n-i>1&&e<32)M(e++,t,r.slice(i,n));else for(let e=i;e<n;e++)O.push(r[e]);i=n}return e}(n,e),u.visible=n>0,n){c.setDrawRange(0,n*48*12*6);for(let e of Object.values(c.attributes))e.clearUpdateRanges(),e.addUpdateRange(0,n*49*12*e.itemSize),e.needsUpdate=!0}},cones:y,mesh:u,loose:O}}(n,M),P=0,F=new rs(D,n3(h.uPale));for(let e of[A,j,F])e.frustumCulled=!1,e.receiveShadow=!0,e.visible=!1,n.add(e);let I=new ni;n.add(I);let L=new ao,R=function(){let e=new Float32Array(1),t=new Float32Array(1),n=new Float32Array(1),r=new Float32Array(1),i=new Int32Array(1),a=new Float32Array(1),o=new Float32Array(1),s=new Float32Array(1),c=new Float32Array(1),l=new Int32Array(1),u=new Int32Array(1),d=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7],f=Array.from({length:256},(e,t)=>{let n=[];for(let e=0;e<d.length;e+=2){let r=d[e],i=d[e+1];(t>>r&1)!=(t>>i&1)&&n.push(r,i)}return n}),p=new Float32Array(18e4),m=new Float32Array(18e4),h=new Float32Array(18e4),g=new Float32Array(24e4),_=new Uint32Array(108e4),v={position:p,normal:m,color:h,media:g,index:_,vertices:0,indices:0},y=.095;v.build=function(d,C,w,T,E,D){if(v.vertices=0,v.indices=0,!C)return v;let O=1e9,k=1e9,A=1e9,j=-1e9,M=-1e9,N=-1e9;for(let e=0;e<C*6;e+=6)O=Math.min(O,d[e]),k=Math.min(k,d[e+1]),A=Math.min(A,d[e+2]),j=Math.max(j,d[e]),M=Math.max(M,d[e+1]),N=Math.max(N,d[e+2]);let P=[.055,.072].find(e=>((e,t)=>((j-O)/e+14)*((M-k)/e+14)*((N-A)/e+14)<t)(e,e<y?56e3:7e4))??.095,F,I,L;for(y=P,O=Math.floor((O-.34)/P-1)*P,k=Math.floor((k-.34)/P-1)*P,A=Math.floor((A-.34)/P-1)*P;F=Math.ceil((j+.34+P-O)/P)+1,I=Math.ceil((M+.34+P-k)/P)+1,L=Math.ceil((N+.34+P-A)/P)+1,!(F*I*L<=9e5);)P*=1.2;let R=F*I*L;if(e.length<R){let l=Math.min(9e5,Math.ceil(R*1.45));e=new Float32Array(l),t=new Float32Array(l),n=new Float32Array(l),r=new Float32Array(l),i=new Int32Array(l),a=new Float32Array(l),o=new Float32Array(l),s=new Float32Array(l),c=new Float32Array(l)}e.fill(0,0,R),t.fill(0,0,R),n.fill(0,0,R),r.fill(0,0,R),a.fill(0,0,R),o.fill(0,0,R),s.fill(0,0,R),c.fill(0,0,R),l.length<I*L&&(l=new Int32Array(Math.ceil(I*L*1.4)),u=new Int32Array(l.length)),l.fill(F,0,I*L),u.fill(-1,0,I*L);let z=F*I;for(let i=0;i<C*6;i+=6){let f=w?.[i/6]||0,p=T?.[i/6]||0,m=D?.[i/6]||0,h=f===0?.318+Math.min(.034,Math.max(-.03,(d[i+5]-.31)*.32)):f===1?.306:.292,g=E?E[i/6]:1,_=g<.75?1.6:1;h*=g;let v=h*h,y=d[i]-O,b=d[i+1]-k,x=d[i+2]-A,S=Math.ceil((y-h)/P),C=Math.floor((y+h)/P);for(let h=Math.ceil((x-.34)/P);h<=(x+.34)/P;h++){let g=h*P-x;for(let x=Math.ceil((b-.34)/P);x<=(b+.34)/P;x++){let w=(x*P-b)*_,T=g*g+w*w;if(T>=v)continue;let E=h*I+x;l[E]>S&&(l[E]=S),u[E]<C&&(u[E]=C);let D=E*F+S;for(let l=S;l<=C;l++,D++){let u=l*P-y,h=1-(T+u*u)/v;if(h<=0)continue;let g=h*h*h;e[D]+=g,t[D]+=g*d[i+3],n[D]+=g*d[i+4],r[D]+=g*d[i+5],f===1&&(a[D]+=g),m&&(c[D]+=g*m),f===2?(o[D]+=g,s[D]+=g*p):f===0&&(s[D]+=g*p)}}}}i.fill(-1,0,R);let B=[0,1,F,F+1,z,z+1,z+F,z+F+1],V=0,H=(e,t,n,r,i)=>{e<0||t<0||n<0||r<0||V+6>_.length||(i?(_[V++]=e,_[V++]=n,_[V++]=t,_[V++]=t,_[V++]=n,_[V++]=r):(_[V++]=e,_[V++]=t,_[V++]=n,_[V++]=t,_[V++]=r,_[V++]=n))},U=0,ee=new Float32Array(8);for(let d=0;d<L-1;d++)for(let _=0;_<I-1;_++){let v=d*I+_,y=Math.max(0,Math.min(l[v],l[v+1],l[v+I],l[v+I+1])-1),b=Math.min(F-2,Math.max(u[v],u[v+1],u[v+I],u[v+I+1])),x=v*F+y;for(let l=y;l<=b;l++,x++){let u=0;for(let t=0;t<8;t++)ee[t]=e[x+B[t]],ee[t]>.46&&(u|=1<<t);if(u===0||u===255||U>=6e4)continue;let v=0,y=0,b=0,S=0,C=0,w=0,T=0,E=0,D=0,j=0,M=0,N=0,R=0,V=0,te=0,W=f[u];for(let e=0;e<W.length;e+=2){let t=W[e],n=W[e+1],r=(.46-ee[t])/(ee[n]-ee[t]);v+=(t&1)+r*((n&1)-(t&1)),y+=(t>>1&1)+r*((n>>1&1)-(t>>1&1)),b+=(t>>2)+r*((n>>2)-(t>>2)),S++}for(let i=0;i<8;i++){let l=x+B[i];C+=t[l],w+=n[l],T+=r[l],E+=e[l],N+=a[l],R+=o[l],V+=s[l],te+=c[l],D+=(i&1?1:-1)*ee[i],j+=(i&2?1:-1)*ee[i],M+=(i&4?1:-1)*ee[i]}let ne=U*3,G=Math.sqrt(D*D+j*j+M*M)||1,re=l+v/S,ie=_+y/S,ae=d+b/S;D/=G,j/=G,M/=G,p[ne]=O+re*P,p[ne+1]=k+ie*P,p[ne+2]=A+ae*P,m[ne]=-D,m[ne+1]=-j,m[ne+2]=-M,h[ne]=C/E,h[ne+1]=w/E,h[ne+2]=T/E;let oe=0;for(let t=1;t<=10;t++){let n=Math.round(re+D*t),r=Math.round(ie+j*t),i=Math.round(ae+M*t);if(n<0||n>=F||r<0||r>=I||i<0||i>=L)break;let a=e[n+r*F+i*z];if(oe+=P*Math.min(1,Math.max(0,(a-.12)/.68)),a<.46)break}if(g[4*U]=oe,g[4*U+1]=N>0?N/E:-te/E,g[4*U+2]=R/E,g[4*U+3]=V/E,i[x]=U++,!l||!_||!d)continue;let se=u&1,ce=!se;se!==(u>>1&1)&&H(i[x-F-z],i[x-z],i[x-F],i[x],ce),se!==(u>>2&1)&&H(i[x-1-z],i[x-1],i[x-z],i[x],ce),se!==(u>>4&1)&&H(i[x-1-F],i[x-F],i[x-1],i[x],ce)}}return v.vertices=U,v.indices=V,function(e,t){for(let n of[.55,-.57,.55,-.57,.4]){S(p,e,t);for(let t=0,r=0;t<e;t++,r+=3){let e=x[t];if(!e)continue;let i=n/e,a=1-n;p[r]=p[r]*a+b[r]*i,p[r+1]=p[r+1]*a+b[r+1]*i,p[r+2]=p[r+2]*a+b[r+2]*i}}for(let n=0;n<3;n++){S(m,e,t);for(let t=0;t<e;t++)if(x[t]){let e=t*3,n=m[e]+b[e]/x[t],r=m[e+1]+b[e+1]/x[t],i=m[e+2]+b[e+2]/x[t],a=Math.sqrt(n*n+r*r+i*i)||1;m[e]=n/a,m[e+1]=r/a,m[e+2]=i/a}}}(U,V),v};let b=new Float32Array(18e4),x=new Uint16Array(6e4);function S(e,t,n){b.fill(0,0,t*3),x.fill(0,0,t);for(let t=0;t<n;t+=3){let n=_[t],r=_[t+1],i=_[t+2],a=n*3,o=r*3,s=i*3;b[a]+=e[o],b[a+1]+=e[o+1],b[a+2]+=e[o+2],x[n]++,b[o]+=e[s],b[o+1]+=e[s+1],b[o+2]+=e[s+2],x[r]++,b[s]+=e[a],b[s+1]+=e[a+1],b[s+2]+=e[a+2],x[i]++}}return v}();L.setAttribute(`position`,new _a(R.position,3).setUsage(ct)),L.setAttribute(`normal`,new _a(R.normal,3).setUsage(ct)),L.setAttribute(`color`,new _a(R.color,3).setUsage(ct)),L.setIndex(new _a(R.index,1).setUsage(ct)),L.setAttribute(`media`,new _a(R.media,4).setUsage(ct));let z=new rs(L,M);z.frustumCulled=!1,z.castShadow=!0,z.receiveShadow=!0,n.add(z);let B=new Float32Array(9720),V=new Uint8Array(1620),H=new Float32Array(1620),U=new Float32Array(1620),ee=new Float32Array(1620),te=-1,W=-1,ne=T4(n,h),G=null,re=-1,ie=new WeakMap,ae=new ms(new cl(1,20,12),new bl({roughness:.08,ior:1.42}),80);ae.frustumCulled=!1,ae.receiveShadow=!0,ae.count=0,ae.setColorAt(0,new li),n.add(ae);let oe=new ti,se=new li,ce=new Uint8Array(1620),le=[0,0,0],ue=function(){let e=new Float32Array(27e4),t=new Float32Array(27e4),n=new Float32Array(27e4),r=new Float32Array(36e4),i=new Uint32Array(54e4),a={position:e,normal:t,color:n,media:r,index:i,vertices:0,indices:0},o=new Float32Array(9e4),s=new Float32Array(9e4),c=new Float32Array(9e4),l=new Uint8Array(9e4),u=new Float32Array(9e4),d=new Float32Array(9e4),f=new Float32Array(9e4),p=new Float32Array(45e4),m=new Int32Array(9e4),h=new Uint8Array(9e4),g=new Int32Array(9e4),_=[c3,.044].map(()=>({rise:new Float32Array(200704),stamp:new Int32Array(200704)})),v=!1,y=0,b=new Float32Array(9e4),x=new Int32Array(9e4),S=new Int32Array(9e4),C=new Uint8Array(9e4),w=new Float32Array(16384).fill(-9),T=e=>Math.max(0,Math.min(127,Math.round(e/.14)+64));a.top=(e,t)=>w[T(t)*128+T(e)];function E(E,D,O,k){let A=1e9,j=1e9,M=-1e9,N=-1e9,P=0,F=0,I=0;for(let e of O){let t=E.x[3*e],n=E.x[3*e+2];A=Math.min(A,t),j=Math.min(j,n),M=Math.max(M,t),N=Math.max(N,n),P+=E.volume[e],E.kind[e]===2&&(F+=E.volume[e]),I+=(E.clot[e]+E.dried[e])*E.volume[e]}if(!(P>0))return;I=Math.min(1,I/P),F/P*(1-I);let L=.55+Math.min(.5,.2*Math.max(0,P-.3));A-=L,j-=L,M+=L,N+=L;let R=(M-A)*(N-j)/(c3*c3);R>12e3?v=!0:R>7e3&&R<8500&&(v=!1);let z=R>7e3&&v?.044:c3;for(;((M-A)/z+3)*((N-j)/z+3)>36e3;)z*=1.2;A=Math.floor(A/z)*z,j=Math.floor(j/z)*z;let B=Math.ceil((M-A)/z)+1,V=Math.ceil((N-j)/z)+1;if(a.vertices+B*V>9e4)return;let H=B*V;o.fill(0,0,H),f.fill(0,0,H),p.fill(0,0,H*5),l.fill(0,0,H);let U=e=>(l[e]||(l[e]=1,s[e]=D.height(A+e%B*z,j+(e/B|0)*z),c[e]=s[e]+D.depth),s[e]);for(let e of O){let t=E.kind[e]===2,n=E.clot[e],r=E.pace[e]*7.31%1,i=E.pace[e]*91,a=E.x[3*e]+n*.1*Math.sin(i),s=E.x[3*e+2]+n*.1*Math.cos(i*1.7),c=(t?.3:.27)*(1+.35*k(a,s)*(1-n))*(1+n*(.3-.55*(r*3%1))),l=3*E.volume[e]*(1+n*(r-.45)*.6)/(Math.PI*c*c),u=E.col[3*e],d=E.col[3*e+1],m=E.col[3*e+2],h=1/(c*c),g=E.kind[e]===0?-(E.runny?.[e]??0):E.clot[e]+E.dried[e];for(let e=Math.max(0,Math.ceil((s-c-j)/z));e<=Math.min(V-1,(s+c-j)/z);e++){let n=j+e*z-s,r=c*c-n*n;if(r<=0)continue;let i=Math.sqrt(r);for(let r=Math.max(0,Math.ceil((a-i-A)/z)),s=Math.min(B-1,(a+i-A)/z);r<=s;r++){let i=A+r*z-a,s=(i*i+n*n)*h;if(s>=1)continue;let c=e*B+r,_=(1-s)*(1-s),v=_*_,y=5*c;o[c]+=l*_,f[c]+=v,p[y]+=u*v,p[y+1]+=d*v,p[y+2]+=m*v,p[y+3]+=t*v,p[y+4]+=g*v}}}let ee=8e-4+.0045*(1-F/P)+.03*I,te=0,W=!0;h.fill(0,0,H);let ne=e=>c[e]-U(e)>=.025,G=e=>{let t=e%B;h[e]=1,g[te++]=e,t&&U(e-1),t<B-1&&U(e+1),e>=B&&U(e-B),e+B<H&&U(e+B)};for(let e=0;e<H;e++){if(!(o[e]>2e-4))continue;let t=e%B;(ne(e)||t&&ne(e-1)||t<B-1&&ne(e+1)||e>=B&&ne(e-B)||e+B<H&&ne(e+B))&&G(e)}let re=(e,t)=>{let n=s[e]+o[e],r=s[t]+o[t];if(r>n){let i=e;e=t,t=i;let a=n;n=r,r=a}let i=n-r-ee;if(i<=0||c[t]-s[t]<.025)return;let a=Math.min(i*.24,o[e]*.25);if(a>2e-5){if(W=!0,o[e]-=a,o[t]+=a,!f[t]){let n=f[e]||1;for(let r=0;r<5;r++)p[5*t+r]=p[5*e+r]/n*1e-4;f[t]=1e-4}h[t]||G(t)}};for(let e=0;e<10&&W;e++){let t=te,n=e&1;W=!1;for(let e=0;e<t;e++){let r=g[n?t-1-e:e],i=r%B;i<B-1&&re(r,r+1),r+B<H&&re(r,r+B),i&&!h[r-1]&&re(r,r-1),r>=B&&!h[r-B]&&re(r,r-B)}}let ie=(.42-.16*F/P)*z,ae=0;for(let e=0;e<H;e++)if(o[e]>.3){let t=e%B;t>1&&t<B-2&&e>=2*B&&e<H-2*B&&(S[ae++]=e)}if(ae){C.fill(0,0,H);let e=ae;for(let t=0;t<e;t++)C[S[t]]=1;let t=(t,n,r)=>{U(n);let i=s[t]+o[t]-s[n]-o[n]-ie*r;if(!(i>.004))return!1;let a=Math.min(i*.45,(o[t]-.18)*.4);if(!(a>1e-4))return!1;if(o[t]-=a,o[n]+=a,!f[n]){let e=f[t]||1;for(let r=0;r<5;r++)p[5*n+r]=p[5*t+r]/e*1e-4;f[n]=1e-4}let c=n%B;return!C[n]&&o[n]>.3&&c>1&&c<B-2&&n>=2*B&&n<H-2*B&&e<S.length&&(C[n]=1,S[e++]=n),!0};for(let n=0,r=!0;n<12&&r;n++){r=!1;let i=e;for(let e=0;e<i;e++){let a=S[n&2?i-1-e:e];U(a),o[a]<=.3||(n&1?(t(a,a-B-1,Math.SQRT2)&&(r=!0),t(a,a-B+1,Math.SQRT2)&&(r=!0),t(a,a+B-1,Math.SQRT2)&&(r=!0),t(a,a+B+1,Math.SQRT2)&&(r=!0)):(t(a,a-1,1)&&(r=!0),t(a,a+1,1)&&(r=!0),t(a,a-B,1)&&(r=!0),t(a,a+B,1)&&(r=!0)))}}}let oe=0;for(let e=0;e<H;e++)oe+=o[e];for(let e=0;e<3;e++){for(let e=0;e<H;e+=B){let t=e+B-1;u[e]=u[t]=0;for(let n=e+1;n<t;n++)u[n]=(o[n]*2+o[n-1]+o[n+1])*.25}for(let e=B;e<H-B;e++)o[e]=(u[e]*2+u[e-B]+u[e+B])*.25}let se=z*Math.SQRT2;for(let e=0;e<H;e++){let t=e%B,n=o[e]-s3,r=n>0;if(u[e]=9,!t||t===B-1||e<B||e>=H-B||o[e-1]>s3===r&&o[e+1]>s3===r&&o[e-B]>s3===r&&o[e+B]>s3===r)continue;let i=Math.hypot(o[e+1]-o[e-1],o[e+B]-o[e-B])/(2*z);u[e]=Math.min(Math.abs(n)/Math.max(.05,i),1.2*z)}for(let e=B+1;e<H-B-1;e++)u[e]=Math.min(u[e],u[e-1]+z,u[e-B]+z,u[e-B-1]+se,u[e-B+1]+se);for(let e=H-B-2;e>B;e--)u[e]=Math.min(u[e],u[e+1]+z,u[e+B]+z,u[e+B+1]+se,u[e+B-1]+se);for(let e=0;e<H;e++)d[e]=o[e]>s3?0:Math.max(-.09,-.6*u[e]);let ce=1-.83*F/P,le=0;for(let e=0;e<H;e++){let t=e%B;if(!(o[e]>s3)||!t||t===B-1||e<B||e>=H-B)continue;let n=o[e],r=U(e),i=r+n-c[e];if(i>0&&(n-=i-ce*Math.tanh(i/ce)),c[e]-r<.025){let t=Math.max(4*z,Math.min(.28,n*2.4)),r=Math.min(1,u[e]/t);n*=Math.sqrt(r*(2-r))}d[e]=n,le+=o[e]}let ue=le?Math.max(1,Math.min(1.25,oe/le)):1,de=Math.max(.05,Math.min(1,(P/.02)**1.2));for(let e=0;e<2;e++){o.set(d.subarray(0,H));for(let e=1;e<V-1;e++)for(let t=1;t<B-1;t++){let n=e*B+t,r=o[n];if(r<=0)continue;let i=4*(U(n)+r),a=4;o[n-1]>0&&(i+=U(n-1)+o[n-1],a++),o[n+1]>0&&(i+=U(n+1)+o[n+1],a++),o[n-B]>0&&(i+=U(n-B)+o[n-B],a++),o[n+B]>0&&(i+=U(n+B)+o[n+B],a++);let l=c[n]-s[n]>=.025?1:Math.max(0,Math.min(1,u[n]/(4*z)-.25));d[n]=r+(Math.max(2e-4,Math.min(r*1.4+.01,i/a-s[n]))-r)*l}}if(te){let e=ue*de;for(let t=0;t<H;t++)b[t]=d[t]>0?U(t)+d[t]*e:0;let t=0;for(let e=1;e<V-1;e++)for(let n=1;n<B-1;n++){let r=e*B+n;h[r]&&d[r]>0&&d[r-1]>0&&d[r+1]>0&&d[r-B]>0&&d[r+B]>0&&(x[t++]=r)}for(let e=0,n=!0;e<20&&n;e++){n=!1;for(let r=0;r<t;r++){let i=x[e&1?t-1-r:r],a=(b[i-1]+b[i+1]+b[i-B]+b[i+B])*.25-b[i];a>.0015&&(b[i]+=a*1.5,n=!0)}}for(let n=0;n<t;n++){let t=x[n];d[t]=(b[t]-U(t))/e}}let fe=z===c3?_[0]:z===.044?_[1]:null;if(fe&&D.dt!==void 0){let e=1-Math.exp(-D.dt*(20+25*F/P)),t=Math.round(A/z)+224,n=Math.round(j/z)+224;for(let r=1;r<V-1;r++){let i=(n+r)*448+t,a=n+r>=0&&n+r<448;for(let n=1;n<B-1;n++){let o=r*B+n,s=i+n;if(!(!(d[o]>0)||!a||t+n<0||t+n>=448)){if(fe.stamp[s]===y-1){let t=d[o]-fe.rise[s];t<.3&&t>-.3&&(d[o]=fe.rise[s]+t*e)}fe.rise[s]=d[o],fe.stamp[s]=y}}}}let pe=a.vertices;for(let t=0;t<H;t++){m[t]=-1;let i=t%B,a=t/B|0;if(!i||!a||i===B-1||a===V-1)continue;let o=9;if(d[t]<=0){let e=0,n=0;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=t+r*B+i;d[a]>0&&(n+=U(a)+d[a]*ue*de,e++)}if(e)o=n/e;else if(d[t]<=-.075||c[t]-U(t)>=.025)continue}let s=A+i*z,l=j+a*z;if(Math.abs(s)>7||Math.abs(l)>7)continue;m[t]=pe;let h=U(t),g=c[t]-h>.08?D.void?.(s,l)??0:0,_=d[t]>0?d[t]*ue*de:0,v=_>0?h+Math.min(.011,.6*u[t])+_:Math.min(h+Math.min(0,d[t]),o-.005);if(_>0&&D.cones){let e=0;for(let t of D.cones){let n=Math.hypot(s-t.x,l-t.z);n>=a3.wide||(n<t.near&&(t.near=n,t.base=v),e=Math.max(e,t.lift*(1-(n/a3.wide)**2)**3))}v+=e*Math.min(1,u[t]/.12)}if(D.lid){let e=D.lid(s,l)-.012,t=D.ring,n=t?Math.max(0,Math.min(1,(_-.13)/.2)):0;if((n*=n*(3-2*n))&&(n*=Math.max(0,Math.min(1,(h+_+.22-t.y)/.14))),v>e&&(v+=(e-v)*(1-n)),n){let e=Math.abs(Math.hypot(s-t.x,l-t.z)-t.R);if(e<.34){let r=t.y+Math.sqrt(.34*.34-e*e)-.06+.2*Math.max(0,_-.33);r>v&&(v+=(r-v)*n)}}}if(e[3*pe]=s,e[3*pe+1]=v,e[3*pe+2]=l,_>.02){let e=T(l)*128+T(s);v>w[e]&&(w[e]=v)}let y=t;if(!f[y])for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++)f[t+e*B+n]>f[y]&&(y=t+e*B+n);let b=f[y]||1;for(let e=0;e<3;e++)n[3*pe+e]=p[5*y+e]/b;g&&(g*=1-Math.max(0,Math.min(1,(_-.03)/.08))),r[4*pe]=_*3.5*(1-g)-.05*g;let x=Math.max(0,Math.min(1,(c[t]-h-.05)/.2))*Math.max(0,Math.min(1,(c[t]+.1-v)/.12));r[4*pe+1]=D.occlusion?-Math.max(D.occlusion(c[t]-v),.75*x):0,r[4*pe+2]=f[y]?p[5*y+3]/b:F/P,r[4*pe+3]=p[5*y+4]/b,pe++}a.vertices=pe;let me=(t,n)=>m[t]>=0?e[3*m[t]+1]:n;for(let n=0;n<H;n++){let r=m[n];if(r<0)continue;let i=e[3*r+1],a=(me(n+1,i)-me(n-1,i))/(2*z),o=(me(n+B,i)-me(n-B,i))/(2*z),s=1/Math.hypot(a,1,o);t[3*r]=-a*s,t[3*r+1]=s,t[3*r+2]=-o*s}for(let e=0;e<V-1;e++)for(let t=0;t<B-1;t++){let n=e*B+t,r=m[n],o=m[n+1],s=m[n+B],c=m[n+B+1];if(!(r<0||o<0||s<0||c<0||a.indices+6>i.length)&&!(Math.max(d[n],d[n+1],d[n+B],d[n+B+1])<=-.045))for(let e of[r,s,o,o,s,c])i[a.indices++]=e}}let D=new Map,O=new Int32Array(1620),k=new Uint8Array(1620),A=new Float32Array(1620),j=e=>{for(;O[e]!==e;)e=O[e]=O[O[e]];return e},M=(e,t)=>e+512<<11|t+512;return a.build=(e,t,n,r=()=>0)=>{a.vertices=a.indices=0,y++,w.fill(-9);for(let e of t.cones??[])e.base=null,e.near=.25;D.clear();let i=e.x;for(let r=0;r<e.count;r++){if(O[r]=r,n[r]=0,k[r]=0,A[r]=0,e.held[r]||e.attached[r]||e.kind[r]===1||e.volume[r]<1e-6||t.steep?.(i[3*r],i[3*r+2])){k[r]=1;continue}if(t.sunk?.(i[3*r],i[3*r+1],i[3*r+2])){k[r]=n[r]=1;continue}A[r]=i[3*r+1]-(t.skin??t.height)(i[3*r],i[3*r+2]);let a=Math.floor(i[3*r]/.6),o=Math.floor(i[3*r+2]/.6);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n of D.get(M(a+e,o+t))??[])Math.abs(A[r]-A[n])<.42&&(i[3*r]-i[3*n])**2+(i[3*r+2]-i[3*n+2])**2<.36&&(O[j(n)]=j(r));let s=M(a,o),c=D.get(s);c?c.push(r):D.set(s,[r])}let o=new Map;for(let t=0;t<e.count;t++){if(k[t])continue;let n=j(t),r=o.get(n);r||o.set(n,r={members:[],height:0,low:9,bulk:0}),r.members.push(t);let i=A[t];r.height=Math.max(r.height,i),r.low=Math.min(r.low,i),e.bulk?.[t]&&r.bulk++}for(let i of o.values()){let a=i.bulk*2>i.members.length,o=i.height>1.5||i.low>(a?.16:.25);if(e.bulk)for(let t of i.members)e.bulk[t]=+!!o;if(!o){for(let e of i.members)n[e]=1;E(e,t,i.members,r)}}return a},a}(),de=new ao;for(let[e,t]of[[`position`,3],[`normal`,3],[`color`,3],[`media`,4]])de.setAttribute(e,new _a(ue[e],t).setUsage(ct));de.setIndex(new _a(ue.index,1).setUsage(ct));let fe=new rs(de,M);fe.frustumCulled=!1,fe.castShadow=!0,fe.receiveShadow=!0,n.add(fe);let pe=new yl({color:0xc9ccd2,metalness:1,roughness:.24}),me=new bl({color:4157343,roughness:.42,sheen:.6,sheenRoughness:.5,sheenColor:0x9fc4e8,clearcoat:.18,clearcoatRoughness:.45}),he=function(){let e=new as(new Uint8Array(9216),48,48);e.magFilter=e.minFilter=c,e.needsUpdate=!0;let t=new yl({color:0xe8e3d8,roughness:.92});return t.onBeforeCompile=t=>{t.uniforms.uSoak={value:e},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vPad, vPadN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vPad=position; vPadN=normal;
        transformed += normal * (0.014*sin(position.x*11.3 + position.z*18.4)*sin(position.z*12.7+position.x*7.1)) * max(0.0, normal.y);
        transformed.xz *= 1.0 - 0.014 * (1.0 - cos(position.y*28.0));`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vPad, vPadN; uniform sampler2D uSoak;`).replace(`#include <map_fragment>`,`
        vec2 uv = abs(vPadN.y)>0.52 ? vPad.xz : vec2(abs(vPadN.x)>0.5 ? vPad.z : vPad.x, vPad.y);
        vec2 p = uv * 46.3;
        p += 0.29 * sin(p.yx*0.34) + 0.11 * sin(p*2.7);
        float h = max(cos(p.x),cos(p.y));
        float border = abs(vPadN.y)>0.52 ? 1.0 : 0.87 + 0.13*cos(vPad.y*28.0);
        // Жидкость тянется по нитям, поэтому край пятна идёт зубцами по переплетению.
        vec2 along = vPad.xz + 0.028*vec2(sin(p.y) + 0.6*sin(vPad.z*21.0), sin(p.x) + 0.6*sin(vPad.x*23.0));
        vec4 stain = texture2D(uSoak, along / ${4 .toFixed(1)} + 0.5);
        float wet = stain.a * (abs(vPadN.y)>0.52 ? 1.0 : 0.85);
        vec3 pus = mix(vec3(0.74,0.58,0.15), vec3(0.45,0.27,0.025), smoothstep(0.45,1.0,wet));
        vec3 blood = mix(vec3(0.5,0.045,0.025), vec3(0.17,0.004,0.003), smoothstep(0.35,1.0,wet));
        vec3 colour = mix(pus, blood, smoothstep(0.02,0.55,stain.r));
        colour = mix(colour, vec3(0.2,0.11,0.035), stain.g);
        diffuseColor.rgb = mix(diffuseColor.rgb, colour, smoothstep(0.0,0.75,wet)) * (0.81 + 0.18*h) * border;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.45, wet);`)},t.userData.soak=e,t}(),ge=pe.clone(),_e=function(e){let t=e.clone();return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vGrip;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGrip=uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vGrip;`).replace(`#include <map_fragment>`,`
        float band = smoothstep(0.23,0.30,vGrip.y) * (1.0-smoothstep(0.79,0.86,vGrip.y));
        float groove = smoothstep(0.05,0.87,cos(vGrip.y*139.0)) * band;
        diffuseColor.rgb *= (1.0 - 0.38*groove);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor += 0.17*groove;`)},t}(pe),ve=new yl({color:0xe4e8ee,metalness:.45,roughness:.34,side:2}),ye={},be=[],xe=(e,t)=>{let n=function(e){let t=e.clone(),n={uSmear:{value:Array.from({length:24},()=>new Cn(0,0,0,1))},uSmearTint:{value:Array.from({length:24},()=>new Z)},uSmears:{value:0}};return t.userData.smear=n,t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSmear;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSmear = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vSmear;
      uniform vec4 uSmear[24]; uniform vec3 uSmearTint[24]; uniform int uSmears;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float cover = 0.0; vec3 tint = vec3(0.0);
        vec3 wob = 0.07 * vec3(sin(vSmear.y*19.0 + 2.0*sin(vSmear.z*11.0)), sin(vSmear.z*17.0 + 2.0*sin(vSmear.x*13.0)), sin(vSmear.x*23.0 + 2.0*sin(vSmear.y*9.0)));
        for (int i = 0; i < uSmears; i++) {
          vec3 d = (vSmear + wob - uSmear[i].xyz) / uSmear[i].w;
          float k = max(0.0, 1.0 - dot(d, d));
          cover += k * k; tint += uSmearTint[i] * k * k;
        }
        float ragged = sin(vSmear.x*41.0 + 3.0*sin(vSmear.y*29.0)) * sin(vSmear.z*37.0 + 2.0*sin(vSmear.x*17.0));
        // Край мокрой плёнки мягкий: острые клочки читаются как серый мусор.
        float coat = smoothstep(0.04, 0.62, cover + 0.07 * ragged * min(1.0, cover * 4.0));
        float body = min(1.0, cover);
        // Тонкий край просвечивает, в толще цвет самой массы.
        if (coat > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, tint / max(cover, 1e-4) * (1.12 + 0.1 * ragged), coat * (0.45 + 0.52 * smoothstep(0.15, 0.8, body)));`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.07, coat);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor *= 1.0 - coat;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        if (coat > 0.0) {
          float relief = 0.024 * smoothstep(0.0, 0.9, cover);
          vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
          vec3 rx = cross(dy, normal), ry = cross(normal, dx);
          float det = dot(dx, rx);
          normal = normalize(max(abs(det), 1e-10) * normal - sign(det) * (rx * dFdx(relief) + ry * dFdy(relief)));
        }`)},t.customProgramCacheKey=()=>`smear`,t}(e);return be.push({material:n,cap:t,spots:[],mesh:null}),be.at(-1)},Se=(e,t,n,r,i=n)=>{let a=new Z().subVectors(t,e),o=new rs(new Es(i,n,a.length(),20),r);return o.position.copy(e).addScaledVector(a,.5),o.quaternion.setFromUnitVectors(new Z(0,1,0),a.normalize()),o},Ce=(e,t,n)=>new Z(e,t,n);{let e=new ni,t=xe(ge,.24),r=t.mesh=new rs(new ll(y0.R,y0.r,20,96),t.material);r.rotation.x=Math.PI/2,e.add(r,Se(Ce(-y0.R,0,0),Ce(-3.2,.9,0),.2,pe),Se(Ce(-3.2,.9,0),Ce(-6,2.8,.2),.3,_e,.55),Se(Ce(-6,2.8,.2),Ce(-13,7.6,.6),.75,pe)),ye.loop=e;let i=new ni;for(let e of[-1,1]){let t=new ni,n=Ce(e*5.2,5,-3.6).normalize(),r=[];for(let e=0;e<=18;e++){let t=e/18*Math.PI/2;r.push(new X(b0*Math.sin(t),-b0*Math.cos(t)))}for(let e=1;e<=90;e++){let t=e/90*11,n=.09*Math.sin(Math.PI*Math.min(1,t/4.4)),i=.1*Math.exp(-(((t-5.3)/.8)**2)),a=.022*Math.exp(-(((t-4.6)/.11)**2))+.018*Math.exp(-(((t-5)/.1)**2))+.014*Math.exp(-(((t-5.7)/.1)**2));r.push(new X(b0*(1-n+i-a),t))}let a=new ol(r,56);a.applyQuaternion(new an().setFromUnitVectors(Ce(0,1,0),n)),a.scale(1,1,1.25);let o=xe(me,.46);o.mesh=new rs(a,o.material),t.add(o.mesh),t.userData.side=e,i.add(t)}ye.fingers=i;let a=new ni;a.add(Se(Ce(0,0,0),Ce(-.35,.8,0),.01,pe,.11),Se(Ce(-.35,.8,0),Ce(-3,6.8,0),.11,pe),Se(Ce(-3,6.8,0),Ce(-4.6,10.4,0),.5,pe)),ye.needle=a;let o=new ni,s=(e,t,n,r)=>new nc(new X(...e),new X(...t),new X(...n),new X(...r)).getPoints(14),c=s([0,0],[.09,.2],[.21,.5],[.25,.76]),l=s([0,0],[.01,.22],[.08,.5],[.12,.76]),u=.022,d=e=>u*Math.min(1,e/3),f=e=>{let t=new ao;return t.setAttribute(`position`,new ba(e.flat(2),3)),t.computeVertexNormals(),t},p=[],m=[];for(let e of[1,-1]){let t=(t,n,r,i)=>t.push(e>0?[n,r,i]:[n,i,r]);for(let n=0;n<c.length-1;n++){let r=[c[n].x,c[n].y,0],i=[c[n+1].x,c[n+1].y,0],a=[l[n].x,l[n].y,e*d(n)],o=[l[n+1].x,l[n+1].y,e*d(n+1)];t(p,a,r,i),t(p,a,i,o)}let n=[...l,new X(.12,.98),new X(-.14,.98),new X(-.13,.74),new X(-.085,.44)],r=t=>[n[t].x,n[t].y,e*(t<l.length?d(t):u)];for(let[e,i,a]of rl.triangulateShape(n,[]))(n[i].x-n[e].x)*(n[a].y-n[e].y)-(n[i].y-n[e].y)*(n[a].x-n[e].x)<0&&([i,a]=[a,i]),t(m,r(e),r(i),r(a))}let h=[[.25,.76],[.12,.98],[-.14,.98],[-.13,.74],[-.085,.44],[0,0]];for(let e=0;e<h.length-1;e++){let[t,n]=h[e],[r,i]=h[e+1],a=e?u:0,o=e<h.length-2?u:0;m.push([[t,n,-a],[r,i,o],[t,n,a]],[[t,n,-a],[r,i,-o],[r,i,o]])}let g=new yl({color:0xf4f7fb,metalness:.85,roughness:.14,emissive:2304046,side:2}),_=new ni,v=xe(ve,.17),y=xe(g,.13);v.mesh=new rs(f(m),v.material),y.mesh=new rs(f(p),y.material),_.add(v.mesh,y.mesh);let b=(e,t)=>{let n=new ni;return n.scale.z=t,n.add(e),n};o.add(_,b(Se(Ce(-.23,.9,0),Ce(-.62,2.3,0),.075,pe,.11),.5),b(Se(Ce(-.62,2.3,0),Ce(-1.75,6.2,0),.17,_e,.24),.6),b(Se(Ce(-1.75,6.2,0),Ce(-2.9,10.2,0),.24,pe,.13),.6));let x=new ni;for(let e of[...o.children])x.add(e);x.rotation.x=.2,o.add(x),ye.scalpel=o;let S=new ni,C=new rs(new e4(4,.9,4,7,.16),he);C.position.y=.45,S.add(C),ye.gauze=S;for(let e of Object.values(ye))e.traverse(e=>{e.castShadow=!0,e.receiveShadow=!0}),n.add(e)}let we=0,Te=``;function K(e,t=!1){if(f===e.revision||!t&&d&&++we<3)return;we=0,f=e.revision;let n=e.paint();d?.image.data!==n&&(d?.dispose(),d=new as(n,768,768),d.magFilter=d.minFilter=c,h.uWound.value=d),d.needsUpdate=!0}let Ee=!1,et=(e,t,n)=>e+(t-e)*n,tt=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},q=-1,nt=null,rt=0,J=-1,it=null,at=(e,t)=>e&&t?[Math.min(e[0],t[0]),Math.min(e[1],t[1]),Math.max(e[2],t[2]),Math.max(e[3],t[3])]:e||t;function ot({amount:e,blood:t,set:n},r,i,a){for(let o=Math.max(1,r[1]-1);o<=Math.min(382,r[3]+1);o++)for(let s=Math.max(1,r[0]-1);s<=Math.min(382,r[2]+1);s++){let r=o*384+s,c=4*r,l=0,u=0,d=0;for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++){let o=r+i*384+a,s=(2-Math.abs(a))*(2-Math.abs(i))*e[o];l+=s,u+=s*t[o],d+=s*n[o]}if(l<=16e-5){i[c+3]=0,a&&(a[r]=0);continue}u/=l,d/=l,l/=16;let f=tt(.02,.6,u),p=tt(.003,.016,l),m=tt(.25,.7,d),h=tt(.65,1,d),g=et(et(et(.5,.17,p),et(.2,.08,p),m),et(.085,.038,p),h),_=et(et(et(.04,.003,p),.002,m),.004,h),v=et(et(et(.025,.002,p),.007,m),.011,h);i[c]=235*et(.8,g,f),i[c+1]=235*et(.66,_,f),i[c+2]=235*et(.28,v,f),i[c+3]=250*(a?1-Math.exp(-l/(.0042+.004*h)):Math.min(1,l/.0125))*et(.6,1,f),a&&(a[r]=255*d)}}let st=[0,0,0],lt=e=>{let t=Math.min(1,Math.max(0,(e-.02)/.6));return t*(2-t)},ut=e=>({depth:0,occlusion:lt,height(t,n){e.grid.material(t,n,st);let r=Math.min(0,e.bedAt(st[0],st[2]));return this.depth=-r,st[1]+r+(r?0:(.02+.09*e.tissue.swelling)*e.field.rimAt(st[0],st[2]))},skin:(t,n)=>e.grid.height(t,n),lid:(t,n)=>e.solid(t,n),ring:e.tool.type===`loop`?{x:e.tool.x,y:e.tool.y,z:e.tool.z,R:y0.R}:null,sunk:e.sunk,steep:e.steep,void:(t,n)=>{if(!e.cavity||e.les.cavity<=.02||(e.grid.material(t,n,st),e.filled(st[0],st[2])))return 0;let r=-e.field.edgeAt(st[0],st[2])-.02;return r>0&&_2(e.spec,st[0],st[2],1).q<1?Math.min(1,r/.035):0}}),dt=0,ft=!1,pt=0,Y=16,mt=0,ht=0,gt=0,_t=new Z,vt=null;function yt(e){let{tool:r}=e,a=performance.now();Y+=(Math.min(100,a-pt)-Y)*.1,pt=a,ft=ft?Y>19:Y>25;for(let[e,t]of Object.entries(ye))t.visible=e===r.type;let o=ye[r.type];if(r.type===`needle`?o.position.fromArray(e.needle.tip):o.position.set(r.x,r.y,r.z),r.type===`scalpel`&&(o.rotation.y=-e.blade.angle),r.type===`gauze`&&(o.scale.y=1-Math.min(.36,r.reaction*.32)),r.type===`fingers`){o.rotation.y=r.yaw||0;for(let e of o.children)e.position.set(e.userData.side*(r.gap/2+b0*.8),b0,0)}(function(e,t){if(vt!==e){vt=e;for(let e of be)e.spots.length=0,e.material.userData.smear.uSmears.value=0}let{goo:n,tool:r}=e,i=be.filter(e=>{for(let n=e.mesh;n;n=n.parent)if(n===t)return!0;return!1});if(!i.length)return;t.updateMatrixWorld(!0);let a=(e,t,n,a,o,s,c)=>{if(!(c<.003))for(let l of i){if(r.type===`fingers`&&(e-r.x)*Math.cos(r.yaw||0)-(n-r.z)*Math.sin(r.yaw||0)<0!=l.mesh.parent.userData.side<0)continue;l.mesh.worldToLocal(_t.set(e,t,n));let i=Math.min(l.cap,l.cap*.55+c*14*l.cap),u=l.spots.find(e=>e.p.distanceTo(_t)<e.r*.6);if(u)u.r=Math.min(l.cap,u.r+(i-u.r)*.02+4e-4);else{let e=l.mesh.geometry.attributes.position,t=i*i,n=-1;for(let r=0;r<e.count;r++){let i=(e.getX(r)-_t.x)**2+(e.getY(r)-_t.y)**2+(e.getZ(r)-_t.z)**2;i<t&&(t=i,n=r)}n>=0&&_t.fromBufferAttribute(e,n),l.spots.length>=24&&l.spots.shift(),l.spots.push(u={p:_t.clone(),r:i*.8,color:[a,o,s]})}for(let e=0;e<3;e++)u.color[e]+=([a,o,s][e]-u.color[e])*.1;let d=l.material.userData.smear;d.uSmears.value=l.spots.length,l.spots.forEach((e,t)=>{d.uSmear.value[t].set(e.p.x,e.p.y,e.p.z,e.r),d.uSmearTint.value[t].fromArray(e.color)})}};for(let e=0;e<n.count;e++)n.attached[e]&&a(n.x[3*e],n.x[3*e+1],n.x[3*e+2],n.col[3*e],n.col[3*e+1],n.col[3*e+2],n.volume[e]);for(let t of e.tethers)if(t.snap===void 0&&t.tool===r.type&&t.length<.6){let e=t.kind===2;a(t.to[0],t.to[1],t.to[2],e?.14:.78,e?.003:.66,e?.002:.27,t.volume)}})(e,o),t.render(n,i)}function bt(){t.setSize(innerWidth,innerHeight),i.aspect=innerWidth/innerHeight,i.zoom=Math.min(1,Math.max(.62,i.aspect)),i.updateProjectionMatrix()}return bt(),addEventListener(`resize`,bt),{renderer:t,scene:n,camera:i,load:function(e){f=-1,K(e.wounds,!0),y&&(I.remove(y),y.geometry.dispose()),x.reset(),ne.load(e,{skin:m,wall:O,pus:F.material,goo:M}),W=-1;for(let e of[A,j,F])e.visible=!1;te=-1,re=-1,e.spec;let r=e.grid.M,a=new ao,c=new Float32Array(r*r*2),d=[];for(let e=0;e<r;e++)for(let t=0;t<r;t++)c[(e*r+t)*2]=t/(r-1),c[(e*r+t)*2+1]=e/(r-1);for(let e=0;e<r-1;e++)for(let t=0;t<r-1;t++){let n=e*r+t;d.push(n,n+r,n+1,n+1,n+r,n+r+1)}a.setAttribute(`position`,new _a(e.grid.out,3).setUsage(ct)),a.setAttribute(`normal`,new _a(new Float32Array(r*r*3),3).setUsage(ct)),a.setAttribute(`uv`,new _a(c,2)),b=Uint32Array.from(d),a.setIndex(new _a(Uint32Array.from(d),1).setUsage(ct)),y=new rs(a,m),y.receiveShadow=!0,y.frustumCulled=!1,I.add(y),o.fill(0),s.fill(0),g.fill(0),l.needsUpdate=u.needsUpdate=_.needsUpdate=!0,q=J=-1,nt=it=null,Ee||function(){Ee=!0;let e=[];n.traverse(t=>{let n=t.geometry?.drawRange;e.push([t,t.visible,t.frustumCulled,t.count,n?.count]),t.visible=!0,t.isMesh&&(t.frustumCulled=!1,t.isInstancedMesh&&!t.count&&(t.count=1),n.count===0&&(n.count=3))}),t.render(n,i);for(let[t,n,r,i,a]of e)t.visible=n,t.frustumCulled=r,t.isInstancedMesh&&(t.count=i),a!==void 0&&(t.geometry.drawRange.count=a)}()},render:function(e){let{spec:t,les:n,tool:r,goo:i}=e,a=t.volume?n.left/t.volume:1;y.geometry.attributes.position.needsUpdate=!0;let c=function(e,t){let n=e.attributes.position.array,r=e.attributes.normal.array;for(let e=0,i=0;e<t;e++)for(let a=0;a<t;a++,i+=3){let o=a?i-3:i,s=a<t-1?i+3:i,c=e?i-3*t:i,l=e<t-1?i+3*t:i,u=n[s]-n[o],d=n[s+1]-n[o+1],f=n[s+2]-n[o+2],p=n[l]-n[c],m=n[l+1]-n[c+1],h=n[l+2]-n[c+2],g=m*f-h*d,_=h*u-p*f,v=p*d-m*u,y=1/(Math.sqrt(g*g+_*_+v*v)||1);r[i]=g*y,r[i+1]=_*y,r[i+2]=v*y}return e.attributes.normal.needsUpdate=!0,r}(y.geometry,e.grid.M);p.update(e,c),function(e,t){let{spec:n,les:r,wounds:i,grid:a}=e,o=n.volume?Math.max(0,r.left/n.volume):0,s=o>.005?Math.min(.96,.12+.84*o**.7):0,c=x.update(e,t,{swelling:e.tissue.swelling,open:r.cavity,level:o>.005?s:0}),{patch:l}=x;if(c||ne.key!==Te){Te=ne.key;let e=y.geometry.index,t=new Set([...x.cells,...ne.cells]),n=0;for(let r=0,i=b.length/6;r<i;r++)if(!t.has(r))for(let t=0;t<6;t++)e.array[n++]=b[r*6+t];y.geometry.setDrawRange(0,n),e.needsUpdate=!0,C.setDrawRange(0,l.indices),w.setDrawRange(l.rawStart,l.rawIndices),T.index.clearUpdateRanges(),E(T.index,0,l.indices),E(T.index,l.rawStart,l.rawIndices),T.uv.clearUpdateRanges(),E(T.uv,0,l.vertices*T.uv.itemSize)}if(A.visible=l.indices>0,j.visible=l.rawIndices>0,x.moved)for(let e of[`position`,`normal`,`raw`])T[e].clearUpdateRanges(),E(T[e],0,l.vertices*T[e].itemSize);let u=n.volume>0&&(i.torn||i.lanced||i.holes.some(e=>e.lesion&&e.r>0));if(F.visible=u&&x.pus.indices>0,x.pus.changed){x.pus.changed=!1;for(let e of[`position`,`normal`,`color`,`media`])D.attributes[e].needsUpdate=!0;D.index.needsUpdate=!0,D.setDrawRange(0,x.pus.indices)}}(e,c),v.update(e),function(e){if(e.inner.revision!==J){J=e.inner.revision;let t=at(e.inner.box,it);it=e.inner.box&&[...e.inner.box],t&&(ot(e.inner,t,g,null),_.needsUpdate=!0)}if(e.revision===q||q>=0&&(rt^=1))return;q=e.revision;let t=at(e.box,nt);nt=e.box&&[...e.box],t&&(ot(e,t,o,s),l.needsUpdate=u.needsUpdate=!0)}(e.smear),K(e.wounds),h.uOrifice.value=t.open?n.orifice:0;let d=e.needle.dent;h.uNeedle.value.set(d.u,d.v,d.z,d.z>0?.56:.42),function(e){let t=h.uHole.value,n=0,r=0;for(let i=e.length-1;i>=0&&n<t.length;i--){let a=e[i];if(!a.r)continue;let o=a.held?a.r*1.08:.8*y1.radius(y1.tip);t[n++].set(a.u,a.v,o,Math.min(1,.35+a.depth)),r=Math.max(r,Math.hypot(a.u,a.v)+4*o)}for(;n<t.length;)t[n++].z=0;h.uHoleReach.value=r}(e.wounds.holes),h.uRedness.value=t.redness*(.8+.2*a);let f=t.volume?Math.min(1,a+n.leaked/t.volume):a,m=t.comedo?e.comedones.list[0].hidden||e.comedones.list[0].nicked?.66:.16:1;h.uCap.value=t.volume?m*(.24+.84*t.maturity)*(n.open?Math.min(1,f*1.15):1)*(n.torn?.4:1)*(1-.85*n.spread):0,h.uSpread.value=n.spread*(t.volume?1:.6),h.uPale.value=+!!t.comedo,h.uNose.value=+(t.name===`blackhead`),h.uState.value.set(n.stretch,Math.max(n.edema,e.tissue.swelling),+!!n.internal,0),e.pad.revision!==W&&r.type===`gauze`&&(W=e.pad.revision,function(e,t){let n=e.userData.soak,r=n.image.data;for(let e=0,n=0;e<48;e++)for(let i=0;i<48;i++,n++){let a=0,o=0,s=0;for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let c=Math.max(0,Math.min(47,e+n))*48+Math.max(0,Math.min(47,i+r)),l=(2-Math.abs(r))*(2-Math.abs(n))/16;a+=l*t.pus[c],o+=l*t.blood[c],s+=l*t.sebum[c]}let c=a+o+s;r[4*n]=c?255*o/c:0,r[4*n+1]=c?255*s/c:0,r[4*n+2]=0,r[4*n+3]=255*Math.min(1,Math.sqrt(c/p2/1.9))}n.needsUpdate=!0}(he,e.pad)),ne.update(e,c,x.pores),h.uSac.value=t.sac.rx;let S=r.type===`loop`?r.y-y0.r:r.y;h.uPress.value=r.down&&r.type!==`needle`&&r.type!==`scalpel`?Math.min(1,Math.max(0,.3-S)):0,h.uAxis.value.set(Math.cos(r.yaw||0),-Math.sin(r.yaw||0)),h.uTool.value.set(r.x,r.z,r.type===`fingers`?r.gap/2+b0*.8:r.type===`loop`?y0.R:0,r.type===`fingers`?2:1);let O=e.flying.length,k=i.count+O;z.visible=fe.visible=i.count>0;let M=Math.abs(r.x-mt)+Math.abs(r.z-ht)>.004;if(mt=r.x,ht=r.z,dt=i.free>350&&ft&&(!M||Y>32)&&!O?dt^1:0)return yt(e);let I=function(e){let{goo:t,time:n}=e,r=ie.get(t);if(!r){let e=t.kind.length;ie.set(t,r={x:t.track(new Float32Array(e*3)),volume:t.track(new Float64Array(e)),seen:t.track(new Uint8Array(e)),bulk:t.track(new Uint8Array(e)),time:n,moving:!1,kind:t.kind,held:t.held,runny:t.runny,attached:t.attached,clot:t.clot,dried:t.dried,pace:t.pace,col:t.col,pigment:t.pigment,get count(){return t.count}})}let i=Math.min(1,Math.max(0,n-r.time));r.time=n;let a=1-Math.exp(-i*14),o=1-Math.exp(-i*5),s=1-Math.exp(-i*20);r.moving=!1;for(let e=0;e<t.count;e++){let n=3*e,i=t.volume[e];if(t.held[e]===3){r.seen[e]=0,r.volume[e]=i;continue}r.seen[e]||(r.seen[e]=1,r.x[n]=t.x[n],r.x[n+1]=t.x[n+1]-(t.attached[e]?0:.16),r.x[n+2]=t.x[n+2]);let c=t.attached[e]||t.held[e]===1,l=t.x[n]-r.x[n],u=t.x[n+1]-r.x[n+1],d=t.x[n+2]-r.x[n+2],f=Math.hypot(l,u,d);if(c)r.x[n]=t.x[n],r.x[n+1]=t.x[n+1],r.x[n+2]=t.x[n+2];else if(f>.006){let e=a*(f-.006)/f;r.x[n]+=l*e,r.x[n+1]+=u*e,r.x[n+2]+=d*e,f>.0072&&(r.moving=!0)}let p=i-r.volume[e];c||Math.abs(p)<2e-5?r.volume[e]=i:(r.volume[e]+=p*(p>0?o:s),r.moving=!0)}return r}(e),pe=N.plan(e),me=pe!==P;if(P=pe,k&&(me||(I.moving||te!==i.revision)&&function(e,t){G??=new Float32Array(e.kind.length*9);let n=e.count!==re;for(let r=0,i=0;r<e.count&&!n;r++,i+=9){let a=3*r,o=e.x[a],s=e.x[a+1],c=e.x[a+2],l=e.volume[r];n=Math.abs(o-G[i])>.0025||Math.abs(s-G[i+1])>.0025||Math.abs(c-G[i+2])>.0025||Math.abs(l-G[i+4])>1e-4||Math.abs(e.clot[r]+e.dried[r]-G[i+5])>.015||Math.abs(e.pigment[r]-G[i+6])>.02||e.kind[r]+4*e.held[r]+16*e.attached[r]!==G[i+7]||Math.abs(e.col[a]+e.col[a+1]-G[i+8])>.012||Math.abs(t.height(o,c)-G[i+3])>.0025}if(!n)return!1;re=e.count;for(let n=0,r=0;n<e.count;n++,r+=9){let i=3*n,a=e.x[i],o=e.x[i+2];G[r]=a,G[r+1]=e.x[i+1],G[r+2]=o,G[r+3]=t.height(a,o),G[r+4]=e.volume[n],G[r+5]=e.clot[n]+e.dried[n],G[r+6]=e.pigment[n],G[r+7]=e.kind[n]+4*e.held[n]+16*e.attached[n],G[r+8]=e.col[i]+e.col[i+1]}return!0}(I,e.grid))){let t=e.time-gt;gt=e.time,ue.build(I,{...ut(e),cones:N.cones,dt:t>0&&t<.25?t:void 0},ce,e.smear.wetness);for(let e of Object.values(de.attributes))e.clearUpdateRanges(),e.addUpdateRange(0,ue.vertices*e.itemSize),e.needsUpdate=!0;de.index.clearUpdateRanges(),de.index.addUpdateRange(0,ue.indices),de.index.needsUpdate=!0,de.setDrawRange(0,ue.indices);let n=0,a=[0,0,0],o=[0,0,0];for(let t=0;t<i.count;t++){let s=t*3;if(ce[t]||i.held[t]===3)continue;let c=n*6;if(!(I.volume[t]<34e-5)&&!(e.coat&&i.held[t]===2)&&(B[c]=I.x[s],B[c+1]=I.x[s+1],B[c+2]=I.x[s+2],B[c+3]=i.col[s],B[c+4]=i.col[s+1],B[c+5]=i.col[s+2],V[n]=i.kind[t],H[n]=i.kind[t]===0?-i.runny[t]:i.clot[t]+i.dried[t],ee[n]=lt(e.grid.height(i.x[s],i.x[s+2])-i.x[s+1]),U[n++]=Math.max(.56,Math.min(i.attached[t]?.72:1,Math.cbrt(I.volume[t]/gv)))*Math.min(1,.4+.6*I.volume[t]/Math.max(1e-6,i.volume[t])),!i.attached[t]&&e.steep(i.x[s],i.x[s+2])&&i.x[s+1]<e.grid.height(i.x[s],i.x[s+2])&&(B[c+1]-=.07),i.attached[t])){fv(r,[i.x[s],i.x[s+1],i.x[s+2]],-.045,a,o),B[c]=a[0],B[c+1]=a[1],B[c+2]=a[2],U[n-1]=Math.max(.76,U[n-1]);for(let e of[-1,1]){if(!(o[0]||o[2])||n>=V.length-1)continue;let t=n*6;fv(r,[a[0]+o[0]*.14*e,a[1],a[2]+o[2]*.14*e],-.07,B.subarray(t,t+3)),B.copyWithin(t+3,c+3,c+6),V[n]=V[n-(e>0?2:1)],H[n]=H[n-(e>0?2:1)],ee[n]=0,U[n++]=.76}}}R.build(B,n,V,H,U,ee);for(let e of Object.values(L.attributes))e.clearUpdateRanges(),e.addUpdateRange(0,R.vertices*e.itemSize),e.needsUpdate=!0;L.index.clearUpdateRanges(),L.index.addUpdateRange(0,R.indices),L.index.needsUpdate=!0,L.setDrawRange(0,R.indices)}te=i.revision,N.draw(e,ue.top);let ge=N.loose;ae.count=Math.min(80,ge.length),ae.visible=ae.count>0;for(let e=0;e<ae.count;e++){let t=ge[e],n=Math.cbrt(t.volume*.2387),r=i.pusColor(t.runny,le);oe.position.set(t.x,t.y,t.z),oe.scale.setScalar(n),oe.updateMatrix(),ae.setMatrixAt(e,oe.matrix),ae.setColorAt(e,se.setRGB(r[0],r[1],r[2]))}ae.count&&(ae.instanceMatrix.needsUpdate=ae.instanceColor.needsUpdate=!0),yt(e)},uniforms:h,get surface(){return y},SPECIMENS:g1}}(document.body),d3=u3.renderer.domElement,f3=new t1(u3.camera,d3);f3.target.set(0,-.3,0),f3.mouseButtons={LEFT:null,MIDDLE:rn.PAN,RIGHT:rn.ROTATE},f3.screenSpacePanning=!1,f3.minDistance=6,f3.maxDistance=40,f3.maxPolarAngle=1.45,f3.update(),u3.camera.position.clone(),f3.target.clone();var p3=e=>document.getElementById(e),m3=(e,t)=>{p3(e).textContent!==t&&(p3(e).textContent=t)},h3=(e,t=0)=>e.toFixed(t),g3,_3,v3,y3=.55,b3=`loop`,x3=!1,S3={};function C3(){for(let[e,t]of Object.entries(S3)){let n=e===b3;t.classList.toggle(`on`,n),t.setAttribute(`aria-pressed`,String(n))}}function w3(e,t={}){_3=w2(e,t),g3=e,v3=t,_3.tool.type=b3,_3.tool.force=y3,u3.load(_3),function(e){n6.querySelector(`span`).textContent=g1[e].title,n6.querySelector(`.thumb`)?.remove(),n6.insertAdjacentHTML(`afterbegin`,t6(e));for(let t of i6)t.setAttribute(`aria-selected`,String(t.dataset.name===e))}(e),m3(`pressureLabel`,_3.spec.volume?`Pressure`:`Tension`),C3(),db()}function T3(e){if(!Object.hasOwn(S2,e))throw RangeError(`Unknown tool `+e);b3=e,_3.tool.type=e,_3.tool.down=!1,C3()}var E3={loop:`<ellipse cx="22" cy="9.5" rx="6.2" ry="5.1" transform="rotate(-45 22 9.5)"/><path d="M18 14 13.5 18.5M14 17l1 1-10 11-2-2zM8 23l2 2"/>`,fingers:`<path d="M4 27v-9a6 6 0 0 1 1.5-4L12 6a3 3 0 0 1 4.6 3.8l-5 7.8c2.5 3.2 1.9 6.2.3 9.4M27 27v-9l-3-8.7a3 3 0 0 0-5.8 1.7l1.8 8.2c-2.7 1.6-3.5 5.1-2.8 7.8M5 18l3 1M24 19l2-.6"/>`,needle:`<path d="m3 29 11-11m0 0-1-2 3-3 3 3-3 3zM16 13l9-10 4 4-10 9M22 7l3 3M19 10l3 3"/>`,scalpel:`<path d="M3 29c3-6 7-10 11-12l3 3c-3 4-8 7-14 9zM15 18l5-6M17 21l5-6M20 12l6-8 3 3-7 8z"/>`,gauze:`<path d="M4 8 22 4l6 18-18 6zM6 14l18-4M8 20l18-4M10 7l6 19m0-21 6 18M3 12l-1 1 5 14"/>`},e6={pustule:`<circle cx="16" cy="16" r="10.5" fill="#c4544a"/><circle cx="16" cy="16" r="6" fill="#ecd99a"/><circle cx="14" cy="14" r="1.9" fill="#fff8df"/>`,blackhead:`<g fill="#3b251d" stroke="#e2ab97" stroke-width="1.3"><circle cx="10" cy="11" r="3.4"/><circle cx="21.5" cy="9.5" r="2.6"/><circle cx="17" cy="18" r="3.8"/><circle cx="8.5" cy="22" r="2.5"/><circle cx="24" cy="22.5" r="3"/></g>`,closed:`<circle cx="16" cy="16" r="10" fill="#dfa391"/><circle cx="16" cy="15" r="4.6" fill="#f1e2c6"/><circle cx="14.6" cy="13.4" r="1.5" fill="#fffaf0"/>`},t6=e=>`<svg class="thumb" aria-hidden="true" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#c98b78"/>`+e6[e]+`</svg>`,n6=p3(`specimen`),r6=p3(`menu`),i6=Object.entries(g1).map(([e,t])=>{let n=document.createElement(`button`);return n.role=`option`,n.dataset.name=e,n.innerHTML=t6(e)+t.title,n.onclick=t=>{a6(!1),w3(e),t.detail?n.blur():n6.focus()},r6.append(n),n});function a6(e){r6.hidden=!e,n6.setAttribute(`aria-expanded`,String(e))}function o6(){l3.toggle(),p3(`sound`).classList.toggle(`off`,l3.muted),p3(`sound`).setAttribute(`aria-pressed`,String(!l3.muted))}function s6(e){y3=Math.min(1,Math.max(.1,e)),_3.tool.force=y3,p3(`force`).value=y3,m3(`forceValue`,h3(y3*100)+` %`)}n6.onclick=e=>{a6(r6.hidden),!e.detail&&!r6.hidden?i6.find(e=>e.dataset.name===g3).focus():n6.blur()},addEventListener(`pointerdown`,e=>{r6.hidden||p3(`sample`).contains(e.target)||(a6(!1),e.target===d3&&e.stopPropagation())},!0),p3(`sample`).addEventListener(`keydown`,e=>{e.key===`Escape`&&(a6(!1),n6.focus());let t=e.key===`ArrowDown`?1:e.key===`ArrowUp`?-1:0;if(!t)return;e.preventDefault(),a6(!0);let n=i6.indexOf(document.activeElement);i6[n<0?i6.findIndex(e=>e.dataset.name===g3):(n+t+i6.length)%i6.length].focus()}),p3(`sound`).classList.toggle(`off`,l3.muted),p3(`sound`).onclick=()=>{l3.unlock(),o6()},p3(`reset`).onclick=()=>w3(g3,v3),p3(`next`).onclick=()=>w3(g3,{seed:1+Math.floor(Math.random()*0x7ffffffe)}),Object.entries(S2).forEach(([e,t],n)=>{let r=document.createElement(`button`);r.title=t+` (`+(n+1)+`)`,r.innerHTML=`<kbd>`+(n+1)+`</kbd><svg aria-hidden="true" viewBox="0 0 32 32">`+E3[e]+`</svg>`+t,r.onclick=()=>T3(e),S3[e]=r,p3(`tools`).append(r)}),p3(`force`).oninput=e=>s6(+e.target.value);var c6=new yd,l6=new X,u6=new Z,d6=0,f6=null,p6=6.5;function m6(e){if(e.buttons&6)return;f6={clientX:e.clientX,clientY:e.clientY,buttons:0},l6.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),c6.setFromCamera(l6,u3.camera);let{origin:t,direction:n}=c6.ray;if(!(n.y>-.03)){if(!_3.tool.down){let e=0,r=-t.y/n.y;for(let t=0;t<12;t++){let t=(e+r)*.5;c6.ray.at(t,u6),u6.y>_3.grid.height(u6.x,u6.z)?e=t:r=t}d6=t.y+r*n.y}c6.ray.at((d6-t.y)/n.y,u6),_3.tool.x=Math.max(-6.5,Math.min(p6,u6.x)),_3.tool.z=Math.max(-6.5,Math.min(p6,u6.z))}}f3.touches={ONE:-1,TWO:-1};var h6=64,g6=new Map,_6=new Z,v6=new Sd,y6=null,b6=null,x6=0,S6=0,C6=!1,w6=!1,T6=()=>{document.body.classList.add(`touch`)};matchMedia(`(pointer: coarse)`).matches&&T6();var E6=e=>m6({clientX:e.clientX,clientY:e.clientY-h6,buttons:0});function eb(e,t,n){_6.subVectors(u3.camera.position,f3.target),v6.setFromVector3(_6),v6.theta+=e,v6.phi=Math.max(.05,Math.min(f3.maxPolarAngle,v6.phi+t)),v6.radius=Math.max(f3.minDistance,Math.min(f3.maxDistance,v6.radius*n)),u3.camera.position.setFromSpherical(v6).add(f3.target),f3.update()}function tb(){let[e,t]=g6.values();return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,span:Math.hypot(t.x-e.x,t.y-e.y)||1,angle:Math.atan2(t.y-e.y,t.x-e.x)}}function nb(e,t){g6.delete(e.pointerId)&&(b6=g6.size<2?null:tb(),e.pointerId===y6&&(y6=null,x6?(clearTimeout(x6),x6=0,t&&(_3.tool.down=!0,S6=setTimeout(ub,220))):ub()))}function rb(e,t){e===`aim`?C6=t:w6=t,p3(e).classList.toggle(`on`,t),p3(e).setAttribute(`aria-pressed`,String(t)),document.body.classList.toggle(`aiming`,C6),ub(),p3(`press`).classList.remove(`on`)}p3(`aim`).onclick=()=>rb(`aim`,!C6),p3(`turn`).onclick=()=>rb(`turn`,!w6);var ib=e=>{_3.tool.down=e,p3(`press`).classList.toggle(`on`,e)};p3(`press`).addEventListener(`pointerdown`,e=>{e.preventDefault(),l3.unlock(),p3(`press`).setPointerCapture(e.pointerId),ib(!0)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])p3(`press`).addEventListener(e,()=>ib(!1));p3(`press`).addEventListener(`contextmenu`,e=>e.preventDefault()),p3(`state`).onclick=e=>{e.target.closest(`button`)||p3(`state`).classList.toggle(`open`)};var ab=new Set,ob={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},sb=new Z,cb=new Z;function lb(e){let t=0,n=0;for(let e of ab)t+=ob[e][0],n+=ob[e][1];if(t||n){u3.camera.getWorldDirection(sb).setY(0).normalize(),cb.set(-sb.z,0,sb.x);let r=u3.camera.position.distanceTo(f3.target)*.55*Math.min(.05,e)/Math.hypot(t,n);sb.multiplyScalar(n*r).addScaledVector(cb,t*r),f3.target.add(sb),u3.camera.position.add(sb)}let r=f3.target;sb.set(Math.max(-6,Math.min(6,r.x))-r.x,0,Math.max(-6,Math.min(6,r.z))-r.z),sb.lengthSq()&&(r.add(sb),u3.camera.position.add(sb)),f3.update(),(t||n)&&f6&&m6(f6)}function ub(){_3.tool.down=!1}addEventListener(`keyup`,e=>ab.delete(e.code)),addEventListener(`blur`,()=>ab.clear()),d3.addEventListener(`pointermove`,e=>{e.pointerType===`touch`?function(e){let t=g6.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,g6.size>1){if(!b6)return;let e=tb(),t=e.angle-b6.angle;t=Math.atan2(Math.sin(t),Math.cos(t)),eb(t,0,b6.span/e.span);let n=u3.camera.position.distanceTo(f3.target)*2/u3.camera.projectionMatrix.elements[5]/innerHeight;u3.camera.getWorldDirection(sb).setY(0).normalize(),cb.set(-sb.z,0,sb.x),sb.multiplyScalar((e.y-b6.y)*n).addScaledVector(cb,-(e.x-b6.x)*n),f3.target.add(sb),u3.camera.position.add(sb),b6=e,lb(0)}else w6?eb(-n*.008,-r*.008,1):e.pointerId===y6&&E6(e)}(e):m6(e)}),d3.addEventListener(`pointerdown`,e=>{l3.unlock(),e.pointerType===`touch`?function(e){T6(),d3.setPointerCapture(e.pointerId),g6.set(e.pointerId,{x:e.clientX,y:e.clientY}),clearTimeout(x6),x6=0,g6.size>1?(ub(),y6=null,b6=tb()):w6||(y6=e.pointerId,clearTimeout(S6),ub(),E6(e),C6||(x6=setTimeout(()=>{x6=0,_3.tool.down=!0},90)))}(e):e.button===0&&(m6(e),_3.tool.down=!0,d3.setPointerCapture(e.pointerId))}),d3.addEventListener(`pointerup`,e=>{l3.unlock(),e.pointerType===`touch`&&nb(e,!0)}),d3.addEventListener(`pointercancel`,e=>{e.pointerType===`touch`&&nb(e,!1)}),addEventListener(`pointerup`,e=>{e.button===0&&e.pointerType!==`touch`&&ub()}),addEventListener(`pointercancel`,e=>{e.pointerType!==`touch`&&ub()}),addEventListener(`blur`,ub),d3.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`keydown`,e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;Object.hasOwn(ob,e.code)&&ab.add(e.code);let t=Object.keys(S2)[e.key-1];t&&T3(t),l3.unlock(),e.code===`KeyM`&&o6()});function db(){let{les:e,spec:t,tool:n}=_3;m3(`pressure`,h3(e.P)+` kPa`);let r=!n.down&&_3.goo.carrying?_3.balance().tools:0;if(n.type===`gauze`)m3(`amountLabel`,`On the gauze`),m3(`amount`,h3(_3.pad.volume,2)+` mm³`);else if(r>0)m3(`amountLabel`,n.type===`loop`?`On the loop`:`On the gloves`),m3(`amount`,h3(r,3)+` mm³`);else if(t.comedo&&!_3.comedones.list[0].free){let e=_3.comedones.list[0];m3(`amountLabel`,`Plug out`),m3(`amount`,h3(Math.min(1,e.out/e.length)*100)+` %`)}else t.comedones?(m3(`amountLabel`,`Extracted`),m3(`amount`,_3.comedones.extracted+` of `+_3.comedones.list.length)):(m3(`amountLabel`,e.internal?`Pus under skin`:t.comedo?`Sebum inside`:`Pus inside`),m3(`amount`,h3(e.left+e.leaked,2)+` mm³`));m3(`reaction`,h3(n.reaction,2)+` N`),m3(`pain`,h3(e.pain*100)+` %`),p3(`painBar`).firstElementChild.style.transform=`scaleX(`+e.pain.toFixed(3)+`)`;let i=innerHeight*.5*u3.camera.projectionMatrix.elements[5]/u3.camera.position.distanceTo(f3.target);p3(`scale`).lastElementChild.style.width=i.toFixed(1)+`px`}var fb=window.__shaderReport={ok:!0,errors:[],warnings:[]},pb=new WeakSet;function mb(){u3.render(_3);let e=u3.renderer.getContext();for(let t of u3.renderer.info.programs){if(pb.has(t))continue;pb.add(t);let n=(e.getProgramInfoLog(t.program)||``).trim();e.getProgramParameter(t.program,e.LINK_STATUS)?n&&fb.warnings.push(n):(fb.errors.push(n||`Link error `+t.name),fb.ok=!1),fb.errors.length&&(p3(`errors`).hidden=!1,m3(`errors`,fb.errors.join(`
`)))}}w3(`pustule`);var hb=performance.now(),gb={sim:0,draw:0,frame:0,fps:0};function _b(e){let t=e-hb;hb=e,lb(t/1e3),_3.tool.yaw=f3.getAzimuthalAngle();let n=performance.now();!x3&&t>0&&_3.step(Math.min(.025,t/1e3));let r=performance.now();mb(),gb.sim+=(r-n-gb.sim)*.05,gb.draw+=(performance.now()-r-gb.draw)*.05,t>0&&t<250&&(gb.frame+=(t-gb.frame)*(gb.frame?.05:1),gb.fps=1e3/gb.frame),db(),l3.update(_3),requestAnimationFrame(_b)}requestAnimationFrame(_b),window.__lab={get sim(){return _3},view:u3,controls:f3,pan:lb,held:ab,load:w3,setTool:T3,times:gb,setForce:s6,at(e,t){_3.tool.x=e,_3.tool.z=t},press(e=!0){_3.tool.down=e},pause(e=!0){x3=e,hb=performance.now()},wait:e=>new Promise(t=>setTimeout(t,e)),run(e){let t=Math.round(e*60);for(let e=0;e<t;e++)_3.step(1/60);mb(),db(),hb=performance.now()},async shot(e){mb();let t=await new Promise(e=>d3.toBlob(e,`image/png`));return(await fetch(`/__save?name=`+encodeURIComponent(e),{method:`POST`,body:t})).text()}};