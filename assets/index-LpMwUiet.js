(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var nn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},En={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nc=1e3,rc=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,M=1031,N=1033,P=33776,F=33777,I=33778,L=33779,R=35840,z=35841,B=35842,ee=35843,V=36196,te=37492,H=37496,ne=37488,U=37489,W=37490,re=37491,G=37808,K=37809,ie=37810,q=37811,ae=37812,oe=37813,se=37814,ce=37815,le=37816,ue=37817,de=37818,fe=37819,J=37820,pe=37821,me=36492,he=36494,ge=36495,_e=36283,ve=36284,ye=36285,be=36286,xe=2300,Se=2301,Y=2302,Ce=2303,we=2400,Te=2401,X=2402,Ee=3200,et=`srgb`,tt=`srgb-linear`,nt=`linear`,rt=`srgb`,it=7680,at=35044,ot=35048,st=2e3;function ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var lt={};function ut(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function dt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function ft(...e){e=dt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function pt(...e){e=dt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function mt(...e){let t=e.join(` `);t in lt||(lt[t]=!0,ft(...e))}var ht={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},gt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},_t=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),vt=1234567,yt=Math.PI/180,bt=180/Math.PI;function xt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(_t[e&255]+_t[e>>8&255]+_t[e>>16&255]+_t[e>>24&255]+`-`+_t[t&255]+_t[t>>8&255]+`-`+_t[t>>16&15|64]+_t[t>>24&255]+`-`+_t[n&63|128]+_t[n>>8&255]+`-`+_t[n>>16&255]+_t[n>>24&255]+_t[r&255]+_t[r>>8&255]+_t[r>>16&255]+_t[r>>24&255]).toLowerCase()}function St(e,t,n){return Math.max(t,Math.min(n,e))}function Ct(e,t){return(e%t+t)%t}function wt(e,t,n){return(1-n)*e+n*t}function Tt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Et(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function en(e,t){if(t.constructor===Float32Array)return e;let n=Et(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function tn(e,t){if(t.constructor===Float32Array)return e;let n=Et(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var e={DEG2RAD:yt,RAD2DEG:bt,generateUUID:xt,clamp:St,euclideanModulo:Ct,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:wt,damp:function(e,t,n,r){return wt(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Ct(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(vt=e);let t=vt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*yt},radToDeg:function(e){return e*bt},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:Tt,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:ft(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:tn,denormalize:en},Z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:ft(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(on.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(on.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return an.copy(this).projectOnVector(e),this.sub(an)}reflect(e){return this.sub(an.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},an=new Q,on=new rn,sn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return mt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(cn.makeScale(e,t)),this}rotate(e){return mt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(cn.makeRotation(-e)),this}translate(e,t){return mt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(cn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cn=new sn,ln=new sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),un=new sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),dn=function(){let e={enabled:!0,workingColorSpace:tt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fn(e.r),e.g=fn(e.g),e.b=fn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pn(e.r),e.g=pn(e.g),e.b=pn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?nt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[tt]:{primaries:t,whitePoint:r,transfer:nt,toXYZ:ln,fromXYZ:un,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:et},outputColorSpaceConfig:{drawingBufferColorSpace:et}},[et]:{primaries:t,whitePoint:r,transfer:rt,toXYZ:ln,fromXYZ:un,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:et}}}),e}();function fn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mn,hn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mn===void 0&&(mn=ct(`canvas`)),mn.width=e.width,mn.height=e.height;let t=mn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fn(t[e]/255)*255):t[e]=fn(t[e]);return{data:t,width:e.width,height:e.height}}return ft(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gn=0,_n=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=xt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vn(r[t].image)):e.push(vn(r[t]))}else e=vn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ft(`Texture: Unable to serialize Texture.`),{})}var yn=0,bn=new Q,xn=class e extends gt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=rc,i=rc,a=c,o=u,s=E,l=d,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=xt(),this.name=``,this.source=new _n(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bn).x}get height(){return this.source.getSize(bn).y}get depth(){return this.source.getSize(bn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?ft(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nc:e.x-=Math.floor(e.x);break;case rc:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case nc:e.y-=Math.floor(e.y);break;case rc:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null,xn.DEFAULT_MAPPING=300,xn.DEFAULT_ANISOTROPY=1;var Sn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cn=class extends gt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Sn(0,0,e,t),this.scissorTest=!1,this.viewport=new Sn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _n(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},wn=class extends Cn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tn=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=rc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=rc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},er=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tr.setFromMatrixColumn(e,0).length(),i=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rr,e,ir)}lookAt(e,t,n){let r=this.elements;return sr.subVectors(e,t),sr.lengthSq()===0&&(sr.z=1),sr.normalize(),ar.crossVectors(n,sr),ar.lengthSq()===0&&(Math.abs(n.z)===1?sr.x+=1e-4:sr.z+=1e-4,sr.normalize(),ar.crossVectors(n,sr)),ar.normalize(),or.crossVectors(sr,ar),r[0]=ar.x,r[4]=or.x,r[8]=sr.x,r[1]=ar.y,r[5]=or.y,r[9]=sr.y,r[2]=ar.z,r[6]=or.z,r[10]=sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tr.set(r[0],r[1],r[2]).length(),o=tr.set(r[4],r[5],r[6]).length(),s=tr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nr.copy(this);let c=1/a,l=1/o,u=1/s;return nr.elements[0]*=c,nr.elements[1]*=c,nr.elements[2]*=c,nr.elements[4]*=l,nr.elements[5]*=l,nr.elements[6]*=l,nr.elements[8]*=u,nr.elements[9]*=u,nr.elements[10]*=u,t.setFromRotationMatrix(nr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=st,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=st,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new Q,nr=new er,rr=new Q(0,0,0),ir=new Q(1,1,1),ar=new Q,or=new Q,sr=new Q,cr=new er,lr=new rn,ur=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-St(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(St(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:ft(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lr.setFromEuler(this),this.setFromQuaternion(lr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ur.DEFAULT_ORDER=`XYZ`;var dr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fr=0,pr=new Q,mr=new rn,hr=new er,gr=new Q,_r=new Q,vr=new Q,yr=new rn,br=new Q(1,0,0),xr=new Q(0,1,0),Sr=new Q(0,0,1),Cr={type:`added`},wr={type:`removed`},Tr={type:`childadded`,child:null},Er={type:`childremoved`,child:null},ei=class e extends gt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=xt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Q,n=new ur,r=new rn,i=new Q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new er},normalMatrix:{value:new sn}}),this.matrix=new er,this.matrixWorld=new er,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(br,e)}rotateY(e){return this.rotateOnAxis(xr,e)}rotateZ(e){return this.rotateOnAxis(Sr,e)}translateOnAxis(e,t){return pr.copy(e).applyQuaternion(this.quaternion),this.position.add(pr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(br,e)}translateY(e){return this.translateOnAxis(xr,e)}translateZ(e){return this.translateOnAxis(Sr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(_r,gr,this.up):hr.lookAt(gr,_r,this.up),this.quaternion.setFromRotationMatrix(hr),r&&(hr.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(hr),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?pt(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):pt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,vr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,yr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ei.DEFAULT_UP=new Q(0,1,0),ei.DEFAULT_MATRIX_AUTO_UPDATE=!0,ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=class extends ei{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ni={type:`move`},ri=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ni)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ii={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ai={h:0,s:0,l:0},oi={h:0,s:0,l:0};function si(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ci=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dn.workingColorSpace){return this.r=e,this.g=t,this.b=n,dn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dn.workingColorSpace){if(e=Ct(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=si(i,r,e+1/3),this.g=si(i,r,e),this.b=si(i,r,e-1/3)}return dn.colorSpaceToWorking(this,r),this}setStyle(e,t=et){function n(t){t!==void 0&&parseFloat(t)<1&&ft(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:ft(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);ft(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=et){let n=ii[e.toLowerCase()];return n===void 0?ft(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fn(e.r),this.g=fn(e.g),this.b=fn(e.b),this}copyLinearToSRGB(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=et){return dn.workingToColorSpace(li.copy(this),e),Math.round(St(li.r*255,0,255))*65536+Math.round(St(li.g*255,0,255))*256+Math.round(St(li.b*255,0,255))}getHexString(e=et){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dn.workingColorSpace){dn.workingToColorSpace(li.copy(this),t);let n=li.r,r=li.g,i=li.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=dn.workingColorSpace){return dn.workingToColorSpace(li.copy(this),t),e.r=li.r,e.g=li.g,e.b=li.b,e}getStyle(e=et){dn.workingToColorSpace(li.copy(this),e);let t=li.r,n=li.g,r=li.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(oi);let n=wt(ai.h,oi.h,t),r=wt(ai.s,oi.s,t),i=wt(ai.l,oi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new ci;ci.NAMES=ii;var ui=class extends ei{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ur,this.environmentIntensity=1,this.environmentRotation=new ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new Q,fi=new Q,pi=new Q,mi=new Q,hi=new Q,gi=new Q,_i=new Q,vi=new Q,yi=new Q,bi=new Q,xi=new Sn,Si=new Sn,Ci=new Sn,wi=class e{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),di.subVectors(e,t),r.cross(di);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){di.subVectors(r,t),fi.subVectors(n,t),pi.subVectors(e,t);let a=di.dot(di),o=di.dot(fi),s=di.dot(pi),c=fi.dot(fi),l=fi.dot(pi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,mi)!==null&&mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,mi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,mi.x),s.addScaledVector(a,mi.y),s.addScaledVector(o,mi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xi.setScalar(0),Si.setScalar(0),Ci.setScalar(0),xi.fromBufferAttribute(e,t),Si.fromBufferAttribute(e,n),Ci.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xi,i.x),a.addScaledVector(Si,i.y),a.addScaledVector(Ci,i.z),a}static isFrontFacing(e,t,n,r){return di.subVectors(n,t),fi.subVectors(e,t),di.cross(fi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),di.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;hi.subVectors(r,n),gi.subVectors(i,n),vi.subVectors(e,n);let s=hi.dot(vi),c=gi.dot(vi);if(s<=0&&c<=0)return t.copy(n);yi.subVectors(e,r);let l=hi.dot(yi),u=gi.dot(yi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(hi,a);bi.subVectors(e,i);let f=hi.dot(bi),p=gi.dot(bi);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(gi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _i.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_i,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(hi,a).addScaledVector(gi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ea.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ea.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ea.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ea):ea.fromBufferAttribute(r,t),ea.applyMatrix4(e.matrixWorld),this.expandByPoint(ea);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ea),ea.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),la.subVectors(this.max,ca),na.subVectors(e.a,ca),ra.subVectors(e.b,ca),ia.subVectors(e.c,ca),aa.subVectors(ra,na),oa.subVectors(ia,ra),sa.subVectors(na,ia);let t=[0,-aa.z,aa.y,0,-oa.z,oa.y,0,-sa.z,sa.y,aa.z,0,-aa.x,oa.z,0,-oa.x,sa.z,0,-sa.x,-aa.y,aa.x,0,-oa.y,oa.x,0,-sa.y,sa.x,0];return!fa(t,na,ra,ia,la)||(t=[1,0,0,0,1,0,0,0,1],!fa(t,na,ra,ia,la))?!1:(ua.crossVectors(aa,oa),t=[ua.x,ua.y,ua.z],fa(t,na,ra,ia,la))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ea).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ea).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],ea=new Q,ta=new Ti,na=new Q,ra=new Q,ia=new Q,aa=new Q,oa=new Q,sa=new Q,ca=new Q,la=new Q,ua=new Q,da=new Q;function fa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){da.fromArray(e,a);let o=i.x*Math.abs(da.x)+i.y*Math.abs(da.y)+i.z*Math.abs(da.z),s=t.dot(da),c=n.dot(da),l=r.dot(da);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pa=new Q,ma=new Z,ha=0,ga=class extends gt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ha++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=at,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:Et(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix4(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyNormalMatrix(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.transformDirection(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?en(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?tn(e,this.array):Math.round(e*t)}},_a=class extends ga{constructor(e,t,n){super(new Uint16Array(e),t,n)}},va=class extends ga{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ya=class extends ga{constructor(e,t,n){super(new Float32Array(e),t,n)}},ba=new Ti,xa=new Q,Sa=new Q,Ca=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ba.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let t=xa.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xa,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(Sa)),this.expandByPoint(xa.copy(e.center).sub(Sa)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wa=0,Ta=new er,Ea=new ei,eo=new Q,to=new Ti,no=new Ti,ro=new Q,io=class e extends gt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wa++}),this.uuid=xt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?va:_a)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new sn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ta.makeRotationFromQuaternion(e),this.applyMatrix4(Ta),this}rotateX(e){return Ta.makeRotationX(e),this.applyMatrix4(Ta),this}rotateY(e){return Ta.makeRotationY(e),this.applyMatrix4(Ta),this}rotateZ(e){return Ta.makeRotationZ(e),this.applyMatrix4(Ta),this}translate(e,t,n){return Ta.makeTranslation(e,t,n),this.applyMatrix4(Ta),this}scale(e,t,n){return Ta.makeScale(e,t,n),this.applyMatrix4(Ta),this}lookAt(e){return Ea.lookAt(e),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ya(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&ft(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)pt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];to.setFromBufferAttribute(n),this.morphTargetsRelative?(ro.addVectors(this.boundingBox.min,to.min),this.boundingBox.expandByPoint(ro),ro.addVectors(this.boundingBox.max,to.max),this.boundingBox.expandByPoint(ro)):(this.boundingBox.expandByPoint(to.min),this.boundingBox.expandByPoint(to.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)pt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Q,1/0);else if(e){let n=this.boundingSphere.center;if(to.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];no.setFromBufferAttribute(n),this.morphTargetsRelative?(ro.addVectors(to.min,no.min),to.expandByPoint(ro),ro.addVectors(to.max,no.max),to.expandByPoint(ro)):(to.expandByPoint(no.min),to.expandByPoint(no.max))}to.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ro.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ro));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ro.fromBufferAttribute(a,t),o&&(eo.fromBufferAttribute(e,t),ro.add(eo)),r=Math.max(r,n.distanceToSquared(ro))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ga(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Q,s[e]=new Q;let l=new Q,u=new Q,d=new Q,f=new Z,p=new Z,m=new Z,h=new Q,g=new Q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Q,b=new Q,x=new Q,S=new Q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ga(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Q,i=new Q,a=new Q,o=new Q,s=new Q,c=new Q,l=new Q,u=new Q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ro.fromBufferAttribute(e,t),ro.normalize(),e.setXYZ(t,ro.x,ro.y,ro.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ga(a,r,i)}if(this.index===null)return ft(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ao=new Q,oo=new Q,so=new sn,co=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ao.subVectors(n,t).cross(oo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ao),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||so.getNormalMatrix(e),r=this.coplanarPoint(ao).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lo=0,uo=class extends gt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=xt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ci(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=it,this.stencilZFail=it,this.stencilZPass=it,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?ft(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ci().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new co().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},fo=new Q,po=new Q,mo=new Q,ho=new Q,go=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fo.copy(this.origin).addScaledVector(this.direction,t),fo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){po.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),ho.copy(this.origin).sub(po);let i=e.distanceTo(t)*.5,a=-this.direction.dot(mo),o=ho.dot(this.direction),s=-ho.dot(mo),c=ho.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(po).addScaledVector(mo,d),f}intersectSphere(e,t){if(e.radius<0)return null;fo.subVectors(e.center,this.origin);let n=fo.dot(this.direction),r=fo.dot(fo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,z=O-P*A,B=k-F*A,ee=j-P*N,V=M-F*N,te=ee*B-V*z,H=L*V-R*ee,ne=z*R-B*L;if(r){if(te<0||H<0||ne<0)return null}else if((te<0||H<0||ne<0)&&(te>0||H>0||ne>0))return null;let U=te+H+ne;if(U===0)return null;let W=I*(te*D+H*A+ne*N);return(U>0?W<0:W>0)?null:this.at(W/U,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_o=class extends uo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ci(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vo=new er,yo=new go,bo=new Ca,xo=new Q,So=new Q,Co=new Q,wo=new Q,To=new Q,Eo=new Q,es=new Q,ts=new Q,ns=class extends ei{constructor(e=new io,t=new _o){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Eo.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(To.fromBufferAttribute(s,e),a?Eo.addScaledVector(To,r):Eo.addScaledVector(To.sub(t),r))}t.add(Eo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(i),yo.copy(e.ray).recast(e.near),bo.containsPoint(yo.origin)===!1&&(yo.intersectSphere(bo,xo)===null||yo.origin.distanceToSquared(xo)>(e.far-e.near)**2)||(vo.copy(i).invert(),yo.copy(e.ray).applyMatrix4(vo),(n.boundingBox===null||yo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,yo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,So),e.getVertexPosition(c,Co),e.getVertexPosition(l,wo);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ts.copy(s),ts.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ts);return c<n.near||c>n.far?null:{distance:c,point:ts.clone(),object:e}}(e,t,n,r,So,Co,wo,es);if(u){let e=new Q;wi.getBarycoord(es,So,Co,wo,e),i&&(u.uv=wi.getInterpolatedAttribute(i,s,c,l,e,new Z)),a&&(u.uv1=wi.getInterpolatedAttribute(a,s,c,l,e,new Z)),o&&(u.normal=wi.getInterpolatedAttribute(o,s,c,l,e,new Q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Q,materialIndex:0};wi.getNormal(So,Co,wo,t.normal),u.face=t,u.barycoord=e}return u}var is=class extends xn{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},as=class extends ga{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},os=new er,ss=new er,cs=[],ls=new Ti,us=new er,ds=new ns,fs=new Ca,ps=class extends ns{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new as(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,us)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),ls.copy(e.boundingBox).applyMatrix4(os),this.boundingBox.union(ls)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ca),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),fs.copy(e.boundingSphere).applyMatrix4(os),this.boundingSphere.union(fs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fs.copy(this.boundingSphere),fs.applyMatrix4(n),e.ray.intersectsSphere(fs)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,os),ss.multiplyMatrices(n,os),ds.matrixWorld=ss,ds.raycast(e,cs);for(let e=0,n=cs.length;e<n;e++){let n=cs[e];n.instanceId=i,n.object=this,t.push(n)}cs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new as(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(r*this.count),r,this.count,k,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ms=new Ca,hs=new Z(.5,.5),gs=new Q,_s=class{constructor(e=new co,t=new co,n=new co,r=new co,i=new co,a=new co){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=st,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){return ms.center.set(0,0,0),ms.radius=.7071067811865476+hs.distanceTo(e.center),ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(gs.x=r.normal.x>0?e.max.x:e.min.x,gs.y=r.normal.y>0?e.max.y:e.min.y,gs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vs=new er,ys=class e{constructor(){this.coordinateSystem=st,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];vs.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new _s),n[e].setFromProjectionMatrix(vs,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _s),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},bs=class extends xn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xs=class extends xn{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _n(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ss=class extends xs{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cs=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ws=class e extends io{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ya(c,3)),this.setAttribute(`normal`,new ya(l,3)),this.setAttribute(`uv`,new ya(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ts=class e extends io{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new Q,_=new Q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ya(u,3)),this.setAttribute(`normal`,new ya(d,3)),this.setAttribute(`uv`,new ya(f,2));function _(n){let i=p,a=new Z,m=new Q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Es=class e extends io{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new Q,r=new Q,i=new Q;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new Q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new Q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new Q,t=new Q,n=new Q,r=new Q,o=new Z,s=new Z,c=new Z;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new ya(i,3)),this.setAttribute(`normal`,new ya(i.slice(),3)),this.setAttribute(`uv`,new ya(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ec=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new Z:new Q);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Q,r=[],i=[],a=[],o=new Q,s=new er;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Q)}i[0]=new Q,a[0]=new Q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(St(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(St(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},tc=class extends ec{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new Z){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends tc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ic=new Q,ac=new Q,oc=new r,sc=new r,cc=new r,lc=class extends ec{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Q){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ac.subVectors(n[0],n[1]).add(n[0]),s=ac);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ic.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ic),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),oc.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),sc.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),cc.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(oc.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),sc.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),cc.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(oc.calc(o),sc.calc(o),cc.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uc(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function dc(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function fc(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var pc=class extends ec{constructor(e=new Z,t=new Z,n=new Z,r=new Z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(fc(e,n.x,r.x,i.x,a.x),fc(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mc=class extends ec{constructor(e=new Q,t=new Q,n=new Q,r=new Q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Q){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(fc(e,n.x,r.x,i.x,a.x),fc(e,n.y,r.y,i.y,a.y),fc(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hc=class extends ec{constructor(e=new Z,t=new Z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new Z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gc=class extends ec{constructor(e=new Q,t=new Q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new Q){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends ec{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=this.v0,r=this.v1,i=this.v2;return t.set(dc(e,n.x,r.x,i.x),dc(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends ec{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){let n=this.v0,r=this.v1,i=this.v2;return t.set(dc(e,n.x,r.x,i.x),dc(e,n.y,r.y,i.y),dc(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yc=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:lc,CubicBezierCurve:pc,CubicBezierCurve3:mc,EllipseCurve:tc,LineCurve:hc,LineCurve3:gc,QuadraticBezierCurve:_c,QuadraticBezierCurve3:vc,SplineCurve:class extends ec{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new Z){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(uc(a,o.x,s.x,c.x,l.x),uc(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Z().fromArray(n))}return this}}});function bc(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=xc(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=xc(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(al(o))}i.sort(tl);for(let e=0;e<i.length;e++)n=nl(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Cc(a,o,n,s,c,l,0),o}function xc(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=gl(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=gl(i/r|0,e[i],e[i+1],a);return a&&ul(a,a.next)&&(_l(a),a=a.next),a}function Sc(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ul(n,n.next)||ll(n.prev,n,n.next)===0)){if(_l(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Cc(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=il(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Tc(e,r,i,a):wc(e))t.push(c.i,e.i,l.i),_l(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Ec(Sc(e),t),Cc(e,t,n,r,i,a,2)):o===2&&el(e,t,n,r,i,a):Cc(Sc(e),t,n,r,i,a,1);break}}}function wc(e){let t=e.prev,n=e.next;if(ll(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&sl(r,o,i,s,a,c,p.x,p.y)&&ll(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Tc(e,t,n,r){let i=e.prev,a=e.next;if(ll(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=il(f,p,t,n,r),_=il(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&sl(o,l,s,u,c,d,v.x,v.y)&&ll(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&sl(o,l,s,u,c,d,y.x,y.y)&&ll(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&sl(o,l,s,u,c,d,v.x,v.y)&&ll(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&sl(o,l,s,u,c,d,y.x,y.y)&&ll(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ec(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ul(r,i)&&dl(r,n,n.next,i)&&ml(r,i)&&ml(i,r)&&(t.push(r.i,n.i,i.i),_l(n),_l(n.next),n=e=i),n=n.next}while(n!==e);return Sc(n)}function el(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&cl(o,e)){let s=hl(o,e);o=Sc(o,o.next),s=Sc(s,s.next),Cc(o,t,n,r,i,a,0),Cc(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function tl(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function nl(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ul(e,n))return n;do{if(ul(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ol(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ml(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&rl(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=hl(n,e);return Sc(r,r.next),Sc(n,n.next)}function rl(e,t){return ll(e.prev,e,t.prev)<0&&ll(t.next,e,e.next)<0}function il(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function al(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ol(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function sl(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ol(e,t,n,r,i,a,o,s)}function cl(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&dl(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(ml(e,t)&&ml(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(ll(e.prev,e,t.prev)||ll(e,t.prev,t))||ul(e,t)&&ll(e.prev,e,e.next)>0&&ll(t.prev,t,t.next)>0)}function ll(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ul(e,t){return e.x===t.x&&e.y===t.y}function dl(e,t,n,r){let i=pl(ll(e,t,n)),a=pl(ll(e,t,r)),o=pl(ll(n,r,e)),s=pl(ll(n,r,t));return!!(i!==a&&o!==s||i===0&&fl(e,n,t)||a===0&&fl(e,r,t)||o===0&&fl(n,e,r)||s===0&&fl(n,t,r))}function fl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function pl(e){return e>0?1:e<0?-1:0}function ml(e,t){return ll(e.prev,e,e.next)<0?ll(e,t,e.next)>=0&&ll(e,e.prev,t)>=0:ll(e,t,e.prev)<0||ll(e,e.next,t)<0}function hl(e,t){let n=vl(e.i,e.x,e.y),r=vl(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function gl(e,t,n,r){let i=vl(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function _l(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function vl(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var yl=class{static triangulate(e,t,n=2){return bc(e,t,n)}},bl=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];xl(e),Sl(n,e);let a=e.length;t.forEach(xl);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Sl(n,t[e]);let o=yl.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function xl(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Sl(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Cl=class e extends Es{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},wl=class e extends io{constructor(e=[new Z(0,-.5),new Z(.5,0),new Z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=St(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new Q,d=new Z,f=new Q,p=new Q,m=new Q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new ya(a,3)),this.setAttribute(`uv`,new ya(o,2)),this.setAttribute(`normal`,new ya(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Tl=class e extends io{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ya(p,3)),this.setAttribute(`normal`,new ya(m,3)),this.setAttribute(`uv`,new ya(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},El=class e extends io{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Q,d=new Q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ya(p,3)),this.setAttribute(`normal`,new ya(m,3)),this.setAttribute(`uv`,new ya(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},eu=class e extends io{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new Q,f=new Q,p=new Q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ya(c,3)),this.setAttribute(`normal`,new ya(l,3)),this.setAttribute(`uv`,new ya(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},tu=class e extends io{constructor(e=new vc(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Q,s=new Q,c=new Z,l=new Q,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new ya(u,3)),this.setAttribute(`normal`,new ya(d,3)),this.setAttribute(`uv`,new ya(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new yc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function nu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(iu(i))i.isRenderTargetTexture?(ft(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(iu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ru(e){let t={};for(let n=0;n<e.length;n++){let r=nu(e[n]);for(let e in r)t[e]=r[e]}return t}function iu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function au(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:dn.workingColorSpace}var ou={clone:nu,merge:ru},su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lu=class extends uo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=su,this.fragmentShader=cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ci().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Sn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new sn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new er().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uu=class extends lu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},du=class extends uo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new ci(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fu=class extends du{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Z(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ci(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ci(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ci(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},pu=class extends uo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ee,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mu=class extends uo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function gu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _u=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},vu=class extends _u{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:we,endingEnd:we}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Te:i=e,o=2*t-n;break;case X:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Te:a=e,s=2*n-t;break;case X:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},yu=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},bu=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xu=class extends _u{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=wu(n,t,g,y,r);i[p]=Su(x,o,_,b,m)}return i}};function Su(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Cu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function wu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Su(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Cu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Tu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=hu(t,this.TimeBufferType),this.values=hu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hu(e.times,Array),values:hu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),gu(e.settings)&&(n.settings={inTangents:hu(e.settings.inTangents,Array),outTangents:hu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xe:t=this.InterpolantFactoryMethodDiscrete;break;case Se:t=this.InterpolantFactoryMethodLinear;break;case Y:t=this.InterpolantFactoryMethodSmooth;break;case Ce:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return ft(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xe;case this.InterpolantFactoryMethodLinear:return Se;case this.InterpolantFactoryMethodSmooth:return Y;case this.InterpolantFactoryMethodBezier:return Ce}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;gu(this.settings)&&(Eu(this.settings.inTangents,e),Eu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;gu(this.settings)&&(ed(this.settings.inTangents,e),ed(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(pt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){pt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){pt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){pt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Y,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,gu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Eu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ed(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Tu.prototype.ValueTypeName=``,Tu.prototype.TimeBufferType=Float32Array,Tu.prototype.ValueBufferType=Float32Array,Tu.prototype.DefaultInterpolation=Se;var td=class extends Tu{constructor(e,t,n){super(e,t,n)}};td.prototype.ValueTypeName=`bool`,td.prototype.ValueBufferType=Array,td.prototype.DefaultInterpolation=xe,td.prototype.InterpolantFactoryMethodLinear=void 0,td.prototype.InterpolantFactoryMethodSmooth=void 0;var nd=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}};nd.prototype.ValueTypeName=`color`;var rd=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}};rd.prototype.ValueTypeName=`number`;var id=class extends _u{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)rn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ad=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new id(this.times,this.values,this.getValueSize(),e)}};ad.prototype.ValueTypeName=`quaternion`,ad.prototype.InterpolantFactoryMethodSmooth=void 0;var od=class extends Tu{constructor(e,t,n){super(e,t,n)}};od.prototype.ValueTypeName=`string`,od.prototype.ValueBufferType=Array,od.prototype.DefaultInterpolation=xe,od.prototype.InterpolantFactoryMethodLinear=void 0,od.prototype.InterpolantFactoryMethodSmooth=void 0;var sd=class extends Tu{constructor(e,t,n,r){super(e,t,n,r)}};sd.prototype.ValueTypeName=`vector`;var cd=class extends ei{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new ci(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ld=new er,ud=new Q,dd=new Q,fd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new er,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new Z(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(ud),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ld.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ld,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pd=new Q,md=new rn,hd=new Q,gd=class extends ei{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new er,this.projectionMatrix=new er,this.projectionMatrixInverse=new er,this.coordinateSystem=st,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pd,md,hd),hd.x===1&&hd.y===1&&hd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pd,md,hd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(pd,md,hd),hd.x===1&&hd.y===1&&hd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pd,md,hd.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_d=new Q,vd=new Z,yd=new Z,bd=class extends gd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bt*2*Math.atan(Math.tan(yt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_d.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_d.x,_d.y).multiplyScalar(-e/_d.z),_d.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_d.x,_d.y).multiplyScalar(-e/_d.z)}getViewSize(e,t){return this.getViewBounds(e,vd,yd),t.subVectors(yd,vd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xd=class extends gd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sd=class extends fd{constructor(){super(new xd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cd=class extends cd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.shadow=new Sd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},wd=-90,Td=1,Ed=class extends ei{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bd(wd,Td,e,t);r.layers=this.layers,this.add(r);let i=new bd(wd,Td,e,t);i.layers=this.layers,this.add(i);let a=new bd(wd,Td,e,t);a.layers=this.layers,this.add(a);let o=new bd(wd,Td,e,t);o.layers=this.layers,this.add(o);let s=new bd(wd,Td,e,t);s.layers=this.layers,this.add(s);let c=new bd(wd,Td,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ef=class extends bd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},tf=RegExp(`[\\[\\]\\.:\\/]`,`g`),nf=`[^\\[\\]\\.:\\/]`,rf=`((?:WC+[\\/:])*)`.replace(`WC`,nf),af=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,nf),of=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,nf),sf=RegExp(`^`+rf+`([^\\[\\]:\\/]+)?`+af+of+`$`),cf=[`material`,`materials`,`bones`,`map`],lf=class{constructor(e,t,n){let r=n||uf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},uf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(tf,``)}static parseTrackName(e){let t=sf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);cf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ft(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){pt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){pt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){pt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){pt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){pt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){pt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){pt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){pt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){pt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){pt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};uf.Composite=lf,uf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},uf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},uf.prototype.GetterByBindingType=[uf.prototype._getValue_direct,uf.prototype._getValue_array,uf.prototype._getValue_arrayElement,uf.prototype._getValue_toArray],uf.prototype.SetterByBindingTypeAndVersioning=[[uf.prototype._setValue_direct,uf.prototype._setValue_direct_setNeedsUpdate,uf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[uf.prototype._setValue_array,uf.prototype._setValue_array_setNeedsUpdate,uf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[uf.prototype._setValue_arrayElement,uf.prototype._setValue_arrayElement_setNeedsUpdate,uf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[uf.prototype._setValue_fromArray,uf.prototype._setValue_fromArray_setNeedsUpdate,uf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var df=new er,ff=class{constructor(e,t,n=0,r=1/0){this.ray=new go(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return df.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(df),this}intersectObject(e,t=!0,n=[]){return mf(e,this,n,t),n.sort(pf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)mf(e[r],this,n,t);return n.sort(pf),n}};function pf(e,t){return e.distance-t.distance}function mf(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)mf(r[e],t,n,!0)}}var hf=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=St(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(St(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var gf=class extends gt{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function _f(e,t,n,r){let i=function(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case j:case M:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case N:return e*t*4/i.components*i.byteLength;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case z:case ee:return Math.max(e,16)*Math.max(t,8)/4;case R:case B:return Math.max(e,8)*Math.max(t,8)/2;case V:case te:case ne:case U:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case H:case W:case re:case G:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case K:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ie:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case q:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ae:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case oe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case se:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ce:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case le:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ue:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case de:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case fe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case J:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case me:case he:case ge:return Math.ceil(e/4)*Math.ceil(t/4)*16;case _e:case ve:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ye:case be:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?ft(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function vf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function yf(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var bf={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},$={common:{diffuse:{value:new ci(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new sn}},envmap:{envMap:{value:null},envMapRotation:{value:new sn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new sn},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ci(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ci(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0},uvTransform:{value:new sn}},sprite:{diffuse:{value:new ci(0xffffff)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}}},xf={basic:{uniforms:ru([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:bf.meshbasic_vert,fragmentShader:bf.meshbasic_frag},lambert:{uniforms:ru([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new ci(0)},envMapIntensity:{value:1}}]),vertexShader:bf.meshlambert_vert,fragmentShader:bf.meshlambert_frag},phong:{uniforms:ru([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new ci(0)},specular:{value:new ci(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bf.meshphong_vert,fragmentShader:bf.meshphong_frag},standard:{uniforms:ru([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new ci(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bf.meshphysical_vert,fragmentShader:bf.meshphysical_frag},toon:{uniforms:ru([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new ci(0)}}]),vertexShader:bf.meshtoon_vert,fragmentShader:bf.meshtoon_frag},matcap:{uniforms:ru([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:bf.meshmatcap_vert,fragmentShader:bf.meshmatcap_frag},points:{uniforms:ru([$.points,$.fog]),vertexShader:bf.points_vert,fragmentShader:bf.points_frag},dashed:{uniforms:ru([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bf.linedashed_vert,fragmentShader:bf.linedashed_frag},depth:{uniforms:ru([$.common,$.displacementmap]),vertexShader:bf.depth_vert,fragmentShader:bf.depth_frag},normal:{uniforms:ru([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:bf.meshnormal_vert,fragmentShader:bf.meshnormal_frag},sprite:{uniforms:ru([$.sprite,$.fog]),vertexShader:bf.sprite_vert,fragmentShader:bf.sprite_frag},background:{uniforms:{uvTransform:{value:new sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bf.background_vert,fragmentShader:bf.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new sn}},vertexShader:bf.backgroundCube_vert,fragmentShader:bf.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bf.cube_vert,fragmentShader:bf.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bf.equirect_vert,fragmentShader:bf.equirect_frag},distance:{uniforms:ru([$.common,$.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bf.distance_vert,fragmentShader:bf.distance_frag},shadow:{uniforms:ru([$.lights,$.fog,{color:{value:new ci(0)},opacity:{value:1}}]),vertexShader:bf.shadow_vert,fragmentShader:bf.shadow_frag}};xf.physical={uniforms:ru([xf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new sn},clearcoatNormalScale:{value:new Z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new sn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new sn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new sn},sheen:{value:0},sheenColor:{value:new ci(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new sn},transmissionSamplerSize:{value:new Z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new sn},attenuationDistance:{value:0},attenuationColor:{value:new ci(0)},specularColor:{value:new ci(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new sn},anisotropyVector:{value:new Z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new sn}}]),vertexShader:bf.meshphysical_vert,fragmentShader:bf.meshphysical_frag};var Sf={r:0,b:0,g:0},Cf=new er,wf=new sn;wf.set(-1,0,0,0,1,0,0,0,1);function Tf(e,t,n,r,i,a){let o=new ci(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(Sf,au(e)),n.buffers.color.setClear(Sf.r,Sf.g,Sf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ns(new ws(1,1,1),new lu({name:`BackgroundCubeMaterial`,uniforms:nu(xf.backgroundCube.uniforms),vertexShader:xf.backgroundCube.vertexShader,fragmentShader:xf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wf),l.material.toneMapped=dn.getTransfer(i.colorSpace)!==rt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ns(new Tl(2,2),new lu({name:`BackgroundMaterial`,uniforms:nu(xf.background.uniforms),vertexShader:xf.background.vertexShader,fragmentShader:xf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=dn.getTransfer(i.colorSpace)!==rt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Ef(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ep(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function tp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(ft(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&ft(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&ft(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function np(e){let t=this,n=null,r=0,i=!1,a=!1,o=new co,s=new sn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var rp=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new bs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ws(5,5,5),i=new lu({name:`CubemapFromEquirect`,uniforms:nu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ns(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new Ed(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ip=256,ap=3,op=20,sp=256,cp=16,lp=3,up=new Q,dp=new ci,fp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ed(1,10,null),this._boxMesh=new ns(new ws(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=up}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(dp));let h=new Ed(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ip,Tt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ip:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pp(e,!1,!1),n=Math.log2(e)-ap;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sp}u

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
	`),this._integrationMaterial=mp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/cp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-lp)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(sp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${op}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function pp(e,t,n){return new rp(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:tt,depthBuffer:n})}function mp(e,t,n){return new lu({name:e,uniforms:t,vertexShader:bf.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hp(){return mp(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function gp(){return mp(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _p(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new fp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new fp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new rp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function vp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function yp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?va:_a)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function bp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function xp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:pt(`WebGLInfo: Unknown draw mode:`,r)}}}}function Sp(e,t,n){let r=new WeakMap,i=new Sn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Tn(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new Z(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Cp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var wp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Tp(e,t,n,r,i,a){let o=new wn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new io;u.setAttribute(`position`,new ya([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ya([0,2,0,0,2,0],2));let d=new uu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ns(u,d),p=new xd(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new wn(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new wn(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xs(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},dn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=wp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ep=new xn,em=new xs(1,1),tm=new Ss(1),nm=new Tn,rm=new t,im=new bs,am=[],om=[],sm=new Float32Array(16),cm=new Float32Array(9),lm=new Float32Array(4);function um(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=am[i];if(a===void 0&&(a=new Float32Array(i),am[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function dm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function fm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function pm(e,t){let n=om[t];n===void 0&&(n=new Int32Array(t),om[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function mm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dm(n,t))return;e.uniform2fv(this.addr,t),fm(n,t)}}function gm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(dm(n,t))return;e.uniform3fv(this.addr,t),fm(n,t)}}function _m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dm(n,t))return;e.uniform4fv(this.addr,t),fm(n,t)}}function vm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),fm(n,t)}else{if(dm(n,r))return;lm.set(r),e.uniformMatrix2fv(this.addr,!1,lm),fm(n,r)}}function ym(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),fm(n,t)}else{if(dm(n,r))return;cm.set(r),e.uniformMatrix3fv(this.addr,!1,cm),fm(n,r)}}function bm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),fm(n,t)}else{if(dm(n,r))return;sm.set(r),e.uniformMatrix4fv(this.addr,!1,sm),fm(n,r)}}function xm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dm(n,t))return;e.uniform2iv(this.addr,t),fm(n,t)}}function Cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dm(n,t))return;e.uniform3iv(this.addr,t),fm(n,t)}}function wm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dm(n,t))return;e.uniform4iv(this.addr,t),fm(n,t)}}function Tm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dm(n,t))return;e.uniform2uiv(this.addr,t),fm(n,t)}}function eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dm(n,t))return;e.uniform3uiv(this.addr,t),fm(n,t)}}function th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dm(n,t))return;e.uniform4uiv(this.addr,t),fm(n,t)}}function nh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function rh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?nh(em):Ep,n.setTexture2D(t||a,i)}function ih(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||rm,i)}function ah(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?nh(tm):im,n.setTextureCube(t||a,i)}function oh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||nm,i)}function sh(e,t){e.uniform1fv(this.addr,t)}function ch(e,t){let n=um(t,this.size,2);e.uniform2fv(this.addr,n)}function lh(e,t){let n=um(t,this.size,3);e.uniform3fv(this.addr,n)}function uh(e,t){let n=um(t,this.size,4);e.uniform4fv(this.addr,n)}function dh(e,t){let n=um(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fh(e,t){let n=um(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ph(e,t){let n=um(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function mh(e,t){e.uniform1iv(this.addr,t)}function hh(e,t){e.uniform2iv(this.addr,t)}function gh(e,t){e.uniform3iv(this.addr,t)}function _h(e,t){e.uniform4iv(this.addr,t)}function vh(e,t){e.uniform1uiv(this.addr,t)}function yh(e,t){e.uniform2uiv(this.addr,t)}function bh(e,t){e.uniform3uiv(this.addr,t)}function xh(e,t){e.uniform4uiv(this.addr,t)}function Sh(e,t,n){let r=this.cache,i=t.length,a=pm(n,i),o;dm(r,a)||(e.uniform1iv(this.addr,a),fm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?nh(em):Ep;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ch(e,t,n){let r=this.cache,i=t.length,a=pm(n,i);dm(r,a)||(e.uniform1iv(this.addr,a),fm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||rm,a[e])}function wh(e,t,n){let r=this.cache,i=t.length,a=pm(n,i),o;dm(r,a)||(e.uniform1iv(this.addr,a),fm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?nh(tm):im;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Th(e,t,n){let r=this.cache,i=t.length,a=pm(n,i);dm(r,a)||(e.uniform1iv(this.addr,a),fm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||nm,a[e])}var Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return mm;case 35664:return hm;case 35665:return gm;case 35666:return _m;case 35674:return vm;case 35675:return ym;case 35676:return bm;case 5124:case 35670:return xm;case 35667:case 35671:return Sm;case 35668:case 35672:return Cm;case 35669:case 35673:return wm;case 5125:return Tm;case 36294:return Em;case 36295:return eh;case 36296:return th;case 35678:case 36198:case 36298:case 36306:case 35682:return rh;case 35679:case 36299:case 36307:return ih;case 35680:case 36300:case 36308:case 36293:return ah;case 36289:case 36303:case 36311:case 36292:return oh}}(t.type)}},eg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return sh;case 35664:return ch;case 35665:return lh;case 35666:return uh;case 35674:return dh;case 35675:return fh;case 35676:return ph;case 5124:case 35670:return mh;case 35667:case 35671:return hh;case 35668:case 35672:return gh;case 35669:case 35673:return _h;case 5125:return vh;case 36294:return yh;case 36295:return bh;case 36296:return xh;case 35678:case 36198:case 36298:case 36306:case 35682:return Sh;case 35679:case 36299:case 36307:return Ch;case 35680:case 36300:case 36308:case 36293:return wh;case 36289:case 36303:case 36311:case 36292:return Th}}(t.type)}},tg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ng=/(\w+)(\])?(\[|\.)?/g;function rg(e,t){e.seq.push(t),e.map[t.id]=t}function ig(e,t,n){let r=e.name,i=r.length;for(ng.lastIndex=0;;){let a=ng.exec(r),o=ng.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){rg(n,l===void 0?new Eh(s,e,t):new eg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new tg(s),rg(n,e)),n=e}}}var ag=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ig(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function og(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var sg=37297,cg=0,lg=new sn;function ug(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var dg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},fg=new Q;function pg(e){return e!==``}function mg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function _g(e){return e.replace(gg,vg)}function vg(e,t){let n=bf[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return _g(n)}var yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bg(e){return e.replace(yg,xg)}function xg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Sg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Cg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},wg={302:`ENVMAP_MODE_REFRACTION`},Tg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Eg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Cg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:wg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:Tg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(pg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(pg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(pg).join(`
`)).length>0&&(g+=`
`)):(h=[Sg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(pg).join(`
`),g=[Sg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:bf.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=dg[t];return n===void 0?(ft(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,bf.colorspace_pars_fragment,function(e,t){let n=function(e){dn._getMatrix(lg,dn.workingColorSpace,e);let t=`mat3( ${lg.elements.map(e=>e.toFixed(4))} )`;switch(dn.getTransfer(e)){case nt:return[t,`LinearTransferOETF`];case rt:return[t,`sRGBTransferOETF`];default:return ft(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(dn.getLuminanceCoefficients(fg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${fg.x.toFixed(4)}, ${fg.y.toFixed(4)}, ${fg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(pg).join(`
`)),o=_g(o),o=mg(o,n),o=hg(o,n),s=_g(s),s=mg(s,n),s=hg(s,n),o=bg(o),s=bg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=og(i,i.VERTEX_SHADER,v),x=og(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ug(i,b,`vertex`),n=ug(i,x,`fragment`);pt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):ft(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ag(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,sg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var e_=0,t_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new n_(e),t.set(e,n)),n}},n_=class{constructor(e){this.id=e_++,this.code=e,this.usedTimes=0}};function r_(e,t,n,r,i,a){let o=new dr,s=new t_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&ft(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=xf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,z=!!i.aoMap,B=!!i.lightMap,ee=!!i.bumpMap&&i.wireframe===!1,V=!!i.normalMap,te=!!i.displacementMap,H=!!i.emissiveMap,ne=!!i.metalnessMap,U=!!i.roughnessMap,W=i.anisotropy>0,re=i.clearcoat>0,G=i.diffuseRoughness>0,K=i.dispersion>0,ie=i.retroreflectivity>0,q=i.iridescence>0,ae=i.sheen>0,oe=i.transmission>0,se=W&&!!i.anisotropyMap,ce=re&&!!i.clearcoatMap,le=re&&!!i.clearcoatNormalMap,ue=re&&!!i.clearcoatRoughnessMap,de=G&&!!i.diffuseRoughnessMap,fe=q&&!!i.iridescenceMap,J=q&&!!i.iridescenceThicknessMap,pe=ae&&!!i.sheenColorMap,me=ae&&!!i.sheenRoughnessMap,he=!!i.specularMap,ge=!!i.specularColorMap,_e=!!i.specularIntensityMap,ve=oe&&!!i.transmissionMap,ye=oe&&!!i.thicknessMap,be=!!i.gradientMap,xe=!!i.alphaMap,Se=i.alphaTest>0,Y=!!i.alphaHash,Ce=!!i.extensions,we=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(we=e.toneMapping);let Te=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,X={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:dn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?Te.length-1:null,envMapSize:R?Te[0].width:null,aoMap:z,lightMap:B,bumpMap:ee,normalMap:V,displacementMap:te,emissiveMap:H,normalMapObjectSpace:V&&i.normalMapType===1,normalMapTangentSpace:V&&i.normalMapType===0,packedNormalMap:V&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ne,roughnessMap:U,anisotropy:W,anisotropyMap:se,clearcoat:re,clearcoatMap:ce,clearcoatNormalMap:le,clearcoatRoughnessMap:ue,diffuseRoughness:G,diffuseRoughnessMap:de,dispersion:K,retroreflection:ie,iridescence:q,iridescenceMap:fe,iridescenceThicknessMap:J,sheen:ae,sheenColorMap:pe,sheenRoughnessMap:me,specularMap:he,specularColorMap:ge,specularIntensityMap:_e,transmission:oe,transmissionMap:ve,thicknessMap:ye,gradientMap:be,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:xe,alphaTest:Se,alphaHash:Y,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:z&&p(i.aoMap.channel),lightMapUv:B&&p(i.lightMap.channel),bumpMapUv:ee&&p(i.bumpMap.channel),normalMapUv:V&&p(i.normalMap.channel),displacementMapUv:te&&p(i.displacementMap.channel),emissiveMapUv:H&&p(i.emissiveMap.channel),metalnessMapUv:ne&&p(i.metalnessMap.channel),roughnessMapUv:U&&p(i.roughnessMap.channel),anisotropyMapUv:se&&p(i.anisotropyMap.channel),clearcoatMapUv:ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:le&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:J&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:me&&p(i.sheenRoughnessMap.channel),specularMapUv:he&&p(i.specularMap.channel),specularColorMapUv:ge&&p(i.specularColorMap.channel),specularIntensityMapUv:_e&&p(i.specularIntensityMap.channel),transmissionMapUv:ve&&p(i.transmissionMap.channel),thicknessMapUv:ye&&p(i.thicknessMap.channel),alphaMapUv:xe&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(V||W),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||xe),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&V===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:we,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&dn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:H&&i.emissiveMap.isVideoTexture===!0&&dn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ce&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ce&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return X.vertexUv1s=c.has(1),X.vertexUv2s=c.has(2),X.vertexUv3s=c.has(3),c.clear(),X},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=xf[t];n=ou.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Eg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function i_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function a_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function o_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function s_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||a_),r.length>1&&r.sort(t||o_),i.length>1&&i.sort(t||o_)}}}function c_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new s_,e.set(t,[i])):n>=r.length?(i=new s_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function l_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Q,color:new ci};break;case`SpotLight`:n={position:new Q,direction:new Q,color:new ci,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Q,color:new ci,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Q,skyColor:new ci,groundColor:new ci};break;case`RectAreaLight`:n={color:new ci,position:new Q,halfWidth:new Q,halfHeight:new Q}}return e[t.id]=n,n}}}var u_=0;function d_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function f_(e){let t=new l_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Q);let i=new Q,a=new er,o=new er;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(d_);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=u_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function p_(e){let t=new f_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function m_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new p_(e),t.set(n,[a])):r>=i.length?(a=new p_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var h_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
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
}`,__=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],v_=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],y_=new er,b_=new Q,x_=new Q;function S_(e,t,n){let r=new _s,i=new Z,o=new Z,s=new Sn,l=new pu,u=new mu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new lu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:h_,fragmentShader:g_}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new io;y.setAttribute(`position`,new ga(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ns(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(ft(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){ft(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){ft(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new wn(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new xs(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new rp(i.x),p.map.depthTexture=new Ss(i.x,g)):(p.map=new wn(i.x,i.y),p.map.depthTexture=new xs(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),b_.setFromMatrixPosition(d.matrixWorld),e.position.copy(b_),x_.copy(e.position),x_.add(__[t]),e.up.copy(v_[t]),e.lookAt(x_),e.updateMatrixWorld(),n.makeTranslation(-b_.x,-b_.y,-b_.z),y_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(y_,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new wn(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function C_(e,t){let n=new function(){let t=!1,n=new Sn,r=null,i=new Sn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ee(e.DEPTH_TEST):V(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ht[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ee(e.STENCIL_TEST):V(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ci(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new Sn().fromArray(F),R=new Sn().fromArray(I);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ee(e.DEPTH_TEST),r.setFunc(3),U(!1),W(1),ee(e.CULL_FACE),ne(0);function ee(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function V(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let te={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};te[103]=e.MIN,te[104]=e.MAX;let H={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ne(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(V(e.BLEND),p=!1);else if(p===!1&&(ee(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:pt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:pt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:pt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:pt(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(te[n],te[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(H[r],H[i],H[o],H[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function U(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function W(t){t===0?V(e.CULL_FACE):(ee(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function re(t,n,i){t?(ee(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):V(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ee,disable:V,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ne,setMaterial:function(t,a){t.side===2?V(e.CULL_FACE):ee(e.CULL_FACE);let o=t.side===1;a&&(o=!o),U(o),t.blending===1&&t.transparent===!1?ne(0):ne(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),re(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ee(e.SAMPLE_ALPHA_TO_COVERAGE):V(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:U,setCullFace:W,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:re,setScissorTest:function(t){t?ee(e.SCISSOR_TEST):V(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ci(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function w_(e,t,n,r,d,f,p){let m=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Z,_=new WeakMap,v=new Set,y,b=new WeakMap,x=new Set,S=new FinalizationRegistry(e=>x.delete(e)),C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):ct(`canvas`)}function T(e,t,n){let r=1,i=ue(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);y===void 0&&(y=w(n,a));let o=t?w(n,a):y;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),ft(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&ft(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];ft(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||ft(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?nt:dn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,ft(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);r.get(e).__ref=t,x.add(t),S.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(x.delete(t),S.unregister(t))}function F(e){L(e.target)}function I(e){R(e.target)}function L(e){e.removeEventListener(`dispose`,F),P(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=b.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&z(e),Object.keys(i).length===0&&b.delete(n)}r.remove(e)}(e),e.isVideoTexture&&_.delete(e),e.isHTMLTexture&&v.delete(e)}function R(t){t.removeEventListener(`dispose`,I),P(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&L(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),p.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function z(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=b.get(i);delete a[n.__cacheKey],p.memory.textures--}let B=0;function ee(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=p.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)ft(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)ft(`WebGLRenderer: Texture marked for update but image is incomplete`);else{G(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function V(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=W(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=dn.getPrimaries(dn.workingColorSpace),r=i.colorSpace===``?null:dn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=T(i.image[e],!0,d.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=le(i,m[e]);let h=m[0],g=f.convert(i.format,i.colorSpace),_=f.convert(i.type),v=A(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=M(i,h),C;if(U(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=j(i.format===O,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?ft(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=ue(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(i)&&i.mipmapsAutoUpdate===!0&&D(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[nc]:e.REPEAT,[rc]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},H={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function U(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&ft(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,te[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,H[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,H[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,d.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function W(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,F),N(n));let i=n.source,a=b.get(i);a===void 0&&(a={},b.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},p.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&z(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function re(e,t,n){return Math.floor(Math.floor(e/n)/t)}function G(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=W(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=dn.getPrimaries(dn.workingColorSpace),r=i.colorSpace===``?null:dn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=T(i.image,!1,d.maxTextureSize);t=le(i,t);let r=f.convert(i.format,i.colorSpace),u=f.convert(i.type),p=A(i.internalFormat,r,u,i.normalized,i.colorSpace,i.isVideoTexture);U(o,i);let m,h=i.mipmaps,g=i.isVideoTexture!==!0,_=l.__version===void 0||s===!0,y=c.dataReady,b=M(i,t);if(i.isDepthTexture)p=j(i.format===O,i.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,u,null));else if(i.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,u,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,u,m.data);i.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=re(n.start,r.width,4),c=re(t.start,r.width,4);n.start<=i+1&&a===c&&re(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,u)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,u,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(g){if(y){if(i.layerUpdates.size>0){let t=_f(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else ft(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,u,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,u,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,u,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,u,m.data):r===null?ft(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=_f(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,u,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,u,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,u,t.data)}else if(i.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,u,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,u,t.data);else if(i.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,u,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),v.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of v)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=ue(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,u,m):n.texImage2D(e.TEXTURE_2D,t,p,r,u,m);i.generateMipmaps=!1}else if(g){if(_){let r=ue(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,u,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,u,t);E(i)&&i.mipmapsAutoUpdate===!0&&D(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function K(t,i,a,o,s,c){let l=f.convert(a.format,a.colorSpace),u=f.convert(a.type),d=A(a.internalFormat,l,u,a.normalized,a.colorSpace),p=r.get(i),h=r.get(a);if(h.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ce(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,se(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ie(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ce(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=f.convert(a.format,a.colorSpace),s=f.convert(a.type),c=A(a.internalFormat,o,s,a.normalized,a.colorSpace);ce(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,se(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function q(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?V(i.depthTexture,0):ee(i.depthTexture,0);let l=s.__webglTexture,u=se(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ce(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ce(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ae(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)q(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?q(i.__webglFramebuffer[0],t,0):q(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ie(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ie(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let oe=[];function se(e){return Math.min(d.maxSamples,e.samples)}function ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function le(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(dn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&ft(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):pt(`WebGLTextures: Unsupported texture color space:`,n)),t}function ue(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=B;return e>=d.maxTextures&&ft(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),B+=1,e},this.resetTextureUnits=function(){B=0},this.getTextureUnits=function(){return B},this.setTextureUnits=function(e){B=e},this.setTexture2D=ee,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?G(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?G(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=V,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&K(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ae(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,I),N(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,p.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),p.memory.textures++)}if(t.samples>0&&ce(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=A(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ie(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),U(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)K(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else K(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)?D(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),U(l,o),K(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),E(o)&&D(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),U(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)K(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else K(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)?D(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ae(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),h===!0&&(oe.length=0,oe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&oe.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,oe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&h){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ce,this.dispose=function(){for(let e of x){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?R(t):L(t))}x.clear(),v.clear()}}function T_(e,t){return{convert:function(n,r=``){let i,a=dn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var E_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e1=`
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

}`,t1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lu({vertexShader:E_,fragmentShader:e1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ns(new Tl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},n1=class extends gt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new t1,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new Z,k=null,A=null,j=new bd;j.viewport=new Sn;let M=new bd;M.viewport=new Sn;let N=[j,M],P=new ef,F=null,I=null;function L(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,z);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,V.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function z(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function B(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ri,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ri,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ri,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&ft(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&ft(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,z),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new wn(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new xs(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new wn(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),V.setContext(r),V.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;B(P,i);for(let e=0;e<a.length;e++)B(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=bt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ee=null,V=new vf;V.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new bd,o.layers.enable(n),o.viewport=new Sn,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Cs,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},r1=new er,i1=new sn;i1.set(-1,0,0,0,1,0,0,0,1);function a1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(r1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(i1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,au(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function o1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?ft(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):ft(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var s1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),c1=null,l1=class{constructor(e={}){let{canvas:t=function(){let e=ct(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:_=d}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=_,w=new Set([N,M,A]),T=new Set([d,g,m,x,y,b]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[]},k=null,P=null,F=[],I=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,z=!1,B=null,ee=null,V=null,te=null;this._outputColorSpace=et;let H=0,ne=0,U=null,W=-1,re=null,G=new Sn,K=new Sn,ie=null,q=new ci(0),ae=0,oe=t.width,se=t.height,ce=1,le=null,ue=null,de=new Sn(0,0,oe,se),fe=new Sn(0,0,oe,se),J=!1,pe=new _s,me=new ys,he=!1,ge=!1,_e=new er,ve=new Q,ye=new Sn,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return U===null?ce:1}let Y=n;function Ce(e,n){return t.getContext(e,n)}let we,Te,X,Ee,tt,nt,rt,it,at,ot,lt,dt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,en,!1),t.addEventListener(`webglcontextrestored`,tn,!1),t.addEventListener(`webglcontextcreationerror`,nn,!1),Y===null){let t=`webgl2`;if((Y=Ce(t,e))===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Tt()}catch(e){throw t.removeEventListener(`webglcontextlost`,en,!1),t.removeEventListener(`webglcontextrestored`,tn,!1),t.removeEventListener(`webglcontextcreationerror`,nn,!1),pt(`WebGLRenderer: `+e.message),e}function Tt(){we=new vp(Y),we.init(),St=new T_(Y,we),Te=new tp(Y,we,e,St),X=new C_(Y,we),Te.reversedDepthBuffer&&h&&X.buffers.depth.setReversed(!0),ee=Y.createFramebuffer(),V=Y.createFramebuffer(),te=Y.createFramebuffer(),Ee=new xp(Y),tt=new i_,nt=new w_(Y,we,X,tt,Te,St,Ee),rt=new _p(R),it=new yf(Y),Ct=new Ef(Y,it),at=new yp(Y,it,Ee,Ct),ot=new Cp(Y,at,it,Ct,Ee),yt=new Sp(Y,Te,nt),gt=new np(tt),lt=new r_(R,rt,we,Te,Ct,gt),dt=new a1(R,tt),mt=new c_,ht=new m_(we),vt=new Tf(R,rt,X,ot,S,s),_t=new S_(R,ot,Te),wt=new o1(Y,Ee,Te,X),bt=new ep(Y,we,Ee),xt=new bp(Y,we,Ee),Ee.programs=lt.programs,R.capabilities=Te,R.extensions=we,R.properties=tt,R.renderLists=mt,R.shadowMap=_t,R.state=X,R.info=Ee}C!==1009&&(L=new Tp(C,t.width,t.height,o,r,i));let Et=new n1(R,Y);function en(e){e.preventDefault(),ut(`WebGLRenderer: Context Lost.`),z=!0}function tn(){ut(`WebGLRenderer: Context Restored.`),z=!1;let e=Ee.autoReset,t=_t.enabled,n=_t.autoUpdate,r=_t.needsUpdate,i=_t.type;Tt(),Ee.autoReset=e,_t.enabled=t,_t.autoUpdate=n,_t.needsUpdate=r,_t.type=i}function nn(e){pt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Z(e){let t=e.target;t.removeEventListener(`dispose`,Z),function(e){(function(e){let t=tt.get(e).programs;t!==void 0&&(t.forEach(function(e){lt.releaseProgram(e)}),e.isShaderMaterial&&lt.releaseShaderCache(e))})(e),tt.remove(e)}(t)}function rn(e,t,n,r){B!==null&&e.isNodeMaterial&&B.setObject(r,e),he===!0&&gt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,gn(e,t,r),e.side=0,e.needsUpdate=!0,gn(e,t,r),e.side=2):gn(e,t,r)}this.xr=Et,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&(ce=e,this.setSize(oe,se,!1))},this.getSize=function(e){return e.set(oe,se)},this.setSize=function(e,n,r=!0){Et.isPresenting?ft(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)pt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){ft(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}L.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(G)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),X.viewport(G.copy(de).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),X.scissor(K.copy(fe).multiplyScalar(Se()).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(e){X.setScissorTest(J=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(U!==null){let t=U.texture.format;e=w.has(t)}if(e){let e=U.texture.type,t=T.has(e),n=vt.getClearColor(),r=vt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,Y.clearBufferuiv(Y.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,Y.clearBufferiv(Y.COLOR,0,D))}else r|=Y.COLOR_BUFFER_BIT}t&&(r|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&Y.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),B=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,en,!1),t.removeEventListener(`webglcontextrestored`,tn,!1),t.removeEventListener(`webglcontextcreationerror`,nn,!1),vt.dispose(),mt.dispose(),ht.dispose(),nt.dispose(),tt.dispose(),rt.dispose(),ot.dispose(),at.dispose(),Ct.dispose(),wt.dispose(),lt.dispose(),Et.dispose(),Et.removeEventListener(`sessionstart`,on),Et.removeEventListener(`sessionend`,sn),cn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=be),nt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=U===null?R.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:dn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=rt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(g=R.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=_===void 0?0:_.length,b=tt.get(r),x=P.state.lights;if(he===!0&&(ge===!0||e!==re)){let t=e===re&&r.id===W;gt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==gt.numPlanes||b.numIntersection!==gt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===hn(P.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=tt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=gn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):gn(r,t,i),B&&r.isNodeMaterial&&B.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),A=b.uniforms;if(X.useProgram(w.program)&&(D=E=T=!0),r.id!==W&&(W=r.id,E=!0),T||re!==e){X.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(Y,`projectionMatrix`,e.projectionMatrix),k.setValue(Y,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(Y,ve.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&k.setValue(Y,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(Y,`isOrthographic`,e.isOrthographicCamera===!0),re!==e&&(re=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(Y,`sunShadowMap`,x.state.sunShadowMap,nt),x.state.directionalShadowMap.length>0&&k.setValue(Y,`directionalShadowMap`,x.state.directionalShadowMap,nt),x.state.spotShadowMap.length>0&&k.setValue(Y,`spotShadowMap`,x.state.spotShadowMap,nt),x.state.pointShadowMap.length>0&&k.setValue(Y,`pointShadowMap`,x.state.pointShadowMap,nt)),i.isSkinnedMesh){k.setOptional(Y,i,`bindMatrix`),k.setOptional(Y,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(Y,`boneTexture`,e.boneTexture,nt))}i.isBatchedMesh&&(k.setOptional(Y,i,`batchingTexture`),k.setValue(Y,`batchingTexture`,i._matricesTexture,nt),k.setOptional(Y,i,`batchingIdTexture`),k.setValue(Y,`batchingIdTexture`,i._indirectTexture,nt),k.setOptional(Y,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(Y,`batchingColorTexture`,i._colorsTexture,nt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&yt.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(Y,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(c1===null&&(c1=new is(s1,16,16,j,v),c1.name=`DFG_LUT`,c1.minFilter=c,c1.magFilter=c,c1.wrapS=rc,c1.wrapT=rc,c1.generateMipmaps=!1,c1.needsUpdate=!0),c1)),E){if(k.setValue(Y,`toneMappingExposure`,R.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&dt.refreshFogUniforms(A,a),dt.refreshMaterialUniforms(A,r,ce,se,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}ag.upload(Y,_n(b),A,nt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ag.upload(Y,_n(b),A,nt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(Y,`center`,i.center),k.setValue(Y,`modelViewMatrix`,i.modelViewMatrix),k.setValue(Y,`normalMatrix`,i.normalMatrix),k.setValue(Y,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];wt.update(n,w),wt.bind(n,w)}}return w}(e,t,n,r,i);X.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=at.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;Ct.setup(i,r,s,n,l);let g,_=bt;if(l!==null&&(g=it.get(l),(_=xt).setIndex(g)),i.isMesh)r.wireframe===!0?(X.setLineWidth(r.wireframeLinewidth*Se()),_.setMode(Y.LINES)):_.setMode(Y.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),X.setLineWidth(e*Se()),i.isLineSegments?_.setMode(Y.LINES):i.isLineLoop?_.setMode(Y.LINE_LOOP):_.setMode(Y.LINE_STRIP)}else i.isPoints?_.setMode(Y.POINTS):i.isSprite&&_.setMode(Y.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?it.get(l).bytesPerElement:1,o=tt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(Y,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(p,h,t)}else _.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),B!==null&&B.renderStart(e,t,n),P=ht.get(n),P.init(t),I.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),B!==null&&B.updateLights(P.state.lightsArray),ge=this.localClippingEnabled,(he=gt.init(this.clippingPlanes,ge))===!0&&gt.setGlobalState(this.clippingPlanes,t),B!==null&&_t.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];rn(o,n,t,e),r.add(o)}else rn(i,n,t,e),r.add(i)}}),P=I.pop(),B!==null&&B.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=tt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let an=null;function on(){cn.stop()}function sn(){cn.start()}let cn=new vf;function ln(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=ot.update(e),a=e.material;a.visible&&k.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ot.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,ye.z,s,t)}}else a.visible&&k.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ln(i[e],t,n,r)}function un(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),he===!0&&gt.setGlobalState(R.clippingPlanes,n),r&&X.viewport(G.copy(r)),i.length>0&&pn(i,t,n),a.length>0&&pn(a,t,n),o.length>0&&pn(o,t,n),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function fn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new wn(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dn.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||G;a.setSize(o.z*R.transmissionResolutionScale,o.w*R.transmissionResolutionScale);let s=R.getRenderTarget(),c=R.getActiveCubeFace(),l=R.getActiveMipmapLevel();R.setRenderTarget(a),R.getClearColor(q),(ae=R.getClearAlpha())<1&&R.setClearColor(0xffffff,.5),R.clear(),xe&&vt.render(n);let f=R.toneMapping;R.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),he===!0&&gt.setGlobalState(R.clippingPlanes,r),pn(e,n,r),nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,mn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a))}R.setRenderTarget(s,c,l),R.setClearColor(q,ae),p!==void 0&&(r.viewport=p),R.toneMapping=f}function pn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&mn(o,t,n,s,l,c)}}function mn(e,t,n,r,i,a){B!==null&&i.isNodeMaterial&&B.setObject(e,i),e.onBeforeRender(R,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(R,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=2):R.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(R,t,n,r,i,a)}function hn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function gn(e,t,n){t.isScene!==!0&&(t=be);let r=tt.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=lt.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=lt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=rt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Z),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return vn(e,s),d}else s.uniforms=lt.getUniforms(e),B!==null&&e.isNodeMaterial&&B.build(e,n,s),e.onBeforeCompile(s,R),d=lt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=gt.uniform),vn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=hn(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function _n(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ag.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function vn(e,t){let n=tt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function yn(e){let t=tt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}cn.setAnimationLoop(function(e){an&&an(e)}),typeof self<`u`&&cn.setContext(self),this.setAnimationLoop=function(e){an=e,Et.setAnimationLoop(e),e===null?cn.stop():cn.start()},Et.addEventListener(`sessionstart`,on),Et.addEventListener(`sessionend`,sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){pt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(z===!0)return;B!==null&&B.renderStart(e,t);let n=Et.enabled===!0&&Et.isPresenting===!0,r=L!==null&&(U===null||n)&&L.begin(R,U);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(t),t=Et.getCamera()),e.isScene===!0&&e.onBeforeRender(R,e,t,U),P=ht.get(e,I.length),P.init(t),P.state.textureUnits=nt.getTextureUnits(),I.push(P),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,st,t.reversedDepth),ge=this.localClippingEnabled,he=gt.init(this.clippingPlanes,ge),k=mt.get(e,F.length),k.init(),F.push(k),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let e=R.xr.getDepthSensingMesh();e!==null&&ln(e,t,-1/0,R.sortObjects)}ln(e,t,0,R.sortObjects),k.finish(),B!==null&&B.updateLights(P.state.lightsArray),R.sortObjects===!0&&k.sort(le,ue),(xe=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1)&&vt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&gt.beginShadows();let i=P.state.shadowsArray;if(_t.render(i,e,t),he===!0&&gt.endShadows(),(r&&L.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)fn(n,r,e,i[t]);xe&&vt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];un(k,e,n,n.viewport)}}else r.length>0&&fn(n,r,e,t),xe&&vt.render(e),un(k,e,t)}U!==null&&ne===0&&(nt.updateMultisampleRenderTarget(U),nt.updateRenderTargetMipmap(U)),r&&L.end(R),e.isScene===!0&&e.onAfterRender(R,e,t),Ct.resetDefaultState(),W=-1,re=null,I.pop(),I.length>0?(P=I[I.length-1],nt.setTextureUnits(P.state.textureUnits),he===!0&&gt.setGlobalState(R.clippingPlanes,P.state.camera)):P=null,F.pop(),k=F.length>0?F[F.length-1]:null,B!==null&&B.renderEnd()},this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(e,t,n){let r=tt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),tt.get(e.texture).__webglTexture=t,tt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=tt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){U=e,H=t,ne=n;let r=null,i=!1,a=!1;if(e){let o=tt.get(e);if(o.__useDefaultFramebuffer!==void 0){X.bindFramebuffer(Y.FRAMEBUFFER,o.__webglFramebuffer),G.copy(e.viewport),K.copy(e.scissor),ie=e.scissorTest,X.viewport(G),X.scissor(K),X.setScissorTest(ie),W=-1;return}if(o.__webglFramebuffer===void 0)nt.setupRenderTarget(e);else if(o.__hasExternalTextures)nt.rebindTextures(e,tt.get(e.texture).__webglTexture,tt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&tt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);nt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=tt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&nt.useMultisampledRTT(e)===!1?tt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,G.copy(e.viewport),K.copy(e.scissor),ie=e.scissorTest}else G.copy(de).multiplyScalar(ce).floor(),K.copy(fe).multiplyScalar(ce).floor(),ie=J;if(n!==0&&(r=ee),X.bindFramebuffer(Y.FRAMEBUFFER,r)&&X.drawBuffers(e,r),X.viewport(G),X.scissor(K),X.setScissorTest(ie),i){let r=tt.get(e.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=tt.get(e.textures[r]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=tt.get(e.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,t.__webglTexture,n)}W=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){pt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=tt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){X.bindFramebuffer(Y.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+s);let u=yn(o);if(u.__formatReadable===!1){pt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){pt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&Y.readPixels(t,n,r,i,St.convert(c),St.convert(l),a)}finally{let e=U===null?null:tt.get(U).__webglFramebuffer;X.bindFramebuffer(Y.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=tt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){X.bindFramebuffer(Y.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+s);let d=yn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,f),Y.bufferData(Y.PIXEL_PACK_BUFFER,a.byteLength,Y.STREAM_READ),Y.readPixels(t,n,r,i,St.convert(l),St.convert(u),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let p=U===null?null:tt.get(U).__webglFramebuffer;X.bindFramebuffer(Y.FRAMEBUFFER,p);let m=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(Y,m,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,f),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,a),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(f),Y.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;nt.setTexture2D(e,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,n,0,0,o,s,i,a),X.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=St.convert(t.format),_=St.convert(t.type),v;t.isData3DTexture?(nt.setTexture3D(t,0),v=Y.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(nt.setTexture2DArray(t,0),v=Y.TEXTURE_2D_ARRAY):(nt.setTexture2D(t,0),v=Y.TEXTURE_2D),X.activeTexture(Y.TEXTURE0),X.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,t.flipY),X.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),X.pixelStorei(Y.UNPACK_ALIGNMENT,t.unpackAlignment);let y=X.getParameter(Y.UNPACK_ROW_LENGTH),b=X.getParameter(Y.UNPACK_IMAGE_HEIGHT),x=X.getParameter(Y.UNPACK_SKIP_PIXELS),S=X.getParameter(Y.UNPACK_SKIP_ROWS),C=X.getParameter(Y.UNPACK_SKIP_IMAGES);X.pixelStorei(Y.UNPACK_ROW_LENGTH,h.width),X.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,h.height),X.pixelStorei(Y.UNPACK_SKIP_PIXELS,l),X.pixelStorei(Y.UNPACK_SKIP_ROWS,u),X.pixelStorei(Y.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=tt.get(e),r=tt.get(t),h=tt.get(n.__renderTarget),g=tt.get(r.__renderTarget);X.bindFramebuffer(Y.READ_FRAMEBUFFER,h.__webglFramebuffer),X.bindFramebuffer(Y.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,tt.get(e).__webglTexture,i,d+n),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,tt.get(t).__webglTexture,a,m+n)),Y.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,Y.DEPTH_BUFFER_BIT,Y.NEAREST);X.bindFramebuffer(Y.READ_FRAMEBUFFER,null),X.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||tt.has(e)){let n=tt.get(e),r=tt.get(t);X.bindFramebuffer(Y.READ_FRAMEBUFFER,V),X.bindFramebuffer(Y.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,n.__webglTexture,i),T?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,r.__webglTexture,a),i===0?T?Y.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):Y.copyTexSubImage2D(v,a,f,p,l,u,o,s):Y.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,Y.COLOR_BUFFER_BIT,Y.NEAREST);X.bindFramebuffer(Y.READ_FRAMEBUFFER,null),X.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?Y.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?Y.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):Y.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):Y.texSubImage2D(Y.TEXTURE_2D,a,f,p,o,s,g,_,h);X.pixelStorei(Y.UNPACK_ROW_LENGTH,y),X.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,b),X.pixelStorei(Y.UNPACK_SKIP_PIXELS,x),X.pixelStorei(Y.UNPACK_SKIP_ROWS,S),X.pixelStorei(Y.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&Y.generateMipmap(v),X.unbindTexture()},this.initRenderTarget=function(e){tt.get(e).__webglFramebuffer===void 0&&nt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?nt.setTextureCube(e,0):e.isData3DTexture?nt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?nt.setTexture2DArray(e,0):nt.setTexture2D(e,0),X.unbindTexture()},this.resetState=function(){H=0,ne=0,U=null,X.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return st}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dn._getDrawingBufferColorSpace(e),t.unpackColorSpace=dn._getUnpackColorSpace()}},u1={type:`change`},d1={type:`start`},f1={type:`end`},p1=new go,m1=new co,h1=Math.cos(70*e.DEG2RAD),g1=new Q,_1=2*Math.PI,v1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},y1=1e-6,b1=class extends gf{constructor(e,t=null){super(e,t),this.state=v1.NONE,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:nn.ROTATE,MIDDLE:nn.DOLLY,RIGHT:nn.PAN},this.touches={ONE:En.ROTATE,TWO:En.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new rn,this._lastTargetPosition=new Q,this._quat=new rn().setFromUnitVectors(e.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new hf,this._sphericalDelta=new hf,this._scale=1,this._panOffset=new Q,this._rotateStart=new Z,this._rotateEnd=new Z,this._rotateDelta=new Z,this._panStart=new Z,this._panEnd=new Z,this._panDelta=new Z,this._dollyStart=new Z,this._dollyEnd=new Z,this._dollyDelta=new Z,this._dollyDirection=new Q,this._mouse=new Z,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=S1.bind(this),this._onPointerDown=x1.bind(this),this._onPointerUp=C1.bind(this),this._onContextMenu=r0.bind(this),this._onMouseWheel=E1.bind(this),this._onKeyDown=e0.bind(this),this._onTouchStart=t0.bind(this),this._onTouchMove=n0.bind(this),this._onMouseDown=w1.bind(this),this._onMouseMove=T1.bind(this),this._interceptControlDown=i0.bind(this),this._interceptControlUp=a0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=v1.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(u1),this.update(),this.state=v1.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;g1.copy(t).sub(this.target),g1.applyQuaternion(this._quat),this._spherical.setFromVector3(g1),this.autoRotate&&this.state===v1.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=_1:n>Math.PI&&(n-=_1),r<-Math.PI?r+=_1:r>Math.PI&&(r-=_1),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(g1.setFromSpherical(this._spherical),g1.applyQuaternion(this._quatInverse),t.copy(this.target).add(g1),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=g1.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new Q(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new Q(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=g1.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(p1.origin.copy(this.object.position),p1.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(p1.direction))<h1?this.object.lookAt(this.target):(m1.setFromNormalAndCoplanarPoint(this.object.up,this.target),p1.intersectPlane(m1,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>y1||8*(1-this._lastQuaternion.dot(this.object.quaternion))>y1||this._lastTargetPosition.distanceToSquared(this.target)>y1?(this.dispatchEvent(u1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?_1/60/60*this.autoRotateSpeed:_1/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){g1.setFromMatrixColumn(t,0),g1.multiplyScalar(-e),this._panOffset.add(g1)}_panUp(e,t){this.screenSpacePanning===!0?g1.setFromMatrixColumn(t,1):(g1.setFromMatrixColumn(t,0),g1.crossVectors(this.object.up,g1)),g1.multiplyScalar(e),this._panOffset.add(g1)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;g1.copy(r).sub(this.target);let i=g1.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_1*this._rotateDelta.x/t.clientHeight),this._rotateUp(_1*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(_1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-_1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(_1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-_1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_1*this._rotateDelta.x/t.clientHeight),this._rotateUp(_1*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Z,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function x1(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function S1(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function C1(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(f1),this.state=v1.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function w1(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case nn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=v1.DOLLY;break;case nn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=v1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=v1.ROTATE}break;case nn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=v1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=v1.PAN}break;default:this.state=v1.NONE}this.state!==v1.NONE&&this.dispatchEvent(d1)}function T1(e){switch(this.state){case v1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case v1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case v1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function E1(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===v1.NONE&&(e.preventDefault(),this.dispatchEvent(d1),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(f1))}function e0(e){this.enabled!==!1&&this._handleKeyDown(e)}function t0(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case En.ROTATE:if(this.enableRotate===!1){this.state=v1.NONE;break}this._handleTouchStartRotate(e),this.state=v1.TOUCH_ROTATE;break;case En.PAN:if(this.enablePan===!1){this.state=v1.NONE;break}this._handleTouchStartPan(e),this.state=v1.TOUCH_PAN;break;default:this.state=v1.NONE}break;case 2:switch(this.touches.TWO){case En.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=v1.TOUCH_DOLLY_PAN;break;case En.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=v1.TOUCH_DOLLY_ROTATE;break;default:this.state=v1.NONE}break;default:this.state=v1.NONE}this.state!==v1.NONE&&this.dispatchEvent(d1)}function n0(e){switch(this._trackPointer(e),this.state){case v1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case v1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case v1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case v1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=v1.NONE}}function r0(e){this.enabled!==!1&&e.preventDefault()}function i0(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function a0(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var o0=27,s0=[-4.6,-3.4,-2.5,-1.85,-1.3,-.8,-.4,-.13,0],c0={pustule:{title:`Pustule`,layers:s0,maturity:.88,epi:.13,dermis:1.9,sac:{y:-.72,rx:1.15,ry:.55},dome:{h:.75,r:1.45},orifice:.3,channel:.24,volume:3.2,open:!1,redness:1},blackhead:{title:`Blackheads`,layers:[-3.6,-3,-2.45,-1.95,-1.45,-.95,-.5,-.14,0],maturity:.95,epi:.14,dermis:2.5,sac:{y:-1.25,rx:.62,ry:.75},dome:{h:.06,r:2.2},orifice:0,channel:0,volume:0,open:!0,redness:.14,comedones:!0},closed:{title:`Closed comedone`,layers:s0,maturity:.75,epi:.13,dermis:1.9,sac:{y:-.84,rx:.56,ry:.66},dome:{h:.52,r:.95},orifice:.32,channel:.29,volume:.45,open:!1,redness:.23,comedo:!0,viscosity:3,hollow:.35,paste:{thick:[.93,.74,.49],thin:[.9,.6,.3]}},maggots:{title:`Maggots`,layers:s0,maturity:.9,epi:.13,dermis:1.9,sac:{y:-1.1,rx:.62,ry:.7},dome:{h:.06,r:2.2},orifice:0,channel:0,volume:0,open:!0,redness:.12,comedones:!0,maggots:!0,paste:{thick:[.86,.79,.52],thin:[.62,.55,.2]}}},l0=e=>7*(.55*e+.45*e*e*e);function u0(e,t=181){let{X:n,N:r,NY:i,id:a,pos:o}=e,s=new Int32Array(t*4),c=new Float32Array(t*4);for(let e=0;e<t;e++){let i=-7+14*e/(t-1),a=0;for(;a<r-2&&i>n[a+1];)a++;let o=Math.min(1,Math.max(0,(i-n[a])/(n[a+1]-n[a]))),l=o*o,u=l*o,d=[-.5*u+l-.5*o,1.5*u-2.5*l+1,-1.5*u+2*l+.5*o,.5*u-.5*l];for(let t=0;t<4;t++)s[e*4+t]=Math.min(r-1,Math.max(0,a-1+t)),c[e*4+t]=d[t]}let l=new Float32Array(t*t*3),u=new Float32Array(t*r*3),d=new Float32Array(t*t),f=14/(t-1),p=t-1,m=new Float64Array(3),h=new Float64Array(t);for(let e=0;e<t;e++)for(let t=0;t<4;t++)h[e]+=n[s[e*4+t]]*c[e*4+t];let g=new Int32Array(t*4);for(let e=0;e<t*4;e++)g[e]=a(s[e],i-1,0)*3;let _=new Float64Array(t);for(let e=0;e<t;e++)_[e]=e*f-7;function v(e,n,r){let i=(e+7)/f,a=(n+7)/f;for(let o=0;o<6;o++){i=Math.max(0,Math.min(p,i)),a=Math.max(0,Math.min(p,a));let s=Math.min(p-1,i|0),c=Math.min(p-1,a|0),u=i-s+a-c>1,d=u?-3:3,m=((c+u)*t+s+u)*3,h=m+d,g=m+d*t,_=u?s+1-i:i-s,v=u?c+1-a:a-c,y=l[h]-l[m],b=l[h+2]-l[m+2],x=l[g]-l[m],S=l[g+2]-l[m+2],C=e-l[m]-y*_-x*v,w=n-l[m+2]-b*_-S*v;if(C*C+w*w<1e-12||o===5)return r[0]=i*f-7,r[1]=l[m+1]*(1-_-v)+l[h+1]*_+l[g+1]*v,r[2]=a*f-7,r;let T=y*S-b*x;if(T>1e-5){let e=(u?-1:1)/T;i+=(S*C-x*w)*e,a+=(y*w-b*C)*e}else i+=C/f,a+=w/f}}return{M:t,out:l,puff:d,sample:function(e,n,r){let i=Math.max(0,Math.min(p,(e+7)/f)),a=Math.max(0,Math.min(p,(n+7)/f)),o=Math.min(p-1,i|0),s=Math.min(p-1,a|0),c=i-o+a-s>1,u=c?-3:3,d=((s+c)*t+o+c)*3,m=d+u,h=d+u*t,g=c?o+1-i:i-o,_=c?s+1-a:a-s;for(let e=0;e<3;e++)r[e]=l[d+e]*(1-g-_)+l[m+e]*g+l[h+e]*_;return r},material:v,height(e,t){return v(e,t,m)[1]},update(){let e=r*i*3;for(let i=0;i<t;i++){let a=i*4,s=g[a],l=g[a+1],d=g[a+2],f=g[a+3],p=c[a],m=c[a+1],_=c[a+2],v=c[a+3],y=h[i];for(let a=0,c=i*3,h=0;a<r;a++,c+=t*3,h+=e){let e=h+s,t=h+l,r=h+d,i=h+f,g=n[a];u[c]=o[e]*p+o[t]*m+o[r]*_+o[i]*v-y,u[c+1]=o[e+1]*p+o[t+1]*m+o[r+1]*_+o[i+1]*v,u[c+2]=o[e+2]*p+o[t+2]*m+o[r+2]*_+o[i+2]*v-g*(p+m+_+v)}}for(let e=0,n=0;e<t;e++){let r=e*4,i=s[r]*t*3,a=s[r+1]*t*3,o=s[r+2]*t*3,f=s[r+3]*t*3,p=c[r],m=c[r+1],h=c[r+2],g=c[r+3],v=_[e];for(let r=0,s=0;r<t;r++,n+=3,s+=3)l[n]=_[r]+u[i+s]*p+u[a+s]*m+u[o+s]*h+u[f+s]*g,l[n+1]=u[i+s+1]*p+u[a+s+1]*m+u[o+s+1]*h+u[f+s+1]*g+d[e*t+r],l[n+2]=v+u[i+s+2]*p+u[a+s+2]*m+u[o+s+2]*h+u[f+s+2]*g}}}}var d0={tip:.87,max:1.3,axis:[-.4008,.9162,0],radius:e=>.018+.092*Math.min(1,e/.87)},f0=-d0.axis[0]/d0.axis[1],p0=e=>e.held?e.r*1.08:.8*d0.radius(d0.tip),m0=.3,h0=.55,g0=.06,_0=.016;function v0(e,t){let n=Math.max(0,Math.min(1,Math.min(e.arc[t],e.length-e.arc[t])/Math.max(.12,Math.min(.75,e.length*.45))));return n*(2-n)}function y0(e,t){let n=E0(2*Math.min(e.arc[t],e.length-e.arc[t])/(e.length||1),0,1),r=n*(2-n),i=e.points.length-1,[a,o]=e.points[Math.max(0,t-5)],[s,c]=e.points[t],[l,u]=e.points[Math.min(i,t+5)];if(t>0&&t<i){let n=E0((Math.abs(tv(Math.atan2(u-c,l-s)-Math.atan2(c-o,s-a)))-.3)/.9,0,1);r+=(v0(e,t)-r)*n}return r}var b0=(e,t)=>(.027+.012*e.dig[t])*y0(e,t)*E0(e.length/4.5,.12,1)+(e.gaping?e.half[t]:0),x0=.027,S0=.045,C0=e=>Math.sqrt(Math.max(0,e*e-x0*x0)),w0=.08,T0=1600,E0=(e,t,n)=>Math.max(t,Math.min(n,e)),ev=e=>E0(128+e*420,0,255),tv=e=>Math.atan2(Math.sin(e),Math.cos(e)),nv=Float32Array.from({length:65536},(e,t)=>{let n=Math.sin((t&255)*127.1+(t>>8)*311.7)*43758.5453;return n-Math.floor(n)});function rv(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=n&255,l=n+1&255,u=(r&255)<<8,d=(r+1&255)<<8;return(nv[u|c]*(1-o)+nv[u|l]*o)*(1-s)+(nv[d|c]*(1-o)+nv[d|l]*o)*s}function iv(){let e=[],t=[],n=[],r=0,i=0,a=!1,o=9173,s=0,c=0,l=!1,u=1.2,d=!0,f=()=>{r++,i++,d=!0},p=()=>{r++,i++},m=[],h=[],g=!1,_=0,v=0,y=0,b=()=>(o=o*16807%0x7fffffff)/0x7fffffff;function x(e){!e.r||Math.abs(p0(e)-e.cut)<.012&&e.depth-e.tone<.1||(e.cut=p0(e),e.tone=e.depth,f())}function S(e,t,r,i={}){let a={points:[[e,t]],angle:r,heading:r,length:0,budget:0,live:!0,max:1.05,first:.42,goal:null,...i};a.goal||(a.max*=C,a.first*=C),n.push(a)}let C=1;function w(e,t,n,r,i){for(let a of m){let o=a===e?a.points.length-5:a.points.length;for(let e=1;e<o;e++){let[o,s]=a.points[e-1],[c,l]=a.points[e],u=r-t,d=i-n,p=c-o,m=l-s,g=u*m-d*p;if(Math.abs(g)<1e-9)continue;let _=((o-t)*m-(s-n)*p)/g,v=((o-t)*d-(s-n)*u)/g;if(_<0||_>1||v<0||v>1)continue;let y=t+u*_,b=n+d*_;h.some(e=>Math.hypot(e[0]-y,e[1]-b)<.3)||(h.push([y,b]),f())}}}function T(e,t){let n=0;for(let[r,i]of h)n=Math.max(n,1-Math.hypot(e-r,t-i)/.9);return E0(n*1.6,0,1)}function E(e){e.crossings!==h.length&&(e.crossings=h.length,e.close=[]);for(let t=e.close.length;t<e.points.length;t++)e.close.push(T(...e.points[t]));return e.close}function D(e,t,r){for(let i of n)if(i!==e){for(let e=2;e<i.points.length;e++)if(Math.hypot(i.points[e][0]-t,i.points[e][1]-r)<.05)return!0}return!1}function O(e,t){return(1-Math.min(1,t/(e.length+.04)))**.8*Math.min(1,.5+e.length)*(.022+.095*c+.055*y+(l?.022:0))*(.4+.6*C)}function k(){let r=[];for(let t of e)t.r>0&&!t.held&&(t.lesion||a||v)&&r.push([t.u,t.v,t.r,Math.PI*t.r*t.r]);for(let e of t)r.push([e.u,e.v,e.r,Math.PI*e.r*e.r]);for(let e of n){let t=0;for(let n=1;n<e.points.length;n++){let[i,a]=e.points[n-1],[o,s]=e.points[n],c=Math.hypot(o-i,s-a),l=O(e,t+c/2);r.push([(i+o)/2,(a+s)/2,l,2*l*c]),t+=c}}for(let e of m)for(let t=1;t<e.points.length;t++){if(!e.deep[t])continue;let[n,i]=e.points[t-1],[a,o]=e.points[t],s=Math.hypot(a-n,o-i),c=Math.max(.018,e.half[t]*.8);r.push([(n+a)/2,(i+o)/2,c,2*c*s])}return r}function A(){return n.map(e=>{let t=0;return e.points.map(([n,r],i)=>(i&&(t+=Math.hypot(n-e.points[i-1][0],r-e.points[i-1][1])),[n,r,O(e,t)]))}).filter(e=>e.length>1)}let j=null,M=null,N=14/768,P=null;function F(e,t,n,r){for(let i=t;i<=r;i++)for(let t=(i*768+e)*4,r=(i*768+n)*4;t<=r;t+=4)j[t]=j[t+1]=255,j[t+2]=0,j[t+3]=255}function I(e,t,n,r,i,a,o,s=!1,c=!0){let l=r-e,u=i-t,d=1/(l*l+u*u||1e-9),f=Math.max(n,a),p=f+m0,m=E0(Math.floor((Math.min(e,r)-p+7)/N),0,767),h=E0(Math.ceil((Math.max(e,r)+p+7)/N),0,767),g=E0(Math.floor((Math.min(t,i)-p+7)/N),0,767),_=E0(Math.ceil((Math.max(t,i)+p+7)/N),0,767);M?(M[0]=Math.min(M[0],m),M[1]=Math.min(M[1],g),M[2]=Math.max(M[2],h),M[3]=Math.max(M[3],_)):M=[m,g,h,_];let v=(f+.45)**2,y=255*o;for(let r=g;r<=_;r++){let i=(r+.5)*N-7;for(let o=m,f=r*768+m;o<=h;o++,f++){let r=(o+.5)*N-7,p=((r-e)*l+(i-t)*u)*d;p=p<0?0:p>1?1:p;let m=r-e-l*p,h=i-t-u*p,g=m*m+h*h;if(g>v)continue;let _=Math.sqrt(g)-(n+(a-n)*p),b=f*4,x=ev(_);c&&x<j[b]&&(j[b]=x,j[b+1]=s?0:255);let S=1-_/P[f];if(S>0){let e=y*(S<1?S*S:1);e>j[b+2]&&(j[b+2]=e)}}}}function L(e,t){let n=t=>Math.max(S0,b0(e,t))+.007;for(let r=t;r<e.points.length;r++)I(...e.points[r-1],n(r-1),...e.points[r],n(r),e.gaping?Math.min(.6,.26+3*e.half[r]):.26,!0);e.painted=e.points.length}return{holes:e,pores:t,cracks:n,cuts:m,crosses:h,puncture:function(t,n){let r=e.find(e=>Math.hypot(e.u-t,e.v-n)<.08);if(r)return r;let i={u:t,v:n,r:0,max:0,cut:0,tone:0,depth:0,sunk:0,lesion:!1,held:!1,age:0,bled:0,debt:0};return e.push(i),i},widen:function(e,t){e.r=t,e.max=Math.max(e.max,t),x(e)},seal:function(t,n,r){for(let i=e.length-1;i>=0;i--)Math.hypot(e[i].u-t,e[i].v-n)<r&&e.splice(i,1);f()},tear:function(e,n,r={}){a=!0,C=E0(n/.8,.6,1),u=n,f();let i=e.length?e:[{u:0,v:0}];l=e.length>=5;for(let e of i)t.push({u:e.u,v:e.v,r:.04,goal:(i.length>1?.07:.15)*(.8+.4*b())});if(i.length===1){let{u:e,v:t}=i[0];if(r.type===`fingers`){let n=Math.PI/2+(b()-.5)*.5;S(e,t,n),S(e,t,n+Math.PI+(b()-.5)*.4),S(e,t,n+(b()<.5?1:-1)*(1.3+.4*b()),{max:.5,first:.22})}else{let n=e-(r.x??e),i=t-(r.z??t),a=Math.hypot(n,i)>.12?Math.atan2(i,n)+(b()-.5)*.5:b()*6.28;S(e,t,a),S(e,t,a+2.1+(b()-.5)*.6),S(e,t,a-2.2+(b()-.5)*.6,{first:.34})}return}let o=[i[0]],s=i.slice(1);for(;s.length;){let e=1e9,t,n;for(let r of o)for(let i=0;i<s.length;i++){let a=Math.hypot(r.u-s[i].u,r.v-s[i].v);a<e&&(e=a,t=r,n=i)}let r=s.splice(n,1)[0];o.push(r),e<=1.3&&S(t.u,t.v,Math.atan2(r.v-t.v,r.u-t.u),{goal:r,max:e+.3,first:e})}let c=i.reduce((e,t)=>e+t.u,0)/i.length,d=i.reduce((e,t)=>e+t.v,0)/i.length;for(let e of i)if(S(e.u,e.v,Math.atan2(e.v-d,e.u-c)+(b()-.5)*1.2,{first:.2+.2*b(),max:.9}),l)for(let t=0;t<2;t++)S(e.u,e.v,b()*6.28,{first:.18+.2*b(),max:.4})},rip:function(e,t,r){let i=e=>e.points[e.points.length-1],a=n.find(n=>n.length>.1&&n.length<2.2&&Math.hypot(i(n)[0]-e,i(n)[1]-t)<.4);if(a)a.max=a.first=a.length+.22+.34*b(),a.heading=a.angle+tv(r-a.angle)*.6,a.goal=null,a.live=!0;else if(n.length<22){let n=.28+.42*b();S(e,t,r+(b()-.5)*.9,{first:n,max:n})}if(++v%3==0&&n.length<26){let e=n[Math.floor(b()*n.length)],[t,r]=e.points[Math.floor(e.points.length*(.2+.6*b()))],i=.16+.26*b();S(t,r,e.angle+(b()<.5?1.5:-1.5)+(b()-.5)*.6,{first:i,max:i})}v>=6&&(l=!0),y=Math.min(1,y+.09),f()},incise:function(e,t,n,r=0){let i={points:[[e,t]],arc:[0],half:[0],drawn:[0],loose:[0],over:[0],deep:[!1],dig:[n],owe:[],gave:[],born:[r],depth:n,length:0,held:!0,gaping:!1,painted:0};return m.push(i),p(),i},slice:function(e,t,n,r,i=0){let[a,o]=e.points[e.points.length-1],s=Math.hypot(t-a,n-o);e.depth=Math.max(e.depth,r);let c=Math.min(Math.floor(s/w0),T0-_),l=[];for(let u=1;u<=c;u++){let d=a+(t-a)*u/c,f=o+(n-o)*u/c,[p,m]=e.points[e.points.length-1];w(e,p,m,d,f),e.points.push([d,f]),e.length+=s/c,e.arc.push(e.length),e.half.push(0),e.drawn.push(0),e.loose.push(0),e.over.push(0),e.deep.push(!1),e.dig.push(r),e.born.push(i),l.push(e.points.length-1),_++}for(let t of l){let n=t-1;if(n<1)continue;let r=e.points[n-1],i=e.points[n],a=e.points[t];e.points[n]=[.25*r[0]+.5*i[0]+.25*a[0],.25*r[1]+.5*i[1]+.25*a[1]]}let u=e.points.length-1;return!l.length&&r>e.dig[u]+.02&&(e.dig[u]=r,p()),l.length&&p(),l},deepen:function(e,t){t<=e.depth+.015||(e.depth=t,e.dig.fill(t),p())},restart:function(e,t,n){_-=e.points.length-1,Object.assign(e,{points:[[t,n]],arc:[0],half:[0],drawn:[0],loose:[0],over:[0],deep:[!1],dig:[e.depth],born:[e.born[0]],length:0,painted:0,crossings:-1}),f()},raise:function(e){e.held=!1,f()},lance:function(e,t){e.deep[t]=!0,g=!0,f()},loosen:function(e,t,n,r=!1){let i=E(e)[t],a=i>.05?1:.85;r&&i<=.05||(e.loose[t]=Math.min(a,e.loose[t]+n*(i>.05?1:.22)))},crossed:T,part:function(e,t,n){let r=!1,i=!1;for(let a of m){let o=0,s=E(a),c=.024*E0((a.length-1.2)/2.3,0,1)*Math.min(1,a.depth/.35);for(let r=0;r<a.points.length;r++){let[i,l]=a.points[r],u=a.over[r]=t(i,l),d=s[r],f=y0(a,r)*(u*(.03+.16*a.depth+.04*n)+a.loose[r]*(.045+.045*d)+.008*d+c);a.half[r]+=(f-a.half[r])*Math.min(1,e*7),o=Math.max(o,a.half[r])}let l=o>_0,u=l!==a.gaping;if(l&&!u)for(let e=0;e<a.half.length&&!u;e++)u=Math.abs(a.half[e]-a.drawn[e])>.007;u&&(l&&a.half.every((e,t)=>e>a.drawn[t]-.01)?(a.painted=1,r=!0):i=!0,a.gaping=l,a.drawn=[...a.half])}i?f():r&&p()},points:function(){let r=[];for(let t of e)t.r&&r.push([t.u,t.v]);for(let e of t)r.push([e.u,e.v]);for(let e of n)for(let t=e.points.length-1;t>=0;t-=3)r.push(e.points[t]);return r},damage:function(){return e.reduce((e,t)=>e+(t.r?.15:0),0)+t.length*.2+n.reduce((e,t)=>e+t.length,0)+m.reduce((e,t)=>e+t.length*.2,0)},grow:function(t,r){for(let i of n)if(i.live)for(i.budget=Math.min(i.budget+t*12,.2);i.budget>=g0&&i.live;){let[t,n]=i.points[i.points.length-1],a=Math.hypot(t,n)/u,o=.9+1.25*i.length+.8*a*a+.6*(rv(t*6,n*6)-.5);if(i.length>=i.max||i.length>=i.first&&r<o)break;i.budget-=g0;let s=i.heading+(b()-.5)*2;if(i.goal){let e=Math.hypot(i.goal.u-t,i.goal.v-n);if(e<g0*1.3){i.points.push([i.goal.u,i.goal.v]),i.length+=e,i.live=!1,f();break}s=Math.atan2(i.goal.v-n,i.goal.u-t)+(b()-.5)*1.3}else for(let r of e){let e=r.u-t,a=r.v-n,o=Math.hypot(e,a);o>.1&&o<.6&&Math.abs(tv(Math.atan2(a,e)-i.angle))<1.1&&(i.heading+=tv(Math.atan2(a,e)-i.heading)*.4,s+=tv(Math.atan2(a,e)-s)*.6)}i.angle+=tv(s-i.angle)*.7;let c=i.goal?s:i.angle,l=t+Math.cos(c)*g0,d=n+Math.sin(c)*g0;i.points.push([l,d]),i.length+=g0,f(),i.length>.2&&!i.goal&&D(i,l,d)&&(i.live=!1)}},load:function(e,t){let n=E0(t,0,1);s+=(n-s)*Math.min(1,e*(n>s?14:.7)),(a||v)&&Math.abs(s-c)>.05&&(c=s,f())},step:function(n){for(let t of e)!t.held&&t.r>t.max*h0&&(t.r=Math.max(t.max*h0,t.r-n*t.max*.7)),x(t);for(let e of t)e.r<e.goal&&(e.r=Math.min(e.goal,e.r+n*e.goal*5),f())},openings:k,radius:function(){let e=0;for(let t of k())e+=t[3];return Math.sqrt(e/Math.PI)},exit:function(e){let t=k(),n=0;for(let e of t)n+=e[3];let r=e*n;for(let e of t)if((r-=e[3])<=0)return e;return t[t.length-1]??[0,0,.05,0]},sweep:function(e){let t=null;for(let e of n)(!t||e.length>t.length)&&(t=e);let r=t?.points;if(!r)for(let e of m){let t=e.points.filter((t,n)=>e.deep[n]);t.length>(r?.length??1)&&(r=t)}if(!r||r.length<2)return null;let i=r.length-1,a=e%(2*i),[o,s]=r[a>i?2*i-a:a];return[o,s,.03,0]},arms:A,paint:function(){if(!j){j=new Uint8Array(2359296),P=new Float32Array(589824);for(let e=0,t=0;e<768;e++)for(let n=0;n<768;n++,t++)P[t]=.24+.2*rv(((n+.5)*N-7)*9,((e+.5)*N-7)*9);F(0,0,767,767),d=!0}if(!d){for(let e of m)e.painted<e.points.length&&L(e,Math.max(1,e.painted));return j}d=!1,M&&F(...M),M=null;for(let t of e)t.r&&I(t.u,t.v,t.max,t.u,t.v,t.max,E0(t.depth*1.6,.25,.85),!1,!1);for(let e of t)I(e.u,e.v,e.r*.9,e.u,e.v,e.r*.9,.7);for(let e of A())for(let t=1;t<e.length;t++)I(...e[t-1],...e[t],.85);for(let e of m)L(e,1);return j},get revision(){return r},get shape(){return i},get lanced(){return g},get torn(){return a},get mush(){return l},get ripped(){return v}}}var av=[[1,0],[.93,.035],[.855,.12],[.8,.28],[.73,.52],[.6,.8],[.35,.97],[0,1]],ov=[[1,0],[.93,.04],[.88,.14],[.95,.3],[1.2,.52],[1.25,.74],[.95,.92],[0,1]];function sv(e,t=av){for(let n=1;n<t.length;n++)if(e<=t[n][1]){let[r,i]=t[n-1],[a,o]=t[n];return r+(a-r)*(e-i)/(o-i)}return 0}function cv(e,t){let n=Math.cos(t),r=Math.sin(t),i=1+.34*(rv(n*3.3+e.seed,r*3.3)-.5)+.16*(rv(n*10+e.seed,r*10)-.5);return Math.max(1.04*e.girth,Math.max(e.r0*(.24+.3*e.tear),.8*e.widest)*i)}var lv=e=>.24*e.settle-.09*e.tear*(1-e.settle),uv=(e,t)=>Math.max(0,Math.min(1,(1.7*e.socket-t)/(1.35*e.socket))),dv=(e,t)=>uv(e,t)**2*lv(e),fv=e=>Math.max(e.socket||0,e.free?e.r:e.mouth),pv={reach:1.8,depth:.55},mv=e=>pv.depth*Math.max(0,Math.min(1,(pv.reach-e)/(pv.reach-1)))**2,hv=e=>e>1&&e<pv.reach?-2*pv.depth*(pv.reach-e)/(pv.reach-1)**2:0;function gv(e,t){let n=e-1,r=14/n,i=(t.span||t.r0)+.16,a=[],o=e=>Math.max(0,Math.floor((e-i+7)/r)),s=e=>Math.min(n-1,Math.floor((e+i+7)/r));for(let e=o(t.v);e<=s(t.v);e++)for(let c=o(t.u);c<=s(t.u);c++)Math.hypot((c+.5)*r-7-t.u,(e+.5)*r-7-t.v)<i&&a.push(e*n+c);return a}var _v={R:1.45,r:.2},vv=1.7,yv=(e,t,n)=>[t*Math.cos(e)-n*Math.sin(e),t*Math.sin(e)+n*Math.cos(e)],bv=(e,t,n)=>[t*Math.cos(e)+n*Math.sin(e),n*Math.cos(e)-t*Math.sin(e)],xv=_v.r+.05,Sv=1.4,Cv=xv/Math.sqrt(2.96),wv=1.05,Tv=xv/Math.sqrt(2.1025),Ev=vv*.7,ey=Math.sqrt(vv*vv-Ev*Ev),ty=Ev/ey,ny=1.65,ry=.55,iy=.85,ay=(e,t)=>Math.hypot(Math.max(0,Math.abs(e)-ny),Math.max(0,Math.abs(t)-ny)),oy=e=>e<ry?e*e*iy/(2*ry):(e-ry/2)*iy,sy=e=>e*e,cy=(e,t,n)=>Math.max(t,Math.min(n,e)),ly=(e,t,n,r)=>e+cy(t-e,-n*r,n*r);function uy(e,t,n,r,i){r[0]=t[0],r[1]=t[1],r[2]=t[2],i&&(i[0]=i[1]=i[2]=0);let a=t[0]-e.x,o=t[2]-e.z;if(e.type===`loop`){let s=Math.hypot(a,o);if(s<.4)return r;let c=e.x+a/s*_v.R,l=e.z+o/s*_v.R,u=t[0]-c,d=t[1]-e.y,f=t[2]-l,p=Math.hypot(u,d,f)||1e-6,m=(_v.r+n)/p;r[0]=c+u*m,r[1]=e.y+d*m,r[2]=l+f*m,i&&(i[0]=-o/s,i[2]=a/s)}else if(e.type===`fingers`){let[i,s]=yv(e.yaw||0,a,o),c=(Math.sign(i)||1)*(e.gap*.5+vv*.8),l=i-c,u=t[1]-e.y-vv,d=s*.8,f=Math.hypot(l,u,d)||1e-6,p=(vv+n)/f,[m,h]=bv(e.yaw||0,c+l*p,d*p/.8);r[0]=e.x+m,r[1]=e.y+vv+u*p,r[2]=e.z+h}return r}var dy={cream:{thick:[.86,.83,.66],thin:[.8,.72,.42],clear:.1},yellow:{thick:[.8,.69,.37],thin:[.74,.52,.15],clear:.35},green:{thick:[.63,.67,.25],thin:[.47,.5,.08],clear:.4},olive:{thick:[.56,.52,.33],thin:[.38,.33,.12],clear:.55},amber:{thick:[.79,.52,.16],thin:[.62,.3,.035],clear:.8},rosy:{thick:[.81,.51,.37],thin:[.62,.22,.12],clear:.7}},fy=[[`cream`,`yellow`],[`yellow`,`green`],[`cream`,`olive`],[`yellow`,`amber`],[`cream`,`rosy`],[`green`,`amber`]];function py(e=0,t=null){let[n,r]=t??fy[e?Math.floor(e*.6180339887%1*fy.length):0];return[dy[n],dy[r]]}var my=(e,t,n)=>e+(t-e)*n;function hy([e,t],n,r,i){for(let a=0;a<3;a++)i[a]=my(my(e.thick[a],t.thick[a],n),my(e.thin[a],t.thin[a],n),r);return i}function gy(e,t=0){let n=Math.min(1,Math.max(0,-t)),r=Math.min(1,Math.max(0,t));return e[0]*=1-.34*n,e[1]*=1-.08*n,e[2]*=1-.55*n,e[0]+=(.46-e[0])*.7*r,e[1]+=(.23-e[1])*.7*r,e[2]+=(.06-e[2])*.7*r,e}var _y=([e,t],n,r)=>Math.min(1,.25*r+my(e.clear,t.clear,n)*(.4+.6*r)),vy=py(0,[`yellow`,`yellow`]),yy=[[.85,.71,.31],[.8,.68,.36],[.17,.003,.002]],by=.0085,xy=1600,Sy=Math.cbrt(by),Cy=.09,wy=.398,Ty=.03,Ey=[0,-9810,0],e2=7.5,t2=.055,n2=9.6,r2=1.25,i2=.03,a2=.07,o2=.2,s2=.28,c2=3.2,l2=.075,u2=e=>e*e,d2=(e,t)=>Math.max(-t,Math.min(t,e));function f2(e=py()){let t=0,n=0,r=0,i=0,a=0,o=!0,s,c,l,u,d=[];function f(e){if(e.length!==xy&&e.length!==xy*3)throw Error(`Wrong particle array size`);return d.push(e),e}let p=()=>f(new Uint8Array(xy)),m=()=>f(new Float32Array(xy)),h=()=>f(new Float32Array(xy*3)),g=h(),_=h(),v=h(),y=p(),b=p(),x=p(),S=f(new Float64Array(xy)),C=m(),w=m(),T=m(),E=m(),D=p(),O=m(),k=m(),A=m(),j=m(),M=m(),N=m(),P=[0,0,0],F=m(),I=h(),L=p(),R=p(),z=h(),B=m(),ee=[],V=[],te=[],H=new Set,ne=p(),U=m(),W=m(),re=new Float32Array(xy*2),G=new Float32Array(xy*3),K=new Uint8Array(xy),ie=new Float32Array(xy*3),q=new Float32Array(xy*3),ae=new Float32Array(xy),oe=new Float32Array(xy),se=new Float32Array(xy),ce=[],le=new Float32Array(xy),ue=new Float32Array(xy),de=new Float64Array(2704),fe=new Uint8Array(xy),J=e=>Math.max(1,Math.min(50,Math.floor((e+7)/.3)+2)),pe=(e,t)=>J(e)*52+J(t),me=new Int32Array(xy),he=new Int32Array(xy*80),ge=new Int32Array(xy*80),_e=new Uint16Array(xy*80),ve=new Int32Array(32**3),ye=new Int32Array(xy),be=new Uint16Array(xy*40),xe=new Uint16Array(be.length),Se=new Float32Array(be.length),Y=[0,0,0],Ce=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=Math.hypot(e,t,n)*Sy;r>0&&r<wy&&(Ce+=u2(1-r/wy))}function we(e,r,a,s,c=0,l=0,u=0){if(n>=xy)return-1;let f=n++,p=f*3;for(let e of d)e.length===xy?e[f]=0:e[p]=e[p+1]=e[p+2]=0;return g[p]=e,g[p+1]=r,g[p+2]=a,_[p]=c,_[p+1]=l,_[p+2]=u,S[f]=by,y[f]=s,U[f]=.8+.5*(t++*.6180339887%1),v.set(yy[s],p),O[f]=+(s===2),j[f]=s===0?.35:0,s===0&&(k[f]=Math.sin(f*2.41+a*5.2)*Math.cos(f*.73+r*4.1),Ee(f)),o=!1,i++,f}let Te=(t,n,r=0,i=0)=>gy(hy(e,r,t,n),i),X=(t,n)=>_y(e,t,n);function Ee(t){let n=t*3,r=O[t],i=k[t]*(1-r),a=T[t],o=E[t],s=y[t]===2,c=s?0:M[t],[l,u,d]=hy(s?vy:e,c,j[t],P);N[t]=s?0:_y(e,c,j[t]),P[0]=l+.06*i,P[1]=u+.05*i,P[2]=d+.08*i,s||gy(P,F[t]*(1-r));let f=4*r*(1-r);v[n]=P[0]*Math.exp(-(1.536+.35*f)*r-.75*a-.8*o*r),v[n+1]=P[1]*Math.exp(-(5.48-.4*f)*r-.9*a*r),v[n+2]=P[2]*Math.exp(-(5.04+.2*f)*r)+r*(.004*a+.003*o)}function et(e){x[e]=R[e]=L[e]=0,o=!1}let tt=(e,t,n,r)=>r.height(e-.3,t)>n-.14&&r.height(e+.3,t)>n-.14&&r.height(e,t-.3)>n-.14&&r.height(e,t+.3)>n-.14;function nt(e,t){return e*=3,t*=3,Math.sqrt(u2(g[t]-g[e])+u2(g[t+1]-g[e+1])+u2(g[t+2]-g[e+2]))}function rt(e,t){let n=e*3;t.grid?.material?(t.grid.material(g[n],g[n+2],Y),I[n]=Y[0],I[n+1]=g[n+1]-Y[1],I[n+2]=Y[2]):(I[n]=g[n],I[n+1]=g[n+1]-t.height(g[n],g[n+2]),I[n+2]=g[n+2]),L[e]=1}function it(e,t){let n=e*3;t.grid?.sample?(t.grid.sample(I[n],I[n+2],Y),g[n]=Y[0],g[n+1]=Y[1]+I[n+1],g[n+2]=Y[2]):g[n+1]=t.height(I[n],I[n+2])+I[n+1]}let at=e=>e?.type===`fingers`&&e.yaw||0;function ot(e,t){let r=e*3,[i,a]=yv(at(t),g[r]-t.x,g[r+2]-t.z),o=t.type===`fingers`?Math.sign(i)*.5:0,s=S[e];for(let t=0;t<n;t++)if(R[t]&&B[t]===o){if(nt(e,t)<.13)return;s+=S[t]}s>l2||(B[e]=o,z[r]=i-o*(t.gap||0),z[r+1]=g[r+1]-t.y,z[r+2]=a,L[e]=0,R[e]=1,x[e]=2)}let st=[0,0,0];function ct(e,t,n){let r=t.type===`loop`,i=at(t),[a,o]=yv(i,g[e]-t.x,g[e+2]-t.z),s=Math.sign(a)||1,c=r?0:s*(t.gap*.5+vv*.8),l=t.y+(r?0:vv),u=r?1:.8,d=a-c,f=o*u,p=Math.sqrt(d*d+f*f),m=r?_v.R:0,h=p?d/p:s,_=p?f/(p*u):0,v=(r?_v.r:vv)+Cy+1e-5,y=p<m?-1:1,b=Math.atan2(g[e+1]-l,Math.abs(p-m)),x=r?.23:.095,S=e=>{let r=m+y*v*Math.cos(e),a=l+v*Math.sin(e),[o,s]=bv(i,c+h*r,_*r),u=t.x+o,d=t.z+s;return a<n.height(u,d)+Cy?!1:(st[0]=u,st[1]=a,st[2]=d,!0)};for(let t=b,n=b;t<Math.PI/2+x;n=t,t+=x)if(S(t)){for(let e=0,r=n,i=t;e<5&&i>r;e++){let e=(r+i)/2;S(e)?i=e:r=e}return g[e]=st[0],g[e+1]=st[1],g[e+2]=st[2],!0}return!1}let lt=new Uint8Array(xy),ut=new Float32Array(xy);return{x:g,v:_,col:v,kind:y,held:b,contact:x,volume:S,depth:C,anchor:I,attached:R,age:w,clot:T,dried:E,body:A,hollow:D,threads:V,add:we,addDrop:function(e,t,r,i=1.5,o=0){let s=Math.min(xy-n,Math.ceil(i/by));if(s<=0)return 0;let c=[],l=Math.ceil(Math.cbrt(s)),u=o===2?.7:.42,d=u*Math.cbrt(3*i/(Math.PI*(2+u)*u2(1-u)));for(let e=0;e<=l;e++)for(let t=-l;t<=l;t++)for(let n=-l;n<=l;n++)c.push([t*Sy,Cy+e*Sy,n*Sy,u2(t*Sy)+u2(d+Cy+e*Sy)+u2(n*Sy)]);c.sort((e,t)=>e[3]-t[3]);for(let n=0;n<s;n++){let i=c[n];we(e+i[0],t+i[1],r+i[2],o)}return a+=s*by,s*by},remove:function(e){let t=new Int32Array(n).fill(-1),r=0;for(let i=0;i<n;i++)if(!e(g[i*3],g[i*3+1],g[i*3+2],i)){if(r!==i)for(let e of d)e.length===xy?e[r]=e[i]:e.copyWithin(r*3,i*3,i*3+3);t[i]=r++}if(n===r)return 0;H.clear(),ne.fill(0);for(let e of[ee,V,te]){let n=0;for(let r of e)r.a=t[r.a],r.b=t[r.b],r.a>=0&&r.b>=0&&(e[n++]=r);e.length=n}for(let e of te)H.add(Math.min(e.a,e.b)*xy+Math.max(e.a,e.b)),ne[e.a]++,ne[e.b]++;let a=n-r;return n=r,o=!1,i++,a},bind:function(e){for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n],a=nt(r,i);a<.42&&ee.push({a:r,b:i,length:a})}},grow:function(e,t){w[e]*=S[e]/(S[e]+t),S[e]+=t,o=!1,i++},drain:function(e,t){S[e]-=t,i++},wake:et,track:f,step:function(e,t){if(!n||e<=0)return;let a=t.tool,d=t.gravity||Ey,f=a?.type!==s;s=a?.type;let p=!o||f||d[0]!==c||d[1]!==l||d[2]!==u;c=d[0],l=d[1],u=d[2];let m=!1,h=0;for(let r=0;r<n;r++){if(b[r]===3){W[r]=o2;continue}if(w[r]+=e,y[r]===2&&T[r]===1&&E[r]<1){let e=Math.min(1,Math.max(0,(w[r]*U[r]-30)/60)),t=Math.floor(e*32)!==Math.floor(E[r]*32);E[r]=e,t&&(Ee(r),m=!0)}if(y[r]===2&&T[r]<1){let e=Math.min(1,Math.max(0,(w[r]*U[r]-4)/16)),t=e*e*(3-2*e),n=Math.floor(t*32)!==Math.floor(T[r]*32);T[r]=t,n&&(Ee(r),m=!0)}if(b[r]){W[r]=o2,p=m=!0;continue}let n=r*3,i=g[n],o=g[n+1],s=g[n+2];if(R[r]&&f&&et(r),R[r]){let[t,c]=bv(at(a),z[n]+B[r]*(a.gap||0),z[n+2]);if(g[n]=a.x+t,g[n+1]=a.y+z[n+1],g[n+2]=a.z+c,u2(g[n]-i)+u2(g[n+1]-o)+u2(g[n+2]-s)>u2(e*(y[r]===0?105:58))){g[n]=i,g[n+1]=o,g[n+2]=s,et(r),p=!0;continue}h++}else L[r]?(it(r,t),Math.abs(g[n+1]-o)>.0025&&(p=!0)):p=!0;let c=g[n]!==i||g[n+1]!==o||g[n+2]!==s;m||=c,R[r]&&c&&(p=!0),!p&&!R[r]&&(t.collide?.(g,n,r)||t.body?.(g,n,r))&&(g[n]=i,g[n+1]=o,g[n+2]=s,p=!0)}if(!p&&!V.length)m&&i++;else{o=!0,ie.set(g.subarray(0,n*3));for(let e=0;e<n;e++)b[e]!==3&&(ae[e]=t.height(g[e*3],g[e*3+2])+Cy,D[e]=t.dip&&t.dip()<-.08?1:0);(function(){ve.fill(-1),oe.fill(0,0,n),r=0;for(let e=0;e<n;e++){if(b[e]===1||b[e]===3)continue;let t=3*e,n=Math.floor(g[t]/wy),i=Math.floor(g[t+1]/wy),a=Math.floor(g[t+2]/wy);for(let o=n-1;o<=n+1;o++)for(let n=i-1;n<=i+1;n++){let i=(o&31)<<10|(n&31)<<5;for(let n=a-1;n<=a+1;n++)for(let a=ve[i|n&31];a>=0;a=ye[a]){let n=3*a,i=u2(g[t]-g[n])+u2(g[t+1]-g[n+1])+u2(g[t+2]-g[n+2]);if(i>=wy*wy||r>=be.length)continue;let o=Math.sqrt(i),s=u2(1-o/wy);oe[e]+=s,oe[a]+=s,be[r]=e,xe[r]=a,Se[r++]=o}}let o=(n&31)<<10|(i&31)<<5|a&31;ye[e]=ve[o],ve[o]=e}{let e=0;fe.fill(0,0,n);for(let t of ce)t<n&&b[t]!==1&&b[t]!==3&&!fe[t]&&(ce[e++]=t,fe[t]=1);ce.length=e;for(let e=0;e<n;e++)le[e]=g[e*3+1]-ae[e],se[e]=9,b[e]!==1&&b[e]!==3&&((R[e]||b[e]||le[e]<=.035)&&(se[e]=0),fe[e]||ce.push(e));for(let e=1;e<ce.length;e++){let t=ce[e],n=le[t],r=e-1;for(;r>=0&&le[ce[r]]>n;r--)ce[r+1]=ce[r];ce[r+1]=t}me.fill(-1,0,n);let t=0,i=(e,n,r)=>{he[t]=me[e],ge[t]=r,_e[t]=n,me[e]=t++};for(let e=0;e<r&&t+2<=he.length;e++)Se[e]>=.34||(i(be[e],xe[e],e),i(xe[e],be[e],e));for(let e=0;e<2;e++)for(let e of ce)for(let t=me[e];t>=0;t=he[t]){let n=_e[t],r=Se[ge[t]],i=g[e*3+1]-g[n*3+1],a=D[e]?9:i>-.2*r?r:9,o=R[n]?r:i>.8*r?0:i>.3*r?.45*r:a;se[n]+o<se[e]&&(se[e]=se[n]+o)}de.fill(0);for(let e of ce){if(R[e]||b[e]||se[e]>.24)continue;let t=pe(g[e*3],g[e*3+2]);le[e]>de[t]&&(de[t]=le[e])}for(let e=0;e<n;e++){let t=pe(g[e*3],g[e*3+2]),n=le[e];for(let e=-52;e<=52;e+=52)for(let r=-1;r<=1;r++)de[t+e+r]>n&&(n=de[t+e+r]);ue[e]=n}}})(),function(e){q.fill(0,0,3*n),lt.fill(0,0,n),ut.fill(0,0,n);for(let t=0;t<r;t++){let n=be[t],r=xe[t],i=n*3,a=r*3;if(y[n]===1&&y[r]===1)continue;let o=Se[t],s=1-o/wy;if(o<.22&&y[n]!==1&&y[r]!==1){let e=ae[r]-ae[n];e>.1*o?lt[n]=1:e<-.1*o&&(lt[r]=1)}let c=(oe[n]+oe[r])*(.5/Ce)-1,l=y[n]===2&&y[r]===2?.82*(1-Math.max(T[n],T[r])):0,u=Math.min(1,Math.max(0,-c*2.8))*(1-l),d=y[n]===0&&y[r]===0?r2:1,f=Math.max(0,Sy-o)*.28+Math.max(0,c)*s*.019-u*s*d*Math.min(.009,Math.max(0,o-Sy*.92)*.105),p=Math.min(.07,f)/Math.max(1e-4,o);ut[n]+=Math.abs(p),ut[r]+=Math.abs(p);let m=y[n]===2||y[r]===2,h=Math.max(y[n]===2?A[n]:1,y[r]===2?A[r]:1),v=s*(m?.032+.085*h+.05*(T[n]+T[r]):.17-.12*((j[n]+j[r])/2-.35));if(m&&y[n]!==y[r]&&y[n]!==1&&y[r]!==1){let t=.043*e*s*(1-Math.max(T[n],T[r])),i=(O[r]-O[n])*t*Math.min(S[n],S[r]);O[n]+=i/S[n],O[r]-=i/S[r]}if(y[n]===0&&y[r]===0&&(Math.abs(M[r]-M[n])>.02||Math.abs(F[r]-F[n])>.05)){let t=Math.hypot(_[a]-_[i],_[a+1]-_[i+1],_[a+2]-_[i+2]);if(t>.15){let i=Math.min(.2,.5*e*s*t)*Math.min(S[n],S[r]),a=(M[r]-M[n])*i,o=(F[r]-F[n])*.5*i;M[n]+=a/S[n],M[r]-=a/S[r],F[n]+=o/S[n],F[r]-=o/S[r],Ee(n),Ee(r)}}if(ne[n]<3&&ne[r]<3&&o<.27&&(y[n]===2&&y[r]===2&&T[n]>.45&&T[r]>.45||y[n]===0&&y[r]===0&&j[n]<.25&&j[r]<.25&&!b[n]&&!b[r]&&!R[n]&&!R[r])){let e=Math.min(n,r)*xy+Math.max(n,r);H.has(e)||(H.add(e),ne[n]++,ne[r]++,te.push({a:n,b:r,length:Math.max(.12,o)}))}for(let e=0;e<3;e++){let t=(g[a+e]-g[i+e])*p;q[i+e]-=t,q[a+e]+=t;let o=(_[a+e]-_[i+e])*v;!b[n]&&!R[n]&&(_[i+e]+=o),!b[r]&&!R[r]&&(_[a+e]-=o)}}for(let e=0;e<n;e++){if(ut[e]>.5){let t=.5/ut[e];q[3*e]*=t,q[3*e+1]*=t,q[3*e+2]*=t}O[e]>0&&Ee(e)}}(e),(h||V.length)&&function(e){if(V.length<4)for(let e=0;e<r;e++){let t=be[e],n=xe[e],r=y[t]===2&&y[n]===2&&T[t]>.45&&T[n]>.45;if(!(R[t]===R[n]||Se[e]>.34||!r&&(y[t]!==0||y[n]!==0))){if(R[n]){let e=n;n=t,t=e}if(!(!L[n]||b[n]||S[t]+S[n]<1.5*.0085)&&!V.some(e=>e.b===n||nt(t,e.a)<.7)&&(V.push({a:t,b:n,length:Se[e],radius:.14,age:0}),V.length>=4))break}}for(let t=V.length-1;t>=0;t--){let n=V[t],{a:r,b:i}=n,a=nt(r,i);a>.4&&(n.age+=e*(a>1.2?1.5:.2));let o=(S[r]+S[i])*Math.exp(-1.5*n.age)/Math.max(.2,a);if(n.radius=Math.min(.16,Math.sqrt(o/Math.PI)),!R[r]||R[i]||n.radius<.029||a>(y[r]===2?1.1:2.1)){V.splice(t,1);continue}let s=Math.min((.025*n.radius+Math.max(0,a-n.length)*.03)/Math.max(.4,a),.0035/Math.max(1e-6,a));n.length=a;for(let e=0;e<3;e++)q[i*3+e]+=(g[r*3+e]-g[i*3+e])*s}}(e),function(e){re.fill(0,0,2*n);let t=()=>{G.fill(0,0,3*n);for(let e=0;e<r;e++){let t=be[e],n=xe[e];if(!K[t]||!K[n])continue;let r=1-Se[e]/wy,i=(g[3*n]-g[3*t])*r,a=(g[3*n+2]-g[3*t+2])*r;G[3*t]+=i,G[3*t+1]+=a,G[3*t+2]+=r,G[3*n]-=i,G[3*n+1]-=a,G[3*n+2]+=r}},i=0;for(let e=0;e<n;e++)K[e]=+(y[e]===0&&!b[e]&&!R[e]&&!D[e]&&g[3*e+1]-ae[e]<.5),i+=K[e];if(!(i<8)){t();for(let e=0;e<n;e++)K[e]&&(K[e]=+(Math.hypot(G[3*e],G[3*e+1])>.06*G[3*e+2]));t();for(let t=0;t<n;t++){let n=G[3*t+2];if(!K[t]||n<.7||!(W[t]>0))continue;let r=G[3*t]/n,i=G[3*t+1]/n,a=Math.hypot(r,i);if(a<=i2)continue;let o=Math.min(a2*e,(a-i2)*.08);re[2*t]=r/a*o,re[2*t+1]=i/a*o,W[t]-=o}}}(e),function(e,t,r){let i=Math.sqrt(u2(t[0])+u2(t[1])+u2(t[2]));for(let a=0;a<n;a++){if(b[a]||R[a])continue;let n=a*3,o=se[a]<=.24;if(R[a]){for(let e=0;e<3;e++)g[n+e]+=q[n+e];continue}let s=y[a]===2?(1-T[a])*(1-Math.max(A[a],1-O[a])):0,c=g[n+1]-ae[a],l=.001*i*Math.max(Sy,(y[a]===1?c:ue[a])+Sy),u=r.loose||0,d=y[a]===0?j[a]-.35+.45*Math.min(.6,O[a]):0,f=d<0?1-4*d:1-.75*d,p=y[a]===0?n2:e2-6.8*s,m=y[a]===1?32:p*(1-.28*u)*f,h=y[a]!==1&&r.wet?r.wet(g[n],g[n+2])*(y[a]===2?1:.45):0,v=o?Math.max(0,1-m*(1-.6*h)/Math.max(.001,l)):1,S=1/(1+e*(o?165-90*s:215)),C=e*e*v*(o?t2*(1+6*s*s+2*u+7*v*v+(v>0?1.5:0))*(1+3*Math.max(0,d)):S),w=y[a]===1?1:Math.max(0,1-14*v);for(let r=0;r<3;r++)q[n+r]+=_[n+r]*e*S+t[r]*C;let E=0,k=1,M=0,N=!1;if(c<.12&&y[a]!==1){let e=ae[a]-Cy,t=D[a]?(r.height(g[n]-.05,g[n+2])-r.height(g[n]+.05,g[n+2]))*10:(e-r.height(g[n]+.05,g[n+2]))*20,i=D[a]?(r.height(g[n],g[n+2]-.05)-r.height(g[n],g[n+2]+.05))*10:(e-r.height(g[n],g[n+2]+.05))*20;k=1/Math.sqrt(1+t*t+i*i),E=t*k,M=i*k,N=!0}if(N&&o){let e=(t[0]*E+t[1]*k+t[2]*M)*C,r=Math.sqrt(E*E+M*M),i=D[a]?0:y[a]===2?.36:.55,o=r>i&&(lt[a]||D[a])?(r-i)/r:0,c=Math.min(1,Math.max(0,(ue[a]-.02)/.1))*(D[a]?.25:1),l=1-o*(y[a]===2?.08+(.34+.12*s)*c:.05+.25*c);q[n]-=l*(t[0]*C-e*E),q[n+1]-=l*(t[1]*C-e*k),q[n+2]-=l*(t[2]*C-e*M)}if(y[a]!==1&&c<.12&&c>0){let e=(x[a]&1?.67:.37)+s*.27+.25*h-(y[a]===0?.3:0),t=Math.min(c*k,.015*(1+e)*u2(1-c*k/.12));q[n]-=t*E,q[n+1]-=t*k,q[n+2]-=t*M}if(o){let e=c<.035,t=(e?.009:.0035)*(1-s*.8)*(1-.65*h)*(d<0?1-7*d:1-.9*d)*w,r=q[n]*E+q[n+1]*k+q[n+2]*M,i=Math.sqrt(Math.max(0,u2(q[n])+u2(q[n+1])+u2(q[n+2])-r*r)),a=i>t?1-t/i:0,o=(e&&r>0?.018:.0038*w)*(1-s*.76)*(1-.5*h)*(d<0?1-4*d:1),l=(r>0?Math.max(0,r-o):Math.max(r,-Math.max(0,c)*k))-a*r;q[n]=a*q[n]+E*l,q[n+1]=a*q[n+1]+k*l,q[n+2]=a*q[n+2]+M*l}if(o&&y[a]!==1&&c<.4&&!D[a]){if(!N){let e=ae[a]-Cy,t=(e-r.height(g[n]+.05,g[n+2]))*20,i=(e-r.height(g[n],g[n+2]+.05))*20;k=1/Math.sqrt(1+t*t+i*i),E=t*k,M=i*k}let t=Math.sqrt(E*E+M*M);if(t>s2){let r=y[a]===0?Math.max(.35,1+2.5*d):1-T[a],i=(t-s2)*c2*r*e/t;q[n]+=E*i,q[n+2]+=M*i,q[n+1]-=(E*E+M*M)/Math.max(.3,k)*i}}for(let e=0;e<3;e++)g[n+e]+=d2(q[n+e],o?.07+.05*s:.17);g[n]+=re[2*a],g[n+2]+=re[2*a+1]}for(let t=te.length-1;t>=0;t--){let n=te[t],r=n.a*3,i=n.b*3,a=nt(n.a,n.b);if(a>Math.max(.5,n.length*2.6)||b[n.a]||b[n.b]||R[n.a]||R[n.b]){te.splice(t,1),H.delete(Math.min(n.a,n.b)*xy+Math.max(n.a,n.b)),ne[n.a]--,ne[n.b]--;continue}let o=.14*(a-n.length)/Math.max(a,1e-6);for(let e=0;e<3;e++){let t=d2((g[i+e]-g[r+e])*o,.02);g[r+e]+=t,g[i+e]-=t}n.length+=(a-n.length)*Math.min(1,e*.6)}for(let e=0;e<2;e++)for(let e of ee){if(b[e.a]||b[e.b])continue;let t=e.a*3,n=e.b*3,r=nt(e.a,e.b),i=.43*(r-e.length)/Math.max(r,1e-6);for(let e=0;e<3;e++){let r=(g[n+e]-g[t+e])*i;g[t+e]+=r,g[n+e]-=r}}}(e,d,t);for(let r=0;r<n;r++){if(b[r]===3)continue;if(b[r]){o=!1;continue}let n=r*3;g[n]=d2(g[n],7),g[n+2]=d2(g[n+2],7);let i=t.collide?.(g,n,r);R[r]||t.body?.(g,n,r,ie);let c=t.height(g[n],g[n+2])+Cy,l=Math.max(ie[n+1],g[n+1],ae[r])+Ty;if(!R[r]&&c>l&&(t.gaping?.(ie[n],ie[n+2])||!tt(ie[n],ie[n+2],c,t))){let e=0,r=1,i=g[n]-ie[n],a=g[n+2]-ie[n+2];for(let o=0;o<4;o++){let o=(e+r)/2;t.height(ie[n]+i*o,ie[n+2]+a*o)+Cy>l?r=o:e=o}g[n]=ie[n]+i*e,g[n+2]=ie[n+2]+a*e,c=t.height(g[n],g[n+2])+Cy}if(y[r]===2&&!R[r]&&t.dip&&t.grid?.height){let e=t.grid.height(g[n],g[n+2])+Cy;e-c>.1&&!t.gaping?.(g[n],g[n+2])&&tt(g[n],g[n+2],e,t)&&(c=Math.min(e-.08,Math.max(c,ie[n+1]+.012)))}let u=s===`loop`||s===`fingers`;g[n+1]<c&&(!i&&!R[r]&&(g[n+1]=c,i=t.collide?.(g,n,r)),u&&(i||R[r])&&(ct(n,a,t)||(et(r),i=!1),c=t.height(g[n],g[n+2])+Cy),g[n+1]<c&&(g[n+1]=c));let d=g[n+1]<c+.035;if(x[r]=+!!d|(i||R[r]?2:0),i&&!R[r]&&y[r]!==1&&u&&ot(r,a),R[r]&&u){let[e,t]=yv(at(a),g[n]-a.x,g[n+2]-a.z);z[n]=e-B[r]*(a.gap||0),z[n+1]=g[n+1]-a.y,z[n+2]=t}let f=g[n]-ie[n],p=g[n+1]-ie[n+1],m=g[n+2]-ie[n+2],h=Math.sqrt(f*f+p*p+m*m);(i||R[r])&&(W[r]=o2);let v=!R[r]&&(d||se[r]<=.24);v&&(!L[r]||h>1e-6)&&rt(r,t),v||(L[r]=0);let S=R[r]||h<15e-6?0:Math.min(1/e,26/h)*(i?.1:d?.36:.86);_[n]=f*S,_[n+1]=p*S,_[n+2]=m*S,(h>15e-6||!R[r]&&!v)&&(o=!1)}i++}},pigment:O,pace:U,runny:j,tone:M,grime:F,clarity:N,shades:e,tint:Ee,pusColor:Te,pusClarity:X,aloft:e=>se[e]>.24,get count(){return n},get free(){let e=0;for(let t=0;t<n;t++)b[t]!==3&&e++;return e},get addedVolume(){return a},get carrying(){for(let e=0;e<n;e++)if(R[e])return!0;return!1},stir(){o=!1},get resting(){return o},get revision(){return i},clear(){n=a=t=0,ee.length=V.length=te.length=0,H.clear(),o=!0,i++},stats(){return{n,springs:ee.length,bridges:V.length,pairs:r,resting:o}}}}var p2=(e,t=1)=>Math.max(0,Math.min(t,e)),m2=(e,t,n)=>{let r=p2((n-e)/(t-e));return r*r*(3-2*r)};function h2(e,t,n,r,i=1){let a=2*(1.2+.9*(1-r))*n/t;if(e<=a)return 0;let o=a/e,s=(.125+.16*(1-r))*i;return Math.PI*t**4*e/(8*s*n)*(1-4*o/3+o**4/3)}function g2(e,t,n,r,i,a,o){let s=n.volume>0?i.left/n.volume:1,c=n.volume===0,l=c?r.stress:function(e,t,n,r,i){let a=.76*t.stress,o=p2(t.strain,.6)+.068*i*i,s=n.open?0:.11*e.maturity,c=0,l=a+360;for(let e=0;e<14;e++){let e=(c+l)*.5;.77*Math.tanh((e-a)/145)+s*Math.tanh(Math.max(0,e-r)/57)>o?l=e:c=e}return .5*(c+l)}(n,r,i,a.cover,s);i.P+=(l-i.P)*(1-Math.exp(-e*32));let u=Math.max(0,i.P-a.cover);if(i.pain+=(p2((c?.022:.006)*(i.P+.3*a.cover)+.7*i.edema)-i.pain)*(1-Math.exp(-e*4)),!c&&!i.open&&!i.internal){let t=n.maturity,a=u/(n.comedo?70:115-63*t)+.6*p2(r.stretch);i.stretch+=(p2(a)-i.stretch)*(1-Math.exp(-e*9)),r.inflation=i.stretch**2;let o=i.P/(45+75*t),s=Math.max(a,o);i.damage=p2(i.damage+e*(s>.63?Math.min(9,3*s**6):-.16)),i.damage>=1&&(t<.48||o>a&&!n.comedo?i.internal=!0:n.comedo?i.open=i.burst=!0:(i.open=i.torn=!0,i.orifice=n.orifice*1.2))}else r.inflation=0,i.stretch*=Math.exp(-e*6);if(i.internal){let t=Math.min(i.left,e*(i.left*.1+i.P*.012));i.left-=t,i.leaked+=t,i.spread=Math.min(1,i.spread+e*(.07+.0035*i.P)*(1-.55*i.spread)),r.inflammation=1}if(i.edema=r.edema,c||!i.open)return;let d=Math.min(i.orifice,n.channel*(i.torn||i.lanced?1.1:1)),f=Math.max(.22,-n.sac.y-.62*n.sac.ry);if(i.internal){let t=i.left+i.leaked,n=Math.min(.6,h2(u,d,f,.2)*.4+(u>4?.003*u/20:.001)),r=Math.min(t,n*e),a=Math.min(i.left,r);i.left-=a,i.leaked-=r-a,i.emitted+=r,i.debt+=r;let s=Math.min(r*.7,Math.max(0,.6-i.blood));i.blood+=s,i.bloodDebt+=s,o((r+s)/e);return}let p=i.torn||n.comedo?0:(i.lanced?.03:.0045)*Math.min(1,s*1.5),m=Math.min(2.6,Math.max(p,h2(u,d,f,n.maturity,n.viscosity))),h=a.down&&(a.type===`loop`||a.type===`fingers`),g=p2(.85-.35*i.orifice,.83)+.001,_=Math.max(0,s-Math.max(.78,g))*1.4,v=Math.min(i.left,(i.lanced&&!i.torn&&!h?Math.max(_,Math.min(m,.02)):m)*e);i.left-=v,i.emitted+=v,i.debt+=v,i.bed=m2(.57,.93,1-i.left/n.volume),i.bed>.02&&i.tb===null&&(i.tb=t);let y=a.cover>10;y&&i.tb!==null&&(i.tb-=e*2.5);let b=i.tb===null||y?0:(n.comedo?.04:.12)*i.bed*Math.exp(-(t-i.tb)/7)*Math.max(0,1-i.blood/.55);i.bleed=b<.0015?0:b;let x=i.bleed*e;i.blood+=x,i.bloodDebt+=x,o((v+x)/e)}var _2=.2,v2=24,y2=11,b2=.3,x2=(e,t,n)=>Math.max(t,Math.min(n,e)),S2=(e,t,n)=>{let r=x2((n-e)/(t-e),0,1);return r*r*(3-2*r)};function C2(e){let t=e-1,n=t*3+1,r=14/(n-1),i=new Float32Array(n*n),a=new Float32Array(n*n),o=new Float32Array(n*n),s=new Float32Array(n*n).fill(10),c=new Uint8Array(n*n),l=new Uint8Array(t*t),u=[],d=0,f=Math.ceil(n/v2),p=new Float64Array(f*f),m=new Float64Array(f*f),h=new Uint8Array(f*f),g=new Float64Array(y2*4096),_=0;function v(...e){if(_+y2>g.length){let e=new Float64Array(g.length*2);e.set(g),g=e}for(let t=0;t<y2;t++)g[_+t]=e[t];_+=y2}let y=[0,0,0,0];function b(e){let t=g[e],i=g[e+1],a=g[e+5],o=g[e+6],s=Math.max(g[e+2],g[e+7]),c=Math.max(s*1.5+_2,s+b2);return y[0]=Math.max(0,Math.ceil((Math.min(t,a)-c+7)/r)),y[1]=Math.max(0,Math.ceil((Math.min(i,o)-c+7)/r)),y[2]=Math.min(n-1,Math.floor((Math.max(t,a)+c+7)/r)),y[3]=Math.min(n-1,Math.floor((Math.max(i,o)+c+7)/r)),c}function x(e,t,l,u,d,f){let p=g[e],m=g[e+1],h=g[e+2],_=g[e+3],v=g[e+4],y=g[e+5],b=g[e+6],x=g[e+7],S=g[e+8],C=g[e+9],w=g[e+10],T=y-p,E=b-m,D=T*T+E*E||1e-9;if(w===4)return;let O=w<=0,k=-w,A=w>=2,j=_>.008||S>.008;for(let e=u;e<=f;e++){let u=e*r-7;for(let f=l;f<=d;f++){let l=f*r-7,d=x2(((l-p)*T+(u-m)*E)/D,0,1),g=l-p-T*d,y=u-m-E*d,b=Math.sqrt(g*g+y*y);if(b>t)continue;let M=h+(x-h)*d;A?b*=.75+.5*rv(l*17+3,u*17):w===1&&(M*=.65+.9*rv(l*14+2,u*14+7));let N=e*n+f;if(j&&b<M+b2&&b-M<s[N]&&(s[N]=b-M),b<M){let e=b/M,t=_+(S-_)*d,n=(1-e*e)*Math.sqrt(1-e*e),r=t*(w===3?1-e**6:O?n+(Math.sqrt(1-e**4)-n)*k:Math.sqrt(1-e*e));if(r<=.002)continue;r>i[N]&&(i[N]=r,c[N]=+!!O),w!==3&&r>a[N]&&(a[N]=r)}else if(!O&&b<M+_2){let e=(b-M-.04)/.055,t=(v+(C-v)*d)*Math.exp(-e*e)*S2(M,M+.03,b);t>.01&&t>o[N]&&(o[N]=t)}}}}function S(e){for(let t=0;t<2;t++){let t=[e[0]];for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n];for(let e of[.25,.75])t.push([r[0]+(i[0]-r[0])*e,r[1]+(i[1]-r[1])*e,r[2]+(i[2]-r[2])*e])}t.push(e[e.length-1]),e=t}return e}function C(e,t,n){let r=v0(e,t),i=e.dig[t],a=e.gaping?e.half[t]:0,o=Math.min(1,a/.07);return n[0]=Math.hypot(b0(e,t),x0),n[1]=i*(.1+.9*r)*(.7+.3*o),n[2]=o,n}let w=[0,0,0],T=[0,0,0],E=[1e3,1e3,500,100,10,1e3,1e3,500,100,10,20];function D(e,t,i){let a=x2((t+7)/r,0,n-1.001),o=x2((i+7)/r,0,n-1.001),s=a|0,c=o|0,l=a-s,u=o-c,d=c*n+s;return(e[d]*(1-l)+e[d+1]*l)*(1-u)+(e[d+n]*(1-l)+e[d+n+1]*l)*u}return{N:n,depth:i,rim:o,edge:s,clean:c,cells:u,build:function(e){let{wounds:D,spec:O,les:k}=e;_=0;for(let e of D.arms()){let t=S(e);for(let e=1;e<t.length;e++){let n=t[e-1],r=t[e];v(n[0],n[1],.022+n[2],Math.min(.46,.03+2.3*n[2]),Math.min(1,n[2]/.03),r[0],r[1],.022+r[2],Math.min(.46,.03+2.3*r[2]),Math.min(1,r[2]/.03),1)}}for(let e of D.cuts){C(e,0,w);for(let t=+(e.points.length>1);t<e.points.length;t++){C(e,t,T);let[n,r]=e.points[Math.max(0,t-1)],[i,a]=e.points[t];(w[1]>.008||T[1]>.008)&&v(n,r,w[0],w[1],0,i,a,T[0],T[1],0,-Math.round((w[2]+T[2])*10)/20),w[0]=T[0],w[1]=T[1],w[2]=T[2]}}let A=(e,t,n,r,i,a)=>v(e,t,n,r,i,e,t,n,r,i,a);for(let e of D.holes)e.cut&&v(e.u,e.v,e.cut,e.tone,0,e.u+f0*e.tone,e.v,e.cut,e.tone,0,4);for(let e of D.pores)A(e.u,e.v,e.r*1.2,.24,.6,2);O.open&&k.orifice>0&&A(0,0,k.orifice*1.1,.6,.6,3),function(){m.fill(0);for(let e=0;e<_;e+=y2){let t=17;for(let n=0;n<y2;n++)t=Math.imul(t,31)+Math.round(g[e+n]*E[n])|0;b(e);for(let e=y[1]/v2|0;e<=(y[3]/v2|0);e++)for(let n=y[0]/v2|0;n<=(y[2]/v2|0);n++)m[e*f+n]+=t>>>0}let e=!1;for(let t=0;t<m.length;t++){if(h[t]=m[t]===p[t]?0:1,!h[t])continue;e=!0,p[t]=m[t];let r=t%f*v2,l=Math.min(n,r+v2);for(let e=(t/f|0)*v2,u=Math.min(n,e+v2);e<u;e++)i.fill(0,e*n+r,e*n+l),a.fill(0,e*n+r,e*n+l),o.fill(0,e*n+r,e*n+l),s.fill(10,e*n+r,e*n+l),c.fill(0,e*n+r,e*n+l)}if(!e)return;for(let e=0;e<_;e+=y2){let t=b(e),n=y[0],r=y[1],i=y[2],a=y[3];for(let o=r/v2|0;o<=(a/v2|0);o++)for(let s=n/v2|0;s<=(i/v2|0);s++)h[o*f+s]&&x(e,t,Math.max(n,s*v2),Math.max(r,o*v2),Math.min(i,s*v2+v2-1),Math.min(a,o*v2+v2-1))}let v=1.5*r;for(let e=0;e<h.length;e++){if(!h[e])continue;let r=Math.max(0,Math.floor(e%f*v2/3)-1),a=Math.min(t-1,Math.ceil((e%f+1)*v2/3)),c=Math.max(0,Math.floor((e/f|0)*v2/3)-1),u=Math.min(t-1,Math.ceil(((e/f|0)+1)*v2/3));for(let e=c;e<=u;e++)for(let c=r;c<=a;c++){let r=0;for(let t=e*3;!r&&t<=e*3+3;t++)for(let e=t*n+c*3,a=e+3;e<=a;e++)if(i[e]>0||o[e]>0||s[e]<v){r=1;break}l[e*t+c]=r}}u.length=0;for(let e=0;e<l.length;e++)l[e]&&u.push(e);d++}()},floor:function(e,t){if(!u.length)return 0;let i=x2((e+7)/r,0,n-1.001),o=(x2((t+7)/r,0,n-1.001)+.5|0)*n+(i+.5|0);return a[o]?Math.min(0,-D(a,e,t)):0},depthAt:(e,t)=>u.length?D(i,e,t):0,rimAt:(e,t)=>u.length?D(o,e,t):0,edgeAt:(e,t)=>u.length?D(s,e,t):10,get segments(){return{list:g,count:_,SEG:y2}},get version(){return d}}}var w2=e=>Math.min(1,Math.max(0,e)),T2=(e,t,n)=>e+(t-e)*n;function E2(e=47217){return()=>(e=e*16807%0x7fffffff)/0x7fffffff}function e4(e,t){let n=(e-Math.round(e))*t;return Math.max(0,1-n*n)**2}function t4(e){let t=function(e,t){let n=Float32Array.from({length:e*e},()=>t()-.5);return(t,r)=>{let i=Math.floor(t),a=Math.floor(r),o=t-i,s=r-a;o*=o*(3-2*o),s*=s*(3-2*s);let c=(a&511)*e,l=(a+1&511)*e,u=i+1&511;return T2(T2(n[c+(i&511)],n[c+u],o),T2(n[l+(i&511)],n[l+u],o),s)}}(512,e),n=Float32Array.from({length:8192},()=>.1+.8*e()),r={hue:0,blush:0,patches:0,fine:0,furrow:0,net:0,d1:0};return{noise:t,at:function(e,i){let a=t(e*.59,i*.59),o=t(e*2.1,i*2.1),s=t(e*4.3+9,i*4.3),c=t(e*14,i*14),l=e*2.75+i*1.52+.87*t(e*1.7,i*1.7)+.42*s+.07*c,u=e*2.12-i*2.92+.62*t(i*1.8+4,e*1.8)-.33*s+.055*c,d=e4(l,6+2*o)*(.63+.82*s+.35*a)+e4(u,7-2*a)*(.47+.7*o-.48*s)+e4(2.3*u+c,6)*.12+e4(1.9*l-c*.5,8)*.18,f=e*3.1+.9*t(e*2.3+17,i*2.3),p=i*3.1+.9*t(e*2.3,i*2.3+31),m=Math.floor(f),h=Math.floor(p),g=9,_=9;for(let e=h-1;e<=h+1;e++)for(let t=m-1;t<=m+1;t++){let r=((e&63)*64+(t&63))*2,i=t+n[r]-f,a=e+n[r+1]-p,o=i*i+a*a;o<g?(_=g,g=o):o<_&&(_=o)}return r.hue=a,r.blush=o,r.patches=s,r.fine=c,r.furrow=d,r.net=w2(1-(Math.sqrt(_)-Math.sqrt(g))*7.5),r.d1=g,r}}}var n4=384,r4=14/n4,i4=r4*r4,a4=1/30,o4=.011,s4=.0012,c4=null,l4=900,u4=.68,d4=.5,f4=[1,2,4],p4=(e,t,n)=>Math.max(t,Math.min(n,e)),m4=(e,t,n)=>{let r=p4((n-e)/(t-e),0,1);return r*r*(3-2*r)};function h4(e,t){let n=1+.14*(rv(t*9+e.seed,e.seed*3)-.5);return e.pale?(.95-.34*t)*(1-.3*m4(.6,1,t))*(1+.3*(rv(t*6+e.seed,e.seed)-.5)):e.old?.94*(1-.18*t-.18*m4(.78,1,t))*n:(.94-.14*t)*(1-.36*m4(.55,1,t))*n}function g4(e,t,n,r,i=0,a=null){let o=i%0x7ffffffe+7919,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<4;e++)s();let c=0,l=(e,t,n)=>({id:c++,pore:e,from:t,n,seated:!1,gone:!1,stamp:0,stroke:0,age:0,slit:null,tornHead:!1,tornTail:!1,holes:0,shown:new Float32Array(9),x:new Float32Array(42),prev:new Float32Array(42),flat:new Float32Array(14),radius:new Float32Array(14),bend:[new Float32Array(14),new Float32Array(14)]}),u=[`slow`,`pop`,`slow`,`stubborn`,`pop`,`slow`,`pop`,`stubborn`,`slow`,`pop`,`slow`,`stubborn`,`pop`,`slow`],d=[`level`,`round`,`flat`,`level`,`flat`,`round`,`round`,`flat`,`level`,`round`,`flat`,`level`,`round`,`flat`],f=[],p=[];function m(e,t,n,r){let i=u[f.length%u.length],a=d[f.length%d.length],o=i===`stubborn`?s()<.7:s()<.22,c=(o?.28+.32*s():.62+.75*s())*(.55+2.6*n),m={u:e,v:t,r0:n,r:n,kind:i,old:o,length:c,face:a,strength:o?1:i===`slow`?.3:.6,hold:i===`pop`?.17+.08*s():i===`slow`?.27+.12*s():.58+.08*s(),lift:((a===`round`?-.3:a===`flat`?-.65:-.34)-.06*s())*n,lean:s()*6.2832,curl:.5+1.3*s(),seed:s()*50,out:0,speed:0,broke:!1,loose:!1,free:!1,depth:.4,stamp:0,mouth:n,hollow:p4(.2+2.4*n,.36,.7),lip:1,wear:0,pricks:0,step:c/13,hidden:!1,gape:1,pale:!1,socket:0,goal:0,torn:!1,span:0,tear:0,girth:0,widest:0,settle:0,nick:!1,nicked:!1,push:new Float32Array(42),body:null,get x(){return this.body.x},get flat(){return this.body.flat},get radius(){return this.body.radius},get gone(){return this.free&&this.body.gone}};r&&(Object.assign(m,r),m.step=m.length/13);let h=l(m,0,14);h.seated=!0;for(let e=0;e<14;e++)h.radius[e]=m.r*h4(m,e/13);m.body=h,f.push(m),p.push(h)}a?m(0,0,a.r,{kind:`slow`,old:!1,face:`round`,strength:.45,hold:.3,lift:-.62*a.r,length:a.length,hollow:.55,pale:!0,hidden:!0,gape:.35,span:2.4*a.r}):m(.02,0,.19+.03*s());for(let e=0;!a&&f.length<14&&e<900;e++){let e=s()*6.2832,t=.55+2.3*Math.sqrt(s()),n=t*Math.cos(e),r=t*Math.sin(e),i=.065+.15*s()**1.7;f.some(e=>Math.hypot(e.u-n,e.v-r)<e.r0+i+.34)||m(n,r,i)}let h=[0,0,0],g=[0,0,0],_=[0,0,0],v=[0,0,0],y={p:[0,0,0],n:[0,1,0]};function b(t,n){let r=Math.max(.08,t.r);e.sample(t.u,t.v,n.p),e.sample(t.u+r,t.v,g),e.sample(t.u-r,t.v,_);let i=g[0]-_[0],a=g[1]-_[1],o=g[2]-_[2];e.sample(t.u,t.v+r,g),e.sample(t.u,t.v-r,_);let s=g[0]-_[0],c=g[1]-_[1],l=g[2]-_[2],u=c*o-l*a,d=l*i-s*o,f=s*a-c*i,p=1/(Math.hypot(u,d,f)||1);return n.n[0]=u*p,n.n[1]=d*p,n.n[2]=f*p,n}function x(e,t,r){if(!n.down)return 0;let i=t-n.x,a=r-n.z;if(n.type===`loop`){let t=Math.hypot(i,a),r=p4(n.reaction/1.1,0,1),o=r*(1-m4(_v.R-.55,_v.R-.2,t))*(1-.1*(t/_v.R)**2),s=e.broke||e.loose?.85*r*(1-m4(.3,.6,Math.abs(t-_v.R))):0;return Math.max(o,s)}if(n.type===`fingers`){let[e,i]=yv(n.yaw||0,t-n.x,r-n.z),a=1-m4(n.gap/2+.25,n.gap/2+.75,Math.abs(e));return .76*p4(n.reaction/3.4,0,1)*a*(1-m4(.9,1.8,Math.abs(i)))*m4(4.6,2.8,n.gap)}return 0}let S=(e,t)=>t*e.step-e.out-e.lift;function C(e){let t=e.body,n=b(e,y),r=n.p,i=n.n,a=p4((e.out+e.lift)/e.step-t.from,0,t.n-1),o=a|0,s=a-o;e.mouth=Math.min(e.r,.96*(t.radius[o]*(1-s)+t.radius[Math.min(t.n-1,o+1)]*s))*e.gape;let c=Math.cos(e.lean),l=Math.sin(e.lean),u=0,d=0,f=0;for(let n=13;n>=t.from;n--){let a=S(e,n),o=3*(n-t.from),s=3*n,p,m;if(a>=0)p=-a,m=.16*a,e.push[s]=e.push[s+1]=e.push[s+2]=0;else{let t=-a-u,n=u+t/2,r=Math.min(1.7,e.curl*n*(.3+1.6*n),n/(1.8*e.r0));u=-a,d+=Math.cos(r)*t,f+=Math.sin(r)*t,p=d,m=f}t.x[o]=r[0]+i[0]*p+c*m+e.push[s],t.x[o+1]=r[1]+i[1]*p+e.push[s+1],t.x[o+2]=r[2]+i[2]*p+l*m+e.push[s+2]}}let w=e=>Math.max(3,Math.min(5,Math.round(1.6*e.r0/e.step)));function T(e,t,n=1.2){if(t<1||t>=e.n||p.length>=48)return null;let r=e.pore;e.seated&&C(r);let i=l(r,e.from,t),a=e.n-t;i.tornHead=e.tornHead,i.tornTail=!0,i.holes=e.holes,i.stroke=e.stroke,i.slit=e.slit&&{...e.slit},e.slit&&=e.slit.deep>t*r.step?{...e.slit,deep:e.slit.deep-t*r.step}:null;for(let n=0;n<t;n++){let t=3*n;for(let n=0;n<3;n++)i.x[t+n]=e.x[t+n];i.flat[n]=e.flat[n],i.radius[n]=e.radius[n];for(let t=0;t<2;t++)i.bend[t][n]=e.seated?r.step*f4[t+1]:e.bend[t][n]}for(let n=0;n<a;n++){let r=3*n,i=r+3*t;for(let t=0;t<3;t++)e.x[r+t]=e.x[i+t],e.prev[r+t]=e.prev[i+t];e.flat[n]=e.flat[n+t],e.radius[n]=e.radius[n+t];for(let r=0;r<2;r++)e.bend[r][n]=e.bend[r][n+t]}e.from+=t,e.n=a,e.tornHead=!0,e.holes=0,e.stamp++;let o=s()*6.2832;for(let e=0;e<t;e++)i.x[3*e+1]+=.02;i.prev.set(i.x);for(let e=0;e<t;e++)i.prev[3*e]-=Math.cos(o)*n/120,i.prev[3*e+1]-=n/90,i.prev[3*e+2]-=Math.sin(o)*n/120;return p.push(i),r.stamp++,i}function E(e){let t=0;for(;t<e.body.n&&S(e,e.body.from+t)<0;)t++;return t}function D(e,t){let n=e.body,r=Math.min(n.n-1,Math.max(E(e),w(e)));return e.wear=0,T(n,r,t)}function O(e){let t=!1,n=[0,e.n>>1,e.n-1];for(let r=0;r<3;r++)for(let i=0;i<3;i++)Math.abs(e.x[3*n[r]+i]-e.shown[3*r+i])>.002&&(t=!0);if(t)for(let t=0;t<3;t++)for(let r=0;r<3;r++)e.shown[3*t+r]=e.x[3*n[t]+r];return t}function k(r,i,a,o,s){let c=r.body;if(r.hidden){C(r),O(c)&&c.stamp++;return}r.gape<1&&!r.nicked&&(r.gape=Math.min(1,r.gape+i*3),r.stamp++),e.sample(r.u,r.v,h);let l=x(r,h[0],h[2]);r.socket&&r.tear<1&&l>.15&&A(r,Math.min(1,r.tear+i*(l-.15)*1.25)),r.nicked&&l>r.hold&&(r.nicked=!1,r.torn=!0,r.goal=r.socket=r.r0*1.6,A(r,.45));let u=r.broke&&r.kind===`pop`?r.hold*.3:r.hold,d=0;l>u&&(r.broke=!0,d=r.kind===`pop`?7:(l-u*.8)*(r.pale?.75:r.kind===`slow`?.9:.7)),r.speed+=(d-r.speed)*(1-Math.exp(-i*14));let f=r.socket?(.1+r.tear)*r.length:1/0;if(r.speed>.002&&(r.out=Math.max(r.out,Math.min(r.length-r.lift,f,r.out+i*r.speed))),r.out+r.lift>=r.length*(r.old?.93:.82))r.girth=0,function(e,t){let n=e.body;C(e),e.free=!0,n.seated=!1,e.depth=e.hollow,e.r=Math.max(e.r0*.8,Math.min(e.r0,e.mouth*1.25));let r=b(e,y),i=e.kind===`pop`?26:2;n.prev.set(n.x);for(let a=0;a<n.n;a++){let o=3*a;n.prev[o]-=(r.n[0]*i+Math.cos(e.lean)*i*.35)*t,n.prev[o+1]-=r.n[1]*i*t,n.prev[o+2]-=(r.n[2]*i+Math.sin(e.lean)*i*.35)*t}for(let t=1;t<3;t++)for(let r=0,i=f4[t];r+i<n.n;r++){let a=Math.hypot(n.x[3*(r+i)]-n.x[3*r],n.x[3*(r+i)+1]-n.x[3*r+1],n.x[3*(r+i)+2]-n.x[3*r+2]);n.bend[t-1][r]=a+(e.step*i-a)*.5}n.stamp++,e.stamp++}(r,i);else{if(C(r),r.socket){let e=r.out+r.lift,t=p4(Math.round(e/r.step-c.from),0,c.n-1);r.girth=c.radius[t]*m4(-.06,.1,e),r.widest=Math.max(r.widest,r.girth)}n.down&&n.type!==`needle`&&n.type!==`scalpel`&&(function(e,r,i){let a=e.body;n.type===`gauze`||r<.002||a.n<3||t.solidAt(i[0],i[2])>Math.max(a.x[1]+a.radius[0]*.5,i[1])+.12||(e.wear+=r*(n.type===`loop`?1:.6)*(.4+n.force),e.wear>1+3*e.strength&&D(e,.6))}(r,s,h),function(r,i,a,o){let s=r.body,c=s.x,l=Math.hypot(a,o),u=E(r);if(n.type===`gauze`){(function(e,n){let r=e.body;if(e.out<.1||n<1)return;let i=3*Math.min(n,r.n)-3;t.solidAt(r.x[0],r.x[2])>r.x[1]+r.radius[0]&&t.solidAt(r.x[i],r.x[i+2])>r.x[i+1]+r.radius[n-1]||(e.push.fill(0),T(r,Math.min(r.n-1,n+1),0))})(r,u);return}let d=Math.exp(-i*2.5);for(let e=0;e<r.push.length;e++)r.push[e]=p4(r.push[e]*d,-.3,.3);let f=0,p=-1;for(let d=0;d<u;d++){let u=3*d,m=3*(s.from+d),h=s.radius[d]*(1-.72*s.flat[d]),g=c[u],_=c[u+1],v=c[u+2];n.type===`loop`&&t.collide(c,u);let y=t.solidAt(c[u],c[u+2]);c[u+1]+h>y&&(s.flat[d]<.75?(s.flat[d]+=i*1.6,s.stamp++):l>2&&d+1>=w(r)&&d+1<=s.n-w(r)&&(p=d+1),n.type===`fingers`&&(c[u]+=a*i*.7,c[u+2]+=o*i*.7));let b=e.height(c[u],c[u+2])+h*.6;c[u+1]<b&&_>=b&&(c[u+1]=b),r.push[m]+=c[u]-g,r.push[m+1]+=c[u+1]-_,r.push[m+2]+=c[u+2]-v;let x=Math.hypot(r.push[m],r.push[m+2]);f=Math.max(f,x/(Math.max(0,-S(r,s.from+d))+r.r0*1.5))}p>0?T(s,p):u>=w(r)&&f>.65+.8*r.strength&&(T(s,Math.min(s.n-1,u),.6),r.push.fill(0))}(r,i,a,o));for(let t=0;t<c.n;t++){if(S(r,c.from+t)>-.08)continue;let n=3*t;c.x[n+1]=Math.max(c.x[n+1],e.height(c.x[n],c.x[n+2])+.4*c.radius[t])}O(c)&&(c.stamp++,r.stamp++)}}function A(e,t){e.tear=t,e.stamp++,e.body.stamp++}let j=null,M=0;function N(e,t){let n=null,r=0,i=.1;for(let a of p)if(!(a.seated||a.gone))for(let o=0;o<a.n;o++){let s=Math.hypot(a.x[3*o]-e,a.x[3*o+2]-t)-a.radius[o];s<i&&(i=s,n=a,r=o)}return n&&{piece:n,at:r}}function P(e,t){return f.find(n=>!n.free&&!n.hidden&&Math.hypot(n.u-e,n.v-t)<n.r+.1)}function F(e,t,n,r,i,a,o){let s=e.pore,c=e.x[0],l=e.x[2],u=p4(((c-t)*r+(l-n)*i)/a,0,1);if(Math.hypot(t+r*u-c,n+i*u-l)>.8*e.radius[0])return!1;let d=Math.min(e.x[1]+.3*e.radius[0]-o,.6*(e.n-1)*s.step);if(d<.06)return!1;let f=Math.sqrt(a);return e.slit||(e.slit={x:r/f,z:i/f,deep:0},s.hidden&&(s.nick=!0),s.loose=!0,s.hold*=.6),d>e.slit.deep+.01&&(e.slit.deep=d,e.stamp++,s.stamp++),!0}let I=n.x,L=n.z,R=new Float64Array(42);function z(r,i,a,o){let s=r.pore,c=r.x,l=r.prev,u=r.n*3,d=0,f=!1,p=-1,m=!1,h=!1,g=n.down&&(n.type===`loop`||n.type===`fingers`);for(let e=0;e<u;e+=3){let t=(c[e]-l[e])*.97,n=(c[e+1]-l[e+1])*.97,r=(c[e+2]-l[e+2])*.97;l[e]=c[e],l[e+1]=c[e+1],l[e+2]=c[e+2],c[e]+=t,c[e+1]+=n-l4*i*i,c[e+2]+=r}let _=j?.piece===r?Math.min(j.at,r.n-1):-1;R.set(l.subarray(0,u));for(let t=0;t<9;t++){_>=0&&(c[3*_]=n.x,c[3*_+2]=n.z,c[3*_+1]=Math.max(e.height(n.x,n.z),n.y)+r.radius[_]+.06);for(let e=0;e<3;e++)for(let t=0,n=f4[e];t+n<r.n;t++){let i=3*t,a=i+3*n,o=1+.3*(r.flat[t]+r.flat[t+n])/2,l=(e===0?s.step:r.bend[e-1][t])*o,u=c[a]-c[i],d=c[a+1]-c[i+1],f=c[a+2]-c[i+2],p=Math.hypot(u,d,f)||1e-6,m=e===0?.5:(e===1?.4:.22)*(1-.8*r.flat[t])*(.25+.75*Math.min(1,r.radius[t+n]/s.r0)),h=(p-l)/p*m;c[i]+=u*h,c[i+1]+=d*h,c[i+2]+=f*h,c[a]-=u*h,c[a+1]-=d*h,c[a+2]-=f*h}}let v=_<0&&(r.n-1)*s.step<1.1*r.radius[0];for(let u=0;u<r.n;u++){let d=3*u,_=(v?.03:r.radius[u])*(1-.72*r.flat[u]),y=e.height(c[d],c[d+2]);if(g){let e=t.solidAt(c[d],c[d+2]);if(e<c[d+1]+_){let t=Math.max(0,e-y),l=2*_;t<l&&r.flat[u]<.85&&(r.flat[u]=Math.min(.85,r.flat[u]+i*4*(1-t/l))),r.flat[u]>.8&&n.type===`fingers`&&Math.hypot(a,o)>5&&u>=w(s)&&u<=r.n-w(s)&&(p=u),c[d+1]=Math.max(y+_,e-_),c[d]+=a*i*.6,c[d+2]+=o*i*.6,f=!0}}if(n.type===`loop`&&Math.abs(c[d]-n.x)<2&&Math.abs(c[d+2]-n.z)<2&&t.collide(c,d)&&(f=!0),c[d+1]<y+_){h=!0,y+_-c[d+1]>.002&&(m=!0),c[d+1]=y+_;let e=f?.25:.55;l[d]+=(c[d]-l[d])*e,l[d+2]+=(c[d+2]-l[d+2])*e,l[d+1]=c[d+1]}}if(v&&h){let t=0,n=0;for(let e=0;e<u;e+=3)t+=c[e]/r.n,n+=c[e+2]/r.n;let i=e.height(t,n)+.03;for(let e=0;e<r.n;e++){let a=3*e,o=c[a]-l[a],u=c[a+2]-l[a+2];c[a]=t,c[a+2]=n,c[a+1]=i+(r.n-1-e)*s.step,l[a]=t-o,l[a+2]=n-u,l[a+1]=c[a+1]}}if(_<0)for(let e=0;e<u;e+=3){let t=c[e]-R[e],n=c[e+2]-R[e+2],r=Math.hypot(t,n),a=3.5*i;if(r<=a)continue;let o=a/r;c[e]=R[e]+t*o,c[e+2]=R[e+2]+n*o,l[e]=c[e]-t*o,l[e+2]=c[e+2]-n*o}if(_<0){let e=h?.75:f?.55:0;for(let t=0;t<u;t+=3){l[t]+=(c[t]-l[t])*e,l[t+2]+=(c[t+2]-l[t+2])*e,h&&Math.hypot(c[t]-l[t],c[t+2]-l[t+2])<.004&&(l[t]=c[t],l[t+2]=c[t+2]);for(let e of[t,t+2])Math.abs(c[e])>6.7&&(c[e]=l[e]=Math.sign(c[e])*6.7)}}for(let t=0;t<r.n;t++){if(t===_)continue;let n=3*t,i=(v?.03:r.radius[t])*(1-.72*r.flat[t]),a=e.height(c[n],c[n+2])+i;c[n+1]<a-1e-4&&(c[n+1]=l[n+1]=a,m=h=!0)}for(let e=0;e<u;e++)d=Math.max(d,Math.abs(c[e]-l[e]));d<=.0015&&!f&&!m&&_<0&&l.set(c),(O(r)||d>.0015||f||_>=0)&&r.stamp++,r.age+=i,p>0&&r.age>.25&&T(r,p,.5)&&(r.age=0)}function B(e){if(n.type!==`gauze`||!n.down)return;let i=!1;for(let n=0;n<e.n&&!i;n++){let r=3*n;i=t.solidAt(e.x[r],e.x[r+2])<=e.x[r+1]+e.radius[n]+.03}if(i){e.gone=!0,e.stamp++;for(let t=0;t<e.n;t+=2){let i=3*t,a=!e.pore.pale&&(e.from+t<3||e.pore.old);r.deposit(e.x[i]-n.x,e.x[i+2]-n.z,.006+.3*e.radius[t]**2,0,a?1:.45)}}}let ee=!1;for(let e of f)C(e);return{list:f,pieces:p,step:function(t){let r=p4((n.x-I)/t,-24,24),i=p4((n.z-L)/t,-24,24),a=Math.min(.4,Math.hypot(n.x-I,n.z-L));I=n.x,L=n.z,n.down&&!ee&&M++,ee=n.down,function(){if(n.type!==`needle`||!n.down){j=null;return}if(!j){n.y<=e.height(n.x,n.z)+.25&&(j=function(){let t=N(n.x,n.z);if(t)return t.piece.holes++,t.piece.stamp++,t;let r=e.material(n.x,n.z,v),i=P(r[0],r[2]);return i?(i.loose||(i.loose=!0,i.hold*=.55),i.body.holes++,i.body.stamp++,i.stamp++,++i.pricks>1+Math.round(2*i.strength)?(i.pricks=0,D(i,2),{}):{pore:i,x:n.x,z:n.z}):{}}());return}let t=j.pore;if(t&&!t.free&&Math.hypot(n.x-j.x,n.z-j.z)>.2+.45*t.strength){let e=D(t,0);j=e?{piece:e,at:e.n>>1}:{}}}();for(let e of f){if(!e.free){k(e,t,r,i,a);continue}let n=e.r0*u4;(Math.abs(e.r-n)>.002||e.lip>.51)&&(e.r+=(n-e.r)*Math.min(1,t*.5),e.lip+=(d4-e.lip)*Math.min(1,t*.8),e.stamp++)}for(let e=0;e<p.length;e++){let n=p[e];n.seated||n.gone||(z(n,t,r,i),B(n))}for(let e=p.length-1;e>=0;e--)p[e].gone&&p[e]!==p[e].pore.body&&p.splice(e,1)},slice:function(e,t,n,r,i){let a=n-e,o=r-t,s=a*a+o*o;if(s<1e-8)return 0;let c=0;for(let n=p.length-1;n>=0;n--){let r=p[n];if(r.gone||r.n<2)continue;if(r.seated){F(r,e,t,a,o,s,i)&&c++;continue}if(r.stroke===M)continue;let l=[];for(let n=0;n<r.n;n++){let c=3*n,u=p4(((r.x[c]-e)*a+(r.x[c+2]-t)*o)/s,0,1);Math.hypot(e+a*u-r.x[c],t+o*u-r.x[c+2])>r.radius[n]+.03||r.x[c+1]>i&&l.push(n)}l.length&&(r.stroke=M,T(r,p4(l[l.length>>1],1,r.n-1),.25)&&c++)}return c},surface:b,reveal(e,t=!1){e.hidden=!1,e.torn=t,e.goal=e.socket=e.r0*(t?1.75:1.35),e.depth=.45,t&&(e.broke=!0,e.hold=.1),A(e,t?.05:.25)},prick(e){e.loose||(e.loose=!0,e.hold*=.55)},nicked(e){e.hidden=!1,e.nicked=!0,e.depth=.45,e.stamp++,e.body.stamp++},pressed(t){return e.sample(t.u,t.v,h),x(t,h[0],h[2])>t.hold},covers(e,t){return j?!!(j.piece||j.pore):!!(P(e,t)||N(n.x,n.z))},get skewered(){return!!(j&&(j.pore||j.piece?.seated))},get extracted(){return f.filter(e=>e.free).length}}}var _4=19,v4=19,y4=[.55,1,.03,.78,.24,.88],b4=(e,t,n)=>Math.max(t,Math.min(n,e)),x4=(e,t,n)=>{let r=b4((n-e)/(t-e),0,1);return r*r*(3-2*r)},S4=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),C4=[[0,.68],[.06,.88],[.2,1],[.45,.97],[.68,.8],[.84,.57],[.94,.39],[1,.21]];function w4(e){for(let t=1;t<C4.length;t++)if(e<=C4[t][0]){let[n,r]=C4[t-1],[i,a]=C4[t];return r+(a-r)*(e-n)/(i-n)}return C4[C4.length-1][1]}function T4(e,t,n,r,i,a,o,s){let c=(e,t,n,r,i,a)=>(n-e)*(a-t)-(r-t)*(i-e);return c(e,t,n,r,i,a)*c(e,t,n,r,o,s)<=0&&c(i,a,o,s,e,t)*c(i,a,o,s,n,r)<=0}function E4(e,t,n,r,i=0,a={}){let o=i%0x7ffffffe+104729,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<4;e++)s();let c=0,l=0,u=0,d=[],f=[];function p(e,t,n){let r=1.6+2.7*n,i=(.155+.285*n)*(.94+.12*s()),a=r/_4,o=Float32Array.from({length:20},(e,t)=>i*w4(t/_4)),c=1.2*i*i*r+.03,l=0;for(let e of o)l+=e*e;let u=Float64Array.from(o,e=>c*e*e/l),f=new Float64Array(60),p=new Float32Array(20),m={u:e,v:t,size:n,R:i,length:r,step:a,radius:o,cell:u,x:f,press:p,seed:s()*50,arc:Float64Array.from({length:20},(e,t)=>t*a),rest:new Float64Array(_4).fill(a),slant:new Float32Array(20),body:{x:f,prev:new Float64Array(60),n:20,from:0,gone:!1,press:p},fill:new Float64Array(20).fill(1),links:new Uint8Array(_4).fill(1),off:new Uint8Array(20),runs:[[0,v4]],version:0,r0:i,r:i,mouth:.92*i,depth:Math.min(2,.3+.55*r),profile:ov,lip:1,span:0,hidden:!1,nicked:!1,socket:0,tear:0,girth:0,widest:0,settle:0,stamp:0,face:`round`,old:!1,pale:!1,lean:s()*6.2832,curl:.9+.8*s(),roll:0,lift:-.15,out:0,speed:0,free:!1,base:0,hold:.17+.24*n+.06*s(),alive:!0,life:1,bleed:0,arousal:0,stress:0,strength:.3+.4*n+.2*s(),died:-9,ruptured:-9,throes:!1,recoil:0,touched:!1,jerk:new Float32Array(20).fill(-99),coat:new Float64Array(20),red:new Float32Array(20),at:new Float32Array(40),born:-1,guts:c,total:c,cuts:[],stroke:-1,cutAt:0,graze:null,slit:null,gut:{x:new Float64Array(30),prev:new Float64Array(30),len:0,want:0,volume:0,mark:new Float64Array(20)},heading:0,phase:s()*6.2832,cast:0,since:0,push:new Float32Array(60),get gone(){return this.body.gone}};d.push(m)}{let e=y4.slice(1);for(let t=e.length-1;t>0;t--){let n=Math.floor(s()*(t+1));[e[t],e[n]]=[e[n],e[t]]}p(.05+.3*(s()-.5),.3*(s()-.5),y4[0]);for(let t=0;d.length<6&&t<6e3;t++){let n=e[d.length-1],r=s()*6.2832,i=1.7+3*Math.sqrt(s()),a=i*Math.cos(r),o=i*Math.sin(r),c=t<3e3?1:.85;d.some(e=>Math.hypot(e.u-a,e.v-o)<c*(1.15+.17*(e.length+1.6+2.7*n)))||p(a,o,n)}}let m=[0,0,0],h=[0,0,0],g=[0,0,0],_=[0,0,0],v={p:[0,0,0],n:[0,1,0]};function y(t,n){let r=Math.max(.25,t.r);e.sample(t.u,t.v,n.p),e.sample(t.u+r,t.v,h),e.sample(t.u-r,t.v,g);let i=h[0]-g[0],a=h[1]-g[1],o=h[2]-g[2];e.sample(t.u,t.v+r,h),e.sample(t.u,t.v-r,g);let s=h[0]-g[0],c=h[1]-g[1],l=h[2]-g[2],u=c*o-l*a,d=l*i-s*o,f=s*a-c*i,p=1/(Math.hypot(u,d,f)||1);return n.n[0]=u*p,n.n[1]=d*p,n.n[2]=f*p,n}let b=(e,t)=>e.radius[t]*(.5+.5*Math.sqrt(b4(e.fill[t],0,1.5))),x=e=>e.alive?e.arousal*(.25+.75*e.life):e.throes?Math.max(0,1-(c-e.died)/1.6)*.7:0;function S(e,t,n){let r=-99;for(let i=t;i<=n;i++)e.jerk[i]>r&&(r=e.jerk[i]);return Math.max(0,1-(c-r)/7)}let C=(e,t)=>{e.bleed=Math.max(e.bleed,1/t)};function w(e){let t=e.gut.volume;for(let n=0;n<20;n++)t+=e.fill[n]*e.cell[n];for(let n of e.cuts)t+=n.owed;return t}function T(e,t){let n=t,r=t;for(;n>0&&e.links[n-1];)n--;for(;r<_4&&e.links[r];)r++;return[n,r]}function E(e){let t=[];for(let n=0;n<20;){let r=T(e,n)[1];e.off[n]||t.push([n,r]),n=r+1}e.runs=t}let D=e=>{e.version++,e.stamp++},O=(e,t)=>e.arc[t]-e.arc[e.base]-e.out-e.lift,k=(e,t)=>O(e,t)<-.05;function A(e,t){let n=0;for(;n<18&&e.arc[n+1]<=t;)n++;let r=e.arc[n+1]-e.arc[n];return b4(n+(r>1e-6?(t-e.arc[n])/r:0),0,v4)}let j=(e,t)=>!e.off[t]&&(e.free||t<e.base);function M(e,t){if(!n.down)return 0;let r=e-n.x,i=t-n.z;if(n.type===`loop`){let e=Math.hypot(r,i);return b4(n.reaction/1.1,0,1)*(1-x4(_v.R-.55,_v.R-.2,e))*(1-.1*(e/_v.R)**2)}if(n.type===`fingers`){let[e,t]=yv(n.yaw||0,r,i),a=1-x4(n.gap/2+.25,n.gap/2+.75,Math.abs(e));return .85*b4(n.reaction/3.4,0,1)*a*(1-x4(.9,1.8,Math.abs(t)))*x4(4.6,2.8,n.gap)}return 0}let N=()=>n.type===`loop`?_v.R+.45:n.type===`fingers`?n.gap/2+1.1:n.type===`gauze`?2.1:.7;function P(e,t,r,i,a){let o=r>.06?.5+r:0;n.down&&n.press>.3&&Math.hypot(n.x-i,n.z-a)<N()&&(o=Math.max(o,.7)),o&&!e.touched&&e.alive&&(e.recoil=.45),e.touched=o>0,e.arousal=o?Math.min(1,e.arousal+t*o*3):Math.max(0,e.arousal-t*.2)}function F(t,n,r,i,o,s,c){if(!(r>0))return;let l=t.x,u=3*n,d=b(t,n),f=l[u]+o*d,p=l[u+1]+s*d,h=l[u+2]+c*d,g=3*Math.min(v4,n+1),_=3*Math.max(0,n-1),v=l[g]-l[_],y=l[g+2]-l[_+2],x=Math.hypot(v,y)||1,S=-y*o+v*c<0?-1:1,C=i<1.5;C&&(f=l[u]+o*d*.3,p=l[u+1]-d*.35,h=l[u+2]+c*d*.3);let w=!t.free&&n>=t.base;w&&(e.sample(t.u,t.v,m),p<m[1]+.05&&(f=m[0],p=m[1]+.08,h=m[2],o*=.3,c*=.3,s=1)),a.spill?.(f,p,h,o*i,s*i,c*i,r,-y/x*S,v/x*S,w?.22:C?.03:d+.04)}function I(e,t,n){let[r,i]=T(e,t),a=n=>e.fill[n]>.04?Math.exp(-Math.abs(n-t)/2.5)*(e.fill[n]-.04)*e.cell[n]:0,o=0;for(let e=r;e<=i;e++)o+=a(e);if(!(o>0)||!(n>0))return 0;let s=Math.min(1,n/o),c=0;for(let t=r;t<=i;t++){let n=a(t)*s;e.fill[t]-=n/e.cell[t],c+=n}return c}function L(e,t,n,r,i,a,o,s,u){if(e.off[t])return!1;let d=1/(Math.hypot(a,o,s)||1);a*=d,o*=d,s*=d;let f=n===`stump`?null:e.cuts.find(e=>e.kind!==`stump`&&Math.abs(e.k-t)<2);if(f)f.long=Math.max(f.long,r),f.open=1,n===`slit`&&(f.kind=n);else{if(n!==`stump`&&e.cuts.filter(e=>e.kind!==`stump`).length>=4)return!1;e.cuts.push(f={k:t,kind:n,long:r,dx:a,dy:o,dz:s,at:c,open:1,owed:0,arc:e.arc[t],tilt:0,emit:0})}u&&Object.assign(f,u);let p=I(e,t,e.total*(n===`hole`?.03:n===`stump`?.035:.05+.07*r));return i<1.5?f.owed+=p:(F(e,t,p,i,a,o,s),q(e,t,n===`hole`?1:Math.round(5+11*r),i,a,o,s)),l++,e.alive&&(e.arousal=1),D(e),!0}let R=()=>b4((n.force-.35)/.2,0,1);function z(e,t,r){if(e.stress+=t,e.stress<e.strength||c-e.ruptured<.5||e.off[r])return;if(T(e,r)[0]===0&&r<=7&&e.gut.volume<.1*e.total&&w(e)-e.gut.volume>.5*e.total&&(e.free||s()<.5)&&function(e,t){let n=I(e,3,t);if(!(n>0))return!1;let r=e.gut;if(!r.len){for(let t=0;t<10;t++)for(let n=0;n<3;n++)r.x[3*t+n]=r.prev[3*t+n]=e.x[n];r.len=.05}return r.volume+=n,r.want=Math.min(.45*e.length,r.want+n/(Math.PI*(.3*e.R)**2)),q(e,1,3,6,e.x[0]-e.x[6],.6,e.x[2]-e.x[8]),l++,e.alive&&(e.arousal=1),D(e),!0}(e,.13*e.total)){e.stress=.4*e.strength,e.ruptured=c;return}let i=e.x,a=3*r,o=3*Math.min(v4,r+1),u=3*Math.max(0,r-1),d=i[o]-i[u],f=i[o+2]-i[u+2],p=s()<.5?1:-1,m=Math.hypot(i[a]-n.x,i[a+2]-n.z)||1;L(e,r,`slit`,.45,20+14*s(),-f*p+.3*(i[a]-n.x)/m,.75*Math.hypot(d,f)+.2,d*p+.3*(i[a+2]-n.z)/m)&&(e.stress=.55*e.strength,e.ruptured=c,r>=17&&C(e,3))}function B(e,t,n,r){let i=Math.floor(t),a=t-i;Number.isInteger(t)&&(a=.5);let[o,s]=T(e,b4(i,0,v4)),l=.55*e.step;if(s-o<3||e.arc[s]-e.arc[o]<2.4*l||e.links.filter(e=>!e).length>=3)return!1;i=b4(i,o,s-1);let u=b4(e.arc[i]+(e.arc[i+1]-e.arc[i])*a,e.arc[o]+l,e.arc[s]-l),d=b4(i,o+1,s-2),f=e.x,p=b4(A(e,u),o,s),m=Math.min(s-1,p|0),h=p-m,g=f[3*m]+(f[3*m+3]-f[3*m])*h,_=f[3*m+1]+(f[3*m+4]-f[3*m+1])*h,v=f[3*m+2]+(f[3*m+5]-f[3*m+2])*h,y=f[3*m+3]-f[3*m],b=f[3*m+5]-f[3*m+2],x=Math.hypot(y,b)||1;y/=x,b/=x,(e.alive&&s===v4||S(e,d,d)>0)&&e.jerk.fill(c,o,s+1);let C=y,w=b,O=0;if(n!==void 0&&n*n+r*r>0){let e=-r*y+n*b<0?-1:1,t=Math.hypot(n,r);C=-r/t*e,w=n/t*e,O=b4(Math.atan2(y*w-b*C,y*C+b*w),-1,1),C=y*Math.cos(O)-b*Math.sin(O),w=y*Math.sin(O)+b*Math.cos(O)}for(let t of[d,d+1])e.arc[t]=u,e.radius[t]=e.R*w4(u/e.length),f[3*t]=g,f[3*t+1]=_,f[3*t+2]=v,e.slant[t]=O;for(let t=o;t<s;t++)e.rest[t]=e.arc[t+1]-e.arc[t];e.links[d]=0,E(e);for(let t=o;t<=s;t++){let n=(t<=d?-1:1)*.06*Math.exp(-Math.abs(t-d-.5)/3);f[3*t]+=C*n,f[3*t+2]+=w*n;for(let n=0;n<3;n++)e.body.prev[3*t+n]=f[3*t+n]}for(let t of e.cuts)t.kind!==`stump`&&(t.k=Math.round(b4(A(e,t.arc),0,v4)));return L(e,d,`stump`,1,.6,C,.1,w,{way:1,emit:7}),L(e,d+1,`stump`,1,.6,-C,.1,-w,{way:-1,emit:7}),!e.free&&d+1>e.base&&(e.out=Math.max(0,e.out-(u-e.arc[e.base])),e.base=d+1,e.body.x=f.subarray(3*e.base),e.body.n=20-e.base),e.stress=0,D(e),!0}function ee(t){let n=t.x,r=y(t,v),i=r.p,a=r.n,o=x(t),s=t.lean+o*1.1*Math.sin(c*2.3+t.seed),l=Math.cos(s),u=Math.sin(s),d=t.alive?t.life*(1-.7*o)*Math.sin(c*1.7+2*t.seed+1.5*Math.sin(c*.53+t.seed)):0;t.roll=t.alive?.8*Math.sin(c*.47+t.seed):0;let f=0,p=0,m=0;for(let r=v4;r>=t.base;r--){let s=r-t.base,h=O(t,r),g=3*r,_,v,y;if(h>=0)_=-h,v=.12*h,y=.1*o*Math.sin(c*(2+9*o)-r*.65+t.seed)*Math.min(1,s/4),t.push[g]=t.push[g+1]=t.push[g+2]=0;else{let e=-h-f,n=f+e/2,i=b4(t.curl*n*(.25+.45*n)+o*.8*Math.sin(c*8.5-r*.45+t.seed),-1.3,1.9);f=-h,p+=Math.cos(i)*e,m+=Math.sin(i)*e,_=p,v=m,y=o*.26*Math.sin(c*6.3+r*.36+2*t.seed)*Math.min(1,n)}y+=.46*t.R*d*Math.max(0,1-s/6)**2,n[g]=i[0]+a[0]*_+l*v-u*y+t.push[g],n[g+1]=i[1]+a[1]*_+t.push[g+1],n[g+2]=i[2]+a[2]*_+u*v+l*y+t.push[g+2],h<-.1&&(n[g+1]=Math.max(n[g+1],e.height(n[g],n[g+2])+.6*b(t,r)))}}function V(r,i){let a=r.x,o=3*i,s=b(r,i),c=t.solidAt(a[o],a[o+2]),l=c<a[o+1]+s?b4(1-(c-e.height(a[o],a[o+2]))/(2*s),0,1.5):0;if(n.type===`fingers`){let[e,t]=yv(n.yaw||0,a[o]-n.x,a[o+2]-n.z),r=a[o+1]-n.y,i=vv*vv-(vv-r)**2-(.8*t)**2;if(r>0&&i>0){let t=n.gap/2+.8*vv-Math.sqrt(i);Math.abs(e)<t+s&&(l=Math.max(l,b4(1-t/s,0,1.2)))}}return l}function te(r,i){e.sample(r.u,r.v,m);let o=m[0],l=m[1],u=m[2],d=M(o,u);P(r,i,d,o,u);let f=0;d>r.hold?f=(d-.7*r.hold)*3*(r.alive?.62+.38*Math.sin(c*5.5+r.seed):1):r.alive&&r.out>0&&d<.5*r.hold&&(f=-.24),r.speed+=(f-r.speed)*(1-Math.exp(-i*10));let p=r.arc[v4]-r.arc[r.base];if(r.out=b4(r.out+i*r.speed,0,p),r.lift=r.alive?-.1+.05*r.arousal*Math.sin(c*11+r.seed):-.14,r.out+r.lift>=.84*p){ee(r),r.free=!0,r.since=0,r.r=r.mouth=r.r0,r.born=ue,r.heading=r.lean+Math.PI,r.arousal=+!!r.alive,r.body.prev.set(r.x),r.push.fill(0),D(r),a.ooze?.(r.u,r.v,.0025+.003*s()),a.stir?.();return}ee(r);let h=b4(A(r,r.arc[r.base]+r.out+r.lift),r.base,v4),g=h|0,_=Math.min(v4,g+1),v=b(r,g)*(1-(h-g))+b(r,_)*(h-g),y=Math.max(.92*r.R*(.75+.25*b4(r.fill[g],0,1)),1.04*v);if(Math.abs(y-r.mouth)>.003&&(r.mouth=y,r.stamp++),!n.down||n.type===`needle`||n.type===`scalpel`)return;let x=Math.exp(-i*3);for(let e=0;e<r.push.length;e++)r.push[e]=b4(r.push[e]*x,-.45,.45);let S=r.x;for(let n=r.base;n<=v4&&k(r,n);n++){let i=3*n,a=S[i],o=S[i+1],s=S[i+2];t.collide(S,i),S[i+1]=Math.max(S[i+1],e.height(S[i],S[i+2])+.5*b(r,n)),r.push[i]+=S[i]-a,r.push[i+1]+=S[i+1]-o,r.push[i+2]+=S[i+2]-s}let C=Math.min(17,r.base+2);d>.9&&n.force>.86&&z(r,i*(d-.84)*3,C),n.force>.8&&(n.type===`loop`||n.type===`fingers`)&&t.solidAt(o,u)<l+.02&&z(r,i*.8,C)}function H(t,r,i){let a=t.x,o=1-t.arousal,l=3*(i+v4>>1);P(t,r,M(a[l],a[l+2]),a[l],a[l+2]);let u=0;for(let e=i;e<=v4;e++)u+=Math.min(1,t.fill[e]);u/=20-i;let d=Math.min(1,1.1*t.life)*(.5+.5*u)*(.6+.4*(t.arc[v4]-t.arc[i])/t.length);t.recoil>0&&(t.recoil-=r);let f=t.recoil>0;t.cast>0?t.cast-=r:o>.7&&s()<r*.22&&(t.cast=.8+1.4*s()),t.heading+=(rv(c*.8+t.seed,t.seed)-.5)*r*1.3,(Math.abs(a[57])>5.6||Math.abs(a[59])>5.6)&&(t.heading+=S4(t.heading,Math.atan2(-a[59],-a[57]))*Math.min(1,r*2.5)),n.down&&Math.hypot(a[57]-n.x,a[59]-n.z)<N()+.3&&(t.heading+=S4(t.heading,Math.atan2(a[59]-n.z,a[57]-n.x))*Math.min(1,r*3));for(let e=i;e<13;e++){if(Math.hypot(a[57]-a[3*e],a[59]-a[3*e+2])>2.6*t.R)continue;let n=0,o=0;for(let e=i;e<=v4;e++)n+=a[3*e],o+=a[3*e+2];n/=20-i,o/=20-i,t.heading+=S4(t.heading,Math.atan2(a[59]-o,a[57]-n))*Math.min(1,r*4);break}t.phase+=r*(1.25+1.5*t.arousal)*(.25+.75*t.life)*6.2832;let p=Math.max(0,Math.sin(t.phase)),m=t.cast>0&&o>.6,h=m||f?0:(.85+1.2*t.arousal)*(.3+2.2*p)*d*(.6+.5*t.size),g=t.heading+(.32*Math.sin(t.phase*.5+t.seed)+.9*t.arousal*Math.sin(c*9+t.seed))*t.life;if(a[57]+=Math.cos(g)*h*r,a[59]+=Math.sin(g)*h*r,m){let e=1.3*Math.cos(c*3.4+t.seed)*r;a[57]-=Math.sin(t.heading)*e,a[59]+=Math.cos(t.heading)*e}let _=Math.min(1,.35+t.since/.7),v=r*2.2*(1-.6*t.arousal);for(let e=18;e>=i;e--){let n=3*e,r=n+3,i=t.rest[e]*(1.05-.3*Math.max(0,Math.sin(t.phase-e*.42)))*_*(f?.8:1),o=a[n]-a[r],s=a[n+2]-a[r+2],c=Math.hypot(o,s),l=b4(c,.8*i,i);if(c<1e-4&&(o=-Math.cos(t.heading),s=-Math.sin(t.heading),c=1),e<18){let e=a[r]-a[r+3],t=a[r+2]-a[r+5],n=Math.hypot(e,t)||1;o=o/c+v*e/n,s=s/c+v*t/n,c=Math.hypot(o,s)||1}let u=a[n+1]-a[r+1],d=Math.sqrt(Math.max(l*l-u*u,.2*l*l));a[n]=a[r]+o/c*d,a[n+2]=a[r+2]+s/c*d}for(let e=17;e>=i;e--){let n=3*e,r=n+6,i=a[n]-a[r],o=a[n+2]-a[r+2],s=Math.hypot(i,o),c=.8*(t.rest[e]+t.rest[e+1])*_;if(s>1e-4&&s<c){let e=(c-s)/s*.5;a[n]+=i*e,a[n+2]+=o*e}}n.down&&n.type!==`needle`&&n.type!==`scalpel`&&n.type!==`gauze`&&ne(t,r,i,v4);for(let n=i;n<=v4;n++){let i=3*n;a[i]=b4(a[i],-6.65,6.65),a[i+2]=b4(a[i+2],-6.65,6.65);let o=m&&n>13?.05*(n-13)*Math.min(1,t.cast*2):n>15?.035*(n-15)*Math.max(0,Math.cos(t.phase))*t.life:0,s=e.height(a[i],a[i+2])+.76*b(t,n)+o,c=e.height(a[i],a[i+2])+.6*b(t,n)*(1-.5*t.press[n]);a[i+1]=Math.max(c,a[i+1]+b4(s-a[i+1],-r*3,r*3));for(let e=0;e<3;e++)t.body.prev[i+e]=a[i+e]}}function ne(r,i,a,o){if(n.pinch?.m===r)return;let s=r.x;for(let c=a;c<=o;c++){let a=r.born===ue?0:V(r,c);a>.03&&(r.press[c]=Math.max(r.press[c],Math.min(1,a)));let o=(r.radius[c]/r.R)**2;a>.45&&z(r,i*(a-.45)*11*o*R(),c),a>.92&&n.force>.6&&z(r,i*7*o,c),r.fill[c]>1.32&&r.born!==ue&&z(r,i*(r.fill[c]-1.32)*5*R(),c);let l=3*c,u=s[l+1],d=b(r,c);if(t.collide(s,l)&&s[l+1]>u&&(s[l+1]=u),r.born===ue)continue;let f=t.solidAt(s[l],s[l+2]);f>=s[l+1]+d||(s[l+1]=Math.max(e.height(s[l],s[l+2])+.4*d,Math.min(s[l+1],f-.45*d)),r.press[c]=Math.max(r.press[c],b4((s[l+1]+d-f)/d,0,1)))}}function U(t,r,i,a){let o=t.x,s=t.body.prev,l=S(t,i,a),u=Math.max(a===v4?x(t):0,l*(a-i>2?.8:.4)),d=u>0?.8:.45;for(let e=3*i;e<3*a+3;e+=3){let t=b4((o[e]-s[e])*d,-.03,.03),n=(o[e+1]-s[e+1])*.9,i=b4((o[e+2]-s[e+2])*d,-.03,.03);s[e]=o[e],s[e+1]=o[e+1],s[e+2]=o[e+2],o[e]+=t,o[e+1]+=n-300*r*r,o[e+2]+=i}if(n.down&&(n.type===`loop`||n.type===`fingers`)&&ne(t,r,i,a),u>0){let e=o[3*a]-o[3*i],n=o[3*a+2]-o[3*i+2],s=Math.hypot(e,n)||1;for(let l=i;l<=a;l++){let i=3*l,a=u*.8*r*Math.sin(c*(11+5*u)-l*.75+t.seed);o[i]-=n/s*a,o[i+2]+=e/s*a}}for(let e=0;e<5;e++)for(let e=1;e<=2;e++)for(let n=i;n+e<=a;n++){let r=3*n,i=r+3*e,a=o[i]-o[r],s=o[i+1]-o[r+1],c=o[i+2]-o[r+2],l=Math.hypot(a,s,c)||1e-6,u=e===1?t.rest[n]:.9*(t.rest[n]+t.rest[n+1]);if(e===2&&l>u)continue;let d=(l-u)/l*(e===1?.5:.15);o[r]+=a*d,o[r+1]+=s*d,o[r+2]+=c*d,o[i]-=a*d,o[i+1]-=s*d,o[i+2]-=c*d}for(let n=i;n<=a;n++){let r=3*n;o[r]=b4(o[r],-6.65,6.65),o[r+2]=b4(o[r+2],-6.65,6.65);let i=e.height(o[r],o[r+2])+b(t,n)*(.42+.34*b4(t.fill[n],0,1))*(1-.5*t.press[n]);o[r+1]<i&&(o[r+1]=i,s[r+1]=i,s[r]+=(o[r]-s[r])*.7,s[r+2]+=(o[r+2]-s[r+2])*.7)}}function W(e){if(n.type!==`gauze`||!n.down||n.press<.3)return;let i=e.x,a=!1;for(let[o,s]of e.runs){if(!e.free&&s>=e.base)continue;let c=0;for(let n=o;n<=s;n++)t.solidAt(i[3*n],i[3*n+2])<=i[3*n+1]+b(e,n)+.05&&c++;if(!(c<(s-o+1)/4)){for(let t=o;t<=s;t++)e.off[t]=1,e.coat[t]>0&&(r.deposit(i[3*t]-n.x,i[3*t+2]-n.z,e.coat[t],e.red[t],0),n.absorbed+=e.coat[t],e.coat[t]=0),t%2&&r.deposit(i[3*t]-n.x,i[3*t+2]-n.z,.02+.3*e.radius[t]**2,0,.6);a=!0}}a&&(e.off[0]&&(e.gut.len=e.gut.want=0),E(e),e.body.gone=e.free&&!e.runs.length,D(e))}function re(e,t){for(let n=0;n<20;n++){if(e.press[n]<.05||e.off[n])continue;let r=1-.82*Math.min(1,e.press[n]),i=(e.fill[n]-r)*e.cell[n]*Math.min(1,t*14);if(i<=0)continue;let[a,o]=T(e,n);for(let t=1;t<20&&i>1e-7;t++)for(let r=-1;r<=1;r+=2){let s=n+r*t;if(s<a||s>o||e.press[s]>.1)continue;let c=(1.45-e.fill[s])*e.cell[s];if(c<=0)continue;let l=Math.min(i*.4,c);e.fill[s]+=l/e.cell[s],e.fill[n]-=l/e.cell[n],i-=l}i>.004*e.total&&e.born!==ue&&z(e,t*2*R(),n)}}function G(e,t){let n=Math.min(.45,(e.alive?16:8)*t);for(let t=0;t<_4;t++){if(!e.links[t])continue;let r=(e.fill[t]-e.fill[t+1])*n;if(r>0?e.press[t+1]>.1:e.press[t]>.1)continue;let i=r*Math.min(e.cell[t],e.cell[t+1]);e.fill[t]-=i/e.cell[t],e.fill[t+1]+=i/e.cell[t+1]}}function K(e,t){for(let n of e.cuts){if(e.off[n.k])continue;if(e.alive||S(e,n.k,n.k)>0){let e=n.kind===`stump`?.12:0;n.open=Math.max(e,n.open*Math.exp(-t/(n.kind===`stump`?3:1.6)))}let r=Math.max(0,e.fill[n.k]-.3)+1.3*e.press[n.k],i=n.kind===`stump`?1+.7*Math.sin(c*5+n.k):1,o=n.open*i*(n.kind===`hole`?.04:n.kind===`stump`?.075:.05+.1*n.long)*e.total*r;c-n.at>.12&&(n.owed+=I(e,n.k,o*t));let s=3*n.k,l=Math.hypot(e.x[s]-(n.px??e.x[s]),e.x[s+2]-(n.pz??e.x[s+2]));if(n.px=e.x[s],n.pz=e.x[s+2],n.owed>8e-4&&l>.0015&&j(e,n.k)&&a.trail&&(n.owed-=a.trail(e.x[s],e.x[s+2],n.owed,.25,.1)),n.owed>.0028){let t=Math.min(n.owed,.0032);F(e,n.k,t,.6,n.dx,n.dy,n.dz),n.owed-=t}n.emit>0&&c-n.at>.25&&c-(n.last??0)>.32&&(n.emit--,n.last=c,q(e,n.k,1,0,n.dx,n.dy,n.dz,!0))}}function ie(e){for(let t=0;t<20;t++){let n=3*t,r=e.x[n]-e.at[2*t],i=e.x[n+2]-e.at[2*t+1],o=Math.hypot(r,i);o<.07||(e.at[2*t]=e.x[n],e.at[2*t+1]=e.x[n+2],e.coat[t]<2e-4||!j(e,t)||!a.trail||o>1||(e.coat[t]-=a.trail(e.x[n],e.x[n+2],Math.min(e.coat[t],.08*e.coat[t]+1e-4),.2,e.red[t])))}}function q(t,n,r,i,a,o,c,l){let d=3*n,p=b(t,n),h=!t.free&&n>=t.base,g=1/(Math.hypot(a,o,c)||1);e.sample(t.u,t.v,m);for(let e=0;e<r;e++){let e=s(),n=e<.62?0:e<.8?1:2,r=l?1.2+1.8*s():(i+10)*(.25+.9*s()),_=s()*6.2832,v=(l?.3:.7)*r*s(),y=l?p*(.35+.4*s()):p,b=l?p*(s()-.5):0;f.push({x:h?m[0]:t.x[d]+a*g*y-c*g*b,y:Math.max(t.x[d+1]+(l?-.3*p:o*g*p),h?m[1]+.08:0),z:h?m[2]:t.x[d+2]+c*g*y+a*g*b,vx:a*g*r*.6+Math.cos(_)*v,vy:l?0:r*(.25+.55*s()),vz:c*g*r*.6+Math.sin(_)*v,type:n,r:t.R*(n===0?.18+.28*s()**2:n===1?.9+.8*s():.2+.16*s()),turn:s()*6.2832,tilt:(s()-.5)*.7,tone:s(),rest:!1}),u++}f.length>160&&f.splice(0,f.length-160)}function ae(e,t){if(e.guts=w(e),!e.alive)return;let[n]=T(e,v4),r=n?0:e.gut.volume,i=0;for(let t=n;t<=v4;t++)r+=e.fill[t]*e.cell[t],i+=e.cell[t];for(let t of e.cuts)t.k>=n&&(r+=t.owed);e.arc[v4]-e.arc[n]<.33*e.length||r<.35*i?C(e,3):(n>0||e.gut.len>0||r<.68*i)&&C(e,30),e.life=Math.max(0,e.life-e.bleed*t),e.life||(e.alive=!1,e.died=c,e.throes=e.bleed>.2,D(e))}function oe(t,n){let r=t.gut;if(!r.len||t.off[0])return;r.len+=(r.want-r.len)*(1-Math.exp(-n*5));let i=r.x,o=r.prev,s=r.len/9,l=t.x[0]-t.x[3],u=t.x[1]-t.x[4],d=t.x[2]-t.x[5],f=Math.hypot(l,u,d)||1,p=b(t,0);l/=f,u/=f,d/=f,i[0]=t.x[0]-l*p*.5,i[1]=t.x[1]-u*p*.5,i[2]=t.x[2]-d*p*.5;for(let e=1;e<10;e++){let t=3*e;for(let e=0;e<3;e++){let n=i[t+e];i[t+e]+=(i[t+e]-o[t+e])*.82,o[t+e]=n}i[t+1]-=220*n*n;let r=.5*s*Math.max(0,1-e/3)*n*20;i[t]+=l*r,i[t+1]+=(u+.4)*r,i[t+2]+=d*r}for(let e=0;e<3;e++)for(let e=1;e<10;e++){let t=3*e,n=t-3,r=i[t]-i[n],a=i[t+1]-i[n+1],o=i[t+2]-i[n+2],c=Math.hypot(r,a,o),u=c>s?s:c<.7*s?.7*s:c;if(u===c)continue;if(c<1e-6){i[t]+=l*u,i[t+2]+=d*u;continue}let f=u/c;i[t]=i[n]+r*f,i[t+1]=i[n+1]+a*f,i[t+2]=i[n+2]+o*f}e.sample(t.u,t.v,m);for(let n=1;n<10;n++){let s=3*n;if(!t.free&&Math.hypot(i[s]-m[0],i[s+2]-m[2])<t.mouth*.7)continue;let l=e.height(i[s],i[s+2])+.22*t.R;if(i[s+1]<l&&(i[s+1]=l,o[s+1]=l,o[s]+=(i[s]-o[s])*.6,o[s+2]+=(i[s+2]-o[s+2])*.6),n%2==0||i[s+1]>l+.05||!a.trail)continue;let u=Math.hypot(i[s]-r.mark[2*n],i[s+2]-r.mark[2*n+1]);u<.09||(r.mark[2*n]=i[s],r.mark[2*n+1]=i[s+2],u<1&&r.volume>.002&&(r.volume-=a.trail(i[s],i[s+2],Math.min(9e-4,.2*r.volume),-.35+.8*rv(n+t.seed,c),.22)))}t.alive&&r.volume<.07*t.total&&t.guts>.6*t.total&&(r.volume+=I(t,3,.006*t.total*n))}function se(e){let t=e.x;for(let n=0;n<18;n++){if(!j(e,n))continue;let r=T(e,n)[1],i=b(e,n);for(let a=n+2;a<20;a++){if(!j(e,a))continue;let o=b(e,a),s=e.arc[a]-e.arc[n];if(a<=r&&s<1.35*(i+o))continue;let c=3*n,l=3*a,u=t[l]-t[c],d=t[l+1]-t[c+1],f=t[l+2]-t[c+2],p=a<=r?.92*(i+o):Math.min(.92*(i+o),s+.08),m=Math.hypot(u,d,f);if(m>=p)continue;let h=Math.hypot(u,f);if(h<1e-5)continue;let g=Math.min(.5*p,(p-m)*.3)/h;t[c]-=u*g,t[c+2]-=f*g,t[l]+=u*g,t[l+2]+=f*g}}}function ce(e,t,n,r,i){let a=e.x,o=e.body.prev,[s,c]=T(e,t),l=(t,n)=>{let r=3*t,i=3*n,o=a[r]-a[i],l=a[r+2]-a[i+2],u=e.rest[Math.min(t,n)],d=Math.hypot(o,l)||1e-6,f=u/d;(d>u*1.05||d<u*.6)&&(a[r]=a[i]+o*f,a[r+2]=a[i+2]+l*f);let p=2*n-t;if(p<s||p>c)return;let m=a[r]-a[3*p],h=a[r+2]-a[3*p+2],g=Math.hypot(m,h),_=.875*Math.abs(e.arc[p]-e.arc[t]);g>1e-5&&g<_&&(a[r]+=m/g*(_-g)*.7,a[r+2]+=h/g*(_-g)*.7)};a[3*t]=n,a[3*t+1]=r,a[3*t+2]=i,o[3*t]=n,o[3*t+1]=r,o[3*t+2]=i;for(let e=t-1;e>=s;e--)l(e,e+1);for(let e=t+1;e<=c;e++)l(e,e-1)}let le=null,ue=0;function de(e,t,n=.05){let r=null,i=n;for(let n of d)for(let a=0;a<20;a++){if(!j(n,a))continue;let o=Math.hypot(n.x[3*a]-e,n.x[3*a+2]-t)-b(n,a);o<i&&(i=o,r={m:n,k:a})}return r}function fe(e){let t=e.graze;if(!t)return;let r=3*t.k;n.down&&t.stroke===ue&&Math.hypot(n.x-e.x[r],n.z-e.x[r+2])<2*e.R+.4||(e.graze=null,e.stroke!==t.stroke&&(e.stroke=t.stroke,e.cutAt=t.arc,L(e,t.k,`slit`,.55,.6,t.dx,1,t.dz,{arc:t.arc,tilt:t.tilt,half:t.half,emit:3})))}let J={m:null,k:0,room:0},pe=!1;for(let e of d)ee(e);return{list:d,pieces:[],bits:f,step:function(i){c+=i;let o=n.down&&!pe;o&&ue++,pe=n.down,function(t){if(n.type!==`fingers`||!n.down){n.pinch=null;return}if(t){let e=de(n.x,n.z,.45);n.pinch=e?{m:e.m,k:e.k,gap:6,y:0}:null}let r=n.pinch;r&&(j(r.m,r.k)?(r.gap=2*(r.m.radius[r.k]*(1-.95*n.force)-.07),r.y=e.height(n.x,n.z)-.35):n.pinch=null)}(o);for(let e of d){if(e.since+=i,e.body.gone)continue;let t=Math.exp(-i*(e.alive?9:1.2));for(let n=0;n<20;n++)e.press[n]*=t;if(e.free)for(let[t,n]of e.runs)n===v4&&e.alive&&n-t>=3&&e.arc[n]-e.arc[t]>=.25*e.length?H(e,i,t):U(e,i,t,n);else{te(e,i);for(let[t,n]of e.runs)n<e.base&&U(e,i,t,n)}W(e)}(function(){if(n.type!==`needle`||!n.down){le=null;return}if(!le){let t=de(n.x,n.z);if(t){if(n.y>t.m.x[3*t.k+1]+.4*b(t.m,t.k))return;L(t.m,t.k,`hole`,.2,.6,.4*(s()-.5),1,.4*(s()-.5)),le=t;return}for(let t of d){if(t.free||(e.sample(t.u,t.v,m),Math.hypot(n.x-m[0],n.z-m[2])>t.mouth+.04||n.y>m[1]+.03))continue;let r=Math.min(18,t.base+1);L(t,r,`hole`,.2,.6,.2*(s()-.5),1,.2*(s()-.5)),le={m:t,k:r}}return}let{m:t,k:r}=le;j(t,r)&&(t.alive&&(t.arousal=1),ce(t,r,n.x,Math.max(e.height(n.x,n.z)+.5*b(t,r),n.y),n.z))})(),function(t){let r=n.pinch;if(!r||n.gap>r.gap+.5)return;let{m:i,k:a}=r;i.alive&&(i.arousal=1),ce(i,a,n.x,e.height(n.x,n.z)+.85*b(i,a),n.z);for(let e=Math.max(0,a-1);e<=Math.min(v4,a+1);e++)j(i,e)&&(i.press[e]=Math.max(i.press[e],(e===a?.9:.5)*x4(.1,.8,n.force)));n.force>.57&&z(i,t*(n.force-.57)*12,a)}(i);for(let e of d)e.body.gone||se(e);(function(){for(let e=0;e<d.length;e++){let t=d[e];for(let n=e+1;n<d.length;n++){let e=d[n];if(Math.hypot(t.x[30]-e.x[30],t.x[32]-e.x[32])>t.length+e.length+.7)continue;let r=t.x,i=e.x;for(let n=0;n<20;n++)if(j(t,n))for(let a=0;a<20;a++){let o=3*n,s=3*a,c=i[s]-r[o],l=i[s+2]-r[o+2],u=.85*(t.radius[n]+e.radius[a]),d=Math.hypot(c,l);if(d>=u||d<1e-5||!j(e,a))continue;let f=(u-d)/d*.2;r[o]-=c*f,r[o+2]-=l*f,i[s]+=c*f,i[s+2]+=l*f}}}})(),function(i){let a=n.type===`gauze`&&n.down&&n.press>.3,o=n.down&&(n.type===`loop`||n.type===`fingers`);for(let s=f.length-1;s>=0;s--){let c=f[s],l=(c.type===1?.14:.55)*c.r,d=c.x,p=c.y,m=c.z;c.rest||(c.vy-=260*i,c.x=b4(c.x+c.vx*i,-6.8,6.8),c.y+=c.vy*i,c.z=b4(c.z+c.vz*i,-6.8,6.8));let h=e.height(c.x,c.z)+l;!c.rest&&c.y<=h&&(c.rest=!0,c.vx=c.vy=c.vz=0),c.rest&&(c.y=h),o&&(_[0]=c.x,_[1]=c.y,_[2]=c.z,t.collide(_,0)&&(c.x=_[0],c.z=_[2],c.y=Math.max(h,Math.min(c.y,_[1])),c.turn+=3*(c.x-d+c.z-m))),a&&t.solidAt(c.x,c.z)<=c.y+c.r+.05?(r.deposit(c.x-n.x,c.z-n.z,.2*c.r**3,.1,.5),f.splice(s,1),u++):Math.abs(c.x-d)+Math.abs(c.y-p)+Math.abs(c.z-m)>.002&&u++}}(i);for(let e of d)e.body.gone||(fe(e),re(e,i),G(e,i),K(e,i),ae(e,i),oe(e,i),ie(e),e.alive||(e.arousal=Math.max(0,e.arousal-i*.7)));for(let t of d){if(!t.free)continue;e.sample(t.u,t.v,t.hole??=[0,0,0]);let n=.7*t.r0;if(Math.abs(t.r-n)<.002)continue;let r=Math.min(1,i*.9);t.r+=(n-t.r)*r,t.lip+=(.55-t.lip)*r,t.stamp++,Math.abs(t.r-(t.stirred??t.r0))>.02&&(t.stirred=t.r,a.stir?.())}},slice:function(t,n,r,i,a){let o=r-t,s=i-n,c=o*o+s*s;if(c<1e-8)return 0;let l=0,u=Math.sqrt(c),f=o/u,p=s/u;for(let u of d){let d=u.x,h=e=>!u.off[e]&&(u.free||e<u.base||k(u,e)),g=!1,_=null;for(let e=0;e<_4;e++){if(!u.links[e]||!h(e)||!h(e+1)||u.arc[e+1]-u.arc[e]<1e-6)continue;let t=3*e,n=t+3,o=d[n]-d[t],s=d[n+2]-d[t+2],c=o*o+s*s||1e-9,l=b4(((r-d[t])*o+(i-d[t+2])*s)/c,0,1),m=Math.hypot(d[t]+o*l-r,d[t+2]+s*l-i),g=b(u,e);m>.8*g||a>d[t+1]+.5*g||_&&m>=_.off||(_={i:e,off:m,r:g,arc:u.arc[e]+(u.arc[e+1]-u.arc[e])*l,along:(f*o+p*s)/Math.sqrt(c),tx:o/Math.sqrt(c),tz:s/Math.sqrt(c)})}if(_&&Math.abs(_.along)>.87){let e=u.slit;if(e?.stroke===ue){e.from=Math.min(e.from,_.arc),e.to=Math.max(e.to,_.arc);let t=e.cut,n=(e.to-e.from)/2+.05;Math.abs(n-t.half)>.02&&(t.half=n,t.arc=(e.from+e.to)/2,t.k=Math.round(A(u,t.arc)),t.open=1,F(u,t.k,I(u,t.k,u.total*.012),.6,t.dx,t.dy,t.dz),D(u))}else u.stroke!==ue&&L(u,Math.round(A(u,_.arc)),`slit`,1,.6,-_.tz*.4,1,_.tx*.4,{arc:_.arc,tilt:Math.PI/2,half:.08,emit:5})&&(u.stroke=ue,u.cutAt=_.arc,l++,u.slit={stroke:ue,from:_.arc,to:_.arc,cut:u.cuts.find(e=>e.arc===_.arc)});continue}let v=-1,y=1/0;for(let e=0;e<_4;e++){if(!u.links[e]||!h(e)||!h(e+1))continue;let c=3*e,l=c+3;if(a>Math.max(d[c+1],d[l+1])+.3*b(u,e)||!T4(t,n,r,i,d[c],d[c+2],d[l],d[l+2]))continue;let f=Math.hypot((d[c]+d[l]-t-r)/2,(d[c+2]+d[l+2]-n-i)/2),p=d[l]-d[c],m=d[l+2]-d[c+2],g=p*s-m*o,_=Math.abs(g)>1e-9?b4(((t-d[c])*s-(n-d[c+2])*o)/g,.001,.999):.5;f<y&&(y=f,v=e+_)}if(v>=0){let e=v|0,t=u.arc[e]+(u.arc[e+1]-u.arc[e])*(v-e);!(u.stroke===ue&&Math.abs(t-u.cutAt)<4*u.step)&&B(u,v,f,p)&&(u.stroke=ue,u.cutAt=t,l++),g=!0}if(g)continue;if(_&&u.stroke!==ue){let e=b4(1-_.off/(.8*_.r),.2,1),t=-p*_.tx+f*_.tz;u.graze={k:Math.round(A(u,_.arc)),arc:_.arc,stroke:ue,dx:-p*.5,dz:f*.5,tilt:Math.atan2(_.along*Math.sign(t||1),Math.abs(t)),half:u.R*(.35+.8*e)}}if(u.free||u.stroke===ue)continue;e.sample(u.u,u.v,m);let x=b4(((m[0]-t)*o+(m[2]-n)*s)/c,0,1);if(Math.hypot(t+o*x-m[0],n+s*x-m[2])>=u.mouth||a>=m[1]+.05)continue;let S=Math.min(18,u.base+1);L(u,S,`slit`,.95,.6,-p*.5,1,f*.5,{emit:5})&&(u.stroke=ue,u.cutAt=u.arc[S],l++)}return l},surface:y,collide:function(e,t,n,r){for(let n of d){let i=n.hole;if(!i)continue;let a=e[t]-i[0],o=e[t+2]-i[2],s=Math.hypot(a,o);if(s>n.r*pv.reach+.2||s<.3*n.r||e[t+1]>i[1]+.3||e[t+1]<i[1]-.25)continue;let c=Math.min(.004,s-.3*n.r)/s;return e[t]-=a*c,e[t+2]-=o*c,r&&(r[t]-=a*c,r[t+2]-=o*c),!0}for(let i of d){let a=i.x;for(let[o,s]of i.runs){let c=3*(o+s>>1),l=(i.arc[s]-i.arc[o])*.75+i.R+.2;if(!(Math.abs(e[t]-a[c])>l||Math.abs(e[t+2]-a[c+2])>l))for(let c=o;c<=s;c++){if(!i.free&&c>=i.base&&!k(i,c))continue;let l=3*c,u=e[t]-a[l],d=e[t+1]-a[l+1],f=e[t+2]-a[l+2],p=b(i,c)*(.6+.4*b4(i.fill[c],0,1))+.04,m=Math.hypot(u,d,f),h,g;if(!(m>=p+.18||m<1e-5)){if(m<p){let e=u,t=f,r=Math.hypot(e,t);if(r<.04){let i=3*Math.max(o,c-1),l=3*Math.min(s,c+1),u=a[l]-a[i],d=a[l+2]-a[i+2],f=n&1?1:-1;e=-d*f,t=u*f,r=Math.hypot(e,t)||1}let i=Math.min(.06,(p-m)*.7)/r;h=e*i,g=t*i}else{let e=Math.hypot(u,f);if(m-p<.02||e<1e-4)continue;let t=Math.min(.0022,(m-p)*.09)/e;h=-u*t,g=-f*t}return e[t]+=h,e[t+1]+=0,e[t+2]+=g,r&&(r[t]+=h,r[t+1]+=0,r[t+2]+=g),!0}}}}return!1},swell:function(e,t){let n=14/(t-1),r=(r,i,a,o)=>{let s=2.2*o,c=Math.max(1,Math.ceil((r-s+7)/n)),l=Math.min(t-2,Math.floor((r+s+7)/n)),u=Math.max(1,Math.ceil((i-s+7)/n)),d=Math.min(t-2,Math.floor((i+s+7)/n));for(let s=u;s<=d;s++){let u=s*n-7-i;for(let i=c;i<=l;i++){let c=i*n-7-r,l=a*Math.exp(-(c*c+u*u)/(o*o)),d=s*t+i;l>e[d]&&(e[d]=l)}}};for(let e of d){let t=e.free?.3+.7*Math.exp(-e.since/5):1-.4*e.out/e.length;r(e.u,e.v,(.09+.1*e.size)*t,.38+.34*e.size);let n=e.free?0:x(e);if(n>.05){let i=.2+.2*e.size,a=i*Math.sin(c*(3+6*n)+e.seed);r(e.u+Math.cos(e.lean+1.8)*a+.8*i*Math.cos(e.lean+3.1),e.v+Math.sin(e.lean+1.8)*a+.8*i*Math.sin(e.lean+3.1),(.1+.11*e.size)*n*t,.22+.2*e.size)}}},under:function(t,n,r=.12){let i=null;for(let a of d){for(let e=0;e<20;e++){if(a.off[e]||!a.free&&e>=a.base&&!k(a,e))continue;let o=3*e,s=b(a,e);Math.hypot(a.x[o]-t,a.x[o+2]-n)>s+r||(i===null||a.x[o+1]+s>i)&&(i=a.x[o+1]+s)}a.free||(e.sample(a.u,a.v,m),Math.hypot(m[0]-t,m[2]-n)<a.mouth&&(i===null||m[1]>i)&&(i=m[1]))}return i},touched:function(e,t,n){for(let r of d){let i=r.x;if(!(r.body.gone||Math.abs(e-i[30])>r.length+.4||Math.abs(n-i[32])>r.length+.4))for(let a=0;a<20;a++){if(r.off[a]||!r.free&&a>=r.base&&!k(r,a))continue;let o=3*a;if(!(Math.hypot(e-i[o],t-i[o+1],n-i[o+2])>b(r,a)+.11)&&(J.m=r,J.k=a,J.room=.02*r.radius[a]*r.step/.03-r.coat[a],J.room>1e-6))return J}}return null},hollow:function(e,t){let n=0;for(let r of d){if(!r.free)continue;let i=Math.hypot(e-r.u,t-r.v)/r.r;if(i>=pv.reach)continue;let a=-mv(i)*r.r*r.lip;i<1&&(a-=(r.depth-pv.depth*r.r*r.lip)*Math.min(1,9*(1-i))),n=Math.min(n,a)}return n},get bitsVersion(){return u},get coatVolume(){let e=0;for(let t of d)for(let n=0;n<20;n++)e+=t.coat[n];return e},reveal(){},prick(){},nicked(){},pressed(){return!1},covers(e,t){return!!(le||((e,t)=>d.find(n=>!n.free&&Math.hypot(n.u-e,n.v-t)<n.mouth+.06))(e,t)||de(n.x,n.z))},get skewered(){return!!le&&!le.m.free},get extracted(){return d.filter(e=>e.free).length},get popped(){return l},get dead(){return d.filter(e=>!e.alive).length},get guts(){let e=0,t=0;for(let n of d)e+=w(n),t+=n.total;return{left:e,total:t}},get time(){return c},spasm:x,thick:b,sever:B}}var e3=.007,t3=.035,n3=.2,r3=.0025,i3=320,a3=(e,t,n)=>Math.max(t,Math.min(n,e));function o3(e,t){let n=1,r=0,i=0;for(let a=0;a<e.n;a++){let o=3*Math.max(0,a-1),s=3*Math.min(e.n-1,a+1),c=e.x[s]-e.x[o],l=e.x[s+1]-e.x[o+1],u=e.x[s+2]-e.x[o+2],d=Math.hypot(c,l,u);d<1e-5&&(c=0,l=-1,u=0,d=1),c/=d,l/=d,u/=d;let f=n*c+r*l+i*u,p=n-c*f,m=r-l*f,h=i-u*f,g=Math.hypot(p,m,h);g<.001&&(p=-c*u,m=-l*u,h=1-u*u,g=Math.hypot(p,m,h)||1),n=p/g,r=m/g,i=h/g;let _=9*a;t[_]=c,t[_+1]=l,t[_+2]=u,t[_+3]=n,t[_+4]=r,t[_+5]=i,t[_+6]=r*u-i*l,t[_+7]=i*c-n*u,t[_+8]=n*l-r*c}return t}var s3=4/48,c3=s3*s3*.22,l3=2,u3=12e5,d3=(e,t,n)=>Math.max(t,Math.min(n,e));function f3(e,t,n,r){let i=Math.atan2(n,t),a=e.sac.rx*(.82+.3*rv(Math.cos(i)*2.3+7,Math.sin(i)*2.3+2)),o=Math.hypot(t,n)/a,s=e.sac.y+e.sac.ry,c=1+.45*(rv(t*3.4+1,n*3.4+5)-.5)+.2*(rv(t*9,n*9)-.5);return{rim:a,q:o,ceil:s,floor:s-(o<1?2*e.sac.ry*r*Math.sqrt(1-o*o)*c:0)}}var p3=30,m3=(e,t,n)=>Math.max(t,Math.min(n,e)),h3=(e,t,n)=>{let r=m3((n-e)/(t-e),0,1);return r*r*(3-2*r)},g3=.18,_3={loop:`Unna loop`,fingers:`Fingers`,needle:`Needle`,scalpel:`Scalpel`,gauze:`Gauze`},v3=(e,t)=>Math.max(-t,Math.min(t,e));function y3(e=`pustule`,t={}){let n=function(e,t){let n=c0[e];if(!n)throw RangeError(`Unknown specimen `+e);let r=t.seed??0,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,a=Math.max(.8,Math.min(1.14,t.scale??(r?.82+.32*i():1))),o=p2(t.maturity??(r?.16+.84*i():n.maturity)),s=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t*a])),c=n.paste?[{...n.paste,clear:.2},dy.yellow]:py(t.seed??0,t.pus);return{...n,name:e,scale:a,maturity:o,pus:c,sac:s(n.sac),dome:s(n.dome),channel:n.channel*a,orifice:n.orifice*a,volume:n.volume*a**3}}(e,t),r=function(e){let t=e.layers,n=t.length,r=o0*n*o0,i=new Float64Array(o0);for(let e=0;e<o0;e++)i[e]=l0(e/26*2-1);let a=(e,t,r)=>(r*n+t)*o0+e,o=new Float64Array(r*3),s=new Float64Array(r*3),c=new Float64Array(r*3),l=new Float32Array(r),u=new Float32Array(r),d=new Float32Array(r),f=new Float32Array(r),p=new Float32Array(r),m=new Float32Array(r),h=new Float32Array(r),g=new Float32Array(729),_=new Float64Array(729),v=t.map((e,n)=>n?(e-t[n-1])*.24:0),y=t.map(e=>t[0]+.24*(e-t[0])),{sac:b}=e,x=1,S=(e,t,n,r=1)=>(e*e+n*n)/(b.rx*b.rx)+(t-b.y)**2/(b.ry*b.ry)<r*r;for(let r=0;r<o0;r++)for(let o=0;o<o0;o++){let s=i[o]*i[o]+i[r]*i[r],p=s/e.dome.r**2;for(let m=0;m<n;m++){let n=a(o,m,r),g=n*3,_=Math.max(0,1+t[m]/Math.max(1.6,-b.y));u[n]=e.dome.h*Math.exp(-p*p)*_,f[n]=.28*Math.exp(-2.2*p)*_**2,d[n]=.42*Math.exp(-.5*p)*Math.max(0,1+t[m]/3),h[n]=.62*Math.exp(-((s/5.3)**1.6))*Math.max(0,1+t[m]/3),c[g]=i[o],c[g+1]=t[m]+u[n],c[g+2]=i[r],l[n]=m===0||o===0||o===26||r===0||r===26?0:1}}o.set(c),s.set(c);let C=[],w=[],T=[],E=[],D=(e,t,n)=>{(l[e]||l[t])&&(C.push(e*3),w.push(t*3),E.push(n),T.push(Math.hypot(c[e*3]-c[t*3],c[e*3+1]-c[t*3+1],c[e*3+2]-c[t*3+2])))},O=[],k=[],A=[],j=[],M=[],N=0;for(let r=0;r<o0;r++)for(let o=0;o<n;o++)for(let s=0;s<o0;s++){let l=t[o]>-e.epi-.01,u=t[o]>-e.dermis,d=l?.55:u?.36:.13,f=l?.3:u?.2:.07,p=S(i[s],t[o],i[r])?.35:1,m=a(s,o,r);s<26&&D(m,m+1,d*p),o<n-1&&D(m,m+o0,d*p),r<26&&D(m,m+o0*n,d*p);let h=Math.hypot(i[s],i[r]);if(o<n-1&&o>0&&s>0&&r>0&&s<26&&r<26){let e=(t[o]+t[o+1])/2,n=(h-b.rx)/(.52+.4*b.ry),a=(e-b.y*.55)/(.47+b.ry),d=Math.exp(-n*n-a*a);if(d>.08){let e=d*(i[s+1]-i[s-1])*(i[r+1]-i[r-1])*(t[o+1]-t[o]),n=c[(m+o0)*3+1]-c[m*3+1];j.push({n:m,weight:e,inv:1/n,modulus:l?220:u?155:35}),N+=e}}if(o===n-1&&h<e.dome.r*.85)for(let e of[1,o0*n]){let t=m*3,n=(m+e)*3;M.push({a:t,b:n,inv:1/Math.hypot(c[n]-c[t],c[n+1]-c[t+1],c[n+2]-c[t+2])})}if(s<26&&o<n-1&&r<26){let n=[];for(let e=0;e<8;e++)n.push(a(s+(e&1),o+(e>>1&1),r+(e>>2))*3);for(let e=0;e<4;e++)D(n[e]/3,n[7-e]/3,f*p);let c=(i[s]+i[s+1])/2,l=(t[o]+t[o+1])/2;S(c,l,(i[r]+i[r+1])/2,1.12)&&k.push(A.length),O.push(...n),A.push(l>-e.dermis?.55:.3)}}let P=Int32Array.from(C),F=Int32Array.from(w),I=Float32Array.from(T),L=Float32Array.from(E),R=Int32Array.from(O),z=Int32Array.from(k),B=Float32Array.from(A),ee=Float64Array.from(P,e=>l[e/3]),V=Float64Array.from(F,e=>l[e/3]),te=ee.map((e,t)=>1/(e+V[t])),H=Float64Array.from(I,e=>1/e),ne=B.length,U=new Float32Array(ne),W=new Float32Array(ne),re=new Float64Array(12);function G(e,t){let n=e*8,r=R[n],i=R[n+1],a=R[n+2],s=R[n+3],c=R[n+4],u=R[n+5],d=R[n+6],f=R[n+7],p=o[f]-o[r],m=o[d]-o[i],h=o[u]-o[a],g=o[c]-o[s],_=o[f+1]-o[r+1],v=o[d+1]-o[i+1],y=o[u+1]-o[a+1],b=o[c+1]-o[s+1],x=o[f+2]-o[r+2],S=o[d+2]-o[i+2],C=o[u+2]-o[a+2],w=o[c+2]-o[s+2],T=(p-m+h-g)*.25,E=(_-v+y-b)*.25,D=(x-S+C-w)*.25,O=(p+m-h-g)*.25,k=(_+v-y-b)*.25,A=(x+S-C-w)*.25,j=(p+m+h+g)*.25,M=(_+v+y+b)*.25,N=(x+S+C+w)*.25,P=k*N-A*M,F=A*j-O*N,I=O*M-k*j,L=T*P+E*F+D*I;if(!t||Math.abs(L-W[e])<2e-4*U[e])return L;let z=M*D-N*E,ee=N*T-j*D,V=j*E-M*T,te=E*A-D*k,H=D*O-T*A,ne=T*k-E*O,G=0;for(let e=0;e<4;e++){let t=R[n+e],r=R[n+7-e],i=e&1?-1:1,a=e&2?-1:1,o=i*P+a*z+te,s=i*F+a*ee+H,c=i*I+a*V+ne;re[e*3]=o,re[e*3+1]=s,re[e*3+2]=c,G+=(l[t/3]+l[r/3])*(o*o+s*s+c*c)}if(G<1e-9)return L;let K=4*B[e]*(L-W[e])/G;for(let e=0;e<4;e++){let t=R[n+e],r=R[n+7-e],i=K*l[t/3],a=K*l[r/3],s=re[e*3],c=re[e*3+1],u=re[e*3+2];o[t]+=i*s,o[t+1]+=i*c,o[t+2]+=i*u,o[r]-=a*s,o[r+1]-=a*c,o[r+2]-=a*u}return L}for(let e=0;e<ne;e++)W[e]=U[e]=G(e,!1);let K=0;for(let e of z)K+=U[e],B[e]=.12;function ie(e,t){let n=c[t]-c[e],r=c[t+2]-c[e+2],i=o[t]-o[e]-n,a=o[t+2]-o[e+2]-r,s=i*i+a*a,u=(n*n+r*r)*.14;if(s<=u)return;let d=l[e/3],f=l[t/3],p=(1-Math.sqrt(u/s))/(d+f);o[e]+=i*p*d,o[e+2]+=a*p*d,o[t]-=i*p*f,o[t+2]-=a*p*f}let q={spec:e,N:o0,NY:n,X:i,Y:t,pos:o,rest:c,w:l,id:a,count:r,marks:g,strain:0,volumeRatio:1,stress:0,stretch:0,edema:0,inflation:0,inflammation:0,swelling:0,slack:0,setFill(e){x=.08+.92*e},step(e,t,i=1/180){let b=.3+.7*e,S=1-Math.exp(-i/1.7),C=Math.exp(-i*36),w=26*i;for(let e=0,t=0;t<r;t++,e+=3){if(!l[t])continue;let n=u[t]*(x-1)+q.edema*d[t]+q.inflation*f[t]+q.swelling*h[t]*(1-.72*q.slack);p[t]+=S*((o[e+1]-c[e+1]-n)*.35-p[t]);let r=m[t]=n+p[t];for(let t=0;t<3;t++){let n=Math.max(-w,Math.min(w,(o[e+t]-s[e+t])*C));s[e+t]=o[e+t],o[e+t]+=n+(c[e+t]-o[e+t])*.012}o[e+1]-=r*.988}for(let e=0,t=P.length;e<t;e++){let t=P[e],n=F[e],r=o[n]-o[t],i=o[n+1]-o[t+1],a=o[n+2]-o[t+2],s=Math.sqrt(r*r+i*i+a*a)||1e-6,c=s-I[e],l=c*H[e],u=L[e]*(1+4*l*l);u>.92&&(u=.92);let d=u*c*te[e]/s,f=d*ee[e],p=d*V[e];o[t]+=r*f,o[t+1]+=i*f,o[t+2]+=a*f,o[n]-=r*p,o[n+1]-=i*p,o[n+2]-=a*p}for(let e=0;e<r;e++)o[e*3+1]+=m[e];for(let e of z)W[e]=U[e]*b;for(let e=0;e<ne;e++)G(e,!0);for(let e=1;e<26;e++)for(let t=1;t<26;t++){let r=a(t,n-1,e)*3;ie(r,r+3),ie(r,r+81*n),t===1&&ie(r,r-3),e===1&&ie(r,r-81*n),_[e*o0+t]=o[r+1]}for(let e=25;e>0;e--)for(let t=25;t>0;t--){let r=a(t,n-1,e)*3;ie(r,r-3),ie(r,r-81*n)}t&&t(o,l);let T=Math.exp(-i/22),E=0;for(let e=1;e<26;e++)for(let t=1;t<26;t++){let r=e*o0+t,s=a(t,n-1,e),c=Math.max(0,_[r]-o[s*3+1]);for(let e=n-1,t=s*3+1;e>1;e--,t-=81){let n=o[t]-v[e];o[t-81]=Math.max(y[e-1],Math.min(n,o[t-81]))}let l=Math.min(1,c*18);g[r]=Math.min(1,g[r]*T+i*l*.72),E+=l*d[s]}q.edema+=i*(Math.min(1,E/7)*.085+q.inflammation*.55)*(1-q.edema),q.edema*=Math.exp(-i/17),function(e){let t=0,n=0,r=0;for(let e of z)t+=G(e,!1);for(let e=0;e<j.length;e++){let{n:t,weight:r,inv:i,modulus:a}=j[e],s=o[(t+o0)*3+1]-o[t*3+1]-(m[t+o0]-m[t]),c=Math.min(.85,Math.max(0,1-s*i));n+=r*a*c*(1+4*c*c)}for(let e=0;e<M.length;e++){let{a:t,b:n,inv:i}=M[e],a=o[n]-o[t],s=o[n+1]-o[t+1],c=o[n+2]-o[t+2],l=Math.max(0,Math.sqrt(a*a+s*s+c*c)*i-1);r+=l*l}q.volumeRatio=t/K,q.strain=e-q.volumeRatio,q.stress=n/N,q.stretch=Math.sqrt(r/M.length)}(b)},weights(e,n,r){let o=(e,t)=>{let n=0;for(;n<e.length-2&&t>e[n+1];)n++;return[n,Math.min(1,Math.max(0,(t-e[n])/(e[n+1]-e[n])))]},[s,c]=o(i,e),[l,u]=o(t,n),[d,f]=o(i,r),p=[],m=[];for(let e=0;e<8;e++)p.push(a(s+(e&1),l+(e>>1&1),d+(e>>2))*3),m.push((e&1?c:1-c)*(e&2?u:1-u)*(e&4?f:1-f));return{n:p,f:m}},map(e,r,s,c){let l=0,u=0,d=0;for(;l<25&&e>i[l+1];)l++;for(;u<n-2&&r>t[u+1];)u++;for(;d<25&&s>i[d+1];)d++;let f=Math.min(1,Math.max(0,(e-i[l])/(i[l+1]-i[l]))),p=Math.min(1,Math.max(0,(r-t[u])/(t[u+1]-t[u]))),m=Math.min(1,Math.max(0,(s-i[d])/(i[d+1]-i[d]))),h=a(l,u,d)*3,g=h+81,_=h+o0*n*3,v=g+o0*n*3;for(let e=0;e<3;e++){let t=(o[h+e]*(1-f)+o[h+e+3]*f)*(1-p)+(o[g+e]*(1-f)+o[g+e+3]*f)*p,n=(o[_+e]*(1-f)+o[_+e+3]*f)*(1-p)+(o[v+e]*(1-f)+o[v+e+3]*f)*p;c[e]=t*(1-m)+n*m}return c},insideSac:S};return q}(n),i=u0(r),a=f2(n.pus);r.step(1,null),i.update();let o={open:n.open,orifice:n.open?n.orifice:0,torn:!1,internal:!1,spread:0,stretch:0,damage:0,pain:0,edema:0,leaked:0,left:n.volume,P:0,emitted:0,debt:0,plugged:!!n.comedo,bed:0,tb:null,bleed:0,blood:0,bloodDebt:0,cavity:1,trauma:0,lanced:!1},s={type:`loop`,x:2.5,z:0,force:.55,down:!1,y:2,gap:6,press:0,reaction:0,load:0,cover:0,absorbed:0,absorbedBlood:0,pinch:null},c={angle:0,cut:null,speed:0},l=function(e,t,n){let{N:r,NY:i,X:a,id:o,rest:s,spec:c}=e,l=a.map((e,t)=>t&&t<r-1?(a[t+1]-a[t-1])*.5:0),u=n,d=u.gap,f=u.x,p=u.z;function m(e,t){let n=e-u.x,r=t-u.z;if(u.type===`loop`){if(Math.abs(r)>_v.R+2||n>_v.R+2||n<-6.5)return 1/0;let e=Math.sqrt(n*n+r*r)-_v.R,t=Math.abs(e),i=e>0?wv:Sv,a=e>0?Tv:Cv,o=t<i*a?u.y-Math.sqrt(xv*xv-t*t):u.y-a+i*(t-i*a);if(n>=-_v.R||Math.abs(r)>1.6)return o;let s=Math.min(1,(-n-_v.R)/(3.2-_v.R)),c=Math.max(0,(-n-3.2)/2.8),l=cy((-n-2.9)/.6,0,1),d=.9*s+1.9*c,f=xv+(.36-xv)*l+.25*c,p=Math.abs(r-.2*c),m=f*.74,h=p<m?-Math.sqrt(f*f-p*p):(p-m)*1.1-f*.673;return Math.min(o,u.y+d+h*(1.13+.09*l))}if(u.type===`fingers`){let[e,t]=yv(u.yaw||0,n,r),i=sy(Math.abs(e)-(u.gap/2+vv*.8))+sy(t*.8);return i<Ev*Ev?u.y+vv-Math.sqrt(vv*vv-i):i<16?u.y+vv-ey+ty*(Math.sqrt(i)-Ev):1/0}if(u.type!==`gauze`)return 1/0;let i=ay(n,r);return i<3?u.y+oy(i):1/0}let h=u.x,g=u.y,_=u.z,v=u.gap,y=u.type;function b(e,t,n,r,i,a){let o=e[t]-n,s=e[t+2]-i,c=e[t+1]-r;if(u.type===`loop`){let n=_v.r+.09;if(Math.abs(c)>n)return!1;let r=Math.sqrt(o*o+s*s)||1e-6,i=r-_v.R,a=Math.sqrt(i*i+c*c);if(a>=n)return!1;if(a<1e-6)e[t+1]+=n;else{let l=n/a-1;e[t]+=o/r*i*l,e[t+2]+=s/r*i*l,e[t+1]+=c*l}return!0}let l=u.yaw||0,[d,f]=yv(l,o,s),p=d-(Math.sign(d)||1)*(a*.5+vv*.8),m=c-vv,h=Math.sqrt(p*p+m*m+sy(f*.8));if(h>=1.79)return!1;let g=1.79/(h||1e-6)-1,[_,v]=bv(l,p*g,f*g);return e[t]+=_,e[t+1]+=m*g,e[t+2]+=v,!0}return{move:function(e,t){let n=u.type===`loop`,r=u.type===`fingers`;if(r&&u.pinch&&u.down){u.load=0,u.y=ly(u.y,u.pinch.y,6,e),u.gap=ly(u.gap,u.pinch.gap,14,e);return}let i=n?1.1:r?5.4:1.4;if(u.load=u.down?i*u.force*u.press:0,u.down){let t=n?3.8:5,r=(u.load-u.reaction)/i,a=u.reaction<1e-5?-t:cy(-r*15,-t,t),o=Math.min(1.6,-c.layers[0]*.39);u.y=Math.max(-o+(n?_v.r:0),u.y+e*a)}else u.y=ly(u.y,t?5.7:1.65,8,e);if(r){let t=Math.max(0,(u.load-.35*u.reaction)/i);u.grip=u.down?Math.min(1,(u.grip??0)+(u.reaction>.05?e/3.5:0)):0;let n=3.6-2.7*t,r=Math.max(Math.min(n,1.95),n-1.8*u.force*u.grip);u.gap=ly(u.gap,u.down?r:6,u.down?3.8:12,e)}},ceiling:m,solidAt:function(e,t){let n=e-u.x,r=t-u.z;if(u.type===`loop`){let e=Math.abs(Math.sqrt(n*n+r*r)-_v.R);return e<xv?u.y-Math.sqrt(xv*xv-e*e):1/0}if(u.type===`fingers`){let[e,t]=yv(u.yaw||0,n,r),i=sy(Math.abs(e)-(u.gap/2+vv*.8))+sy(t*.8);return i<Ev*Ev?u.y+vv-Math.sqrt(vv*vv-i):1/0}return u.type===`gauze`&&ay(n,r)<ry*.5?u.y:1/0},project:function(e){let t=cy((u.gap-d)*.5,-.05,.05),n=cy(u.x-f,-.04,.04),h=cy(u.z-p,-.04,.04);d=u.gap,f=u.x,p=u.z;let g=0,_=0;if(u.type!==`needle`&&u.type!==`scalpel`)for(let d=1;d<r-1;d++)for(let f=1;f<r-1;f++){let p=o(f,i-1,d)*3,v=m(e[p],e[p+2]);if(e[p+1]<v-.003)continue;let y=Math.max(0,s[p+1]-v),b=315/-c.layers[0]*y*(1+.38*y*y),x=u.type===`loop`?Math.abs(Math.sqrt(sy(e[p]-u.x)+sy(e[p+2]-u.z))-_v.R):0,S=u.type===`loop`?cy((.32-x)/.14,0,1):u.type===`gauze`?cy(1-ay(e[p]-u.x,e[p+2]-u.z)/ry,0,1):1,C=b*l[f]*l[d]*S;g+=C;let w=sy(a[f])+sy(a[d]),T=Math.max(.42,c.sac.rx*.54);if(u.type!==`fingers`&&w<T*T&&(_+=C/(Math.PI*T*T)),u.type===`fingers`&&!u.pinch){let n=u.yaw||0,r=Math.sign(yv(n,e[p]-u.x,e[p+2]-u.z)[0])*t*.86;e[p]+=r*Math.cos(n),e[p+2]-=r*Math.sin(n)}u.pinch||(e[p]+=n*.52,e[p+2]+=h*.52);let E=Math.min(v,m(e[p],e[p+2]));for(let t=0;t<3;t++){let n=p-t*r*3;e[n+1]=Math.min(e[n+1],E-t*.08)}}u.reaction+=(g*.001-u.reaction)*.32,u.cover=_},trim:function(){if(u.type===`needle`||u.type===`scalpel`)return;let e=t.out,n=u.y-(u.type===`loop`?xv*1.13:0);for(let t=0;t<e.length;t+=3)e[t+1]>n&&(e[t+1]=Math.min(e[t+1],m(e[t],e[t+2])))},collide:function(e,t){if(u.type!==`loop`&&u.type!==`fingers`)return!1;let n=u.type===`fingers`,r=u.x-h,i=u.y-g,a=u.z-_,o=n?u.gap-v:0,s=Math.abs(r)+Math.abs(i)+Math.abs(a)+Math.abs(o)*.5,c=n?.6:.18;if(s<=c||s>6||y!==u.type||!u.down&&u.press<.3)return b(e,t,u.x,u.y,u.z,u.gap);let l=(n?6.5:_v.R+.4)+s;if(Math.abs(e[t]-u.x)>l||Math.abs(e[t+2]-u.z)>l)return!1;let d=!1,f=e[t],p=e[t+2];for(let n=1,l=Math.ceil(s/c);n<=l;n++){let s=n/l;b(e,t,h+r*s,g+i*s,_+a*s,v+o*s)&&(d=!0)}let m=d?Math.hypot(e[t]-f,e[t+2]-p):0;return m>.45&&(e[t]=f+(e[t]-f)*.45/m,e[t+2]=p+(e[t+2]-p)*.45/m),d},settled:()=>{h=u.x,g=u.y,_=u.z,v=u.gap,y=u.type}}}(r,i,s),u=iv(),d=function(){let e=function(){if(c4)return c4;let e=t4(E2());c4=new Float32Array(n4*n4);for(let t=0;t<n4;t++)for(let n=0;n<n4;n++){let r=e.at((n+.5)*r4,(t+.5)*r4);c4[t*n4+n]=.007*r.furrow+.0065*r.net}return c4}(),t=new Float32Array(n4*n4),n=new Float32Array(n4*n4),r=new Float32Array(n4*n4),i=new Float32Array(n4*n4),a=new Float32Array(n4*n4),o=new Float32Array(n4*n4),s=null,c=0,l=0,u=0,d={amount:new Float32Array(n4*n4),blood:new Float32Array(n4*n4),set:new Float32Array(n4*n4),dirt:new Float32Array(n4*n4)},f=new Float32Array(n4*n4),p=null,m=0,h=0,g=e=>Math.max(1,Math.min(382,e)),_=e=>Math.floor((e+7)/r4);function v(e,t,n,r){s?(s[0]=Math.min(s[0],e),s[1]=Math.min(s[1],t),s[2]=Math.max(s[2],n),s[3]=Math.max(s[3],r)):s=[e,t,n,r]}function y(e,a,o,s,c=0){let l=t[e]+a;l<=0||(n[e]+=(o-n[e])*a/l,r[e]+=(s-r[e])*a/l,i[e]+=(c-i[e])*a/l,t[e]=l)}let b=(e,t)=>g(_(t))*n4+g(_(e));return{amount:t,blood:n,set:r,dirt:i,depth:e,add:function(n,r,i,a,o=.1,s=0,c=0){let d=g(_(n-o)),f=g(_(n+o)),p=g(_(r-o)),m=g(_(r+o)),h=0,b=(e,t)=>Math.max(0,1-(((e+.5)*r4-7-n)**2+((t+.5)*r4-7-r)**2)/(o*o));for(let n=p;n<=m;n++)for(let r=d;r<=f;r++)h+=b(r,n)*+(t[n*n4+r]<.014+e[n*n4+r]);if(!h)return 0;let x=i/(h*i4),S=0;for(let n=p;n<=m;n++)for(let r=d;r<=f;r++){let i=n*n4+r,o=.014+e[i]-t[i];if(o<=0)continue;let l=Math.min(o,b(r,n)*x);y(i,l,a,s,c),S+=l*i4}return u+=S,S&&(v(d,p,f,m),l++),S},coat:function(e,t,n,r,i=.12,a=0,o=0){let s=g(_(e-i)),c=g(_(e+i)),l=g(_(t-i)),m=g(_(t+i)),{amount:v,blood:y,set:b,dirt:x}=d,S=(n,r)=>Math.max(0,1-(((n+.5)*r4-7-e)**2+((r+.5)*r4-7-t)**2)/(i*i)),C=0,w=0;for(let e=l;e<=m;e++)for(let t=s;t<=c;t++)v[e*n4+t]<.014&&(C+=S(t,e));if(!C)return 0;let T=n/(C*i4);for(let e=l;e<=m;e++)for(let t=s;t<=c;t++){let n=e*n4+t,i=Math.min(.014-v[n],S(t,e)*T);if(i<=0)continue;let s=v[n]+i;y[n]+=(r-y[n])*i/s,b[n]+=(a-b[n])*i/s,x[n]+=(o-x[n])*i/s,v[n]=s,f[n]=Math.max(f[n],s),w+=i*i4}return u+=w,w&&(p?(p[0]=Math.min(p[0],s),p[1]=Math.min(p[1],l),p[2]=Math.max(p[2],c),p[3]=Math.max(p[3],m)):p=[s,l,c,m],h++),w},step:function(u){(m+=u)>=.5&&(p&&function(e){let{amount:t,blood:n,set:r}=d,[i,a,o,s]=p;for(let c=a;c<=s;c++)for(let a=i;a<=o;a++){let i=c*n4+a;t[i]>1e-6&&(r[i]=Math.min(1,r[i]+e/(n[i]>.4?90:200)))}h++}(m),m=0),(c+=u)<a4||(s&&function(c){let[u,d,f,p]=s;u=g(u-1),d=g(d-1),f=g(f+1),p=g(p+1);let m=n4,h=n4,_=-1,v=-1;for(let e=d;e<=p;e++)for(let t=u;t<=f;t++)o[e*n4+t]=0;let y=[-1,1,-384,n4,-385,-383,383,385];for(let s=d;s<=p;s++)for(let l=u;l<=f;l++){let u=s*n4+l,d=t[u];if(d<=s4)continue;let f=(1-r[u])*(.03+.97*n[u]*n[u]);if(f<.02)continue;let p=d-e[u]*1.6,m=d-s4;for(let s=0;s<8;s++){let l=u+y[s],d=t[l],h=d>s4||a[l]>.4?0:Math.max(.001,o4-e[l]*.85),g=p-(d-e[l]*1.6)-h;if(g<=0)continue;let _=Math.min(m,g*(s<4?.13:.08)*f*Math.min(1,c/a4));if(_<=0)continue;m-=_,o[u]-=_;let v=_/(d+o[l]+_||1);n[l]+=(n[u]-n[l])*Math.min(1,v),r[l]+=(r[u]-r[l])*Math.min(1,v),i[l]+=(i[u]-i[l])*Math.min(1,v),o[l]+=_}}for(let e=Math.max(1,d-1);e<=Math.min(382,p+1);e++)for(let i=Math.max(1,u-1);i<=Math.min(382,f+1);i++){let s=e*n4+i;i>=u&&i<=f&&e>=d&&e<=p?t[s]+=o[s]:o[s]&&(t[s]+=o[s],o[s]=0),t[s]<=1e-6&&a[s]<=.02||(t[s]>.0015?a[s]+=(1-a[s])*Math.min(1,c/2.5):a[s]*=Math.exp(-c/40),t[s]>1e-6&&(r[s]=Math.min(1,r[s]+c/(n[s]>.4?38:120)*(t[s]<.006?2:1))),i<m&&(m=i),i>_&&(_=i),e<h&&(h=e),e>v&&(v=e))}s=_<0?null:[m,h,_,v],l++}(c),c=0)},wipe:function(o,s,c,m,b,x,S,C,w){let T=g(_(o-c)),E=g(_(o+c)),D=g(_(s-c)),O=g(_(s+c)),k=0,A=0,j=Math.hypot(m,b),M=Math.min(.85,j/r4*.5),N=Math.max(1,Math.min(8,Math.round(j/r4*2.5))),P=j?Math.round(m/j*N):0,F=j?Math.round(b/j*N):0,I=P>0?-1:1,L=F>0?-1:1;for(let o=L>0?D:O;o>=D&&o<=O;o+=L)for(let s=I>0?T:E;s>=T&&s<=E;s+=I){let c=o*n4+s;if(t[c]<=0||!C((s+.5)*r4-7,(o+.5)*r4-7))continue;let l=Math.max(0,t[c]-e[c]*(S?.2:.45)-3e-4)*(1-(S?.45:.7)*r[c]);if(S){let e=l*Math.min(1,x*9);t[c]-=e,k+=e*i4,A+=e*i4*n[c],w?.((s+.5)*r4-7,(o+.5)*r4-7,e*i4,n[c])}if(P||F){let l=g(o+F)*n4+g(s+P),u=Math.min(.03+e[l]-t[l],Math.max(0,t[c]-e[c]*.45)*M*(1-.8*r[c]));u>0&&l!==c&&(y(l,u,n[c],r[c],i[c]),t[c]-=u,a[l]=Math.max(a[l],.6))}}if(S&&p&&j>0){let{amount:e,blood:t}=d,n=j/(2*c)/3;for(let r=D;r<=O;r++)for(let i=T;i<=E;i++){let a=r*n4+i;if(e[a]<=1e-6||!C((i+.5)*r4-7,(r+.5)*r4-7))continue;let o=Math.min(e[a],f[a]*n);e[a]-=o,k+=o*i4,A+=o*i4*t[a],e[a]<f[a]*.04&&(k+=e[a]*i4,A+=e[a]*i4*t[a],e[a]=f[a]=0),w?.((i+.5)*r4-7,(r+.5)*r4-7,o*i4,t[a]),h++}}return u-=k,v(g(T+Math.min(0,P)),g(D+Math.min(0,F)),g(E+Math.max(0,P)),g(O+Math.max(0,F))),l++,[k,A]},inner:{...d,get box(){return p},get revision(){return h}},wetness:(e,t)=>a[b(e,t)],thickness:(e,n)=>t[b(e,n)],get box(){return s},get revision(){return l},get volume(){return u}}}(),f=function(){let e=2304,t=new Float32Array(e),n=new Float32Array(e),r=new Float32Array(e),i=new Float32Array(e);for(let e=0,t=0;e<48;e++)for(let n=0;n<48;n++,t++)i[t]=c3*(.45+1.1*rv(n*.37+3,e*.37+8));let a=0,o=0,s=0;for(let t=0;t<e;t++)s+=i[t];let c=e=>t[e]+n[e]+r[e],l=48,u=48,d=-1,f=-1;function p(e,t){e<l&&(l=e),e>d&&(d=e),t<u&&(u=t),t>f&&(f=t)}let m=()=>{l=u=48,d=f=-1};return{pus:t,blood:n,sebum:r,deposit:function(e,i,s,c=0,l=0){if(!(s>0))return;let u=Math.max(1,Math.min(46,Math.floor((e+2)/s3))),d=Math.max(1,Math.min(46,Math.floor((i+2)/s3))),f=d*48+u;a+=s,o++,n[f]+=s*c,r[f]+=s*l,t[f]+=s*Math.max(0,1-c-l),p(u,d)},settle:function(){if(d<0)return;if(a>s)return m();let e=!1;for(let a=0;a<l3;a++){let o=l,s=u,h=d,g=f,_=a&1;m(),e=!1;for(let a=s;a<=g;a++)for(let l=o;l<=h;l++){let u=_?o+h-l:l,d=_?s+g-a:a,f=d*48+u,m=c(f),v=m-i[f];if(v<=30555555555555554e-21)continue;let y=v/m/4*(m>i[f]*3?1:.75),b=t[f]*y,x=n[f]*y,S=r[f]*y,C=0;u>0&&(t[f-1]+=b,n[f-1]+=x,r[f-1]+=S,p(u-1,d),C++),u<47&&(t[f+1]+=b,n[f+1]+=x,r[f+1]+=S,p(u+1,d),C++),d>0&&(t[f-48]+=b,n[f-48]+=x,r[f-48]+=S,p(u,d-1),C++),d<47&&(t[f+48]+=b,n[f+48]+=x,r[f+48]+=S,p(u,d+1),C++),t[f]-=b*C,n[f]-=x*C,r[f]-=S*C,p(u,d),e=!0}if(!e)break}e&&o++},reset:function(){a&&(t.fill(0),n.fill(0),r.fill(0),a=0,o++,m())},get volume(){return a},get revision(){return o}}}(),p=n.maggots?E4(i,l,s,f,t.seed??0,{spill:(...e)=>function(e,t,n,r,o,s,c,l,u,f){let m=Math.hypot(r,o,s);if(m>6)for(let t=0;t<11;t++){let t=f+.15+1.6*K(),r=(K()-.5)*2.2,a=e+(l*Math.cos(r)-u*Math.sin(r))*t,o=n+(u*Math.cos(r)+l*Math.sin(r))*t;i.material(a,o,H),c-=d.add(H[0],H[2],Math.min(c,.13*c),.04,.05+.14*K(),0,hn().grime)}let h=m<1.5;if(m<=6)for(let t=0;t<(h?2:5);t++){let t=f*.8+.45*K(),r=e+l*t+.4*(K()-.5),a=n+u*t+.4*(K()-.5);i.material(r,a,H),p.hollow(H[0],H[2])<-.1||(c-=d.add(H[0],H[2],(h?.2:.34)*c,.04,.11+.1*K(),0,hn().grime))}let g=Math.max(1,Math.round(c/by)),_=c/g,v=hn();for(let i=0;i<g;i++){i%3==0&&(v=hn());let{runny:c,tone:d,grime:p}=v;if(m>6){i%5==0&&yn++;let a=.55+i%5*.75/4+.3*K(),l=.34*m;gn.push({x:e,y:t,z:n,volume:_,runny:Math.max(.25,c),tone:d,grime:p,jet:yn,vx:r*a+l*(K()-.5),vy:o*a+l*K(),vz:s*a+l*(K()-.5)});continue}let g=f+(h?.06:.5)*K(),y=h?.08:.3,b=e+l*g+y*(K()-.5),x=n+u*g+y*(K()-.5),S=a.add(b,L(b,x)+(h?.05:.09+.04*K()),x,0);if(S<0)return;a.volume[S]=_,a.runny[S]=h?Math.max(.9,c):c,a.tone[S]=d,a.grime[S]=p,a.tint(S)}}(...e),ooze:(e,t,n)=>vt([e,t],n),trail:(e,t,n,r,a=.04)=>{let o=i.material(e,t,[0,0,0]);return d.add(o[0],o[2],n,a,.09,0,r)},stir:()=>a.stir()}):null,m=p??(n.comedones||n.comedo?g4(i,l,s,f,t.seed??0,n.comedo?{r:.82*n.channel,length:1.15*n.scale}:null):null),h=n.comedo?m.list[0]:null,g=h?function(e,t,n,r,i,a,o,s){let c=new Float64Array(224),l=new Float64Array(224),u=new Uint8Array(14),d=new Float32Array(126),f=0,p=null,m=0,h=0,g=(t,n)=>2*Math.PI*Math.max(.03,t.radius[n])/16*e.step,_=(t,n)=>!t.seated||(t.from+n)*e.step-e.out-e.lift<.02,v=t=>t.pore===e&&!t.gone&&!(t.seated&&e.hidden);function y(t){if(t.seated&&e.socket)for(let n=0;n<t.n;n++){let r=t.from+n;if(!u[r]&&_(t,n)){u[r]=1;for(let i=0;i<16;i++){let a=i/16*2*Math.PI,o=.012+.2*Math.max(0,rv(Math.cos(a)*2.3+e.seed,Math.sin(a)*2.3+r*.16)-.33)+(r<3?.05:0),l=Math.min(s.left,Math.max(0,o*g(t,n)-c[r*16+i]));c[r*16+i]+=l,s.left-=l,s.emitted+=l}m++}}}function b(e,t,n,r,i){if(n<=0)return;f+=n;let a=t/16*2*Math.PI,o=9*i,s=r.radius[i]+.08;p=[r.x[3*i]+(d[o+3]*Math.cos(a)+d[o+6]*Math.sin(a))*s,r.x[3*i+2]+(d[o+5]*Math.cos(a)+d[o+8]*Math.sin(a))*s]}function x(t,r){o3(t,d),l.fill(0);let i=0;for(let a=0;a<t.n;a++){let o=t.from+a,s=9*a,u=g(t,a),f=2*Math.PI*t.radius[a]/16,p=_(t,a),m=!t.seated&&t.x[3*a+1]-n.height(t.x[3*a],t.x[3*a+2])<t.radius[a]+.08;for(let n=0;n<16;n++){let h=o*16+n,g=c[h];if(g<=0||!p)continue;let v=n/16*2*Math.PI,y=Math.cos(v),x=Math.sin(v);if(m&&d[s+4]*y+d[s+7]*x<-.55){let e=g*Math.min(1,r*1.2);l[h]-=e,b(o,n,e,t,a);continue}let S=g/u,C=(S-e3)*u;for(let e of[o*16+(n+1)%16,a+1<t.n&&_(t,a+1)?h+16:-1]){if(e<0)continue;let t=(g-c[e])*Math.min(.2,r*2.2);l[h]-=t,l[e]+=t}if(C<=0)continue;let w=-d[s+1],T=x*d[s+4]-y*d[s+7],E=i3*S*S,D=.25+1.6*rv(n*1.3+e.seed,2.2),O=Math.min(.4,E*Math.abs(w)*D*r/e.step),k=Math.min(.25,E*Math.abs(T)*r/Math.max(.02,f));if(O>0){let e=a+Math.sign(w),r=C*O;e>=0&&e<t.n&&_(t,e)?(l[h]-=r,l[(t.from+e)*16+n]+=r):w>0&&(l[h]-=r*.5,b(o,n,r*.5,t,a)),i+=r}if(k>0){let e=C*k;l[h]-=e,l[o*16+(n+(T>0?1:15))%16]+=e,i+=e}}}for(let e=t.from*16;e<(t.from+t.n)*16;e++)l[e]&&(c[e]+=l[e]);i>2e-7&&m++}let S={s:null,k:0,x:0,y:0,z:0,d:0,r:0};function C(n,r,i,a){let o=a;S.s=null;for(let a of t.pieces){if(!v(a))continue;let t=3*(a.n>>1);if(!(Math.abs(n-a.x[t])>e.length+.5||Math.abs(i-a.x[t+2])>e.length+.5))for(let e=0;e<Math.max(1,a.n-1);e++){let t=3*e,s=3*Math.min(a.n-1,e+1),c=a.x[s]-a.x[t],l=a.x[s+1]-a.x[t+1],u=a.x[s+2]-a.x[t+2],d=a3(((n-a.x[t])*c+(r-a.x[t+1])*l+(i-a.x[t+2])*u)/(c*c+l*l+u*u||1),0,1),f=d<.5?e:Math.min(a.n-1,e+1);if(!_(a,f))continue;let p=a.x[t]+c*d,m=a.x[t+1]+l*d,h=a.x[t+2]+u*d,g=a.radius[f]*(1-.5*a.flat[f]),v=Math.hypot(n-p,r-m,i-h);v-g>=o||(o=v-g,S.s=a,S.k=f,S.x=p,S.y=m,S.z=h,S.d=v,S.r=g)}}return S.s?S:null}function w(e,t){for(let n=0;n<e.n;n++){let r=3*n;if(e.gone||i.type===`gauze`&&i.down&&a.solidAt(e.x[r],e.x[r+2])<=e.x[r+1]+e.radius[n]+.08)for(let a=0;a<16;a++){let s=(e.from+n)*16+a;if(c[s]<=0)continue;let l=e.gone||c[s]<1e-5?c[s]:c[s]*Math.min(1,t*8);c[s]-=l,i.absorbed+=l,m++,o.deposit(e.x[r]-i.x,e.x[r+2]-i.z,l,0,0)}}}return{step:function(i){for(let n of t.pieces)n.pore===e&&(v(n)||n.gone)&&(n.gone||y(n),w(n,i));if((h+=i)<1/45)return;let a=Math.min(h,.05);h=0;for(let e of t.pieces)v(e)&&x(e,a);if(function(e){let t=!1;for(let i=0;i<r.count;i++){if(r.kind[i]!==0||r.held[i]||r.attached[i]||r.age[i]<.6)continue;let a=C(r.x[3*i],r.x[3*i+1],r.x[3*i+2],.13);if(!a)continue;let{s:o,k:s}=a,l=9*s;o3(o,d);let u=r.x[3*i+1]-n.height(r.x[3*i],r.x[3*i+2])>.2,f=u?2*t3:t3,p=u?6:1.5,h=r.x[3*i]-a.x,_=r.x[3*i+1]-a.y,v=r.x[3*i+2]-a.z,y=Math.atan2(h*d[l+6]+_*d[l+7]+v*d[l+8],h*d[l+3]+_*d[l+4]+v*d[l+5]),b=Math.round((y/(2*Math.PI)+1)*16)%16,x=g(o,s);for(let n of[b,(b+1)%16,(b+16-1)%16]){let a=(o.from+s)*16+n,l=f*x-c[a],d=Math.min(l,r.volume[i]*Math.min(1,e*p),r.volume[i]-by*(u?0:.6));d<=1e-7||(c[a]+=d,r.drain(i,d),m++,r.volume[i]<68e-5&&(t=!0))}}t&&r.remove((e,t,n,i)=>r.kind[i]!==0||r.held[i]||r.attached[i]||r.volume[i]>=68e-5?!1:(f+=r.volume[i],!0))}(a),f>=.0085&&p){let[e,t]=p,i=r.add(e,n.height(e,t)+.09,t,0);i>=0&&(f-=r.volume[i])}},collide:function(e,t,n,i){let a=C(e[t],e[t+1],e[t+2],n3);if(!a||a.d<1e-5)return!1;let o=a.r+.03,s=a.d-o,c=0,l=0,u=0;if(s<0){let n=-s/a.d;c=(e[t]-a.x)*n,l=(e[t+1]-a.y)*n,u=(e[t+2]-a.z)*n}else{let i=Math.hypot(e[t]-a.x,e[t+2]-a.z);if(s<.015||i<1e-4||r.kind[n]!==0)return!1;let o=Math.min(r3,s*.1)/i;c=(a.x-e[t])*o,u=(a.z-e[t+2])*o}return e[t]+=c,e[t+1]+=l,e[t+2]+=u,i&&(i[t]+=c,i[t+1]+=l,i[t+2]+=u),!0},thickness:function(e,t,n){return c[(e.from+t)*16+n]/g(e,t)},cells:c,bodies:function(){let e=[];for(let n of t.pieces)if(v(n))for(let t=0;t<n.n-1;t++){if(!_(n,t)||!_(n,t+1))continue;let r=3*t,i=(n.radius[t]+n.radius[t+1])/2*(1-.5*n.flat[t]);e.push([n.x[r],n.x[r+1],n.x[r+2],n.x[r+3],n.x[r+4],n.x[r+5],i])}return e},get version(){return m},get volume(){let e=f;for(let t=0;t<c.length;t++)e+=c[t];return e}}}(h,m,i,a,s,l,f,o):null,_={tip:[s.x,s.y,s.z],inside:!1,hole:null,s:0,press:null,jab:0,dent:{u:0,v:0,z:0}},v=n.volume?function(e,t,n){let r=t.kind.length,i=t.track(new Float32Array(r)),a=t.track(new Float32Array(r)),o=t.track(new Float32Array(r)),s=e.sac.rx*1.25,c=2*s/29,l=c*c,u=e.sac.y+e.sac.ry,d=new Float32Array(900),f=new Uint8Array(900),p=new Float32Array(900),m=new Float32Array(900),h=new Float32Array(900),g=new Float32Array(900),_=new Float32Array(900),v=-1,y=0,b=1,x=!0,S=e=>m3((e+s)/c,0,28.999),C=()=>{if(!(Math.abs(n.cavity-v)<.02)){v=n.cavity;for(let t=0;t<p3;t++)for(let n=0;n<p3;n++){let r=f3(e,n*c-s,t*c-s,v),i=t*p3+n;f[i]=+(r.q<1),d[i]=r.floor}b=Math.max(b,.6),x=!0}};function w(){p.fill(0),m.fill(0),_.fill(0);for(let e=0;e<t.count;e++){if(t.held[e]!==3)continue;let n=S(i[e]),r=S(a[e]),o=n|0,s=r|0,c=n-o,l=r-s,u=s*p3+o,d=t.volume[e],f=t.runny[e]*d;p[u]+=d*(1-c)*(1-l),p[u+1]+=d*c*(1-l),p[u+p3]+=d*(1-c)*l,p[u+p3+1]+=d*c*l,m[u]+=f*(1-c)*(1-l),m[u+1]+=f*c*(1-l),m[u+p3]+=f*(1-c)*l,m[u+p3+1]+=f*c*l;let h=t.tone[e]*d;_[u]+=h*(1-c)*(1-l),_[u+1]+=h*c*(1-l),_[u+p3]+=h*(1-c)*l,_[u+p3+1]+=h*c*l}for(let e of[p,m,_])for(let t=0;t<2;t++){for(let t=0;t<900;t+=p3){g[t]=e[t],g[t+p3-1]=e[t+p3-1];for(let n=t+1;n<t+p3-1;n++)g[n]=(e[n-1]+2*e[n]+e[n+1])/4}for(let t=p3;t<870;t++)e[t]=(g[t-p3]+2*g[t]+g[t+p3])/4}for(let e=0;e<900;e++)h[e]=d[e]+p[e]/l;x=!1}let T=(e,t,n)=>{let r=S(t),i=S(n),a=r|0,o=i|0,s=r-a,c=i-o,l=o*p3+a;return(e[l]*(1-s)+e[l+1]*s)*(1-c)+(e[l+p3]*(1-s)+e[l+p3+1]*s)*c},E=()=>{y++,x=!0};return{fill:function(){C();let n=Math.ceil(e.volume/by),r=e.volume/n,c=2*e.sac.ry*1.35,l=0,u=e=>{let t=1,n=0;for(let r=l;r>0;r=r/e|0)t/=e,n+=r%e*t;return n};for(let d=0;d<n&&l<n*20;){l++;let n=(u(2)-.5)*2*s,f=(u(3)-.5)*2*s,p=f3(e,n,f,1);if(p.q>=.97||u(5)*c>p.ceil-p.floor)continue;let m=u(7),h=t.add(n,p.floor+(p.ceil-p.floor)*m,f,0);if(h<0)break;t.volume[h]=r,t.held[h]=3,i[h]=n,a[h]=f,o[h]=m;let g=rv(n*2.1+31,f*2.1+17+2*m);t.runny[h]=e.paste?h3(.66,.96,.5*rv(n*2.7+3,f*2.7+9)+.2*rv(n*6+11,f*6)+.25*p.q+.3*m):m3(h3(.6,.92,.5*rv(n*2.7+3,f*2.7+9)+.2*rv(n*6+11,f*6)+.25*p.q+.3*m)+.8*h3(.56,.72,g)-.4*h3(.44,.28,g),0,1),t.grime[h]=m3(3.6*(.62*rv(n*1.8+53,f*1.8+29+3*m)+.38*rv(n*4.3+13,f*4.3+61)-.5)+(d%19==7?.9:0),-1,1),t.tone[h]=h3(.4,.75,.55*rv(n*2.2+7,f*2.2+1)+.25*rv(n*5+2,f*5+4)+.35*(1-m)+.2*p.q-.1),t.tint(h),d++}b=1.5,E()},step:function(e){if(C(),function(){let e=0;for(let n=0;n<t.count;n++)t.held[n]===3&&(e+=t.volume[n]);let r=e-n.left-n.debt;if(!(r<2e-4)){for(;r>1e-7;){let e=-1,n=-1e9;for(let r=0;r<t.count;r++){if(t.held[r]!==3||t.volume[r]<=1e-7)continue;let s=o[r]+.4*t.runny[r]-.3*Math.hypot(i[r],a[r]);s>n&&(n=s,e=r)}if(e<0)break;let s=Math.min(r,t.volume[e]);t.volume[e]-=s,r-=s}t.remove((e,n,r,i)=>t.held[i]===3&&t.volume[i]<=1e-7),b=1.5,E()}}(),b<=0)return;b-=e,w();let r=0;for(let n=0;n<t.count;n++){if(t.held[n]!==3)continue;let o=i[n],s=a[n],l=(Math.min(u,T(h,o+c,s))-Math.min(u,T(h,o-c,s)))/(2*c),f=(Math.min(u,T(h,o,s+c))-Math.min(u,T(h,o,s-c)))/(2*c),p=t.runny[n],m=Math.hypot(l,f),g=m-.04-.5*(1-p)*(1-p);if(g<=0)continue;let _=Math.min(c*.4,(.25+2.8*p*p)*g*e),v=o-l/m*_,y=s-f/m*_;T(d,v,y)>u-.03&&(v=o,y=s),i[n]=v,a[n]=y,r=Math.max(r,_)}r>4e-4&&(E(),b<.2&&(b=.2))},take:function(e,n,r){let s=-1,c=1e9;for(let r=0;r<t.count;r++){if(t.held[r]!==3)continue;let l=Math.hypot(i[r]-e,a[r]-n)-.55*t.runny[r]-.3*o[r];l<c&&(c=l,s=r)}if(s<0)return-1;if(b=1.5,E(),t.volume[s]<=r*1.25)return s;let l=t.add(t.x[3*s],t.x[3*s+1],t.x[3*s+2],0);return l<0?s:(t.volume[l]=r,t.volume[s]-=r,t.runny[l]=t.runny[s],t.tone[l]=t.tone[s],t.grime[l]=t.grime[s],t.held[l]=3,i[l]=i[s],a[l]=a[s],o[l]=o[s],t.tint(l),l)},where:function(e){x&&w();let t=i[e],n=a[e],r=T(d,t,n);return[t,-(r+(Math.min(u,T(h,t,n))-r)*o[e]),n]},receive:function(e,r,s){t.held[e]=3,i[e]=r,a[e]=s,o[e]=1,n.left+=t.volume[e],b=1.5,E()},sample(e,t,n){x&&w();let r=T(d,e,t),i=T(p,e,t);return n.floor=r,n.depth=Math.max(0,Math.min(u,r+i/l)-r),n.runny=i>1e-7?T(m,e,t)/i:0,n.tone=i>1e-7?T(_,e,t)/i:0,n},get revision(){return y}}}(n,a,o):null,y=v?function(e){let t=e.sac.rx*1.25,n=2*t/64,r=0;for(let i=0;i<64;i++)for(let a=0;a<64;a++){let o=f3(e,(i+.5)*n-t,(a+.5)*n-t,1);r+=(o.ceil-o.floor)*n*n}return r}(n):0,b=()=>Math.max(n.hollow??.04,Math.min(1,(o.left+o.debt)/y));v&&(o.cavity=b()),v?.fill();let x=n.sac?n.sac.y+n.sac.ry-.025:0,S=(e,t,r=1)=>!!v&&o.left>.08*n.volume&&f3(n,e,t,1).q<r,C=(e,t)=>!!h?.socket&&Math.hypot(e-h.u,t-h.v)<cv(h,Math.atan2(t-h.v,e-h.u)),w=(e,t)=>{let r=P.floor(e,t);return C(e,t)?r=Math.min(r,f3(n,e,t,o.cavity).floor,-h.depth):h?.socket&&(r-=dv(h,Math.hypot(e-h.u,t-h.v))),p&&(r=Math.min(r,p.hollow(e,t))),r<x&&S(e,t)?x:r},T=(e,t)=>!!v&&o.cavity>.02&&(P.edgeAt(e,t)<-.07||C(e,t))&&f3(n,e,t,1).q<1,E=[0,0,0];function D(e,t,n){return!v||o.cavity<=.02||t>=i.height(e,n)-.15?!1:(i.material(e,n,E),T(E[0],E[2]))}function O(e,t){return i.material(e,t,E),p.hollow(E[0],E[2])<-.12}function k(){if(!(!v||s.down||o.debt>1e-4||o.cavity<=.02))for(let e=0;e<a.count;e++)a.kind[e]!==0||a.held[e]||a.attached[e]||D(a.x[3*e],a.x[3*e+1],a.x[3*e+2])&&v.receive(e,E[0],E[2])}let A=[],j={volume:0},M=0,N=0,P=C2(i.M),F=[0,0,0],I=0;function L(e,t){let n=i.material(e,t,F);return I=w(n[0],n[2]),n[1]+I}let R=0,z=o.orifice,B=0;function ee(){R===u.shape&&Math.abs(z-o.orifice)<=.006||P.version&&++B<3||(B=0,R=u.shape,z=o.orifice,P.build(En))}let V={grid:i,height:L,dip:()=>I,collide:l.collide,body:g?.collide??p?.collide,gaping:p?O:null,tool:s,wet:d.wetness,gravity:t.gravity??[0,-9810,0]},te=[0,0,0],H=[0,0,0],ne=0,U=0,W=s.type,re=!1,G=12345,K=()=>(G=G*16807%0x7fffffff)/0x7fffffff;function ie(e,t,n,r,i=0){if(!(r>0))return!0;let o=a.add(e,t,n,i);return o<0?!1:(a.volume[o]=r,!0)}function q(e,t,n){j.volume&&ie(e,t,n,j.volume)&&(j.volume=0)}function ae(e,t){let r=u.puncture(e,t);r.r||(r.sunk=-P.floor(e,t));let i=n.sac.rx*(.85+.6*o.spread);r.lesion=n.volume>0&&Math.hypot(r.u,r.v)<i,r.held=!0,_.inside=!0,_.hole=r,_.dragged=null,_.press=null,_.dent.u=r.u,_.dent.v=r.v}function oe(e){if(_.inside=!1,e.held=!1,e.lesion&&e.depth>=g3&&n.volume&&!h&&o.left>.02){let t=Math.min(.008,o.left);o.left-=t,o.emitted+=t,A.push({hole:e,volume:t,age:0,length:0,from:[0,0,0]})}}function se(e,t){if(n.comedones)return 0;let r=Math.min(1,n.dome.h/.5),i=Math.hypot(e,t)/(n.sac.rx*1.15),a=n.volume?Math.min(1,(o.left+o.leaked)/n.volume):1;return r*Math.exp(-(i**4))*(.15+.85*a)}let ce=Math.max(n.epi,-(n.sac.y+n.sac.ry));function le(e,t,r){for(let i of t){let[t,a]=e.points[i],s=Math.hypot(t,a);o.trauma=Math.min(1,o.trauma+(v&&s<n.sac.rx?5e-4:.004)),r<ce||n.volume>0&&s<n.sac.rx*.85&&(u.lance(e,i),o.lanced=!0,o.open=!0)}}let ue=0;function de(e){if((ue+=e)<(p?1/30:.1))return;ue=0;let{puff:t,M:r}=i,a=14/(r-1);if(u.cuts.length||p){t.fill(0),p?.swell(t,r);for(let e of u.cuts)for(let i=0;i<e.points.length;i+=2){let o=(.07+.08*Math.min(1,e.half[i]/.12))*Math.min(1,e.dig[i]/.35)*(.45+.55*v0(e,i))*m2(0,4,ne-e.born[i]);if(!(o>.002))continue;let[s,c]=e.points[i];if(v&&(o*=m2(.7*n.sac.rx,1.8*n.sac.rx,Math.hypot(s,c))),!(o>.002))continue;let l=Math.max(1,Math.ceil((s-1.3+7)/a)),u=Math.min(r-2,Math.floor((s+1.3+7)/a)),d=Math.max(1,Math.ceil((c-1.3+7)/a)),f=Math.min(r-2,Math.floor((c+1.3+7)/a));for(let e=d;e<=f;e++){let n=e*a-7-c;for(let i=l;i<=u;i++){let c=i*a-7-s,l=o*Math.exp(-(c*c+n*n)/(.55*.55)),u=e*r+i;l>t[u]&&(t[u]=l)}}}}}function fe(){c.cut&&u.raise(c.cut),c.cut=null,c.speed=0}let J=s.x,pe=s.z,me=s.x,he=s.z,ge=0,_e=null,ve=!1,ye=!1,be=!1,xe=(e,t)=>w0*(.032+.09*e.dig[t])*e.dig[t]*.6;function Se(e,t){return .12+4.4*m2(.4,.72,.65*rv(e*1.9+11.3,t*1.9+4.1)+.35*rv(e*5.3+2.7,t*5.3+8.6))}function Y(e){for(let t=0;t<u.cuts.length;t++){let n=u.cuts[t],r=1+.2/Math.max(.2,n.length);for(let i=0;i<n.points.length;i++){let[s,c]=n.points[i],l=Se(s,c),u=(w0*(.03+.35*n.dig[i]**2)*r+xe(n,i))*l*(n.deep[i]&&o.left>.05?.3:1),d=n.gave[i]||0,f=u-d;if(f>1e-7&&a.free<=1100){let r=.2+.8*m2(0,1.6,ne-n.born[i]),a=(1+.3*Math.sin(ne*7.4+t*2.1+l*5))*r*(.12+.16*l),o=f<2e-4?f:f*(1-Math.exp(-e*a));n.gave[i]=d+o,n.owe[i]=(n.owe[i]||0)+o,M+=o}let p=n.owe[i];(p>=.0012||p>0&&u-(n.gave[i]||0)<=1e-7)&&ot(3e3+t*64+(i>>2)%64,s,c,p,0)&&(n.owe[i]=0)}}}function Ce(e){for(let t=A.length-1;t>=0;t--){let n=A[t];n.age+=e,i.sample(n.hole.u,n.hole.v,n.from),n.length=Math.hypot(_.tip[0]-n.from[0],_.tip[1]-n.from[1],_.tip[2]-n.from[2]);let r=s.type!==`needle`;if(!r&&n.length<.8&&n.age<.8)continue;let a=r?n.volume:n.volume/2;ie(n.from[0],n.from[1]+.05,n.from[2],a)||(o.left+=a),j.volume+=n.volume-a,A.splice(t,1)}j.volume&&s.type!==`needle`&&q(_.tip[0],i.height(_.tip[0],_.tip[2])+.06,_.tip[2])}let we=[],Te=[0,0,0];function X(e){let t=s,n=3*e;return t.type===`scalpel`?Math.hypot(a.x[n]-t.x,a.x[n+2]-t.z)<.32&&a.x[n+1]-t.y>-.25&&a.x[n+1]-t.y<.55:(a.contact[e]&2)>0}function Ee(e,t){let[n,r]=bv(e.tool===`fingers`&&s.yaw||0,e.at[0]+e.side*s.gap,e.at[2]);return t[0]=s.x+n,t[1]=s.y+e.at[1],t[2]=s.z+r,t}let et=[],tt=[];function nt(e,t){et.length=tt.length=0;for(let t=0;t<a.count;t++){if(a.kind[t]!==e.kind||a.held[t]||a.attached[t])continue;let n=Math.hypot(a.x[3*t]-e.from[0],a.x[3*t+2]-e.from[2]);if(n>=1.6||et.length===6&&n>=tt[5])continue;let r=Math.min(et.length,5);for(;r>0&&tt[r-1]>n;r--)et[r]=et[r-1],tt[r]=tt[r-1];et[r]=t,tt[r]=n}if(et.length)for(let e of et)a.grow(e,t/et.length);else ie(e.from[0],e.from[1]+.09,e.from[2],t,e.kind)||(o.left+=t)}function rt(e,t){for(let n=0;n<a.count;n++){if(a.held[n]||a.attached[n]||a.kind[n]!==t)continue;let r=3*n;if(Math.abs(a.x[r]-e[0])<.34&&Math.abs(a.x[r+2]-e[2])<.34&&Math.hypot(a.x[r]-e[0],a.x[r+2]-e[2])<.34&&a.x[r+1]+.16>e[1])return!0}return!1}function it(e){let t=s;if((t.type===`loop`||t.type===`fingers`||t.type===`scalpel`)&&t.y<1.2)for(let n=0;n<a.count;n++){let r=a.kind[n],o=3*n;if(r===1||a.held[n]||a.attached[n]||a.volume[n]<.002975||r===2&&a.clot[n]<.5&&a.pigment[n]>.75||!X(n))continue;let[s,c]=yv(t.type===`fingers`&&t.yaw||0,a.x[o]-t.x,a.x[o+2]-t.z),l=t.type===`fingers`?Math.sign(s)*.5:0,u=a.x[o+1]-t.y,d=[s-l*t.gap,u,c],f=we.find(e=>e.snap===void 0&&e.tool===t.type&&e.side===l&&e.kind===r&&Math.hypot(e.at[0]-d[0],e.at[2]-d[2])<.5);if(!f){if(we.filter(e=>e.snap===void 0).length>=3||we.length>=6)continue;let e=i.material(a.x[o],a.x[o+2],Te);f={tool:t.type,side:l,kind:r,at:d,u:e[0],v:e[2],high:Math.max(0,a.x[o+1]-e[1]-P.floor(e[0],e[2])),volume:0,length:0,age:0,from:[a.x[o],a.x[o+1],a.x[o+2]],to:[0,0,0]},we.push(f)}if(f.length>.45)continue;let p=Math.min(.03-f.volume,a.volume[n]*Math.min(.5,e*2.5));p>1e-6&&(a.drain(n,p),f.volume+=p)}for(let n=we.length-1;n>=0;n--){let r=we[n];if(r.snap!==void 0){r.snap+=e;let t=r.snap<.45?Math.min(r.volume,r.whole*e/.45):r.volume;t>0&&(nt(r,t),r.volume-=t),r.snap>=.45&&we.splice(n,1);continue}let a=r.tool!==t.type;if(a||Ee(r,r.to),r.merged=!a&&rt(r.to,r.kind),r.merged){let e=i.material(r.to[0],r.to[2],Te);r.u=e[0],r.v=e[2],r.age=0,r.high=Math.max(.05,r.to[1]-e[1]-P.floor(e[0],e[2]))}i.sample(r.u,r.v,r.from),r.from[1]+=P.floor(r.u,r.v)+Math.max(.05,r.high),r.length=Math.hypot(r.to[0]-r.from[0],r.to[1]-r.from[1],r.to[2]-r.from[2]),r.length>.45&&(r.age+=e),!a&&r.length<.25+70*r.volume&&r.age<.6+120*r.volume||(r.snap=0,r.whole=r.volume)}}let at=a.track(new Uint16Array(a.kind.length));function ot(e,t,n,r,o){i.sample(t,n,H),H[1]+=P.floor(t,n);for(let t=a.count-1;t>=0&&r>1e-10;t--){if(at[t]!==e)continue;if(a.volume[t]>=.0085-1e-9||a.held[t]||a.attached[t]||Math.hypot(a.x[3*t]-H[0],a.x[3*t+2]-H[2])>.3){at[t]=0;continue}let n=Math.min(r,by-a.volume[t]);a.grow(t,n),r-=n}for(;r>1e-10;){let t=a.add(H[0]+(K()-.5)*.06,H[1]+.09,H[2]+(K()-.5)*.06,2);if(t<0)return!1;a.volume[t]=Math.min(r,by),r-=a.volume[t],a.body[t]=o,at[t]=e}return!0}function st(e){for(let t=0;t<u.holes.length;t++){let r=u.holes[t];if(_.inside&&_.hole===r)continue;let i=r.lesion&&n.volume>0,a=(h?.12:1)*(r.sunk>.08?.5:1)*(i?r.depth>.45?.008+.09*Math.min(1,(r.depth-.45)/.7)**2:0:r.depth>.07?.005+.07*Math.min(1,r.depth/1.15)**2:0);if(r.bled>=a||(r.age+=e,r.age<.12))continue;let s=(a-r.bled)*(1-Math.exp(-e/1.7))*(r.held?.35:1);a-r.bled-s<a*.02&&(s=a-r.bled),r.bled+=s,M+=s,ot(t+1,r.u,r.v,s,i&&o.left>.1?.55:0)||(r.debt+=s)}}let ct=s.x,lt=s.z,ut=0,dt=0,ft=null,pt=0,mt=1,ht=0;function gt(e){let t=s,r=v3(t.x-ct,.25),a=v3(t.z-lt,.25);ct=t.x,lt=t.z;let c=u.damage();dt=Math.min(.05+.3*Math.min(2.5,c),dt+e*.02*Math.min(2,c)),pt+=e;let l=t.type===`loop`,d=t.type===`fingers`,f=t.down?l?t.reaction/1.1:d?t.reaction/5.4:t.type===`gauze`?t.press*t.force*.8:0:0;if(f<.08||!c){ut=0;return}i.material(t.x,t.z,H);let p=H[0],m=H[2],h=t.gap/2+vv*.8,g=(e,n)=>l?Math.hypot(e-p,n-m)<_v.R+.55:d?Math.abs(yv(t.yaw||0,e-p,n-m)[0])<h+.6&&Math.abs(yv(t.yaw||0,e-p,n-m)[1])<1.4:Math.hypot(e-p,n-m)<1.7,_=Math.hypot(r,a),v=[];for(let n of u.cuts)for(let r=0;r<n.points.length;r++){let[i,a]=n.points[r];g(i,a)&&(u.loosen(n,r,f*(Math.min(.3,_)*.45+e*.06),t.type===`gauze`),v.push(n.points[r]))}if(t.type===`gauze`)return;let y=u.points().filter(([e,t])=>g(e,t));for(let e of v)se(e[0],e[1])>.2&&y.push(e);if(!y.length){ut=0,v.length&&vt(v[Math.floor(K()*v.length)],Math.min(dt,f*f*.012*e));return}if((!ft||pt>.7||!y.some(e=>e[0]===ft[0]&&e[1]===ft[1]))&&(ft=y[Math.floor(K()*y.length)],pt=0),_>.004&&(mt+=(r/_-mt)*.3,ht+=(a/_-ht)*.3),f>.4&&(ut+=_*f),ut>2.6){ut=0;let e=([e,t])=>Math.abs(l?Math.hypot(e-p,t-m)-_v.R:Math.abs(e-p)-h),t=y.reduce((t,n)=>e(n)+.5*K()<e(t)+.25?n:t,y[0]);u.rip(t[0],t[1],Math.atan2(ht,mt)),ft=t,pt=0,o.trauma=Math.min(1,o.trauma+.07),dt+=.05,vt(t,Math.min(dt,.016)),n.volume&&Math.hypot(t[0],t[1])<n.sac.rx&&!o.torn&&(o.open=o.torn=!0)}let b=n.volume&&Math.hypot(ft[0],ft[1])<n.sac.rx?m2(.55,.15,o.left/n.volume):1,x=f*f*(.014+.03*Math.min(1,c/2.5)+.05*Math.min(1,_/e/6))*b;vt(ft,Math.min(dt,x*e))}let _t=0;function vt([e,t],n){n>0&&(_t+=n,dt-=n,M+=n,_t<.0012||ot(1500,e,t,_t,0)&&(_t=0))}function yt(e){let t=s.down&&(s.type===`loop`||s.type===`fingers`);if(!o.torn&&o.open&&!o.lanced&&!h&&n.volume&&t&&(N=o.P>34?N+e:Math.max(0,N-e))>.12&&(o.torn=!0),o.torn&&!u.torn){let e=u.holes.filter(e=>e.lesion);u.tear(e.length||!h?e:[{u:h.u,v:h.v}],n.sac.rx*.9,s),o.trauma=Math.min(1,o.trauma+.3)}u.step(e);let i=s.down&&s.type===`needle`&&_.inside&&_.dragged;(u.torn||u.ripped)&&(t||i)&&u.grow(e,t?o.P/34:1),u.load(e,(t?o.P/60:0)+.6*Ct),u.cuts.length&&u.part(e,se,t?Math.min(1,o.P/60):0),function(e,t){t&&(o.trauma=Math.min(1,o.trauma+e*.16*Math.min(1,o.P/50))),o.trauma*=Math.exp(-e/320),o.internal&&(o.trauma=Math.max(o.trauma,(n.volume?.75:.45)*o.spread)),r.swelling+=(o.trauma-r.swelling)*Math.min(1,e/2.2);let i=n.volume?o.left/n.volume:1;o.cavity+=((v?b():i>.04?.35+.65*i:.08)-o.cavity)*Math.min(1,e/.35),r.slack=v&&o.open?1-i:0}(e,t),h?o.orifice=o.open?Math.max(u.radius(),h.socket?function(e){let t=0,n=0;for(let r=0;r<24;r++){let i=cv(e,r*Math.PI/12);t+=Math.max(0,i*i-e.girth*e.girth),n+=i+e.girth}return t/=24,(n/=24)>0?Math.sqrt(Math.sqrt(t)*t/n):0}(h):0):0:n.open||(o.orifice=o.open?u.radius():0),h&&!h.free&&(o.orifice=Math.min(o.orifice,.09))}function bt(e){let t=s;t.type!==W&&(_.inside&&oe(_.hole),_.press=null,fe(),J=t.x,pe=t.z,t.type===`gauze`&&f.reset(),W=t.type,t.y=1.65,t.reaction=t.press=0,re=!1),t.type!==`needle`&&(_.dent.z*=Math.exp(-e*14)),t.press+=(+!!t.down-t.press)*(1-Math.exp(-e*(t.down?6:14))),t.type===`needle`?function(e){let t=s,r=d0.axis,a=_.dent,c=(t,n)=>{a.z+=(t-a.z)*(1-Math.exp(-e*n))};if(t.load=0,_.press){{let t=s,n=_.press,r=d0.axis;if(n.d=t.down?n.d+e*(.55+1.1*t.force)*Math.min(1,t.press*1.6):n.d-e*2.5,!t.down&&n.d<=0||Math.hypot(t.x-n.x,t.z-n.z)>.25)_.press=null,_.s=0;else{_.s=Math.max(0,n.d),i.sample(n.u,n.v,te);for(let e=0;e<3;e++)_.tip[e]=te[e]-r[e]*_.s;_.tip[1]-=n.sunk,t.y=_.tip[1],t.reaction=.03+.6*_.s,_.dent.u=n.u-r[0]*_.s,_.dent.v=n.v,_.dent.z=r[1]*_.s,n.d>=.24&&(ae(n.u,n.v),_.jab=.05)}}return}if(!_.inside){c(0,14);let n=L(t.x,t.z),r=m?.skewered?.24*Math.min(1,.4+t.force):0,a=t.down?n-r:Math.max(i.height(t.x,t.z),0)+1.15;t.y+=v3(a-t.y,e*(r&&t.y<=n?1.2:9)),_.tip[0]=t.x,_.tip[1]=t.y,_.tip[2]=t.z,t.reaction=0,t.down&&t.y<n+.01&&function(){let e=i.material(s.x,s.z,H),t=e[0],n=e[2];if(m?.covers(t,n))return;q(s.x,s.y+.06,s.z);let r=P.floor(t,n);_.s=0,r<-.12||u.holes.some(e=>Math.hypot(e.u-t,e.v-n)<.08)?ae(t,n):_.press={u:t,v:n,x:s.x,z:s.z,sunk:-r,d:0}}();return}let l=_.hole;_.jab-=e,_.s=t.down?Math.min(d0.max,_.s+e*(_.jab>0?4:(.25+1.5*t.force)*Math.min(1,t.press*1.6))):Math.max(0,_.s-e*2.2),i.sample(l.u,l.v,te);for(let e=0;e<3;e++)_.tip[e]=te[e]-r[e]*_.s;_.tip[1]-=l.sunk,t.y=_.tip[1],t.reaction=.03+.22*_.s,a.u=l.u,a.v=l.v,t.down?c(.045,26):c(-.13*m2(0,.25,_.s),18),u.widen(l,t.down?d0.radius(_.s):Math.max(d0.radius(_.s),.75*l.max)),t.down&&function(e){if(e.depth<.12||se(e.u,e.v)<.2)return;let t=i.material(s.x,s.z,H),r=t[0],a=t[2],[c,l]=_.dragged||[e.u,e.v];Math.hypot(r-c,a-l)<.4||(_.dragged=[r,a],u.rip(c,l,Math.atan2(a-l,r-c)),o.trauma=Math.min(1,o.trauma+.07),vt([c,l],.012),n.volume&&Math.hypot(c,l)<n.sac.rx&&!o.torn&&(o.open=o.torn=!0))}(l);let d=_.s*r[1];d>l.depth&&(o.trauma=Math.min(1,o.trauma+(d-l.depth)*.06)),l.depth=Math.max(l.depth,d),l.lesion&&d>=g3&&!o.open&&(o.open=!0),!t.down&&_.s===0&&(t.y=te[1]-l.sunk,oe(l))}(e):t.type===`scalpel`?function(e){let t=s,n=i.height(t.x,t.z),r=.15+.45*t.force;t.load=0;let a=p?p.under(t.x,t.z):null;t.down&&!be&&(ve=a!==null||(p?.under(t.x,t.z,.45)??null)!==null,ye=!1),be=t.down;let o=a!==null||t.down&&ve,l=t.down?o?n+.02:n-r*Math.min(1,t.press*1.4):Math.max(n,0,a??0)+.9;t.y+=v3(l-t.y,e*9);let d=t.x-J,f=t.z-pe,h=Math.hypot(d,f);if(t.down&&m?.slice(J,pe,t.x,t.z,t.y),t.down&&a!==null&&!ye&&c.speed<1&&t.y<=a){let e=Math.cos(c.angle)*.45,n=Math.sin(c.angle)*.45;ye=p.slice(t.x-e,t.z-n,t.x+e,t.z+n,t.y)>0}J=t.x,pe=t.z;let g=t.x-me,_=t.z-he,v=Math.hypot(g,_);v>.09&&(ge=Math.atan2(_,g),me=t.x-g/v*.09,he=t.z-_/v*.09);let y=ge-c.angle;c.angle+=Math.atan2(Math.sin(y),Math.cos(y))*Math.min(1,e*24),c.speed+=(h/e-c.speed)*Math.min(1,e*12);let b=n-t.y;if(t.reaction=t.down&&b>0?.04+.25*b:0,!t.down){fe();return}if(o){fe(),t.reaction=0;return}if(b<.04)return;let x=i.material(t.x,t.z,H),S=x[0],C=x[2];if(!c.cut){let e=Math.cos(c.angle)*.13,n=Math.sin(c.angle)*.13;c.cut=u.incise(S-e,C-n,b,ne),u.slice(c.cut,S+e,C+n,b,ne),_e=[S,C];let r=Math.cos(c.angle)*.13,i=Math.sin(c.angle)*.13;m?.slice(t.x-r,t.z-i,t.x+r,t.z+i,t.y),le(c.cut,[...c.cut.points.keys()],b);return}if(_e){if(Math.hypot(S-_e[0],C-_e[1])<.15){u.deepen(c.cut,b);let e=Math.cos(c.angle)*.13,n=Math.sin(c.angle)*.13;m?.slice(t.x-e,t.z-n,t.x+e,t.z+n,t.y),b>=ce&&!c.cut.deep.includes(!0)&&le(c.cut,[...c.cut.points.keys()],b);return}u.restart(c.cut,..._e),le(c.cut,[0],b),_e=null}let w=u.slice(c.cut,S,C,b,ne);le(c.cut,w,b),b>=ce&&c.cut.points.length<4&&le(c.cut,[...c.cut.points.keys()],b)}(e):(t.down?re=!1:t.press>.05&&a.free&&t.type!==`gauze`?re=!0:re&&t.y>1.65&&!a.threads.length&&!a.carrying&&(re=!1),l.move(e,re))}let xt=a.track(new Float32Array(a.x.length)),St=a.track(new Float32Array(a.x.length)),Ct=0,wt=null,Tt=0;function Et(){if(!h?.socket||u.radius()>.01&&K()<.5)return u.exit(K());let e=h.girth,t=0,n=e;for(let r=0;r<8&&n<=e+.02;r++)t=K()*2*Math.PI,n=cv(h,t);return n=e+Math.max(0,n-e)*(.15+.6*K()),[h.u+Math.cos(t)*n,h.v+Math.sin(t)*n,.08]}function en(e){Ct=e;for(let t of[0,2]){let i=t===0?`debt`:`bloodDebt`,s=t===0?!o.left&&!o.leaked:!o.bleed;if(t===2&&o.left<=.03&&o.bloodDebt>0){wt??=Et(),ot(1e3,wt[0],wt[1],o.bloodDebt,0)&&(o.bloodDebt=0),++Tt>90&&(Tt=0,wt=null);continue}let c=o.torn||h?.socket?by:.0042;for(;o[i]>=c||s&&o[i]>1e-10;){let s=U++*2.39996,l=Math.sqrt(K())*n.channel*.76,d=Math.cos(s)*l,f=Math.sin(s)*l,p=-n.sac.y-n.sac.ry*.68,[m,h,g]=o.torn&&e<.35&&u.sweep(U>>2)||Et(),_=t===0&&v?v.take(m,h,Math.min(o[i],c)):-1,y=_>=0,b=p,x=d,S=f;if(y){let[e,t,n]=v.where(_);x=e,S=n,b=Math.min(.6,t)}if(r.map(x,-b,S,H),y)a.x.set(H,3*_),a.wake(_);else{if((_=a.add(H[0],H[1],H[2],t))<0)return;a.volume[_]=Math.min(o[i],c)}let C=Math.min(g,.1);St[3*_]=m+(K()-.5)*C,St[3*_+2]=h+(K()-.5)*C,a.held[_]=2,a.depth[_]=b,xt[3*_]=x,xt[3*_+2]=S,o[i]-=a.volume[_],t===2&&(a.body[_]=o.left>.03?.6:0)}}}function tn(e){if(!o.open||!n.volume||!a.count)return;let t=Math.max(.75,Ct/(Math.PI*n.channel**2));r.map(0,0,0,te);let s=2*Math.PI*o.emitted/n.volume,c=o.torn?.96:.1,l=c*(-.8-.96*Math.sin(s*1.6+.32)),u=c*(.42*Math.cos(s*1.3)+.23);for(let s=0;s<a.count;s++){let c=s*3;if(a.held[s]===2){let i=a.depth[s]-=e*t,d=m2(-n.sac.y-n.sac.ry*.68,.04,i),f=xt[c]+(St[c]-xt[c])*d,p=xt[c+2]+(St[c+2]-xt[c+2])*d;if(a.kind[s]===2){let e=1.05+xt[c]*7,t=Math.min(n.channel*.84,o.orifice*.6);f+=d*Math.cos(e)*t,p+=d*Math.sin(e)*t}r.map(f,Math.min(0,-i),p,H),a.x[c]=H[0],a.x[c+1]=H[1]+Math.max(0,-i),a.x[c+2]=H[2],a.v[c+1]=t,a.kind[s]===0&&i<0&&(a.v[c]=t*l,a.v[c+2]=t*u);let m=-w(f,p);m>.12&&i<=m-.09?(a.held[s]=0,a.v[c]=a.v[c+1]=a.v[c+2]=0):i<=-.16&&(a.held[s]=0)}else if(Ct>.02&&!a.held[s]&&!a.attached[s]){let r=a.x[c]-te[0],d=a.x[c+2]-te[2],f=a.x[c+1]-te[1],p=Math.max(0,f),m=((r-.42*p*l)**2+(d-.42*p*u)**2)/(4.5*n.channel**2)+p*p/.45;if(a.kind[s]===2&&o.bleed>0&&r*r+d*d<n.sac.rx**2){let e=a.x[c+1]-i.height(a.x[c],a.x[c+2]),t=Math.sqrt(r*r+d*d)||1e-6,l=Math.min(5,o.bleed/(.08*t))*m2(.48,.12,e)*m2(n.sac.rx,.74*n.sac.rx,t)*(1-a.clot[s]);if(l>.25){a.wake(s),a.v[c]=r/t*l,a.v[c+2]=d/t*l;continue}}if(a.kind[s]===0&&Ct>.16&&p>.07){let t=m2(.07,.43,p)*m2(1.85,.85,Math.sqrt(r*r+d*d)),i=Math.min(2.1,p*1.9),o=Ct*e*t/(Math.PI*(.61*n.scale)**2);a.x[c]+=o*(l*.64-.38*i),a.x[c+1]-=o*.3*i,a.x[c+2]+=o*u*.75,a.wake(s)}if(m<1){a.wake(s);let e=(1-m)*t/Math.sqrt(1+l**2+u**2);a.v[c+1]=Math.max(a.v[c+1],e);let n=e*m2(.03,.28,p);a.v[c]+=(n*l-a.v[c])*.78,a.v[c+2]+=(n*u-a.v[c+2])*.78}}}}let nn=a.track(new Float32Array(a.kind.length)),Z=a.track(new Float32Array(a.kind.length)),rn=a.track(new Uint8Array(a.kind.length)),Q=0;function an(e){if(d.step(e),(Q+=e)<.05)return;let t=Q;Q=0;let n=!1;for(let e=0;e<a.count;e++){let r=3*e,o=a.kind[e];if(o===1||a.held[e]){rn[e]=0;continue}let s=a.x[r+1]-i.height(a.x[r],a.x[r+2]);if(!(a.contact[e]&1||s<(a.attached[e]?.11:.14))){rn[e]=0;continue}if(i.material(a.x[r],a.x[r+2],H),w(H[0],H[2])<-.03){if(rn[e]=0,a.volume[e]>.0085*.1){let t=d.coat(H[0],H[2],a.volume[e]*.25,a.pigment[e],.12,a.clot[e]*.8,a.grime[e]);t&&a.drain(e,t)}continue}let c=H[0],l=H[2],u=o===2,f=(1-a.clot[e])*(u?1:.12+a.pigment[e]*.3),p=rn[e]?Math.hypot(c-nn[e],l-Z[e]):0;p>1.6&&(p=0);let m=p>.015?Math.min(.4,p*(u?.8:.35+.3*a.pigment[e]))*(1-.7*a.clot[e]):0,h=Math.min(.5,.07*t*f+m);if(h>5e-4&&a.volume[e]>0){let t=a.clot[e]*.8,r=m?Math.max(1,Math.ceil(p/.07)):1,i=a.volume[e]*h/r,o=0;for(let n=1;n<=r;n++){let u=r>1?nn[e]+(c-nn[e])*n/r:c,f=r>1?Z[e]+(l-Z[e])*n/r:l;s>.1&&rv(u*9,f*9)<.5||(o+=d.add(u,f,i,a.pigment[e],.095,t,a.grime[e]))}a.drain(e,Math.min(a.volume[e],o)),a.volume[e]<.0085*.05&&(n=!0)}nn[e]=c,Z[e]=l,rn[e]=1}n&&a.remove((e,t,n,r)=>{if(a.volume[r]>=.0085*.05||a.kind[r]===1||a.held[r])return!1;i.material(e,n,H);let o=a.volume[r]-d.add(H[0],H[2],a.volume[r],a.pigment[r],.2,a.clot[r],a.grime[r]);return o>1e-9?(a.volume[r]=o,!1):!0})}let on=s.x,sn=s.z;function cn(e){let t=s,n=v3(t.x-on,.3),r=v3(t.z-sn,.3);on=t.x,sn=t.z;let a=t.type===`loop`;if(!t.down||!(t.reaction>.02)||!a&&t.type!==`fingers`||Math.hypot(n,r)<1e-4)return;i.material(t.x,t.z,H);let o=H[0],c=H[2],l=t.gap/2+vv*.8,u=t.yaw||0;d.wipe(o,c,a?_v.R+.3:l+1,n,r,e,!1,a?(e,t)=>Math.abs(Math.hypot(e-o,t-c)-_v.R)<.28:(e,t)=>{let[n,r]=yv(u,e-o,t-c);return Math.hypot(Math.abs(n)-l,r)<.95})}let ln=a.track(new Float32Array(a.kind.length)),un=s.x,dn=s.z;function fn(e){let t=s,n=v3((t.x-un)/e,24),r=v3((t.z-dn)/e,24);if(un=t.x,dn=t.z,t.type!==`gauze`||!t.down)return;i.material(t.x,t.z,H);let o=H[0],c=H[2],[l,u]=d.wipe(o,c,2,n*e,r*e,e*(.4+.6*t.press),t.press>.3,(e,t)=>Math.abs(e-o)<2&&Math.abs(t-c)<2,(e,t,n,r)=>f.deposit(e-o,t-c,n,r));if(t.absorbed+=l,t.absorbedBlood+=u,!a.count)return;let p=!1;for(let i=0;i<a.count;i++){let o=i*3,s=a.x[o],c=a.x[o+1],l=a.x[o+2];if(a.held[i]||Math.abs(s-t.x)>2||Math.abs(l-t.z)>2||c<t.y-.6)continue;let u=a.kind[i]===2;ln[i]+=e*(u?3.7:1.9)*(.62+.65*t.press),ln[i]>.34+.65*(i*.618%1)?(ln[i]=2,p=!0):Math.abs(n)+Math.abs(r)>.01&&(a.wake(i),a.v[o]=n*.72,a.v[o+2]=r*.72)}p&&a.remove((e,n,r,i)=>{if(ln[i]<2)return!1;t.absorbed+=a.volume[i],a.kind[i]===2&&(t.absorbedBlood+=a.volume[i]);let o=a.kind[i]===2?1:Math.max(0,Math.min(1,a.pigment[i]));return f.deposit(e-t.x,r-t.z,a.volume[i],o,0),!0})}let pn=0;function mn(e){if(!p||(pn+=e)<1/30)return;let t=Math.min(pn,.05);pn=0;let n=!1;for(let e=0;e<a.count;e++){if(a.kind[e]===1||a.held[e]||a.attached[e]||a.age[e]<.5||a.volume[e]<.00255)continue;let r=p.touched(a.x[3*e],a.x[3*e+1],a.x[3*e+2]);if(!r)continue;let i=Math.min(r.room,a.volume[e]*Math.min(1,2.5*t)),o=r.m.coat[r.k];if(!(i>1e-7))continue;let s=a.kind[e]===2?1:Math.max(0,Math.min(1,a.pigment[e]));r.m.red[r.k]=(r.m.red[r.k]*o+s*i)/(o+i),r.m.coat[r.k]=o+i,a.drain(e,i),a.volume[e]<.00255&&(n=!0)}n&&a.remove((e,t,n,r)=>{if(a.kind[r]===1||a.held[r]||a.attached[r]||a.volume[r]>=.00255)return!1;let i=p.touched(e,t,n);return i?(i.m.coat[i.k]+=a.volume[r],!0):!1})}function hn(){let e=K();return e<.55?{runny:1,tone:.05,grime:-.15+.4*K()}:e<.7?{runny:.85,tone:.3,grime:.1*K()}:{runny:.9,tone:.8,grime:K()<.5?-.8-.2*K():.75+.25*K()}}let gn=[],_n=[],vn=!1,yn=0,bn=[[0,.14,36,.36],[.3,.12,29,.22],[.6,.1,21,.13]];function xn(){vn=!0;let[e,t]=Et(),n=s.yaw||0,r=s.type===`fingers`?Math.atan2(Math.cos(n),Math.sin(n))+(K()<.5?Math.PI:0):K()*2*Math.PI,i=h?.22:1,a=h?.6:1;for(let[n,o,s,c]of bn)_n.push({u:e,v:t,wait:n+.04*K(),time:o,age:0,owed:0,volume:c*i,speed:s*a*(.85+.3*K()),aim:r+(K()-.5)*.7,rise:.9+.25*K(),id:++yn})}function Sn(e){for(let t=_n.length-1;t>=0;t--){let n=_n[t];if(n.wait>0){n.wait-=e;continue}let r=Math.min(e,n.time-n.age)/n.time;n.age+=e,n.owed+=n.volume*r;let s=0,c=0,l=0,u=0,d=[];for(;v&&n.owed>.0085*.4&&o.left>.0085;){let e=v.take(n.u,n.v,Math.min(n.owed,by));if(e<0)break;let t=a.volume[e];s+=t,c+=t*a.runny[e],l+=t*a.tone[e],u+=t*a.grime[e],n.owed-=t,a.held[e]=9,d.push(e),o.left=Math.max(0,o.left-t),o.emitted+=t}if(d.length&&a.remove((e,t,n,r)=>a.held[r]===9),s>0){let e=Math.min(1,n.age/n.time),t=n.speed*(1-.45*e),r=n.aim+.16*Math.sin(e*7+n.id),a=Math.cos(n.rise)*t,o=i.sample(n.u,n.v,[0,0,0]);gn.push({x:o[0],y:o[1]+.08,z:o[2],volume:s,runny:c/s,tone:l/s,grime:u/s,jet:n.id,vx:Math.cos(r)*a,vy:Math.sin(n.rise)*t,vz:Math.sin(r)*a})}n.age>=n.time&&_n.splice(t,1)}}function Cn(e){for(let t=gn.length-1;t>=0;t--){let n=gn[t],r=n.y;n.vy-=260*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e;let i=l.solidAt(n.x,n.z);r<=i&&n.y>i&&(n.y=i-.02,n.vy=Math.min(0,n.vy),n.vx*=.4,n.vz*=.4);let s=L(n.x,n.z)+.09;if(n.vy<0&&n.y<=s){let e=Math.max(1,Math.round(n.volume/by)),r=Math.hypot(n.vx,n.vz)||1;for(let t=0;t<e;t++){let i=(t-(e-1)/2)*.09,s=n.x+n.vx/r*i,c=n.z+n.vz/r*i,l=a.add(s,L(s,c)+.09,c,0);l<0?o.left+=n.volume/e:(a.volume[l]=n.volume/e,a.runny[l]=n.runny,a.tone[l]=n.tone,a.grime[l]=n.grime,a.tint(l))}gn.splice(t,1)}}}let wn=0,Tn=0,En={immersed:rt,field:P,floorAt:L,syncField:ee,cavity:v,sunk:D,steep:function(e,t){return p?O(e,t):h?.socket?(i.material(e,t,E),Math.hypot(E[0]-h.u,E[2]-h.v)<1.3*h.socket):!1},opening:T,bedAt:w,filled:S,spec:n,tissue:r,grid:i,goo:a,les:o,tool:s,flying:gn,wounds:u,smear:d,pad:f,coat:g,comedones:m,needle:_,blade:c,strings:A,tethers:we,bead:j,step:function(e){if(!(e>0))return;let t=Math.max(1,Math.min(3,Math.round(e*180))),c=e/t;for(let e=0;e<t;e++){ne+=c,bt(c);let d=n.volume?o.left/n.volume:1;if(r.setFill(n.volume?Math.min(1,d+.85*o.leaked/n.volume):d),r.step(d,l.project,c),e===t-1&&(i.update(),l.trim()),h){if(h.hidden&&(o.open||o.torn)&&!_.inside){let e=o.lanced&&!o.burst&&!o.torn,t=!o.lanced&&!o.burst&&!o.torn;t&&m.prick(h),(t||e&&!h.nick)&&m.pressed(h)&&(o.burst=!0),e&&h.nick&&!o.burst?m.nicked(h):(!e&&!t||o.burst)&&(m.reveal(h,!!o.burst),o.burst?o.torn=!0:u.seal(h.u,h.v,1.8*h.r))}if(o.plugged=!h.free,h.socket){let e=1-Math.max(0,Math.min(1,o.left/n.volume));h.settle+=(e-h.settle)*Math.min(1,c*3),(Math.abs(h.tear-Tn)>.02||Math.abs(h.settle-wn)>.04)&&(Tn=h.tear,wn=h.settle,a.stir())}}g2(c,ne,n,r,o,s,en),yt(c),gt(c),V.loose=o.open?m2(.05,.6,Ct):0,o.torn&&!vn&&xn(),Sn(c),st(c),Y(c),de(c),Ce(c),Cn(c),tn(c),v?.step(c),k(),m?.step(c),g?.step(c),mn(c),fn(c),cn(c),an(c),a.count&&a.step(c,V),l.settled(),it(c)}f.settle(),ee()},balance:function(){let e=p?.guts,t={inside:o.left+o.debt+o.bloodDebt+o.leaked+(e?.left??0),outside:0,tools:0,absorbed:s.absorbed,initial:n.volume+a.addedVolume+(e?.total??0),suppliedBlood:o.blood+M};for(let e of A)t.tools+=e.volume;for(let e of we)t.tools+=e.volume;t.tools+=j.volume;for(let e of u.holes)t.inside+=e.debt;for(let e of u.cuts)for(let n of e.owe)t.inside+=n||0;t.inside+=_t;for(let e of gn)t.outside+=e.volume;t.outside+=d.volume+(g?.volume??0)+(p?.coatVolume??0);for(let e=0;e<a.count;e++)a.held[e]!==3&&(t[a.held[e]===2?`inside`:a.attached[e]?`tools`:`outside`]+=a.volume[e]);return t},ceiling:l.ceiling,solid:l.solidAt,gravity:V.gravity,get time(){return ne},HALF:7};return En}var b3=new Q;function x3(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;b3.copy(t),b3[r]=0,b3.normalize();let l=.5*o/(o+s),u=1-b3.angleTo(e)/c;return Math.sign(b3[n])===1?u*l:s/(o+s)+l+l*(1-u)}var S3=class e extends ws{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new Q,c=new Q,l=new Q(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new Q,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=x3(m,c,`z`,`y`,i,n),f[a+1]=1-x3(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-x3(m,c,`z`,`y`,i,n),f[a+1]=1-x3(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-x3(m,c,`x`,`z`,i,e),f[a+1]=x3(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-x3(m,c,`x`,`z`,i,e),f[a+1]=1-x3(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-x3(m,c,`x`,`y`,i,e),f[a+1]=1-x3(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=x3(m,c,`x`,`y`,i,e),f[a+1]=1-x3(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},C3=e=>Math.min(1,Math.max(0,e)),w3=(e,t,n)=>e+(t-e)*n;function T3(e=1536){let t=E2(),n=t4(t),r=n.noise,i=new Uint8ClampedArray(e*e*4),a=new Uint8ClampedArray(e*e*4),o=new Float32Array(e*e),s=14/e;for(let c=0;c<e;c++)for(let l=0;l<e;l++){let u=l*s,d=c*s,f=c*e+l,p=4*f,{hue:m,blush:h,patches:g,fine:_,furrow:v,net:y,d1:b}=n.at(u,d),x=t()-.5,S=r(u*.86-1,d*.86+41)+.65*g+.35*_,C=_*8+x*5+5*g-7*v-7*y+3*C3(.45-b),w=19*m+10*h+6*r(u*7,d*7);i[p]=207+C+w*.44,i[p+1]=148+C+w+16*g,i[p+2]=129+C+w*.88+13*g,i[p+3]=255*(.53+.66*S-.29*v),o[f]=-.007*v-.0065*y+.0024*C3(.6-b)+.0038*_+.0012*x+.0022*r(u*32,d*32),a[p+3]=127+135*h+100*g+46*_}(function(e,t,n){let r=e/14;function i(a,o,s,c,l,u){for(let d=0;d<c;d++){s+=(n()-.5)*.85,a+=.022*Math.cos(s),o+=.022*Math.sin(s);let f=(.038+.035*l)*r,p=r*a,m=r*o,h=.14*l*Math.sin((d+.5)/c*Math.PI);for(let n=Math.max(0,Math.floor(m-f));n<=Math.min(m+f,e-1);n++)for(let r=Math.max(0,Math.floor(p-f));r<=Math.min(p+f,e-1);r++){let i=((r-p)**2+(n-m)**2)/(f*f);if(i>=1)continue;let a=(1-i)**3*h,o=(n*e+r)*4;t[o]+=a*3,t[o+1]-=a*52,t[o+2]-=a*37}u&&n()<.025&&i(a,o,s+(n()<.5?-1:1),25+n()*28,l*.56,!1)}}for(let e=0;e<75;e++){let t=n()*6.2832,r=e<18?.55+1.7*n():1.9+5.8*n();i(7+r*Math.cos(t),7+r*Math.sin(t),t+n()*2-1,50+n()*90,.42+.58*n(),!0)}})(e,i,t);let l=[],u=[];for(let n=0;n<1020;n++){let n=(t()*2-1)*7,c=(t()*2-1)*7,d=.032+.09*t()**2.3;if(n*n+c*c<.75||l.some(e=>(e.x-n)**2+(e.z-c)**2<(e.r+d+.12)**2))continue;l.push({x:n,z:c,r:d});let f=t()*6.2832,p=Math.cos(f),m=Math.sin(f),h=.66+.38*t(),g=t()>.73,_=.32+.61*t();!g&&t()<.29&&u.push({x:n,z:c,length:.26+t()**2*1.13,angle:.46+.6*r(n,c)+(t()-.5)*1.65,seed:t()});let v=d/s,y=(n+7)/s,b=(c+7)/s;for(let t=Math.max(0,Math.floor(b-2.3*v));t<=Math.min(e-1,b+2.3*v);t++)for(let n=Math.max(0,Math.floor(y-2.3*v));n<=Math.min(e-1,y+2.3*v);n++){let s=(n-y)/v,c=(t-b)/v,l=s*p+c*m,u=(c*p-s*m)/h,f=Math.sqrt(l*l+u*u)+.1*r(n*.16,t*.16);if(f>2.2)continue;let x=t*e+n,S=4*x,C=C3(1.18-f)**1.4,w=C3(1-((f-1.19)*1.32)**2)**2,T=g?C3(1.55-3.6*((l-.11)**2+(u+.08)**2)):0,E=d*(C*.68-T*.34);o[x]+=d*.064*w-E,a[S+2]=C3(E/.085)*255;let D=C*_*(d>.085?.8:.5),O=w*(5-2*u);i[S]=w3(i[S]-123*D+O,173+26*_,T*.78),i[S+1]=w3(i[S+1]-105*D+O,131+29*_,T*.78),i[S+2]=w3(i[S+2]-90*D+O,92+30*_,T*.78),i[S+3]+=70*w-165*C+190*T}}for(let n=0;n<260;n++){let a=t()*6.2832,c=(n<120?1+t()*1.6:1+t()*7)/s,l=e/2+c*Math.cos(a),u=e/2+c*Math.sin(a),d=(.025+.079*t()**2)/s,f=t()*6.2832,p=Math.cos(f),m=Math.sin(f),h=.29+.68*t();for(let t=Math.max(0,Math.floor(u-d));t<=Math.min(e-1,u+d);t++)for(let n=Math.max(0,Math.floor(l-d));n<=Math.min(e-1,l+d);n++){let a=((n-l)*p+(t-u)*m)/d,s=((n-l)*m-(t-u)*p)/d,c=h*C3((1-(a*a+3.1*s*s+r(n*.41,t*.41)*.62))*4)*(.51+.46*a),f=t*e+n,g=4*f;o[f]+=.016*c,i[g]+=30*c,i[g+1]+=40*c,i[g+2]+=20*c,i[g+3]*=1-c}}for(let t=0;t<o.length;t++){let n=127/(2*s);a[4*t]=128-n*((o[t+1]??0)-(o[t-1]??0)),a[4*t+1]=128-n*((o[t+e]??0)-(o[t-e]??0))}function d(t){let n=new is(new Uint8Array(t.buffer),e,e);return n.magFilter=c,n.minFilter=1008,n.generateMipmaps=!0,n.anisotropy=2,n.needsUpdate=!0,n}let f=d(i),p=d(a);return f.colorSpace=et,{map:f,normalMap:p,roots:u}}var E3={round:[[0,.62],[.3,.593],[.54,.522],[.74,.42],[.88,.295],[.97,.15]],level:[[0,.26],[.34,.247],[.6,.214],[.8,.16],[.93,.09]],flat:[[0,.05],[.34,.05],[.62,.048],[.84,.042],[.95,.024]]},e6=[[.87,.42],[.55,.72],[0,.86]],t6=[0,.16,.32,.48,.63,.77,.89,.97],n6=t6.map(e=>[e,0]),r6=n6.slice().reverse(),i6=14+t6.length*2,a6=[1.8,1.58,1.4,1.25,1.13,1.05,1],o6=2+a6.length,s6=o6+av.length-2,c6=o6+3,l6=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),u6=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function d6(e,t,n){return n?l6([.87,.57,.22],[.93,.7,.38],u6(0,.3,t)):e?l6([.028,.014,.006],[.17,.08,.022],u6(.25,.95,t)):l6(l6(l6([.045,.021,.008],[.4,.2,.048],u6(.08,.27,t)),[.66,.47,.19],u6(.24,.42,t)),[.83,.74,.5],u6(.42,.7,t))}function f6(e,t){let n=e-1,r=gv(e,t),i=new Set(r),a=new Map;for(let t of r){let r=t%n,o=t/n|0,s=o*e+r,c=s+1,l=s+e,u=l+1;o!==0&&i.has(t-n)||a.set(s,c),r!==n-1&&i.has(t+1)||a.set(c,u),o!==n-1&&i.has(t+n)||a.set(u,l),r!==0&&i.has(t-1)||a.set(l,s)}let o=[],s=a.keys().next().value;for(let e=s;o.length<2*a.size;e=a.get(e))o.push([e,e],[e,a.get(e)]);return{cells:r,loop:o}}function p6(e,t){let n=()=>{let e=new io,t=i6*49,n=new Float32Array(t*3),r=new Float32Array(t*3),i=[];for(let e=0;e+1<i6;e++)for(let t=0;t<48;t++){let n=e*49+t,r=n+48+1;i.push(n,n+1,r,n+1,r+1,r)}return e.setAttribute(`position`,new ga(n,3).setUsage(ot)),e.setAttribute(`color`,new ga(r,3).setUsage(ot)),e.setAttribute(`normal`,new ga(new Float32Array(t*3),3).setUsage(ot)),e.setAttribute(`grain`,new ga(new Float32Array(t*4),4).setUsage(ot)),e.setAttribute(`gash`,new ga(new Float32Array(t*3),3).setUsage(ot)),e.setAttribute(`sebum`,new ga(new Float32Array(t),1).setUsage(ot)),e.setIndex(i),e},r={value:new ci(.6,.5,.3)},i=new fu({vertexColors:!0,roughness:.62,specularIntensity:.55,envMapIntensity:.2,side:2});i.onBeforeCompile=e=>{e.uniforms.uSebum=r,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 grain; attribute vec3 gash; attribute float sebum; varying vec3 vGrain; varying float vTorn; varying vec3 vGash; varying float vSebum;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGrain = grain.xyz; vTorn = grain.w; vGash = gash; vSebum = sebum;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vGrain; varying float vTorn; varying vec3 vGash; varying float vSebum;
      uniform vec3 uSebum;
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
        // Вблизи шляпка сложена из ороговевших чешуек: тёмные пластинки,
        // янтарные швы между ними и редкие крупинки сала.
        float horny = near * (1.0 - vGash.z) * (1.0 - vTorn);
        float seam = (1.0 - smoothstep(0.0, 0.17, abs(grit(at * 12.0 + 61.0) + 0.45 * (grit(TILT * at * 25.0 + 67.0) - 0.5) - 0.5))) * horny;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.35 + vec3(0.012, 0.006, 0.0015), seam * 0.6);
        diffuseColor.rgb += vec3(0.034, 0.022, 0.008) * smoothstep(0.72, 0.9, grit(at * 22.0 + 2.0)) * horny;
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
        diffuseColor.rgb *= 1.0 - 0.85 * vGash.y * (1.0 - smoothstep(0.03, 0.12, away));
        // Гной, налипший на пробку: край потёка неровный и мягкий, тонкое
        // место просвечивает.
        float smeared = vSebum + 0.34 * (grit(at * 4.0 + 23.0) - 0.5) * min(1.0, vSebum * 4.0);
        float wetted = smoothstep(0.05, 0.55, smeared);
        // Мокрое блестит уже от тончайшей плёнки, цвет гноя — только от слоя.
        float gloss = smoothstep(0.0, 0.07, vSebum);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.95, 0.9, 0.82), gloss * (1.0 - wetted));
        diffuseColor.rgb = mix(diffuseColor.rgb, uSebum * (0.94 + 0.12 * grit(TILT * at * 8.0)), 0.93 * wetted);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.specularColorBlended *= 1.0 + 1.4 * gloss;
material.specularF90 = mix(material.specularF90, 1.0, gloss);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(0.32 + 0.34 * patchy + 0.22 * seam, 0.3 + 0.4 * curd, vTorn) * mix(1.0, 0.62, vGash.z);
roughnessFactor = mix(roughnessFactor, 0.16, gloss);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        vec3 crumbAt = TILT * vGrain * 30.0;
        vec3 crumb = vec3(grit(crumbAt), grit(crumbAt + 31.7), grit(crumbAt + 57.3)) - 0.5;
        float crumbNear = clamp(1.6 - 26.0 * length(fwidth(vGrain)), 0.0, 1.0);
        vec3 lumpAt = TILT * vGrain * 17.0;
        vec3 lumps = vec3(grit(lumpAt + 3.1), grit(lumpAt + 71.9), grit(lumpAt + 13.3)) - 0.5;
        normal = normalize(normal + mat3(viewMatrix) * (crumb * mix(0.42, 0.7, vTorn) + lumps * 0.8 * vTorn) * crumbNear * (1.0 - 0.85 * wetted));`)};let a=t=>(t.frustumCulled=!1,t.visible=!1,t.receiveShadow=!0,e.add(t),t),o=new io,s=new io,c=null,l=null,u=[],d=null,f=null,p=[],m=e=>{for(;p.length<=e;){let e=a(new ns(n(),i));e.castShadow=!0,p.push({mesh:e,piece:null,stamp:-1})}return p[e]};for(let e=0;e<14;e++)m(e);let h=new Float32Array(3),g=new Q,_=new Q,v=new Q,y=new Q,b=new Float32Array(126);function x(e,t,n){let r=e.pore,i=e.n,a=e.tornHead?n6:E3[r.face],o=e.tornTail?r6:e6,s=i+a.length+o.length,c=t.geometry,l=c.attributes.position.array,u=c.attributes.color.array,d=c.attributes.grain.array;o3(e,b);let f=e.slit,p=c.attributes.gash.array;for(let t=0;t<s;t++){let n=t<a.length?a[t]:t>=a.length+i?o[t-a.length-i]:null,s=t<a.length?-1:1,c=n&&(s<0?e.tornHead:e.tornTail),m=Math.max(0,Math.min(i-1,t-a.length)),x=3*m;g.fromArray(b,9*m),_.fromArray(b,9*m+3),v.fromArray(b,9*m+6);let S=(e.flat[Math.max(0,m-1)]+2*e.flat[m]+e.flat[Math.min(i-1,m+1)])/4,C=e.radius[m],w=n?n[0]:1,T=n?s*C*n[1]*(1-S):0,E=e.holes>0&&s<0&&n;E&&n[0]===0&&(T=C*Math.min(.9,.35+.2*e.holes)),h[0]=e.x[x]+g.x*T,h[1]=e.x[x+1]+g.y*T,h[2]=e.x[x+2]+g.z*T;let D=-g.z,O=g.x,k=Math.hypot(D,O);k<.2?(D=1,O=0):(D/=k,O/=k);let A=(e.from+m)/13,j=c?l6(d6(r.old,Math.min(1,A+.2),r.pale),r.pale?[.7,.55,.26]:r.old?[.1,.048,.014]:[.32,.2,.065],r.pale?.3:.75):d6(r.old,A,r.pale);for(let i=0;i<=48;i++){let o=i%48/48*2*Math.PI,b=Math.cos(o),x=Math.sin(o),k=b*C*w,A=x*C*w,M=(e.from+m)*r.step,N=M+T,P=1+(r.pale?.17*(rv(b*2.3+M*7+r.seed,x*2.3-M*5)-.5)+.13*(rv(M*13+e.id,r.seed)-.5):0)+.07*(rv(k*7+r.seed+M*1.5,A*7+M*2)-.5)*(c?1.1:1+.5*S),F=C*w*P,I=(_.x*b+v.x*x)*F,L=(_.y*b+v.y*x)*F,R=(_.z*b+v.z*x)*F;if(S>0){let e=I*D+R*O;I+=D*e*.55*S,R+=O*e*.55*S,L*=1-.72*S}let z=3*(t*49+i),B=1,ee=1,V=0;if(f&&!c&&(V=1-u6(.7*f.deep,f.deep,Math.max(0,t-a.length)*r.step))>0){y.set(f.x,0,f.z).cross(g).normalize(),ee=(I*y.x+L*y.y+R*y.z)/(C||1);let e=Math.abs(ee),n=1-u6(0,.42,e),r=u6(0,.3,e)*(1-u6(.3,.85,e)),i=Math.sign(Math.round(ee*1e4))*C*.04*r*V;if(I+=y.x*i,L+=y.y*i,R+=y.z*i,t<a.length){let e=Math.min(f.deep,.3*C)*n*V;I+=g.x*e,L+=g.y*e,R+=g.z*e}else{let e=1-.1*n*V;I*=e,L*=e,R*=e}}if(p[3*t*49+3*i]=ee,p[3*t*49+3*i+1]=V,p[3*t*49+3*i+2]=+!!r.pale,c){let t=b*w,n=x*w,i=.3*(rv(t*1.6+e.id*1.7,n*1.6+r.seed)-.5)+.08*(rv(t*3+r.seed,n*3+e.id)-.5),a=.18*u6(.55,.95,w)*Math.max(0,rv(b*2.2+e.id,x*2.2+r.seed)-.4),o=s*C*(1-S)*(i+a-.1*(1-w*w));I+=g.x*o,L+=g.y*o,R+=g.z*o,B=Math.max(.6,Math.min(1.25,1+1.7*(i+a-.04)))}let te=t<a.length&&!c&&r.face===`flat`?rv(b*w*3.3+r.seed,x*w*3.3):0;l[z]=h[0]+I,l[z+1]=h[1]+L,l[z+2]=h[2]+R;let H=z/3*4;d[H]=k+r.seed,d[H+1]=N,d[H+2]=A,d[H+3]=+!!c;let ne=(t<a.length&&!c&&!r.pale?.68+.32*w*w:1)*(E?n[0]===0?.08:n[0]<.6?.35:1:1),U=t<a.length&&!c&&!r.pale?u6(.6,1,w):0;u[z]=j[0]*ne*B+.075*te+.04*U,u[z+1]=j[1]*ne*B+.045*te+.018*U,u[z+2]=j[2]*ne*B+.017*te+.004*U}}c.setDrawRange(0,(s-1)*48*6),c.attributes.position.needsUpdate=c.attributes.color.needsUpdate=c.attributes.grain.needsUpdate=c.attributes.gash.needsUpdate=c.attributes.sebum.needsUpdate=!0;for(let e=s;e<i6;e++)l.copyWithin(3*e*49,3*(s-1)*49,3*s*49);c.computeVertexNormals();let m=c.attributes.normal.array,x=e=>{let t=0,n=0,r=0;for(let i of e)t+=m[i],n+=m[i+1],r+=m[i+2];let i=1/(Math.hypot(t,n,r)||1);for(let a of e)m[a]=t*i,m[a+1]=n*i,m[a+2]=r*i};for(let e=0;e<s;e++)x([3*e*49,3*(e*49+48)]);for(let[e,t]of[[0,a[0]],[s-1,o[o.length-1]]])t[0]===0&&x(Array.from({length:49},(t,n)=>3*(e*49+n)));n?function(e,t,n,r,i){let a=t.geometry,o=a.attributes.position.array,s=a.attributes.normal.array,c=a.attributes.sebum.array;for(let t=0;t<n;t++){let n=Math.max(0,Math.min(e.n-1,t-r.length));for(let r=0;r<16;r++){let a=(r+1)%16,o=(r+16-1)%16;S[t*16+r]=(2*i.thickness(e,n,r)+i.thickness(e,n,a)+i.thickness(e,n,o)+i.thickness(e,Math.max(0,n-1),r)+i.thickness(e,Math.min(e.n-1,n+1),r))/6}}for(let e=0;e<n;e++){let t=e===0||e===n-1,r=0;if(t)for(let t=0;t<16;t++)r+=S[e*16+t]/16;for(let n=0;n<=48;n++){let i=n%48/48*16,a=i|0,l=i-a,u=t?r:S[e*16+a]*(1-l)+S[e*16+(a+1)%16]*l,d=e*49+n,f=.8*Math.max(0,u-.015);for(let e=0;e<3;e++)o[3*d+e]+=s[3*d+e]*f;c[d]=Math.min(1,Math.max(0,(u-.002)/.045))}}for(let e=n;e<i6;e++)o.copyWithin(3*e*49,3*(n-1)*49,3*n*49)}(e,t,s,a,n):c.attributes.sebum.array.fill(0)}let S=new Float32Array(i6*16),C=[0,0,0],w=[0,0,0],T=[0,0,0],E=e=>e.free?0:Math.max(0,e.out-e.body.from*e.step);function D(e,t,n){let r=e.r0+.12;for(let i=0;i<5;i++){let a=e.u+(i===1?r:i===2?-r:0),o=e.v+(i===3?r:i===4?-r:0);t.sample(a,o,w),n.set(w,3*i)}n[15]=fv(e),n[16]=e.depth,n[17]=E(e),n[20]=e.lip*.1;let i=e.free?0:3*Math.max(0,Math.min(e.body.n-1,Math.round((e.out+e.lift)/e.step-e.body.from)));return n[18]=e.free?0:e.body.x[i],n[19]=e.free?0:e.body.x[i+2],n}function O(e,t,n,r){let{position:i,normal:a,uv:o,raw:s}=d,c=i.array,l=e.loop.length,u=n.out,f=fv(t),p=.3*f*u6(0,.18,E(t)),m=1-.05*u6(0,.12,E(t)),h=null;if(!t.free){let e=t.body,n=Math.max(0,Math.min(e.n-1,(t.out+t.lift)/t.step-e.from)),r=n|0,i=Math.min(e.n-1,r+1),a=n-r;h=[e.x[3*r]*(1-a)+e.x[3*i]*a,e.x[3*r+2]*(1-a)+e.x[3*i+2]*a]}for(let r=0;r<s6;r++)for(let i=0;i<l;i++){let a=e.first+r*l+i,d=3*a,[g,_]=e.loop[i];if(r===0){for(let e=0;e<3;e++)c[d+e]=(u[3*g+e]+u[3*_+e])/2;continue}let v=e.angle[i]-e.skew[i]*Math.max(0,1-(r-1)/4),y=Math.cos(v),b=Math.sin(v),x=e.edge[2*i],S=e.edge[2*i+1],w=Math.min(.8*f,.7*(Math.hypot(x-t.u,S-t.v)-f)),T,E,D=0,O=1,k=1;if(r<o6){O=a6[Math.max(0,r-2)];let e=f*m+w*(O-1)/.8;k=e,T=t.u+y*e,E=t.v+b*e,r===1&&(T=(T+x)/2,E=(E+S)/2,O=3),D=O<pv.reach?.006*(O===1)+mv(O)*f*t.lip:0}else{let[e,n]=(t.profile??av)[r-o6+1],i=1+.3*n*(rv(y*2.3+t.seed+r,b*2.3+t.seed)-.5),a=f*e*m*i;k=a,T=t.u+y*a,E=t.v+b*a;let o=pv.depth*f*t.lip;D=.006+o+n*Math.max(.02,t.depth-o)}n.sample(T,E,C);let A=O<2.2?Math.exp(-(((O-1.16)/.3)**2)):0,j=h&&r>1?1-u6(1.04,1.6,O):0;j>0&&(C[0]+=(h[0]+y*k-C[0])*j,C[2]+=(h[1]+b*k-C[2])*j),c[d]=C[0],c[d+1]=C[1]-D+p*A,c[d+2]=C[2],o.array[2*a]=T/14+.5,o.array[2*a+1]=E/14+.5,s.array[2*a+1]=Math.max(0,D-.006),s.array[2*a]=e.mark}let g=e.first+s6*l;n.sample(t.u,t.v,C),c[3*g]=C[0],c[3*g+1]=C[1]-.006-t.depth,c[3*g+2]=C[2],s.array[2*g+1]=t.depth,s.array[2*g]=e.mark;let _=g+1,v=a.array;v.fill(0,3*e.first,3*_);for(let t of[e.skin,e.wall])for(let e=0;e<t.length;e+=3){let n=3*t[e],r=3*t[e+1],i=3*t[e+2],a=c[r]-c[n],o=c[r+1]-c[n+1],s=c[r+2]-c[n+2],l=c[i]-c[n],u=c[i+1]-c[n+1],d=c[i+2]-c[n+2],f=o*d-s*u,p=s*l-a*d,m=a*u-o*l;for(let e of[n,r,i])v[e]+=f,v[e+1]+=p,v[e+2]+=m}for(let t=e.first;t<_;t++){let n=3*t;if(t<e.first+l){let[i,a]=e.loop[t-e.first];for(let e=0;e<3;e++)v[n+e]=r[3*i+e]+r[3*a+e]}let i=1/(Math.hypot(v[n],v[n+1],v[n+2])||1);v[n]*=i,v[n+1]*=i,v[n+2]*=i}for(let t of[i,a,o,s])t.addUpdateRange(e.first*t.itemSize,(_-e.first)*t.itemSize)}let k=new Float32Array(21),A=null,j=e=>e.hidden||e.socket>0,M=()=>A?.list.map(e=>e.hidden?1:e.socket?2:0).join(``)??``;return{load:function(e,n){for(let e of p)e.mesh.visible=!1,e.piece=null;t.uPoreReach.value=0;for(let e of t.uPore.value)e.set(0,0,0,0);u=[],c&&(c.visible=l.visible=!1),A=e.comedones,e.comedones&&function(e,t){let n=e.grid.M,r=14/(n-1);u=[];let i=0;for(let t of e.comedones.list){let{cells:a,loop:o}=f6(n,t),s=o.length,c=new Float32Array(2*s),l=new Float32Array(s),d=new Float32Array(s+1);o.forEach(([e,t],i)=>{c[2*i]=(e%n+t%n)/2*r-7,c[2*i+1]=((e/n|0)+(t/n|0))/2*r-7});for(let e=1;e<=s;e++)d[e]=d[e-1]+Math.hypot(c[e%s*2]-c[2*e-2],c[e%s*2+1]-c[2*e-1]);let f=0,p=0;for(let e=0;e<s;e++){let n=Math.atan2(c[2*e+1]-t.v,c[2*e]-t.u)-2*Math.PI*d[e]/d[s];f+=Math.sin(n),p+=Math.cos(n)}let m=Math.atan2(f,p),h=new Float32Array(s);for(let e=0;e<s;e++){l[e]=m+2*Math.PI*d[e]/d[s];let n=l[e]-Math.atan2(c[2*e+1]-t.v,c[2*e]-t.u);h[e]=Math.atan2(Math.sin(n),Math.cos(n))}let g=[],_=[],v=i;for(let e=0;e<s;e+=2){let t=v+e,n=v+(e+2)%s,r=v+s+e,i=v+s+e+1,a=v+s+(e+2)%s;g.push(t,r,i,t,i,n,n,i,a)}for(let n=1;n+1<s6;n++)for(let r=0;r<s;r++){let i=v+n*s+r,a=v+n*s+(r+1)%s;(n+1<(t.span?o6:e.spec.maggots?o6+1:c6)?g:_).push(i,i+s,a,a,i+s,a+s)}let y=v+s6*s;for(let e=0;e<s;e++)_.push(v+(s6-1)*s+e,y,v+(s6-1)*s+(e+1)%s);u.push({cells:a,loop:o,edge:c,angle:l,skew:h,first:v,skin:g,wall:_,mark:e.spec.maggots?3:2,at:new Float32Array(21),stamp:!1}),i=y+1}let p=(e,t=Float32Array)=>new ga(new t(i*e),e).setUsage(ot);d={position:p(3),normal:p(3),uv:p(2),raw:p(2)};for(let[t,n]of u.entries()){let r=e.comedones.list[t],i=n.loop.length,a=d.uv.array,o=d.raw.array;for(let e=0;e<i;e++)a[2*(n.first+e)]=n.edge[2*e]/14+.5,a[2*(n.first+e)+1]=n.edge[2*e+1]/14+.5;let s=n.first+s6*i;a[2*s]=r.u/14+.5,a[2*s+1]=r.v/14+.5;for(let e=n.first;e<=s;e++)o[2*e]=n.mark}for(let[e,t]of[[o,{uv:`uv`,raw:`raw`}],[s,{uv:`raw`,skin:`uv`}]]){e.dispose();for(let t of[`position`,`normal`])e.setAttribute(t,d[t]);for(let[n,r]of Object.entries(t))e.setAttribute(n,d[r])}c||(c=a(new ns(o,t.skin)),l=a(new ns(s,t.wall))),f=null}(e,n)},update:function(e,n,i){let a=e.comedones;if(!a)return;let h=0,g=i.join()+`|`+M();if(g!==f){f=g;for(let[e,t]of[[o,`skin`],[s,`wall`]]){let n=u.flatMap((e,n)=>i.includes(n)||j(a.list[n])?[]:e[t]);e.setIndex(n.length?new _a(n,1):[])}c.visible=l.visible=a.list.some((e,t)=>!j(e)&&!i.includes(t));for(let e of u)e.stamp=!1}for(let e of Object.values(d))e.clearUpdateRanges();let _=!1;for(let r=0;r<a.list.length;r++){let o=a.list[r],s=u[r];if(t.uPore.value[r].set(o.u,o.v,o.hidden||o.nicked||o.socket?0:fv(o),o.free?.5:1),h=Math.max(h,Math.hypot(o.u,o.v)+o.r*2.5+(e.spec.maggots?1.6:0)),j(o)||i.includes(r))continue;D(o,e.grid,k);let c=!s.stamp;for(let e=0;e<k.length&&!c;e++)c=Math.abs(k[e]-s.at[e])>.003;let l=e.grid.out,f=d.position.array;for(let e=0;e<s.loop.length&&!c;e+=2){let t=3*s.loop[e][0],n=3*(s.first+e);c=Math.abs(l[t]-f[n])+Math.abs(l[t+1]-f[n+1])+Math.abs(l[t+2]-f[n+2])>2e-4}c&&(s.at.set(k),s.stamp=!0,_=!0,O(s,o,e.grid,n))}if(_)for(let e of[`position`,`normal`,`uv`,`raw`])d[e].needsUpdate=!0;let v=0;for(let t of a.pieces){if(t.gone||t.seated&&t.pore.hidden)continue;let n=m(v++);n.mesh.visible=!0;let i=e.coat&&t.pore.pale?e.coat:null;(n.piece!==t||n.stamp!==t.stamp||i&&n.wet!==i.version)&&(n.piece=t,n.stamp=t.stamp,n.wet=i?.version,i&&(e.goo.pusColor(.35,T),r.value.setRGB(T[0],T[1]*.96,T[2]*.86)),x(t,n.mesh,i))}for(let e=v;e<p.length;e++)p[e].mesh.visible=!1,p[e].piece=null;t.uPoreReach.value=h},materials:[i],get key(){return M()},get cells(){return u.flatMap((e,t)=>j(A.list[t])?[]:e.cells)}}}function m6(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,h6(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>h6(e,c,l));return h.setIndex(u),h}function h6(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var g6=32,_6=[1,.95,.8,.55,.28,0],v6=94+8*_6.length,y6=Float64Array.from({length:33},(e,t)=>t%g6/g6*2*Math.PI),b6=y6.map(Math.cos),x6=y6.map(Math.sin),S6=y6.map(e=>Math.max(0,Math.cos(e-(Math.sin(e)>0?.8:-.8)))**24),C6=y6.map(e=>Math.max(0,Math.cos(4*e+.4))**6),w6=(e,t,n)=>Math.max(t,Math.min(n,e)),T6=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function E6(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return(T6(n,r)*(1-o)+T6(n+1,r)*o)*(1-s)+(T6(n,r+1)*(1-o)+T6(n+1,r+1)*o)*s}var eb={wide:.46},tb=(e,t,n)=>Math.max(t,Math.min(n,e)),nb=.012,rb=.034,ib=`
  vec3 lensLamp(vec3 n, vec3 eye, float gloss) {
    vec3 r = reflect(-eye, n);
    vec2 q = r.xy - vec2(-0.38,0.39);
    vec2 b = r.xy - vec2(0.30,0.53);
    float k = 0.64 + gloss*1.9;
    float a = exp(-dot(q,q*vec2(23.0,145.0))*k);
    float e = exp(-dot(b,b*vec2(95.0,21.0))*k);
    return vec3(1.0,0.98,0.94) * max(0.0,r.z) * (a+e*0.72) * gloss * gloss;
  }`,ab=e=>{let t=180 .toFixed(1);return`float dimpleNode(vec2 i) { return textureLod(${e}, i / ${t}, 0.0).b; }
    float dimple(vec2 at) {
      vec2 g = at * ${t}, i = floor(g), f = g - i;
      // Выход из функции один: на ранний return компилятор Direct3D ругается.
      bool upper = f.x + f.y >= 1.0;
      vec2 o = i + (upper ? vec2(1.0) : vec2(0.0)), w = upper ? 1.0 - f : f;
      float s = upper ? -1.0 : 1.0, a = dimpleNode(o);
      return a + (dimpleNode(o + vec2(s, 0.0)) - a) * w.x + (dimpleNode(o + vec2(0.0, s)) - a) * w.y;
    }`};function ob(e={value:0},t={value:new Z(.86,.74)}){let n=new fu({vertexColors:!0,roughness:.12,ior:1.42,transparent:!0,depthWrite:!0});return n.onBeforeCompile=n=>{n.uniforms.uMatte=e,n.uniforms.uHue=t,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 media; attribute vec4 rim; varying vec4 vMedia; varying vec2 vRim; varying vec3 vTilt; varying vec3 vLab;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMedia=media; vRim=rim.xy; vTilt=normalMatrix*vec3(rim.z,0.0,rim.w); vLab=position;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec4 vMedia; varying vec2 vRim; varying vec3 vTilt; varying vec3 vLab;
        uniform float uMatte;
        uniform vec2 uHue;
        ${ib}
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
        }
        // Три независимых шума за те же восемь выборок.
        vec3 labNoise3(vec3 p) {
          vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(mix(labHash(i), labHash(i+vec3(1,0,0)), f.x), mix(labHash(i+vec3(0,1,0)), labHash(i+vec3(1,1,0)), f.x), f.y),
            mix(mix(labHash(i+vec3(0,0,1)), labHash(i+vec3(1,0,1)), f.x), mix(labHash(i+vec3(0,1,1)), labHash(i+vec3(1,1,1)), f.x), f.y), f.z) * 2.0 - 1.0;
        }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float horn = max(0.0, vMedia.y), hidden = max(0.0, -vMedia.y), blood = vMedia.z, clot = clamp(vMedia.w, 0.0, 1.0), sheer = clamp(-vMedia.w, 0.0, 1.0), crust = clamp(vMedia.w - 1.0, 0.0, 1.0) * blood;
        // Волокна есть только у роговой пробки: на гное полосы читаются муаром.
        float fib = mix(labNoise(vLab*5.5+31.0), sin(dot(vLab,vec3(37.0,19.0,-13.0)) + 3.0*sin(dot(vLab,vec3(8.1,21.0,3.1)))), horn);
        // Комковат густой непрозрачный гной и сало; жидкий ровный.
        float curd = clamp(0.45 - 1.4*sheer + 0.6*uMatte, -1.0, 1.0) * (1.0 - blood);
        diffuseColor.rgb *= 1.0 + (vec3(0.16,0.20,0.32) + 0.055*fib) * curd * (1.0-horn) + 0.085*fib*horn;
        // Вблизи гной неоднороден: комочки белее и желтее, мелкая крупка.
        float pusy = (1.0 - blood) * (1.0 - horn) * (1.0 - uMatte), near = 1.0 - smoothstep(0.006, 0.018, length(fwidth(vLab)));
        float flock = 0.0, clod = 0.0, grit = 0.0;
        if (pusy > 0.01) {
          vec3 spot = vLab + vec3(vRim.y - 0.5, 0.0, 0.5 - vRim.y) * 0.8, drift = mix(vLab, spot, 0.2);
          float lumps = 0.65 * labNoise(spot * 5.0 + 11.0) + 0.35 * labNoise(spot * 13.0 + 3.0);
          diffuseColor.rgb *= 1.0 + pusy * vec3(0.05, 0.085, 0.18) * lumps;
          diffuseColor.rgb *= 1.0 - pusy * near * smoothstep(0.3, 0.75, labNoise(spot * 33.0 + 23.0)) * vec3(0.03, 0.06, 0.11);
          // Гной не бывает чистым: желтее и темнее пятнами, бурая крупка и
          // нитки крови.
          vec3 wide = labNoise3(spot * 2.6 + 71.0), mid = labNoise3(drift * 7.0 + 29.0), tiny = labNoise3(drift * 18.0 + 3.0);
          clod = mid.y; grit = tiny.z;
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.9, 0.82, 0.55), pusy * smoothstep(0.1, 0.55, wide.y) * 0.8);
          float speck = smoothstep(0.2, 0.75, tiny.x) * smoothstep(-0.1, 0.45, wide.x);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.3, 0.12, 0.035), 0.45 * speck * pusy);
          // Комья белее и плотнее, между ними желтовато-зелёная жижа.
          float curdle = smoothstep(0.02, 0.4, clod);
          diffuseColor.rgb *= mix(vec3(0.9, 0.9, 0.68), vec3(1.07, 1.08, 1.12), mix(0.62, curdle, pusy * max(curd, 0.25)));
          // Хлопья и комочки кучками: есть и в жидком гное.
          flock = smoothstep(0.06, 0.62, 0.7 * mid.x + 0.3 * tiny.y) * smoothstep(-0.2, 0.3, wide.z) * smoothstep(0.7, 0.98, pusy);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9, 0.84, 0.6), 0.6 * flock);
          float thread = (1.0 - smoothstep(0.01, 0.2, abs(mid.z - 0.12))) * smoothstep(0.2, 0.6, wide.z);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.46, 0.09, 0.04), 0.3 * thread * pusy);
        }
        // Кровь с гноем не размывается в ровную муть: прожилками. Шум сдвинут
        // меткой капель, поэтому прожилки текут вместе с жидкостью. Переход
        // непрерывный: у чистого гноя и чистой крови цвет остаётся своим.
        if (blood > 0.01 && blood < 0.995 && horn < 0.01) {
          // Смесь выходит бурой: те же степени, что у капли в goo.js.
          float half0 = 4.0 * blood * (1.0 - blood);
          vec3 soak = vec3(1.536 + 0.35 * half0, 5.48 - 0.4 * half0, 5.04 + 0.2 * half0);
          vec3 cream = min(diffuseColor.rgb * exp(soak * blood), vec3(0.9));
          // Оттенок гноя: без него пересчёт по смеси уходит в зелёный.
          cream.g = min(cream.g, cream.r * uHue.x); cream.b = min(cream.b, cream.g * uHue.y);
          vec2 q = vLab.xz * 3.4 + (vRim.y - 0.5) * vec2(1.1, -0.8);
          q += 1.1 * vec2(labNoise(vec3(q * 0.7, 3.0)), labNoise(vec3(q * 0.7, 9.0)));
          float streak = 0.74 * labNoise(vec3(q.x, q.y * 1.4, 1.0)) + 0.26 * labNoise(vec3(q * 2.3, 5.0));
          float uneven = clamp(6.0 * blood * (1.0 - blood), 0.0, 1.0);
          // Разводы мягкие: переход розовый, без белой каймы вокруг прожилки.
          float mm = mix(blood, smoothstep(-0.2, 1.2, blood + 0.55 * streak * uneven), 0.7 * uneven);
          float half1 = 4.0 * mm * (1.0 - mm);
          diffuseColor.rgb = cream * exp(-vec3(1.536 + 0.35 * half1, 5.48 - 0.4 * half1, 5.04 + 0.2 * half1) * mm);
          // Грязнее и тусклее чистой краски: взвесь, свёртки, распавшаяся ткань.
          float grey = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          diffuseColor.rgb = mix(diffuseColor.rgb, grey * vec3(1.52, 0.8, 0.68), 0.38 * half1) * (1.0 - 0.12 * half1);
          // Сгустки и бурая муть там, где кровь мешается с гноем.
          float mud = smoothstep(0.12, 0.55, labNoise(vec3(q * 1.7, 13.0)));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.032, 0.024), 0.62 * mud * half1);
        }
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
        // Просвечивающий гной в толще насыщеннее, по тонкому краю бледнее.
        float serous = sheer * (1.0 - blood) * (1.0 - horn) * (1.0 - uMatte);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.97, 0.87, 0.66), serous * thick);
        diffuseColor.rgb *= 1.0 + 0.14 * serous * (1.0 - thick);
        // Кровь непрозрачна, гной почти тоже: жидкий и сукровичный просвечивают.
        // Тонкий край крови просвечивает алым, дальше слой тёмный.
        float sheet = smoothstep(0.6, 0.92, blood) * (1.0 - clot) * smoothstep(${.015.toFixed(4)}, ${.052.toFixed(4)}, vRim.x);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.34, 0.018, 0.01), 0.6 * sheet);
        // Глубина видна: толстый слой крови почти чёрно-бордовый.
        diffuseColor.rgb *= mix(1.0, mix(1.12, 0.62, smoothstep(0.12, 0.85, vMedia.x)), smoothstep(0.7, 0.95, blood) * (1.0 - crust));
        diffuseColor.a = mix(1.0 - sheer * (0.11 + 0.3*(1.0-thick)), 1.0, max(max(horn,clot), smoothstep(0.08,0.45,blood))) * smoothstep(0.0, mix(0.035, 0.025, blood), vMedia.x);
        // Кромка плёнки: гладкая линия в пиксель шириной.
        float soften = 0.75 * fwidth(vRim.x) + 1e-5;
        diffuseColor.a *= 1.0 - smoothstep(-soften, soften, vRim.x - ${.052.toFixed(4)});
        if (diffuseColor.a < 0.004) discard;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        // Кровь глянцевая, гной жирный и матовее, с крупинками.
        roughnessFactor = clamp(mix(0.12 + 0.018*fib + 0.05*curd + 0.06*clot + 0.24*horn + (1.0 - blood) * (0.19 + 0.13*abs(curd) - 0.12*sheer), 0.6 + 0.04*fib, crust), 0.065, 0.66);
        // Блестит не вся поверхность разом: где мокрее, где комья и плёнка.
        roughnessFactor = clamp(roughnessFactor * (1.0 + 0.4 * fib * (1.0 - horn)) + 0.5 * blood * (1.0 - blood) * (1.0 - horn) + 0.035 * blood * (1.0 - clot), 0.07, 0.66);
        roughnessFactor = mix(roughnessFactor, 0.6, paste);`).replace(`#include <normal_fragment_maps>`,`
        // Свернувшееся идёт мелкими комками.
        float knot = labNoise(vLab * 9.0), grain = 0.7 * labNoise(vLab * 7.0 + 19.0) + 0.3 * labNoise(vLab * 17.0 + 5.0);
        float relief = 0.0006 * fib + 0.006*curd + 0.007 * grain * (1.0 - blood) * (1.0 - horn) + 0.01 * clot * knot * (1.0 - 0.7*crust) - 0.006 * crack
          + 0.014 * flock
          + 0.05 * smoothstep(0.0, 0.5, clod) * max(curd, 0.2 * (1.0 - blood)) * (1.0 - horn) + 0.006 * grit * (1.0 - blood) * (1.0 - horn)
          + (blood > 0.01 ? (0.017 * labNoise(vLab * 3.4 + 67.0) + 0.006 * knot) * blood * (1.0 - horn) * (1.0 - hidden) : 0.0)
          + 0.0014 * labNoise(vLab * 31.0 + 3.0) * pusy * near
          + uMatte * (1.0 - blood) * (0.04 * labNoise(vLab * 10.0 + 41.0) + 0.012 * labNoise(vLab * 26.0 + 7.0));
        vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
        vec3 rx = cross(dy,normal), ry = cross(normal,dx);
        float det = dot(dx,rx);
        normal = normalize(max(abs(det),1e-10)*normal - sign(det)*(rx*dFdx(relief)+ry*dFdy(relief)));
        // Капля закругляется у кромки: наклон по расстоянию до контура считается
        // в каждом пикселе, и блик идёт по краю ровной линией.
        float round = smoothstep(${(.06-.05).toFixed(4)}, ${.054.toFixed(4)}, vRim.x);
        normal = normalize(normal + vTilt * (0.55 * round * round));`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
        reflectedLight.indirectDiffuse *= 1.0 - 0.45 * hidden;
        reflectedLight.indirectSpecular *= 1.0 - (0.85 - 0.35 * blood) * hidden;
        reflectedLight.directSpecular *= 1.0 - 0.75 * hidden;
        // Кровь отражает лампу бликом, а не бледными пятнами неба во всю лужу.
        reflectedLight.indirectSpecular *= 1.0 - 0.62 * smoothstep(0.6, 0.9, blood);
        reflectedLight.indirectSpecular += mix(0.75, 1.15, blood) * (1.0 - 0.85 * hidden) * (1.0 - 0.8 * crust) * lensLamp(normal,normalize(vViewPosition),1.0-roughnessFactor);
        // Холодное небо в матовой пасте не отражается: иначе она болотная.
        reflectedLight.indirectSpecular *= 1.0 - 0.8 * paste;
        #if NUM_DIR_LIGHTS > 0
          float cosine = dot(normal, directionalLights[0].direction);
          vec3 back = vec3(1.0,0.94,0.59) * (0.035 + (0.07 + 0.14 * sheer) * (1.0-thick));
          float wrap = 0.5 * (1.0 + cosine) - max(0.0,cosine);
          reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb *
            RECIPROCAL_PI * (0.46 * wrap + back * max(0.0,-cosine)) * (1.0 - 0.8 * horn) * (1.0 - hidden);
        #endif`)},n}var sb={key:`nitrile`,patch(e){e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float along; varying float vAlong;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vAlong = along;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying float vAlong;
      float speck(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      float knit(vec3 p) {
        vec3 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.0-15.0)+10.0);
        return mix(mix(mix(speck(i), speck(i+vec3(1,0,0)), f.x), mix(speck(i+vec3(0,1,0)), speck(i+vec3(1,1,0)), f.x), f.y),
          mix(mix(speck(i+vec3(0,0,1)), speck(i+vec3(1,0,1)), f.x), mix(speck(i+vec3(0,1,1)), speck(i+vec3(1,1,1)), f.x), f.y), f.z) - 0.5;
      }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        // Мелкое гаснет, когда становится меньше пикселя.
        float fineFade = clamp(1.7 - 30.0 * length(fwidth(vSmear)), 0.0, 1.0);
        float padArea = 1.0 - smoothstep(-0.5, 0.9, vAlong);
        float grain = knit(vSmear * 12.0) * fineFade, dense = knit(vSmear * 23.0 + 7.0) * fineFade;
        float swell = knit(vSmear * 1.25 + 3.0), folds = knit(vSmear * 2.3 + 11.0);
        float joint = exp(-(vAlong - 5.1) * (vAlong - 5.1) / 0.55);
        float crease = pow(max(0.0, sin(vAlong * 9.0 + 2.2 * folds)), 3.0) * joint * (0.55 + knit(vSmear * 0.9 + 17.0));
        float rubber = 0.036 * swell + 0.006 * folds + 0.0018 * grain * (1.0 - padArea) + 0.0036 * dense * padArea - 0.02 * crease;
        // Растянутый на подушечке нитрил чуть светлее, в складке темнее.
        diffuseColor.rgb *= 1.0 + 0.13 * swell + 0.035 * grain + 0.07 * padArea - 0.1 * crease;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor + 0.04 + 0.16 * folds + 0.1 * grain + 0.1 * dense * padArea, 0.22, 0.8);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
          vec3 qx = cross(py, normal), qy = cross(normal, px);
          float area = dot(px, qx);
          normal = normalize(max(abs(area), 1e-10) * normal - sign(area) * (qx * dFdx(rubber) + qy * dFdy(rubber)));
        }`)}},cb=(e,t,n)=>{let r=((e,t,n)=>Math.max(t,Math.min(n,e)))((n-e)/(t-e),0,1);return r*r*(3-2*r)};function lb(e=181){let t=e-1,n={position:new Float32Array(6e5),normal:new Float32Array(6e5),uv:new Float32Array(4e5),raw:new Float32Array(4e5),index:new Uint32Array(u3),vertices:0,indices:0,rawStart:u3,rawIndices:0},r=function(e,t){let n=e-1,r=n*2+1,i=14/(r-1),a=Math.ceil(2.4/i)+2,o=e=>(.5-e)*i,s=new Uint8Array(n*n),c=new Map,l=new Map,u=[],d=[],f=[],p=new Int32Array(r*r).fill(-1),m=0,h,g,_,v,y,b;function x(e){if(e<=m)return;m=Math.min(r*r,Math.ceil(e*1.5));let t=new Int32Array(m);h&&t.set(h),h=t,g=new Float32Array(m*a),_=new Int32Array(m*a),v=new Int8Array(m),y=new Uint8Array(m),b=new Int32Array(m*6)}x(4096);let S=new Float32Array(6e5),C=new Float32Array(6e5),w=new Float32Array(2e5),T=new Int32Array(2e5),E=new Float32Array(8e5),D=new Float32Array(2e5),O=new Float32Array(6e5),k=0,A=[],j=(e,t,n)=>{let r=1-d3(-n/(.6*e[t+3]||1e-6),0,1);return e[t+2]*(.66+.34*r*r)};function M(e,t,n,r,i){let a=e[t+3],o=e[t]+f0*d3(-r,0,a);return Math.max(Math.hypot(n-o,i-e[t+1])-j(e,t,r),-r-a)}function N(e,t,n){if(t)for(let r of t){if(e[r+10]!==4||n[1]<-e[r+3])continue;let t=e[r]+f0*d3(-n[1],0,e[r+3]),a=n[0]-t,o=n[2]-e[r+1],s=Math.hypot(a,o),c=j(e,r,n[1]);if(s>1e-6&&Math.abs(s-c)<.7*i){n[0]=t+a*c/s,n[2]=e[r+1]+o*c/s;return}}}let P=[0,0,0],F=new Float64Array(512),I=[0,0],L=new Float64Array(24);function R(e,t,n,r,a){I[0]=e,I[1]=t;let o=.11,s=0;for(let c=r*6,l=c+6;c<l&&b[c];c++){let r=b[c]-1,l=a[r],u=a[r+1],d=a[r+5]-l,f=a[r+6]-u,p=((e-l)*d+(t-u)*f)/(d*d+f*f||1e-9);p=p<0?0:p>1?1:p;let m=e-l-d*p,h=t-u-f*p,g=Math.sqrt(m*m+h*h);if(g>=.11)continue;g<o&&(o=g);let _=a[r+2]+(a[r+7]-a[r+2])*p,v=a[r+3]+(a[r+8]-a[r+3])*p,y=_>.045?_:S0,x=C0(_),S=g<=y?g*x/y:x+(g-y)*(.11-x)/(.11-y);L[s]=g,L[s+1]=g>1e-6?(S/g-1)*d3((v+2*i+n)/i,0,1):0,L[s+2]=m,L[s+3]=h,s+=4}let c=0,l=0,u=0;for(let e=0;e<s;e+=4){let t=L[e]-o;if(t>.06)continue;let n=t<1e-4?1:Math.exp(-t/.015);c+=n*L[e+1]*L[e+2],l+=n*L[e+1]*L[e+3],u+=n}return u&&(I[0]+=c/u,I[1]+=l/u),I}let z=new Float32Array(8),B=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7];function ee(e,t,n,r,i){if(D[e]=O[3*e]=O[3*e+1]=O[3*e+2]=0,!t)return;if(t.socket){let a=n-t.u,o=i-t.v,s=Math.hypot(a,o)||1e-6,c=d3((r+.5)/.25,0,1);D[e]=dv(t,s)*c;let l=function(e,t){let n=uv(e,t);return n>0&&n<1?-2*n*lv(e)/(1.35*e.socket):0}(t,s)*c;O[3*e]=-l*a/s,O[3*e+2]=-l*o/s;return}let a=fv(t),o=n-t.u,s=i-t.v,c=Math.hypot(o,s)||1e-6,l=c/a,u=d3(1+r/(t.depth||1e-6),0,1),d=(t.lip??1)*u,f=mv(l);if(!(f*d>0))return;D[e]=f*a*d;let p=hv(l)*d;O[3*e]=-p*o/c,O[3*e+2]=-p*s/c,u<1&&(O[3*e+1]=-f*a*(t.lip??1)/(t.depth||1e-6))}let V=0,te=u3;function H(e,n,r){if(V+3>te-3)return;let a=3*e,o=3*n,s=3*r,c=S[o]-S[a],l=S[o+1]-S[a+1],u=S[o+2]-S[a+2],d=S[s]-S[a],f=S[s+1]-S[a+1],p=S[s+2]-S[a+2];if((l*p-u*f)*(C[a]+C[o]+C[s])+(u*d-c*p)*(C[a+1]+C[o+1]+C[s+1])+(c*f-l*d)*(C[a+2]+C[o+2]+C[s+2])<0){let e=n;n=r,r=e}let m=e=>S[3*e+1]>-1.6*i;m(e)&&m(n)&&m(r)?(t.index[V++]=e,t.index[V++]=n,t.index[V++]=r):(te-=3,t.index[te]=e,t.index[te+1]=n,t.index[te+2]=r)}let ne=(e,t,n,r)=>{e<0||t<0||n<0||r<0||(H(e,t,n),H(e,n,r))};return{rebuild:function(j){j.comedones||(u.length=0);let{list:L,count:H,SEG:U}=j.field.segments,W=function(t,r,a,o){s.fill(0),c.clear();let p=14/n,m=(e,t,n,r,i,a)=>{let o=i-n,s=a-r,c=d3(((e-n)*o+(t-r)*s)/(o*o+s*s||1e-9),0,1);return Math.hypot(e-n-o*c,t-r-s*c)},{spec:h,wounds:g,les:_}=t,v=h.volume?h.sac:null,y=!!(v&&g.torn);for(let e=0;e<a;e+=o){let t=r[e],a=r[e+1],o=r[e+5],l=r[e+6],u=r[e+10],d=Math.max(r[e+2],r[e+7]),f=u<=0?Math.max(d+i,.11):u===4?d+3*i:d*1.55+.2+2*i,h=Math.max(0,Math.floor((Math.min(t,o)-f+7)/p)),g=Math.min(n-1,Math.floor((Math.max(t,o)+f+7)/p)),_=Math.max(0,Math.floor((Math.min(a,l)-f+7)/p)),b=Math.min(n-1,Math.floor((Math.max(a,l)+f+7)/p));for(let r=_;r<=b;r++)for(let i=h;i<=g;i++){if(m((i+.5)*p-7,(r+.5)*p-7,t,a,o,l)>f+.71*p)continue;let u=r*n+i;s[u]=1;let d=c.get(u);d||c.set(u,d=[]),d.push(e)}v&&Math.max(r[e+3],r[e+8])>-(v.y+v.ry)&&Math.hypot(t,a)<v.rx*1.2&&(y=!0)}let b=t.comedones?.list??[];if(v&&b.some(e=>e.socket&&!e.hidden)&&(y=!0),y&&_.cavity>.02){let e=v.rx*1.15;for(let t=0;t<n;t++)for(let r=0;r<n;r++)Math.hypot((r+.5)*p-7,(t+.5)*p-7)<e&&(s[t*n+r]=1)}l.clear(),f=[];for(let t=0;t<b.length;t++){let n=u[t]??=gv(e,b[t]);if(!b[t].hidden&&(b[t].socket||n.some(e=>s[e]))){for(let e of n)s[e]=1,l.set(e,b[t]);f.push(t)}}d=[];for(let e=0;e<s.length;e++)s[e]&&d.push(e);return y?v:null}(j,L,H,U);(function(){for(let e=0;e<k;e++)p[h[e]]=-1;k=0;for(let e of d){let t=e%n,i=e/n|0;for(let e=Math.max(0,i*2-1);e<=Math.min(r-1,i*2+2+1);e++)for(let n=Math.max(0,t*2-1);n<=Math.min(r-1,t*2+2+1);n++){let t=e*r+n;p[t]>=0||(k>=m&&x(k+1),p[t]=k,h[k++]=t)}}})(),function(e,t,s){let{spec:u,les:d}=e;for(let e=0;e<k;e++){let f=h[e]%r,p=h[e]/r|0,m=f*i-7,_=p*i-7,x=Math.min(n-1,p/2|0)*n+Math.min(n-1,f/2|0),S=c.get(x),C=l.get(x),w=((S?.length??0)+2)*4;F.length<w&&(F=new Float64Array(2*w));let T=0,E=0,D=1e9,O=0,k=0;if(A.length=0,S)for(let t of S){let n=s[t],r=s[t+1],a=s[t+5]-n,o=s[t+6]-r,c=s[t+10];if(c===4){A.push(t),E=Math.max(E,s[t+3]);let e=Math.hypot(m-n,_-r)-s[t+2];e<D&&(D=e,O=0);continue}let l=d3(((m-n)*a+(_-r)*o)/(a*a+o*o||1e-9),0,1),u=Math.hypot(m-n-a*l,_-r-o*l),d=s[t+2]+(s[t+7]-s[t+2])*l,f=s[t+3]+(s[t+8]-s[t+3])*l,p=c>=2,h=c<=0;if(h&&(d=Math.max(d,S0),u<.11+i&&k<6&&(b[e*6+k++]=t+1)),p?u*=.8+.4*rv(m*17+3,_*17):h||(d*=.65+.9*rv(m*14+2,_*14+7)),u>d*1.6+2*i)continue;let g=T++*4;F[g]=u,F[g+1]=d,F[g+2]=f,F[g+3]=h?4:2,E=Math.max(E,f),u-d<D&&(D=u-d,O=+!!h)}if(C?.socket){let e=Math.hypot(m-C.u,_-C.v),t=cv(C,Math.atan2(_-C.v,m-C.u)),n=.07-(u.sac.y+u.sac.ry),r=T++*4;F[r]=e,F[r+1]=t,F[r+2]=n,F[r+3]=6,r=T++*4,F[r]=e,F[r+1]=C.r0,F[r+2]=C.depth,F[r+3]=5,E=Math.max(E,n,C.depth),e-t<D&&(D=e-t,O=0)}else if(C){let e=Math.hypot(m-C.u,_-C.v),t=fv(C),n=T++*4;F[n]=e,F[n+1]=t,F[n+2]=C.depth,F[n+3]=C.profile?7:3,E=Math.max(E,C.depth),e-t<D&&(D=e-t,O=C.profile?3:2)}k<6&&(b[e*6+k]=0),v[e]=O;let j=0,N=0,P=-1;if(t){let e=f3(u,m,_,d.cavity);P=(e.q-1)*e.rim,j=e.ceil,N=e.floor,P<2*i&&(E=Math.max(E,-N))}let I=Math.min(a-1,Math.ceil(E/i)+3),L=e*a,R=0;for(let e=0;e<=I;e++){let n=o(e),r=n;if(T){let e=1e9;for(let t=0;t<T*4;t+=4){let r=F[t+2],i=d3(-n/(r||1e-6),0,1),a=F[t+3],o=a===7?sv(i,ov):a===3||a===5?sv(i):a===6?1-.3*i*i:Math.sqrt(a===4?1-i*i*i*i:1-i*i);e=Math.min(e,Math.max(F[t]-F[t+1]*o,-n-r,a===5?n+u.epi:-1e9))}r=Math.max(r,-e)}for(let e of A)r=Math.max(r,-M(s,e,m,n,_));t&&(r=Math.max(r,-Math.max(P,n-j,N-n))),e>=a-2&&r>0&&(r=-1e-5),r>0&&(R=e),g[L+e]=r===0?-1e-5:r}y[e]=R;for(let e=I+1;e<a;e++)g[L+e]=-1}}(j,W,L),function(s,u,d,f){let m=0,{spec:b,les:x}=s;for(let s=0;s<k;s++){let D=h[s],O=D%r,k=D/r|0;if(_.fill(-1,s*a,s*a+a),O>=r-1||k>=r-1)continue;let A=p[D+1],j=p[D+r],M=p[D+r+1];if(!(A<0||j<0||M<0))for(let r=0,p=Math.min(a-1,Math.max(y[s],y[A],y[j],y[M])+1);r<p;r++){z[0]=g[s*a+r],z[1]=g[A*a+r],z[2]=g[s*a+r+1],z[3]=g[A*a+r+1],z[4]=g[j*a+r],z[5]=g[M*a+r],z[6]=g[j*a+r+1],z[7]=g[M*a+r+1];let p=0;for(let e=0;e<8;e++)z[e]>0&&(p|=1<<e);if(p===0||p===255||m>=2e5)continue;let h=0,y=0,D=0,F=0;for(let e=0;e<24;e+=2){let t=B[e],n=B[e+1];if(z[t]>0==z[n]>0)continue;let r=z[t]/(z[t]-z[n]);h+=(t&1)+((n&1)-(t&1))*r,y+=(t>>1&1)+((n>>1&1)-(t>>1&1))*r,D+=(t>>2)+((n>>2)-(t>>2))*r,F++}P[0]=(O+h/F)*i-7,P[1]=o(r)-y/F*i,P[2]=(k+D/F)*i-7,N(f,c.get(Math.min(n-1,k/2|0)*n+Math.min(n-1,O/2|0)),P);let L=P[0],V=P[1],te=P[2],H=z[1]+z[3]+z[5]+z[7]-z[0]-z[2]-z[4]-z[6],ne=z[0]+z[1]+z[4]+z[5]-z[2]-z[3]-z[6]-z[7],U=z[4]+z[5]+z[6]+z[7]-z[0]-z[1]-z[2]-z[3],W=1/(Math.hypot(H,ne,U)||1),re=3*m,G=V>-.004&&ne*W>.9;S[re]=L,S[re+1]=G?-.0015:V,S[re+2]=te,C[re]=H*W,C[re+1]=ne*W,C[re+2]=U*W,w[m]=V>-.06?d.rimAt(L,te):0,R(L,te,V,s,f);let K=I[0],ie=I[1],q=d3((K+7)/14*n,0,n-1e-4),ae=d3((ie+7)/14*n,0,n-1e-4),oe=q|0,se=ae|0,ce=q-oe,le=ae-se,ue=4*m;T[m]=se*e+oe,ce+le<=1?(E[ue]=1-ce-le,E[ue+1]=ce,E[ue+2]=le,E[ue+3]=0):(E[ue]=0,E[ue+1]=1-le,E[ue+2]=1-ce,E[ue+3]=ce+le-1);let de=v[s];if(u&&V<-.05){let e=f3(b,L,te,x.cavity);Math.abs(Math.max((e.q-1)*e.rim,V-e.ceil,e.floor-V))<1.2*i&&(de=-1)}ee(m,l.size?l.get(Math.min(n-1,k/2|0)*n+Math.min(n-1,O/2|0)):void 0,L,V,te),t.uv[2*m]=L/14+.5,t.uv[2*m+1]=te/14+.5,t.raw[2*m]=de,t.raw[2*m+1]=Math.max(0,-V),_[s*a+r]=m++}}t.vertices=m}(j,W,j.field,L),function(){V=0,te=u3;let e=(e,t)=>{let n=e<0?-1:p[e];return n<0?-1:_[n*a+t]};for(let t=0;t<k;t++){let n=h[t],i=n%r,o=n/r|0,s=t*a,c=i<r-1?p[n+1]:-1,l=o<r-1?p[n+r]:-1,u=Math.min(a-1,Math.max(y[t],c<0?0:y[c],l<0?0:y[l])+1);for(let t=0;t<u;t++){let u=g[s+t]>0;t&&c>=0&&o&&u!==g[c*a+t]>0&&ne(e(n-r,t-1),e(n-r,t),e(n,t),e(n,t-1)),i&&o&&u!==g[s+t+1]>0&&ne(e(n-r-1,t),e(n-r,t),e(n,t),e(n-1,t)),t&&l>=0&&i&&u!==g[l*a+t]>0&&ne(e(n-1,t-1),e(n,t-1),e(n,t),e(n-1,t))}}t.indices=V,t.rawStart=te,t.rawIndices=u3-te}(),function(){for(let e=0;e<t.vertices;e++){if(!D[e])continue;let t=3*e,n=C[t+1]/Math.max(.3,1+O[t+1]),r=C[t]-O[t]*n,i=C[t+2]-O[t+2]*n,a=1/(Math.hypot(r,n,i)||1);C[t]=r*a,C[t+1]=n*a,C[t+2]=i*a}}()},lay:function(n,r,i){let a=n.grid.out,o=.02+.09*i,s=e*3;for(let e=0;e<t.vertices;e++){let n=T[e]*3,i=4*e,c=3*e,l=E[i],u=E[i+1],d=E[i+2],f=E[i+3],p=n+3,m=n+s,h=m+3;t.position[c]=a[n]*l+a[p]*u+a[m]*d+a[h]*f,t.position[c+1]=a[n+1]*l+a[p+1]*u+a[m+1]*d+a[h+1]*f+S[c+1]-D[e]+o*w[e],t.position[c+2]=a[n+2]*l+a[p+2]*u+a[m+2]*d+a[h+2]*f;let g=r[n]*l+r[p]*u+r[m]*d+r[h]*f,_=r[n+1]*l+r[p+1]*u+r[m+1]*d+r[h+1]*f||1,v=r[n+2]*l+r[p+2]*u+r[m+2]*d+r[h+2]*f,y=C[c+1],b=1/(Math.hypot(g,_,v)||1),x=C[c]+g*b*y,O=y*_*b,k=C[c+2]+v*b*y,A=1/(Math.hypot(x,O,k)||1);t.normal[c]=x*A,t.normal[c+1]=O*A,t.normal[c+2]=k*A}},forget:()=>{u.length=0},get cells(){return d},get pores(){return f}}}(e,n),i=1936,a={position:new Float32Array(i*3),normal:new Float32Array(i*3),color:new Float32Array(i*3),media:new Float32Array(i*4),index:new Uint16Array(11094),indices:0},o=new Float32Array(i),s={floor:0,depth:0,runny:0,tone:0},c=[0,0,0],l=new Float32Array(i),u=[0,0,0],d=new Set,f=-1,p=!1,m=1,h=-1,g=[],_=e=>[fv(e),e.depth,e.tear,e.girth,.25*e.settle],v=[.006,.02,.025,.012,.02],y=0,b=e=>e.comedones?.list.filter(e=>e.socket&&!e.hidden).length??0,x=null,S=[],C=[0,0,0],w=new Float32Array(i),T=new Float32Array(i),E=new Float32Array(i),D=new Float32Array(i),O=null;return{patch:n,pus:a,update:function(n,i,{swelling:k,open:A,level:j}){n.syncField();let M=f!==n.field.version||d.size>0&&Math.abs(m-A)>.08||(e=>b(e)!==y||r.pores.some((t,n)=>_(e.comedones.list[t]).some((e,t)=>Math.abs(e-g[5*n+t])>v[t])))(n);M&&(f=n.field.version,m=A,y=b(n),r.rebuild(n),d=new Set(r.cells),g=r.pores.flatMap(e=>_(n.comedones.list[e]))),(p=function(n,r){let i=n.out;x??=new Float32Array(e*e*3);let a=r.length!==S.length||r.some((e,t)=>Math.abs(e-S[t])>.002);for(let n of d){if(a)break;let r=((n/t|0)*e+n%t)*3;for(let t of[r,r+3,r+3*e,r+3*e+3])if(Math.abs(i[t]-x[t])>.002||Math.abs(i[t+1]-x[t+1])>.002||Math.abs(i[t+2]-x[t+2])>.002){a=!0;break}}if(!a)return!1;S=r;for(let n of d){let r=((n/t|0)*e+n%t)*3;for(let t of[r,r+3,r+3*e,r+3*e+3])x[t]=i[t],x[t+1]=i[t+1],x[t+2]=i[t+2]}return!0}(n.grid,[k,A,j])||M)&&r.lay(n,i,k);let N=n.cavity?.revision??-1;return n.cavity&&(p||N!==h)&&(function(e){let{grid:t,tissue:n,spec:r,cavity:i}=e,d=r.sac.rx*1.22,f=2*d/43;O!==r&&function(e,t,n){O=e;for(let r=0,i=0;r<44;r++)for(let a=0;a<44;a++,i++){let o=a*n-t,s=r*n-t;w[i]=.2*(rv(o*4+9,s*4)-.5)+.1*(rv(o*11,s*11+3)-.5);let c=o+.45*(rv(o*3.3+5,s*3.3)-.5),l=s+.45*(rv(o*3.3,s*3.3+5)-.5),u=1-Math.abs(2*rv(c*3.1+2,l*3.1+8)-1),d=cb(.62,1,Math.hypot(o,s)/e.sac.rx);T[i]=Math.max(.6*cb(.84,.99,u)*cb(.35,.75,rv(c*2+11,l*2+3)),.33*d),E[i]=.5*(rv(c*5+1,l*5+4)-.5),D[i]=.5+rv(c*7,l*7)}}(r,d,f),l.fill(0);let{goo:p}=e;for(let n=0;n<p.count;n++){let r=3*n;if(p.kind[n]!==2||p.held[n]||!e.sunk(p.x[r],p.x[r+1],p.x[r+2]))continue;t.material(p.x[r],p.x[r+2],u);let i=Math.round((u[0]+d)/f),a=Math.round((u[2]+d)/f);for(let e=Math.max(0,a-3);e<=Math.min(43,a+3);e++)for(let t=Math.max(0,i-3);t<=Math.min(43,i+3);t++)l[e*44+t]+=p.volume[n]*Math.max(0,1-Math.hypot(t-i,e-a)/4)*14}let m=r.sac.y+r.sac.ry-.025,h=a.position,g=a.normal,_=a.color,v=a.media;for(let r=0,a=0;r<44;r++)for(let u=0;u<44;u++,a++){let p=u*f-d,g=r*f-d,y=i.sample(p,g,s),{floor:b,runny:x,tone:S}=y,O=e.filled(p,g,1.3)?Math.max(y.depth,.06):0;if(o[a]=O,O<=0){n.map(p,b,g,C),h[3*a]=C[0],h[3*a+2]=C[2],h[3*a+1]=Math.min(C[1],t.height(C[0],C[2])-.105,e.solid(C[0],C[2])-.012),v[4*a]=0;continue}let k=(w[a]-.08)*.6*(1-.85*x);n.map(p,m+Math.min(0,k),g,C);let A=t.height(C[0],C[2])-.09;h[3*a]=C[0],h[3*a+1]=Math.min(A-.015,C[1],e.solid(C[0],C[2])-.012),h[3*a+2]=C[2];let j=Math.max(T[a],Math.min(.9,l[a]*D[a])),M=cb(.3,.75,1-x+E[a]),N=-e.field.edgeAt(p,g),P=Math.max(cb(.02,.55,A+.09-h[3*a+1]),.32+.5*(1-cb(0,.3,N)));e.goo.pusColor(1-M,c,S),_[3*a]=(1.02*c[0]*(1-j)+.26*j)*(1-.4*P),_[3*a+1]=(1.02*c[1]*(1-j)+.03*j)*(1-.46*P),_[3*a+2]=(1.02*c[2]*(1-j)+.018*j)*(1-.5*P),v[4*a]=O*3.5,v[4*a+1]=-.75*P,v[4*a+2]=.16*j,v[4*a+3]=-e.goo.pusClarity(S,x)}let y=0;for(let e=0;e<43;e++)for(let t=0;t<43;t++){let n=e*44+t,r=n+44;if(!(Math.max(o[n],o[n+1],o[r],o[r+1])<.006))for(let e of[n,r,n+1,n+1,r,r+1])a.index[y++]=e}a.indices=y;for(let e=0,t=0;e<44;e++)for(let n=0;n<44;n++,t++){let r=3*(n?t-1:t),i=3*(n<43?t+1:t),a=3*(e?t-44:t),o=3*(e<43?t+44:t),s=h[i]-h[r],c=h[i+1]-h[r+1],l=h[i+2]-h[r+2],u=h[o]-h[a],d=h[o+1]-h[a+1],f=h[o+2]-h[a+2],p=d*l-f*c,m=f*s-u*l,_=u*c-d*s,v=1/(Math.sqrt(p*p+m*m+_*_)||1);g[3*t]=p*v,g[3*t+1]=m*v,g[3*t+2]=_*v}}(n),h=N,a.changed=!0),M},reset:function(){f=-1,S=[],d=new Set,g=[],y=0,r.forget(),h=-1,a.indices=0,O=null,n.vertices=n.indices=n.rawIndices=0,n.rawStart=u3},get cells(){return d},get pores(){return r.pores},get moved(){return p}}}var ub=4608,db=.012,fb=(e,t,n)=>t.type===`loop`&&e.attached[n]&&Math.hypot(Math.hypot(e.x[3*n]-t.x,e.x[3*n+2]-t.z)-_v.R,e.x[3*n+1]-t.y)<=_v.r+.35,pb=function(){let e=null,t,n,r,i,a=!1,o=null,s={},c=0,l=0,u=0;try{a=localStorage.getItem(`pore-mute`)===`1`}catch{}function d(t=!1){let r=e.createBufferSource();return r.buffer=n,r.loop=t,r}function f(n,r,i,a,o=.4,s=0){let c=e.currentTime+s,l=d(),u=e.createBiquadFilter(),f=e.createGain();u.type=`bandpass`,u.Q.value=r,u.frequency.setValueAtTime(n,c),u.frequency.exponentialRampToValueAtTime(n*o,c+a),f.gain.setValueAtTime(i,c),f.gain.exponentialRampToValueAtTime(.001,c+a),l.connect(u),u.connect(f),f.connect(t),l.start(c,Math.random()),l.stop(c+a+.02)}function p(n,r,i){let a=e.currentTime,o=e.createOscillator(),s=e.createGain();o.frequency.setValueAtTime(n,a),o.frequency.exponentialRampToValueAtTime(n*.35,a+i),s.gain.setValueAtTime(r,a),s.gain.exponentialRampToValueAtTime(.001,a+i),o.connect(s),s.connect(t),o.start(a),o.stop(a+i+.02)}return{unlock:function(){if(!e){e=new AudioContext,t=e.createGain(),t.gain.value=a?0:.7,t.connect(e.destination),n=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let o=n.getChannelData(0);for(let e=0;e<o.length;e++)o[e]=Math.random()*2-1;r=e.createBiquadFilter(),r.type=`bandpass`,r.Q.value=3.5,r.frequency.value=700,i=e.createGain(),i.gain.value=0;let s=d(!0);s.connect(r),r.connect(i),i.connect(t),s.start()}e.state===`suspended`&&e.resume()},update:function(t){let n=t.les,a={open:n.open,torn:n.torn,internal:n.internal,plug:t.comedones?.extracted??0,stab:t.needle.inside,popped:t.comedones?.popped??0},d=n.emitted+n.blood;t!==o&&(o=t,s=a,c=d,l=t.time,u=0);let m=t.time-l;if(m>0&&(u+=(Math.max(0,d-c)/m-u)*Math.min(1,m*14),c=d,l=t.time),e&&e.state===`running`){a.torn&&!s.torn?(f(2600,1.1,1.1,.07,.25),f(900,4,.8,.16,.45,.012),p(150,.8,.18)):a.open&&!s.open&&f(4200,3,.45,.035,.6),a.stab&&!s.stab&&f(5200,2,.2,.025,.5),a.internal&&!s.internal&&p(90,.9,.3),a.plug>s.plug&&(f(700,6,.9,.11,2.4),p(220,.35,.09)),a.popped>s.popped&&(f(1500,1.4,.9,.09,.2),f(430,5,.9,.24,2.2,.03),p(120,.6,.14));let n=e.currentTime,o=Math.min(1,u*1.1);i.gain.setTargetAtTime(o*(.08+.3*Math.random()),n,.025),r.frequency.setTargetAtTime(380+1100*Math.random()*Math.random(),n,.018),m>0&&t.blade.cut&&t.blade.speed>.4&&Math.random()<.35&&f(2600+1800*Math.random(),1.6,.05+.05*Math.min(1,t.blade.speed/8),.05,.8),m>0&&Math.random()<o*.22&&f(500+1900*Math.random(),9,.2+.4*o,.022,.55)}s=a},toggle:function(){a=!a,t&&(t.gain.value=a?0:.7);try{localStorage.setItem(`pore-mute`,a?`1`:`0`)}catch{}},get muted(){return a}}}(),mb=function(e){let t=new l1({antialias:!0,powerPreference:`high-performance`});t.setPixelRatio(Math.min(devicePixelRatio,1.5)),t.toneMapping=4,t.toneMappingExposure=.99,t.shadowMap.enabled=!0,t.shadowMap.type=1,e.prepend(t.domElement);let n=new ui;n.background=new ci(1188137);let r=function(e,t){let n=new ui;function r(e,t,r,i,a,o,s){let c=new ns(new Tl(i,a),new _o({color:new ci(s).multiplyScalar(o)}));c.position.set(e,t,r),c.lookAt(0,0,0),n.add(c)}n.background=new ci(.26,.29,.34),r(-4,6,-4,8,2.4,6.8,0xfff7ef),r(-4,6,-1.5,7,.5,4,0xfff7ef),r(5,2,-4,1.5,8,4.5,0xd6eeff),r(-5,2,3,4,4,1.6,0xffebda),r(0,-3,0,22,17,.4,0x9f634c);let i=new fp(e);t.environment=i.fromScene(n,.02,.1,30).texture,i.dispose();for(let e of n.children)e.geometry.dispose(),e.material.dispose();t.environmentIntensity=.65;let a=new Cd(0xfff1e5,1.95);a.position.set(-9,12,5),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:2,far:40}),a.shadow.bias=-45e-5,a.shadow.normalBias=.025,a.shadow.radius=3.5,a.shadow.intensity=.76,t.add(a);let o=new Cd(0xe1f1ff,.76);return o.position.set(7,5,-8),t.add(o),a}(t,n),i=new bd(32,1,.2,300);i.position.set(0,11,11);let a=T3(),o=new Uint8Array(589824),s=new Uint8Array(147456),l=new is(o,384,384),u=new is(s,384,384,k);for(let e of[l,u])e.magFilter=e.minFilter=c,e.needsUpdate=!0;let d=null,f=-1,p=function(e,t,n){let r=new Uint8Array(65536),i=new is(r,128,128);i.generateMipmaps=!0,i.magFilter=c,i.minFilter=1008;let a={uWet:{value:t},uOrifice:{value:0},uRedness:{value:1},uCap:{value:0},uSac:{value:1},uSore:{value:0},uTool:{value:new Sn},uAxis:{value:new Z(1,0)},uPress:{value:0},uFlux:{value:i},uState:{value:new Sn},uPale:{value:0},uNose:{value:0},uContents:{value:new Q(.92,.81,.41)},uUnder:{value:null},uLid:{value:new Q},uWound:{value:null},uNeedle:{value:new Sn},uDry:{value:null},uInner:{value:null},uSpread:{value:0},uPore:{value:Array.from({length:16},()=>new Sn)},uPoreReach:{value:0}},o=new fu({map:e.map,normalMap:e.normalMap,roughness:.5,ior:1.43,specularIntensity:.76});o.onBeforeCompile=e=>{Object.assign(e.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      uniform sampler2D uWet; uniform float uPress; uniform vec4 uNeedle;
      varying vec2 vRest;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vRest = (uv - 0.5) * ${14 .toFixed(1)};
        transformed.y -= 0.046 * dimple(uv);
        // Под остриём кожа прогибается воронкой, за выходящей иглой тянется.
        float near = max(0.0, 1.0 - length(vRest - uNeedle.xy) / max(uNeedle.w, 0.01));
        transformed.y -= uNeedle.z * near * near;`).replace(`#include <common>`,`#include <common>
uniform sampler2D normalMap;
${ab(`normalMap`)}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vRest;
        ${ib}
        uniform sampler2D uWet, uFlux, uWound, uDry, uUnder;
        uniform float uOrifice, uRedness, uCap, uSac, uPress, uPale, uNose, uSpread, uSore;
        uniform vec3 uContents;
        float cloudNoise(vec2 p){
          vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          vec4 h = fract(sin(vec4(dot(i, vec2(127.1,311.7)), dot(i+vec2(1,0), vec2(127.1,311.7)),
            dot(i+vec2(0,1), vec2(127.1,311.7)), dot(i+vec2(1,1), vec2(127.1,311.7)))) * 43758.5453);
          return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y);
        }
        uniform vec4 uTool, uState, uNeedle;
        uniform vec2 uAxis;
        uniform vec4 uPore[16]; uniform float uPoreReach;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        // Поры чёрных точек: тесное тёмное кольцо у устья и блик на валике.
        // Само устье и валик — геометрия кожи.
        float poreLip = 0.0, poreShade = 1.0, poreDeep = 1.0, sore = 0.0;
        if (length(vRest) < uPoreReach) for (int i = 0; i < 16; i++) {
          vec4 p = uPore[i];
          if (p.z <= 0.0) continue;
          vec2 d = vRest - p.xy;
          float away = length(d), q = away / p.z;
          // Воспалённый узелок вокруг поры с личинкой.
          sore = max(sore, uSore * exp(-away * away / 0.42));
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
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.98, 0.42, 0.43), saturate(blush + sore * mottle * 0.62));
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.66, 0.38, 0.70), uState.z * halo);
        float head = 0.0;
        if (uCap > 0.001 && rr < uSac * 1.7) {
          // Край головки рваный, по комкам под кожей.
          float warp = cloudNoise(vRest * 4.7 + 5.0) - 0.5, ragged = cloudNoise(vRest * 13.0 + 1.7) - 0.5;
          float reach = (rr + 0.27*jitter + 0.042*sin(vRest.x*9.0 + vRest.y*3.0) + (0.22 * warp + 0.11 * ragged) * (1.0 - uPale))
            / (uSac * mix(1.0, 0.74, uPale));
          head = (1.0 - smoothstep(mix(0.36, 0.21, uPale), 0.74 + 0.13 * uState.x, reach)) * uCap;
          // Тонкая крышка пропускает свет от содержимого. В центре путь короче.
          vec3 contents = uContents;
          float cover = saturate(head * (0.89 + 0.11*uState.x));
          if (uPale > 0.5) {
            // Белый комедон: под крышкой лежит комковатое зерно сала, оно чуть
            // в стороне от середины и просвечивает неровно, сквозь рисунок кожи.
            float curds = cloudNoise(vRest * 11.0 + 2.0), flecks = cloudNoise(vRest * 27.0 + 9.0);
            float grain = 1.0 - smoothstep(0.13, 0.34, length(vRest - vec2(0.03, -0.02)) + 0.22 * (curds - 0.5) + 0.06 * (flecks - 0.5));
            contents = mix(vec3(0.82,0.62,0.46), vec3(0.82,0.62,0.27), grain) * (0.86 + 0.3 * curds);
            contents *= mix(vec3(1.0), diffuseColor.rgb / vec3(0.56, 0.31, 0.25), 0.3);
            cover = saturate(head * 0.42 + grain * uCap * 0.95);
          } else {
            // Комки гноя гуще и желтее, между ними светлее.
            float curd = cloudNoise(vRest * 7.3 + 21.0), fine = cloudNoise(vRest * 19.0 + 8.0);
            contents *= 0.83 + 0.27 * curd + 0.17 * fine;
            contents = mix(contents, contents * vec3(0.97, 0.86, 0.55), smoothstep(0.5, 0.78, curd + 0.35 * (fine - 0.5)) * 0.75);
            // К краю слой тоньше: сквозь него виден воспалённый фон.
            cover = saturate(cover * (0.8 + 0.2 * smoothstep(0.3, 0.9, head) + 0.3 * (fine - 0.5)));
            // Устье фолликула посередине.
            float mouth = length(vRest - vec2(0.05, -0.03) - 0.05 * vec2(warp, ragged));
            contents *= mix(vec3(1.0), vec3(0.72, 0.56, 0.4), (1.0 - smoothstep(0.02, 0.09, mouth + 0.04 * ragged)) * 0.9);
          }
          vec3 transmitted = contents * (0.95 + jitter * 0.36) + vec3(0.02,0.05,0.15) * head * (1.0 - uPale);
          diffuseColor.rgb = mix(diffuseColor.rgb, transmitted, cover);
          // Тонкие сосуды вокруг головки: расходятся от середины, рвутся на куски.
          vec2 ray = vRest / max(rr, 0.001) * 9.0 + rr * 1.3 + 0.9 * vec2(cloudNoise(vRest * 5.0 + 30.0), cloudNoise(vRest * 5.0 + 41.0));
          float vein = (1.0 - smoothstep(0.006, 0.032, abs(cloudNoise(ray) - 0.5))) * smoothstep(0.35, 0.7, cloudNoise(vRest * 3.7 + 12.0));
          float ring = smoothstep(0.45, 0.68, reach) * (1.0 - smoothstep(0.85, 1.3, reach));
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.93, 0.7, 0.68), vein * ring * uCap * (1.0 - 0.7 * uPale));
        }
        // Внутренний разрыв: под кожей растекается мутное пятно, гной
        // мешается с кровью, по краю проступает синева.
        float bleedOut = 0.0;
        if (uSpread > 0.001) {
          vec2 wander = vRest + 0.3 * vec2(cloudNoise(vRest * 3.1), cloudNoise(vRest * 3.1 + 7.3));
          // Решётки шума повёрнуты друг к другу: пятна не складываются в углы и клинья.
          vec2 turned = mat2(0.8, -0.6, 0.6, 0.8) * wander;
          float cloud = cloudNoise(wander * 1.7), lumps = 0.6 * cloudNoise(turned * 4.3) + 0.3 * cloudNoise(wander * 9.7)
            + 0.1 * cloudNoise(turned * 23.0);
          float reachOut = uSac * (0.6 + 1.2 * uSpread);
          float d = rr / reachOut + (cloud - 0.5) * 0.9 + (lumps - 0.5) * 0.45;
          float fadeIn = smoothstep(0.0, 0.3, uSpread);
          float area = (1.0 - smoothstep(0.45, 1.1, d)) * fadeIn;
          float red = smoothstep(0.5 - 0.6 * uSpread, 1.34 - 0.52 * uSpread, 0.5 + (lumps - 0.5) * 1.2 + (cloud - 0.5) * 0.8);
          // Гной, гной с кровью, кровь: переходы мягкие, всё видно сквозь кожу.
          vec3 blot = red < 0.5 ? mix(uContents * vec3(0.72, 0.52, 0.32), vec3(0.34, 0.075, 0.032), red * 2.0)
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
        // Мазок блестит, даже когда сквозь него видно кожу.
        float wet = smoothstep(0.1,0.6,film.a);
        float tight = max(max(head, 0.6 * bleedOut), 0.42 * uState.y * halo);
        float oil = saturate(sampledDiffuseColor.a + 0.16 * uNose + 0.14 * halo);
        diffuseColor.a = 1.0;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(mix(0.71, 0.28, oil), 0.24, max(tight, rim * 0.7));
        // На скруглённой кромке поры блик не рассыпается искрами.
        roughnessFactor = max(roughnessFactor, 0.66 * max(poreLip, 1.0 - poreShade));
        // Сухая кромка разрыва не бликует сплошной нитью.
        roughnessFactor = mix(roughnessFactor, 0.55, (1.0 - smoothstep(0.02, 0.11, edge)) * (1.0 - gore) * (1.0 - 0.85 * (1.0 - cut.g)));
        roughnessFactor = mix(roughnessFactor, mix(0.2, 0.09, 1.0 - cut.g), gore);
        roughnessFactor = mix(roughnessFactor, mix(0.12, 0.52, dry), wet);`).replace(`#include <normal_fragment_maps>`,`
        vec2 slope = (relief.rg - 0.502) * 2.0;
        // Вблизи проступает мелкое зерно: тот же микрорельеф вчетверо мельче,
        // повторённый зеркально.
        float closeUp = 1.0 - smoothstep(0.004, 0.014, length(fwidth(vRest)));
        if (closeUp > 0.01) {
          vec2 tile = mod(vNormalMapUv * 4.3 + vec2(0.17, 0.31), 2.0), flip = step(1.0, tile);
          vec4 grit = textureGrad(normalMap, mix(tile, 2.0 - tile, flip), dFdx(vNormalMapUv) * 4.3, dFdy(vNormalMapUv) * 4.3);
          slope += (grit.rg - 0.502) * (1.0 - 2.0 * flip) * 0.9 * closeUp;
          diffuseColor.rgb *= 1.0 + closeUp * (0.1 * (grit.a - 0.5) - 0.09 * grit.b) * (1.0 - wet);
          roughnessFactor = clamp(roughnessFactor + 0.2 * closeUp * (grit.a - 0.5) * (1.0 - wet), 0.08, 1.0);
        }
        slope *= (1.0 - 0.55 * tight) * (1.0 - 0.75 * wet * (1.0 - dry));
        // В воронке поры борозды кожи сжимались бы в полоски.
        slope *= 1.0 - 0.85 * max(poreLip, 1.0 - poreShade);
        // Мениск и блестящий валик по границе следа. Высота в миллиметрах.
        vec2 delta = 1.0 / vec2(textureSize(uWet, 0));
        vec2 nextWet = vec2(texture2D(uWet,vMapUv+vec2(delta.x,0.0)).a, texture2D(uWet,vMapUv+vec2(0.0,delta.y)).a);
        slope -= 0.009 * (nextWet - vec2(film.a)) / (delta * ${14 .toFixed(1)});
        vec2 away = vRest - uNeedle.xy;
        float reach = length(away), width = max(uNeedle.w, 0.01);
        slope -= away / max(reach, 1e-4) * (2.0 * uNeedle.z / width * max(0.0, 1.0 - reach / width));
        // Края разреза чуть приподняты: по обе стороны ниточки ложатся блик и тень.
        if (edge < 0.05) {
          vec2 texel = 1.0 / vec2(textureSize(uWound, 0));
          vec2 rise = vec2(texture2D(uWound, vMapUv + vec2(texel.x, 0.0)).r - texture2D(uWound, vMapUv - vec2(texel.x, 0.0)).r,
            texture2D(uWound, vMapUv + vec2(0.0, texel.y)).r - texture2D(uWound, vMapUv - vec2(0.0, texel.y)).r);
          slope -= rise * mix(1.2, 5.0, cut.g) * (1.0 - smoothstep(0.0, 0.05, edge));
        }
        normal = normalize(tbn * vec3(slope,1.0));`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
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
        #endif`).replace(`#include <opaque_fragment>`,`if (uSore > 0.0) outgoingLight *= 1.0 - texture2D(uUnder, vRest / ${14 .toFixed(1)} + 0.5).r * vec3(0.76, 0.86, 0.89);
        #include <opaque_fragment>`)};let s=n.position.clone().normalize(),l,u,d=[0,0,0],f=new Float32Array(16384),p=new Float32Array(16384),m=new Int32Array(16384);for(let e=0,t=0;e<128;e++)for(let n=0;n<128;n++,t++){let r=(rv(n*.11,e*.11)-.5)*9+(rv(n*.31+7,e*.31)-.5)*4,i=(rv(n*.11+19,e*.11+5)-.5)*9+(rv(n*.31,e*.31+11)-.5)*4;m[t]=Math.max(0,Math.min(127,Math.round(e+i)))*128+Math.max(0,Math.min(127,Math.round(n+r)))}function h(e,t,n,r){for(let i=0;i<128;i++){let a=i*r,o=0;for(let t=-5;t<=5;t++)o+=e[a+Math.max(0,t)*n];for(let r=0;r<128;r++)t[a+r*n]=o/11,o+=e[a+Math.min(127,r+5+1)*n]-e[a+Math.max(0,r-5)*n]}}return{skin:o,uniforms:a,update:function(e,t){let{M:n}=e.grid,{N:a,X:o,marks:c}=e.tissue;if(!l||l.M!==n){l=new Float32Array(128),l.M=n,u=new Float32Array(128);for(let e=0;e<128;e++){let t=(e+.5)/128,r=(2*t-1)*7;l[e]=Math.min(n-1.001,t*(n-1));let i=0;for(;i<a-2&&o[i+1]<r;)i++;u[e]=i+(r-o[i])/(o[i+1]-o[i])}}let g=!1;for(let e=0,t=0;e<128;e++){let n=u[e]|0,r=u[e]-n;for(let e=0;e<128;e++,t++){let i=u[e]|0,o=u[e]-i,s=n*a+i,l=c[s]+(c[s+1]-c[s])*o,d=c[s+a]+(c[s+a+1]-c[s+a])*o;f[t]=l+(d-l)*r,f[t]>.002&&(g=!0)}}if(g)for(let e=0;e<2;e++)h(f,p,1,128),h(p,f,128,1);for(let e=0,i=0,a=0;e<128;e++){let o=l[e]|0,c=l[e]-o;for(let e=0;e<128;e++,i+=4,a++){let u=l[e]|0,d=l[e]-u,p=(o*n+u)*3,h=p+3*n,_=(1-d)*(1-c),v=d*(1-c),y=(1-d)*c,b=d*c;r[i]=255*Math.max(0,s.x*(t[p]*_+t[p+3]*v+t[h]*y+t[h+3]*b)+s.y*(t[p+1]*_+t[p+4]*v+t[h+1]*y+t[h+4]*b)+s.z*(t[p+2]*_+t[p+5]*v+t[h+2]*y+t[h+5]*b)),r[i+1]=g?Math.min(255,255*f[m[a]]):0,r[i+2]=0,r[i+3]=0}}let{goo:_}=e;for(let t=0;t<_.count;t++){if(_.held[t])continue;let n=3*t;e.grid.material(_.x[n],_.x[n+2],d);let i=Math.max(0,_.x[n+1]-d[1]);if(i>.85)continue;let a=(.5+d[0]/14)*128,o=(.5+d[2]/14)*128,s=(.29+i*.24)*128/14,c=.5*Math.exp(-i*4);for(let e=Math.max(0,Math.floor(o-s));e<Math.min(128,o+s);e++)for(let t=Math.max(0,Math.floor(a-s));t<Math.min(128,a+s);t++){let n=4*(e*128+t)+3,i=((t+.5-a)**2+(e+.5-o)**2)/(s*s);i<1&&(r[n]+=(255-r[n])*c*(1-i)**2)}}i.needsUpdate=!0}}}(a,l,r),{skin:m,uniforms:h}=p;h.uDry.value=u;let g=new Uint8Array(589824),_=new is(g,384,384);_.magFilter=_.minFilter=c,_.needsUpdate=!0,h.uInner.value=_;let v=function(e,t){let n=function(e,t,n,r){let i=new io,a=e*7*n,o=new Float32Array(a*3),s=new Float32Array(a*3),c=[],l=[],u=[];for(let e=0;e<n;e++){let t=e*Math.PI*2/n;l.push(Math.cos(t)),u.push(Math.sin(t))}for(let r=0;r<e;r++)for(let e=0;e<t;e++)for(let t=0;t<n;t++){let i=(r*7+e)*n,a=i+t,o=i+(t+1)%n;c.push(a,o,a+n,o,o+n,a+n)}i.setIndex(c),i.setAttribute(`position`,new ga(o,3).setUsage(ot)),i.setAttribute(`normal`,new ga(s,3).setUsage(ot));let d=new ns(i,r);d.frustumCulled=!1;let f=new Q,p=new Q,m=new Q,h=new Float32Array(21),g=new Float32Array(7);return{mesh:d,write:function(e){let r=e*7*n*3;for(let e=0;e<=t;e++){let i=Math.max(0,e-1)*3,a=Math.min(t,e+1)*3;f.set(h[a]-h[i],h[a+1]-h[i+1],h[a+2]-h[i+2]),f.lengthSq()<1e-12&&f.set(0,1,0),f.normalize(),(!e||Math.abs(f.dot(p))>.99)&&(Math.abs(f.x)<.85?p.set(1,0,0):p.set(0,0,1)),m.crossVectors(f,p).normalize(),p.crossVectors(m,f);let c=g[e];for(let t=0;t<n;t++,r+=3)s[r]=p.x*l[t]+m.x*u[t],s[r+1]=p.y*l[t]+m.y*u[t],s[r+2]=p.z*l[t]+m.z*u[t],o[r]=h[e*3]+s[r]*c,o[r+1]=h[e*3+1]+s[r+1]*c,o[r+2]=h[e*3+2]+s[r+2]*c}},upload:function(e){d.visible=e>0,e&&(i.setDrawRange(0,e*t*n*6),i.attributes.position.needsUpdate=i.attributes.normal.needsUpdate=!0)},points:h,radius:g,steps:t}}(t.length,6,4,new du({color:0xc8a98a,roughness:.4,transparent:!0,opacity:.42,depthWrite:!1})),r=new fu({color:0xe6d27a,emissive:2761736,roughness:.1,ior:1.36}),i={mesh:new ns(new El(1,16,12),r)},a=new Q(0,1,0),o=new Q,s=[n,i].map(e=>e.mesh);for(let t of s)t.receiveShadow=!0,e.add(t);n.mesh.renderOrder=3,i.mesh.castShadow=!0;let c=[0,0,0];return{update:function(e,r=()=>-9){let{grid:s,field:l,comedones:u,needle:{tip:d}}=e;for(let i=0;i<t.length;i++){let{x:a,z:o,angle:d,length:f,seed:p}=t[i];s.sample(a,o,c);let m=l.depthAt(a,o)>.02||u?.list.some(e=>Math.hypot(e.u-a,e.v-o)<e.r*1.3);for(let t=0;t<=n.steps;t++){let i=Math.max(0,t-1)/(n.steps-1),a=.62*f*i,o=d+(p-.5)*i*2.6,s=c[0]+Math.sin(o)*a,l=c[2]+Math.cos(o)*a,u=c[1]-.04+(.95+p*.5-.95*i)*a;n.points[3*t]=t?s:c[0]-Math.sin(d)*.07;let h=r(s,l);n.points[3*t+1]=t?Math.min(e.ceiling(s,l),h>-8?h-.014:u,u):c[1]-.22,n.points[3*t+2]=t?l:c[2]-Math.cos(d)*.07,n.radius[t]=m?0:(.0075+.005*p)*(1-.89*i*i)}n.write(i)}if(n.upload(t.length),i.mesh.visible=e.bead.volume>0&&e.tool.type===`needle`,i.mesh.visible){let t=Math.cbrt(e.bead.volume*.239);i.mesh.scale.set(t*.72,t*1.35,t*.72),i.mesh.quaternion.setFromUnitVectors(a,o.fromArray(d0.axis)),i.mesh.position.set(d[0]+d0.axis[0]*t,d[1]+d0.axis[1]*t,d[2])}},materials:s.map(e=>e.material),color:e=>r.color.setRGB(e[0],e[1],e[2])}}(n,a.roots),y=null,b=null,x=lb(),S=(e,t)=>new ga(e,t).setUsage(ot),C=new io,w=new io,T={position:S(x.patch.position,3),normal:S(x.patch.normal,3),uv:S(x.patch.uv,2),raw:S(x.patch.raw,2),index:S(x.patch.index,1)};for(let e of[`position`,`normal`,`uv`])C.setAttribute(e,T[e]);C.setIndex(T.index);for(let[e,t]of[[`position`,`position`],[`normal`,`normal`],[`uv`,`raw`],[`skin`,`uv`]])w.setAttribute(e,T[t]);w.setIndex(T.index);let E=(e,t,n)=>{n&&(e.addUpdateRange(t,n),e.needsUpdate=!0)},D=new io;D.setAttribute(`position`,S(x.pus.position,3)),D.setAttribute(`normal`,S(x.pus.normal,3)),D.setAttribute(`color`,S(x.pus.color,3)),D.setAttribute(`media`,S(x.pus.media,4)),D.setIndex(S(x.pus.index,1));let O=function(e,t){let n=new fu({roughness:.42,specularIntensity:.42,envMapIntensity:.16,side:2});return n.onBeforeCompile=n=>{Object.assign(n.uniforms,{uSkin:{value:e},uNeedle:t.uNeedle,uPore:t.uPore,uPoreReach:t.uPoreReach,uInner:t.uInner,uLid:t.uLid}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec2 skin; uniform sampler2D uSkin; uniform vec4 uNeedle;
      varying vec2 vCut, vSkin; varying vec3 vSpot;
      ${ab(`uSkin`)}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vCut = uv; vSpot = position; vSkin = (skin - 0.5) * ${14 .toFixed(1)};
        // У лунки комедона стенка начинается у самой кромки: там без подъёма.
        transformed.y += (uv.x < -1.5 ? 0.0 : 0.004) - 0.046 * dimple(skin);
        float near = max(0.0, 1.0 - length((skin - 0.5) * ${14 .toFixed(1)} - uNeedle.xy) / max(uNeedle.w, 0.01));
        transformed.y -= uNeedle.z * near * near;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec2 vCut, vSkin; varying vec3 vSpot;
      uniform sampler2D uInner; uniform vec3 uLid;
      float cell(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      float grain(vec3 p) {
        vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(mix(cell(i), cell(i+vec3(1,0,0)), f.x), mix(cell(i+vec3(0,1,0)), cell(i+vec3(1,1,0)), f.x), f.y),
          mix(mix(cell(i+vec3(0,0,1)), cell(i+vec3(1,0,1)), f.x), mix(cell(i+vec3(0,1,1)), cell(i+vec3(1,1,1)), f.x), f.y), f.z);
      }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        // Дно лунки в тени стенок всё равно видно: свет рассеивается в ткани.
        totalEmissiveRadiance += diffuseColor.rgb * 0.2 * step(2.5, vCut.x);`).replace(`#include <color_fragment>`,`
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
        // У устья стенка цвета кожи и темнеет постепенно.
        vec3 wall = mix(vec3(0.55, 0.26, 0.2), vec3(0.34, 0.13, 0.095), smoothstep(0.05, 0.24, depth));
        wall = mix(wall, vec3(0.085, 0.032, 0.022), smoothstep(0.2, 0.55, depth)) * (0.93 + 0.14 * bumps);
        // Ороговевшие чешуйки и сальный налёт на стенках.
        float waxy = smoothstep(0.6, 0.8, grain(vSpot * 23.0 + 41.0)) * smoothstep(0.02, 0.07, depth) * (1.0 - smoothstep(0.22, 0.4, depth));
        wall = mix(wall, vec3(0.44, 0.29, 0.11), waxy * 0.34) * (0.82 + 0.36 * fine);
        // 3 — лунка личинки: живая влажная ткань до самого дна, не чёрный провал.
        float den = step(2.5, vCut.x);
        vec3 bed = mix(vec3(0.56, 0.24, 0.18), vec3(0.44, 0.065, 0.05), smoothstep(0.04, 0.4, depth));
        bed = mix(bed, vec3(0.27, 0.024, 0.024), smoothstep(0.5, 1.6, depth));
        // Стенки канала в поперечных складках, по ним видно, как далеко дно.
        bed *= (0.8 + 0.4 * bumps) * (0.88 + 0.24 * grain(vec3(vSpot.x * 4.0, depth * 13.0, vSpot.z * 4.0)));
        bed = mix(bed, vec3(0.66, 0.34, 0.24), smoothstep(0.62, 0.86, grain(bent * 17.0 + 3.0)) * smoothstep(0.08, 0.2, depth) * 0.55);
        // Неровные кольцевые складки и продольные морщинки, налёт слизи с гноем,
        // грануляции, точки запёкшейся крови и чёрные крупинки помёта.
        float ring = grain(vec3(vSpot.x * 3.5, depth * 11.0, vSpot.z * 3.5) + 4.0 * coarse);
        float fold = 1.0 - smoothstep(0.02, 0.16, abs(ring - 0.5));
        float wrinkle = 1.0 - smoothstep(0.02, 0.14, abs(grain(vec3(vSpot.x * 19.0, depth * 2.2, vSpot.z * 19.0) + bumps) - 0.5));
        float grit = grain(bent * 33.0 + 15.0), slough = smoothstep(0.55, 0.75, grain(bent * vec3(7.0, 4.0, 7.0) + 51.0) + 0.18 * (fine - 0.5));
        bed = mix(bed, bed * vec3(0.5, 0.36, 0.36), max(fold, 0.7 * wrinkle) * 0.8);
        bed = mix(bed, vec3(0.8, 0.52, 0.38), smoothstep(0.6, 0.8, grit) * 0.45);
        bed = mix(bed, mix(vec3(0.66, 0.46, 0.22), vec3(0.76, 0.62, 0.42), fine), slough * 0.45);
        bed = mix(bed, vec3(0.09, 0.006, 0.004), smoothstep(0.72, 0.86, grain(bent * 9.0 + 63.0)) * 0.85);
        bed = mix(bed, vec3(0.05, 0.028, 0.012), smoothstep(0.86, 0.93, grain(vSpot * 38.0 + 77.0)) * 0.6);
        // У устья ткань того же тона, что завернувшаяся кожа: без шва.
        bed = mix(vec3(0.52, 0.19, 0.14) * (0.9 + 0.2 * bumps), bed, smoothstep(0.03, 0.24, depth));
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(wall, bed, den), pore);
        float furrows = den * (0.016 * ring - 0.012 * fold - 0.006 * wrinkle + 0.007 * grit + 0.006 * slough);
        float relief = furrows + (0.0035 * fine + 0.011 * bumps * (1.0 - clot) + 0.014 * coarse + 0.004 * fibre) * (1.0 - 0.8 * max(blade, pore))
          // На срезе выступают дольки и пучки волокон.
          + blade * (0.01 * smoothstep(0.46, 0.7, lobe) * deepFat + 0.005 * bundle + 0.002 * fine);
        // Налёт крови и гноя на стенках и дне: лежит пятнами и потёками, гуще в
        // глубине, у самой кромки тоньше.
        vec4 stain = texture2D(uInner, vSkin / ${14 .toFixed(1)} + 0.5);
        float blot = smoothstep(0.2, 0.75, grain(bent * vec3(9.0, 4.0, 9.0) + 27.0) + 0.3 * grain(vSpot * 31.0));
        float coated = stain.a * clamp(0.72 + 0.3 * blot + 0.15 * smoothstep(0.04, 0.3, depth), 0.0, 0.96) * smoothstep(0.004, 0.03, depth);
        // В опустевшей лунке комедона он лежит пятнами, между ними видна живая ткань.
        // Только в самой лунке: мазки в обычных порезах остаются как были.
        float socket = step(0.001, uLid.z) * (1.0 - smoothstep(uLid.z * 1.2, uLid.z * 1.6, length(vSkin - uLid.xy)));
        coated *= 1.0 - socket * (0.94 - 0.6 * smoothstep(0.58, 0.76, grain(bent * 11.0 + 5.0)));
        // Гной на стенках кремовый, как сам гной, а не горчичный.
        vec3 tone = mix(stain.rgb, vec3(0.86, 0.76, 0.52), smoothstep(0.2, 0.55, stain.g));
        // Тонкий остаток просвечивает красным, и на дне щели он в полутени.
        tone *= mix(vec3(0.86, 0.66, 0.56), vec3(1.0), smoothstep(0.45, 0.95, coated)) * (1.0 - 0.24 * smoothstep(0.015, 0.08, depth));
        diffuseColor.rgb = mix(diffuseColor.rgb, tone * (0.85 + 0.3 * fine), coated);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(0.55, mix(0.46, 0.16, max(clot, smoothstep(0.5, 0.8, coarse))), smoothstep(0.02, 0.1, depth));
        roughnessFactor = mix(roughnessFactor, 0.18, sacWall);
        // Срез влажный, но не зеркальный: блестит там, где натекла кровь.
        roughnessFactor = mix(roughnessFactor, mix(0.36, 0.17, bleed), blade * smoothstep(0.02, 0.08, depth));
        // Живая лунка мокрая: блестит пятнами, где слизь.
        roughnessFactor = mix(roughnessFactor, mix(0.72, mix(0.5, 0.2, smoothstep(0.4, 0.7, grain(bent * 10.0 + 33.0))), den), pore);
        roughnessFactor = mix(roughnessFactor, 0.3, coated);`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
        normal *= faceDirection;`).replace(`#include <normal_fragment_maps>`,`
        vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
        vec3 rx = cross(dy, normal), ry = cross(normal, dx);
        float det = dot(dx, rx);
        normal = normalize(max(abs(det), 1e-10) * normal - sign(det) * (rx * dFdx(relief) + ry * dFdy(relief)));`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        // В щель небо почти не заглядывает: свет приходит, отразившись от красных
        // стенок. С холодным небом остаток гноя на дне выглядел серой дырой.
        float nook = 1.0 - smoothstep(1.2, 1.8, vCut.x);
        reflectedLight.indirectDiffuse *= mix(vec3(1.0), vec3(1.08, 0.8, 0.72), nook);
        reflectedLight.indirectSpecular *= mix(vec3(1.0), vec3(0.6, 0.36, 0.32), nook);
        float dim = smoothstep(0.012, 0.44, vCut.y) * (1.0 - 0.35 * (1.0 - smoothstep(-0.8, -0.2, vCut.x)));
        reflectedLight.directDiffuse *= 1.0 - dim * vec3(0.34, 0.54, 0.56);
        reflectedLight.indirectDiffuse *= 1.0 - dim * vec3(0.2, 0.42, 0.44);
        reflectedLight.directSpecular *= 1.0 - 0.7 * dim;
        reflectedLight.indirectSpecular *= 1.0 - 0.75 * dim;
        // Канал поры узкий и глубокий: ко дну света почти не остаётся.
        float shaft = 1.0 - 0.82 * pore * smoothstep(0.06, 0.48, vCut.y);
        reflectedLight.directDiffuse *= shaft; reflectedLight.indirectDiffuse *= shaft;
        // Стенка канала матовая: блик на ней читается как стеклянное кольцо.
        float matte = 0.65 * pore * (1.0 - 0.7 * step(2.5, vCut.x));
        reflectedLight.directSpecular *= shaft * (1.0 - matte); reflectedLight.indirectSpecular *= shaft * (1.0 - matte);`)},n}(a.normalMap,h),A=new ns(C,m),j=new ns(w,O),M={value:new Z(.86,.74)},N=ob(void 0,M),P=[.8,.66,.28],F=[.84,.74,.46],I=[.42,.16,.07],L=function(e,t){let n=28224,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Float32Array(n*4),s=[];for(let e=0;e<32;e++)for(let t=0;t<48;t++)for(let n=0;n<18;n++){let r=(e*49+t)*18,i=r+n,a=r+(n+1)%18;s.push(i,a,i+18,a,a+18,i+18)}let c=new io;c.setIndex(s);let l=(e,t,n)=>c.setAttribute(e,new ga(t,n).setUsage(ot));l(`position`,r,3),l(`normal`,i,3),l(`color`,a,3),l(`media`,o,4);let u=new ns(c,t);u.frustumCulled=!1,u.receiveShadow=!0,e.add(u);let d=new Float32Array(147),f=new Float32Array(49),p=new Float32Array(49),m=new Q,h=new Q,g=new Q,_=new Q,v=new Map,y=[],b=[0,0,0],x=null,S=0;function C(e,t,n,r){let{goo:i}=e,a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0;for(let e=0;e<i.count;e++){if(i.held[e]||i.attached[e]||i.kind[e]===2!==t.blood)continue;let p=i.x[3*e]-n,m=i.x[3*e+2]-r,h=1-(p*p+m*m)/.45;if(h<=0)continue;let g=i.volume[e]*h*h;a+=g,o+=g*i.x[3*e],s+=g*i.x[3*e+2],c+=g*i.col[3*e],l+=g*i.col[3*e+1],u+=g*i.col[3*e+2],d+=g*(i.clarity?.[e]??0),f+=g*(i.clot[e]+i.dried[e])}return a>0&&(t.tx=o/a,t.tz=s/a,t.col[0]=c/a,t.col[1]=l/a,t.col[2]=u/a,t.clear=d/a,t.clot=f/a,!0)}function w(e,t,n,r,i,a,o,s=.13){let c=v.get(t);c||(v.set(t,c={blood:n,x:r[0],z:r[2],tx:r[0],tz:r[2],col:[...yy[n?2:0]],clear:0,clot:0,to:[0,0,0],reach:[0,0,0],neck:a,lift:0,full:0,length:0,there:!1,snap:-1,base:null,near:0,seen:0}),C(e,c,r[0],r[2]),c.x=c.tx,c.z=c.tz),c.seen=S,c.snap=-1;let l=C(e,c,r[0],r[2]);l||(c.tx=r[0],c.tz=r[2]);let u=1-Math.exp(-o*8);c.x+=(c.tx-c.x)*u,c.z+=(c.tz-c.z)*u;let{tool:d}=e;uy(d,i,-.02,c.to),c.reach[0]=i[0]-d.x,c.reach[1]=i[1]-d.y,c.reach[2]=i[2]-d.z,c.neck=a,c.wide=s,c.length=Math.hypot(i[0]-c.x,i[1]-(c.base??r[1]),i[2]-c.z),c.there=l,c.full=l?Math.min(.26,.22*Math.max(0,c.length-.1)):0,c.lift+=(c.full-c.lift)*(1-Math.exp(-o*12))}function T(e){let{goo:t,needle:n}=e;x!==t&&(x=t,v.clear());let r=Math.min(.1,Math.max(0,e.time-(T.time??e.time)));T.time=e.time,S++;for(let n of t.threads){let i=3*n.a,a=3*n.b;e.immersed([t.x[i],t.x[i+1],t.x[i+2]],t.kind[n.a])?v.delete(n):w(e,n,t.kind[n.a]===2,[t.x[a],t.x[a+1],t.x[a+2]],[t.x[i],t.x[i+1],t.x[i+2]],tb(n.radius*.5,.028,.085),r)}for(let t of e.tethers)t.merged?v.delete(t):t.snap!==void 0||t.length<.12||t.volume<4e-4||w(e,t,t.kind===2,t.from,t.to,tb(.8*Math.sqrt(t.volume/(Math.PI*Math.max(.35,t.length))),.028,.085),r);for(let t of e.strings)w(e,t,!1,t.from,n.tip,.014+.022*Math.max(.3,1-t.length/1.9),r,.06);y.length=0;let i=0;for(let[e,t]of v){if(t.seen!==S){if(t.snap=t.snap<0?0:t.snap+r/.45,t.snap>=1){v.delete(e);continue}t.lift=t.full*(1-t.snap)**2}t.lift>.004&&(y.push(t),i=Math.imul(i,31)+Math.round(t.x*150)*7+Math.round(t.z*150)*13+Math.round(t.lift*200)|0)}return i*31+y.length}function E(e,t,n){let s=n.grid.height,c=+!!t.blood,l=t.blood?t.clot:-t.clear,u=e*49*18;for(let e=0;e<=48;e++){let v=Math.max(0,e-1),y=Math.min(48,e+1);m.set(d[3*y]-d[3*v],d[3*y+1]-d[3*v+1],d[3*y+2]-d[3*v+2]);let b=m.length();b<1e-9?m.set(0,1,0):m.divideScalar(b),(!e||Math.abs(m.dot(h))>.95)&&h.set(+(Math.abs(m.x)<.85),0,Math.abs(m.x)<.85?0:1),g.crossVectors(m,h).normalize(),h.crossVectors(g,m);let x=f[e],S=b>1e-9?tb((f[y]-f[v])/b,-3,3):0,C=d[3*e],w=d[3*e+1],T=d[3*e+2],E=Math.max(0,s.call(n.grid,C,T)-w),D=Math.min(1,Math.max(0,(E-.02)/.6));for(let n=0;n<18;n++,u++){let s=Math.cos(n*Math.PI*2/18),d=Math.sin(n*Math.PI*2/18),f=h.x*s+g.x*d,v=h.y*s+g.y*d,y=h.z*s+g.z*d;r[3*u]=C+f*x,r[3*u+2]=T+y*x,_.set(f-S*m.x,v-S*m.y,y-S*m.z).normalize(),r[3*u+1]=w+v*x*(1-.6*p[e]),_.setY(_.y+1.2*p[e]).normalize(),i[3*u]=_.x,i[3*u+1]=_.y,i[3*u+2]=_.z,a[3*u]=t.col[0],a[3*u+1]=t.col[1],a[3*u+2]=t.col[2],o[4*u]=Math.max(.35,6*x),o[4*u+1]=-D*(2-D),o[4*u+2]=c,o[4*u+3]=l}}}let D=(e,t)=>e<=t?1:Math.sqrt(Math.max(0,1-((e-t)/(48-t))**2)),O=[],k={blood:!1,col:[0,0,0],clear:0,clot:0},A=[],j=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z);function M(e,t,n){let r=n.length-1,i=0,a=0,o=0;for(let e=0;e<=r;e++){let t=n[e],s=((e?j(t,n[e-1]):0)+(e<r?j(t,n[e+1]):0))/(e&&e<r?2:1);A[e]=tb(.7*Math.sqrt(t.volume/(Math.PI*Math.max(.1,s))),.025,.115),i+=t.runny,a+=t.tone,o+=t.grime??0}t.goo.pusColor(i/n.length,k.col,a/n.length,o/n.length),k.clear=t.goo.pusClarity(a/n.length,i/n.length);for(let e=0;e<=48;e++){let t=e/48*r,i=Math.min(r-1,t|0),a=t-i,o=n[Math.max(0,i-1)],s=n[i],c=n[i+1],l=n[Math.min(r,i+2)],u=a*a,m=u*a,h=-.5*m+u-.5*a,g=1.5*m-2.5*u+1,_=-1.5*m+2*u+.5*a,v=.5*m-.5*u;d[3*e]=o.x*h+s.x*g+c.x*_+l.x*v,d[3*e+1]=o.y*h+s.y*g+c.y*_+l.y*v,d[3*e+2]=o.z*h+s.z*g+c.z*_+l.z*v;let y=Math.min(e,48-e)/5,b=1.3-.65*e/48;f[e]=(A[i]+(A[i+1]-A[i])*a)*b*(1+.1*Math.sin(t*1.6+n[0].jet))*(y<1?Math.sqrt(y*(2-y)):1),p[e]=0}E(e,k,t)}return{plan:T,draw:function(e,t){let n=0,r=(t,n)=>e.grid.height(t,n)+e.field.floor(t,n);for(let i of v.values()){if(n>=32)break;let a=Math.min(1,i.length/1.2),o=i.neck+(Math.min(.11,1.7*i.neck+.02)-i.neck)*a*a;if(i.snap>=0){let{tool:t}=e,a=(1-i.snap)**2,o=Math.min(.45,.3*i.length)*a;uy(t,[t.x+i.reach[0],t.y+i.reach[1],t.z+i.reach[2]],-.03,b);let s=i.x-b[0],c=i.z-b[2],l=Math.hypot(s,c)||1;for(let e=0;e<=48;e++){let t=e/48,n=b[0]+s/l*o*t*.7,u=b[2]+c/l*o*t*.7;f[e]=i.neck*(1.9-1.3*t)*(.35+.65*a)*D(e,40),d[3*e]=n,d[3*e+2]=u,d[3*e+1]=Math.max(r(n,u)+.6*f[e],b[1]-o*t*t),p[e]=0}E(n++,i,e);continue}let s=r(i.x,i.z),c=Math.max(t(i.x,i.z)-.02,s+.04),l=i.there?tb(.04+.45*(c-s),i.neck,Math.max(i.neck,Math.min(i.wide,i.neck+.08*(i.length-.25)))):1.4*i.neck,u=i.to[0]-i.x,m=i.to[2]-i.z,h=c-.3,g=c+Math.min(.24+.06*i.length,.05+.5*Math.max(0,i.to[1]-c)),_=i.x+.4*u,y=i.z+.4*m,x=c+.45*(i.to[1]-c),S=.05*i.length+.05*Math.max(0,i.length-.9),C=0,w=0,T=0;for(let e of v.values()){if(e===i||e.snap>=0||e.blood!==i.blood)continue;let t=(e.x+e.to[0])/2-(i.x+i.to[0])/2,n=(e.z+e.to[2])/2-(i.z+i.to[2])/2,r=1-Math.hypot(t,n)/1.1;r>0&&(C+=t*r,w+=n*r,T+=r)}let O=T?.5/(1+T)*Math.min(1,i.length/1.5):0,k=-1;for(let e=0;e<=48;e++){let n=.5-.5*Math.cos(Math.PI*e/48),a=1-n,o=4*n*a,s=a*a*a,c=3*a*a*n,l=3*a*n*n,u=n*n*n,f=(s+c)*i.x+l*_+u*i.to[0]+C*O*o,p=(s+c)*i.z+l*y+u*i.to[2]+w*O*o,m=s*h+c*g+l*x+u*i.to[1]-o*S,v=t(f,p);k<0&&n>.06&&m>v+.12&&(k=e),d[3*e]=f,d[3*e+2]=p,d[3*e+1]=n<.06?m:Math.max(r(f,p)+.6*i.neck,v-.06,m)}for(let e=0;e<8;e++)for(let e=1,t=d[1];e<48;e++){let n=d[3*e+1];d[3*e+1]=.25*t+.5*n+.25*d[3*e+4],t=n}let A=0,j=0;for(let e=0;e<=48;e++)e&&(j+=Math.hypot(d[3*e]-d[3*e-3],d[3*e+1]-d[3*e-2],d[3*e+2]-d[3*e-1])),e===Math.max(0,k)&&(A=j),f[e]=j;for(let e=0;e<=48;e++){let t=Math.max(0,f[e]-A),n=j-f[e],r=(l-i.neck)*Math.max(0,1-t/Math.min(.55,.6*i.length+.05))**2,a=(o-i.neck)*Math.max(0,1-n/.4)**2,s=Math.max(0,(.1-n)/.1),c=Math.min(1,f[e]/(A+.08)),u=(i.neck*(1+.16*Math.sin(t*7+i.x*13))+r+a)*Math.sqrt(Math.max(0,1-s*s))*c*c*(3-2*c);p[e]=Math.max(0,1-t/.55)*Math.min(1,n/.3),f[e]=e===0||e===48?0:u}E(n++,i,e)}if(n=function(e,t){O.length=0;let n=new Map;for(let e of t.flying){let t=n.get(e.jet);t||n.set(e.jet,t=[]),t.push(e)}for(let r of n.values())for(let n=1,i=0;n<=r.length;n++)if(!(n<r.length&&j(r[n-1],r[n])<.9)){if(n-i>1&&e<32)M(e++,t,r.slice(i,n));else for(let e=i;e<n;e++)O.push(r[e]);i=n}return e}(n,e),u.visible=n>0,n){c.setDrawRange(0,n*48*18*6);for(let e of Object.values(c.attributes))e.clearUpdateRanges(),e.addUpdateRange(0,n*49*18*e.itemSize),e.needsUpdate=!0}},cones:y,mesh:u,loose:O}}(n,N),R=0,z=new ns(D,ob(h.uPale,M));for(let e of[A,j,z])e.frustumCulled=!1,e.receiveShadow=!0,e.visible=!1,n.add(e);let B=new ti;n.add(B);let ee=new io,V=function(){let e=new Float32Array(1),t=new Float32Array(1),n=new Float32Array(1),r=new Float32Array(1),i=new Int32Array(1),a=new Float32Array(1),o=new Float32Array(1),s=new Float32Array(1),c=new Float32Array(1),l=new Int32Array(1),u=new Int32Array(1),d=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7],f=Array.from({length:256},(e,t)=>{let n=[];for(let e=0;e<d.length;e+=2){let r=d[e],i=d[e+1];(t>>r&1)!=(t>>i&1)&&n.push(r,i)}return n}),p=new Float32Array(18e4),m=new Float32Array(18e4),h=new Float32Array(18e4),g=new Float32Array(24e4),_=new Uint32Array(108e4),v={position:p,normal:m,color:h,media:g,index:_,vertices:0,indices:0},y=.7000000000000001,b=new Int32Array(1),x=new Int32Array(1),S=0,C=0,w=new Map,T=e=>{for(;b[e]!==e;)e=b[e]=b[b[e]];return e},E=(e,t,n)=>((e+64)*128+t+64)*128+n+64;function D(e,t){b.length<t&&(b=new Int32Array(Math.ceil(t*1.4)),x=new Int32Array(b.length)),w.clear();for(let n=0;n<t;n++){b[n]=n;let t=e[6*n],r=e[6*n+1],i=e[6*n+2],a=Math.floor(t/y),o=Math.floor(r/y),s=Math.floor(i/y);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++)for(let d=w.get(E(a+c,o+l,s+u))??-1;d>=0;d=x[d])(t-e[6*d])**2+(r-e[6*d+1])**2+(i-e[6*d+2])**2<y*y&&(b[T(d)]=T(n));let c=E(a,o,s);x[n]=w.get(c)??-1,w.set(c,n)}let n=new Map;for(let e=0;e<t;e++){let t=T(e),r=n.get(t);r?r.push(e):n.set(t,[e])}return n.values()}v.build=function(e,t,n,r,i,a){if(v.vertices=0,v.indices=0,!t)return v;S=0,C=0;for(let o of D(e,t))O(o,e,n,r,i,a);return v.vertices=S,v.indices=C,function(e,t){for(let n of[.55,-.57,.55,-.57,.4]){j(p,e,t);for(let t=0,r=0;t<e;t++,r+=3){let e=A[t];if(!e)continue;let i=n/e,a=1-n;p[r]=p[r]*a+k[r]*i,p[r+1]=p[r+1]*a+k[r+1]*i,p[r+2]=p[r+2]*a+k[r+2]*i}}for(let n=0;n<3;n++){j(m,e,t);for(let t=0;t<e;t++)if(A[t]){let e=t*3,n=m[e]+k[e]/A[t],r=m[e+1]+k[e+1]/A[t],i=m[e+2]+k[e+2]/A[t],a=Math.sqrt(n*n+r*r+i*i)||1;m[e]=n/a,m[e+1]=r/a,m[e+2]=i/a}}}(S,C),v};function O(d,v,y,b,x,w){let T=1e9,E=1e9,D=1e9,O=-1e9,k=-1e9,A=-1e9;for(let e of d){let t=6*e;T=Math.min(T,v[t]),E=Math.min(E,v[t+1]),D=Math.min(D,v[t+2]),O=Math.max(O,v[t]),k=Math.max(k,v[t+1]),A=Math.max(A,v[t+2])}let j=d.length>260?.072:.055,M,N,P;for(T=Math.floor((T-.34)/j-1)*j,E=Math.floor((E-.34)/j-1)*j,D=Math.floor((D-.34)/j-1)*j;M=Math.ceil((O+.34+j-T)/j)+1,N=Math.ceil((k+.34+j-E)/j)+1,P=Math.ceil((A+.34+j-D)/j)+1,!(M*N*P<=9e5);)j*=1.2;let F=M*N*P;if(e.length<F){let l=Math.min(9e5,Math.ceil(F*1.45));e=new Float32Array(l),t=new Float32Array(l),n=new Float32Array(l),r=new Float32Array(l),i=new Int32Array(l),a=new Float32Array(l),o=new Float32Array(l),s=new Float32Array(l),c=new Float32Array(l)}e.fill(0,0,F),t.fill(0,0,F),n.fill(0,0,F),r.fill(0,0,F),a.fill(0,0,F),o.fill(0,0,F),s.fill(0,0,F),c.fill(0,0,F),l.length<N*P&&(l=new Int32Array(Math.ceil(N*P*1.4)),u=new Int32Array(l.length)),l.fill(M,0,N*P),u.fill(-1,0,N*P);let I=M*N;for(let i of d){let d=6*i,f=y?.[i]||0,p=b?.[i]||0,m=w?.[i]||0,h=f===0?.318+Math.min(.034,Math.max(-.03,(v[d+5]-.31)*.32)):f===1?.306:.292,g=x?x[i]:1,_=Math.abs(g),S=g<0?.65:_<.75?1.6:1;h*=_;let C=h*h,O=v[d]-T,k=v[d+1]-E,A=v[d+2]-D,P=Math.ceil((O-h)/j),F=Math.floor((O+h)/j);for(let i=Math.ceil((A-.34)/j);i<=(A+.34)/j;i++){let h=i*j-A;for(let g=Math.ceil((k-.34)/j);g<=(k+.34)/j;g++){let _=(g*j-k)*S,y=h*h+_*_;if(y>=C)continue;let b=i*N+g;l[b]>P&&(l[b]=P),u[b]<F&&(u[b]=F);let x=b*M+P;for(let i=P;i<=F;i++,x++){let l=i*j-O,u=1-(y+l*l)/C;if(u<=0)continue;let h=u*u*u;e[x]+=h,t[x]+=h*v[d+3],n[x]+=h*v[d+4],r[x]+=h*v[d+5],f===1&&(a[x]+=h),m&&(c[x]+=h*m),f===2?(o[x]+=h,s[x]+=h*p):f===0&&(s[x]+=h*p)}}}}i.fill(-1,0,F);let L=[0,1,M,M+1,I,I+1,I+M,I+M+1],R=(e,t,n,r,i)=>{e<0||t<0||n<0||r<0||C+6>_.length||(i?(_[C++]=e,_[C++]=n,_[C++]=t,_[C++]=t,_[C++]=n,_[C++]=r):(_[C++]=e,_[C++]=t,_[C++]=n,_[C++]=t,_[C++]=r,_[C++]=n))},z=new Float32Array(8);for(let d=0;d<P-1;d++)for(let _=0;_<N-1;_++){let v=d*N+_,y=Math.max(0,Math.min(l[v],l[v+1],l[v+N],l[v+N+1])-1),b=Math.min(M-2,Math.max(u[v],u[v+1],u[v+N],u[v+N+1])),x=v*M+y;for(let l=y;l<=b;l++,x++){let u=0;for(let t=0;t<8;t++)z[t]=e[x+L[t]],z[t]>.46&&(u|=1<<t);if(u===0||u===255||S>=6e4)continue;let v=0,y=0,b=0,C=0,w=0,O=0,k=0,A=0,F=0,B=0,ee=0,V=0,te=0,H=0,ne=0,U=f[u];for(let e=0;e<U.length;e+=2){let t=U[e],n=U[e+1],r=(.46-z[t])/(z[n]-z[t]);v+=(t&1)+r*((n&1)-(t&1)),y+=(t>>1&1)+r*((n>>1&1)-(t>>1&1)),b+=(t>>2)+r*((n>>2)-(t>>2)),C++}for(let i=0;i<8;i++){let l=x+L[i];w+=t[l],O+=n[l],k+=r[l],A+=e[l],V+=a[l],te+=o[l],H+=s[l],ne+=c[l],F+=(i&1?1:-1)*z[i],B+=(i&2?1:-1)*z[i],ee+=(i&4?1:-1)*z[i]}let W=S*3,re=Math.sqrt(F*F+B*B+ee*ee)||1,G=l+v/C,K=_+y/C,ie=d+b/C;F/=re,B/=re,ee/=re,p[W]=T+G*j,p[W+1]=E+K*j,p[W+2]=D+ie*j,m[W]=-F,m[W+1]=-B,m[W+2]=-ee,h[W]=w/A,h[W+1]=O/A,h[W+2]=k/A;let q=0;for(let t=1;t<=10;t++){let n=Math.round(G+F*t),r=Math.round(K+B*t),i=Math.round(ie+ee*t);if(n<0||n>=M||r<0||r>=N||i<0||i>=P)break;let a=e[n+r*M+i*I];if(q+=j*Math.min(1,Math.max(0,(a-.12)/.68)),a<.46)break}if(g[4*S]=q,g[4*S+1]=V>0?V/A:-ne/A,g[4*S+2]=te/A,g[4*S+3]=H/A,i[x]=S++,!l||!_||!d)continue;let ae=u&1,oe=!ae;ae!==(u>>1&1)&&R(i[x-M-I],i[x-I],i[x-M],i[x],oe),ae!==(u>>2&1)&&R(i[x-1-I],i[x-1],i[x-I],i[x],oe),ae!==(u>>4&1)&&R(i[x-1-M],i[x-M],i[x-1],i[x],oe)}}}let k=new Float32Array(18e4),A=new Uint16Array(6e4);function j(e,t,n){k.fill(0,0,t*3),A.fill(0,0,t);for(let t=0;t<n;t+=3){let n=_[t],r=_[t+1],i=_[t+2],a=n*3,o=r*3,s=i*3;k[a]+=e[o],k[a+1]+=e[o+1],k[a+2]+=e[o+2],A[n]++,k[o]+=e[s],k[o+1]+=e[s+1],k[o+2]+=e[s+2],A[r]++,k[s]+=e[a],k[s+1]+=e[a+1],k[s+2]+=e[a+2],A[i]++}}return v}();ee.setAttribute(`position`,new ga(V.position,3).setUsage(ot)),ee.setAttribute(`normal`,new ga(V.normal,3).setUsage(ot)),ee.setAttribute(`color`,new ga(V.color,3).setUsage(ot)),ee.setIndex(new ga(V.index,1).setUsage(ot)),ee.setAttribute(`media`,new ga(V.media,4).setUsage(ot));let te=new ns(ee,N);te.frustumCulled=!1,te.castShadow=!0,te.receiveShadow=!0,n.add(te);let H=new Float32Array(9720),ne=new Uint8Array(1620),U=new Float32Array(1620),W=new Float32Array(1620),re=new Float32Array(1620),G=-1,K=-1,ie=p6(n,h),q=function(e){let t=function(){let e=new fu({color:0xffffff,roughness:.4,clearcoat:.55,clearcoatRoughness:.24,envMapIntensity:.4,specularIntensity:.6});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 skin; attribute vec4 tear; attribute vec4 extra; attribute float age; attribute vec2 wet; varying vec4 vSkin; varying vec4 vTear; varying vec4 vExtra; varying float vAge; varying vec2 vWet;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSkin = skin; vTear = tear; vExtra = extra; vAge = age; vWet = wet;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
  varying vec4 vSkin; varying vec4 vTear; varying vec4 vExtra; varying float vAge; varying vec2 vWet;
  float mgBump = 0.0, mgWet = 0.0;
  float mh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float mn(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(mh(i), mh(i+vec2(1,0)), f.x), mix(mh(i+vec2(0,1)), mh(i+vec2(1,1)), f.x), f.y);
  }`).replace(`#include <color_fragment>`,`#include <color_fragment>
  float t = vSkin.x, around = vSkin.y, cap = vSkin.z, seed = vSkin.w, dull = vExtra.z, age = vAge;
  // Угол от спины: 0 — спина, ±π — брюхо.
  float th = atan(sin(around), cos(around));
  vec2 wrap = vec2(cos(around), sin(around));
  float near = clamp(1.5 - 420.0 * fwidth(t), 0.0, 1.0);
  float n1 = mn(vec2(t * 19.0 + seed, th * 2.6)), n2 = mn(vec2(t * 85.0, th * 11.0 + seed));
  // Молодые белее и прозрачнее, крупные кремово-жёлтые.
  vec3 c = mix(vec3(0.66, 0.61, 0.46), vec3(0.65, 0.51, 0.27), age) * (0.9 + 0.2 * n1 + 0.08 * n2);
  if (cap > 1.5) {
    // Срез: кутикула, мышцы, дольки жира, кишка с бурым содержимым и трахеи.
    vec2 q = vExtra.xy;
    float r = length(q), grain = mn(q * 8.0 + seed), fine = mn(q * 26.0 + seed * 3.0);
    vec3 inner = mix(vec3(0.44, 0.27, 0.12), vec3(0.8, 0.7, 0.45), smoothstep(0.3, 0.68, grain)) * (0.82 + 0.36 * fine);
    float d = length(q - vec2(0.08, -0.17)) + 0.07 * (fine - 0.5);
    inner = mix(inner, vec3(0.5, 0.19, 0.13), 1.0 - smoothstep(0.3, 0.37, d));
    inner = mix(inner, vec3(0.12, 0.09, 0.02), 1.0 - smoothstep(0.16, 0.22, d));
    float tube = min(length(q - vec2(-0.46, 0.34)), length(q - vec2(0.46, 0.34)));
    inner = mix(inner, vec3(0.88, 0.86, 0.76), 1.0 - smoothstep(0.08, 0.12, tube));
    inner = mix(inner, vec3(0.2, 0.14, 0.06), 1.0 - smoothstep(0.035, 0.06, tube));
    inner = mix(inner, vec3(0.58, 0.33, 0.22) * (0.8 + 0.4 * mn(vec2(atan(q.y, q.x) * 13.0, seed))), smoothstep(0.68, 0.77, r));
    c = mix(inner, c * 0.95, smoothstep(0.88, 0.95, r));
    mgBump = 0.02 * (grain + 0.4 * fine) * (1.0 - smoothstep(0.8, 0.95, r));
  } else {
    float inside = 1.0 - smoothstep(0.84, 0.95, t);
    // Жировое тело белёсыми крупинками.
    float fat = smoothstep(0.54, 0.84, mn(vec2(t * 70.0 + seed, wrap.x * 10.0 + wrap.y * 6.0)));
    c = mix(c, vec3(0.8, 0.75, 0.57), fat * 0.32 * inside);
    // Складки между члениками чуть темнее и желтее.
    float seg = fract(t * 11.0), fold = smoothstep(0.34, 0.5, abs(seg - 0.5));
    c *= mix(vec3(1.0), vec3(0.85, 0.74, 0.54), fold * 0.75);
    // Поясок шипиков у начала каждого членика: ряды мелких бурых крапин.
    float band = (1.0 - smoothstep(0.1, 0.22, abs(seg - 0.13))) * step(0.05, t) * step(t, 0.95);
    float dots = smoothstep(0.55, 0.75, mn(vec2(t * 170.0, th * 9.0 + seed)));
    float rows = 0.5 + 0.5 * smoothstep(-0.4, 0.8, sin(seg * 95.0));
    float belly = smoothstep(0.2, -0.6, cos(th));
    c = mix(c, vec3(0.15, 0.07, 0.022), band * mix(0.16, dots * rows * 0.85, near) * (0.55 + 0.45 * belly));
    // Сквозь спину петляет кишка, у передней трети темнеет зоб.
    float back = smoothstep(0.25, 0.97, cos(th));
    float bend = 0.34 * sin(t * 23.0 + seed) + 0.17 * sin(t * 41.0 + 2.0 * seed);
    float loop = back * (1.0 - smoothstep(0.08, 0.36, abs(th - bend))) * smoothstep(0.08, 0.2, t) * (1.0 - smoothstep(0.58, 0.72, t));
    c = mix(c, vec3(0.24, 0.15, 0.07), loop * (0.82 - 0.34 * age) * (0.55 + 0.45 * n1));
    c = mix(c, vec3(0.34, 0.2, 0.1), back * smoothstep(0.1, 0.3, t) * (1.0 - smoothstep(0.6, 0.82, t)) * smoothstep(0.35, 0.75, mn(vec2(t * 13.0 + seed, th * 2.2))) * 0.35);
    float crop = 1.0 - smoothstep(0.55, 1.05, length(vec2((t - 0.7) / 0.062, th / 0.55)));
    c = mix(c, vec3(0.34, 0.1, 0.05), crop * (0.66 - 0.24 * age));
    // Два трахейных ствола по бокам спины и веточки от них.
    float trunk = abs(abs(th) - 0.68 - 0.09 * sin(t * 31.0 + seed));
    float along = smoothstep(0.04, 0.16, t) * (1.0 - smoothstep(0.78, 0.9, t));
    c = mix(c, vec3(0.82, 0.79, 0.65), (1.0 - smoothstep(0.02, 0.11, trunk)) * 0.42 * along);
    float twig = abs(fract(t * 23.0 + (abs(th) - 0.68) * 1.2 + 0.6 * mn(vec2(t * 40.0, th * 3.0))) - 0.5);
    c = mix(c, vec3(0.82, 0.79, 0.65), (1.0 - smoothstep(0.03, 0.11, twig)) * step(0.76, abs(th)) * (1.0 - smoothstep(1.1, 1.75, abs(th))) * 0.2 * along * near);
    // Голова: кутикула буреет, сквозь неё чернеет развилка глоточного скелета.
    c = mix(c, vec3(0.36, 0.2, 0.08), smoothstep(0.93, 1.0, t) * 0.75);
    float s = (t - 0.845) / 0.14;
    float jaw = (1.0 - smoothstep(0.03, 0.17, abs(abs(th) - 0.62 * (1.0 - s)))) * smoothstep(0.0, 0.18, s) * (1.0 - smoothstep(0.86, 1.02, s));
    c = mix(c, vec3(0.11, 0.055, 0.025), jaw * 0.74);
    // Передние дыхальца — рыжие веерки по бокам.
    vec2 fan = vec2((t - 0.868) / 0.016, (abs(th) - 1.28) / 0.26);
    c = mix(c, vec3(0.6, 0.3, 0.06), 1.0 - smoothstep(0.6, 1.1 + 0.22 * sin(atan(fan.y, fan.x) * 9.0), length(fan)));
    mgBump = near * (0.0022 * n2 + 0.003 * band * dots * rows - 0.0055 * fold + 0.0016 * mn(vec2(t * 110.0, th * 9.0)));
    // Два дыхальца на заднем торце.
    if (cap < -0.5) {
      vec2 q = vExtra.xy;
      float d = min(length((q - vec2(0.36, 0.14)) / vec2(0.2, 0.27)), length((q - vec2(-0.36, 0.14)) / vec2(0.2, 0.27)));
      c = mix(c, vec3(0.44, 0.27, 0.11), (1.0 - smoothstep(1.0, 1.35, d)) * 0.85);
      c = mix(c, vec3(0.09, 0.04, 0.015), 1.0 - smoothstep(0.72, 0.95, d));
      // Три щели в каждой пластинке.
      c = mix(c, vec3(0.55, 0.38, 0.18), (1.0 - smoothstep(0.55, 0.75, d)) * smoothstep(0.55, 0.9, sin(q.y * 34.0 + abs(q.x) * 16.0)));
      c *= 1.0 - 0.45 * (1.0 - smoothstep(0.25, 0.7, length(q)));
      // Складки расходятся от впадины к краю.
      float spoke = atan(q.y, q.x);
      c *= 1.0 - 0.14 * smoothstep(0.55, 0.8, length(q)) * smoothstep(0.5, 0.95, sin(spoke * 8.0 + 3.0 * mn(q * 4.0 + seed)));
    }
  }
  // Налипшие гной и кровь: пятнами и потёками, чем больше набрала, тем сплошнее.
  if (vWet.x > 0.01 && cap < 1.5) {
    float blot = mn(vec2(t * 26.0 + seed, th * 3.1)) * 0.65 + mn(vec2(t * 90.0, th * 8.0 + seed)) * 0.35;
    mgWet = smoothstep(1.0 - 1.15 * vWet.x, 1.12 - 0.9 * vWet.x, blot);
    vec3 stain = mix(vec3(0.62, 0.47, 0.17), vec3(0.2, 0.004, 0.004), smoothstep(0.1, 0.8, vWet.y));
    c = mix(c, stain, mgWet * (0.62 + 0.3 * vWet.y));
  }
  // Мёртвая тускнеет и сереет.
  c = mix(c, c * vec3(0.82, 0.73, 0.63), dull);
  // Надрыв: тонкая рваная щель с влажными краями.
  if (vTear.w > 0.001 && cap < 1.5) {
    float jag = mn(vec2(vTear.y * 55.0, seed)) - 0.5;
    float d = length(vec2((vTear.x + 0.035 * jag) / (0.022 + 0.01 * jag), vTear.y / vTear.z));
    float slit = (1.0 - smoothstep(0.7, 1.15, d)) * vTear.w;
    float rim = (1.0 - smoothstep(1.1, 2.8, d)) * vTear.w * (1.0 - slit);
    c = mix(c, vec3(0.62, 0.42, 0.2), rim * 0.55);
    c = mix(c, vec3(0.17, 0.08, 0.03), slit * 0.9);
  }
  diffuseColor.rgb = c;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(0.28 + 0.26 * mn(vec2(vSkin.x * 46.0, vSkin.y * 5.0)), 0.52, vExtra.z);
        if (vSkin.z > 1.5) roughnessFactor = 0.17;
        else roughnessFactor = mix(roughnessFactor, 0.12, clamp(vTear.w * (1.0 - length(vec2(vTear.x / 0.1, vTear.y / max(vTear.z * 1.6, 0.01)))), 0.0, 1.0));
        roughnessFactor = mix(roughnessFactor, 0.1, mgWet);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
          vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
          float det = dot(dpx, r1);
          normal = normalize(abs(det) * normal - sign(det) * (dFdx(mgBump) * r1 + dFdy(mgBump) * r2));
        }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        // Полупрозрачное тело: по краю светится насквозь.
        float facing = abs(dot(normal, normalize(vViewPosition)));
        totalEmissiveRadiance += diffuseColor.rgb * vec3(0.17, 0.12, 0.075) * (0.35 + pow(1.0 - facing, 1.6)) * (1.0 - 0.6 * vExtra.z) * vExtra.w;`).replace(`#include <opaque_fragment>`,`outgoingLight *= 0.24 + 0.76 * smoothstep(0.0, 1.0, vExtra.w);
        #include <opaque_fragment>`)},e}(),n=new fu({color:1313285,roughness:.24,clearcoat:.6}),r=new fu({vertexColors:!0,roughness:.24,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:.45,emissive:1837317}),i=function(){let e=[],t=[];for(let t=0;t<9;t++){let n=t/8,r=.025*(1-n)**.8+.0015;for(let t=0;t<8;t++){let i=t/8*2*Math.PI;e.push(Math.cos(i)*r,-.09*n*n*n-.012*n+Math.sin(i)*r,.12*n)}}for(let e=0;e+1<9;e++)for(let n=0;n<8;n++){let r=e*8+n,i=e*8+(n+1)%8;t.push(r,i,r+8,i,i+8,r+8)}let n=new io;return n.setAttribute(`position`,new ya(e,3)),n.setIndex(t),n.computeVertexNormals(),n}(),a=new Uint8Array(65536),o=new is(a,256,256,k);o.magFilter=o.minFilter=c,o.needsUpdate=!0;let s=[],l=t=>(t.frustumCulled=!1,t.castShadow=t.receiveShadow=!0,t.visible=!1,e.add(t),t);function u(){let e=new io,a=v6*33,o=(t,n)=>e.setAttribute(t,new ga(new Float32Array(a*n),n).setUsage(ot));o(`position`,3),o(`normal`,3),o(`skin`,4),o(`tear`,4),o(`extra`,4),o(`age`,1),o(`wet`,2),e.setIndex(new ga(new Uint16Array((v6-1)*g6*6),1).setUsage(ot));let c=new io,u=[];for(let e=0;e+1<28;e++)for(let t=0;t<9;t++){let n=e*10+t,r=n+9+1;u.push(n,n+1,r,n+1,r+1,r)}for(let e of[`position`,`normal`,`color`])c.setAttribute(e,new ga(new Float32Array(840),3).setUsage(ot));c.setIndex(u);let d=c.attributes.color.array;for(let e=0;e<28;e++)for(let t=0;t<=9;t++){let n=w6((E6(e*.42,t%9*.35)-.42)*3.2,0,1),r=3*(e*10+t);d[r]=.66-.42*n,d[r+1]=.36-.19*n,d[r+2]=.24-.19*n}let f={mesh:l(new ns(e,t)),gut:l(new ns(c,r)),hooks:[l(new ns(i,n)),l(new ns(i,n))],at:new Float32Array(60),gutAt:new Float32Array(30),key:``,layout:``};return s.push(f),f}u();let d=new Float64Array(231),f=new Float32Array(77),p=new Float32Array(77),m=new Float32Array(20),h=new Float32Array(77),g=new Q,_=new Q,v=new Q,y=new Q,b=new Q,x=new er,S=new Q,C=new Q,w=new Q,T=new Q;function E(e,t,n,r,i){let a=e.x;for(let t=n;t<=r;t++){let i=Math.max(n,t-1),o=Math.min(r,t+1),s=0;for(let e=i;e<o;e++)s+=Math.hypot(a[3*e+3]-a[3*e],a[3*e+4]-a[3*e+1],a[3*e+5]-a[3*e+2]);m[t]=w6(Math.sqrt(Math.max(1e-6,e.arc[o]-e.arc[i])/(s||1e-6)),.86,1.17)}let o=e.free&&e.alive?e.arousal*e.life:0;for(let s=n*4;s<=i*4;s++){let i=s/4,c=Math.min(r-1,i|0),l=i-c,u=3*Math.max(n,c-1),g=3*c,_=3*(c+1),v=3*Math.min(r,c+2),y=l*l,b=y*l,x=-.5*b+y-.5*l,S=1.5*b-2.5*y+1,C=-1.5*b+2*y+.5*l,w=.5*b-.5*y;for(let e=0;e<3;e++)d[3*s+e]=a[u+e]*x+a[g+e]*S+a[_+e]*C+a[v+e]*w;let T=h[s]=(e.arc[c]*(1-l)+e.arc[c+1]*l)/e.length;if(o>.02){let n=o*.17*Math.sin(t.time*14-T*10+e.seed)*Math.sin(Math.PI*Math.min(1,T*1.15))*(.4+.6*e.size);d[3*s]-=Math.sin(e.heading)*n,d[3*s+2]+=Math.cos(e.heading)*n}let E=w6(e.fill[c],0,1.5)*(1-l)+w6(e.fill[c+1],0,1.5)*l;f[s]=e.R*w4(T)*(m[c]*(1-l)+m[c+1]*l)*(.5+.5*Math.sqrt(E)),p[s]=1-Math.min(1,E)}}function D(e,t,n,r,i,a,o){let s=e.attributes.position.array,c=e.attributes.normal.array;for(let e=t;e<=n;e++)for(let r=0;r<=g6;r++){let i=e*99+3*r,a=e*99+3*((r+g6-1)%g6),o=e*99+3*((r+1)%g6),l=Math.min(n,e+1)*99+3*r,u=Math.max(t,e-1)*99+3*r,d=s[o]-s[a],f=s[o+1]-s[a+1],p=s[o+2]-s[a+2],m=s[l]-s[u],h=s[l+1]-s[u+1],g=s[l+2]-s[u+2],_=f*g-p*h,v=p*m-d*g,y=d*h-f*m,b=1/(Math.hypot(_,v,y)||1);c[i]=_*b,c[i+1]=v*b,c[i+2]=y*b}for(let e=0;e<=g6;e++){if(r){let n=t*99+3*e;c[n]=-a.x,c[n+1]=-a.y,c[n+2]=-a.z}if(i){let t=n*99+3*e;c[t]=o.x,c[t+1]=o.y,c[t+2]=o.z}}}let O=(e,t,n)=>{let r=3*Math.max(t,e-2),i=3*Math.min(n,e+2);return g.set(d[i]-d[r],d[i+1]-d[r+1],d[i+2]-d[r+2]).normalize()},A=new Q;function j(e,t){let n=Math.abs(g.y)<.7?e.slant[t]:0,r=Math.cos(n),i=Math.sin(n);return A.set(g.x*r-g.z*i,g.y,g.x*i+g.z*r).normalize()}function M(e,t,n,r,i,a){return-((i[a]-t)*e.x+(i[a+1]-n)*e.y+(i[a+2]-r)*e.z)/Math.max(.4,g.dot(e))}function N(e,t,n,r,i,a,o,s){O(r,i,a);let c=j(e,o),l=3*r,u=0;for(let e=0;u<2.4*f[r]+.05;e++){let o=r-s*e;if(o<i||o>a)break;e&&(u+=Math.hypot(d[3*o]-d[3*(o+s)],d[3*o+1]-d[3*(o+s)+1],d[3*o+2]-d[3*(o+s)+2]));for(let r=0,i=(n-s*e)*3*33;r<=g6;r++,i+=3){let n=M(c,d[l],d[l+1],d[l+2],t,i);e&&n*s>=0||(t[i]+=g.x*n,t[i+1]+=g.y*n,t[i+2]+=g.z*n)}}}let P=new Q,F=new Q,I=new Q,L=new Q,R=new Q,z=()=>{let e=new Cl(1,3);e.deleteAttribute(`normal`),e.deleteAttribute(`uv`);let t=m6(e),n=t.attributes.position,r=new Q;for(let e=0;e<n.count;e++){r.fromBufferAttribute(n,e);let t=.62+.75*E6(r.x*2.3+7,r.y*2.3+r.z*1.7)+.22*E6(r.z*6.1,r.x*6.1+r.y*3);n.setXYZ(e,r.x*t*1.15,r.y*t*.6,r.z*t)}return t.computeVertexNormals(),t},B=(e,t,n)=>{let r=new lc(e.map(e=>new Q(...e))),i=new tu(r,28,t,7,!1),a=i.attributes.position,o=new Q,s=new Q;for(let e=0;e<a.count;e++){let i=(e/8|0)/28;r.getPointAt(Math.min(1,i),o),s.fromBufferAttribute(a,e).sub(o).multiplyScalar(Math.max(.12,1-n*Math.abs(2*i-1)**3)*(.82+.36*E6(i*17,t*90))).add(o),a.setXYZ(e,s.x,s.y,s.z)}return i.computeVertexNormals(),i},ee=()=>{let e=[B([[-.5,0,0],[-.22,.02,.13],[.02,0,-.03],[.24,.03,-.12],[.5,0,.04]],.042,.6),B([[.02,0,-.03],[.09,.015,.14],[.03,0,.3]],.022,.8),B([[.24,.03,-.12],[.3,.02,-.25],[.44,0,-.31]],.019,.8)],t=new io,n=[],r=[],i=[],a=0;for(let t of e){n.push(...t.attributes.position.array),r.push(...t.attributes.normal.array);for(let e of t.index.array)i.push(a+e);a+=t.attributes.position.count}return t.setAttribute(`position`,new ya(n,3)),t.setAttribute(`normal`,new ya(r,3)),t.setIndex(i),t},V=(e,t)=>new fu({color:e,roughness:.3,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:.45,...t}),te=[[z(),V(0xd9c386,{emissive:2760458}),[.86,1.08]],[ee(),V(0xdedccb,{roughness:.18,emissive:1513234}),[.82,1.05]],[B([[-1.6,0,0],[-.7,.15,.55],[.3,0,.15],[1.1,.1,-.5],[1.6,0,-.1]],.55,.75),V(6046489,{emissive:1182210}),[.7,1.35]]].map(([t,n,r])=>{let i=new ps(t,n,160);return i.count=0,i.frustumCulled=!1,i.receiveShadow=i.castShadow=!0,e.add(i),{mesh:i,shades:r}}),H=-1,ne=new er,U=new rn,W=new ur,re=new Q,G=new Q,K=new ci,ie=new fu({vertexColors:!0,roughness:.1,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:.35,color:0xc8bfb6}),q=[];function ae(){let e=new io,t=[];for(let t of[`position`,`normal`,`color`])e.setAttribute(t,new ga(new Float32Array(339),3).setUsage(ot));for(let e=0;e<28;e++)t.push(0,1+(e+1)%28,1+e);for(let e=0;e+1<4;e++)for(let n=0;n<28;n++){let r=1+e*28+n,i=1+e*28+(n+1)%28;t.push(r,i,r+28,i,i+28,r+28)}e.setIndex(t);let n=l(new ns(e,ie));return n.castShadow=n.receiveShadow=!1,q.push(n),n}ae();let oe=e=>{for(let t=1;t<ov.length;t++)if(e<=ov[t][1]){let[n,r]=ov[t-1],[i,a]=ov[t];return n+(i-n)*(e-r)/(a-r||1)}return 0},se=[0,0,0];function ce(e,t,n,r,i){let o=.74*w6(1.9-(n-e.height(t,r))/i,0,1);if(o<=.02)return;e.material(t,r,se);let s=14/256,c=se[0]+.1*i,l=se[2]-.06*i,u=2.1*i,d=.95*i,f=Math.max(0,Math.floor((c-u+7)/s)),p=Math.min(255,Math.ceil((c+u+7)/s)),m=Math.max(0,Math.floor((l-u+7)/s)),h=Math.min(255,Math.ceil((l+u+7)/s));for(let e=m;e<=h;e++)for(let t=f;t<=p;t++){let n=Math.hypot((t+.5)*s-7-c,(e+.5)*s-7-l);if(n>=u)continue;let r=w6((n-d)/(u-d),0,1),i=255*o*(1-r)*(1-r);i>a[e*256+t]&&(a[e*256+t]=i)}}let le=null,ue=!1;return{load:function(e){le=e.spec.maggots?Object.assign(Object.create(e.comedones),{sim:e}):null;for(let e of s)e.mesh.visible=e.gut.visible=e.hooks[0].visible=e.hooks[1].visible=!1,e.key=e.layout=``,e.at.fill(0),e.gutAt.fill(0);a.fill(0),o.needsUpdate=!0,ue=!0,H=-1;for(let e of te)e.mesh.count=0;for(let e of q)e.visible=!1;if(le)for(;s.length<le.list.length;)u();if(le)for(;q.length<le.list.length;)ae()},update:function(){if(!le)return;let e=ue;ue=!1,le.list.forEach((t,n)=>{let r=s[n],i=!t.body.gone;r.mesh.visible=i,i?(function(e,t,n){let r=n.sim.grid,i=e.free?19:Math.min(19,e.base+Math.max(4,Math.ceil((e.out+e.lift+.75)/e.step))),a=!1;for(let n=0;n<60&&!a;n++)a=Math.abs(e.x[n]-t.at[n])>.004;let o=0;for(let t=0;t<20;t++)o+=Math.round(e.body.press[t]*12)*(t+1)+Math.round(e.fill[t]*30)*(t+7)+Math.round(e.coat[t]*3e3)*(t+3)*101;o+=Math.round(e.life*10)*7919;let s=i+`:`+e.version+`:`+e.alive+`:`+Math.round(e.seed*1e3)+`:`+o+`:`+(e.alive?0:Math.min(9,(n.time-e.died)*2|0));if(!a&&s===t.key)return!1;t.key=s,t.at.set(e.x);let c=t.mesh.geometry,l=c.attributes.position.array,u=c.attributes.normal.array,m=c.attributes.skin.array,k=c.attributes.tear.array,A=c.attributes.extra.array,P=c.attributes.age.array,F=c.attributes.wet.array,I=.5*(1-e.life),L=e.alive?I:Math.min(1,Math.max(I,(n.time-e.died)/4)),R=0,z=0,B=!1,ee=``,V=c.index.array,te=(e,t)=>{for(let n=e;n<t;n++)for(let e=0;e<g6;e++){let t=n*33+e,r=t+g6+1;V[z++]=t,V[z++]=t+1,V[z++]=r,V[z++]=t+1,V[z++]=r+1,V[z++]=r}},H=(t,n,i,a,o,s,c,u)=>{Math.abs(g.y)>.75?y.set(Math.cos(e.lean+e.roll),0,Math.sin(e.lean+e.roll)):y.set(0,1,0),B&&y.multiplyScalar(.45).addScaledVector(b,.55),_.copy(y).addScaledVector(g,-y.dot(g)).normalize(),b.copy(_),B=!0,v.crossVectors(g,_);let d=o*19,f=Math.min(18,d|0),p=e.body.press[f]+(e.body.press[f+1]-e.body.press[f])*(d-f),h=t=>e.coat[t]/(.02*e.radius[t]*e.step/.03),x=w6(h(f)+(h(f+1)-h(f))*(d-f),0,1),S=e.red[f],C=!e.free&&f>=e.base?1.4*e.R:0,w=r.height(t,i)-C,T=1.15*e.R,E=o*11-Math.floor(o*11),D=Math.min(E,1-E),O=s===1||s===-1?1:1-.085*Math.exp(-((D/.095)**2))+.018*Math.sin(Math.PI*E)-.022*Math.exp(-(((D-.16)/.035)**2)),j=s===0||s===2?.065*Math.exp(-(((E-.16)/.11)**2)):0,M=s===1?.5*Math.exp(-(((c-.5)/.14)**2)):0,N=s===-1?Math.exp(-(((c-.86)/.13)**2))*(1-u):0;for(let d=0;d<=g6;d++){let h=y6[d],y=b6[d],b=x6[d],C=R*33+d,E=O;y<-.55&&(E+=j*(-y-.55)/.45),s===1&&(E*=1+.2*(b*b-.35)*(1-c)+M*S6[d]);let D=0,I=0,z=0,B=1,ee=0;if(s!==2)for(let t of e.cuts){if(t.kind===`stump`)continue;let n=o*e.length-t.arc,r=(t.half??0)+.45;if(Math.abs(n)>r)continue;let i=Math.atan2(t.dx*v.x+t.dy*v.y+t.dz*v.z,t.dx*_.x+t.dy*_.y+t.dz*_.z),s=Math.atan2(Math.sin(h-i),Math.cos(h-i))*a,c=t.half??Math.max(.055,t.long*e.R*1.1),l=Math.cos(t.tilt),u=Math.sin(t.tilt),d=n*l-s*u,f=n*u+s*l;(!z||Math.abs(d)<Math.abs(D))&&(D=d,I=f,B=c,z=1),ee+=(t.long>.5?.34:.16)*Math.exp(-((d/.09)**2))*Math.exp(-((f/(1.3*c))**2))}let V=u>.02?u*(.34*(E6(o*34+e.seed,h*2.4)-.5)+.18*(E6(o*90,h*6+e.seed)-.5)):0,te=N*C6[d],H=a*E*(1+V-ee)*(1+.09*te),ne=y*H*(1-.6*u)*(1-.55*p),U=b*H*(1+.14*u)*(1+.35*p),W=te*e.R*.17,re=t+_.x*ne+v.x*U-g.x*W,G=n+_.y*ne+v.y*U-g.y*W,K=i+_.z*ne+v.z*U-g.z*W;if(y<-.3&&s!==2&&(e.free||f<e.base)){let t=r.height(re,K),n=G-t;n<.28*e.R&&n>-.2*e.R&&(G=t-.012)}l[3*C]=re,l[3*C+1]=G,l[3*C+2]=K,m[4*C]=o,m[4*C+1]=d/g6*2*Math.PI,m[4*C+2]=s,m[4*C+3]=e.seed%17,k[4*C]=D,k[4*C+1]=I,k[4*C+2]=B,k[4*C+3]=z,A[4*C]=b*c,A[4*C+1]=y*c,A[4*C+2]=L,A[4*C+3]=w6((G-w+.1*e.R)/T,0,1),P[C]=e.size,F[2*C]=x,F[2*C+1]=S}return R++},ne=(t,r,i,a,o,s)=>{O(t,r,i);let c=f[t],p=h[t],m=R,y=j(e,s),b=1+.9*w6((n.time-(e.cuts.find(e=>e.kind===`stump`&&e.k===s)?.at??n.time))/2.5,0,1);for(let n=0;n<_6.length;n++){let r=_6[a>0?n:_6.length-1-n],i=a*(-.12*c*(1-r*r)*Math.min(1,r*3)+.34*c*b*Math.max(0,1-r/.55)),s=H(d[3*t]+g.x*i,d[3*t+1]+g.y*i,d[3*t+2]+g.z*i,c*r,p,2,r,o);for(let n=0;n<=g6;n++){let i=s*33+n,o=n%g6/g6*2*Math.PI,f=Math.cos(o),p=Math.sin(o),m=r<.9?(E6(f*r*4+e.seed+t,p*r*4)-.5)*.2*c:0,h=M(y,d[3*t],d[3*t+1],d[3*t+2],l,3*i);for(let e=0;e<3;e++)l[3*i+e]+=g.getComponent(e)*(m*a+h);let b=_.x*f+v.x*p,x=_.y*f+v.y*p,S=_.z*f+v.z*p,C=.55*r,w=y.x*a+b*C,T=y.y*a+x*C,E=y.z*a+S*C,D=1/Math.hypot(w,T,E);u[3*i]=w*D,u[3*i+1]=T*D,u[3*i+2]=E*D}}te(m,R-1)},U=!1;for(let[t,r]of e.runs){let a=!e.free&&r>=e.base?Math.min(r,i):r;if(a<=t)continue;E(e,n,t,r,a);let o=t*4,s=a*4,u=t===0,m=a===19;ee+=t+`-`+a+`;`,B=!1,u||(ne(o,o,s,-1,p[o],t),B=!1);let h=R,y=new Q,b=new Q;if(u){y.copy(O(o,o,s));let e=f[o],t=p[o];for(let n=0;n<10;n++){let r=n/10,i=e*(.34*Math.sqrt(1-r**4)-.27*(1-r*r)**2)*(1-.6*t);H(d[0]-g.x*i,d[1]-g.y*i,d[2]-g.z*i,e*r,0,-1,r,t)}}for(let e=o;e<=s;e++)O(e,o,s),H(d[3*e],d[3*e+1],d[3*e+2],f[e],e/76,0,1,p[e]);if(m){b.copy(O(s,o,s));let e=f[s],t=3*s;U=!0;for(let n=1;n<=7;n++){let r=n/7*Math.PI/2,i=e*1.5*Math.sin(r);H(d[t]+g.x*i,d[t+1]+g.y*i,d[t+2]+g.z*i,e*Math.cos(r),1,1,Math.cos(r),p[s])}C.copy(_),w.copy(v),T.copy(g)}let x=R-1;te(h,x),D(c,h,x,u,m,y,b),u||N(e,l,h,o,o,s,t,-1),!m&&a===r&&(N(e,l,x,s,o,s,r,1),B=!1,ne(s,o,s,1,p[s],r))}c.setDrawRange(0,z);let W=(e,t)=>{e.clearUpdateRanges(),e.addUpdateRange(0,t),e.needsUpdate=!0},re=R*33;W(c.attributes.position,3*re),W(c.attributes.normal,3*re),W(c.attributes.extra,4*re),W(c.attributes.wet,2*re);let G=ee+e.version+`:`+Math.round(e.seed*1e3);if(G===t.layout?e.cuts.length&&W(c.attributes.tear,4*re):(t.layout=G,W(c.attributes.skin,4*re),W(c.attributes.tear,4*re),W(c.attributes.age,re),W(c.index,z)),t.hooks[0].visible=t.hooks[1].visible=U,U){let n=f[76];x.makeBasis(w,C,T);let r=n*.95+(e.alive?.045*Math.max(0,Math.sin(e.phase)):0),i=e.R/.3*(1-.3*p[76]);for(let e=0;e<2;e++){let a=(e?1:-1)*n*.36;S.set(d[228],d[229],d[230]).addScaledVector(T,r).addScaledVector(w,a).addScaledVector(C,-.24*n),t.hooks[e].position.copy(S),t.hooks[e].quaternion.setFromRotationMatrix(x),t.hooks[e].scale.setScalar(i)}}return!0}(t,r,le)&&(e=!0),function(e,t){let n=e.gut,r=n.len>.03&&!e.off[0];if(t.gut.visible=r,!r)return!1;let i=!1;for(let e=0;e<30&&!i;e++)i=Math.abs(n.x[e]-t.gutAt[e])>.004;if(!i)return!1;t.gutAt.set(n.x);let a=t.gut.geometry,o=a.attributes.position.array,s=a.attributes.normal.array,c=(e,t)=>{let r=Math.min(8,e|0),i=e-r,a=3*Math.max(0,r-1),o=3*r,s=3*(r+1),c=3*Math.min(9,r+2),l=i*i,u=l*i,d=-.5*u+l-.5*i,f=1.5*u-2.5*l+1,p=-1.5*u+2*l+.5*i,m=.5*u-.5*l;return t.set(n.x[a]*d+n.x[o]*f+n.x[s]*p+n.x[c]*m,n.x[a+1]*d+n.x[o+1]*f+n.x[s+1]*p+n.x[c+1]*m,n.x[a+2]*d+n.x[o+2]*f+n.x[s+2]*p+n.x[c+2]*m)};F.set(0,1,0);for(let t=0;t<28;t++){let n=t/27*9;c(n,L),c(Math.min(9,n+.15),R),c(Math.max(0,n-.15),P),P.subVectors(R,P).normalize(),F.addScaledVector(P,-F.dot(P)),F.lengthSq()<1e-4&&F.set(1,0,0).addScaledVector(P,-P.x),F.normalize(),I.crossVectors(P,F);let r=t/27,i=1+.55*Math.max(0,1-r*6),a=e.R*.38*i*(1-.25*r)*(.62+.76*E6(t*.6+e.seed,3.1))*Math.sqrt(Math.max(0,1-r**10)),l=e.R*.4*(E6(t*.14+e.seed,7.7)-.5)*Math.min(1,r*4);L.addScaledVector(I,l);for(let e=0;e<=9;e++){let n=e%9/9*2*Math.PI,r=Math.cos(n),i=Math.sin(n),c=3*(t*10+e),l=F.x*r+I.x*i,u=F.y*r+I.y*i,d=F.z*r+I.z*i;o[c]=L.x+l*a,o[c+1]=L.y+u*a,o[c+2]=L.z+d*a,s[c]=l,s[c+1]=u,s[c+2]=d}}return a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0,!0}(t,r)&&(e=!0)):((r.hooks[0].visible||r.gut.visible)&&(e=!0),r.gut.visible=r.hooks[0].visible=r.hooks[1].visible=!1)}),e&&function(e){let t=e.sim.grid;a.fill(0);for(let n of e.list){for(let r=0;r<20;r++)n.off[r]||!n.free&&r>=n.base&&(r-n.base)*n.step-n.out-n.lift>=-.05||ce(t,n.x[3*r],n.x[3*r+1],n.x[3*r+2],e.thick(n,r));if(n.gut.len>.03&&!n.off[0])for(let e=1;e<10;e++)ce(t,n.gut.x[3*e],n.gut.x[3*e+1],n.gut.x[3*e+2],.3*n.R)}o.needsUpdate=!0}(le),function(e){if(e.bitsVersion===H)return;H=e.bitsVersion;let t=[0,0,0];for(let n of e.bits){let e=te[n.type],r=t[n.type]++;U.setFromEuler(W.set(n.tilt,n.turn,n.tilt*.6)),e.mesh.setMatrixAt(r,ne.compose(G.set(n.x,n.y,n.z),U,re.setScalar(n.r)));let[i,a]=e.shades,o=i+(a-i)*n.tone;e.mesh.setColorAt(r,K.setRGB(o,o*(.94+.1*n.tone),o*(.9+.2*(1-n.tone))))}te.forEach((e,n)=>{e.mesh.count=t[n],e.mesh.instanceMatrix.needsUpdate=!0,e.mesh.instanceColor&&(e.mesh.instanceColor.needsUpdate=!0)})}(le),function(e){let{goo:t,grid:n}=e.sim;e.list.forEach((e,n)=>{let r=q[n];if(!r||(r.visible=!1,!e.free||!e.hole))return;let[i,a,o]=e.hole,s=fv(e),c=0,l=0,u=[0,0,0,0,0,0];for(let e=0;e<t.count;e++){let n=3*e;if(Math.abs(t.x[n]-i)>s*1.3||Math.abs(t.x[n+2]-o)>s*1.3||t.x[n+1]>a-.08||Math.hypot(t.x[n]-i,t.x[n+2]-o)>s*1.3)continue;let r=t.volume[e],d=t.pigment[e]>.5?3:0;c+=r,d&&(l+=r);for(let e=0;e<3;e++)u[d+e]+=t.col[n+e]*r}if(c<.004)return;let d=pv.depth*s*e.lip,f=Math.max(.02,e.depth-d),p=1,m=0;for(let e=0;e<24&&m<c;e++){p-=1/24;let e=s*oe(p+.5/24);m+=Math.PI*e*e*f/24}p=Math.max(.12,p);for(let e=0;e<3;e++)u[e]/=c-l||1,u[3+e]/=l||1;let h=l/c,g=s*oe(p)*1.12,_=a-.006-d-p*f,v=r.geometry,y=v.attributes.position.array,b=v.attributes.normal.array,x=v.attributes.color.array,S=Math.min(.06,.3*g),C=(t,n,r,a,c,l,d)=>{y[3*t]=n,y[3*t+1]=r,y[3*t+2]=a;let f=1/Math.hypot(c,l,d);b[3*t]=c*f,b[3*t+1]=l*f,b[3*t+2]=d*f;let p=h;if(h>0&&h<1){let t=(n-i)/s,r=(a-o)/s,c=E6(2.4*t+1.7*E6(3*r,e.seed)+e.seed,2.4*r+t);p=w6(h+(c-.5)*1.1,0,1)}for(let e=0;e<3;e++)x[3*t+e]=u[e]*(1-p)+u[3+e]*p};C(0,i,_,o,0,1,0);for(let e=1;e<=4;e++)for(let t=0;t<28;t++){let n=t/28*2*Math.PI,r=e/4,a=Math.cos(n),s=Math.sin(n),c=S*r**6,l=6*S*r**5/g;C(1+(e-1)*28+t,i+a*g*r,_+c,o+s*g*r,-a*l,1,-s*l)}v.attributes.position.needsUpdate=v.attributes.normal.needsUpdate=v.attributes.color.needsUpdate=!0,r.visible=!0})}(le)},shade:o,materials:[t,n,r,ie,...te.map(e=>e.mesh.material)]}}(n);h.uUnder.value=q.shade;let ae=null,oe=-1,se=new WeakMap,ce=new ps(new El(1,20,12),new fu({roughness:.08,ior:1.42}),80);ce.frustumCulled=!1,ce.receiveShadow=!0,ce.count=0,ce.setColorAt(0,new ci),n.add(ce);let le=new ei,ue=new ci,de=new Uint8Array(1620),fe=[0,0,0],J=new Float32Array(19600).fill(-9),pe=e=>Math.max(0,Math.min(139,Math.floor((e+7)*10))),me=(e,t)=>J[pe(t)*140+pe(e)],he=function(){let e=new Float32Array(27e4),t=new Float32Array(27e4),n=new Float32Array(27e4),r=new Float32Array(36e4),i=new Uint32Array(54e4),a=new Float32Array(36e4),o=new Float32Array(9e4),s=new Float32Array(27e4),c=new Float32Array(9e4),l={position:e,normal:t,color:n,media:r,rim:a,index:i,vertices:0,indices:0},u=new Float32Array(9e4),d=new Float32Array(9e4),f=new Float32Array(9e4),p=new Uint8Array(9e4),m=new Float32Array(9e4),h=new Float32Array(9e4),g=new Float32Array(9e4),_=new Float32Array(54e4),v=new Int32Array(9e4),y=new Uint8Array(9e4),b=new Int32Array(9e4),x=[rb,.044].map(()=>({rise:new Float32Array(200704),stamp:new Int32Array(200704)})),S=new Map,C=0,w=new Float32Array(9e4),T=new Float32Array(9e4),E=new Uint8Array(9e4),D=new Int32Array(9e4),O=new Float32Array(9e4),k=new Int32Array(9e4),A=new Int32Array(9e4),j=new Uint8Array(9e4),M=new Float32Array(9e4),N=new Float32Array(9e4),P=new Float32Array(9e4),F=new Float32Array(9e4),I=new Float32Array(9e4),L=new Float32Array(9e4),R=new Float32Array(9e4),z=new Float32Array(9e4),B=new Float32Array(9e4),ee=new Float32Array(9e4),V=new Uint8Array(9e4);function te(e,t,n,r,i){let a=2*i+1;for(let t=0;t<r;t+=n){let r=0;for(let a=0;a<=i&&a<n;a++)r+=e[t+a];for(let o=0;o<n;o++)F[t+o]=r/a,o+i+1<n&&(r+=e[t+o+i+1]),o>=i&&(r-=e[t+o-i])}for(let e=0;e<n;e++){let o=0;for(let t=e,a=0;a<=i&&t<r;a++,t+=n)o+=F[t];for(let s=e;s<r;s+=n)t[s]=o/a,s+(i+1)*n<r&&(o+=F[s+(i+1)*n]),s>=i*n&&(o-=F[s-i*n])}}let H=new Float32Array(16384).fill(-9),ne=e=>Math.max(0,Math.min(127,Math.round(e/.14)+64));l.top=(e,t)=>H[ne(t)*128+ne(e)];function U(F,U,W,re){let G=1e9,ie=1e9,q=-1e9,ae=-1e9,oe=0,se=0,ce=0;for(let e of W){let t=F.x[3*e],n=F.x[3*e+2];G=Math.min(G,t),ie=Math.min(ie,n),q=Math.max(q,t),ae=Math.max(ae,n),oe+=F.volume[e],F.kind[e]===2&&(se+=F.volume[e]),ce+=(F.clot[e]+F.dried[e])*F.volume[e]}if(!(oe>0))return;ce=Math.min(1,ce/oe),se/oe*(1-ce);let le=.55+Math.min(.5,.2*Math.max(0,oe-.3));G-=le,ie-=le,q+=le,ae+=le;let ue=(q-G)*(ae-ie)/(rb*rb),de=S.get(W[0])??!1;ue>12e3?de=!0:ue<8500&&(de=!1),S.set(W[0],de);let fe=ue>7e3&&de?.044:rb;for(;((q-G)/fe+3)*((ae-ie)/fe+3)>36e3;)fe*=1.2;G=Math.floor(G/fe)*fe,ie=Math.floor(ie/fe)*fe;let J=Math.ceil((q-G)/fe)+1,pe=Math.ceil((ae-ie)/fe)+1;if(l.vertices+J*pe>9e4)return;let me=J*pe;u.fill(0,0,me),g.fill(0,0,me),_.fill(0,0,me*6),p.fill(0,0,me);let he=e=>(p[e]||(p[e]=1,d[e]=U.height(G+e%J*fe,ie+(e/J|0)*fe),f[e]=d[e]+U.depth,I[e]=U.furrow?.()??.0045),d[e]),ge=e=>(he(e),f[e]-d[e]),_e=!1,ve=!1;for(let e of W){let t=F.kind[e]===2,n=F.clot[e],r=F.pace[e]*7.31%1,i=F.pace[e]*91,a=F.x[3*e]+n*.1*Math.sin(i),o=F.x[3*e+2]+n*.1*Math.cos(i*1.7),s=F.kind[e]===0?F.runny?.[e]??.35:.35,c=t?0:Math.max(0,1-2.2*s),l=t?0:Math.max(0,s-.5)*2,d=(t?.3:.27)*(1+.35*re(a,o)*(1-n))*(1+n*(.3-.55*(r*3%1)))*(1-.2*c+.24*l),f=3*F.volume[e]*(1+n*(r-.45)*.6+c*(r-.45)*.5)/(Math.PI*d*d),p=F.col[3*e],m=F.col[3*e+1],h=F.col[3*e+2],v=1/(d*d),y=F.kind[e]===0?-(F.clarity?.[e]??0):F.clot[e]+F.dried[e],b=F.pigment[e];b>.005&&(_e=!0),b<.995&&(ve=!0);let x=.35+Math.max(0,Math.min(1,K[e]/.16)),S=(F.pace[e]-.8)*2,C=F.hollow?.[e]?F.x[3*e+1]+.05+50*Math.max(0,oe-.009):9,w=F.pace[e]*17.3,T=Math.cos(w),E=Math.sin(w),D=1+.7*(r*5%1),O=d*Math.sqrt(D);for(let e=Math.max(0,Math.ceil((o-O-ie)/fe));e<=Math.min(pe-1,(o+O-ie)/fe);e++){let t=ie+e*fe-o,n=O*O-t*t;if(n<=0)continue;let r=Math.sqrt(n);for(let n=Math.max(0,Math.ceil((a-r-G)/fe)),i=Math.min(J-1,(a+r-G)/fe);n<=i;n++){let r=G+n*fe-a,i=r*T+t*E,o=t*T-r*E,s=(i*i/D+o*o*D)*v;if(s>=1)continue;let c=e*J+n,l=(1-s)*(1-s),d=l*l*x,w=6*c;C<9&&he(c)>C||(u[c]+=f*l,g[c]+=d,_[w]+=p*d,_[w+1]+=m*d,_[w+2]+=h*d,_[w+3]+=b*d,_[w+4]+=y*d,_[w+5]+=S*d)}}}let ye=8e-4+.0045*(1-se/oe)+.03*ce,be=0,xe=!0;y.fill(0,0,me);let Se=e=>ge(e)>=.025,Y=e=>{let t=e%J;y[e]=1,b[be++]=e,t&&he(e-1),t<J-1&&he(e+1),e>=J&&he(e-J),e+J<me&&he(e+J)};for(let e=0;e<me;e++){if(!(u[e]>2e-4))continue;let t=e%J;(Se(e)||t&&Se(e-1)||t<J-1&&Se(e+1)||e>=J&&Se(e-J)||e+J<me&&Se(e+J))&&Y(e)}let Ce=(e,t)=>{let n=d[e]+u[e],r=d[t]+u[t];if(r>n){let i=e;e=t,t=i;let a=n;n=r,r=a}let i=n-r-ye;if(i<=0||f[t]-d[t]<.025)return;let a=Math.min(i*.24,u[e]*.25);if(a>2e-5){if(xe=!0,u[e]-=a,u[t]+=a,!g[t]){let n=g[e]||1;for(let r=0;r<6;r++)_[6*t+r]=_[6*e+r]/n*1e-4;g[t]=1e-4}y[t]||Y(t)}};for(let e=0;e<10&&xe;e++){let t=be,n=e&1;xe=!1;for(let e=0;e<t;e++){let r=b[n?t-1-e:e],i=r%J;i<J-1&&Ce(r,r+1),r+J<me&&Ce(r,r+J),i&&!y[r-1]&&Ce(r,r-1),r>=J&&!y[r-J]&&Ce(r,r-J)}}let we=(.28-.08*se/oe)*fe,Te=0;for(let e=0;e<me;e++)if(u[e]>.18){let t=e%J;t>1&&t<J-2&&e>=2*J&&e<me-2*J&&(A[Te++]=e)}if(Te){j.fill(0,0,me);let e=Te;for(let t=0;t<e;t++)j[A[t]]=1;let t=(t,n,r)=>{he(n);let i=d[t]+u[t]-d[n]-u[n]-we*r;if(!(i>.004))return!1;let a=Math.min(i*.45,(u[t]-.108)*.4);if(!(a>1e-4))return!1;if(u[t]-=a,u[n]+=a,!g[n]){let e=g[t]||1;for(let r=0;r<6;r++)_[6*n+r]=_[6*t+r]/e*1e-4;g[n]=1e-4}let o=n%J;return!j[n]&&u[n]>.18&&o>1&&o<J-2&&n>=2*J&&n<me-2*J&&e<A.length&&(j[n]=1,A[e++]=n),!0};for(let n=0,r=!0;n<28&&r;n++){r=!1;let i=e;for(let e=0;e<i;e++){let a=A[n&2?i-1-e:e];he(a),u[a]<=.18||(n&1?(t(a,a-J-1,Math.SQRT2)&&(r=!0),t(a,a-J+1,Math.SQRT2)&&(r=!0),t(a,a+J-1,Math.SQRT2)&&(r=!0),t(a,a+J+1,Math.SQRT2)&&(r=!0)):(t(a,a-1,1)&&(r=!0),t(a,a+1,1)&&(r=!0),t(a,a-J,1)&&(r=!0),t(a,a+J,1)&&(r=!0)))}}}let X=w.fill(0,0,me),Ee=T;for(let[e,t,n,r,i,a,o]of U.bodies??[]){let s=o+.3,c=r-e,l=a-n,u=c*c+l*l||1,d=Math.max(1,Math.ceil((Math.min(e,r)-s-G)/fe)),f=Math.min(J-2,Math.floor((Math.max(e,r)+s-G)/fe)),p=Math.max(1,Math.ceil((Math.min(n,a)-s-ie)/fe)),m=Math.min(pe-2,Math.floor((Math.max(n,a)+s-ie)/fe));for(let r=p;r<=m;r++)for(let a=d;a<=f;a++){let s=G+a*fe,d=ie+r*fe,f=Math.max(0,Math.min(1,((s-e)*c+(d-n)*l)/u)),p=Math.hypot(s-e-c*f,d-n-l*f)-o;if(p>=.3)continue;let m=r*J+a,h=p<=0?1:(1-p/.3)**2,g=t+(i-t)*f+o*(1.44-1);h>X[m]&&(X[m]=h,Ee[m]=g)}}U.bodies?.length&&E.fill(0,0,me);let et=e=>e<0||e>=me?!1:(E[e]||(E[e]=ge(e)<.025&&!U.open?.(G+e%J*fe,ie+(e/J|0)*fe)?1:2),E[e]===1),tt=e=>et(e)&&et(e-2)&&et(e+2)&&et(e-2*J)&&et(e+2*J)&&et(e-J-1)&&et(e-J+1)&&et(e+J-1)&&et(e+J+1),nt=0;if(U.bodies?.length)for(let e=J+1;e<me-J-1;e++)X[e]>=.5&&tt(e)&&(D[nt++]=e);for(let e=0;e<8&&nt;e++)for(let t=0;t<nt;t++){let n=D[e&1?nt-1-t:t],r=0,i=0,a=n;for(let e of[n-1,n+1,n-J,n+J])u[e]>nb&&tt(e)&&(r+=d[e]+u[e],i++,g[e]>g[a]&&(a=e));if(!i)continue;let o=r/i-d[n];if(!(o<=u[n])&&(u[n]=o,!g[n]&&a!==n)){for(let e=0;e<6;e++)_[6*n+e]=_[6*a+e]/g[a]*1e-4;g[n]=1e-4}}let rt=0;for(let e=0;e<me;e++)rt+=u[e];for(let e=0;e<3;e++){for(let e=0;e<me;e+=J){let t=e+J-1;m[e]=m[t]=0;for(let n=e+1;n<t;n++)m[n]=(u[n]*2+u[n-1]+u[n+1])*.25}for(let e=J;e<me-J;e++)u[e]=(m[e]*2+m[e-J]+m[e+J])*.25}let it=se/oe,at=1-.65*it,ot=Math.max(1,Math.round((.03+.05*at)/fe)),st=nb+.03*at;te(u,M,J,me,ot),te(M,M,J,me,ot);for(let e=0;e<me;e++){let t=M[e]-st;if(P[e]=0,(u[e]>nb*.5||t>-st*.5)&&ge(e)>=.025)t=u[e]-nb;else if(u[e]>nb*.6&&t>-st&&t<.09){he(e);let t=G+e%J*fe,n=ie+(e/J|0)*fe;P[e]=(I[e]-.0045)*2.2+.03*(rv(t*2.7,n*2.7)-.5)+.01*(rv(t*6.5,n*6.5)-.5)}M[e]=t}te(P,P,J,me,2);for(let e=0;e<me;e++)M[e]+=Math.max(-.007,P[e]);let ct=fe*Math.SQRT2,lt=(e,t)=>t>0==e>0?9:e/(e-t);for(let e=0;e<me;e++){let t=e%J,n=e/J|0,r=M[e];if(m[e]=9,!t||t===J-1||!n||n===pe-1)continue;let i=lt(r,M[e-1]),a=lt(r,M[e+1]),o=lt(r,M[e-J]),s=lt(r,M[e+J]),c=Math.min(i,a),l=Math.min(o,s);if(c===9&&l===9)continue;let u=c===9?0:i<a?-c:c,d=l===9?0:o<s?-l:l,f=u,p=d;if(c!==9&&l!==9){let e=u*u+d*d;f=e?u*d*d/e:0,p=e?d*u*u/e:0}L[e]=t+f,R[e]=n+p,m[e]=Math.hypot(f,p)*fe}let ut=(e,t,n,r)=>{for(let i=e;i!==t;i+=n){let e=i%J,t=i/J|0;for(let n of r){let r=i+n;if(m[r]>=m[i]+ct||m[r]===9)continue;let a=Math.hypot(e-L[r],t-R[r])*fe;a<m[i]&&(m[i]=a,L[i]=L[r],R[i]=R[r])}}};ut(J+1,me-J-1,1,[-1,-J,-J-1,-J+1]),ut(me-J-2,J,-1,[1,J,J+1,J-1]);let dt=(e,t)=>{if(!(M[e]>0)||g[e])return;let n=e;for(let r of t)g[e+r]>g[n]&&(n=e+r);if(n!==e){for(let t=0;t<6;t++)_[6*e+t]=_[6*n+t]/g[n]*1e-4;g[e]=1e-4}},ft=[-1,-J,-J-1,-J+1,1,J],pt=[1,J,J+1,J-1,-1,-J];for(let e=J+1;e<me-J-1;e++)dt(e,ft);for(let e=me-J-2;e>J;e--)dt(e,pt);for(let e=0;e<me;e++)h[e]=M[e]>0?0:Math.max(-.09,-.6*m[e]);for(let e=0;e<me;e++)P[e]=+(M[e]>0),N[e]=M[e]>0?u[e]:0;let mt=Math.max(2,Math.round(.2/fe));te(N,N,J,me,mt),te(P,P,J,me,mt);let ht=.56-.38*it,gt=.15*at,_t=e=>Math.max(3*fe,Math.min(.3,e*(1+1.4*it))),vt=(e,t)=>{let n=G+e%J*fe,r=ie+(e/J|0)*fe,i=Math.min(1,m[e]/(_t(t)*(.85+.75*rv(n*2.2+7,r*2.2)))),a=i*(2-i);return a+.3*(Math.sqrt(a)-a)},yt=0;for(let e=0;e<me;e++){let t=e%J;if(!(M[e]>0)||!t||t===J-1||e<J||e>=me-J)continue;let n=he(e),r=f[e]-n<.025,i=u[e];r&&(i=Math.max(i,gt,P[e]>0?1.15*N[e]/P[e]:0));let a=n+i-f[e];a>0&&(i-=a-ht*Math.tanh(a/ht)),h[e]=i,yt+=r?i*vt(e,i):i}let bt=yt?Math.max(.85,Math.min(1.2,rt/yt)):1,xt=Math.max(.05,Math.min(1,(oe/.032)**1.1));for(let e=0;e<2;e++){u.set(h.subarray(0,me));for(let e=1;e<pe-1;e++)for(let t=1;t<J-1;t++){let n=e*J+t,r=u[n];if(r<=0)continue;let i=4*(he(n)+r),a=4;u[n-1]>0&&(i+=he(n-1)+u[n-1],a++),u[n+1]>0&&(i+=he(n+1)+u[n+1],a++),u[n-J]>0&&(i+=he(n-J)+u[n-J],a++),u[n+J]>0&&(i+=he(n+J)+u[n+J],a++);let o=f[n]-d[n]>=.025?1:Math.max(0,Math.min(1,m[n]/(4*fe)-.25));h[n]=r+(Math.max(2e-4,Math.min(r*1.4+.01,i/a-d[n]))-r)*o}}if(be){let e=bt*xt;for(let t=0;t<me;t++)O[t]=h[t]>0?he(t)+h[t]*e:0;let t=0;for(let e=1;e<pe-1;e++)for(let n=1;n<J-1;n++){let r=e*J+n;y[r]&&h[r]>0&&h[r-1]>0&&h[r+1]>0&&h[r-J]>0&&h[r+J]>0&&(k[t++]=r)}for(let e=0,n=!0;e<20&&n;e++){n=!1;for(let r=0;r<t;r++){let i=k[e&1?t-1-r:r],a=(O[i-1]+O[i+1]+O[i-J]+O[i+J])*.25-O[i];a>.0015&&(O[i]+=a*1.5,n=!0)}}for(let n=0;n<t;n++){let t=k[n];h[t]=(O[t]-he(t))/e}}if(U.bodies?.length)for(let e=J+1;e<me-J-1;e++){if(!X[e]||!(h[e]>.015)||!tt(e))continue;let t=he(e)+h[e],n=g[e]?_[6*e+3]/g[e]:0,r=Math.min(.17*Math.max(0,1-2*n)*X[e]*Math.min(1,h[e]/.08),Math.max(0,Ee[e]-t));h[e]+=r}let St=fe===rb?x[0]:fe===.044?x[1]:null;if(St&&U.dt!==void 0){let e=1-Math.exp(-U.dt*(20+25*se/oe)),t=Math.round(G/fe)+224,n=Math.round(ie/fe)+224;for(let r=1;r<pe-1;r++){let i=(n+r)*448+t,a=n+r>=0&&n+r<448;for(let n=1;n<J-1;n++){let o=r*J+n,s=i+n;if(!(!(h[o]>0)||!a||t+n<0||t+n>=448)){if(St.stamp[s]===C-1){let t=h[o]-St.rise[s];t<.3&&t>-.3&&(h[o]=St.rise[s]+t*e)}St.rise[s]=h[o],St.stamp[s]=C}}}}let Ct=l.vertices,wt=Ct,Tt=!1;for(let t=0;t<me;t++){v[t]=-1,U.lid&&(c[t]=9);let i=t%J,s=t/J|0;if(!i||!s||i===J-1||s===pe-1)continue;let l=9,u=!1;if(h[t]<=0){let e=0,n=0;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=t+r*J+i;h[a]>0&&(n+=he(a)+h[a]*bt*xt,e++)}if(e)l=n/e;else if(h[t]<=-.075||ge(t)>=.025)continue;u=e>0&&!(M[t]>0)&&ge(t)<.025}let d=G+i*fe,p=ie+s*fe;if(Math.abs(d)>7||Math.abs(p)>7)continue;if(u){let e=e=>M[t-e]>0&&M[t+e]>0;(e(1)||e(J)||e(J+1)||e(J-1))&&!(e(1)&&e(J))&&(u=!1)}if(u){let e=0,n=0,r=0;for(let i=0;i<2&&!r;i++)for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){if((i?o&&a:!(o&&a)&&(o||a))===!1||!(M[t+a*J+o]>0))continue;let s=Math.max(0,Math.min(.96,M[t]/(M[t]-M[t+a*J+o])));e+=o*s,n+=a*s,r++}r?(d+=e/r*fe,p+=n/r*fe):u=!1}v[t]=wt;let y=he(t),b=f[t]-y>.08?U.void?.(d,p)??0:0,x=h[t]>0?h[t]*bt*xt:0;if(x>.03&&g[t]){let e=6*t,n=g[t],r=-_[e+4]/n,i=_[e+3]/n,a=_[e+5]/n,o=Math.max(0,1-2.4*Math.max(0,r))*Math.max(0,1-2*i)*Math.min(1,(x-.03)/.12);o>0&&(x*=1+o*(.62*(rv(d*4.4+a*2.7,p*4.4)-.5)+.34*(rv(d*10.5,p*10.5+a*4.1)-.5)))}let S=f[t]-y>=.025;x>0&&!S&&(x*=vt(t,x));let C=x>0?0:Math.min(y+Math.min(0,h[t]),l-.005),w=x>0?y+Math.min(.011,.6*m[t])+x:u?y-.004:l===9?C:S?l-.004:y>l?l-.005:y+.004;if(x>0&&U.cones){let e=0;for(let t of U.cones){let n=Math.hypot(d-t.x,p-t.z);n>=eb.wide||(n<t.near&&(t.near=n,t.base=w),e=Math.max(e,t.lift*(1-(n/eb.wide)**2)**3))}w+=e*Math.min(1,m[t]/.12)}if(U.lid){let e=U.lid(d,p)-.012,n=U.ring,r=n?Math.max(0,Math.min(1,(x-.13)/.2)):0;if((r*=r*(3-2*r))&&(r*=Math.max(0,Math.min(1,(y+x+.22-n.y)/.14))),w>e&&(w+=(e-w)*(1-r),r<.5&&(c[t]=w,Tt=!0)),r){let e=Math.abs(Math.hypot(d-n.x,p-n.z)-n.R);if(e<.34){let t=n.y+Math.sqrt(.34*.34-e*e)-.06+.2*Math.max(0,x-.33);t>w&&(w+=(t-w)*r)}}}if(e[3*wt]=d,e[3*wt+1]=w,e[3*wt+2]=p,o[wt]=u?y:w,x>.02){let e=ne(p)*128+ne(d);w>H[e]&&(H[e]=w)}let T=t;if(!g[T])for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++)g[t+e*J+n]>g[T]&&(T=t+e*J+n);let E=g[T]||1;for(let e=0;e<3;e++)n[3*wt+e]=_[6*T+e]/E;a[4*wt]=Math.max(0,Math.min(.12,u?.048:.06-(x>0?m[t]+(S?0:.008):-m[t]))),a[4*wt+1]=g[T]?_[6*T+5]/E:.5;{let e=0,n=0;m[t]<9&&(e=L[t]-i,n=R[t]-s,M[t]>0||(e=-e,n=-n));let r=Math.hypot(e,n);e=r>1e-4?e/r:0,n=r>1e-4?n/r:0,a[4*wt+2]=e,a[4*wt+3]=n,B[t]=e,ee[t]=n,V[t]=+!S,z[t]=0;let o=u?l-y:S||!(h[t]>0)?0:h[t]*bt*xt;if(o>0&&!S){let e=_t(o),n=u?.08:Math.max(.08,m[t]/e);n<1&&(z[t]=Math.min(2.4,o*(1-n)/(e*Math.sqrt(n*(2-n)))))}}b&&(b*=1-Math.max(0,Math.min(1,(x-.03)/.08))),r[4*wt]=x*3.5*(1-b)-.05*b;let D=Math.max(0,Math.min(1,(f[t]-y-.05)/.2))*Math.max(0,Math.min(1,(f[t]+.05-w)/.1));r[4*wt+1]=U.occlusion?-Math.max(U.occlusion(f[t]-w),.75*D):0,r[4*wt+2]=g[T]?_[6*T+3]/E:se/oe,r[4*wt+3]=_[6*T+4]/E,wt++}if(l.vertices=wt,Tt){let t=fe*1.1,n=t*Math.SQRT2;for(let e=J+1;e<me-J-1;e++)c[e]=Math.min(c[e],c[e-1]+t,c[e-J]+t,c[e-J-1]+n,c[e-J+1]+n);for(let e=me-J-2;e>J;e--)c[e]=Math.min(c[e],c[e+1]+t,c[e+J]+t,c[e+J+1]+n,c[e+J-1]+n);for(let t=J+1;t<me-J-1;t++){let n=v[t];if(n<0||!(h[t]>0))continue;let r=e[3*n+1],i=Math.max(c[t],Math.min(r,d[t]+.012));i<r&&(e[3*n+1]=o[n]=i)}}for(let t=0;t<2;t++){for(let t=J+1;t<me-J-1;t++){let n=v[t];if(n<0||!(h[t]>0))continue;let r=o[n],i=0,a=0;v[t-1]>=0&&(i+=o[v[t-1]],a++),v[t+1]>=0&&(i+=o[v[t+1]],a++),v[t-J]>=0&&(i+=o[v[t-J]],a++),v[t+J]>=0&&(i+=o[v[t+J]],a++);let c=(r*4+i)/(4+a);c<r?c=Math.max(c,Math.min(r,d[t]+.008)):U.lid&&c>U.lid(e[3*n],e[3*n+2])-.012&&(c=r),s[n-Ct]=c}for(let t=J+1;t<me-J-1;t++){let n=v[t];n>=0&&h[t]>0&&(o[n]=e[3*n+1]=s[n-Ct])}}let Et=(e,t)=>h[e]>0?he(e)+h[e]*bt*xt:t;for(let n=0;n<me;n++){let r=v[n];if(r<0)continue;if(z[n]>0){let e=Et(n,he(n)),i=(Et(n+1,e)-Et(n-1,e))/(2*fe)-z[n]*B[n],a=(Et(n+J,e)-Et(n-J,e))/(2*fe)-z[n]*ee[n],o=Math.hypot(i,1,a);t[3*r]=-i/o,t[3*r+1]=1/o,t[3*r+2]=-a/o;continue}let i=e[3*r],a=o[r],s=e[3*r+2],c=v[n+1],l=v[n-1],u=v[n+J],d=v[n-J],f=(c>=0?e[3*c]:i+fe)-(l>=0?e[3*l]:i-fe),p=(c>=0?o[c]:a)-(l>=0?o[l]:a),m=(c>=0?e[3*c+2]:s)-(l>=0?e[3*l+2]:s),h=(u>=0?e[3*u]:i)-(d>=0?e[3*d]:i),g=(u>=0?o[u]:a)-(d>=0?o[d]:a),_=(u>=0?e[3*u+2]:s+fe)-(d>=0?e[3*d+2]:s-fe),y=g*m-_*p,b=_*f-h*m,x=h*p-g*f;b<0&&(y=-y,b=-b,x=-x);let S=Math.hypot(y,b,x)||1;t[3*r]=y/S,t[3*r+1]=b/S,t[3*r+2]=x/S}for(let e=J+1;e<me-J-1;e++){let n=v[e];if(n<0)continue;let r=2*t[3*n],i=2*t[3*n+1],a=2*t[3*n+2],o;(o=v[e-1])>=0&&(r+=t[3*o],i+=t[3*o+1],a+=t[3*o+2]),(o=v[e+1])>=0&&(r+=t[3*o],i+=t[3*o+1],a+=t[3*o+2]),(o=v[e-J])>=0&&(r+=t[3*o],i+=t[3*o+1],a+=t[3*o+2]),(o=v[e+J])>=0&&(r+=t[3*o],i+=t[3*o+1],a+=t[3*o+2]);let c=1/Math.hypot(r,i,a),l=3*(n-Ct);s[l]=r*c,s[l+1]=i*c,s[l+2]=a*c}for(let e=J+1;e<me-J-1;e++){let n=v[e];if(n<0)continue;let r=3*(n-Ct);t[3*n]=s[r],t[3*n+1]=s[r+1],t[3*n+2]=s[r+2]}let en=(e,t)=>v[e]>=0?a[4*v[e]]:t;for(let e=J+1;e<me-J-1;e++){let t=v[e];if(t<0)continue;let n=a[4*t];s[t-Ct]=!V[e]&&n>0&&n<.12?(4*n+2*(en(e-1,n)+en(e+1,n)+en(e-J,n)+en(e+J,n))+en(e-J-1,n)+en(e-J+1,n)+en(e+J-1,n)+en(e+J+1,n))/16:n}for(let e=J+1;e<me-J-1;e++)v[e]>=0&&(a[4*v[e]]=s[v[e]-Ct]);if(_e&&ve)for(let e of[1,2,3,2]){let t=e*J;for(let n=J+1;n<me-J-1;n++){let r=v[n];if(r<0)continue;let i=n%J,o=2*a[4*r+1],c=2,l;i>=e&&(l=v[n-e])>=0&&(o+=a[4*l+1],c++),i+e<J&&(l=v[n+e])>=0&&(o+=a[4*l+1],c++),n>=t&&(l=v[n-t])>=0&&(o+=a[4*l+1],c++),n+t<me&&(l=v[n+t])>=0&&(o+=a[4*l+1],c++),s[r-Ct]=o/c}for(let e=J+1;e<me-J-1;e++)v[e]>=0&&(a[4*v[e]+1]=s[v[e]-Ct])}for(let e=0;e<2;e++){for(let e=J+1;e<me-J-1;e++){let t=v[e];if(t<0||a[4*t]>0||!(r[4*t]>0))continue;let n=2*r[4*t],i=2*r[4*t+1],o=2;for(let t=0;t<4;t++){let a=v[t<2?e+(t?1:-1):e+(t>2?J:-J)];a>=0&&r[4*a]>0&&(n+=r[4*a],i+=r[4*a+1],o++)}s[2*(t-Ct)]=n/o,s[2*(t-Ct)+1]=i/o}for(let e=J+1;e<me-J-1;e++){let t=v[e];t<0||a[4*t]>0||!(r[4*t]>0)||(r[4*t]=s[2*(t-Ct)],r[4*t+1]=s[2*(t-Ct)+1])}}for(let e=0;e<pe-1;e++)for(let t=0;t<J-1;t++){let n=e*J+t,r=v[n],a=v[n+1],o=v[n+J],s=v[n+J+1];if(!(r<0||a<0||o<0||s<0||l.indices+6>i.length)&&!(Math.max(h[n],h[n+1],h[n+J],h[n+J+1])<=0))for(let e of[r,o,a,a,o,s])i[l.indices++]=e}}let W=new Map,re=new Int32Array(1620),G=new Uint8Array(1620),K=new Float32Array(1620),ie=e=>{for(;re[e]!==e;)e=re[e]=re[re[e]];return e},q=(e,t)=>e+512<<11|t+512;return l.build=(e,t,n,r=()=>0)=>{l.vertices=l.indices=0,C++,H.fill(-9);for(let e of t.cones??[])e.base=null,e.near=.25;W.clear();let i=e.x;for(let r=0;r<e.count;r++){if(re[r]=r,n[r]=0,G[r]=0,K[r]=0,e.held[r]||e.attached[r]||e.kind[r]===1||e.volume[r]<1e-6){G[r]=1;continue}if(t.steep?.(i[3*r],i[3*r+2])&&i[3*r+1]<(t.skin?.(i[3*r],i[3*r+2])??1e9)-.02){G[r]=1,t.pooled&&(n[r]=1);continue}if(t.sunk?.(i[3*r],i[3*r+1],i[3*r+2])){G[r]=n[r]=1;continue}if(K[r]=i[3*r+1]-(t.skin??t.height)(i[3*r],i[3*r+2]),K[r]>.45&&e.aloft?.(r)){G[r]=1;continue}let a=Math.floor(i[3*r]/.6),o=Math.floor(i[3*r+2]/.6);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n of W.get(q(a+e,o+t))??[])Math.abs(K[r]-K[n])<.42&&(i[3*r]-i[3*n])**2+(i[3*r+2]-i[3*n+2])**2<.36&&(re[ie(n)]=ie(r));let s=q(a,o),c=W.get(s);c?c.push(r):W.set(s,[r])}let a=new Map;for(let t=0;t<e.count;t++)if(!G[t]){let e=ie(t);a.set(e,Math.min(a.get(e)??9,K[t]))}for(let t=0;t<e.count;t++){if(G[t]||a.get(ie(t))>.2)continue;let e=Math.floor(i[3*t]/.6),n=Math.floor(i[3*t+2]/.6);for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++)for(let s of W.get(q(e+r,n+o))??[]){let e=ie(s),n=ie(t);e===n||a.get(e)>.2||(i[3*t]-i[3*s])**2+(i[3*t+2]-i[3*s+2])**2>.25||(re[e]=n,a.set(n,Math.min(a.get(n),a.get(e))))}}let o=new Map;for(let t=0;t<e.count;t++){if(G[t])continue;let n=ie(t),r=o.get(n);r||o.set(n,r={members:[],height:0,low:9,bulk:0}),r.members.push(t);let i=K[t];r.height=Math.max(r.height,i),r.low=Math.min(r.low,i),e.bulk?.[t]&&r.bulk++}for(let i of o.values()){let a=i.bulk*2>i.members.length,o=i.height>1.5||i.low>(a?.16:.25);if(e.bulk)for(let t of i.members)e.bulk[t]=+!!o;if(!o){for(let e of i.members)n[e]=1;U(e,t,i.members,r)}}return l},l}(),ge=new io;for(let[e,t]of[[`position`,3],[`normal`,3],[`color`,3],[`media`,4],[`rim`,4]])ge.setAttribute(e,new ga(he[e],t).setUsage(ot));ge.setIndex(new ga(he.index,1).setUsage(ot));let _e=new ns(ge,N);_e.frustumCulled=!1,_e.castShadow=!0,_e.receiveShadow=!0,n.add(_e);let ve=function(){let e=new Float32Array(ub*3),t=new Float32Array(ub*3),n=new Float32Array(ub*3),r=new Float32Array(ub*4),i=new Float32Array(ub*4),a=new Uint32Array(ub*6),o=new Float32Array(ub),s=new Float32Array(ub),c=new Float32Array(ub*5),l={position:e,normal:t,color:n,media:r,rim:i,index:a,vertices:ub,indices:0},u=2*Math.PI,d=_v.r-.004;return l.build=(f,p)=>{if(l.indices=0,p.type!==`loop`)return l;o.fill(0),s.fill(0),c.fill(0);let m=!1;for(let e=0;e<f.count;e++){if(f.volume[e]<1e-6||!fb(f,p,e))continue;let t=f.x[3*e]-p.x,n=f.x[3*e+1]-p.y,r=f.x[3*e+2]-p.z,i=Math.hypot(t,r)-_v.R;m=!0;let a=(Math.atan2(r,t)/u+1)%1*192,l=(Math.atan2(n,i)/u+1)%1*24,d=.2/(u*_v.R/192),h=.17/(u*_v.r/24),g=f.volume[e]/(u*.2*.17),_=f.kind[e]===0?-(f.clarity?.[e]??0):f.clot[e]+f.dried[e];for(let t=Math.ceil(l-2.6*h);t<=l+2.6*h;t++)for(let n=Math.ceil(a-2.6*d);n<=a+2.6*d;n++){let r=(t+48)%24*192+(n+192)%192,i=Math.exp(-.5*(((n-a)/d)**2+((t-l)/h)**2)),u=5*r;o[r]+=g*i,s[r]+=i,c[u]+=f.col[3*e]*i,c[u+1]+=f.col[3*e+1]*i,c[u+2]+=f.col[3*e+2]*i,c[u+3]+=f.pigment[e]*i,c[u+4]+=_*i}}if(!m)return l;for(let t=0;t<24;t++){let a=t/24*u,l=Math.cos(a),f=Math.sin(a);for(let a=0;a<192;a++){let m=t*192+a,h=a/192*u,g=Math.cos(h),_=Math.sin(h),v=o[m],y=v>db?.17*Math.tanh(Math.sqrt(v*.09)/.17):Math.sqrt(db*.09)*v/db,b=f<0?y*.45*f*f:0,x=v>db*.4?d+y:d-.01;e[3*m]=p.x+g*(_v.R+l*x),e[3*m+1]=p.y+f*x-b,e[3*m+2]=p.z+_*(_v.R+l*x);let S=s[m]||1,C=5*m;n[3*m]=c[C]/S,n[3*m+1]=c[C+1]/S,n[3*m+2]=c[C+2]/S,r[4*m]=y*3.5,r[4*m+1]=0,r[4*m+2]=c[C+3]/S,r[4*m+3]=c[C+4]/S,i[4*m]=Math.max(0,Math.min(.12,.052+(db-v)*1.4)),i[4*m+1]=.5,i[4*m+2]=0,i[4*m+3]=0}}let h=e;for(let e=0;e<24;e++)for(let n=0;n<192;n++){let r=e*192+n,i=e*192+(n+1)%192,s=e*192+(n+192-1)%192,c=(e+1)%24*192+n,u=(e+24-1)%24*192+n,d=h[3*i]-h[3*s],f=h[3*i+1]-h[3*s+1],p=h[3*i+2]-h[3*s+2],m=h[3*c]-h[3*u],g=h[3*c+1]-h[3*u+1],_=h[3*c+2]-h[3*u+2],v=g*p-_*f,y=_*d-m*p,b=m*f-g*d,x=1/(Math.hypot(v,y,b)||1);t[3*r]=v*x,t[3*r+1]=y*x,t[3*r+2]=b*x;let S=(e+1)%24*192,C=S+n,w=S+(n+1)%192;if(!(Math.max(o[r],o[i],o[C],o[w])<=db*.5))for(let e of[r,C,i,i,C,w])a[l.indices++]=e}return l},l}(),ye=new io;for(let[e,t]of[[`position`,3],[`normal`,3],[`color`,3],[`media`,4],[`rim`,4]])ye.setAttribute(e,new ga(ve[e],t).setUsage(ot));ye.setIndex(new ga(ve.index,1).setUsage(ot)),ye.setDrawRange(0,0);let be=new ns(ye,N);be.frustumCulled=!1,be.castShadow=!0,be.receiveShadow=!0,n.add(be);let xe=e=>(e.envMap=n.environment,e.envMapIntensity=1.35,e),Se=xe(new du({color:0xc9ccd2,metalness:1,roughness:.24})),Y=new fu({color:4157343,roughness:.42,sheen:.6,sheenRoughness:.5,sheenColor:0x9fc4e8,clearcoat:.18,clearcoatRoughness:.45}),Ce=function(){let e=new is(new Uint8Array(9216),48,48);e.magFilter=e.minFilter=c,e.needsUpdate=!0;let t=new du({color:0xe8e3d8,roughness:.92}),n={value:new Q(.74,.58,.15)};return t.userData.pus=n,t.onBeforeCompile=t=>{t.uniforms.uSoak={value:e},t.uniforms.uPus=n,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vPad, vPadN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vPad=position; vPadN=normal;
        transformed += normal * (0.014*sin(position.x*11.3 + position.z*18.4)*sin(position.z*12.7+position.x*7.1)) * max(0.0, normal.y);
        transformed.xz *= 1.0 - 0.014 * (1.0 - cos(position.y*28.0));`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vPad, vPadN; uniform sampler2D uSoak; uniform vec3 uPus;
      float lint(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        vec4 h = fract(sin(vec4(dot(i, vec2(127.1,311.7)), dot(i+vec2(1,0), vec2(127.1,311.7)),
          dot(i+vec2(0,1), vec2(127.1,311.7)), dot(i+vec2(1,1), vec2(127.1,311.7)))) * 43758.5453);
        return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y);
      }`).replace(`#include <map_fragment>`,`
        vec2 uv = abs(vPadN.y)>0.52 ? vPad.xz : vec2(abs(vPadN.x)>0.5 ? vPad.z : vPad.x, vPad.y);
        // Марля: нити гуляют, у каждой своя толщина, в клетках просвечивает
        // нижний слой, по верху пушок.
        vec2 p = uv * 8.0 + 0.75 * vec2(lint(uv * 1.7), lint(uv * 1.7 + 7.1)) + 0.16 * vec2(lint(uv * 6.0 + 3.0), lint(uv * 6.0 + 9.0));
        vec2 nearest = floor(p + 0.5), off = abs(p - nearest);
        vec2 gauge = 0.2 + 0.14 * fract(sin(nearest * vec2(91.7, 47.3)) * 437.5);
        vec2 thread = 1.0 - smoothstep(gauge - 0.12, gauge + 0.14, off);
        // Нити по очереди перекинуты друг через друга: высота идёт волной.
        float raised = max(thread.x * (0.82 + 0.18 * cos(3.14159 * (p.y - nearest.x))),
          thread.y * (0.82 - 0.18 * cos(3.14159 * (p.x - nearest.y))));
        vec2 low = uv * 8.0 + 0.5 + 0.6 * vec2(lint(uv * 2.3 + 11.0), lint(uv * 2.3 + 19.0));
        vec2 lowOff = abs(low - floor(low + 0.5));
        float deep = 1.0 - smoothstep(0.14, 0.34, min(lowOff.x, lowOff.y));
        float sharp = clamp(1.7 - 9.0 * length(fwidth(p)), 0.0, 1.0);
        float fuzz = (lint(uv * 23.0) - 0.5) * sharp;
        float weft = mix(0.72, max(raised, 0.42 * deep), sharp);
        float h = weft * 2.0 - 1.0 + 0.5 * fuzz;
        float fibre = 0.012 * weft + 0.005 * fuzz;
        float border = abs(vPadN.y)>0.52 ? 1.0 : 0.87 + 0.13*cos(vPad.y*28.0);
        // Жидкость тянется по нитям, поэтому край пятна идёт зубцами по переплетению.
        vec2 along = vPad.xz + 0.028*vec2(sin(6.2832*p.y) + 0.6*sin(vPad.z*21.0), sin(6.2832*p.x) + 0.6*sin(vPad.x*23.0));
        vec4 stain = texture2D(uSoak, along / ${4 .toFixed(1)} + 0.5);
        float wet = stain.a * (abs(vPadN.y)>0.52 ? 1.0 : 0.85);
        vec3 pus = mix(uPus, uPus * vec3(0.61,0.47,0.17), smoothstep(0.45,1.0,wet));
        vec3 blood = mix(vec3(0.5,0.045,0.025), vec3(0.17,0.004,0.003), smoothstep(0.35,1.0,wet));
        vec3 colour = mix(pus, blood, smoothstep(0.02,0.55,stain.r));
        colour = mix(colour, vec3(0.2,0.11,0.035), stain.g);
        diffuseColor.rgb = mix(diffuseColor.rgb, colour, smoothstep(0.0,0.75,wet)) * (0.89 + 0.1*h) * border;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
          vec3 qx = cross(py, normal), qy = cross(normal, px);
          float area = dot(px, qx);
          normal = normalize(max(abs(area), 1e-10) * normal - sign(area) * sharp * (qx * dFdx(fibre) + qy * dFdy(fibre)));
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.45, wet);`)},t.userData.soak=e,t}(),we=xe(Se.clone()),Te=xe(function(e){let t=e.clone();return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vGrip;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGrip=uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vGrip;`).replace(`#include <map_fragment>`,`
        float band = smoothstep(0.23,0.30,vGrip.y) * (1.0-smoothstep(0.79,0.86,vGrip.y));
        float groove = smoothstep(0.05,0.87,cos(vGrip.y*139.0)) * band;
        diffuseColor.rgb *= (1.0 - 0.38*groove);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor += 0.17*groove;`)},t}(Se)),X=new du({color:0xe4e8ee,metalness:.45,roughness:.34,side:2});xe(X);let Ee={},et=[],tt=(e,t,n)=>{let r=function(e,t){let n=e.clone(),r={uSmear:{value:Array.from({length:24},()=>new Sn(0,0,0,1))},uSmearTint:{value:Array.from({length:24},()=>new Q)},uSmears:{value:0}};return n.userData.smear=r,n.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`),t?.patch(e)},n.customProgramCacheKey=()=>`smear`+(t?.key||``),n}(e,n);return et.push({material:r,cap:t,spots:[],mesh:null}),et.at(-1)},nt=(e,t,n,r,i=n)=>{let a=new Q().subVectors(t,e),o=new ns(new Ts(i,n,a.length(),20),r);return o.position.copy(e).addScaledVector(a,.5),o.quaternion.setFromUnitVectors(new Q(0,1,0),a.normalize()),o},rt=(e,t,n)=>new Q(e,t,n);{let e=new ti,t=tt(we,.24),r=t.mesh=new ns(new eu(_v.R,_v.r,20,96),t.material);r.rotation.x=Math.PI/2,e.add(r,nt(rt(-_v.R,0,0),rt(-3.2,.9,0),.15,Se,.2),nt(rt(-3.2,.9,0),rt(-6,2.8,.2),.3,Te,.55),nt(rt(-6,2.8,.2),rt(-13,7.6,.6),.75,Se)),Ee.loop=e;let i=new ti;for(let e of[-1,1]){let t=new ti,n=rt(e*5.2,5,-3.6).normalize(),r=[];for(let e=0;e<=18;e++){let t=e/18*Math.PI/2;r.push(new Z(vv*Math.sin(t),-vv*Math.cos(t)))}for(let e=1;e<=90;e++){let t=e/90*11,n=.09*Math.sin(Math.PI*Math.min(1,t/4.4)),i=.1*Math.exp(-(((t-5.3)/.8)**2)),a=.022*Math.exp(-(((t-4.6)/.11)**2))+.018*Math.exp(-(((t-5)/.1)**2))+.014*Math.exp(-(((t-5.7)/.1)**2));r.push(new Z(vv*(1-n+i-a),t))}let a=new wl(r,72);a.setAttribute(`along`,new ya(Array.from({length:a.attributes.position.count},(e,t)=>a.attributes.position.getY(t)),1)),a.applyQuaternion(new rn().setFromUnitVectors(rt(0,1,0),n)),a.scale(1,1,1.25);let o=tt(Y,.46,sb);o.mesh=new ns(a,o.material),t.add(o.mesh),t.userData.side=e,i.add(t)}Ee.fingers=i;let a=new ti;a.add(nt(rt(0,0,0),rt(-.35,.8,0),.01,Se,.11),nt(rt(-.35,.8,0),rt(-3,6.8,0),.11,Se),nt(rt(-3,6.8,0),rt(-4.6,10.4,0),.5,Se)),Ee.needle=a;let o=new ti,s=(e,t,n,r)=>new pc(new Z(...e),new Z(...t),new Z(...n),new Z(...r)).getPoints(14),c=s([0,0],[.09,.2],[.21,.5],[.25,.76]),l=s([0,0],[.01,.22],[.08,.5],[.12,.76]),u=.022,d=e=>u*Math.min(1,e/3),f=e=>{let t=new io;return t.setAttribute(`position`,new ya(e.flat(2),3)),t.computeVertexNormals(),t},p=[],m=[];for(let e of[1,-1]){let t=(t,n,r,i)=>t.push(e>0?[n,r,i]:[n,i,r]);for(let n=0;n<c.length-1;n++){let r=[c[n].x,c[n].y,0],i=[c[n+1].x,c[n+1].y,0],a=[l[n].x,l[n].y,e*d(n)],o=[l[n+1].x,l[n+1].y,e*d(n+1)];t(p,a,r,i),t(p,a,i,o)}let n=[...l,new Z(.12,.98),new Z(-.14,.98),new Z(-.13,.74),new Z(-.085,.44)],r=t=>[n[t].x,n[t].y,e*(t<l.length?d(t):u)];for(let[e,i,a]of bl.triangulateShape(n,[]))(n[i].x-n[e].x)*(n[a].y-n[e].y)-(n[i].y-n[e].y)*(n[a].x-n[e].x)<0&&([i,a]=[a,i]),t(m,r(e),r(i),r(a))}let h=[[.25,.76],[.12,.98],[-.14,.98],[-.13,.74],[-.085,.44],[0,0]];for(let e=0;e<h.length-1;e++){let[t,n]=h[e],[r,i]=h[e+1],a=e?u:0,o=e<h.length-2?u:0;m.push([[t,n,-a],[r,i,o],[t,n,a]],[[t,n,-a],[r,i,-o],[r,i,o]])}let g=xe(new du({color:0xf4f7fb,metalness:.85,roughness:.14,emissive:2304046,side:2})),_=new ti,v=tt(X,.17),y=tt(g,.13);v.mesh=new ns(f(m),v.material),y.mesh=new ns(f(p),y.material),_.add(v.mesh,y.mesh);let b=(e,t)=>{let n=new ti;return n.scale.z=t,n.add(e),n};o.add(_,b(nt(rt(-.04,.78,0),rt(-.62,2.3,0),.085,Se,.11),.5),b(nt(rt(.02,.74,0),rt(-.16,1.2,0),.13,Se,.11),.42),b(nt(rt(-.62,2.3,0),rt(-1.75,6.2,0),.17,Te,.24),.6),b(nt(rt(-1.75,6.2,0),rt(-2.9,10.2,0),.24,Se,.13),.6));let x=new ti;for(let e of[...o.children])x.add(e);x.rotation.x=.12,x.rotation.z=.33,x.position.z=-.048,o.add(x),Ee.scalpel=o;let S=new ti,C=new ns(new S3(4,.9,4,7,.16),Ce);C.position.y=.45,S.add(C),Ee.gauze=S;for(let e of Object.values(Ee))e.traverse(e=>{e.castShadow=!0,e.receiveShadow=!0}),n.add(e)}let it=0,at=``;function st(e,t=!1){if(f===e.revision||!t&&d&&++it<3)return;it=0,f=e.revision;let n=e.paint();d?.image.data!==n&&(d?.dispose(),d=new is(n,768,768),d.magFilter=d.minFilter=c,h.uWound.value=d),d.needsUpdate=!0}let ct=!1,lt=(e,t,n)=>e+(t-e)*n,ut=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},dt=-1,ft=null,pt=0,mt=-1,ht=null,gt=(e,t)=>e&&t?[Math.min(e[0],t[0]),Math.min(e[1],t[1]),Math.max(e[2],t[2]),Math.max(e[3],t[3])]:e||t,_t=[0,0,0];function vt({amount:e,blood:t,set:n,dirt:r},i,a,o){for(let s=Math.max(1,i[1]-1);s<=Math.min(382,i[3]+1);s++)for(let c=Math.max(1,i[0]-1);c<=Math.min(382,i[2]+1);c++){let i=s*384+c,l=4*i,u=0,d=0,f=0,p=0;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let s=i+a*384+o,c=(2-Math.abs(o))*(2-Math.abs(a))*e[s];u+=c,d+=c*t[s],f+=c*n[s],p+=c*r[s]}if(u<=16e-5){a[l+3]=0,o&&(o[i]=0);continue}d/=u,f/=u,p/=u,u/=16;let m=ut(.02,.6,d),h=ut(.003,.016,u),g=ut(.25,.7,f),_=ut(.65,1,f),v=lt(lt(lt(.5,.17,h),lt(.2,.08,h),g),lt(.085,.038,h),_),y=lt(lt(lt(.04,.003,h),.002,g),.004,_),b=lt(lt(lt(.025,.002,h),.007,g),.011,_),x=ut(.004,.024,u),S=(c+.5)*2*7/384-7,C=(s+.5)*2*7/384-7,w=rv(S*1.7+17,C*1.7+5),T=rv(S*5.9+3,C*5.9+41),E=rv(S*19+9,C*19+13),D=ut(.016,.052,u);for(let e=0;e<3;e++)_t[e]=lt(P[e],F[e],x)*(.76+.34*T+.2*D);_t[1]*=.9+.1*D,_t[2]*=.82+.18*D,gy(_t,.85*Math.max(-1,Math.min(1,p+(w-.5)*1.6))),E>.74&&w>.42&&gy(_t,(E-.74)*4);let O=4*d*(1-d)*Math.min(1,.35+T);for(let e=0;e<3;e++)_t[e]=lt(_t[e],I[e],.45*O);let k=.82+.4*w;a[l]=235*lt(_t[0],v*k,m),a[l+1]=235*lt(_t[1],y*k,m),a[l+2]=235*lt(_t[2],b*k,m);let A=x<1?lt(.35+1.3*T,1,x):1;a[l+3]=250*Math.min(1,A*(o?1-Math.exp(-u/(lt(.022,.0042,m)+.004*_)):Math.min(1,u/.0125)))*lt(.82,1,m),o&&(o[i]=255*f)}}let yt=[0,0,0],bt=e=>{let t=Math.min(1,Math.max(0,(e-.02)/.6));return t*(2-t)},xt=e=>({depth:0,occlusion:bt,furrow(){let t=e=>Math.max(0,Math.min(383,Math.floor((e+7)*384/14)));return e.smear.depth[t(yt[2])*384+t(yt[0])]},height(t,n){e.grid.material(t,n,yt);let r=Math.min(0,e.bedAt(yt[0],yt[2])),i=e.coat&&e.comedones.list[0];return i?.socket&&Math.hypot(yt[0]-i.u,yt[2]-i.v)<i.socket+.2&&(r=Math.max(r,-.02)),this.depth=-r,yt[1]+r+(r?0:(.02+.09*e.tissue.swelling)*e.field.rimAt(yt[0],yt[2]))},skin:(t,n)=>e.grid.height(t,n),lid:(t,n)=>e.solid(t,n),ring:e.tool.type===`loop`?{x:e.tool.x,y:e.tool.y,z:e.tool.z,R:_v.R}:null,sunk:e.sunk,steep:e.steep,pooled:!!e.spec.maggots,bodies:e.coat?.bodies()??[],open:(t,n)=>{let r=e.coat&&e.comedones.list[0];return!!r?.socket&&Math.hypot(t-r.u,n-r.v)<r.socket+.08||e.field.edgeAt(t,n)<.05},void:(t,n)=>{if(e.spec.maggots)return+!!e.steep(t,n);if(!e.cavity||e.les.cavity<=.02||(e.grid.material(t,n,yt),e.filled(yt[0],yt[2])))return 0;let r=-e.field.edgeAt(yt[0],yt[2])-.02;return r>0&&f3(e.spec,yt[0],yt[2],1).q<1?Math.min(1,r/.035):0}}),St=0,Ct=!1,wt=0,Tt=16,Et=0,en=0,tn=0,nn=0,an=new Q,on=null;function sn(e){let{tool:r}=e,a=performance.now();Tt+=(Math.min(100,a-wt)-Tt)*.1,wt=a,Ct=Ct?Tt>19:Tt>25;for(let[e,t]of Object.entries(Ee))t.visible=e===r.type;let o=Ee[r.type];if(r.type===`needle`?o.position.fromArray(e.needle.tip):o.position.set(r.x,r.y,r.z),r.type===`scalpel`&&(o.rotation.y=-e.blade.angle),r.type===`gauze`&&(o.scale.y=1-Math.min(.36,r.reaction*.32)),r.type===`fingers`){o.rotation.y=r.yaw||0;for(let e of o.children)e.position.set(e.userData.side*(r.gap/2+vv*.8),vv,0)}(function(e,t){if(on!==e){on=e;for(let e of et)e.spots.length=0,e.material.userData.smear.uSmears.value=0}let{goo:n,tool:r}=e,i=et.filter(e=>{for(let n=e.mesh;n;n=n.parent)if(n===t)return!0;return!1});if(!i.length)return;t.updateMatrixWorld(!0);let a=(e,t,n,a,o,s,c)=>{if(!(c<.003))for(let l of i){if(r.type===`fingers`&&(e-r.x)*Math.cos(r.yaw||0)-(n-r.z)*Math.sin(r.yaw||0)<0!=l.mesh.parent.userData.side<0)continue;l.mesh.worldToLocal(an.set(e,t,n));let i=Math.min(l.cap,l.cap*.55+c*14*l.cap),u=l.spots.find(e=>e.p.distanceTo(an)<e.r*.6);if(u)u.r=Math.min(l.cap,u.r+(i-u.r)*.02+4e-4);else{let e=l.mesh.geometry.attributes.position,t=i*i,n=-1;for(let r=0;r<e.count;r++){let i=(e.getX(r)-an.x)**2+(e.getY(r)-an.y)**2+(e.getZ(r)-an.z)**2;i<t&&(t=i,n=r)}n>=0&&an.fromBufferAttribute(e,n),l.spots.length>=24&&l.spots.shift(),l.spots.push(u={p:an.clone(),r:i*.8,color:[a,o,s]})}for(let e=0;e<3;e++)u.color[e]+=([a,o,s][e]-u.color[e])*.1;let d=l.material.userData.smear;d.uSmears.value=l.spots.length,l.spots.forEach((e,t)=>{d.uSmear.value[t].set(e.p.x,e.p.y,e.p.z,e.r),d.uSmearTint.value[t].fromArray(e.color)})}};for(let e=0;e<n.count;e++)n.attached[e]&&a(n.x[3*e],n.x[3*e+1],n.x[3*e+2],n.col[3*e],n.col[3*e+1],n.col[3*e+2],n.volume[e]);for(let t of e.tethers)if(t.snap===void 0&&t.tool===r.type&&t.length<.6){let e=t.kind===2;a(t.to[0],t.to[1],t.to[2],e?.14:.78,e?.003:.66,e?.002:.27,t.volume)}})(e,o),t.render(n,i)}function cn(){t.setSize(innerWidth,innerHeight),i.aspect=innerWidth/innerHeight,i.zoom=Math.min(1,Math.max(.62,i.aspect)),i.updateProjectionMatrix()}return cn(),addEventListener(`resize`,cn),{renderer:t,scene:n,camera:i,load:function(e){f=-1,st(e.wounds,!0),y&&(B.remove(y),y.geometry.dispose()),x.reset(),ie.load(e,{skin:m,wall:O,pus:z.material}),q.load(e),function(e){let[t,n]=e.goo.shades,r=e=>(t.thin[e]+n.thin[e]+n.thick[e])/3;for(let e=0;e<3;e++)P[e]=r(e),F[e]=(t.thick[e]+n.thick[e])/2;let i=[t.thick,t.thin,n.thick,n.thin];M.value.set(1.02*Math.max(...i.map(e=>e[1]/e[0])),1.02*Math.max(...i.map(e=>e[2]/e[1])));let a=e=>Math.min(.93,1.1*(.4*t.thick[e]+.6*n.thick[e]));h.uContents.value.set(a(0),a(1),.86*a(2)),Ce.userData.pus.value.set(.95*P[0],.9*P[1],.5*P[2]),v.color(t.thick)}(e),K=-1;for(let e of[A,j,z])e.visible=!1;G=-1,oe=-1,e.spec;let r=e.grid.M,a=new io,c=new Float32Array(r*r*2),d=[];for(let e=0;e<r;e++)for(let t=0;t<r;t++)c[(e*r+t)*2]=t/(r-1),c[(e*r+t)*2+1]=e/(r-1);for(let e=0;e<r-1;e++)for(let t=0;t<r-1;t++){let n=e*r+t;d.push(n,n+r,n+1,n+1,n+r,n+r+1)}a.setAttribute(`position`,new ga(e.grid.out,3).setUsage(ot)),a.setAttribute(`normal`,new ga(new Float32Array(r*r*3),3).setUsage(ot)),a.setAttribute(`uv`,new ga(c,2)),b=Uint32Array.from(d),a.setIndex(new ga(Uint32Array.from(d),1).setUsage(ot)),y=new ns(a,m),y.receiveShadow=!0,y.frustumCulled=!1,B.add(y),o.fill(0),s.fill(0),g.fill(0),l.needsUpdate=u.needsUpdate=_.needsUpdate=!0,dt=mt=-1,ft=ht=null,ct||function(){ct=!0;let e=[];n.traverse(t=>{let n=t.geometry?.drawRange;e.push([t,t.visible,t.frustumCulled,t.count,n?.count]),t.visible=!0,t.isMesh&&(t.frustumCulled=!1,t.isInstancedMesh&&!t.count&&(t.count=1),n.count===0&&(n.count=3))}),t.render(n,i);for(let[t,n,r,i,a]of e)t.visible=n,t.frustumCulled=r,t.isInstancedMesh&&(t.count=i),a!==void 0&&(t.geometry.drawRange.count=a)}()},render:function(e){let{spec:t,les:n,tool:r,goo:i}=e,a=t.volume?n.left/t.volume:1;y.geometry.attributes.position.needsUpdate=!0;let c=function(e,t){let n=e.attributes.position.array,r=e.attributes.normal.array;for(let e=0,i=0;e<t;e++)for(let a=0;a<t;a++,i+=3){let o=a?i-3:i,s=a<t-1?i+3:i,c=e?i-3*t:i,l=e<t-1?i+3*t:i,u=n[s]-n[o],d=n[s+1]-n[o+1],f=n[s+2]-n[o+2],p=n[l]-n[c],m=n[l+1]-n[c+1],h=n[l+2]-n[c+2],g=m*f-h*d,_=h*u-p*f,v=p*d-m*u,y=1/(Math.sqrt(g*g+_*_+v*v)||1);r[i]=g*y,r[i+1]=_*y,r[i+2]=v*y}return e.attributes.normal.needsUpdate=!0,r}(y.geometry,e.grid.M);p.update(e,c),function(e,t){let{spec:n,les:r,wounds:i,grid:a}=e,o=n.volume?Math.max(0,r.left/n.volume):0,s=o>.005?Math.min(.96,.12+.84*o**.7):0,c=x.update(e,t,{swelling:e.tissue.swelling,open:r.cavity,level:o>.005?s:0}),{patch:l}=x;if(c||ie.key!==at){at=ie.key;let e=y.geometry.index,t=new Set([...x.cells,...ie.cells]),n=0;for(let r=0,i=b.length/6;r<i;r++)if(!t.has(r))for(let t=0;t<6;t++)e.array[n++]=b[r*6+t];y.geometry.setDrawRange(0,n),e.needsUpdate=!0,C.setDrawRange(0,l.indices),w.setDrawRange(l.rawStart,l.rawIndices),T.index.clearUpdateRanges(),E(T.index,0,l.indices),E(T.index,l.rawStart,l.rawIndices),T.uv.clearUpdateRanges(),E(T.uv,0,l.vertices*T.uv.itemSize)}if(A.visible=l.indices>0,j.visible=l.rawIndices>0,x.moved)for(let e of[`position`,`normal`,`raw`])T[e].clearUpdateRanges(),E(T[e],0,l.vertices*T[e].itemSize);let u=n.volume>0&&(i.torn||i.lanced||i.holes.some(e=>e.lesion&&e.r>0));if(z.visible=u&&x.pus.indices>0,x.pus.changed){x.pus.changed=!1;for(let e of[`position`,`normal`,`color`,`media`])D.attributes[e].needsUpdate=!0;D.index.needsUpdate=!0,D.setDrawRange(0,x.pus.indices)}}(e,c),v.update(e,me),function(e){if(e.inner.revision!==mt){mt=e.inner.revision;let t=gt(e.inner.box,ht);ht=e.inner.box&&[...e.inner.box],t&&(vt(e.inner,t,g,null),_.needsUpdate=!0)}if(e.revision===dt||dt>=0&&(pt^=1))return;dt=e.revision;let t=gt(e.box,ft);ft=e.box&&[...e.box],t&&(vt(e,t,o,s),l.needsUpdate=u.needsUpdate=!0)}(e.smear),st(e.wounds),h.uOrifice.value=t.open?n.orifice:0;let d=e.needle.dent;h.uNeedle.value.set(d.u,d.v,d.z,d.z>0?.56:.42),h.uRedness.value=t.redness*(.8+.2*a);let f=t.volume?Math.min(1,a+n.leaked/t.volume):a,m=t.comedo?e.comedones.list[0].hidden||e.comedones.list[0].nicked?.66:.16:1;h.uCap.value=t.volume?m*(.24+.84*t.maturity)*(n.open?Math.min(1,f*1.15):1)*(n.torn?.4:1)*(1-.85*n.spread):0,h.uSpread.value=n.spread*(t.volume?1:.6),h.uPale.value=+!!t.comedo,h.uSore.value=+!!t.maggots;let S=e.comedones?.list.find(e=>e.socket&&!e.hidden);h.uLid.value.set(S?.u??0,S?.v??0,S?.socket??0),h.uNose.value=+(t.name===`blackhead`),h.uState.value.set(n.stretch,Math.max(n.edema,e.tissue.swelling),+!!n.internal,0),e.pad.revision!==K&&r.type===`gauze`&&(K=e.pad.revision,function(e,t){let n=e.userData.soak,r=n.image.data;for(let e=0,n=0;e<48;e++)for(let i=0;i<48;i++,n++){let a=0,o=0,s=0;for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let c=Math.max(0,Math.min(47,e+n))*48+Math.max(0,Math.min(47,i+r)),l=(2-Math.abs(r))*(2-Math.abs(n))/16;a+=l*t.pus[c],o+=l*t.blood[c],s+=l*t.sebum[c]}let c=a+o+s;r[4*n]=c?255*o/c:0,r[4*n+1]=c?255*s/c:0,r[4*n+2]=0,r[4*n+3]=255*Math.min(1,Math.sqrt(c/c3/1.9))}n.needsUpdate=!0}(Ce,e.pad)),ie.update(e,c,x.pores),q.update(),h.uSac.value=t.sac.rx;let O=r.type===`loop`?r.y-_v.r:r.y;h.uPress.value=r.down&&r.type!==`needle`&&r.type!==`scalpel`?Math.min(1,Math.max(0,.3-O)):0,h.uAxis.value.set(Math.cos(r.yaw||0),-Math.sin(r.yaw||0)),h.uTool.value.set(r.x,r.z,r.type===`fingers`?r.gap/2+vv*.8:r.type===`loop`?_v.R:0,r.type===`fingers`?2:1);let k=e.flying.length,M=i.count+k;te.visible=_e.visible=i.count>0,i.count||J.fill(-9);let N=Math.abs(r.x-Et)+Math.abs(r.y-en)+Math.abs(r.z-tn)>.004;if(Et=r.x,en=r.y,tn=r.z,St=i.free>350&&Ct&&(!N||Tt>32)&&!k&&!function(e){for(let t=0,n=Math.max(1,oe/48|0);t<oe;t+=n){let n=t*9;if(Math.abs(e.height(ae[n],ae[n+2])-ae[n+3])>.006)return!0}return!1}(e.grid)?St^1:0)return sn(e);let P=function(e){let{goo:t,time:n,grid:r}=e,i=se.get(t);if(!i){let e=t.kind.length;se.set(t,i={x:t.track(new Float32Array(e*3)),volume:t.track(new Float64Array(e)),lift:t.track(new Float32Array(e)),seen:t.track(new Uint8Array(e)),bulk:t.track(new Uint8Array(e)),time:n,moving:!1,kind:t.kind,held:t.held,runny:t.runny,clarity:t.clarity,attached:t.attached,clot:t.clot,dried:t.dried,pace:t.pace,col:t.col,pigment:t.pigment,hollow:t.hollow,aloft:t.aloft,get count(){return t.count}})}let a=Math.min(1,Math.max(0,n-i.time));i.time=n;let o=1-Math.exp(-a*14),s=1-Math.exp(-a*5),c=1-Math.exp(-a*20);i.moving=!1;for(let e=0;e<t.count;e++){let n=3*e,a=t.volume[e];if(t.held[e]===3){i.seen[e]=0,i.volume[e]=a;continue}let l=r.height(t.x[n],t.x[n+2]),u=t.x[n+1]-l;i.seen[e]||(i.seen[e]=1,i.x[n]=t.x[n],i.lift[e]=u-(t.attached[e]?0:.16),i.x[n+2]=t.x[n+2]);let d=t.attached[e]||t.held[e]===1,f=t.x[n]-i.x[n],p=u-i.lift[e],m=t.x[n+2]-i.x[n+2],h=Math.hypot(f,p,m);if(d)i.x[n]=t.x[n],i.lift[e]=u,i.x[n+2]=t.x[n+2];else if(h>.006){let t=o*(h-.006)/h;i.x[n]+=f*t,i.lift[e]+=p*t,i.x[n+2]+=m*t,h>.0072&&(i.moving=!0)}i.x[n+1]=l+i.lift[e];let g=a-i.volume[e];d||Math.abs(g)<2e-5?i.volume[e]=a:(i.volume[e]+=g*(g>0?s:c),i.moving=!0)}return i}(e),F=L.plan(e),I=F!==R;if(R=F,M&&(I||(P.moving||G!==i.revision)&&function(e,t){ae??=new Float32Array(e.kind.length*9);let n=e.count!==oe;for(let r=0,i=0;r<e.count&&!n;r++,i+=9){let a=3*r,o=e.x[a],s=e.x[a+1],c=e.x[a+2],l=e.volume[r];n=Math.abs(o-ae[i])>.0025||Math.abs(s-ae[i+1])>.0025||Math.abs(c-ae[i+2])>.0025||Math.abs(l-ae[i+4])>1e-4||Math.abs(e.clot[r]+e.dried[r]-ae[i+5])>.015||Math.abs(e.pigment[r]-ae[i+6])>.02||e.kind[r]+4*e.held[r]+16*e.attached[r]!==ae[i+7]||Math.abs(e.col[a]+e.col[a+1]-ae[i+8])>.012||Math.abs(t.height(o,c)-ae[i+3])>.0025}if(!n)return!1;oe=e.count;for(let n=0,r=0;n<e.count;n++,r+=9){let i=3*n,a=e.x[i],o=e.x[i+2];ae[r]=a,ae[r+1]=e.x[i+1],ae[r+2]=o,ae[r+3]=t.height(a,o),ae[r+4]=e.volume[n],ae[r+5]=e.clot[n]+e.dried[n],ae[r+6]=e.pigment[n],ae[r+7]=e.kind[n]+4*e.held[n]+16*e.attached[n],ae[r+8]=e.col[i]+e.col[i+1]}return!0}(P,e.grid))){let t=e.time-nn;nn=e.time,he.build(P,{...xt(e),cones:L.cones,dt:t>0&&t<.25?t:void 0},de,e.smear.wetness),function(){J.fill(-9);for(let e=0;e<he.vertices;e++){if(he.rim[4*e]>.052)continue;let t=pe(he.position[3*e+2])*140+pe(he.position[3*e]);J[t]=Math.max(J[t],he.position[3*e+1])}}();for(let e of Object.values(ge.attributes))e.clearUpdateRanges(),e.addUpdateRange(0,he.vertices*e.itemSize),e.needsUpdate=!0;ge.index.clearUpdateRanges(),ge.index.addUpdateRange(0,he.indices),ge.index.needsUpdate=!0,ge.setDrawRange(0,he.indices);let n=0,a=[0,0,0],o=[0,0,0];for(let t=0;t<i.count;t++){let s=t*3;if(de[t]||i.held[t]===3)continue;let c=n*6;if(P.volume[t]<34e-5||e.coat&&i.held[t]===2||fb(i,r,t)||!i.attached[t]&&i.x[s+1]<he.top(i.x[s],i.x[s+2])-.005)continue;H[c]=P.x[s],H[c+1]=P.x[s+1],H[c+2]=P.x[s+2],H[c+3]=i.col[s],H[c+4]=i.col[s+1],H[c+5]=i.col[s+2],ne[n]=i.kind[t],U[n]=i.kind[t]===0?-i.clarity[t]:i.clot[t]+i.dried[t],re[n]=bt(e.grid.height(i.x[s],i.x[s+2])-i.x[s+1]),W[n++]=Math.max(.56,Math.min(i.attached[t]?.72:1,Math.cbrt(P.volume[t]/by)))*Math.min(1,.4+.6*P.volume[t]/Math.max(1e-6,i.volume[t]));let l=i.x[s+1]-e.grid.height(i.x[s],i.x[s+2]);if(!i.attached[t]&&l>.45&&i.aloft(t)&&n<ne.length-2){let e=(i.pace[t]-.8)*2,r=W[n-1];W[n-1]=r*(.82+.36*e);for(let[t,i]of[[.17,.7],[.31,.5]]){let a=n*6;H.copyWithin(a,c,c+6),H[a]+=.07*Math.sin(e*17+t*20),H[a+1]+=t*(.7+.7*e),H[a+2]+=.07*Math.cos(e*23+t*17),ne[n]=ne[n-1],U[n]=U[n-1],re[n]=0,W[n++]=-i*r}}if(!i.attached[t]&&e.steep(i.x[s],i.x[s+2])&&i.x[s+1]<e.grid.height(i.x[s],i.x[s+2])&&(H[c+1]-=.07),i.attached[t]){uy(r,[i.x[s],i.x[s+1],i.x[s+2]],-.045,a,o),H[c]=a[0],H[c+1]=a[1],H[c+2]=a[2],W[n-1]=Math.max(.76,W[n-1]);for(let e of[-1,1]){if(!(o[0]||o[2])||n>=ne.length-1)continue;let t=n*6;uy(r,[a[0]+o[0]*.14*e,a[1],a[2]+o[2]*.14*e],-.07,H.subarray(t,t+3)),H.copyWithin(t+3,c+3,c+6),ne[n]=ne[n-(e>0?2:1)],U[n]=U[n-(e>0?2:1)],re[n]=0,W[n++]=.76}}}V.build(H,n,ne,U,W,re);for(let e of Object.values(ee.attributes))e.clearUpdateRanges(),e.addUpdateRange(0,V.vertices*e.itemSize),e.needsUpdate=!0;ee.index.clearUpdateRanges(),ee.index.addUpdateRange(0,V.indices),ee.index.needsUpdate=!0,ee.setDrawRange(0,V.indices)}if(G=i.revision,ve.build(i,r),ve.indices){for(let e of Object.values(ye.attributes))e.needsUpdate=!0;ye.index.clearUpdateRanges(),ye.index.addUpdateRange(0,ve.indices),ye.index.needsUpdate=!0}ye.setDrawRange(0,ve.indices),be.visible=ve.indices>0,L.draw(e,he.top);let B=L.loose;ce.count=Math.min(80,B.length),ce.visible=ce.count>0;for(let e=0;e<ce.count;e++){let t=B[e],n=Math.cbrt(t.volume*.2387),r=i.pusColor(t.runny,fe,t.tone,t.grime);le.position.set(t.x,t.y,t.z),le.scale.setScalar(n),le.updateMatrix(),ce.setMatrixAt(e,le.matrix),ce.setColorAt(e,ue.setRGB(r[0],r[1],r[2]))}ce.count&&(ce.instanceMatrix.needsUpdate=ce.instanceColor.needsUpdate=!0),sn(e)},uniforms:h,get surface(){return y},SPECIMENS:c0}}(document.body),hb=mb.renderer.domElement,gb=new b1(mb.camera,hb);gb.target.set(0,-.3,0),gb.mouseButtons={LEFT:null,MIDDLE:nn.PAN,RIGHT:nn.ROTATE},gb.screenSpacePanning=!1,gb.minDistance=6,gb.maxDistance=40,gb.maxPolarAngle=1.45,gb.update(),mb.camera.position.clone(),gb.target.clone();var _b=e=>document.getElementById(e),vb=(e,t)=>{_b(e).textContent!==t&&(_b(e).textContent=t)},yb=(e,t=0)=>e.toFixed(t),bb,xb,Sb,Cb=.55,wb=`loop`,Tb=!1,Eb={};function e8(){for(let[e,t]of Object.entries(Eb)){let n=e===wb;t.classList.toggle(`on`,n),t.setAttribute(`aria-pressed`,String(n))}}function t8(e,t={}){xb=y3(e,t),bb=e,Sb=t,xb.tool.type=wb,xb.tool.force=Cb,mb.load(xb),function(e){o8.querySelector(`span`).textContent=c0[e].title,o8.querySelector(`.thumb`)?.remove(),o8.insertAdjacentHTML(`afterbegin`,a8(e));for(let t of c8)t.setAttribute(`aria-selected`,String(t.dataset.name===e))}(e),vb(`pressureLabel`,xb.spec.volume?`Pressure`:`Tension`),e8(),hx()}function n8(e){if(!Object.hasOwn(_3,e))throw RangeError(`Unknown tool `+e);wb=e,xb.tool.type=e,xb.tool.down=!1,e8()}var r8={loop:`<ellipse cx="22" cy="9.5" rx="6.2" ry="5.1" transform="rotate(-45 22 9.5)"/><path d="M18 14 13.5 18.5M14 17l1 1-10 11-2-2zM8 23l2 2"/>`,fingers:`<path d="M4 27v-9a6 6 0 0 1 1.5-4L12 6a3 3 0 0 1 4.6 3.8l-5 7.8c2.5 3.2 1.9 6.2.3 9.4M27 27v-9l-3-8.7a3 3 0 0 0-5.8 1.7l1.8 8.2c-2.7 1.6-3.5 5.1-2.8 7.8M5 18l3 1M24 19l2-.6"/>`,needle:`<path d="m3 29 11-11m0 0-1-2 3-3 3 3-3 3zM16 13l9-10 4 4-10 9M22 7l3 3M19 10l3 3"/>`,scalpel:`<path d="M3 29c3-6 7-10 11-12l3 3c-3 4-8 7-14 9zM15 18l5-6M17 21l5-6M20 12l6-8 3 3-7 8z"/>`,gauze:`<path d="M4 8 22 4l6 18-18 6zM6 14l18-4M8 20l18-4M10 7l6 19m0-21 6 18M3 12l-1 1 5 14"/>`},i8={pustule:`<circle cx="16" cy="16" r="10.5" fill="#c4544a"/><circle cx="16" cy="16" r="6" fill="#ecd99a"/><circle cx="14" cy="14" r="1.9" fill="#fff8df"/>`,blackhead:`<g fill="#3b251d" stroke="#e2ab97" stroke-width="1.3"><circle cx="10" cy="11" r="3.4"/><circle cx="21.5" cy="9.5" r="2.6"/><circle cx="17" cy="18" r="3.8"/><circle cx="8.5" cy="22" r="2.5"/><circle cx="24" cy="22.5" r="3"/></g>`,maggots:`<g fill="#efe3bd" stroke="#8a6a3a" stroke-width=".8"><path d="M7 22c2-7 8-12 14-12 3 0 4 3 1 4-5 1-8 4-10 9-1 3-6 2-5-1z"/></g><g stroke="#b59660" stroke-width=".7" fill="none"><path d="M9.5 19l4 2.4M12.5 15.5l3.6 3.4M16.5 12.5l2.4 4.2"/></g><circle cx="22.6" cy="12" r="1" fill="#3a2010"/>`,closed:`<circle cx="16" cy="16" r="10" fill="#dfa391"/><circle cx="16" cy="15" r="4.6" fill="#f1e2c6"/><circle cx="14.6" cy="13.4" r="1.5" fill="#fffaf0"/>`},a8=e=>`<svg class="thumb" aria-hidden="true" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#c98b78"/>`+i8[e]+`</svg>`,o8=_b(`specimen`),s8=_b(`menu`),c8=Object.entries(c0).map(([e,t])=>{let n=document.createElement(`button`);return n.role=`option`,n.dataset.name=e,n.innerHTML=a8(e)+t.title,n.onclick=t=>{l8(!1),t8(e),t.detail?n.blur():o8.focus()},s8.append(n),n});function l8(e){s8.hidden=!e,o8.setAttribute(`aria-expanded`,String(e))}function u8(){pb.toggle(),_b(`sound`).classList.toggle(`off`,pb.muted),_b(`sound`).setAttribute(`aria-pressed`,String(!pb.muted))}function d8(e){Cb=Math.min(1,Math.max(.1,e)),xb.tool.force=Cb,_b(`force`).value=Cb,vb(`forceValue`,yb(Cb*100)+` %`)}o8.onclick=e=>{l8(s8.hidden),!e.detail&&!s8.hidden?c8.find(e=>e.dataset.name===bb).focus():o8.blur()},addEventListener(`pointerdown`,e=>{s8.hidden||_b(`sample`).contains(e.target)||(l8(!1),e.target===hb&&e.stopPropagation())},!0),_b(`sample`).addEventListener(`keydown`,e=>{e.key===`Escape`&&(l8(!1),o8.focus());let t=e.key===`ArrowDown`?1:e.key===`ArrowUp`?-1:0;if(!t)return;e.preventDefault(),l8(!0);let n=c8.indexOf(document.activeElement);c8[n<0?c8.findIndex(e=>e.dataset.name===bb):(n+t+c8.length)%c8.length].focus()}),_b(`sound`).classList.toggle(`off`,pb.muted),_b(`sound`).onclick=()=>{pb.unlock(),u8()},_b(`reset`).onclick=()=>t8(bb,Sb),_b(`next`).onclick=()=>t8(bb,{seed:1+Math.floor(Math.random()*0x7ffffffe)}),Object.entries(_3).forEach(([e,t],n)=>{let r=document.createElement(`button`);r.title=t+` (`+(n+1)+`)`,r.innerHTML=`<kbd>`+(n+1)+`</kbd><svg aria-hidden="true" viewBox="0 0 32 32">`+r8[e]+`</svg>`+t,r.onclick=()=>n8(e),Eb[e]=r,_b(`tools`).append(r)}),_b(`force`).oninput=e=>d8(+e.target.value);var f8=new ff,p8=new Z,m8=new Q,h8=0,g8=null,_8=6.5;function v8(e){if(e.buttons&6)return;g8={clientX:e.clientX,clientY:e.clientY,buttons:0},p8.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),f8.setFromCamera(p8,mb.camera);let{origin:t,direction:n}=f8.ray;if(!(n.y>-.03)){if(!xb.tool.down){let e=0,r=-t.y/n.y;for(let t=0;t<12;t++){let t=(e+r)*.5;f8.ray.at(t,m8),m8.y>xb.grid.height(m8.x,m8.z)?e=t:r=t}h8=t.y+r*n.y}f8.ray.at((h8-t.y)/n.y,m8),xb.tool.x=Math.max(-6.5,Math.min(_8,m8.x)),xb.tool.z=Math.max(-6.5,Math.min(_8,m8.z))}}gb.touches={ONE:-1,TWO:-1};var y8=64,b8=new Map,x8=new Q,S8=new hf,C8=null,w8=null,T8=0,E8=0,ex=!1,tx=!1,nx=()=>{document.body.classList.add(`touch`)};matchMedia(`(pointer: coarse)`).matches&&nx();var rx=e=>v8({clientX:e.clientX,clientY:e.clientY-y8,buttons:0});function ix(e,t,n){x8.subVectors(mb.camera.position,gb.target),S8.setFromVector3(x8),S8.theta+=e,S8.phi=Math.max(.05,Math.min(gb.maxPolarAngle,S8.phi+t)),S8.radius=Math.max(gb.minDistance,Math.min(gb.maxDistance,S8.radius*n)),mb.camera.position.setFromSpherical(S8).add(gb.target),gb.update()}function ax(){let[e,t]=b8.values();return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,span:Math.hypot(t.x-e.x,t.y-e.y)||1,angle:Math.atan2(t.y-e.y,t.x-e.x)}}function ox(e,t){b8.delete(e.pointerId)&&(w8=b8.size<2?null:ax(),e.pointerId===C8&&(C8=null,T8?(clearTimeout(T8),T8=0,t&&(xb.tool.down=!0,E8=setTimeout(mx,220))):mx()))}function sx(e,t){e===`aim`?ex=t:tx=t,_b(e).classList.toggle(`on`,t),_b(e).setAttribute(`aria-pressed`,String(t)),document.body.classList.toggle(`aiming`,ex),mx(),_b(`press`).classList.remove(`on`)}_b(`aim`).onclick=()=>sx(`aim`,!ex),_b(`turn`).onclick=()=>sx(`turn`,!tx);var cx=e=>{xb.tool.down=e,_b(`press`).classList.toggle(`on`,e)};_b(`press`).addEventListener(`pointerdown`,e=>{e.preventDefault(),pb.unlock(),_b(`press`).setPointerCapture(e.pointerId),cx(!0)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])_b(`press`).addEventListener(e,()=>cx(!1));_b(`press`).addEventListener(`contextmenu`,e=>e.preventDefault()),_b(`state`).onclick=e=>{e.target.closest(`button`)||_b(`state`).classList.toggle(`open`)};var lx=new Set,ux={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},dx=new Q,fx=new Q;function px(e){let t=0,n=0;for(let e of lx)t+=ux[e][0],n+=ux[e][1];if(t||n){mb.camera.getWorldDirection(dx).setY(0).normalize(),fx.set(-dx.z,0,dx.x);let r=mb.camera.position.distanceTo(gb.target)*.55*Math.min(.05,e)/Math.hypot(t,n);dx.multiplyScalar(n*r).addScaledVector(fx,t*r),gb.target.add(dx),mb.camera.position.add(dx)}let r=gb.target;dx.set(Math.max(-6,Math.min(6,r.x))-r.x,0,Math.max(-6,Math.min(6,r.z))-r.z),dx.lengthSq()&&(r.add(dx),mb.camera.position.add(dx)),gb.update(),(t||n)&&g8&&v8(g8)}function mx(){xb.tool.down=!1}addEventListener(`keyup`,e=>lx.delete(e.code)),addEventListener(`blur`,()=>lx.clear()),hb.addEventListener(`pointermove`,e=>{e.pointerType===`touch`?function(e){let t=b8.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,b8.size>1){if(!w8)return;let e=ax(),t=e.angle-w8.angle;t=Math.atan2(Math.sin(t),Math.cos(t)),ix(t,0,w8.span/e.span);let n=mb.camera.position.distanceTo(gb.target)*2/mb.camera.projectionMatrix.elements[5]/innerHeight;mb.camera.getWorldDirection(dx).setY(0).normalize(),fx.set(-dx.z,0,dx.x),dx.multiplyScalar((e.y-w8.y)*n).addScaledVector(fx,-(e.x-w8.x)*n),gb.target.add(dx),mb.camera.position.add(dx),w8=e,px(0)}else tx?ix(-n*.008,-r*.008,1):e.pointerId===C8&&rx(e)}(e):v8(e)}),hb.addEventListener(`pointerdown`,e=>{pb.unlock(),e.pointerType===`touch`?function(e){nx(),hb.setPointerCapture(e.pointerId),b8.set(e.pointerId,{x:e.clientX,y:e.clientY}),clearTimeout(T8),T8=0,b8.size>1?(mx(),C8=null,w8=ax()):tx||(C8=e.pointerId,clearTimeout(E8),mx(),rx(e),ex||(T8=setTimeout(()=>{T8=0,xb.tool.down=!0},90)))}(e):e.button===0&&(v8(e),xb.tool.down=!0,hb.setPointerCapture(e.pointerId))}),hb.addEventListener(`pointerup`,e=>{pb.unlock(),e.pointerType===`touch`&&ox(e,!0)}),hb.addEventListener(`pointercancel`,e=>{e.pointerType===`touch`&&ox(e,!1)}),addEventListener(`pointerup`,e=>{e.button===0&&e.pointerType!==`touch`&&mx()}),addEventListener(`pointercancel`,e=>{e.pointerType!==`touch`&&mx()}),addEventListener(`blur`,mx),hb.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`keydown`,e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;Object.hasOwn(ux,e.code)&&lx.add(e.code);let t=Object.keys(_3)[e.key-1];t&&n8(t),pb.unlock(),e.code===`KeyM`&&u8()});function hx(){let{les:e,spec:t,tool:n}=xb;vb(`pressure`,yb(e.P)+` kPa`);let r=!n.down&&xb.goo.carrying?xb.balance().tools:0;if(n.type===`gauze`)vb(`amountLabel`,`On the gauze`),vb(`amount`,yb(xb.pad.volume,2)+` mm³`);else if(r>0)vb(`amountLabel`,n.type===`loop`?`On the loop`:`On the gloves`),vb(`amount`,yb(r,3)+` mm³`);else if(t.comedo&&!xb.comedones.list[0].free){let e=xb.comedones.list[0];vb(`amountLabel`,`Plug out`),vb(`amount`,yb(Math.min(1,e.out/e.length)*100)+` %`)}else if(t.maggots){let{extracted:e,dead:t,list:n}=xb.comedones;vb(`amountLabel`,t?`Out`:`Larvae out`),vb(`amount`,e+` of `+n.length+(t?` · `+t+` dead`:``))}else t.comedones?(vb(`amountLabel`,`Extracted`),vb(`amount`,xb.comedones.extracted+` of `+xb.comedones.list.length)):(vb(`amountLabel`,e.internal?`Pus under skin`:t.comedo?`Sebum inside`:`Pus inside`),vb(`amount`,yb(e.left+e.leaked,2)+` mm³`));vb(`reaction`,yb(n.reaction,2)+` N`),vb(`pain`,yb(e.pain*100)+` %`),_b(`painBar`).firstElementChild.style.transform=`scaleX(`+e.pain.toFixed(3)+`)`;let i=innerHeight*.5*mb.camera.projectionMatrix.elements[5]/mb.camera.position.distanceTo(gb.target);_b(`scale`).lastElementChild.style.width=i.toFixed(1)+`px`}var gx=window.__shaderReport={ok:!0,errors:[],warnings:[]},_x=new WeakSet;function vx(){mb.render(xb);let e=mb.renderer.getContext();for(let t of mb.renderer.info.programs){if(_x.has(t))continue;_x.add(t);let n=(e.getProgramInfoLog(t.program)||``).trim();e.getProgramParameter(t.program,e.LINK_STATUS)?n&&gx.warnings.push(n):(gx.errors.push(n||`Link error `+t.name),gx.ok=!1),gx.errors.length&&(_b(`errors`).hidden=!1,vb(`errors`,gx.errors.join(`
`)))}}t8(`pustule`);var yx=performance.now(),bx={sim:0,draw:0,frame:0,fps:0};function xx(e){let t=e-yx;yx=e,px(t/1e3),xb.tool.yaw=gb.getAzimuthalAngle();let n=performance.now();!Tb&&t>0&&xb.step(Math.min(.025,t/1e3));let r=performance.now();vx(),bx.sim+=(r-n-bx.sim)*.05,bx.draw+=(performance.now()-r-bx.draw)*.05,t>0&&t<250&&(bx.frame+=(t-bx.frame)*(bx.frame?.05:1),bx.fps=1e3/bx.frame),hx(),pb.update(xb),requestAnimationFrame(xx)}requestAnimationFrame(xx),window.__lab={get sim(){return xb},view:mb,controls:gb,pan:px,held:lx,load:t8,setTool:n8,times:bx,setForce:d8,at(e,t){xb.tool.x=e,xb.tool.z=t},press(e=!0){xb.tool.down=e},pause(e=!0){Tb=e,yx=performance.now()},wait:e=>new Promise(t=>setTimeout(t,e)),run(e){let t=Math.round(e*60);for(let e=0;e<t;e++)xb.step(1/60);vx(),hx(),yx=performance.now()},async shot(e){vx();let t=await new Promise(e=>hb.toBlob(e,`image/png`));return(await fetch(`/__save?name=`+encodeURIComponent(e),{method:`POST`,body:t})).text()}};