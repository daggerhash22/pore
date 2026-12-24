(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var To={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},uc={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dc=1e3,xc=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,M=1031,N=1033,P=33776,F=33777,I=33778,L=33779,R=35840,ee=35841,z=35842,B=35843,V=36196,te=37492,ne=37496,re=37488,ie=37489,ae=37490,oe=37491,se=37808,ce=37809,le=37810,ue=37811,de=37812,fe=37813,pe=37814,me=37815,he=37816,ge=37817,_e=37818,ve=37819,ye=37820,be=37821,xe=36492,Se=36494,Ce=36495,we=36283,Te=36284,Ee=36285,et=36286,tt=2300,nt=2301,H=2302,rt=2303,it=2400,at=2401,U=2402,ot=3200,st=`srgb`,ct=`srgb-linear`,lt=`linear`,ut=`srgb`,dt=7680,ft=35044,pt=35048,mt=`300 es`,ht=2e3;function gt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var _t={};function vt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function yt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=yt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=yt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function bt(...e){let t=e.join(` `);t in _t||(_t[t]=!0,W(...e))}var xt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},St=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Ct=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),wt=1234567,Tt=Math.PI/180,Et=180/Math.PI;function en(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Ct[e&255]+Ct[e>>8&255]+Ct[e>>16&255]+Ct[e>>24&255]+`-`+Ct[t&255]+Ct[t>>8&255]+`-`+Ct[t>>16&15|64]+Ct[t>>24&255]+`-`+Ct[n&63|128]+Ct[n>>8&255]+`-`+Ct[n>>16&255]+Ct[n>>24&255]+Ct[r&255]+Ct[r>>8&255]+Ct[r>>16&255]+Ct[r>>24&255]).toLowerCase()}function K(e,t,n){return Math.max(t,Math.min(n,e))}function tn(e,t){return(e%t+t)%t}function nn(e,t,n){return(1-n)*e+n*t}function rn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function an(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function on(e,t){if(t.constructor===Float32Array)return e;let n=an(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function sn(e,t){if(t.constructor===Float32Array)return e;let n=an(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var cn={DEG2RAD:Tt,RAD2DEG:Et,generateUUID:en,clamp:K,euclideanModulo:tn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:nn,damp:function(e,t,n,r){return nn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(tn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(wt=e);let t=wt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Tt},radToDeg:function(e){return e*Et},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:rn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:sn,denormalize:on},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(K(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return un.copy(this).projectOnVector(e),this.sub(un)}reflect(e){return this.sub(un.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},un=new J,dn=new ln,Y=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return bt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(fn.makeScale(e,t)),this}rotate(e){return bt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(fn.makeRotation(-e)),this}translate(e,t){return bt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(fn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fn=new Y,pn=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mn=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),hn=function(){let e={enabled:!0,workingColorSpace:ct,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=gn(e.r),e.g=gn(e.g),e.b=gn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=_n(e.r),e.g=_n(e.g),e.b=_n(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?lt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ct]:{primaries:t,whitePoint:r,transfer:lt,toXYZ:pn,fromXYZ:mn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:st},outputColorSpaceConfig:{drawingBufferColorSpace:st}},[st]:{primaries:t,whitePoint:r,transfer:ut,toXYZ:pn,fromXYZ:mn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:st}}}),e}();function gn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _n(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var vn,yn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vn===void 0&&(vn=gt(`canvas`)),vn.width=e.width,vn.height=e.height;let t=vn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=vn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=gt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=gn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(gn(t[e]/255)*255):t[e]=gn(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},bn=0,xn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bn++}),this.uuid=en(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Sn(r[t].image)):e.push(Sn(r[t]))}else e=Sn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Sn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?yn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var Cn=0,wn=new J,Tn=class e extends St{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=xc,i=xc,a=c,o=u,s=E,l=d,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=en(),this.name=``,this.source=new xn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=s,this.internalFormat=null,this.type=l,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wn).x}get height(){return this.source.getSize(wn).y}get depth(){return this.source.getSize(wn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dc:e.x-=Math.floor(e.x);break;case xc:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case dc:e.y-=Math.floor(e.y);break;case xc:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null,Tn.DEFAULT_MAPPING=300,Tn.DEFAULT_ANISOTROPY=1;var En=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this.w=K(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this.w=K(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},er=class extends St{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new En(0,0,e,t),this.scissorTest=!1,this.viewport=new En(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Tn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new xn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},tr=class extends er{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=xc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},rr=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=xc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ir=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ar.setFromMatrixColumn(e,0).length(),i=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sr,e,cr)}lookAt(e,t,n){let r=this.elements;return dr.subVectors(e,t),dr.lengthSq()===0&&(dr.z=1),dr.normalize(),lr.crossVectors(n,dr),lr.lengthSq()===0&&(Math.abs(n.z)===1?dr.x+=1e-4:dr.z+=1e-4,dr.normalize(),lr.crossVectors(n,dr)),lr.normalize(),ur.crossVectors(dr,lr),r[0]=lr.x,r[4]=ur.x,r[8]=dr.x,r[1]=lr.y,r[5]=ur.y,r[9]=dr.y,r[2]=lr.z,r[6]=ur.z,r[10]=dr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(r[0],r[1],r[2]).length(),o=ar.set(r[4],r[5],r[6]).length(),s=ar.set(r[8],r[9],r[10]).length();i<0&&(a=-a),or.copy(this);let c=1/a,l=1/o,u=1/s;return or.elements[0]*=c,or.elements[1]*=c,or.elements[2]*=c,or.elements[4]*=l,or.elements[5]*=l,or.elements[6]*=l,or.elements[8]*=u,or.elements[9]*=u,or.elements[10]*=u,t.setFromRotationMatrix(or),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ht,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ht,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new J,or=new ir,sr=new J(0,0,0),cr=new J(1,1,1),lr=new J,ur=new J,dr=new J,fr=new ir,pr=new ln,mr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(K(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-K(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(K(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-K(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(K(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-K(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pr.setFromEuler(this),this.setFromQuaternion(pr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mr.DEFAULT_ORDER=`XYZ`;var hr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gr=0,_r=new J,vr=new ln,yr=new ir,br=new J,xr=new J,Sr=new J,Cr=new ln,wr=new J(1,0,0),Tr=new J(0,1,0),Er=new J(0,0,1),ei={type:`added`},ti={type:`removed`},ni={type:`childadded`,child:null},ri={type:`childremoved`,child:null},ii=class e extends St{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=en(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new mr,r=new ln,i=new J(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ir},normalMatrix:{value:new Y}}),this.matrix=new ir,this.matrixWorld=new ir,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(wr,e)}rotateY(e){return this.rotateOnAxis(Tr,e)}rotateZ(e){return this.rotateOnAxis(Er,e)}translateOnAxis(e,t){return _r.copy(e).applyQuaternion(this.quaternion),this.position.add(_r.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wr,e)}translateY(e){return this.translateOnAxis(Tr,e)}translateZ(e){return this.translateOnAxis(Er,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?br.copy(e):br.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(xr,br,this.up):yr.lookAt(br,xr,this.up),this.quaternion.setFromRotationMatrix(yr),r&&(yr.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(yr),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?G(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Sr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Cr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ii.DEFAULT_UP=new J(0,1,0),ii.DEFAULT_MATRIX_AUTO_UPDATE=!0,ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=class extends ii{constructor(){super(),this.isGroup=!0,this.type=`Group`}},oi={type:`move`},si=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(oi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ci={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},li={h:0,s:0,l:0},ui={h:0,s:0,l:0};function di(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=st){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,hn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=hn.workingColorSpace){return this.r=e,this.g=t,this.b=n,hn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=hn.workingColorSpace){if(e=tn(e,1),t=K(t,0,1),n=K(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=di(i,r,e+1/3),this.g=di(i,r,e),this.b=di(i,r,e-1/3)}return hn.colorSpaceToWorking(this,r),this}setStyle(e,t=st){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=st){let n=ci[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}copyLinearToSRGB(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=st){return hn.workingToColorSpace(fi.copy(this),e),Math.round(K(fi.r*255,0,255))*65536+Math.round(K(fi.g*255,0,255))*256+Math.round(K(fi.b*255,0,255))}getHexString(e=st){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=hn.workingColorSpace){hn.workingToColorSpace(fi.copy(this),t);let n=fi.r,r=fi.g,i=fi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=hn.workingColorSpace){return hn.workingToColorSpace(fi.copy(this),t),e.r=fi.r,e.g=fi.g,e.b=fi.b,e}getStyle(e=st){hn.workingToColorSpace(fi.copy(this),e);let t=fi.r,n=fi.g,r=fi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(ui);let n=nn(li.h,ui.h,t),r=nn(li.s,ui.s,t),i=nn(li.l,ui.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new X;X.NAMES=ci;var pi=class extends ii{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mr,this.environmentIntensity=1,this.environmentRotation=new mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new J,hi=new J,gi=new J,_i=new J,vi=new J,yi=new J,bi=new J,xi=new J,Si=new J,Ci=new J,wi=new En,Ti=new En,Ei=new En,ea=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mi.subVectors(e,t),r.cross(mi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){mi.subVectors(r,t),hi.subVectors(n,t),gi.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(hi),s=mi.dot(gi),c=hi.dot(hi),l=hi.dot(gi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_i)!==null&&_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,_i)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,_i.x),s.addScaledVector(a,_i.y),s.addScaledVector(o,_i.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return wi.setScalar(0),Ti.setScalar(0),Ei.setScalar(0),wi.fromBufferAttribute(e,t),Ti.fromBufferAttribute(e,n),Ei.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wi,i.x),a.addScaledVector(Ti,i.y),a.addScaledVector(Ei,i.z),a}static isFrontFacing(e,t,n,r){return mi.subVectors(n,t),hi.subVectors(e,t),mi.cross(hi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),mi.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;vi.subVectors(r,n),yi.subVectors(i,n),xi.subVectors(e,n);let s=vi.dot(xi),c=yi.dot(xi);if(s<=0&&c<=0)return t.copy(n);Si.subVectors(e,r);let l=vi.dot(Si),u=yi.dot(Si);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(vi,a);Ci.subVectors(e,i);let f=vi.dot(Ci),p=yi.dot(Ci);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(yi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return bi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(bi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(vi,a).addScaledVector(yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ta=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ra.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ra.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ra.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ra):ra.fromBufferAttribute(r,t),ra.applyMatrix4(e.matrixWorld),this.expandByPoint(ra);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ra),ra.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),fa.subVectors(this.max,da),aa.subVectors(e.a,da),oa.subVectors(e.b,da),sa.subVectors(e.c,da),ca.subVectors(oa,aa),la.subVectors(sa,oa),ua.subVectors(aa,sa);let t=[0,-ca.z,ca.y,0,-la.z,la.y,0,-ua.z,ua.y,ca.z,0,-ca.x,la.z,0,-la.x,ua.z,0,-ua.x,-ca.y,ca.x,0,-la.y,la.x,0,-ua.y,ua.x,0];return!ha(t,aa,oa,sa,fa)||(t=[1,0,0,0,1,0,0,0,1],!ha(t,aa,oa,sa,fa))?!1:(pa.crossVectors(ca,la),t=[pa.x,pa.y,pa.z],ha(t,aa,oa,sa,fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ra).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ra).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(na)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},na=[new J,new J,new J,new J,new J,new J,new J,new J],ra=new J,ia=new ta,aa=new J,oa=new J,sa=new J,ca=new J,la=new J,ua=new J,da=new J,fa=new J,pa=new J,ma=new J;function ha(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ma.fromArray(e,a);let o=i.x*Math.abs(ma.x)+i.y*Math.abs(ma.y)+i.z*Math.abs(ma.z),s=t.dot(ma),c=n.dot(ma),l=r.dot(ma);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ga=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),_a=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&W(`DataUtils.toHalfFloat(): Value out of range.`),e=K(e,-65504,65504),ga.floatView[0]=e;let t=ga.uint32View[0],n=t>>23&511;return ga.baseTable[n]+((t&8388607)>>ga.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return ga.uint32View[0]=ga.mantissaTable[ga.offsetTable[t]+(e&1023)]+ga.exponentTable[t],ga.floatView[0]}(e)}},va=new J,ya=new q,ba=0,xa=class extends St{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ba++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ft,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:an(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXYZ(t,va.x,va.y,va.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix4(e),this.setXYZ(t,va.x,va.y,va.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyNormalMatrix(e),this.setXYZ(t,va.x,va.y,va.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.transformDirection(e),this.setXYZ(t,va.x,va.y,va.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?on(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?sn(e,this.array):Math.round(e*t)}},Sa=class extends xa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ca=class extends xa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},wa=class extends xa{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ta=new ta,Ea=new J,eo=new J,to=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ta.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ea,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(eo)),this.expandByPoint(Ea.copy(e.center).sub(eo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},no=0,ro=new ir,io=new ii,ao=new J,oo=new ta,so=new ta,co=new J,lo=class e extends St{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:no++}),this.uuid=en(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ca:Sa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Y().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ro.makeRotationFromQuaternion(e),this.applyMatrix4(ro),this}rotateX(e){return ro.makeRotationX(e),this.applyMatrix4(ro),this}rotateY(e){return ro.makeRotationY(e),this.applyMatrix4(ro),this}rotateZ(e){return ro.makeRotationZ(e),this.applyMatrix4(ro),this}translate(e,t,n){return ro.makeTranslation(e,t,n),this.applyMatrix4(ro),this}scale(e,t,n){return ro.makeScale(e,t,n),this.applyMatrix4(ro),this}lookAt(e){return io.lookAt(e),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new wa(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ta);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];oo.setFromBufferAttribute(n),this.morphTargetsRelative?(co.addVectors(this.boundingBox.min,oo.min),this.boundingBox.expandByPoint(co),co.addVectors(this.boundingBox.max,oo.max),this.boundingBox.expandByPoint(co)):(this.boundingBox.expandByPoint(oo.min),this.boundingBox.expandByPoint(oo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new to);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(oo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];so.setFromBufferAttribute(n),this.morphTargetsRelative?(co.addVectors(oo.min,so.min),oo.expandByPoint(co),co.addVectors(oo.max,so.max),oo.expandByPoint(co)):(oo.expandByPoint(so.min),oo.expandByPoint(so.max))}oo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)co.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(co));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)co.fromBufferAttribute(a,t),o&&(ao.fromBufferAttribute(e,t),co.add(ao)),r=Math.max(r,n.distanceToSquared(co))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new xa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new xa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)co.fromBufferAttribute(e,t),co.normalize(),e.setXYZ(t,co.x,co.y,co.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new xa(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},uo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ft,this.updateRanges=[],this.version=0,this.uuid=en()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function fo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=en()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var po=new J,mo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:an(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix4(e),this.setXYZ(t,po.x,po.y,po.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyNormalMatrix(e),this.setXYZ(t,po.x,po.y,po.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.transformDirection(e),this.setXYZ(t,po.x,po.y,po.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){vt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new xa(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?on(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?sn(e,this.data.array):Math.round(e*t)}},ho=new J,go=new J,_o=new Y,vo=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ho.subVectors(n,t).cross(go.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ho),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_o.getNormalMatrix(e),r=this.coplanarPoint(ho).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yo=0,bo=class extends St{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=en(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dt,this.stencilZFail=dt,this.stencilZPass=dt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new vo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},xo=new J,So=new J,Co=new J,wo=new J,e=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xo.copy(this.origin).addScaledVector(this.direction,t),xo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){So.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),wo.copy(this.origin).sub(So);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Co),o=wo.dot(this.direction),s=-wo.dot(Co),c=wo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(So).addScaledVector(Co,d),f}intersectSphere(e,t){if(e.radius<0)return null;xo.subVectors(e.center,this.origin);let n=xo.dot(this.direction),r=xo.dot(xo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,z=k-F*A,B=j-P*N,V=M-F*N,te=B*z-V*ee,ne=L*V-R*B,re=ee*R-z*L;if(r){if(te<0||ne<0||re<0)return null}else if((te<0||ne<0||re<0)&&(te>0||ne>0||re>0))return null;let ie=te+ne+re;if(ie===0)return null;let ae=I*(te*D+ne*A+re*N);return(ie>0?ae<0:ae>0)?null:this.at(ae/ie,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Eo=class extends bo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},es=new ir,ts=new e,ns=new to,rs=new J,is=new J,as=new J,os=new J,ss=new J,cs=new J,ls=new J,us=new J,ds=class extends ii{constructor(e=new lo,t=new Eo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){cs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ss.fromBufferAttribute(s,e),a?cs.addScaledVector(ss,r):cs.addScaledVector(ss.sub(t),r))}t.add(cs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere),ns.applyMatrix4(i),ts.copy(e.ray).recast(e.near),ns.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ns,rs)===null||ts.origin.distanceToSquared(rs)>(e.far-e.near)**2)||(es.copy(i).invert(),ts.copy(e.ray).applyMatrix4(es),(n.boundingBox===null||ts.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=fs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=fs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=fs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=fs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,is),e.getVertexPosition(c,as),e.getVertexPosition(l,os);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;us.copy(s),us.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(us);return c<n.near||c>n.far?null:{distance:c,point:us.clone(),object:e}}(e,t,n,r,is,as,os,ls);if(u){let e=new J;ea.getBarycoord(ls,is,as,os,e),i&&(u.uv=ea.getInterpolatedAttribute(i,s,c,l,e,new q)),a&&(u.uv1=ea.getInterpolatedAttribute(a,s,c,l,e,new q)),o&&(u.normal=ea.getInterpolatedAttribute(o,s,c,l,e,new J),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new J,materialIndex:0};ea.getNormal(is,as,os,t.normal),u.face=t,u.barycoord=e}return u}var ps=class extends Tn{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ms=class extends xa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new to,gs=new q(.5,.5),_s=new J,vs=class{constructor(e=new vo,t=new vo,n=new vo,r=new vo,i=new vo,a=new vo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ht,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){return hs.center.set(0,0,0),hs.radius=.7071067811865476+gs.distanceTo(e.center),hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_s.x=r.normal.x>0?e.max.x:e.min.x,_s.y=r.normal.y>0?e.max.y:e.min.y,_s.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_s)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ys=new ir,bs=class e{constructor(){this.coordinateSystem=ht,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ys.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vs),n[e].setFromProjectionMatrix(ys,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vs),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},xs=class extends bo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new X(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ss=new ir,Cs=new e,ws=new to,Ts=new J,Es=class extends ii{constructor(e=new lo,t=new xs){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(r),ws.radius+=i,e.ray.intersectsSphere(ws)===!1)return;Ss.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Ss);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ts.fromBufferAttribute(l,n),ec(Ts,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ts.fromBufferAttribute(l,a),ec(Ts,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ec(e,t,n,r,i,a,o){let s=Cs.distanceSqToPoint(e);if(s<n){let n=new J;Cs.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tc=class extends Tn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=a,this.minFilter=a,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new xn(Object.assign({},e.image)),this}},nc=class extends Tn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rc=class extends Tn{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ic=class extends rc{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ac=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oc=class e extends lo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new wa(c,3)),this.setAttribute(`normal`,new wa(l,3)),this.setAttribute(`uv`,new wa(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sc=class e extends lo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new wa(u,3)),this.setAttribute(`normal`,new wa(d,3)),this.setAttribute(`uv`,new wa(f,2));function _(n){let i=p,a=new q,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){W(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new q:new J);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,r=[],i=[],a=[],o=new J,s=new ir;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new J)}i[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(K(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(K(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lc=class extends cc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new q){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends lc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var fc=new J,pc=new J,mc=new n,hc=new n,gc=new n,_c=class extends cc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new J){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(pc.subVectors(n[0],n[1]).add(n[0]),s=pc);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(fc.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=fc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),mc.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),hc.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),gc.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(mc.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),hc.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),gc.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(mc.calc(o),hc.calc(o),gc.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vc(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function yc(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function bc(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var r=class extends cc{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bc(e,n.x,r.x,i.x,a.x),bc(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sc=class extends cc{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bc(e,n.x,r.x,i.x,a.x),bc(e,n.y,r.y,i.y,a.y),bc(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cc=class extends cc{constructor(e=new q,t=new q){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new q){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends cc{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new J){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tc=class extends cc{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2;return t.set(yc(e,n.x,r.x,i.x),yc(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends cc{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2;return t.set(yc(e,n.x,r.x,i.x),yc(e,n.y,r.y,i.y),yc(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:_c,CubicBezierCurve:r,CubicBezierCurve3:Sc,EllipseCurve:lc,LineCurve:Cc,LineCurve3:wc,QuadraticBezierCurve:Tc,QuadraticBezierCurve3:Ec,SplineCurve:class extends cc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new q){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(vc(a,o.x,s.x,c.x,l.x),vc(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this}}}),tl=class e extends lo{constructor(e=[new q(0,-.5),new q(.5,0),new q(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=K(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new J,d=new q,f=new J,p=new J,m=new J,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new wa(a,3)),this.setAttribute(`uv`,new wa(o,2)),this.setAttribute(`normal`,new wa(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},nl=class e extends lo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new wa(p,3)),this.setAttribute(`normal`,new wa(m,3)),this.setAttribute(`uv`,new wa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},rl=class e extends lo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new J,f=new J,p=new J;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new wa(c,3)),this.setAttribute(`normal`,new wa(l,3)),this.setAttribute(`uv`,new wa(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},il=class e extends lo{constructor(e=new Ec(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new J,s=new J,c=new q,l=new J,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new wa(u,3)),this.setAttribute(`normal`,new wa(d,3)),this.setAttribute(`uv`,new wa(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new el[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function al(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(sl(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(sl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ol(e){let t={};for(let n=0;n<e.length;n++){let r=al(e[n]);for(let e in r)t[e]=r[e]}return t}function sl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:hn.workingColorSpace}var ll={clone:al,merge:ol},ul=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fl=class extends bo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ul,this.fragmentShader=dl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=al(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new En().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ir().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pl=class extends fl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ml=class extends bo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new X(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hl=class extends ml{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return K(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new X(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new X(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new X(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},gl=class extends bo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ot,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_l=class extends bo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function yl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var bl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},xl=class extends bl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:it,endingEnd:it}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case at:i=e,o=2*t-n;break;case U:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case at:a=e,s=2*n-t;break;case U:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Sl=class extends bl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Cl=class extends bl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wl=class extends bl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=eu(n,t,g,y,r);i[p]=Tl(x,o,_,b,m)}return i}};function Tl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function El(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function eu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Tl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=El(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var tu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vl(t,this.TimeBufferType),this.values=vl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vl(e.times,Array),values:vl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),yl(e.settings)&&(n.settings={inTangents:vl(e.settings.inTangents,Array),outTangents:vl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case tt:t=this.InterpolantFactoryMethodDiscrete;break;case nt:t=this.InterpolantFactoryMethodLinear;break;case H:t=this.InterpolantFactoryMethodSmooth;break;case rt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tt;case this.InterpolantFactoryMethodLinear:return nt;case this.InterpolantFactoryMethodSmooth:return H;case this.InterpolantFactoryMethodBezier:return rt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;yl(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;yl(this.settings)&&(ru(this.settings.inTangents,e),ru(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===H,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,yl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function nu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ru(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}tu.prototype.ValueTypeName=``,tu.prototype.TimeBufferType=Float32Array,tu.prototype.ValueBufferType=Float32Array,tu.prototype.DefaultInterpolation=nt;var iu=class extends tu{constructor(e,t,n){super(e,t,n)}};iu.prototype.ValueTypeName=`bool`,iu.prototype.ValueBufferType=Array,iu.prototype.DefaultInterpolation=tt,iu.prototype.InterpolantFactoryMethodLinear=void 0,iu.prototype.InterpolantFactoryMethodSmooth=void 0;var au=class extends tu{constructor(e,t,n,r){super(e,t,n,r)}};au.prototype.ValueTypeName=`color`;var ou=class extends tu{constructor(e,t,n,r){super(e,t,n,r)}};ou.prototype.ValueTypeName=`number`;var su=class extends bl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ln.slerpFlat(i,0,a,c-o,a,c,s);return i}},cu=class extends tu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new su(this.times,this.values,this.getValueSize(),e)}};cu.prototype.ValueTypeName=`quaternion`,cu.prototype.InterpolantFactoryMethodSmooth=void 0;var lu=class extends tu{constructor(e,t,n){super(e,t,n)}};lu.prototype.ValueTypeName=`string`,lu.prototype.ValueBufferType=Array,lu.prototype.DefaultInterpolation=tt,lu.prototype.InterpolantFactoryMethodLinear=void 0,lu.prototype.InterpolantFactoryMethodSmooth=void 0;var uu=class extends tu{constructor(e,t,n,r){super(e,t,n,r)}};uu.prototype.ValueTypeName=`vector`;var du=class extends ii{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fu=class extends du{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},pu=new ir,mu=new J,hu=new J,gu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new ir,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new En(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mu.setFromMatrixPosition(e.matrixWorld),t.position.copy(mu),hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){pu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_u=new J,vu=new ln,yu=new J,bu=class extends ii{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ir,this.projectionMatrix=new ir,this.projectionMatrixInverse=new ir,this.coordinateSystem=ht,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_u,vu,yu),yu.x===1&&yu.y===1&&yu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_u,vu,yu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(_u,vu,yu),yu.x===1&&yu.y===1&&yu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_u,vu,yu.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xu=new J,Su=new q,Cu=new q,wu=class extends bu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Et*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Et*2*Math.atan(Math.tan(Tt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xu.x,xu.y).multiplyScalar(-e/xu.z),xu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xu.x,xu.y).multiplyScalar(-e/xu.z)}getViewSize(e,t){return this.getViewBounds(e,Su,Cu),t.subVectors(Cu,Su)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tu=class extends gu{constructor(){super(new wu(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Et*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Eu=class extends du{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.target=new ii,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Tu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ed=class extends bu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},td=class extends gu{constructor(){super(new ed(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nd=class extends du{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.target=new ii,this.shadow=new td}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},rd=class extends lo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},id=-90,ad=1,od=class extends ii{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wu(id,ad,e,t);r.layers=this.layers,this.add(r);let i=new wu(id,ad,e,t);i.layers=this.layers,this.add(i);let a=new wu(id,ad,e,t);a.layers=this.layers,this.add(a);let o=new wu(id,ad,e,t);o.layers=this.layers,this.add(o);let s=new wu(id,ad,e,t);s.layers=this.layers,this.add(s);let c=new wu(id,ad,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sd=class extends wu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},cd=RegExp(`[\\[\\]\\.:\\/]`,`g`),ld=`[^\\[\\]\\.:\\/]`,ud=`((?:WC+[\\/:])*)`.replace(`WC`,ld),dd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ld),fd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ld),pd=RegExp(`^`+ud+`([^\\[\\]:\\/]+)?`+dd+fd+`$`),md=[`material`,`materials`,`bones`,`map`],hd=class{constructor(e,t,n){let r=n||gd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(cd,``)}static parseTrackName(e){let t=pd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);md.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gd.Composite=hd,gd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gd.prototype.GetterByBindingType=[gd.prototype._getValue_direct,gd.prototype._getValue_array,gd.prototype._getValue_arrayElement,gd.prototype._getValue_toArray],gd.prototype.SetterByBindingTypeAndVersioning=[[gd.prototype._setValue_direct,gd.prototype._setValue_direct_setNeedsUpdate,gd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gd.prototype._setValue_array,gd.prototype._setValue_array_setNeedsUpdate,gd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gd.prototype._setValue_arrayElement,gd.prototype._setValue_arrayElement_setNeedsUpdate,gd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gd.prototype._setValue_fromArray,gd.prototype._setValue_fromArray_setNeedsUpdate,gd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _d=class extends uo{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},vd=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=K(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(K(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var yd=new q,bd=class{constructor(e=new q(1/0,1/0),t=new q(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yd).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},xd=class extends St{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Sd(e,t,n,r){let i=function(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case j:case M:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case N:return e*t*4/i.components*i.byteLength;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ee:case B:return Math.max(e,16)*Math.max(t,8)/4;case R:case z:return Math.max(e,8)*Math.max(t,8)/2;case V:case te:case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case ae:case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ce:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ue:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case fe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ye:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case xe:case Se:case Ce:return Math.ceil(e/4)*Math.ceil(t/4)*16;case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Cd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function wd(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var Td={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Z={common:{diffuse:{value:new X(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new X(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new X(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},Ed={basic:{uniforms:ol([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:Td.meshbasic_vert,fragmentShader:Td.meshbasic_frag},lambert:{uniforms:ol([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:Td.meshlambert_vert,fragmentShader:Td.meshlambert_frag},phong:{uniforms:ol([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Td.meshphong_vert,fragmentShader:Td.meshphong_frag},standard:{uniforms:ol([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Td.meshphysical_vert,fragmentShader:Td.meshphysical_frag},toon:{uniforms:ol([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new X(0)}}]),vertexShader:Td.meshtoon_vert,fragmentShader:Td.meshtoon_frag},matcap:{uniforms:ol([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:Td.meshmatcap_vert,fragmentShader:Td.meshmatcap_frag},points:{uniforms:ol([Z.points,Z.fog]),vertexShader:Td.points_vert,fragmentShader:Td.points_frag},dashed:{uniforms:ol([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Td.linedashed_vert,fragmentShader:Td.linedashed_frag},depth:{uniforms:ol([Z.common,Z.displacementmap]),vertexShader:Td.depth_vert,fragmentShader:Td.depth_frag},normal:{uniforms:ol([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:Td.meshnormal_vert,fragmentShader:Td.meshnormal_frag},sprite:{uniforms:ol([Z.sprite,Z.fog]),vertexShader:Td.sprite_vert,fragmentShader:Td.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Td.background_vert,fragmentShader:Td.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:Td.backgroundCube_vert,fragmentShader:Td.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Td.cube_vert,fragmentShader:Td.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Td.equirect_vert,fragmentShader:Td.equirect_frag},distance:{uniforms:ol([Z.common,Z.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Td.distance_vert,fragmentShader:Td.distance_frag},shadow:{uniforms:ol([Z.lights,Z.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:Td.shadow_vert,fragmentShader:Td.shadow_frag}};Ed.physical={uniforms:ol([Ed.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Y},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:Td.meshphysical_vert,fragmentShader:Td.meshphysical_frag};var ef={r:0,b:0,g:0},tf=new ir,nf=new Y;nf.set(-1,0,0,0,1,0,0,0,1);function rf(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(ef,cl(e)),n.buffers.color.setClear(ef.r,ef.g,ef.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ds(new oc(1,1,1),new fl({name:`BackgroundCubeMaterial`,uniforms:al(Ed.backgroundCube.uniforms),vertexShader:Ed.backgroundCube.vertexShader,fragmentShader:Ed.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nf),l.material.toneMapped=hn.getTransfer(i.colorSpace)!==ut,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ds(new nl(2,2),new fl({name:`BackgroundMaterial`,uniforms:al(Ed.background.uniforms),vertexShader:Ed.background.vertexShader,fragmentShader:Ed.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=hn.getTransfer(i.colorSpace)!==ut,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function af(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function of(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sf(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function cf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vo,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lf=class extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new oc(5,5,5),i=new fl({name:`CubemapFromEquirect`,uniforms:al(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ds(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new od(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},uf=256,df=3,ff=20,pf=256,mf=16,hf=3,gf=new J,_f=new X,vf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new od(1,10,null),this._boxMesh=new ds(new oc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_f));let h=new od(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uf,rn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yf(e,!1,!1),n=Math.log2(e)-df;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pf}u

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
	`),this._integrationMaterial=bf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mf}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mf);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hf)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(pf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ff}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function yf(e,t,n){return new lf(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:ct,depthBuffer:n})}function bf(e,t,n){return new fl({name:e,uniforms:t,vertexShader:Td.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xf(){return bf(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Sf(){return bf(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new vf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new lf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function wf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&bt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Tf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ca:Sa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Ef(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ep(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}}}function tp(e,t,n){let r=new WeakMap,i=new En;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new nr(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new q(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function np(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var rp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ip(e,t,n,r,i,a){let o=new tr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new lo;u.setAttribute(`position`,new wa([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new wa([0,2,0,0,2,0],2));let d=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ds(u,d),p=new ed(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new tr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new tr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new rc(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},hn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=rp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ap=new Tn,op=new rc(1,1),sp=new ic(1),cp=new nr,lp=new rr,up=new nc,dp=[],fp=[],pp=new Float32Array(16),mp=new Float32Array(9),hp=new Float32Array(4);function gp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=dp[i];if(a===void 0&&(a=new Float32Array(i),dp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _p(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function yp(e,t){let n=fp[t];n===void 0&&(n=new Int32Array(t),fp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function bp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_p(n,t))return;e.uniform2fv(this.addr,t),vp(n,t)}}function Sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_p(n,t))return;e.uniform3fv(this.addr,t),vp(n,t)}}function Cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_p(n,t))return;e.uniform4fv(this.addr,t),vp(n,t)}}function wp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_p(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vp(n,t)}else{if(_p(n,r))return;hp.set(r),e.uniformMatrix2fv(this.addr,!1,hp),vp(n,r)}}function Tp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_p(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vp(n,t)}else{if(_p(n,r))return;mp.set(r),e.uniformMatrix3fv(this.addr,!1,mp),vp(n,r)}}function Ep(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_p(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vp(n,t)}else{if(_p(n,r))return;pp.set(r),e.uniformMatrix4fv(this.addr,!1,pp),vp(n,r)}}function em(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_p(n,t))return;e.uniform2iv(this.addr,t),vp(n,t)}}function nm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_p(n,t))return;e.uniform3iv(this.addr,t),vp(n,t)}}function rm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_p(n,t))return;e.uniform4iv(this.addr,t),vp(n,t)}}function im(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_p(n,t))return;e.uniform2uiv(this.addr,t),vp(n,t)}}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_p(n,t))return;e.uniform3uiv(this.addr,t),vp(n,t)}}function sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_p(n,t))return;e.uniform4uiv(this.addr,t),vp(n,t)}}function cm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function lm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?cm(op):ap,n.setTexture2D(t||a,i)}function um(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lp,i)}function dm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?cm(sp):up,n.setTextureCube(t||a,i)}function fm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cp,i)}function pm(e,t){e.uniform1fv(this.addr,t)}function mm(e,t){let n=gp(t,this.size,2);e.uniform2fv(this.addr,n)}function hm(e,t){let n=gp(t,this.size,3);e.uniform3fv(this.addr,n)}function gm(e,t){let n=gp(t,this.size,4);e.uniform4fv(this.addr,n)}function _m(e,t){let n=gp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vm(e,t){let n=gp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ym(e,t){let n=gp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bm(e,t){e.uniform1iv(this.addr,t)}function xm(e,t){e.uniform2iv(this.addr,t)}function Sm(e,t){e.uniform3iv(this.addr,t)}function Cm(e,t){e.uniform4iv(this.addr,t)}function wm(e,t){e.uniform1uiv(this.addr,t)}function Tm(e,t){e.uniform2uiv(this.addr,t)}function Em(e,t){e.uniform3uiv(this.addr,t)}function eh(e,t){e.uniform4uiv(this.addr,t)}function th(e,t,n){let r=this.cache,i=t.length,a=yp(n,i),o;_p(r,a)||(e.uniform1iv(this.addr,a),vp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?cm(op):ap;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function nh(e,t,n){let r=this.cache,i=t.length,a=yp(n,i);_p(r,a)||(e.uniform1iv(this.addr,a),vp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lp,a[e])}function rh(e,t,n){let r=this.cache,i=t.length,a=yp(n,i),o;_p(r,a)||(e.uniform1iv(this.addr,a),vp(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?cm(sp):up;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ih(e,t,n){let r=this.cache,i=t.length,a=yp(n,i);_p(r,a)||(e.uniform1iv(this.addr,a),vp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cp,a[e])}var ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return bp;case 35664:return xp;case 35665:return Sp;case 35666:return Cp;case 35674:return wp;case 35675:return Tp;case 35676:return Ep;case 5124:case 35670:return em;case 35667:case 35671:return tm;case 35668:case 35672:return nm;case 35669:case 35673:return rm;case 5125:return im;case 36294:return am;case 36295:return om;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return fm}}(t.type)}},oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return pm;case 35664:return mm;case 35665:return hm;case 35666:return gm;case 35674:return _m;case 35675:return vm;case 35676:return ym;case 5124:case 35670:return bm;case 35667:case 35671:return xm;case 35668:case 35672:return Sm;case 35669:case 35673:return Cm;case 5125:return wm;case 36294:return Tm;case 36295:return Em;case 36296:return eh;case 35678:case 36198:case 36298:case 36306:case 35682:return th;case 35679:case 36299:case 36307:return nh;case 35680:case 36300:case 36308:case 36293:return rh;case 36289:case 36303:case 36311:case 36292:return ih}}(t.type)}},sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ch=/(\w+)(\])?(\[|\.)?/g;function lh(e,t){e.seq.push(t),e.map[t.id]=t}function uh(e,t,n){let r=e.name,i=r.length;for(ch.lastIndex=0;;){let a=ch.exec(r),o=ch.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){lh(n,l===void 0?new ah(s,e,t):new oh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new sh(s),lh(n,e)),n=e}}}var dh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);uh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ph=37297,mh=0,hh=new Y;function gh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var _h={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},vh=new J;function yh(e){return e!==``}function bh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(e){return e.replace(Sh,wh)}function wh(e,t){let n=Td[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ch(n)}var Th=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(e){return e.replace(Th,eg)}function eg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function tg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ng={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},rg={302:`ENVMAP_MODE_REFRACTION`},ig={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ag(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ng[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:rg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ig[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yh).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yh).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yh).join(`
`)).length>0&&(g+=`
`)):(h=[tg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yh).join(`
`),g=[tg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Td.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=_h[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Td.colorspace_pars_fragment,function(e,t){let n=function(e){hn._getMatrix(hh,hn.workingColorSpace,e);let t=`mat3( ${hh.elements.map(e=>e.toFixed(4))} )`;switch(hn.getTransfer(e)){case lt:return[t,`LinearTransferOETF`];case ut:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(hn.getLuminanceCoefficients(vh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${vh.x.toFixed(4)}, ${vh.y.toFixed(4)}, ${vh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yh).join(`
`)),o=Ch(o),o=bh(o,n),o=xh(o,n),s=Ch(s),s=bh(s,n),s=xh(s,n),o=Eh(o),s=Eh(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=fh(i,i.VERTEX_SHADER,v),x=fh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=gh(i,b,`vertex`),n=gh(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new dh(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ph)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var og=0,sg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cg(e),t.set(e,n)),n}},cg=class{constructor(e){this.id=og++,this.code=e,this.usedTimes=0}};function lg(e,t,n,r,i,a){let o=new hr,s=new sg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Ed[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,ee=!!i.aoMap,z=!!i.lightMap,B=!!i.bumpMap&&i.wireframe===!1,V=!!i.normalMap,te=!!i.displacementMap,ne=!!i.emissiveMap,re=!!i.metalnessMap,ie=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,le=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=ae&&!!i.anisotropyMap,me=oe&&!!i.clearcoatMap,he=oe&&!!i.clearcoatNormalMap,ge=oe&&!!i.clearcoatRoughnessMap,_e=se&&!!i.diffuseRoughnessMap,ve=ue&&!!i.iridescenceMap,ye=ue&&!!i.iridescenceThicknessMap,be=de&&!!i.sheenColorMap,xe=de&&!!i.sheenRoughnessMap,Se=!!i.specularMap,Ce=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=fe&&!!i.transmissionMap,Ee=fe&&!!i.thicknessMap,et=!!i.gradientMap,tt=!!i.alphaMap,nt=i.alphaTest>0,H=!!i.alphaHash,rt=!!i.extensions,it=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(it=e.toneMapping);let at=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,U={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:hn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?at.length-1:null,envMapSize:R?at[0].width:null,aoMap:ee,lightMap:z,bumpMap:B,normalMap:V,displacementMap:te,emissiveMap:ne,normalMapObjectSpace:V&&i.normalMapType===1,normalMapTangentSpace:V&&i.normalMapType===0,packedNormalMap:V&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:re,roughnessMap:ie,anisotropy:ae,anisotropyMap:pe,clearcoat:oe,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:se,diffuseRoughnessMap:_e,dispersion:ce,retroreflection:le,iridescence:ue,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:de,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:fe,transmissionMap:Te,thicknessMap:Ee,gradientMap:et,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:tt,alphaTest:nt,alphaHash:H,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ee&&p(i.aoMap.channel),lightMapUv:z&&p(i.lightMap.channel),bumpMapUv:B&&p(i.bumpMap.channel),normalMapUv:V&&p(i.normalMap.channel),displacementMapUv:te&&p(i.displacementMap.channel),emissiveMapUv:ne&&p(i.emissiveMap.channel),metalnessMapUv:re&&p(i.metalnessMap.channel),roughnessMapUv:ie&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(i.sheenRoughnessMap.channel),specularMapUv:Se&&p(i.specularMap.channel),specularColorMapUv:Ce&&p(i.specularColorMap.channel),specularIntensityMapUv:we&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:tt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(V||ae),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||tt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&V===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&hn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ne&&i.emissiveMap.isVideoTexture===!0&&hn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:rt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(rt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return U.vertexUv1s=c.has(1),U.vertexUv2s=c.has(2),U.vertexUv3s=c.has(3),c.clear(),U},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Ed[t];n=ll.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ag(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ug(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function dg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||dg),r.length>1&&r.sort(t||fg),i.length>1&&i.sort(t||fg)}}}function mg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new pg,e.set(t,[i])):n>=r.length?(i=new pg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function hg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new X};break;case`SpotLight`:n={position:new J,direction:new J,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}var gg=0;function _g(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vg(e){let t=new hg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new J);let i=new J,a=new ir,o=new ir;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(_g);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=gg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function yg(e){let t=new vg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function bg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yg(e),t.set(n,[a])):r>=i.length?(a=new yg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
}`,Cg=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],wg=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Tg=new ir,Eg=new J,e_=new J;function t_(e,t,n){let r=new vs,i=new q,o=new q,s=new En,l=new gl,u=new _l,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new fl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:xg,fragmentShader:Sg}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new lo;y.setAttribute(`position`,new xa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ds(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){W(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new tr(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new rc(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new lf(i.x),p.map.depthTexture=new ic(i.x,g)):(p.map=new tr(i.x,i.y),p.map.depthTexture=new rc(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Eg.setFromMatrixPosition(d.matrixWorld),e.position.copy(Eg),e_.copy(e.position),e_.add(Cg[t]),e.up.copy(wg[t]),e.lookAt(e_),e.updateMatrixWorld(),n.makeTranslation(-Eg.x,-Eg.y,-Eg.z),Tg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Tg,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new tr(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function n_(e,t){let n=new function(){let t=!1,n=new En,r=null,i=new En(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?B(e.DEPTH_TEST):V(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=xt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?B(e.STENCIL_TEST):V(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new En().fromArray(F),R=new En().fromArray(I);function ee(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let z={};z[e.TEXTURE_2D]=ee(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),B(e.DEPTH_TEST),r.setFunc(3),ie(!1),ae(1),B(e.CULL_FACE),re(0);function B(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function V(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let te={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};te[103]=e.MIN,te[104]=e.MAX;let ne={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function re(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(V(e.BLEND),p=!1);else if(p===!1&&(B(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(te[n],te[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ne[r],ne[i],ne[o],ne[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ie(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ae(t){t===0?V(e.CULL_FACE):(B(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function oe(t,n,i){t?(B(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):V(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:B,disable:V,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:re,setMaterial:function(t,a){t.side===2?V(e.CULL_FACE):B(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ie(o),t.blending===1&&t.transparent===!1?re(0):re(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),oe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?B(e.SAMPLE_ALPHA_TO_COVERAGE):V(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ie,setCullFace:ae,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:oe,setScissorTest:function(t){t?B(e.SCISSOR_TEST):V(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||z[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function r_(e,t,n,r,d,f,p){let m=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new q,_=new WeakMap,v=new Set,y,b=new WeakMap,x=new Set,S=new FinalizationRegistry(e=>x.delete(e)),C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):gt(`canvas`)}function T(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);y===void 0&&(y=w(n,a));let o=t?w(n,a):y;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?lt:hn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);r.get(e).__ref=t,x.add(t),S.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(x.delete(t),S.unregister(t))}function F(e){L(e.target)}function I(e){R(e.target)}function L(e){e.removeEventListener(`dispose`,F),P(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=b.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&b.delete(n)}r.remove(e)}(e),e.isVideoTexture&&_.delete(e),e.isHTMLTexture&&v.delete(e)}function R(t){t.removeEventListener(`dispose`,I),P(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&L(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),p.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=b.get(i);delete a[n.__cacheKey],p.memory.textures--}let z=0;function B(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=p.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function V(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ae(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=hn.getPrimaries(hn.workingColorSpace),r=i.colorSpace===``?null:hn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=T(i.image[e],!0,d.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=he(i,m[e]);let h=m[0],g=f.convert(i.format,i.colorSpace),_=f.convert(i.type),v=A(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=M(i,h),C;if(ie(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=j(i.format===O,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(i)&&i.mipmapsAutoUpdate===!0&&D(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[dc]:e.REPEAT,[xc]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},ne={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,te[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,d.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,F),N(n));let i=n.source,a=b.get(i);a===void 0&&(a={},b.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},p.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ae(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=hn.getPrimaries(hn.workingColorSpace),r=i.colorSpace===``?null:hn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=T(i.image,!1,d.maxTextureSize);t=he(i,t);let r=f.convert(i.format,i.colorSpace),u=f.convert(i.type),p=A(i.internalFormat,r,u,i.normalized,i.colorSpace,i.isVideoTexture);ie(o,i);let m,h=i.mipmaps,g=i.isVideoTexture!==!0,_=l.__version===void 0||s===!0,y=c.dataReady,b=M(i,t);if(i.isDepthTexture)p=j(i.format===O,i.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,u,null));else if(i.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,u,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,u,m.data);i.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,u)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,u,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(g){if(y){if(i.layerUpdates.size>0){let t=Sd(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,u,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,u,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,u,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,u,m.data):r===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=Sd(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,u,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,u,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,u,t.data)}else if(i.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,u,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,u,t.data);else if(i.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,u,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),v.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of v)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=ge(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,u,m):n.texImage2D(e.TEXTURE_2D,t,p,r,u,m);i.generateMipmaps=!1}else if(g){if(_){let r=ge(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,u,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,u,t);E(i)&&i.mipmapsAutoUpdate===!0&&D(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ce(t,i,a,o,s,c){let l=f.convert(a.format,a.colorSpace),u=f.convert(a.type),d=A(a.internalFormat,l,u,a.normalized,a.colorSpace),p=r.get(i),h=r.get(a);if(h.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,pe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=f.convert(a.format,a.colorSpace),s=f.convert(a.type),c=A(a.internalFormat,o,s,a.normalized,a.colorSpace);me(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?V(i.depthTexture,0):B(i.depthTexture,0);let l=s.__webglTexture,u=pe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)me(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(d.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(hn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=z;return e>=d.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),z+=1,e},this.resetTextureUnits=function(){z=0},this.getTextureUnits=function(){return z},this.setTextureUnits=function(e){z=e},this.setTexture2D=B,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=V,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,I),N(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,p.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),p.memory.textures++)}if(t.samples>0&&me(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=A(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),le(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)?D(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ie(l,o),ce(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),E(o)&&D(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)?D(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),h===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&h){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=function(){for(let e of x){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?R(t):L(t))}x.clear(),v.clear()}}function i_(e,t){return{convert:function(n,r=``){let i,a=hn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var a_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`,s_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ac(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fl({vertexShader:a_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ds(new nl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},c_=class extends St{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new s_,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new q,k=null,A=null,j=new wu;j.viewport=new En;let M=new wu;M.viewport=new En;let N=[j,M],P=new sd,F=null,I=null;function L(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,V.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function z(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new si,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new si,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new si,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new tr(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new rc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new tr(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),V.setContext(r),V.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;z(P,i);for(let e=0;e<a.length;e++)z(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Et*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let B=null,V=new Cd;V.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new wu,o.layers.enable(n),o.viewport=new En,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ac,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}B&&B(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){B=e},this.dispose=function(){}}},l_=new ir,u_=new Y;u_.set(-1,0,0,0,1,0,0,0,1);function d_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(u_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function f_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var p_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),m_=null,h_=class{constructor(e={}){let{canvas:t=function(){let e=gt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:_=d}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=_,w=new Set([N,M,A]),T=new Set([d,g,m,x,y,b]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[]},k=null,P=null,F=[],I=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,ee=!1,z=null,B=null,V=null,te=null;this._outputColorSpace=st;let ne=0,re=0,ie=null,ae=-1,oe=null,se=new En,ce=new En,le=null,ue=new X(0),de=0,fe=t.width,pe=t.height,me=1,he=null,ge=null,_e=new En(0,0,fe,pe),ve=new En(0,0,fe,pe),ye=!1,be=new vs,xe=new bs,Se=!1,Ce=!1,we=new ir,Te=new J,Ee=new En,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function nt(){return ie===null?me:1}let H=n;function rt(e,n){return t.getContext(e,n)}let it,at,U,ot,ct,lt,ut,dt,ft,pt,mt,_t,yt,bt,xt,St,Ct,wt,Tt,Et,en,K,tn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,an,!1),t.addEventListener(`webglcontextrestored`,on,!1),t.addEventListener(`webglcontextcreationerror`,sn,!1),H===null){let t=`webgl2`;if((H=rt(t,e))===null)throw rt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nn()}catch(e){throw t.removeEventListener(`webglcontextlost`,an,!1),t.removeEventListener(`webglcontextrestored`,on,!1),t.removeEventListener(`webglcontextcreationerror`,sn,!1),G(`WebGLRenderer: `+e.message),e}function nn(){it=new wf(H),it.init(),en=new i_(H,it),at=new sf(H,it,e,en),U=new n_(H,it),at.reversedDepthBuffer&&h&&U.buffers.depth.setReversed(!0),B=H.createFramebuffer(),V=H.createFramebuffer(),te=H.createFramebuffer(),ot=new ep(H),ct=new ug,lt=new r_(H,it,U,ct,at,en,ot),ut=new Cf(R),dt=new wd(H),K=new af(H,dt),ft=new Tf(H,dt,ot,K),pt=new np(H,ft,dt,K,ot),wt=new tp(H,at,lt),xt=new cf(ct),mt=new lg(R,ut,it,at,K,xt),_t=new d_(R,ct),yt=new mg,bt=new bg(it),Ct=new rf(R,ut,U,pt,S,s),St=new t_(R,pt,at),tn=new f_(H,ot,at,U),Tt=new of(H,it,ot),Et=new Ef(H,it,ot),ot.programs=mt.programs,R.capabilities=at,R.extensions=it,R.properties=ct,R.renderLists=yt,R.shadowMap=St,R.state=U,R.info=ot}C!==1009&&(L=new ip(C,t.width,t.height,o,r,i));let rn=new c_(R,H);function an(e){e.preventDefault(),vt(`WebGLRenderer: Context Lost.`),ee=!0}function on(){vt(`WebGLRenderer: Context Restored.`),ee=!1;let e=ot.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;nn(),ot.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function sn(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function cn(e){let t=e.target;t.removeEventListener(`dispose`,cn),function(e){(function(e){let t=ct.get(e).programs;t!==void 0&&(t.forEach(function(e){mt.releaseProgram(e)}),e.isShaderMaterial&&mt.releaseShaderCache(e))})(e),ct.remove(e)}(t)}function q(e,t,n,r){z!==null&&e.isNodeMaterial&&z.setObject(r,e),Se===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yn(e,t,r),e.side=0,e.needsUpdate=!0,yn(e,t,r),e.side=2):yn(e,t,r)}this.xr=rn,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=it.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=it.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){rn.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}L.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),U.viewport(se.copy(_e).multiplyScalar(nt()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),U.scissor(ce.copy(ve).multiplyScalar(nt()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){U.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ie!==null){let t=ie.texture.format;e=w.has(t)}if(e){let e=ie.texture.type,t=T.has(e),n=Ct.getClearColor(),r=Ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,H.clearBufferuiv(H.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,H.clearBufferiv(H.COLOR,0,D))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),z=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,an,!1),t.removeEventListener(`webglcontextrestored`,on,!1),t.removeEventListener(`webglcontextcreationerror`,sn,!1),Ct.dispose(),yt.dispose(),bt.dispose(),lt.dispose(),ct.dispose(),ut.dispose(),pt.dispose(),ft.dispose(),K.dispose(),tn.dispose(),mt.dispose(),rn.dispose(),rn.removeEventListener(`sessionstart`,un),rn.removeEventListener(`sessionend`,dn),Y.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=et);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=et),lt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:hn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ut.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(g=R.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=_===void 0?0:_.length,b=ct.get(r),x=P.state.lights;if(Se===!0&&(Ce===!0||e!==oe)){let t=e===oe&&r.id===ae;xt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==xt.numPlanes||b.numIntersection!==xt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===vn(P.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=ct.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):yn(r,t,i),z&&r.isNodeMaterial&&z.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),A=b.uniforms;if(U.useProgram(w.program)&&(D=E=T=!0),r.id!==ae&&(ae=r.id,E=!0),T||oe!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(H,`projectionMatrix`,e.projectionMatrix),k.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(H,Te.setFromMatrixPosition(e.matrixWorld)),at.logarithmicDepthBuffer&&k.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(H,`sunShadowMap`,x.state.sunShadowMap,lt),x.state.directionalShadowMap.length>0&&k.setValue(H,`directionalShadowMap`,x.state.directionalShadowMap,lt),x.state.spotShadowMap.length>0&&k.setValue(H,`spotShadowMap`,x.state.spotShadowMap,lt),x.state.pointShadowMap.length>0&&k.setValue(H,`pointShadowMap`,x.state.pointShadowMap,lt)),i.isSkinnedMesh){k.setOptional(H,i,`bindMatrix`),k.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(H,`boneTexture`,e.boneTexture,lt))}i.isBatchedMesh&&(k.setOptional(H,i,`batchingTexture`),k.setValue(H,`batchingTexture`,i._matricesTexture,lt),k.setOptional(H,i,`batchingIdTexture`),k.setValue(H,`batchingIdTexture`,i._indirectTexture,lt),k.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(H,`batchingColorTexture`,i._colorsTexture,lt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&wt.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(m_===null&&(m_=new ps(p_,16,16,j,v),m_.name=`DFG_LUT`,m_.minFilter=c,m_.magFilter=c,m_.wrapS=xc,m_.wrapT=xc,m_.generateMipmaps=!1,m_.needsUpdate=!0),m_)),E){if(k.setValue(H,`toneMappingExposure`,R.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&_t.refreshFogUniforms(A,a),_t.refreshMaterialUniforms(A,r,me,pe,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}dh.upload(H,bn(b),A,lt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(dh.upload(H,bn(b),A,lt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(H,`center`,i.center),k.setValue(H,`modelViewMatrix`,i.modelViewMatrix),k.setValue(H,`normalMatrix`,i.normalMatrix),k.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tn.update(n,w),tn.bind(n,w)}}return w}(e,t,n,r,i);U.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=ft.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;K.setup(i,r,s,n,l);let g,_=Tt;if(l!==null&&(g=dt.get(l),(_=Et).setIndex(g)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*nt()),_.setMode(H.LINES)):_.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*nt()),i.isLineSegments?_.setMode(H.LINES):i.isLineLoop?_.setMode(H.LINE_LOOP):_.setMode(H.LINE_STRIP)}else i.isPoints?_.setMode(H.POINTS):i.isSprite&&_.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(it.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?dt.get(l).bytesPerElement:1,o=ct.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(p,h,t)}else _.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),z!==null&&z.renderStart(e,t,n),P=bt.get(n),P.init(t),I.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),z!==null&&z.updateLights(P.state.lightsArray),Ce=this.localClippingEnabled,(Se=xt.init(this.clippingPlanes,Ce))===!0&&xt.setGlobalState(this.clippingPlanes,t),z!==null&&St.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];q(o,n,t,e),r.add(o)}else q(i,n,t,e),r.add(i)}}),P=I.pop(),z!==null&&z.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ct.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}it.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ln=null;function un(){Y.stop()}function dn(){Y.start()}let Y=new Cd;function fn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=pt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=pt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&k.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)fn(i[e],t,n,r)}function pn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),Se===!0&&xt.setGlobalState(R.clippingPlanes,n),r&&U.viewport(se.copy(r)),i.length>0&&gn(i,t,n),a.length>0&&gn(a,t,n),o.length>0&&gn(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function mn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=it.has(`EXT_color_buffer_half_float`)||it.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new tr(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,at.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:hn.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||se;a.setSize(o.z*R.transmissionResolutionScale,o.w*R.transmissionResolutionScale);let s=R.getRenderTarget(),c=R.getActiveCubeFace(),l=R.getActiveMipmapLevel();R.setRenderTarget(a),R.getClearColor(ue),(de=R.getClearAlpha())<1&&R.setClearColor(0xffffff,.5),R.clear(),tt&&Ct.render(n);let f=R.toneMapping;R.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),Se===!0&&xt.setGlobalState(R.clippingPlanes,r),gn(e,n,r),lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a),it.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a))}R.setRenderTarget(s,c,l),R.setClearColor(ue,de),p!==void 0&&(r.viewport=p),R.toneMapping=f}function gn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){z!==null&&i.isNodeMaterial&&z.setObject(e,i),e.onBeforeRender(R,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(R,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=2):R.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(R,t,n,r,i,a)}function vn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yn(e,t,n){t.isScene!==!0&&(t=et);let r=ct.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=mt.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=mt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ut.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,cn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return xn(e,s),d}else s.uniforms=mt.getUniforms(e),z!==null&&e.isNodeMaterial&&z.build(e,n,s),e.onBeforeCompile(s,R),d=mt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),xn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vn(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=dh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function xn(e,t){let n=ct.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Sn(e){let t=ct.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=at.textureFormatReadable(e.format),t.__typeReadable=at.textureTypeReadable(e.type)),t}Y.setAnimationLoop(function(e){ln&&ln(e)}),typeof self<`u`&&Y.setContext(self),this.setAnimationLoop=function(e){ln=e,rn.setAnimationLoop(e),e===null?Y.stop():Y.start()},rn.addEventListener(`sessionstart`,un),rn.addEventListener(`sessionend`,dn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;z!==null&&z.renderStart(e,t);let n=rn.enabled===!0&&rn.isPresenting===!0,r=L!==null&&(ie===null||n)&&L.begin(R,ie);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rn.enabled===!0&&rn.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(rn.cameraAutoUpdate===!0&&rn.updateCamera(t),t=rn.getCamera()),e.isScene===!0&&e.onBeforeRender(R,e,t,ie),P=bt.get(e,I.length),P.init(t),P.state.textureUnits=lt.getTextureUnits(),I.push(P),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(we,ht,t.reversedDepth),Ce=this.localClippingEnabled,Se=xt.init(this.clippingPlanes,Ce),k=yt.get(e,F.length),k.init(),F.push(k),this.info.render.frame++,rn.enabled===!0&&rn.isPresenting===!0){let e=R.xr.getDepthSensingMesh();e!==null&&fn(e,t,-1/0,R.sortObjects)}fn(e,t,0,R.sortObjects),k.finish(),z!==null&&z.updateLights(P.state.lightsArray),R.sortObjects===!0&&k.sort(he,ge),(tt=rn.enabled===!1||rn.isPresenting===!1||rn.hasDepthSensing()===!1)&&Ct.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&xt.beginShadows();let i=P.state.shadowsArray;if(St.render(i,e,t),Se===!0&&xt.endShadows(),(r&&L.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mn(n,r,e,i[t]);tt&&Ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pn(k,e,n,n.viewport)}}else r.length>0&&mn(n,r,e,t),tt&&Ct.render(e),pn(k,e,t)}ie!==null&&re===0&&(lt.updateMultisampleRenderTarget(ie),lt.updateRenderTargetMipmap(ie)),r&&L.end(R),e.isScene===!0&&e.onAfterRender(R,e,t),K.resetDefaultState(),ae=-1,oe=null,I.pop(),I.length>0?(P=I[I.length-1],lt.setTextureUnits(P.state.textureUnits),Se===!0&&xt.setGlobalState(R.clippingPlanes,P.state.camera)):P=null,F.pop(),k=F.length>0?F[F.length-1]:null,z!==null&&z.renderEnd()},this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(e,t,n){let r=ct.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ct.get(e.texture).__webglTexture=t,ct.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ct.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ie=e,ne=t,re=n;let r=null,i=!1,a=!1;if(e){let o=ct.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,U.viewport(se),U.scissor(ce),U.setScissorTest(le),ae=-1;return}if(o.__webglFramebuffer===void 0)lt.setupRenderTarget(e);else if(o.__hasExternalTextures)lt.rebindTextures(e,ct.get(e.texture).__webglTexture,ct.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ct.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);lt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ct.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&lt.useMultisampledRTT(e)===!1?ct.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else se.copy(_e).multiplyScalar(me).floor(),ce.copy(ve).multiplyScalar(me).floor(),le=ye;if(n!==0&&(r=B),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(se),U.scissor(ce),U.setScissorTest(le),i){let r=ct.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ct.get(e.textures[r]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ct.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}ae=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ct.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){U.bindFramebuffer(H.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=Sn(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,en.convert(c),en.convert(l),a)}finally{let e=ie===null?null:ct.get(ie).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ct.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){U.bindFramebuffer(H.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let d=Sn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,en.convert(l),en.convert(u),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let p=ie===null?null:ct.get(ie).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,p);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(f),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;lt.setTexture2D(e,0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=en.convert(t.format),_=en.convert(t.type),v;t.isData3DTexture?(lt.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(lt.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(lt.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ct.get(e),r=ct.get(t),h=ct.get(n.__renderTarget),g=ct.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ct.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ct.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ct.has(e)){let n=ct.get(e),r=ct.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,V),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){ct.get(e).__webglFramebuffer===void 0&&lt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?lt.setTextureCube(e,0):e.isData3DTexture?lt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?lt.setTexture2DArray(e,0):lt.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){ne=0,re=0,ie=null,U.reset(),K.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ht}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=hn._getDrawingBufferColorSpace(e),t.unpackColorSpace=hn._getUnpackColorSpace()}},g_={type:`change`},__={type:`start`},v_={type:`end`},y_=new e,b_=new vo,x_=Math.cos(70*cn.DEG2RAD),S_=new J,C_=2*Math.PI,w_={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},T_=1e-6,E_=class extends xd{constructor(e,t=null){super(e,t),this.state=w_.NONE,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:To.ROTATE,MIDDLE:To.DOLLY,RIGHT:To.PAN},this.touches={ONE:uc.ROTATE,TWO:uc.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new ln,this._lastTargetPosition=new J,this._quat=new ln().setFromUnitVectors(e.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vd,this._sphericalDelta=new vd,this._scale=1,this._panOffset=new J,this._rotateStart=new q,this._rotateEnd=new q,this._rotateDelta=new q,this._panStart=new q,this._panEnd=new q,this._panDelta=new q,this._dollyStart=new q,this._dollyEnd=new q,this._dollyDelta=new q,this._dollyDirection=new J,this._mouse=new q,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=t1.bind(this),this._onPointerDown=e1.bind(this),this._onPointerUp=n1.bind(this),this._onContextMenu=l1.bind(this),this._onMouseWheel=a1.bind(this),this._onKeyDown=o1.bind(this),this._onTouchStart=s1.bind(this),this._onTouchMove=c1.bind(this),this._onMouseDown=r1.bind(this),this._onMouseMove=i1.bind(this),this._interceptControlDown=u1.bind(this),this._interceptControlUp=d1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=w_.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(g_),this.update(),this.state=w_.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;S_.copy(t).sub(this.target),S_.applyQuaternion(this._quat),this._spherical.setFromVector3(S_),this.autoRotate&&this.state===w_.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=C_:n>Math.PI&&(n-=C_),r<-Math.PI?r+=C_:r>Math.PI&&(r-=C_),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(S_.setFromSpherical(this._spherical),S_.applyQuaternion(this._quatInverse),t.copy(this.target).add(S_),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=S_.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new J(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new J(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=S_.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(y_.origin.copy(this.object.position),y_.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(y_.direction))<x_?this.object.lookAt(this.target):(b_.setFromNormalAndCoplanarPoint(this.object.up,this.target),y_.intersectPlane(b_,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>T_||8*(1-this._lastQuaternion.dot(this.object.quaternion))>T_||this._lastTargetPosition.distanceToSquared(this.target)>T_?(this.dispatchEvent(g_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?C_/60/60*this.autoRotateSpeed:C_/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){S_.setFromMatrixColumn(t,0),S_.multiplyScalar(-e),this._panOffset.add(S_)}_panUp(e,t){this.screenSpacePanning===!0?S_.setFromMatrixColumn(t,1):(S_.setFromMatrixColumn(t,0),S_.crossVectors(this.object.up,S_)),S_.multiplyScalar(e),this._panOffset.add(S_)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;S_.copy(r).sub(this.target);let i=S_.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(C_*this._rotateDelta.x/t.clientHeight),this._rotateUp(C_*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(C_*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-C_*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(C_*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-C_*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(C_*this._rotateDelta.x/t.clientHeight),this._rotateUp(C_*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new q,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function e1(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function t1(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function n1(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(v_),this.state=w_.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function r1(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case To.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=w_.DOLLY;break;case To.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=w_.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=w_.ROTATE}break;case To.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=w_.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=w_.PAN}break;default:this.state=w_.NONE}this.state!==w_.NONE&&this.dispatchEvent(__)}function i1(e){switch(this.state){case w_.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case w_.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case w_.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function a1(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===w_.NONE&&(e.preventDefault(),this.dispatchEvent(__),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(v_))}function o1(e){this.enabled!==!1&&this._handleKeyDown(e)}function s1(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case uc.ROTATE:if(this.enableRotate===!1){this.state=w_.NONE;break}this._handleTouchStartRotate(e),this.state=w_.TOUCH_ROTATE;break;case uc.PAN:if(this.enablePan===!1){this.state=w_.NONE;break}this._handleTouchStartPan(e),this.state=w_.TOUCH_PAN;break;default:this.state=w_.NONE}break;case 2:switch(this.touches.TWO){case uc.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=w_.TOUCH_DOLLY_PAN;break;case uc.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=w_.TOUCH_DOLLY_ROTATE;break;default:this.state=w_.NONE}break;default:this.state=w_.NONE}this.state!==w_.NONE&&this.dispatchEvent(__)}function c1(e){switch(this._trackPointer(e),this.state){case w_.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case w_.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case w_.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case w_.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=w_.NONE}}function l1(e){this.enabled!==!1&&e.preventDefault()}function u1(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function d1(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var f1=Math.PI/180,Q=(e,t=0,n=1)=>e<t?t:e>n?n:e,p1=(e,t,n)=>e+(t-e)*n,$=(e,t,n)=>{let r=Q((n-e)/(t-e));return r*r*(3-2*r)},m1=(e,t)=>Math.exp(e*e*-.5/(t*t)),h1=(e,t,n,r=n)=>Math.exp(-.5*(e*e/(n*n)+t*t/(r*r)));function g1(e){let t=e.length,n=Array(t),r=t=>(e[t+1][1]-e[t][1])/(e[t+1][0]-e[t][0]);for(let e=0;e<t;e++)if(e===0)n[e]=r(0);else if(e===t-1)n[e]=r(t-2);else{let t=r(e-1),i=r(e);n[e]=t*i<=0?0:2*t*i/(t+i)}return r=>{if(r<=e[0][0])return e[0][1];if(r>=e[t-1][0])return e[t-1][1];let i=1;for(;e[i][0]<r;)i++;let[a,o]=e[i-1],[s,c]=e[i],l=s-a,u=(r-a)/l,d=u*u,f=d*u;return(2*f-3*d+1)*o+(f-2*d+u)*l*n[i-1]+(-2*f+3*d)*c+(f-d)*l*n[i]}}var _1=g1([[-80,34],[-60,40],[-40,55],[-15,66],[10,72],[40,74],[70,72],[95,62],[112,38],[124,0]]),v1=g1([[-80,70],[-60,82],[-40,86],[-15,90],[10,92],[40,96],[55,99],[70,95],[90,82],[105,62],[118,35],[124,0]]),y1=g1([[-80,-15],[-40,-60],[0,-92],[40,-96],[80,-78],[105,-50],[124,0]]),b1=80*f1;function x1(e,t,n=[0,0,0]){let r=_1(t),i=v1(t),a=y1(t),o=(i+a)/2,s=(i-a)/2,c=Math.sin(e),l=Math.cos(e),u=r*c,d=o+s*l,f=1-$(55*f1,80*f1,Math.abs(e));return f>0&&l>0&&(d+=f*function(e,t){let n=Math.abs(e),r=0;r+=3*h1(n-22,t-85,18,14),r+=6*m1(t-51,4.5)*$(8,20,n)*(1-$(38,56,n)),r+=2.5*h1(e,t-50,8,5);let i=Math.hypot(n-30,(t-30)*1.15);if(r-=7*m1(i,14),r+=2.2*h1(n-30,t-30,10,5),t<52&&t>-14){let n=Q((45-t)/53),i=(6+24*n**1.15)*$(-14,-6,t),a=3.5+11*n**.9;r+=i*m1(e,a)}return r+=3*h1(n-17,t+3,4.5,6),r-=2.5*h1(n-9,t+7,3,2.5),r+=9*h1(n-44,t+8,22,22),r+=4*h1(n-60,t-8,12,10),r-=3*m1(function(e,t,n,r,i,a){let o=Q(((e-n)*10+(t-r)*-23)/629);return Math.hypot(e-(n+10*o),t-(r+-23*o))}(n,t,17,-5,27,-28),2.5),r+=5*h1(e,t+22,13,4.5),r+=6*h1(e,t+37,14,5),r-=3.5*m1(t+28.5,.9)*(1-$(22,30,n)),r-=1.5*m1(e,2.5)*m1(t+17,5),r+=11*h1(e,t+64,14,9),r-=3.5*m1(t+46,2.5)*(1-$(14,22,n)),r-=5*h1(n-48,t+38,14,12),r-=3*h1(n-62,t-60,10,12)}(u,t)),n[0]=u,n[1]=t,n[2]=d,n}function S1(e,t){let n=.002,r=x1(e+n,t),i=x1(e-n,t),a=x1(e,t+.25),o=x1(e,t-.25),s=[(r[0]-i[0])/(2*n),(r[1]-i[1])/(2*n),(r[2]-i[2])/(2*n)],c=[(a[0]-o[0])/.5,(a[1]-o[1])/.5,(a[2]-o[2])/.5],l=[s[1]*c[2]-s[2]*c[1],s[2]*c[0]-s[0]*c[2],s[0]*c[1]-s[1]*c[0]],u=Math.hypot(l[0],l[1],l[2])||1;l=[l[0]/u,l[1]/u,l[2]/u];let d=Math.hypot(s[0],s[1],s[2])||1,f=[s[0]/d,s[1]/d,s[2]/d],p=f[0]*l[0]+f[1]*l[1]+f[2]*l[2];f=[f[0]-l[0]*p,f[1]-l[1]*p,f[2]-l[2]*p];let m=Math.hypot(f[0],f[1],f[2])||1;return{n:l,t:[f[0]/m,f[1]/m,f[2]/m]}}function C1(e,t,n,r,i,a,o,s){let c=s.count;for(let c=0;c<a;c++){let l=r+(i-r)*(c/(a-1));for(let r=0;r<n;r++){let i=e+(t-e)*(r/(n-1)),a=x1(i,l),{n:c,t:u}=S1(i,l),d=s.count++;s.pos[d*3]=a[0],s.pos[d*3+1]=a[1],s.pos[d*3+2]=a[2],s.nor[d*3]=c[0],s.nor[d*3+1]=c[1],s.nor[d*3+2]=c[2],s.tan[d*4]=u[0],s.tan[d*4+1]=u[1],s.tan[d*4+2]=u[2],s.tan[d*4+3]=1,o&&(s.uv[d*2]=.5+i*85/245.76,s.uv[d*2+1]=.5+(l-18)/245.76,s.skin[d]=1)}}for(let e=0;e<a-1;e++)for(let t=0;t<n-1;t++){let r=c+e*n+t,i=r+1,a=r+n,o=a+1;s.idx.push(r,i,a,i,o,a)}}function w1({spacing:e=.5}={}){let t=Math.ceil(2*b1*85/e)+1,n=Math.ceil(204/e)+1,r=Math.ceil((360*f1-2*b1)*85/3)+1,i=t*n+r*69,a={count:0,pos:new Float32Array(i*3),nor:new Float32Array(i*3),tan:new Float32Array(i*4),uv:new Float32Array(i*2),skin:new Float32Array(i),idx:[]};C1(-b1,b1,t,-80,124,n,!0,a),C1(b1,2*Math.PI-b1,r,-80,124,69,!1,a);let o=new lo;o.setAttribute(`position`,new xa(a.pos,3)),o.setAttribute(`normal`,new xa(a.nor,3)),o.setAttribute(`uv`,new xa(a.uv,2)),o.setAttribute(`tangent`,new xa(a.tan,4)),o.setAttribute(`skin`,new xa(a.skin,1)),o.setIndex(new xa(new Uint32Array(a.idx),1)),o.computeBoundingBox(),o.computeBoundingSphere();let s=(e,t)=>x1(Math.asin(Q(e/Math.max(_1(t),1e-6),-1,1)),t).map(e=>+e.toFixed(3)),c=(e,t,n)=>({[e+`_l`]:s(t,n),[e+`_r`]:s(-t,n)}),l={vertex:[0,124,0],trichion:s(0,105),glabella:s(0,52),nasion:s(0,44),pronasale:s(0,-2),subnasale:s(0,-9),labiale_superius:s(0,-22),stomion:s(0,-28),labiale_inferius:s(0,-36),pogonion:s(0,-62),menton:s(0,-76),cervicale:[0,-80,-15],...c(`alare`,18,-6),...c(`cheilion`,26,-30),...c(`endocanthion`,16,30),...c(`exocanthion`,45,29),...c(`zygion`,66,6),...c(`gonion`,45,-52),...c(`tragion`,68,8),...c(`porion`,71,0),...c(`frontotemporale`,52,88)},u=(e,t)=>Array.from({length:e},(n,r)=>{let[i,a]=t(r/(e-1));return s(i,a)});return{id:`placeholder`,geometry:o,landmarks:l,curves:{hairline:u(21,e=>{let t=-60+120*e;return[t,105-.004*t*t]}),lidMargin_l:u(11,e=>[16+29*e,30-1.6*Math.sin(Math.PI*e)]),lidMargin_r:u(11,e=>[-(16+29*e),30-1.6*Math.sin(Math.PI*e)]),brow_l:u(13,e=>[14+38*e,46+5*Math.sin(Math.PI*.85*e+.3)]),brow_r:u(13,e=>[-(14+38*e),46+5*Math.sin(Math.PI*.85*e+.3)]),lipLine:u(15,e=>{let t=-26+52*e;return[t,-28-t/26*2.5*(t/26)]}),jawline:[s(-45,-52),s(-34,-66),s(-18,-74),s(0,-76),s(18,-74),s(34,-66),s(45,-52)],earAttach_l:[s(70,22),s(72,10),s(71,-4)],earAttach_r:[s(-70,22),s(-72,10),s(-71,-4)]},atlas:{size:2048,mmPerTexel:.12}}}var T1=`modulepreload`,E1={},e0={},t0=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},n0=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return t0(E1,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?e0[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:T1,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete e0[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(e0[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function r0(e){try{return new URLSearchParams(globalThis.location?.search||``).get(e)}catch{return null}}async function i0(e={}){let t=e.family||r0(`head`)||`h1`,n=e.variant||r0(`sex`)||`male`;return t===`placeholder`?w1(e):(await n0(async()=>{let{loadHeadH1:e}=await import(`./h1-xFnQ6v-T.js`);return{loadHeadH1:e}},[],import.meta.url)).loadHeadH1({variant:n})}function a0(e,t=1024){let n=e.geometry,r=n.attributes.position.array,i=n.attributes.normal.array,a=n.attributes.uv.array,o=n.attributes.skin.array,s=n.index.array,c=new Float32Array(t*t*3),l=new Float32Array(t*t*3),u=new Uint8Array(t*t);for(let e=0;e<s.length;e+=3){let n=s[e],d=s[e+1],f=s[e+2];if(o[n]<.5||o[d]<.5||o[f]<.5)continue;let p=a[n*2]*t,m=a[n*2+1]*t,h=a[d*2]*t,g=a[d*2+1]*t,_=a[f*2]*t,v=a[f*2+1]*t,y=(g-v)*(p-_)+(_-h)*(m-v);if(Math.abs(y)<1e-12)continue;let b=Math.max(0,Math.floor(Math.min(p,h,_)-.5)),x=Math.min(t-1,Math.ceil(Math.max(p,h,_)-.5)),S=Math.max(0,Math.floor(Math.min(m,g,v)-.5)),C=Math.min(t-1,Math.ceil(Math.max(m,g,v)-.5));for(let e=S;e<=C;e++)for(let a=b;a<=x;a++){let o=a+.5,s=e+.5,b=((g-v)*(o-_)+(_-h)*(s-v))/y,x=((v-m)*(o-_)+(p-_)*(s-v))/y,S=1-b-x;if(b<-1e-6||x<-1e-6||S<-1e-6)continue;let C=e*t+a;u[C]=1;for(let e=0;e<3;e++)c[C*3+e]=b*r[n*3+e]+x*r[d*3+e]+S*r[f*3+e],l[C*3+e]=b*i[n*3+e]+x*i[d*3+e]+S*i[f*3+e]}}for(let e=0;e<t*t;e++){if(!u[e])continue;let t=Math.hypot(l[e*3],l[e*3+1],l[e*3+2])||1;l[e*3]/=t,l[e*3+1]/=t,l[e*3+2]/=t}return{size:t,P:c,N:l,mask:u}}var o0={forehead:{epi:.1,derm:1.2,fat:2,Ed:130,oil:.75,pore:.55,vellus:.15,vascular:.45,sens:.5,ok:1,gland:700,langer:0},glabella:{epi:.11,derm:1.3,fat:1.5,Ed:140,oil:.8,pore:.6,vellus:.1,vascular:.5,sens:.6,ok:1,gland:750,langer:90},temple:{epi:.09,derm:1,fat:2.5,Ed:110,oil:.35,pore:.3,vellus:.3,vascular:.55,sens:.6,ok:.7,gland:300,langer:70},eyelid:{epi:.05,derm:.5,fat:.5,Ed:60,oil:.05,pore:.02,vellus:.05,vascular:.45,sens:1,ok:.25,gland:20,langer:0},periorbital:{epi:.06,derm:.7,fat:2,Ed:80,oil:.15,pore:.1,vellus:.1,vascular:.6,sens:.9,ok:.35,gland:80,langer:0},cheek:{epi:.1,derm:1.7,fat:8,Ed:90,oil:.5,pore:.45,vellus:.35,vascular:.5,sens:.5,ok:1,gland:600,langer:-35},noseDorsum:{epi:.09,derm:1.1,fat:1,Ed:150,oil:.8,pore:.7,vellus:.05,vascular:.45,sens:.7,ok:1,gland:800,langer:90},noseTip:{epi:.12,derm:2.2,fat:1,Ed:140,oil:.95,pore:.95,vellus:.05,vascular:.55,sens:.8,ok:1,gland:950,langer:90},upperLipSkin:{epi:.09,derm:1.2,fat:2,Ed:100,oil:.4,pore:.3,vellus:.5,vascular:.5,sens:.8,ok:.6,gland:400,langer:90},lips:{epi:.04,derm:.8,fat:1.5,Ed:70,oil:0,pore:0,vellus:0,vascular:.8,sens:1,ok:0,gland:0,langer:0},chin:{epi:.1,derm:1.6,fat:4,Ed:120,oil:.7,pore:.55,vellus:.4,vascular:.5,sens:.6,ok:1,gland:700,langer:0},jaw:{epi:.1,derm:1.5,fat:5,Ed:100,oil:.55,pore:.45,vellus:.45,vascular:.5,sens:.55,ok:1,gland:550,langer:-10},neck:{epi:.08,derm:1.1,fat:4.5,Ed:80,oil:.25,pore:.2,vellus:.3,vascular:.45,sens:.4,ok:.6,gland:220,langer:0},ear:{epi:.09,derm:.9,fat:.3,Ed:150,oil:.3,pore:.3,vellus:.2,vascular:.55,sens:.8,ok:.4,gland:250,langer:80}},s0=Object.keys(o0);function c0(e,t=0){let n=(e||[]).map(e=>[e[0],e[1]]).sort((e,t)=>e[0]-t[0]);if(n.length<2)return{xMin:-1,xMax:1,at:()=>t};let r=n.length;return{xMin:n[0][0],xMax:n[r-1][0],at(e){if(e<=n[0][0])return n[0][1];if(e>=n[r-1][0])return n[r-1][1];let t=0,i=r-1;for(;i-t>1;){let r=t+i>>1;n[r][0]<=e?t=r:i=r}let a=(e-n[t][0])/(n[i][0]-n[t][0]||1);return n[t][1]+(n[i][1]-n[t][1])*a}}}function l0(e){let t=e.landmarks,n=t.glabella[1]-2,r=t.trichion[1],i=t.nasion[1],a=t.pronasale[1],o=t.subnasale[1];t.stomion[1];let s=t.labiale_inferius[1]-2,c=t.menton[1],l=(t.endocanthion_l[1]+t.exocanthion_l[1])/2,u=c0(e.curves&&e.curves.lidMargin_l,l),d=c0(e.curves&&e.curves.lipLine,t.stomion[1]),f=Math.max(3,t.labiale_superius[1]-t.stomion[1]),p=Math.max(3,t.stomion[1]-t.labiale_inferius[1]),m=t.alare_l[0],h=t.cheilion_l[0],g=t.zygion_l[0],_=t.frontotemporale_l[0],v=t.tragion_l[0]-7,y=e=>{let t=Math.abs(e)/(h+.6);return t>=1?0:Math.sqrt(1-t*t)},b=e=>d.at(e)+f*y(e),x=e=>d.at(e)-p*y(e),S=[u.at(u.xMin),u.at((u.xMin+u.xMax)/2),u.at(u.xMax)],C=Math.min(...S)-8,w=Math.max(...S)+14;function T(e,d,f){let p=Math.abs(e),S={},C=function(e,t){let n=Q((e-u.xMin)/(u.xMax-u.xMin),0,1),r=.18+.82*Math.sin(Math.PI*n)**.65,i=t-u.at(e);return(i>=0?9.5*r-i:4.5*r+i)-1.5*Math.max(0,u.xMin-e,e-u.xMax)}(p,d);S.eyelid=$(-.8,1.6,C);let w=1-$(0,5,d-u.at(p));S.periorbital=$(0,1.5,-C)*(1-$(3.5,9,-C))*(.4+.6*w)*$(u.xMin-9,u.xMin-2,p);let T=$(n+2,n+12,d),E=$(_-10,_+4,p);S.forehead=T*(1-E)*$(8,16,p+(d>n+12?20:0)),S.glabella=(1-$(8,16,p))*$(i-2,i+6,d)*(1-$(n+6,n+16,d)),S.temple=E*$(l-6,l+6,d)*(1-$(v-4,v+8,p));let D=$(o-2,o+8,d)*(1-$(i-4,i+4,d)),O=p1(m*.55,m*1.1,1-Q((d-o)/(i-o)));S.noseDorsum=D*(1-$(O-3,O+3,p)),S.noseTip=Math.max(h1(e,d-a,9,9),h1(p-m,d-t.alare_l[1],6.5,6.5)),S.lips=y(e)<=0?0:$(-.5,.5,Math.min(b(e)-d,d-x(e))),S.upperLipSkin=(1-$(h,h+8,p))*$(b(e)-.5,b(e)+1,d)*(1-$(o-2,o+3,d)),S.chin=(1-$(h*.8,h*1.15,p))*(1-$(x(e)-1.5,x(e)+.5,d))*$(c-3,c+4,d),S.jaw=(1-$(s-4,s+8,d))*$(c-8,c+6,d)*$(h*.8,h*1.2,p),S.neck=1-$(c-6,c+2,d),S.ear=$(v,v+6,p)*(1-$(r-20,r-10,d))*$(t.gonion_l[1],t.gonion_l[1]+25,d),S.cheek=(1-$(l-2,l+4,d))*$(s-4,s+8,d)*($(m-2,m+8,p)*(1-$(g+4,g+14,p)))*(1-S.lips)*(1-S.upperLipSkin);let k=0;for(let e of s0)S[e]=Q(S[e]||0),k+=S[e];k<1e-4&&(S.cheek=1,k=1);for(let e of s0)S[e]/=k;return S}return{weights:T,props:function(e,t,n){let r=T(e,t,n),i={epi:0,derm:0,fat:0,Ed:0,oil:0,pore:0,vellus:0,vascular:0,sens:0,ok:0,gland:0,langer:0},a=0,o=0;for(let t of s0){let n=r[t];if(n<1e-4)continue;let s=o0[t];for(let e in i)e!==`langer`&&(i[e]+=n*s[e]);let c=s.langer*f1*(e<0?-1:1)*2;a+=n*Math.cos(c),o+=n*Math.sin(c)}i.langer=Math.atan2(o,a)/2*(e<0?-1:1);let s=s0[0];for(let e of s0)r[e]>r[s]&&(s=e);return i.region=s,i.weights=r,i},names:s0,needsExact:function(e,n){let r=Math.abs(e);return r<h+4&&n>t.labiale_inferius[1]-5&&n<t.labiale_superius[1]+5||r>u.xMin-5&&r<u.xMax+5&&n>C&&n<w}}}function u0(e,t,n,r,i){let a=new ps(e,t,t,n,r);return i&&(a.internalFormat=i),a.minFilter=c,a.magFilter=c,a.wrapS=xc,a.wrapT=xc,a.generateMipmaps=!1,a.flipY=!1,a.unpackAlignment=1,a.needsUpdate=!0,a}function d0(e,t,n){let r=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)},i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=r(i,a,n),d=r(i+1,a,n),f=r(i,a+1,n),p=r(i+1,a+1,n);return u+(d-u)*c+(f-u)*l+(u-d-f+p)*c*l}function f0(e,{seed:t=1}={}){let n=1024,r=2048,i=a0(e,n),a=l0(e),o=new Uint8Array(n*n*4),s=new Uint8Array(n*n*4),c=new Uint8Array(n*n*4),l=new Uint8Array(n*n*4),u=[`oil`,`pore`,`vellus`,`epi`,`derm`,`vascular`,`fat`,`Ed`,`sens`,`ok`,`c2`,`s2`,`lip`,`eyelid`,`transl`],f={c2:e=>Math.cos(2*e.langer),s2:e=>Math.sin(2*e.langer),lip:e=>e.weights.lips,eyelid:e=>e.weights.eyelid,transl:e=>Q(e.weights.ear*.9+e.weights.eyelid*.8+e.weights.noseTip*.55+e.weights.periorbital*.3)},p=u.map(()=>new Float32Array(65536)),m=new Float32Array(65536);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let r=0,o=0,s=0,c=0;for(let a=0;a<4;a++)for(let l=0;l<4;l++){let u=(e*4+a)*n+t*4+l;i.mask[u]&&(r+=i.P[u*3],o+=i.P[u*3+1],s+=i.P[u*3+2],c++)}if(!c)continue;let l=a.props(r/c,o/c,s/c),d=e*256+t;m[d]=1,u.forEach((e,t)=>{p[t][d]=f[e]?f[e](l):l[e]})}let h=(e,t,n)=>{let r=e/4-.5,i=t/4-.5,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o;n.fill(0);let l=0;for(let e=0;e<2;e++)for(let t=0;t<2;t++){let r=Math.min(255,Math.max(0,a+t)),i=Math.min(255,Math.max(0,o+e))*256+r,d=(t?s:1-s)*(e?c:1-c)*m[i];if(!(d<=0)){l+=d;for(let e=0;e<u.length;e++)n[e]+=d*p[e][i]}}if(l>0)for(let e=0;e<u.length;e++)n[e]/=l;return l>0},g=new Float32Array(u.length);for(let e=0;e<n;e++)for(let r=0;r<n;r++){let d=e*n+r;if(!i.mask[d])continue;let p=i.P[d*3],m=i.P[d*3+1];if(a.needsExact&&a.needsExact(p,m)){let e=a.props(p,m,i.P[d*3+2]);for(let t=0;t<u.length;t++)g[t]=f[u[t]]?f[u[t]](e):e[u[t]]}else if(!h(r+.5,e+.5,g))continue;let _=d0(p*.09,m*.09,t),v=d0(p*.23+7,m*.23,t+3);o[d*4]=Math.round(Q(g[0]*(.8+.4*_))*255),o[d*4+1]=Math.round(Q(g[1]*(.75+.5*v))*255),o[d*4+2]=Math.round(Q(g[2])*255),o[d*4+3]=Math.round(Q((g[3]-.04)/.14)*255),s[d*4]=Math.round(Q((g[4]-.2)/2.6)*255),s[d*4+1]=Math.round(Q(g[5]*(.85+.3*d0(p*.05,m*.05,t+9)))*255),s[d*4+2]=Math.round(Q(.5+(_-.5)*.35)*255);let y=Math.atan2(g[11],g[10])/2;s[d*4+3]=Math.round((y/Math.PI%1+1)%1*255),c[d*4]=Math.round(Q(g[12])*255),c[d*4+1]=Math.round(Q(g[13])*255),c[d*4+2]=Math.round(Q(g[14])*255),l[d*4]=Math.round(Q(g[6]/12)*255),l[d*4+1]=Math.round(Q(g[7]/255)*255),l[d*4+2]=Math.round(Q(g[8])*255),l[d*4+3]=Math.round(Q(g[9])*255)}let _=new Uint16Array(262144);{let e=_a.toHalfFloat;for(let t=0;t<256;t++)for(let r=0;r<256;r++){let a=0,o=0,s=0;for(let e=0;e<4;e++)for(let c=0;c<4;c++){let l=r*4+c,u=t*4+e;if(l+1>=n||u+1>=n)continue;let d=u*n+l,f=d+1,p=d+n;i.mask[d]&&i.mask[f]&&i.mask[p]&&(a+=Math.hypot(i.P[f*3]-i.P[d*3],i.P[f*3+1]-i.P[d*3+1],i.P[f*3+2]-i.P[d*3+2]),o+=Math.hypot(i.P[p*3]-i.P[d*3],i.P[p*3+1]-i.P[d*3+1],i.P[p*3+2]-i.P[d*3+2]),s++)}let c=(t*256+r)*4;if(s>0){let t=a/s/2,n=o/s/2;_[c]=e(t),_[c+1]=e(n),_[c+2]=e(t*n/.0144),_[c+3]=e(1)}else _[c]=e(.12),_[c+1]=e(.12),_[c+2]=e(1),_[c+3]=e(0)}}let y=new Float32Array(r*r),b=new Uint16Array(r*r),x=u0(b,r,k,v,`R16F`),S=new ps(b,r,r,k,v);S.internalFormat=`R16F`;let C=[],w=[],T=[];for(let e=0;e<4;e++){let e=new Uint8Array(n*n*4);C.push(e),w.push(u0(e,n,E,d));let t=new ps(e,n,n,E,d);T.push(t)}let D=u0(o,n,E,d),O=u0(s,n,E,d),A=u0(c,n,E,d),j=u0(_,256,E,v,`RGBA16F`),M=new Uint8Array((r/64)**2),N=[0,1,2,3].map(()=>new Uint8Array((n/64)**2)),P=(e,t,n,r,i,a)=>{let o=t/64;for(let t=Math.floor(r/64);t<=Math.floor((a-1)/64);t++)for(let r=Math.floor(n/64);r<=Math.floor((i-1)/64);r++)e[t*o+r]=1},F=new Float32Array(1),I=new Uint32Array(F.buffer),L=e=>{F[0]=e;let t=I[0],n=t>>>16&32768,r=(t>>>23&255)-112,i=t&8388607;return r<=0?r<-10?n:n|((i|8388608)>>1-r)+4096>>13:r>=31?n|31744:n|(r<<10|i>>13)+(i>>12&1)};return{atlas:i,tissue:a,height:{texture:x,cpu:y,size:r},static0:D,static1:O,static2:A,metric:j,dyn:w,dynCpu:C,staticCpu:{static0:o,static1:s,static2:c},phys:{data:l,size:n},commitHeight(e,t,n,i){if(e=Math.max(0,e|0),t=Math.max(0,t|0),n=Math.min(r,Math.ceil(n)),i=Math.min(r,Math.ceil(i)),!(n<=e||i<=t)){for(let a=t;a<i;a++){let t=a*r;for(let r=e;r<n;r++)b[t+r]=L(y[t+r])}P(M,r,e,t,n,i)}},commitDyn(e,t,r,i,a){t=Math.max(0,t|0),r=Math.max(0,r|0),i=Math.min(n,Math.ceil(i)),a=Math.min(n,Math.ceil(a)),i<=t||a<=r||P(N[e],n,t,r,i,a)},commitAllHeight(){this.commitHeight(0,0,r,r)},commitAllDyn(e){this.commitDyn(e,0,0,n,n)},flush(e){let t=new bd,i=new q,a=(n,r,a,o)=>{let s=r/64;for(let r=0;r<s;r++)for(let c=0;c<s;c++){if(!n[r*s+c])continue;let l=c;for(;l+1<s&&n[r*s+l+1];)l++;for(let e=c;e<=l;e++)n[r*s+e]=0;t.min.set(c*64,r*64),t.max.set((l+1)*64,(r+1)*64),i.set(c*64,r*64),e.copyTextureToTexture(a,o,t,i),c=l}};a(M,r,S,x);for(let e=0;e<4;e++)a(N[e],n,T[e],w[e])},sampleHeight(e,t){let n=e*r-.5,i=t*r-.5,a=Q(Math.floor(n),0,2046),o=Q(Math.floor(i),0,2046),s=Q(n-a),c=Q(i-o),l=o*r+a,u=y[l],d=y[l+1],f=y[l+r],p=y[l+r+1];return u+(d-u)*s+(f-u)*c+(u-d-f+p)*s*c},dispose(){x.dispose(),D.dispose(),O.dispose(),A.dispose(),j.dispose(),w.forEach(e=>e.dispose())}}}var p0=38*Math.PI/180,m0=[`low`,`medium`,`high`,`ultra`];async function h0({parent:e=document.getElementById(`stage`)||document.body,title:t=`dev`,quality:n=`high`,reclined:r=!0,fallbackSkin:i=!0,head:a=null,headOptions:o={},splitScale:s=!1}={}){let c=new h_({antialias:!0,powerPreference:`high-performance`});c.setPixelRatio(1),c.outputColorSpace=st,c.toneMapping=4,c.toneMappingExposure=1,e.appendChild(c.domElement);let l=new pi;l.background=new X(1513500);let u=new ai;u.rotation.x=r?-p0:0,l.add(u);let d=new wu(32,1,.8,3e3),f=new J(0,8,96).clone().applyEuler(u.rotation),p=new J(0,0,1).applyEuler(u.rotation);d.position.copy(f).addScaledVector(p,520).add(new J(0,40,0));let m=new E_(d,c.domElement);m.target.copy(f),m.enableDamping=!0,m.dampingFactor=.12,m.minDistance=22,m.maxDistance=1400,m.zoomToCursor=!0,m.update();let h=a||await i0(o),g=f0(h),_=new ds(h.geometry,i?function(e){let t=new hl({color:0xd8a98f,roughness:.52,metalness:0,sheen:.3,sheenRoughness:.5,sheenColor:new X(0xffc9b0),bumpMap:e.height.texture,bumpScale:1});return t.onBeforeCompile=t=>{t.uniforms.uHeight={value:e.height.texture},t.uniforms.uDyn0={value:e.dyn[0]},t.uniforms.uDyn1={value:e.dyn[1]},t.uniforms.uDyn2={value:e.dyn[2]},t.uniforms.uDyn3={value:e.dyn[3]},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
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
        roughnessFactor = mix(roughnessFactor, 0.08, smoothstep(0.02, 0.2, d2.b));`)},t.customProgramCacheKey=()=>`pore-fallback-skin`,t}(g):new ml({color:0xcc9988}));_.frustumCulled=!1,u.add(_);let v=new fu(0xfff4ec,3158586,.9),y=new nd(0xfff0e0,2.4);y.position.set(260,380,520);let b=new nd(0xc8d8ff,.7);b.position.set(-300,80,300),l.add(v,y,b);let x=document.createElement(`div`);x.style.cssText=`position:fixed;left:10px;top:10px;font:12px/1.4 system-ui,sans-serif;color:#cfd2d8;background:rgba(10,10,14,.72);padding:8px 10px;border-radius:6px;z-index:5;min-width:190px;backdrop-filter:blur(4px)`,x.innerHTML=`<div style="font-weight:600;margin-bottom:4px">${t}</div><div data-k="fps">–</div><div data-k="info"></div>`,document.body.appendChild(x);let S=x.querySelector(`[data-k=fps]`),C=x.querySelector(`[data-k=info]`),w=(e,t)=>{let n=document.createElement(`label`);n.style.cssText=`display:flex;gap:8px;align-items:center;margin-top:5px`;let r=document.createElement(`span`);return r.textContent=e,r.style.minWidth=`70px`,n.append(r,t),x.appendChild(n),t},T={renderer:c,scene:l,world:u,camera:d,controls:m,head:h,maps:g,mesh:_,hud:x,addControl:w,quality:n,renderScale:1,time:0,splitScale:s,hooks:[],pre:[],override:null,resizeHooks:[],qualityHooks:[],onFrame(e){this.hooks.push(e)},onPreRender(e){this.pre.push(e)},onResize(e){this.resizeHooks.push(e)},onQuality(e){this.qualityHooks.push(e)},setRender(e){this.override=e},setQuality(e){this.quality=e,this.qualityHooks.forEach(t=>t(e))},info(e){C.textContent=e},capture(){return this.renderFrame(0),c.domElement.toDataURL(`image/png`)},async save(e=`shot`){let t=await(await fetch(this.capture())).blob();return(await fetch(`/__save?name=`+encodeURIComponent(e),{method:`POST`,body:t})).text()},async saveJson(e,t){return(await fetch(`/__save?name=`+encodeURIComponent(e.endsWith(`.json`)?e:e+`.json`),{method:`POST`,body:JSON.stringify(t,null,2)})).text()},toWorld(e){return new J(e[0],e[1],e[2]).applyEuler(u.rotation)}},E=document.createElement(`select`);m0.forEach(e=>{let t=document.createElement(`option`);t.value=e,t.textContent=e,e===n&&(t.selected=!0),E.appendChild(t)}),E.addEventListener(`change`,()=>T.setQuality(E.value)),w(`качество`,E);let D=document.createElement(`input`);D.type=`range`,D.min=`0.4`,D.max=`1.5`,D.step=`0.05`,D.value=`1`,D.addEventListener(`input`,()=>{T.renderScale=+D.value,j()}),w(`разрешение`,D);let O=0,k=0,A=0;function j(){let t=e===document.body?innerWidth:e.clientWidth||innerWidth,n=e===document.body?innerHeight:e.clientHeight||innerHeight,r=(T.splitScale?1:T.renderScale)*Math.min(devicePixelRatio||1,1.5);(r!==O||t!==k||n!==A)&&(O=r,k=t,A=n,c.setPixelRatio(r),c.setSize(t,n,!0)),d.aspect=t/n,d.updateProjectionMatrix(),T.resizeHooks.forEach(e=>e(t,n))}addEventListener(`resize`,j),j(),T.setRenderScale=e=>{T.renderScale=e,D.value=String(e),j()};let M=performance.now(),N=0,P=0,F=!0;function I(e){if(!F)return;requestAnimationFrame(I);let t=Math.min(.05,(e-M)/1e3);if(M=e,T.time+=t,T.renderFrame(t),N+=t,P++,N>=.5){let e=c.info.render.triangles;S.textContent=`${(P/N).toFixed(0)} к/с, ${(1e3*N/P).toFixed(1)} мс, ${(e/1e3).toFixed(0)}k тр`,N=0,P=0}}return T.renderFrame=e=>{m.update();for(let t of T.hooks)t(e,T.time);g.flush(c);for(let e of T.pre)e(c,d);T.override?T.override(e):c.render(l,d)},requestAnimationFrame(I),T.stop=()=>{F=!1},T.bench=({frames:e=24,warm:t=6,render:n=()=>T.renderFrame(1/60),size:r=[1280,720]}={})=>{F=!1;let i=c.getContext(),a=new Uint8Array(4);r&&(c.setPixelRatio(1),c.setSize(r[0],r[1],!1),d.aspect=r[0]/r[1],d.updateProjectionMatrix(),T.resizeHooks.forEach(e=>e(r[0],r[1])));let o=()=>i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,a);for(let e=0;e<t;e++)n();o();let s=performance.now();for(let t=0;t<e;t++)n(),o();return+((performance.now()-s)/e).toFixed(2)},window.__h=T,T}function g0(e,t,n){let r=Float32Array.from({length:t*t},()=>2*n()-1),i=new Float32Array(e*e);for(let n=0;n<e;n++){let a=(n+.5)*t/e,o=Math.floor(a),s=a-o,c=o*t,l=(o+1)%t*t,u=s*s*(3-2*s);for(let a=0;a<e;a++){let o=(a+.5)*t/e,s=Math.floor(o),d=o-s,f=(s+1)%t,p=d*d*(3-2*d),m=r[c+s]+p*(r[c+f]-r[c+s]),h=r[l+s]+p*(r[l+f]-r[l+s]);i[n*e+a]=m+u*(h-m)}}return i}function _0(e,t,n){let r=Math.abs(e-Math.round(e)),i=Math.max(0,1-(r*t)**2),a=1-4*r*r,o=Math.max(0,1-((.5-r)*9)**2);return .81*i*i+.19*a*a+n*o*o}var v0=`
varying vec4 vSkinUV; // uv, вес листа, высота вершины
varying vec4 vSkinTangent;
varying vec3 vSkinStep; // мм/тексель, покрытие вершины
`,y0=`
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
`,b0=`
${v0}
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
`,x0=`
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
`,S0=`
#ifndef USE_TANGENT
  attribute vec4 tangent;
#endif
uniform highp sampler2DArray uMetric;
${v0}
#ifndef SKIN_ATLAS
  ${y0}
  #if SKIN_LEVEL < 3
    uniform highp sampler2DArray uSkinStatic;
  #endif
  #ifdef SKIN_CLOUD_CACHE
    uniform highp sampler2D uSkinClouds;
    vec2 skinClouds(vec3 p) {
      return texelFetch(uSkinClouds,ivec2(gl_VertexID & 1023,gl_VertexID >> 10),0).rg;
    }
  #else
    ${x0}
  #endif
#endif
`;function C0(e,t){let n=t===`shadow`;e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>

attribute float skin;
uniform sampler2D uHeight;
uniform float uSkinMacro;
`+(n?``:S0)).replace(`#include <begin_vertex>`,`#include <begin_vertex>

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
    `))}var w0=`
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
`,T0=`
${y0}
${b0}
${w0}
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
`,E0=`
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
`,ev=`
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
  ${E0}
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
  ${E0}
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
`,tv=[{variance:.0064,weight:[.233,.455,.649]},{variance:.0484,weight:[.1,.336,.344]},{variance:.187,weight:[.118,.198,0]},{variance:.567,weight:[.113,.007,.007]},{variance:1.99,weight:[.358,.004,0]},{variance:7.41,weight:[.078,0,0]}];function nv(e){let t=[0,0,0],n=0,r=0;for(let i of e)for(let e=0;e<3;++e)t[e]+=i.weight[e],n+=i.weight[e]*i.variance,r+=i.weight[e];return{weight:t,variance:n/r}}var rv=[nv(tv.slice(1,4)),nv(tv.slice(4))],iv=`
varying vec3 vViewPosition;
layout(location = 1) out highp vec4 skinGuide;
#include <common>
#include <normal_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <shadowmap_pars_fragment>
${b0}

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
`,av=new WeakMap;function ov(e,t){if(typeof e.flush!=`function`||Object.isFrozen(e))return()=>{};let n=av.get(e);if(!n){let t=new Set,r=e.flush,i,a;function o(n,...o){return i!==n&&(i=n,a=Object.create(n),a.copyTextureToTexture=function(r,i,a,o,...s){let c=n.copyTextureToTexture(r,i,a,o,...s);if(i===e.height.texture||e.dyn.includes(i)){let e=o?.x??0,n=o?.y??0,s=a?a.max.x-a.min.x:r.image.width,c=a?a.max.y-a.min.y:r.image.height;for(let r of t)r(i,e,n,e+s,n+c)}return c}),r.call(this,a,...o)}n={listeners:t,original:r,flush:o},e.flush=o,av.set(e,n)}return n.listeners.add(t),()=>{n.listeners.delete(t),n.listeners.size||(e.flush===n.flush&&(e.flush=n.original),av.delete(e))}}var sv=`
in vec4 headPoint;
out vec4 baseColor;
uniform highp sampler2DArray uSkinStatic;
uniform vec4 uPatient, uBrowEye, uNoseMouth;
${w0}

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
`,cv=_a.toHalfFloat,lv=cv(-1),uv=Math.PI*1.25**2*(.775**2+.45**2/20),dv=[`low`,`medium`,`high`,`ultra`],fv=[`beauty`,`albedo`,`normal`,`specular`,`sss`,`height`,`pores`,`dyn0`,`dyn1`,`dyn2`,`dyn3`,`dyn0a`,`dyn1a`,`dyn2a`,`dyn3a`],{clamp:pv}=cn,mv={macro:`SKIN_MACRO`,micro:`SKIN_MICRO`,film:`SKIN_FILM`,contact:`SKIN_CONTACT`,sss:`SKIN_SSS`,secondLobe:`SKIN_SECOND_LOBE`};function hv({geometry:e,grid:t}){if(!t)return e.boundingBox?[e.boundingBox]:[];let{w:n,h:r}=t,i=e.attributes.position,a=[],o=new J;for(let e=0;e<=r;e+=64)for(let t=0;t<=n;t+=64){let s=new ta;for(let a=e;a<=r&&a<e+64;a++)for(let e=t;e<=n&&e<t+64;e++)s.expandByPoint(o.fromBufferAttribute(i,a*(n+1)+e));a.push(s)}return a}function gv(e,{uHeight:t,uSkinMacro:n}){return e.onBeforeCompile=e=>{e.uniforms.uHeight=t,e.uniforms.uSkinMacro=n,C0(e,`shadow`)},e.customProgramCacheKey=()=>`pore-height-`+e.type,e}function _v({renderer:e,scene:t,camera:n,head:r,maps:i,quality:o=`high`}){let s=r.landmarks,l=function(){let e=262144,t=new Uint8Array(e*4*8),n=new Float32Array(e).fill(1e3),r=new Float32Array(e).fill(1e3),i=73939133,a=()=>(i^=i<<13,i^=i>>>17,((i^=i<<5)>>>0)/4294967296);for(let e=0;e<32;++e)for(let i=0;i<32;++i){let o=(i+.08+.84*a())*16,s=(e+.08+.84*a())*16,c=Math.floor(256*a());for(let e=Math.floor(s-24);e<s+24;++e){let i=(e+.5-s)/16;for(let a=Math.floor(o-24);a<o+24;++a){let s=(a+.5-o)/16,l=s*s+i*i,u=(e&511)*512+(a&511);l>=r[u]||(l<n[u]?(r[u]=n[u],n[u]=l,t[u*4]=Math.round(127.5+127.5*Math.max(-1,Math.min(1,s))),t[u*4+1]=Math.round(127.5+127.5*Math.max(-1,Math.min(1,i))),t[u*4+3]=c):r[u]=l)}}}for(let i=0;i<e;++i){t[4*i+2]=Math.min(255,Math.round(255*(Math.sqrt(r[i])-Math.sqrt(n[i]))));for(let n=0;n<4;++n)t[4*(i+e)+n]=a()*256}let o=e=>Math.max(0,Math.min(1,e)),s=e=>{let t=.5+.5*Math.cos(e);return t*t*t*t};for(let r=0;r<e;++r){let i=4*r,a=i+12*e,c=(t[i]/127.5-1)*.63,l=(t[i+1]/127.5-1)*.63,u=o(t[i+2]/50),d=t[i+3]/255,f=t[i+4*e]/127.5-1,p=11.3+3.1*d,m=c*p,h=l*p*1.4,g=.55*s(m+h+5.1*d+.2*f)+.43*s(.85*(m-h)+4.4*d),_=Math.sqrt(n[r])*.63,v=_/(.077+.074*d),y=u*(.45+.55*d),b=y*(.33*o(1-Math.abs(v-.63)/.59)-.085*o(1-Math.abs(v-1.25)/.34))/Math.max(.001,_);t[a]=Math.round(128+255*c*b),t[a+1]=Math.round(128+255*l*b),t[a+2]=Math.round(255*y*o((1.02-v)*1.33)),t[a+3]=Math.round(255*(g*u+.27*(1-u)))}(function(e,t,n){let r=t*t,i=[[14,24,-13,26],[-7,27,-28,9],[-24,14,-26,-13],[-27,-7,-9,-28]];function a(){let e=g0(t,7,n),i=g0(t,19,n),a=g0(t,48,n),o=g0(t,121,n);for(let t=0;t<r;t++)e[t]=.023*e[t]+.0068*i[t]+.0019*a[t]+52e-5*o[t];return e}let o=a(),s=a(),c=function(e,t){let n=new Float32Array(e*e);for(let r=0;r<1450;r++){let r=t()*e,i=t()*e,a=t()*2*Math.PI,o=Math.cos(a),s=Math.sin(a),c=2.2+4.7*t(),l=c*(.4+.45*t()),u=.23+.77*t();for(let t=Math.floor(i-c);t<i+c;t++)for(let a=Math.floor(r-c);a<r+c;a++){let d=a+.5-r,f=t+.5-i,p=(d*o+f*s)/c,m=(f*o-d*s)/l,h=p*p+m*m;if(h>=1)continue;let g=Math.max(0,1-3.6*(h-.45)**2),_=u*(.24*(1-h)**2+g*g*Math.max(0,m+.22)),v=(t&511)*e+(a&511);n[v]=Math.max(n[v],_)}}return n}(t,n),l=g0(t,15,n),u=g0(t,23,n),d=g0(t,88,n),f=g0(t,192,n),p=g0(t,30,n),m=g0(t,12,n),h=new Float32Array(r);for(let a=0;a<4;++a){let[g,_,v,y]=i[a],b=4*r*(4+a);for(let i=0;i<r;++i){let r=((i&511)+.5)/t+o[i],a=(Math.floor(i/t)+.5)/t+s[i],x=d[i],S=l[i],C=u[i],w=g*r+_*a+.39*m[i]+.11*C+.135*p[i],T=v*r+y*a+.31-.31*S+.12*p[i]-.14*C,E=_0(w,6.5+1.7*C,Math.max(0,.12-.7*C)),D=_0(T,7.1-1.7*S,Math.max(0,.12+.61*S)),O=E*Math.max(0,.45+.39*S+.32*p[i]+.21*x)+D*Math.max(0,.39+.4*C-.23*m[i]-.18*x),k=c[i]*Math.max(0,.7-.45*S+.3*x),A=b+4*i,j=.067*f[i]+.048*x+.075*(n()-.5);e[A+2]=Math.max(0,Math.min(255,Math.round(255*(.055+O-j)))),e[A+3]=Math.min(255,Math.round(255*k)),h[i]=-.01*O+.0032*k+7e-4*x+.017*j}let x=255*t/12.9024;for(let n=0;n<r;++n){let r=b+4*n,i=n&-512,a=h[i+(n+1&511)]-h[i+(n-1&511)],o=h[n+t&262143]-h[n-t&262143];e[r]=Math.max(0,Math.min(255,Math.round(128+x*a))),e[r+1]=Math.max(0,Math.min(255,Math.round(128+x*o)))}for(let n=0;n<t;++n){let i=b+4*t*(2*n&511);for(let o=0;o<t;++o){let s=i+4*(2*o&511)+2,c=s+4*t;e[8*r+4*(n*t+o)+a]=Math.round((e[s]+e[s+4]+e[c]+e[c+4])*.25)}}}})(t,512,a);let l=new nr(t,512,512,8);return l.name=`Skin • pores / grain / furrows`,l.wrapS=l.wrapT=dc,l.generateMipmaps=!0,l.magFilter=c,l.minFilter=u,l.needsUpdate=!0,l}(),f=function(e){let{width:t,data:n}=e.metric.image,r=new Uint8Array(t*t).fill(16),i=e.atlas?.mask,a=e.atlas?.size;for(let e=0;e<t;++e)for(let o=0;o<t;++o){let s=e*t+o;o&&e&&o!==t-1&&e!==t-1&&n[s*4+3]||(r[s]=0),i&&!i[Math.floor((e+.5)*a/t)*a+Math.floor((o+.5)*a/t)]&&(r[s]=0),r[s]&&(r[s]=Math.min(r[s],r[s-1]+1,r[s-t]+1))}for(let e=r.length-t-2;e>=t;--e)r[e]&&(r[e]=Math.min(r[e],r[e+1]+1,r[e+t]+1));let o=new Uint16Array(t*t*8);o.set(n);for(let e=0;e<r.length;++e)o[4*e+2]=_a.toHalfFloat(Math.min(1,r[e]/8));let s=new nr(o,t,t,2);return s.type=v,s.name=`Skin • metric / activity`,s.minFilter=s.magFilter=c,s.needsUpdate=!0,s}(i),p=function(){let e=new Uint8Array(65536),t=new Float64Array(384),n=new Float64Array(128),r=new Float64Array(128);for(let e=0;e<128;e++)n[e]=Math.max(-1,(e-64)/63),r[e]=Math.sqrt(1-n[e]**2);let i=new Float64Array(48),a=new Float64Array(48),o=new Float64Array(48);for(let s=0;s<128;s++){let c=4*(s/127)**2;t.fill(0);for(let{variance:e,weight:s}of tv){let l=c*Math.sqrt(e),u=2*Math.asin(Math.min(1,2.25*l))/48,d=0;for(let e=0;e<48;e++){let t=(e+.5)*u,n=l?2*Math.sin(t*.5)/l:0;i[e]=Math.cos(t),a[e]=Math.sin(t),o[e]=Math.exp(-.5*n*n),d+=2*o[e]}for(let e=0;e<128;e++){let c=0;for(let t=0;t<48;t++){let s=n[e]*i[t],l=r[e]*a[t];c+=(Math.max(0,s+l)+Math.max(0,s-l))*o[t]}for(let n=0;n<3;n++)t[e*3+n]+=s[n]*c/d}}for(let n=0;n<128;n++){let r=4*(s*128+n);for(let i=0;i<3;i++)e[r+i]=Math.round(255*t[n*3+i]);e[r+3]=255}}let s=new ps(e,128,128,E,d);return s.name=`Skin diffusion / NoL × curvature`,s.minFilter=s.magFilter=c,s.needsUpdate=!0,s}(),m=function(e,t){let{width:n,data:r}=t.image,i=r.subarray(4*n*n),a=4*n,o=e.dyn,s=e.height.texture;if(!(s.image.width===a*2&&s.image.height===a*2&&s.image.data instanceof Uint16Array&&o.every(e=>e.image.width===a&&e.image.height===a&&e.image.data instanceof Uint8Array&&e.image.data.byteOffset%4==0))){for(let e=3;e<i.length;e+=4)i[e]=cv(1);return{update(){},invalidate(){},dispose(){}}}let[c,l,u,d]=o.map(({image:{data:e}})=>new Uint32Array(e.buffer,e.byteOffset,a*a)),f=o[2].image.data,p=function(e,t,n){let r=t*8,i=r/64,a=e.image.data,o=new Uint8Array(t*t),s=new Uint8Array(i*i),c=new Uint8Array(i*i),l=!1,u=-1;function d(e=0,t=0,n=r,a=r){l=!0;for(let r=t>>6;r<Math.ceil(a/64);r++)s.fill(1,r*i+(e>>6),r*i+Math.ceil(n/64))}return{coverage:o,mark:d,update:function(){if(u!==e.version&&(d(),u=e.version),!l)return!1;let f=!1;for(let e=0;e<s.length;e++){if(!s[e])continue;s[e]=0;let l=e%i*8,u=Math.floor(e/i)*8,d=0;e:for(let e=0;e<64;e++){let t=(8*u+e)*r+8*l;for(let e=t;e<t+64;e++)if(a[e]&32767){d=1;break e}}if(d!==c[e]){c[e]=d;for(let e=Math.max(0,u-1);e<Math.min(t,u+9);e++)for(let r=Math.max(0,l-1);r<Math.min(t,l+9);r++){let i=e*t+r,a=i*4+3;if(o[i]+=d?1:-1,n[a]&&n[a]!==lv)continue;let s=o[i]?lv:0;n[a]!==s&&(n[a]=s,f=!0)}}}return l=!1,f}}}(s,n,i),m=new Uint8Array(n*n),h=new Uint32Array(n*n),g=[-1,-1,-1,-1],_=0,v=!0;function y(e,t,r,i){let a=Math.max(0,(e>>2)-3),o=Math.min(n,Math.ceil(r/4)+3),s=Math.max(0,(t>>2)-3),c=Math.min(n,Math.ceil(i/4)+3);for(let e=s;e<c;e++)for(let t=a;t<o;t++){let r=e*n+t;m[r]||(m[r]=1,h[_++]=r)}}let b=ov(e,(e,t,n,r,i)=>{e===s?p.mark(t,n,r,i):y(t,n,r,i)}),x=new Int32Array(128),S=new Uint8Array(a*a),C=[-1,1,-a,a];function w(e,t,n,r){let o=0,s=0,c=0,l=0,u=1;x[0]=e,S[e]=1;for(let e=0;e<u&&u<x.length;e++){let r=x[e],i=f[4*r],d=r%a,p=Math.floor(r/a);o=Math.max(o,i),s+=i,c+=(d+.5-t)*i,l+=(p+.5-n)*i;for(let e of C){if(e===-1&&!d||e===1&&d===a-1)continue;let t=r+e;if(!S[t]&&f[4*t]&&(x[u++]=t,S[t]=1,u===x.length))break}}for(let e=0;e<u;e++)S[x[e]]=0;u!==x.length&&(i[r]=cv(c/s),i[r+1]=cv(l/s),i[r+2]=cv(Math.sqrt(s/(o*uv))),i[r+3]=cv(o/255))}return{update:function(){for(let e=0;e<4;e++)o[e].version!==g[e]&&_<m.length&&y(0,0,a,a),g[e]=o[e].version;let e=p.update();if(_||v||e){for(let t=0;t<_;t++){let r=h[t],o=r%n*4,s=Math.floor(r/n)*4,g=Math.max(0,o-2),_=Math.min(a,o+6),v=Math.min(a,s+6),y=0,b=-1,x=1/0;for(let e=Math.max(0,s-2);e<v;e++)for(let t=g;t<_;t++){let n=e*a+t;if(y|=c[n]|l[n]|u[n]|d[n],!f[4*n])continue;let r=(t-o-1.5)**2+(e-s-1.5)**2;r<x&&(b=n,x=r)}let S=r*4,C=i[S],T=i[S+1],E=i[S+2],D=i[S+3];i[S]=i[S+1]=i[S+2]=0,i[S+3]=y?15360:p.coverage[r]?lv:0,b>=0&&w(b,o,s,S),(C!==i[S]||T!==i[S+1]||E!==i[S+2]||D!==i[S+3])&&(e=!0),m[r]=0}_=0,(e||v)&&(v&&t.addLayerUpdate(0),t.addLayerUpdate(1),t.needsUpdate=!0,v=!1)}},invalidate(){v=!0,g.fill(-1),p.mark()},invalidateHeight:p.mark,dispose:b}}(i,f),h=!e.extensions.has(`EXT_color_buffer_float`),g=function(e,t){let n=e.height.texture,{width:r,height:i}=n.image,a=Math.ceil(r/64),o=Math.ceil(i/64),s=new Uint8Array(a*o),l=new ms(new Float32Array(a*o*2),2).setUsage(pt),u=new rd;u.setAttribute(`position`,new wa([0,0,0,1,0,0,1,1,0,0,1,0],3)),u.setIndex([0,1,2,0,2,3]),u.setAttribute(`tileOrigin`,l);let f=new tr(r,i,{format:t?E:j,type:t?d:v,minFilter:c,magFilter:c,depthBuffer:!1,stencilBuffer:!1,samples:0,generateMipmaps:!1});f.texture.name=`SkinSlope`;let p=new fl({name:`SkinSlopeTiles`,defines:t?{PACK_SLOPE:1}:{},glslVersion:mt,vertexShader:`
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
`,uniforms:{uHeight:{value:n},tileStep:{value:new q(64/r,64/i)}},depthWrite:!1,depthTest:!1,toneMapped:!1,blending:0}),m=new pi,h=new bu,g=new ds(u,p);g.frustumCulled=!1,m.add(g);let _=0,y=-1;function b(e=0,t=0,n=r,c=i){let u=Math.max(0,Math.floor((e-2)/64)),d=Math.max(0,Math.floor((t-2)/64)),f=Math.min(a,Math.ceil((n+2)/64)),p=Math.min(o,Math.ceil((c+2)/64));for(let e=d;e<p;++e)for(let t=u;t<f;++t){let n=e*a+t;s[n]||(s[n]=1,l.setXY(_++,t,e))}}let x=ov(e,(e,t,r,i,a)=>{e===n&&b(t,r,i,a)});return{texture:f.texture,update:function(e){if(y!==n.version&&b(),!_)return 0;let t=e.getRenderTarget(),r=e.getActiveCubeFace(),i=e.getActiveMipmapLevel(),a=e.autoClear,o=e.xr.enabled;try{e.autoClear=!1,e.xr.enabled=!1,u.instanceCount=_,l.needsUpdate=!0,e.setRenderTarget(f),e.render(m,h),y=n.version;let t=_;return _=0,s.fill(0),t}finally{e.setRenderTarget(t,r,i),e.autoClear=a,e.xr.enabled=o}},invalidate:b,dispose(){x(),f.dispose(),u.dispose(),p.dispose()}}}(i,h),y=[i.static0,i.static1,i.static2],{width:b,height:x}=i.static0.image,S=b*x*4,C=new nr(new Uint8Array(S*3),b,x,3);C.name=`SkinStatic`,C.minFilter=C.magFilter=c;let w=[-1,-1,-1],T={uHeight:{value:i.height.texture},uMetric:{value:f},uSkinSlope:{value:g.texture},uSkinMacro:{value:1},uSkinStatic:{value:C},uSkinD0:{value:i.dyn[0]},uSkinD1:{value:i.dyn[1]},uSkinD2:{value:i.dyn[2]},uSkinD3:{value:i.dyn[3]},uPatient:{value:new En(2,.35,31,.52)},uContactCount:{value:0},uStrength:{value:new En(0,0,0,0)},uPress:{value:Array.from({length:4},()=>new En)},uPressR:{value:new En(0,0,0,0)},uBrowEye:{value:new En(s.glabella[1],s.trichion[1],s.exocanthion_l[0],s.exocanthion_l[1])},uNoseMouth:{value:new En(s.alare_l[0],s.alare_l[1],s.cheilion_l[0],s.cheilion_l[1])},uSkinDetail:{value:l},uSkinLUT:{value:p},uSkinDiffusion:{value:null},uSkinDebug:{value:0}},D=function(e,t){let n=new tr(1024,1024,{format:E,type:d,colorSpace:``,minFilter:c,magFilter:c,generateMipmaps:!1,samples:0,depthBuffer:!1,stencilBuffer:!1});n.texture.name=`Skin • base`;let{uPatient:r,uBrowEye:i,uNoseMouth:a,uSkinStatic:o}=t,s=new fl({name:`SkinBase`,vertexShader:`
in float skin;
out vec4 headPoint;
void main() {
  headPoint = vec4(position, skin);
  gl_Position = vec4(2.0 * uv - 1.0, (1.0-skin)*1e6, 1.0);
}
`,fragmentShader:sv,glslVersion:mt,defines:e.face?{SKIN_FACE:1}:{},side:2,depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1,uniforms:{uPatient:r,uBrowEye:i,uNoseMouth:a,uSkinStatic:o}}),l=new pi,u=new ed(-1,1,1,-1,0,1),f=new ds(e.geometry,s);f.frustumCulled=!1,l.add(f);let p=new X;return{texture:n.texture,render:function(e,t){let r=e.getRenderTarget(),i=e.getActiveCubeFace(),a=e.getActiveMipmapLevel(),o=e.autoClear,s=e.getClearAlpha(),c=e.xr.enabled;e.getClearColor(p);try{e.xr.enabled=!1,e.autoClear=!1,t?.render(e,u),e.setRenderTarget(n),e.setClearColor(0,0),e.clear(!0,!1,!1),e.render(l,u)}finally{e.setRenderTarget(r,i,a),e.setClearColor(p,s),e.autoClear=o,e.xr.enabled=c}},dispose:function(){n.dispose(),s.dispose()}}}(r,T);T.uSkinBase={value:D.texture};let O=function(e,t){let n=new hl({name:`PoreSkin`,color:0xffffff,metalness:0,ior:1.402,roughness:.52,shadowSide:0});n.customProgramCacheKey=()=>`pore-skin-`+n.defines.SKIN_LEVEL;let r=new En;return n.onBeforeRender=(e,i,a,o,s)=>{let c=!1;if(t.length&&a.isPerspectiveCamera&&n.defines.SKIN_MICRO&&n.defines.SKIN_LEVEL>0){let i=s.modelViewMatrix.elements,o=e.getCurrentViewport(r).w,l=a.projectionMatrix.elements,u=.023*o*Math.hypot(l[5],1+Math.abs(l[9]))+(n.defines.SKIN_FAR?12:20);c=!0;for(let{min:e,max:n}of t)if(-i[14]-i[2]*(i[2]>0?n.x:e.x)-i[6]*(i[6]>0?n.y:e.y)-i[10]*(i[10]>0?n.z:e.z)<=u){c=!1;break}}c!==!!n.defines.SKIN_FAR&&(c?n.defines.SKIN_FAR=1:delete n.defines.SKIN_FAR,n.needsUpdate=!0)},n.onBeforeCompile=t=>{Object.assign(t.uniforms,e),C0(t,`surface`),t.defines.SKIN_LEVEL===2&&t.defines.SKIN_CACHE&&!t.numRectAreaLights&&(t.vertexShader=`#define SKIN_CLOUD_CACHE
`+t.vertexShader),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
`+T0).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>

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
`).replace(`#include <normal_fragment_maps>`,ev).replace(`#include <lights_fragment_begin>`,function(e){let t=Td.lights_fragment_begin;if(e.defines.SKIN_LEVEL===3||e.numSpotLights!==2||e.numRectAreaLights)return t;let n=t.indexOf(`getSpotLightInfo(`),r=t.indexOf(`#pragma unroll_loop_end`,n),i=t.indexOf(`getDirectionalLightInfo(`);if(n<0||r<0||i<0)return t;let a=r+23;return t.slice(0,n)+t.slice(n,a).replace(`RE_Direct(`,`skinGather(`)+`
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
`)))}(t)},n}(T,hv(r));r.face&&(O.defines.SKIN_FACE=1),h&&(O.defines.PACK_SLOPE=1);let k=r.geometry.attributes.position,A=null,M=!1;for(let e of Object.values(mv))O.defines[e]=1;O.defines.SKIN_DEBUG=0;let N=new ds(r.geometry,O);N.name=`Пора • голова`,N.frustumCulled=!1,N.castShadow=N.receiveShadow=!0,N.customDepthMaterial=gv(new gl({depthPacking:3201}),T),N.customDistanceMaterial=gv(new _l,T);let P={heightVersion:0,heightTiles:0,sssUpdates:0,baseUpdates:0},F=null,I=!0,L=null;function R(e=`all`,t=!1){(e===`base`||e===`all`)&&(I=!0,w.fill(-1),A&&(M=!0)),(e===`height`||e===`all`)&&g.invalidate(),e===`height`&&m.invalidateHeight?.(),e===`all`&&m.invalidate(),e!==`base`&&F?.invalidate(t)}let ee=()=>R(`all`,!0);function z(n){let i=dv.indexOf(n);if(i<0)throw RangeError(`Неизвестное качество кожи `+n);i>=2&&h&&!e.extensions.has(`EXT_color_buffer_half_float`)&&(i=1),O.defines.SKIN_LEVEL!==i&&(i===2&&!A&&!h&&r.grid&&k.itemSize===3&&!k.isInterleavedBufferAttribute&&k.array instanceof Float32Array&&(A=function(e){let t=Math.ceil(e.count/1024),n=new tr(1024,t,{format:j,type:_,depthBuffer:!1,stencilBuffer:!1,minFilter:a,magFilter:a,generateMipmaps:!1});n.texture.name=`Skin • vertex noise`;let r=new fl({name:`SkinClouds`,glslVersion:mt,depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1,uniforms:{uRows:{value:t}},vertexShader:`
      uniform float uRows;
      flat out vec2 clouds;
      ${x0}
      void main() {
        vec2 cell = vec2(gl_VertexID & 1023, gl_VertexID >> 10);
        gl_Position = vec4((cell+0.5)*2.0/vec2(1024.0,uRows)-1.0,0.0,1.0);
        gl_PointSize = 1.0;
        clouds = skinClouds(position);
      }`,fragmentShader:`
      flat in vec2 clouds;
      out vec2 value;
      void main() { value = clouds; }`}),i=new lo;i.setAttribute(`position`,new xa(e.array,3));let o=new Es(i,r);o.frustumCulled=!1;let s=new pi;return s.add(o),{texture:n.texture,render:function(e,t){try{e.setRenderTarget(n),e.render(s,t)}finally{i.dispose()}},dispose(){n.dispose(),r.dispose()}}}(k),T.uSkinClouds={value:A.texture},O.defines.SKIN_CACHE=1,M=I=!0),F?.dispose(),T.uSkinDiffusion.value=null,F=i>=2?function(e,t,n,r,i){let a=r===`ultra`,o=a?tv.slice(1):[rv[0]],s=a?768:256;function l(e,t=1){let n=new tr(s,s,{type:v,depthBuffer:!1,stencilBuffer:!1,count:t,minFilter:c,magFilter:c,generateMipmaps:!1});return n.texture.name=`Skin • `+e,n}let u=l(`direct`,2),d=l(`horizontal`,a?1:2),f=l(`diffusion`),p=new pi,m=i?.geometry??t.geometry,h=new ds(a?m:function(e,t){let{w:n,h:r,count:i}=t||{};if(!Number.isInteger(n)||!Number.isInteger(r)||n<3||r<3||i!==(n+1)*(r+1)||i>e.attributes.position.count)return e;let a=Math.ceil(n/3),o=Math.ceil(r/3),s=(a+1)*(o+1),c=new lo;for(let t of[`position`,`normal`,`tangent`,`uv`,`skin`]){let l=e.getAttribute(t);if(!l||l.count<i||l.isInterleavedBufferAttribute||l.normalized)return e;let u=new xa(new Float32Array(s*l.itemSize),l.itemSize);for(let e=0,t=0;e<=o;e++){let i=Math.min(e*3,r)*(n+1);for(let e=0;e<=a;e++)u.copyAt(t++,l,i+Math.min(e*3,n))}c.setAttribute(t,u)}let l=c.attributes.uv.array,u=c.attributes.normal.array,d=(e,t,n)=>(l[2*t]-l[2*e])*(l[2*n+1]-l[2*e+1])-(l[2*t+1]-l[2*e+1])*(l[2*n]-l[2*e]),f=(e,t)=>u[e*3]*u[t*3]+u[e*3+1]*u[t*3+1]+u[e*3+2]*u[t*3+2],p=s<=65535?new Uint16Array(a*o*6):new Uint32Array(a*o*6);for(let t=0,n=0;t<o;t++)for(let r=0;r<a;r++){let i=t*(a+1)+r,o=i+1,s=i+a+1,c=s+1,l=d(i,o,c)>0&&d(i,c,s)>0,u=d(i,o,s)>0&&d(o,c,s)>0;if(!l&&!u)return e;let m=l&&(!u||f(i,c)>f(o,s));p[n++]=i,p[n++]=o,p[n++]=m?c:s,p[n++]=m?i:o,p[n++]=c,p[n++]=s}return c.setIndex(new xa(p,1))}(m,i?.grid),function(e){let t=new ml({name:`SkinIrradiance`,toneMapped:!1,fog:!1,depthTest:!1,depthWrite:!1,blending:0,side:2});return t.defines.SKIN_ATLAS=1,t.defines.SKIN_LEVEL=2,t.defines.SKIN_MACRO=1,e.uSkinSlope?.value?.type===1009&&(t.defines.PACK_SLOPE=1),t.customProgramCacheKey=()=>`skin-uv`,t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <fog_vertex>`,`#include <fog_vertex>
 gl_Position.z = (1.0 - skin) * 1e6;`),C0(t,`atlas`),t.fragmentShader=iv},t}(n));h.frustumCulled=!1,p.matrixWorldAutoUpdate=!1,p.add(h);let g=new ed(-1,1,1,-1,0,1),_=new WeakMap,y=!0,b=-1/0,x=null,S=!1;function C(e=!1){y=!0,e&&(b=-1/0)}function w(){C(!0)}let T=[],E=0;function D(e=0){T[E]!==e&&(T[E]=e,y=!0),E++}function O(e){e.updateWorldMatrix(!0,!1,!0);let t=e.matrixWorld.elements;for(let e=0;e<16;++e)D(t[e])}function k(e){if(!e.isLight||!e.layers.test(g.layers)||!(e.isDirectionalLight||e.isPointLight||e.isSpotLight||e.isRectAreaLight||e.isSunLight))return;D(e.id),D(e.layers.mask),O(e),e.target&&O(e.target),D(e.color.r),D(e.color.g),D(e.color.b),D(e.intensity),D(e.width),D(e.height),D(e.distance),D(e.decay),D(e.angle),D(e.penumbra),D(e.map?.id??-1),e.map&&(D(e.map.version),D(e.shadow.focus),D(e.shadow.aspect),D(e.shadow.mapSize.width/e.shadow.mapSize.height),D(e.shadow.camera.near),D(e.distance||e.shadow.camera.far),D(e.shadow.camera.zoom));let t=_.get(e);t||(t=Object.create(e),t.children=[],t.castShadow=!1,t.parent=p,_.set(e,t)),p.children.push(t)}let A=new pi,j=new ed(-1,1,1,-1,0,1),M=new lo;M.setAttribute(`position`,new wa([-1,-1,0,3,-1,0,-1,3,0],3));let N=e=>Math.sqrt(e.variance/.9243),P=new q(0,N(rv[1]));function F(e){let t=e&&a;return new fl({name:e?`SkinVertical`:`SkinHorizontal`,vertexShader:`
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
`,glslVersion:mt,defines:{VERTICAL:e,PAIRED:!a},depthWrite:!1,depthTest:!1,toneMapped:!1,blending:t?2:0,transparent:t,premultipliedAlpha:t,uniforms:{uSource:{value:e?d.texture:u.texture},uGuide:{value:u.textures[1]},uMetric:n.uMetric,uAxis:{value:e?new q(0,1):new q(1,0)},uWeight:{value:new J},uSigma:{value:P},uSecond:{value:d.textures[1]},uOriginal:{value:u.texture},uSecondWeight:{value:new J().fromArray(rv[1].weight)}}})}let I=F(!1),L=F(!0),R=new ds(M,I);R.frustumCulled=!1,A.add(R);let ee=new X;function z(e){let r=e.getRenderTarget(),i=e.getActiveCubeFace(),s=e.getActiveMipmapLevel(),c=e.autoClear,l=e.getClearAlpha(),m=e.xr.enabled;e.getClearColor(ee);try{e.xr.enabled=!1,e.autoClear=!1,e.setClearColor(0,0),h.matrixWorld.copy(t.matrixWorld),h.layers.mask=g.layers.mask,e.setRenderTarget(u),e.clear(!0,!1,!1),e.render(p,g),a&&(e.setRenderTarget(f),e.clear(!0,!1,!1));for(let t of o)P.x=a?N(t):Math.sqrt(t.variance),R.material=I,e.setRenderTarget(d),e.render(A,j),R.material=L,L.uniforms.uWeight.value.fromArray(t.weight),e.setRenderTarget(f),e.render(A,j);n.uSkinDiffusion.value=f.texture}finally{e.setRenderTarget(r,i,s),e.setClearColor(ee,l),e.autoClear=c,e.xr.enabled=m}}return{render:function(n,r){if(S)return!1;x!==n&&(x?.domElement?.removeEventListener?.(`webglcontextrestored`,w),x=n,x.domElement?.addEventListener?.(`webglcontextrestored`,w),C(!0));let i=performance.now();if(i<b)return!1;try{return E=0,g.layers.mask=r.layers.mask,D(g.layers.mask),O(t),e.traverseVisible(k),T.length!==E&&(y=!0,T.length=E),y?(y=!1,b=i+50,z(n),!0):!1}catch(e){throw C(!0),e}finally{p.children.length=1}},invalidate:C,dispose:function(){S=!0,x?.domElement?.removeEventListener?.(`webglcontextrestored`,w),x=null,n.uSkinDiffusion.value===f.texture&&(n.uSkinDiffusion.value=null);for(let e of[u,d,f])e.dispose();h.geometry!==m&&h.geometry.dispose(),h.material.dispose(),I.dispose(),L.dispose(),M.dispose()}}}(t,N,T,dv[i],r):null,O.defines.SKIN_LEVEL=i,O.needsUpdate=!0)}return z(o),{mesh:N,object3d:N,setQuality:z,setFeatures:function(e){for(let[t,n]of Object.entries(e)){if(!Object.hasOwn(mv,t)||typeof n!=`boolean`)throw TypeError(`Неизвестный переключатель кожи `+t);let e=mv[t];O.defines[e]!==+n&&(O.defines[e]=+n,t===`macro`&&(T.uSkinMacro.value=+n,P.heightVersion++),(t===`macro`||t===`sss`)&&F?.invalidate(!0),O.needsUpdate=!0)}},invalidate:R,stats:P,setPatient(e={}){let t=T.uPatient.value,n=t.x,r=t.y,i=t.z;t.set(pv(e.phototype??t.x,1,6),pv(e.flush??t.y,0,1),pv(e.age??t.z,20,45),pv(e.sebum??t.w,0,1)),(t.x!==n||t.y!==r||t.z!==i)&&(I=!0)},setContacts(e=[]){let t=0;for(let n=0;n<Math.min(e.length,4);n++){let{x:r,y:i,z:a,r:o,k:s,R:c=0}=e[n];if(!(o>0&&s>0))continue;let l=T.uPress.value[t],u=1/(o*o),d=pv(s,0,1);l.set(r,i,a,u),T.uPressR.value.setComponent(t,c),T.uStrength.value.setComponent(t++,d)}T.uContactCount.value=t},setDebug(e){let t=fv.indexOf(e);if(t<0)throw RangeError(`Неизвестный канал кожи `+e);O.defines.SKIN_DEBUG!==+(t!==0)&&(O.defines.SKIN_DEBUG=+(t!==0),O.needsUpdate=!0),T.uSkinDebug.value=t},preRender(t=e,i=n){if(P.heightTiles=0,N.visible){L!==t&&(L?.domElement?.removeEventListener?.(`webglcontextrestored`,ee),L=t,L.domElement?.addEventListener?.(`webglcontextrestored`,ee),ee());for(let e=0;e<y.length;e++)w[e]!==y[e].version&&(C.image.data.set(r.face?.[`static`+e]??y[e].image.data,e*S),C.needsUpdate=!0,w[e]=y[e].version,I=!0);m.update(),I&&(D.render(t,M?A:null),M=I=!1,P.baseUpdates++),O.defines.SKIN_MACRO&&(P.heightTiles=g.update(t),P.heightTiles&&(P.heightVersion++,F?.invalidate())),O.defines.SKIN_SSS&&F?.render(t,i)&&P.sssUpdates++}},resize(e,t){},dispose(){L?.domElement?.removeEventListener?.(`webglcontextrestored`,ee),L=null,D.dispose(),A?.dispose(),m.dispose(),g.dispose(),F?.dispose(),F=null,T.uSkinDiffusion.value=null,l.dispose(),C.dispose(),f.dispose(),p.dispose(),O.dispose(),N.customDepthMaterial.dispose(),N.customDistanceMaterial.dispose()}}}var vv=new J;function yv(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;vv.copy(t),vv[r]=0,vv.normalize();let l=.5*o/(o+s),u=1-vv.angleTo(e)/c;return Math.sign(vv[n])===1?u*l:s/(o+s)+l+l*(1-u)}var bv=class e extends oc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new J,c=new J,l=new J(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new J,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=yv(m,c,`z`,`y`,i,n),f[a+1]=1-yv(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-yv(m,c,`z`,`y`,i,n),f[a+1]=1-yv(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-yv(m,c,`x`,`z`,i,e),f[a+1]=yv(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-yv(m,c,`x`,`z`,i,e),f[a+1]=1-yv(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-yv(m,c,`x`,`y`,i,e),f[a+1]=1-yv(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=yv(m,c,`x`,`y`,i,e),f[a+1]=1-yv(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function xv(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new lo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Sv(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Sv(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Sv(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new xa(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Cv(e,t,n=0){return new ml({name:e,vertexColors:!0,roughness:t,metalness:n})}function wv(e){let t=new Map;function n(e,n,r,i=[0,0,0],a){a&&r.applyQuaternion(new ln().setFromEuler(new mr(...a))),r.translate(...i);let o=r.attributes.position.count;if(r.index||r.setIndex(Array.from({length:o},(e,t)=>t)),!r.attributes.color){let e=new X(n),t=new Float32Array(o*3);for(let n=0;n<o;n++)e.toArray(t,n*3);r.setAttribute(`color`,new xa(t,3))}t.has(e)||t.set(e,[]),t.get(e).push(r)}return{add:n,box:function(e,t,r,i,a=0,o,s=1){n(e,t,a?new bv(...i,s,a):new oc(...i),r,o)},rod:function(e,t,r,i,a,o=12){let s=new J(...r),c=new J(...i),l=c.clone().sub(s),u=new sc(a,a,l.length(),o);u.applyQuaternion(new ln().setFromUnitVectors(new J(0,1,0),l.normalize())),n(e,t,u,s.lerp(c,.5).toArray())},build:function(n=!1){let r=new ai;r.name=e;for(let[i,a]of t){let t=new ds(xv(a),i);t.name=e+` / `+i.name,t.receiveShadow=n,r.add(t)}return r}}}function Tv(e,t,n,r,i,a=0){let o=[],s=[],c=[],l=[],u=new X(6656655),d=new X(0xb4ceca);function f(e,t,n,r,i){o.push(e,t,n),s.push(e/24,t/24),c.push(r.r*i,r.g*i,r.b*i)}let p=[...Array.from({length:16},(e,t)=>[(t+1)*.048,0,1]),[.79,0,1],[.805,-.2,.99],[.817,-1.2,.83],[.825,-2.6,.5],[.833,-1.1,.84],[.85,-.2,1],[.88,-.5,1],[.922,-1.7,1],[.956,-4.6,1],[.98,-9,1],[.995,-15,1],[1,-22,.99],[1,-n+13,.93],[.994,-n+6,.89],[.97,-n+1,.84],[.91,-n,.81]];f(0,0,i(0,0),u,1);let m=[];for(let o=0;o<p.length;o++){let[s,c,d]=p[o];for(let p=0;p<r;p++){let h=2*Math.PI*p/r,g=Math.cos(h),_=Math.sin(h),v=s/(g**4+_**4)**.25,y=t*v*_,b=e*v*g*(1-a*$(0,1,y/t)),x=(Math.sin(31*h+7*s+2*Math.sin(5*h))+.6*Math.sin(19*h-8*s))*(.55+.4*Math.sin(7*h)),S=c+(i(b,y)+1.15*x*m1(s-.78,.093))*(1-$(21,n,-c));f(b,y,S,u,d),s===.79&&m.push(new J(b,y,S+.23));let C=1+o*r+p,w=1+o*r+(p+1)%r;o?l.push(C-r,C,w,C-r,w,w-r):l.push(0,C,w)}}let h=o.length/3;f(0,0,-n,u,.8);for(let e=0;e<r;e++)l.push(h,h-r+(e+1)%r,h-r+e);for(let e=0;e<r;e++){let t=m[e],n=m[(e+1)%r],i=new J(n.y-t.y,t.x-n.x,0).setLength(.31),a=Math.max(1,Math.round(t.distanceTo(n)/5));for(let e=0;e<a;e++){let r=o.length/3;for(let r of[.14,.86]){let o=t.clone().lerp(n,(e+r)/a);for(let e of[-1,1])f(o.x+e*i.x,o.y+e*i.y,o.z,d,1)}l.push(r,r+1,r+2,r+1,r+3,r+2)}}let g=new lo;return g.setAttribute(`position`,new wa(o,3)),g.setAttribute(`uv`,new wa(s,2)),g.setAttribute(`color`,new wa(c,3)),g.setIndex(l),g.computeVertexNormals(),g}function Ev(e){let{porion_l:t,porion_r:n,cervicale:r}=e.landmarks,i=(t[0]+n[0])/2,a=(t[1]+n[1])/2+15,o=e.geometry.attributes.position,s=1/0;for(let e=0;e<o.count;e++){let t=o.getX(e)-i;Math.abs(t)<110&&o.getY(e)>r[1]&&o.getY(e)<a+135&&(s=Math.min(s,o.getZ(e)-.0025*t*t))}return[i,a,Number.isFinite(s)?s-7:-103]}function ey(e,t,n,r=0){let i=new tl([[0,-1],[.8,-1],[.93,-.94],[.98,-.55],[1,0],[.98,1],[0,1]].map(([e,t])=>new q(e,t)),64);i.rotateX(Math.PI/2);let a=i.attributes.position;for(let i=0;i<a.count;i++){let o=a.getX(i),s=a.getY(i),c=Math.hypot(o,s)/Math.max(.001,(o**4+s**4)**.25);a.setXYZ(i,e*c*o*(1-r*$(0,1,c*s)),t*c*s,n*a.getZ(i))}return i.computeVertexNormals(),i}function ty(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var ny=class e{constructor(e=1){this.seed=e>>>0,this._next=ty(this.seed),this._spare=null}next(){return this._next()}range(e,t){return e+(t-e)*this._next()}int(e){return Math.floor(this._next()*e)}chance(e){return this._next()<e}pick(e){return e[this.int(e.length)]}normal(e=0,t=1){if(this._spare!==null){let n=this._spare;return this._spare=null,e+t*n}let n=0,r=0;for(;n===0;)n=this._next();for(;r===0;)r=this._next();let i=Math.sqrt(-2*Math.log(n));return this._spare=i*Math.sin(2*Math.PI*r),e+t*i*Math.cos(2*Math.PI*r)}logNormal(e,t){return e*Math.exp(this.normal(0,t))}weighted(e,t){let n=0;for(let r of e)n+=t(r);let r=this._next()*n;for(let n of e)if((r-=t(n))<=0)return n;return e[e.length-1]}fork(t=0){return new e(this.seed*0x9e3779b1+(t|0)*40503+this.int(1<<30)>>>0)}};function ry(e){let t=new Float32Array(65536),n=ty(e?916:149),r=(e,t)=>(e&255)+256*(t&255),i=Math.PI*2;for(let n=0;n<256;n++)for(let a=0;a<256;a++)if(e)t[r(a,n)]=.18*(Math.sin(i*a/8)+Math.sin(i*n/8));else{let e=Math.sin(Math.PI*(a+n)/16),i=Math.sin(Math.PI*(a-n)/16);t[r(a,n)]=-.55*Math.exp(-5*(e*e+i*i))}function a(e,n,i){let a=Math.floor(e),o=Math.floor(n),s=e-a,c=n-o;t[r(a,o)]+=(1-s)*(1-c)*i,t[r(a+1,o)]+=s*(1-c)*i,t[r(a,o+1)]+=(1-s)*c*i,t[r(a+1,o+1)]+=s*c*i}for(let t=0;t<(e?4e3:2500);t++){let t=i*n(),r=Math.cos(t),o=Math.sin(t),s=256*n(),c=256*n(),l=e?3+3*n():16+32*n(),u=.12+.21*n();for(let t=0;t<l;t++){let n=t/l,i=e?l*Math.sin(4*n):t,d=e?2*Math.cos(4*n):1.8*Math.sin(3*n);a(s+r*i-o*d,c+o*i+r*d,u)}}let o=new Uint8Array(262144);for(let n=0;n<256;n++)for(let i=0;i<256;i++){let a=r(i,n)*4,s=t[r(i-1,n)]-t[r(i+1,n)],c=t[r(i,n-1)]-t[r(i,n+1)],l=e?.95:1.55,u=127/Math.sqrt(s*s+c*c+l*l);o[a]=128+u*s,o[a+1]=128+u*c,o[a+2]=128+u*l,o[a+3]=255}let s=new ps(o,256,256);return s.wrapS=s.wrapT=dc,s.generateMipmaps=!0,s.magFilter=c,s.minFilter=u,s.needsUpdate=!0,s}var{sin:iy,cos:ay,atan2:oy,hypot:sy,PI:cy}=Math,ly=2*cy;function uy(e,t,n,r,i,a){let o=n+1,s=o*(r+1),c=new Float32Array(s*3),l=new Float32Array(s*3),u=new Float32Array(s*2),d=[];for(let e=0;e<=r;e++)for(let t=0;t<=n;t++){let s=e*o+t,[f,p,m,h,g]=a(ly*(t/n-.5),e,t);if(c.set([f,p,m],3*s),l.set([h,h,h],3*s),u.set([(t/n-.5)*(i?34:58),g/16],2*s),t<n&&e<r){let e=s+1,t=s+o,n=t+1;i?d.push(s,e,t,e,n,t):d.push(s,t,e,e,t,n)}}let f=new lo;f.setAttribute(`position`,new xa(c,3)),f.setAttribute(`uv`,new xa(u,2)),f.setAttribute(`color`,new xa(l,3)),f.setIndex(d),f.computeVertexNormals();let p=f.attributes.normal,m=new J,h=new J;for(let e=0;e<=r;e++){let t=o*e;m.fromBufferAttribute(p,t).add(h.fromBufferAttribute(p,t+n)).normalize(),p.setXYZ(t,m.x,m.y,m.z),p.setXYZ(t+n,m.x,m.y,m.z)}let g=new ds(f,t);return g.name=e,g.receiveShadow=g.castShadow=!0,g}var dy=ay(.55),fy=iy(.55);function py(e,t,n){let r=t*fy+n*dy;return[oy(e,r),oy(t*dy-n*fy,sy(e,r)),sy(e,t,n)]}var my=J,hy=new my(-160,136,444),gy=new my(0,8,91),_y=gy.clone().sub(hy).normalize(),vy=_y.clone().cross(new my(0,1,0)).normalize(),yy=new ir().makeBasis(vy,_y.clone().cross(vy),_y).setPosition(hy),by=0xe3e7e1,xy=0xd7e1e2,Sy=[0xad7045,8693666,0xc7d9d4,0xe2dbc8];function Cy(e,t){return new tl(e.map(([e,t])=>new q(e,t)),t)}function wy(e,t,n,r,i,a,o){let{poly:s,lacquer:c,metal:l}=t,u=o%3==0,d=o%3==2,f=(u?1.25:3.6)*a,p=a*(u?.93:.46),m=[[0,0],[a*.9,0],[a,3],[a,f*.82],[.96*a,f*.9],[p,f],[p,f+4],[0,f+4]];e.add(c,Sy[o%4],Cy(m,16),[n,r,i]);let h=(t,a,o,s,c)=>e.rod(t,a,[n,r+s,i],[n,r+s+c,i],o,16);h(s,o%2?0xd8d7bf:by,a+.45,f*.21,f*.47),h(s,o%2?4748919:0xb49872,a+.7,f*.27,f*.045),h(l,xy,p+1,f+2,3),h(c,o%4?by:4608595,p+1.6,f+5,.47*a),d&&(h(c,by,5,f+5+.47*a,16),e.box(c,by,[n+10,r+f+21+.47*a,i],[45,9,15],4))}var Ty=`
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
`,Ey=`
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
`;Ty+Ey+``;var e2=`
  uniform sampler2D uHdr;
  uniform bool uDof, uBloom;
  out vec4 result;
  vec3 bright(vec3 c) {
    float m = max(c.r, max(c.g, c.b));
    return min(c, vec3(10.)) * smoothstep(.88, 2.15, m);
  }
`,t2=Ty+Ey+e2+`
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
`;Ty+e2+``;var n2=`
  vec4 finishColor(vec3 c) {
    float grain = fract(52.9829189 * fract(gl_FragCoord.x * .06711056 + gl_FragCoord.y * .00583715));
    return vec4(c + (grain - .5) * (.85 / 255.), 1.);
  }
`,r2=Ty+n2+`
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
`,i2=n2+`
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
`,a2=new Y().fromArray([.8566271533,.1373189729,.111898213,.0951212405,.7612419906,.0767994186,.0482516061,.1014390365,.8113023684]).multiply(new Y().fromArray([.6274,.0691,.0164,.3293,.9195,.088,.0433,.0113,.8956])),o2=new Y().fromArray([1.1271005818,-.1413297635,-.1413297635,-.1106066431,1.1578237022,-.1106066431,-.0164939387,-.0164939387,1.2519364066]),s2=new Y().fromArray([1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187]);function c2(e){let t=cn.clamp((Math.log2(Math.max(e,1e-10))+12.47393)/16.5,0,1);return(((((15.5*t-40.14)*t+31.96)*t-6.868)*t+.4298)*t+.1191)*t-.00232}function l2(e){return e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055}function u2(e){return e.applyMatrix3(a2),e.set(c2(e.x),c2(e.y),c2(e.z)).applyMatrix3(o2),e.set(Math.max(0,e.x)**2.2,Math.max(0,e.y)**2.2,Math.max(0,e.z)**2.2),e.applyMatrix3(s2).clampScalar(0,1),e.set(l2(e.x),l2(e.y),l2(e.z))}var d2={low:{ao:0,lens:0,taps:0,history:0,blur:0},medium:{ao:4,lens:6,taps:4,history:0,blur:10},high:{combined:!0,ao:2,lens:2,history:0,blur:16},ultra:{ao:2,lens:3,taps:12,history:16,blur:22}};function f2(e,t){let n=0;for(let r=1/t;e>0;e=Math.floor(e/t),r/=t)n+=e%t*r;return n-.5}var p2=1/30;function m2(e){e.removeFromParent();let t=new Set;e.traverse(e=>{if(e.isMesh){t.add(e.geometry);for(let n of Array.isArray(e.material)?e.material:[e.material]){t.add(n);for(let e of Object.values(n))e?.isTexture&&t.add(e);n.uniforms?.uTexture?.value&&t.add(n.uniforms.uTexture.value)}e.isInstancedMesh&&t.add(e)}});for(let e of t)e.dispose()}function h2({renderer:e,scene:t,world:n,camera:r,head:i,quality:a=`high`}){var o;let s=new ai;s.name=`ENV`;let l=function(){let e=new ai;e.name=`Лампа-лупа`;let t=new Map,n=new ml({color:0xe7edee,roughness:.31,metalness:.12}),r=new ml({color:3688528,roughness:.7}),i=new ml({color:9018789,metalness:.76,roughness:.27}),a=new ml({color:4689556,roughness:.4}),o=new ml({color:0xe9eeee,roughness:.65,emissive:0xfff8ef,emissiveIntensity:4}),s=new ml({color:0xb6dadd,transparent:!0,opacity:.17,roughness:.065,metalness:.32,depthWrite:!1,envMapIntensity:1.5});function c(e,n){t.has(n)||t.set(n,[]),t.get(n).push(e.index?e.toNonIndexed():e)}function l(e,t,n,r,i=12){let a=t.clone().sub(e),o=e.clone().lerp(t,.5);c(new sc(n,n,a.length(),i).applyQuaternion(new ln().setFromUnitVectors(new my(0,1,0),a.normalize())).translate(o.x,o.y,o.z),r)}let u=(e,t,n)=>new my(e,t,n).applyMatrix4(yy);function d(e,t,n=80){c(new tl(t.map(([e,t])=>new q(e,t)),n).rotateX(Math.PI/2).applyMatrix4(yy),e)}d(n,[[59,-11],[60,-14],[66,-16],[86,-14],[94,-11],[97,-7],[97,7],[96,10],[93,12],[89,12],[88,9],[69,9],[68,12],[62,12],[59,9],[59,-11]]),d(i,[[96.8,-4],[97.4,-3.5],[97.4,-1.5],[96.8,-1]]),d(r,[[60,9.4],[57.5,9],[56,6],[56,-8],[59.4,-11.2]]),d(o,[[88.5,9.2],[87.2,11.8],[84,12.5],[73,12.5],[70.3,11.8],[68.7,9.2]]),d(s,[[0,-8],[21,-7.3],[42,-5.4],[57,-3],[57,3],[42,5.4],[21,7.3],[0,8]]);for(let e=0;e<6;++e){let t=e*Math.PI/3+.25,n=92*Math.cos(t),r=92*Math.sin(t);l(u(n,r,11),u(n,r,12.4),1.4,i,8)}let f=(e,t,n,r=32)=>c(new il(new _c(e),r,t,8,!1),n);f([u(82,-42,0),u(111,-43,0),u(122,-35,0),u(122,35,0),u(111,43,0),u(82,42,0)],5.4,n),c(new bv(28,11,5,2,2.4).translate(0,76,-15).applyMatrix4(yy),r),c(new bv(12,8,4,1,1.8).translate(-6,76,-17).applyMatrix4(yy),a),l(u(7,76,-16),u(7,76,-18),1.45,o,12);let p=new my(-337,-276,-216),m=new my(0,Math.cos(p0),Math.sin(p0)),h=p.clone().addScaledVector(m,244),g=new my(-490,240,91),_=u(-142,0,-10),v=u(-86,0,0);c(new bv(143,38,43,1,8).translate(-280,-276,-216),i),l(p,h,14,i,20),l(p,p.clone().addScaledVector(m,64),20,n,20),l(h.clone().addScaledVector(m,-38),h,17,n,20),l(_,v,13,n,20),l(u(-107,0,-4),v,16,i,20);let y=g.clone().sub(h).cross(_.clone().sub(g)).normalize();function b(e,t){let a=t.clone().sub(e).normalize(),o=y.clone().cross(a);for(let r of[-1,1]){let i=e.clone().addScaledVector(o,r*12),s=t.clone().addScaledVector(o,r*12),l=i.clone().lerp(s,.5);c(new bv(e.distanceTo(t),10,18,1,3).applyMatrix4(new ir().makeBasis(a,o,y).setPosition(l)),n)}let s=e.clone().addScaledVector(a,30).addScaledVector(o,6),u=t.clone().addScaledVector(a,-30).addScaledVector(o,-6);l(s,u,2.5,i),l(s,s.clone().lerp(u,.57),5.6,r)}b(h,g),b(g,_);for(let e of[h,g,_]){let t=t=>e.clone().addScaledVector(y,t);l(t(-13),t(13),21.5,n,28);for(let e of[-1,1])l(t(e*13),t(e*14),16,r,24),l(t(e*14),t(e*17),13.5,i,24),l(t(e*17),t(e*18),4.5,r,6)}let x=e=>e.clone().addScaledVector(y,18);f([p,p.clone().add(new my(-36,-36,12)),x(h).add(new my(24,-28,0)),x(h),x(h.clone().lerp(g,.5)).add(new my(-2,-33,0)),x(g),x(g.clone().lerp(_,.5)).add(new my(6,-42,-9)),x(_),u(-99,0,-8)],2.7,r,84);for(let[n,r]of t)e.add(new ds(xv(r),n));return o.name=`Diffuser`,e}(),d=function(e){let t=e.children.find(e=>e.material.name===`Diffuser`).material,n=new ai,r=new Eu(0xffffff,0,0,.69,.59,2),i=new Eu(0xffffff,0,0,.77,.7,2);r.position.copy(hy).addScaledVector(vy,-20),i.position.copy(hy).addScaledVector(vy,66),r.target.position.copy(gy),i.target=r.target,r.name=`Лупа`,r.shadow.camera.near=185,r.shadow.camera.far=650,r.shadow.focus=.274/r.angle,r.shadow.intensity=.86;let a=new nd(0xfff3e4,.71);a.position.set(380,-120,420);let o=new nd(0xc9e6ff,1.48);o.position.set(300,360,-320),n.add(r,i,r.target,a,a.target,o,o.target);let s={on:!0,power:.82,kelvin:5350};function c(e={}){e.on!==void 0&&(s.on=!!e.on),Number.isFinite(e.power)&&(s.power=cn.clamp(e.power,0,1)),Number.isFinite(e.kelvin)&&(s.kelvin=cn.clamp(e.kelvin,3500,7500));let n=(s.kelvin-5600)/2100;r.color.setRGB(1,1,1).lerp(n<0?new X(1,.69,.41):new X(.75,.87,1),Math.abs(n)),i.color.copy(r.color);let a=s.on?s.power:0;r.intensity=2.8*a*r.position.distanceToSquared(gy),i.intensity=.94*a*i.position.distanceToSquared(gy),t.emissive.copy(r.color),t.emissiveIntensity=7.5*a}return c(),{group:n,key:r,soft:i,fill:a,rim:o,setLamp:c,state:s}}(l),f=function(e,t,n,r){let i=new pi,a=function(){let e=wv(`Treatment room`),{box:t,rod:n,add:r}=e,i={wall:Cv(`Plaster`,.91),poly:Cv(`Cabinetry`,.55),lacquer:Cv(`Glaze`,.22,.06),metal:Cv(`Brushed steel`,.29,.83),luminous:new Eo({name:`Light panels`,vertexColors:!0})},{wall:a,poly:o,luminous:s,metal:c}=i;t(a,0xd7dbd4,[0,1380,260],[3700,40,4080]),r(a,null,function(){let e=new nl(3700,4080,36,40);e.rotateX(-Math.PI/2).translate(0,-1190,260);let t=e.attributes.position,n=new Float32Array(t.count*3),r=new X(0xadbbb8);for(let e=0;e<t.count;e++){let i=t.getX(e),a=t.getZ(e),o=Math.min(1840-Math.abs(i),2020-Math.abs(a-260)),s=h1(Math.max(0,Math.abs(i+300)-1160),a+1215,126,158),c=h1(Math.max(0,Math.abs(i)-282),Math.max(0,Math.abs(a-632)-358),164,184),l=h1(i-562,a+288,182,156),u=(1-.3*m1(o,160))*(1-.49*s)*(1-.58*c)*(1-.3*l);n.set([r.r*u,r.g*u,r.b*u],e*3)}return e.setAttribute(`color`,new xa(n,3)),e}());for(let e of[-1,1]){t(a,0xd2d6cc,[e*1860,85,260],[40,2550,4040]),t(a,0xd8d7ca,[0,85,260+e*2040],[3700,2550,40]),t(o,9806750,[e*1830,-1136,260],[20,108,4040]),t(o,9806750,[0,-1136,260+e*2010],[3660,108,20]);for(let n of[-540,1030])t(o,0xaeb9b5,[e*754,1348,n],[654,26,1244]),t(s,new X(2.6,2.72,2.8),[e*754,1332,n],[612,10,1206])}let l=new nl(1900,1480,18,14),u=l.attributes.position,d=new Float32Array(u.count*3);for(let e=0;e<u.count;e++){let t=u.getX(e)/950,n=u.getY(e)/740,r=3.65+.74*n-.71*t*t-.62*n*n;d.set([.81*r,.93*r,r],e*3)}l.setAttribute(`color`,new xa(d,3)),r(s,null,l,[-1810,300,130],[0,Math.PI/2,0]);for(let e of[-820,-160,420,1080])t(o,by,[-1780,300,e],[72,1530,46]);for(let e of[-450,1048])t(o,by,[-1780,e,130],[72,46,1938]);t(o,by,[-1728,-485,130],[221,38,2e3],6),t(o,8427409,[1821,-150,1060],[38,2080,1010]),t(o,0xb3c4bd,[1795,-135,1060],[16,2020,960]),n(c,xy,[1760,-137,712],[1760,-137,862],12),n(c,xy,[1788,-137,720],[1760,-137,720],12),t(a,8416089,[1825,85,-438],[36,2550,1488]);for(let e=0;e<25;e++)t(o,0xc6ad91,[1790,85,-1158+e*60],[37,2550,43]);return function(e,t){let{box:n}=e,{wall:r,poly:i,metal:a,luminous:o}=t;n(r,5463904,[-300,-1140,-1480],[2380,100,510]),n(i,6123889,[-300,-683,-1448],[2400,816,574]),n(i,0xd8d6c9,[-300,-264,-1425],[2430,34,650],6),n(i,0xdddacf,[-300,-197,-1720],[2430,100,36]);for(let e=0;e<5;e++){let t=-1260+e*480,r=e%2==0?0x9eb2ac:0xa9bbb4,o=-279;for(let s of e===0||e===3?[190,310,310]:[190,620]){n(i,r,[t,o-s/2,-1149],[474,s-7,25],4),n(a,xy,[t,o-37,-1119],[184,11,14],4);for(let e of[-1,1])n(a,0xc4d1d1,[t+e*78,o-37,-1132],[10,10,22]);o-=s}}n(r,0xbabbaa,[-300,651,-1563],[2400,730,374]);for(let e of[-1260,-780,660])n(i,0xdfe1d8,[e,650,-1368],[475,725,23],4);n(r,0xb3997e,[-60,650,-1369],[956,726,20]);for(let e of[284,591,1006])n(i,0xd1bea1,[-60,e,-1277],[970,21,191],4);for(let e of[-540,420])n(i,0xd1bea1,[e,649,-1277],[20,741,191],3);n(o,new X(2.8,2.3,1.75),[-300,269,-1407],[2350,12,37]),n(o,new X(2.5,2.2,1.85),[-60,576,-1220],[904,8,30]);for(let n=0;n<6;n++)wy(e,t,-424+n*100,294.5,-1260,n<3?40:32,[3,3,3,5,5,5][n]);for(let n=0;n<4;n++)wy(e,t,-1210+n*108,-247,-1297+n%2*39,36,[2,2,4,6][n]),wy(e,t,445+n*87,-247,-1378+n*12,34,n+3);for(let e=0;e<4;e++)n(i,e%2?0xd5dbd6:0xcbd8d3,[175+Math.sin(e)*7,624+e*45,-1260],[283,45,145],19,null,2);n(i,0xf2eee3,[-591,-182,-1440],[265,130,160],14,null,2),n(i,7703944,[-591,-117,-1440],[160,5,29],2),n(i,by,[-591,-91,-1438],[115,52,6],2,[.22,0,.07])}(e,i),function(e,t){let{add:n,box:r,rod:i}=e,{metal:a,poly:o,lacquer:s}=t,c=-288;for(let e of[-195,195])for(let t of[-139,139]){let n=562+e,r=c+t;i(a,xy,[n,-1118,r],[n,-148,r],10),i(o,4608595,[n-12,-1153,r],[n+12,-1153,r],37,20),i(a,xy,[n-14,-1153,r],[n+14,-1153,r],18,16)}for(let e of[-948,-646,-202]){r(s,by,[562,e,c],[421,26,309],12,null,2),r(o,9024686,[562,e+13,c],[379,4,258],2),i(a,xy,[367,e+49,-427],[757,e+49,-427],5);for(let t of[-195,195])i(a,xy,[562+t,e+49,-427],[562+t,e+49,-149],6)}r(o,0xdce6df,[562,-869,c],[345,128,225],13),r(s,0x9eb3ac,[562,-799,c],[352,19,232],8);for(let n=0;n<3;n++)wy(e,t,467+n*94,-631,c+n*27,39,n+4);let l=Cy([[0,0],[.81,0],[.9,3],[.98,19],[1,21],[.988,23],[.952,23],[.94,20],[.87,6],[.8,3],[0,3]],48),u=l.attributes.position;for(let e=0;e<u.count;e++){let t=u.getX(e);u.setXYZ(e,127*t,u.getY(e),65*u.getZ(e)+38*t*t)}l.computeVertexNormals(),n(a,xy,l,[518,-187,-268]),i(a,xy,[426,-178,-263],[596,-178,-276],4,10),i(a,xy,[426,-178,-263],[415,-178,-262],1.4,8),n(a,xy,new rl(4.2,1.2,6,16),[411,-178,-262],[Math.PI/2,0,0]);for(let e of[-8,8])i(a,xy,[457,-179,-250],[594,-179,-236+e],2.1,8);wy(e,t,691,-187,-366,34,2),wy(e,t,698,-187,-266,39,3)}(e,i),e.build()}(),o=new fu(0xf8fbff,0xb6c6c4,1.6);i.background=new X(0xaababb),i.add(a,o);let s=new vf(e),c=new lf(1024,{type:C,format:T,minFilter:u,generateMipmaps:!0}),l=new od(5,4500,c),d=new ai;t.updateWorldMatrix(!0,!1),d.matrixAutoUpdate=!1,d.matrix.copy(t.matrixWorld),l.position.set(18,20,551).applyMatrix4(d.matrix);let f=e.autoClear,p;try{e.autoClear=!0,p=s.fromScene(i,0,5,4500,{size:256}),i.remove(o),i.environment=p.texture,i.environmentIntensity=.42,d.add(n.group),i.add(d),l.update(e,i)}catch(e){throw c.dispose(),p?.dispose(),e}finally{e.autoClear=f,n.group.removeFromParent(),s.dispose(),r(a)}let m=new fl({name:`ENV_Room`,glslVersion:mt,side:1,depthWrite:!1,depthTest:!0,toneMapped:!1,uniforms:{uRoom:{value:c.texture},uEye:{value:l.position},uLod:{value:0}},vertexShader:`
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
    `}),h=new ds(new oc(2,2,2),m);return h.frustumCulled=!1,h.name=`Treatment room`,h.renderOrder=1e4,{ibl:p,roomBox:h,setBlur(e){m.uniforms.uLod.value=e},dispose(){h.removeFromParent(),h.geometry.dispose(),m.dispose(),c.dispose(),p.dispose()}}}(e,n,d,m2),p={background:t.background,environment:t.environment,environmentIntensity:t.environmentIntensity,shadow:{enabled:e.shadowMap.enabled,type:e.shadowMap.type,autoUpdate:e.shadowMap.autoUpdate,needsUpdate:e.shadowMap.needsUpdate}};t.environment=f.ibl.texture,t.environmentIntensity=.42,t.background=null,t.add(f.roomBox);let m=function(e){let{box:t,rod:n,add:r,build:i}=wv(`Chair`),a=Cv(`Upholstery`,.48);a.normalMap=function(){let e=new Float32Array(16384),t=new Uint8Array(65536),n=813,r=()=>((n=Math.imul(1664525,n)+0x3c6ef35f)>>>0)/4294967296,i=Float32Array.from({length:1152},r);for(let t=0;t<128;t++)for(let n=0;n<128;n++){let a=n*24/128,o=t*24/128,s=8,c=8;for(let e=Math.floor(o)-1;e<=Math.floor(o)+1;e++)for(let t=Math.floor(a)-1;t<=Math.floor(a)+1;t++){let n=((e+24)%24*24+(t+24)%24)*2,r=(t+i[n]-a)**2+(e+i[n+1]-o)**2;r<s?(c=s,s=r):r<c&&(c=r)}e[n+128*t]=$(0,.42,c-s)+r()*.42}let a=(t,n)=>e[(t+128)%128+(n+128)%128*128];for(let e=0;e<128;e++)for(let n=0;n<128;n++){let r=(n+e*128)*4;t[r]=128+14*(a(n-1,e)-a(n+1,e)),t[r+1]=128+14*(a(n,e-1)-a(n,e+1)),t[r+2]=t[r+3]=255}let o=new ps(t,128,128);return o.wrapS=o.wrapT=dc,o.generateMipmaps=!0,o.magFilter=c,o.minFilter=u,o.needsUpdate=!0,o}();let o=Cv(`Enamel`,.38,.07),s=Cv(`Chrome`,.25,.82),l=0xdde5e2,d=4677216,f=0xd1dfdf,[p,m,h]=Ev(e);r(a,null,Tv(140,160,60,128,(e,t)=>.0025*e*e-$(-80,-145,t+m)*(13+.0025*e*e)),[p,m,h]),r(a,6459019,function(e,t,n){let r=e.landmarks.menton[1],i=Q(e.landmarks.cervicale[1]+12,r-11,r+8),a=e.geometry.attributes.position,o=n+20;for(let e=0;e<a.count;e++){let n=(a.getY(e)-i)/44;Math.abs(n)<1&&Math.abs(a.getX(e)-t)<94&&(o=Math.min(o,a.getZ(e)-31.5*Math.sqrt(1-n*n)-1.8))}let s=[[74,1],[82,.987],[83,.966],[84,.992],[85,.993],[87,.965],[91,.87],[93,.68],[94,0]],c=[...s.slice().reverse().map(([e,t])=>[-e,t]),[0,.96],...s],l=new tl(c.map(([e,t])=>new q(t,e)),36);l.scale(44,1,32).rotateZ(-Math.PI/2).translate(t,i,o);let u=l.attributes.position;for(let e=0;e<u.count;++e){let t=$(o,o+16,u.getZ(e)),n=$(r-23,r-40,u.getY(e));u.setZ(e,u.getZ(e)-10*t*n)}l.computeVertexNormals();let d=l.attributes.normal;for(let e=0;e<c.length;++e){let t=d.count-c.length+e,n=new J().fromBufferAttribute(d,e).add(new J().fromBufferAttribute(d,t)).normalize();d.setXYZ(e,n.x,n.y,n.z),d.copyAt(t,d,e)}let f=l.attributes.uv;for(let e=0;e<f.count;e++)f.setXY(e,f.getX(e)*10,f.getY(e)*8);return l}(e,p,h)),r(o,l,ey(124,144,13),[p,m,h-61]),t(o,d,[p,m-82,h-82],[114,105,31],14,null,2);for(let e of[-32,32])n(s,f,[p+e,m-90,h-81],[p+e,-240,-193],10);r(a,null,Tv(270,296,84,96,(e,t)=>7*m1(t+113,82)-6+24*(e/270)**4,.18),[0,-454,-122]),r(o,l,ey(245,269,23,.18),[0,-454,-217]),t(o,d,[-201,-276,-218],[54,60,50],6),t(o,d,[0,-560,-246],[207,324,44],20,null,2);let g=[p0-Math.PI/2,0,0],_=(e,t,n)=>[e,t*Math.cos(p0)-n*Math.sin(p0),n*Math.cos(p0)+t*Math.sin(p0)];r(a,null,Tv(272,285,83,72,e=>12*(e/272)**2),_(0,-635,641),g),t(o,l,_(0,-730,648),[501,518,46],22,g,2);for(let e of[-1,1]){let i=e*311;n(s,f,[e*205,-469,-180],[i,-469,-180],31,20),n(o,d,[i-e*15,-469,-180],[i+e*18,-469,-180],38,24),n(s,f,[i,-469,-180],_(i,-419,364),13),t(o,l,_(i,-417,386),[80,360,31],14,g,2),t(o,d,_(i,-401,386),[83,366,9],4,g);let c=new bv(94,389,64,4,31),u=c.attributes.uv;for(let e=0;e<u.count;e++)u.setXY(e,u.getX(e)*4,u.getY(e)*16);r(a,6656655,c,_(i,-371,386),g)}return t(o,d,_(0,-1168,632),[584,738,42],18,g,2),t(o,l,_(0,-1138,632),[550,706,64],31,g,2),n(o,l,_(0,-1120,632),_(0,-907,632),134,32),n(s,f,_(0,-910,632),_(0,-734,632),102,32),i(!0)}(i),h=(o=new ai,o.name=`Garments`,o.add(function(e){let{curves:t,landmarks:n}=e,r=n.vertex[1]*.16,i=function(e,t){let n=cy/2-66*ly/180,r=180/ly,i=new Float32Array(12060),a=(e,t)=>(e+180)%180+Q(t,0,66)*180,o=e.geometry.attributes.position;for(let e=0;e<o.count;e++){if(o.getY(e)<t-90)continue;let[s,c,l]=py(o.getX(e),o.getY(e)-t,o.getZ(e));if(c<n)continue;let u=a(Math.round((s+cy)*r),Math.round((c-n)*r));i[u]=Math.max(i[u],l)}for(let e=0;e<67;e++){let e=0,t=i.slice();for(let n=0;n<67;n++)for(let r=0;r<180;r++){if(i[a(r,n)])continue;let o=[i[a(r-1,n)],i[a(r+1,n)],i[a(r,n-1)],i[a(r,n+1)]],s=o.filter(Boolean).length;s?t[a(r,n)]=o.reduce((e,t)=>e+t)/s:e++}if(i=t,!e)break}if(e.id!==`placeholder`){let o=i.slice();for(let s of[`l`,`r`]){let[c,l,u]=e.landmarks[`porion_`+s],[d,f]=py(c,l-t,u),p=Math.round((d+cy)*r),m=Math.round((f-n)*r);for(let e=m-12;e<=m+20;++e)for(let t=p-15;t<=p+15;++t){let n=a(t,e),r=o[n];for(let n=-7;n<=7;++n)for(let i=-7;i<=7;++i)r=Math.max(r,o[a(t+i,e+n)]-.29*(i*i+n*n));let s=$(15,11,Math.abs(t-p))*$(16,11,Math.abs(e-m-4));i[n]=p1(o[n],r+.35,s)}}}let s=i.slice();for(let e=0;e<67;e++){let t=0;for(let n=0;n<180;n++)t+=i[a(n,e)]/180;for(let n=0;n<180;n++){let r=i[a(n-1,e)]+i[a(n+1,e)]+i[a(n,e-1)]+i[a(n,e+1)],o=.4*i[a(n,e)]+.15*r;s[a(n,e)]=p1(o,t,$(61,66,e))}}return(e,t)=>{let i=(e+cy)*r,o=(t-n)*r,c=Math.floor(i),l=Math.floor(o),u=e=>p1(s[a(c,e)],s[a(c+1,e)],i-c);return p1(u(l),u(l+1),o-l)}}(e,r),[a,,o]=Ev(e),s=([e,t,n])=>py(e,t-r,n),c=t.hairline.map(s).sort((e,t)=>e[0]-t[0]),l=c.map(([e,t,n])=>[e,t+5/n]);for(let e of[-1,1]){let[n,r]=s(t[e>0?`earAttach_l`:`earAttach_r`].reduce((e,t)=>e[1]>t[1]?e:t)),i=e>0?c.at(-1):c[0],a=Math.max(e*i[0]+.065,e*n);l.push([e*a,r-.075],[e*Math.max(a+.16,1.82),-.24],[e*2.55,-.04],[e*cy,.025])}let u=function(e){let t=e.sort((e,t)=>e[0]-t[0]);return g1(t.filter((e,n)=>!n||e[0]-t[n-1][0]>1e-6))}(l),d=i(0,cy/2),f=[[.7,2.55],[.15,2.8],[0,3.5],[.5,4.05],[1.4,4.2],[2.2,3.7],[2.8,3.3],[3.5,4.15],[4.6,4.35],[5.35,3.85],[5.9,3.4],[6.6,3.8],[7.6,4.5],[8.6,4.4]],p=uy(`Cap · spunbond`,new ml({color:0xa8d8ec,roughness:.87,vertexColors:!0,normalMap:ry(!1),transparent:!0,opacity:.925,side:2,depthWrite:!0,forceSinglePass:!0}),248,58,!0,(e,t)=>{let n=u(e)+.004*iy(8*e+1.2)+.003*iy(21*e),s=i(e,n),c=Math.max(0,(t+1-f.length)/(59-f.length)),l=p1(n+(t<f.length?f[t][0]:8.6)/s,cy/2,c),p=(l-n)*s,m=$(0,.37,c),h=$(.14,.69,ay(l)),g=e+.019*iy(6*e+1.3)+.05*c*iy(3*e+6*c),_=ay(59*g+.4*iy(19*e)+.18*p),v=iy(23*g+2*c+.5*iy(11*e+1.6)),y=iy(13*g+1.1*iy(4*e)+3*c),b=iy(6*e+4*c)+.6*iy(9*e-3*c),x=(1.85*v+2.7*y+1.95*b)*h,S=(.5+1.1*$(5,15,p))*_*m1(p,21),C=t<f.length?f[t][1]:4.4+(19.5+x)*m+1.65*v*m1(c-.13,.12)*$(0,.1,c),w=p1(d+24+1.7*iy(8*iy(e)*ay(l)+2*ay(e)*ay(l)),i(e,l)+C+.52+S,$(.04,.32,ay(l))),T=w*iy(e)*ay(l),E=w*ay(e)*ay(l),D=w*iy(l),O=r+D*dy+E*fy,k=E*dy-D*fy,A=o+1+.0025*(T-a)**2;return[T,O,A+2*Math.log1p(Math.exp((k-A)*.5)),.95+.009*x+S*.045-.14*(m1(p-2.8,.48)+m1(p-5.9,.48)),p]});return p.renderOrder=-1,p}(i),function(e){let t=e.landmarks.menton[1]-33,n=function(e,t){if(e.id===`placeholder`)return null;let n=e.geometry.attributes.position,r=new Float32Array(1664),i=(e,t)=>(e+64)%64+t*64;for(let e=0;e<n.count;++e){let a=t-n.getY(e);if(a<-6||a>=78)continue;let o=n.getX(e),s=n.getZ(e)- -13,c=64*oy(o,s)/ly,l=a/3,u=sy(o,s);for(let e=Math.ceil(c-5);e<=c+5;++e){let t=u-.85*(e-c)**2;for(let n=Math.max(0,Math.ceil(l-5));n<26;++n){let a=i(e,n);r[a]=Math.max(r[a],t-1.6*Math.max(0,l-n)**2)}}}let a=r.slice();for(let e=0;e<26;++e)for(let t=0;t<64;++t)a[i(t,e)]=(2*r[i(t,e)]+r[i(t-1,e)]+r[i(t+1,e)])*.25;return(e,n,r,o,s,c)=>{let l=c==null?$(12,42,s):0,u=oy(e,r- -13),d=o+l*oy(iy(u-o),ay(u-o)),f=64*d/ly,p=Q((t-n)/3,0,24.999),m=Math.floor(f),h=Math.floor(p),g=e=>p1(a[i(m,e)],a[i(m+1,e)],f-m),_=p1(g(h),g(h+1),p-h)+2.8+(c??10.5*(1-l)),v=p1(_,Math.max(_,sy(e,r- -13)),l);return[v*iy(d),-13+v*ay(d)]}}(e,t),r=[[16,0],[6,0],[2.5,.8],[.8,2.2],[0,4.2],[.6,6.7],[2.7,8.4],[5.4,8.9],[7.3,8.1],[8.8,6.5],[10,7.5],[12,10.5]],i=g1([...n?[[12,83],[19,97],[27,122],[38,146],[55,171]]:[[0,42],[12,52.5],[18,60],[27,77],[44,131],[57,172]],[78,197],[125,217],[205,226],[335,214],[480,201],[700,222]]),a=g1([[0,52],[12,62.5],[32,65],[72,77],[155,100],[235,113],[362,94],[478,89],[650,105]]),o=g1([[0,-60],[12,-70.5],[40,-94],[76,-108],[140,-112],[540,-108],[650,-91]]);return uy(`Drape · terry`,new ml({color:0xf6f6ef,roughness:.94,vertexColors:!0,normalMap:ry(!0),side:2}),156,65,!1,(e,s)=>{let c=Math.max(0,s+1-r.length)/(66-r.length),l=s<r.length,u=(75*$(.35,-.85,ay(e))+Math.max(0,-109-t))*$(.72,1,c),d=l?r[s][0]:12+185*c+453*c*c-u,f=l?r[s][1]:0,p=l?42+f:i(d),m=l?52+f:a(d),h=l?-60-f:o(d),g=iy(e),_=ay(e),v=iy(4*e+.028*d)+.54*iy(7*e-.035*d),y=$(12,76,d),b=$(11,35,d),x=t-d-(2.4+6.7*(n?$(27,65,d):b))*(1.65+v)-9*m1(e-.16,.4)*m1(d,52),S=p*g*(1+.15*_*_*y)+2.7*v*b,C=p1(h,m,.5+.5*(_*(1+.3*g*g*y))),w=2.7*iy(13*(e+.21*iy(d*.018)+.17*iy(3*e+.004*d))+1.7)+2.1*iy(17*e+.035*d)+1.6*iy(25*e-.034*d),T=m1(d-57,46),E=6*iy(.12*d-1.7*e+2.1*iy(3*e))*T,D=-9*m1(S-.42*d+42,12)*m1(d-100,90),O=n?.32+.68*$(.44,.85,_):1,k=(E+w*(.8+.5*T)*O+D)*b,A=C+k*$(-.45,.38,_)+.85*v*(1-y),j=(s===0?.45:s===1?.72:.97)-(l?.16*m1(d-8.8,.82):0)+.009*k,[M,N]=n&&d<85?n(S,x,A,e,d,l?f:null):[S,A];return[M,x,N,j,l?2*s-10:d]})}(i)),i.id===`placeholder`&&o.add(function(e){let{position:t,normal:n}=e.geometry.attributes,r=[];for(let e=0;e<t.count;++e){if(t.getY(e)!==-80)continue;let n=t.getX(e),i=t.getZ(e),a=oy(n/34,(i-27.5)/42.5);r.push({a,i:e,x:n,z:i})}r.sort((e,t)=>e.a-t.a);let i=r.filter((e,t)=>!t||e.a-r[t-1].a>1e-6),a=new hl({color:0xd8a98f,roughness:.52,vertexColors:!0,sheen:.3,sheenRoughness:.5,sheenColor:new X(0xffc9b0)}),o=[0,3,7,12,18,25,32,42,68],s=uy(`Neck extension`,a,i.length,o.length-1,!1,(e,t,n)=>{let r=i[n%i.length],a=o[t],s=p1(r.x,40*iy(r.a),$(0,32,a)),c=p1(r.z,-4+54*ay(r.a),$(-6,33,a)*Math.min(1,a/3));return[s,-80-a,c,1-.26*$(17,58,a),a]});for(let e=0;e<=i.length;++e)s.geometry.attributes.normal.copyAt(e,n,i[e%i.length].i);return s}(i)),o),_=function(e,t){let n={value:new X},r={value:1},i=t.fill.position.clone().normalize(),a=t.rim.position.clone().normalize(),o=new J,s=new J,c=new J,l=[t.key,t.soft].map((e,t)=>({p:e.position,axis:e.position.clone().sub(e.target.position).normalize(),inner:Math.cos(e.angle*(1-e.penumbra)),outer:Math.cos(e.angle),scale:(t?.94:2.8)*e.position.distanceToSquared(e.target.position)/Math.PI}));function u(e){c.subVectors(e.p,s);let t=Math.max(1,c.lengthSq());return c.multiplyScalar(1/Math.sqrt(t)),e.scale*Math.max(0,o.dot(c))/t*cn.smoothstep(c.dot(e.axis),e.outer,e.inner)}function d(e){if(!e.isMesh)return;let c=e.material,d=e.geometry,{position:f,normal:p,color:m}=d.attributes,h=!!c.normalMap,g=c.transparent,_=new Float32Array(f.count*3),v=new Float32Array(_.length),y=new X,b=new X,x=new X,S=new X(0xd8a98f),C=c.metalness>.5;for(let e=0;e<f.count;++e){s.fromBufferAttribute(f,e),o.fromBufferAttribute(p,e),y.fromBufferAttribute(m,e).multiply(c.color),g&&y.lerp(S,.075);let n=.238+.052*o.y-.035*o.x;b.setRGB(n*.97,n,n*1.02),b.add(x.copy(t.fill.color).multiplyScalar(Math.max(0,o.dot(i))*t.fill.intensity/Math.PI)),b.add(x.copy(t.rim.color).multiplyScalar(Math.max(0,o.dot(a))*t.rim.intensity/Math.PI)),b.multiply(y).toArray(_,e*3),y.multiplyScalar(u(l[0])+u(l[1])).toArray(v,e*3)}d.setAttribute(`roomColor`,new xa(_,3)),d.setAttribute(`lampColor`,new xa(v,3)),d.deleteAttribute(`color`),e.material=new fl({name:`ENV_Props`,glslVersion:mt,side:c.side,toneMapped:!1,defines:h?{FIBRES:1}:{},uniforms:{uLamp:n,uTexture:{value:c.normalMap},uGrain:r,uSheen:{value:C?.32:(1-c.roughness)*.065}},vertexShader:`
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
      `}),e.receiveShadow=!1,e.castShadow=g,e.renderOrder=g?-1:2,c.dispose()}for(let t of e)t.traverse(d);function f(){let e=t.state;n.value.copy(t.key.color).multiplyScalar(e.on?e.power:0)}return f(),{update:f,quality(e){r.value=e===`low`?0:1}}}([m,h],d);s.add(m,h,l,d.group),n.add(s);let y=new WeakSet;s.traverse(e=>y.add(e));let{key:b}=d,x=function(e,t,n,r,i){let a=new Map,o=new WeakMap,s=new ir,c=new ir,l=new J,u={updates:0,hits:0,deferred:0,size:0},d=-1,f=0,p=!1,m,h=0;function g(e){if(!e.isMesh)return;let r=e.geometry,i=e.material;if(!a.has(e)&&!n.has(e)&&(r===t.geometry||r.attributes.position===t.geometry.attributes.position?(a.set(e,[e.castShadow,e.receiveShadow]),e.receiveShadow=!0):!e.castShadow&&i.isMeshStandardMaterial&&i.depthWrite&&!i.transparent&&(a.set(e,[!1,e.receiveShadow]),e.castShadow=!0)),!e.castShadow&&!e.receiveShadow)return;m++;let s=o.get(e);s||(s={matrix:new ir},o.set(e,s));let c=(r.attributes.position?.version??r.attributes.position?.data?.version??0)+(e.instanceMatrix?.version||0)+(r.index?.version||0)+(i.displacementMap?.version||0),l=e.count??r.instanceCount;(function(e,t){if(!t?.length)return!1;let n=e.weights,r=!n||n.length!==t.length;for(let e=0;!r&&e<t.length;e++)r=Math.abs(n[e]-t[e])>1e-4;return r&&(n?.length!==t.length&&(e.weights=new Float32Array(t.length)),e.weights.set(t)),r}(s,e.morphTargetInfluences)||s.frame!==f-1||s.version!==c||s.geometry!==r||s.count!==l||s.drawCount!==r.drawRange.count||s.start!==r.drawRange.start||function(e,t){for(let n=0;n<15;++n)if(Math.abs(e.elements[n]-t.elements[n])>(n<12?2e-4:.025))return!0;return!1}(e.matrixWorld,s.matrix))&&(s.matrix.copy(e.matrixWorld),s.version=c,s.drawCount=r.drawRange.count,s.start=r.drawRange.start,s.count=l,s.geometry=r,p=!0),s.frame=f}return{update:function(t,n,_){m=0,f++,e.updateWorldMatrix(!0,!0);let v=r.shadow,y=v.needsUpdate;r.matrixWorld.equals(s)&&r.target.matrixWorld.equals(c)||(s.copy(r.matrixWorld),c.copy(r.target.matrixWorld),v.updateMatrices(r),y=!0),n===`high`&&function(e,t,n,r){let i=e.shadow,a=i.camera.view,o=i.mapSize.x,s=t.projectionMatrix.elements;t.updateWorldMatrix(!0,!1),r.set(0,0,-n).applyMatrix4(t.matrixWorld).applyMatrix4(i.camera.matrixWorldInverse);let c=-r.z,l=512/(c*Math.tan(e.angle*i.focus)),u=2*n*Math.hypot(1/s[0],1/s[5])*l,d=c>i.camera.near&&c<i.camera.far?1-cn.smoothstep(n,120,200):0,f=1024;if(d){u<(o===384?270:245)?f=384:u<(o===640?510:485)&&(f=640);let e=512+r.x*l*d-f/2,t=512-r.y*l*d-f/2;if(f===o&&a?.enabled&&Math.abs(e-a.offsetX)<28&&Math.abs(t-a.offsetY)<28)return!1;i.camera.setViewOffset(1024,1024,32*Math.round(e/32),32*Math.round(t/32),f,f)}else{if(!a?.enabled)return!1;i.camera.clearViewOffset()}return i.mapSize.setScalar(f),!0}(r,i,_,l)&&(y=!0),e.traverseVisible(g);for(let[e,t]of a)o.get(e)?.frame!==f&&([e.castShadow,e.receiveShadow]=t,a.delete(e));if(m!==d&&(y=!0),d=m,u.size=v.mapSize.x,h=h>=p2?p2:h+t,!y){if(!p)return u.hits++,!1;if(n!==`ultra`&&t>0&&h<.03333233333333333)return u.deferred++,!1}return h=y||t<=0||t>=p2?0:Math.max(0,h-p2),p=!1,!0},stats:u,dispose:function(){for(let[e,t]of a)[e.castShadow,e.receiveShadow]=t;a.clear()}}}(n,i,y,b,r),S={ssao:!0,dof:!0,bloom:!0,aa:!0,shadows:!0},w=function(e,t,n,r,i){let a=new tr(1,1,{type:v,depthTexture:new rc(1,1,g),samples:0,depthBuffer:!0,stencilBuffer:!1});a.texture.name=`ENV · linear HDR`;let o=(e={})=>new tr(1,1,{depthBuffer:!1,...e}),s=o({type:v,format:j}),l=o({type:v}),u=o({type:v});u.texture.name=`ENV · mapped`;let d=function(){let e=new Uint8Array(48**3*4),t=Array.from({length:48},(e,t)=>{let n=(t/47)**2;return t===47?128:n/(1-n)}),n=new J,r=0;for(let i of t)for(let a of t)for(let o of t)u2(n.set(o,a,i)),e[r++]=Math.round(255*n.x),e[r++]=Math.round(255*n.y),e[r++]=Math.round(255*n.z),e[r++]=255;let i=new rr(e,48,48,48);return i.minFilter=i.magFilter=c,i.needsUpdate=!0,i}(),f,p,m,h=new lo;h.setAttribute(`position`,new wa([-1,-1,0,3,-1,0,-1,3,0],3));let _=new bu,y={},b={uHdr:a.texture,uDepth:a.depthTexture,uAo:s.texture,uDisk:l.texture,uCurve:d,uImage:null,uHistory:null,uExposure:1.18,uFar:n.far,uCurveSize:d.image.width,uPixel:new q,uSpin:new q,uClip:new q,uFov:new q,uOcclusion:!0,uBloom:!0,uDof:!0,uFxaa:!1,uPresent:!0,uSharp:0,uFocus:500,uNearGuard:0,uFarGuard:0,uWeight:0,uAperture:1,uMaxBlur:1};for(let[e,t]of Object.entries(b))y[e]={value:t};let x=[];function S(e,t,n={}){let r=new fl({name:`ENV_`+e,uniforms:y,vertexShader:`
  out vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,fragmentShader:t,glslVersion:mt,defines:n,blending:0,depthTest:!1,depthWrite:!1,toneMapped:!1});return x.push(r),r}let C=S(`TAA`,`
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
`),w=S(`Display`,i2),T={};for(let[e,t]of Object.entries(d2))T[e]=t.combined?{combined:S(`Effects_`+e,t2),composite:S(`Output_`+e,r2,{COMBINED:1})}:{horizon:t.ao&&S(`AO_`+e,`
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
`,e===`medium`?{SHORT_RAY:1}:t.history?{EXTRA_RAYS:1}:{}),optical:t.lens&&S(`Lens_`+e,`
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
`,{TAPS:t.taps}),composite:S(`Output_`+e,r2,t.ao?t.history?{TEMPORAL:1}:{}:{SIMPLE:1})};let E=new ds(h,w);E.frustumCulled=!1;let D=new q,O=new ir,k=new ir,A,M,N=0,P=!1,F=-1,I=1,L=new q(1,1),R=e=>Math.max(1,Math.round(e*I));function ee(){P=!1,N=0}function z(e,t){L.set(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(t)));let n=R(L.x),r=R(L.y);if(u.setSize(n,r),a.setSize(n,r),f)for(let e of[f,p,m])e.setSize(n,r);A.ao&&!A.combined?s.setSize(Math.ceil(n/A.ao),Math.ceil(r/A.ao)):s.setSize(1,1),A.lens?l.setSize(Math.ceil(n/A.lens),Math.ceil(r/A.lens)):l.setSize(1,1),y.uPixel.value.set(1/n,1/r),ee()}function B(t,n){e.setRenderTarget(n),E.material=t,e.render(E,_)}return{render:function(){e.getDrawingBufferSize(D),(L.x!==Math.floor(D.x)||L.y!==Math.floor(D.y))&&z(D.x,D.y);let{width:o,height:c}=a,d=y.uOcclusion.value=!!A.ao&&r.ssao,h=y.uDof.value=!!A.lens&&r.dof,g=y.uBloom.value=!!A.lens&&r.bloom,_=n.projectionMatrix;if(A.history){let e=+d+2*h+4*g+8*r.aa;n.updateWorldMatrix(!0,!1),function(e,t){for(let n=0;n<16;n++)if(Math.abs(e.elements[n]-t.elements[n])>1e-8)return!1;return!0}(k,n.matrixWorld)&&O.equals(_)&&e===F||ee(),k.copy(n.matrixWorld),O.copy(_),F=e}let v=!!A.history&&r.aa&&P,b=_.elements;y.uFar.value=n.far,y.uClip.value.set(n.near*n.far/(n.far-n.near),n.far/(n.far-n.near)),y.uFov.value.set(1/b[0],1/b[5]),y.uExposure.value=1.18*e.toneMappingExposure;let x=y.uFocus.value;y.uNearGuard.value=Math.max(11,x*.65),y.uFarGuard.value=cn.clamp(x*.2,8,110);let S=cn.clamp(x*.03,1.1,17)*cn.smoothstep(x,110,300),T=y.uAperture.value=.25*c*b[5]*S/x,E=y.uMaxBlur.value=A.blur*c/720,j=Math.min(E,T*Math.abs(1-x/n.far));i.setBlur(h?Math.max(0,Math.log2(Math.max(1,j*1024/(c*b[5])))):0);let R=v?N%A.history+1:0;y.uSpin.value.set(Math.cos(R*2.399963),Math.sin(R*2.399963));let V=!v&&I>.999;y.uPresent.value=V,y.uSharp.value=V?0:.2+.55*(1-I),y.uFxaa.value=r.aa&&!v;let te=e.getRenderTarget(),ne=e.autoClear;try{if(v&&(b[8]+=2*f2(R,2)/o,b[9]+=2*f2(R,3)/c,n.projectionMatrixInverse.copy(_).invert()),e.autoClear=!0,e.setRenderTarget(a),e.render(t,n),e.autoClear=!1,A.combined?(d||h||g)&&B(M.combined,l):(d&&B(M.horizon,s),(h||g)&&B(M.optical,l)),B(M.composite,v?f:V?null:u),!v&&!V&&(y.uImage.value=u.texture,B(w,null)),v){y.uImage.value=f.texture,y.uHistory.value=N?p.texture:f.texture,y.uWeight.value=Math.min(N/(N+1),1-1/A.history),B(C,m);let e=p;p=m,m=e,y.uImage.value=p.texture,N++,B(w,null)}P=!0}finally{v&&(_.copy(O),n.projectionMatrixInverse.copy(_).invert()),e.autoClear=ne,te!==null&&e.setRenderTarget(te)}},resize:z,setScale:function(e){e=cn.clamp(e,.25,1),Math.abs(e-I)<1e-4||(I=e,z(L.x,L.y))},setFocus:function(e){if(!Number.isFinite(e))return;let t=cn.clamp(e,n.near,n.far);Math.abs(t-y.uFocus.value)>.01&&ee(),y.uFocus.value=t},setQuality:function(t){if(A=d2[t],M=T[t],A.history&&!f)f=o(),p=o(),m=o();else if(!A.history&&f){for(let e of[f,p,m])e.dispose();f=p=m=null,y.uImage.value=y.uHistory.value=null}e.getDrawingBufferSize(D),z(D.x,D.y)},invalidate:ee,dispose:function(){for(let e of[a,s,l,u,f,p,m])e?.dispose();d.dispose(),h.dispose();for(let e of x)e.dispose()},get height(){return a.height},get focus(){return y.uFocus.value}}}(e,t,r,S,f),E,D,O=!1;function k(){b.shadow.needsUpdate=!0,w.invalidate()}function A(t){let n={low:0,medium:512,high:1024,ultra:1536}[t];if(n===void 0)throw RangeError(`ENV quality: `+t);E=t,e.shadowMap.type=3,e.shadowMap.autoUpdate=!1,b.shadow.camera.view?.enabled&&b.shadow.camera.clearViewOffset(),b.shadow.mapSize.setScalar(Math.max(1,n)),b.shadow.focus=(t===`ultra`?.24:.185)/b.angle,b.shadow.blurSamples=t===`ultra`?9:t===`high`?5:3,b.shadow.radius=t===`ultra`?4.6:t===`high`?3.1:1.6,b.shadow.bias=-42e-5,b.shadow.normalBias=t===`medium`?.46:.32,b.shadow.autoUpdate=!1,D=void 0,_.quality(t),w.setQuality(t),k()}A(a);let M={room:f.roomBox,lamp:l,chair:m,garments:h};return{object3d:s,render:function(t=0){if(O)return;let n=E!==`low`&&S.shadows&&b.intensity>0;D!==n&&(D=n,e.shadowMap.enabled=b.castShadow=n,n||(x.stats.size=0),k());let r=n&&x.update(t,E,w.focus);r&&(k(),e.shadowMap.needsUpdate=!0),w.render(),r&&!b.shadow.needsUpdate&&x.stats.updates++},resize:function(t,n){let r=e.getPixelRatio();w.resize(t*r,n*r)},setScale:w.setScale,get renderHeight(){return w.height},setFocus:w.setFocus,setLamp:function(e){let{on:t,power:n,kelvin:r}=d.state;d.setLamp(e),_.update(),(t!==d.state.on||n!==d.state.power||r!==d.state.kelvin)&&w.invalidate()},setQuality:A,dispose:function(){O||(O=!0,w.dispose(),x.dispose(),b.shadow.dispose(),m2(s),f.dispose(),t.background=p.background,t.environment=p.environment,t.environmentIntensity=p.environmentIntensity,Object.assign(e.shadowMap,p.shadow))},passes:S,layers:M,invalidateShadows:k,shadowStats:x.stats}}var g2=new J(0,1,0),_2=new J(1,0,0);function v2(e,t){return t<=6&&e>0?.066+.934*(e-1)/(t-1):(e/t)**1.28}function y2(e){let t=e.map(e=>new J(...e)),n=[0];for(let e=1;e<t.length;e++)n.push(n[e-1]+t[e-1].distanceTo(t[e]));return e=>{let r=e*n.at(-1),i=1;for(;i<n.length-1&&n[i]<r;)i++;return t[i-1].clone().lerp(t[i],(r-n[i-1])/(n[i]-n[i-1]||1))}}function b2(e,t){let n=e.clone().projectOnPlane(t);return n.lengthSq()<1e-5&&n.copy(_2).projectOnPlane(t),n.normalize()}function x2(e,t,n,r){let i=e(t);if(!i)throw Error(`Hair guide outside the skin sheet`);return e(i.p.clone().addScaledVector(b2(n,i.n),r))||i}function S2(e,t,n){return e(Math.min(1,t+n)).sub(e(Math.max(0,t-n))).normalize()}function C2(e,t,n,r,i,a,o,s,c,l,u,d){let f=i.p.clone(),p=new J,m=f.clone(),h=0;for(let g=1;g<=n;g++){let _=v2(g,n),v=(_+h)*.5,y=c+l*v*v,b=u+d*$(.06,1,v);p.copy(a).multiplyScalar(Math.sin(y)*Math.cos(b)).addScaledVector(o,Math.sin(b)),p.y=-Math.cos(y)*Math.cos(b),g===1&&p.addScaledVector(i.n,Math.max(0,.46-p.dot(i.n))).normalize(),m.copy(f),f.addScaledVector(p,(_-h)*s);let x=n<=6&&g>1&&g<=3?3:1;for(let e=1;e<=x;e++){let t=e/x;p.lerpVectors(m,f,t);let n=r(p);if(!n)continue;let i=p.sub(n.p).dot(n.n);i<.085&&f.addScaledVector(n.n,(.085-i)/t)}p.subVectors(f,i.p).toArray(e,t+3*(g-1)),h=_}}function w2({kind:e,head:t,project:n,writeRoot:r,seed:i,count:a,lower:o,segments:s,sex:c}){let l=new ny(i),u=18+3*s,d=e===`hairline`?a:2*(a+o),f=new Float32Array(u*d),p=0,m=c===`male`;function h(e,t,i,a,o,c,d){r(f,p,e.p,e.n,e.tex.x,e.tex.y,t,l.next(),l.next(),d),function(e,t,n,r,i,a,o,s,c){let l=o.clone(),u=i.p.clone(),d=i,f=0,p=0;for(let o=1;o<=n;o++){let m=v2(o,n),h=(m-p)*a,g=c(m);l.projectOnPlane(d.n).normalize().applyAxisAngle(d.n,s*(m-p));let _=Q(g-f,-.94*h,.94*h),v=Math.sqrt(h*h-_*_),y=d.p.clone().addScaledVector(l,v),b=r(y);(!b||b.p.dot(l)-d.p.dot(l)<.55*v)&&(b={p:y,n:d.n});let x=b.p.clone().addScaledVector(b.n,f+_),S=h-u.distanceTo(x);if(Math.abs(S)>.015){let e=Q(S*h/v,-.35*v,.35*v);b.p.addScaledVector(l,e),x.addScaledVector(l,e)}u.copy(x),x.sub(i.p).toArray(e,t+3*(o-1)),d=b,f+=_,p=m}}(f,p+18,s,n,e,i,a,o,c),p+=u}function g(e,r){let i=y2(t.curves[`brow_`+e]),o=l.range(0,2*Math.PI);for(let e=0;e<a;e++){let t=(e+l.next())/a,s=.012+.978*(.6*(1-(1-t)**.68)+.4*Math.acos(1-2*t)/Math.PI),c=$(.025,.34,s),u=$(.48,.96,s),d=l.chance(.052),f=Q(l.normal(0,.49),-1.24,1.24)*(d?1.45:1),p=$(.45,1.27,Math.abs(f)),g=Math.sin(25*s+o)+.52*Math.sin(51*s-o),_=(6.35+2.75*$(0,.19,s)-1.15*c-5.85*u+.51*g)*(m?1.19:1),v=-2.15*(1-c)+.35*g+.75*u,y=x2(n,i(s),g2,v+f*_*.5),b=l.chance(.23+.49*p+.14*u),x=(b?l.range(.016,.029):l.range(.032,.047))*(m?1.09:1),S=(b?l.range(3.3,6.2):l.range(6.3,9.7))*(.71+.29*c-.27*u)*(d?1.19:1),C=Math.asin(S2(i,s,.067).y),w=p1(76*f1,C+.17-.095*u,c)-f*(.55-.3*u)+l.normal(0,d?.42:.126)+.07*g,T=b2(g2,y.n),E=new J().crossVectors(T,y.n).multiplyScalar(r).multiplyScalar(Math.cos(w)).addScaledVector(T,Math.sin(w)),D=-r*(l.normal(.28,.16)+.64*(1-c)-.18*u-.21*f),O=b?8:l.range(5.6,7.3),k=l.range(.62,.85)*(d?1.32:1),A=l.range(.34,.72);h(y,x,S,E,D,e=>S*k/O*(1-Math.exp(-O*e)-A*$(.28,1,e)),(b?.68:1)*(1-.42*p)*(.57+.43*$(0,.13,s))*(1-.48*$(.81,1,s)))}}function _(e,i,a,o){let c=y2(t.curves[`lidMargin_`+e]),d=a?o>=90?3:2:1,m=l.range(0,2*Math.PI);for(let e=0;e<o;e++){let t=(e+l.range(.035,.965))/o,h=.065+.913*(.62*t+.38*Math.acos(1-2*t)/Math.PI)+.0038*Math.sin(88*t+m)+.0019*Math.sin(148*t-m),g=e%d,_=(a?.39+g*.225:-.64)+l.range(-.093,.093),v=S2(c,h,.038);v.y=0,v.normalize();let y=new J(-i*v.z,0,i*v.x),b=n(c(h).addScaledVector(g2,_).addScaledVector(y,a?.57+.23*g:.54))||n(c(h)),x=Math.sin(Math.PI*h**1.32),S=Math.sin(103*h+m)+.46*Math.sin(172*h+2*m),C=a?Q(3.6+4.2*x+.3*S+l.normal(0,.6),3.2,8.4):Q(1.8+1.7*x+l.normal(0,.4),1.5,4.2),w=(a?l.range(.034,.051):l.range(.017,.03))*(.79+.21*x),T=p1(a?-.29:-.17,.52,h**1.26)+.094*S+l.normal(0,a?.099:.132),E=l.normal(a?.05:0,.11)+.26*(h-.28),D=a?l.range(1.38,1.68)+.06*g:l.range(1.12,1.38),O=a?l.range(.78,1.18)+.07*S:l.range(.35,.75),k=(a?.9:.61)*(.57+.43*$(.055,.26,h))*(1-.33*$(.86,1,h))*(.93+.07*Math.sin(e*3.91+m));r(f,p,b.p,b.n,b.tex.x,b.tex.y,w,l.next(),l.next(),k),C2(f,p+18,s,n,b,v,y,C,T,E,D,O),p+=u}}if(e===`hairline`){let e=y2(t.curves.hairline),r=new J(...t.landmarks.vertex),i=l.range(0,Math.PI*2);for(let t=0;t<a;t++){let o=(t+l.next())/a,s=o+.061*Math.sin(2*Math.PI*(o-.5)),c=$(.24,.47,Math.abs(s-.5)),u=e(s),d=S2(e,s,.012),f=new J().crossVectors(n(u).n,d).normalize();f.dot(r.clone().sub(u))<0&&f.negate();let p=Math.sin(89*s+i)+.54*Math.sin(263*s-i),m=.35+(4.8+5.1*c)*l.next()**1.75+.54*p,g=x2(n,u,f,-Math.max(.04,m)),_=l.chance(.18+.17*c),v=(s<.5?1:-1)*(.22+.8*c)+.36*p,y=b2(f,g.n).applyAxisAngle(g.n,v+l.normal(0,_?.79:.25)),b=_?l.range(1.6,4.9):l.range(5.75,10.65),x=l.range(.085,_?.32:.175),S=(_?.57:.87)*(1-.5*$(2,8,m));h(g,_?l.range(.014,.024):l.range(.024,.041),b,y,l.normal(.3*p,.43),e=>b*x*(1-Math.exp(-4*e))*(1-.3*e),S)}}else for(let[t,n]of[[`l`,1],[`r`,-1]])e===`brows`?g(t,n):(_(t,n,!0,a),_(t,n,!1,o));return f}function T2(e,t,n){let r=e[t+3]-e[t],i=e[t+4]-e[t+1],a=e[t+5]-e[t+2],o=e[t+n]-e[t],s=e[t+n+1]-e[t+1],c=e[t+n+2]-e[t+2],l=i*c-a*s,u=a*o-r*c,d=r*s-i*o;return Math.sqrt(l*l+u*u+d*d)}function E2({head:e,maps:t,atlas:n,kind:r,limit:i,seed:a,emit:o}){if(!i)return;let s=r===`stubble`,c=e.landmarks,{P:l,N:u,mask:d,size:f}=n,p=e.face?.static0?.length===4*d.length?e.face:null,m=p?.static0??t.static0.image.data,h=p?.static2??t.static2.image.data,g=ty(a),_=ty(a^(s?0x4bc8139a:937578902)),v=function(e){let t=[`_r`,`_l`].map(t=>{let[n,r]=e[`gonion`+t],[i,a]=e[`zygion`+t],[o,s]=e[`cheilion`+t],c=Math.abs(o),l=e[`tragion`+t][2];return(t,o,u)=>{if(o>a)return 0;let d=Math.abs(t),f=Q((d-Math.abs(n))/Math.max(1,Math.abs(i)-Math.abs(n))),p=$(0,8,p1(r,a,f)-o)*$(l-9,l+6,u),m=$(0,8,p1(p1(e.labiale_inferius[1]-1,s,$(c-9,c+3,d)),r+5,$(c+2,Math.abs(n)+5,d))-o),h=$(1,4,e.subnasale[1]-o)*$(-1,3,o-e.labiale_superius[1])*(1-$(c-3,c+4,d)),g=1-.45*$(2,22,e.menton[1]-o);return Math.max(p,m,h)*g}});return(e,n,r)=>t[+(e>0)](e,n,r)}(c),y=c.frontotemporale_l,b=new Uint32Array(d.length),x=s&&new Uint8Array(d.length),S=0;for(let e=0;e<d.length-f;e++){if(!d[e]||!d[e+1]||!d[e+f]||(e+1)%f===0||h[4*e]>3||h[4*e+1]>13)continue;let t=g(),n=e*3,r=l[n],i=l[n+1],a=l[n+2];if(s){let o=.9*T2(l,n,f*3);if(t>=o||t>=o*v(r,i,a)||x[e-1]||x[e-f])continue;x[e]=1}else{let a=m[4*e+2]/255;if(!a)continue;let o=Q(Math.abs(r/y[0])),s=p1(c.trichion[1],y[1],o*o);if(i>=s)continue;let u=T2(l,n,f*3),d=$(.78,1,o)*$(c.endocanthion_l[1]-8,y[1],i);if(t<.9*u||1-t>(6.5+5*d)*a*u*$(0,5,s-i))continue}b[S++]=e}for(let e=0;e<Math.min(S,i);e++){let t=e+Math.floor((S-e)*_()),n=b[t],r=n*3;b[t]=b[e];let i=l[r],a=l[r+1],d=u[r],f=u[r+1],p=u[r+2],m=Math.sqrt(d*d+p*p),h=m>0?p/m:1,g=m>0?-d/m:0,v=Math.abs(i)>c.alare_l[0]&&a<c.endocanthion_l[1]&&a>c.labiale_inferius[1]-6,x=$(y[0]-8,y[0]+9,Math.abs(i))*$(c.endocanthion_l[1]-15,c.glabella[1],a),C=(s?p1(-.16,.72,$(c.stomion[1],c.labiale_superius[1],a)*(1-$(23,36,Math.abs(i)))):p1(.32,.68,$(-5,5,a-c.glabella[1]))-.8*x)*Math.tanh(i/9)+.17*Math.sin(i*.12+a*.17)+(_()+_()-1)*.85,w=s?.47+.68*_():.21+.47*_(),T=Math.sin(C)*Math.cos(w),E=Math.cos(C)*Math.cos(w),D=Math.sin(w),O=T*h-E*g*f+D*d,k=-E*m+D*f,A=T*g+E*h*f+D*p,j=s?.28+1.16*_()**1.32:(v?.42+.62*_():.3+.8*_()**1.7)+.45*x,M=s?.017+.015*_():.0034+.0042*_()+.0015*x,N=s?.035+.1*_():w*(.4+.48*_()),P=_(),F=P<(s?.23:.095+.12*x)?2:+(P<(s?.51:.3));o(n,O,k,A,j,M,N,_(),_(),F)}}var e4=`
  varying vec3 vTangent;
  varying vec3 vNormalSkin;
  varying vec3 vPosition;
  varying vec3 vPigment;
  varying vec3 vCoverage;
`,t4=`
  #include <common>
  #include <envmap_common_pars_fragment>
  #include <envmap_physical_pars_fragment>
  #include <lights_pars_begin>
  ${e4}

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
`;function n4(e,t,n,r,i){let a=new rd,o=[],s=[],c=n>=8?2:1;for(let e=0;e<=n*c;e++){let t=e/c,i=r?t/n:v2(t,n);o.push(-1,i,t,1,i,t);let a=2*e;e&&s.push(a-2,a-1,a,a,a-1,a+1)}let l=e===`stubble`&&n>1||n>=6;if(l){let e=o.length/3;o.push(-1,-1,-1,1,-1,-1,-1,1,-1,1,1,-1),s.unshift(e,e+1,e+2,e+2,e+1,e+3)}a.setAttribute(`position`,new wa(o,3)),a.setIndex(s);let u=r?22:18+n*3,d=new _d(t,u);r&&d.setUsage(pt);let f=(e,t,n)=>a.setAttribute(e,new mo(d,t,n));if(f(`iRoot`,4,0),f(`iNormal`,4,4),f(`iParam`,4,8),f(`iDu`,3,12),f(`iDv`,3,15),r)f(`iDirection`,4,18);else for(let e=18;e<u;e+=4)f(`iP`+(e-18)/4,Math.min(4,u-e),e);a.instanceCount=r?0:d.count;let p=new ds(a,function(e,t,n,r,i){let a=new ml({transparent:!0,side:2,depthWrite:!1,forceSinglePass:!0});a.name=`Hair_`+e,a.defines[e.toUpperCase()]=1,n&&(a.defines.FIELD=1),t>=8&&(a.defines.SMOOTH_CURVE=1),r&&(a.defines.CONTACT=1);let o=new En;return a.onBeforeRender=e=>{i.uPixels.value=e.getCurrentViewport(o).w},a.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=function(e,t){let n=Array.from({length:Math.ceil(e*3/4)},(e,t)=>`attribute vec4 iP`+t+`;`),r=t?`attribute vec4 iDirection;`:n.join(`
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
    ${e4}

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
  `}(t,n),e.fragmentShader=t4},a.customProgramCacheKey=()=>`pore-hair-`+e+`-`+t,a}(e,n,r,l,i));return p.name=e,p.userData.total=d.count,p.frustumCulled=!1,p}var r4={low:{brows:150,upper:40,lower:20,hairline:0,steps:4,vellus:0,stubble:0,range:0},medium:{brows:320,upper:80,lower:34,hairline:320,steps:6,vellus:1e4,stubble:15e3,range:185},high:{brows:465,upper:119,lower:48,hairline:860,steps:8,vellus:4e4,stubble:4e4,range:264},ultra:{brows:640,upper:160,lower:70,hairline:1250,steps:10,vellus:1e5,stubble:9e4,range:350}};function i4({head:e,maps:t,quality:n=`high`}){let r=new ai;r.name=`Hair`;let i=t.atlas??a0(e,t.static0.image.width),a=function(e){let{position:t,normal:n,uv:r,skin:i}=e.attributes,a=e.index.array,o=new Int32Array(t.count).fill(-1),s=new Int32Array(a.length);for(let e=0;e<a.length;e+=3)if(!(i.getX(a[e])<.5||i.getX(a[e+1])<.5||i.getX(a[e+2])<.5))for(let t=e;t<e+3;t++)s[t]=o[a[t]],o[a[t]]=t;let c=e=>Math.floor(e/2),l=(e,t,n)=>e+t*1024+n*1048576,u=new Map,d=new Int32Array(t.count),f=new J;for(let e=0;e<t.count;e++){if(o[e]<0)continue;f.fromBufferAttribute(t,e);let n=l(c(f.x),c(f.y),c(f.z));d[e]=u.get(n)??-1,u.set(n,e)}let p=new ea,m=new J;return function(e){let i=function(e){let n=c(e.x),r=c(e.y),i=c(e.z),a=1/0,o=-1;for(let s=1;s<=4&&o<0;s++)for(let c=i-s;c<=i+s;c++)for(let i=r-s;i<=r+s;i++)for(let r=n-s;r<=n+s;r++)for(let n=u.get(l(r,i,c))??-1;n>=0;n=d[n]){let r=f.fromBufferAttribute(t,n).distanceToSquared(e);r<a&&(a=r,o=n)}return o}(e);if(i<0)return null;let h=new J,g=new J,_=new q,v=1/0;for(let c=o[i];c>=0;c=s[c]){let i=c-c%3,o=a[i],s=a[i+1],l=a[i+2];p.a.fromBufferAttribute(t,o),p.b.fromBufferAttribute(t,s),p.c.fromBufferAttribute(t,l),p.closestPointToPoint(e,f);let u=f.distanceToSquared(e);u>=v||!p.getBarycoord(f,m)||(v=u,h.copy(f),g.fromBufferAttribute(n,o).multiplyScalar(m.x).addScaledVector(f.fromBufferAttribute(n,s),m.y).addScaledVector(f.fromBufferAttribute(n,l),m.z).normalize(),_.set(r.getX(o)*m.x+r.getX(s)*m.y+r.getX(l)*m.z,r.getY(o)*m.x+r.getY(s)*m.y+r.getY(l)*m.z))}return v<1/0?{p:h,n:g,tex:_}:null}}(e.geometry),o=function(e,t){let{size:n,P:r,mask:i}=e,a=new J,o=new J,s=new J,c=new J,l=new J,u=.5*t/n;function d(e,t,a,o){let s=o>0&&i[t-a]?t-a:t,c=o<n-1&&i[t+a]?t+a:t;e.fromArray(r,c*3).sub(l.fromArray(r,s*3)),s!==t&&c!==t&&e.multiplyScalar(.5)}return function(e,t,r,i,l,f,p,m,h,g=0){let _=Math.min(n-1,Math.floor(l*n)),v=Math.min(n-1,Math.floor(f*n)),y=_+n*v;d(a,y,1,_),d(o,y,n,v),s.crossVectors(o,i),c.crossVectors(i,a);let b=a.dot(s),x=Math.abs(b)>1e-5?u/b:0;r.toArray(e,t),e[t+3]=p,i.toArray(e,t+4),e[t+7]=m,e[t+8]=l,e[t+9]=f,e[t+10]=h,e[t+11]=g,s.multiplyScalar(x).toArray(e,t+12),c.multiplyScalar(x).toArray(e,t+15)}}(i,t.height.texture.image.width),s=r4[n]||r4.high,c=e.variant??`female`,l=1,u=!1,d={uHeight:{value:t.height.texture},uHairColor:{value:new X(.075,.031,.015)},uGrey:{value:0},uStubble:{value:0},uPixels:{value:720},uRange:{value:s.range}},f=new Map,p=0;function m(e){f.delete(e.name),r.remove(e),e.geometry.dispose(),e.material.dispose()}function h(n,a){let{mesh:c,select:u}=function(e,t,n,r){let{atlas:i,limit:a,kind:o}=e,{size:s,P:c,N:l}=i,u=new J,d=new J,f=new Map,p=new Float32Array(a*22),m=0;E2({...e,emit(e,t,n,i,a,o,h,g,_,v){let y=m++*22;u.fromArray(c,3*e),d.fromArray(l,3*e),r(p,y,u,d,(e%s+.5)/s,(Math.floor(e/s)+.5)/s,o,g,_,h+v),p[y+18]=t,p[y+18+1]=n,p[y+18+2]=i,p[y+18+3]=a;let b=Math.floor(u.x/9),x=Math.floor(u.y/9),S=Math.floor(u.z/9),C=b+x*256+S*65536,w=f.get(C);w||(w={bounds:new ta,normal:new J,offsets:[[],[],[]],count:0},f.set(C,w)),w.bounds.expandByPoint(u),w.normal.add(d),w.offsets[v].push(y),w.count++}});let h=[];for(let{bounds:e,normal:t,offsets:n,count:r}of f.values()){let i=new Float32Array(r*22),a=[],o=e.getBoundingSphere(new to);t.normalize();let s=0,c=0;for(let e=2;e>=0;e--){for(let r of n[e])i.set(p.subarray(r,r+22),s),c=Math.max(c,t.distanceToSquared(d.fromArray(p,r+4))),s+=22;a[e]=s?i.subarray(0,s):null}h.push({sphere:o,normal:t,spread:Math.sqrt(c)+.42,levels:a,active:null})}let g=n4(o,new Float32Array(m*22),t,!0,n),_=g.geometry,v=_.attributes.iRoot.data;return{mesh:g,select:function(e,t){let r=!1;for(let i of h){let{sphere:a,normal:o,spread:s}=i,c=u.subVectors(e,a.center),l=c.length(),d=a.radius+10,f=n.uRange.value,p=null;if(l<=f+d&&o.dot(c)>=-s*l-d){let e=l<=.5*f+d?0:l<=.75*f+d?1:2;p=i.levels[e]}if(p){for(let e of t.planes)if(e.distanceToPoint(a.center)<-d){p=null;break}}p!==i.active&&(r=!0,i.active=p)}if(!r)return;let i=0;for(let e of h)e.active&&(v.array.set(e.active,i),i+=e.active.length);_.instanceCount=i/22,v.clearUpdateRanges(),i&&(v.addUpdateRange(0,i),v.needsUpdate=!0)}}}({head:e,maps:t,atlas:i,kind:n,seed:l,limit:s[n]},a,d,o);f.set(n,u),r.add(c),p=0}function g(){let e=s.stubble&&c===`male`&&d.uStubble.value>0,t=r.getObjectByName(`stubble`);e&&!t&&h(`stubble`,s===r4.ultra?2:1),!e&&t&&m(t)}function _(){for(let e of[...r.children])m(e);function t(t,n,i,u=0,p=s.steps){let m=n4(t,w2({kind:t,head:e,project:a,writeRoot:o,seed:l^n,count:i,lower:u,segments:p,sex:c}),p,!1,d),h=new ta().setFromBufferAttribute(m.geometry.attributes.iRoot).expandByScalar(22);f.set(t,(e,t)=>{m.geometry.instanceCount=t.intersectsBox(h)?m.userData.total:0}),r.add(m)}p=0,t(`brows`,6498803,s.brows),t(`lashes`,2559473,s.upper,s.lower),s.hairline&&t(`hairline`,9418595,s.hairline,0,s===r4.ultra?6:5),s.vellus&&h(`vellus`,s===r4.ultra?3:s===r4.high?2:1),g()}let v=new J,y=new J,b=new J,x=new J,S=new vs,C=new ir,w=new ir,T=new ir;return _(),{object3d:r,update:function(e,t){if(f.size&&r.visible&&(r.updateWorldMatrix(!0,!1),t.updateWorldMatrix(!0,!1),C.multiplyMatrices(t.matrixWorldInverse,r.matrixWorld),w.copy(C).invert(),v.setFromMatrixPosition(w),b.setFromMatrixColumn(w,2).normalize(),!(p-->0&&v.distanceToSquared(y)<25&&b.dot(x)>.999&&t.projectionMatrix.equals(T)))){p=3,y.copy(v),x.copy(b),T.copy(t.projectionMatrix),w.multiplyMatrices(t.projectionMatrix,C),S.setFromProjectionMatrix(w,t.coordinateSystem,t.reversedDepth);for(let e of f.values())e(v,S)}},setPatient:function(e){if(u)return;let t=c;e.sex!==void 0&&(c=e.sex),e.hairColor&&d.uHairColor.value.fromArray(e.hairColor),e.grey!==void 0&&(d.uGrey.value=Q(e.grey)),e.stubble!==void 0&&(d.uStubble.value=Q(e.stubble)),c!==t||e.seed!==void 0&&e.seed>>>0!==l?(e.seed!==void 0&&(l=e.seed>>>0),_()):g()},setQuality:function(e){!u&&r4[e]&&r4[e]!==s&&(s=r4[e],d.uRange.value=s.range,_())},dispose:function(){u=!0;for(let e of[...r.children])m(e);r.removeFromParent()}}}var a4=`
  flat varying vec4 vFilmSide, vFilmBack;
  flat varying vec3 vFilmPeer;
`,o4=a4+`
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
`,s4=`
  varying vec3 vBoard;
  flat varying vec4 vSphereA, vSphereB;  // центр сферы и R
  flat varying vec4 vPlaneA, vPlaneB;    // нормаль кожи и h-R
  flat varying vec4 vLiquidA;            // kind, mix, возраст, тип инстанса
  flat varying vec3 vLiquidB;
  flat varying vec4 vStretch;            // ось и коэффициент обратного растяжения
`;function c4(e=!1){return`
    #include <common>
    #include <fog_pars_vertex>
    #include <clipping_planes_pars_vertex>
    attribute vec4 aBase, aPlane, aLiquid, bBase, bPlane, bLiquid, aStretch;
    ${s4}
    ${e?`#define FLUID_SHADOW`:a4}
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
  `}var l4=s4+`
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
`,u4=Td.shadowmap_pars_fragment.replaceAll(`varying `,``)+`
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
`,d4=`
  varying vec4 vStrandUv;   // оборот, дуга от кончика (мм), удаление от основания, окисление
  varying vec4 vStrandAxis; // касательная в view space, радиус сечения
  varying vec4 vStrandStyle; // вид, оттенок, влажность, радиус с учётом полусферы торца
`,f4={low:[6,1,2],medium:[9,1,3],high:[10,1,3],ultra:[22,3,3]},p4={high:[24,2,5],ultra:[36,3,5]};function m4([e,t],n){let r=new rd,i=[],a=[],o=[],s=[];for(let n=0;n<=t;n++)for(let r=0;r<=e;r++){let c=r%e*2*Math.PI/e;if(i.push(Math.cos(c),Math.sin(c),n/t),a.push(Math.cos(c),Math.sin(c),0),o.push(r/e,n/t),n===t||r===e)continue;let l=n*(e+1)+r,u=l+e+1;s.push(l,l+1,u,u,l+1,u+1)}r.setAttribute(`position`,new wa(i,3)),r.setAttribute(`normal`,new wa(a,3)),r.setAttribute(`uv`,new wa(o,2)),r.setIndex(s);let c=new _d(new Float32Array(n*32),32);c.setUsage(pt);let l=(e,t,n=4)=>r.setAttribute(e,new mo(c,n,t));for(let e=0;e<2;e++)l(`sPoint`+e,14*e),l(`sDelta`+e,14*e+4),l(`sFrame`+e,14*e+8),l(`sInfo`+e,14*e+12,2);return l(`sStyle`,28),r.instanceCount=0,r}var h4=[`aBase`,`aPlane`,`aLiquid`,`bBase`,`bPlane`,`bLiquid`,`aStretch`],g4=4*h4.length,{clamp:_4,smoothstep:v4,DEG2RAD:y4}=cn,b4=class{values=new Float32Array(12);axis=new J;stretch=0;peer=null;source=0;read(e,t,n){let r=e[t+6],i=e[t+9],a=e[t+7],o=e[t+8];if(!(r>0))return!1;if(!(o>0&&o<Math.PI)){if(!(a>0))return!1;o=2*Math.atan(2*Math.sinh(Math.asinh(3*r/(Math.PI*a*a*a))/3))}this.source=t,this.peer=null,this.stretch=0,this.axis.set(0,0,0);let s=this.values;if(s[4]=e[t+3],s[5]=e[t+4],s[6]=e[t+5],i===1){let e=v4(Math.cbrt(r),.24,1.45);o=_4(o,40*y4,70*y4),o-=e*Math.max(0,o-44*y4);let t=n.x*s[4]+n.y*s[5]+n.z*s[6],i=this.axis.set(n.x-t*s[4],n.y-t*s[5],n.z-t*s[6]),a=i.length();a>1e-5&&(i.multiplyScalar(1/a),this.stretch=a*(.04+.17*e))}else i===2&&(o=Math.min(o,68*y4));let c=Math.tan(o*.5);(i===1||i===2||a<=0)&&(a=Math.cbrt(6*r/(Math.PI*c*(3+c*c)*(1+this.stretch))));let l=a*c,u=(a*a+l*l)/(2*l);return s[0]=e[t],s[1]=e[t+1],s[2]=e[t+2],s[3]=a,s[7]=l-u,s[8]=u,s[9]=i,s[10]=e[t+10],s[11]=e[t+11],this.bound=Math.max(a,l)*(1+2*this.stretch),this.left=s[0]-1.12*this.bound,this.right=s[0]+1.12*this.bound,!0}};function x4({maps:e,quality:t=`high`}={}){let n=new ai;n.name=`Жидкости и пробки`;let r=[],i=[],a=new ln,o=new J,s=function(e){let t={uBackground:{value:null},uLens:{value:0},uCrop:{value:new En},uPixelHeight:{value:1/360}},n=new En,r=new q,i=new ir,a=new J,o,s,l,u=!1;function d(){o?.dispose(),o=null,t.uBackground.value=null,t.uLens.value=0}return{uniforms:t,capture:function(f,p,m){f.getCurrentViewport(n),t.uPixelHeight.value=2/Math.max(1,n.w),t.uLens.value=0;let h=f.getRenderTarget();if(!(!e.length||!h||h.samples||m!==l||p.overrideMaterial||h.isWebGLCubeRenderTarget||h.scissorTest||f.getActiveMipmapLevel()||n.x||n.y||n.z!==h.width||n.w!==h.height||h.texture.format!==1023||h.texture.colorSpace===`srgb`||h.texture.type!==1016&&h.texture.type!==1009||s!==`high`&&s!==`ultra`)){if(!u){let n=h.width,s=h.height,l=m.projectionMatrix,p=l.elements;i.multiplyMatrices(m.matrixWorldInverse,this.matrixWorld);let g=n,_=s,v=0,y=0;for(let t of e){a.fromArray(t.values).applyMatrix4(i);let e=t.bound*1.16;if(-a.z+e<m.near||-a.z-e>m.far)continue;let r=m.isOrthographicCamera?1:Math.max(.001,-a.z-e);a.applyMatrix4(l);let o=n*(.5+.5*a.x),c=s*(.5+.5*a.y),u=2+n*.5*e*(p[0]+Math.abs(a.x))/r,d=2+s*.5*e*(p[5]+Math.abs(a.y))/r;o+u<=0||c+d<=0||o-u>=n||c-d>=s||(g=Math.min(g,o-u),v=Math.max(v,o+u),_=Math.min(_,c-d),y=Math.max(y,c+d))}if(v<=g||y<=_)return;let b=(e,t,n)=>{let r=Math.min(t,cn.ceilPowerOfTwo(Math.max(128,e+2)));return r<=n&&n<=t&&n<4*r?n:r},x=b(v-g,n,o?.image.width),S=b(y-_,s,o?.image.height),C=h.texture.type;o&&o.type===C&&o.image.width===x&&o.image.height===S||(d(),o=new tc(x,S),o.type=C,o.magFilter=o.minFilter=c),r.set(cn.clamp(Math.floor(.5*(g+v-x)),0,n-x),cn.clamp(Math.floor(.5*(_+y-S)),0,s-S)),f.copyFramebufferToTexture(o,r),t.uCrop.value.set(n/x,s/S,-r.x/x,-r.y/S),t.uBackground.value=o,u=!0}t.uLens.value=s===`ultra`?2:1}},dispose:d,begin(e){l=e,u=!1},setQuality(e){s!==e&&d(),s=e,u=!1}}}(r),l=function(e){let t;function n(e){let n=new rd;return n.setIndex([0,1,2,0,2,3]),n.setAttribute(`position`,new wa([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t=new _d(new Float32Array(e*g4),g4),t.setUsage(pt),h4.forEach((e,r)=>{n.setAttribute(e,new mo(t,4,r*4))}),n.instanceCount=0,n}let r=new ds(n(32),e);return r.name=`Капли, струя и контакт с кожей`,r.visible=r.frustumCulled=!1,r.receiveShadow=!0,r.renderOrder=11,r.customDepthMaterial=r.customDistanceMaterial=new fl({name:`FluidCapShadow`,glslVersion:mt,vertexShader:c4(!0),fragmentShader:`
      ${l4}
      out vec4 shadowOut;
      void main() {
        
  vec3 rayDir = isOrthographic ? vec3(0., 0., -1.) : normalize(vBoard);
  Hit hit = intersectFluid(rayDir);
  writeDepth(hit.p);

        // У прозрачных жидкостей свет проходит через середину.
        if ((hit.liquid.x < 0.5 || hit.liquid.x > 2.5) && dot(hit.normal, -rayDir) > 0.72) discard;
        shadowOut = vec4(1.);
      }
    `}),{mesh:r,reserve(e){return e>t.count&&(r.geometry.dispose(),r.geometry=n(cn.ceilPowerOfTwo(e))),t.array},commit(e){r.visible=e>0,r.geometry.instanceCount=e,e&&(t.clearUpdateRanges(),t.addUpdateRange(0,e*g4),t.needsUpdate=!0)},dispose(){r.geometry.dispose(),e.dispose(),r.customDepthMaterial.dispose()}}}(function(e){let t=new ml({transparent:!0,depthWrite:!0});return t.name=`FluidCaps`,t.shadowSide=0,t.customProgramCacheKey=()=>t.name,t.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=c4(),t.fragmentShader=t.fragmentShader.replace(`varying vec3 vViewPosition;`,`vec3 vViewPosition;`).replace(`#include <shadowmap_pars_fragment>`,u4).replace(`#include <normal_pars_fragment>`,`
        uniform sampler2D uBackground;
        uniform int uLens;
        uniform vec4 uCrop;
        ${l4}
        ${o4}
        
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
  float contact = 0.34 + 0.66 * smoothstep(0., 0.12 + 0.58*pixel, hit.edge);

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
  diffuseColor.a = opacityBody * coverage;
`)},t}(s.uniforms));l.mesh.onBeforeRender=s.capture;let d=function(){let e=new Int32Array(5),t=Array.from(e,()=>[]),n=new J,r=new Float32Array,i=0;return function(a,o,s,c,l){let u=a?.count??0,d=a?.data;e.fill(-1);for(let t=0;t<u*8;t+=8){let n=d[t+4];(e[n]<0||d[t+7]<d[e[n]+7])&&(e[n]=t)}for(let e of t)e.length=0;for(let n=0;n<u*8;n+=8){let r=d[n+4],i=t[r];if(d[n+7]>d[e[r]+7]+.002)continue;let a=0;for(;a<i.length;a++){let e=i[a],t=d[n]-d[e],r=d[n+1]-d[e+1],o=d[n+2]-d[e+2];if(t*t+r*r+o*o<1)break}a<8&&(a===i.length||d[n+7]<d[i[a]+7])&&(i[a]=n)}if(r.length<8*u){let e=new Float32Array(8*cn.ceilPowerOfTwo(u));e.set(r),r=e}for(let e=0;e<u*8;e+=8){let a=d[e+3];if(a<=0)continue;let u=d[e+4],f=d[e+6],p=d[e+7],m=d[e],h=d[e+1],g=d[e+2],_=e<i*8&&u===r[e+3],v=p-r[e+4];n.set(m-r[e],h-r[e+1],g-r[e+2]);let y=n.lengthSq();if(_&&y<1e-12&&v===0)n.fromArray(r,e+5);else if(!_||v<=0||v>o+.002||y>(f*v*2.5+a)**2||y<1e-12){let e=1/0;for(let r of t[u]){if(d[r+7]>=p)continue;let t=m-d[r],i=h-d[r+1],a=g-d[r+2],o=t*t+i*i+a*a;o<e&&(e=o,n.set(t,i,a))}if(e===1/0){n.set(0,0,0);let e=(1+p*f*1.6)**2;for(let t of s){let r=t.values;if(r[9]!==u)continue;let i=m-r[0],a=h-r[1],o=g-r[2],s=i*i+a*a+o*o;s<e&&(e=s,n.set(i,a,o))}}}n.normalize();let b=l++*g4;c[b]=r[e]=m,c[b+1]=r[e+1]=h,c[b+2]=r[e+2]=g,c[b+3]=a,n.toArray(c,b+4),c[b+7]=f,c[b+8]=0,c[b+9]=r[e+3]=u,c[b+10]=d[e+5],c[b+11]=r[e+4]=p,n.toArray(r,e+5)}return i=u,l}}(),f=function(e){let t=e?.atlas;if(!t?.P||!t.N||!t.mask)return{strands(){},relief(){}};let{P:n,N:r,mask:i,size:a}=t,o=new Map,s=(e,t,n)=>e+256*t+65536*n,c=e=>Math.floor(e/5);for(let e=0;e<a;e+=8)for(let t=0;t<a;t+=8){let r=e*a+t;if(!i[r])continue;let l=s(c(n[3*r]),c(n[3*r+1]),c(n[3*r+2])),u=o.get(l);u||o.set(l,u=[]),u.push(r)}function l(e,t,r){let l=s(c(e),c(t),c(r)),u=-1,d=25;function f(i){let a=3*i,o=n[a]-e,s=n[a+1]-t,c=n[a+2]-r,l=o*o+s*s+c*c;l<d&&(u=i,d=l)}for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=o.get(l+s(e,t,n));if(r)for(let e=0;e<r.length;e++)f(r[e])}if(u<0)return-1;for(let e=4;e>=1;e/=2){let t=u%a,n=Math.floor(u/a);for(let r=n-e;r<=n+e;r+=e)for(let n=t-e;n<=t+e;n+=e){let e=r*a+n;n>=0&&n<a&&i[e]&&f(e)}}return u}let u=new J,d=new J,f=new J,p=new J,m=new J,h=new J,g,_;function v(e,t,o,s){if(g=e%a+.5,_=Math.floor(e/a)+.5,u.fromArray(n,3*e),f.fromArray(r,3*e),d.set(t,o,s).sub(u),g+1<a&&i[e+1]&&i[e+a]){p.fromArray(n,3*(e+1)).sub(u),m.fromArray(n,3*(e+a)).sub(u);let t=p.dot(h.crossVectors(m,f));if(Math.abs(t)>1e-6)return g+=d.dot(h)/t,_+=d.dot(h.crossVectors(f,p))/t,!0}return!1}let y=new J;return{strands:function(t,n){if(!t?.count)return;let{headers:r,beads:i,beadCount:o}=t;for(let s=0;s<t.count*8;s+=8){if(r[s+2]!==0&&r[s+2]!==1)continue;let t=r[s]|0,c=Math.min(o,t+(r[s+1]|0));if(t<0||t>=c)continue;let u=8*t,p=i[u],m=i[u+1],h=i[u+2],y=i[u+3];if(y<=0)continue;let b=l(p,m,h);if(b<0)continue;v(b,p,m,h);let x=d.dot(f)-(e.sampleHeight?.(g/a,_/a)??0);if(x>1.3*y+.06||x<-.18)continue;let{x:S,y:C,z:w}=f,T=x>Math.min(.45*y,.05)?x:0,E=0,D=0,O=0,k=Math.min(1.45,5*y);for(let e=u+8;e<8*c;e+=8){let t=i[e]-p,n=i[e+1]-m,r=i[e+2]-h,a=t*S+n*C+r*w;if(a+T>1.7*y+.025||a+T<-.5*y)break;let o=Math.sqrt(Math.max(0,t*t+n*n+r*r-a*a)),s=o>k?k/o:1;if(E=(t-a*S)*s,D=(n-a*C)*s,O=(r-a*w)*s,o>=k)break}n(p-T*S,m-T*C,h-T*w,S,C,w,y,E,D,O,r[s+4])}},relief:function(t,n,r){if(!e.sampleHeight||t[3]<.17||t[9]!==1&&t[9]!==2)return;let i=l(t[0],t[1],t[2]);if(i<0||!v(i,t[0],t[1],t[2]))return;let o=t[3],s=g/a,c=_/a,u=o/(a*p.length()),d=o/(a*m.length()),b=e.sampleHeight(s-u,c),x=e.sampleHeight(s+u,c),S=e.sampleHeight(s,c-d),C=e.sampleHeight(s,c+d),w=e.sampleHeight(s,c),T=(.25*(b+x+S+C)-w)/(o*o);p.normalize(),m.normalize();let E=p.dot(h.crossVectors(m,f));Math.abs(E)<.1||(y.copy(h).multiplyScalar(x-b).addScaledVector(h.crossVectors(f,p),C-S),y.multiplyScalar(.5/(o*E)).toArray(n,r),n[r+3]=T)}}}(e),p=function(){let e=function(){let e=function(){let e=new Uint8Array(65536),t=1198252;function n(n,r,i){let a=new Uint8Array(r*i);for(let e=0;e<a.length;e++)t=Math.imul(1664525,t)+0x3c6ef35f,a[e]=t>>>24;for(let t=0;t<128;t++){let o=t*i/128,s=Math.floor(o),c=(s+1)%i,l=o-s;for(let i=0;i<128;i++){let o=i*r/128,u=Math.floor(o),d=(u+1)%r,f=o-u,p=a[s*r+u]*(1-f)+a[s*r+d]*f,m=a[c*r+u]*(1-f)+a[c*r+d]*f;e[4*(t*128+i)+n]=Math.round(p+(m-p)*l)}}}n(0,10,14),n(1,36,44),n(2,128,128),n(3,80,6);let r=new ps(e,128,128,E);return r.wrapS=r.wrapT=dc,r.magFilter=c,r.minFilter=u,r.generateMipmaps=!0,r.needsUpdate=!0,r}(),t=new ml({name:`FluidStrands`,transparent:!0,depthWrite:!0,side:0}),n=new gl,r=new _l;for(let i of[t,n,r])i.customProgramCacheKey=()=>`pore-strands-v2`,i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
`+d4+`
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
`+d4).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>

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
          #include <opaque_fragment>`))};return{surface:t,depth:n,distance:r,dispose:function(){e.dispose(),t.dispose(),n.dispose(),r.dispose()}}}(),t=`high`,n=!0,r=p4.high,i=64,a=new ds(m4(r,i),e.surface);a.name=`Пробки и нити`,a.renderOrder=8,a.frustumCulled=!1,a.customDepthMaterial=e.depth,a.customDistanceMaterial=e.distance,a.castShadow=a.receiveShadow=!0,a.visible=!1;function o(){a.geometry.dispose(),a.geometry=m4(r,i)}function s(){let e=n&&p4[t]||f4[t];r!==e&&(r=e,o())}let l=new J,d=new J,f=new J,p=new ln,m=new Float32Array(14),h=new Float32Array(14),g=new Float32Array(64),_=new Float32Array(64),v=new Float32Array(4),y=0;function b(e,t,n,r){v[3]=r,e.set(t,y),e.set(n,y+14),e.set(v,y+28),y+=32}function x(e,t,n){let i=r[2];for(let r=0;r<i;r++){let a=n<0?r-i:r,o=y;b(e,t,t,1),e[o+7]=a*Math.PI/(2*i),e[o+21]=(a+1)*Math.PI/(2*i)}}function S(e,r,i,a,o){d.set(0,0,1),f.set(1,0,0);let s=function(e,t,n,r){let i=(n-t)/8+1;i>g.length&&(g=new Float32Array(cn.ceilPowerOfTwo(i)),_=new Float32Array(g.length));for(let n=1,r=t+8;n<i;n++,r+=8){let t=e[r]-e[r-8],i=e[r+1]-e[r-7],a=e[r+2]-e[r-6];g[n]=g[n-1]+Math.sqrt(t*t+i*i+a*a)}let a=g[i-1],o=cn.smoothstep,s=Math.max(1e-4,e[t+3]),c=Math.max(1e-4,e[n+3]),l=o(a/s,.3,2.7);for(let n=0,u=t;n<i;n++,u+=8){let t=Math.max(0,e[u+3]);if(r===0||r===1){let e=a-g[n],i=1-o(g[n]/s,0,2.05),u=1-o(e/c,0,1.55),d=(1-i)*(1-u)*Math.sin(4.8*e+.53*Math.sin(3.1*e));t*=1+l*(.2*i+(r===0?.17*u+.045*d:.115*u+.073*d))}else r===5&&(t*=1+.52*o(e[u+4],.8,1));_[n]=t}return a}(r,i,a,o);for(let c=i,u=0;c<=a;c+=8,u++){let v=Math.max(i,c-8),y=Math.min(a,c+8),S=c===i||c===a,C=r[c],w=r[c+1],T=r[c+2],E=_[u];l.set(r[y]-r[v],r[y+1]-r[v+1],r[y+2]-r[v+2]);let D=l.length();if(D>1e-6?l.multiplyScalar(1/D):l.copy(d),p.setFromUnitVectors(d,l),f.applyQuaternion(p),d.copy(l),!n&&t!==`ultra`&&!S&&(a-c)/8%2&&D<.16){let e=C-.5*(r[v]+r[y]),t=w-.5*(r[v+1]+r[y+1]),n=T-.5*(r[v+2]+r[y+2]),i=E-.5*(_[u-1]+_[u+1]),a=Math.min(.007,.065*E);if(e*e+t*t+n*n+i*i<a*a&&Math.abs(r[c+5]-.5*(r[v+5]+r[y+5]))<.02)continue}let O=Math.max(1e-6,D*(S?1:.5)),k=S?0:E-_[u-1],A=S?0:_[u+1]-E,j=k*A>0?2*k*A/(k+A):0;h[0]=C,h[1]=w,h[2]=T,h[3]=E,h[4]=l.x*O,h[5]=l.y*O,h[6]=l.z*O,h[7]=j,f.toArray(h,8),h[11]=g[u]-s,h[12]=o<2?g[u]/Math.max(1e-4,_[0]):r[c+4],h[13]=r[c+5],c===i?x(e,h,-1):b(e,m,h,0),c===a&&x(e,h,1);let M=m;m=h,h=M}}return{object3d:a,update:function(e){let t=e?.count??0;if(a.visible=!1,a.geometry.instanceCount=0,!t||!e.beadCount)return;let{headers:c,beads:l,beadCount:u}=e;u>640?n=!1:u<480&&(n=!0),s();let d=0;for(let e=0;e<t*8;e+=8){let t=c[e]|0,n=Math.min(c[e+1]|0,u-t);t>=0&&n>0&&(d+=n-1+2*r[2])}d>i&&(i=cn.ceilPowerOfTwo(d),o());let f=a.geometry.attributes.sPoint0.data;y=0;for(let e=0;e<t*8;e+=8){let t=c[e]|0,n=Math.min(c[e+1]|0,u-t);t<0||n<1||(v[0]=c[e+2],v[1]=c[e+3],v[2]=c[e+4],S(f.array,l,t*8,(t+n-1)*8,v[0]))}y&&(f.clearUpdateRanges(),f.addUpdateRange(0,y),f.needsUpdate=!0,a.geometry.instanceCount=y/32,a.visible=!0)},setQuality:function(e){t=f4[e]?e:`high`,s()},dispose:function(){a.removeFromParent(),a.geometry.dispose(),e.dispose()}}}();n.add(l.mesh,p.object3d);let m,h;function g(e,t,n,r,i,a,o,s,c,l,u){let d=h++*g4;m[d]=e,m[d+1]=t,m[d+2]=n,m[d+3]=o,m[d+4]=r,m[d+5]=i,m[d+6]=a,m[d+8]=-2,m[d+9]=0,m[d+10]=u,m[d+11]=0,m[d+12]=s,m[d+13]=c,m[d+14]=l,m[d+19]=m[d+27]=0}function _(e){s.setQuality(e),p.setQuality(e)}return _(t),{object3d:n,update:function(e,t,c=0){s.begin(t);let{drops:u,particles:_}=e,v=u?.count??0;if(m=l.reserve(v*2+(_?.count??0)+(e.strands?.count??0)),r.length=h=0,v){n.getWorldQuaternion(a),o.set(0,-1,0).applyQuaternion(a.invert());for(let e=0;e<v*16;e+=16){let t=i[r.length]??=new b4;t.read(u.data,e,o)&&r.push(t)}}f.strands(e.strands,g),h=function(e,t,n,r,i){e.sort((e,t)=>e.left-t.left);for(let t=0;t<e.length;t++){let n=e[t],r=n.values;if(n.peer||r[9]===2&&r[11]>=40)continue;let i=null,a=1/0;for(let o=t+1;o<e.length&&e[o].left<n.right;o++){let t=e[o],s=t.values;if(t.peer||r[9]!==s[9]||s[9]===2&&s[11]>=40)continue;let c=s[0]-r[0],l=s[1]-r[1],u=s[2]-r[2],d=r[3]>=s[3]?n:t,f=d.axis,p=c*f.x+l*f.y+u*f.z,m=c*c+l*l+u*u+p*p*(1/(1+d.stretch)**2-1),h=r[3]+s[3]+.23*Math.min(r[3],s[3]);m>=h*h||m>=a||r[4]*s[4]+r[5]*s[5]+r[6]*s[6]<.94||(i=t,a=m)}if(!i)continue;n.peer=i,i.peer=n;let o=r[3]>=i.values[3]?n:i,s=o.peer,c=Math.cbrt((1+s.stretch)/(1+o.stretch));s.values[3]*=c,s.values[7]*=c,s.values[8]*=c,s.axis.copy(o.axis),s.stretch=o.stretch;for(let e of[n,i]){let t=e.values,n=t[3]*e.stretch;t[0]+=e.axis.x*n,t[1]+=e.axis.y*n,t[2]+=e.axis.z*n,e.bound=Math.max(e.bound,t[3]+n)}}for(let i of e){let e=i.source;if(!t[e+12]&&!t[e+13]&&!t[e+14]&&!(t[e+9]===2&&t[e+11]>52))continue;let a=r++*g4;n.set(i.values,a),n[a+8]=-1;let o=t[e+9]===2?1-v4(t[e+11],22,40):1;for(let r=0;r<3;r++)n[a+12+r]=-o*t[e+12+r];if(i.peer)for(let e=0;e<4;e++)n[a+16+e]=i.peer.values[e];else n[a+19]=0;i.axis.toArray(n,a+24),n[a+27]=i.peer?i.stretch:2*i.stretch}for(let t of e){if(t.peer&&t.peer.source<t.source)continue;let e=r++*g4;n.set(t.values,e),t.peer?n.set(t.peer.values,e+12):(n.fill(0,e+12,e+24),i.relief(t.values,n,e+16)),t.axis.toArray(n,e+24),n[e+27]=t.peer?t.stretch:2*t.stretch}return r}(r,u?.data,m,h,f),l.commit(d(_,c,r,m,h)),l.mesh.castShadow=r.some(e=>e.values[3]>=.19),p.update(e.strands,t,c)},setQuality:_,dispose:function(){n.removeFromParent(),n.clear(),l.dispose(),p.dispose(),s.dispose()}}}var{sin:S4,cos:C4,PI:w4,exp:T4,max:E4,min:e3,abs:t3,pow:n3}=Math,r3=(e,t,n)=>cn.smoothstep(n,e,t),i3=e=>T4(-e*e),a3=(e,t,n)=>new J(e,t,n),o3=cn.lerp,s3={low:0,medium:1,high:2,ultra:3};function c3(e,t){let n=e3(e.length-2,Math.floor(t)),r=t-n,i=e[E4(0,n-1)],a=e[n],o=e[n+1],s=e[e3(n+2,e.length-1)];return a.map((e,t)=>e+.5*r*(o[t]-i[t]+r*(2*i[t]-5*e+4*o[t]-s[t]+r*(3*(e-o[t])+s[t]-i[t]))))}function l3(e,t,n,r=!1,i=!1){let a=[],o=[],s=[],c=(n,r)=>n===0?0:!i&&n===t?1+(t-1)*e:1+(n-1)*e+r%e;for(let l=0;l<=t;l++){let u=n(l/t);for(let n=0;n<e;n++){if(l>0&&(i||l<t)||n===0){let t=(r?-1:1)*2*w4*n/e;u(C4(t),S4(t),t,a,o)}if(l===t)continue;let d=c(l,n),f=c(l,n+1),p=c(l+1,n),m=c(l+1,n+1);l>0&&s.push(d,f,p),(i||l<t-1)&&s.push(f,m,p)}}let l=new lo;return l.setIndex(s),l.setAttribute(`position`,new wa(a,3)),o.length&&l.setAttribute(`digit`,new wa(o,4)),l.computeVertexNormals(),l}var u3=[[0,0,0,0,0],[.2,-1.65,2.15,1.95,0],[.85,-3.06,4.7,3.94,.06],[1.85,-4.08,6.73,5.5,.1],[3.5,-4.72,7.93,6.71,.08],[5.9,-4.96,8.83,7.37,0],[8.4,-4.71,9.49,7.62,-.16],[11.5,-3.87,10.16,7.46,-.44],[14.4,-2.6,10.95,7.12,-.92],[16.8,-1.34,11.91,7.04,-1.56],[18.6,-.14,12.94,7.19,-2.06],[20.3,.58,13.94,7.54,-2.63],[22.5,1.1,14.89,7.69,-3.38],[25,2.25,15.78,7.42,-4.52],[30,4.49,17.88,7.42,-7.1],[35,6.74,19.99,7.75,-9.62],[38.5,8.61,21.23,8.13,-11.35],[41,9.12,21.92,8.48,-12.35],[44,9,21.93,8.55,-13.05],[48,8.56,21.32,8.21,-13.63],[53,7.25,21.15,8.05,-14.07],[59,6.28,21.58,8.47,-14.65]],d3=[[0,0,0,0,0],[.22,-1.9,2.4,2.23,0],[.97,-3.65,5.14,4.68,-.03],[2.02,-4.83,7.17,6.34,-.04],[3.95,-5.84,8.65,7.93,-.04],[6.3,-6.22,9.71,8.91,0],[9,-6.09,10.37,9.25,-.06],[12.45,-5.46,11.15,9.13,-.41],[15.55,-4.6,11.83,8.95,-.95],[18.56,-3.52,12.5,8.71,-1.7],[21.3,-2.04,13.33,8.79,-2.68],[23.15,-1.14,14,9.12,-3.58],[25.15,-.84,14.27,9.32,-4.75],[27.62,-.6,14.16,9.06,-6.13],[32.61,-1.37,13.51,8.83,-9.23],[38,-3.27,12.39,9.2,-12.19],[43.2,-6.52,10.81,9.85,-14.33],[47,-10.58,9.15,10.68,-15.37],[51,-15.17,6.54,10.91,-15.76],[56,-19.26,2.67,11.03,-15.92],[62,-24.4,.17,11.63,-15.27],[69,-29.85,-3.68,13.72,-12.93],[76,-32.6,-5.45,15.64,-9.61],[88,-36.52,-10.77,17.23,-5.31],[100,-39.8,-17.66,16.1,-2.18],[111,-43.46,-25.87,12.3,.78],[120,-37,-37,0,2]];function f3(e,t){let n=n3(n3(t3(e/5.61),2.75)+n3(t3((t-8.78)/6.25),2.75),1/2.75);return .58*(1-r3(.86,1.04,n))-.14*i3((n-1.025)*12)+.12*i3((n-1.13)*9)}function p3(e,t){let n=new lo;n.setIndex(e.index);let r=e.attributes.position.clone();n.setAttribute(`position`,r);for(let e=0;e<r.count;e++)t(r,e,r.getX(e),r.getY(e),r.getZ(e));n.computeVertexNormals();for(let t of[`position`,`normal`]){let r=n.attributes[t],i=e.attributes[t].array;for(let e=0;e<i.length;e++)r.array[e]-=i[e];(e.morphAttributes[t]??=[]).push(r)}e.morphTargetsRelative=!0}var m3=[0,6,10,14,36],h3=[5.1,4.28];function g3(e,t,n){return e>=0||n>=20?e:o3(t*Math.tanh(e/t),e,E4(r3(4.9,7,t),r3(13,20,n)))}var _3=h3.map(e=>m3.map(t=>-g3(-e,E4(5e-4,t*.5),0)));function v3(e,t,n,r){let i=e===0&&(t===`loop`||t===`lancet`),a=[2.6,19.4,34.7][e],o=[59,62,67][e],s=[1,.947,.795][e],c=i?[[-6,10.7,7,0],[-4.3,10.9,6.8,4.74],[-.8,11.15,6.75,6.94],[5,11.34,7.33,7.48],[12.5,11.57,9.38,7.17],[17,11.58,11.15,7.66],[23.5,10.76,14.65,7.71],[31.5,8.8,21.42,7.77],[36,7.22,28.4,8.38],[37.1,6.13,35,8.34],[35.43,4.25,47.48,8.2],[33.25,a,o,8.42]]:[[7+e*2,a-1,o-7*s,0],[6.2+e*2,a-.4,o-9.5*s,5*s],[5.55+e*2,a+.1,o-14.5*s,6.96*s],[5.7+e*1.7,a+.92,o-21*s,7.3*s],[8.72+e*1.5,a+1.5,o-26*s,7.38*s],[14+e,a+1.98,o-29.8*s,7.25*s],[22,a+2.2,o-32.35*s,7.04*s],[30,a+2.14,o-33.54*s,7.55*s],[37.2-e*2.3,a+2,o-31.6*s,7.96*s],[40-e*2.5,a+1.6,o-25*s,7.8*s],[38-e*2.67,a+.91,o-13*s,7.78*s],[33.25-e*2.72,a,o,8.22*s]];if(i){let e=t===`loop`?-.59:.65;for(let t of c)t[1]+=e*(1-r3(5,26,t[0]))}else if(e===0&&t===`tweezers`)for(let e of c)e[0]+=6.8*(1-r3(9,29,e[0]));let l=0,u;return l3(n,r,e=>{let t=e*(c.length-1),n=c3(c,t),r=a3(...n);u&&(l+=u.distanceTo(r)),u=r;let i=a3(...c3(c,e3(c.length-1,t+.02))).sub(a3(...c3(c,E4(0,t-.02)))).normalize(),a=a3(0,1,0).cross(i).normalize(),o=i.clone().cross(a),d=l/s;return(e,t,i,c,l)=>{let u=t*n[3]/s,f=-.27*(i3((d-19+.55*C4(3*i))/.85)+i3((d-41+.5*C4(2*i))/.8)),p=n[3]+f,m=r.clone().addScaledVector(a,e*p+f3(u,d)*r3(.2,.65,e)*s).addScaledVector(o,t*p*1.04);c.push(m.x,m.y,m.z),l.push(u,d,e,s)}},!1,!0)}function y3(e,t,n){let r=n?[[138,0,0],[137.6,19.2,28.9],[138.17,20.29,29.97],[139.14,20.75,30.4],[140.04,20.35,30.08],[140.68,19.1,28.81],[140.82,0,0]]:[[138,0,0],[139.45,18.52,28.4],[142,20.8,29.93],[150,22.3,30.2],[156,23.22,31.3],[157,26.3,33.22],[159,31.7,36.7],[165,34.5,39.42],[171,32.45,37.1],[180,35.7,39.7],[201,39.42,42.7],[230,40.4,43.7],[265,44.6,44.7],[275,0,0]];return l3(e,t,e=>{let[t,n,i]=c3(r,e*(r.length-1));return(e,r,a,o)=>{let s=r3(154,169,t),c=(.42+2.53*s)*(S4(9*a+.065*t+S4(4*a))+.6*C4(15*a-.038*t)+.41*S4(6*a-.23*t));o.push(42+.435*(t-138)+e*(n+c),10+r*(i+c),t+(.52+2*s)*C4(4*a+.8))}})}var b3=Math.PI*2,x3=cn.smoothstep,S3={low:16,medium:24,high:40,ultra:64};function C3(e,t,n,r){let i=new ds(n,r);return i.name=t,i.castShadow=i.receiveShadow=!0,e.add(i),i}function w3(e,t,n,{targets:r=[],closed:i=!1,mirror:a=!1}={}){let o=e+1,s=o*t,c=new lo,l=[],u=[],d=[],f=[],p=r=>{let i=new Float32Array(3*s);for(let a=0;a<t;++a)for(let t=0;t<=e;++t){let[s,c,l,f,p,m]=n(t/e,a,r),h=(a*o+t)*3;i[h]=s,i[h+1]=c,i[h+2]=l,r||(u.push(f,p),m&&d.push(m.r,m.g,m.b))}return new xa(i,3)},m=p(null);for(let n=0;n<t;++n){let t=n*o,r=t+e/2;f[n]=m.getX(t)===m.getX(r)&&m.getY(t)===m.getY(r)&&m.getZ(t)===m.getZ(r)}for(let n=0;n<t-1;++n)for(let t=0;t<e;++t){let e=n*o+t,r=e+o;f[n]||l.push(e,e+1,r),f[n+1]||l.push(r,e+1,r+1)}function h(n){let r=new lo().setIndex(c.index).setAttribute(`position`,n);r.computeVertexNormals();let a=r.attributes.normal,l=new J,u=new J;function d(e,t,n){l.setScalar(0);for(let r=e;r<=t;r+=n)l.add(u.fromBufferAttribute(a,r));l.normalize();for(let r=e;r<=t;r+=n)a.setXYZ(r,l.x,l.y,l.z)}for(let n=0;n<t;++n)d(n*o,n*o+e,f[n]?1:e);if(i)for(let t=0;t<=e;++t)d(t,t+s-o,s-o);return a}return a&&l.reverse(),c.setIndex(l),c.setAttribute(`uv`,new wa(u,2)),d.length&&c.setAttribute(`color`,new wa(d,3)),c.setAttribute(`position`,m),c.setAttribute(`normal`,h(m)),r.length&&(c.morphAttributes.position=r.map(p),c.morphAttributes.normal=c.morphAttributes.position.map(h)),c}function T3(e,t){let n=0,r=t.map(([e,r,i],a)=>(a&&(n+=Math.hypot(e-t[a-1][0],r-t[a-1][1])),{z:e,r,v:n,color:i&&new X(i)}));return w3(e,r.length,(e,t)=>{let{z:n,r:i,v:a,color:o}=r[t],s=e*b3;return[i*Math.cos(s),i*Math.sin(s),n,e*b3*3.3,a,o]})}function E3(e,t,n,r){let i=e===`polymer`,a=e===`needle`,o=new hl({name:`tools / `+e,color:i?0xffffff:a?0xdde1e3:0xc5cbcf,vertexColors:i,metalness:+!i,roughness:i?.32:a?.16:e===`wire`?.255:.27,anisotropy:i||t===`low`?0:a?.19:e===`wire`?.28:.37,ior:1.47}),s=t===`low`?``:e===`shaft`?`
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
         reflectedLight.indirectDiffuse *= 1.0 + 0.24 * edgeLight * edgeLight;`))},o}function e6(e,t,n){let r=S3[t],i=E3(`wire`,t,n),a=new ai;a.name=`loop / rigid handle`,a.position.set(0,7,2.6),a.rotation.x=-56*Math.PI/180,e.add(a),C3(a,`loop / knurled stainless`,T3({low:12,medium:20,high:32,ultra:48}[t],[[-.16,0],[-.16,.47],[-.12,.59],[.04,.67],[2.4,.89],[5.2,1.05],[9.8,1.33],[10.2,1.41],[11.5,1.94],[12.9,2.81],[13.5,3.11],[14,3.21],[14.1,3.09],[14.3,3.09],[14.4,3.24],[15.8,3.24],[15.9,3.1],[16.1,3.1],[16.25,3.24],[16.9,3.3],[55,3.3],[55.3,3.22],[55.5,3.05],[55.7,3.05],[55.9,3.22],[56.8,3.22],[57,3.05],[57.2,3.05],[57.4,3.22],[59,3.22],[65,3.02],[87,2.65],[110,2.78],[118,3.06],[120,3.06],[120.2,2.91],[120.4,2.91],[120.6,3.06],[124,3.06],[125,2.94],[126,2.37],[126.6,1.55],[126.9,.78],[127,0]]),E3(`shaft`,t,n));let o=[{wide:1,flex:0},{wide:0,flex:1}],s=Math.max(8,r/2),c=r*2,l=C3(e,`loop / 0.8 mm wire`,w3(s,c+1,(e,t,n)=>{let r=e*b3,i=t/c*b3,a=Math.cos(i),o=Math.sin(i),s=n?.wide?3:.75,l=.4*(1+Math.cos(r)),u=.4*(1-Math.sin(r))+(n?.flex?.34*Math.max(0,o)**2:0);return[(s+l)*a,(s*1.085+l)*o,u,r*.4,i*2.4]},{closed:!0,targets:o}),i),u=r/2,d=C3(e,`loop / flexible neck`,w3(s,u+1,(e,t,n)=>{let r=t/u,i=e*b3,a=.4+(n?.wide?3:.75)*1.085,o=n?.flex?.74:.4,s=7.2-a,c=2.735-o,l=Math.tan(34*Math.PI/180)*s,d=(3*c-l)*r*r+(l-2*c)*r**3,f=Math.atan2(2*(3*c-l)*r+3*(l-2*c)*r*r,s),p=.4+.05*r**3;return[p*Math.cos(i),a+s*r+p*Math.sin(i)*Math.sin(f),o+d-p*Math.sin(i)*Math.cos(f),.4*i,r*5]},{targets:[...o,{wide:1,flex:1}]}),i);return e=>{let t=(e.ringDiameter-1.5)/4.5,n=Math.sqrt(e.force/12);l.morphTargetInfluences[0]=t,l.morphTargetInfluences[1]=n,d.morphTargetInfluences[0]=t*(1-n),d.morphTargetInfluences[1]=(1-t)*n,d.morphTargetInfluences[2]=t*n}}function t6(e,t,n){let r=S3[t],i=0xe4ecef,a=4689578,o=9553626,s=[[0,0,2637641],[0,.39,2637641],[0,.44,i],[0,.98,i],[.045,1.12,i],[.23,1.24,i],[2.5,1.64,i],[4.8,2.31,i],[6.8,3.36,i],[7.3,3.53,i],[7.55,3.54,i],[7.65,3.4,a],[7.78,3.4,a],[7.87,3.63,o],[8.1,3.81,o],[8.65,3.93,o],[11.5,4.3,o],[13.8,4.53,o],[14.5,4.6,o]];for(let e=0;e<16;++e){let t=15+e*1.8;s.push([t,4.6,o],[t+.17,4.52,o],[t+.32,4.41,o],[t+.65,4.41,o],[t+.81,4.53,o],[t+.98,4.6,o])}s.push([44,4.6,o],[44.4,4.54,o],[44.6,4.34,a],[45,4.34,a],[45.12,4.48,i],[45.35,4.54,i],[55,4.38,i],[71,4.14,i],[83,4.02,i],[83.25,3.98,i],[83.45,3.79,a],[83.72,3.79,a],[83.83,3.98,o],[84.12,4.02,o],[86.5,4.02,o],[87.1,3.91,o],[87.65,3.61,o],[88.04,3.12,o],[88.25,2.1,o],[88.32,0,o]);let c={value:0},l=C3(e,`lancet / fluted moulding`,T3(r,s),E3(`polymer`,t,n,c)),u=w3(r,6,(e,t)=>{let n=e*b3,r=[0,.176,.18,.18,.18,0][t],i=e===.75?0:r*Math.cos(n),a=.18+r*Math.sin(n);return[i,a,t>=4?2.15:2.85*a+.7*Math.abs(i)+(t===3?.008:0),n*.18,[0,.176,.18,.188,2.15,2.33][t]]}),d=new J,f=new J;for(let e=0;e<=r;++e){let t=e*b3/r;f.set(Math.cos(t),Math.sin(t),0);let n=Math.abs(f.x)<1e-6?0:Math.sign(f.x);d.set(n*.7,2.85,-1).normalize();let i=u.attributes.normal;i.setXYZ(r+1+e,d.x,d.y,d.z),d.add(f).normalize(),i.setXYZ((r+1)*2+e,d.x,d.y,d.z),i.setXYZ((r+1)*3+e,f.x,f.y,f.z)}let p=C3(e,`lancet / 0.36 mm double bevel`,u,E3(`needle`,t,n));return e=>{c.value=l.position.z=e.depth,p.visible=e.depth>0}}function n6(e,t,n){let r=[[0,.68,0,.13,.026],[.028,.7,0,.15,.032],[.08,.715,0,.17,.04],[.55,.76,0,.28,.05],[1.65,.83,0,.46,.065],[3.6,.96,0,.63,.085],[4.45,1.03,0,.68,.09],[5.15,1.1,.028,.72,.095],[6.1,1.22,.17,.77,.1],[7.5,1.43,.46,.82,.11],[9.8,1.92,.96,.91,.13],[12.4,2.65,1.34,.96,.14],[15,3.29,1.57,1.02,.15],[18,3.75,1.78,1.04,.16],[21,3.97,1.91,1.06,.17],[25,4.1,2.01,1.08,.17],[29,4.15,2.05,1.08,.17],[33,4.16,2.06,1.08,.17],[37,4.16,2.04,1.09,.17],[42,4.15,2,1.1,.17],[47,4.12,1.92,1.1,.17],[52,4.06,1.77,1.1,.17],[57,4,1.57,1.1,.17],[62,3.91,1.33,1.1,.17],[67,3.83,1.045,1.1,.17],[72,3.76,.74,1.1,.17],[77,3.71,.46,1.1,.17],[81,3.69,.25,1.1,.17],[85,3.68,.09,1.1,.17],[88,3.68,.02,1.1,.17],[90,3.68,0,1.1,.17],[94,3.68,0,1.1,.17],[96.3,3.68,0,1.1,.17],[97.13,3.59,0,1.1,.17],[97.89,3.32,0,1.1,.17],[98.6,2.87,0,1.1,.17],[99.19,2.28,0,1.1,.17],[99.62,1.61,0,1.1,.17],[99.9,.85,0,1.1,.17],[99.98,.38,0,1.06,.15],[100,.19,0,1.02,.11]],i=E3(`jaws`,t,n),a=function(){let e=new gl;return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <morphtarget_vertex>`,`
      #include <morphtarget_vertex>
      #ifdef SHADOWMAP_TYPE_VSM
        transformed.x += normal.x * 0.15 * (1.0 - smoothstep(1.5, 6.0, uv.y));
      #endif`)},e}(),o=r[0][1]-r[0][4],s=Math.tan(29*Math.PI/180),c={low:2,medium:3,high:4,ultra:6}[t],l=4*(c+1),u=[-1,1].map(t=>{let n=w3(l,r.length+2,(e,n,i)=>{let[a,u,d,f,p]=r[cn.clamp(n-1,0,r.length-1)],m=n===0||n===r.length+1,h=Math.round(e*l)%l,g=Math.floor(h/(c+1)),_=(g+h%(c+1)/c)*Math.PI/2,v=g===0||g===3?1:-1,y=g<2?1:-1,b=i===`open`?-7*x3(a,3,81):0,x=i===`press`?.19*x3(a,5,18)*(1-x3(a,18,42)):0,S=f-(i===`press`?.03*(1-x3(a,0,4)):0),C=m?0:v*(S/2-p)+p*Math.cos(_),w=y<0?x3(a,0,.16):1,T=m?0:y*(u-p)+p*Math.sin(_)*w,E=d+b+x+S/2+C,D=T+o*(1-x3(a,0,14)),O=a+(o+T)*s*(1-x3(a,0,9)),k=[0,1,9,10][g]+.22*(h%(c+1))/c,A=e===1?18:k;return[E*t,D,O,A,a]},{targets:[`open`,`press`],mirror:t<0}),u=C3(e,`tweezers / arm `+(t<0?`L`:`R`),n,i);return u.customDepthMaterial=a,u});return e=>{u[0].position.x=-7*e.openness,u[1].position.x=7*e.openness;for(let t of u)t.morphTargetInfluences[0]=e.openness,t.morphTargetInfluences[1]=e.force/12}}var{sin:r6,cos:i6,PI:a6,abs:o6,max:s6,min:c6,sqrt:l6}=Math,{smoothstep:u6,clamp:d6}=cn,f6={low:[12,16,16,2,10],medium:[18,24,24,3,16],high:[24,32,40,3,20],ultra:[36,46,60,4,28]},p6=12.5,m6=12*.63;function h6(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}function g6(e,t=null){let n=new hl({color:0xfffcf3,roughness:.94,map:t,normalMap:t,side:t?2:0,alphaTest:t?.29:0});return n.customProgramCacheKey=()=>t?`gauze-weave`:`gauze-trim`,n.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=`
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
    `))},n}var _6=[[0,0,0,0,0,.54],[3,.15,3.4,0,0,.54],[6.1,.58,6.8,0,0,.54],[9,1.23,9.6,.28,-.17,.52],[11.45,1.97,11.84,.77,-.22,.48],[12.15,3.08,12.5,1.61,-.75,0],[11.23,4.23,11.32,2.34,-.55,-.47],[8.29,4.89,8.1,2.63,-1.15,-.94],[5.92,5.67,5.25,3.06,-3.25,-1.9],[4.45,8.35,3.43,5.92,-3.7,-1.44],[3.8,11.8,3.1,8.8,-3.35,-1.28],[3.75,14.6,3.08,11.5,-3.3,-1.3],[3.11,16.83,2.55,13.11,-2.67,-.72],[1.42,17.73,1.2,13.72,-.86,-.83],[0,17.38,0,13.47,0,-.9]];function v6(e,t){let n=_6.map(([n,r,i,a,o,s])=>{let c=e*(t?.66:1);return new J((t?i:n)+c*o,0,(t?a:r)+c*s)});return new _c(n.slice(1).reverse().map(({x:e,z:t})=>new J(-e,0,t)).concat(n),!1,`catmullrom`,.45)}function y6(e,t,n){let r=[],i=[],a=[],o=[],s=[];return{vertex:function(e,t,n,s,c,l){r.push(e.x,e.y,e.z),i.push(t.x,t.y,t.z);let u=c?-.117:.027;a.push((n+u*s+.13*r6(s*.52+n*.2)+c*1.34)/m6,(s-u*n+.14*i6(n*.32+s*.2)+c*1.87)/m6),o.push(function(e,t,n){let r=e.x,i=.58*r6(1.57*r-.51*t)+.38*i6(t*2.13-r)+.53*r6(.65*r+1.14*t+n),a=u6(o6(t),10.7,p6)*(1.6+1.35*i6(.95*r+1.7*n));return Math.hypot(r,t*.87,e.z*.6)+.28*n+i-a}(e,s,c),l)},quad:function(e,t,n,r){s.push(e,t,n,n,t,r)},finish:function(){let c=new lo;c.setIndex(s),c.setAttribute(`position`,new wa(i,3)),c.computeVertexNormals(),c.morphAttributes.position=[c.attributes.position],c.morphAttributes.normal=[c.attributes.normal],c.deleteAttribute(`normal`),c.setAttribute(`position`,new wa(r,3)),c.computeVertexNormals(),c.setAttribute(`uv`,new wa(a,2)),c.setAttribute(`cottonData`,new wa(o,2));let l=new ds(c,n);return l.name=t,l.castShadow=l.receiveShadow=!0,e.add(l),l},count:()=>r.length/3}}var b6=[`finger`,`loop`,`lancet`,`tweezers`,`gauze`],x6=cn.clamp,S6=cn.degToRad(56),C6={loop(e){return e.rotation.x=-S6,e.position.set(0,7+40*Math.sin(S6),2.6+40*Math.cos(S6)),3.3},lancet(e,t){return e.position.z=26+t.depth,4.6},tweezers(e,t){return e.position.z=36,3.1+3.5*t.openness}};function w6(e){e.removeFromParent();let t=new Set;e.traverse(({geometry:e,material:n,customDepthMaterial:r})=>{e&&(t.add(e),t.add(n),r&&t.add(r),n.map&&t.add(n.map),n.userData.grain&&t.add(n.userData.grain))});for(let e of t)e.dispose()}function T6({quality:e=`high`}={}){let t=b6.map(t=>function(e,t){let n=new ai;n.name=e;let r={force:0,gap:14,depth:1.6,openness:.52,ringDiameter:3,wetness:0,tint:[.43,.019,.011],glove:1,ghost:null},i,a,o,s=!1;function l(t){s||(i&&w6(i),i=new ai,n.add(i),a=e===`finger`?null:e===`gauze`?function(e,t){let[n,r,i,a,o]=f6[t],s={gauzeWet:{value:new q},gauzeTint:{value:new X}},l=y6(e,`gauze.fold`,g6(s,function(e){let t=e*12,n=new Float32Array(t*t),r=new Uint8Array(t*t*4),i=2*a6/12,a=h6(145);for(let o=0,s=0;o<t;o++)for(let c=0;c<t;c++,s++){let t=(c+.5)/e,l=(o+.5)/e,u=t+.113*r6(i*(l*2+t))+.052*r6(i*(l*5-t*3)),d=l+.097*i6(i*(t-l*2))+.067*i6(i*(t*7+l*3)),f=Math.round(u),p=Math.round(d),m=a()-.5,h=r6(2*a6*(u*6+d))+.48*i6(2*a6*(u*4-d)),g=i6(2*a6*(d*7-u))+.43*r6(2*a6*(d*4+u)),_=o6(u-f)/(.208+.022*r6(i*(f*5+l*7))+.013*h),v=o6(d-p)/(.202+.024*i6(i*(p*3-t*8))+.012*g),y=.31*i6(f*a6)*i6(d*a6),b=s6(l6(s6(0,1-_*_))+y+.09*h,l6(s6(0,1-v*v))-y+.09*g);n[s]=b+.15*m;let x=c6(_,v)-.41*m;r[4*s+2]=d6(176+48*b+21*m,0,255),r[4*s+3]=255*(1-u6(x,.74,1.62))}if(e>=16)for(let i=0;i<168;i++){let o=Math.floor(12*a()),s=12*a(),c=(.33+.39*a())*(a()<.5?-1:1),l=.94*(a()-.5),u=.23*(a()-.5);for(let a=0;a<e;a++){let d=a/e,f=Math.floor((12+o+c*d)*e)%t,p=Math.floor((12+s+l*d+u*r6(d*a6))*e)%t,m=i%2?f+p*t:p+f*t;r[4*m+3]>145||(r[4*m+3]=s6(r[4*m+3],172-100*d),r[4*m+2]=215,n[m]=.44)}}for(let e=0;e<n.length;e++){let i=e%t,a=n[i?e-1:e+t-1]-n[i===t-1?e-t+1:e+1],o=n[(e+n.length-t)%n.length]-n[(e+t)%n.length];r[4*e]=d6(128+a*85,0,255),r[4*e+1]=d6(128+o*85,0,255)}let o=new ps(r,t,t);return o.name=`gauze.cotton`,o.wrapS=o.wrapT=dc,o.generateMipmaps=!0,o.magFilter=c,o.minFilter=u,o.needsUpdate=!0,o}(o))),d=y6(e,`gauze.fringe`,g6(s)),f=[0,1].map(e=>[v6(e,0),v6(e,1)]),p=(e,t,n,r)=>function(e,t,n,r,i){let a=e.getPoint(.5+.5*n),o=o6(n),s=(r/p6)**2,c=u6(o,.43,.87),l=Math.sign(n)*u6(o,0,.36)*(1-u6(o,.81,1)),u=r6(.68*r+o*7)+.44*r6(r*1.38-o*3.7),d=r6(3.42*a.x+.51*r+.75*r6(.83*r)),f=s*(.4+.63*i)*r6(.94*a.x+.47*r+.37*t);a.x+=(.25+.36*s)*c*u+.17*l*u+l*s*(.23+c*(.95-.87*t))+(.1+.07*i)*d*c,a.y=r*(1-.065*c)+.32*r6(a.x*.58)*(1-s)+s*(.19*r6(1.47*a.x+t*3.47)+.37*c*u-.19*Math.sign(r));let p=u6(o,.13,.35);return a.z+=(1.42-i)*s*s+(.37+.21*u)*s*(1-.86*i)+p*((.17+.37*c)*u+(.44+.56*c)*f)+c*(.33*i6(.85*r-a.x*1.47)+.23*d+.38*l)-c*s*(6.1-1.15*i+.85*r6(.37*r))+c*l*(.37+.57*i)*r6(1.43*a.z+.69*r),a.z=s6(0,a.z),a}(f[e][r],e,t,n,r),m=f.map(([e])=>{let t=e.getLengths(2*n);return t.map(e=>e-t[n])});for(let e=0;e<2;e++){let t=l.count();for(let t=0;t<=2*n;t++){let i=t/n-1;for(let n=0;n<=r;n++){let a=p6*(2*n/r-1);l.vertex(p(e,i,a,0),p(e,i,a,1),m[e][t],a,e,1-.13*e)}}for(let e=0;e<n;e++)for(let i of[e,2*n-1-e])for(let e=0;e<r;e++){let n=t+i*(r+1)+e,a=n+r+1;l.quad(n,n+1,a,a+1)}}let h=h6(73);function g(e,t,r){let i=n*(t+1),o=c6(2*n-1,Math.floor(i)),s=t=>p(e,o/n-1,r,t).lerp(p(e,(o+1)/n-1,r,t),i-o),c=s(0),l=s(1),u=.022+.038*h(),f=.35+1.07*h()**2,g=new J(h()-.5,Math.sign(r),h()-.5).normalize(),_=new J(1,0,0).cross(g).normalize(),v=new J().crossVectors(g,_),y=a6*2*h(),b=cn.lerp(m[e][o],m[e][o+1],i-o);for(let t=0;t<=a;t++){let n=t/a,i=u*(1-n*n*.81),o=g.clone().multiplyScalar((n-.12)*f).addScaledVector(_,n*.19*i6(y+4*n)).addScaledVector(v,n*.23*r6(y+5*n)),s=d.count();for(let n=0;n<3;n++){let u=2*a6*n/3,f=o.clone().addScaledVector(_,i*i6(u)).addScaledVector(v,i*r6(u)),p=c.clone().add(f),m=l.clone().add(f);if(p.z=s6(p.z,.02),m.z=s6(m.z,.02),d.vertex(p,m,b,r,e,.93-e*.055),t<a){let e=s+n,t=s+(n+1)%3;d.quad(e,t,e+3,t+3)}}}}for(let e=0;e<2;e++)for(let t of[-1,1])for(let n=0;n<i;n++)g(e,2*(n+h())/i-1,t*p6);let _=l.finish(),v=d.finish();return({force:e,wetness:t,tint:n})=>{_.morphTargetInfluences[0]=v.morphTargetInfluences[0]=Math.cbrt(e/12),s.gauzeWet.value.set(14.5*l6(t),c6(1,32*t)),s.gauzeTint.value.fromArray(n)}}(i,t):function(e,t,n){let r={value:new En},i={loop:e6,lancet:t6,tweezers:n6}[e](t,n,r);return e=>{r.value.set(e.tint[0],e.tint[1],e.tint[2],e.wetness),i(e)}}(e,i,t),o=function(e,t,n,r){let i=new ai;i.name=`hand`,e.add(i);let a=s3[n],o=t===`finger`,s=t===`gauze`,l=function(e,t){let n=new X(4746940),r=new X(0xdda383),i={uGrain:{value:function(){let e=new Uint8Array(32768),t=3927;function n(){return(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)>>>24}let r=Uint8Array.from({length:256},n),i=(e,t)=>r[(e&15)+16*(t&15)],a=cn.lerp;for(let t=0,r=0;t<128;++t)for(let o=0;o<128;++o){let s=o>>3,c=t>>3,l=(o&7)/8;e[r++]=n(),e[r++]=a(a(i(s,c),i(s+1,c),l),a(i(s,c+1),i(s+1,c+1),l),(t&7)/8)}let o=new ps(e,128,128,j);return o.wrapS=o.wrapT=dc,o.magFilter=c,o.minFilter=u,o.generateMipmaps=o.needsUpdate=!0,o}()},uGlove:{value:1},uPress:{value:0},uGhost:{value:-1},uWet:{value:0},uGap:{value:0},uTint:{value:new X},uFootprint:{value:new En}},a={color:n,roughness:.41,ior:1.47},o=new hl(a),s=new hl({color:0xd4e4e7,roughness:.84,sheen:.27,sheenColor:new X(0xc3d5e1)}),l=new hl({color:4349868,roughness:.27});function d(t){let n=new hl(a),r=e!==`low`;return n.userData.grain=i.uGrain.value,t&&(n.defines.CONTACT_PAD=1),n.customProgramCacheKey=()=>`pore-digit-`+Number(t)+`-`+Number(r),n.onBeforeCompile=e=>{Object.assign(e.uniforms,i);let n=`varying vec4 vDigit;`+(t?` varying vec3 vPoint, vFoot;`:``);e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
          #include <opaque_fragment>`)},n}let f=d(!1),p=t?d(!0):f,m=t?[f,p,o,l,s]:[f,o,l,s];return{finger:f,pad:p,palm:o,rim:l,coat:s,setGhost:function(e){i.uGhost.value=e;for(let n of m){let r=e>0;n.transparent!==r&&(n.transparent=r,n.needsUpdate=!0),n.depthWrite=!r,n.opacity=t&&n===p?1:1-e}},footprint:i.uFootprint.value,update(e,a){t&&(i.uGlove.value=e.glove,i.uWet.value=e.wetness,i.uTint.value.fromArray(e.tint),i.uGap.value=e.gap,i.uPress.value=a,o.color.lerpColors(r,n,e.glove),p.color.copy(o.color),f.color.copy(o.color),l.color.lerpColors(s.color,n,e.glove),l.roughness=.8-.53*e.glove)}}}(n,o),d=new ai;d.name=`proximal`,i.add(d);let f=(e,t,n)=>{let r=new ds(t,n);return r.castShadow=r.receiveShadow=!0,r.name=`hand.`+e,(o&&n===l.pad?i:d).add(r),r},p=(o?[24,36,56,72]:[16,24,32,48])[a],m=[-1,1].map(e=>{let n=function(e,t,n,r){let i=t!==`finger`,a=e?d3:u3,o=e?-1:1,s=e?1.19:1,c=e?6.22:4.96,l=[0];i||l.push(0);for(let e=1;e<a.length;++e){let t=e<=10?r:Math.ceil(r*.5);for(let n=1;n<=t;++n)l.push(e-1+n/t)}let u=l.length-1,d=l3(n,u,n=>{let r=Math.round(n*u);if(!i&&r===1)return(e,t,n,r,i)=>{r.push(o*e*1e-4,t*1e-4,0),i.push(t*1e-4,0,e,s)};let[d,f,p,m,h]=c3(a,l[r]),g=d/s,_=r3(24,59,d),v=i?0:(e?.79:.68)*(1-r3(14,32,g)),y=C4(v),b=S4(v);return(n,r,a,l,u)=>{let v=n*y+r*b,x=(r*y-n*b)*m/s,S=r3(.18,.62,v),C=g+.27*C4(2.7*a)+.115*x,w=i3((C-20.35)/.52)+.44*i3((C-21.75)/.46)+(e?.4:1)*i3((C-41)/.81),T=.17*S4(2.83*C+.53*C4(a*4))*(i3((g-20)/3.4)+i3((g-41)/4.2))*(.64+.33*r)-(.29-.14*n)*w,E=-.106*i3((g-9)/12),D=S*(f3(x,g)*s+E*x),O=o3(f,p,.5+.5*n)+(.86*n+.28)*r*r*r3(.7,6,g)*(1-_)+n*T,k=o3(i?c:0,e?8:12,_),A=h;if(e&&t===`loop`){let e=r3(52,75,d)*(1-r3(83,110,d));k-=4.55*e,A-=2.2*e}e&&t===`tweezers`&&(A-=.87*i3((d-63)/10)),l.push(o*(k+O+y*D),A+(m+T)*r+b*D,d),u.push(x,g,v,s)}},e,!e);if(!i){let e=l.findIndex(e=>a[Math.floor(e)][0]>=24);d.userData.tipCount=(e*2-1)*n*3}return d}(e<0,t,p,(o?[1,2,4,6]:[1,2,2,4])[a]);return function(e,t,n,r){if(n){p3(e,(e,n,r,i,a)=>e.setX(n,r+t*(1-r3(12,57,a))));return}let i=h3[t<0?0:1];for(let n of[!1,!0])for(let a of m3)p3(e,(o,s,c,l,u)=>{let d=E4(5e-4,a*.5)*(1-r3(13,57,u)),f=c*t;if(n&&s&&u<32){let n=t*2*w4*((s-1)%r)/r,a=i*E4(0,1-Math.hypot(c,l)/(2.86*i))**2*(1-r3(1,8,u)),o=1-.75*r3(.05,.9,e.attributes.digit.getZ(s)),d=.105*i3((u-7)/3)*S4(3.95*u+.48*l+.2*f),p=.15*r3(.65,4.4,u)*i3((u-4.65)/4.6)*o;f=f*(1+p)+C4(n)*a,l=l*(1+p+.12*d*o)+1.12*S4(n)*a,u-=e3(.78*u,i*.34)*(1-r3(5,30,u))}o.setXYZ(s,t*(d+g3(f,d,u)),l,u)})}(n,e,!o,p),f(e<0?`thumb`:`index`,n,l.pad)}),h=[12,16,20,28][a],g=[[m[1].geometry,p]];for(let e=0;e<3;e++){let n=v3(e,t,h,[16,22,32,48][a]);f([`middle`,`ring`,`little`][e],n,l.finger),g.push([n,h])}f(`palm`,function(e,t){let n=[[70,26.47,10.11,14.94,35.3],[82,24.67,11.6,15.9,37.16],[95,26.15,11.71,16.64,35.54],[108,29.95,11.46,17.84,31.92],[121,34.89,10.27,18.37,28.6],[130,38.54,10.01,17.96,27.47],[136,40.99,10,18.7,27.9],[143,43.9,10,19.4,28.7],[150,46,10,17,25]],r=[-w4/2,-.48,.02,.51,w4/2],i=[],a=[],o=new Map,s=[];e.forEach(([e,c],l)=>{let{position:u,normal:d}=e.attributes,f;for(let e=-5;e<=t;e++){let p=[],m=e3(1,1+e/5),[h,g,_,v,y]=c3(n,E4(0,e/t)*(n.length-1));for(let t=0;t<c;t++){let n=t*2*w4/c,a=S4(n)>0?l+1:l,f=a===0||a===4,b=t3(C4(n))<1e-5;if(e>0&&!f&&b){p.push(-1);continue}let x=Math.asin(S4(n)),S=w4/2-(f?0:2*w4/c),C=e3(1,t3(x)/S),w=o3((r[l]+r[l+1])/2,r[a],C),T=S4(w),E=b?0:Math.sign(C4(n))*C4(w),D=!f&&C>.999,O=[a,e,Math.sign(E)].join(`/`);if(e>=0&&D&&o.has(O)){p.push(o.get(O));continue}let k=i.length/3;p.push(k),e>=0&&D&&o.set(O,k);let A=h+(1-r3(70,103,h))*(2+5*T+5*T*T),j=i3((h-72)/22)*r3(-.2,.8,E),M=1.49*C4(13.3*T+2.93+.017*(h-72))*j,N=-5.2*T*T*i3((h-77)/32)-3.9*i3((T+.66)/.38)*i3((h-82)/21),P=S4(2.18*h+2.1*S4(3*w)+1.7*T)*i3((h-132)/7),F=u.count-c+t,I=m*m*(3-2*m);i.push(o3(u.getX(F),g+E*(v+.51*P)+N+M,I),o3(u.getY(F),_+T*(y+.43*P),I),o3(u.getZ(F),A,m)),e===-5&&s.push([k,d,F])}if(f)for(let t=0;t<c;t++){let n=(t+1)%c;e>0&&(l<3&&t3(t+.5-c/4)<1||l>0&&t3(t+.5-3*c/4)<1)||a.push(f[t],f[n],p[t],f[n],p[n],p[t])}f=p}});let c=new lo().setIndex(a);c.setAttribute(`position`,new wa(i,3)),c.computeVertexNormals();for(let[e,t,n]of s)c.attributes.normal.copyAt(e,t,n);return c}(g,h),l.palm),f(`bead`,y3(h*2,[6,8,10,12][a],!0),l.rim),f(`coat`,y3(h*2,[13,19,27,40][a],!1),l.coat);let _=null;return e=>{if(_!==e.ghost){if(d.visible=e.ghost!==1,o)for(let{geometry:t}of m)t.setDrawRange(0,e.ghost===1?t.userData.tipCount:1/0);l.setGhost(e.ghost),_=e.ghost}let t=Math.cbrt(e.force/12);if(o){let n=m,r=e.gap,i=l.footprint,a=1;for(;a<m3.length-1&&r>m3[a];)a++;let o=(r-m3[a-1])/(m3[a]-m3[a-1]);for(let e=0;e<2;++e){let r=n[e].morphTargetInfluences;r.fill(0),r[a-1]=(1-o)*(1-t),r[a]=o*(1-t),r[m3.length+a-1]=(1-o)*t,r[m3.length+a]=o*t;let s=o3(_3[e][a-1],_3[e][a],o);i.setComponent(e,h3[e]*t),i.setComponent(e+2,h3[e]/s)}}else{let n;s?(i.position.z=12-3*t-6,n=3.8-.7*t):n=r(i,e);for(let e of m)e.morphTargetInfluences[0]=n}l.update(e,t)}}(i,e,t,C6[e]),a?.(r),o(r))}return l(t),{tool:{id:e,object3d:n,setState:function(t){if(!s){if(r.force=x6(t.force??r.force,0,12),r.gap=Math.max(0,t.gap??r.gap),r.depth=x6(t.depth??r.depth,0,2),r.openness=x6(t.openness??r.openness,0,1),r.ringDiameter=x6(t.ringDiameter??r.ringDiameter,1.5,6),r.wetness=x6(t.wetness??r.wetness,0,1),t.ghost!=null&&(r.ghost=x6(+t.ghost,0,1)),e===`finger`&&(r.glove=x6(t.glove??r.glove,0,1)),t.tint)for(let e=0;e<3;e++)r.tint[e]=t.tint[e];a?.(r),o(r)}},dispose:function(){s||(s=!0,w6(i),i=a=o=null)}},build:l}}(t,e));return{tools:Object.fromEntries(t.map(({tool:e})=>[e.id,e])),setQuality(n){if(n!==e){for(let e of t)e.build(n);e=n}},dispose(){for(let e of t)e.tool.dispose()}}}function E6(e,{chunk:t=32,strides:n=[1,2,4,8],minEdgePx:r=2.4,margin:i=12,lesionMargin:a=8,coneSlack:o=.25}={}){let s=e.geometry,c=e.grid;if(!c)throw Error(`createHeadLod: у головы нет head.grid`);let{w:l,h:u}=c,d=Math.max(...n);if(l%t||u%t||t%d)throw Error(`createHeadLod: сетка ${l}×${u} не делится на куски ${t}`);let f=l+1,p=s.attributes.position.array,m=s.attributes.normal.array,h=s.index.array,g=6*l*u,_=h.length-g,v=l/t,y=u/t,b=v*y,x=0,S=0;for(let e=0;e<u;e+=7)for(let t=0;t<l;t+=7){let n=e*f+t,r=n+1,i=n+f;x+=Math.hypot(p[3*r]-p[3*n],p[3*r+1]-p[3*n+1],p[3*r+2]-p[3*n+2]),x+=Math.hypot(p[3*i]-p[3*n],p[3*i+1]-p[3*n+1],p[3*i+2]-p[3*n+2]),S+=2}let C=x/S,w=new Map;for(let e of n){let n=t/e,r=n*n*6,i=new Uint32Array(r*b);for(let n=0;n<y;n++)for(let a=0;a<v;a++){let o=(n*v+a)*r;if(e===1)for(let e=0;e<t;e++){let r=6*((n*t+e)*l+a*t);i.set(h.subarray(r,r+6*t),o),o+=6*t}else for(let r=0;r<t;r+=e)for(let s=0;s<t;s+=e){let c=(n*t+r)*f+a*t+s,l=c+e,u=c+e*f,d=u+e;(p[3*c]-p[3*d])**2+(p[3*c+1]-p[3*d+1])**2+(p[3*c+2]-p[3*d+2])**2<=(p[3*l]-p[3*u])**2+(p[3*l+1]-p[3*u+1])**2+(p[3*l+2]-p[3*u+2])**2?(i[o++]=c,i[o++]=l,i[o++]=d,i[o++]=c):(i[o++]=c,i[o++]=l,i[o++]=u,i[o++]=l),i[o++]=d,i[o++]=u}}w.set(e,{data:i,len:r})}let T=new Float32Array(b*3),E=new Float32Array(b),D=new Float32Array(b*4);for(let e=0;e<y;e++)for(let n=0;n<v;n++){let r=1/0,i=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0;for(let a=0;a<=t;a+=2)for(let o=0;o<=t;o+=2){let d=((e*t+a)*f+n*t+o)*3;p[d]<r&&(r=p[d]),p[d]>c&&(c=p[d]),p[d+1]<i&&(i=p[d+1]),p[d+1]>l&&(l=p[d+1]),p[d+2]<s&&(s=p[d+2]),p[d+2]>u&&(u=p[d+2])}let d=e*v+n;T[3*d]=(r+c)/2,T[3*d+1]=(i+l)/2,T[3*d+2]=(s+u)/2,E[d]=Math.hypot(c-r,l-i,u-s)/2+a;let h=0,g=0,_=0;for(let r=0;r<=t;r+=4)for(let i=0;i<=t;i+=4){let a=((e*t+r)*f+n*t+i)*3;h+=m[a],g+=m[a+1],_+=m[a+2]}let y=Math.hypot(h,g,_)||1;h/=y,g/=y,_/=y;let b=1;for(let r=0;r<=t;r+=2)for(let i=0;i<=t;i+=2){let a=((e*t+r)*f+n*t+i)*3;b=Math.min(b,h*m[a]+g*m[a+1]+_*m[a+2])}D[4*d]=h,D[4*d+1]=g,D[4*d+2]=_,D[4*d+3]=Math.acos(Math.max(-1,Math.min(1,b)))+o}let O=new Uint32Array(h.length);O.set(h.subarray(g),0);let k=new xa(O,1);k.usage=pt;let A=new lo;for(let e of Object.keys(s.attributes))A.setAttribute(e,s.attributes[e]);A.setIndex(k),A.boundingBox=s.boundingBox,A.boundingSphere=s.boundingSphere,A.setDrawRange(0,h.length),O.set(h.subarray(0,g),_);let j=new vs,M=new ir,N=new ir,P=new J,F=new to,I=new Uint8Array(b),L=new Uint8Array(b),R=1,ee=0,z=!0,B=!0,V={stride:1,chunks:b,triangles:h.length/3,edgePx:0,updates:0};return{geometry:A,edgeMm:C,stats:V,get enabled(){return z},setEnabled(e){(z=!!e)||(O.set(h.subarray(0,g),_),k.clearUpdateRanges(),k.addUpdateRange(0,h.length),k.needsUpdate=!0,A.setDrawRange(0,h.length),V.triangles=h.length/3,V.stride=1,V.chunks=b),B=!0},update(e,t,a){if(!z)return V;M.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(t.matrixWorld),j.setFromProjectionMatrix(M),N.copy(t.matrixWorld).invert(),P.setFromMatrixPosition(e.matrixWorld).applyMatrix4(N);let o=1/0,s=0;for(let t=0;t<b;t++){F.center.set(T[3*t],T[3*t+1],T[3*t+2]),F.radius=E[t];let n=P.x-T[3*t],r=P.y-T[3*t+1],a=P.z-T[3*t+2],c=Math.hypot(n,r,a)||1,l=(D[4*t]*n+D[4*t+1]*r+D[4*t+2]*a)/c,u=D[4*t+3]+Math.asin(Math.min(1,E[t]/c));if(u<Math.PI/2&&l<-Math.sin(u)){I[t]=0;continue}if(!j.intersectsSphere(F)){if(F.radius+=i,!j.intersectsSphere(F)){I[t]=0;continue}I[t]=1,s++;continue}I[t]=1,s++;let d=Math.max(e.near,F.center.distanceTo(P)-E[t]);d<o&&(o=d)}o===1/0&&(o=e.far);let c=2*o*Math.tan(cn.degToRad(e.fov)/2)/Math.max(1,a),l=C/c;R=function(e,t){let i=n[n.length-1];for(let t of n)if(e*t>=r){i=t;break}if(i===t)return i;let a=e*t;return i>t&&a>r*.8||i<t&&e*i<r*1.2&&a<r*2.4?t:i}(l,R),V.edgePx=l;let u=B||R!==ee;if(!u){for(let e=0;e<b;e++)if(I[e]!==L[e]){u=!0;break}}return u&&function(e){let{data:t,len:n}=w.get(R),r=_;for(let e=0;e<b;e++)I[e]&&(O.set(t.subarray(e*n,(e+1)*n),r),r+=n);k.clearUpdateRanges(),k.addUpdateRange(_,Math.max(0,r-_)),k.needsUpdate=!0,A.setDrawRange(0,r),L.set(I),ee=R,B=!1,V.triangles=r/3,V.stride=R,V.chunks=e,V.updates++}(s),V}}}function eb(e,t,{leafSize:n=6,filter:r=null}={}){let i=t.length/3,a=0,o=new Uint32Array(i);for(let e=0;e<i;e++)(!r||r(t[e*3],t[e*3+1],t[e*3+2]))&&(o[a++]=e);let s=o.subarray(0,a),c=new Float32Array(i*3),l=new Float32Array(i*3),u=new Float32Array(i*3);for(let n=0;n<a;n++){let r=s[n],i=t[r*3]*3,a=t[r*3+1]*3,o=t[r*3+2]*3;for(let t=0;t<3;t++){let n=e[i+t],s=e[a+t],d=e[o+t],f=Math.min(n,s,d),p=Math.max(n,s,d);l[r*3+t]=f,u[r*3+t]=p,c[r*3+t]=(n+s+d)/3}}let d=2*Math.ceil(a/Math.max(1,Math.floor(n/2)))+8,f=new Float32Array(d*6),p=new Int32Array(d).fill(-1),m=new Int32Array(d),h=new Int32Array(d),g=1,_=[[0,0,a]];for(;_.length;){let[e,t,r]=_.pop(),i=1/0,a=1/0,o=1/0,d=-1/0,v=-1/0,y=-1/0,b=1/0,x=1/0,S=1/0,C=-1/0,w=-1/0,T=-1/0;for(let e=t;e<r;e++){let t=s[e]*3;l[t]<i&&(i=l[t]),u[t]>d&&(d=u[t]),l[t+1]<a&&(a=l[t+1]),u[t+1]>v&&(v=u[t+1]),l[t+2]<o&&(o=l[t+2]),u[t+2]>y&&(y=u[t+2]);let n=c[t],r=c[t+1],f=c[t+2];n<b&&(b=n),n>C&&(C=n),r<x&&(x=r),r>w&&(w=r),f<S&&(S=f),f>T&&(T=f)}let E=e*6;if(f[E]=i,f[E+1]=a,f[E+2]=o,f[E+3]=d,f[E+4]=v,f[E+5]=y,r-t<=n){m[e]=t,h[e]=r-t;continue}let D=C-b,O=w-x,k=T-S,A=D>=O&&D>=k?0:O>=k?1:2,j=t+r>>1;tb(s,c,A,t,r-1,j);let M=g;g+=2,p[e]=M,_.push([M,t,j],[M+1,j,r])}return{pos:e,idx:t,ids:s,bounds:f,child:p,start:m,count:h,nodes:g,triCount:a}}function tb(e,t,n,r,i,a){for(;i>r;){let o=t[e[r+i>>1]*3+n],s=r,c=i;for(;s<=c;){for(;t[e[s]*3+n]<o;)s++;for(;t[e[c]*3+n]>o;)c--;if(s<=c){let t=e[s];e[s]=e[c],e[c]=t,s++,c--}}if(a<=c)i=c;else if(a>=s)r=s;else return}}var nb=new Int32Array(128),rb={t:1/0,tri:-1,u:0,v:0,x:0,y:0,z:0,nx:0,ny:0,nz:1,back:!1};function ib(e,t,n,r,i,a,o,s=1/0,{backfaces:c=!1}={}){let{pos:l,idx:u,ids:d,bounds:f,child:p,start:m,count:h}=e,g=1/i,_=1/a,v=1/o,y=s,b=-1,x=0,S=0,C=!1,w=0;for(nb[w++]=0;w;){let e=nb[--w],s=e*6,T=((g>=0?f[s]:f[s+3])-t)*g,E=((g>=0?f[s+3]:f[s])-t)*g,D=((_>=0?f[s+1]:f[s+4])-n)*_,O=((_>=0?f[s+4]:f[s+1])-n)*_;D>T&&(T=D),O<E&&(E=O);let k=((v>=0?f[s+2]:f[s+5])-r)*v,A=((v>=0?f[s+5]:f[s+2])-r)*v;if(k>T&&(T=k),A<E&&(E=A),E<(T>0?T:0)||T>y)continue;let j=p[e];if(j>=0){let e=j*6,t=(j+1)*6;(f[e]+f[e+3])*i+(f[e+1]+f[e+4])*a+(f[e+2]+f[e+5])*o<=(f[t]+f[t+3])*i+(f[t+1]+f[t+4])*a+(f[t+2]+f[t+5])*o?(nb[w++]=j+1,nb[w++]=j):(nb[w++]=j,nb[w++]=j+1);continue}let M=m[e],N=M+h[e];for(let e=M;e<N;e++){let s=d[e],f=u[s*3]*3,p=u[s*3+1]*3,m=u[s*3+2]*3,h=l[f],g=l[f+1],_=l[f+2],v=l[p]-h,w=l[p+1]-g,T=l[p+2]-_,E=l[m]-h,D=l[m+1]-g,O=l[m+2]-_,k=a*O-o*D,A=o*E-i*O,j=i*D-a*E,M=v*k+w*A+T*j;if(M>-1e-12&&M<1e-12)continue;let N=M<0;if(N&&!c)continue;let P=1/M,F=t-h,I=n-g,L=r-_,R=(F*k+I*A+L*j)*P;if(R<0||R>1)continue;let ee=I*T-L*w,z=L*v-F*T,B=F*w-I*v,V=(i*ee+a*z+o*B)*P;if(V<0||R+V>1)continue;let te=(E*ee+D*z+O*B)*P;te>1e-7&&te<y&&(y=te,b=s,x=R,S=V,C=N)}}return b<0?null:(rb.t=y,rb.tri=b,rb.u=x,rb.v=S,rb.back=C,rb.x=t+i*y,rb.y=n+a*y,rb.z=r+o*y,rb)}function ab(e,t,n,r,i){let a=r.tri,o=e.idx[a*3],s=e.idx[a*3+1],c=e.idx[a*3+2],l=1-r.u-r.v;for(let e=0;e<n;e++)i[e]=l*t[o*n+e]+r.u*t[s*n+e]+r.v*t[c*n+e];return i}var ob={d2:1/0,tri:-1,x:0,y:0,z:0,u:0,v:0};function sb(e,t,n,r,i=1/0){let{pos:a,idx:o,ids:s,bounds:c,child:l,start:u,count:d}=e,f=i*i,p=-1,m=0,h=0,g=0,_=0,v=0,y=0;for(nb[y++]=0;y;){let e=nb[--y],i=e*6,b=Math.max(c[i]-t,0,t-c[i+3]),x=Math.max(c[i+1]-n,0,n-c[i+4]),S=Math.max(c[i+2]-r,0,r-c[i+5]);if(b*b+x*x+S*S>f)continue;let C=l[e];if(C>=0){nb[y++]=C,nb[y++]=C+1;continue}let w=u[e],T=w+d[e];for(let e=w;e<T;e++){let i=s[e],c=o[i*3]*3,l=o[i*3+1]*3,u=o[i*3+2]*3;lb(t,n,r,a[c],a[c+1],a[c+2],a[l],a[l+1],a[l+2],a[u],a[u+1],a[u+2],cb);let d=(cb[0]-t)**2+(cb[1]-n)**2+(cb[2]-r)**2;d<f&&(f=d,p=i,m=cb[0],h=cb[1],g=cb[2],_=cb[3],v=cb[4])}}return p<0?null:(ob.d2=f,ob.tri=p,ob.x=m,ob.y=h,ob.z=g,ob.u=_,ob.v=v,ob)}var cb=new Float64Array(5);function lb(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=o-r,m=s-i,h=c-a,g=l-r,_=u-i,v=d-a,y=e-r,b=t-i,x=n-a,S=p*y+m*b+h*x,C=g*y+_*b+v*x;if(S<=0&&C<=0){f[0]=r,f[1]=i,f[2]=a,f[3]=0,f[4]=0;return}let w=e-o,T=t-s,E=n-c,D=p*w+m*T+h*E,O=g*w+_*T+v*E;if(D>=0&&O<=D){f[0]=o,f[1]=s,f[2]=c,f[3]=1,f[4]=0;return}let k=S*O-D*C;if(k<=0&&S>=0&&D<=0){let e=S/(S-D);f[0]=r+e*p,f[1]=i+e*m,f[2]=a+e*h,f[3]=e,f[4]=0;return}let A=e-l,j=t-u,M=n-d,N=p*A+m*j+h*M,P=g*A+_*j+v*M;if(P>=0&&N<=P){f[0]=l,f[1]=u,f[2]=d,f[3]=0,f[4]=1;return}let F=N*C-S*P;if(F<=0&&C>=0&&P<=0){let e=C/(C-P);f[0]=r+e*g,f[1]=i+e*_,f[2]=a+e*v,f[3]=0,f[4]=e;return}let I=D*P-N*O;if(I<=0&&O-D>=0&&N-P>=0){let e=(O-D)/(O-D+(N-P));f[0]=o+e*(l-o),f[1]=s+e*(u-s),f[2]=c+e*(d-c),f[3]=1-e,f[4]=e;return}let L=1/(I+F+k),R=F*L,ee=k*L;f[0]=r+p*R+g*ee,f[1]=i+m*R+_*ee,f[2]=a+h*R+v*ee,f[3]=R,f[4]=ee}function ub(e,{atlasSize:t=1024,bvh:n=!0}={}){let r=e.geometry,i=r.attributes.position.array,a=r.attributes.normal.array,o=r.attributes.uv.array,s=r.index.array,c=r.attributes.skin.array,l=n?eb(i,s,{filter:(e,t,n)=>c[e]>.5&&c[t]>.5&&c[n]>.5}):null,u=a0(e,t),d=t,{P:f,N:p,mask:m}=u,h=[0,0],g=[0,0,0],_=e=>e<0?0:e>=d?d-1:e;function v(e,t,n){let r=e*d-.5,i=t*d-.5,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=0,u=0,h=0,g=0,v=0,y=0,b=0;for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=_(a+t),r=_(o+e)*d+n;if(!m[r])continue;let i=(t?s:1-s)*(e?c:1-c);l+=i,u+=i*f[r*3],h+=i*f[r*3+1],g+=i*f[r*3+2],v+=i*p[r*3],y+=i*p[r*3+1],b+=i*p[r*3+2]}if(l<1e-6)return!1;let x=1/l;n.x=u*x,n.y=h*x,n.z=g*x;let S=Math.hypot(v,y,b)||1;return n.nx=v/S,n.ny=y/S,n.nz=b/S,n.cover=l,!0}return{head:e,bvh:l,atlas:u,size:d,pick:function(e,t,n,r,i,s,c=1/0){let u=ib(l,e,t,n,r,i,s,c);if(!u)return null;ab(l,o,2,u,h),ab(l,a,3,u,g);let d=Math.hypot(g[0],g[1],g[2])||1;return{x:u.x,y:u.y,z:u.z,nx:g[0]/d,ny:g[1]/d,nz:g[2]/d,u:h[0],v:h[1],tri:u.tri,t:u.t}},segment:function(e,t,n,r,i,a){let o=r-e,s=i-t,c=a-n;return o||s||c?ib(l,e,t,n,o,s,c,1):null},nearestPoint:function(e,t,n,r=1/0){let i=sb(l,e,t,n,r);if(!i)return null;ab(l,o,2,{tri:i.tri,u:i.u,v:i.v},h),ab(l,a,3,{tri:i.tri,u:i.u,v:i.v},g);let s=Math.hypot(g[0],g[1],g[2])||1;return{x:i.x,y:i.y,z:i.z,nx:g[0]/s,ny:g[1]/s,nz:g[2]/s,u:h[0],v:h[1],d:Math.sqrt(i.d2)}},sample:v,frame:function(e,t){let n={x:0,y:0,z:0,nx:0,ny:0,nz:1,cover:0};if(!v(e,t,n))return null;let r=2/d,i={x:0,y:0,z:0,nx:0,ny:0,nz:0,cover:0},a={...i},o={...i},s={...i},c=v(e+r,t,i)&&v(e-r,t,a),l=v(e,t+r,o)&&v(e,t-r,s),u=i.x-a.x,f=i.y-a.y,p=i.z-a.z,m=o.x-s.x,h=o.y-s.y,g=o.z-s.z;c||(u=1,p=f=0),l||(m=0,h=1,g=0);let _=Math.hypot(u,f,p)/4,y=Math.hypot(m,h,g)/4,b=Math.hypot(u,f,p)||1,x=Math.hypot(m,h,g)||1;return{...n,tux:u/b,tuy:f/b,tuz:p/b,tvx:m/x,tvy:h/x,tvz:g/x,mmU:_,mmV:y}},mask:m,P:f,N:p}}var db={tauFast:.08,tauSlow:5.5,fastShare:.68};function fb(e,t){let n=e.derm,r=Math.max(e.fat,.2),i=e.Ed,a=.5*n/i,o=.7*n+.3,s=r/(8*(1+1.5*(t/r)**2)),c=Math.hypot(.6*r,.5*t)+1,l=.006+.003*r,u=9+.8*r,d=Math.max(.35,.8*(n+r)),f=Math.min(.62,.25+.04*r),p=.7*t+.3*c;return{soft:Math.min(1.5,Math.max(.55,a/.003)),Cd:a,sd:o,Cf:s,sf:c,Cs:l,ss:u,wStop:d,beta:f,sigRing:p}}function pb(e,t=3){let n=Math.sqrt(12*e*e/t+1),r=Math.floor(n);r%2==0&&r--;let i=r+2,a=Math.round((12*e*e-t*r*r-4*t*r-3*t)/(-4*r-4)),o=[];for(let e=0;e<t;e++)o.push(((e<a?r:i)-1)/2);return o}function mb(e,t,n,r,i,a,o,s,c,l){let u=1/(2*l+1);for(let d=s;d<c;d++){let s=d*n,c=0;for(let t=Math.max(r,a-l);t<Math.min(i,a+l);t++)c+=e[s+t];for(let n=a;n<o;n++){let a=n+l,o=n-l;a>=r&&a<i&&(c+=e[s+a]),t[s+n]=c*u,o>=r&&o<i&&(c-=e[s+o])}}}function hb(e,t,n,r,i,a,o,s,c,l){let u=1/(2*l+1);for(let d=s;d<c;d++){let s=0;for(let t=Math.max(r,a-l);t<Math.min(i,a+l);t++)s+=e[t*n+d];for(let c=a;c<o;c++){let a=c+l,o=c-l;a>=r&&a<i&&(s+=e[a*n+d]),t[c*n+d]=s*u,o>=r&&o<i&&(s-=e[o*n+d])}}}function gb(e,t,n,r,i,a,o,s,c){if(c<.5){for(let n=a;n<s;n++)for(let a=i;a<o;a++)t[n*r+a]=e[n*r+a];return[i,a,o,s]}let l=pb(c),u=i,d=o,f=Math.max(0,u-l[0]),p=Math.min(r,d+l[0]);mb(e,n,r,u,d,f,p,a,s,l[0]),u=f,d=p,f=Math.max(0,u-l[1]),p=Math.min(r,d+l[1]),mb(n,t,r,u,d,f,p,a,s,l[1]),u=f,d=p,f=Math.max(0,u-l[2]),p=Math.min(r,d+l[2]),mb(t,n,r,u,d,f,p,a,s,l[2]),u=f,d=p;let m=a,h=s,g=Math.max(0,m-l[0]),_=Math.min(r,h+l[0]);return hb(n,t,r,m,h,g,_,u,d,l[0]),m=g,h=_,g=Math.max(0,m-l[1]),_=Math.min(r,h+l[1]),hb(t,n,r,m,h,g,_,u,d,l[1]),m=g,h=_,g=Math.max(0,m-l[2]),_=Math.min(r,h+l[2]),hb(n,t,r,m,h,g,_,u,d,l[2]),[u,g,d,_]}var _b=1024;_b/16,_b/4;function vb(e,t,n,r){let i=t-e.x,a=n-e.y,o=r-e.z,s=i*e.ex[0]+a*e.ex[1]+o*e.ex[2],c=i*e.ey[0]+a*e.ey[1]+o*e.ey[2];if(e.kind===`hertz`){let t=(s/e.a)**2+(c/e.b)**2;return t>=1?0:3e3*e.F/(2*Math.PI*e.a*e.b)*Math.sqrt(1-t)}if(e.kind===`ring`){let t=(Math.hypot(s,c)-e.a)/e.b;return t>4||t<-4?0:1e3*e.F/(2*Math.PI*e.a*Math.sqrt(2*Math.PI)*e.b)*Math.exp(-.5*t*t)}let l=Math.max(e.a,.01),u=s*s+c*c;return u>16*l*l?0:1e3*e.F/(2*Math.PI*l*l)*Math.exp(-u/(2*l*l))}function yb(e,t,n,r,i){let a=t-e.x,o=n-e.y,s=r-e.z,c=a*e.ex[0]+o*e.ex[1]+s*e.ex[2],l=a*e.ey[0]+o*e.ey[1]+s*e.ey[2],u=c*c+l*l,d=Math.sqrt(u),f=e.reach||3,p=Math.sqrt(f*f+.49*i*i),m,h;if(e.kind===`ring`){let t=i*i+e.b*e.b;m=1e3*e.F/(2*Math.PI*t)*Math.exp(-(u+e.a*e.a)/(2*t))*function(e){let t=Math.abs(e);if(t<3.75){let t=(e/3.75)**2;return 1+t*(3.5156229+t*(3.0899424+t*(1.2067492+t*(.2659732+t*(.0360768+t*.0045813)))))}let n=3.75/t;return Math.exp(t)/Math.sqrt(t)*(.39894228+n*(.01328592+n*(.00225319+n*(-.00157565+n*(.00916281+n*(-.02057706+n*(.02635537+n*(-.01647633+n*.00392377))))))))}(d*e.a/t);let n=Math.min(450,1e3*e.F/(2*Math.PI*e.a*Math.max(2.5*e.b,.5))),r=Math.max(0,Math.abs(d-e.a)-1.25*e.b);h=.5*n*Math.exp(-r/p)*(d<e.a?1.35:1)}else{let t=e.kind===`hertz`,n=e.a,r=t?e.b:e.a,a=(t?.2*n*r:n*n)+i*i;m=1e3*e.F/(2*Math.PI*a)*Math.exp(-u/(2*a));let o=t?Math.sqrt((c/n)**2+(l/r)**2):d/(2*n),s=o>1e-6?d/o:Math.max(n,r),f=Math.min(450,t?1e3*e.F/(Math.PI*n*r):1e3*e.F/(Math.PI*4*n*n)),g=Math.max(0,d-s);h=.5*f*Math.exp(-g/p)}return m>h?m:h}function bb(e){return e.kind===`hertz`?{s2:.2*e.a*e.b,rad:Math.max(e.a,e.b)}:e.kind===`ring`?{s2:.5*e.a*e.a+e.b*e.b,rad:e.a+2*e.b}:{s2:Math.max(e.a,.35)**2,rad:3*e.a}}var xb=(e,t)=>e<0?-t*Math.tanh(-e/t):e;function Sb({surface:e,tissue:t}){let{P:n,mask:r}=e.atlas,i=_b,a=new Float32Array(i*i),o=new Float32Array(i*i),s=new Float32Array(i*i),c=new Float32Array(i*i),l=new Float32Array(i*i),u=new Float32Array(i*i),d=new Float32Array(i*i),f=new Float32Array(65536),p=new Float32Array(65536),m=new Float32Array(65536),h=new Float32Array(65536).fill(3),g=new Float32Array(65536),_=new Float32Array(65536),v=new Float32Array(65536),y=new Float32Array(65536),b=new Float32Array(196608),x=new Float32Array(65536);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let a=0,o=0,s=0,c=0;for(let l=0;l<4;l++)for(let u=0;u<4;u++){let d=(e*4+l)*i+t*4+u;r[d]&&(a++,o+=n[d*3],s+=n[d*3+1],c+=n[d*3+2])}let l=e*256+t;x[l]=a/16,a&&(b[l*3]=o/a,b[l*3+1]=s/a,b[l*3+2]=c/a)}let S=new Uint8Array(4096),C=new Uint8Array(256),w=new Uint8Array(4096),T=new Uint8Array(256),E=new Uint8Array(4096),D=new Uint8Array(256),O=new Uint8Array(256),k=new Float32Array(i*i),A=new Float32Array(i*i),j=new Float32Array(i*i),M={sig:4,beta:.4},N=new Uint8Array(4096),P={peakPressure:0,contactArea:0,maxDepth:0},F=gb,I=(e,t,n,r,i,a)=>{let o=Math.max(0,Math.floor(n/16)),s=Math.min(t-1,Math.floor((i-1)/16)),c=Math.max(0,Math.floor(r/16)),l=Math.min(t-1,Math.floor((a-1)/16));for(let n=c;n<=l;n++)for(let r=o;r<=s;r++)e[n*t+r]=1},L=(e,t,n)=>{for(let r=Math.max(0,n[1]);r<Math.min(t,n[3]);r++)e.fill(0,r*t+Math.max(0,n[0]),r*t+Math.min(t,n[2]))},R=[],ee=[],z=(e,t)=>{for(let n=-1;n<=4;n++)for(let r=-1;r<=4;r++){let i=t*4+n,a=e*4+r;i>=0&&i<64&&a>=0&&a<64&&(N[i*64+a]=1)}},B=[];function V(e,t){let n=(e-1.5)/4,r=(t-1.5)/4,a=Math.max(0,Math.min(254,Math.floor(n))),o=Math.max(0,Math.min(254,Math.floor(r))),s=Math.max(0,Math.min(1,n-a)),c=Math.max(0,Math.min(1,r-o)),l=o*256+a,u=v[l]*(1-s)*(1-c)+v[l+1]*s*(1-c)+v[l+256]*(1-s)*c+v[l+256+1]*s*c,f=Math.max(0,Math.min(1022,Math.floor(e))),p=Math.max(0,Math.min(1022,Math.floor(t))),m=Math.max(0,Math.min(1,e-f)),h=Math.max(0,Math.min(1,t-p)),g=p*i+f;return u+(d[g]*(1-m)*(1-h)+d[g+1]*m*(1-h)+d[g+i]*(1-m)*h+d[g+i+1]*m*h)}return{step:function(e,V){(function(e){R.length=0,ee.length=0,P.peakPressure=0,P.contactArea=0;for(let a of e){if(!a.pads.length)continue;let e=0,o=0,s=0,c=0,d=0;for(let t of a.pads)e+=t.x*t.F,o+=t.y*t.F,s+=t.z*t.F,c+=t.F,d=Math.max(d,bb(t).rad);if(c<=1e-6)continue;e/=c,o/=c,s/=c;let f=t.props(e,o,s),p=fb(f,d*.9);a.params=p,a.props=f,M.sig=p.sigRing,M.beta=p.beta;let g=a.pads.map(e=>({pad:e,...bb(e)})),_=Math.max(...g.map(e=>e.rad)),v=1/0,y=-1/0,S=1/0,C=-1/0,E=a.folds||[],D=E.length?Math.max(...E.map(e=>3*Math.max(e.sx,e.sy))):0,O=Math.max(_,D)+3.5*p.sd;for(let e of a.pads){let t=e.u*i-.5,n=e.v*i-.5,r=O/Math.min(e.mmU,e.mmV)+2;v=Math.min(v,t-r),y=Math.max(y,t+r),S=Math.min(S,n-r),C=Math.max(C,n+r)}let N=Math.max(0,Math.floor(v)),L=Math.min(i,Math.ceil(y)+1),z=Math.max(0,Math.floor(S)),B=Math.min(i,Math.ceil(C)+1),V=a.pads[0].mmU*a.pads[0].mmV;for(let e=z;e<B;e++)for(let t=N;t<L;t++){let o=e*i+t;if(!r[o]){k[o]=0;continue}let s=n[o*3],c=n[o*3+1],l=n[o*3+2],u=0;for(let e of a.pads)u+=vb(e,s,c,l);k[o]=u,u>P.peakPressure&&(P.peakPressure=u),u>.5&&(P.contactArea+=V)}let te=Math.max(.6,p.sd/a.pads[0].mmU),ne=F(k,A,j,i,N,z,L,B,te);for(let e=ne[1];e<ne[3];e++)for(let t=ne[0];t<ne[2];t++){let n=e*i+t;r[n]&&(u[n]-=p.Cd*A[n])}for(let e of a.pads){if(e.kind!==`ring`)continue;let t=1.15*Math.tanh(e.F/2.6)*p.soft;if(t<.01)continue;let a=.55*e.b+.22,o=1.5*a;for(let s=ne[1];s<ne[3];s++)for(let c=ne[0];c<ne[2];c++){let u=s*i+c;if(!r[u])continue;let d=n[u*3]-e.x,f=n[u*3+1]-e.y,p=n[u*3+2]-e.z,m=d*e.ex[0]+f*e.ex[1]+p*e.ex[2],h=d*e.ey[0]+f*e.ey[1]+p*e.ey[2],g=Math.hypot(m,h)-e.a;if(g>3.2*a+2.4*o||g<-(3.2*a+2.4*o))continue;let _=g/a,v=(Math.abs(g)-2.1*a)/o;l[u]-=t*Math.exp(-.5*_*_)-.3*t*Math.exp(-.5*v*v)}}for(let e of E)for(let t=z;t<B;t++)for(let a=N;a<L;a++){let o=t*i+a;if(!r[o])continue;let s=n[o*3]-e.x,c=n[o*3+1]-e.y,l=n[o*3+2]-e.z,d=s*e.ex[0]+c*e.ex[1]+l*e.ex[2],f=s*e.ey[0]+c*e.ey[1]+l*e.ey[2],p=(d/e.sx)**2+(f/e.sy)**2;p<18&&(u[o]+=e.h*Math.exp(-.5*p))}R.push(ne),I(w,64,ne[0],ne[1],ne[2],ne[3]);let re=p.Cf+.5*p.Cs,ie=_+3.2*p.sf;v=1/0,y=-1/0,S=1/0,C=-1/0;for(let e of a.pads){let t=(e.u*i-.5)/4,n=(e.v*i-.5)/4,r=ie/(4*Math.min(e.mmU,e.mmV))+2;v=Math.min(v,t-r),y=Math.max(y,t+r),S=Math.min(S,n-r),C=Math.max(C,n+r)}let ae=Math.max(0,Math.floor(v)),oe=Math.min(256,Math.ceil(y)+1),se=Math.max(0,Math.floor(S)),ce=Math.min(256,Math.ceil(C)+1);for(let e=se;e<ce;e++)for(let t=ae;t<oe;t++){let n=e*256+t;if(x[n]<.25)continue;let r=b[n*3],i=b[n*3+1],a=b[n*3+2],o=0,s=1/0;for(let e of g){let t=e.pad,n=(r-t.x)**2+(i-t.y)**2+(a-t.z)**2,c=e.s2+p.sf*p.sf;o+=1e3*t.F/(2*Math.PI*c)*Math.exp(-n/(2*c)),n<s&&(s=n)}let c=Math.min(1,Math.max(0,(ie-Math.sqrt(s))/(.2*ie)));m[n]-=re*o*(c*c*(3-2*c)),h[n]=p.wStop}ee.push([ae,se,oe,ce]),I(T,16,ae,se,oe,ce)}})(V),function(e){let t=1-Math.exp(-e/db.tauFast),n=1-Math.exp(-e/db.tauSlow),r=db.fastShare,d=1-db.fastShare;for(let e=0;e<4096;e++)w[e]&&(S[e]=1);for(let e=0;e<256;e++)T[e]&&(C[e]=1);for(let e=0;e<64;e++)for(let f=0;f<64;f++){let p=e*64+f;if(!S[p])continue;let m=0;for(let p=e*16;p<e*16+16;p++){let e=p*i;for(let i=f*16;i<f*16+16;i++){let f=e+i,p=u[f],h=a[f]+(r*p-a[f])*t,g=o[f]+(d*p-o[f])*n;a[f]=h,o[f]=g;let _=l[f],v=s[f]+(r*_-s[f])*t,y=c[f]+(d*_-c[f])*n;s[f]=v,c[f]=y;let b=Math.abs(h)+Math.abs(g)+Math.abs(v)+Math.abs(y);b>m&&(m=b)}}if(m<4e-4&&!w[p]){S[p]=0;for(let t=e*16;t<e*16+16;t++){let e=t*i+f*16;a.fill(0,e,e+16),o.fill(0,e,e+16),s.fill(0,e,e+16),c.fill(0,e,e+16)}}}for(let e=0;e<16;e++)for(let i=0;i<16;i++){let a=e*16+i;if(!C[a])continue;let o=0;for(let a=e*16;a<e*16+16;a++){let e=a*256;for(let a=i*16;a<i*16+16;a++){let i=e+a,s=m[i],c=f[i]+(r*s-f[i])*t,l=p[i]+(d*s-p[i])*n;f[i]=c,p[i]=l;let u=Math.abs(c)+Math.abs(l);u>o&&(o=u)}}if(o<4e-4&&!T[a]){C[a]=0;for(let t=e*16;t<e*16+16;t++)f.fill(0,t*256+i*16,t*256+i*16+16),p.fill(0,t*256+i*16,t*256+i*16+16)}}for(let e of R)L(u,i,e),L(l,i,e);for(let e of ee)L(m,256,e);w.fill(0),T.fill(0)}(e),N.fill(0),function(){O.fill(0);let e=!1;for(let t=0;t<16;t++)for(let n=0;n<16;n++)if(C[t*16+n]||D[t*16+n]){e=!0;for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++){let i=t+e,a=n+r;i>=0&&i<16&&a>=0&&a<16&&(O[i*16+a]=1)}}if(!e)return;let t=256,n=256,r=0,s=0;for(let e=0;e<16;e++)for(let i=0;i<16;i++)O[e*16+i]&&(t=Math.min(t,i*16),n=Math.min(n,e*16),r=Math.max(r,i*16+16),s=Math.max(s,e*16+16));for(let e=n;e<s;e++)_.fill(0,e*256+t,e*256+r);let c=0;for(let e=0;e<16;e++)for(let t=0;t<16;t++)if(C[e*16+t])for(let n=e*16;n<e*16+16;n++)for(let e=t*16;e<t*16+16;e++){let t=n*256+e,r=0;for(let t=0;t<4;t++){let s=(n*4+t)*i+e*4;for(let e=0;e<4;e++)r+=a[s+e]+o[s+e]}let s=r/16+f[t]+p[t],l=h[t],u=s<0?l*Math.tanh(-s/l):0;_[t]=u,u>c&&(c=u)}P.maxDepth=c;let l=Math.max(1.2,M.sig/.96);F(_,k,A,256,t,n,r,s,l);for(let e=n;e<s;e++)g.fill(0,e*256+t,e*256+r);let u=Math.max(1,t),d=Math.min(255,r),m=Math.max(1,n),b=Math.min(255,s);for(let e=m;e<b;e++)for(let t=u;t<d;t++){let n=e*256+t,r=(k[n+1]+k[n-1]+k[n+256]+k[n-256]-4*k[n])/.9216,i=M.beta*(k[n]+.5*(l*.96)**2*r);g[n]=i>0?i:0}for(let e=0;e<16;e++)for(let t=0;t<16;t++){if(!O[e*16+t])continue;let n=0,r=0;for(let i=e*16;i<e*16+16;i++)for(let e=t*16;e<t*16+16;e++){let t=i*256+e,a=xb(f[t]+p[t],h[t])+g[t],o=Math.abs(a-v[t]);o>n&&(n=o),y[t]=v[t],v[t]=a,(a>1e-5||a<-1e-5)&&(r=1)}D[e*16+t]=r,n>3e-4&&z(t,e)}}(),function(){for(let e=0;e<64;e++)for(let t=0;t<64;t++){let n=e*64+t;if(!S[n]&&!E[n])continue;let l=0,u=0;for(let n=e*16;n<e*16+16;n++){let e=(n-1.5)/4,m=Math.max(0,Math.min(254,Math.floor(e))),g=Math.max(0,Math.min(1,e-m));for(let e=t*16;e<t*16+16;e++){let t=n*i+e;if(!r[t]){d[t]=0;continue}let _=a[t]+o[t],v=s[t]+c[t];if(_!==0){let t=(e-1.5)/4,n=Math.max(0,Math.min(254,Math.floor(t))),r=Math.max(0,Math.min(1,t-n)),i=m*256+n,a=(1-r)*(1-g),o=r*(1-g),s=(1-r)*g,c=r*g,l=(f[i]+p[i])*a+(f[i+1]+p[i+1])*o+(f[i+256]+p[i+256])*s+(f[i+256+1]+p[i+256+1])*c,u=h[i]*a+h[i+1]*o+h[i+256]*s+h[i+256+1]*c;v+=xb(_+l,u)-xb(l,u)}let y=Math.abs(v-d[t]);y>u&&(u=y),d[t]=v,(v>1e-5||v<-1e-5)&&(l=1)}}E[n]=l,(u>3e-4||!l&&!S[n]&&u>0)&&(N[n]=1)}}(),B.length=0;for(let e=0;e<64;e++)for(let t=0;t<64;t++){let n=N[e*64+t];if(!n)for(let r=-1;r<=1&&!n;r++)for(let i=-1;i<=1;i++){let a=e+r,o=t+i;if(a>=0&&a<64&&o>=0&&o<64&&N[a*64+o]===1){n=2;break}}n&&B.push(e*64+t)}return P},sample:V,sampleOut:(e,t)=>V(e*i-.5,t*i-.5),reset:function(){for(let e of[a,o,s,c,l,u,d,f,p,m,g,_,v,y,S,C,w,T,E,D])e.fill(0);h.fill(3)},W1:v,d0:d,fineOn:E,changedList:B,TILE:16,TILES:64,LATTICE:i,S1:256,STR:4,diag:P}}var Cb=2048;function wb({maps:e,response:t}){let n=e.height.cpu,r=new Float32Array(Cb*Cb),i=new Float32Array(Cb*Cb),a=new Uint8Array(4096),o=t.S1,s=t.STR,c=new Int32Array(32),l=new Float32Array(32),u=new Int32Array(32),d=new Float32Array(32),f=[];function p(e){let a=e%64,f=e/64|0,p=t.W1,m=t.d0;for(let e=0;e<32;e++){let t=(a*32+e)*.5-.25,n=(t-1.5)/s,r=Math.max(0,Math.min(o-2,Math.floor(n)));c[e]=r,l[e]=Math.max(0,Math.min(1,n-r));let i=Math.max(0,Math.min(_b-2,Math.floor(t)));u[e]=i,d[e]=Math.max(0,Math.min(1,t-i))}for(let e=0;e<32;e++){let t=f*32+e,h=t*.5-.25,g=(h-1.5)/s,_=Math.max(0,Math.min(o-2,Math.floor(g))),v=Math.max(0,Math.min(1,g-_)),y=Math.max(0,Math.min(_b-2,Math.floor(h))),b=Math.max(0,Math.min(1,h-y)),x=_*o,S=y*_b,C=t*Cb;for(let e=0;e<32;e++){let t=a*32+e,s=x+c[e],f=l[e],h=p[s]+(p[s+1]-p[s])*f,g=h+(p[s+o]+(p[s+o+1]-p[s+o])*f-h)*v,_=S+u[e],y=d[e],w=m[_]+(m[_+1]-m[_])*y,T=w+(m[_+_b]+(m[_+_b+1]-m[_+_b])*y-w)*b;n[C+t]=r[C+t]+i[C+t]+g+T}}}return{persist:r,lesion:i,markRect:function(e,t,n,r){let i=Math.max(0,Math.floor(e/32)),o=Math.min(63,Math.floor((n-1)/32)),s=Math.max(0,Math.floor(t/32)),c=Math.min(63,Math.floor((r-1)/32));for(let e=s;e<=c;e++)for(let t=i;t<=o;t++)a[e*64+t]=1},compose:function(){f.length=0;for(let e of t.changedList)a[e]||f.push(e);for(let e=0;e<a.length;e++)a[e]&&(f.push(e),a[e]=0);if(!f.length)return 0;for(let t of f){p(t);let n=t%64,r=t/64|0;e.commitHeight(n*32,r*32,n*32+32,r*32+32)}return f.length},reset:function(){r.fill(0),i.fill(0),n.fill(0),e.commitAllHeight()},size:Cb}}var Tb=Math.PI;function Eb(e,t,n){if(e<=0)return 0;if(n<=1e-12)return e/t;let r=Math.min(e/t,Math.cbrt(e/n));for(let i=0;i<12;i++){let i=(t*r+n*r*r*r-e)/(t+3*n*r*r);if(r-=i,Math.abs(i)<1e-7)break}return r}var e8=(e,t)=>Tb*e*e*t/3;function t8(e,t,n,r=t){return e>=0?t*e:n<=1e-9?0:-n*Math.tanh(-r*e/n)}function n8(e,t,n,r){let i=t.V0+t8(e-n,t.Cw,t.Vsq,t.Cc);if(!t.hasCap)return i;let a=Eb(e-r,t.kc,t.kc3);return i+e8(t.a,a)}function r8(e,t,n,r,i){if(e<=0)return 0;let a=2*r*n/t;if(e<=a)return 0;let o=a/e,s=1-4/3*o+o*o*o*o/3;return Tb*t*t*t*t*e/(8*i*n)*s}function i8(e,t,n,r){if(e<=0)return 0;let i=e*Math.max(t,(t*t+n*n)/(2*Math.max(n,.001)))/(2*r),a=.75*e*(t/r)*(t/r);return Math.min(i,a)}var a8=[`keratin`,`sebum`,`pus`,`blood`,`serum`],o8={keratin:{tauY:3,mu:.02,rho:1.1},sebum:{tauY:.05,mu:4e-5,rho:.92},pus:{tauY:.02,mu:2e-4,rho:1.03},blood:{tauY:0,mu:4e-6,rho:1.06},serum:{tauY:0,mu:15e-7,rho:1}},s8={SEBUM:0,PUS:1,BLOOD:2,SERUM:3,WATER:4},c8={HORN:0,SEBUM:1,HAIR:2,PEARL:3,CORE:4,PUS:5};function l8(e){return e.keratin+e.sebum+e.pus+e.blood+e.serum}function u8(e,t={}){let n=l8(e);if(n<=1e-9)return t.V=0,t.tauY=0,t.mu=o8.serum.mu,t.rho=1,t;let r=0,i=0,a=0;for(let t of a8){let o=e[t]/n;if(o<=0)continue;let s=o8[t];r+=t===`keratin`?s.tauY*o**1.5:s.tauY*o,i+=o*Math.log(s.mu),a+=o*s.rho}return t.V=n,t.tauY=r,t.mu=Math.exp(i),t.rho=a,t}var d8={0:1,1:1.3,2:.95,3:.75,4:.6},f8=Math.PI,p8=[`keratin`,`sebum`,`pus`,`blood`,`serum`];function m8(e,t){return{kind:e,x:t.x||0,y:t.y||0,R:t.R,L:t.L,open:!0,tauMul:t.tauMul??1,plugLen:t.plugLen||0,plugRem:t.plugLen||0,oxid:t.oxid||0,extruded:0,emitted:0,flow:0,speed:0,p:0,drive:0}}function h8(e,t,n=0){let r={V0:e.V0,Cw:e.Cw,Cc:e.Cc,Vsq:e.Vsq,hasCap:e.hasCap,a:e.a,kc:e.kc,kc3:e.kc3},i={id:n,type:e.type,spec:e,cav:r,x:t.x,y:t.y,z:t.z,nx:t.nx,ny:t.ny,nz:t.nz,ex:t.ex,ey:t.ey,tu:t.tu||[1,0,0],tv:t.tv||[0,1,0],u:t.u,v:t.v,mmU:t.mmU,mmV:t.mmV,region:t.region||``,content:{...e.content},exits:[],Vf:0,Vf0:0,P:e.pRest,S:0,pCap:0,sigmaCap:0,tEff:e.cap.t,H:0,Htarget:0,capD:0,wallD:0,capOpen:!1,wallOpen:!1,leaked:0,emittedTotal:0,bloodTotal:0,inflam:e.inflam,react:0,dmg:0,bruise:0,swell:e.swell||0,wound:{open:!1,t0:0,clot:0,bleed:0,scab:0,hits:0},pain:0,active:!0,sleepT:0,age:0,sources:[],events:[],vis:null,dirty:!0,drained:!1,freed:!1,pearlOut:!1};if(e.pore){let t=e.pore,n=(t.plug||0)*t.L;i.exits.push(m8(`pore`,{x:t.x,y:t.y,R:t.R,L:t.L,tauMul:t.tauMul,plugLen:n,oxid:t.oxid}))}return i.Vf=l8(i.content),i.Vf0=i.Vf,e.hasCap&&(i.H=Eb(Math.max(0,e.pRest),e.kc,e.kc3),i.tEff=e.cap.t/(1+i.H/e.a*(i.H/e.a))),i.vis={dome:0,domeRad:0,bump:0,bumpRad:0,crater:0,craterRad:0,erythema:0,edema:0,bruiseFresh:0,bruiseOld:0,content:0,pus:0,blood:0,capThin:0,plug:0,plugX:0,plugY:0,plugRad:0,scab:0,abrasion:0,abrasionRad:0,haloRad:0},sx(i,0),i}function g8(e,t,n=[0,0,0]){return n[0]=e.x+e.ex[0]*t.x+e.ey[0]*t.y,n[1]=e.y+e.ex[1]*t.x+e.ey[1]*t.y,n[2]=e.z+e.ex[2]*t.x+e.ey[2]*t.y,n}var _8={};function v8(e,t,n){let r=0;for(let i of e.exits)i.open&&(r+=b8(i,t-i.p,n));return e.wallOpen&&(r+=y8*Math.max(0,t-.8)),r}var y8=1.2;function b8(e,t,n){if(t<=0)return 0;let r=e.plugRem,i=e.plugLen>0?n.tauY:n.tauY*e.tauMul,a=e.L>0?Q(r/e.L):0,o=e.plugLen===0&&e.kind===`pore`?Math.min(e.L,Math.max(.3,n.V/(f8*e.R*e.R))):e.L,s=o8.keratin.tauY*e.tauMul*a+i*(1-a),c=Math.exp(a*Math.log(o8.keratin.mu)+(1-a)*Math.log(n.mu));return function(e,t,n,r,i){if(e<=0||t<=0)return 0;let a=2*r*n/t;if(e<=a)return 0;let o=Tb*t*t,s=a,c=e;for(let a=0;a<40;a++){let a=.5*(s+c),l=r8(a,t,n,r,i);if(a+l/o*15e-7*(l/o)<e?s=a:c=a,c-s<1e-7*e)break}return r8(.5*(s+c),t,n,r,i)}(t,e.R,o,s,c)}var x8={keratin:0,sebum:0,pus:0,blood:0,serum:0};function S8(e,t,n){for(let e of p8)x8[e]=0;let r=e.content,i=n;if(t.plugRem>0){let e=f8*t.R*t.R,n=Math.min(i,e*t.plugRem),a=n;for(let e of[`keratin`,`sebum`]){let t=Math.min(r[e],a);r[e]-=t,x8[e]+=t,a-=t}let o=n-a;t.plugRem=Math.max(0,t.plugRem-n/e),t.extruded+=o/e,i-=o,a>1e-12&&(t.plugRem=0,i-=0)}if(i>1e-12){let e=l8(r);if(e>1e-12){let n=Math.min(1,i/e);for(let e of p8){let t=r[e]*n;r[e]-=t,x8[e]+=t}t.plugLen===0&&t.tauMul>0&&_8.tauY*t.tauMul>.3&&(t.extruded+=n*e/(f8*t.R*t.R))}}return x8}function C8(e,t){let n=.65*t.cav.a,{x:r,y:i,z:a,ex:o,ey:s}=t,c=vb(e,r,i,a);return c+=vb(e,r+o[0]*n,i+o[1]*n,a+o[2]*n),c+=vb(e,r-o[0]*n,i-o[1]*n,a-o[2]*n),c+=vb(e,r+s[0]*n,i+s[1]*n,a+s[2]*n),(c+=vb(e,r-s[0]*n,i-s[1]*n,a-s[2]*n))*.2}function w8(e,t,n){e.age+=t,e.sources.length=0,e.events.length=0;let r=e.spec,i=n.pads||[],a=0,o=0,s=0;for(let t of i){let n=e.x-t.x,i=e.y-t.y,c=e.z-t.z,l=3*Math.max(t.a,t.b||t.a)+(t.kind===`ring`?2*t.b:0)+4.5*(t.reach||3)+2*r.sigmaM+e.cav.a+4;n*n+i*i+c*c>l*l||(a+=yb(t,e.x,e.y,e.z,r.sigmaM),o+=C8(t,e),s=Math.max(s,vb(t,e.x,e.y,e.z)))}e.S=a,e.pCap=o;let c=r.kappa*a;for(let t of e.exits){let n=0;if(i.length){let r=e.x+e.ex[0]*t.x+e.ey[0]*t.y,a=e.y+e.ex[1]*t.x+e.ey[1]*t.y,o=e.z+e.ex[2]*t.x+e.ey[2]*t.y;for(let e of i)n+=vb(e,r,a,o)}t.p=n}let l=a>.3||o>.3,u=e.cav;e.Vf=l8(e.content),u8(e.content,_8);let d=e.exits.some(e=>e.open)||e.wallOpen,f=u.hasCap&&!e.capOpen,p=f?u:{...u,hasCap:!1},m=function(e,t,n,r){if(n8(0,t,n,r)>=e)return 0;let i=0,a=Math.max(20,n+r+10);for(;n8(a,t,n,r)<e&&a<2e4;)a*=2;for(let o=0;o<46;o++){let o=.5*(i+a);if(n8(o,t,n,r)<e?i=o:a=o,a-i<1e-5*Math.max(1,a))break}return .5*(i+a)}(e.Vf,p,c,o),h=0;if(d&&m>1e-4&&e.Vf>1e-9){let n=0,r=m;for(let i=0;i<26;i++){let i=.5*(n+r);n8(i,p,c,o)+t*v8(e,i,_8)-e.Vf<0?n=i:r=i}let i=.5*(n+r),a=0;for(let n of e.exits)n.open?(n.flow=b8(n,i-n.p,_8),a+=n.flow*t):n.flow=0;let s=e.wallOpen?y8*Math.max(0,i-.8)*t:0;a+=s;let l=e.Vf*.9999,u=a>l?l/a:1;for(let n of e.exits)!n.open||n.flow<=0||T8(e,n,n.flow*t*u,t);s>0&&function(e,t){let n=l8(S8(e,{plugRem:0,plugLen:0,R:1,tauMul:0,extruded:0},t));e.leaked+=n,e.inflam=Math.min(1,e.inflam+.9*n/Math.max(.5,e.cav.V0)),e.swell=Math.min(1.4,e.swell+.7*n/Math.max(.5,e.cav.V0+1)),e.dirty=!0}(e,s*u),m=i,h=a/t}else for(let t of e.exits)t.flow=0,t.speed=0;e.P=m;let g=0;if(f){g=Eb(Math.max(0,m-o),u.kc,u.kc3);let i=1-Math.exp(-t/.11);e.H+=(g-e.H)*i,e.tEff=r.cap.t/(1+e.H/u.a*(e.H/u.a));let a=r.cap.t/(1+g/u.a*(g/u.a)),s=i8(Math.max(0,m-o),u.a,g,a);e.sigmaCap=s;let c=s/r.cap.uts;c>.45?e.capD+=t/.4*c**7:e.capD>0&&(e.capD=Math.max(0,e.capD-t*.00625)),e.capD>=1&&function(e,t,n){e.capOpen=!0,e.capD=1;let r=e.spec,i=e.cav.a,a=t.rng,o=Q(i*(.14+.1*(a?a.next():.5)),.1,.9),s=E8(e,`cap`,{x:r.weak.x,y:r.weak.y,R:o,L:Math.max(.03,e.tEff),tauMul:1});s.grow=!0,ex(e,t.time||0),e.dmg=Math.min(1,e.dmg+.05),e.events.push({type:`capRupture`,lesion:e.id,pressure:n,radius:o}),e.dirty=!0}(e,n,m)}else e.H+=(0-e.H)*(1-Math.exp(-t/.11)),e.sigmaCap=0;if(!e.wallOpen&&r.rupP>0&&e.Vf>1e-6){let i=m/r.rupP;i>.5?e.wallD+=t/.6*i**7:e.wallD>0&&(e.wallD=Math.max(0,e.wallD-t/300)),e.wallD>=1&&function(e,t,n){e.wallOpen=!0,e.wallD=1,e.dmg=Math.min(1,e.dmg+.38);let r=e.spec;e.inflam=Math.min(1,e.inflam+.45),e.react=Math.min(1,e.react+.8),e.swell=Math.min(1.4,e.swell+.35),e.bruiseSrc=Math.min(1,(e.bruiseSrc||0)+.6*r.vasc),e.events.push({type:`wallRupture`,lesion:e.id,pressure:n}),e.dirty=!0}(e,n,m)}return function(e,t,n,r){let i=e.spec,a=Math.min(4,Math.max(0,e.S-42)/42);a>0&&(e.dmg=Math.min(1,e.dmg+t*.012*a*a),e.react=Math.min(1,e.react+t*.12*a));let o=Q(e.S/60),s=Q(i.tender*(.25+e.inflam)*o*1.3+(e.wound.open?.15*e.pCap/40:0)+(e.capOpen?.12:0));e.pain+=(s-e.pain)*(1-Math.exp(-t/.25)),e.react=Math.max(0,e.react-t/40);let c=e.bruiseSrc||0,l=Q(e.dmg*i.vasc*1.5+c);e.bruise+=(l-e.bruise)*(1-Math.exp(-t/14)),e.hair&&e.hair.freed?e.inflam=Math.max(.03,e.inflam-t/120):e.inflam>i.inflam&&(e.inflam=Math.max(i.inflam,e.inflam-t/900)),e.swell>0&&(e.swell=Math.max(0,e.swell-t/700))}(e,t,n,s),function(e,t,n,r){let i=e.wound,a=e.spec;if(!i.open){i.bleed=0;return}let o=(n.time||0)-i.t0,s=n.pads&&n.pads.length,c=e.pCap+(r||0)*.6,l=1-$(1.8,9.9,c),u=a.angioma?110:40,d=Math.exp(-(o-i.hits)/u),f=f8*Math.max(.3,e.cav.a)**2,p=(a.angioma?1.6:.16)*(f/3)**.7*a.vasc*(.25+4*e.dmg+(e.wallOpen?.8:0))*d*l;if(s&&c>13.5&&(p=0),i.clot=1-d,i.bleed=p,p>1e-5){let n=p*t;e.bloodTotal+=n,e.sources.push({lesion:e.id,exit:-1,form:`ooze`,strand:-1,kind:s8.BLOOD,mix:.1,volume:n,rate:p,speed:3,radius:Math.max(.15,.25*e.cav.a),oxid:0,extruded:0,comp:{keratin:0,sebum:0,pus:0,blood:n,serum:0},pos:g8(e,e.exits.find(e=>e.kind!==`pore`&&e.open)||{x:0,y:0},[0,0,0]),n:[e.nx,e.ny,e.nz]})}d<.12&&p<.004&&(i.scab=Math.min(1,i.scab+t/240)),i.scab>.02&&r>8&&(i.scab=Math.max(0,i.scab-t*.3))}(e,t,n,s),function(e){let t=e.spec;if(e.drained)return;let n=l8(e.content);e.exits.some(e=>e.open&&e.emitted>0)&&n<.04*Math.max(e.Vf0,.05)&&(e.drained=!0,e.events.push({type:`drained`,lesion:e.id}),!e.wound.open&&(e.capOpen||t.pore)&&ex(e,0))}(e),sx(e,t),e.activeNow=l||h>0||e.wound.open||e.react>.01||Math.abs(e.H-g)>.001||e.capD>.002,e.activeNow}function T8(e,t,n,r){if(n<=1e-12)return;let i=S8(e,t,n),a=l8(i);if(a<=1e-12)return;let o=f8*t.R*t.R,s=t.flow/o;t.speed=s,t.emitted+=a,e.emittedTotal+=a;let c=function(e){let t=l8(e);if(t<=0)return{kind:s8.SERUM,mix:0};let n=e.blood/t,r=e.pus/t,i=(e.sebum+e.keratin)/t,a=e.serum/t;return n>.55?{kind:s8.BLOOD,mix:Math.min(1,a/Math.max(1e-6,n+a))}:r>.3?{kind:s8.PUS,mix:Math.min(1,n/Math.max(1e-6,r+n))}:i>.4?{kind:s8.SEBUM,mix:0}:a>.5?{kind:s8.SERUM,mix:0}:{kind:s8.PUS,mix:Math.min(1,n/Math.max(1e-6,r+n+1e-6))}}(i),l=_8.tauY*(t.plugLen>0||t.plugRem>0?Math.max(1,t.tauMul):t.tauMul)>.25||i.keratin/a>.45,u=i.pus/a>.4,d=`jet`;l?d=`paste`:(s<35||i.pus/a>.3||(i.sebum+i.keratin)/a>.5)&&(d=`thread`);let f={lesion:e.id,exit:e.exits.indexOf(t),form:d,strand:l?i.keratin/a>.5?c8.HORN:c8.SEBUM:u&&d===`thread`?c8.PUS:-1,kind:c.kind,mix:c.mix,volume:a,rate:a/r,speed:s,radius:t.R,oxid:t.oxid,extruded:t.extruded,comp:{keratin:i.keratin,sebum:i.sebum,pus:i.pus,blood:i.blood,serum:i.serum},pos:g8(e,t,[0,0,0]),n:[e.nx,e.ny,e.nz]};e.sources.push(f),e.bloodTotal+=i.blood,e.dirty=!0}function E8(e,t,n){let r=m8(t,n);return r.p=0,e.exits.push(r),r}function ex(e,t){let n=e.wound;n.open||(n.open=!0,n.t0=t,n.clot=0,n.scab=0,n.hits=0)}function tx(e,t=.5,n=0){let r=e.wound;r.open&&(r.hits=Math.max(0,n-r.t0-(1-t)*18),r.scab=Math.max(0,r.scab-t),e.dirty=!0)}function nx(e,t,n,r,i,a={}){let o=e.spec,s=e.cav.a,c=Math.hypot(t,n),l={ok:!1,opened:!1,hit:c<s*1.05};e.dmg=Math.min(1,e.dmg+.06+.05*(1-Math.min(1,c/Math.max(s,.2)))),e.react=Math.min(1,e.react+.25),ex(e,a.time||0);let u=Math.max(.12,o.depth*.9);if(c<s*1.05&&r>=Math.min(u,o.cap.t+.05)&&!e.exits.some(e=>e.kind!==`pore`&&e.open&&Math.hypot(e.x-t,e.y-n)<i)){let a=Q(i*.5,.1,.45),s=E8(e,`track`,{x:t,y:n,R:a,L:o.hasCap&&!e.capOpen?Math.max(.05,e.tEff):Math.max(.15,Math.min(o.depth,r)),tauMul:1});s.p=0;let c=rx(e);c&&!c.freed&&(c.exposed=!0,c.exit=e.exits.indexOf(s)),l.ok=!0,l.opened=!0,e.events.push({type:`puncture`,lesion:e.id,x:t,y:n,radius:a}),o.hasCap&&!e.capOpen&&(e.capOpen=!0,e.capD=1)}else l.ok=!0;return e.dirty=!0,l}function rx(e){let t=e.spec.solid;return!t||t.kind!==`hair`?null:e.hair||={L:t.L,pulled:0,exposed:!1,freed:!1,exit:-1}}function ix(e){let t=rx(e);return t&&t.exposed&&!t.freed?t.L-t.pulled:0}function ax(e,t){return!t||!t.open||t.kind!==`pore`?0:t.plugRem>.02?t.plugRem:(u8(e.content,_8),_8.tauY*t.tauMul<=.25?0:Math.min(t.L,l8(e.content)/(f8*t.R*t.R)))}function ox(e,t,n,r,i={}){let a=e.exits[t],o={moved:0,freed:!1,friction:0,ok:!1},s=ax(e,a);if(s<=.02)return o;let c=f8*a.R*a.R,l=.011*Math.max(.6,a.tauMul)*2*f8*a.R*s+.2*c*s;if(o.friction=l,o.ok=!0,n<l||r<=0)return o;let u=Math.min(r,s),d=i.dt||1/60;u8(e.content,_8);let f=a.flow;a.flow=u*c/Math.max(d,.001),T8(e,a,u*c,d),a.flow=f,o.moved=u,a.p=0,e.dmg=Math.min(1,e.dmg+.01*u*(1+4*(a.R/.35))),e.react=Math.min(1,e.react+.05*u);let p=a.plugRem>.02?a.plugRem<=1e-4:u>=s-1e-6||l8(e.content)<.03*Math.max(e.Vf0,.05);return a.plugRem<=1e-4&&(a.plugRem=0,a.plugLen=0),p&&(o.freed=!0,e.events.push({type:`plugOut`,lesion:e.id})),e.dirty=!0,o}function sx(e,t){let n=e.spec,r=e.vis,i=e.cav,a=l8(e.content),o=Q(a/Math.max(e.Vf0,.02),0,1.2),s=i.a;r.dome=e.H,r.domeRad=s;let c=.35+.65*Q(o);r.bump=n.bump.H*c*(1+.35*e.swell)+.35*e.swell*Math.min(1,s/3),r.bumpRad=n.bump.rad;let l=Q(1-o);if(r.crater=e.capOpen||e.drained?l*Math.min(.28,.1+.05*s)*(n.depth>.3?1:.5):0,r.craterRad=s*.85,n.type===`comedoneOpen`||n.type===`filament`){let t=e.exits[0];r.crater=0,t&&(r.holeOpen=+(t.plugRem===0&&t.extruded>.2))}let u=e.inflam;r.erythema=Q(.1+.9*u+.5*e.react)*(.5+.5*n.vasc),r.edema=Q(.8*u*(.4+.6*Q(o))+.6*e.swell),r.bruiseFresh=Q(e.bruise),r.bruiseOld=0,r.haloRad=n.halo*(1+.45*e.swell);let d=Math.max(a,1e-9),f=Q((e.content.pus+.35*e.content.serum)/d),p=Q(e.content.blood/d),m=Q(1-e.tEff/Math.max(n.cap.t,.001)*.6-(n.hasCap?0:.25));r.capThin=n.hasCap?Q(.25+.55*(1-n.cap.t/.2)+.35*(e.H/Math.max(s,.5))+.25*e.capD):Q(.1+.5*m*(n.depth<.6?1:.2)),r.content=Q(Q(o)*(n.hasCap?.35+.65*n.ripe:n.depth<.7?.6:.12)*(1-.5*$(.25,.9,n.depth))),r.pus=f,r.blood=p;let h=0,g=0,_=e.exits[0];if(_&&_.kind===`pore`){g=_.R;let t=Q(a/Math.max(e.Vf0,.02));h=_.oxid*Q(1-_.extruded/(.6+1.4*_.R))*$(.02,.2,t),(n.type===`pustule`||n.type===`epidermoid`||n.type===`comedoneOpen`||n.type===`filament`||n.type===`hyperplasia`)&&(r.plugX=_.x,r.plugY=_.y)}r.plug=h,r.plugRad=g,r.scab=e.wound.scab,r.abrasion=e.wound.open?Q(.55+.4*(1-e.wound.clot))*(1-.8*e.wound.scab):0,r.abrasionRad=e.capOpen||e.exits.some(e=>e.kind===`track`)?s*.9:Math.max(.25,(_?_.R:.25)*1.6)}var cx=e=>Math.round(Q(e)*255),lx=[`dome`,`bump`,`crater`,`erythema`,`edema`,`bruiseFresh`,`content`,`pus`,`blood`,`capThin`,`plug`,`scab`,`abrasion`],ux={dome:.004,bump:.01,crater:.01,erythema:.01,edema:.01,bruiseFresh:.01,content:.01,pus:.01,blood:.01,capThin:.01,plug:.01,scab:.01,abrasion:.01};function dx({maps:e,layers:t,marks:n=null}){let r=t.lesion,i=e.dynCpu,a=new Map;function o(e){let t=a.get(e.id),n=e.vis;if(!t)return!0;for(let e of lx)if(Math.abs(n[e]-t[e])>ux[e])return!0;return!1}return{paint:function(s,c=!1){return!c&&!o(s)?!1:(function(e){let n=e.vis,i=Math.max(n.domeRad,n.bumpRad,n.craterRad)*1.04+.1,a=e.mmU*.5,o=e.mmV*.5,s=e.u*2048,c=e.v*2048,l=Math.ceil(i/a)+1,u=Math.ceil(i/o)+1,d=Math.max(0,Math.floor(s-l)),f=Math.min(2047,Math.ceil(s+l)),p=Math.max(0,Math.floor(c-u)),m=Math.min(2047,Math.ceil(c+u)),h=Math.max(n.domeRad,.05),g=Math.max(n.bumpRad,.05),_=Math.max(n.craterRad,.05);for(let e=p;e<=m;e++){let t=(e+.5-c)*o,i=e*2048;for(let e=d;e<=f;e++){let o=(e+.5-s)*a,c=o*o+t*t,l=0;if(c<h*h&&n.dome>1e-4){let e=1-c/(h*h);l+=n.dome*e*e}if(c<g*g&&n.bump>1e-4){let e=1-c/(g*g);l+=n.bump*e*e}if(c<_*_&&n.crater>1e-4){let e=1-c/(_*_);l-=n.crater*e*e}r[i+e]=l}}t.markRect(d,p,f+1,m+1)}(s),function(t){let r=t.vis,a=t.mmU,o=t.mmV,s=t.u*1024,c=t.v*1024,l=Math.max(r.haloRad,.3),u=Math.max(r.domeRad,.2),d=l*1.05,f=Math.ceil(d/a)+1,p=Math.ceil(d/o)+1,m=Math.max(0,Math.floor(s-f)),h=Math.min(1023,Math.ceil(s+f)),g=Math.max(0,Math.floor(c-p)),_=Math.min(1023,Math.ceil(c+p)),v=t._harm||=function(e){let t=t=>(Math.sin(e*12.9898+t*78.233)*43758.5453%1+1)%1;return[t(1)*6.283,t(2)*6.283,t(3)*6.283]}(t.id);t.exits[0];let y=function(e,t,n,r,i){let a=t*(e.ex[0]*e.tu[0]+e.ex[1]*e.tu[1]+e.ex[2]*e.tu[2])+n*(e.ey[0]*e.tu[0]+e.ey[1]*e.tu[1]+e.ey[2]*e.tu[2]),o=t*(e.ex[0]*e.tv[0]+e.ex[1]*e.tv[1]+e.ex[2]*e.tv[2])+n*(e.ey[0]*e.tv[0]+e.ey[1]*e.tv[1]+e.ey[2]*e.tv[2]);return[a/r,o/i]}(t,r.plugX||0,r.plugY||0,a,o),b=s+y[0],x=c+y[1],S=Math.max(r.plugRad,.08)*1.25,C=Math.max(r.abrasionRad,.15),w=i[0],T=i[1],E=i[2],D=i[3],O=u*1.08;for(let e=g;e<=_;e++){let t=(e+.5-c)*o;for(let i=m;i<=h;i++){let c=(i+.5-s)*a,d=Math.sqrt(c*c+t*t),f=(e*1024+i)*4,p=Math.atan2(t,c),m=1+.12*Math.sin(2*p+v[0])+.09*Math.sin(3*p+v[1])+.06*Math.sin(5*p+v[2]),h=1-$(.2,1,d/l),g=cx(r.erythema*h*h),_=g;if(n){n.eryL[f>>2]=g;let e=cx(n.layer[f>>2]);e>_&&(_=e)}w[f]=_;let y=1-$(.1,.95,d/(.9*l*m));w[f+1]=cx(r.bruiseFresh*y),w[f+2]=0,w[f+3]=cx(r.edema*(1-$(.35,1,d/(1.3*Math.max(r.bumpRad,u)))));let k=1-$(.7,1,d/O),A=1-Math.min(1,d/O)**4;T[f]=cx(r.content*A*k),T[f+1]=cx(r.pus*k),T[f+2]=cx(r.blood*k),T[f+3]=cx(r.capThin*(1-.45*(d/O)**2)*k);let j=Math.hypot((i+.5-b)*a,(e+.5-x)*o);E[f]=cx(r.plug*(1-$(.55*S,S,j)));let M=d/(C*m),N=1-$(.7,1,M);E[f+1]=cx(r.scab*N),D[f+2]=cx(r.abrasion*(1-$(.55,1,M)))}}for(let t=0;t<4;t++)e.commitDyn(t,m,g,h+1,_+1)}(s),function(e){let t=a.get(e.id)||{};for(let n of lx)t[n]=e.vis[n];a.set(e.id,t)}(s),!0)},clear:function(){r.fill(0),a.clear()},changed:o}}var fx=1024,px=fx/16;function mx({maps:e,surface:t}){let n=new Float32Array(fx*fx),r=new Uint8Array(fx*fx),i=e.dynCpu[0],a=new Uint8Array(4096),o=0;function s(t,a,o,s){t=Math.max(0,t),a=Math.max(0,a),o=Math.min(1023,o),s=Math.min(1023,s);for(let e=a;e<=s;e++)for(let a=t;a<=o;a++){let t=e*fx+a,o=Math.round(Math.min(1,n[t])*255),s=r[t];i[t*4]=o>s?o:s}e.commitDyn(0,t,a,o+1,s+1)}return{layer:n,eryL:r,press:function(e,r){if(e.kind===`point`||e.F<.4)return;let i=t.frame(e.u,e.v);if(!i)return;let o=e.kind===`ring`,c=o?e.a+2*e.b+.6:Math.max(e.a,e.b)*1.25,l=i.mmU||e.mmU,u=i.mmV||e.mmV,d=e.u*fx,f=e.v*fx,p=Math.ceil(c/l)+1,m=Math.ceil(c/u)+1,h=Math.max(0,Math.floor(d-p)),g=Math.min(1023,Math.ceil(d+p)),_=Math.max(0,Math.floor(f-m)),v=Math.min(1023,Math.ceil(f+m)),y=.3*Math.min(1.5,e.F/4)*r;for(let t=_;t<=v;t++){let r=(t+.5-f)*u;for(let a=h;a<=g;a++){let s=(a+.5-d)*l,c=s*i.tux+r*i.tvx,u=s*i.tuy+r*i.tvy,f=s*i.tuz+r*i.tvz,p=c*e.ex[0]+u*e.ex[1]+f*e.ex[2],m=c*e.ey[0]+u*e.ey[1]+f*e.ey[2],h;if((h=o?Math.abs(Math.hypot(p,m)-e.a)/(1.6*e.b+.3):Math.hypot(p/e.a,m/e.b))>=1)continue;let g=1-h,_=g*g*(3-2*g),v=t*fx+a,b=n[v]+y*_;n[v]=b>.72?.72:b}}for(let e=Math.floor(_/16);e<=Math.floor(v/16);e++)for(let t=Math.floor(h/16);t<=Math.floor(g/16);t++)a[e*px+t]=1;s(h,_,g,v)},step:function(e){if((o+=e)<.25)return;let t=Math.exp(-o/45);o=0;for(let e=0;e<a.length;e++){if(!a[e])continue;let r=e%px,i=e/px|0,o=0;for(let e=i*16;e<i*16+16;e++)for(let i=r*16;i<r*16+16;i++){let r=e*fx+i,a=n[r];a<=0||((a*=t)<.004&&(a=0),n[r]=a,a>o&&(o=a))}s(r*16,i*16,r*16+16-1,i*16+16-1),o===0&&(a[e]=0)}},reset:function(){n.fill(0),r.fill(0),a.fill(0),o=0},compose:s}}var hx=1024,gx=hx/16,_x={[s8.SEBUM]:3,[s8.PUS]:1,[s8.BLOOD]:2,[s8.SERUM]:0,[s8.WATER]:0},vx=[0,85,170,255],yx=[1/18,1/80,1/38,.0025],bx=[.012,.012,.012,.006],xx=e=>Math.max(0,Math.min(255,Math.round(e*255)));function Sx({maps:e,surface:t}){let n=new Float32Array(hx*hx),r=new Uint8Array(hx*hx),i=e.dynCpu[2],a=new Uint8Array(4096),o=new Uint8Array(4096),s=0;function c(e){let t=n[e];i[e*4+2]=xx(t),i[e*4+3]=t>.004?vx[r[e]]:0}function l(t){let n=t%gx,r=t/gx|0;e.commitDyn(2,n*16,r*16,n*16+16,r*16+16)}function u(){for(let e=0;e<o.length;e++)o[e]&&(o[e]=0,l(e))}return{th:n,cat:r,stamp:function(e,i,s,l,u){if(!(l>.004))return;let d=t.frame(e,i);if(!d)return;let f=d.mmU||.24,p=d.mmV||.24,m=Math.min(4,Math.max(.1,s)),h=e*hx,g=i*hx,_=m/f,v=m/p,y=Math.max(0,Math.floor(h-_-1)),b=Math.min(1023,Math.ceil(h+_+1)),x=Math.max(0,Math.floor(g-v-1)),S=Math.min(1023,Math.ceil(g+v+1)),C=_x[u]??0;for(let e=x;e<=S;e++){let t=(e+.5-g)/v;for(let i=y;i<=b;i++){let a=(i+.5-h)/_,o=Math.sqrt(a*a+t*t);if(o>=1.15)continue;let s=l*(1-$(.45,1,o)),u=e*hx+i;s>n[u]&&(n[u]=s,r[u]=C,c(u))}}for(let e=Math.floor(x/16);e<=Math.floor(S/16);e++)for(let t=Math.floor(y/16);t<=Math.floor(b/16);t++)a[e*gx+t]=1,o[e*gx+t]=1},wipe:function(e,r,i,s,l){let u=t.frame(e,r);if(!u)return 0;let d=u.mmU||.24,f=u.mmV||.24,p=e*hx,m=r*hx,h=i/d,g=i/f,_=Math.max(0,Math.floor(p-h-1)),v=Math.min(1023,Math.ceil(p+h+1)),y=Math.max(0,Math.floor(m-g-1)),b=Math.min(1023,Math.ceil(m+g+1)),x=0,S=4*s*l;for(let e=y;e<=b;e++){let t=(e+.5-m)/g;for(let r=_;r<=v;r++){let i=(r+.5-p)/h,a=Math.sqrt(i*i+t*t);if(a>=1)continue;let o=e*hx+r,s=n[o];if(s<=0)continue;let l=Math.exp(-S*(1-.6*$(.5,1,a))),u=s*l<.01?0:s*l;x+=s-u,n[o]=u,c(o)}}if(x>0)for(let e=Math.floor(y/16);e<=Math.floor(b/16);e++)for(let t=Math.floor(_/16);t<=Math.floor(v/16);t++)a[e*gx+t]=1,o[e*gx+t]=1;return x},step:function(e){if((s+=e)<.25){u();return}let t=s;s=0;for(let e=0;e<a.length;e++){if(!a[e])continue;let i=e%gx,s=e/gx|0,l=!1;for(let e=s*16;e<s*16+16;e++)for(let a=i*16;a<i*16+16;a++){let i=e*hx+a,o=n[i];if(o<=0)continue;let s=r[i],u=o*Math.exp(-yx[s]*t)-bx[s]*t;u<.01&&(u=0),n[i]=u,c(i),u>0&&(l=!0)}o[e]=1,l||(a[e]=0)}u()},reset:function(){n.fill(0),r.fill(0),a.fill(0),o.fill(0),s=0}}}var Cx=Math.PI;function wx(e,t,n,r=1500){let i=e.a,a=e.cap.t,o=r*a*a*a/11;e.kc=4*t/(i*i)+64*o/i**4,e.kc3=8/3*n/i**4}function Tx(e,t,n,r){return{type:e,a:t,depth:.4,hasCap:!1,V0:.1,Cw:.001,Cc:.01,Vsq:.09,kc:3,kc3:1,cap:{t:.1,uts:400},popP:1e9,content:{keratin:0,sebum:0,pus:0,blood:0,serum:0},capsule:null,pore:null,solid:null,weak:{x:n.normal(0,.15*t),y:n.normal(0,.15*t)},kappa:.6,sigmaM:.8,rupP:90,inflam:.2,vasc:Q(r.vascular*.8+.1,0,1),tender:.2,bump:{H:0,rad:t*1.4},swell:0,squeezable:!0,ripe:.5,pRest:0,halo:t*2.2}}function Ex(e,t,n){e.Ks=t,e.Kc=n,e.Cw=e.V0/t,e.Cc=e.V0/n,e.Vsq=.92*e.V0}function e5(e,t){if(e.popP<1e8){e.cap.uts=function(e,t){let n=Eb(t,e.kc,e.kc3),r=e.cap.t/(1+n/e.a*(n/e.a));return i8(t,e.a,n,r)}(e,e.popP);let t=1.6*e8(e.a,Eb(1.3*e.popP,e.kc,e.kc3));e.V0<t&&(e.V0=t,Ex(e,e.Ks,e.Kc))}let n={V0:e.V0,Cw:e.Cw,Cc:e.Cc,Vsq:e.Vsq,hasCap:e.hasCap,a:e.a,kc:e.kc,kc3:e.kc3};e.Vf0=n8(e.pRest,n,0,0);for(let n of Object.keys(t))e.content[n]=e.Vf0*t[n];return e}var t5=(e,t,n,r,i)=>Q(e.logNormal(t,n),r,i),n5={comedoneOpen:{label:`Открытый комедон`,density:e=>e.gland/900*(.4+.9*e.pore)*e.ok*(e.region===`noseTip`?2.2:e.region===`noseDorsum`?1.6:e.region===`chin`?1.4:1),make(e,t){let n=e.range(.18,.5),r=e.range(1.4,3.4),i=Tx(`comedoneOpen`,n+.3,e,t);i.depth=r*.5,i.pore={R:n,L:r,x:0,y:0,open:!0,oxid:e.range(.55,1),tauMul:t5(e,1,.4,.5,2.4)},i.V0=Cx*n*n*r*e.range(1,1.5),Ex(i,e.range(80,160),e.range(10,24)),i.kappa=.62,i.sigmaM=.4+.5*i.depth,i.rupP=t5(e,110,.3,55,220),i.inflam=e.range(0,.1),i.tender=.1,i.halo=n*3.2;let a=e.range(.55,.8);return e5(i,{keratin:a,sebum:1-a})}},comedoneClosed:{label:`Закрытый комедон`,density:e=>e.gland/900*(.5+.8*e.oil)*e.ok*(e.region===`forehead`?1.5:e.region===`chin`?1.3:e.region===`cheek`?.9:.8),make(e,t){let n=e.range(.35,1.1),r=Tx(`comedoneClosed`,n,e,t);r.hasCap=!0,r.depth=e.range(.25,.6),r.cap={t:e.range(.15,.3),uts:1},wx(r,e.range(3,8),e.range(220,420)),r.V0=Cx*n*n*e.range(.5,.9),Ex(r,e.range(80,150),e.range(12,30)),r.pRest=e.range(.1,.6),r.bump={H:e.range(.1,.26)*(.55+n),rad:n*1.3},r.ripe=.85,r.popP=t5(e,75,.35,35,160),r.kappa=.6,r.sigmaM=.4+.6*r.depth,r.rupP=t5(e,70,.3,35,140),r.inflam=e.range(0,.1),r.tender=.1,r.halo=n*1.8;let i=e.range(.5,.75);return e5(r,{keratin:i,sebum:1-i})}},papule:{label:`Папула`,density:e=>e.gland/900*e.ok*(.6+.6*e.vascular),make(e,t){let n=e.range(1.1,3),r=Tx(`papule`,n,e,t);return r.squeezable=!1,r.depth=e.range(.8,1.6),r.V0=e.range(.4,2.2),Ex(r,e.range(60,120),e.range(30,60)),r.pRest=.4,r.bump={H:e.range(.5,1.1)*(n/2),rad:n*1.15},r.inflam=e.range(.55,.9),r.tender=e.range(.5,.8),r.rupP=t5(e,200,.2,130,400),r.kappa=.7,r.sigmaM=.5+.6*r.depth,r.halo=n*2.6,e5(r,{keratin:0,sebum:0,pus:0,blood:0,serum:1})}},pustule:{label:`Пустула`,density:e=>e.gland/900*e.ok*(.5+.7*e.oil)*(e.region===`cheek`?1.3:e.region===`chin`?1.4:e.region===`jaw`?1.2:1),make(e,t){let n=Q(e.logNormal(1.5,.26),.85,2.6),r=e.range(.15,1),i=Tx(`pustule`,n,e,t);i.hasCap=!0,i.ripe=r,i.depth=e.range(.35,.8),i.cap={t:p1(.15,.07,r),uts:1},wx(i,e.range(.8,2),e.range(45,110),800),i.V0=e8(n,1)*e.range(.3,.8),Ex(i,e.range(70,140),e.range(8,20)),i.pRest=p1(.3,1.4,r),i.popP=p1(30,9,r)*e.range(.85,1.2),i.kappa=.58,i.sigmaM=.5+.5*i.depth,i.rupP=t5(e,80,.25,45,150),i.inflam=p1(.5,.9,r),i.tender=e.range(.5,.85),i.halo=n*e.range(2,3),i.pore={R:e.range(.04,.08),L:e.range(1,2),x:0,y:0,open:!1,oxid:0,tauMul:3,plug:.8};let a=e.range(0,.1),o=e.range(0,.1);return e5(i,{pus:1-a-o,blood:a,serum:o})}},nodule:{label:`Узел`,density:e=>e.gland/900*e.ok*(e.region===`jaw`?2:e.region===`chin`?1.5:e.region===`cheek`?1:.3),make(e,t){let n=e.range(3,7),r=Tx(`nodule`,n,e,t);return r.squeezable=!1,r.depth=e.range(2.5,5),r.V0=4/3*Cx*(n*.55)**3*e.range(.4,.8),Ex(r,e.range(60,120),e.range(25,50)),r.pRest=.6,r.bump={H:e.range(.9,2.2),rad:n*1.05},r.rupP=t5(e,70,.3,35,140),r.capsule={uts:r.rupP},r.kappa=.8,r.sigmaM=1.2+.5*r.depth,r.inflam=e.range(.7,1),r.tender=e.range(.8,1),r.halo=n*2,e5(r,{pus:.5,serum:.3,keratin:.2})}},cyst:{label:`Киста`,density:e=>e.gland/900*e.ok*(e.region===`jaw`?1.8:e.region===`cheek`?1.3:e.region===`chin`?1.2:.25),make(e,t){let n=e.range(5,11),r=Tx(`cyst`,n,e,t);r.squeezable=!1,r.depth=e.range(3,6),r.V0=4/3*Cx*(n*.6)**3*e.range(.3,.6),Ex(r,e.range(50,100),e.range(18,40)),r.pRest=1,r.bump={H:e.range(1.2,3),rad:n*1.15},r.rupP=t5(e,38,.35,16,80),r.capsule={uts:r.rupP},r.kappa=.85,r.sigmaM=1.5+.5*r.depth,r.inflam=e.range(.2,.6),r.tender=e.range(.5,.9),r.halo=n*1.6;let i=e.range(.2,.5);return e5(r,{keratin:i,sebum:.35,pus:.65-i})}},milium:{label:`Милиум`,density:e=>(e.region===`periorbital`?3:e.region===`eyelid`?1:e.region===`cheek`?1.3:e.region===`temple`?.8:.4)*e.ok*.6,make(e,t){let n=e.range(.35,.95),r=Tx(`milium`,n+.15,e,t);return r.hasCap=!0,r.solid={kind:`pearl`,r:n,L:n*2},r.depth=e.range(.25,.5),r.cap={t:e.range(.1,.18),uts:1},wx(r,10,e.range(300,600)),r.V0=4/3*Cx*n*n*n*1.05,Ex(r,200,80),r.pRest=.1,r.popP=t5(e,260,.3,160,600),r.bump={H:e.range(.16,.36)*(.6+n),rad:n*1.35},r.ripe=.9,r.kappa=.5,r.sigmaM=.5,r.rupP=400,r.inflam=0,r.tender=.05,r.halo=n*1.2,e5(r,{keratin:.98,sebum:.02})}},filament:{label:`Сальная нить`,density:e=>e.gland/900*(.2+e.pore)*e.ok*(e.region===`noseTip`?3:e.region===`noseDorsum`?2.2:e.region===`chin`?1.5:.4),make(e,t){let n=e.range(.12,.28),r=e.range(1,2.2),i=Tx(`filament`,n+.2,e,t);return i.pore={R:n,L:r,x:0,y:0,open:!0,oxid:e.range(0,.25),tauMul:e.range(.12,.4)},i.V0=Cx*n*n*r*1.1,Ex(i,120,20),i.kappa=.6,i.sigmaM=.4+.3*r,i.rupP=150,i.inflam=0,i.tender=.05,i.halo=n*3,e5(i,{keratin:.12,sebum:.88})}},ingrown:{label:`Вросший волос`,density:e=>e.vellus*e.ok*(e.region===`jaw`?2.2:e.region===`chin`?1.8:e.region===`neck`?1.6:e.region===`upperLipSkin`?1.2:.15),make(e,t){let n=e.range(1,2.2),r=Tx(`ingrown`,n,e,t);return r.squeezable=!1,r.depth=e.range(.4,.9),r.V0=e.range(.2,.8),Ex(r,80,30),r.pRest=.2,r.bump={H:e.range(.4,.9),rad:n},r.solid={kind:`hair`,r:.035,L:e.range(3,7),x:e.range(-.4,.4),y:e.range(-.4,.4),freed:!1},r.inflam=e.range(.5,.85),r.tender=e.range(.45,.8),r.rupP=220,r.kappa=.7,r.sigmaM=.7,r.halo=n*2.4,e5(r,{keratin:0,sebum:0,pus:.5,blood:0,serum:.5})}},furuncle:{label:`Фурункул`,density:e=>e.gland/900*e.ok*(e.region===`neck`?1.8:e.region===`jaw`?1.3:e.region===`cheek`?.7:.35)*.18,make(e,t){let n=e.range(3.5,6.5),r=e.range(.25,1),i=Tx(`furuncle`,n,e,t);return i.hasCap=!0,i.ripe=r,i.depth=e.range(1.5,3),i.cap={t:p1(.3,.15,r),uts:1},wx(i,e.range(2,5),e.range(300,550),900),i.V0=e8(n,1)*e.range(.6,1.2),Ex(i,e.range(60,110),e.range(10,24)),i.pRest=p1(1,4,r),i.popP=p1(65,22,r)*e.range(.85,1.2),i.rupP=t5(e,100,.25,60,190),i.capsule={uts:i.rupP},i.solid={kind:`core`,r:e.range(.9,1.5),L:e.range(3,5.5)},i.kappa=.75,i.sigmaM=1+.5*i.depth,i.bump={H:e.range(1.2,2.4),rad:n*1.1},i.inflam=e.range(.85,1),i.tender=1,i.halo=n*2.4,i.vasc=.85,e5(i,{pus:.75,blood:.12,serum:.13})}},epidermoid:{label:`Киста с точкой`,density:e=>e.gland/900*e.ok*(e.region===`cheek`?.7:e.region===`jaw`||e.region===`neck`?.9:e.region===`temple`?.7:.25)*.22,make(e,t){let n=e.range(3,8),r=Tx(`epidermoid`,n,e,t);r.hasCap=!0,r.depth=e.range(1.5,3.5),r.cap={t:e.range(.3,.5),uts:1},wx(r,e.range(4,12),e.range(500,900)),r.V0=e8(n,1)*e.range(1.2,3),Ex(r,e.range(60,120),e.range(15,35)),r.pRest=e.range(.5,1.5),r.popP=t5(e,150,.25,90,300),r.rupP=t5(e,42,.35,20,110),r.capsule={uts:r.rupP},r.pore={R:e.range(.25,.55),L:e.range(1.5,3.2),x:e.normal(0,.1*n),y:e.normal(0,.1*n),open:!0,oxid:e.range(.2,.7),tauMul:t5(e,1.3,.45,.5,3),plug:1},r.kappa=.8,r.sigmaM=1+.5*r.depth,r.bump={H:e.range(.4,1),rad:n*1.05},r.inflam=e.range(.05,.3),r.tender=.3,r.halo=n*1.4;let i=e.range(.6,.85);return e5(r,{keratin:i,sebum:1-i})}},angioma:{label:`Ангиома`,density:e=>e.vascular*e.ok*.12*(e.region===`forehead`||e.region===`cheek`?1.2:.8),make(e,t){let n=e.range(.5,1.8),r=Tx(`angioma`,n,e,t);return r.squeezable=!1,r.depth=.3,r.V0=Cx*n*n*.4,Ex(r,60,20),r.pRest=.5,r.bump={H:e.range(.2,.7),rad:n*.9},r.inflam=0,r.tender=.05,r.vasc=1,r.rupP=t5(e,110,.3,60,220),r.kappa=.5,r.sigmaM=.5,r.halo=n*1.1,r.angioma=!0,e5(r,{keratin:0,sebum:0,pus:0,blood:1,serum:0})}},hyperplasia:{label:`Сальная гиперплазия`,density:e=>e.gland/900*e.ok*(e.region===`forehead`?1.5:e.region===`cheek`||e.region===`noseDorsum`?1:.3)*.2,make(e,t){let n=e.range(.9,1.9),r=Tx(`hyperplasia`,n,e,t);return r.squeezable=!1,r.depth=.6,r.V0=Cx*n*n*.5,Ex(r,100,40),r.pRest=.1,r.bump={H:e.range(.35,.8),rad:n},r.pore={R:.2,L:1.2,x:0,y:0,open:!0,oxid:0,tauMul:30,plug:1},r.inflam=.05,r.tender=.1,r.rupP=150,r.kappa=.5,r.sigmaM=.8,r.halo=n*1.3,e5(r,{keratin:0,sebum:1,pus:0,blood:0,serum:0})}}},r5=Object.keys(n5);function i5(e,t,n,r=0){let i=0,a=1,o=0,s=i*e+a*t+o*n,c=[i-s*e,a-s*t,o-s*n],l=Math.hypot(c[0],c[1],c[2]);l<1e-4&&(i=1,o=a=0,s=e,c=[1-s*e,-s*t,-s*n],l=Math.hypot(c[0],c[1],c[2])),c=[c[0]/l,c[1]/l,c[2]/l];let u=[c[1]*n-c[2]*t,c[2]*e-c[0]*n,c[0]*t-c[1]*e],d=Math.cos(r),f=Math.sin(r);return{ex:[d*u[0]+f*c[0],d*u[1]+f*c[1],d*u[2]+f*c[2]],ey:[-f*u[0]+d*c[0],-f*u[1]+d*c[1],-f*u[2]+d*c[2]],n:[e,t,n]}}function a5(e,t,n,r,i,a){let o=i5(t.nx,t.ny,t.nz,n),s=t.x,c=t.y,l=t.z,u=t.nx,d=t.ny,f=t.nz,p=t.u,m=t.v;if(r||i){let t=s+o.ex[0]*r+o.ey[0]*i,n=c+o.ex[1]*r+o.ey[1]*i,a=l+o.ex[2]*r+o.ey[2]*i,h=e.nearestPoint(t,n,a,6);h?(s=h.x,c=h.y,l=h.z,u=h.nx,d=h.ny,f=h.nz,p=h.u,m=h.v):(s=t,c=n,l=a)}let h=i5(u,d,f,n),g=e.frame(p,m)||{mmU:.24,mmV:.24};return{kind:a.kind,a:a.a,b:a.b??a.a,F:a.F,reach:a.reach||3,x:s,y:c,z:l,ex:h.ex,ey:h.ey,n:h.n,u:p,v:m,mmU:g.mmU,mmV:g.mmV}}var o5={mixed:{label:`Смешанная`,mix:{comedoneOpen:1,comedoneClosed:1,papule:.9,pustule:.9,nodule:.25,cyst:.08,milium:.5,filament:.8,ingrown:.3,furuncle:.05,epidermoid:.12,angioma:.2,hyperplasia:.2},count:42},blackheads:{label:`Комедоны`,mix:{comedoneOpen:3,comedoneClosed:1.6,papule:.3,pustule:.2,filament:2,milium:.6,hyperplasia:.3},count:55},inflamed:{label:`Воспалённая`,mix:{pustule:2.5,papule:2,nodule:.9,comedoneClosed:.8,comedoneOpen:.5,cyst:.2,furuncle:.1,ingrown:.4},count:38},cystic:{label:`Кистозная`,mix:{nodule:1.6,cyst:.7,pustule:.8,papule:.8,epidermoid:.3,furuncle:.15,comedoneClosed:.4},count:26}};function s5(e,t,n=400){let r=e.size,i=e.mask;for(let e=0;e<n;e++){let e=t.int(r),n=t.int(r),a=n*r+e;if(i[a])return{x:e,y:n,k:a}}return null}function c5(e,t,n,r){let i=e.size,a=e.mask,o=Math.max(2,Math.ceil(r));for(let e=0;e<8;e++){let r=e*Math.PI/4,s=Math.round(t+Math.cos(r)*o),c=Math.round(n+Math.sin(r)*o);if(s<0||c<0||s>=i||c>=i||!a[c*i+s])return!1}return!0}var l5=(e,t)=>1.1*(e.cav.a+t.cav.a)+.35*(e.spec.halo+t.spec.halo)*.5+.8;function u5({surface:e,tissue:t,seed:n=1,profile:r=`mixed`,count:i,keepOut:a=[]}){let o=new ny(n*7919+13),s=o5[r]||o5.mixed,c=i??s.count,l=[],u=e.size,d=0;for(;l.length<c&&d++<c*40;){let n=[];for(let r=0;r<24;r++){let r=s5(e,o);if(!r)continue;let i=(r.x+.5)/u,c=(r.y+.5)/u,l=e.frame(i,c);if(!l||l.cover<.99)continue;let d=t.props(l.x,l.y,l.z);if(d.ok<.2||!c5(e,r.x,r.y,3.5/Math.max(.1,l.mmU)))continue;let f=!1;for(let e of a)if(Math.hypot(l.x-e.x,l.y-e.y,l.z-e.z)<e.r){f=!0;break}if(f)continue;let p={},m=0;for(let e of r5){let t=s.mix[e]||0,n=t>0?n5[e].density(d)*t:0;p[e]=Math.max(0,n),m+=p[e]}m<=0||n.push({fr:l,p:d,w:p,sum:m,u:i,v:c})}if(!n.length)continue;let r=o.weighted(n,e=>e.sum),i=o.weighted(r5,e=>r.w[e]),c=n5[i].make(o,r.p),{fr:d}=r,f=i5(d.nx,d.ny,d.nz,0),p={type:i,spec:c,cav:{a:c.a},place:{x:d.x,y:d.y,z:d.z,nx:d.nx,ny:d.ny,nz:d.nz,ex:f.ex,ey:f.ey,tu:[d.tux,d.tuy,d.tuz],tv:[d.tvx,d.tvy,d.tvz],u:r.u,v:r.v,mmU:d.mmU,mmV:d.mmV,region:r.p.region}};if(!c5(e,Math.round(r.u*u),Math.round(r.v*u),(c.halo*.8+.5)/Math.max(.1,d.mmU)))continue;let m=!0;for(let e of l)if(Math.hypot(e.place.x-p.place.x,e.place.y-p.place.y,e.place.z-p.place.z)<l5(e,p)){m=!1;break}m&&l.push(p)}return l}var d5=Math.PI;function f5(e,t){let n=Math.sin(t),r=Math.cos(t);return n<1e-4?0:d5*e*e*e*(2+r)*(1-r)*(1-r)/(3*n*n*n)}function p5(e,t){let n=Math.sin(t),r=Math.cos(t);return Math.cbrt(3*e*n*n*n/(d5*(2+r)*(1-r)*(1-r)))}function m5(e,t){let n=.06,r=3;for(let i=0;i<22;i++){let i=.5*(n+r);f5(t,i)<e?n=i:r=i}return .5*(n+r)}var h5={0:.8,1:.9,2:.6,3:.4,4:.3},g5={0:2.5,1:1.4,2:.25,3:.08,4:.05},_5={0:3,1:4,2:30,3:60,4:120},v5={0:1.2,1:.9,2:.2,3:.1,4:.06},y5={0:25e-5,1:.0025,2:.0022,3:.003,4:.012},b5={0:.92,1:1.03,2:1.06,3:1,4:.95},x5={0:.032,1:.05,2:.055,3:.06,4:.07};function S5({surface:e,maps:t,rng:n,recline:r=38*Math.PI/180,onFilm:i}){let a=t.height.cpu,o=2048,s=[0,-Math.cos(r)*9810,-Math.sin(r)*9810],c={count:0,data:new Float32Array(5760)},l=new Float32Array(360),u=new Float32Array(360),d=new Uint8Array(360),f=new Int32Array(360).fill(-1),p={count:0,data:new Float32Array(7200)},m=new Float32Array(2700),h={count:0,headers:new Float32Array(384),beadCount:0,beads:new Float32Array(16896)},g=[],_={x:0,y:0,z:0,nx:0,ny:0,nz:1,cover:0},v={emitted:0,absorbed:0,wiped:0,dropped:0,lastKind:2};function y(e,t){let n=e*o-.5,r=t*o-.5,i=Math.max(0,Math.min(2046,Math.floor(n))),s=Math.max(0,Math.min(2046,Math.floor(r))),c=Q(n-i),l=Q(r-s),u=s*o+i;return a[u]*(1-c)*(1-l)+a[u+1]*c*(1-l)+a[u+o]*(1-c)*l+a[u+o+1]*c*l}function b(t,n,r){if(!e.sample(t,n,_))return!1;let i=y(t,n);return r.x=_.x+_.nx*i,r.y=_.y+_.ny*i,r.z=_.z+_.nz*i,r.nx=_.nx,r.ny=_.ny,r.nz=_.nz,!0}let x={x:0,y:0,z:0,nx:0,ny:0,nz:1};function S(e){return e*16}function C(e){let t=S(e),n=c.data;return b(l[e],u[e],x)?(n[t]=x.x,n[t+1]=x.y,n[t+2]=x.z,n[t+3]=x.nx,n[t+4]=x.ny,n[t+5]=x.nz,!0):!1}function w(e,t,n,r,i,a=-1,o=0){if(n<=1e-6)return-1;let s=c.count;if(s>=360){let e=0,t=1/0;for(let n=0;n<c.count;n++){let r=c.data[S(n)+6];r<t&&(t=r,e=n)}if(t>=n)return v.absorbed+=n,-1;T(e),s=c.count}c.count++,l[s]=e,u[s]=t,d[s]=0,f[s]=a;let p=S(s),m=c.data;return m.fill(0,p,p+16),m[p+6]=n,m[p+9]=r,m[p+10]=i,m[p+11]=o,m[p+7]=0,function(e){let t=S(e),n=c.data,r=n[t+6],i=p5(r,d8[n[t+9]|0]??.9),a=n[t+7];a>0||(a=i),n[t+7]=a,n[t+8]=m5(r,Math.max(a,.001))}(s),C(s)?s:(c.count--,-1)}function T(e){let t=c.count-1;e!==t&&(c.data.copyWithin(S(e),S(t),S(t)+16),l[e]=l[t],u[e]=u[t],d[e]=d[t],f[e]=f[t]),c.count--}function E(e,t,n,r,i,a,o,s,c){if(p.count>=900){v.dropped+=4/3*d5*o*o*o;return}let l=p.count++,u=l*8,d=p.data;d[u]=e,d[u+1]=t,d[u+2]=n,d[u+3]=o,d[u+4]=s,d[u+5]=c,d[u+6]=Math.hypot(r,i,a),d[u+7]=0,m[l*3]=r,m[l*3+1]=i,m[l*3+2]=a}function D(e){let t=p.count-1;e!==t&&(p.data.copyWithin(e*8,t*8,t*8+8),m[e*3]=m[t*3],m[e*3+1]=m[t*3+1],m[e*3+2]=m[t*3+2]),p.count--}function O(e){return{id:e.id,kind:e.kind,radius:e.radius,tint:e.tint??.43,wet:e.wet??.4,oxid:e.oxid??0,u:e.u,v:e.v,rootFrac:0,pinned:!0,n:1,ds:Math.max(.12,e.radius*.9),p:new Float32Array(132),q:new Float32Array(132),ox:new Float32Array(44),seg0:0,origin:[0,0,0],nrm:[0,0,1],age:0,length:0,stiff:e.stiff??.55,free:!1,rest:0}}function k(e){for(let t of g)if(t.id===e&&t.pinned)return t;return null}function A(e,t,n,r){let i=t*16+e.exit,a=k(i),o=e.strand>=0?e.strand:c8.HORN;if(!a){if(g.length>=48||!b(n,r,x))return;a=O({id:i,kind:o,radius:Math.max(o===c8.HAIR?.03:.07,e.radius*.97),u:n,v:r,oxid:e.oxid,stiff:o===c8.HORN?.32:o===c8.HAIR?.7:.14}),g.push(a),a.origin=[x.x,x.y,x.z],a.nrm=[x.nx,x.ny,x.nz],a.p[0]=x.x,a.p[1]=x.y,a.p[2]=x.z,a.p[3]=x.x+x.nx*.001,a.p[4]=x.y+x.ny*.001,a.p[5]=x.z+x.nz*.001,a.q.set(a.p.subarray(0,6)),a.ox[0]=.03,a.ox[1]=e.oxid,a.n=2,a.seg0=.001,a.feedTotal=e.expose?e.extruded:0,a.inserted=0}a.u=n,a.v=r;let s=e.extruded,c=Math.max(0,s-a.feedTotal);for(a.feedTotal=s,a.seg0+=c;a.seg0>=a.ds&&a.n<44;){for(let e=a.n;e>1;e--)a.p[e*3]=a.p[(e-1)*3],a.p[e*3+1]=a.p[(e-1)*3+1],a.p[e*3+2]=a.p[(e-1)*3+2],a.q[e*3]=a.q[(e-1)*3],a.q[e*3+1]=a.q[(e-1)*3+1],a.q[e*3+2]=a.q[(e-1)*3+2],a.ox[e]=a.ox[e-1];let e=a.p[6]-a.p[0],t=a.p[7]-a.p[1],n=a.p[8]-a.p[2],r=Math.hypot(e,t,n)||1;e/=r,t/=r,n/=r,a.p[3]=a.p[0]+e*.001,a.p[4]=a.p[1]+t*.001,a.p[5]=a.p[2]+n*.001,a.q[3]=a.p[3],a.q[4]=a.p[4],a.q[5]=a.p[5],a.ox[1]=a.oxid*Math.max(0,1-(a.inserted+1)/3)*.9+.03,a.inserted++,a.n++,a.seg0-=a.ds,a.seg0<.001&&(a.seg0=.001)}a.length=(a.n-2)*a.ds+a.seg0,a.n>=44&&(a.seg0=Math.min(a.seg0,a.ds))}let j=(t,n,r)=>{let i=n?n.x:0,a=n?n.y:0,o=i*(t.ex[0]*t.tu[0]+t.ex[1]*t.tu[1]+t.ex[2]*t.tu[2])+a*(t.ey[0]*t.tu[0]+t.ey[1]*t.tu[1]+t.ey[2]*t.tu[2]),s=i*(t.ex[0]*t.tv[0]+t.ex[1]*t.tv[1]+t.ex[2]*t.tv[2])+a*(t.ey[0]*t.tv[0]+t.ey[1]*t.tv[1]+t.ey[2]*t.tv[2]);return r.u=t.u+o/t.mmU/e.size,r.v=t.v+s/t.mmV/e.size,r},M={u:0,v:0};function N(e,t,r){if(!b(r.u,r.v,x))return;let i=[x.nx,x.ny,x.nz],a=0,o=1;Math.abs(i[1])>.9&&(a=1,o=0);let s=o*i[2]-0*i[1],l=0*i[0]-a*i[2],u=a*i[1]-o*i[0],p=Math.hypot(s,l,u)||1;s/=p,l/=p,u/=p;let m=i[1]*u-i[2]*l,h=i[2]*s-i[0]*u,g=i[0]*l-i[1]*s,_=Q(1.9*Math.max(.08,t.radius)*.5,.06,.55),v=4/3*d5*_**3,y=t.volume,C=0,T=Math.min(t.speed,450);for(;y>v*.4&&C<28;){let e=_*(.75+.5*n.next()),r=4/3*d5*e**3;y-=r,C++;let a=.18+.1*n.next(),o=n.next()*2*d5,c=a*Math.sqrt(n.next()),d=Math.cos(o)*c,f=Math.sin(o)*c,p=i[0]+s*d+m*f,v=i[1]+l*d+h*f,b=i[2]+u*d+g*f,S=Math.hypot(p,v,b)||1,w=T*(.7+.45*n.next()),D=.04+.05*n.next();E(x.x+i[0]*D,x.y+i[1]*D,x.z+i[2]*D,p/S*w,v/S*w,b/S*w,e,t.kind,t.mix)}if(y>1e-4){let n=e.id*16+(t.exit>=0?t.exit:15),i=-1;for(let e=0;e<c.count;e++)if(f[e]===n&&!d[e]){i=e;break}i<0?w(r.u,r.v,y,t.kind,t.mix,n,0):c.data[S(i)+6]+=y}}let P={absorbed:0},F={},I=[0,0,0],L=[0,0,0];function R(e,t){let n=e.string,r=e.n,i=e.p;if(n.t+=t,b(e.u,e.v,x)&&(e.origin[0]=x.x+x.nx*n.top,e.origin[1]=x.y+x.ny*n.top,e.origin[2]=x.z+x.nz*n.top,e.nrm[0]=x.nx,e.nrm[1]=x.ny,e.nrm[2]=x.nz),n.phase===0)n.L+=n.speed*t*(1-.35*(n.L/n.Lmax)),n.L>=n.Lmax&&(n.phase=1,n.snap=0);else if(n.snap+=t,n.snap>.4){e.dead=!0;return}let a=n.phase===1?$(0,.4,n.snap):0,o=n.L*(1-a);e.neck=n.phase===0?Q((n.L/n.Lmax)**2):1-.4*a;let c=Math.hypot(s[0],s[1],s[2])||1;L[0]=s[0]/c,L[1]=s[1]/c,L[2]=s[2]/c;let l=(.1+.14*n.snap*2.5*!!n.phase)*o,u=e.nrm[0],d=e.nrm[1],f=e.nrm[2],p=e.origin[0]+(u*.93+n.dir[0]*.35)*o,m=e.origin[1]+(d*.93+n.dir[1]*.35)*o,h=e.origin[2]+(f*.93+n.dir[2]*.35)*o;for(let t=0;t<r;t++){let n=t/(r-1),a=Math.sin(Math.PI*n)*l;i[t*3]=e.origin[0]+(p-e.origin[0])*n+L[0]*a,i[t*3+1]=e.origin[1]+(m-e.origin[1])*n+L[1]*a,i[t*3+2]=e.origin[2]+(h-e.origin[2])*n+L[2]*a;let o=(i[t*3]-e.origin[0])*u+(i[t*3+1]-e.origin[1])*d+(i[t*3+2]-e.origin[2])*f;o<.04&&t>0&&(i[t*3]+=(.04-o)*u,i[t*3+1]+=(.04-o)*d,i[t*3+2]+=(.04-o)*f)}e.length=o}return{state:{drops:c,particles:p,strands:h},ingest:function(e,t){for(let t of e.sources){let n=t.exit>=0?e.exits[t.exit]:e.exits.find(e=>e.kind!==`pore`&&e.open)||null;if(j(e,n,M),v.emitted+=t.volume,t.form===`paste`){A(t,e.id,M.u,M.v);continue}if(t.form===`jet`&&t.speed>35){N(e,t,M);continue}let r=e.id*16+(t.exit>=0?t.exit:15),i=-1;for(let e=0;e<c.count;e++)if(f[e]===r&&!d[e]){i=e;break}if(i<0)i=w(M.u,M.v,t.volume,t.kind,t.mix,r,0);else{let e=S(i),n=c.data[e+6],r=n+t.volume;c.data[e+10]=(c.data[e+10]*n+t.mix*t.volume)/r,c.data[e+6]=r,t.kind===s8.BLOOD&&c.data[e+9]!==s8.BLOOD&&n<t.volume*2&&(c.data[e+9]=s8.BLOOD)}}},expose:function(e,t,n=null){let r=e.exits[t];return r?(j(e,r,M),A({exit:t,strand:r.oxid>.12||e.content.keratin>e.content.sebum?c8.HORN:c8.SEBUM,radius:r.R,oxid:r.oxid,extruded:r.extruded,expose:!0,...n},e.id,M.u,M.v),k(e.id*16+t)):null},step:function(t){for(let e in F)F[e].age+=t;(function(t){let n=p.data;for(let r=0;r<p.count;r++){let i=r*8,a=m[r*3],o=m[r*3+1],c=m[r*3+2],l=n[i+3],u=Math.hypot(a,o,c),d=22e-5/Math.max(l,.05)*u;a+=(s[0]-d*a)*t,o+=(s[1]-d*o)*t,c+=(s[2]-d*c)*t;let f=n[i],p=n[i+1],h=n[i+2],g=f+a*t,_=p+o*t,y=h+c*t;n[i+7]+=t;let b=e.pick(f,p,h,g-f,_-p,y-h,1);if(b){let e=4/3*d5*l*l*l;w(b.u,b.v,e,n[i+4]|0,n[i+5],-1,0),D(r),r--}else n[i]=g,n[i+1]=_,n[i+2]=y,n[i+6]=u,m[r*3]=a,m[r*3+1]=o,m[r*3+2]=c,(n[i+7]>2.5||_<-400)&&(v.dropped+=4/3*d5*l*l*l,D(r),r--)}})(t),function(t){let n=c.data;for(let r=0;r<c.count;r++){let a=S(r),o=n[a+6],c=n[a+9]|0;n[a+11]+=t;let f=n[a+11];c===s8.BLOOD&&f>40&&(d[r]=1);let p=n[a+7],m=y5[c]*d5*p*p*t*(d[r]?.2:1);if(o-=m,v.absorbed+=Math.min(m,n[a+6]),o<=2e-4){T(r),r--;continue}n[a+6]=o;let h=d8[c]??.9,g=p5(o,h),_=(g5[c]??.2)*(d[r]?8:1),y=n[a+7];y+=(g-y)*(1-Math.exp(-t/_)),n[a+7]=y,n[a+8]=m5(o,Math.max(y,.001));let b=n[a+3],x=n[a+4],w=n[a+5],E=s[0]*b+s[1]*x+s[2]*w,D=s[0]-E*b,O=s[1]-E*x,k=s[2]-E*w,A=Math.hypot(D,O,k),j=b5[c]*.001*o*A*.001,M=2*Math.max(y,.05)*(x5[c]??.05)*(h5[c]??.5),N=0,P=0,F=0;if(!d[r]&&j>M&&A>1){let e=(j-M)/Math.max(1e-6,j),t=Math.min(60,(_5[c]??25)*e*Math.sqrt(y+.2));N=D/A*t,P=O/A*t,F=k/A*t}let I=1-Math.exp(-t/(v5[c]??.3)),L=n[a+12]+(N-n[a+12])*I,R=n[a+13]+(P-n[a+13])*I,ee=n[a+14]+(F-n[a+14])*I;if(L*L+R*R+ee*ee<1e-4)L=R=ee=0;else{let n=e.frame(l[r],u[r]);if(n){let a=(L*n.tux+R*n.tuy+ee*n.tuz)*t/n.mmU/e.size,s=(L*n.tvx+R*n.tvy+ee*n.tvz)*t/n.mmV/e.size;l[r]+=a,u[r]+=s,i&&i(l[r],u[r],Math.max(.12,.55*y),.06+.3*Math.min(1,o),c)}}n[a+12]=L,n[a+13]=R,n[a+14]=ee,C(r)||(T(r),r--)}{let e=c.data;for(let t=0;t<c.count;t++){let n=S(t);for(let r=t+1;r<c.count;r++){let i=S(r),a=e[n]-e[i],o=e[n+1]-e[i+1],s=e[n+2]-e[i+2],c=.85*(e[n+7]+e[i+7]);if(a*a+o*o+s*s>c*c||d[t]&&d[r]&&(e[n+9]|0)==2&&(e[i+9]|0)==2&&e[n+11]>40&&e[i+11]>40)continue;let p=e[n+6],m=e[i+6],h=p+m,g=p/h,_=m/h,v=e[n+9]|0,y=e[i+9]|0,b=v,x=e[n+10];if(v!==y){let n=p>=m?t:r,i=n===t?r:t,a=S(n),o=S(i),s=e[a+9]|0,c=e[o+9]|0,l=e[a+6],u=e[o+6];if(s===s8.PUS&&c===s8.BLOOD||s===s8.BLOOD&&c===s8.PUS){let e=(s===s8.BLOOD?l:0)+(c===s8.BLOOD?u:0);e>h*.55?(b=s8.BLOOD,x=0):(b=s8.PUS,x=e/h)}else b=s,x=e[a+10]}else x=e[n+10]*g+e[i+10]*_;let w=l[t]*g+l[r]*_,E=u[t]*g+u[r]*_;e[n+6]=h,e[n+9]=b,e[n+10]=x,e[n+11]=e[n+11]*g+e[i+11]*_,e[n+7]=Math.max(e[n+7],e[i+7]),l[t]=w,u[t]=E,f[t]<0&&(f[t]=f[r]),d[t]=d[t]&&d[r]?1:0,C(t),T(r),r=t}}}}(t),function(t){let n=t/5;for(let r=0;r<g.length;r++){let i=g[r];if(i.age+=t,i.string){R(i,t);continue}let a=i.n,o=i.p,c=i.q;if(i.pinned)b(i.u,i.v,x)&&(i.origin=[x.x,x.y,x.z],i.nrm=[x.nx,x.ny,x.nz]);else if(a>0){let n=(a>>1)*3,r=e.nearestPoint(o[n],o[n+1],o[n+2],6);r?(i.origin=[r.x,r.y,r.z],i.nrm=[r.nx,r.ny,r.nz],i.away=0):i.held||(i.away=(i.away||0)+t)}let l=i.origin[0],u=i.origin[1],d=i.origin[2],f=i.nrm[0],p=i.nrm[1],m=i.nrm[2],h=+!!i.pinned,_=.985**(n*60);for(let e=0;e<5;e++){for(let e=h;e<a;e++){let t=e*3,r=(o[t]-c[t])*_,i=(o[t+1]-c[t+1])*_,a=(o[t+2]-c[t+2])*_;c[t]=o[t],c[t+1]=o[t+1],c[t+2]=o[t+2],o[t]+=r+s[0]*n*n,o[t+1]+=i+s[1]*n*n,o[t+2]+=a+s[2]*n*n}for(let e=0;e<6;e++){if(i.pinned&&(o[0]=i.origin[0],o[1]=i.origin[1],o[2]=i.origin[2]),i.held&&i.hold){let e=(a-1)*3;o[e]=i.hold[0],o[e+1]=i.hold[1],o[e+2]=i.hold[2]}for(let t=0;t<a-1;t++){let n=e&1?a-2-t:t,r=n*3,s=(n+1)*3,c=n===0&&i.pinned?i.seg0:i.ds,l=o[s]-o[r],u=o[s+1]-o[r+1],d=o[s+2]-o[r+2],f=Math.hypot(l,u,d)||1e-6,p=(f-c)/f,m=n===0&&i.pinned?0:.5,h=n===0&&i.pinned?1:.5;o[r]+=l*p*m,o[r+1]+=u*p*m,o[r+2]+=d*p*m,o[s]-=l*p*h,o[s+1]-=u*p*h,o[s+2]-=d*p*h}let t=i.stiff*.5;for(let e=0;e<a-2;e++){let n=e*3,r=(e+1)*3,i=(e+2)*3,a=o[n]+2*(o[r]-o[n]),s=o[n+1]+2*(o[r+1]-o[n+1]),c=o[n+2]+2*(o[r+2]-o[n+2]);o[i]+=(a-o[i])*t*.5,o[i+1]+=(s-o[i+1])*t*.5,o[i+2]+=(c-o[i+2])*t*.5,o[r]-=(a-o[i])*t*.1,o[r+1]-=(s-o[i+1])*t*.1,o[r+2]-=(c-o[i+2])*t*.1}if(i.pinned&&a>2){let e=.55*i.stiff,t=i.origin[0]+f*i.seg0,n=i.origin[1]+p*i.seg0,r=i.origin[2]+m*i.seg0;o[3]+=(t-o[3])*e,o[4]+=(n-o[4])*e,o[5]+=(r-o[5])*e}for(let e=h;e<a;e++){let t=e*3,n=(o[t]-l)*f+(o[t+1]-u)*p+(o[t+2]-d)*m-i.radius*.9;if(n<0){o[t]-=n*f,o[t+1]-=n*p,o[t+2]-=n*m;let e=o[t]-c[t],r=o[t+1]-c[t+1],i=o[t+2]-c[t+2],a=e*f+r*p+i*m;c[t]=o[t]-(e-a*f)*.4-a*f,c[t+1]=o[t+1]-(r-a*p)*.4-a*p,c[t+2]=o[t+2]-(i-a*m)*.4-a*m}}}}for(let e=0;e<a;e++)i.ox[e]<.95*i.oxid&&(i.ox[e]=Math.min(i.oxid,i.ox[e]+t*.003))}}(t),function(){for(let e=0;e<g.length;e++){let t=g[e];if(!t.pinned)continue;let n=t.kind===c8.HORN?5.2:t.kind===c8.SEBUM?3.2:4;if(t.length<=n||t.n<6)continue;let r=Math.max(3,Math.floor(t.n*.35));if(g.length>=48)continue;let i=O({id:-1,kind:t.kind,radius:t.radius,oxid:t.oxid,u:t.u,v:t.v,stiff:.4});i.pinned=!1,i.free=!0;let a=t.n-r;i.n=a;for(let e=0;e<a;e++){let n=(r+e)*3;i.p.set(t.p.subarray(n,n+3),e*3),i.q.set(t.q.subarray(n,n+3),e*3),i.ox[e]=t.ox[r+e]}i.ds=t.ds,i.origin=t.origin.slice(),i.nrm=t.nrm.slice(),g.push(i),t.n=r,t.length=(t.n-2)*t.ds+t.seg0}}(),function(){let e=0,t=0,n=h.headers,r=h.beads;for(let i of g){if(t>=48)break;let a=t*8;n[a]=e,n[a+1]=i.n,n[a+2]=i.kind,n[a+3]=i.tint,n[a+4]=i.wet,n[a+5]=n[a+6]=n[a+7]=0;for(let t=0;t<i.n;t++){let n=e*8;r[n]=i.p[t*3],r[n+1]=i.p[t*3+1],r[n+2]=i.p[t*3+2];let a=i.n>1?t/(i.n-1):0;r[n+3]=i.radius*(1-.1*a)*(1-.72*(i.neck||0)*Math.sin(Math.PI*a)),r[n+4]=a,r[n+5]=i.ox[t]*(i.kind===c8.HORN?1:.6),r[n+6]=r[n+7]=0,e++}t++}h.count=t,h.beadCount=e}();for(let e=g.length-1;e>=0;e--){let t=g[e];if(t.dead){g.splice(e,1);continue}if(t.pinned)continue;let n=(t.n>>1)*3,r=t.away>5&&Math.hypot(t.p[n]-t.origin[0],t.p[n+1]-t.origin[1],t.p[n+2]-t.origin[2])>50;(t.age>900||r)&&g.splice(e,1)}},wipe:function(e,t,n,r,i,a){let o=0,s=c.data;for(let l=0;l<c.count;l++){let c=S(l),u=s[c]-e,d=s[c+1]-t,f=s[c+2]-n,p=r+s[c+7];if(u*u+d*d+f*f>p*p)continue;let m=Math.min(s[c+6],s[c+6]*(1-Math.exp(-i*a*8))+.002*i);s[c+6]-=m,o+=m,m>0&&(v.lastKind=s[c+9]|0),s[c+6]<=2e-4&&(T(l),l--)}for(let i=0;i<p.count;i++){let a=i*8,o=p.data[a]-e,s=p.data[a+1]-t,c=p.data[a+2]-n;o*o+s*s+c*c<r*r&&(D(i),i--)}for(let i=g.length-1;i>=0;i--){let a=g[i];if(a.pinned)continue;let o=(a.n>>1)*3,s=a.p[o]-e,c=a.p[o+1]-t,l=a.p[o+2]-n;s*s+c*c+l*l<r*r*1.4&&g.splice(i,1)}return P.absorbed+=o,v.wiped+=o,o},press:function(t,n){if(!(t.F>.25)||!(n>0))return 0;let r=t.kind===`ring`,a=F[t.kind],o=0;a&&a.age<.15&&(o=Math.hypot(t.x-a.x,t.y-a.y,t.z-a.z)/n),F[t.kind]={x:t.x,y:t.y,z:t.z,age:0};let s=r?t.b+.1:0,d=Math.min(t.a,t.b),f=c.data,p=0;for(let a=0;a<c.count;a++){let c=S(a),m=f[c]-t.x,h=f[c+1]-t.y,g=f[c+2]-t.z;if(m*m+h*h+g*g>(t.a+t.b+2*f[c+7]+2)**2)continue;let _=m*t.ex[0]+h*t.ex[1]+g*t.ex[2],y=m*t.ey[0]+h*t.ey[1]+g*t.ey[2],b=Math.hypot(_,y),x,w,E;if(r){let e=b-t.a,n=e<0?-1:1;x=Math.abs(e)-s,w=b>1e-6?_/b*n:1,E=b>1e-6?y/b*n:0}else x=(Math.hypot(_/t.a,y/t.b)-1)*d,w=b>1e-6?_/b:1,E=b>1e-6?y/b:0;let D=f[c+7],O=.55*D+.05;if(x>O)continue;let k=O-x,A=(k+.03)*(1-Math.exp(-n*9));I[0]=t.ex[0]*w+t.ey[0]*E,I[1]=t.ex[1]*w+t.ey[1]*E,I[2]=t.ex[2]*w+t.ey[2]*E;let j=e.frame(l[a],u[a]);j&&(l[a]+=A*(I[0]*j.tux+I[1]*j.tuy+I[2]*j.tuz)/j.mmU/e.size,u[a]+=A*(I[0]*j.tvx+I[1]*j.tvy+I[2]*j.tvz)/j.mmV/e.size),f[c+12]=f[c+13]=f[c+14]=0;let M=f[c+6],N=f[c+9]|0,P=0;r?o>.8&&(P=M*(1-Math.exp(-n*Math.min(12,.8*o)*Math.min(1,k/(.5*D+.05))))):P=M*(1-Math.exp(-n*1.6*Math.min(1.5,k/Math.max(.2,D)))),P>0&&(f[c+6]=M-P,r?(p+=P,v.lastKind=N,v.wiped+=P,i&&i(l[a],u[a],Math.max(.25,.7*D),.05+.25*Math.min(1,P*5),N)):i&&i(l[a],u[a],Math.max(.2,.9*D),.04+.2*Math.min(1,P*6),N)),f[c+6]<=2e-4?(T(a),a--):C(a)}if(r&&o>.8)for(let e=g.length-1;e>=0;e--){let n=g[e];if(n.pinned)continue;let r=!1;for(let e=0;e<n.n&&!r;e++){let i=n.p[e*3]-t.x,a=n.p[e*3+1]-t.y,o=n.p[e*3+2]-t.z,c=i*t.ex[0]+a*t.ex[1]+o*t.ex[2],l=i*t.ey[0]+a*t.ey[1]+o*t.ey[2];Math.abs(Math.hypot(c,l)-t.a)<s+n.radius+.1&&(r=!0)}r&&g.splice(e,1)}return p},nearDrop:function(e,t,n,r){let i=-1,a=0,o=c.data;for(let s=0;s<c.count;s++){let c=S(s),l=o[c+9]|0;if(l!==s8.PUS&&l!==s8.SEBUM)continue;let u=o[c]-e,d=o[c+1]-t,f=o[c+2]-n;u*u+d*d+f*f>(r+o[c+7])**2||o[c+6]>a&&(a=o[c+6],i=s)}return i},startString:function(e,t,n,r,i,a,o){if(e<0||g.length>=48)return!1;let s=S(e),d=c.data,f=d[s+6],p=d[s+9]|0;if(f<.2)return!1;let m=O({id:-1,kind:c8.PUS,radius:Q(.08+.05*Math.cbrt(f),.09,.19),u:l[e],v:u[e],stiff:0});m.pinned=!1,m.free=!1,m.n=18,m.ds=.1;let h=.55*Math.sqrt(Math.max(d[s+7],.2))*.5;m.origin=[d[s]+t*h,d[s+1]+n*h,d[s+2]+r*h],m.nrm=[t,n,r];let _=p===s8.PUS?1:.65;m.string={top:h,t:0,L:0,Lmax:(3+4.2*Q(f/2.5))*_,speed:8+5*(.5+.5*Math.sin(g.length*12.9898+v.emitted*78.233)),dir:[i,a,o],phase:0,snap:0},m.neck=0,m.tint=.1,m.wet=.9;for(let e=0;e<18;e++)m.p[e*3]=m.origin[0],m.p[e*3+1]=m.origin[1],m.p[e*3+2]=m.origin[2];return m.q.set(m.p),g.push(m),!0},pluckStrand:function(e){for(let t=0;t<g.length;t++)if(g[t].id===e&&g[t].pinned)return g.splice(t,1),!0;return!1},strandNear:function(e,t,n,r){let i=null,a=r*r;for(let r of g){let o=r.pinned?r.n-1:0;for(let s=o;s<r.n;s++){let o=r.p[s*3]-e,c=r.p[s*3+1]-t,l=r.p[s*3+2]-n,u=o*o+c*c+l*l;u<a&&(a=u,i=r)}}return i},holdStrand:function(e,t,n,r){e.hold=e.hold||[0,0,0],e.hold[0]=t,e.hold[1]=n,e.hold[2]=r,e.held=!0},releaseStrand:function(e){e.held=!1,e.hold=null},detachStrand:function(e){e.pinned=!1,e.free=!0,e.id=-1},addDrop:w,emitParticle:E,clear:function(){c.count=0,p.count=0,g.length=0,h.count=0,h.beadCount=0,P.absorbed=0;for(let e of Object.keys(v))v[e]=0},volumes:function(){let e=0,t=0;for(let t=0;t<c.count;t++)e+=c.data[S(t)+6];for(let e=0;e<p.count;e++)t+=4/3*d5*p.data[e*8+3]**3;return{drops:e,particles:t}},stats:v,gauze:P,strands:g,gravity:s,heightAt:y,place:b,dropAt:S,exitUV:j}}function C5({head:e,seed:t=1,profile:n=`mixed`,surface:r,maps:i,tissue:a,onFilm:o}={}){r||=ub(e),a||=l0(e),i||=f0(e,{seed:t});let s=Sb({surface:r,tissue:a}),c=wb({maps:i,response:s}),l=mx({maps:i,surface:r}),u=dx({maps:i,layers:c,marks:l}),d=new ny(t*31+7),f=Sx({maps:i,surface:r}),p=S5({surface:r,maps:i,rng:d.fork(11),recline:p0,onFilm:(e,t,n,r,i)=>{f.stamp(e,t,n,r,i),o&&o(e,t,n,r,i)}}),m={head:e,surface:r,tissue:a,maps:i,response:s,layers:c,painter:u,marks:l,films:f,fluid:p,rng:d,lesions:[],time:0,seed:t,profile:n,stats:{pain:0,painPeak:0,damage:0,bloodLoss:0,internalRuptures:0,extracted:0,caps:0,punctures:0,wipes:0},events:[],patient:null,kick:0,lastStep:{pads:0,painted:0,lesionsStepped:0,ms:0}},h=(e,t)=>{for(let n of t){let t=1.2*Math.max(n.a,n.b||n.a)+4.1*(n.reach||3)+e.cav.a+1.5,r=e.x-n.x,i=e.y-n.y,a=e.z-n.z;if(r*r+i*i+a*a<t*t)return!0}return!1};m.newPatient=function({seed:e=m.seed,profile:t=m.profile,count:n}={}){m.seed=e,m.profile=t,m.time=0,s.reset(),c.reset(),u.clear(),l.reset(),f.reset();for(let e of i.dynCpu)e.fill(0);p.clear();for(let e of Object.keys(m.stats))m.stats[e]=0;m.lesions.length=0,u5({surface:r,tissue:a,seed:e,profile:t,count:n}).forEach((e,t)=>{let n=h8(e.spec,e.place,t);m.lesions.push(n),u.paint(n,!0)}),c.compose();for(let e=0;e<4;e++)i.commitAllDyn(e);let o=new ny(e*977+5);return m.patient={seed:e,profile:t,phototype:1+o.int(4),flush:o.range(.3,.7),age:Math.round(o.range(17,38)),sebum:o.range(.45,.9),lesions:m.lesions.length},m.patient},m.pickLesion=function(e,t,n,r=3){let i=null,a=1/0;for(let r of m.lesions){let o=Math.hypot(r.x-e,r.y-t,r.z-n)-r.cav.a;o<a&&(a=o,i=r)}return i&&a<=r?{lesion:i,dist:a}:null},m.localOf=function(e,t,n,r){let i=t-e.x,a=n-e.y,o=r-e.z;return[i*e.ex[0]+a*e.ex[1]+o*e.ex[2],i*e.ey[0]+a*e.ey[1]+o*e.ey[2]]},m.puncture=function(e,t,n,r,i,a){let[o,s]=m.localOf(e,t,n,r),c=nx(e,o,s,i,a,{time:m.time});return c.opened&&m.stats.punctures++,c},m.widen=(e,t,n)=>function(e,t,n){let r=e.exits[t];r&&(r.R=Math.min(n,.6*e.cav.a+.2))}(e,t,n),m.painKick=e=>{m.kick=Math.max(m.kick,Math.min(1,e))},m.prick=function(e,t,n){let i=r.nearestPoint(e,t,n,4);if(!i)return!1;let a=.012+.025*d.next();return p.addDrop(i.u,i.v,a,s8.BLOOD,0,-1,0),m.stats.bloodLoss+=a,m.stats.pricks=(m.stats.pricks||0)+1,m.painKick(.42),m.damageExtra=(m.damageExtra||0)+.04,!0};let g=[0,0,0];return m.exposePlug=function(e,t,n,r=.95){let i=null,a=r;for(let r of m.lesions)Math.hypot(r.x-e,r.y-t,r.z-n)>r.cav.a+4||r.exits.forEach((o,s)=>{if(ax(r,o)<=.15)return;g8(r,o,g);let c=Math.hypot(g[0]-e,g[1]-t,g[2]-n);c<a&&(a=c,i=[r,s])});for(let r of m.lesions){if(Math.hypot(r.x-e,r.y-t,r.z-n)>r.cav.a+4||ix(r)<=.1||r.hair.exit<0)continue;let o=r.exits[r.hair.exit];if(!o)continue;g8(r,o,g);let s=Math.hypot(g[0]-e,g[1]-t,g[2]-n);s<a&&(a=s,i=[r,r.hair.exit,!0])}return i?i[2]?p.expose(i[0],i[1],{strand:c8.HAIR,radius:.055,oxid:0,extruded:i[0].hair.pulled}):p.expose(i[0],i[1]):null},m.pull=function(e,t,n,r,i){let a=m.lesions[e];if(!a)return null;if(a.hair&&a.hair.exit===t&&ix(a)>0){let e=function(e,t,n){let r=rx(e),i={moved:0,freed:!1,friction:0,ok:!1};if(!r||!r.exposed||r.freed)return i;let a=r.L-r.pulled,o=.07+.012*a+.12*e.react+.1*e.swell;if(i.friction=o,i.ok=!0,t<o||n<=0)return i;let s=Math.min(n,a);return r.pulled+=s,i.moved=s,e.dmg=Math.min(1,e.dmg+.004*s),e.react=Math.min(1,e.react+.03*s),r.L-r.pulled<=.001&&(r.freed=!0,i.freed=!0,e.inflam=Math.min(e.inflam,.12)*.5,e.swell*=.4,e.relief=1,e.events.push({type:`hairOut`,lesion:e.id})),e.dirty=!0,i}(a,n,r);return e.hair=!0,e.moved>0&&(m.painKick(.1+.25*Math.min(1,e.moved)),a.sources.push({lesion:a.id,exit:t,form:`paste`,strand:c8.HAIR,kind:0,mix:0,volume:0,rate:0,speed:0,radius:.055,oxid:0,extruded:a.hair.pulled,comp:null,pos:null,n:null}),p.ingest(a,i),a.sources.length=0),e}let o=ox(a,t,n,r,{dt:i,time:m.time});return o.moved>0&&(m.painKick(.18+.4*Math.min(1,o.moved)),p.ingest(a,i),a.sources.length=0),o},m.wipe=function(e,t,n,i,a,o){let s=m.fluid.wipe(e,t,n,i,a,o),c=r.nearestPoint(e,t,n,i+3);if(c){let e=f.wipe(c.u,c.v,i,a,o);s>.002&&f.stamp(c.u,c.v,.7*i,.07,p.stats.lastKind),e>0&&(m.stats.wiped=(m.stats.wiped||0)+e)}for(let r of m.lesions)r.wound.open&&Math.hypot(r.x-e,r.y-t,r.z-n)<i+r.cav.a&&tx(r,Math.min(1,.4*a),m.time);return m.stats.wipes+=+(s>0),s},m.step=function(e,t=[]){let n=performance.now();m.time+=e,m.events.length=0;let r=[];for(let e of t)for(let t of e.pads)r.push(t);s.step(e,t);for(let t of r)l.press(t,e);for(let t of r)p.press(t,e);l.step(e),f.step(e);let i=0,a=0,o=0,g=0;for(let t of m.lesions){let n=r.length&&h(t,r),s=e;if(!n&&!t.activeNow&&!t.dirty){if(t.sleepT+=e,t.sleepT<.25){o=Math.max(o,t.pain),g+=t.dmg;continue}s=t.sleepT,t.sleepT=0}else t.sleepT=0;if(w8(t,s,{pads:n?r:[],rng:d,time:m.time}),a++,t.sources.length){p.ingest(t,s);for(let e of t.sources)e.form===`ooze`&&(m.stats.bloodLoss+=e.volume)}for(let e of t.events){let n={...e,type:e.type,lesion:t.id,lesionType:t.type,time:m.time,x:t.x,y:t.y,z:t.z};m.events.push(n),e.type===`wallRupture`&&m.stats.internalRuptures++,e.type===`capRupture`&&m.stats.caps++,(e.type===`drained`||e.type===`hairOut`)&&m.stats.extracted++}(t.dirty||t.activeNow||t.vis)&&(i<8&&u.paint(t)&&i++,t.dirty=!1),o=Math.max(o,t.pain),g+=t.dmg}c.compose(),p.step(e);let _=s.diag.peakPressure||0,v=Math.max(0,Math.min(1,(_-70)/230))*.7;m.kick*=Math.exp(-e/.8);let y=Math.max(o,v,m.kick);return m.stats.pain+=(y-m.stats.pain)*(1-Math.exp(-e/.2)),m.stats.painPeak=Math.max(m.stats.painPeak,m.stats.pain),m.stats.damage=g+(m.damageExtra||0),m.lastStep={pads:r.length,painted:i,lesionsStepped:a,ms:performance.now()-n},m.events},m.contacts=function(e,t=[]){t.length=0;for(let n of e)for(let e of n.pads){if(t.length>=4)return t;let n=e.kind===`ring`;t.push({x:e.x,y:e.y,z:e.z,r:n?1.3*e.b+.6:Math.max(e.a,e.b||e.a),R:n?e.a:0,k:Math.min(1,e.F/(n?2.2:6))})}return t},m.lesionReport=function(e){let t=e.spec,n=l8(e.content),r=e.wallOpen?`разорван внутрь`:e.hair&&e.hair.freed?`волос извлечён`:e.drained?`опорожнён`:e.hair&&e.hair.exposed?`надрез, волос виден`:!m.treatable(e)&&!e.capOpen&&!e.exits.some(e=>e.kind===`track`)&&!e.exits.some(e=>e.emitted>0)?`не требует вмешательства`:e.capOpen||e.exits.some(e=>e.kind===`track`)?`вскрыт`:e.exits.some(e=>e.emitted>0)?`частично выдавлен`:`не тронут`;return{id:e.id,region:e.region,type:e.type,label:n5[e.type].label,state:r,left:n,initial:e.Vf0,emitted:e.emittedTotal,leaked:e.leaked,damage:e.dmg,bruise:e.bruise,inflammation:e.inflam,bleeding:e.wound.bleed,squeezable:t.squeezable}},m.treatable=e=>e.spec.squeezable||e.type===`milium`||!!e.spec.solid,m.isDone=e=>e.drained||!!(e.hair&&e.hair.freed),m.score=function(){let e=0,t=0,n=0,r=0,i=0,a=0,o=0;for(let s of m.lesions)i++,r+=s.dmg,s.wallOpen&&n++,m.treatable(s)&&(a++,m.isDone(s)&&(t++,e+=1-Math.min(.7,s.dmg))),s.inflam>s.spec.inflam+.25&&o++;return{points:Math.max(0,Math.round(1e3*e/Math.max(1,a)-450*r/Math.max(1,i)*4-120*n-40*o)),drained:t,internalRuptures:n,damage:r,bloodLoss:m.stats.bloodLoss,total:a,all:i}},m}var w5=[`finger`,`loop`,`lancet`,`tweezers`,`gauze`],T5={finger:`Пальцы`,loop:`Петля Унны`,lancet:`Ланцет`,tweezers:`Пинцет`,gauze:`Марля`},E5={finger:.9,loop:.7,lancet:.65,tweezers:.65,gauze:.5},e7={finger:{key:`spread`,label:`Зазор между пальцами`,unit:`мм`,min:1.5,max:14,step:.5,def:3.5},loop:{key:`ring`,label:`Диаметр петли`,unit:`мм`,min:1.5,max:6,step:.25,def:3.5},lancet:{key:`depth`,label:`Глубина укола`,unit:`мм`,min:.2,max:1.8,step:.1,def:.8},tweezers:{key:`grip`,label:`Раскрытие`,unit:``,min:.15,max:1,step:.05,def:.52},gauze:{key:`wet`,label:`Влажность`,unit:``,min:0,max:1,step:.1,def:0}};function t7({physics:e,group:t,camera:n,dom:r,kit:i,skin:a,controls:o=null,onMessage:s=()=>{}}){let c=e.surface,l=e.tissue,u=e.fluid,d=null,f=null,p=null,m=null,h=new ai;h.name=`ToolMount`,t.add(h);for(let e of w5)i.tools[e].object3d.visible=!1,h.add(i.tools[e].object3d);let g={tool:`finger`,theta:0,rot:0,force:0,down:!1,shift:!1,param:Object.fromEntries(w5.map(e=>[e,e7[e].def])),ndc:new q(0,0),hasPointer:!1,tilt:0,tiltScale:1,hit:null,point:[0,0,0],normal:[0,0,1],contact:0,glove:1,gap:17,openness:.52,depthVis:0,depthPen:0,sink:0,stab:null,pressure:0,lesion:null,patches:[],grab:null,wet:0,tint:[.43,.019,.011],stain:0,gauzeVol:0,lastHit:null,wipeCarry:0},_={o:new J,d:new J,p:new J,inv:new ir};new ir;let v=new ir,y=new J,b=new J,x=new J,S=new Map,C=1,w=r,T=e=>{let t=w.getBoundingClientRect();g.ndc.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height*2-1)),g.hasPointer=!0};w.addEventListener(`pointermove`,e=>{T(e)}),w.addEventListener(`pointerleave`,()=>{g.hasPointer=!1}),w.addEventListener(`pointerdown`,e=>{if(e.button===0){T(e);try{w.setPointerCapture?.(e.pointerId)}catch{}g.down=!0,function(){g.hit||=N();let e=g.hit;e&&(g.tool===`lancet`?g.stab||={t:0,phase:0,did:!1,hit:{...e}}:g.tool===`tweezers`&&(g.grab={closing:!0,strand:null,t:0,root:null,lesion:-1,exit:-1,base:[e.x,e.y,e.z]}))}()}});let E=e=>{(e.button===0||e.type===`pointercancel`)&&g.down&&(g.down=!1,F())};w.addEventListener(`pointerup`,E),w.addEventListener(`pointercancel`,E),w.addEventListener(`contextmenu`,e=>e.preventDefault()),w.addEventListener(`wheel`,e=>{(e.shiftKey||e.altKey)&&(e.preventDefault(),e.stopImmediatePropagation(),M(e.deltaY<0?1:-1))},{capture:!0,passive:!1});let D=e=>{if(e.repeat&&!/Key[QE]/.test(e.code)||e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;let t=Number(e.key);t>=1&&t<=w5.length?j(w5[t-1]):e.code===`KeyZ`?M(-1):e.code===`KeyX`?M(1):e.code===`KeyG`?(g.glove=+!g.glove,s(g.glove?`Перчатки надеты`:`Голые руки: больше чувствительность, выше риск инфекции`)):e.code===`KeyH`?(C=(C+1)%3,s(`Руки: `+[`сплошные`,`прозрачные вблизи`,`скрыты`][C])):e.code===`KeyW`?(g.param.gauze=g.param.gauze>.5?0:1,g.wet=g.param.gauze,s(g.param.gauze>.5?`Марля смочена антисептиком`:`Сухая марля`)):(e.code===`ShiftLeft`||e.code===`ShiftRight`)&&(g.shift=!0)},O=e=>{(e.code===`ShiftLeft`||e.code===`ShiftRight`)&&(g.shift=!1)};addEventListener(`keydown`,D),addEventListener(`keyup`,O);let k=new Set;addEventListener(`keydown`,e=>{/Key[QE]/.test(e.code)&&k.add(e.code)}),addEventListener(`keyup`,e=>{k.delete(e.code)});let A=()=>{g.shift=!1,k.clear(),g.down&&(g.down=!1,F())};addEventListener(`blur`,A),document.addEventListener(`visibilitychange`,()=>{document.hidden&&A()});function j(e){w5.includes(e)&&e!==g.tool&&(g.down&&(g.down=!1,F()),i.tools[g.tool].object3d.visible=!1,g.tool=e,g.force=0,g.contact=0,g.stab=null,g.grab=null,g.wipeCarry=0,s(T5[e]))}function M(e){let t=e7[g.tool],n=Q(g.param[g.tool]+e*t.step,t.min,t.max);g.param[g.tool]=n,g.tool===`gauze`&&(g.wet=n)}function N(){if(!g.hasPointer)return null;t.updateMatrixWorld(!0),_.inv.copy(t.matrixWorld).invert(),_.o.copy(n.position).applyMatrix4(_.inv),_.p.set(g.ndc.x,g.ndc.y,.5).unproject(n).applyMatrix4(_.inv),_.d.copy(_.p).sub(_.o).normalize();let e=c.pick(_.o.x,_.o.y,_.o.z,_.d.x,_.d.y,_.d.z,2e3);return e?(u.place(e.u,e.v,P)&&(e.x=P.x,e.y=P.y,e.z=P.z),e):null}let P={x:0,y:0,z:0,nx:0,ny:0,nz:1};function F(){g.grab&&=(g.grab.strand&&u.releaseStrand(g.grab.strand),null)}return g.wetVis=0,{update:function(r){g.hit=N();let a=g.hit;{let e=g.tool,t=e===`loop`?8:e===`gauze`?7:12,n=(g.shift?.7:2.3)*(e===`gauze`?1.6:1),i=g.down&&g.hit&&(e===`finger`||e===`loop`||e===`gauze`);i?g.force=Math.min(t,g.force+n*r):g.force=Math.max(0,g.force-24*r),g.hit||(g.force=Math.max(0,g.force-40*r));let a=g.wasPressing;if(g.wasPressing=i&&g.force>1.2,a&&!g.wasPressing&&g.hit&&(e===`finger`||e===`loop`)){let t=g.hit,n=u.nearDrop(t.x,t.y,t.z,e===`finger`?4.5:2.6);if(n>=0){let e=i5(t.nx,t.ny,t.nz,g.theta);u.startString(n,t.nx,t.ny,t.nz,e.ey[0],e.ey[1],e.ey[2])}}k.has(`KeyQ`)&&(g.rot-=1.6*r),k.has(`KeyE`)&&(g.rot+=1.6*r),g.theta=g.rot}let _=g.tool,w=i.tools[_],T=[];if(g.pressure=0,g.lesion=null,!a)return w.object3d.visible=!1,g.patches=T,T;w.object3d.visible=!0;let E=function(e){let t=(e.u*64|0)*64+(e.v*64|0),n=S.get(t);if(n===void 0){let r=l.props(e.x,e.y,e.z);n=.35*((r.derm||1.2)+(r.fat||1.5))+.8,S.set(t,n)}return n}(a),D=g.force;if(_===`finger`){let t=e.pickLesion(a.x,a.y,a.z,6),n=t?Math.max(g.param.finger,2*t.lesion.cav.a+.8):g.param.finger,r=function(e,t,n,r,i,a){let{aT:o,aI:s,gap:c}=function(e,t){let n=Math.max(.6,Math.cbrt(Math.max(e,.05)/12)),r=5.1*n,i=4.28*n;return{aT:r,aI:i,gap:t+r+i}}(r,i),l=(o-s)/2;return{pads:[a5(e,t,n,-c/2+l,0,{kind:`hertz`,a:o,b:1.12*o,F:r,reach:a}),a5(e,t,n,c/2+l,0,{kind:`hertz`,a:s,b:1.12*s,F:r,reach:a})],gap:c}}(c,a,g.theta,D,n,E);g.gap=r.gap,D>.03&&T.push({pads:r.pads}),w.setState({force:D,gap:g.gap,glove:g.glove})}else if(_===`loop`){let e=g.param.loop,t=0;if(D>.03){let n=a5(c,a,g.theta,0,0,{kind:`ring`,a:e/2+.4,b:.5,F:D,reach:E});T.push({pads:[n]}),t=function(e,t){let n=c.frame(t.u,t.v);if(!n)return 0;let r=c.size,i=0;for(let a=0;a<10;a++){let o=Math.cos(a/10*2*Math.PI)*e.a,s=Math.sin(a/10*2*Math.PI)*e.a,c=e.ex[0]*o+e.ey[0]*s,l=e.ex[1]*o+e.ey[1]*s,d=e.ex[2]*o+e.ey[2]*s,f=(c*n.tux+l*n.tuy+d*n.tuz)/n.mmU/r,p=(c*n.tvx+l*n.tvy+d*n.tvz)/n.mmV/r;i+=u.heightAt(t.u+f,t.v+p)}return Math.min(0,i/10-u.heightAt(t.u,t.v))}(n,a)}g.sink+=(t-g.sink)*(1-Math.exp(-r*30)),w.setState({force:D,ringDiameter:e})}else _===`lancet`?(function(t,n,r,i){let a=g.stab,o=g.param.lancet;if(!a){g.depthVis+=(0-g.depthVis)*(1-Math.exp(-t*20)),g.depthPen=0;return}a.t+=t;let c=$(0,.1,a.t),l=1-$(.22,.36,a.t),u=o*Math.min(c,l);if(g.depthPen=u,g.depthVis=.8+o*.6*Math.min(c,l),!a.did&&a.t>=.1){a.did=!0;let t=e.pickLesion(n.x,n.y,n.z,1.2),r=t&&t.dist<=.6?t.lesion:null;r?e.puncture(r,n.x,n.y,n.z,o,.36+.18*o).opened?s(`Прокол: `+(n5[r.type]?.label||r.type).toLowerCase()):s(`Укол слишком мелкий — вскрытия нет`):(e.prick(n.x,n.y,n.z),s(`Укол здоровой кожи`))}a.t>.4&&(g.stab=null)}(r,a,T,E),w.setState({depth:g.depthVis})):_===`tweezers`?(function(t,n,r,i){let a=g.grab,o=a?0:g.param.tweezers;if(g.openness+=(o-g.openness)*(1-Math.exp(-t*16)),a){if(a.t+=t,a.closing&&g.openness<.06){a.closing=!1;let t=u.strandNear(a.base[0],a.base[1],a.base[2],1.1)||e.exposePlug(a.base[0],a.base[1],a.base[2]);if(t){a.strand=t,a.tip=[0,0,0];let e=(t.n-1)*3;a.tip[0]=t.p[e],a.tip[1]=t.p[e+1],a.tip[2]=t.p[e+2],a.lesion=t.id>=0?Math.floor(t.id/16):-1,a.exit=t.id>=0?t.id%16:-1,a.root=t.pinned?[t.origin[0],t.origin[1],t.origin[2]]:null,a.grabHit=[n.x,n.y,n.z],a.dragged=0,s(t.pinned?t.kind===2?`Волос зажат`:`Пробка зажата`:`Подняли кусок пробки`)}else{a.pinch=!0;let t=a5(c,n,g.theta,0,0,{kind:`hertz`,a:.9,b:1.1,F:.5,reach:i});r.push({pads:[t]}),e.painKick(.3)}}if(a.pinch&&r.push({pads:[a5(c,n,g.theta,0,0,{kind:`hertz`,a:.9,b:1.1,F:.5,reach:i})]}),a.strand){let r=a.strand,i=n.x-a.grabHit[0],o=n.y-a.grabHit[1],c=n.z-a.grabHit[2],l=.8+.9*Math.hypot(i,o,c),d=[n.x+n.nx*l,n.y+n.ny*l,n.z+n.nz*l],f=a.root;if(r.pinned&&f){let n=d[0]-f[0],i=d[1]-f[1],o=d[2]-f[2],c=Math.hypot(n,i,o),l=r.length,p=Math.max(0,c-l);if(p>.02&&a.lesion>=0){let n=.09*p*(1+.5*Math.min(1,a.t)),i=e.pull(a.lesion,a.exit,n,Math.min(p,4.5*t),t);i&&i.freed?(u.detachStrand(r),s(i.hair?`Волос извлечён целиком`:`Пробка вынута`),a.root=null):i&&!i.ok&&p>.45&&(u.detachStrand(r),s(`Нить снята`),a.root=null)}let m=a.root?Math.min(c,l+.25):c,h=c>1e-6?m/c:0;a.tip[0]=f[0]+n*h,a.tip[1]=f[1]+i*h,a.tip[2]=f[2]+o*h}else a.tip[0]=d[0],a.tip[1]=d[1],a.tip[2]=d[2];u.holdStrand(r,a.tip[0],a.tip[1],a.tip[2])}}}(r,a,T,E),w.setState({openness:g.openness,force:g.grab?4:0})):_===`gauze`&&(function(t,n,r,i){let a=g.force;if(g.wetVis+=(Q(g.wet+.9*Q(g.gauzeVol/1.2))-g.wetVis)*(1-Math.exp(-t*4)),a<=.03){g.lastHit=null;return}let o=6.2*Math.cbrt(Math.max(a,.1)/6);r.push({pads:[a5(c,n,g.theta,0,0,{kind:`hertz`,a:o,b:o,F:a,reach:i*.8})]});let s=0;g.lastHit&&(s=Math.hypot(n.x-g.lastHit[0],n.y-g.lastHit[1],n.z-g.lastHit[2])),g.lastHit=[n.x,n.y,n.z];let l=(.5+.12*s/Math.max(t,.001)*.03+.12*a)*(.6+.8*g.wetVis),d=e.wipe(n.x,n.y,n.z,o*.9,l,t);if(d>0){g.gauzeVol+=d;let e=Q(d/Math.max(.2,g.gauzeVol)),t=u.stats.lastKind??s8.BLOOD,n=t===s8.BLOOD?[.43,.019,.011]:t===s8.PUS?[.56,.42,.12]:[.5,.4,.2];for(let t=0;t<3;t++)g.tint[t]+=(n[t]-g.tint[t])*e}}(r,a,T,E),w.setState({force:D,wetness:g.wetVis,tint:g.tint}));{let e=$(200,380,n.position.distanceTo(o?o.target:h.position)),t=i.tools[_];t.setState({ghost:C===1?1-e:0});let r=t.object3d.getObjectByName(`hand`);r&&(r.visible=C!==2)}let O=_===`lancet`?+!!g.stab:D>.03||g.grab?1:0;g.contact+=(O-g.contact)*(1-Math.exp(-r*(O>g.contact?14:8)));let A=11*(1-$(0,1,g.contact))-(_===`lancet`?g.depthPen:0)+(_===`loop`?g.sink:0),j=a.x,M=a.y,P=a.z,F=i5(a.nx,a.ny,a.nz,g.theta);_===`tweezers`&&g.grab&&g.grab.strand&&(j=g.grab.tip[0],M=g.grab.tip[1],P=g.grab.tip[2],A=0),h.position.set(j+a.nx*A,M+a.ny*A,P+a.nz*A),y.set(F.ex[0],F.ex[1],F.ex[2]),b.set(F.ey[0],F.ey[1],F.ey[2]),x.set(a.nx,a.ny,a.nz),v.makeBasis(y,b,x),h.quaternion.setFromRotationMatrix(v),d||(d=new J,f=new ln,p=new ln,m=new J(1,0,0)),d.set(0,-1,0).applyQuaternion(n.quaternion),t.getWorldQuaternion(p).invert(),d.applyQuaternion(p);let I=d.x*x.x+d.y*x.y+d.z*x.z;d.addScaledVector(x,-I);let L=d.length(),R=L>1e-4?Math.tanh(4*(b.x*d.x+b.y*d.y+b.z*d.z)/L):0,ee=(g.tiltScale??1)*E5[_]*-R;g.tilt+=(ee-g.tilt)*(1-Math.exp(-r*7)),f.setFromAxisAngle(m,g.tilt),h.quaternion.multiply(f);let z=e,B=null,V=z.pickLesion(a.x,a.y,a.z,7);return V&&(B=V.lesion),g.lesion=B,B&&(g.pressure=B.P),g.patches=T,T},select:j,state:function(){return{tool:g.tool,force:g.force,pressure:g.pressure,lesion:g.lesion,param:g.param,patches:g.patches,hasHit:!!g.hit,theta:g.theta}},adjust:M,dispose:function(){removeEventListener(`keydown`,D),removeEventListener(`keyup`,O),t.remove(h)},st:g,PARAMS:e7,refreshHands:()=>{}}}var n7=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.innerHTML=n),r};function r7({root:e=document.body,onTool:t,onNew:n,onFinish:r,onClose:i,onImage:a,imageMode:o=`auto`}){let s=n7(`style`);s.textContent=`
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
`,document.head.appendChild(s);let c=n7(`div`);c.id=`ui`,e.appendChild(c);let l=n7(`div`,`vignette`);c.appendChild(l);let u=n7(`div`,`panel tools`),d={};w5.forEach((e,n)=>{let r=n7(`div`,`tool`,`<b>${n+1}</b><span>${T5[e]}</span>`);r.onclick=()=>t(e),u.appendChild(r),d[e]=r}),c.appendChild(u);let f=n7(`div`,`panel param`,`<div class="k"></div><div class="v"></div>`);c.appendChild(f);let p=n7(`div`,`panel top`);p.innerHTML=`<div class="row"><span style="color:#a9a29a">Пациент</span><b data-k="patient">—</b></div>
    <div class="row"><span style="color:#a9a29a">Очагов</span><b data-k="count">—</b></div>
    <div class="row"><span style="color:#a9a29a">Обработано</span><b data-k="done">—</b></div>
    <div class="row"><span style="color:#a9a29a">Кровопотеря</span><b data-k="blood">—</b></div>
    <button data-k="finish">Закончить приём (Enter)</button><button data-k="new">Следующий пациент</button>`;let m=n7(`div`,`img`,`<div>Картинка</div><div class="seg"></div><div class="st"></div>`),h=m.querySelector(`.seg`),g=m.querySelector(`.st`),_={};for(let[e,t,n]of[[`auto`,`Авто`,`Разрешение подбирается по скорости`],[`sharp`,`Чётко`,`Полное разрешение, кадров может быть меньше`],[`fast`,`Быстро`,`Сниженное разрешение, больше кадров`]]){let r=n7(`button`,``,t);r.title=n,r.onclick=()=>{for(let t in _)_[t].classList.toggle(`on`,t===e);a?.(e)},h.appendChild(r),_[e]=r}_[o]?.classList.add(`on`),p.appendChild(m),c.appendChild(p);let v=e=>p.querySelector(`[data-k=${e}]`);v(`finish`).onclick=()=>r(),v(`new`).onclick=()=>n();let y=n7(`div`,`panel insp`);c.appendChild(y);let b=n7(`div`,`panel gauges`);b.innerHTML=`
    <div class="g"><div class="l"><span>Усилие</span><b data-k="force">0 Н</b></div><div class="bar"><i data-b="force"></i></div></div>
    <div class="g"><div class="l"><span>Давление в очаге</span><b data-k="press">—</b></div><div class="bar pr"><i data-b="press"></i></div></div>
    <div class="g"><div class="l"><span>Боль</span><b data-k="pain">0</b></div><div class="bar pain"><i data-b="pain"></i></div></div>
    <div class="g"><div class="l"><span>Повреждение</span><b data-k="dmg">0</b></div><div class="bar dmg"><i data-b="dmg"></i></div></div>`,c.appendChild(b);let x=e=>b.querySelector(`[data-k=${e}]`),S=n7(`div`,`toast`);c.appendChild(S);let C=n7(`div`,`panel help`);C.innerHTML=`<b>Управление</b><br><kbd>ЛКМ</kbd> действие (удерживайте — усилие растёт), <kbd>ПКМ</kbd> камера, колесо — приближение,
    <kbd>Shift</kbd>+колесо / <kbd>Z</kbd><kbd>X</kbd> параметр, <kbd>Q</kbd><kbd>E</kbd> поворот, <kbd>1</kbd>–<kbd>5</kbd> инструмент,
    <kbd>W</kbd> смочить марлю, <kbd>G</kbd> перчатки, <kbd>Shift</kbd> при нажатии — медленнее, <kbd>F1</kbd> скрыть подсказку.`,c.appendChild(C);let w=n7(`div`,`report`);c.appendChild(w),addEventListener(`keydown`,e=>{e.code===`F1`&&(e.preventDefault(),C.style.display=C.style.display===`none`?``:`none`),e.code===`Enter`&&w.style.display!==`grid`&&r(),e.code===`Escape`&&w.style.display===`grid`&&(w.style.display=`none`,i?.())});let T={},E=(e,t,n)=>{T[e]!==n&&(T[e]=n,t.textContent=n)},D=(e,t)=>{let n=Math.round(Math.max(0,Math.min(1,t))*1e3)/10+`%`;T[`b`+e]!==n&&(T[`b`+e]=n,(e=>b.querySelector(`[data-b=${e}]`))(e).style.width=n)};return{update(e){for(let t of w5)d[t].classList.toggle(`on`,t===e.tool);let t=e.paramInfo;if(f.querySelector(`.k`).textContent=t.label,f.querySelector(`.v`).textContent=t.text,E(`patient`,v(`patient`),`№ ${e.patientNo} · ${e.sex} ${e.age}`),E(`count`,v(`count`),String(e.all??e.total)),E(`done`,v(`done`),`${e.drained} из ${e.total}`),E(`blood`,v(`blood`),e.blood.toFixed(2)+` мм³`),E(`force`,x(`force`),e.force.toFixed(1)+` Н`),D(`force`,e.force/12),E(`press`,x(`press`),e.pressure===null?`—`:e.pressure.toFixed(0)+` кПа`),D(`press`,e.pressure===null?0:e.pressure/120),E(`pain`,x(`pain`),Math.round(e.pain*100)+`%`),D(`pain`,e.pain),E(`dmg`,x(`dmg`),Math.round(e.damage*100)+`%`),D(`dmg`,e.damage),l.style.opacity=String(Math.max(0,e.pain-.35)*1.3),e.lesionInfo){let t=e.lesionInfo;y.style.display=`block`;let n=`<h4>${t.label}</h4><div class="s">${t.region} · ${t.state}</div>
          <div class="s">Осталось ${t.left.toFixed(2)} из ${t.initial.toFixed(2)} мм³</div>`;T.insp!==n&&(T.insp=n,y.innerHTML=n)}else y.style.display!==`none`&&(y.style.display=`none`,T.insp=``)},setImageInfo(e){T.img!==e&&(T.img=e,g.textContent=e)},message(e,t=``){let n=n7(`div`,t,e);for(S.appendChild(n);S.children.length>4;)S.removeChild(S.firstChild);setTimeout(()=>n.remove(),3700)},showReport(e){let t=e.rows.map(e=>`<tr><td>${e.label}</td><td>${e.region}</td><td>${e.state}</td><td>${e.left.toFixed(2)} / ${e.initial.toFixed(2)}</td><td>${Math.round(e.damage*100)}%</td></tr>`).join(``);w.innerHTML=`<div class="panel box"><h2>Итог приёма</h2><div class="pts">${e.points} очков</div>
        <div style="color:#b6afa7">Обработано: ${e.drained} из ${e.total} очагов, требовавших вмешательства (всего очагов ${e.all??e.total}) · внутренних разрывов: ${e.internalRuptures} · кровопотеря: ${e.bloodLoss.toFixed(2)} мм³</div>
        <table><tr><th>Очаг</th><th>Область</th><th>Состояние</th><th>Осталось, мм³</th><th>Травма</th></tr>${t}</table>
        <button data-k="next">Следующий пациент</button><button data-k="back" style="margin-left:0;margin-top:6px">Вернуться к пациенту (Esc)</button></div>`,w.style.display=`grid`,w.querySelector(`[data-k=next]`).onclick=()=>{w.style.display=`none`,n()},w.querySelector(`[data-k=back]`).onclick=()=>{w.style.display=`none`,i?.()}},hideReport(){w.style.display=`none`},get reportOpen(){return w.style.display===`grid`}}}function i7({h:e,physics:t,tools:n,newPatient:r}){let i=e.renderer.domElement,a=e.camera,o=e.controls,s={focus(n=()=>!0,r=110,i=0){let c=typeof n==`number`?t.lesions[n]:t.lesions.find(n);if(!c)return null;let l=e.toWorld([c.x,c.y,c.z]),u=e.toWorld([c.nx,c.ny,c.nz]).sub(e.toWorld([0,0,0])).normalize();if(i){let e=new J().crossVectors(u,new J(0,1,0)).normalize();u.applyAxisAngle(e,i)}return o.target.copy(l),a.position.copy(l).addScaledVector(u,r),o.update(),s.lesion=c,{id:c.id,type:c.type,region:c.region,a:c.cav.a,popP:c.spec.popP}},screenOf(t=s.lesion,n=0,r=0){let o=e.toWorld([t.x,t.y,t.z]).project(a),c=i.getBoundingClientRect();return[c.left+(o.x*.5+.5)*c.width+n,c.top+(-o.y*.5+.5)*c.height+r]},move(e=0,t=0,n=s.lesion){let[r,a]=s.screenOf(n,e,t);s.px=r,s.py=a,i.dispatchEvent(new PointerEvent(`pointermove`,{clientX:r,clientY:a,pointerId:7,bubbles:!0}))},press(){i.dispatchEvent(new PointerEvent(`pointerdown`,{button:0,buttons:1,clientX:s.px,clientY:s.py,pointerId:7,bubbles:!0}))},release(){i.dispatchEvent(new PointerEvent(`pointerup`,{button:0,buttons:0,clientX:s.px,clientY:s.py,pointerId:7,bubbles:!0}))},key(e,t=!0){dispatchEvent(new KeyboardEvent(t?`keydown`:`keyup`,{code:e,key:e.startsWith(`Digit`)?e.slice(5):e,bubbles:!0}))},tool(e){n.select(e)},wait:e=>new Promise(t=>setTimeout(t,e)),state(){let e=s.lesion,r=t.fluid.state;return{t:+t.time.toFixed(2),force:+n.st.force.toFixed(2),P:e?+e.P.toFixed(1):null,report:e?t.lesionReport(e):null,drops:r.drops.count,particles:r.particles.count,strands:r.strands.count,stats:{...t.stats},fps:s.fps}},newPatient:r},c=0,l=performance.now();return e.onFrame(()=>{c++;let e=performance.now();e-l>1e3&&(s.fps=+(c*1e3/(e-l)).toFixed(1),c=0,l=e)}),window.__dev=s,s}function a7({h:e,env:t,target:n=42,onChange:r=()=>{}}){let i=e.renderer.getContext(),a=i.getExtension(`EXT_disjoint_timer_query_webgl2`),o=[],s=null,c=[],l={gpu:0,scale:e.renderScale,step:0,timer:!!a,fps:0,mode:`авто`},u=!1,d=1,f=0,p=0,m=3,h=[],g=!1,_=0,v=[{dof:!0,ssao:!0},{dof:!1,ssao:!0},{dof:!1,ssao:!1}];function y(e){let n=v[e];t.passes.dof=n.dof,t.passes.ssao=n.ssao,l.step=e}function b(t){return t=Math.max(.649,Math.min(1,Math.round(t*20)/20)),Math.abs(t-e.renderScale)<1e-6?!1:(e.setRenderScale(t),l.scale=t,r(l),!0)}let x=(e,t)=>e[Math.min(e.length-1,Math.floor(e.length*t))];return{begin:function(){if(!a||s||o.length>6)return;let e=i.createQuery();i.beginQuery(a.TIME_ELAPSED_EXT,e),s=e},end:function(){s&&=(i.endQuery(a.TIME_ELAPSED_EXT),o.push(s),null)},update:function(){if(g||u){_=performance.now();return}let t=performance.now(),s=_?t-_:0;if(_=t,document.hidden||s>400){f=0,h=[],c=[],m=Math.max(m,1);return}if(a&&function(){for(;o.length;){let e=o[0];if(!i.getQueryParameter(e,i.QUERY_RESULT_AVAILABLE))break;o.shift(),i.getParameter(a.GPU_DISJOINT_EXT)||c.push(i.getQueryParameter(e,i.QUERY_RESULT)/1e6),i.deleteQuery(e)}}(),h.push(s),(f+=s/1e3)<1.6)return;f=0;let d=h.slice().sort((e,t)=>e-t),S=d.length?x(d,.6):0;l.fps=d.length/Math.max(.001,d.reduce((e,t)=>e+t,0)/1e3);let C=S*.8;if(c.length>=6){let e=c.slice().sort((e,t)=>e-t);C=Math.min(x(e,.6),S*1.1)}if(c=[],h=[],l.gpu=C,m>0){m--;return}if(!C||d.length<12)return;let w=e.renderScale;if(C>n*1.1){if(p=0,w>.651){let e=w*Math.sqrt(n*.95/C);if(b(Math.min(e,w-.05))){m=1;return}}C>n*1.4&&l.step<v.length-1&&(y(l.step+1),m=2,r(l))}else if(w<1&&C*((w+.05)/w)**2<n*.93||w>=1&&l.step>0&&C<n*.7){if(++p>=3){if(p=0,l.step>0)y(l.step-1),m=2,r(l);else if(w<1){let e=w*Math.sqrt(n*.9/C);b(Math.max(w+.05,Math.min(1,e))-.001)&&(m=2)}}}else p=0},settle:function(t){if(!g){if(t&&!u){if(m>0||!l.gpu)return;let t=Math.min(1,Math.floor(e.renderScale*Math.sqrt(80/l.gpu)*20)/20);if(t<=e.renderScale+.04)return;d=e.renderScale,u=!0,e.setRenderScale(t),l.scale=t}else!t&&u&&(u=!1,e.setRenderScale(d),l.scale=d,f=0,h=[],c=[],m=Math.max(m,1))}},info:l,setMode:function(t){u=!1,l.mode={auto:`авто`,sharp:`чётко`,fast:`быстро`}[t]||`авто`,g=t!==`auto`,f=0,p=0,m=3,h=[],c=[],t===`sharp`?(y(0),e.setRenderScale(1)):t===`fast`&&e.setRenderScale(.6),l.scale=e.renderScale,r(l)},setManual(e){g=e,l.mode=e?`ручной`:`авто`}}}var o7={forehead:`лоб`,glabella:`межбровье`,temple:`висок`,eyelid:`веко`,periorbital:`вокруг глаза`,cheek:`щека`,noseDorsum:`спинка носа`,noseTip:`кончик носа`,upperLipSkin:`над губой`,lips:`губы`,chin:`подбородок`,jaw:`челюсть`,neck:`шея`,ear:`ухо`},s7=[`mixed`,`blackheads`,`inflamed`,`cystic`],c7=[[.075,.031,.015],[.035,.016,.01],[.17,.085,.035],[.012,.01,.009],[.25,.12,.05]],l7=new URLSearchParams(location.search),u7=document.getElementById(`boot`),d7=e=>{u7&&(u7.textContent=e)};(async function(){d7(`загрузка головы…`);let e=[`low`,`medium`,`high`,`ultra`].includes(l7.get(`quality`))?l7.get(`quality`):`ultra`,t=l7.get(`sex`)===`female`?`female`:`male`,n=await h0({parent:document.getElementById(`stage`),title:`Пора`,quality:e,fallbackSkin:!1,headOptions:{family:l7.get(`head`)||`h1`,variant:t},splitScale:!0}),{renderer:r,scene:i,world:a,camera:o,controls:s,head:c,maps:l}=n;n.hud.style.display=l7.has(`debug`)?``:`none`,addEventListener(`keydown`,e=>{e.code===`F2`&&(n.hud.style.display=n.hud.style.display===`none`?``:`none`)}),s.mouseButtons={LEFT:-1,MIDDLE:To.PAN,RIGHT:To.ROTATE},s.minPolarAngle=.15,s.maxPolarAngle=Math.PI*.78,s.minDistance=30,s.maxDistance=900,d7(`физика…`),a.remove(n.mesh),n.mesh.material.dispose();let u=C5({head:c,maps:l,seed:Number(l7.get(`seed`))||1+Math.floor(Math.random()*99999),profile:l7.get(`profile`)||`mixed`});d7(`кожа и кабинет…`);let d=_v(n);a.add(d.object3d),i.remove(...i.children.filter(e=>e.isLight));let f=h2(n);n.onResize(f.resize),n.onResize(()=>f.setScale(n.renderScale)),f.setScale(n.renderScale);let p=i4({head:c,maps:l,quality:e});a.add(p.object3d);let m=x4({scene:i,head:c,maps:l,quality:e});a.add(m.object3d);let h=T6({quality:e}),g=null;try{g=E6(c),d.mesh.geometry=g.geometry}catch(e){console.warn(`LOD отключён:`,e.message)}n.onQuality(e=>{d.setQuality(e),f.setQuality(e),p.setQuality(e),m.setQuality(e),h.setQuality(e),b.refreshHands()});let _={patientNo:0,finished:!1,sex:t,drainedCache:0,lastEvent:``,treatTotal:0},v=(()=>{try{let e=localStorage.getItem(`pore.image`);return[`auto`,`sharp`,`fast`].includes(e)?e:`auto`}catch{return`auto`}})(),y=r7({onTool:e=>b.select(e),onNew:()=>x(),onFinish:()=>S(),onClose:()=>{_.finished=!1},imageMode:v,onImage:e=>{try{localStorage.setItem(`pore.image`,e)}catch{}D.setMode(e)}}),b=t7({physics:u,group:a,camera:o,dom:r.domElement,kit:h,skin:d,controls:s,onMessage:e=>y.message(e)});function x(){_.patientNo++,_.finished=!1;let e=_.patientNo===1&&l7.get(`seed`)?Number(l7.get(`seed`)):1+Math.floor(Math.random()*99999),n=_.patientNo===1&&l7.get(`profile`)?l7.get(`profile`):s7[(_.patientNo-1)%s7.length],r=u.newPatient({seed:e,profile:n});_.treatTotal=u.lesions.filter(u.treatable).length,d.setPatient({phototype:r.phototype,flush:r.flush,age:r.age,sebum:r.sebum});let i=e*7919%c7.length;p.setPatient({sex:t,hairColor:c7[i],grey:Math.max(0,(r.age-30)/20),stubble:t===`male`?.3:0,seed:e}),_.age=r.age,y.hideReport(),y.message(`Пациент № ${_.patientNo}: ${r.lesions} очагов, вмешательства требуют ${_.treatTotal}`)}x();function S(){let e=u.score(),t=u.lesions.map(e=>({...u.lesionReport(e),region:o7[e.region]||e.region||``}));y.showReport({...e,rows:t}),_.finished=!0}let C={capRupture:[`Крышка лопнула`,``],wallRupture:[`Внутренний разрыв — содержимое ушло в ткани`,`bad`],drained:[`Очаг опорожнён`,`good`],puncture:[`Прокол`,``],plugOut:[`Пробка удалена`,`good`],hairOut:[`Волос извлечён, воспаление спадёт`,`good`]},w=new Map,T=0,E=new q;n.onFrame(e=>{y.reportOpen&&(e=0);let n=b.update(e);if(e>0){let t=u.step(Math.min(e,1/30),n);t.length&&function(e){for(let t of e){let e=C[t.type];if(!e)continue;let n=t.type+t.lesion;(w.get(n)||-9)>u.time-2||(w.set(n,u.time),y.message(`${e[0]} · ${t.lesionType&&u.lesions[t.lesion]?.spec.label||``}`.replace(/ · $/,``),e[1]))}}(t)}d.setContacts(u.contacts(n)),p.update(e,o),m.update(u.fluid.state,o,e),g&&g.update(o,d.mesh,f.renderHeight),f.setFocus(o.position.distanceTo(s.target)),(T+=e)>.05&&(T=0,function(){let e=b.state(),n=b.PARAMS[e.tool],r=e.param[e.tool],i;i=e.tool===`tweezers`?r>.6?`широко`:r>.3?`средне`:`узко`:e.tool===`gauze`?r>.5?`смочена`:`сухая`:r.toFixed(1)+` `+n.unit;let a=0;for(let e of u.lesions)u.isDone(e)&&a++;let o=null;if(e.lesion&&e.hasHit){let t=u.lesionReport(e.lesion);o={label:t.label,state:t.state,left:t.left,initial:t.initial,region:o7[e.lesion.region]||``}}y.update({tool:e.tool,force:e.force,pressure:o&&e.force>.05?e.pressure:null,pain:u.stats.pain,damage:Math.min(1,u.stats.damage/Math.max(8,u.lesions.length*.6)),patientNo:_.patientNo,sex:t===`male`?`м`:`ж`,age:_.age||0,total:_.treatTotal,all:u.lesions.length,drained:a,blood:u.stats.bloodLoss,paramInfo:{label:n.label+` (Shift+колесо)`,text:i},lesionInfo:o})}())});let D=a7({h:n,env:f});l7.get(`fixed`)===`1`&&D.setManual(!0),v!==`auto`&&l7.get(`fixed`)!==`1`&&D.setMode(v);let O=0,k=0,A=()=>{O=performance.now()};for(let e of[`pointermove`,`wheel`,`keydown`,`keyup`])addEventListener(e,A,{passive:!0});addEventListener(`pointerdown`,()=>{k++,A()}),addEventListener(`pointerup`,()=>{k=Math.max(0,k-1),A()});let j=new J,M=new J;n.onFrame(()=>{let e=j.distanceToSquared(o.position)+M.distanceToSquared(s.target)>1e-6;j.copy(o.position),M.copy(s.target),e&&A(),D.settle(!k&&performance.now()-O>450&&!_.finished),D.update();let t=r.getDrawingBufferSize(E);y.setImageInfo(Math.round(t.x*n.renderScale)+`×`+Math.round(t.y*n.renderScale)+` → `+t.x+`×`+t.y+(D.info.fps?` · `+D.info.fps.toFixed(0)+` к/с`:``))}),n.onPreRender((e,t)=>{D.begin(),d.preRender(e,t)}),n.setRender(e=>{f.render(e),D.end()}),u7?.remove(),i7({h:n,physics:u,tools:b,newPatient:x}),window.__game={gov:D,h:n,physics:u,skin:d,env:f,hair:p,fluids:m,kit:h,tools:b,hud:y,lod:g,game:_,newPatient:x,finish:S}})().catch(e=>{console.error(e);let t=document.getElementById(`boot`);t&&(t.textContent=`Ошибка запуска: `+e.message)});export{lo as n,xa as t};