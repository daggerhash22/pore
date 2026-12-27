import"./modulepreload-polyfill-BnyTyFZV.js";var nn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},En={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},tc=1e3,nc=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,M=1031,N=1033,P=33776,F=33777,I=33778,L=33779,R=35840,z=35841,B=35842,ee=35843,V=36196,te=37492,H=37496,ne=37488,U=37489,W=37490,re=37491,G=37808,K=37809,ie=37810,q=37811,ae=37812,oe=37813,se=37814,ce=37815,le=37816,ue=37817,de=37818,fe=37819,pe=37820,J=37821,me=36492,Y=36494,he=36495,ge=36283,_e=36284,ve=36285,ye=36286,be=2300,xe=2301,X=2302,Se=2303,Ce=2400,we=2401,Te=2402,Ee=3200,et=`srgb`,tt=`srgb-linear`,nt=`linear`,rt=`srgb`,it=7680,at=35044,ot=35048,st=2e3;function ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var lt={};function ut(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function dt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function ft(...e){e=dt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function pt(...e){e=dt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function mt(...e){let t=e.join(` `);t in lt||(lt[t]=!0,ft(...e))}var ht={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},gt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},_t=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),vt=1234567,yt=Math.PI/180,bt=180/Math.PI;function xt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(_t[e&255]+_t[e>>8&255]+_t[e>>16&255]+_t[e>>24&255]+`-`+_t[t&255]+_t[t>>8&255]+`-`+_t[t>>16&15|64]+_t[t>>24&255]+`-`+_t[n&63|128]+_t[n>>8&255]+`-`+_t[n>>16&255]+_t[n>>24&255]+_t[r&255]+_t[r>>8&255]+_t[r>>16&255]+_t[r>>24&255]).toLowerCase()}function St(e,t,n){return Math.max(t,Math.min(n,e))}function Ct(e,t){return(e%t+t)%t}function wt(e,t,n){return(1-n)*e+n*t}function Tt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Et(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function en(e,t){if(t.constructor===Float32Array)return e;let n=Et(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function tn(e,t){if(t.constructor===Float32Array)return e;let n=Et(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var e={DEG2RAD:yt,RAD2DEG:bt,generateUUID:xt,clamp:St,euclideanModulo:Ct,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:wt,damp:function(e,t,n,r){return wt(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Ct(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(vt=e);let t=vt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*yt},radToDeg:function(e){return e*bt},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:Tt,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:ft(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:tn,denormalize:en},Z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:ft(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(on.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(on.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return an.copy(this).projectOnVector(e),this.sub(an)}reflect(e){return this.sub(an.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},an=new Q,on=new rn,sn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return mt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(cn.makeScale(e,t)),this}rotate(e){return mt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(cn.makeRotation(-e)),this}translate(e,t){return mt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(cn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cn=new sn,ln=new sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),un=new sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),dn=function(){let e={enabled:!0,workingColorSpace:tt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fn(e.r),e.g=fn(e.g),e.b=fn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pn(e.r),e.g=pn(e.g),e.b=pn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?nt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[tt]:{primaries:t,whitePoint:r,transfer:nt,toXYZ:ln,fromXYZ:un,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:et},outputColorSpaceConfig:{drawingBufferColorSpace:et}},[et]:{primaries:t,whitePoint:r,transfer:rt,toXYZ:ln,fromXYZ:un,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:et}}}),e}();function fn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mn,hn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mn===void 0&&(mn=ct(`canvas`)),mn.width=e.width,mn.height=e.height;let t=mn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fn(t[e]/255)*255):t[e]=fn(t[e]);return{data:t,width:e.width,height:e.height}}return ft(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gn=0,_n=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=xt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vn(r[t].image)):e.push(vn(r[t]))}else e=vn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ft(`Texture: Unable to serialize Texture.`),{})}var yn=0,bn=new Q,xn=class e extends gt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=nc,i=nc,a=c,o=u,s=E,l=d,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=xt(),this.name=``,this.source=new _n(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bn).x}get height(){return this.source.getSize(bn).y}get depth(){return this.source.getSize(bn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?ft(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tc:e.x-=Math.floor(e.x);break;case nc:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case tc:e.y-=Math.floor(e.y);break;case nc:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null,xn.DEFAULT_MAPPING=300,xn.DEFAULT_ANISOTROPY=1;var Sn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cn=class extends gt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Sn(0,0,e,t),this.scissorTest=!1,this.viewport=new Sn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _n(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},wn=class extends Cn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tn=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=nc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=nc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},er=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tr.setFromMatrixColumn(e,0).length(),i=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rr,e,ir)}lookAt(e,t,n){let r=this.elements;return sr.subVectors(e,t),sr.lengthSq()===0&&(sr.z=1),sr.normalize(),ar.crossVectors(n,sr),ar.lengthSq()===0&&(Math.abs(n.z)===1?sr.x+=1e-4:sr.z+=1e-4,sr.normalize(),ar.crossVectors(n,sr)),ar.normalize(),or.crossVectors(sr,ar),r[0]=ar.x,r[4]=or.x,r[8]=sr.x,r[1]=ar.y,r[5]=or.y,r[9]=sr.y,r[2]=ar.z,r[6]=or.z,r[10]=sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tr.set(r[0],r[1],r[2]).length(),o=tr.set(r[4],r[5],r[6]).length(),s=tr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nr.copy(this);let c=1/a,l=1/o,u=1/s;return nr.elements[0]*=c,nr.elements[1]*=c,nr.elements[2]*=c,nr.elements[4]*=l,nr.elements[5]*=l,nr.elements[6]*=l,nr.elements[8]*=u,nr.elements[9]*=u,nr.elements[10]*=u,t.setFromRotationMatrix(nr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=st,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=st,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new Q,nr=new er,rr=new Q(0,0,0),ir=new Q(1,1,1),ar=new Q,or=new Q,sr=new Q,cr=new er,lr=new rn,ur=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-St(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(St(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:ft(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lr.setFromEuler(this),this.setFromQuaternion(lr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ur.DEFAULT_ORDER=`XYZ`;var dr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fr=0,pr=new Q,mr=new rn,hr=new er,gr=new Q,_r=new Q,vr=new Q,yr=new rn,br=new Q(1,0,0),xr=new Q(0,1,0),Sr=new Q(0,0,1),Cr={type:`added`},wr={type:`removed`},Tr={type:`childadded`,child:null},Er={type:`childremoved`,child:null},ei=class e extends gt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=xt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Q,n=new ur,r=new rn,i=new Q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new er},normalMatrix:{value:new sn}}),this.matrix=new er,this.matrixWorld=new er,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(br,e)}rotateY(e){return this.rotateOnAxis(xr,e)}rotateZ(e){return this.rotateOnAxis(Sr,e)}translateOnAxis(e,t){return pr.copy(e).applyQuaternion(this.quaternion),this.position.add(pr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(br,e)}translateY(e){return this.translateOnAxis(xr,e)}translateZ(e){return this.translateOnAxis(Sr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(_r,gr,this.up):hr.lookAt(gr,_r,this.up),this.quaternion.setFromRotationMatrix(hr),r&&(hr.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(hr),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?pt(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):pt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,vr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,yr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ei.DEFAULT_UP=new Q(0,1,0),ei.DEFAULT_MATRIX_AUTO_UPDATE=!0,ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=class extends ei{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ni={type:`move`},ri=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ni)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ii={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ai={h:0,s:0,l:0},oi={h:0,s:0,l:0};function si(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ci=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dn.workingColorSpace){return this.r=e,this.g=t,this.b=n,dn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dn.workingColorSpace){if(e=Ct(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=si(i,r,e+1/3),this.g=si(i,r,e),this.b=si(i,r,e-1/3)}return dn.colorSpaceToWorking(this,r),this}setStyle(e,t=et){function n(t){t!==void 0&&parseFloat(t)<1&&ft(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:ft(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);ft(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=et){let n=ii[e.toLowerCase()];return n===void 0?ft(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fn(e.r),this.g=fn(e.g),this.b=fn(e.b),this}copyLinearToSRGB(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=et){return dn.workingToColorSpace(li.copy(this),e),Math.round(St(li.r*255,0,255))*65536+Math.round(St(li.g*255,0,255))*256+Math.round(St(li.b*255,0,255))}getHexString(e=et){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dn.workingColorSpace){dn.workingToColorSpace(li.copy(this),t);let n=li.r,r=li.g,i=li.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=dn.workingColorSpace){return dn.workingToColorSpace(li.copy(this),t),e.r=li.r,e.g=li.g,e.b=li.b,e}getStyle(e=et){dn.workingToColorSpace(li.copy(this),e);let t=li.r,n=li.g,r=li.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(oi);let n=wt(ai.h,oi.h,t),r=wt(ai.s,oi.s,t),i=wt(ai.l,oi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new ci;ci.NAMES=ii;var ui=class extends ei{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ur,this.environmentIntensity=1,this.environmentRotation=new ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new Q,fi=new Q,pi=new Q,mi=new Q,hi=new Q,gi=new Q,_i=new Q,vi=new Q,yi=new Q,bi=new Q,xi=new Sn,Si=new Sn,Ci=new Sn,wi=class e{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),di.subVectors(e,t),r.cross(di);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){di.subVectors(r,t),fi.subVectors(n,t),pi.subVectors(e,t);let a=di.dot(di),o=di.dot(fi),s=di.dot(pi),c=fi.dot(fi),l=fi.dot(pi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,mi)!==null&&mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,mi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,mi.x),s.addScaledVector(a,mi.y),s.addScaledVector(o,mi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xi.setScalar(0),Si.setScalar(0),Ci.setScalar(0),xi.fromBufferAttribute(e,t),Si.fromBufferAttribute(e,n),Ci.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xi,i.x),a.addScaledVector(Si,i.y),a.addScaledVector(Ci,i.z),a}static isFrontFacing(e,t,n,r){return di.subVectors(n,t),fi.subVectors(e,t),di.cross(fi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),di.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;hi.subVectors(r,n),gi.subVectors(i,n),vi.subVectors(e,n);let s=hi.dot(vi),c=gi.dot(vi);if(s<=0&&c<=0)return t.copy(n);yi.subVectors(e,r);let l=hi.dot(yi),u=gi.dot(yi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(hi,a);bi.subVectors(e,i);let f=hi.dot(bi),p=gi.dot(bi);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(gi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _i.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_i,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(hi,a).addScaledVector(gi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ea.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ea.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ea.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ea):ea.fromBufferAttribute(r,t),ea.applyMatrix4(e.matrixWorld),this.expandByPoint(ea);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ea),ea.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),la.subVectors(this.max,ca),na.subVectors(e.a,ca),ra.subVectors(e.b,ca),ia.subVectors(e.c,ca),aa.subVectors(ra,na),oa.subVectors(ia,ra),sa.subVectors(na,ia);let t=[0,-aa.z,aa.y,0,-oa.z,oa.y,0,-sa.z,sa.y,aa.z,0,-aa.x,oa.z,0,-oa.x,sa.z,0,-sa.x,-aa.y,aa.x,0,-oa.y,oa.x,0,-sa.y,sa.x,0];return!fa(t,na,ra,ia,la)||(t=[1,0,0,0,1,0,0,0,1],!fa(t,na,ra,ia,la))?!1:(ua.crossVectors(aa,oa),t=[ua.x,ua.y,ua.z],fa(t,na,ra,ia,la))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ea).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ea).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],ea=new Q,ta=new Ti,na=new Q,ra=new Q,ia=new Q,aa=new Q,oa=new Q,sa=new Q,ca=new Q,la=new Q,ua=new Q,da=new Q;function fa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){da.fromArray(e,a);let o=i.x*Math.abs(da.x)+i.y*Math.abs(da.y)+i.z*Math.abs(da.z),s=t.dot(da),c=n.dot(da),l=r.dot(da);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pa=new Q,ma=new Z,ha=0,ga=class extends gt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ha++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=at,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:Et(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix4(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyNormalMatrix(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.transformDirection(e),this.setXYZ(t,pa.x,pa.y,pa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?en(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?tn(e,this.array):Math.round(e*t)}},_a=class extends ga{constructor(e,t,n){super(new Uint16Array(e),t,n)}},va=class extends ga{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ya=class extends ga{constructor(e,t,n){super(new Float32Array(e),t,n)}},ba=new Ti,xa=new Q,Sa=new Q,Ca=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ba.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let t=xa.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xa,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(Sa)),this.expandByPoint(xa.copy(e.center).sub(Sa)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wa=0,Ta=new er,Ea=new ei,eo=new Q,to=new Ti,no=new Ti,ro=new Q,io=class e extends gt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wa++}),this.uuid=xt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?va:_a)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new sn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ta.makeRotationFromQuaternion(e),this.applyMatrix4(Ta),this}rotateX(e){return Ta.makeRotationX(e),this.applyMatrix4(Ta),this}rotateY(e){return Ta.makeRotationY(e),this.applyMatrix4(Ta),this}rotateZ(e){return Ta.makeRotationZ(e),this.applyMatrix4(Ta),this}translate(e,t,n){return Ta.makeTranslation(e,t,n),this.applyMatrix4(Ta),this}scale(e,t,n){return Ta.makeScale(e,t,n),this.applyMatrix4(Ta),this}lookAt(e){return Ea.lookAt(e),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ya(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&ft(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)pt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];to.setFromBufferAttribute(n),this.morphTargetsRelative?(ro.addVectors(this.boundingBox.min,to.min),this.boundingBox.expandByPoint(ro),ro.addVectors(this.boundingBox.max,to.max),this.boundingBox.expandByPoint(ro)):(this.boundingBox.expandByPoint(to.min),this.boundingBox.expandByPoint(to.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)pt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Q,1/0);else if(e){let n=this.boundingSphere.center;if(to.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];no.setFromBufferAttribute(n),this.morphTargetsRelative?(ro.addVectors(to.min,no.min),to.expandByPoint(ro),ro.addVectors(to.max,no.max),to.expandByPoint(ro)):(to.expandByPoint(no.min),to.expandByPoint(no.max))}to.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ro.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ro));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ro.fromBufferAttribute(a,t),o&&(eo.fromBufferAttribute(e,t),ro.add(eo)),r=Math.max(r,n.distanceToSquared(ro))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ga(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Q,s[e]=new Q;let l=new Q,u=new Q,d=new Q,f=new Z,p=new Z,m=new Z,h=new Q,g=new Q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Q,b=new Q,x=new Q,S=new Q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ga(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Q,i=new Q,a=new Q,o=new Q,s=new Q,c=new Q,l=new Q,u=new Q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ro.fromBufferAttribute(e,t),ro.normalize(),e.setXYZ(t,ro.x,ro.y,ro.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ga(a,r,i)}if(this.index===null)return ft(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ao=new Q,oo=new Q,so=new sn,co=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ao.subVectors(n,t).cross(oo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ao),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||so.getNormalMatrix(e),r=this.coplanarPoint(ao).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lo=0,uo=class extends gt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=xt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ci(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=it,this.stencilZFail=it,this.stencilZPass=it,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?ft(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ci().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new co().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},fo=new Q,po=new Q,mo=new Q,ho=new Q,go=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fo.copy(this.origin).addScaledVector(this.direction,t),fo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){po.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),ho.copy(this.origin).sub(po);let i=e.distanceTo(t)*.5,a=-this.direction.dot(mo),o=ho.dot(this.direction),s=-ho.dot(mo),c=ho.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(po).addScaledVector(mo,d),f}intersectSphere(e,t){if(e.radius<0)return null;fo.subVectors(e.center,this.origin);let n=fo.dot(this.direction),r=fo.dot(fo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,z=O-P*A,B=k-F*A,ee=j-P*N,V=M-F*N,te=ee*B-V*z,H=L*V-R*ee,ne=z*R-B*L;if(r){if(te<0||H<0||ne<0)return null}else if((te<0||H<0||ne<0)&&(te>0||H>0||ne>0))return null;let U=te+H+ne;if(U===0)return null;let W=I*(te*D+H*A+ne*N);return(U>0?W<0:W>0)?null:this.at(W/U,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_o=class extends uo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ci(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vo=new er,yo=new go,bo=new Ca,xo=new Q,So=new Q,Co=new Q,wo=new Q,To=new Q,Eo=new Q,es=new Q,ts=new Q,ns=class extends ei{constructor(e=new io,t=new _o){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Eo.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(To.fromBufferAttribute(s,e),a?Eo.addScaledVector(To,r):Eo.addScaledVector(To.sub(t),r))}t.add(Eo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(i),yo.copy(e.ray).recast(e.near),bo.containsPoint(yo.origin)===!1&&(yo.intersectSphere(bo,xo)===null||yo.origin.distanceToSquared(xo)>(e.far-e.near)**2)||(vo.copy(i).invert(),yo.copy(e.ray).applyMatrix4(vo),(n.boundingBox===null||yo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,yo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,So),e.getVertexPosition(c,Co),e.getVertexPosition(l,wo);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ts.copy(s),ts.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ts);return c<n.near||c>n.far?null:{distance:c,point:ts.clone(),object:e}}(e,t,n,r,So,Co,wo,es);if(u){let e=new Q;wi.getBarycoord(es,So,Co,wo,e),i&&(u.uv=wi.getInterpolatedAttribute(i,s,c,l,e,new Z)),a&&(u.uv1=wi.getInterpolatedAttribute(a,s,c,l,e,new Z)),o&&(u.normal=wi.getInterpolatedAttribute(o,s,c,l,e,new Q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Q,materialIndex:0};wi.getNormal(So,Co,wo,t.normal),u.face=t,u.barycoord=e}return u}var is=class extends xn{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},as=class extends ga{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},os=new er,ss=new er,cs=[],ls=new Ti,us=new er,ds=new ns,fs=new Ca,ps=class extends ns{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new as(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,us)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),ls.copy(e.boundingBox).applyMatrix4(os),this.boundingBox.union(ls)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ca),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),fs.copy(e.boundingSphere).applyMatrix4(os),this.boundingSphere.union(fs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fs.copy(this.boundingSphere),fs.applyMatrix4(n),e.ray.intersectsSphere(fs)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,os),ss.multiplyMatrices(n,os),ds.matrixWorld=ss,ds.raycast(e,cs);for(let e=0,n=cs.length;e<n;e++){let n=cs[e];n.instanceId=i,n.object=this,t.push(n)}cs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new as(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(r*this.count),r,this.count,k,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ms=new Ca,hs=new Z(.5,.5),gs=new Q,_s=class{constructor(e=new co,t=new co,n=new co,r=new co,i=new co,a=new co){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=st,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){return ms.center.set(0,0,0),ms.radius=.7071067811865476+hs.distanceTo(e.center),ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(gs.x=r.normal.x>0?e.max.x:e.min.x,gs.y=r.normal.y>0?e.max.y:e.min.y,gs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vs=new er,ys=class e{constructor(){this.coordinateSystem=st,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];vs.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new _s),n[e].setFromProjectionMatrix(vs,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _s),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},bs=class extends xn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xs=class extends xn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ss=class extends xn{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _n(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cs=class extends Ss{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ws=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ts=class e extends io{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ya(c,3)),this.setAttribute(`normal`,new ya(l,3)),this.setAttribute(`uv`,new ya(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Es=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new Z:new Q);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Q,r=[],i=[],a=[],o=new Q,s=new er;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Q)}i[0]=new Q,a[0]=new Q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(St(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(St(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ec=class extends Es{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new Z){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends ec{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var rc=new Q,ic=new Q,ac=new r,oc=new r,sc=new r,cc=class extends Es{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Q){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ic.subVectors(n[0],n[1]).add(n[0]),s=ic);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(rc.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=rc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ac.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),oc.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),sc.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(ac.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),oc.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),sc.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(ac.calc(o),oc.calc(o),sc.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lc(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function uc(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function dc(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var fc=class extends Es{constructor(e=new Z,t=new Z,n=new Z,r=new Z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(dc(e,n.x,r.x,i.x,a.x),dc(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pc=class extends Es{constructor(e=new Q,t=new Q,n=new Q,r=new Q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Q){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(dc(e,n.x,r.x,i.x,a.x),dc(e,n.y,r.y,i.y,a.y),dc(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mc=class extends Es{constructor(e=new Z,t=new Z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new Z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends Es{constructor(e=new Q,t=new Q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new Q){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gc=class extends Es{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=this.v0,r=this.v1,i=this.v2;return t.set(uc(e,n.x,r.x,i.x),uc(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends Es{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){let n=this.v0,r=this.v1,i=this.v2;return t.set(uc(e,n.x,r.x,i.x),uc(e,n.y,r.y,i.y),uc(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends Es{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new Z){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(lc(a,o.x,s.x,c.x,l.x),lc(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Z().fromArray(n))}return this}},yc=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:cc,CubicBezierCurve:fc,CubicBezierCurve3:pc,EllipseCurve:ec,LineCurve:mc,LineCurve3:hc,QuadraticBezierCurve:gc,QuadraticBezierCurve3:_c,SplineCurve:vc}),bc=class extends Es{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new yc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new yc[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},xc=class extends bc{constructor(e){super(),this.type=`Path`,this.currentPoint=new Z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new mc(this.currentPoint.clone(),new Z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new gc(this.currentPoint.clone(),new Z(e,t),new Z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new fc(this.currentPoint.clone(),new Z(e,t),new Z(n,r),new Z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new vc([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ec(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sc=class extends xc{constructor(e){super(e),this.uuid=xt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new xc().fromJSON(n))}return this}};function Cc(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=wc(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=wc(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(cl(o))}i.sort(il);for(let e=0;e<i.length;e++)n=al(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ec(a,o,n,s,c,l,0),o}function wc(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=yl(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=yl(i/r|0,e[i],e[i+1],a);return a&&pl(a,a.next)&&(bl(a),a=a.next),a}function Tc(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(pl(n,n.next)||fl(n.prev,n,n.next)===0)){if(bl(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ec(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=sl(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?tl(e,r,i,a):el(e))t.push(c.i,e.i,l.i),bl(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=nl(Tc(e),t),Ec(e,t,n,r,i,a,2)):o===2&&rl(e,t,n,r,i,a):Ec(Tc(e),t,n,r,i,a,1);break}}}function el(e){let t=e.prev,n=e.next;if(fl(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&ul(r,o,i,s,a,c,p.x,p.y)&&fl(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tl(e,t,n,r){let i=e.prev,a=e.next;if(fl(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=sl(f,p,t,n,r),_=sl(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ul(o,l,s,u,c,d,v.x,v.y)&&fl(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ul(o,l,s,u,c,d,y.x,y.y)&&fl(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ul(o,l,s,u,c,d,v.x,v.y)&&fl(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ul(o,l,s,u,c,d,y.x,y.y)&&fl(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function nl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!pl(r,i)&&ml(r,n,n.next,i)&&_l(r,i)&&_l(i,r)&&(t.push(r.i,n.i,i.i),bl(n),bl(n.next),n=e=i),n=n.next}while(n!==e);return Tc(n)}function rl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&dl(o,e)){let s=vl(o,e);o=Tc(o,o.next),s=Tc(s,s.next),Ec(o,t,n,r,i,a,0),Ec(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function il(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function al(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(pl(e,n))return n;do{if(pl(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ll(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);_l(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ol(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=vl(n,e);return Tc(r,r.next),Tc(n,n.next)}function ol(e,t){return fl(e.prev,e,t.prev)<0&&fl(t.next,e,e.next)<0}function sl(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function cl(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ll(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ul(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ll(e,t,n,r,i,a,o,s)}function dl(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ml(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(_l(e,t)&&_l(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(fl(e.prev,e,t.prev)||fl(e,t.prev,t))||pl(e,t)&&fl(e.prev,e,e.next)>0&&fl(t.prev,t,t.next)>0)}function fl(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function pl(e,t){return e.x===t.x&&e.y===t.y}function ml(e,t,n,r){let i=gl(fl(e,t,n)),a=gl(fl(e,t,r)),o=gl(fl(n,r,e)),s=gl(fl(n,r,t));return!!(i!==a&&o!==s||i===0&&hl(e,n,t)||a===0&&hl(e,r,t)||o===0&&hl(n,e,r)||s===0&&hl(n,t,r))}function hl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function gl(e){return e>0?1:e<0?-1:0}function _l(e,t){return fl(e.prev,e,e.next)<0?fl(e,t,e.next)>=0&&fl(e,e.prev,t)>=0:fl(e,t,e.prev)<0||fl(e,e.next,t)<0}function vl(e,t){let n=xl(e.i,e.x,e.y),r=xl(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function yl(e,t,n,r){let i=xl(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function bl(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function xl(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Sl=class{static triangulate(e,t,n=2){return Cc(e,t,n)}},Cl=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];wl(e),Tl(n,e);let a=e.length;t.forEach(wl);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Tl(n,t[e]);let o=Sl.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function wl(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Tl(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var El=class e extends io{constructor(e=new Sc([new Z(.5,.5),new Z(-.5,.5),new Z(-.5,-.5),new Z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ya(r,3)),this.setAttribute(`uv`,new ya(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?eu:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new Q,b=new Q,x=new Q}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Cl.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Cl.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||pt(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new Z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new Z(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=Cl.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);z(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);z(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=Cl.triangulateShape(e,t)}let I=F.length,L=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],L):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),z(x.x,x.y,x.z)):z(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],L):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),z(x.x,x.y,x.z)):z(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);z(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?z(i.x,i.y+g[s-1].y,g[s-1].x+n):z(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];B(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];B(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];B(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];B(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;R(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];R(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function R(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ee(t+r+n,t+i+n,t+i+a,t+r+a)}}}function z(e,t,n){a.push(e),a.push(t),a.push(n)}function B(e,t,i){V(e),V(t),V(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);te(o[0]),te(o[1]),te(o[2])}function ee(e,t,i,a){V(e),V(t),V(a),V(t),V(i),V(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);te(s[0]),te(s[1]),te(s[3]),te(s[1]),te(s[2]),te(s[3])}function V(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function te(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new yc[i.type]().fromJSON(i)),new e(r,t.options)}},eu={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new Z(a,o),new Z(s,c),new Z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new Z(o,1-c),new Z(l,1-d),new Z(f,1-m),new Z(h,1-_)]:[new Z(s,1-c),new Z(u,1-d),new Z(p,1-m),new Z(g,1-_)]}},tu=class e extends io{constructor(e=[new Z(0,-.5),new Z(.5,0),new Z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=St(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new Q,d=new Z,f=new Q,p=new Q,m=new Q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new ya(a,3)),this.setAttribute(`uv`,new ya(o,2)),this.setAttribute(`normal`,new ya(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},nu=class e extends io{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ya(p,3)),this.setAttribute(`normal`,new ya(m,3)),this.setAttribute(`uv`,new ya(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ru=class e extends io{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Q,d=new Q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ya(p,3)),this.setAttribute(`normal`,new ya(m,3)),this.setAttribute(`uv`,new ya(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},iu=class e extends io{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new Q,f=new Q,p=new Q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ya(c,3)),this.setAttribute(`normal`,new ya(l,3)),this.setAttribute(`uv`,new ya(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function au(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(su(i))i.isRenderTargetTexture?(ft(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(su(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ou(e){let t={};for(let n=0;n<e.length;n++){let r=au(e[n]);for(let e in r)t[e]=r[e]}return t}function su(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:dn.workingColorSpace}var lu={clone:au,merge:ou},uu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fu=class extends uo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uu,this.fragmentShader=du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=au(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ci().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Sn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new sn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new er().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pu=class extends fu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},mu=class extends uo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new ci(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ur,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hu=class extends mu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Z(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ci(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ci(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ci(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},gu=class extends uo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ee,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_u=class extends uo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function yu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var bu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},xu=class extends bu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ce,endingEnd:Ce}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case we:i=e,o=2*t-n;break;case Te:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case we:a=e,s=2*n-t;break;case Te:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Su=class extends bu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Cu=class extends bu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wu=class extends bu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ed(n,t,g,y,r);i[p]=Tu(x,o,_,b,m)}return i}};function Tu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Eu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ed(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Tu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Eu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var td=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vu(t,this.TimeBufferType),this.values=vu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vu(e.times,Array),values:vu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),yu(e.settings)&&(n.settings={inTangents:vu(e.settings.inTangents,Array),outTangents:vu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case be:t=this.InterpolantFactoryMethodDiscrete;break;case xe:t=this.InterpolantFactoryMethodLinear;break;case X:t=this.InterpolantFactoryMethodSmooth;break;case Se:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return ft(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return be;case this.InterpolantFactoryMethodLinear:return xe;case this.InterpolantFactoryMethodSmooth:return X;case this.InterpolantFactoryMethodBezier:return Se}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;yu(this.settings)&&(nd(this.settings.inTangents,e),nd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;yu(this.settings)&&(rd(this.settings.inTangents,e),rd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(pt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){pt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){pt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){pt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===X,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,yu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function nd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function rd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}td.prototype.ValueTypeName=``,td.prototype.TimeBufferType=Float32Array,td.prototype.ValueBufferType=Float32Array,td.prototype.DefaultInterpolation=xe;var id=class extends td{constructor(e,t,n){super(e,t,n)}};id.prototype.ValueTypeName=`bool`,id.prototype.ValueBufferType=Array,id.prototype.DefaultInterpolation=be,id.prototype.InterpolantFactoryMethodLinear=void 0,id.prototype.InterpolantFactoryMethodSmooth=void 0;var ad=class extends td{constructor(e,t,n,r){super(e,t,n,r)}};ad.prototype.ValueTypeName=`color`;var od=class extends td{constructor(e,t,n,r){super(e,t,n,r)}};od.prototype.ValueTypeName=`number`;var sd=class extends bu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)rn.slerpFlat(i,0,a,c-o,a,c,s);return i}},cd=class extends td{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new sd(this.times,this.values,this.getValueSize(),e)}};cd.prototype.ValueTypeName=`quaternion`,cd.prototype.InterpolantFactoryMethodSmooth=void 0;var ld=class extends td{constructor(e,t,n){super(e,t,n)}};ld.prototype.ValueTypeName=`string`,ld.prototype.ValueBufferType=Array,ld.prototype.DefaultInterpolation=be,ld.prototype.InterpolantFactoryMethodLinear=void 0,ld.prototype.InterpolantFactoryMethodSmooth=void 0;var ud=class extends td{constructor(e,t,n,r){super(e,t,n,r)}};ud.prototype.ValueTypeName=`vector`;var dd=class extends ei{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new ci(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fd=new er,pd=new Q,md=new Q,hd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new er,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new Z(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(pd),md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(md),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){fd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fd,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gd=new Q,_d=new rn,vd=new Q,yd=class extends ei{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new er,this.projectionMatrix=new er,this.projectionMatrixInverse=new er,this.coordinateSystem=st,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gd,_d,vd),vd.x===1&&vd.y===1&&vd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gd,_d,vd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(gd,_d,vd),vd.x===1&&vd.y===1&&vd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gd,_d,vd.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bd=new Q,xd=new Z,Sd=new Z,Cd=class extends yd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bt*2*Math.atan(Math.tan(yt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bd.x,bd.y).multiplyScalar(-e/bd.z),bd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bd.x,bd.y).multiplyScalar(-e/bd.z)}getViewSize(e,t){return this.getViewBounds(e,xd,Sd),t.subVectors(Sd,xd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wd=class extends yd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Td=class extends hd{constructor(){super(new wd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ed=class extends dd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.shadow=new Td}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ef=-90,tf=1,nf=class extends ei{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Cd(ef,tf,e,t);r.layers=this.layers,this.add(r);let i=new Cd(ef,tf,e,t);i.layers=this.layers,this.add(i);let a=new Cd(ef,tf,e,t);a.layers=this.layers,this.add(a);let o=new Cd(ef,tf,e,t);o.layers=this.layers,this.add(o);let s=new Cd(ef,tf,e,t);s.layers=this.layers,this.add(s);let c=new Cd(ef,tf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rf=class extends Cd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},af=RegExp(`[\\[\\]\\.:\\/]`,`g`),of=`[^\\[\\]\\.:\\/]`,sf=`((?:WC+[\\/:])*)`.replace(`WC`,of),cf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,of),lf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,of),uf=RegExp(`^`+sf+`([^\\[\\]:\\/]+)?`+cf+lf+`$`),df=[`material`,`materials`,`bones`,`map`],ff=class{constructor(e,t,n){let r=n||pf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(af,``)}static parseTrackName(e){let t=uf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);df.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ft(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){pt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){pt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){pt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){pt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){pt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){pt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){pt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){pt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){pt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){pt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pf.Composite=ff,pf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pf.prototype.GetterByBindingType=[pf.prototype._getValue_direct,pf.prototype._getValue_array,pf.prototype._getValue_arrayElement,pf.prototype._getValue_toArray],pf.prototype.SetterByBindingTypeAndVersioning=[[pf.prototype._setValue_direct,pf.prototype._setValue_direct_setNeedsUpdate,pf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pf.prototype._setValue_array,pf.prototype._setValue_array_setNeedsUpdate,pf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pf.prototype._setValue_arrayElement,pf.prototype._setValue_arrayElement_setNeedsUpdate,pf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pf.prototype._setValue_fromArray,pf.prototype._setValue_fromArray_setNeedsUpdate,pf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mf=new er,hf=class{constructor(e,t,n=0,r=1/0){this.ray=new go(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return mf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mf),this}intersectObject(e,t=!0,n=[]){return _f(e,this,n,t),n.sort(gf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)_f(e[r],this,n,t);return n.sort(gf),n}};function gf(e,t){return e.distance-t.distance}function _f(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)_f(r[e],t,n,!0)}}var vf=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=St(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(St(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var yf=class extends gt{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function bf(e,t,n,r){let i=function(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case j:case M:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case N:return e*t*4/i.components*i.byteLength;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case z:case ee:return Math.max(e,16)*Math.max(t,8)/4;case R:case B:return Math.max(e,8)*Math.max(t,8)/2;case V:case te:case ne:case U:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case H:case W:case re:case G:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case K:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ie:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case q:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ae:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case oe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case se:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ce:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case le:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ue:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case de:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case fe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case pe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case J:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case me:case Y:case he:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ge:case _e:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ve:case ye:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?ft(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function xf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sf(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var Cf={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},wf={common:{diffuse:{value:new ci(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new sn}},envmap:{envMap:{value:null},envMapRotation:{value:new sn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new sn},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ci(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ci(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0},uvTransform:{value:new sn}},sprite:{diffuse:{value:new ci(0xffffff)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}}},Tf={basic:{uniforms:ou([wf.common,wf.specularmap,wf.envmap,wf.aomap,wf.lightmap,wf.fog]),vertexShader:Cf.meshbasic_vert,fragmentShader:Cf.meshbasic_frag},lambert:{uniforms:ou([wf.common,wf.specularmap,wf.envmap,wf.aomap,wf.lightmap,wf.emissivemap,wf.bumpmap,wf.normalmap,wf.displacementmap,wf.fog,wf.lights,{emissive:{value:new ci(0)},envMapIntensity:{value:1}}]),vertexShader:Cf.meshlambert_vert,fragmentShader:Cf.meshlambert_frag},phong:{uniforms:ou([wf.common,wf.specularmap,wf.envmap,wf.aomap,wf.lightmap,wf.emissivemap,wf.bumpmap,wf.normalmap,wf.displacementmap,wf.fog,wf.lights,{emissive:{value:new ci(0)},specular:{value:new ci(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Cf.meshphong_vert,fragmentShader:Cf.meshphong_frag},standard:{uniforms:ou([wf.common,wf.envmap,wf.aomap,wf.lightmap,wf.emissivemap,wf.bumpmap,wf.normalmap,wf.displacementmap,wf.roughnessmap,wf.metalnessmap,wf.fog,wf.lights,{emissive:{value:new ci(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Cf.meshphysical_vert,fragmentShader:Cf.meshphysical_frag},toon:{uniforms:ou([wf.common,wf.aomap,wf.lightmap,wf.emissivemap,wf.bumpmap,wf.normalmap,wf.displacementmap,wf.gradientmap,wf.fog,wf.lights,{emissive:{value:new ci(0)}}]),vertexShader:Cf.meshtoon_vert,fragmentShader:Cf.meshtoon_frag},matcap:{uniforms:ou([wf.common,wf.bumpmap,wf.normalmap,wf.displacementmap,wf.fog,{matcap:{value:null}}]),vertexShader:Cf.meshmatcap_vert,fragmentShader:Cf.meshmatcap_frag},points:{uniforms:ou([wf.points,wf.fog]),vertexShader:Cf.points_vert,fragmentShader:Cf.points_frag},dashed:{uniforms:ou([wf.common,wf.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Cf.linedashed_vert,fragmentShader:Cf.linedashed_frag},depth:{uniforms:ou([wf.common,wf.displacementmap]),vertexShader:Cf.depth_vert,fragmentShader:Cf.depth_frag},normal:{uniforms:ou([wf.common,wf.bumpmap,wf.normalmap,wf.displacementmap,{opacity:{value:1}}]),vertexShader:Cf.meshnormal_vert,fragmentShader:Cf.meshnormal_frag},sprite:{uniforms:ou([wf.sprite,wf.fog]),vertexShader:Cf.sprite_vert,fragmentShader:Cf.sprite_frag},background:{uniforms:{uvTransform:{value:new sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Cf.background_vert,fragmentShader:Cf.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new sn}},vertexShader:Cf.backgroundCube_vert,fragmentShader:Cf.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Cf.cube_vert,fragmentShader:Cf.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Cf.equirect_vert,fragmentShader:Cf.equirect_frag},distance:{uniforms:ou([wf.common,wf.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Cf.distance_vert,fragmentShader:Cf.distance_frag},shadow:{uniforms:ou([wf.lights,wf.fog,{color:{value:new ci(0)},opacity:{value:1}}]),vertexShader:Cf.shadow_vert,fragmentShader:Cf.shadow_frag}};Tf.physical={uniforms:ou([Tf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new sn},clearcoatNormalScale:{value:new Z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new sn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new sn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new sn},sheen:{value:0},sheenColor:{value:new ci(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new sn},transmissionSamplerSize:{value:new Z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new sn},attenuationDistance:{value:0},attenuationColor:{value:new ci(0)},specularColor:{value:new ci(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new sn},anisotropyVector:{value:new Z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new sn}}]),vertexShader:Cf.meshphysical_vert,fragmentShader:Cf.meshphysical_frag};var Ef={r:0,b:0,g:0},ep=new er,tp=new sn;tp.set(-1,0,0,0,1,0,0,0,1);function np(e,t,n,r,i,a){let o=new ci(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(Ef,cu(e)),n.buffers.color.setClear(Ef.r,Ef.g,Ef.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ns(new Ts(1,1,1),new fu({name:`BackgroundCubeMaterial`,uniforms:au(Tf.backgroundCube.uniforms),vertexShader:Tf.backgroundCube.vertexShader,fragmentShader:Tf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ep.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(tp),l.material.toneMapped=dn.getTransfer(i.colorSpace)!==rt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ns(new nu(2,2),new fu({name:`BackgroundMaterial`,uniforms:au(Tf.background.uniforms),vertexShader:Tf.background.vertexShader,fragmentShader:Tf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=dn.getTransfer(i.colorSpace)!==rt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function rp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ip(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ap(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(ft(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&ft(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&ft(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function op(e){let t=this,n=null,r=0,i=!1,a=!1,o=new co,s=new sn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var sp=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new bs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ts(5,5,5),i=new fu({name:`CubemapFromEquirect`,uniforms:au(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ns(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new nf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},cp=256,lp=3,up=20,dp=256,fp=16,pp=3,mp=new Q,hp=new ci,gp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new nf(1,10,null),this._boxMesh=new ns(new Ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(hp));let h=new nf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cp,Tt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?cp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_p(e,!1,!1),n=Math.log2(e)-lp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_p(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`),this._integrationMaterial=vp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/fp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-pp)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(dp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${up}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function _p(e,t,n){return new sp(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:tt,depthBuffer:n})}function vp(e,t,n){return new fu({name:e,uniforms:t,vertexShader:Cf.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function yp(){return vp(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function bp(){return vp(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new gp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new gp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new sp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Sp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Cp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?va:_a)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function wp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Tp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:pt(`WebGLInfo: Unknown draw mode:`,r)}}}}function Ep(e,t,n){let r=new WeakMap,i=new Sn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Tn(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new Z(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function em(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var tm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function nm(e,t,n,r,i,a){let o=new wn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new io;u.setAttribute(`position`,new ya([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ya([0,2,0,0,2,0],2));let d=new pu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ns(u,d),p=new wd(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new wn(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new wn(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ss(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},dn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=tm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var rm=new xn,im=new Ss(1,1),am=new Cs(1),om=new Tn,sm=new t,cm=new bs,lm=[],um=[],dm=new Float32Array(16),fm=new Float32Array(9),pm=new Float32Array(4);function mm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=lm[i];if(a===void 0&&(a=new Float32Array(i),lm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function hm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function gm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function _m(e,t){let n=um[t];n===void 0&&(n=new Int32Array(t),um[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function vm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ym(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hm(n,t))return;e.uniform2fv(this.addr,t),gm(n,t)}}function bm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(hm(n,t))return;e.uniform3fv(this.addr,t),gm(n,t)}}function xm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hm(n,t))return;e.uniform4fv(this.addr,t),gm(n,t)}}function Sm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),gm(n,t)}else{if(hm(n,r))return;pm.set(r),e.uniformMatrix2fv(this.addr,!1,pm),gm(n,r)}}function Cm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),gm(n,t)}else{if(hm(n,r))return;fm.set(r),e.uniformMatrix3fv(this.addr,!1,fm),gm(n,r)}}function wm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),gm(n,t)}else{if(hm(n,r))return;dm.set(r),e.uniformMatrix4fv(this.addr,!1,dm),gm(n,r)}}function Tm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hm(n,t))return;e.uniform2iv(this.addr,t),gm(n,t)}}function eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hm(n,t))return;e.uniform3iv(this.addr,t),gm(n,t)}}function th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hm(n,t))return;e.uniform4iv(this.addr,t),gm(n,t)}}function nh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hm(n,t))return;e.uniform2uiv(this.addr,t),gm(n,t)}}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hm(n,t))return;e.uniform3uiv(this.addr,t),gm(n,t)}}function ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hm(n,t))return;e.uniform4uiv(this.addr,t),gm(n,t)}}function oh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function sh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?oh(im):rm,n.setTexture2D(t||a,i)}function ch(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||sm,i)}function lh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?oh(am):cm,n.setTextureCube(t||a,i)}function uh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||om,i)}function dh(e,t){e.uniform1fv(this.addr,t)}function fh(e,t){let n=mm(t,this.size,2);e.uniform2fv(this.addr,n)}function ph(e,t){let n=mm(t,this.size,3);e.uniform3fv(this.addr,n)}function mh(e,t){let n=mm(t,this.size,4);e.uniform4fv(this.addr,n)}function hh(e,t){let n=mm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gh(e,t){let n=mm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _h(e,t){let n=mm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vh(e,t){e.uniform1iv(this.addr,t)}function yh(e,t){e.uniform2iv(this.addr,t)}function bh(e,t){e.uniform3iv(this.addr,t)}function xh(e,t){e.uniform4iv(this.addr,t)}function Sh(e,t){e.uniform1uiv(this.addr,t)}function Ch(e,t){e.uniform2uiv(this.addr,t)}function wh(e,t){e.uniform3uiv(this.addr,t)}function Th(e,t){e.uniform4uiv(this.addr,t)}function Eh(e,t,n){let r=this.cache,i=t.length,a=_m(n,i),o;hm(r,a)||(e.uniform1iv(this.addr,a),gm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?oh(im):rm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function eg(e,t,n){let r=this.cache,i=t.length,a=_m(n,i);hm(r,a)||(e.uniform1iv(this.addr,a),gm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||sm,a[e])}function tg(e,t,n){let r=this.cache,i=t.length,a=_m(n,i),o;hm(r,a)||(e.uniform1iv(this.addr,a),gm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?oh(am):cm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ng(e,t,n){let r=this.cache,i=t.length,a=_m(n,i);hm(r,a)||(e.uniform1iv(this.addr,a),gm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||om,a[e])}var rg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return vm;case 35664:return ym;case 35665:return bm;case 35666:return xm;case 35674:return Sm;case 35675:return Cm;case 35676:return wm;case 5124:case 35670:return Tm;case 35667:case 35671:return Em;case 35668:case 35672:return eh;case 35669:case 35673:return th;case 5125:return nh;case 36294:return rh;case 36295:return ih;case 36296:return ah;case 35678:case 36198:case 36298:case 36306:case 35682:return sh;case 35679:case 36299:case 36307:return ch;case 35680:case 36300:case 36308:case 36293:return lh;case 36289:case 36303:case 36311:case 36292:return uh}}(t.type)}},ig=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return dh;case 35664:return fh;case 35665:return ph;case 35666:return mh;case 35674:return hh;case 35675:return gh;case 35676:return _h;case 5124:case 35670:return vh;case 35667:case 35671:return yh;case 35668:case 35672:return bh;case 35669:case 35673:return xh;case 5125:return Sh;case 36294:return Ch;case 36295:return wh;case 36296:return Th;case 35678:case 36198:case 36298:case 36306:case 35682:return Eh;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}(t.type)}},ag=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},og=/(\w+)(\])?(\[|\.)?/g;function sg(e,t){e.seq.push(t),e.map[t.id]=t}function cg(e,t,n){let r=e.name,i=r.length;for(og.lastIndex=0;;){let a=og.exec(r),o=og.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){sg(n,l===void 0?new rg(s,e,t):new ig(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ag(s),sg(n,e)),n=e}}}var lg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);cg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ug(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var dg=37297,fg=0,pg=new sn;function mg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var hg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},gg=new Q;function _g(e){return e!==``}function vg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function xg(e){return e.replace(bg,Sg)}function Sg(e,t){let n=Cf[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return xg(n)}var Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wg(e){return e.replace(Cg,Tg)}function Tg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Eg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var e_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},t_={302:`ENVMAP_MODE_REFRACTION`},n_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function r_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return e_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:t_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:n_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(_g).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_g).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_g).join(`
`)).length>0&&(g+=`
`)):(h=[Eg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(_g).join(`
`),g=[Eg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Cf.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=hg[t];return n===void 0?(ft(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Cf.colorspace_pars_fragment,function(e,t){let n=function(e){dn._getMatrix(pg,dn.workingColorSpace,e);let t=`mat3( ${pg.elements.map(e=>e.toFixed(4))} )`;switch(dn.getTransfer(e)){case nt:return[t,`LinearTransferOETF`];case rt:return[t,`sRGBTransferOETF`];default:return ft(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(dn.getLuminanceCoefficients(gg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${gg.x.toFixed(4)}, ${gg.y.toFixed(4)}, ${gg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(_g).join(`
`)),o=xg(o),o=vg(o,n),o=yg(o,n),s=xg(s),s=vg(s,n),s=yg(s,n),o=wg(o),s=wg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ug(i,i.VERTEX_SHADER,v),x=ug(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=mg(i,b,`vertex`),n=mg(i,x,`fragment`);pt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):ft(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new lg(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,dg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var i_=0,a_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new o_(e),t.set(e,n)),n}},o_=class{constructor(e){this.id=i_++,this.code=e,this.usedTimes=0}};function s_(e,t,n,r,i,a){let o=new dr,s=new a_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&ft(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Tf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,z=!!i.aoMap,B=!!i.lightMap,ee=!!i.bumpMap&&i.wireframe===!1,V=!!i.normalMap,te=!!i.displacementMap,H=!!i.emissiveMap,ne=!!i.metalnessMap,U=!!i.roughnessMap,W=i.anisotropy>0,re=i.clearcoat>0,G=i.diffuseRoughness>0,K=i.dispersion>0,ie=i.retroreflectivity>0,q=i.iridescence>0,ae=i.sheen>0,oe=i.transmission>0,se=W&&!!i.anisotropyMap,ce=re&&!!i.clearcoatMap,le=re&&!!i.clearcoatNormalMap,ue=re&&!!i.clearcoatRoughnessMap,de=G&&!!i.diffuseRoughnessMap,fe=q&&!!i.iridescenceMap,pe=q&&!!i.iridescenceThicknessMap,J=ae&&!!i.sheenColorMap,me=ae&&!!i.sheenRoughnessMap,Y=!!i.specularMap,he=!!i.specularColorMap,ge=!!i.specularIntensityMap,_e=oe&&!!i.transmissionMap,ve=oe&&!!i.thicknessMap,ye=!!i.gradientMap,be=!!i.alphaMap,xe=i.alphaTest>0,X=!!i.alphaHash,Se=!!i.extensions,Ce=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ce=e.toneMapping);let we=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,Te={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:dn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?we.length-1:null,envMapSize:R?we[0].width:null,aoMap:z,lightMap:B,bumpMap:ee,normalMap:V,displacementMap:te,emissiveMap:H,normalMapObjectSpace:V&&i.normalMapType===1,normalMapTangentSpace:V&&i.normalMapType===0,packedNormalMap:V&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ne,roughnessMap:U,anisotropy:W,anisotropyMap:se,clearcoat:re,clearcoatMap:ce,clearcoatNormalMap:le,clearcoatRoughnessMap:ue,diffuseRoughness:G,diffuseRoughnessMap:de,dispersion:K,retroreflection:ie,iridescence:q,iridescenceMap:fe,iridescenceThicknessMap:pe,sheen:ae,sheenColorMap:J,sheenRoughnessMap:me,specularMap:Y,specularColorMap:he,specularIntensityMap:ge,transmission:oe,transmissionMap:_e,thicknessMap:ve,gradientMap:ye,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:be,alphaTest:xe,alphaHash:X,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:z&&p(i.aoMap.channel),lightMapUv:B&&p(i.lightMap.channel),bumpMapUv:ee&&p(i.bumpMap.channel),normalMapUv:V&&p(i.normalMap.channel),displacementMapUv:te&&p(i.displacementMap.channel),emissiveMapUv:H&&p(i.emissiveMap.channel),metalnessMapUv:ne&&p(i.metalnessMap.channel),roughnessMapUv:U&&p(i.roughnessMap.channel),anisotropyMapUv:se&&p(i.anisotropyMap.channel),clearcoatMapUv:ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:le&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:J&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:me&&p(i.sheenRoughnessMap.channel),specularMapUv:Y&&p(i.specularMap.channel),specularColorMapUv:he&&p(i.specularColorMap.channel),specularIntensityMapUv:ge&&p(i.specularIntensityMap.channel),transmissionMapUv:_e&&p(i.transmissionMap.channel),thicknessMapUv:ve&&p(i.thicknessMap.channel),alphaMapUv:be&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(V||W),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||be),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&V===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ce,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&dn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:H&&i.emissiveMap.isVideoTexture===!0&&dn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Se&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Se&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Tf[t];n=lu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new r_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function c_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function l_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function d_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||l_),r.length>1&&r.sort(t||u_),i.length>1&&i.sort(t||u_)}}}function f_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new d_,e.set(t,[i])):n>=r.length?(i=new d_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function p_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Q,color:new ci};break;case`SpotLight`:n={position:new Q,direction:new Q,color:new ci,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Q,color:new ci,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Q,skyColor:new ci,groundColor:new ci};break;case`RectAreaLight`:n={color:new ci,position:new Q,halfWidth:new Q,halfHeight:new Q}}return e[t.id]=n,n}}}var m_=0;function h_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function g_(e){let t=new p_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Q);let i=new Q,a=new er,o=new er;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(h_);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=wf.LTC_FLOAT_1,r.rectAreaLTC2=wf.LTC_FLOAT_2):(r.rectAreaLTC1=wf.LTC_HALF_1,r.rectAreaLTC2=wf.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=m_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function __(e){let t=new g_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function v_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new __(e),t.set(n,[a])):r>=i.length?(a=new __(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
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
}`,x_=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],S_=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],C_=new er,w_=new Q,T_=new Q;function E_(e,t,n){let r=new _s,i=new Z,o=new Z,s=new Sn,l=new gu,u=new _u,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new fu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:y_,fragmentShader:b_}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new io;y.setAttribute(`position`,new ga(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ns(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(ft(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){ft(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){ft(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new wn(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ss(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new sp(i.x),p.map.depthTexture=new Cs(i.x,g)):(p.map=new wn(i.x,i.y),p.map.depthTexture=new Ss(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),w_.setFromMatrixPosition(d.matrixWorld),e.position.copy(w_),T_.copy(e.position),T_.add(x_[t]),e.up.copy(S_[t]),e.lookAt(T_),e.updateMatrixWorld(),n.makeTranslation(-w_.x,-w_.y,-w_.z),C_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(C_,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new wn(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function e1(e,t){let n=new function(){let t=!1,n=new Sn,r=null,i=new Sn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ee(e.DEPTH_TEST):V(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ht[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ee(e.STENCIL_TEST):V(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ci(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new Sn().fromArray(F),R=new Sn().fromArray(I);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ee(e.DEPTH_TEST),r.setFunc(3),U(!1),W(1),ee(e.CULL_FACE),ne(0);function ee(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function V(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let te={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};te[103]=e.MIN,te[104]=e.MAX;let H={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ne(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(V(e.BLEND),p=!1);else if(p===!1&&(ee(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:pt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:pt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:pt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:pt(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(te[n],te[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(H[r],H[i],H[o],H[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function U(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function W(t){t===0?V(e.CULL_FACE):(ee(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function re(t,n,i){t?(ee(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):V(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ee,disable:V,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ne,setMaterial:function(t,a){t.side===2?V(e.CULL_FACE):ee(e.CULL_FACE);let o=t.side===1;a&&(o=!o),U(o),t.blending===1&&t.transparent===!1?ne(0):ne(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),re(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ee(e.SAMPLE_ALPHA_TO_COVERAGE):V(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:U,setCullFace:W,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:re,setScissorTest:function(t){t?ee(e.SCISSOR_TEST):V(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){pt(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){pt(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ci(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function t1(e,t,n,r,d,f,p){let m=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Z,_=new WeakMap,v=new Set,y,b=new WeakMap,x=new Set,S=new FinalizationRegistry(e=>x.delete(e)),C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):ct(`canvas`)}function T(e,t,n){let r=1,i=ue(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);y===void 0&&(y=w(n,a));let o=t?w(n,a):y;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),ft(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&ft(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];ft(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||ft(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?nt:dn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,ft(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);r.get(e).__ref=t,x.add(t),S.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(x.delete(t),S.unregister(t))}function F(e){L(e.target)}function I(e){R(e.target)}function L(e){e.removeEventListener(`dispose`,F),P(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=b.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&z(e),Object.keys(i).length===0&&b.delete(n)}r.remove(e)}(e),e.isVideoTexture&&_.delete(e),e.isHTMLTexture&&v.delete(e)}function R(t){t.removeEventListener(`dispose`,I),P(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&L(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),p.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function z(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=b.get(i);delete a[n.__cacheKey],p.memory.textures--}let B=0;function ee(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=p.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)ft(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)ft(`WebGLRenderer: Texture marked for update but image is incomplete`);else{G(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function V(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=W(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=dn.getPrimaries(dn.workingColorSpace),r=i.colorSpace===``?null:dn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=T(i.image[e],!0,d.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=le(i,m[e]);let h=m[0],g=f.convert(i.format,i.colorSpace),_=f.convert(i.type),v=A(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=M(i,h),C;if(U(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=j(i.format===O,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?ft(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=ue(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(i)&&i.mipmapsAutoUpdate===!0&&D(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[tc]:e.REPEAT,[nc]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},H={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function U(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&ft(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,te[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,H[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,H[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,d.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function W(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,F),N(n));let i=n.source,a=b.get(i);a===void 0&&(a={},b.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},p.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&z(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function re(e,t,n){return Math.floor(Math.floor(e/n)/t)}function G(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=W(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=dn.getPrimaries(dn.workingColorSpace),r=i.colorSpace===``?null:dn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=T(i.image,!1,d.maxTextureSize);t=le(i,t);let r=f.convert(i.format,i.colorSpace),u=f.convert(i.type),p=A(i.internalFormat,r,u,i.normalized,i.colorSpace,i.isVideoTexture);U(o,i);let m,h=i.mipmaps,g=i.isVideoTexture!==!0,_=l.__version===void 0||s===!0,y=c.dataReady,b=M(i,t);if(i.isDepthTexture)p=j(i.format===O,i.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,u,null));else if(i.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,u,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,u,m.data);i.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=re(n.start,r.width,4),c=re(t.start,r.width,4);n.start<=i+1&&a===c&&re(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,u)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,u,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(g){if(y){if(i.layerUpdates.size>0){let t=bf(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else ft(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,u,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,u,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,u,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,u,m.data):r===null?ft(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=bf(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,u,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,u,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,u,t.data)}else if(i.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,u,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,u,t.data);else if(i.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,u,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),v.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of v)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=ue(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,u,m):n.texImage2D(e.TEXTURE_2D,t,p,r,u,m);i.generateMipmaps=!1}else if(g){if(_){let r=ue(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,u,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,u,t);E(i)&&i.mipmapsAutoUpdate===!0&&D(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function K(t,i,a,o,s,c){let l=f.convert(a.format,a.colorSpace),u=f.convert(a.type),d=A(a.internalFormat,l,u,a.normalized,a.colorSpace),p=r.get(i),h=r.get(a);if(h.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ce(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,se(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ie(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ce(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=f.convert(a.format,a.colorSpace),s=f.convert(a.type),c=A(a.internalFormat,o,s,a.normalized,a.colorSpace);ce(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,se(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function q(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?V(i.depthTexture,0):ee(i.depthTexture,0);let l=s.__webglTexture,u=se(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ce(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ce(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ae(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)q(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?q(i.__webglFramebuffer[0],t,0):q(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ie(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ie(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let oe=[];function se(e){return Math.min(d.maxSamples,e.samples)}function ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function le(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(dn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&ft(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):pt(`WebGLTextures: Unsupported texture color space:`,n)),t}function ue(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=B;return e>=d.maxTextures&&ft(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),B+=1,e},this.resetTextureUnits=function(){B=0},this.getTextureUnits=function(){return B},this.setTextureUnits=function(e){B=e},this.setTexture2D=ee,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?G(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?G(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=V,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&K(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ae(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,I),N(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,p.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),p.memory.textures++)}if(t.samples>0&&ce(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=A(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ie(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),U(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)K(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else K(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)?D(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),U(l,o),K(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),E(o)&&D(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),U(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)K(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else K(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)?D(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ae(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),h===!0&&(oe.length=0,oe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&oe.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,oe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&h){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ce,this.dispose=function(){for(let e of x){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?R(t):L(t))}x.clear(),v.clear()}}function n1(e,t){return{convert:function(n,r=``){let i,a=dn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var r1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i1=`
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

}`,a1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ws(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fu({vertexShader:r1,fragmentShader:i1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ns(new nu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},o1=class extends gt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new a1,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new Z,k=null,A=null,j=new Cd;j.viewport=new Sn;let M=new Cd;M.viewport=new Sn;let N=[j,M],P=new rf,F=null,I=null;function L(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,z);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,V.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function z(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function B(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ri,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ri,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ri,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&ft(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&ft(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,z),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new wn(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new Ss(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new wn(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),V.setContext(r),V.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;B(P,i);for(let e=0;e<a.length;e++)B(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=bt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ee=null,V=new xf;V.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new Cd,o.layers.enable(n),o.viewport=new Sn,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ws,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},s1=new er,c1=new sn;c1.set(-1,0,0,0,1,0,0,0,1);function l1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(s1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(c1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function u1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?ft(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):ft(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var d1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),f1=null,p1=class{constructor(e={}){let{canvas:t=function(){let e=ct(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:_=d}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=_,w=new Set([N,M,A]),T=new Set([d,g,m,x,y,b]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[]},k=null,P=null,F=[],I=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,z=!1,B=null,ee=null,V=null,te=null;this._outputColorSpace=et;let H=0,ne=0,U=null,W=-1,re=null,G=new Sn,K=new Sn,ie=null,q=new ci(0),ae=0,oe=t.width,se=t.height,ce=1,le=null,ue=null,de=new Sn(0,0,oe,se),fe=new Sn(0,0,oe,se),pe=!1,J=new _s,me=new ys,Y=!1,he=!1,ge=new er,_e=new Q,ve=new Sn,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return U===null?ce:1}let X=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,Te,Ee,tt,nt,rt,it,at,ot,lt,dt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,en,!1),t.addEventListener(`webglcontextrestored`,tn,!1),t.addEventListener(`webglcontextcreationerror`,nn,!1),X===null){let t=`webgl2`;if((X=Se(t,e))===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Tt()}catch(e){throw t.removeEventListener(`webglcontextlost`,en,!1),t.removeEventListener(`webglcontextrestored`,tn,!1),t.removeEventListener(`webglcontextcreationerror`,nn,!1),pt(`WebGLRenderer: `+e.message),e}function Tt(){Ce=new Sp(X),Ce.init(),St=new n1(X,Ce),we=new ap(X,Ce,e,St),Te=new e1(X,Ce),we.reversedDepthBuffer&&h&&Te.buffers.depth.setReversed(!0),ee=X.createFramebuffer(),V=X.createFramebuffer(),te=X.createFramebuffer(),Ee=new Tp(X),tt=new c_,nt=new t1(X,Ce,Te,tt,we,St,Ee),rt=new xp(R),it=new Sf(X),Ct=new rp(X,it),at=new Cp(X,it,Ee,Ct),ot=new em(X,at,it,Ct,Ee),yt=new Ep(X,we,nt),gt=new op(tt),lt=new s_(R,rt,Ce,we,Ct,gt),dt=new l1(R,tt),mt=new f_,ht=new v_(Ce),vt=new np(R,rt,Te,ot,S,s),_t=new E_(R,ot,we),wt=new u1(X,Ee,we,Te),bt=new ip(X,Ce,Ee),xt=new wp(X,Ce,Ee),Ee.programs=lt.programs,R.capabilities=we,R.extensions=Ce,R.properties=tt,R.renderLists=mt,R.shadowMap=_t,R.state=Te,R.info=Ee}C!==1009&&(L=new nm(C,t.width,t.height,o,r,i));let Et=new o1(R,X);function en(e){e.preventDefault(),ut(`WebGLRenderer: Context Lost.`),z=!0}function tn(){ut(`WebGLRenderer: Context Restored.`),z=!1;let e=Ee.autoReset,t=_t.enabled,n=_t.autoUpdate,r=_t.needsUpdate,i=_t.type;Tt(),Ee.autoReset=e,_t.enabled=t,_t.autoUpdate=n,_t.needsUpdate=r,_t.type=i}function nn(e){pt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Z(e){let t=e.target;t.removeEventListener(`dispose`,Z),function(e){(function(e){let t=tt.get(e).programs;t!==void 0&&(t.forEach(function(e){lt.releaseProgram(e)}),e.isShaderMaterial&&lt.releaseShaderCache(e))})(e),tt.remove(e)}(t)}function rn(e,t,n,r){B!==null&&e.isNodeMaterial&&B.setObject(r,e),Y===!0&&gt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,gn(e,t,r),e.side=0,e.needsUpdate=!0,gn(e,t,r),e.side=2):gn(e,t,r)}this.xr=Et,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&(ce=e,this.setSize(oe,se,!1))},this.getSize=function(e){return e.set(oe,se)},this.setSize=function(e,n,r=!0){Et.isPresenting?ft(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)pt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){ft(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}L.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(G)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),Te.viewport(G.copy(de).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),Te.scissor(K.copy(fe).multiplyScalar(xe()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){Te.setScissorTest(pe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(U!==null){let t=U.texture.format;e=w.has(t)}if(e){let e=U.texture.type,t=T.has(e),n=vt.getClearColor(),r=vt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,X.clearBufferuiv(X.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,X.clearBufferiv(X.COLOR,0,D))}else r|=X.COLOR_BUFFER_BIT}t&&(r|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&X.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),B=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,en,!1),t.removeEventListener(`webglcontextrestored`,tn,!1),t.removeEventListener(`webglcontextcreationerror`,nn,!1),vt.dispose(),mt.dispose(),ht.dispose(),nt.dispose(),tt.dispose(),rt.dispose(),ot.dispose(),at.dispose(),Ct.dispose(),wt.dispose(),lt.dispose(),Et.dispose(),Et.removeEventListener(`sessionstart`,on),Et.removeEventListener(`sessionend`,sn),cn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ye),nt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=U===null?R.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:dn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=rt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(g=R.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=_===void 0?0:_.length,b=tt.get(r),x=P.state.lights;if(Y===!0&&(he===!0||e!==re)){let t=e===re&&r.id===W;gt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==gt.numPlanes||b.numIntersection!==gt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===hn(P.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=tt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=gn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):gn(r,t,i),B&&r.isNodeMaterial&&B.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),A=b.uniforms;if(Te.useProgram(w.program)&&(D=E=T=!0),r.id!==W&&(W=r.id,E=!0),T||re!==e){Te.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(X,`projectionMatrix`,e.projectionMatrix),k.setValue(X,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(X,_e.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&k.setValue(X,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(X,`isOrthographic`,e.isOrthographicCamera===!0),re!==e&&(re=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(X,`sunShadowMap`,x.state.sunShadowMap,nt),x.state.directionalShadowMap.length>0&&k.setValue(X,`directionalShadowMap`,x.state.directionalShadowMap,nt),x.state.spotShadowMap.length>0&&k.setValue(X,`spotShadowMap`,x.state.spotShadowMap,nt),x.state.pointShadowMap.length>0&&k.setValue(X,`pointShadowMap`,x.state.pointShadowMap,nt)),i.isSkinnedMesh){k.setOptional(X,i,`bindMatrix`),k.setOptional(X,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(X,`boneTexture`,e.boneTexture,nt))}i.isBatchedMesh&&(k.setOptional(X,i,`batchingTexture`),k.setValue(X,`batchingTexture`,i._matricesTexture,nt),k.setOptional(X,i,`batchingIdTexture`),k.setValue(X,`batchingIdTexture`,i._indirectTexture,nt),k.setOptional(X,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(X,`batchingColorTexture`,i._colorsTexture,nt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&yt.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(X,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(f1===null&&(f1=new is(d1,16,16,j,v),f1.name=`DFG_LUT`,f1.minFilter=c,f1.magFilter=c,f1.wrapS=nc,f1.wrapT=nc,f1.generateMipmaps=!1,f1.needsUpdate=!0),f1)),E){if(k.setValue(X,`toneMappingExposure`,R.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&dt.refreshFogUniforms(A,a),dt.refreshMaterialUniforms(A,r,ce,se,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}lg.upload(X,_n(b),A,nt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(lg.upload(X,_n(b),A,nt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(X,`center`,i.center),k.setValue(X,`modelViewMatrix`,i.modelViewMatrix),k.setValue(X,`normalMatrix`,i.normalMatrix),k.setValue(X,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];wt.update(n,w),wt.bind(n,w)}}return w}(e,t,n,r,i);Te.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=at.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;Ct.setup(i,r,s,n,l);let g,_=bt;if(l!==null&&(g=it.get(l),(_=xt).setIndex(g)),i.isMesh)r.wireframe===!0?(Te.setLineWidth(r.wireframeLinewidth*xe()),_.setMode(X.LINES)):_.setMode(X.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),Te.setLineWidth(e*xe()),i.isLineSegments?_.setMode(X.LINES):i.isLineLoop?_.setMode(X.LINE_LOOP):_.setMode(X.LINE_STRIP)}else i.isPoints?_.setMode(X.POINTS):i.isSprite&&_.setMode(X.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?it.get(l).bytesPerElement:1,o=tt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(X,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(p,h,t)}else _.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),B!==null&&B.renderStart(e,t,n),P=ht.get(n),P.init(t),I.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),B!==null&&B.updateLights(P.state.lightsArray),he=this.localClippingEnabled,(Y=gt.init(this.clippingPlanes,he))===!0&&gt.setGlobalState(this.clippingPlanes,t),B!==null&&_t.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];rn(o,n,t,e),r.add(o)}else rn(i,n,t,e),r.add(i)}}),P=I.pop(),B!==null&&B.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=tt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let an=null;function on(){cn.stop()}function sn(){cn.start()}let cn=new xf;function ln(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:J;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=ot.update(e),a=e.material;a.visible&&k.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:J;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ot.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,ve.z,s,t)}}else a.visible&&k.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ln(i[e],t,n,r)}function un(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),Y===!0&&gt.setGlobalState(R.clippingPlanes,n),r&&Te.viewport(G.copy(r)),i.length>0&&pn(i,t,n),a.length>0&&pn(a,t,n),o.length>0&&pn(o,t,n),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function fn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new wn(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dn.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||G;a.setSize(o.z*R.transmissionResolutionScale,o.w*R.transmissionResolutionScale);let s=R.getRenderTarget(),c=R.getActiveCubeFace(),l=R.getActiveMipmapLevel();R.setRenderTarget(a),R.getClearColor(q),(ae=R.getClearAlpha())<1&&R.setClearColor(0xffffff,.5),R.clear(),be&&vt.render(n);let f=R.toneMapping;R.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),Y===!0&&gt.setGlobalState(R.clippingPlanes,r),pn(e,n,r),nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,mn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a))}R.setRenderTarget(s,c,l),R.setClearColor(q,ae),p!==void 0&&(r.viewport=p),R.toneMapping=f}function pn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&mn(o,t,n,s,l,c)}}function mn(e,t,n,r,i,a){B!==null&&i.isNodeMaterial&&B.setObject(e,i),e.onBeforeRender(R,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(R,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=2):R.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(R,t,n,r,i,a)}function hn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function gn(e,t,n){t.isScene!==!0&&(t=ye);let r=tt.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=lt.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=lt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=rt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Z),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return vn(e,s),d}else s.uniforms=lt.getUniforms(e),B!==null&&e.isNodeMaterial&&B.build(e,n,s),e.onBeforeCompile(s,R),d=lt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=gt.uniform),vn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=hn(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function _n(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=lg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function vn(e,t){let n=tt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function yn(e){let t=tt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}cn.setAnimationLoop(function(e){an&&an(e)}),typeof self<`u`&&cn.setContext(self),this.setAnimationLoop=function(e){an=e,Et.setAnimationLoop(e),e===null?cn.stop():cn.start()},Et.addEventListener(`sessionstart`,on),Et.addEventListener(`sessionend`,sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){pt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(z===!0)return;B!==null&&B.renderStart(e,t);let n=Et.enabled===!0&&Et.isPresenting===!0,r=L!==null&&(U===null||n)&&L.begin(R,U);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(t),t=Et.getCamera()),e.isScene===!0&&e.onBeforeRender(R,e,t,U),P=ht.get(e,I.length),P.init(t),P.state.textureUnits=nt.getTextureUnits(),I.push(P),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):J.setFromProjectionMatrix(ge,st,t.reversedDepth),he=this.localClippingEnabled,Y=gt.init(this.clippingPlanes,he),k=mt.get(e,F.length),k.init(),F.push(k),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let e=R.xr.getDepthSensingMesh();e!==null&&ln(e,t,-1/0,R.sortObjects)}ln(e,t,0,R.sortObjects),k.finish(),B!==null&&B.updateLights(P.state.lightsArray),R.sortObjects===!0&&k.sort(le,ue),(be=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1)&&vt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Y===!0&&gt.beginShadows();let i=P.state.shadowsArray;if(_t.render(i,e,t),Y===!0&&gt.endShadows(),(r&&L.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)fn(n,r,e,i[t]);be&&vt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];un(k,e,n,n.viewport)}}else r.length>0&&fn(n,r,e,t),be&&vt.render(e),un(k,e,t)}U!==null&&ne===0&&(nt.updateMultisampleRenderTarget(U),nt.updateRenderTargetMipmap(U)),r&&L.end(R),e.isScene===!0&&e.onAfterRender(R,e,t),Ct.resetDefaultState(),W=-1,re=null,I.pop(),I.length>0?(P=I[I.length-1],nt.setTextureUnits(P.state.textureUnits),Y===!0&&gt.setGlobalState(R.clippingPlanes,P.state.camera)):P=null,F.pop(),k=F.length>0?F[F.length-1]:null,B!==null&&B.renderEnd()},this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(e,t,n){let r=tt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),tt.get(e.texture).__webglTexture=t,tt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=tt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){U=e,H=t,ne=n;let r=null,i=!1,a=!1;if(e){let o=tt.get(e);if(o.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(X.FRAMEBUFFER,o.__webglFramebuffer),G.copy(e.viewport),K.copy(e.scissor),ie=e.scissorTest,Te.viewport(G),Te.scissor(K),Te.setScissorTest(ie),W=-1;return}if(o.__webglFramebuffer===void 0)nt.setupRenderTarget(e);else if(o.__hasExternalTextures)nt.rebindTextures(e,tt.get(e.texture).__webglTexture,tt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&tt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);nt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=tt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&nt.useMultisampledRTT(e)===!1?tt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,G.copy(e.viewport),K.copy(e.scissor),ie=e.scissorTest}else G.copy(de).multiplyScalar(ce).floor(),K.copy(fe).multiplyScalar(ce).floor(),ie=pe;if(n!==0&&(r=ee),Te.bindFramebuffer(X.FRAMEBUFFER,r)&&Te.drawBuffers(e,r),Te.viewport(G),Te.scissor(K),Te.setScissorTest(ie),i){let r=tt.get(e.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=tt.get(e.textures[r]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=tt.get(e.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,t.__webglTexture,n)}W=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){pt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=tt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){Te.bindFramebuffer(X.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+s);let u=yn(o);if(u.__formatReadable===!1){pt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){pt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&X.readPixels(t,n,r,i,St.convert(c),St.convert(l),a)}finally{let e=U===null?null:tt.get(U).__webglFramebuffer;Te.bindFramebuffer(X.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=tt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){Te.bindFramebuffer(X.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+s);let d=yn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,f),X.bufferData(X.PIXEL_PACK_BUFFER,a.byteLength,X.STREAM_READ),X.readPixels(t,n,r,i,St.convert(l),St.convert(u),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let p=U===null?null:tt.get(U).__webglFramebuffer;Te.bindFramebuffer(X.FRAMEBUFFER,p);let m=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(X,m,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,f),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,a),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(f),X.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;nt.setTexture2D(e,0),X.copyTexSubImage2D(X.TEXTURE_2D,n,0,0,o,s,i,a),Te.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=St.convert(t.format),_=St.convert(t.type),v;t.isData3DTexture?(nt.setTexture3D(t,0),v=X.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(nt.setTexture2DArray(t,0),v=X.TEXTURE_2D_ARRAY):(nt.setTexture2D(t,0),v=X.TEXTURE_2D),Te.activeTexture(X.TEXTURE0),Te.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,t.flipY),Te.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),Te.pixelStorei(X.UNPACK_ALIGNMENT,t.unpackAlignment);let y=Te.getParameter(X.UNPACK_ROW_LENGTH),b=Te.getParameter(X.UNPACK_IMAGE_HEIGHT),x=Te.getParameter(X.UNPACK_SKIP_PIXELS),S=Te.getParameter(X.UNPACK_SKIP_ROWS),C=Te.getParameter(X.UNPACK_SKIP_IMAGES);Te.pixelStorei(X.UNPACK_ROW_LENGTH,h.width),Te.pixelStorei(X.UNPACK_IMAGE_HEIGHT,h.height),Te.pixelStorei(X.UNPACK_SKIP_PIXELS,l),Te.pixelStorei(X.UNPACK_SKIP_ROWS,u),Te.pixelStorei(X.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=tt.get(e),r=tt.get(t),h=tt.get(n.__renderTarget),g=tt.get(r.__renderTarget);Te.bindFramebuffer(X.READ_FRAMEBUFFER,h.__webglFramebuffer),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,tt.get(e).__webglTexture,i,d+n),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,tt.get(t).__webglTexture,a,m+n)),X.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,X.DEPTH_BUFFER_BIT,X.NEAREST);Te.bindFramebuffer(X.READ_FRAMEBUFFER,null),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||tt.has(e)){let n=tt.get(e),r=tt.get(t);Te.bindFramebuffer(X.READ_FRAMEBUFFER,V),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,n.__webglTexture,i),T?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,r.__webglTexture,a),i===0?T?X.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):X.copyTexSubImage2D(v,a,f,p,l,u,o,s):X.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,X.COLOR_BUFFER_BIT,X.NEAREST);Te.bindFramebuffer(X.READ_FRAMEBUFFER,null),Te.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?X.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?X.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):X.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):X.texSubImage2D(X.TEXTURE_2D,a,f,p,o,s,g,_,h);Te.pixelStorei(X.UNPACK_ROW_LENGTH,y),Te.pixelStorei(X.UNPACK_IMAGE_HEIGHT,b),Te.pixelStorei(X.UNPACK_SKIP_PIXELS,x),Te.pixelStorei(X.UNPACK_SKIP_ROWS,S),Te.pixelStorei(X.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&X.generateMipmap(v),Te.unbindTexture()},this.initRenderTarget=function(e){tt.get(e).__webglFramebuffer===void 0&&nt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?nt.setTextureCube(e,0):e.isData3DTexture?nt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?nt.setTexture2DArray(e,0):nt.setTexture2D(e,0),Te.unbindTexture()},this.resetState=function(){H=0,ne=0,U=null,Te.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return st}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dn._getDrawingBufferColorSpace(e),t.unpackColorSpace=dn._getUnpackColorSpace()}},m1={type:`change`},h1={type:`start`},g1={type:`end`},_1=new go,v1=new co,y1=Math.cos(70*e.DEG2RAD),b1=new Q,x1=2*Math.PI,S1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},C1=1e-6,w1=class extends yf{constructor(e,t=null){super(e,t),this.state=S1.NONE,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:nn.ROTATE,MIDDLE:nn.DOLLY,RIGHT:nn.PAN},this.touches={ONE:En.ROTATE,TWO:En.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new rn,this._lastTargetPosition=new Q,this._quat=new rn().setFromUnitVectors(e.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vf,this._sphericalDelta=new vf,this._scale=1,this._panOffset=new Q,this._rotateStart=new Z,this._rotateEnd=new Z,this._rotateDelta=new Z,this._panStart=new Z,this._panEnd=new Z,this._panDelta=new Z,this._dollyStart=new Z,this._dollyEnd=new Z,this._dollyDelta=new Z,this._dollyDirection=new Q,this._mouse=new Z,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=E1.bind(this),this._onPointerDown=T1.bind(this),this._onPointerUp=e0.bind(this),this._onContextMenu=s0.bind(this),this._onMouseWheel=r0.bind(this),this._onKeyDown=i0.bind(this),this._onTouchStart=a0.bind(this),this._onTouchMove=o0.bind(this),this._onMouseDown=t0.bind(this),this._onMouseMove=n0.bind(this),this._interceptControlDown=c0.bind(this),this._interceptControlUp=l0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=S1.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(m1),this.update(),this.state=S1.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;b1.copy(t).sub(this.target),b1.applyQuaternion(this._quat),this._spherical.setFromVector3(b1),this.autoRotate&&this.state===S1.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=x1:n>Math.PI&&(n-=x1),r<-Math.PI?r+=x1:r>Math.PI&&(r-=x1),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(b1.setFromSpherical(this._spherical),b1.applyQuaternion(this._quatInverse),t.copy(this.target).add(b1),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=b1.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new Q(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new Q(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=b1.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(_1.origin.copy(this.object.position),_1.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_1.direction))<y1?this.object.lookAt(this.target):(v1.setFromNormalAndCoplanarPoint(this.object.up,this.target),_1.intersectPlane(v1,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>C1||8*(1-this._lastQuaternion.dot(this.object.quaternion))>C1||this._lastTargetPosition.distanceToSquared(this.target)>C1?(this.dispatchEvent(m1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?x1/60/60*this.autoRotateSpeed:x1/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){b1.setFromMatrixColumn(t,0),b1.multiplyScalar(-e),this._panOffset.add(b1)}_panUp(e,t){this.screenSpacePanning===!0?b1.setFromMatrixColumn(t,1):(b1.setFromMatrixColumn(t,0),b1.crossVectors(this.object.up,b1)),b1.multiplyScalar(e),this._panOffset.add(b1)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;b1.copy(r).sub(this.target);let i=b1.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(x1*this._rotateDelta.x/t.clientHeight),this._rotateUp(x1*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(x1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-x1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(x1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-x1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(x1*this._rotateDelta.x/t.clientHeight),this._rotateUp(x1*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Z,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function T1(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function E1(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function e0(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(g1),this.state=S1.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function t0(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case nn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=S1.DOLLY;break;case nn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=S1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=S1.ROTATE}break;case nn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=S1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=S1.PAN}break;default:this.state=S1.NONE}this.state!==S1.NONE&&this.dispatchEvent(h1)}function n0(e){switch(this.state){case S1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case S1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case S1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function r0(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===S1.NONE&&(e.preventDefault(),this.dispatchEvent(h1),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(g1))}function i0(e){this.enabled!==!1&&this._handleKeyDown(e)}function a0(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case En.ROTATE:if(this.enableRotate===!1){this.state=S1.NONE;break}this._handleTouchStartRotate(e),this.state=S1.TOUCH_ROTATE;break;case En.PAN:if(this.enablePan===!1){this.state=S1.NONE;break}this._handleTouchStartPan(e),this.state=S1.TOUCH_PAN;break;default:this.state=S1.NONE}break;case 2:switch(this.touches.TWO){case En.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=S1.TOUCH_DOLLY_PAN;break;case En.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=S1.TOUCH_DOLLY_ROTATE;break;default:this.state=S1.NONE}break;default:this.state=S1.NONE}this.state!==S1.NONE&&this.dispatchEvent(h1)}function o0(e){switch(this._trackPointer(e),this.state){case S1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case S1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case S1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case S1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=S1.NONE}}function s0(e){this.enabled!==!1&&e.preventDefault()}function c0(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function l0(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var u0={cream:{thick:[.86,.83,.66],thin:[.8,.72,.42],clear:.1},yellow:{thick:[.8,.69,.37],thin:[.74,.52,.15],clear:.35},green:{thick:[.63,.67,.25],thin:[.47,.5,.08],clear:.4},olive:{thick:[.56,.52,.33],thin:[.38,.33,.12],clear:.55},amber:{thick:[.79,.52,.16],thin:[.62,.3,.035],clear:.8},rosy:{thick:[.81,.51,.37],thin:[.62,.22,.12],clear:.7}},d0=[[`cream`,`yellow`],[`yellow`,`green`],[`cream`,`olive`],[`yellow`,`amber`],[`cream`,`rosy`],[`green`,`amber`]];function f0(e=0,t=null){let[n,r]=t??d0[e?Math.floor(e*.6180339887%1*d0.length):0];return[u0[n],u0[r]]}var p0=(e,t,n)=>e+(t-e)*n;function m0([e,t],n,r,i){for(let a=0;a<3;a++)i[a]=p0(p0(e.thick[a],t.thick[a],n),p0(e.thin[a],t.thin[a],n),r);return i}function h0(e,t=0){let n=Math.min(1,Math.max(0,-t)),r=Math.min(1,Math.max(0,t));return e[0]*=1-.34*n,e[1]*=1-.08*n,e[2]*=1-.55*n,e[0]+=(.46-e[0])*.7*r,e[1]+=(.23-e[1])*.7*r,e[2]+=(.06-e[2])*.7*r,e}var g0=([e,t],n,r)=>Math.min(1,.25*r+p0(e.clear,t.clear,n)*(.4+.6*r)),_0=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches&&Math.min(screen.width,screen.height)<600,$=_0?7:9.1,v0=_0?181:235,y0=_0?0:2,b0=27+2*y0,x0=[-4.6,-3.4,-2.5,-1.85,-1.3,-.8,-.4,-.13,0],S0={pustule:{title:`Pustule`,layers:x0,maturity:.88,epi:.13,dermis:1.9,sac:{y:-.72,rx:1.15,ry:.55},dome:{h:.75,r:1.45},orifice:.3,channel:.24,volume:3.2,open:!1,redness:1},blackhead:{title:`Blackheads`,layers:[-3.6,-3,-2.45,-1.95,-1.45,-.95,-.5,-.14,0],maturity:.95,epi:.14,dermis:2.5,sac:{y:-1.25,rx:.62,ry:.75},dome:{h:.06,r:2.2},orifice:0,channel:0,volume:0,open:!0,redness:.14,comedones:!0},closed:{title:`Closed comedone`,layers:x0,maturity:.75,epi:.13,dermis:1.9,sac:{y:-.84,rx:.56,ry:.66},dome:{h:.52,r:.95},orifice:.32,channel:.29,volume:.45,open:!1,redness:.23,comedo:!0,viscosity:3,hollow:.35,paste:{thick:[.93,.74,.49],thin:[.9,.6,.3]}},maggots:{title:`Maggots`,layers:x0,maturity:.9,epi:.13,dermis:1.9,sac:{y:-1.1,rx:.62,ry:.7},dome:{h:.06,r:2.2},orifice:0,channel:0,volume:0,open:!0,redness:.12,comedones:!0,maggots:!0,paste:{thick:[.86,.79,.52],thin:[.62,.55,.2]}}};function C0(e,t){let n=Math.max(0,Math.min(1,(Math.hypot(e,t)-1.2)/2.6));return n*n*(3-2*n)*(.1*Math.sin(.62*e+.31*t+1.9)+.07*Math.sin(-.38*e+.81*t+.2)+.035*Math.sin(1.33*e-.86*t+4.1))}var w0=e=>7*(.55*e+.45*e*e*e);function T0(e){let t=($-7)/y0;return e<y0?-$+e*t:e>=b0-y0?$-(b0-1-e)*t:w0((e-y0)/26*2-1)}function E0(e,t=v0){let{X:n,N:r,NY:i,id:a,pos:o}=e,s=new Int32Array(t*4),c=new Float32Array(t*4);for(let e=0;e<t;e++){let i=-$+2*$*e/(t-1),a=0;for(;a<r-2&&i>n[a+1];)a++;let o=Math.min(1,Math.max(0,(i-n[a])/(n[a+1]-n[a]))),l=o*o,u=l*o,d=[-.5*u+l-.5*o,1.5*u-2.5*l+1,-1.5*u+2*l+.5*o,.5*u-.5*l];for(let t=0;t<4;t++)s[e*4+t]=Math.min(r-1,Math.max(0,a-1+t)),c[e*4+t]=d[t]}let l=new Float32Array(t*t*3),u=new Float32Array(t*r*3),d=new Float32Array(t*t),f=2*$/(t-1),p=t-1,m=new Float64Array(3),h=new Float64Array(t);for(let e=0;e<t;e++)for(let t=0;t<4;t++)h[e]+=n[s[e*4+t]]*c[e*4+t];let g=new Int32Array(t*4);for(let e=0;e<t*4;e++)g[e]=a(s[e],i-1,0)*3;let _=new Float64Array(t);for(let e=0;e<t;e++)_[e]=e*f-$;function v(e,n,r){let i=(e+$)/f,a=(n+$)/f;for(let o=0;o<6;o++){i=Math.max(0,Math.min(p,i)),a=Math.max(0,Math.min(p,a));let s=Math.min(p-1,i|0),c=Math.min(p-1,a|0),u=i-s+a-c>1,d=u?-3:3,m=((c+u)*t+s+u)*3,h=m+d,g=m+d*t,_=u?s+1-i:i-s,v=u?c+1-a:a-c,y=l[h]-l[m],b=l[h+2]-l[m+2],x=l[g]-l[m],S=l[g+2]-l[m+2],C=e-l[m]-y*_-x*v,w=n-l[m+2]-b*_-S*v;if(C*C+w*w<1e-12||o===5)return r[0]=i*f-$,r[1]=l[m+1]*(1-_-v)+l[h+1]*_+l[g+1]*v,r[2]=a*f-$,r;let T=y*S-b*x;if(T>1e-5){let e=(u?-1:1)/T;i+=(S*C-x*w)*e,a+=(y*w-b*C)*e}else i+=C/f,a+=w/f}}return{M:t,out:l,puff:d,sample:function(e,n,r){let i=Math.max(0,Math.min(p,(e+$)/f)),a=Math.max(0,Math.min(p,(n+$)/f)),o=Math.min(p-1,i|0),s=Math.min(p-1,a|0),c=i-o+a-s>1,u=c?-3:3,d=((s+c)*t+o+c)*3,m=d+u,h=d+u*t,g=c?o+1-i:i-o,_=c?s+1-a:a-s;for(let e=0;e<3;e++)r[e]=l[d+e]*(1-g-_)+l[m+e]*g+l[h+e]*_;return r},material:v,revision:0,height(e,t){return v(e,t,m)[1]},update(){this.revision++;let e=r*i*3;for(let i=0;i<t;i++){let a=i*4,s=g[a],l=g[a+1],d=g[a+2],f=g[a+3],p=c[a],m=c[a+1],_=c[a+2],v=c[a+3],y=h[i];for(let a=0,c=i*3,h=0;a<r;a++,c+=t*3,h+=e){let e=h+s,t=h+l,r=h+d,i=h+f,g=n[a];u[c]=o[e]*p+o[t]*m+o[r]*_+o[i]*v-y,u[c+1]=o[e+1]*p+o[t+1]*m+o[r+1]*_+o[i+1]*v,u[c+2]=o[e+2]*p+o[t+2]*m+o[r+2]*_+o[i+2]*v-g*(p+m+_+v)}}for(let e=0,n=0;e<t;e++){let r=e*4,i=s[r]*t*3,a=s[r+1]*t*3,o=s[r+2]*t*3,f=s[r+3]*t*3,p=c[r],m=c[r+1],h=c[r+2],g=c[r+3],v=_[e];for(let r=0,s=0;r<t;r++,n+=3,s+=3)l[n]=_[r]+u[i+s]*p+u[a+s]*m+u[o+s]*h+u[f+s]*g,l[n+1]=u[i+s+1]*p+u[a+s+1]*m+u[o+s+1]*h+u[f+s+1]*g+d[e*t+r],l[n+2]=v+u[i+s+2]*p+u[a+s+2]*m+u[o+s+2]*h+u[f+s+2]*g}}}}var ev={tip:.87,max:1.3,axis:[-.4008,.9162,0],radius:e=>.018+.092*Math.min(1,e/.87)},tv=_0?768:1e3,nv=-ev.axis[0]/ev.axis[1],rv=e=>e.held?e.r*1.08:.8*ev.radius(ev.tip),iv=.3,av=.55,ov=.06,sv=.016;function cv(e,t){let n=Math.max(0,Math.min(1,Math.min(e.arc[t],e.length-e.arc[t])/Math.max(.12,Math.min(.75,e.length*.45))));return n*(2-n)}function lv(e,t){let n=gv(2*Math.min(e.arc[t],e.length-e.arc[t])/(e.length||1),0,1),r=n*(2-n),i=e.points.length-1,[a,o]=e.points[Math.max(0,t-5)],[s,c]=e.points[t],[l,u]=e.points[Math.min(i,t+5)];if(t>0&&t<i){let n=gv((Math.abs(vv(Math.atan2(u-c,l-s)-Math.atan2(c-o,s-a)))-.3)/.9,0,1);r+=(cv(e,t)-r)*n}return r}var uv=(e,t)=>(.027+.012*e.dig[t])*lv(e,t)*gv(e.length/4.5,.12,1)+(e.gaping?e.half[t]:0),dv=.027,fv=.045,pv=e=>Math.sqrt(Math.max(0,e*e-dv*dv)),mv=.08,hv=1600,gv=(e,t,n)=>Math.max(t,Math.min(n,e)),_v=e=>gv(128+e*420,0,255),vv=e=>Math.atan2(Math.sin(e),Math.cos(e)),yv=Float32Array.from({length:65536},(e,t)=>{let n=Math.sin((t&255)*127.1+(t>>8)*311.7)*43758.5453;return n-Math.floor(n)});function bv(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=n&255,l=n+1&255,u=(r&255)<<8,d=(r+1&255)<<8;return(yv[u|c]*(1-o)+yv[u|l]*o)*(1-s)+(yv[d|c]*(1-o)+yv[d|l]*o)*s}function xv(){let e=[],t=[],n=[],r=0,i=0,a=!1,o=9173,s=0,c=0,l=!1,u=1.2,d=!0,f=()=>{r++,i++,d=!0},p=()=>{r++,i++},m=[],h=[],g=!1,_=0,v=0,y=0,b=()=>(o=o*16807%0x7fffffff)/0x7fffffff;function x(e){!e.r||Math.abs(rv(e)-e.cut)<.012&&e.depth-e.tone<.1||(e.cut=rv(e),e.tone=e.depth,f())}function S(e,t,r,i={}){let a={points:[[e,t]],angle:r,heading:r,length:0,budget:0,live:!0,max:1.05,first:.42,goal:null,...i};a.goal||(a.max*=C,a.first*=C),n.push(a)}let C=1;function w(e,t,n,r,i){for(let a of m){let o=a===e?a.points.length-5:a.points.length;for(let e=1;e<o;e++){let[o,s]=a.points[e-1],[c,l]=a.points[e],u=r-t,d=i-n,p=c-o,m=l-s,g=u*m-d*p;if(Math.abs(g)<1e-9)continue;let _=((o-t)*m-(s-n)*p)/g,v=((o-t)*d-(s-n)*u)/g;if(_<0||_>1||v<0||v>1)continue;let y=t+u*_,b=n+d*_;h.some(e=>Math.hypot(e[0]-y,e[1]-b)<.3)||(h.push([y,b]),f())}}}function T(e,t){let n=0;for(let[r,i]of h)n=Math.max(n,1-Math.hypot(e-r,t-i)/.9);return gv(n*1.6,0,1)}function E(e){e.crossings!==h.length&&(e.crossings=h.length,e.close=[]);for(let t=e.close.length;t<e.points.length;t++)e.close.push(T(...e.points[t]));return e.close}function D(e,t,r){for(let i of n)if(i!==e){for(let e=2;e<i.points.length;e++)if(Math.hypot(i.points[e][0]-t,i.points[e][1]-r)<.05)return!0}return!1}function O(e,t){return(1-Math.min(1,t/(e.length+.04)))**.8*Math.min(1,.5+e.length)*(.022+.095*c+.055*y+(l?.022:0))*(.4+.6*C)}function k(){let r=[];for(let t of e)t.r>0&&!t.held&&(t.lesion||a||v)&&r.push([t.u,t.v,t.r,Math.PI*t.r*t.r]);for(let e of t)r.push([e.u,e.v,e.r,Math.PI*e.r*e.r]);for(let e of n){let t=0;for(let n=1;n<e.points.length;n++){let[i,a]=e.points[n-1],[o,s]=e.points[n],c=Math.hypot(o-i,s-a),l=O(e,t+c/2);r.push([(i+o)/2,(a+s)/2,l,2*l*c]),t+=c}}for(let e of m)for(let t=1;t<e.points.length;t++){if(!e.deep[t])continue;let[n,i]=e.points[t-1],[a,o]=e.points[t],s=Math.hypot(a-n,o-i),c=Math.max(.018,e.half[t]*.8);r.push([(n+a)/2,(i+o)/2,c,2*c*s])}return r}function A(){return n.map(e=>{let t=0;return e.points.map(([n,r],i)=>(i&&(t+=Math.hypot(n-e.points[i-1][0],r-e.points[i-1][1])),[n,r,O(e,t)]))}).filter(e=>e.length>1)}let j=null,M=null,N=2*$/tv,P=null;function F(e,t,n,r){for(let i=t;i<=r;i++)for(let t=(i*tv+e)*4,r=(i*tv+n)*4;t<=r;t+=4)j[t]=j[t+1]=255,j[t+2]=0,j[t+3]=255}function I(e,t,n,r,i,a,o,s=!1,c=!0){let l=r-e,u=i-t,d=1/(l*l+u*u||1e-9),f=Math.max(n,a),p=f+iv,m=gv(Math.floor((Math.min(e,r)-p+$)/N),0,tv-1),h=gv(Math.ceil((Math.max(e,r)+p+$)/N),0,tv-1),g=gv(Math.floor((Math.min(t,i)-p+$)/N),0,tv-1),_=gv(Math.ceil((Math.max(t,i)+p+$)/N),0,tv-1);M?(M[0]=Math.min(M[0],m),M[1]=Math.min(M[1],g),M[2]=Math.max(M[2],h),M[3]=Math.max(M[3],_)):M=[m,g,h,_];let v=(f+.45)**2,y=255*o;for(let r=g;r<=_;r++){let i=(r+.5)*N-$;for(let o=m,f=r*tv+m;o<=h;o++,f++){let r=(o+.5)*N-$,p=((r-e)*l+(i-t)*u)*d;p=p<0?0:p>1?1:p;let m=r-e-l*p,h=i-t-u*p,g=m*m+h*h;if(g>v)continue;let _=Math.sqrt(g)-(n+(a-n)*p),b=f*4,x=_v(_);c&&x<j[b]&&(j[b]=x,j[b+1]=s?0:255);let S=1-_/P[f];if(S>0){let e=y*(S<1?S*S:1);e>j[b+2]&&(j[b+2]=e)}}}}function L(e,t){let n=t=>Math.max(fv,uv(e,t))+.007;for(let r=t;r<e.points.length;r++)I(...e.points[r-1],n(r-1),...e.points[r],n(r),e.gaping?Math.min(.6,.26+3*e.half[r]):.26,!0);e.painted=e.points.length}return{holes:e,pores:t,cracks:n,cuts:m,crosses:h,puncture:function(t,n){let r=e.find(e=>Math.hypot(e.u-t,e.v-n)<.08);if(r)return r;let i={u:t,v:n,r:0,max:0,cut:0,tone:0,depth:0,sunk:0,lesion:!1,held:!1,age:0,bled:0,debt:0};return e.push(i),i},widen:function(e,t){e.r=t,e.max=Math.max(e.max,t),x(e)},seal:function(t,n,r){for(let i=e.length-1;i>=0;i--)Math.hypot(e[i].u-t,e[i].v-n)<r&&e.splice(i,1);f()},tear:function(e,n,r={}){a=!0,C=gv(n/.8,.6,1),u=n,f();let i=e.length?e:[{u:0,v:0}];l=e.length>=5;for(let e of i)t.push({u:e.u,v:e.v,r:.04,goal:(i.length>1?.07:.15)*(.8+.4*b())});if(i.length===1){let{u:e,v:t}=i[0];if(r.type===`fingers`){let n=Math.PI/2+(b()-.5)*.5;S(e,t,n),S(e,t,n+Math.PI+(b()-.5)*.4),S(e,t,n+(b()<.5?1:-1)*(1.3+.4*b()),{max:.5,first:.22})}else{let n=e-(r.x??e),i=t-(r.z??t),a=Math.hypot(n,i)>.12?Math.atan2(i,n)+(b()-.5)*.5:b()*6.28;S(e,t,a),S(e,t,a+2.1+(b()-.5)*.6),S(e,t,a-2.2+(b()-.5)*.6,{first:.34})}return}let o=[i[0]],s=i.slice(1);for(;s.length;){let e=1e9,t,n;for(let r of o)for(let i=0;i<s.length;i++){let a=Math.hypot(r.u-s[i].u,r.v-s[i].v);a<e&&(e=a,t=r,n=i)}let r=s.splice(n,1)[0];o.push(r),e<=1.3&&S(t.u,t.v,Math.atan2(r.v-t.v,r.u-t.u),{goal:r,max:e+.3,first:e})}let c=i.reduce((e,t)=>e+t.u,0)/i.length,d=i.reduce((e,t)=>e+t.v,0)/i.length;for(let e of i)if(S(e.u,e.v,Math.atan2(e.v-d,e.u-c)+(b()-.5)*1.2,{first:.2+.2*b(),max:.9}),l)for(let t=0;t<2;t++)S(e.u,e.v,b()*6.28,{first:.18+.2*b(),max:.4})},rip:function(e,t,r){let i=e=>e.points[e.points.length-1],a=n.find(n=>n.length>.1&&n.length<2.2&&Math.hypot(i(n)[0]-e,i(n)[1]-t)<.4);if(a)a.max=a.first=a.length+.22+.34*b(),a.heading=a.angle+vv(r-a.angle)*.6,a.goal=null,a.live=!0;else if(n.length<22){let n=.28+.42*b();S(e,t,r+(b()-.5)*.9,{first:n,max:n})}if(++v%3==0&&n.length<26){let e=n[Math.floor(b()*n.length)],[t,r]=e.points[Math.floor(e.points.length*(.2+.6*b()))],i=.16+.26*b();S(t,r,e.angle+(b()<.5?1.5:-1.5)+(b()-.5)*.6,{first:i,max:i})}v>=6&&(l=!0),y=Math.min(1,y+.09),f()},incise:function(e,t,n,r=0){let i={points:[[e,t]],arc:[0],half:[0],drawn:[0],loose:[0],over:[0],deep:[!1],dig:[n],owe:[],gave:[],born:[r],depth:n,length:0,held:!0,gaping:!1,painted:0};return m.push(i),p(),i},slice:function(e,t,n,r,i=0){let[a,o]=e.points[e.points.length-1],s=Math.hypot(t-a,n-o);e.depth=Math.max(e.depth,r);let c=Math.min(Math.floor(s/mv),hv-_),l=[];for(let u=1;u<=c;u++){let d=a+(t-a)*u/c,f=o+(n-o)*u/c,[p,m]=e.points[e.points.length-1];w(e,p,m,d,f),e.points.push([d,f]),e.length+=s/c,e.arc.push(e.length),e.half.push(0),e.drawn.push(0),e.loose.push(0),e.over.push(0),e.deep.push(!1),e.dig.push(r),e.born.push(i),l.push(e.points.length-1),_++}for(let t of l){let n=t-1;if(n<1)continue;let r=e.points[n-1],i=e.points[n],a=e.points[t];e.points[n]=[.25*r[0]+.5*i[0]+.25*a[0],.25*r[1]+.5*i[1]+.25*a[1]]}let u=e.points.length-1;return!l.length&&r>e.dig[u]+.02&&(e.dig[u]=r,p()),l.length&&p(),l},deepen:function(e,t){t<=e.depth+.015||(e.depth=t,e.dig.fill(t),p())},restart:function(e,t,n){_-=e.points.length-1,Object.assign(e,{points:[[t,n]],arc:[0],half:[0],drawn:[0],loose:[0],over:[0],deep:[!1],dig:[e.depth],born:[e.born[0]],length:0,painted:0,crossings:-1}),f()},raise:function(e){e.held=!1,f()},lance:function(e,t){e.deep[t]=!0,g=!0,f()},loosen:function(e,t,n,r=!1){let i=E(e)[t],a=i>.05?1:.85;r&&i<=.05||(e.loose[t]=Math.min(a,e.loose[t]+n*(i>.05?1:.22)))},crossed:T,part:function(e,t,n){let r=!1,i=!1;for(let a of m){let o=0,s=E(a),c=.024*gv((a.length-1.2)/2.3,0,1)*Math.min(1,a.depth/.35);for(let r=0;r<a.points.length;r++){let[i,l]=a.points[r],u=a.over[r]=t(i,l),d=s[r],f=lv(a,r)*(u*(.03+.16*a.depth+.04*n)+a.loose[r]*(.045+.045*d)+.008*d+c);a.half[r]+=(f-a.half[r])*Math.min(1,e*7),o=Math.max(o,a.half[r])}let l=o>sv,u=l!==a.gaping;if(l&&!u)for(let e=0;e<a.half.length&&!u;e++)u=Math.abs(a.half[e]-a.drawn[e])>.007;u&&(l&&a.half.every((e,t)=>e>a.drawn[t]-.01)?(a.painted=1,r=!0):i=!0,a.gaping=l,a.drawn=[...a.half])}i?f():r&&p()},points:function(){let r=[];for(let t of e)t.r&&r.push([t.u,t.v]);for(let e of t)r.push([e.u,e.v]);for(let e of n)for(let t=e.points.length-1;t>=0;t-=3)r.push(e.points[t]);return r},damage:function(){return e.reduce((e,t)=>e+(t.r?.15:0),0)+t.length*.2+n.reduce((e,t)=>e+t.length,0)+m.reduce((e,t)=>e+t.length*.2,0)},grow:function(t,r){for(let i of n)if(i.live)for(i.budget=Math.min(i.budget+t*12,.2);i.budget>=ov&&i.live;){let[t,n]=i.points[i.points.length-1],a=Math.hypot(t,n)/u,o=.9+1.25*i.length+.8*a*a+.6*(bv(t*6,n*6)-.5);if(i.length>=i.max||i.length>=i.first&&r<o)break;i.budget-=ov;let s=i.heading+(b()-.5)*2;if(i.goal){let e=Math.hypot(i.goal.u-t,i.goal.v-n);if(e<ov*1.3){i.points.push([i.goal.u,i.goal.v]),i.length+=e,i.live=!1,f();break}s=Math.atan2(i.goal.v-n,i.goal.u-t)+(b()-.5)*1.3}else for(let r of e){let e=r.u-t,a=r.v-n,o=Math.hypot(e,a);o>.1&&o<.6&&Math.abs(vv(Math.atan2(a,e)-i.angle))<1.1&&(i.heading+=vv(Math.atan2(a,e)-i.heading)*.4,s+=vv(Math.atan2(a,e)-s)*.6)}i.angle+=vv(s-i.angle)*.7;let c=i.goal?s:i.angle,l=t+Math.cos(c)*ov,d=n+Math.sin(c)*ov;i.points.push([l,d]),i.length+=ov,f(),i.length>.2&&!i.goal&&D(i,l,d)&&(i.live=!1)}},load:function(e,t){let n=gv(t,0,1);s+=(n-s)*Math.min(1,e*(n>s?14:.7)),(a||v)&&Math.abs(s-c)>.05&&(c=s,f())},step:function(n){for(let t of e)!t.held&&t.r>t.max*av&&(t.r=Math.max(t.max*av,t.r-n*t.max*.7)),x(t);for(let e of t)e.r<e.goal&&(e.r=Math.min(e.goal,e.r+n*e.goal*5),f())},openings:k,radius:function(){let e=0;for(let t of k())e+=t[3];return Math.sqrt(e/Math.PI)},exit:function(e){let t=k(),n=0;for(let e of t)n+=e[3];let r=e*n;for(let e of t)if((r-=e[3])<=0)return e;return t[t.length-1]??[0,0,.05,0]},sweep:function(e){let t=null;for(let e of n)(!t||e.length>t.length)&&(t=e);let r=t?.points;if(!r)for(let e of m){let t=e.points.filter((t,n)=>e.deep[n]);t.length>(r?.length??1)&&(r=t)}if(!r||r.length<2)return null;let i=r.length-1,a=e%(2*i),[o,s]=r[a>i?2*i-a:a];return[o,s,.03,0]},arms:A,paint:function(){if(!j){j=new Uint8Array(tv*tv*4),P=new Float32Array(tv*tv);for(let e=0,t=0;e<tv;e++)for(let n=0;n<tv;n++,t++)P[t]=.24+.2*bv(((n+.5)*N-$)*9,((e+.5)*N-$)*9);F(0,0,tv-1,tv-1),d=!0}if(!d){for(let e of m)e.painted<e.points.length&&L(e,Math.max(1,e.painted));return j}d=!1,M&&F(...M),M=null;for(let t of e)t.r&&I(t.u,t.v,t.max,t.u,t.v,t.max,gv(t.depth*1.6,.25,.85),!1,!1);for(let e of t)I(e.u,e.v,e.r*.9,e.u,e.v,e.r*.9,.7);for(let e of A())for(let t=1;t<e.length;t++)I(...e[t-1],...e[t],.85);for(let e of m)L(e,1);return j},get revision(){return r},get shape(){return i},get lanced(){return g},get torn(){return a},get mush(){return l},get ripped(){return v}}}var Sv=[[1,0],[.93,.035],[.855,.12],[.8,.28],[.73,.52],[.6,.8],[.35,.97],[0,1]],Cv=[[1,0],[.93,.04],[.88,.14],[.95,.3],[1.2,.52],[1.25,.74],[.95,.92],[0,1]];function wv(e,t=Sv){for(let n=1;n<t.length;n++)if(e<=t[n][1]){let[r,i]=t[n-1],[a,o]=t[n];return r+(a-r)*(e-i)/(o-i)}return 0}function Tv(e,t){let n=Math.cos(t),r=Math.sin(t),i=1+.34*(bv(n*3.3+e.seed,r*3.3)-.5)+.16*(bv(n*10+e.seed,r*10)-.5);return Math.max(1.04*e.girth,Math.max(e.r0*(.24+.3*e.tear),.8*e.widest)*i)}var Ev=e=>.24*e.settle-.09*e.tear*(1-e.settle),ey=(e,t)=>Math.max(0,Math.min(1,(1.7*e.socket-t)/(1.35*e.socket))),ty=(e,t)=>ey(e,t)**2*Ev(e),ny=e=>Math.max(e.socket||0,e.free?e.r:e.mouth),ry={reach:1.8,depth:.55},iy=e=>ry.depth*Math.max(0,Math.min(1,(ry.reach-e)/(ry.reach-1)))**2,ay=e=>e>1&&e<ry.reach?-2*ry.depth*(ry.reach-e)/(ry.reach-1)**2:0;function oy(e,t){let n=e-1,r=2*$/n,i=(t.span||t.r0)+.16,a=[],o=e=>Math.max(0,Math.floor((e-i+$)/r)),s=e=>Math.min(n-1,Math.floor((e+i+$)/r));for(let e=o(t.v);e<=s(t.v);e++)for(let c=o(t.u);c<=s(t.u);c++)Math.hypot((c+.5)*r-$-t.u,(e+.5)*r-$-t.v)<i&&a.push(e*n+c);return a}var sy={R:1.45,r:.2},cy=1.7,ly=(e,t,n)=>[t*Math.cos(e)-n*Math.sin(e),t*Math.sin(e)+n*Math.cos(e)],uy=(e,t,n)=>[t*Math.cos(e)+n*Math.sin(e),n*Math.cos(e)-t*Math.sin(e)],dy=sy.r+.05,fy=1.4,py=dy/Math.sqrt(2.96),my=1.05,hy=dy/Math.sqrt(2.1025),gy=cy*.7,_y=Math.sqrt(cy*cy-gy*gy),vy=gy/_y,yy=1.65,by=.55,xy=.85,Sy=(e,t)=>Math.hypot(Math.max(0,Math.abs(e)-yy),Math.max(0,Math.abs(t)-yy)),Cy=e=>e<by?e*e*xy/(2*by):(e-by/2)*xy,wy=e=>e*e,Ty=(e,t,n)=>Math.max(t,Math.min(n,e)),Ey=(e,t,n,r)=>e+Ty(t-e,-n*r,n*r);function e2(e,t,n,r,i){r[0]=t[0],r[1]=t[1],r[2]=t[2],i&&(i[0]=i[1]=i[2]=0);let a=t[0]-e.x,o=t[2]-e.z;if(e.type===`loop`){let s=Math.hypot(a,o);if(s<.4)return r;let c=e.x+a/s*sy.R,l=e.z+o/s*sy.R,u=t[0]-c,d=t[1]-e.y,f=t[2]-l,p=Math.hypot(u,d,f)||1e-6,m=(sy.r+n)/p;r[0]=c+u*m,r[1]=e.y+d*m,r[2]=l+f*m,i&&(i[0]=-o/s,i[2]=a/s)}else if(e.type===`fingers`){let[i,s]=ly(e.yaw||0,a,o),c=(Math.sign(i)||1)*(e.gap*.5+cy*.8),l=i-c,u=t[1]-e.y-cy,d=s*.8,f=Math.hypot(l,u,d)||1e-6,p=(cy+n)/f,[m,h]=uy(e.yaw||0,c+l*p,d*p/.8);r[0]=e.x+m,r[1]=e.y+cy+u*p,r[2]=e.z+h}return r}var t2=f0(0,[`yellow`,`yellow`]),n2=[[.85,.71,.31],[.8,.68,.36],[.17,.003,.002]],r2=.0085,i2=1600,a2=Math.cbrt(r2),o2=.09,s2=.398,c2=.03,l2=[0,-9810,0],u2=7.5,d2=.055,f2=9.6,p2=1.25,m2=.03,h2=.07,g2=.2,_2=.28,v2=3.2,y2=.075,b2=e=>e*e,x2=(e,t)=>Math.max(-t,Math.min(t,e)),S2=.55;function C2(e=f0()){let t=0,n=0,r=0,i=0,a=0,o=!0,s,c,l,u,d=[];function f(e){if(e.length!==i2&&e.length!==i2*3)throw Error(`Wrong particle array size`);return d.push(e),e}let p=()=>f(new Uint8Array(i2)),m=()=>f(new Float32Array(i2)),h=()=>f(new Float32Array(i2*3)),g=h(),_=h(),v=h(),y=p(),b=p(),x=p(),S=f(new Float64Array(i2)),C=m(),w=m(),T=m(),E=m(),D=p(),O=m(),k=m(),A=m(),j=m(),M=m(),N=m(),P=[0,0,0],F=m(),I=h(),L=p(),R=p(),z=h(),B=m(),ee=[],V=[],te=[],H=new Set,ne=p(),U=m(),W=m(),re=new Float32Array(i2*2),G=new Float32Array(i2*3),K=new Uint8Array(i2),ie=new Float32Array(i2*3),q=new Float32Array(i2*3),ae=new Float32Array(i2),oe=new Float32Array(i2),se=new Float32Array(i2),ce=[],le=new Float32Array(i2),ue=new Float32Array(i2),de=new Float64Array(2704),fe=new Uint8Array(i2),pe=Math.ceil(2*$/.3)+5,J=e=>Math.max(1,Math.min(pe-2,Math.floor((e+$)/.3)+2)),me=(e,t)=>J(e)*pe+J(t),Y=new Int32Array(i2),he=new Int32Array(i2*80),ge=new Int32Array(i2*80),_e=new Uint16Array(i2*80),ve=new Int32Array(32**3),ye=new Int32Array(i2),be=new Uint16Array(i2*40),xe=new Uint16Array(be.length),X=new Float32Array(be.length),Se=[0,0,0],Ce=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=Math.hypot(e,t,n)*a2;r>0&&r<s2&&(Ce+=b2(1-r/s2))}function we(e,r,a,s,c=0,l=0,u=0){if(n>=i2)return-1;let f=n++,p=f*3;for(let e of d)e.length===i2?e[f]=0:e[p]=e[p+1]=e[p+2]=0;return g[p]=e,g[p+1]=r,g[p+2]=a,_[p]=c,_[p+1]=l,_[p+2]=u,S[f]=r2,y[f]=s,U[f]=.8+.5*(t++*.6180339887%1),v.set(n2[s],p),O[f]=+(s===2),j[f]=s===0?.35:0,s===0&&(k[f]=Math.sin(f*2.41+a*5.2)*Math.cos(f*.73+r*4.1),et(f)),o=!1,i++,f}let Te=(t,n,r=0,i=0)=>h0(m0(e,r,t,n),i),Ee=(t,n)=>g0(e,t,n);function et(t){let n=t*3,r=O[t],i=k[t]*(1-r),a=T[t],o=E[t],s=y[t]===2,c=s?0:M[t],[l,u,d]=m0(s?t2:e,c,j[t],P);N[t]=s?0:g0(e,c,j[t]),P[0]=l+.06*i,P[1]=u+.05*i,P[2]=d+.08*i,s||h0(P,F[t]*(1-r));let f=4*r*(1-r);v[n]=P[0]*Math.exp(-(1.536+.35*f)*r-.75*a-.8*o*r),v[n+1]=P[1]*Math.exp(-(5.48-.4*f)*r-.9*a*r),v[n+2]=P[2]*Math.exp(-(5.04+.2*f)*r)+r*(.004*a+.003*o)}function tt(e){x[e]=R[e]=L[e]=0,o=!1}let nt=(e,t,n,r)=>r.height(e-.3,t)>n-.14&&r.height(e+.3,t)>n-.14&&r.height(e,t-.3)>n-.14&&r.height(e,t+.3)>n-.14;function rt(e,t){return e*=3,t*=3,Math.sqrt(b2(g[t]-g[e])+b2(g[t+1]-g[e+1])+b2(g[t+2]-g[e+2]))}function it(e,t){let n=e*3;t.grid?.material?(t.grid.material(g[n],g[n+2],Se),I[n]=Se[0],I[n+1]=g[n+1]-Se[1],I[n+2]=Se[2]):(I[n]=g[n],I[n+1]=g[n+1]-t.height(g[n],g[n+2]),I[n+2]=g[n+2]),L[e]=1}function at(e,t){let n=e*3;t.grid?.sample?(t.grid.sample(I[n],I[n+2],Se),g[n]=Se[0],g[n+1]=Se[1]+I[n+1],g[n+2]=Se[2]):g[n+1]=t.height(I[n],I[n+2])+I[n+1]}let ot=e=>e?.type===`fingers`&&e.yaw||0;function st(e,t){let r=e*3,[i,a]=ly(ot(t),g[r]-t.x,g[r+2]-t.z),o=t.type===`fingers`?Math.sign(i)*.5:0,s=S[e];for(let t=0;t<n;t++)if(R[t]&&B[t]===o){if(rt(e,t)<.13)return;s+=S[t]}s>y2||(B[e]=o,z[r]=i-o*(t.gap||0),z[r+1]=g[r+1]-t.y,z[r+2]=a,L[e]=0,R[e]=1,x[e]=2)}let ct=[0,0,0];function lt(e,t,n){let r=t.type===`loop`,i=ot(t),[a,o]=ly(i,g[e]-t.x,g[e+2]-t.z),s=Math.sign(a)||1,c=r?0:s*(t.gap*.5+cy*.8),l=t.y+(r?0:cy),u=r?1:.8,d=a-c,f=o*u,p=Math.sqrt(d*d+f*f),m=r?sy.R:0,h=p?d/p:s,_=p?f/(p*u):0,v=(r?sy.r:cy)+o2+1e-5,y=p<m?-1:1,b=Math.atan2(g[e+1]-l,Math.abs(p-m)),x=r?.23:.095,S=e=>{let r=m+y*v*Math.cos(e),a=l+v*Math.sin(e),[o,s]=uy(i,c+h*r,_*r),u=t.x+o,d=t.z+s;return a<n.height(u,d)+o2?!1:(ct[0]=u,ct[1]=a,ct[2]=d,!0)};for(let t=b,n=b;t<Math.PI/2+x;n=t,t+=x)if(S(t)){for(let e=0,r=n,i=t;e<5&&i>r;e++){let e=(r+i)/2;S(e)?i=e:r=e}return g[e]=ct[0],g[e+1]=ct[1],g[e+2]=ct[2],!0}return!1}let ut=new Uint8Array(i2),dt=new Float32Array(i2);return{x:g,v:_,col:v,kind:y,held:b,contact:x,volume:S,depth:C,anchor:I,attached:R,age:w,clot:T,dried:E,body:A,hollow:D,threads:V,add:we,addDrop:function(e,t,r,i=1.5,o=0){let s=Math.min(i2-n,Math.ceil(i/r2));if(s<=0)return 0;let c=[],l=Math.ceil(Math.cbrt(s)),u=o===2?.7:.42,d=u*Math.cbrt(3*i/(Math.PI*(2+u)*b2(1-u)));for(let e=0;e<=l;e++)for(let t=-l;t<=l;t++)for(let n=-l;n<=l;n++)c.push([t*a2,o2+e*a2,n*a2,b2(t*a2)+b2(d+o2+e*a2)+b2(n*a2)]);c.sort((e,t)=>e[3]-t[3]);for(let n=0;n<s;n++){let i=c[n];we(e+i[0],t+i[1],r+i[2],o)}return a+=s*r2,s*r2},remove:function(e){let t=new Int32Array(n).fill(-1),r=0;for(let i=0;i<n;i++)if(!e(g[i*3],g[i*3+1],g[i*3+2],i)){if(r!==i)for(let e of d)e.length===i2?e[r]=e[i]:e.copyWithin(r*3,i*3,i*3+3);t[i]=r++}if(n===r)return 0;H.clear(),ne.fill(0);for(let e of[ee,V,te]){let n=0;for(let r of e)r.a=t[r.a],r.b=t[r.b],r.a>=0&&r.b>=0&&(e[n++]=r);e.length=n}for(let e of te)H.add(Math.min(e.a,e.b)*i2+Math.max(e.a,e.b)),ne[e.a]++,ne[e.b]++;let a=n-r;return n=r,o=!1,i++,a},bind:function(e){for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n],a=rt(r,i);a<.42&&ee.push({a:r,b:i,length:a})}},grow:function(e,t){w[e]*=S[e]/(S[e]+t),S[e]+=t,o=!1,i++},drain:function(e,t){S[e]-=t,i++},wake:tt,track:f,step:function(e,t){if(!n||e<=0)return;let a=t.tool,d=t.gravity||l2,f=a?.type!==s;s=a?.type;let p=!o||f||d[0]!==c||d[1]!==l||d[2]!==u;c=d[0],l=d[1],u=d[2];let m=!1,h=0;for(let r=0;r<n;r++){if(b[r]===3){W[r]=g2;continue}if(w[r]+=e,y[r]===2&&T[r]===1&&E[r]<1){let e=Math.min(1,Math.max(0,(w[r]*U[r]-30)/60)),t=Math.floor(e*32)!==Math.floor(E[r]*32);E[r]=e,t&&(et(r),m=!0)}if(y[r]===2&&T[r]<1){let e=Math.min(1,Math.max(0,(w[r]*U[r]-4)/16)),t=e*e*(3-2*e),n=Math.floor(t*32)!==Math.floor(T[r]*32);T[r]=t,n&&(et(r),m=!0)}if(b[r]){W[r]=g2,p=m=!0;continue}let n=r*3,i=g[n],o=g[n+1],s=g[n+2];if(R[r]&&f&&tt(r),R[r]){let[t,c]=uy(ot(a),z[n]+B[r]*(a.gap||0),z[n+2]);if(g[n]=a.x+t,g[n+1]=a.y+z[n+1],g[n+2]=a.z+c,b2(g[n]-i)+b2(g[n+1]-o)+b2(g[n+2]-s)>b2(e*(y[r]===0?105:58))){g[n]=i,g[n+1]=o,g[n+2]=s,tt(r),p=!0;continue}h++}else L[r]?(at(r,t),Math.abs(g[n+1]-o)>.0025&&(p=!0)):p=!0;let c=g[n]!==i||g[n+1]!==o||g[n+2]!==s;m||=c,R[r]&&c&&(p=!0),!p&&!R[r]&&(t.collide?.(g,n,r)||t.body?.(g,n,r))&&(g[n]=i,g[n+1]=o,g[n+2]=s,p=!0)}if(!p&&!V.length)m&&i++;else{o=!0,ie.set(g.subarray(0,n*3));for(let e=0;e<n;e++)b[e]!==3&&(ae[e]=t.height(g[e*3],g[e*3+2])+o2,D[e]=t.dip&&t.dip()<-.08?1:0);(function(){ve.fill(-1),oe.fill(0,0,n),r=0;for(let e=0;e<n;e++){if(b[e]===1||b[e]===3)continue;let t=3*e,n=Math.floor(g[t]/s2),i=Math.floor(g[t+1]/s2),a=Math.floor(g[t+2]/s2);for(let o=n-1;o<=n+1;o++)for(let n=i-1;n<=i+1;n++){let i=(o&31)<<10|(n&31)<<5;for(let n=a-1;n<=a+1;n++)for(let a=ve[i|n&31];a>=0;a=ye[a]){let n=3*a,i=b2(g[t]-g[n])+b2(g[t+1]-g[n+1])+b2(g[t+2]-g[n+2]);if(i>=s2*s2||r>=be.length)continue;let o=Math.sqrt(i),s=b2(1-o/s2);oe[e]+=s,oe[a]+=s,be[r]=e,xe[r]=a,X[r++]=o}}let o=(n&31)<<10|(i&31)<<5|a&31;ye[e]=ve[o],ve[o]=e}{let e=0;fe.fill(0,0,n);for(let t of ce)t<n&&b[t]!==1&&b[t]!==3&&!fe[t]&&(ce[e++]=t,fe[t]=1);ce.length=e;for(let e=0;e<n;e++)le[e]=g[e*3+1]-ae[e],se[e]=9,b[e]!==1&&b[e]!==3&&((R[e]||b[e]||le[e]<=.035)&&(se[e]=0),fe[e]||ce.push(e));for(let e=1;e<ce.length;e++){let t=ce[e],n=le[t],r=e-1;for(;r>=0&&le[ce[r]]>n;r--)ce[r+1]=ce[r];ce[r+1]=t}Y.fill(-1,0,n);let t=0,i=(e,n,r)=>{he[t]=Y[e],ge[t]=r,_e[t]=n,Y[e]=t++};for(let e=0;e<r&&t+2<=he.length;e++)X[e]>=.34||(i(be[e],xe[e],e),i(xe[e],be[e],e));for(let e=0;e<2;e++)for(let e of ce)for(let t=Y[e];t>=0;t=he[t]){let n=_e[t],r=X[ge[t]],i=g[e*3+1]-g[n*3+1],a=D[e]?9:i>-.2*r?r:9,o=R[n]?r:i>.8*r?0:i>.3*r?.45*r:a;se[n]+o<se[e]&&(se[e]=se[n]+o)}de.fill(0);for(let e of ce){if(R[e]||b[e]||se[e]>.24)continue;let t=me(g[e*3],g[e*3+2]);le[e]>de[t]&&(de[t]=le[e])}for(let e=0;e<n;e++){let t=me(g[e*3],g[e*3+2]),n=le[e];for(let e=-pe;e<=pe;e+=pe)for(let r=-1;r<=1;r++)de[t+e+r]>n&&(n=de[t+e+r]);ue[e]=n}}})(),function(e){q.fill(0,0,3*n),ut.fill(0,0,n),dt.fill(0,0,n);for(let t=0;t<r;t++){let n=be[t],r=xe[t],i=n*3,a=r*3;if(y[n]===1&&y[r]===1)continue;let o=X[t],s=1-o/s2;if(o<.22&&y[n]!==1&&y[r]!==1){let e=ae[r]-ae[n];e>.1*o?ut[n]=1:e<-.1*o&&(ut[r]=1)}let c=(oe[n]+oe[r])*(.5/Ce)-1,l=y[n]===2&&y[r]===2?.82*(1-Math.max(T[n],T[r])):0,u=Math.min(1,Math.max(0,-c*2.8))*(1-l),d=y[n]===0&&y[r]===0?p2:1,f=Math.max(0,a2-o)*.28+Math.max(0,c)*s*.019-u*s*d*Math.min(.009,Math.max(0,o-a2*.92)*.105),p=Math.min(.07,f)/Math.max(1e-4,o);dt[n]+=Math.abs(p),dt[r]+=Math.abs(p);let m=y[n]===2||y[r]===2,h=Math.max(y[n]===2?A[n]:1,y[r]===2?A[r]:1),v=s*(m?.032+.085*h+.05*(T[n]+T[r]):.17-.12*((j[n]+j[r])/2-.35));if(m&&y[n]!==y[r]&&y[n]!==1&&y[r]!==1){let t=.043*e*s*(1-Math.max(T[n],T[r])),i=(O[r]-O[n])*t*Math.min(S[n],S[r]);O[n]+=i/S[n],O[r]-=i/S[r]}if(y[n]===0&&y[r]===0&&(Math.abs(M[r]-M[n])>.02||Math.abs(F[r]-F[n])>.05)){let t=Math.hypot(_[a]-_[i],_[a+1]-_[i+1],_[a+2]-_[i+2]);if(t>.15){let i=Math.min(.2,.5*e*s*t)*Math.min(S[n],S[r]),a=(M[r]-M[n])*i,o=(F[r]-F[n])*.5*i;M[n]+=a/S[n],M[r]-=a/S[r],F[n]+=o/S[n],F[r]-=o/S[r],et(n),et(r)}}if(ne[n]<3&&ne[r]<3&&o<.27&&(y[n]===2&&y[r]===2&&T[n]>.45&&T[r]>.45||y[n]===0&&y[r]===0&&j[n]<.25&&j[r]<.25&&!b[n]&&!b[r]&&!R[n]&&!R[r])){let e=Math.min(n,r)*i2+Math.max(n,r);H.has(e)||(H.add(e),ne[n]++,ne[r]++,te.push({a:n,b:r,length:Math.max(.12,o)}))}for(let e=0;e<3;e++){let t=(g[a+e]-g[i+e])*p;q[i+e]-=t,q[a+e]+=t;let o=(_[a+e]-_[i+e])*v;!b[n]&&!R[n]&&(_[i+e]+=o),!b[r]&&!R[r]&&(_[a+e]-=o)}}for(let e=0;e<n;e++){if(dt[e]>.5){let t=.5/dt[e];q[3*e]*=t,q[3*e+1]*=t,q[3*e+2]*=t}O[e]>0&&et(e)}}(e),(h||V.length)&&function(e){if(V.length<4)for(let e=0;e<r;e++){let t=be[e],n=xe[e],r=y[t]===2&&y[n]===2&&T[t]>.45&&T[n]>.45;if(!(R[t]===R[n]||X[e]>.34||!r&&(y[t]!==0||y[n]!==0))){if(R[n]){let e=n;n=t,t=e}if(!(!L[n]||b[n]||S[t]+S[n]<1.5*.0085)&&!V.some(e=>e.b===n||rt(t,e.a)<.7)&&(V.push({a:t,b:n,length:X[e],radius:.14,age:0}),V.length>=4))break}}for(let t=V.length-1;t>=0;t--){let n=V[t],{a:r,b:i}=n,a=rt(r,i);a>.4&&(n.age+=e*(a>1.2?1.5:.2));let o=(S[r]+S[i])*Math.exp(-1.5*n.age)/Math.max(.2,a);if(n.radius=Math.min(.16,Math.sqrt(o/Math.PI)),!R[r]||R[i]||n.radius<.029||a>(y[r]===2?1.1:2.1)){V.splice(t,1);continue}let s=Math.min((.025*n.radius+Math.max(0,a-n.length)*.03)/Math.max(.4,a),.0035/Math.max(1e-6,a));n.length=a;for(let e=0;e<3;e++)q[i*3+e]+=(g[r*3+e]-g[i*3+e])*s}}(e),function(e){re.fill(0,0,2*n);let t=()=>{G.fill(0,0,3*n);for(let e=0;e<r;e++){let t=be[e],n=xe[e];if(!K[t]||!K[n])continue;let r=1-X[e]/s2,i=(g[3*n]-g[3*t])*r,a=(g[3*n+2]-g[3*t+2])*r;G[3*t]+=i,G[3*t+1]+=a,G[3*t+2]+=r,G[3*n]-=i,G[3*n+1]-=a,G[3*n+2]+=r}},i=0;for(let e=0;e<n;e++)K[e]=+(y[e]===0&&!b[e]&&!R[e]&&!D[e]&&g[3*e+1]-ae[e]<.5),i+=K[e];if(!(i<8)){t();for(let e=0;e<n;e++)K[e]&&(K[e]=+(Math.hypot(G[3*e],G[3*e+1])>.06*G[3*e+2]));t();for(let t=0;t<n;t++){let n=G[3*t+2];if(!K[t]||n<.7||!(W[t]>0))continue;let r=G[3*t]/n,i=G[3*t+1]/n,a=Math.hypot(r,i);if(a<=m2)continue;let o=Math.min(h2*e,(a-m2)*.08);re[2*t]=r/a*o,re[2*t+1]=i/a*o,W[t]-=o}}}(e),function(e,t,r){let i=Math.sqrt(b2(t[0])+b2(t[1])+b2(t[2]));for(let a=0;a<n;a++){if(b[a]||R[a])continue;let n=a*3,o=se[a]<=.24;if(R[a]){for(let e=0;e<3;e++)g[n+e]+=q[n+e];continue}let s=y[a]===2?(1-T[a])*(1-Math.max(A[a],1-O[a])):0,c=g[n+1]-ae[a],l=.001*i*Math.max(a2,(y[a]===1?c:ue[a])+a2),u=r.loose||0,d=y[a]===0?j[a]-.35+.45*Math.min(.6,O[a]):0,f=d<0?1-4*d:1-.75*d,p=y[a]===0?f2:u2-6.8*s,m=y[a]===1?32:p*(1-.28*u)*f,h=y[a]!==1&&r.wet?r.wet(g[n],g[n+2])*(y[a]===2?1:.45):0,v=o?Math.max(0,1-m*(1-.6*h)/Math.max(.001,l)):1,S=1/(1+e*(o?165-90*s:215)),C=e*e*v*(o?d2*(1+6*s*s+2*u+7*v*v+(v>0?1.5:0))*(1+3*Math.max(0,d)):S),w=y[a]===1?1:Math.max(0,1-14*v);for(let r=0;r<3;r++)q[n+r]+=_[n+r]*e*S+t[r]*C;let E=0,k=1,M=0,N=!1;if(c<.12&&y[a]!==1){let e=ae[a]-o2,t=D[a]?(r.height(g[n]-.05,g[n+2])-r.height(g[n]+.05,g[n+2]))*10:(e-r.height(g[n]+.05,g[n+2]))*20,i=D[a]?(r.height(g[n],g[n+2]-.05)-r.height(g[n],g[n+2]+.05))*10:(e-r.height(g[n],g[n+2]+.05))*20;k=1/Math.sqrt(1+t*t+i*i),E=t*k,M=i*k,N=!0}if(N&&o){let e=(t[0]*E+t[1]*k+t[2]*M)*C,r=Math.sqrt(E*E+M*M),i=D[a]?0:y[a]===2?.36:.55,o=r>i&&(ut[a]||D[a])?(r-i)/r:0,c=Math.min(1,Math.max(0,(ue[a]-.02)/.1))*(D[a]?.25:1),l=1-o*(y[a]===2?.08+(.34+.12*s)*c:.05+.25*c);q[n]-=l*(t[0]*C-e*E),q[n+1]-=l*(t[1]*C-e*k),q[n+2]-=l*(t[2]*C-e*M)}if(y[a]!==1&&c<.12&&c>0){let e=(x[a]&1?.67:.37)+s*.27+.25*h-(y[a]===0?.3:0),t=Math.min(c*k,.015*(1+e)*b2(1-c*k/.12));q[n]-=t*E,q[n+1]-=t*k,q[n+2]-=t*M}if(o){let e=c<.035,t=(e?.009:.0035)*(1-s*.8)*(1-.65*h)*(d<0?1-7*d:1-.9*d)*w,r=q[n]*E+q[n+1]*k+q[n+2]*M,i=Math.sqrt(Math.max(0,b2(q[n])+b2(q[n+1])+b2(q[n+2])-r*r)),a=i>t?1-t/i:0,o=(e&&r>0?.018:.0038*w)*(1-s*.76)*(1-.5*h)*(d<0?1-4*d:1),l=(r>0?Math.max(0,r-o):Math.max(r,-Math.max(0,c)*k))-a*r;q[n]=a*q[n]+E*l,q[n+1]=a*q[n+1]+k*l,q[n+2]=a*q[n+2]+M*l}if(o&&y[a]!==1&&c<.4&&!D[a]){if(!N){let e=ae[a]-o2,t=(e-r.height(g[n]+.05,g[n+2]))*20,i=(e-r.height(g[n],g[n+2]+.05))*20;k=1/Math.sqrt(1+t*t+i*i),E=t*k,M=i*k}let t=Math.sqrt(E*E+M*M);if(t>_2){let r=y[a]===0?Math.max(.35,1+2.5*d):1-T[a],i=(t-_2)*v2*r*e/t;q[n]+=E*i,q[n+2]+=M*i,q[n+1]-=(E*E+M*M)/Math.max(.3,k)*i}}for(let e=0;e<3;e++)g[n+e]+=x2(q[n+e],o?.07+.05*s:.17);g[n]+=re[2*a],g[n+2]+=re[2*a+1]}for(let t=te.length-1;t>=0;t--){let n=te[t],r=n.a*3,i=n.b*3,a=rt(n.a,n.b);if(a>Math.max(.5,n.length*2.6)||b[n.a]||b[n.b]||R[n.a]||R[n.b]){te.splice(t,1),H.delete(Math.min(n.a,n.b)*i2+Math.max(n.a,n.b)),ne[n.a]--,ne[n.b]--;continue}let o=.14*(a-n.length)/Math.max(a,1e-6);for(let e=0;e<3;e++){let t=x2((g[i+e]-g[r+e])*o,.02);g[r+e]+=t,g[i+e]-=t}n.length+=(a-n.length)*Math.min(1,e*.6)}for(let e=0;e<2;e++)for(let e of ee){if(b[e.a]||b[e.b])continue;let t=e.a*3,n=e.b*3,r=rt(e.a,e.b),i=.43*(r-e.length)/Math.max(r,1e-6);for(let e=0;e<3;e++){let r=(g[n+e]-g[t+e])*i;g[t+e]+=r,g[n+e]-=r}}}(e,d,t);for(let r=0;r<n;r++){if(b[r]===3)continue;if(b[r]){o=!1;continue}let n=r*3;for(let e=n;e<=n+2;e+=2){let t=g[e]<0?-1:1,n=Math.abs(g[e])-($-S2);n<=0||(g[e]-=t*Math.min(n,.006+.2*n),_[e]*t>0&&(_[e]=0),g[e]=x2(g[e],$-.62*S2))}let i=t.collide?.(g,n,r);R[r]||t.body?.(g,n,r,ie);let c=t.height(g[n],g[n+2])+o2,l=Math.max(ie[n+1],g[n+1],ae[r])+c2;if(!R[r]&&c>l&&(t.gaping?.(ie[n],ie[n+2])||!nt(ie[n],ie[n+2],c,t))){let e=0,r=1,i=g[n]-ie[n],a=g[n+2]-ie[n+2];for(let o=0;o<4;o++){let o=(e+r)/2;t.height(ie[n]+i*o,ie[n+2]+a*o)+o2>l?r=o:e=o}g[n]=ie[n]+i*e,g[n+2]=ie[n+2]+a*e,c=t.height(g[n],g[n+2])+o2}if(y[r]===2&&!R[r]&&t.dip&&t.grid?.height){let e=t.grid.height(g[n],g[n+2])+o2;e-c>.1&&!t.gaping?.(g[n],g[n+2])&&nt(g[n],g[n+2],e,t)&&(c=Math.min(e-.08,Math.max(c,ie[n+1]+.012)))}let u=s===`loop`||s===`fingers`;g[n+1]<c&&(!i&&!R[r]&&(g[n+1]=c,i=t.collide?.(g,n,r)),u&&(i||R[r])&&(lt(n,a,t)||(tt(r),i=!1),c=t.height(g[n],g[n+2])+o2),g[n+1]<c&&(g[n+1]=c));let d=g[n+1]<c+.035;if(x[r]=+!!d|(i||R[r]?2:0),i&&!R[r]&&y[r]!==1&&u&&st(r,a),R[r]&&u){let[e,t]=ly(ot(a),g[n]-a.x,g[n+2]-a.z);z[n]=e-B[r]*(a.gap||0),z[n+1]=g[n+1]-a.y,z[n+2]=t}let f=g[n]-ie[n],p=g[n+1]-ie[n+1],m=g[n+2]-ie[n+2],h=Math.sqrt(f*f+p*p+m*m);(i||R[r])&&(W[r]=g2);let v=!R[r]&&(d||se[r]<=.24);v&&(!L[r]||h>1e-6)&&it(r,t),v||(L[r]=0);let S=R[r]||h<15e-6?0:Math.min(1/e,26/h)*(i?.1:d?.36:.86);_[n]=f*S,_[n+1]=p*S,_[n+2]=m*S,(h>15e-6||!R[r]&&!v)&&(o=!1)}i++}},pigment:O,pace:U,runny:j,tone:M,grime:F,clarity:N,shades:e,tint:et,pusColor:Te,pusClarity:Ee,aloft:e=>se[e]>.24,get count(){return n},get free(){let e=0;for(let t=0;t<n;t++)b[t]!==3&&e++;return e},get addedVolume(){return a},get carrying(){for(let e=0;e<n;e++)if(R[e])return!0;return!1},stir(){o=!1},get resting(){return o},get revision(){return i},clear(){n=a=t=0,ee.length=V.length=te.length=0,H.clear(),o=!0,i++},stats(){return{n,springs:ee.length,bridges:V.length,pairs:r,resting:o}}}}var w2=(e,t=1)=>Math.max(0,Math.min(t,e)),T2=(e,t,n)=>{let r=w2((n-e)/(t-e));return r*r*(3-2*r)};function E2(e,t,n,r,i=1){let a=2*(1.2+.9*(1-r))*n/t;if(e<=a)return 0;let o=a/e,s=(.125+.16*(1-r))*i;return Math.PI*t**4*e/(8*s*n)*(1-4*o/3+o**4/3)}function e4(e,t,n,r,i,a,o){let s=n.volume>0?i.left/n.volume:1,c=n.volume===0,l=c?r.stress:function(e,t,n,r,i){let a=.76*t.stress,o=w2(t.strain,.6)+.068*i*i,s=n.open?0:.11*e.maturity,c=0,l=a+360;for(let e=0;e<14;e++){let e=(c+l)*.5;.77*Math.tanh((e-a)/145)+s*Math.tanh(Math.max(0,e-r)/57)>o?l=e:c=e}return .5*(c+l)}(n,r,i,a.cover,s);i.P+=(l-i.P)*(1-Math.exp(-e*32));let u=Math.max(0,i.P-a.cover);if(i.pain+=(w2((c?.022:.006)*(i.P+.3*a.cover)+.7*i.edema)-i.pain)*(1-Math.exp(-e*4)),!c&&!i.open&&!i.internal){let t=n.maturity,a=u/(n.comedo?70:115-63*t)+.6*w2(r.stretch);i.stretch+=(w2(a)-i.stretch)*(1-Math.exp(-e*9)),r.inflation=i.stretch**2;let o=i.P/(45+75*t),s=Math.max(a,o);i.damage=w2(i.damage+e*(s>.63?Math.min(9,3*s**6):-.16)),i.damage>=1&&(t<.48||o>a&&!n.comedo?i.internal=!0:n.comedo?i.open=i.burst=!0:(i.open=i.torn=!0,i.orifice=n.orifice*1.2))}else r.inflation=0,i.stretch*=Math.exp(-e*6);if(i.internal){let t=Math.min(i.left,e*(i.left*.1+i.P*.012));i.left-=t,i.leaked+=t,i.spread=Math.min(1,i.spread+e*(.07+.0035*i.P)*(1-.55*i.spread)),r.inflammation=1}if(i.edema=r.edema,c||!i.open)return;let d=Math.min(i.orifice,n.channel*(i.torn||i.lanced?1.1:1)),f=Math.max(.22,-n.sac.y-.62*n.sac.ry);if(i.internal){let t=i.left+i.leaked,n=Math.min(.6,E2(u,d,f,.2)*.4+(u>4?.003*u/20:.001)),r=Math.min(t,n*e),a=Math.min(i.left,r);i.left-=a,i.leaked-=r-a,i.emitted+=r,i.debt+=r;let s=Math.min(r*.7,Math.max(0,.6-i.blood));i.blood+=s,i.bloodDebt+=s,o((r+s)/e);return}let p=i.torn||n.comedo?0:(i.lanced?.03:.0045)*Math.min(1,s*1.5),m=Math.min(2.6,Math.max(p,E2(u,d,f,n.maturity,n.viscosity))),h=a.down&&(a.type===`loop`||a.type===`fingers`),g=w2(.85-.35*i.orifice,.83)+.001,_=Math.max(0,s-Math.max(.78,g))*1.4,v=Math.min(i.left,(i.lanced&&!i.torn&&!h?Math.max(_,Math.min(m,.02)):m)*e);i.left-=v,i.emitted+=v,i.debt+=v,i.bed=T2(.57,.93,1-i.left/n.volume),i.bed>.02&&i.tb===null&&(i.tb=t);let y=a.cover>10;y&&i.tb!==null&&(i.tb-=e*2.5);let b=i.tb===null||y?0:(n.comedo?.04:.12)*i.bed*Math.exp(-(t-i.tb)/7)*Math.max(0,1-i.blood/.55);i.bleed=b<.0015?0:b;let x=i.bleed*e;i.blood+=x,i.bloodDebt+=x,o((v+x)/e)}var t4=.2,n4=24,r4=11,i4=.3,a4=(e,t,n)=>Math.max(t,Math.min(n,e)),o4=(e,t,n)=>{let r=a4((n-e)/(t-e),0,1);return r*r*(3-2*r)};function s4(e){let t=e-1,n=t*3+1,r=2*$/(n-1),i=new Float32Array(n*n),a=new Float32Array(n*n),o=new Float32Array(n*n),s=new Float32Array(n*n).fill(10),c=new Uint8Array(n*n),l=new Uint8Array(t*t),u=[],d=0,f=Math.ceil(n/n4),p=new Float64Array(f*f),m=new Float64Array(f*f),h=new Uint8Array(f*f),g=new Float64Array(r4*4096),_=0;function v(...e){if(_+r4>g.length){let e=new Float64Array(g.length*2);e.set(g),g=e}for(let t=0;t<r4;t++)g[_+t]=e[t];_+=r4}let y=[0,0,0,0];function b(e){let t=g[e],i=g[e+1],a=g[e+5],o=g[e+6],s=Math.max(g[e+2],g[e+7]),c=Math.max(s*1.5+t4,s+i4);return y[0]=Math.max(0,Math.ceil((Math.min(t,a)-c+$)/r)),y[1]=Math.max(0,Math.ceil((Math.min(i,o)-c+$)/r)),y[2]=Math.min(n-1,Math.floor((Math.max(t,a)+c+$)/r)),y[3]=Math.min(n-1,Math.floor((Math.max(i,o)+c+$)/r)),c}function x(e,t,l,u,d,f){let p=g[e],m=g[e+1],h=g[e+2],_=g[e+3],v=g[e+4],y=g[e+5],b=g[e+6],x=g[e+7],S=g[e+8],C=g[e+9],w=g[e+10],T=y-p,E=b-m,D=T*T+E*E||1e-9;if(w===4)return;let O=w<=0,k=-w,A=w>=2,j=_>.008||S>.008;for(let e=u;e<=f;e++){let u=e*r-$;for(let f=l;f<=d;f++){let l=f*r-$,d=a4(((l-p)*T+(u-m)*E)/D,0,1),g=l-p-T*d,y=u-m-E*d,b=Math.sqrt(g*g+y*y);if(b>t)continue;let M=h+(x-h)*d;A?b*=.75+.5*bv(l*17+3,u*17):w===1&&(M*=.65+.9*bv(l*14+2,u*14+7));let N=e*n+f;if(j&&b<M+i4&&b-M<s[N]&&(s[N]=b-M),b<M){let e=b/M,t=_+(S-_)*d,n=(1-e*e)*Math.sqrt(1-e*e),r=t*(w===3?1-e**6:O?n+(Math.sqrt(1-e**4)-n)*k:Math.sqrt(1-e*e));if(r<=.002)continue;r>i[N]&&(i[N]=r,c[N]=+!!O),w!==3&&r>a[N]&&(a[N]=r)}else if(!O&&b<M+t4){let e=(b-M-.04)/.055,t=(v+(C-v)*d)*Math.exp(-e*e)*o4(M,M+.03,b);t>.01&&t>o[N]&&(o[N]=t)}}}}function S(e){for(let t=0;t<2;t++){let t=[e[0]];for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n];for(let e of[.25,.75])t.push([r[0]+(i[0]-r[0])*e,r[1]+(i[1]-r[1])*e,r[2]+(i[2]-r[2])*e])}t.push(e[e.length-1]),e=t}return e}function C(e,t,n){let r=cv(e,t),i=e.dig[t],a=e.gaping?e.half[t]:0,o=Math.min(1,a/.07);return n[0]=Math.hypot(uv(e,t),dv),n[1]=i*(.1+.9*r)*(.7+.3*o),n[2]=o,n}let w=[0,0,0],T=[0,0,0],E=[1e3,1e3,500,100,10,1e3,1e3,500,100,10,20];function D(e,t,i){let a=a4((t+$)/r,0,n-1.001),o=a4((i+$)/r,0,n-1.001),s=a|0,c=o|0,l=a-s,u=o-c,d=c*n+s;return(e[d]*(1-l)+e[d+1]*l)*(1-u)+(e[d+n]*(1-l)+e[d+n+1]*l)*u}return{N:n,depth:i,rim:o,edge:s,clean:c,cells:u,build:function(e){let{wounds:D,spec:O,les:k}=e;_=0;for(let e of D.arms()){let t=S(e);for(let e=1;e<t.length;e++){let n=t[e-1],r=t[e];v(n[0],n[1],.022+n[2],Math.min(.46,.03+2.3*n[2]),Math.min(1,n[2]/.03),r[0],r[1],.022+r[2],Math.min(.46,.03+2.3*r[2]),Math.min(1,r[2]/.03),1)}}for(let e of D.cuts){C(e,0,w);for(let t=+(e.points.length>1);t<e.points.length;t++){C(e,t,T);let[n,r]=e.points[Math.max(0,t-1)],[i,a]=e.points[t];(w[1]>.008||T[1]>.008)&&v(n,r,w[0],w[1],0,i,a,T[0],T[1],0,-Math.round((w[2]+T[2])*10)/20),w[0]=T[0],w[1]=T[1],w[2]=T[2]}}let A=(e,t,n,r,i,a)=>v(e,t,n,r,i,e,t,n,r,i,a);for(let e of D.holes)e.cut&&v(e.u,e.v,e.cut,e.tone,0,e.u+nv*e.tone,e.v,e.cut,e.tone,0,4);for(let e of D.pores)A(e.u,e.v,e.r*1.2,.24,.6,2);O.open&&k.orifice>0&&A(0,0,k.orifice*1.1,.6,.6,3),function(){m.fill(0);for(let e=0;e<_;e+=r4){let t=17;for(let n=0;n<r4;n++)t=Math.imul(t,31)+Math.round(g[e+n]*E[n])|0;b(e);for(let e=y[1]/n4|0;e<=(y[3]/n4|0);e++)for(let n=y[0]/n4|0;n<=(y[2]/n4|0);n++)m[e*f+n]+=t>>>0}let e=!1;for(let t=0;t<m.length;t++){if(h[t]=m[t]===p[t]?0:1,!h[t])continue;e=!0,p[t]=m[t];let r=t%f*n4,l=Math.min(n,r+n4);for(let e=(t/f|0)*n4,u=Math.min(n,e+n4);e<u;e++)i.fill(0,e*n+r,e*n+l),a.fill(0,e*n+r,e*n+l),o.fill(0,e*n+r,e*n+l),s.fill(10,e*n+r,e*n+l),c.fill(0,e*n+r,e*n+l)}if(!e)return;for(let e=0;e<_;e+=r4){let t=b(e),n=y[0],r=y[1],i=y[2],a=y[3];for(let o=r/n4|0;o<=(a/n4|0);o++)for(let s=n/n4|0;s<=(i/n4|0);s++)h[o*f+s]&&x(e,t,Math.max(n,s*n4),Math.max(r,o*n4),Math.min(i,s*n4+n4-1),Math.min(a,o*n4+n4-1))}let v=1.5*r;for(let e=0;e<h.length;e++){if(!h[e])continue;let r=Math.max(0,Math.floor(e%f*n4/3)-1),a=Math.min(t-1,Math.ceil((e%f+1)*n4/3)),c=Math.max(0,Math.floor((e/f|0)*n4/3)-1),u=Math.min(t-1,Math.ceil(((e/f|0)+1)*n4/3));for(let e=c;e<=u;e++)for(let c=r;c<=a;c++){let r=0;for(let t=e*3;!r&&t<=e*3+3;t++)for(let e=t*n+c*3,a=e+3;e<=a;e++)if(i[e]>0||o[e]>0||s[e]<v){r=1;break}l[e*t+c]=r}}u.length=0;for(let e=0;e<l.length;e++)l[e]&&u.push(e);d++}()},floor:function(e,t){if(!u.length)return 0;let i=a4((e+$)/r,0,n-1.001),o=(a4((t+$)/r,0,n-1.001)+.5|0)*n+(i+.5|0);return a[o]?Math.min(0,-D(a,e,t)):0},depthAt:(e,t)=>u.length?D(i,e,t):0,rimAt:(e,t)=>u.length?D(o,e,t):0,edgeAt:(e,t)=>u.length?D(s,e,t):10,get segments(){return{list:g,count:_,SEG:r4}},get version(){return d}}}var c4=e=>Math.min(1,Math.max(0,e)),l4=(e,t,n)=>e+(t-e)*n;function u4(e=47217){return()=>(e=e*16807%0x7fffffff)/0x7fffffff}function d4(e,t){let n=(e-Math.round(e))*t;return Math.max(0,1-n*n)**2}function f4(e){let t=function(e,t){let n=Float32Array.from({length:e*e},()=>t()-.5);return(t,r)=>{let i=Math.floor(t),a=Math.floor(r),o=t-i,s=r-a;o*=o*(3-2*o),s*=s*(3-2*s);let c=(a&511)*e,l=(a+1&511)*e,u=i+1&511;return l4(l4(n[c+(i&511)],n[c+u],o),l4(n[l+(i&511)],n[l+u],o),s)}}(512,e),n=Float32Array.from({length:8192},()=>.1+.8*e()),r={hue:0,blush:0,patches:0,fine:0,furrow:0,net:0,d1:0,edge:0};return{noise:t,at:function(e,i){let a=t(e*.59,i*.59),o=t(e*2.1,i*2.1),s=t(e*4.3+9,i*4.3),c=t(e*14,i*14),l=e*2.75+i*1.52+.87*t(e*1.7,i*1.7)+.42*s+.07*c,u=e*2.12-i*2.92+.62*t(i*1.8+4,e*1.8)-.33*s+.055*c,d=d4(l,6+2*o)*(.63+.82*s+.35*a)+d4(u,7-2*a)*(.47+.7*o-.48*s)+d4(2.3*u+c,6)*.12+d4(1.9*l-c*.5,8)*.18,f=e*3.1+.9*t(e*2.3+17,i*2.3),p=i*3.1+.9*t(e*2.3,i*2.3+31),m=Math.floor(f),h=Math.floor(p),g=9,_=9;for(let e=h-1;e<=h+1;e++)for(let t=m-1;t<=m+1;t++){let r=((e&63)*64+(t&63))*2,i=t+n[r]-f,a=e+n[r+1]-p,o=i*i+a*a;o<g?(_=g,g=o):o<_&&(_=o)}return r.hue=a,r.blush=o,r.patches=s,r.fine=c,r.edge=Math.sqrt(_)-Math.sqrt(g),r.furrow=d,r.net=c4(1-r.edge*7.5),r.d1=g,r},creases:function(e,r){let i=e*8.7+1.1*t(e*6.1+3,r*6.1),a=r*8.7+1.1*t(e*6.1,r*6.1+11),o=Math.floor(i),s=Math.floor(a),c=9,l=9;for(let e=s-1;e<=s+1;e++)for(let t=o-1;t<=o+1;t++){let r=((e+23&63)*64+(t+41&63))*2,o=t+n[r]-i,s=e+n[r+1]-a,u=o*o+s*s;u<c?(l=c,c=u):u<l&&(l=u)}return c4(1-(Math.sqrt(l)-Math.sqrt(c))*4.2)}}}var p4=_0?384:500,m4=p4,h4=2*$/m4,g4=h4*h4,_4=1/30,v4=.011,y4=.0012,b4=null,x4=22,S4=3,C4=.16,w4=3.5,T4=2.6,E4=.4,e3=.05,t3=.2,n3=.74,r3=.45,i3=(e,t,n)=>Math.max(t,Math.min(n,e)),a3=(e,t,n)=>e.s[n]-t.out-t.lift;function o3(e,t,n){let{p:r,n:i,e1:a,e2:o}=n;for(let n=0;n<e.n;n++){if(e.state[n]!==0)continue;let s=-a3(e,t,n),c=e.a[n],l=e.b[n],u=3*n;for(let t=0;t<3;t++)e.x[u+t]=e.prev[u+t]=r[t]+i[t]*s+a[t]*c+o[t]*l}}function s3(e,t,n){e.state[t]===0&&(e.state[t]=1,e.inside[t]=+!!n,e.loose++,e.seated--,e.calm=0)}function c3(e,t){e.state[t]!==2&&(e.state[t]===0?e.seated--:e.loose--,e.state[t]=2,e.split=!0,e.stamp++,e.calm=0)}function l3(e,t){if(e.live[t]){e.live[t]=0,e.broken++,e.split=!0,e.stamp++,e.calm=0;for(let n of[e.i[t],e.j[t]])e.lost[n]++,e.torn[n]=Math.min(1,2.6*e.lost[n]/Math.max(1,e.ties[n]))}}function u3(e,t,n,r,i){for(let a=0;a<e.n;a++){if(e.state[a]!==1||!i(a))continue;let o=3*a;e.x[o]+=t,e.x[o+1]+=n,e.x[o+2]+=r,e.prev[o]+=t,e.prev[o+1]+=n,e.prev[o+2]+=r}}var d3=(e,t,n)=>{let{e1:r,e2:i}=t.frame;return(r[0]*e.a[n]+i[0]*e.b[n])*t.lay.x+(r[2]*e.a[n]+i[2]*e.b[n])*t.lay.z};function f3(e,t,n,r=0,i=0){let{contact:a,grid:o}=n,[s,,c]=t.frame.p,l=o.height(s,c)+1,u=(e,t)=>Math.min(a.solidAt(e,t),l),d=r,f=i;Math.hypot(d,f)<1e-4&&(d=u(s+.12,c)-u(s-.12,c),f=u(s,c+.12)-u(s,c-.12)),Math.hypot(d,f)<1e-4&&(d=Math.cos(t.lean),f=Math.sin(t.lean));let p=Math.hypot(d,f);t.lay={x:d/p,z:f/p,t:0},e.bent.fill(0)}var p3=[0,0,0];function m3(e,t,n,r,i,a){let{p:o}=t.frame,{x:s,z:c,t:l}=t.lay,u=l*Math.PI/2,d=Math.cos(u),f=Math.sin(u),p=d3(e,t,r),{e1:m,e2:h}=t.frame,g=m[0]*e.a[r]+h[0]*e.b[r]-s*p,_=m[2]*e.a[r]+h[2]*e.b[r]-c*p,v=i*f+p*d;a[0]=o[0]+s*v+g,a[2]=o[2]+c*v+_;let y=n.grid.height(a[0],a[2]);a[1]=(o[1]+i)*(1-l)+(y-e.sunk[r]+Math.max(.8*e.rp,t.r0-p))*l}var h3=.55;function g3(e,t){let n=t[0],r=n*8192+t.length,i=e.mark[n];if(i!==r){if(i){let t=4*Math.floor(i/8192);for(let r=0;r<4;r++)e.turn[4*n+r]=e.turn[t+r]}else e.turn.set([1,0,0,0],4*n);for(let n of t)if(e.mark[n]=r,!i)for(let t=0;t<3;t++)e.shape[3*n+t]=e.cast[3*n+t]=e.x[3*n+t]}}function _3(e,t,n){let r=3*t,i=e.x,a=i[r]-n.x,o=i[r+1]-n.y,s=i[r+2]-n.z,c=Math.max(0,a*n.ax+o*n.ay+s*n.az),l=a-n.ax*c,u=o-n.ay*c,d=s-n.az*c,f=Math.hypot(l,u,d),p=n.r+e.rp;if(f>=p||f<1e-5)return!1;let m=.7*(p-f)/f;return i[r]+=l*m,i[r+1]+=u*m,i[r+2]+=d*m,e.torn[t]=Math.max(e.torn[t],.35),!0}var v3=14,y3=.68,b3=.5,x3=.9,S3=4,C3=(e,t,n)=>Math.max(t,Math.min(n,e)),w3=(e,t,n)=>{let r=C3((n-e)/(t-e),0,1);return r*r*(3-2*r)},T3=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n);function E3(e,t){let n=1+.14*(bv(t*9+e.seed,e.seed*3)-.5);return e.pale?(.95-.34*t)*(1-.3*w3(.6,1,t))*(1+.3*(bv(t*6+e.seed,e.seed)-.5)):e.old?.94*(1-.18*t-.18*w3(.78,1,t))*n:(.94-.14*t)*(1-.36*w3(.55,1,t))*n}function e6(e,t,n){return n?T3([.87,.57,.22],[.93,.7,.38],w3(0,.3,t)):e?T3([.028,.014,.006],[.17,.08,.022],w3(.25,.95,t)):T3(T3(T3([.045,.021,.008],[.4,.2,.048],w3(.08,.27,t)),[.66,.47,.19],w3(.24,.42,t)),[.83,.74,.5],w3(.42,.7,t))}function t6(e,t,n,r,i=0,a=null){let o=i%0x7ffffffe+7919,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<4;e++)s();let c=0,l=e=>({id:c++,pore:e,from:0,n:v3,seated:!1,gone:!1,stamp:0,list:[],cx:0,cz:0,slit:null,holes:0,shown:new Float32Array(9),x:new Float32Array(v3*3),flat:new Float32Array(v3),radius:new Float32Array(v3)}),u=[`slow`,`pop`,`slow`,`stubborn`,`pop`,`slow`,`pop`,`stubborn`,`slow`,`pop`,`slow`,`stubborn`,`pop`,`slow`],d=[`level`,`round`,`flat`,`level`,`flat`,`round`,`round`,`flat`,`level`,`round`,`flat`,`level`,`round`,`flat`],f=[],p=[];function m(e,t,n,r){let i=u[f.length%u.length],a=d[f.length%d.length],o=i===`stubborn`?s()<.7:s()<.22,c=(o?.28+.32*s():.62+.75*s())*(.55+2.6*n),p={u:e,v:t,r0:n,r:n,kind:i,old:o,length:c,face:a,hold:i===`pop`?.17+.08*s():i===`slow`?.27+.12*s():.58+.08*s(),lift:((a===`round`?-.3:a===`flat`?-.65:-.34)-.06*s())*n,lean:s()*6.2832,curl:.5+1.3*s(),seed:s()*50,out:0,speed:0,broke:!1,loose:!1,free:!1,depth:.4,stamp:0,mouth:n,stretched:0,lifted:0,hollow:C3(.2+2.4*n,.36,.7),lip:1,step:c/(v3-1),hidden:!1,gape:1,pale:!1,socket:0,goal:0,torn:!1,span:0,tear:0,girth:0,widest:0,settle:0,nick:!1,nicked:!1,plug:null,body:null,pieces:[],placed:!1,cx:0,cz:0,reach:n,frame:{p:[0,0,0],n:[0,1,0],e1:[1,0,0],e2:[0,0,1]},get x(){return this.body.x},get flat(){return this.body.flat},get radius(){return this.body.radius},get gone(){return this.free&&this.body.gone}};r&&(Object.assign(p,r),p.step=p.length/(v3-1)),p.plug=function(e,t,n,r){let i=i3(e.r0/3,.04,.062),a={round:.62,level:.3,flat:.1}[e.face]*e.r0,o=.7*e.r0*t(e,1),s=-a+.45*i,c=e.length+o-.45*i,l=Math.max(4,Math.round((c-s)/(.86*i))+1),u=[];for(let n=0;n<l;n++){let r=s+(c-s)*n/(l-1),d=i3(r/e.length,0,1),f=e.r0*t(e,d);r<0&&e.face!==`flat`&&(f*=Math.sqrt(Math.max(.12,1-(r/a)**2*(e.face===`round`?.9:.5)))),r>e.length&&(f*=Math.sqrt(Math.max(.1,1-((r-e.length)/o)**2)));let p=Math.max(0,f-.62*i),m=Math.ceil(p/(.866*i))+1,h=u.length;for(let e=-m;e<=m;e++){let t=(e&1?.5:0)+(n&1?.25:-.25);for(let a=-m-1;a<=m+1;a++){let o=(a+t)*i,s=(e+(n&1?.17:-.17))*.866*i;Math.hypot(o,s)<=p+.12*i&&u.push([r,o,s,f])}}u.length===h&&u.push([r,0,0,f])}let d=u.length,f={n:d,d:i,rp:i/2,layers:a,s:new Float32Array(d),a:new Float32Array(d),b:new Float32Array(d),slice:new Uint8Array(d),x:new Float32Array(3*d),prev:new Float32Array(3*d),state:new Uint8Array(d),inside:new Uint8Array(d),color:new Float32Array(3*d),torn:new Float32Array(d),across:new Float32Array(d).fill(1),open:new Float32Array(d),bent:new Float32Array(3*d),held:new Uint8Array(d),shape:new Float32Array(3*d),cast:new Float32Array(3*d),turn:new Float32Array(4*d),mark:new Int32Array(d),bodies:[],sunk:new Float32Array(d),squash:new Float32Array(d),ties:new Uint8Array(d),lost:new Uint8Array(d),comp:new Int32Array(d),owner:new Int32Array(d).fill(-1),perSlice:new Uint16Array(14),broken:0,split:!0,stamp:0,calm:0,loose:0,seated:d},p=e.length/13;for(let t=0;t<d;t++){let[a,o,s,c]=u[t],l=.17*i;f.s[t]=a+(r()-.5)*l,f.a[t]=o+(r()-.5)*l,f.b[t]=s+(r()-.5)*l,f.slice[t]=i3(Math.round(a/p),0,13),f.perSlice[f.slice[t]]++;let d=n(e,i3(a/e.length,0,1)),m=i3(Math.hypot(o,s)/(c||1),0,1),h=+(a<.6*i&&!e.pale),g=h?.68+.4*m*m:1,_=.86+.28*bv(f.a[t]*31+e.seed,(f.s[t]+f.b[t])*29);f.color[3*t]=d[0]*g*_+.04*h*m**4,f.color[3*t+1]=d[1]*g*_+.018*h*m**4,f.color[3*t+2]=d[2]*g*_+.004*h*m**4}let m=[],h=(1.68*i)**2;for(let e=0;e<d;e++)for(let t=e+1;t<d;t++){let n=(f.s[e]-f.s[t])**2+(f.a[e]-f.a[t])**2+(f.b[e]-f.b[t])**2;n<h&&m.push([e,t,Math.sqrt(n)])}m.sort((e,t)=>f.s[t[0]]+f.s[t[1]]-f.s[e[0]]-f.s[e[1]]);let g=m.length;f.m=g,f.i=new Int32Array(g),f.j=new Int32Array(g),f.rest=new Float32Array(g),f.born=new Float32Array(g),f.limit=new Float32Array(g),f.live=new Uint8Array(g).fill(1);let _=e.pale?1.9:e.old?1.2:e.kind===`slow`?1.7:1.45;for(let t=0;t<g;t++){let[n,r,i]=m[t];f.i[t]=n,f.j[t]=r,f.rest[t]=f.born[t]=i;let a=bv((f.a[n]+f.a[r])*9+e.seed,(f.s[n]+f.s[r])*8+(f.b[n]+f.b[r])*6);f.limit[t]=_*(.45+1.15*a)*(f.s[n]<.18*e.length?.8:1),f.ties[n]++,f.ties[r]++}return f}(p,E3,(e,t)=>e6(e.old,t,e.pale),s),p.anchored=new Uint8Array(p.plug.n),p.meshed=new Float32Array(3*p.plug.n),p.body=l(p),p.body.seated=!0,p.pieces=[p.body],f.push(p)}a?m(0,0,a.r,{kind:`slow`,old:!1,face:`round`,hold:.3,lift:-.62*a.r,length:a.length,hollow:.55,pale:!0,hidden:!0,gape:.35,span:2.4*a.r}):m(.02,0,.19+.03*s());for(let e=0;!a&&f.length<14&&e<900;e++){let e=s()*6.2832,t=.55+2.3*Math.sqrt(s()),n=t*Math.cos(e),r=t*Math.sin(e),i=.065+.15*s()**1.7;f.some(e=>Math.hypot(e.u-n,e.v-r)<e.r0+i+.34)||m(n,r,i)}let h=[0,0,0],g=[0,0,0],_=[0,0,0],v=[0,0,0];function y(t,n){let r=Math.max(.08,t.r);e.sample(t.u,t.v,n.p),e.sample(t.u+r,t.v,g),e.sample(t.u-r,t.v,_);let i=g[0]-_[0],a=g[1]-_[1],o=g[2]-_[2];e.sample(t.u,t.v+r,g),e.sample(t.u,t.v-r,_);let s=g[0]-_[0],c=g[1]-_[1],l=g[2]-_[2],u=c*o-l*a,d=l*i-s*o,f=s*a-c*i,p=1/(Math.hypot(u,d,f)||1);return n.n[0]=u*p,n.n[1]=d*p,n.n[2]=f*p,n}function b(e){let t=y(e,e.frame),[n,r,i]=t.n,a=1-n*n,o=-n*r,s=-n*i,c=1/(Math.hypot(a,o,s)||1);return a*=c,o*=c,s*=c,t.e1[0]=a,t.e1[1]=o,t.e1[2]=s,t.e2[0]=o*i-s*r,t.e2[1]=s*n-a*i,t.e2[2]=a*r-o*n,t}function x(e,t,r){if(!n.down)return 0;let i=t-n.x,a=r-n.z;if(n.type===`loop`){let t=Math.hypot(i,a),r=C3(n.reaction/1.1,0,1),o=r*(1-w3(sy.R-.55,sy.R-.2,t))*(1-.1*(t/sy.R)**2),s=e.broke||e.loose?.85*r*(1-w3(.3,.6,Math.abs(t-sy.R))):0;return Math.max(o,s)}if(n.type===`fingers`){let[e,i]=ly(n.yaw||0,t-n.x,r-n.z),a=1-w3(n.gap/2+.25,n.gap/2+.75,Math.abs(e));return .76*C3(n.reaction/3.4,0,1)*a*(1-w3(.9,1.8,Math.abs(i)))*w3(4.6,2.8,n.gap)}return 0}let S=e=>n.down&&Math.hypot(n.x-e.cx,n.z-e.cz)<e.reach+2.4,C=e=>t=>e.anchored[t]===1,w=[0,0,0];function T(e){let t=e.plug,n=e.frame;w[0]=n.p[0],w[1]=n.p[1],w[2]=n.p[2],b(e),e.placed&&t.loose&&!e.free&&u3(t,n.p[0]-w[0],n.p[1]-w[1],n.p[2]-w[2],C(e)),e.placed=!0}function E(r,i){let a=r.plug;if(T(r),r.hidden){o3(a,r,r.frame);return}r.gape<1&&!r.nicked&&(r.gape=Math.min(1,r.gape+i*3),r.stamp++),e.sample(r.u,r.v,h);let o=x(r,h[0],h[2]);r.socket&&r.tear<1&&o>.15&&D(r,Math.min(1,r.tear+i*(o-.15)*1.25)),r.nicked&&o>r.hold&&(r.nicked=!1,r.torn=!0,r.goal=r.socket=r.r0*1.6,D(r,.45));let s=r.broke&&r.kind===`pop`?r.hold*.3:r.hold,c=0,l=n.down&&n.type===`fingers`&&function(e){let n=e.frame.p,r=e.r0,i=n[1]+e.out+e.lift+.12;return[[0,0],[r,0],[-r,0],[0,r],[0,-r]].some(([e,r])=>t.solidAt(n[0]+e,n[2]+r)<i)}(r);o>s&&!l&&(r.broke=!0,c=r.kind===`pop`?3.2:(o-s*.8)*(r.pale?.75:r.kind===`slow`?.9:.7)),r.speed+=(c-r.speed)*(1-Math.exp(-i*14));let u=r.socket?(.1+r.tear)*r.length:1/0;if(r.speed>.002){let e=Math.max(r.out,Math.min(r.length-r.lift,u,r.out+i*r.speed)),t=e-r.out,n=r.frame.n;r.out=e,t>0&&(u3(a,n[0]*t,n[1]*t,n[2]*t,C(r)),a.calm=0)}if(r.out+r.lift>=r.length*(r.old?.93:.82)){r.girth=0,o3(a,r,r.frame),function(e){let t=e.plug;e.free=!0,e.r=Math.max(e.r0*y3,Math.min(e.r0,e.mouth));let n=(e.kind===`pop`?6:1)/180,r=e.frame.n;for(let i=0;i<t.n;i++){if(t.state[i]===2||!(t.state[i]===0||e.anchored[i]))continue;let a=a3(t,e,i)>-t.rp;t.state[i]===0?s3(t,i,a):t.inside[i]=+!!a;let o=3*i;t.prev[o]=t.x[o]-(r[0]+Math.cos(e.lean)*.35)*n,t.prev[o+1]=t.x[o+1]-r[1]*n,t.prev[o+2]=t.x[o+2]-(r[2]+Math.sin(e.lean)*.35)*n}e.anchored.fill(0),e.body.seated=!1,t.split=!0,t.calm=0,e.stamp++}(r);return}o3(a,r,r.frame),function(e){let t=e.plug;if(!e.hidden&&(S(e)||e.out>.02))for(let n=0;n<t.n;n++)t.state[n]===0&&a3(t,e,n)<-t.rp&&s3(t,n,!1)}(r);let d=r.out+r.lift,f=C3(d/r.length,0,1),p=r.r0*E3(r,f),m=Math.min(r.r,.96*p);r.stretched=Math.max(r.stretched,m),r.mouth=Math.max(m,x3*r.stretched)*r.gape,r.lifted=w3(0,.18,r.out-r.body.from*r.step),r.socket&&(r.girth=p*w3(-.06,.1,d),r.widest=Math.max(r.widest,r.girth))}function D(e,t){e.tear=t,e.stamp++,e.body.stamp++,e.plug.stamp++}let O=null,k=e=>!e.hidden&&!e.free&&Math.hypot(e.u-v[0],e.v-v[2])<e.r+.1;function A(e,t,n,r,i,a,o){let s=e.body,c=s.x[0],l=s.x[2],u=C3(((c-t)*r+(l-n)*i)/a,0,1);if(Math.hypot(t+r*u-c,n+i*u-l)>.8*s.radius[0])return!1;let d=Math.min(s.x[1]+.3*s.radius[0]-o,.6*(v3-1)*e.step);if(d<.06)return!1;let f=Math.sqrt(a);return s.slit||(s.slit={x:r/f,z:i/f,deep:0},e.hidden&&(e.nick=!0),e.loose=!0,e.hold*=.6),d>s.slit.deep+.01&&(s.slit.deep=d,s.stamp++,e.stamp++),!0}function j(e,t,n,r,i,a,o){let s=e.plug,c=Math.sqrt(a),l=s.x,u=e.body.seated?e.body.slit?.deep??0:0,d=e=>((l[3*e]-t)*i-(l[3*e+2]-n)*r)/c,f=0;for(let p=0;p<s.m;p++){if(!s.live[p])continue;let m=s.i[p],h=s.j[p];if(s.state[m]===2||s.state[h]===2)continue;if(s.state[m]===0||s.state[h]===0||e.anchored[m]||e.anchored[h]){if(Math.max(s.s[m],s.s[h])>u)continue}else if(Math.max(l[3*m+1],l[3*h+1])<o-s.rp)continue;let g=d(m),_=d(h);if(g*_>=0)continue;let v=g/(g-_),y=((l[3*m]+(l[3*h]-l[3*m])*v-t)*r+(l[3*m+2]+(l[3*h+2]-l[3*m+2])*v-n)*i)/a;if(!(y*c<-.18||y*c>c+.03)){l3(s,p),f++;for(let[t,n]of[[m,g],[h,_]]){if(s.open[t])continue;s.open[t]=1,s.across[t]=n/e.r0,s.torn[t]=Math.max(s.torn[t],.45);let a=Math.sign(n)*.22*s.d,o=i/c*a,l=-r/c*a;if(s.state[t]===0){let{e1:n,e2:r}=e.frame;s.a[t]+=o*n[0]+l*n[2],s.b[t]+=o*r[0]+l*r[2]}else s.x[3*t]+=o,s.x[3*t+2]+=l,s.prev[3*t]+=o,s.prev[3*t+2]+=l}}}return f}function M(i){if(n.type!==`gauze`||!n.down||i.hidden||!S(i))return;let a=i.plug,o=new Set;for(let n=0;n<a.n;n++){if(a.state[n]===2||a.state[n]===0&&i.out<=.1)continue;let r=a.x[3*n],s=a.x[3*n+1],c=a.x[3*n+2];t.solidAt(r,c)>s+a.rp+.03||s<e.height(r,c)-.4*a.rp||o.add(n)}if(!o.size)return;for(let e of i.pieces)if(!e.seated&&e.list.some(e=>o.has(e)))for(let t of e.list)o.add(t);let s=(.006+.3*i.r0**2)*7/a.n,c=0,l=0,u=0,d=0,f=()=>{c&&r.deposit(l/c-n.x,u/c-n.z,s*c,0,d>c/2?1:.45),c=l=u=d=0};for(let e of o)c++,l+=a.x[3*e],u+=a.x[3*e+2],!i.pale&&(a.slice[e]<3||i.old)&&d++,c3(a,e),c===24&&f();f()}let N=new Float64Array(v3*4),P=new Uint16Array(v3);function F(e,t){let n=e.plug;N.fill(0),P.fill(0);let r=0,i=0;for(let e of t.list){let t=n.slice[e];P[t]++;for(let r=0;r<3;r++)N[4*t+r]+=n.x[3*e+r];N[4*t+3]+=n.squash[e],r+=n.x[3*e],i+=n.x[3*e+2]}t.cx=r/t.list.length,t.cz=i/t.list.length;let a=0,o=v3-1;for(;a<o&&!P[a];)a++;for(;o>a&&!P[o];)o--;t.from=a,t.n=o-a+1;for(let r=a,i=a;r<=o;r++){let o=3*(r-a);if(P[r]){for(let e=0;e<3;e++)t.x[o+e]=N[4*r+e]/P[r];t.flat[r-a]=Math.min(.85,N[4*r+3]/P[r]),i=r}else{let e=r;for(;!P[e];)e++;let n=(r-i)/(e-i);for(let r=0;r<3;r++)t.x[o+r]=t.x[3*(i-a)+r]*(1-n)+N[4*e+r]/P[e]*n;t.flat[r-a]=0}t.radius[r-a]=e.r0*E3(e,r/(v3-1))*(P[r]?C3(Math.sqrt(P[r]/(n.perSlice[r]||1)),.45,1):.45)}}let I=!1;function L(e){let t=e.plug,n=t.split;if(n&&function(e){let t=e.plug,n=function(e){let t=e.comp;for(let n=0;n<e.n;n++)t[n]=n;let n=e=>{for(;t[e]!==e;)e=t[e]=t[t[e]];return e};for(let r=0;r<e.m;r++){if(!e.live[r]||e.state[e.i[r]]===2||e.state[e.j[r]]===2)continue;let i=n(e.i[r]),a=n(e.j[r]);i!==a&&(t[i]=a)}let r=new Map;for(let i=0;i<e.n;i++){if(e.state[i]===2)continue;let a=n(i),o=r.get(a);t[i]=a,o?o.push(i):r.set(a,[i])}return[...r.values()]}(t);t.split=!1;let r=null,i=-1/0;if(!e.free)for(let e of n)for(let n of e)t.state[n]===0&&t.s[n]>i&&(i=t.s[n],r=e);let a=new Map(e.pieces.map(e=>[e.id,e])),o=e=>{let n=new Map;for(let r of e)a.has(t.owner[r])&&n.set(t.owner[r],(n.get(t.owner[r])??0)+1);return[...n].sort((e,t)=>t[1]-e[1])};n.sort((e,t)=>(t===r)-(e===r)||t.length-e.length);let s=new Set,c=[];e.anchored.fill(0),t.bodies.length=0;for(let i of n){if(i!==r)g3(t,i),t.bodies.push(i);else for(let e of i)t.mark[e]=0;let n=c.length===0;if(i!==r)for(let n of i)s3(t,n,!e.free&&a3(t,e,n)>-t.rp);else for(let t of i)e.anchored[t]=1;if(!n&&i.length<S3){for(let e of i)t.owner[e]=-1;continue}let u=n?e.body:null;if(!u){for(let[t]of o(i))if(!s.has(t)&&a.get(t)!==e.body){u=a.get(t);break}}u??=l(e),s.add(u.id),u.list=i,u.seated=i===r,u.gone=!1,u.stamp++;for(let e of i)t.owner[e]=u.id;F(e,u),c.push(u)}let u=e.pieces.filter(n=>n!==e.body&&!s.has(n.id)&&!n.gone&&n.list.some(e=>t.state[e]===2));for(let e of u)e.gone=!0,e.stamp++;c.length||(e.body.gone=!0,e.body.list=[],e.body.stamp++,c.push(e.body)),e.pieces=[...c,...u],e.stamp++,I=!0}(e),!function(e){let t=e.plug.x,n=e.meshed,r=!1;for(let e=0;e<t.length&&!r;e++)r=Math.abs(t[e]-n[e])>.002;return r&&n.set(t),r}(e)&&!n)return;for(let t of e.pieces){if(t.gone||!t.list.length)continue;F(e,t),t.stamp++;let n=[0,t.n>>1,t.n-1];for(let e=0;e<3;e++)for(let r=0;r<3;r++)t.shown[3*e+r]=t.x[3*n[e]+r]}t.stamp++,e.stamp++;let r=0,i=0,a=0,o=0;for(let e=0;e<t.n;e++)t.state[e]!==2&&(r+=t.x[3*e],i+=t.x[3*e+2],a++);if(!a)e.reach=0;else{e.cx=r/a,e.cz=i/a;for(let n=0;n<t.n;n++)t.state[n]!==2&&(o=Math.max(o,Math.hypot(t.x[3*n]-e.cx,t.x[3*n+2]-e.cz)));e.reach=o}}let R={grid:e,contact:t,tool:n,before:new Float32Array(3),head:new Int32Array(1),next:new Int32Array(1),col:new Float32Array(8)},z=ev.axis,B=0;function ee(t,r,i,a){let o=t.plug;if(!o.loose)return;let s=O?.body===o;if(o.calm>20&&!function(e){if(!n.down)return!1;let t=Math.hypot(n.x-e.cx,n.z-e.cz);return n.type===`loop`?Math.abs(t-sy.R)<e.reach+.5:t<e.reach+(n.type===`fingers`?n.gap/2+2:1)}(t)&&!s){if(B%2)return;let n=e.height(t.cx,t.cz);Math.abs(n-t.ground)>.015&&(o.calm=0),t.ground=n;for(let t=0;t<o.n;t++)if(!(o.state[t]!==1||o.inside[t])&&o.x[3*t+1]<e.height(o.x[3*t],o.x[3*t+2])-o.sunk[t]-.02){o.calm=0;break}}else t.free&&B%3==0&&b(t),R.c=t,R.f=t.frame,R.vx=i,R.vz=a,R.pins=O?.list?O:null,R.attached=C(t),R.rise=t.kind===`pop`?3:1.4,R.needle=n.type===`needle`&&n.down?{x:n.x,y:n.y,z:n.z,ax:z[0],ay:z[1],az:z[2],r:.045}:null,o.calm=function(e,t,n){if(!e.loose)return 0;let{c:r,f:i,grid:a,contact:o,tool:s,vx:c,vz:l,pins:u,attached:d}=t,{x:f,prev:p,state:m,rp:h,held:g,bent:_}=e,{p:v,n:y,e1:b,e2:x}=i,S=e.n,C=x4*n*n;t.before.length<3*S&&(t.before=new Float32Array(3*S));let w=t.before;w.set(f);for(let r=0;r<S;r++){if(m[r]!==1)continue;let i=3*r,a=(f[i]-p[i])*.83,o=(f[i+1]-p[i+1])*.83,s=(f[i+2]-p[i+2])*.83;if(p[i]=f[i],p[i+1]=f[i+1],p[i+2]=f[i+2],f[i]+=a,f[i+1]+=o-(d(r)?0:C),f[i+2]+=s,e.inside[r])for(let e=0;e<3;e++)f[i+e]+=y[e]*t.rise*n}let T=u&&u.body===e?u:null,E=()=>{if(T)for(let e=0;e<T.list.length;e++){let t=T.list[e];if(m[t]===1)for(let n=0;n<3;n++)f[3*t+n]=T.to[3*e+n]}},D=new Uint8Array(S);for(let e=0;e<S;e++)D[e]=m[e]===1?0:1;if(T)for(let e of T.list)D[e]=1;E();let{i:O,j:k,rest:A,born:j,limit:M,live:N,m:P,squash:F}=e;for(let e=0;e<S4;e++)for(let e=0;e<P;e++){if(!N[e])continue;let t=O[e],n=k[e],r=+!D[t],i=+!D[n];if(!(r+i)||m[t]===2||m[n]===2)continue;let a=3*t,o=3*n,s=f[o]-f[a],c=f[o+1]-f[a+1],l=f[o+2]-f[a+2],u=Math.sqrt(s*s+c*c+l*l)||1e-6,d=.85*(u-A[e])/u/(r+i);f[a]+=s*d*r,f[a+1]+=c*d*r,f[a+2]+=l*d*r,f[o]-=s*d*i,f[o+1]-=c*d*i,f[o+2]-=l*d*i}let I=n=>!r.free&&a3(e,r,n)>-r.r0&&!(a3(e,r,n)<0&&t.contact.solidAt(f[3*n],f[3*n+2])<f[3*n+1]+e.d&&Math.hypot(t.vx,t.vz)>.5);for(let n=0;n<P;n++){if(!N[n])continue;let r=O[n],i=k[n];if(m[r]===2||m[i]===2||m[r]!==1&&m[i]!==1||!t.needle&&I(r)&&I(i))continue;let a=3*r,o=3*i,s=Math.sqrt((f[o]-f[a])**2+(f[o+1]-f[a+1])**2+(f[o+2]-f[a+2])**2),c=g[r]||g[i],l=c?.09:C4,u=c?M[n]*i3(1.65-t.tool.force,.65,1.2):M[n];s>j[n]*(1+u)+.35*e.d||c&&M[n]<T4*(Math.min(.62*t.tool.force,Math.max(F[r],F[i]))-.2)*t.tool.force?l3(e,n):s>A[n]*(1+l)?(A[n]+=(s/(1+l)-A[n])*.5,A[n]>j[n]*(1+u)&&l3(e,n)):s<A[n]*(1-l)&&(A[n]=Math.max(.72*j[n],Math.min(j[n],n3*e.d),A[n]+(s/(1-l)-A[n])*.5))}e.broken&&function(e,t,n){let{x:r,prev:i,state:a,comp:o,d:s}=e,c=.7*s,l=[1e9,1e9,1e9],u=[-1e9,-1e9,-1e9];for(let t=0;t<e.n;t++)if(!(a[t]===2||n[t]))for(let e=0;e<3;e++){let n=r[3*t+e];n<l[e]&&(l[e]=n),n>u[e]&&(u[e]=n)}if(l[0]>u[0])return;let d=c,f,p,m;for(;f=Math.floor((u[0]-l[0])/d)+3,p=Math.floor((u[1]-l[1])/d)+3,m=Math.floor((u[2]-l[2])/d)+3,!(f*p*m<=15e4);)d*=1.3;let h=f*p*m,g=f*p;t.head.length<h&&(t.head=new Int32Array(Math.ceil(1.5*h))),t.next.length<e.n&&(t.next=new Int32Array(e.n));let _=t.head,v=t.next;_.fill(-1,0,h);let y=e=>{let t=Math.floor((r[3*e]-l[0])/d)+1,n=Math.floor((r[3*e+1]-l[1])/d)+1,i=Math.floor((r[3*e+2]-l[2])/d)+1;return t<0||n<0||i<0||t>=f||n>=p||i>=m?-1:i*g+n*f+t},b=(e,t)=>{v[e]=_[t],_[t]=e};for(let t=0;t<e.n;t++)if(a[t]!==2&&n[t]){let e=y(t);e>=0&&b(t,e)}let x=[];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)x.push(e*g+t*f+n);for(let t=0;t<e.n;t++){if(a[t]===2||n[t])continue;let e=y(t);if(e<0)continue;let s=3*t;for(let a=0;a<27;a++){let l=e+x[a];if(!(l<0||l>=h))for(let e=_[l];e>=0;e=v[e]){if(o[e]===o[t])continue;let a=3*e,l=r[s]-r[a],u=r[s+1]-r[a+1],d=r[s+2]-r[a+2],f=l*l+u*u+d*d;if(f>=c*c||f<1e-10)continue;let p=Math.sqrt(f),m=.5*(c-p)/p,h=+!n[e];r[s]+=l*m,r[s+1]+=u*m,r[s+2]+=d*m,i[s]+=l*m,i[s+1]+=u*m,i[s+2]+=d*m,h&&(r[a]-=l*m,r[a+1]-=u*m,r[a+2]-=d*m,i[a]-=l*m,i[a+1]-=u*m,i[a+2]-=d*m)}}b(t,e)}}(e,t,D),function(e,t,n){let{x:r,state:i,shape:a,cast:o,turn:s,held:c}=e;for(let e of t){let t=0,l=0,u=0,d=0,f=0,p=0,m=0;for(let n of e)i[n]===1&&(t+=r[3*n],l+=r[3*n+1],u+=r[3*n+2],d+=a[3*n],f+=a[3*n+1],p+=a[3*n+2],m++);if(m<4)continue;t/=m,l/=m,u/=m,d/=m,f/=m,p/=m;let h=0,g=0,_=0,v=0,y=0,b=0,x=0,S=0,C=0;for(let n of e){if(i[n]!==1)continue;let e=r[3*n]-t,o=r[3*n+1]-l,s=r[3*n+2]-u,c=a[3*n]-d,m=a[3*n+1]-f,w=a[3*n+2]-p;h+=e*c,g+=e*m,_+=e*w,v+=o*c,y+=o*m,b+=o*w,x+=s*c,S+=s*m,C+=s*w}let w=4*e[0],T=s[w],E=s[w+1],D=s[w+2],O=s[w+3],k,A,j,M,N,P,F,I,L,R=()=>{k=1-2*(D*D+O*O),A=2*(E*D-T*O),j=2*(E*O+T*D),M=2*(E*D+T*O),N=1-2*(E*E+O*O),P=2*(D*O-T*E),F=2*(E*O-T*D),I=2*(D*O+T*E),L=1-2*(E*E+D*D)};for(let e=0;e<4;e++){R();let e=1/(Math.abs(k*h+M*v+F*x+A*g+N*y+I*S+j*_+P*b+L*C)+1e-12),t=(M*x-F*v+N*S-I*y+P*C-L*b)*e,n=(F*h-k*x+I*g-A*S+L*_-j*C)*e,r=(k*v-M*h+A*y-N*g+j*b-P*_)*e,i=Math.hypot(t,n,r);if(i<1e-6)break;let a=Math.sin(i/2)/i,o=Math.cos(i/2),s=t*a,c=n*a,l=r*a,u=o*T-s*E-c*D-l*O,d=o*E+s*T+c*O-l*D,f=o*D-s*O+c*T+l*E,p=o*O+s*D-c*E+l*T,m=Math.hypot(u,d,f,p);T=u/m,E=d/m,D=f/m,O=p/m}s[w]=T,s[w+1]=E,s[w+2]=D,s[w+3]=O,R();for(let s of e){if(i[s]!==1)continue;let e=a[3*s]-d,m=a[3*s+1]-f,h=a[3*s+2]-p,g=t+k*e+A*m+j*h-r[3*s],_=l+M*e+N*m+P*h-r[3*s+1],v=u+F*e+I*m+L*h-r[3*s+2];if(c[s]){a[3*s]-=.6*(k*g+M*_+F*v),a[3*s+1]-=.6*(A*g+N*_+I*v),a[3*s+2]-=.6*(j*g+P*_+L*v);let e=a[3*s]-o[3*s],t=a[3*s+1]-o[3*s+1],r=a[3*s+2]-o[3*s+2],i=Math.hypot(e,t,r);if(i>n)for(let e=0;e<3;e++)a[3*s+e]=o[3*s+e]+(a[3*s+e]-o[3*s+e])*n/i}else r[3*s]+=g*h3,r[3*s+1]+=_*h3,r[3*s+2]+=v*h3}}}(e,e.bodies,t3*r.r0);let L=s.down&&(s.type===`loop`||s.type===`fingers`),R=r.r0*1.02;g.fill(0),!r.free&&r.lay&&(r.lay.t=Math.min(1,r.lay.t+n*5));let z=!r.free&&!r.lay&&r.out+r.lift>1.3*r.r0,B=!r.free&&r.lay?.t>=1;(function(e,t,n,r,i){let{grid:a,contact:o,tool:s,vx:c,vz:l}=t,{x:u,prev:d,state:f,inside:p,rp:m,held:h,squash:g,sunk:_}=e,v=e.n,y=5*m,b=e=>f[e]!==1||p[e]||i?.(e),x=e=>{_[e]=Math.max(0,_[e]-2.5*n)};if(!r){for(let e=0;e<v;e++)f[e]===1&&_[e]>0&&x(e);return}let S=1e9,C=1e9,w=-1e9,T=-1e9;for(let e=0;e<v;e++){if(b(e))continue;let t=u[3*e],n=u[3*e+2];t<S&&(S=t),t>w&&(w=t),n<C&&(C=n),n>T&&(T=n)}if(S>w)return;let E=Math.min(256,Math.floor((w-S)/y)+1),D=Math.min(256,Math.floor((T-C)/y)+1),O=E*D;t.col.length<8*O&&(t.col=new Float32Array(16*O));let k=t.col;for(let e=0;e<O;e++)k[8*e]=1e9,k[8*e+1]=-1e9,k[8*e+2]=0,k[8*e+3]=0,k[8*e+4]=0;let A=e=>Math.min(D-1,Math.floor((u[3*e+2]-C)/y))*E+Math.min(E-1,Math.floor((u[3*e]-S)/y));for(let e=0;e<v;e++){if(b(e))continue;let t=8*A(e),n=u[3*e+1];n-m<k[t]&&(k[t]=n-m),n+m>k[t+1]&&(k[t+1]=n+m),k[t+2]+=g[e],k[t+3]++,k[t+4]+=_[e]}let j=.03+.22*i3(1-s.force,0,1),M=i3(.62*s.force,.1,.62),N=s.y+(s.type===`fingers`?cy:0),P=s.type===`loop`;for(let e=0;e<D;e++)for(let t=0;t<E;t++){let r=8*(e*E+t),i=k[r+3];if(!i)continue;let a=S+(t+.5)*y,c=C+(e+.5)*y,l=k[r],u=k[r+1],d=Math.abs(a-s.x)<4.5&&Math.abs(c-s.z)<4.5&&l<N?o.solidAt(a,c):1/0;if(k[r+5]=k[r+6]=0,!(u>d)){k[r+3]=0;continue}let f=k[r+4]/i,p=Math.min(u-d,Math.max(0,j-f),7*n),m=E4*Math.max(0,M-k[r+2]/i),h=Math.max(1e-4,u-l),g=i3((d-l+p)/h,Math.max(1-m,1-6*n),1),_=l-p+h*g-d;if(_>0){let e=Math.min(_,7*n,Math.max(0,e3-f-p));if(p+=e,P&&_>e){let t=a-s.x,i=c-s.z,o=Math.hypot(t,i)||1e-6,l=Math.min(_-e,6*n)*(o<sy.R?-1:1);k[r+5]=t/o*l,k[r+6]=i/o*l}}k[r+2]=g,k[r+4]=p}for(let t=0;t<v;t++){if(f[t]!==1)continue;let r=p[t]||i?.(t)?-1:8*A(t);if(r<0||!k[r+3]){_[t]>0&&x(t);continue}let a=3*t,s=k[r],m=k[r+2],v=k[r+4];u[a+1]=d[a+1]=s-v+(u[a+1]-s)*m,_[t]=Math.min(e3,_[t]+v);let y=k[r+5],b=k[r+6];if(u[a]+=y,u[a+2]+=b,d[a]+=y,d[a+2]+=b,(m<1||v>0)&&(h[t]=1),g[t]=Math.min(.85,g[t]+(1-m)/E4),m<1){let t=e=>Math.min(e,s+1),n=t(o.solidAt(u[a]+.06,u[a+2]))-t(o.solidAt(u[a]-.06,u[a+2])),r=t(o.solidAt(u[a],u[a+2]+.06))-t(o.solidAt(u[a],u[a+2]-.06)),i=Math.hypot(n,r),c=2.6*(1-m)*e.d;i>1e-4&&(u[a]+=n/i*c,u[a+2]+=r/i*c)}u[a]+=c*n*.4,u[a+2]+=l*n*.4,d[a]+=(u[a]-d[a])*.95,d[a+2]+=(u[a+2]-d[a+2])*.95}})(e,t,n,L,r.free?null:B?e=>d(e)&&I(e):d);for(let i=0;i<S;i++){if(m[i]!==1)continue;let u=3*i,_=!!g[i],b=0,x=Math.abs(f[u]-s.x)<4.5&&Math.abs(f[u+2]-s.z)<4.5,S=!1;if(!_&&x&&L&&!r.free&&!B&&d(i)&&!I(i)){let d=f[u+1]<s.y+(s.type===`fingers`?1.7:0)?o.solidAt(f[u],f[u+2]):1/0;if(f[u+1]+h>d){b=a.height(f[u],f[u+2]),z&&!r.lay&&f[u+1]>b+r.r0&&f3(e,r,t);let s=d-b,m=Math.max(0,-a3(e,r,i)),v=r.lay?Math.max(.5*h,.75*(r.r0-d3(e,r,i))):Math.max(.5*h,.7*Math.min(m,r.r0));if(f[u+1]=Math.max(b+v,d-h,f[u+1]-7*n),!r.lay&&s<2.6*h){let t=e=>Math.min(e,b+1),r=t(o.solidAt(f[u]+.06,f[u+2]))-t(o.solidAt(f[u]-.06,f[u+2])),a=t(o.solidAt(f[u],f[u+2]+.06))-t(o.solidAt(f[u],f[u+2]-.06)),c=Math.hypot(r,a),l=n*2.2*i3(1.3-s/(2*h),0,1);c>1e-4&&(f[u]+=r/c*l,f[u+2]+=a/c*l),e.squash[i]=Math.min(.85,Math.max(e.squash[i],1-Math.max(0,s)/(2.6*h)))}f[u]+=c*n*.55,f[u+2]+=l*n*.55,p[u]+=(f[u]-p[u])*.7,p[u+2]+=(f[u+2]-p[u+2])*.7,g[i]=1,_=S=!0}}if(!S&&x&&(s.type===`loop`||s.type===`fingers`&&!_)){let n=f[u],c=f[u+1],l=f[u+2],p=s.type===`fingers`,m=e.inside[i]?-1/0:a.height(n,l)-e.sunk[i]+h*.8;if(!(p&&r.lay&&!r.free&&d(i))&&o.rest(f,u,m)){L&&z&&!r.lay&&d(i)&&f3(e,r,t,f[u]-n,f[u+2]-l);let a=!r.free&&d(i)?i3(-a3(e,r,i)/.35,0,1):1;a<1&&(f[u]=n+(f[u]-n)*a,f[u+1]=c+(f[u+1]-c)*a,f[u+2]=l+(f[u+2]-l)*a),I(i)||!p&&r.free||(g[i]=1),_=!0}}t.needle&&_3(e,i,t.needle)&&(g[i]=1);let C=f[u]-v[0],w=f[u+1]-v[1],T=f[u+2]-v[2],E=C*y[0]+w*y[1]+T*y[2];if(e.inside[i]){let t=C-y[0]*E,n=w-y[1]*E,a=T-y[2]*E,o=Math.hypot(t,n,a);if(r.free&&o>2*R&&(e.inside[i]=0),e.inside[i]&&E<h&&o>R){let e=1-R/o;f[u]-=t*e,f[u+1]-=n*e,f[u+2]-=a*e}E>h&&(e.inside[i]=0)}else if(f[u+1]<(b=a.height(f[u],f[u+2])-e.sunk[i])+h*.8){f[u+1]=b+h*.8;let e=_?.65:.92;p[u]+=(f[u]-p[u])*e,p[u+2]+=(f[u+2]-p[u+2])*e,p[u+1]=f[u+1]}for(let e=0;e<3;e+=2)Math.abs(f[u+e])>$-.3&&(f[u+e]=p[u+e]=Math.sign(f[u+e])*($-.3))}if(E(),!r.free)for(let n=0;n<S;n++){if(m[n]!==1||D[n]||!d(n))continue;let i=3*n,o=-a3(e,r,n),s=o>0?Math.min(.6*o,.24*r.curl*o*o):0,c=Math.cos(r.lean)*s,l=Math.sin(r.lean)*s,u=e.a[n],S=e.b[n];for(let e=0;e<3;e++)p3[e]=v[e]+y[e]*o+b[e]*u+x[e]*S+(e===0?c:e===2?l:0);r.lay&&o>0&&m3(e,r,t,n,o,p3);let C=o>h?a.height(f[i],f[i+2])-e.sunk[n]+.8*h:-1/0;for(let e=0;e<3;e++){let t=p3[e];if(g[n]&&!(e===1&&r.lay))_[i+e]+=(f[i+e]-t-_[i+e])*.45;else if(!g[n]){let n=((e===1?Math.max(t+_[i+e],C):t+_[i+e])-f[i+e])*r3;f[i+e]+=n,p[i+e]+=n}}}let ee=0,V=w4*n;for(let e=0;e<S;e++){if(m[e]!==1||D[e])continue;let t=3*e,n=f[t]-w[t],r=f[t+2]-w[t+2],i=Math.hypot(n,r);if(i>V){let e=V/i;f[t]=w[t]+n*e,f[t+2]=w[t+2]+r*e,p[t]=f[t]-n*e,p[t+2]=f[t+2]-r*e}let a=Math.abs(f[t]-w[t])+Math.abs(f[t+1]-w[t+1])+Math.abs(f[t+2]-w[t+2]);a<.006&&(p[t]=f[t],p[t+1]=f[t+1],p[t+2]=f[t+2]),a>.009&&ee++}return ee}(o,R,r)<=2+.01*o.loose&&!s?o.calm+1:0}let V=n.x,te=n.z;function H(){if(I){I=!1,p.length=0;for(let e of f)p.push(...e.pieces)}}for(let e of f)T(e),o3(e.plug,e,e.frame),e.cx=e.frame.p[0],e.cz=e.frame.p[2],L(e);return I=!0,H(),{list:f,pieces:p,step:function(t){let r=C3((n.x-V)/t,-24,24),i=C3((n.z-te)/t,-24,24);V=n.x,te=n.z,B++,function(){if(n.type!==`needle`||!n.down){O=null;return}if(!O&&n.y<=e.height(n.x,n.z)+.25&&(O=function(){e.material(n.x,n.z,v);let t=null,r=-1/0;for(let e of f){if(e.hidden)continue;let i=e.plug;for(let a=0;a<i.n;a++)i.state[a]===2||Math.hypot(i.x[3*a]-n.x,i.x[3*a+2]-n.z)>.11||i.x[3*a+1]>r&&(r=i.x[3*a+1],t=e)}if(!t){let e=f.find(k);return e?{pore:e,hit:!0,x:n.x,z:n.z}:{hit:!1}}let i=t,a=i.plug,o=[],s=[];for(let e=0;e<a.n;e++)if(!(a.state[e]===2||Math.hypot(a.x[3*e]-n.x,a.x[3*e+2]-n.z)>.11||a.x[3*e+1]<r-.12)){s3(a,e,!i.free&&a3(a,i,e)>-a.rp),o.push(e),s.push(a.x[3*e]-n.x,a.x[3*e+1],a.x[3*e+2]-n.z),a.torn[e]=Math.max(a.torn[e],.5);for(let t=0;t<3;t++)a.color[3*e+t]*=.6}let c=i.pieces.find(e=>e.list.includes(o[0]))??i.body;return c.holes++,a.stamp++,a.calm=0,!i.loose&&!i.free&&(i.loose=!0,i.hold*=.55),i.stamp++,{pore:i.free?null:i,body:a,list:o,from:s,to:new Float32Array(3*o.length),x:n.x,z:n.z,hit:!0,moved:0}}()),!O?.list)return;O.moved=Math.max(O.moved,Math.hypot(n.x-O.x,n.z-O.z));let t=C3((O.moved-.1)*.8,0,.22),{from:r,to:i}=O;for(let a=0;a<O.list.length;a++){let o=n.x+r[3*a],s=n.z+r[3*a+2];i[3*a]=o,i[3*a+2]=s,i[3*a+1]=t>0?Math.max(r[3*a+1],e.height(o,s)+O.body.rp)+t:r[3*a+1]}O.body.calm=0}();for(let e of f){if(e.pieces.some(t=>t.gone&&t!==e.body)&&(e.pieces=e.pieces.filter(t=>!t.gone||t===e.body),I=!0),!e.free)E(e,t);else{let n=e.r0*y3,r=e.hollow-e.depth;e.lifted&&(e.lifted=e.lifted>.02?e.lifted*Math.exp(-t*4):0,e.stamp++),Math.abs(r)>.005&&(e.depth+=r*Math.min(1,t*4),e.stamp++),(Math.abs(e.r-n)>.002||e.lip>.51)&&(e.r+=(n-e.r)*Math.min(1,t*.5),e.lip+=(b3-e.lip)*Math.min(1,t*.8),e.stamp++)}ee(e,t,r,i),M(e),L(e)}H()},slice:function(e,t,n,r,i){let a=n-e,o=r-t,s=a*a+o*o;if(s<1e-8)return 0;let c=0;for(let l of f)Math.hypot(l.cx-(e+n)/2,l.cz-(t+r)/2)>l.reach+Math.sqrt(s)/2+.3||(!l.free&&A(l,e,t,a,o,s,i)&&c++,j(l,e,t,a,o,s,i)&&(l.free&&c++,L(l)));return c},surface:y,reveal(e,t=!1){e.hidden=!1,e.torn=t,e.goal=e.socket=e.r0*(t?1.75:1.35),e.depth=.45,t&&(e.broke=!0,e.hold=.1),D(e,t?.05:.25)},prick(e){e.loose||(e.loose=!0,e.hold*=.55)},nicked(e){e.hidden=!1,e.nicked=!0,e.depth=.45,e.stamp++,e.body.stamp++,e.plug.stamp++},pressed(t){return e.sample(t.u,t.v,h),x(t,h[0],h[2])>t.hold},covers(e,t){return O?O.hit:!!(function(e,t){return f.find(n=>!n.free&&!n.hidden&&Math.hypot(n.u-e,n.v-t)<n.r+.1)}(e,t)||function(e,t){for(let n of p){if(n.seated||n.gone)continue;let r=n.pore.plug;for(let i of n.list)if(Math.hypot(r.x[3*i]-e,r.x[3*i+2]-t)-r.rp<.08)return n}return null}(n.x,n.z))},get skewered(){return!(!O?.pore||O.pore.free)},get extracted(){return f.filter(e=>e.free).length}}}var n6=.009,r6=19,i6=19,a6=[.55,1,.03,.78,.24,.88],o6=(e,t,n)=>Math.max(t,Math.min(n,e)),s6=(e,t,n)=>{let r=o6((n-e)/(t-e),0,1);return r*r*(3-2*r)},c6=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),l6=[[0,.68],[.06,.88],[.2,1],[.45,.97],[.68,.8],[.84,.57],[.94,.39],[1,.21]];function u6(e){for(let t=1;t<l6.length;t++)if(e<=l6[t][0]){let[n,r]=l6[t-1],[i,a]=l6[t];return r+(a-r)*(e-n)/(i-n)}return l6[l6.length-1][1]}function d6(e,t,n,r,i,a,o,s){let c=(e,t,n,r,i,a)=>(n-e)*(a-t)-(r-t)*(i-e);return c(e,t,n,r,i,a)*c(e,t,n,r,o,s)<=0&&c(i,a,o,s,e,t)*c(i,a,o,s,n,r)<=0}var f6=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function p6(e,t,n,r,i=0,a={}){let o=i%0x7ffffffe+104729,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<4;e++)s();let c=0,l=0,u=[];function d(e,t,n){let r=1.6+2.7*n,i=(.155+.285*n)*(.94+.12*s()),a=r/r6,o=Float32Array.from({length:20},(e,t)=>i*u6(t/r6)),c=1.2*i*i*r+.03,l=0;for(let e of o)l+=e*e;let d=Float64Array.from(o,e=>c*e*e/l),f=new Float64Array(60),p=new Float32Array(20),m={u:e,v:t,size:n,R:i,length:r,step:a,radius:o,cell:d,x:f,press:p,seed:s()*50,arc:Float64Array.from({length:20},(e,t)=>t*a),rest:new Float64Array(r6).fill(a),slant:new Float32Array(20),body:{x:f,prev:new Float64Array(60),n:20,from:0,gone:!1,press:p},fill:new Float64Array(20).fill(1),links:new Uint8Array(r6).fill(1),off:new Uint8Array(20),runs:[[0,i6]],version:0,r0:i,r:i,mouth:.92*i,depth:Math.min(2,.3+.55*r),profile:Cv,lip:1,span:0,hidden:!1,nicked:!1,socket:0,tear:0,girth:0,widest:0,settle:0,stamp:0,face:`round`,old:!1,pale:!1,lean:s()*6.2832,curl:.9+.8*s(),roll:0,lift:-.15,out:0,speed:0,free:!1,base:0,hold:.17+.24*n+.06*s(),alive:!0,life:1,bleed:0,arousal:0,stress:0,strength:.3+.4*n+.2*s(),died:-9,ruptured:-9,throes:!1,recoil:0,touched:!1,jerk:new Float32Array(20).fill(-99),coat:new Float64Array(20),red:new Float32Array(20),at:new Float32Array(40),born:-1,fall:null,landed:-9,guts:c,total:c,cuts:[],stroke:-1,cutAt:0,graze:null,slit:null,wag:0,sway:0,writhe:0,axis:new Float64Array(3),well:{volume:0,over:0},pool:{volume:0,blood:0,tone:[0,0,0,0,0,0],deep:1,full:!1},gut:{x:new Float64Array(30),prev:new Float64Array(30),len:0,want:0,volume:0,mark:new Float64Array(20),root:0,next:1},heading:0,phase:s()*6.2832,cast:0,since:0,push:new Float32Array(60),get gone(){return this.body.gone}};u.push(m)}{let e=a6.slice(1);for(let t=e.length-1;t>0;t--){let n=Math.floor(s()*(t+1));[e[t],e[n]]=[e[n],e[t]]}d(.05+.3*(s()-.5),.3*(s()-.5),a6[0]);for(let t=0;u.length<6&&t<6e3;t++){let n=e[u.length-1],r=s()*6.2832,i=1.7+3*Math.sqrt(s()),a=i*Math.cos(r),o=i*Math.sin(r),c=t<3e3?1:.85;u.some(e=>Math.hypot(e.u-a,e.v-o)<c*(1.15+.17*(e.length+1.6+2.7*n)))||d(a,o,n)}}let f=[0,0,0],p=[0,0,0],m=[0,0,0],h={p:[0,0,0],n:[0,1,0]};function g(t,n){let r=Math.max(.25,t.r);e.sample(t.u,t.v,n.p),e.sample(t.u+r,t.v,p),e.sample(t.u-r,t.v,m);let i=p[0]-m[0],a=p[1]-m[1],o=p[2]-m[2];e.sample(t.u,t.v+r,p),e.sample(t.u,t.v-r,m);let s=p[0]-m[0],c=p[1]-m[1],l=p[2]-m[2],u=c*o-l*a,d=l*i-s*o,f=s*a-c*i,h=1/(Math.hypot(u,d,f)||1);return n.n[0]=u*h,n.n[1]=d*h,n.n[2]=f*h,n}let _=(e,t)=>e.radius[t]*(.5+.5*Math.sqrt(o6(e.fill[t],0,1.5))),v=e=>e.alive?e.arousal*(.25+.75*e.life):e.throes?Math.max(0,1-(c-e.died)/1.6)*.7:0;function y(e,t,n){let r=-99;for(let i=t;i<=n;i++)e.jerk[i]>r&&(r=e.jerk[i]);return Math.max(0,1-(c-r)/7)}let b=(e,t)=>{e.bleed=Math.max(e.bleed,1/t)};function x(e){let t=e.gut.volume;for(let n=0;n<20;n++)t+=e.fill[n]*e.cell[n];for(let n of e.cuts)t+=n.owed;return t}function S(e,t){let n=t,r=t;for(;n>0&&e.links[n-1];)n--;for(;r<r6&&e.links[r];)r++;return[n,r]}function C(e){let t=[];for(let n=0;n<20;){let r=S(e,n)[1];e.off[n]||t.push([n,r]),n=r+1}e.runs=t}let w=e=>{e.version++,e.stamp++},T=(e,t)=>e.arc[t]-e.arc[e.base]-e.out-e.lift,E=(e,t)=>T(e,t)<-.05;function D(e,t){let n=0;for(;n<18&&e.arc[n+1]<=t;)n++;let r=e.arc[n+1]-e.arc[n];return o6(n+(r>1e-6?(t-e.arc[n])/r:0),0,i6)}let O=(e,t)=>!e.off[t]&&(e.free||t<e.base);function k(e,t){if(!n.down)return 0;let r=e-n.x,i=t-n.z;if(n.type===`loop`){let e=Math.hypot(r,i);return o6(n.reaction/1.1,0,1)*(1-s6(sy.R-.55,sy.R-.2,e))*(1-.1*(e/sy.R)**2)}if(n.type===`fingers`){let[e,t]=ly(n.yaw||0,r,i),a=1-s6(n.gap/2+.25,n.gap/2+.75,Math.abs(e));return .85*o6(n.reaction/3.4,0,1)*a*(1-s6(.9,1.8,Math.abs(t)))*s6(4.6,2.8,n.gap)}return 0}let A=()=>n.type===`loop`?sy.R+.45:n.type===`fingers`?n.gap/2+1.1:n.type===`gauze`?2.1:.7;function j(e,t,r,i,a){let o=r>.06?.5+r:0;n.down&&n.press>.3&&Math.hypot(n.x-i,n.z-a)<A()&&(o=Math.max(o,.7)),o&&!e.touched&&e.alive&&(e.recoil=.45),e.touched=o>0,e.arousal=o?Math.min(1,e.arousal+t*o*3):Math.max(0,e.arousal-t*.2)}function M(t,n,r,i,o,s,c){if(!(r>0))return;let l=t.x,u=3*n,d=_(t,n),p=l[u]+o*d,m=l[u+1]+s*d,h=l[u+2]+c*d,g=3*Math.min(i6,n+1),v=3*Math.max(0,n-1),y=l[g]-l[v],b=l[g+2]-l[v+2],x=Math.hypot(y,b)||1,S=-b*o+y*c<0?-1:1,C=i<1.5;C&&(p=l[u]+o*d*.3,m=l[u+1]-d*.35,h=l[u+2]+c*d*.3);let w=!t.free&&n>=t.base;w&&(e.sample(t.u,t.v,f),m<f[1]+.05&&(p=f[0],m=f[1]+.08,h=f[2],o*=.3,c*=.3,s=1)),a.spill?.(p,m,h,o*i,s*i,c*i,r,-b/x*S,y/x*S,w?.22:C?.03:d+.04)}function N(e,t,n){let[r,i]=S(e,t),a=n=>e.fill[n]>.04?Math.exp(-Math.abs(n-t)/2.5)*(e.fill[n]-.04)*e.cell[n]:0,o=0;for(let e=r;e<=i;e++)o+=a(e);if(!(o>0)||!(n>0))return 0;let s=Math.min(1,n/o),c=0;for(let t=r;t<=i;t++){let n=a(t)*s;e.fill[t]-=n/e.cell[t],c+=n}return c}function P(e,t,n,r,i,a,o,s,u){if(e.off[t])return!1;let d=1/(Math.hypot(a,o,s)||1);a*=d,o*=d,s*=d;let f=n===`stump`||u?.split?null:e.cuts.find(e=>e.kind!==`stump`&&!e.split&&Math.abs(e.k-t)<2);if(f)f.long=Math.max(f.long,r),f.open=1,n===`slit`&&(f.kind=n);else{if(n!==`stump`&&!u?.split&&e.cuts.filter(e=>e.kind!==`stump`&&!e.split).length>=4)return!1;e.cuts.push(f={k:t,kind:n,long:r,dx:a,dy:o,dz:s,at:c,open:1,owed:0,arc:e.arc[t],tilt:0})}u&&Object.assign(f,u);let p=N(e,t,e.total*(f.split?.015:n===`hole`?.03:n===`stump`?.035:.05+.07*r));return i<1.5?f.owed+=p:M(e,t,p,i,a,o,s),l++,e.alive&&(e.arousal=1),w(e),!0}function F(e,t,n=0,r=1,i=.45){let a=e.gut;if(a.len&&a.root!==n)return!1;let o=N(e,n,t);if(!(o>0))return!1;if(!a.len){a.root=n,a.next=r;for(let t=0;t<10;t++)for(let r=0;r<3;r++)a.x[3*t+r]=a.prev[3*t+r]=e.x[3*n+r];a.len=.05}return a.volume+=o,a.want=Math.min(i*e.length,a.want+o/(Math.PI*(.3*e.R)**2)),l++,e.alive&&(e.arousal=1),w(e),!0}let I=()=>o6((n.force-.35)/.2,0,1);function L(e,t,r){if(e.stress+=t,e.stress<e.strength||c-e.ruptured<.5||e.off[r])return;if(S(e,r)[0]===0&&r<=7&&e.gut.volume<.1*e.total&&x(e)-e.gut.volume>.5*e.total&&(e.free||s()<.5)&&F(e,.13*e.total)){e.stress=.4*e.strength,e.ruptured=c;return}let i=e.x,a=3*r,o=3*Math.min(i6,r+1),l=3*Math.max(0,r-1),u=i[o]-i[l],d=i[o+2]-i[l+2],f=s()<.5?1:-1,p=Math.hypot(i[a]-n.x,i[a+2]-n.z)||1;P(e,r,`slit`,.45,20+14*s(),-d*f+.3*(i[a]-n.x)/p,.75*Math.hypot(u,d)+.2,u*f+.3*(i[a+2]-n.z)/p)&&(e.stress=.55*e.strength,e.ruptured=c,r>=17&&b(e,3))}function R(e,t,n,r){let i=Math.floor(t),a=t-i;Number.isInteger(t)&&(a=.5);let[o,l]=S(e,o6(i,0,i6)),u=.55*e.step;if(l-o<3||e.arc[l]-e.arc[o]<2.4*u||e.links.filter(e=>!e).length>=3)return!1;i=o6(i,o,l-1);let d=o6(e.arc[i]+(e.arc[i+1]-e.arc[i])*a,e.arc[o]+u,e.arc[l]-u),f=o6(i,o+1,l-2),p=e.x,m=o6(D(e,d),o,l),h=Math.min(l-1,m|0),g=m-h,_=p[3*h]+(p[3*h+3]-p[3*h])*g,v=p[3*h+1]+(p[3*h+4]-p[3*h+1])*g,b=p[3*h+2]+(p[3*h+5]-p[3*h+2])*g,x=p[3*h+3]-p[3*h],T=p[3*h+5]-p[3*h+2],E=Math.hypot(x,T)||1;x/=E,T/=E,(e.alive&&l===i6||y(e,f,f)>0)&&e.jerk.fill(c,o,l+1);let O=x,k=T,A=0;if(n!==void 0&&n*n+r*r>0){let e=-r*x+n*T<0?-1:1,t=Math.hypot(n,r);O=-r/t*e,k=n/t*e,A=o6(Math.atan2(x*k-T*O,x*O+T*k),-.7,.7),O=x*Math.cos(A)-T*Math.sin(A),k=x*Math.sin(A)+T*Math.cos(A)}for(let t of[f,f+1])e.arc[t]=d,e.radius[t]=e.R*u6(d/e.length),p[3*t]=_,p[3*t+1]=v,p[3*t+2]=b,e.slant[t]=A;for(let t=o;t<l;t++)e.rest[t]=e.arc[t+1]-e.arc[t];e.links[f]=0,C(e);for(let t=o;t<=l;t++){let n=(t<=f?-1:1)*.06*Math.exp(-Math.abs(t-f-.5)/3);p[3*t]+=O*n,p[3*t+2]+=k*n;for(let n=0;n<3;n++)e.body.prev[3*t+n]=p[3*t+n]}for(let t of e.cuts)t.kind!==`stump`&&(t.k=Math.round(o6(D(e,t.arc),0,i6)));return P(e,f,`stump`,1,.6,O,.1,k,{way:1}),P(e,f+1,`stump`,1,.6,-O,.1,-k,{way:-1}),!e.gut.len&&l-f>3&&s()<.4&&F(e,.06*e.total,f+1,f+2,.28),!e.free&&f+1>e.base&&(e.out=Math.max(0,e.out-(d-e.arc[e.base])),e.base=f+1,e.body.x=p.subarray(3*e.base),e.body.n=20-e.base),e.stress=0,w(e),!0}function z(t){let n=t.x,r=g(t,h),i=r.p,a=t.axis,o=v(t),s=a[0]||a[1]||a[2]?.12:1;for(let e=0;e<3;e++)a[e]+=(r.n[e]-a[e])*s;let l=t.lean+o*.7*Math.sin(c*1.6+t.seed),u=Math.cos(l),d=Math.sin(l),f=t.alive?t.life*(1-.7*o)*Math.sin(c*1.7+2*t.seed+1.5*Math.sin(c*.53+t.seed)):0;t.roll=t.alive?.8*Math.sin(c*.47+t.seed):0;let p=0,m=0,y=0;for(let r=i6;r>=t.base;r--){let s=r-t.base,l=T(t,r),h=3*r,g,v,b;if(l>=0)g=-l,v=.12*l,b=.1*o*Math.sin(t.wag-r*.65+t.seed)*Math.min(1,s/4),t.push[h]=t.push[h+1]=t.push[h+2]=0;else{let e=-l-p,n=p+e/2,i=o6(t.curl*n*(.25+.45*n)+o*.5*Math.sin(c*4.6-r*.45+t.seed),-1.3,1.9);p=-l,m+=Math.cos(i)*e,y+=Math.sin(i)*e,g=m,v=y,b=o*.18*Math.sin(c*3.7+r*.36+2*t.seed)*Math.min(1,n)}b+=.46*t.R*f*Math.max(0,1-s/6)**2,n[h]=i[0]+a[0]*g+u*v-d*b+t.push[h],n[h+1]=i[1]+a[1]*g+t.push[h+1],n[h+2]=i[2]+a[2]*g+d*v+u*b+t.push[h+2],l<-.1&&(n[h+1]=Math.max(n[h+1],e.height(n[h],n[h+2])+.6*_(t,r)))}}function B(r,i){let a=r.x,o=3*i,s=_(r,i),c=t.solidAt(a[o],a[o+2]),l=c<a[o+1]+s?o6(1-(c-e.height(a[o],a[o+2]))/(2*s),0,1.5):0;if(n.type===`fingers`){let[e,t]=ly(n.yaw||0,a[o]-n.x,a[o+2]-n.z),r=a[o+1]-n.y,i=cy*cy-(cy-r)**2-(.8*t)**2;if(r>0&&i>0){let t=n.gap/2+.8*cy-Math.sqrt(i);Math.abs(e)<t+s&&(l=Math.max(l,o6(1-t/s,0,1.2)))}}return l}function ee(r,i){e.sample(r.u,r.v,f);let o=f[0],l=f[1],u=f[2],d=k(o,u);j(r,i,d,o,u);let p=0;d>r.hold?p=(d-.7*r.hold)*3*(r.alive?.62+.38*Math.sin(c*5.5+r.seed):1):r.alive&&r.out>0&&d<.5*r.hold&&(p=-.24),r.speed+=(p-r.speed)*(1-Math.exp(-i*10));let m=r.arc[i6]-r.arc[r.base];if(r.out=o6(r.out+i*r.speed,0,m),r.lift=r.alive?-.1+.025*r.arousal*Math.sin(c*5+r.seed):-.14,r.out+r.lift>=.68*m){z(r),r.free=!0,r.since=0,r.r=r.mouth,r.born=ue,r.heading=r.lean+Math.PI,r.arousal=+!!r.alive,r.body.prev.set(r.x),r.push.fill(0),w(r),function(t){e.sample(t.u,t.v,f);let r=new Float64Array(60),i=t.lean;for(let e=0;e<4;e++,i+=1.5708){let e=t.length+.3*t.R;if(Math.abs(f[0]+Math.cos(i)*e)<$-.6&&Math.abs(f[2]+Math.sin(i)*e)<$-.6)break}if(n.type===`loop`&&n.down&&Math.hypot(n.x-f[0],n.z-f[2])<sy.R){let e=sy.R-sy.r-1.05*t.R,a=t.seed%2<1?1:-1,o=Math.hypot(f[0]-n.x,f[2]-n.z)>.15?Math.atan2(f[2]-n.z,f[0]-n.x):i;i=o-a*1.5708;for(let i=i6;i>=0;i--)i<i6&&(o+=a*t.rest[i]/e),r[3*i]=n.x+e*Math.cos(o),r[3*i+2]=n.z+e*Math.sin(o)}else{r[57]=f[0]+.3*t.R*Math.cos(i),r[59]=f[2]+.3*t.R*Math.sin(i);for(let e=18;e>=0;e--){let n=3*e,a=i+.55*Math.sin((i6-e)*.19+t.seed);r[n]=r[n+3]+Math.cos(a)*t.rest[e],r[n+2]=r[n+5]+Math.sin(a)*t.rest[e]}}for(let n=0;n<20;n++)r[3*n+1]=e.height(r[3*n],r[3*n+2])+.76*_(t,n);t.heading=i+Math.PI,t.fall={t:0,time:1.1+.5*t.size,from:t.x.slice(),end:r,runs:t.runs,hole:[f[0],f[2]],push:new Float64Array(60)}}(r),a.ooze?.(r.u,r.v,.0025+.003*s()),a.stir?.();return}z(r);let h=o6(D(r,r.arc[r.base]+r.out+r.lift),r.base,i6),g=h|0,v=Math.min(i6,g+1),y=_(r,g)*(1-(h-g))+_(r,v)*(h-g),b=Math.max(.92*r.R*(.75+.25*o6(r.fill[g],0,1)),1.04*y);if(Math.abs(b-r.mouth)>.003&&(r.mouth=b,r.stamp++),!n.down||n.type===`needle`||n.type===`scalpel`)return;let x=Math.exp(-i*3);for(let e=0;e<r.push.length;e++)r.push[e]=o6(r.push[e]*x,-.45,.45);let S=r.x;for(let n=r.base;n<=i6&&E(r,n);n++){let i=3*n,a=S[i],o=S[i+1],s=S[i+2];t.collide(S,i),S[i+1]=Math.max(S[i+1],e.height(S[i],S[i+2])+.5*_(r,n)),r.push[i]+=S[i]-a,r.push[i+1]+=S[i+1]-o,r.push[i+2]+=S[i+2]-s}let C=Math.min(17,r.base+2);d>.9&&n.force>.86&&L(r,i*(d-.84)*3,C),n.force>.8&&(n.type===`loop`||n.type===`fingers`)&&t.solidAt(o,u)<l+.02&&L(r,i*.8,C)}function V(e,t,r){if(n.type!==`loop`||!n.down)return!1;let i=e[t]-n.x,a=e[t+2]-n.z,o=Math.hypot(i,a)||1e-6,s=o-sy.R,c=e[t+1]-n.y,l=Math.hypot(s,c),u=sy.r+r;if(l>=u||l<1e-6)return!1;let d=u/l-1;return e[t]+=i/o*s*d,e[t+2]+=a/o*s*d,e[t+1]+=c*d,!0}function te(t,r){let i=t.fall;if(i.runs!==t.runs||n.pinch?.m===t)return t.fall=null,!1;i.t+=r;let a=t.x,o=i.from,s=i.end,l=Math.min(1,i.t/i.time),u=f6(l*1.3);for(let e=0;e<3;e++)a[57+e]=o[57+e]+(s[57+e]-o[57+e])*u;for(let e=18;e>=0;e--){let n=3*e,r=o[n]-o[n+3],i=o[n+1]-o[n+4],c=o[n+2]-o[n+5],u=Math.hypot(r,i,c)||1,d=s[n]-s[n+3],f=s[n+1]-s[n+4],p=s[n+2]-s[n+5],m=Math.hypot(d,f,p)||1;r/=u,i/=u,c/=u,d/=m,f/=m,p/=m;let h=o6((l-.22*(1-e/i6))/.78,0,1),g=h<.82?(h/.82)**1.8:1-.07*Math.sin(Math.PI*(h-.82)/.18),_=o6(r*d+i*f+c*p,-1,1),v=Math.acos(_)*g,y=d-r*_,b=f-i*_,x=p-c*_,S=Math.hypot(y,b,x);S<1e-4&&(y=-i*r,b=1-i*i,x=-i*c,S=Math.hypot(y,b,x)||1);let C=Math.cos(v),w=Math.sin(v)/S;a[n]=a[n+3]+(r*C+y*w)*t.rest[e],a[n+1]=a[n+4]+(i*C+b*w)*t.rest[e],a[n+2]=a[n+5]+(c*C+x*w)*t.rest[e]}let d=v(t)*.12*Math.sin(Math.PI*l);for(let n=0;n<20;n++){let r=3*n,o=d*t.R*Math.sin(c*9-n*.55+t.seed);a[r]+=Math.cos(t.heading+1.5708)*o,a[r+2]+=Math.sin(t.heading+1.5708)*o;let s=f6((Math.hypot(a[r]-i.hole[0],a[r+2]-i.hole[1])-.6*t.r)/(1.2*t.r));a[r+1]+=Math.max(0,e.height(a[r],a[r+2])+.6*_(t,n)-a[r+1])*Math.max(s,f6(l*2-1));for(let e=0;e<3;e++)a[r+e]+=i.push[r+e];let u=a[r],f=a[r+1],p=a[r+2];V(a,r,.8*_(t,n))&&(i.push[r]+=a[r]-u,i.push[r+1]+=a[r+1]-f,i.push[r+2]+=a[r+2]-p);for(let e=0;e<3;e++)t.body.prev[r+e]=a[r+e]}return l>=1&&(t.fall=null,t.landed=t.since),!0}function H(t,r,i){let a=t.x,o=1-t.arousal,l=3*(i+i6>>1);j(t,r,k(a[l],a[l+2]),a[l],a[l+2]);let u=0;for(let e=i;e<=i6;e++)u+=Math.min(1,t.fill[e]);u/=20-i;let d=Math.min(1,1.1*t.life)*(.5+.5*u)*(.6+.4*(t.arc[i6]-t.arc[i])/t.length);t.recoil>0&&(t.recoil-=r);let f=t.recoil>0;t.cast>0?t.cast-=r:o>.7&&s()<r*.22&&(t.cast=.8+1.4*s()),t.heading+=(bv(c*.8+t.seed,t.seed)-.5)*r*1.3;let p=$-1.4;(Math.abs(a[57])>p||Math.abs(a[59])>p)&&(t.heading+=c6(t.heading,Math.atan2(-a[59],-a[57]))*Math.min(1,r*2.5)),n.down&&Math.hypot(a[57]-n.x,a[59]-n.z)<A()+.3&&(t.heading+=c6(t.heading,Math.atan2(a[59]-n.z,a[57]-n.x))*Math.min(1,r*3));for(let e=i;e<13;e++){if(Math.hypot(a[57]-a[3*e],a[59]-a[3*e+2])>2.6*t.R)continue;let n=0,o=0;for(let e=i;e<=i6;e++)n+=a[3*e],o+=a[3*e+2];n/=20-i,o/=20-i,t.heading+=c6(t.heading,Math.atan2(a[59]-o,a[57]-n))*Math.min(1,r*4);break}t.phase+=r*(1.25+1.5*t.arousal)*(.25+.75*t.life)*6.2832;let m=Math.max(0,Math.sin(t.phase)),h=t.cast>0&&o>.6,g=f6((t.since-t.landed)/.9),v=h||f?0:g*(.85+1.2*t.arousal)*(.3+2.2*m)*d*(.6+.5*t.size),y=t.heading+(.32*Math.sin(t.phase*.5+t.seed)+.9*t.arousal*Math.sin(c*9+t.seed))*t.life;if(a[57]+=Math.cos(y)*v*r,a[59]+=Math.sin(y)*v*r,h){let e=1.3*Math.cos(c*3.4+t.seed)*r;a[57]-=Math.sin(t.heading)*e,a[59]+=Math.cos(t.heading)*e}let b=Math.min(1,.35+t.since/.7),x=g*r*2.2*(1-.6*t.arousal);for(let e=18;e>=i;e--){let n=3*e,r=n+3,i=t.rest[e]*(1+g*(.05-.3*Math.max(0,Math.sin(t.phase-e*.42))))*b*(f?.8:1),o=a[n]-a[r],s=a[n+2]-a[r+2],c=Math.hypot(o,s),l=o6(c,.8*i,i);if(c<1e-4&&(o=-Math.cos(t.heading),s=-Math.sin(t.heading),c=1),e<18){let e=a[r]-a[r+3],t=a[r+2]-a[r+5],n=Math.hypot(e,t)||1;o=o/c+x*e/n,s=s/c+x*t/n,c=Math.hypot(o,s)||1}let u=a[n+1]-a[r+1],d=Math.sqrt(Math.max(l*l-u*u,.2*l*l));a[n]=a[r]+o/c*d,a[n+2]=a[r+2]+s/c*d}for(let[e,n]of[[2,.9],[4,.78]])for(let r=i6-e;r>=i;r--){let i=3*r,o=i+3*e,s=a[i]-a[o],c=a[i+2]-a[o+2],l=Math.hypot(s,c),u=n*(t.arc[r+e]-t.arc[r])*b;if(l>1e-4&&l<u){let e=(u-l)/l*.5;a[i]+=s*e,a[i+2]+=c*e}}n.down&&n.type!==`needle`&&n.type!==`scalpel`&&n.type!==`gauze`&&ne(t,r,i,i6);for(let n=i;n<=i6;n++){let i=3*n;a[i]=o6(a[i],-$+.35,$-.35),a[i+2]=o6(a[i+2],-$+.35,$-.35);let o=h&&n>13?.05*(n-13)*Math.min(1,t.cast*2):n>15?.035*(n-15)*Math.max(0,Math.cos(t.phase))*t.life:0,s=e.height(a[i],a[i+2])+.76*_(t,n)+o,c=e.height(a[i],a[i+2])+.6*_(t,n)*(1-.5*t.press[n]);a[i+1]=Math.max(c,a[i+1]+o6(s-a[i+1],-r*3,r*3));for(let e=0;e<3;e++)t.body.prev[i+e]=a[i+e]}}function ne(r,i,a,o){if(n.pinch?.m===r)return;let s=r.x;for(let c=a;c<=o;c++){let a=r.born===ue?0:B(r,c);a>.03&&(r.press[c]=Math.max(r.press[c],Math.min(1,a)));let o=(r.radius[c]/r.R)**2;a>.45&&L(r,i*(a-.45)*11*o*I(),c),a>.92&&n.force>.6&&L(r,i*7*o,c),r.fill[c]>1.32&&r.born!==ue&&L(r,i*(r.fill[c]-1.32)*5*I(),c);let l=3*c,u=s[l+1],d=_(r,c),f=n.type===`loop`&&u>n.y;if(t.collide(s,l)&&!f&&s[l+1]>u&&(s[l+1]=u),f||r.born===ue)continue;let p=t.solidAt(s[l],s[l+2]);p>=s[l+1]+d||(s[l+1]=Math.max(e.height(s[l],s[l+2])+.4*d,Math.min(s[l+1],p-.45*d)),r.press[c]=Math.max(r.press[c],o6((s[l+1]+d-p)/d,0,1)))}}function U(t,r,i,a){let o=t.x,s=t.body.prev,c=y(t,i,a),l=Math.max(a===i6?v(t):0,c*(a-i>2?.8:.4)),u=l>0?.8:.45;for(let e=3*i;e<3*a+3;e+=3){let t=o6((o[e]-s[e])*u,-.03,.03),n=(o[e+1]-s[e+1])*.9,i=o6((o[e+2]-s[e+2])*u,-.03,.03);s[e]=o[e],s[e+1]=o[e+1],s[e+2]=o[e+2],o[e]+=t,o[e+1]+=n-300*r*r,o[e+2]+=i}if(n.down&&(n.type===`loop`||n.type===`fingers`)&&ne(t,r,i,a),l>0){let e=o[3*a]-o[3*i],n=o[3*a+2]-o[3*i+2],s=Math.hypot(e,n)||1;for(let c=i;c<=a;c++){let i=3*c,a=l*.8*r*Math.sin(t.writhe-c*.75+t.seed);o[i]-=n/s*a,o[i+2]+=e/s*a}}for(let e=0;e<5;e++)for(let e=1;e<=2;e++)for(let n=i;n+e<=a;n++){let r=3*n,i=r+3*e,a=o[i]-o[r],s=o[i+1]-o[r+1],c=o[i+2]-o[r+2],l=Math.hypot(a,s,c)||1e-6,u=e===1?t.rest[n]:.9*(t.rest[n]+t.rest[n+1]);if(e===2&&l>u)continue;let d=(l-u)/l*(e===1?.5:.15);o[r]+=a*d,o[r+1]+=s*d,o[r+2]+=c*d,o[i]-=a*d,o[i+1]-=s*d,o[i+2]-=c*d}for(let n=i;n<=a;n++){let r=3*n;o[r]=o6(o[r],-$+.35,$-.35),o[r+2]=o6(o[r+2],-$+.35,$-.35);let i=e.height(o[r],o[r+2])+_(t,n)*(.42+.34*o6(t.fill[n],0,1))*(1-.5*t.press[n]);o[r+1]<i&&(o[r+1]=i,s[r+1]=i,s[r]+=(o[r]-s[r])*.7,s[r+2]+=(o[r+2]-s[r+2])*.7)}}function W(e){if(n.type!==`gauze`||!n.down||n.press<.3)return;let i=e.x,a=e.well,o=3*Math.min(18,e.base+1);if(a.volume+a.over>0&&t.solidAt(i[o],i[o+2])<=i[o+1]+.5){let e=a.volume+a.over;r.deposit(i[o]-n.x,i[o+2]-n.z,e,0,0),n.absorbed+=e,a.volume=a.over=0}let s=!1;for(let[a,o]of e.runs){if(!e.free&&o>=e.base)continue;let c=0;for(let n=a;n<=o;n++)t.solidAt(i[3*n],i[3*n+2])<=i[3*n+1]+_(e,n)+.05&&c++;if(!(c<(o-a+1)/4)){for(let t=a;t<=o;t++)e.off[t]=1,e.coat[t]>0&&(r.deposit(i[3*t]-n.x,i[3*t+2]-n.z,e.coat[t],e.red[t],0),n.absorbed+=e.coat[t],e.coat[t]=0),t%2&&r.deposit(i[3*t]-n.x,i[3*t+2]-n.z,.02+.3*e.radius[t]**2,0,.6);s=!0}}s&&(e.off[e.gut.root]&&(e.gut.len=e.gut.want=0),C(e),e.body.gone=e.free&&!e.runs.length,w(e))}function re(e,t){for(let n=0;n<20;n++){if(e.press[n]<.05||e.off[n])continue;let r=1-.82*Math.min(1,e.press[n]),i=(e.fill[n]-r)*e.cell[n]*Math.min(1,t*14);if(i<=0)continue;let[a,o]=S(e,n);for(let t=1;t<20&&i>1e-7;t++)for(let r=-1;r<=1;r+=2){let s=n+r*t;if(s<a||s>o||e.press[s]>.1)continue;let c=(1.45-e.fill[s])*e.cell[s];if(c<=0)continue;let l=Math.min(i*.4,c);e.fill[s]+=l/e.cell[s],e.fill[n]-=l/e.cell[n],i-=l}i>.004*e.total&&e.born!==ue&&L(e,t*2*I(),n)}}function G(e,t){let n=Math.min(.45,(e.alive?16:8)*t);for(let t=0;t<r6;t++){if(!e.links[t])continue;let r=(e.fill[t]-e.fill[t+1])*n;if(r>0?e.press[t+1]>.1:e.press[t]>.1)continue;let i=r*Math.min(e.cell[t],e.cell[t+1]);e.fill[t]-=i/e.cell[t],e.fill[t+1]+=i/e.cell[t+1]}}function K(e,t){for(let n of e.cuts){if(e.off[n.k])continue;if(e.alive||y(e,n.k,n.k)>0){let e=n.kind===`stump`?.12:0;n.open=Math.max(e,n.open*Math.exp(-t/(n.kind===`stump`?3:1.6)))}let r=Math.max(0,e.fill[n.k]-.3)+1.3*e.press[n.k],i=n.kind===`stump`?1+.7*Math.sin(c*5+n.k):1,o=n.open*i*(n.split?.012:n.kind===`hole`?.04:n.kind===`stump`?.075:.05+.1*n.long)*e.total*r;c-n.at>.12&&(n.owed+=N(e,n.k,o*t));let s=3*n.k,l=Math.hypot(e.x[s]-(n.px??e.x[s]),e.x[s+2]-(n.pz??e.x[s+2]));if(n.px=e.x[s],n.pz=e.x[s+2],n.split)ie(e,n,t);else if(n.owed>8e-4&&l>.0015&&O(e,n.k)&&a.trail&&(n.owed-=a.trail(e.x[s],e.x[s+2],n.owed,.25,.1)),n.owed>.0028){let t=Math.min(n.owed,.0032);M(e,n.k,t,.6,n.dx,n.dy,n.dz),n.owed-=t}}}function ie(t,n,r){let i=Math.min(n.owed,.0045*r),o=t.well;if(!(i>0))return;n.owed-=i;let s=Math.min(i,n6-o.volume);if(o.volume+=s,o.over+=i-s,o.over<.0016&&n.owed>1e-6||!(o.over>0))return;let c=Math.min(18,t.base+1),l=3*c,u=_(t,c)+.07,d=t.seed%2<1?1:-1,p=t.x[l],m=t.x[l+2];t.free||(e.sample(t.u,t.v,f),p=f[0],m=f[2]),a.drip?.(p+n.split.nz*d*u,m-n.split.nx*d*u,o.over)&&(o.over=0)}function q(e){for(let t=0;t<20;t++){let n=3*t,r=e.x[n]-e.at[2*t],i=e.x[n+2]-e.at[2*t+1],o=Math.hypot(r,i);o<.07||(e.at[2*t]=e.x[n],e.at[2*t+1]=e.x[n+2],e.coat[t]<2e-4||!O(e,t)||!a.trail||o>1||(e.coat[t]-=a.trail(e.x[n],e.x[n+2],Math.min(e.coat[t],.08*e.coat[t]+1e-4),.2,e.red[t])))}}function ae(e,t){if(e.guts=x(e),!e.alive)return;let[n]=S(e,i6),r=e.gut.root>=n?e.gut.volume:0,i=0;for(let t=n;t<=i6;t++)r+=e.fill[t]*e.cell[t],i+=e.cell[t];for(let t of e.cuts)t.k>=n&&(r+=t.owed);e.arc[i6]-e.arc[n]<.33*e.length||r<.35*i?b(e,3):(n>0||e.gut.len>0||r<.68*i)&&b(e,30),e.life=Math.max(0,e.life-e.bleed*t),e.life||(e.alive=!1,e.died=c,e.throes=e.bleed>.2,w(e))}function oe(t,n){let r=t.gut,i=3*r.root,o=3*r.next;if(!r.len||t.off[r.root])return;r.len+=(r.want-r.len)*(1-Math.exp(-n*1.3));let s=r.x,l=r.prev,u=r.len/9,d=t.x[i]-t.x[o],p=t.x[i+1]-t.x[o+1],m=t.x[i+2]-t.x[o+2],h=Math.hypot(d,p,m)||1,g=_(t,r.root);d/=h,p/=h,m/=h,s[0]=t.x[i]-d*g*.5,s[1]=t.x[i+1]-p*g*.5,s[2]=t.x[i+2]-m*g*.5;for(let e=1;e<10;e++){let t=3*e;for(let e=0;e<3;e++){let n=s[t+e];s[t+e]+=(s[t+e]-l[t+e])*.82,l[t+e]=n}s[t+1]-=220*n*n;let r=.5*u*Math.max(0,1-e/3)*n*20;s[t]+=d*r,s[t+1]+=(p+.4)*r,s[t+2]+=m*r}for(let e=0;e<3;e++)for(let e=1;e<10;e++){let t=3*e,n=t-3,r=s[t]-s[n],i=s[t+1]-s[n+1],a=s[t+2]-s[n+2],o=Math.hypot(r,i,a),c=o>u?u:o<.7*u?.7*u:o;if(c===o)continue;if(o<1e-6){s[t]+=d*c,s[t+2]+=m*c;continue}let l=c/o;s[t]=s[n]+r*l,s[t+1]=s[n+1]+i*l,s[t+2]=s[n+2]+a*l}e.sample(t.u,t.v,f);for(let n=1;n<10;n++){let i=3*n;if(!t.free&&Math.hypot(s[i]-f[0],s[i+2]-f[2])<t.mouth*.7)continue;let o=e.height(s[i],s[i+2])+.22*t.R;if(s[i+1]<o&&(s[i+1]=o,l[i+1]=o,l[i]+=(s[i]-l[i])*.6,l[i+2]+=(s[i+2]-l[i+2])*.6),n%2==0||s[i+1]>o+.05||!a.trail)continue;let u=Math.hypot(s[i]-r.mark[2*n],s[i+2]-r.mark[2*n+1]);u<.09||(r.mark[2*n]=s[i],r.mark[2*n+1]=s[i+2],u<1&&r.volume>.002&&(r.volume-=a.trail(s[i],s[i+2],Math.min(9e-4,.2*r.volume),-.35+.8*bv(n+t.seed,c),.22)))}t.alive&&r.volume<.07*t.total&&t.guts>.6*t.total&&(r.volume+=N(t,r.root,.006*t.total*n))}function se(e){let t=e.x;for(let n=0;n<18;n++){if(!O(e,n))continue;let r=S(e,n)[1],i=_(e,n);for(let a=n+2;a<20;a++){if(!O(e,a))continue;let o=_(e,a),s=e.arc[a]-e.arc[n];if(a<=r&&s<1.35*(i+o))continue;let c=3*n,l=3*a,u=t[l]-t[c],d=t[l+1]-t[c+1],f=t[l+2]-t[c+2],p=a<=r?.92*(i+o):Math.min(.92*(i+o),s+.08),m=Math.hypot(u,d,f);if(m>=p)continue;let h=Math.hypot(u,f);if(h<1e-5)continue;let g=Math.min(.5*p,(p-m)*.3)/h;t[c]-=u*g,t[c+2]-=f*g,t[l]+=u*g,t[l+2]+=f*g}}}function ce(e,t,n,r,i){let a=e.x,o=e.body.prev,[s,c]=S(e,t),l=(t,n)=>{let r=3*t,i=3*n,o=a[r]-a[i],l=a[r+2]-a[i+2],u=e.rest[Math.min(t,n)],d=Math.hypot(o,l)||1e-6,f=u/d;(d>u*1.05||d<u*.6)&&(a[r]=a[i]+o*f,a[r+2]=a[i+2]+l*f);let p=2*n-t;if(p<s||p>c)return;let m=a[r]-a[3*p],h=a[r+2]-a[3*p+2],g=Math.hypot(m,h),_=.875*Math.abs(e.arc[p]-e.arc[t]);g>1e-5&&g<_&&(a[r]+=m/g*(_-g)*.7,a[r+2]+=h/g*(_-g)*.7)};a[3*t]=n,a[3*t+1]=r,a[3*t+2]=i,o[3*t]=n,o[3*t+1]=r,o[3*t+2]=i;for(let e=t-1;e>=s;e--)l(e,e+1);for(let e=t+1;e<=c;e++)l(e,e-1)}let le=null,ue=0;function de(e,t,n=.05){let r=null,i=n;for(let n of u)for(let a=0;a<20;a++){if(!O(n,a))continue;let o=Math.hypot(n.x[3*a]-e,n.x[3*a+2]-t)-_(n,a);o<i&&(i=o,r={m:n,k:a})}return r}let fe=(e,t)=>u.some(n=>Math.hypot(n.u-e,n.v-t)<n.r0+.55);function pe(t,n,r,i,a,o,s,l,u){e.sample(t.u,t.v,f);let d=3*t.base,p=t.x,m=(e,t,s)=>{let c=o6(((e-n)*i+(t-r)*a)/o,0,1);return Math.hypot(n+i*c-e,r+a*c-t)<s};if(u>=Math.max(f[1],p[d+1])+.05||!m(f[0],f[2],t.mouth)&&!m(p[d],p[d+2],_(t,t.base)))return!1;let h=o6(Math.max(0,t.out+t.lift)+Math.max(0,f[1]-u)+.25,.5,.6*t.length),g=t.cuts.filter(e=>e.split);if(t.stroke===ue){let e=g.find(e=>e.stroke===ue);return e&&h>e.split.len+.02&&(e.split.len=h,w(t)),!1}let v=Math.min(18,t.base+1),y=_(t,t.base),b=-l,x=s,S=o6((n-p[d])*b+(r-p[d+2])*x,-.45*y,.45*y),C=(n-t.u)*b+(r-t.v)*x,T=g.find(e=>Math.abs(e.split.nx*x-e.split.nz*b)<.3&&Math.abs(C-e.split.line*(e.split.nx*b+e.split.nz*x<0?-1:1))<.2);if(T){let e=Math.min(.6*t.length,Math.max(h,T.split.len+.15));return e<=T.split.len+.02?!1:(T.split.len=e,T.stroke=ue,T.open=1,T.owed+=N(t,T.k,t.total*.008),t.stroke=ue,w(t),!0)}return g.length>=3||!P(t,v,`slit`,.2,.6,b*.5,1,x*.5,{stroke:ue,split:{nx:b,nz:x,off:S,line:C,from:t.arc[t.base],len:h,at:c,phi:null}})?!1:(t.stroke=ue,t.cutAt=t.arc[v],t.hold*=g.length?.9:.75,!0)}function J(e){let t=e.graze;if(!t)return;let r=3*t.k;n.down&&t.stroke===ue&&Math.hypot(n.x-e.x[r],n.z-e.x[r+2])<2*e.R+.4||(e.graze=null,e.stroke!==t.stroke&&(e.stroke=t.stroke,e.cutAt=t.arc,P(e,t.k,`slit`,.55,.6,t.dx,1,t.dz,{arc:t.arc,tilt:t.tilt,half:t.half})))}let me={m:null,k:0,room:0},Y=e=>{for(let t=1;t<Cv.length;t++)if(e<=Cv[t][1]){let[n,r]=Cv[t-1],[i,a]=Cv[t];return n+(i-n)*(e-r)/(a-r||1)}return 0},he=e=>ry.depth*e.r*e.lip;function ge(e,t){let n=Math.max(.02,e.depth-he(e)),r=1,i=0;for(;r>.12;){let a=e.r*Y(r-.5/24),o=Math.PI*a*a*n/24;if(i+o>=t)return{deep:Math.max(.12,r-(t-i)/o/24),full:!1};i+=o,r-=1/24}return{deep:.12,full:!0}}function _e(e,i){let a=e.pool;if(n.type!==`gauze`||!n.down||n.press<.3||!(a.volume>0)||!e.hole||t.solidAt(e.hole[0],e.hole[2])>e.hole[1]+.12)return;let o=a.volume<.012?a.volume:a.volume*Math.min(1,i*1.5),s=o/a.volume;r.deposit(e.hole[0]-n.x,e.hole[2]-n.z,o,a.blood/a.volume,0),n.absorbed+=o,n.absorbedBlood+=o*a.blood/a.volume,a.volume-=o,a.blood*=1-s;for(let e=0;e<6;e++)a.tone[e]*=1-s;Object.assign(a,ge(e,a.volume))}let ve=(e,t)=>u.some(n=>!n.free&&n.well.volume>0&&Math.hypot(n.u-e,n.v-t)<n.r0+.55),ye=!1;for(let e of u)z(e);return{list:u,pieces:[],step:function(t){c+=t;let r=n.down&&!ye;r&&ue++,ye=n.down,function(t){if(n.type!==`fingers`||!n.down){n.pinch=null;return}if(t){let e=de(n.x,n.z,.45);n.pinch=e?{m:e.m,k:e.k,gap:6,y:0}:null}let r=n.pinch;r&&(O(r.m,r.k)?(r.gap=2*(r.m.radius[r.k]*(1-.95*n.force)-.07),r.y=e.height(n.x,n.z)-.35):n.pinch=null)}(r);for(let e of u){e.since+=t;let r=v(e);if(e.wag+=t*(2+4.5*r),e.sway+=t*(1.8+2.4*r),e.writhe+=t*(7+3*r),!e.free&&!n.down&&(e.arousal=Math.max(0,e.arousal-t*.3)),e.body.gone)continue;let i=Math.exp(-t*(e.alive?9:1.2));for(let t=0;t<20;t++)e.press[t]*=i;if(!e.free){ee(e,t);for(let[n,r]of e.runs)r<e.base&&U(e,t,n,r)}else if(!e.fall||!te(e,t)){for(let[n,r]of e.runs)r===i6&&e.alive&&r-n>=3&&e.arc[r]-e.arc[n]>=.25*e.length?H(e,t,n):U(e,t,n,r);for(let t=0;t<20;t++){let n=3*t,r=e.x[n+1];!e.off[t]&&V(e.x,n,.8*_(e,t))&&(e.body.prev[n+1]+=e.x[n+1]-r)}}W(e)}(function(){if(n.type!==`needle`||!n.down){le=null;return}if(!le){let t=de(n.x,n.z);if(t){if(n.y>t.m.x[3*t.k+1]+.4*_(t.m,t.k))return;P(t.m,t.k,`hole`,.2,.6,.4*(s()-.5),1,.4*(s()-.5)),le=t;return}for(let t of u){if(t.free||(e.sample(t.u,t.v,f),Math.hypot(n.x-f[0],n.z-f[2])>t.mouth+.04||n.y>f[1]+.03))continue;let r=Math.min(18,t.base+1);P(t,r,`hole`,.2,.6,.2*(s()-.5),1,.2*(s()-.5)),le={m:t,k:r}}return}let{m:t,k:r}=le;O(t,r)&&(t.alive&&(t.arousal=1),ce(t,r,n.x,Math.max(e.height(n.x,n.z)+.5*_(t,r),n.y),n.z))})(),function(t){let r=n.pinch;if(!r||n.gap>r.gap+.5)return;let{m:i,k:a}=r;i.alive&&(i.arousal=1),ce(i,a,n.x,e.height(n.x,n.z)+.85*_(i,a),n.z);for(let e=Math.max(0,a-1);e<=Math.min(i6,a+1);e++)O(i,e)&&(i.press[e]=Math.max(i.press[e],(e===a?.9:.5)*s6(.1,.8,n.force)));n.force>.57&&L(i,t*(n.force-.57)*12,a)}(t);for(let e of u)e.body.gone||se(e);for(let e=0;e<u.length;e++){let t=u[e];for(let n=e+1;n<u.length;n++){let e=u[n];if(Math.hypot(t.x[30]-e.x[30],t.x[32]-e.x[32])>t.length+e.length+.7)continue;let r=t.x,i=e.x;for(let n=0;n<20;n++)if(O(t,n))for(let a=0;a<20;a++){let o=3*n,s=3*a,c=i[s]-r[o],l=i[s+2]-r[o+2],u=.85*(t.radius[n]+e.radius[a]),d=Math.hypot(c,l);if(d>=u||d<1e-5||!O(e,a))continue;let f=(u-d)/d*.2;r[o]-=c*f,r[o+2]-=l*f,i[s]+=c*f,i[s+2]+=l*f}}}for(let e of u)e.body.gone||(J(e),re(e,t),G(e,t),K(e,t),ae(e,t),oe(e,t),q(e),e.alive||(e.arousal=Math.max(0,e.arousal-t*.7)));for(let n of u){if(!n.free)continue;e.sample(n.u,n.v,n.hole??=[0,0,0]),_e(n,t);let r=.7*n.r0;if(Math.abs(n.r-r)<.002)continue;let i=Math.min(1,t*.9);n.r+=(r-n.r)*i,n.lip+=(.55-n.lip)*i,n.stamp++,Math.abs(n.r-(n.stirred??n.r0))>.02&&(n.stirred=n.r,a.stir?.())}},slice:function(e,t,n,r,i){let a=n-e,o=r-t,s=a*a+o*o;if(s<1e-8)return 0;let c=0,l=Math.sqrt(s),d=a/l,f=o/l;for(let l of u){let u=l.x,p=e=>!l.off[e]&&(l.free||e<l.base||E(l,e)),m=e=>!l.free&&e>=l.base&&Math.abs(u[3*e+4]-u[3*e+1])>.45*(l.arc[e+1]-l.arc[e]),h=!1,g=null;for(let e=0;e<r6;e++){if(!l.links[e]||!p(e)||!p(e+1)||m(e)||l.arc[e+1]-l.arc[e]<1e-6)continue;let t=3*e,a=t+3,o=u[a]-u[t],s=u[a+2]-u[t+2],c=o*o+s*s||1e-9,h=o6(((n-u[t])*o+(r-u[t+2])*s)/c,0,1),v=Math.hypot(u[t]+o*h-n,u[t+2]+s*h-r),y=_(l,e);v>.8*y||i>u[t+1]+.5*y||g&&v>=g.off||(g={i:e,off:v,r:y,arc:l.arc[e]+(l.arc[e+1]-l.arc[e])*h,along:(d*o+f*s)/Math.sqrt(c),tx:o/Math.sqrt(c),tz:s/Math.sqrt(c)})}if(g&&Math.abs(g.along)>.87){let e=l.slit;if(e?.stroke===ue){e.from=Math.min(e.from,g.arc),e.to=Math.max(e.to,g.arc);let t=e.cut,n=(e.to-e.from)/2+.05;Math.abs(n-t.half)>.02&&(t.half=n,t.arc=(e.from+e.to)/2,t.k=Math.round(D(l,t.arc)),t.open=1,M(l,t.k,N(l,t.k,l.total*.012),.6,t.dx,t.dy,t.dz),w(l))}else l.stroke!==ue&&P(l,Math.round(D(l,g.arc)),`slit`,1,.6,-g.tz*.4,1,g.tx*.4,{arc:g.arc,tilt:Math.PI/2,half:.08})&&(l.stroke=ue,l.cutAt=g.arc,c++,l.slit={stroke:ue,from:g.arc,to:g.arc,cut:l.cuts.find(e=>e.arc===g.arc)});continue}let v=-1,y=1/0;for(let s=0;s<r6;s++){if(!l.links[s]||!p(s)||!p(s+1)||m(s))continue;let c=3*s,d=c+3;if(i>Math.max(u[c+1],u[d+1])+.3*_(l,s)||!d6(e,t,n,r,u[c],u[c+2],u[d],u[d+2]))continue;let f=Math.hypot((u[c]+u[d]-e-n)/2,(u[c+2]+u[d+2]-t-r)/2),h=u[d]-u[c],g=u[d+2]-u[c+2],b=h*o-g*a,x=Math.abs(b)>1e-9?o6(((e-u[c])*o-(t-u[c+2])*a)/b,.001,.999):.5;f<y&&(y=f,v=s+x)}if(v>=0){let e=v|0,t=l.arc[e]+(l.arc[e+1]-l.arc[e])*(v-e);!(l.stroke===ue&&Math.abs(t-l.cutAt)<4*l.step)&&R(l,v,d,f)&&(l.stroke=ue,l.cutAt=t,c++),h=!0}if(!h){if(g&&l.stroke!==ue){let e=o6(1-g.off/(.8*g.r),.2,1),t=-f*g.tx+d*g.tz;l.graze={k:Math.round(D(l,g.arc)),arc:g.arc,stroke:ue,dx:-f*.5,dz:d*.5,tilt:Math.atan2(g.along*Math.sign(t||1),Math.abs(t)),half:l.R*(.35+.8*e)}}!l.free&&pe(l,e,t,a,o,s,d,f,i)&&c++}}return c},surface:g,collide:function(e,t,n,r){for(let n of u){let i=n.hole;if(!i)continue;let a=e[t]-i[0],o=e[t+2]-i[2],s=Math.hypot(a,o);if(s>n.r*ry.reach+.2||s<.3*n.r||e[t+1]>i[1]+.3||e[t+1]<i[1]-.25)continue;let c=Math.min(.004,s-.3*n.r)/s;return e[t]-=a*c,e[t+2]-=o*c,r&&(r[t]-=a*c,r[t+2]-=o*c),!0}for(let i of u){let a=i.x;for(let[o,s]of i.runs){let c=3*(o+s>>1),l=(i.arc[s]-i.arc[o])*.75+i.R+.2;if(!(Math.abs(e[t]-a[c])>l||Math.abs(e[t+2]-a[c+2])>l))for(let c=o;c<=s;c++){if(!i.free&&c>=i.base&&!E(i,c))continue;let l=3*c,u=e[t]-a[l],d=e[t+1]-a[l+1],f=e[t+2]-a[l+2],p=_(i,c)*(.6+.4*o6(i.fill[c],0,1))+.04,m=Math.hypot(u,d,f),h,g;if(!(m>=p+.18||m<1e-5)){if(m<p){let e=u,t=f,r=Math.hypot(e,t);if(r<.04){let i=3*Math.max(o,c-1),l=3*Math.min(s,c+1),u=a[l]-a[i],d=a[l+2]-a[i+2],f=n&1?1:-1;e=-d*f,t=u*f,r=Math.hypot(e,t)||1}let i=Math.min(.06,(p-m)*.7)/r;h=e*i,g=t*i}else{let e=Math.hypot(u,f);if(m-p<.02||e<1e-4)continue;let t=Math.min(.0022,(m-p)*.09)/e;h=-u*t,g=-f*t}return e[t]+=h,e[t+1]+=0,e[t+2]+=g,r&&(r[t]+=h,r[t+1]+=0,r[t+2]+=g),!0}}}}return!1},swell:function(e,t){let n=2*$/(t-1),r=(r,i,a,o)=>{let s=2.2*o,c=Math.max(1,Math.ceil((r-s+$)/n)),l=Math.min(t-2,Math.floor((r+s+$)/n)),u=Math.max(1,Math.ceil((i-s+$)/n)),d=Math.min(t-2,Math.floor((i+s+$)/n));for(let s=u;s<=d;s++){let u=s*n-$-i;for(let i=c;i<=l;i++){let c=i*n-$-r,l=a*Math.exp(-(c*c+u*u)/(o*o)),d=s*t+i;l>e[d]&&(e[d]=l)}}};for(let e of u){let t=e.free?.3+.7*Math.exp(-e.since/5):1-.4*e.out/e.length;r(e.u,e.v,(.09+.1*e.size)*t,.38+.34*e.size);let n=e.free?0:v(e);if(n>.05){let i=.2+.2*e.size,a=i*Math.sin(e.sway+e.seed);r(e.u+Math.cos(e.lean+1.8)*a+.8*i*Math.cos(e.lean+3.1),e.v+Math.sin(e.lean+1.8)*a+.8*i*Math.sin(e.lean+3.1),(.055+.06*e.size)*n*t,.26+.22*e.size)}}},under:function(t,n,r=.12,i=!1){let a=null;for(let o of u){for(let e=0;e<20;e++){if(o.off[e]||!o.free&&e>=o.base&&(i||!E(o,e)))continue;let s=3*e,c=_(o,e);Math.hypot(o.x[s]-t,o.x[s+2]-n)>c+r||(a===null||o.x[s+1]+c>a)&&(a=o.x[s+1]+c)}o.free||i||(e.sample(o.u,o.v,f),Math.hypot(f[0]-t,f[2]-n)<o.mouth&&(a===null||f[1]>a)&&(a=f[1]))}return a},touched:function(e,t,n){for(let r of u){let i=r.x;if(!(r.body.gone||Math.abs(e-i[30])>r.length+.4||Math.abs(n-i[32])>r.length+.4))for(let a=0;a<20;a++){if(r.off[a]||!r.free&&a>=r.base&&!E(r,a))continue;let o=3*a;if(!(Math.hypot(e-i[o],t-i[o+1],n-i[o+2])>_(r,a)+.11)&&(me.m=r,me.k=a,me.room=.02*r.radius[a]*r.step/.03-r.coat[a],me.room>1e-6))return me}}return null},hollow:function(e,t){let n=0;for(let r of u){if(!r.free)continue;let i=Math.hypot(e-r.u,t-r.v)/r.r;if(i>=ry.reach)continue;let a=-iy(i)*r.r*r.lip;i<1&&!r.pool.full&&(a-=(r.depth-he(r))*Math.min(1,9*(1-i))),n=Math.min(n,a)}return n},capture:function(e){let t=u.filter(e=>e.hole&&!e.pool.full);if(!t.length)return;let n=(e,n,r)=>{for(let i of t){let[t,a,o]=i.hole;if(Math.abs(e-t)>1.15*i.r||Math.abs(r-o)>1.15*i.r)continue;let s=Math.hypot(e-t,r-o);if(s<1.15*i.r&&n<a-.1||s<.55*i.r&&n<a+.1)return i}return null},r=!1;for(let t=0;t<e.count&&!r;t++)r=!e.held[t]&&!e.attached[t]&&!!n(e.x[3*t],e.x[3*t+1],e.x[3*t+2]);if(r){e.remove((t,r,i,a)=>{if(e.held[a]||e.attached[a])return!1;let o=n(t,r,i);if(!o)return!1;let s=o.pool,c=e.volume[a],l=e.pigment[a]>.5?3:0;s.volume+=c,l&&(s.blood+=c);for(let t=0;t<3;t++)s.tone[l+t]+=e.col[3*a+t]*c;return!0});for(let e of t)Object.assign(e.pool,ge(e,e.pool.volume))}},walled:fe,dimple:function(e,t){let n=0;for(let r of u){if(r.free)continue;let i=Math.hypot(e-r.u,t-r.v)/r.mouth;i<ry.reach&&(n=Math.min(n,-iy(i)*r.mouth*r.lip))}return n},bodies:function(){let e=[];for(let t of u){if(t.body.gone||t.fall)continue;let n=t.x;for(let[r,i]of t.runs)for(let a=r;a<i;a++){if(!t.free&&a>=t.base&&!(E(t,a)&&E(t,a+1)))continue;let r=3*a;e.push([n[r],n[r+1],n[r+2],n[r+3],n[r+4],n[r+5],(_(t,a)+_(t,a+1))/2])}}return e},juicy:ve,get welled(){return u.reduce((e,t)=>e+t.well.volume+t.well.over,0)},get pooled(){return u.reduce((e,t)=>e+t.pool.volume,0)},get coatVolume(){let e=0;for(let t of u)for(let n=0;n<20;n++)e+=t.coat[n];return e},reveal(){},prick(){},nicked(){},pressed(){return!1},covers(e,t){return!!(le||((e,t)=>u.find(n=>!n.free&&Math.hypot(n.u-e,n.v-t)<n.mouth+.06))(e,t)||de(n.x,n.z))},get skewered(){return!!le&&!le.m.free},get extracted(){return u.filter(e=>e.free).length},get popped(){return l},get dead(){return u.filter(e=>!e.alive).length},get guts(){let e=0,t=0;for(let n of u)e+=x(n),t+=n.total;return{left:e,total:t}},get time(){return c},spasm:v,thick:_,sever:R}}var m6=.007,h6=.035,g6=.2,_6=.0025,v6=320,y6=(e,t,n)=>Math.max(t,Math.min(n,e));function b6(e,t){let n=1,r=0,i=0;for(let a=0;a<e.n;a++){let o=3*Math.max(0,a-1),s=3*Math.min(e.n-1,a+1),c=e.x[s]-e.x[o],l=e.x[s+1]-e.x[o+1],u=e.x[s+2]-e.x[o+2],d=Math.hypot(c,l,u);d<1e-5&&(c=0,l=-1,u=0,d=1),c/=d,l/=d,u/=d;let f=n*c+r*l+i*u,p=n-c*f,m=r-l*f,h=i-u*f,g=Math.hypot(p,m,h);g<.001&&(p=-c*u,m=-l*u,h=1-u*u,g=Math.hypot(p,m,h)||1),n=p/g,r=m/g,i=h/g;let _=9*a;t[_]=c,t[_+1]=l,t[_+2]=u,t[_+3]=n,t[_+4]=r,t[_+5]=i,t[_+6]=r*u-i*l,t[_+7]=i*c-n*u,t[_+8]=n*l-r*c}return t}var x6=4/48,S6=x6*x6*.22,C6=2,w6=12e5,T6=(e,t,n)=>Math.max(t,Math.min(n,e));function E6(e,t,n,r){let i=Math.atan2(n,t),a=e.sac.rx*(.82+.3*bv(Math.cos(i)*2.3+7,Math.sin(i)*2.3+2)),o=Math.hypot(t,n)/a,s=e.sac.y+e.sac.ry,c=1+.45*(bv(t*3.4+1,n*3.4+5)-.5)+.2*(bv(t*9,n*9)-.5);return{rim:a,q:o,ceil:s,floor:s-(o<1?2*e.sac.ry*r*Math.sqrt(1-o*o)*c:0)}}function eb(e){let t=T6((1-e.q)/.35,0,1);return e.ceil-.45*(1-t*t*(3-2*t))}var tb=30,nb=(e,t,n)=>Math.max(t,Math.min(n,e)),rb=(e,t,n)=>{let r=nb((n-e)/(t-e),0,1);return r*r*(3-2*r)},ib=1,ab=48,ob=2*$/47,sb=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function cb(){let e=new Float32Array(2304),t=new Float32Array(2304),n=new Uint8Array(2304),r=!1,i=0;function a(){for(let e=0;e<2304;e++)n[e]=Math.min(255,Math.round(255*t[e]/ib));i++}return a(),{map:n,get revision(){return i},raise(t,n){n>e[t]&&(e[t]=n,r=!0)},pour(n){if(!r)return!1;let i=1-Math.exp(-n/2.5);r=!1;for(let n=0;n<2304;n++){let a=e[n]-t[n];a>.002?(t[n]+=a*i,r=!0):t[n]=e[n]}return a(),!0},at(e,n){let r=Math.max(0,Math.min(46.999,(e+$)/ob)),i=Math.max(0,Math.min(46.999,(n+$)/ob)),a=r|0,o=i|0,s=r-a,c=i-o,l=o*ab+a;return(t[l]*(1-s)+t[l+1]*s)*(1-c)+(t[l+ab]*(1-s)+t[l+ab+1]*s)*c}}}var lb=.65,ub=1.8,db=3,fb=4,pb=1.8,mb=.3,hb=2.8,gb=.24,_b=e=>Math.max(gb,e*ev.max),vb=.18,yb={loop:`Unna loop`,fingers:`Fingers`,needle:`Needle`,scalpel:`Scalpel`,gauze:`Gauze`},bb=(e,t)=>Math.max(-t,Math.min(t,e));function xb(e=`pustule`,t={}){let n=function(e,t){let n=S0[e];if(!n)throw RangeError(`Unknown specimen `+e);let r=t.seed??0,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,a=Math.max(.8,Math.min(1.14,t.scale??(r?.82+.32*i():1))),o=w2(t.maturity??(r?.16+.84*i():n.maturity)),s=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t*a])),c=n.paste?[{...n.paste,clear:.2},u0.yellow]:f0(t.seed??0,t.pus);return{...n,name:e,scale:a,maturity:o,pus:c,sac:s(n.sac),dome:s(n.dome),channel:n.channel*a,orifice:n.orifice*a,volume:n.volume*a**3}}(e,t),r=function(e){let t=e.layers,n=t.length,r=b0*n*b0,i=new Float64Array(b0);for(let e=0;e<b0;e++)i[e]=T0(e);let a=(e,t,r)=>(r*n+t)*b0+e,o=new Float64Array(r*3),s=new Float64Array(r*3),c=new Float64Array(r*3),l=new Float32Array(r),u=new Float32Array(r),d=new Float32Array(r),f=new Float32Array(r),p=new Float32Array(r),m=new Float32Array(r),h=new Float32Array(r),g=new Float32Array(r),_=new Float32Array(b0*b0),v=new Float64Array(b0*b0),y=t.map((e,n)=>n?(e-t[n-1])*.24:0),b=t.map(e=>t[0]+.24*(e-t[0])),{sac:x}=e,S=1,C=(e,t,n,r=1)=>(e*e+n*n)/(x.rx*x.rx)+(t-x.y)**2/(x.ry*x.ry)<r*r;for(let r=0;r<b0;r++)for(let o=0;o<b0;o++){let s=i[o]*i[o]+i[r]*i[r],p=s/e.dome.r**2;for(let m=0;m<n;m++){let n=a(o,m,r),g=n*3,_=Math.max(0,1+t[m]/Math.max(1.6,-x.y));u[n]=e.dome.h*Math.exp(-p*p)*_,f[n]=.28*Math.exp(-2.2*p)*_**2,d[n]=.42*Math.exp(-.5*p)*Math.max(0,1+t[m]/3),h[n]=.62*Math.exp(-((s/5.3)**1.6))*Math.max(0,1+t[m]/3),c[g]=i[o],c[g+1]=t[m]+u[n]+C0(i[o],i[r])*(1-t[m]/t[0]),c[g+2]=i[r],l[n]=m===0||o===0||o===b0-1||r===0||r===b0-1?0:1}}o.set(c),s.set(c);let w=[],T=[],E=[],D=[],O=(e,t,n)=>{(l[e]||l[t])&&(w.push(e*3),T.push(t*3),D.push(n),E.push(Math.hypot(c[e*3]-c[t*3],c[e*3+1]-c[t*3+1],c[e*3+2]-c[t*3+2])))},k=[],A=[],j=[],M=[],N=[],P=0;for(let r=0;r<b0;r++)for(let o=0;o<n;o++)for(let s=0;s<b0;s++){let l=t[o]>-e.epi-.01,u=t[o]>-e.dermis,d=l?.55:u?.36:.13,f=l?.3:u?.2:.07,p=C(i[s],t[o],i[r])?.35:1,m=a(s,o,r);s<b0-1&&O(m,m+1,d*p),o<n-1&&O(m,m+b0,d*p),r<b0-1&&O(m,m+b0*n,d*p);let h=Math.hypot(i[s],i[r]);if(o<n-1&&o>0&&s>0&&r>0&&s<b0-1&&r<b0-1){let e=(t[o]+t[o+1])/2,n=(h-x.rx)/(.52+.4*x.ry),a=(e-x.y*.55)/(.47+x.ry),d=Math.exp(-n*n-a*a);if(d>.08){let e=d*(i[s+1]-i[s-1])*(i[r+1]-i[r-1])*(t[o+1]-t[o]),n=c[(m+b0)*3+1]-c[m*3+1];M.push({n:m,weight:e,inv:1/n,modulus:l?220:u?155:35}),P+=e}}if(o===n-1&&h<e.dome.r*.85)for(let e of[1,b0*n]){let t=m*3,n=(m+e)*3;N.push({a:t,b:n,inv:1/Math.hypot(c[n]-c[t],c[n+1]-c[t+1],c[n+2]-c[t+2])})}if(s<b0-1&&o<n-1&&r<b0-1){let n=[];for(let e=0;e<8;e++)n.push(a(s+(e&1),o+(e>>1&1),r+(e>>2))*3);for(let e=0;e<4;e++)O(n[e]/3,n[7-e]/3,f*p);let c=(i[s]+i[s+1])/2,l=(t[o]+t[o+1])/2;C(c,l,(i[r]+i[r+1])/2,1.12)&&A.push(j.length),k.push(...n),j.push(l>-e.dermis?.55:.3)}}let F=Int32Array.from(w),I=Int32Array.from(T),L=Float32Array.from(E),R=Float32Array.from(D),z=Int32Array.from(k),B=Int32Array.from(A),ee=Float32Array.from(j),V=Float64Array.from(F,e=>l[e/3]),te=Float64Array.from(I,e=>l[e/3]),H=V.map((e,t)=>1/(e+te[t])),ne=Float64Array.from(L,e=>1/e),U=ee.length,W=new Float32Array(U),re=new Float32Array(U),G=new Float64Array(12);function K(e,t){let n=e*8,r=z[n],i=z[n+1],a=z[n+2],s=z[n+3],c=z[n+4],u=z[n+5],d=z[n+6],f=z[n+7],p=o[f]-o[r],m=o[d]-o[i],h=o[u]-o[a],g=o[c]-o[s],_=o[f+1]-o[r+1],v=o[d+1]-o[i+1],y=o[u+1]-o[a+1],b=o[c+1]-o[s+1],x=o[f+2]-o[r+2],S=o[d+2]-o[i+2],C=o[u+2]-o[a+2],w=o[c+2]-o[s+2],T=(p-m+h-g)*.25,E=(_-v+y-b)*.25,D=(x-S+C-w)*.25,O=(p+m-h-g)*.25,k=(_+v-y-b)*.25,A=(x+S-C-w)*.25,j=(p+m+h+g)*.25,M=(_+v+y+b)*.25,N=(x+S+C+w)*.25,P=k*N-A*M,F=A*j-O*N,I=O*M-k*j,L=T*P+E*F+D*I;if(!t||Math.abs(L-re[e])<2e-4*W[e])return L;let R=M*D-N*E,B=N*T-j*D,V=j*E-M*T,te=E*A-D*k,H=D*O-T*A,ne=T*k-E*O,U=0;for(let e=0;e<4;e++){let t=z[n+e],r=z[n+7-e],i=e&1?-1:1,a=e&2?-1:1,o=i*P+a*R+te,s=i*F+a*B+H,c=i*I+a*V+ne;G[e*3]=o,G[e*3+1]=s,G[e*3+2]=c,U+=(l[t/3]+l[r/3])*(o*o+s*s+c*c)}if(U<1e-9)return L;let K=4*ee[e]*(L-re[e])/U;for(let e=0;e<4;e++){let t=z[n+e],r=z[n+7-e],i=K*l[t/3],a=K*l[r/3],s=G[e*3],c=G[e*3+1],u=G[e*3+2];o[t]+=i*s,o[t+1]+=i*c,o[t+2]+=i*u,o[r]-=a*s,o[r+1]-=a*c,o[r+2]-=a*u}return L}for(let e=0;e<U;e++)re[e]=W[e]=K(e,!1);let ie=0;for(let e of B)ie+=W[e],ee[e]=.12;function q(e,t){let n=c[t]-c[e],r=c[t+2]-c[e+2],i=o[t]-o[e]-n,a=o[t+2]-o[e+2]-r,s=i*i+a*a,u=(n*n+r*r)*.14;if(s<=u)return;let d=l[e/3],f=l[t/3],p=(1-Math.sqrt(u/s))/(d+f);o[e]+=i*p*d,o[e+2]+=a*p*d,o[t]-=i*p*f,o[t+2]-=a*p*f}let ae=[];for(let e=0;e<b0;e++)for(let t=0;t<b0;t++){if(t>0&&t<b0-1&&e>0&&e<b0-1)continue;let r=Math.max(1,Math.min(b0-2,t)),i=Math.max(1,Math.min(b0-2,e));for(let o=1;o<n;o++)ae.push(a(t,o,e)*3+1,a(r,o,i)*3+1)}function oe(e){for(let t=0;t<ae.length;t+=2){let n=ae[t],r=ae[t+1];o[n]=s[n]=c[n]+e*(o[r]-c[r])}}let se={spec:e,N:b0,NY:n,X:i,Y:t,pos:o,rest:c,w:l,id:a,count:r,marks:_,strain:0,volumeRatio:1,stress:0,stretch:0,edema:0,inflation:0,inflammation:0,swelling:0,slack:0,setFill(e){S=.08+.92*e},step(e,t,i=1/180){let x=.3+.7*e,C=1-Math.exp(-i/1.7),w=Math.exp(-i*36),T=26*i;oe(0);for(let e=0,t=0;t<r;t++,e+=3){if(!l[t])continue;let n=u[t]*(S-1)+se.edema*d[t]+se.inflation*f[t]+se.swelling*h[t]*(1-.72*se.slack)+g[t];p[t]+=C*((o[e+1]-c[e+1]-n)*.35-p[t]);let r=m[t]=n+p[t];for(let t=0;t<3;t++){let n=Math.max(-T,Math.min(T,(o[e+t]-s[e+t])*w));s[e+t]=o[e+t],o[e+t]+=n+(c[e+t]-o[e+t])*.012}o[e+1]-=r*.988}for(let e=0,t=F.length;e<t;e++){let t=F[e],n=I[e],r=o[n]-o[t],i=o[n+1]-o[t+1],a=o[n+2]-o[t+2],s=Math.sqrt(r*r+i*i+a*a)||1e-6,c=s-L[e],l=c*ne[e],u=R[e]*(1+4*l*l);u>.92&&(u=.92);let d=u*c*H[e]/s,f=d*V[e],p=d*te[e];o[t]+=r*f,o[t+1]+=i*f,o[t+2]+=a*f,o[n]-=r*p,o[n+1]-=i*p,o[n+2]-=a*p}for(let e=0;e<r;e++)o[e*3+1]+=m[e];for(let e of B)re[e]=W[e]*x;for(let e=0;e<U;e++)K(e,!0);for(let e=1;e<b0-1;e++)for(let t=1;t<b0-1;t++){let r=a(t,n-1,e)*3;q(r,r+3),q(r,r+3*b0*n),t===1&&q(r,r-3),e===1&&q(r,r-3*b0*n),v[e*b0+t]=o[r+1]}for(let e=b0-2;e>0;e--)for(let t=b0-2;t>0;t--){let r=a(t,n-1,e)*3;q(r,r-3),q(r,r-3*b0*n)}t&&t(o,l);let E=Math.exp(-i/22),D=0;for(let e=1;e<b0-1;e++)for(let t=1;t<b0-1;t++){let r=e*b0+t,s=a(t,n-1,e),c=Math.max(0,v[r]-o[s*3+1]);for(let e=n-1,t=s*3+1;e>1;e--,t-=3*b0){let n=o[t]-y[e];o[t-3*b0]=Math.max(b[e-1],Math.min(n,o[t-3*b0]))}let l=Math.min(1,c*18);_[r]=Math.min(1,_[r]*E+i*l*.72),D+=l*d[s]}se.edema+=i*(Math.min(1,D/7)*.085+se.inflammation*.55)*(1-se.edema),se.edema*=Math.exp(-i/17),function(e){let t=0,n=0,r=0;for(let e of B)t+=K(e,!1);for(let e=0;e<M.length;e++){let{n:t,weight:r,inv:i,modulus:a}=M[e],s=o[(t+b0)*3+1]-o[t*3+1]-(m[t+b0]-m[t]),c=Math.min(.85,Math.max(0,1-s*i));n+=r*a*c*(1+4*c*c)}for(let e=0;e<N.length;e++){let{a:t,b:n,inv:i}=N[e],a=o[n]-o[t],s=o[n+1]-o[t+1],c=o[n+2]-o[t+2],l=Math.max(0,Math.sqrt(a*a+s*s+c*c)*i-1);r+=l*l}se.volumeRatio=t/ie,se.strain=e-se.volumeRatio,se.stress=n/P,se.stretch=Math.sqrt(r/N.length)}(x),oe(.72)},swellBy(e){for(let r=0;r<b0;r++)for(let o=0;o<b0;o++){let s=e(i[o],i[r]);for(let e=0;e<n;e++)g[a(o,e,r)]=s*Math.max(0,1+t[e]/3)}},weights(e,n,r){let o=(e,t)=>{let n=0;for(;n<e.length-2&&t>e[n+1];)n++;return[n,Math.min(1,Math.max(0,(t-e[n])/(e[n+1]-e[n])))]},[s,c]=o(i,e),[l,u]=o(t,n),[d,f]=o(i,r),p=[],m=[];for(let e=0;e<8;e++)p.push(a(s+(e&1),l+(e>>1&1),d+(e>>2))*3),m.push((e&1?c:1-c)*(e&2?u:1-u)*(e&4?f:1-f));return{n:p,f:m}},map(e,r,s,c){let l=0,u=0,d=0;for(;l<b0-2&&e>i[l+1];)l++;for(;u<n-2&&r>t[u+1];)u++;for(;d<b0-2&&s>i[d+1];)d++;let f=Math.min(1,Math.max(0,(e-i[l])/(i[l+1]-i[l]))),p=Math.min(1,Math.max(0,(r-t[u])/(t[u+1]-t[u]))),m=Math.min(1,Math.max(0,(s-i[d])/(i[d+1]-i[d]))),h=a(l,u,d)*3,g=h+b0*3,_=h+b0*n*3,v=g+b0*n*3;for(let e=0;e<3;e++){let t=(o[h+e]*(1-f)+o[h+e+3]*f)*(1-p)+(o[g+e]*(1-f)+o[g+e+3]*f)*p,n=(o[_+e]*(1-f)+o[_+e+3]*f)*(1-p)+(o[v+e]*(1-f)+o[v+e+3]*f)*p;c[e]=t*(1-m)+n*m}return c},insideSac:C};return se}(n),i=E0(r),a=C2(n.maggots?f0(0,[`yellow`,`yellow`]):n.pus);r.step(1,null),i.update();let o={open:n.open,orifice:n.open?n.orifice:0,torn:!1,internal:!1,spread:0,stretch:0,damage:0,pain:0,edema:0,leaked:0,left:n.volume,P:0,emitted:0,debt:0,plugged:!!n.comedo,bed:0,tb:null,bleed:0,blood:0,bloodDebt:0,cavity:1,trauma:0,lanced:!1},s={type:`loop`,x:2.5,z:0,force:.55,down:!1,y:2,gap:6,press:0,reaction:0,load:0,cover:0,absorbed:0,absorbedBlood:0,pinch:null},c={angle:0,cut:null,speed:0},l=function(e,t,n){let{N:r,NY:i,X:a,id:o,rest:s,spec:c}=e,l=a.map((e,t)=>t&&t<r-1?(a[t+1]-a[t-1])*.5:0),u=n,d=u.gap,f=u.x,p=u.z;function m(e,t){let n=e-u.x,r=t-u.z;if(u.type===`loop`){if(Math.abs(r)>sy.R+2||n>sy.R+2||n<-6.5)return 1/0;let e=Math.sqrt(n*n+r*r)-sy.R,t=Math.abs(e),i=e>0?my:fy,a=e>0?hy:py,o=t<i*a?u.y-Math.sqrt(dy*dy-t*t):u.y-a+i*(t-i*a);if(n>=-sy.R||Math.abs(r)>1.6)return o;let s=Math.min(1,(-n-sy.R)/(3.2-sy.R)),c=Math.max(0,(-n-3.2)/2.8),l=Ty((-n-2.9)/.6,0,1),d=.9*s+1.9*c,f=dy+(.36-dy)*l+.25*c,p=Math.abs(r-.2*c),m=f*.74,h=p<m?-Math.sqrt(f*f-p*p):(p-m)*1.1-f*.673;return Math.min(o,u.y+d+h*(1.13+.09*l))}if(u.type===`fingers`){let[e,t]=ly(u.yaw||0,n,r),i=wy(Math.abs(e)-(u.gap/2+cy*.8))+wy(t*.8);return i<gy*gy?u.y+cy-Math.sqrt(cy*cy-i):i<16?u.y+cy-_y+vy*(Math.sqrt(i)-gy):1/0}if(u.type!==`gauze`)return 1/0;let i=Sy(n,r);return i<3?u.y+Cy(i):1/0}let h=u.x,g=u.y,_=u.z,v=u.gap,y=u.type;function b(e,t,n,r,i,a,o){let s=e[t]-n,c=e[t+2]-i,l=e[t+1]-r;if(u.type===`loop`){let n=sy.r+.09;if(Math.abs(l)>n)return!1;let i=Math.sqrt(s*s+c*c)||1e-6,a=i-sy.R,u=Math.sqrt(a*a+l*l);if(u>=n)return!1;let d=n/(u||1e-6)-1,f=e[t+1]+(u<1e-6?n:l*d)<o,p=Math.max(e[t+1],o)-r;if(f&&Math.abs(p)<n){let o=(a<0?-1:1)*Math.sqrt(n*n-p*p)-a;e[t]+=s/i*o,e[t+2]+=c/i*o,e[t+1]=r+p}else u<1e-6?e[t+1]+=n:(e[t]+=s/i*a*d,e[t+2]+=c/i*a*d,e[t+1]+=l*d);return!0}let d=u.yaw||0,[f,p]=ly(d,s,c),m=f-(Math.sign(f)||1)*(a*.5+cy*.8),h=l-cy,g=Math.sqrt(m*m+h*h+wy(p*.8));if(g>=1.79)return!1;let _=1.79/(g||1e-6)-1,[v,y]=uy(d,m*_,p*_);return e[t]+=v,e[t+1]=Math.max(e[t+1]+h*_,Math.min(e[t+1],o)),e[t+2]+=y,!0}function x(e,t,n){if(u.type!==`loop`&&u.type!==`fingers`)return!1;let r=u.type===`fingers`,i=u.x-h,a=u.y-g,o=u.z-_,s=r?u.gap-v:0,c=Math.abs(i)+Math.abs(a)+Math.abs(o)+Math.abs(s)*.5,l=r?.6:.18;if(c<=l||c>6||y!==u.type||!u.down&&u.press<.3)return b(e,t,u.x,u.y,u.z,u.gap,n);let d=(r?6.5:sy.R+.4)+c;if(Math.abs(e[t]-u.x)>d||Math.abs(e[t+2]-u.z)>d)return!1;let f=!1,p=e[t],m=e[t+2];for(let r=1,u=Math.ceil(c/l);r<=u;r++){let c=r/u;b(e,t,h+i*c,g+a*c,_+o*c,v+s*c,n)&&(f=!0)}let x=f?Math.hypot(e[t]-p,e[t+2]-m):0;return x>.45&&(e[t]=p+(e[t]-p)*.45/x,e[t+2]=m+(e[t+2]-m)*.45/x),f}return{move:function(e,t){let n=u.type===`loop`,r=u.type===`fingers`;if(r&&u.pinch&&u.down){u.load=0,u.y=Ey(u.y,u.pinch.y,6,e),u.gap=Ey(u.gap,u.pinch.gap,14,e);return}let i=n?1.1:r?5.4:1.4;if(u.load=u.down?i*u.force*u.press:0,u.down){let t=n?3.8:5,a=(u.load-u.reaction)/i,o=u.reaction<1e-5?-t:Ty(-a*15,-t,t),s=n?sy.R:r?u.gap/2+1:1.5,l=Ty(($-Math.max(Math.abs(u.x),Math.abs(u.z))-.5*s)/2,0,1),d=Math.min(1.6,-c.layers[0]*.39)*(.28+.72*l);u.y=Math.max(C0(u.x,u.z)-d+(n?sy.r:0),u.y+e*o)}else u.y=Ey(u.y,t?5.7:1.65,8,e);if(r){let t=Math.max(0,(u.load-.35*u.reaction)/i);u.grip=u.down?Math.min(1,(u.grip??0)+(u.reaction>.05?e/3.5:0)):0;let n=3.6-2.7*t,r=Math.max(Math.min(n,1.95),n-1.8*u.force*u.grip);u.gap=Ey(u.gap,u.down?r:6,u.down?3.8:12,e)}},ceiling:m,solidAt:function(e,t){let n=e-u.x,r=t-u.z;if(u.type===`loop`){let e=Math.abs(Math.sqrt(n*n+r*r)-sy.R);return e<dy?u.y-Math.sqrt(dy*dy-e*e):1/0}if(u.type===`fingers`){let[e,t]=ly(u.yaw||0,n,r),i=wy(Math.abs(e)-(u.gap/2+cy*.8))+wy(t*.8);return i<gy*gy?u.y+cy-Math.sqrt(cy*cy-i):1/0}return u.type===`gauze`&&Sy(n,r)<by*.5?u.y:1/0},project:function(e){let t=Ty((u.gap-d)*.5,-.05,.05),n=Ty(u.x-f,-.04,.04),h=Ty(u.z-p,-.04,.04);d=u.gap,f=u.x,p=u.z;let g=0,_=0;if(u.type!==`needle`&&u.type!==`scalpel`)for(let d=1;d<r-1;d++)for(let f=1;f<r-1;f++){let p=o(f,i-1,d)*3,v=m(e[p],e[p+2]);if(e[p+1]<v-.003)continue;let y=Math.max(0,s[p+1]-v),b=315/-c.layers[0],x=1+3*Ty(1-($-Math.max(Math.abs(a[f]),Math.abs(a[d])))/2.2,0,1),S=b*y*(1+.38*y*y)*x,C=u.type===`loop`?Math.abs(Math.sqrt(wy(e[p]-u.x)+wy(e[p+2]-u.z))-sy.R):0,w=u.type===`loop`?Ty((.32-C)/.14,0,1):u.type===`gauze`?Ty(1-Sy(e[p]-u.x,e[p+2]-u.z)/by,0,1):1,T=S*l[f]*l[d]*w;g+=T;let E=wy(a[f])+wy(a[d]),D=Math.max(.42,c.sac.rx*.54);if(u.type!==`fingers`&&E<D*D&&(_+=T/(Math.PI*D*D)),u.type===`fingers`&&!u.pinch){let n=u.yaw||0,r=Math.sign(ly(n,e[p]-u.x,e[p+2]-u.z)[0])*t*.86;e[p]+=r*Math.cos(n),e[p+2]-=r*Math.sin(n)}u.pinch||(e[p]+=n*.52,e[p+2]+=h*.52);let O=Math.min(v,m(e[p],e[p+2]));for(let t=0;t<3;t++){let n=p-t*r*3;e[n+1]=Math.min(e[n+1],O-t*.08)}}u.reaction+=(g*.001-u.reaction)*.32,u.cover=_},trim:function(){if(u.type===`needle`||u.type===`scalpel`)return;let e=t.out,n=u.y-(u.type===`loop`?dy*1.13:0);for(let r=0;r<e.length;r+=3)if(e[r+1]>n){let n=m(e[r],e[r+2]);n<e[r+1]&&(e[r+1]=n,t.revision++)}},collide:(e,t)=>x(e,t,-1/0),rest:x,settled:()=>{h=u.x,g=u.y,_=u.z,v=u.gap,y=u.type}}}(r,i,s),u=xv(),d=function(){let e=function(){if(b4)return b4;let e=f4(u4());b4=new Float32Array(m4*m4);for(let t=0;t<m4;t++)for(let n=0;n<m4;n++){let r=e.at((n+.5)*h4-($-7),(t+.5)*h4-($-7));b4[t*m4+n]=.007*r.furrow+.0065*r.net}return b4}(),t=new Float32Array(m4*m4),n=new Float32Array(m4*m4),r=new Float32Array(m4*m4),i=new Float32Array(m4*m4),a=new Float32Array(m4*m4),o=new Float32Array(m4*m4),s=null,c=0,l=0,u=0,d={amount:new Float32Array(m4*m4),blood:new Float32Array(m4*m4),set:new Float32Array(m4*m4),dirt:new Float32Array(m4*m4)},f=new Float32Array(m4*m4),p=null,m=0,h=0,g=e=>Math.max(1,Math.min(m4-2,e)),_=e=>Math.floor((e+$)/h4);function v(e,t,n,r){s?(s[0]=Math.min(s[0],e),s[1]=Math.min(s[1],t),s[2]=Math.max(s[2],n),s[3]=Math.max(s[3],r)):s=[e,t,n,r]}function y(e,a,o,s,c=0){let l=t[e]+a;l<=0||(n[e]+=(o-n[e])*a/l,r[e]+=(s-r[e])*a/l,i[e]+=(c-i[e])*a/l,t[e]=l)}let b=(e,t)=>g(_(t))*m4+g(_(e));return{amount:t,blood:n,set:r,dirt:i,depth:e,add:function(n,r,i,a,o=.1,s=0,c=0){let d=g(_(n-o)),f=g(_(n+o)),p=g(_(r-o)),m=g(_(r+o)),h=0,b=(e,t)=>Math.max(0,1-(((e+.5)*h4-$-n)**2+((t+.5)*h4-$-r)**2)/(o*o));for(let n=p;n<=m;n++)for(let r=d;r<=f;r++)h+=b(r,n)*+(t[n*m4+r]<.014+e[n*m4+r]);if(!h)return 0;let x=i/(h*g4),S=0;for(let n=p;n<=m;n++)for(let r=d;r<=f;r++){let i=n*m4+r,o=.014+e[i]-t[i];if(o<=0)continue;let l=Math.min(o,b(r,n)*x);y(i,l,a,s,c),S+=l*g4}return u+=S,S&&(v(d,p,f,m),l++),S},coat:function(e,t,n,r,i=.12,a=0,o=0){let s=g(_(e-i)),c=g(_(e+i)),l=g(_(t-i)),m=g(_(t+i)),{amount:v,blood:y,set:b,dirt:x}=d,S=(n,r)=>Math.max(0,1-(((n+.5)*h4-$-e)**2+((r+.5)*h4-$-t)**2)/(i*i)),C=0,w=0;for(let e=l;e<=m;e++)for(let t=s;t<=c;t++)v[e*m4+t]<.014&&(C+=S(t,e));if(!C)return 0;let T=n/(C*g4);for(let e=l;e<=m;e++)for(let t=s;t<=c;t++){let n=e*m4+t,i=Math.min(.014-v[n],S(t,e)*T);if(i<=0)continue;let s=v[n]+i;y[n]+=(r-y[n])*i/s,b[n]+=(a-b[n])*i/s,x[n]+=(o-x[n])*i/s,v[n]=s,f[n]=Math.max(f[n],s),w+=i*g4}return u+=w,w&&(p?(p[0]=Math.min(p[0],s),p[1]=Math.min(p[1],l),p[2]=Math.max(p[2],c),p[3]=Math.max(p[3],m)):p=[s,l,c,m],h++),w},step:function(u){(m+=u)>=.5&&(p&&function(e){let{amount:t,blood:n,set:r}=d,[i,a,o,s]=p;for(let c=a;c<=s;c++)for(let a=i;a<=o;a++){let i=c*m4+a;t[i]>1e-6&&(r[i]=Math.min(1,r[i]+e/(n[i]>.4?90:200)))}h++}(m),m=0),(c+=u)<_4||(s&&function(c){let[u,d,f,p]=s;u=g(u-1),d=g(d-1),f=g(f+1),p=g(p+1);let m=m4,h=m4,_=-1,v=-1;for(let e=d;e<=p;e++)for(let t=u;t<=f;t++)o[e*m4+t]=0;let y=[-1,1,-m4,m4,-m4-1,-m4+1,m4-1,m4+1];for(let s=d;s<=p;s++)for(let l=u;l<=f;l++){let u=s*m4+l,d=t[u];if(d<=y4)continue;let f=(1-r[u])*(.03+.97*n[u]*n[u]);if(f<.02)continue;let p=d-e[u]*1.6,m=d-y4;for(let s=0;s<8;s++){let l=u+y[s],d=t[l],h=d>y4||a[l]>.4?0:Math.max(.001,v4-e[l]*.85),g=p-(d-e[l]*1.6)-h;if(g<=0)continue;let _=Math.min(m,g*(s<4?.13:.08)*f*Math.min(1,c/_4));if(_<=0)continue;m-=_,o[u]-=_;let v=_/(d+o[l]+_||1);n[l]+=(n[u]-n[l])*Math.min(1,v),r[l]+=(r[u]-r[l])*Math.min(1,v),i[l]+=(i[u]-i[l])*Math.min(1,v),o[l]+=_}}for(let e=Math.max(1,d-1);e<=Math.min(m4-2,p+1);e++)for(let i=Math.max(1,u-1);i<=Math.min(m4-2,f+1);i++){let s=e*m4+i;i>=u&&i<=f&&e>=d&&e<=p?t[s]+=o[s]:o[s]&&(t[s]+=o[s],o[s]=0),t[s]<=1e-6&&a[s]<=.02||(t[s]>.0015?a[s]+=(1-a[s])*Math.min(1,c/2.5):a[s]*=Math.exp(-c/40),t[s]>1e-6&&(r[s]=Math.min(1,r[s]+c/(n[s]>.4?38:120)*(t[s]<.006?2:1))),i<m&&(m=i),i>_&&(_=i),e<h&&(h=e),e>v&&(v=e))}s=_<0?null:[m,h,_,v],l++}(c),c=0)},wipe:function(o,s,c,m,b,x,S,C,w){let T=g(_(o-c)),E=g(_(o+c)),D=g(_(s-c)),O=g(_(s+c)),k=0,A=0,j=Math.hypot(m,b),M=Math.min(.85,j/h4*.5),N=Math.max(1,Math.min(8,Math.round(j/h4*2.5))),P=j?Math.round(m/j*N):0,F=j?Math.round(b/j*N):0,I=P>0?-1:1,L=F>0?-1:1;for(let o=L>0?D:O;o>=D&&o<=O;o+=L)for(let s=I>0?T:E;s>=T&&s<=E;s+=I){let c=o*m4+s;if(t[c]<=0||!C((s+.5)*h4-$,(o+.5)*h4-$))continue;let l=Math.max(0,t[c]-e[c]*(S?.2:.45)-3e-4)*(1-(S?.45:.7)*r[c]);if(S){let e=l*Math.min(1,x*9);t[c]-=e,k+=e*g4,A+=e*g4*n[c],w?.((s+.5)*h4-$,(o+.5)*h4-$,e*g4,n[c])}if(P||F){let l=g(o+F)*m4+g(s+P),u=Math.min(.03+e[l]-t[l],Math.max(0,t[c]-e[c]*.45)*M*(1-.8*r[c]));u>0&&l!==c&&(y(l,u,n[c],r[c],i[c]),t[c]-=u,a[l]=Math.max(a[l],.6))}}if(S&&p&&j>0){let{amount:e,blood:t}=d,n=j/(2*c)/3;for(let r=D;r<=O;r++)for(let i=T;i<=E;i++){let a=r*m4+i;if(e[a]<=1e-6||!C((i+.5)*h4-$,(r+.5)*h4-$))continue;let o=Math.min(e[a],f[a]*n);e[a]-=o,k+=o*g4,A+=o*g4*t[a],e[a]<f[a]*.04&&(k+=e[a]*g4,A+=e[a]*g4*t[a],e[a]=f[a]=0),w?.((i+.5)*h4-$,(r+.5)*h4-$,o*g4,t[a]),h++}}return u-=k,v(g(T+Math.min(0,P)),g(D+Math.min(0,F)),g(E+Math.max(0,P)),g(O+Math.max(0,F))),l++,[k,A]},inner:{...d,get box(){return p},get revision(){return h}},wetness:(e,t)=>a[b(e,t)],thickness:(e,n)=>t[b(e,n)],get box(){return s},get revision(){return l},get volume(){return u}}}(),f=function(){let e=2304,t=new Float32Array(e),n=new Float32Array(e),r=new Float32Array(e),i=new Float32Array(e);for(let e=0,t=0;e<48;e++)for(let n=0;n<48;n++,t++)i[t]=S6*(.45+1.1*bv(n*.37+3,e*.37+8));let a=0,o=0,s=0;for(let t=0;t<e;t++)s+=i[t];let c=e=>t[e]+n[e]+r[e],l=48,u=48,d=-1,f=-1;function p(e,t){e<l&&(l=e),e>d&&(d=e),t<u&&(u=t),t>f&&(f=t)}let m=()=>{l=u=48,d=f=-1};return{pus:t,blood:n,sebum:r,deposit:function(e,i,s,c=0,l=0){if(!(s>0))return;let u=Math.max(1,Math.min(46,Math.floor((e+2)/x6))),d=Math.max(1,Math.min(46,Math.floor((i+2)/x6))),f=d*48+u;a+=s,o++,n[f]+=s*c,r[f]+=s*l,t[f]+=s*Math.max(0,1-c-l),p(u,d)},settle:function(){if(d<0)return;if(a>s)return m();let e=!1;for(let a=0;a<C6;a++){let o=l,s=u,h=d,g=f,_=a&1;m(),e=!1;for(let a=s;a<=g;a++)for(let l=o;l<=h;l++){let u=_?o+h-l:l,d=_?s+g-a:a,f=d*48+u,m=c(f),v=m-i[f];if(v<=30555555555555554e-21)continue;let y=v/m/4*(m>i[f]*3?1:.75),b=t[f]*y,x=n[f]*y,S=r[f]*y,C=0;u>0&&(t[f-1]+=b,n[f-1]+=x,r[f-1]+=S,p(u-1,d),C++),u<47&&(t[f+1]+=b,n[f+1]+=x,r[f+1]+=S,p(u+1,d),C++),d>0&&(t[f-48]+=b,n[f-48]+=x,r[f-48]+=S,p(u,d-1),C++),d<47&&(t[f+48]+=b,n[f+48]+=x,r[f+48]+=S,p(u,d+1),C++),t[f]-=b*C,n[f]-=x*C,r[f]-=S*C,p(u,d),e=!0}if(!e)break}e&&o++},reset:function(){a&&(t.fill(0),n.fill(0),r.fill(0),a=0,o++,m())},get volume(){return a},get revision(){return o}}}(),p=n.maggots?p6(i,l,s,f,t.seed??0,{spill:(...e)=>function(e,t,n,r,o,s,c,l,u,f){let m=Math.hypot(r,o,s);if(m>6)for(let t=0;t<11;t++){let t=f+.15+1.6*K(),r=(K()-.5)*2.2,a=e+(l*Math.cos(r)-u*Math.sin(r))*t,o=n+(u*Math.cos(r)+l*Math.sin(r))*t;i.material(a,o,H),c-=d.add(H[0],H[2],Math.min(c,.13*c),.04,.05+.14*K(),0,vn().grime)}let h=m<1.5;if(m<=6)for(let t=0;t<(h?2:5);t++){let t=f*.8+.45*K(),r=e+l*t+.4*(K()-.5),a=n+u*t+.4*(K()-.5);i.material(r,a,H),p.hollow(H[0],H[2])<-.1||(c-=d.add(H[0],H[2],(h?.2:.34)*c,.04,.11+.1*K(),0,vn().grime))}let g=Math.max(1,Math.round(c/r2)),_=c/g,v=vn();for(let i=0;i<g;i++){i%3==0&&(v=vn());let{runny:c,tone:d,grime:p}=v;if(m>6){i%5==0&&Sn++;let a=.55+i%5*.75/4+.3*K(),l=.34*m;yn.push({x:e,y:t,z:n,volume:_,runny:Math.max(.25,c),tone:d,grime:p,jet:Sn,vx:r*a+l*(K()-.5),vy:o*a+l*K(),vz:s*a+l*(K()-.5)});continue}let g=f+(h?.06:.5)*K(),y=h?.08:.3,b=e+l*g+y*(K()-.5),x=n+u*g+y*(K()-.5),S=a.add(b,L(b,x)+(h?.05:.09+.04*K()),x,0);if(S<0)return;a.volume[S]=_,a.runny[S]=h?Math.max(.9,c):c,a.tone[S]=d,a.grime[S]=p,a.tint(S)}}(...e),ooze:(e,t,n)=>xt([e,t],n),drip:(e,t,n)=>function(e,t,n){let r=a.add(e,L(e,t)+.04,t,0);if(r<0)return!1;let i=vn();return a.volume[r]=n,a.runny[r]=Math.max(.7,i.runny),a.tone[r]=i.tone,a.grime[r]=i.grime,a.tint(r),!0}(e,t,n),trail:(e,t,n,r,a=.04)=>{let o=i.material(e,t,[0,0,0]);return d.add(o[0],o[2],n,a,.09,0,r)},stir:()=>a.stir()}):null,m=p??(n.comedones||n.comedo?t6(i,l,s,f,t.seed??0,n.comedo?{r:.82*n.channel,length:1.15*n.scale}:null):null),h=n.comedo?m.list[0]:null,g=h?function(e,t,n,r,i,a,o,s){let c=new Float64Array(v3*16),l=new Float64Array(v3*16),u=new Uint8Array(v3),d=new Float32Array(v3*9),f=0,p=null,m=0,h=0,g=(t,n)=>2*Math.PI*Math.max(.03,t.radius[n])/16*e.step,_=(t,n)=>!t.seated||(t.from+n)*e.step-e.out-e.lift<.02,v=t=>t.pore===e&&!t.gone&&!(t.seated&&e.hidden);function y(t){if(t.seated&&e.socket)for(let n=0;n<t.n;n++){let r=t.from+n;if(!u[r]&&_(t,n)){u[r]=1;for(let i=0;i<16;i++){let a=i/16*2*Math.PI,o=.012+.2*Math.max(0,bv(Math.cos(a)*2.3+e.seed,Math.sin(a)*2.3+r*.16)-.33)+(r<3?.05:0),l=Math.min(s.left,Math.max(0,o*g(t,n)-c[r*16+i]));c[r*16+i]+=l,s.left-=l,s.emitted+=l}m++}}}function b(e,t,n,r,i){if(n<=0)return;f+=n;let a=t/16*2*Math.PI,o=9*i,s=r.radius[i]+.08;p=[r.x[3*i]+(d[o+3]*Math.cos(a)+d[o+6]*Math.sin(a))*s,r.x[3*i+2]+(d[o+5]*Math.cos(a)+d[o+8]*Math.sin(a))*s]}function x(t,r){b6(t,d),l.fill(0);let i=0;for(let a=0;a<t.n;a++){let o=t.from+a,s=9*a,u=g(t,a),f=2*Math.PI*t.radius[a]/16,p=_(t,a),m=!t.seated&&t.x[3*a+1]-n.height(t.x[3*a],t.x[3*a+2])<t.radius[a]+.08;for(let n=0;n<16;n++){let h=o*16+n,g=c[h];if(g<=0||!p)continue;let v=n/16*2*Math.PI,y=Math.cos(v),x=Math.sin(v);if(m&&d[s+4]*y+d[s+7]*x<-.55){let e=g*Math.min(1,r*1.2);l[h]-=e,b(o,n,e,t,a);continue}let S=g/u,C=(S-m6)*u;for(let e of[o*16+(n+1)%16,a+1<t.n&&_(t,a+1)?h+16:-1]){if(e<0)continue;let t=(g-c[e])*Math.min(.2,r*2.2);l[h]-=t,l[e]+=t}if(C<=0)continue;let w=-d[s+1],T=x*d[s+4]-y*d[s+7],E=v6*S*S,D=.25+1.6*bv(n*1.3+e.seed,2.2),O=Math.min(.4,E*Math.abs(w)*D*r/e.step),k=Math.min(.25,E*Math.abs(T)*r/Math.max(.02,f));if(O>0){let e=a+Math.sign(w),r=C*O;e>=0&&e<t.n&&_(t,e)?(l[h]-=r,l[(t.from+e)*16+n]+=r):w>0&&(l[h]-=r*.5,b(o,n,r*.5,t,a)),i+=r}if(k>0){let e=C*k;l[h]-=e,l[o*16+(n+(T>0?1:15))%16]+=e,i+=e}}}for(let e=t.from*16;e<(t.from+t.n)*16;e++)l[e]&&(c[e]+=l[e]);i>2e-7&&m++}let S={s:null,k:0,x:0,y:0,z:0,d:0,r:0};function C(n,r,i,a){let o=a;S.s=null;for(let a of t.pieces){if(!v(a))continue;let t=3*(a.n>>1);if(!(Math.abs(n-a.x[t])>e.length+.5||Math.abs(i-a.x[t+2])>e.length+.5))for(let e=0;e<Math.max(1,a.n-1);e++){let t=3*e,s=3*Math.min(a.n-1,e+1),c=a.x[s]-a.x[t],l=a.x[s+1]-a.x[t+1],u=a.x[s+2]-a.x[t+2],d=y6(((n-a.x[t])*c+(r-a.x[t+1])*l+(i-a.x[t+2])*u)/(c*c+l*l+u*u||1),0,1),f=d<.5?e:Math.min(a.n-1,e+1);if(!_(a,f))continue;let p=a.x[t]+c*d,m=a.x[t+1]+l*d,h=a.x[t+2]+u*d,g=a.radius[f]*(1-.5*a.flat[f]),v=Math.hypot(n-p,r-m,i-h);v-g>=o||(o=v-g,S.s=a,S.k=f,S.x=p,S.y=m,S.z=h,S.d=v,S.r=g)}}return S.s?S:null}function w(e,t){for(let n=0;n<e.n;n++){let r=3*n;if(e.gone||i.type===`gauze`&&i.down&&a.solidAt(e.x[r],e.x[r+2])<=e.x[r+1]+e.radius[n]+.08)for(let a=0;a<16;a++){let s=(e.from+n)*16+a;if(c[s]<=0)continue;let l=e.gone||c[s]<1e-5?c[s]:c[s]*Math.min(1,t*8);c[s]-=l,i.absorbed+=l,m++,o.deposit(e.x[r]-i.x,e.x[r+2]-i.z,l,0,0)}}}return{step:function(i){for(let n of t.pieces)n.pore===e&&(v(n)||n.gone)&&(n.gone||y(n),w(n,i));if((h+=i)<1/45)return;let a=Math.min(h,.05);h=0;for(let e of t.pieces)v(e)&&x(e,a);if(function(e){let t=!1;for(let i=0;i<r.count;i++){if(r.kind[i]!==0||r.held[i]||r.attached[i]||r.age[i]<.6)continue;let a=C(r.x[3*i],r.x[3*i+1],r.x[3*i+2],.13);if(!a)continue;let{s:o,k:s}=a,l=9*s;b6(o,d);let u=r.x[3*i+1]-n.height(r.x[3*i],r.x[3*i+2])>.2,f=u?2*h6:h6,p=u?6:1.5,h=r.x[3*i]-a.x,_=r.x[3*i+1]-a.y,v=r.x[3*i+2]-a.z,y=Math.atan2(h*d[l+6]+_*d[l+7]+v*d[l+8],h*d[l+3]+_*d[l+4]+v*d[l+5]),b=Math.round((y/(2*Math.PI)+1)*16)%16,x=g(o,s);for(let n of[b,(b+1)%16,(b+16-1)%16]){let a=(o.from+s)*16+n,l=f*x-c[a],d=Math.min(l,r.volume[i]*Math.min(1,e*p),r.volume[i]-r2*(u?0:.6));d<=1e-7||(c[a]+=d,r.drain(i,d),m++,r.volume[i]<68e-5&&(t=!0))}}t&&r.remove((e,t,n,i)=>r.kind[i]!==0||r.held[i]||r.attached[i]||r.volume[i]>=68e-5?!1:(f+=r.volume[i],!0))}(a),f>=.0085&&p){let[e,t]=p,i=r.add(e,n.height(e,t)+.09,t,0);i>=0&&(f-=r.volume[i])}},collide:function(e,t,n,i){let a=C(e[t],e[t+1],e[t+2],g6);if(!a||a.d<1e-5)return!1;let o=a.r+.03,s=a.d-o,c=0,l=0,u=0;if(s<0){let n=-s/a.d;c=(e[t]-a.x)*n,l=(e[t+1]-a.y)*n,u=(e[t+2]-a.z)*n}else{let i=Math.hypot(e[t]-a.x,e[t+2]-a.z);if(s<.015||i<1e-4||r.kind[n]!==0)return!1;let o=Math.min(_6,s*.1)/i;c=(a.x-e[t])*o,u=(a.z-e[t+2])*o}return e[t]+=c,e[t+1]+=l,e[t+2]+=u,i&&(i[t]+=c,i[t+1]+=l,i[t+2]+=u),!0},thickness:function(e,t,n){return c[(e.from+t)*16+n]/g(e,t)},cells:c,bodies:function(){let e=[];for(let n of t.pieces)if(v(n))for(let t=0;t<n.n-1;t++){if(!_(n,t)||!_(n,t+1))continue;let r=3*t,i=(n.radius[t]+n.radius[t+1])/2*(1-.5*n.flat[t]);e.push([n.x[r],n.x[r+1],n.x[r+2],n.x[r+3],n.x[r+4],n.x[r+5],i])}return e},get version(){return m},get volume(){let e=f;for(let t=0;t<c.length;t++)e+=c[t];return e}}}(h,m,i,a,s,l,f,o):null,_={tip:[s.x,s.y,s.z],inside:!1,hole:null,s:0,press:null,jab:0,pin:null,wanted:null,dent:{u:0,v:0,z:0}},v=n.volume?function(e,t,n){let r=t.kind.length,i=t.track(new Float32Array(r)),a=t.track(new Float32Array(r)),o=t.track(new Float32Array(r)),s=e.sac.rx*1.25,c=2*s/29,l=c*c,u=e.sac.y+e.sac.ry,d=new Float32Array(900),f=new Uint8Array(900),p=new Float32Array(900),m=new Float32Array(900),h=new Float32Array(900),g=new Float32Array(900),_=new Float32Array(900),v=-1,y=0,b=1,x=!0,S=e=>nb((e+s)/c,0,28.999),C=()=>{if(!(Math.abs(n.cavity-v)<.02)){v=n.cavity;for(let t=0;t<tb;t++)for(let n=0;n<tb;n++){let r=E6(e,n*c-s,t*c-s,v),i=t*tb+n;f[i]=+(r.q<1),d[i]=r.floor}b=Math.max(b,.6),x=!0}};function w(){p.fill(0),m.fill(0),_.fill(0);for(let e=0;e<t.count;e++){if(t.held[e]!==3)continue;let n=S(i[e]),r=S(a[e]),o=n|0,s=r|0,c=n-o,l=r-s,u=s*tb+o,d=t.volume[e],f=t.runny[e]*d;p[u]+=d*(1-c)*(1-l),p[u+1]+=d*c*(1-l),p[u+tb]+=d*(1-c)*l,p[u+tb+1]+=d*c*l,m[u]+=f*(1-c)*(1-l),m[u+1]+=f*c*(1-l),m[u+tb]+=f*(1-c)*l,m[u+tb+1]+=f*c*l;let h=t.tone[e]*d;_[u]+=h*(1-c)*(1-l),_[u+1]+=h*c*(1-l),_[u+tb]+=h*(1-c)*l,_[u+tb+1]+=h*c*l}for(let e of[p,m,_])for(let t=0;t<2;t++){for(let t=0;t<900;t+=tb){g[t]=e[t],g[t+tb-1]=e[t+tb-1];for(let n=t+1;n<t+tb-1;n++)g[n]=(e[n-1]+2*e[n]+e[n+1])/4}for(let t=tb;t<870;t++)e[t]=(g[t-tb]+2*g[t]+g[t+tb])/4}for(let e=0;e<900;e++)h[e]=d[e]+p[e]/l;x=!1}let T=(e,t,n)=>{let r=S(t),i=S(n),a=r|0,o=i|0,s=r-a,c=i-o,l=o*tb+a;return(e[l]*(1-s)+e[l+1]*s)*(1-c)+(e[l+tb]*(1-s)+e[l+tb+1]*s)*c},E=()=>{y++,x=!0};return{fill:function(){C();let n=Math.ceil(e.volume/r2),r=e.volume/n,c=2*e.sac.ry*1.35,l=0,u=e=>{let t=1,n=0;for(let r=l;r>0;r=r/e|0)t/=e,n+=r%e*t;return n};for(let d=0;d<n&&l<n*20;){l++;let n=(u(2)-.5)*2*s,f=(u(3)-.5)*2*s,p=E6(e,n,f,1);if(p.q>=.97||u(5)*c>p.ceil-p.floor)continue;let m=u(7),h=t.add(n,p.floor+(p.ceil-p.floor)*m,f,0);if(h<0)break;t.volume[h]=r,t.held[h]=3,i[h]=n,a[h]=f,o[h]=m;let g=bv(n*2.1+31,f*2.1+17+2*m);t.runny[h]=e.paste?rb(.66,.96,.5*bv(n*2.7+3,f*2.7+9)+.2*bv(n*6+11,f*6)+.25*p.q+.3*m):nb(rb(.6,.92,.5*bv(n*2.7+3,f*2.7+9)+.2*bv(n*6+11,f*6)+.25*p.q+.3*m)+.8*rb(.56,.72,g)-.4*rb(.44,.28,g),0,1),t.grime[h]=nb(3.6*(.62*bv(n*1.8+53,f*1.8+29+3*m)+.38*bv(n*4.3+13,f*4.3+61)-.5)+(d%19==7?.9:0),-1,1),t.tone[h]=rb(.4,.75,.55*bv(n*2.2+7,f*2.2+1)+.25*bv(n*5+2,f*5+4)+.35*(1-m)+.2*p.q-.1),t.tint(h),d++}b=1.5,E()},step:function(e){if(C(),function(){let e=0;for(let n=0;n<t.count;n++)t.held[n]===3&&(e+=t.volume[n]);let r=e-n.left-n.debt;if(!(r<2e-4)){for(;r>1e-7;){let e=-1,n=-1e9;for(let r=0;r<t.count;r++){if(t.held[r]!==3||t.volume[r]<=1e-7)continue;let s=o[r]+.4*t.runny[r]-.3*Math.hypot(i[r],a[r]);s>n&&(n=s,e=r)}if(e<0)break;let s=Math.min(r,t.volume[e]);t.volume[e]-=s,r-=s}t.remove((e,n,r,i)=>t.held[i]===3&&t.volume[i]<=1e-7),b=1.5,E()}}(),b<=0)return;b-=e,w();let r=0;for(let n=0;n<t.count;n++){if(t.held[n]!==3)continue;let o=i[n],s=a[n],l=(Math.min(u,T(h,o+c,s))-Math.min(u,T(h,o-c,s)))/(2*c),f=(Math.min(u,T(h,o,s+c))-Math.min(u,T(h,o,s-c)))/(2*c),p=t.runny[n],m=Math.hypot(l,f),g=m-.04-.5*(1-p)*(1-p);if(g<=0)continue;let _=Math.min(c*.4,(.25+2.8*p*p)*g*e),v=o-l/m*_,y=s-f/m*_;T(d,v,y)>u-.03&&(v=o,y=s),i[n]=v,a[n]=y,r=Math.max(r,_)}r>4e-4&&(E(),b<.2&&(b=.2))},take:function(e,n,r){let s=-1,c=1e9;for(let r=0;r<t.count;r++){if(t.held[r]!==3)continue;let l=Math.hypot(i[r]-e,a[r]-n)-.55*t.runny[r]-.3*o[r];l<c&&(c=l,s=r)}if(s<0)return-1;if(b=1.5,E(),t.volume[s]<=r*1.25)return s;let l=t.add(t.x[3*s],t.x[3*s+1],t.x[3*s+2],0);return l<0?s:(t.volume[l]=r,t.volume[s]-=r,t.runny[l]=t.runny[s],t.tone[l]=t.tone[s],t.grime[l]=t.grime[s],t.held[l]=3,i[l]=i[s],a[l]=a[s],o[l]=o[s],t.tint(l),l)},where:function(e){x&&w();let t=i[e],n=a[e],r=T(d,t,n);return[t,-(r+(Math.min(u,T(h,t,n))-r)*o[e]),n]},receive:function(e,r,s){t.held[e]=3,i[e]=r,a[e]=s,o[e]=1,n.left+=t.volume[e],b=1.5,E()},sample(e,t,n){x&&w();let r=T(d,e,t),i=T(p,e,t);return n.floor=r,n.depth=Math.max(0,Math.min(u,r+i/l)-r),n.runny=i>1e-7?T(m,e,t)/i:0,n.tone=i>1e-7?T(_,e,t)/i:0,n},get revision(){return y}}}(n,a,o):null,y=v?function(e){let t=e.sac.rx*1.25,n=2*t/64,r=0;for(let i=0;i<64;i++)for(let a=0;a<64;a++){let o=E6(e,(i+.5)*n-t,(a+.5)*n-t,1);r+=(o.ceil-o.floor)*n*n}return r}(n):0,b=()=>Math.max(n.hollow??.04,Math.min(1,(o.left+o.debt)/y));v&&(o.cavity=b()),v?.fill();let x=n.sac?n.sac.y+n.sac.ry-.025:0,S=(e,t,r=1)=>!!v&&o.left>.08*n.volume&&E6(n,e,t,1).q<r,C=(e,t)=>!!h?.socket&&Math.hypot(e-h.u,t-h.v)<Tv(h,Math.atan2(t-h.v,e-h.u)),w=(e,t)=>{let r=P.floor(e,t);return C(e,t)?r=Math.min(r,E6(n,e,t,o.cavity).floor,-h.depth):h?.socket&&(r-=ty(h,Math.hypot(e-h.u,t-h.v))),p&&(r=Math.min(r,p.hollow(e,t))),r<x&&S(e,t)?x:r},T=(e,t)=>!!v&&o.cavity>.02&&(P.edgeAt(e,t)<-.07||C(e,t))&&E6(n,e,t,1).q<1,E=[0,0,0];function D(e,t,n){return!v||o.cavity<=.02||t>=i.height(e,n)-.15?!1:(i.material(e,n,E),T(E[0],E[2]))}function O(e,t){return i.material(e,t,E),p.hollow(E[0],E[2])<-.12}function k(){if(!(!v||s.down||o.debt>1e-4||o.cavity<=.02))for(let e=0;e<a.count;e++)a.kind[e]!==0||a.held[e]||a.attached[e]||D(a.x[3*e],a.x[3*e+1],a.x[3*e+2])&&v.receive(e,E[0],E[2])}let A=[],j={volume:0},M=0,N=0,P=s4(i.M),F=[0,0,0],I=0;function L(e,t){let n=i.material(e,t,F);return I=w(n[0],n[2]),p&&(I=Math.min(I,p.dimple(n[0],n[2]))),n[1]+I}let R=0,z=o.orifice,B=0;function ee(){R===u.shape&&Math.abs(z-o.orifice)<=.006||P.version&&++B<3||(B=0,R=u.shape,z=o.orifice,P.build(fr))}let V={grid:i,height:L,dip:()=>I,collide:l.collide,body:g?.collide??p?.collide,gaping:p?O:null,tool:s,wet:d.wetness,gravity:t.gravity??[0,-9810,0]},te=[0,0,0],H=[0,0,0],ne=0,U=0,W=s.type,re=!1,G=12345,K=()=>(G=G*16807%0x7fffffff)/0x7fffffff;function ie(e,t,n,r,i=0){if(!(r>0))return!0;let o=a.add(e,t,n,i);return o<0?!1:(a.volume[o]=r,!0)}function q(e,t,n){j.volume&&ie(e,t,n,j.volume)&&(j.volume=0)}function ae(e,t){let r=u.puncture(e,t);r.r||(r.sunk=-P.floor(e,t));let i=n.sac.rx*(.85+.6*o.spread);r.lesion=n.volume>0&&Math.hypot(r.u,r.v)<i,r.held=!0,_.inside=!0,_.hole=r,_.press=null,_.pin=null,_.dent.u=r.u,_.dent.v=r.v}function oe(e){if(_.inside=!1,e.held=!1,_.pin&&s.x===_.pin[0]&&s.z===_.pin[1]&&([s.x,s.z]=_.wanted),_.pin=null,e.lesion&&e.depth>=vb&&n.volume&&!h&&o.left>.02){let t=Math.min(.008,o.left);o.left-=t,o.emitted+=t,A.push({hole:e,volume:t,age:0,length:0,from:[0,0,0]})}}function se(e,t){if(n.comedones)return 0;let r=Math.min(1,n.dome.h/.5),i=Math.hypot(e,t)/(n.sac.rx*1.15),a=n.volume?Math.min(1,(o.left+o.leaked)/n.volume):1;return r*Math.exp(-(i**4))*(.15+.85*a)}let ce=Math.max(n.epi,-(n.sac.y+n.sac.ry));function le(e,t,r){for(let i of t){let[t,a]=e.points[i],s=Math.hypot(t,a);r<ce||n.volume>0&&s<n.sac.rx*.85&&(u.lance(e,i),o.lanced=!0,o.open=!0)}}let ue=0,de=function(e){let t=Math.ceil(2.4*ub/ob),n=new Float32Array(2*t+1);for(let e=-t;e<=t;e++)n[e+t]=Math.exp(-((e*ob/ub)**2));let r=Math.ceil(2*pb/ob),i=new Float32Array(2*r+1);for(let e=-r;e<=r;e++)i[e+r]=Math.exp(-((e*ob/pb)**2));let a=new Float32Array(2304),o=new Float32Array(2304),s=new Float32Array(2304).fill(1);if(e.volume>0&&!e.comedo)for(let t=0;t<ab;t++)for(let n=0;n<ab;n++)s[t*ab+n]=sb(1.5*e.sac.rx,3.6*e.sac.rx,Math.hypot(n*ob-$,t*ob-$));let c=cb(),l=0;return{map:c.map,get revision(){return c.revision},at:c.at,step(e,u){let d=0;for(let t of e)d+=t.points.length;return d!==l&&(l=d,function(e){a.fill(0);for(let t of e)for(let e=1;e<t.points.length;e++){let[n,r]=t.points[e-1],[i,o]=t.points[e],s=Math.hypot(i-n,o-r)*Math.min(1,t.dig[e]/.25),c=Math.max(0,Math.min(46.999,((n+i)/2+$)/ob)),l=Math.max(0,Math.min(46.999,((r+o)/2+$)/ob)),u=c|0,d=l|0,f=c-u,p=l-d,m=d*ab+u;a[m]+=s*(1-f)*(1-p),a[m+1]+=s*f*(1-p),a[m+ab]+=s*(1-f)*p,a[m+ab+1]+=s*f*p}for(let e=0;e<ab;e++)for(let r=0;r<ab;r++){let i=0;for(let o=Math.max(-t,-r),s=Math.min(t,47-r);o<=s;o++)i+=a[e*ab+r+o]*n[o+t];o[e*ab+r]=i}for(let e=0;e<ab;e++)for(let r=0;r<ab;r++){let i=0;for(let a=Math.max(-t,-e),s=Math.min(t,47-e);a<=s;a++)i+=o[(e+a)*ab+r]*n[a+t];a[e*ab+r]=lb*(1-Math.exp(-Math.max(0,i-db)/fb))}for(let e=0;e<ab;e++)for(let t=0;t<ab;t++){let n=0;for(let o=Math.max(-r,-t),s=Math.min(r,47-t);o<=s;o++)n=Math.max(n,a[e*ab+t+o]*i[o+r]);o[e*ab+t]=n}for(let e=0;e<ab;e++)for(let t=0;t<ab;t++){let n=0;for(let a=Math.max(-r,-e),s=Math.min(r,47-e);a<=s;a++)n=Math.max(n,o[(e+a)*ab+t]*i[a+r]);c.raise(e*ab+t,n*s[e*ab+t])}}(e)),c.pour(u)}}}(n),fe=function(e){let t=e.volume>0&&!e.comedo,n=(e,t,n)=>Math.exp(-(((e*e+t*t)/(n*n))**1.5)),r=cb(),i=0;return{map:r.map,get revision(){return r.revision},at:r.at,step(e,a){if(t&&e>i+.01){i=e;for(let e=0;e<ab;e++)for(let t=0;t<ab;t++)r.raise(e*ab+t,mb*i*n(t*ob-$,e*ob-$,hb))}return r.pour(a)}}}(n),pe=(e,t)=>de.at(e,t)+fe.at(e,t);function J(e){if((ue+=e)<(p?1/30:.1))return;let t=de.step(u.cuts,ue),a=fe.step(o.trauma,ue);(t||a)&&r.swellBy(pe),ue=0;let{puff:s,M:c}=i,l=2*$/(c-1);if(u.cuts.length||p){s.fill(0),p?.swell(s,c);for(let e of u.cuts)for(let t=0;t<e.points.length;t+=2){let r=(.07+.08*Math.min(1,e.half[t]/.12))*Math.min(1,e.dig[t]/.35)*(.45+.55*cv(e,t))*T2(0,4,ne-e.born[t]);if(!(r>.002))continue;let[i,a]=e.points[t];if(v&&(r*=T2(.7*n.sac.rx,1.8*n.sac.rx,Math.hypot(i,a))),!(r>.002))continue;let o=Math.max(1,Math.ceil((i-1.3+$)/l)),u=Math.min(c-2,Math.floor((i+1.3+$)/l)),d=Math.max(1,Math.ceil((a-1.3+$)/l)),f=Math.min(c-2,Math.floor((a+1.3+$)/l));for(let e=d;e<=f;e++){let t=e*l-$-a;for(let n=o;n<=u;n++){let a=n*l-$-i,o=r*Math.exp(-(a*a+t*t)/(.55*.55)),u=e*c+n;o>s[u]&&(s[u]=o)}}}}}function me(){c.cut&&u.raise(c.cut),c.cut=null,c.speed=0}let Y=s.x,he=s.z,ge=s.x,_e=s.z,ve=0,ye=null,be=!1,xe=!1,X=!1,Se=(e,t)=>mv*(.032+.09*e.dig[t])*e.dig[t]*.6;function Ce(e,t){return .12+4.4*T2(.4,.72,.65*bv(e*1.9+11.3,t*1.9+4.1)+.35*bv(e*5.3+2.7,t*5.3+8.6))}function we(e){for(let t=0;t<u.cuts.length;t++){let n=u.cuts[t],r=1+.2/Math.max(.2,n.length);for(let i=0;i<n.points.length;i++){let[s,c]=n.points[i],l=Ce(s,c),u=(mv*(.03+.35*n.dig[i]**2)*r+Se(n,i))*l*(n.deep[i]&&o.left>.05?.3:1)*(p?.walled(s,c)?.12:1),d=n.gave[i]||0,f=u-d;if(f>1e-7&&a.free<=1100){let r=.2+.8*T2(0,1.6,ne-n.born[i]),a=(1+.3*Math.sin(ne*7.4+t*2.1+l*5))*r*(.12+.16*l),o=f<2e-4?f:f*(1-Math.exp(-e*a));n.gave[i]=d+o,n.owe[i]=(n.owe[i]||0)+o,M+=o}let m=n.owe[i];(m>=.0012||m>0&&u-(n.gave[i]||0)<=1e-7)&&lt(3e3+t*64+(i>>2)%64,s,c,m,0)&&(n.owe[i]=0)}}}function Te(e){for(let t=A.length-1;t>=0;t--){let n=A[t];n.age+=e,i.sample(n.hole.u,n.hole.v,n.from),n.length=Math.hypot(_.tip[0]-n.from[0],_.tip[1]-n.from[1],_.tip[2]-n.from[2]);let r=s.type!==`needle`;if(!r&&n.length<.8&&n.age<.8)continue;let a=r?n.volume:n.volume/2;ie(n.from[0],n.from[1]+.05,n.from[2],a)||(o.left+=a),j.volume+=n.volume-a,A.splice(t,1)}j.volume&&s.type!==`needle`&&q(_.tip[0],i.height(_.tip[0],_.tip[2])+.06,_.tip[2])}let Ee=[],et=[0,0,0];function tt(e){let t=s,n=3*e;return t.type===`scalpel`?Math.hypot(a.x[n]-t.x,a.x[n+2]-t.z)<.32&&a.x[n+1]-t.y>-.25&&a.x[n+1]-t.y<.55:(a.contact[e]&2)>0}function nt(e,t){let[n,r]=uy(e.tool===`fingers`&&s.yaw||0,e.at[0]+e.side*s.gap,e.at[2]);return t[0]=s.x+n,t[1]=s.y+e.at[1],t[2]=s.z+r,t}let rt=[],it=[];function at(e,t){rt.length=it.length=0;for(let t=0;t<a.count;t++){if(a.kind[t]!==e.kind||a.held[t]||a.attached[t])continue;let n=Math.hypot(a.x[3*t]-e.from[0],a.x[3*t+2]-e.from[2]);if(n>=1.6||rt.length===6&&n>=it[5])continue;let r=Math.min(rt.length,5);for(;r>0&&it[r-1]>n;r--)rt[r]=rt[r-1],it[r]=it[r-1];rt[r]=t,it[r]=n}if(rt.length)for(let e of rt)a.grow(e,t/rt.length);else ie(e.from[0],e.from[1]+.09,e.from[2],t,e.kind)||(o.left+=t)}function ot(e,t){for(let n=0;n<a.count;n++){if(a.held[n]||a.attached[n]||a.kind[n]!==t)continue;let r=3*n;if(Math.abs(a.x[r]-e[0])<.34&&Math.abs(a.x[r+2]-e[2])<.34&&Math.hypot(a.x[r]-e[0],a.x[r+2]-e[2])<.34&&a.x[r+1]+.16>e[1])return!0}return!1}function st(e){let t=s;if((t.type===`loop`||t.type===`fingers`||t.type===`scalpel`)&&t.y<1.2)for(let n=0;n<a.count;n++){let r=a.kind[n],o=3*n;if(r===1||a.held[n]||a.attached[n]||a.volume[n]<.002975||r===2&&a.clot[n]<.5&&a.pigment[n]>.75||!tt(n))continue;let[s,c]=ly(t.type===`fingers`&&t.yaw||0,a.x[o]-t.x,a.x[o+2]-t.z),l=t.type===`fingers`?Math.sign(s)*.5:0,u=a.x[o+1]-t.y,d=[s-l*t.gap,u,c],f=Ee.find(e=>e.snap===void 0&&e.tool===t.type&&e.side===l&&e.kind===r&&Math.hypot(e.at[0]-d[0],e.at[2]-d[2])<.5);if(!f){if(Ee.filter(e=>e.snap===void 0).length>=3||Ee.length>=6)continue;let e=i.material(a.x[o],a.x[o+2],et);f={tool:t.type,side:l,kind:r,at:d,u:e[0],v:e[2],high:Math.max(0,a.x[o+1]-e[1]-P.floor(e[0],e[2])),volume:0,length:0,age:0,from:[a.x[o],a.x[o+1],a.x[o+2]],to:[0,0,0]},Ee.push(f)}if(f.length>.45)continue;let p=Math.min(.03-f.volume,a.volume[n]*Math.min(.5,e*2.5));p>1e-6&&(a.drain(n,p),f.volume+=p)}for(let n=Ee.length-1;n>=0;n--){let r=Ee[n];if(r.snap!==void 0){r.snap+=e;let t=r.snap<.45?Math.min(r.volume,r.whole*e/.45):r.volume;t>0&&(at(r,t),r.volume-=t),r.snap>=.45&&Ee.splice(n,1);continue}let a=r.tool!==t.type;if(a||nt(r,r.to),r.merged=!a&&ot(r.to,r.kind),r.merged){let e=i.material(r.to[0],r.to[2],et);r.u=e[0],r.v=e[2],r.age=0,r.high=Math.max(.05,r.to[1]-e[1]-P.floor(e[0],e[2]))}i.sample(r.u,r.v,r.from),r.from[1]+=P.floor(r.u,r.v)+Math.max(.05,r.high),r.length=Math.hypot(r.to[0]-r.from[0],r.to[1]-r.from[1],r.to[2]-r.from[2]),r.length>.45&&(r.age+=e),!a&&r.length<.25+70*r.volume&&r.age<.6+120*r.volume||(r.snap=0,r.whole=r.volume)}}let ct=a.track(new Uint16Array(a.kind.length));function lt(e,t,n,r,o){i.sample(t,n,H),H[1]+=P.floor(t,n);for(let t=a.count-1;t>=0&&r>1e-10;t--){if(ct[t]!==e)continue;if(a.volume[t]>=.0085-1e-9||a.held[t]||a.attached[t]||Math.hypot(a.x[3*t]-H[0],a.x[3*t+2]-H[2])>.3){ct[t]=0;continue}let n=Math.min(r,r2-a.volume[t]);a.grow(t,n),r-=n}for(;r>1e-10;){let t=a.add(H[0]+(K()-.5)*.06,H[1]+.09,H[2]+(K()-.5)*.06,2);if(t<0)return!1;a.volume[t]=Math.min(r,r2),r-=a.volume[t],a.body[t]=o,ct[t]=e}return!0}function ut(e){for(let t=0;t<u.holes.length;t++){let r=u.holes[t];if(_.inside&&_.hole===r)continue;let i=r.lesion&&n.volume>0,a=(h?.12:1)*(r.sunk>.08?.5:1)*(i?r.depth>.45?.008+.09*Math.min(1,(r.depth-.45)/.7)**2:0:r.depth>.07?.005+.07*Math.min(1,r.depth/1.15)**2:0);if(r.bled>=a||(r.age+=e,r.age<.12))continue;let s=(a-r.bled)*(1-Math.exp(-e/1.7))*(r.held?.35:1);a-r.bled-s<a*.02&&(s=a-r.bled),r.bled+=s,M+=s,lt(t+1,r.u,r.v,s,i&&o.left>.1?.55:0)||(r.debt+=s)}}let dt=s.x,ft=s.z,pt=0,mt=0,ht=null,gt=0,_t=1,vt=0;function yt(e){let t=s,r=bb(t.x-dt,.25),a=bb(t.z-ft,.25);dt=t.x,ft=t.z;let c=u.damage();mt=Math.min(.05+.3*Math.min(2.5,c),mt+e*.02*Math.min(2,c)),gt+=e;let l=t.type===`loop`,d=t.type===`fingers`,f=t.down?l?t.reaction/1.1:d?t.reaction/5.4:t.type===`gauze`?t.press*t.force*.8:0:0;if(f<.08||!c){pt=0;return}i.material(t.x,t.z,H);let p=H[0],m=H[2],h=t.gap/2+cy*.8,g=(e,n)=>l?Math.hypot(e-p,n-m)<sy.R+.55:d?Math.abs(ly(t.yaw||0,e-p,n-m)[0])<h+.6&&Math.abs(ly(t.yaw||0,e-p,n-m)[1])<1.4:Math.hypot(e-p,n-m)<1.7,_=Math.hypot(r,a),v=[];for(let n of u.cuts)for(let r=0;r<n.points.length;r++){let[i,a]=n.points[r];g(i,a)&&(u.loosen(n,r,f*(Math.min(.3,_)*.45+e*.06),t.type===`gauze`),v.push(n.points[r]))}if(t.type===`gauze`)return;let y=u.points().filter(([e,t])=>g(e,t));for(let e of v)se(e[0],e[1])>.2&&y.push(e);if(!y.length){pt=0,v.length&&xt(v[Math.floor(K()*v.length)],Math.min(mt,f*f*.012*e));return}if((!ht||gt>.7||!y.some(e=>e[0]===ht[0]&&e[1]===ht[1]))&&(ht=y[Math.floor(K()*y.length)],gt=0),_>.004&&(_t+=(r/_-_t)*.3,vt+=(a/_-vt)*.3),f>.4&&(pt+=_*f),pt>2.6){pt=0;let e=([e,t])=>Math.abs(l?Math.hypot(e-p,t-m)-sy.R:Math.abs(e-p)-h),t=y.reduce((t,n)=>e(n)+.5*K()<e(t)+.25?n:t,y[0]);u.rip(t[0],t[1],Math.atan2(vt,_t)),ht=t,gt=0,o.trauma=Math.min(1,o.trauma+.07),mt+=.05,xt(t,Math.min(mt,.016)),n.volume&&Math.hypot(t[0],t[1])<n.sac.rx&&!o.torn&&(o.open=o.torn=!0)}let b=n.volume&&Math.hypot(ht[0],ht[1])<n.sac.rx?T2(.55,.15,o.left/n.volume):1,x=f*f*(.014+.03*Math.min(1,c/2.5)+.05*Math.min(1,_/e/6))*b;xt(ht,Math.min(mt,x*e))}let bt=0;function xt([e,t],n){n>0&&(bt+=n,mt-=n,M+=n,bt<.0012||lt(1500,e,t,bt,0)&&(bt=0))}function St(e){let t=s.down&&(s.type===`loop`||s.type===`fingers`);if(!o.torn&&o.open&&!o.lanced&&!h&&n.volume&&t&&(N=o.P>34?N+e:Math.max(0,N-e))>.12&&(o.torn=!0),o.torn&&!u.torn){let e=u.holes.filter(e=>e.lesion);u.tear(e.length||!h?e:[{u:h.u,v:h.v}],n.sac.rx*.9,s),o.trauma=Math.min(1,o.trauma+.3)}u.step(e),(u.torn||u.ripped)&&t&&u.grow(e,o.P/34),u.load(e,(t?o.P/60:0)+.6*Et),u.cuts.length&&u.part(e,se,t?Math.min(1,o.P/60):0),function(e,t){t&&(o.trauma=Math.min(1,o.trauma+e*.16*Math.min(1,o.P/50))),o.trauma*=Math.exp(-e/320),o.internal&&(o.trauma=Math.max(o.trauma,(n.volume?.75:.45)*o.spread)),r.swelling+=(o.trauma-r.swelling)*Math.min(1,e/2.2);let i=n.volume?o.left/n.volume:1;o.cavity+=((v?b():i>.04?.35+.65*i:.08)-o.cavity)*Math.min(1,e/.35),r.slack=v&&o.open?1-i:0}(e,t),h?o.orifice=o.open?Math.max(u.radius(),h.socket?function(e){let t=0,n=0;for(let r=0;r<24;r++){let i=Tv(e,r*Math.PI/12);t+=Math.max(0,i*i-e.girth*e.girth),n+=i+e.girth}return t/=24,(n/=24)>0?Math.sqrt(Math.sqrt(t)*t/n):0}(h):0):0:n.open||(o.orifice=o.open?u.radius():0),h&&!h.free&&(o.orifice=Math.min(o.orifice,.09))}function Ct(e){let t=s;t.type!==W&&(_.inside&&oe(_.hole),_.press=null,me(),Y=t.x,he=t.z,t.type===`gauze`&&f.reset(),W=t.type,t.y=1.65,t.reaction=t.press=0,re=!1),t.type!==`needle`&&(_.dent.z*=Math.exp(-e*14)),t.press+=(+!!t.down-t.press)*(1-Math.exp(-e*(t.down?6:14))),t.type===`needle`?function(e){let t=s,n=ev.axis,r=_.dent,a=(t,n)=>{r.z+=(t-r.z)*(1-Math.exp(-e*n))};if(t.load=0,_.press){{let t=s,n=_.press,r=ev.axis;if(n.d=t.down?n.d+e*1.15*Math.min(1,t.press*1.6):n.d-e*2.5,!t.down&&n.d<=0||Math.hypot(t.x-n.x,t.z-n.z)>.25)_.press=null,_.s=0;else{_.s=Math.max(0,n.d),i.sample(n.u,n.v,te);for(let e=0;e<3;e++)_.tip[e]=te[e]-r[e]*_.s;_.tip[1]-=n.sunk,t.y=_.tip[1],t.reaction=.03+.6*_.s,_.dent.u=n.u-r[0]*_.s,_.dent.v=n.v,_.dent.z=r[1]*_.s,n.d>=gb&&(ae(n.u,n.v),_.jab=.05)}}return}if(!_.inside){a(0,14);let n=L(t.x,t.z),r=m?.skewered?.4*t.force:0,o=t.down?n-r:Math.max(i.height(t.x,t.z),0)+1.15;t.y+=bb(o-t.y,e*(r&&t.y<=n?1.2:9)),_.tip[0]=t.x,_.tip[1]=t.y,_.tip[2]=t.z,t.reaction=0,t.down&&t.y<n+.01&&function(){let e=i.material(s.x,s.z,H),t=e[0],n=e[2];if(m?.covers(t,n))return;q(s.x,s.y+.06,s.z);let r=P.floor(t,n);_.s=0,r<-.12||u.holes.some(e=>Math.hypot(e.u-t,e.v-n)<.08)?ae(t,n):_.press={u:t,v:n,x:s.x,z:s.z,sunk:-r,d:0}}();return}let c=_.hole;_.pin&&t.x===_.pin[0]&&t.z===_.pin[1]||(_.wanted=[t.x,t.z]),_.jab-=e;let l=_.jab>0?4:1.1*Math.min(1,t.press*1.6);_.s=t.down?_.s+bb(_b(t.force)-_.s,e*l):Math.max(0,_.s-e*2.2),i.sample(c.u,c.v,te);for(let e=0;e<3;e++)_.tip[e]=te[e]-n[e]*_.s;_.tip[1]-=c.sunk,_.pin=[_.tip[0],_.tip[2]],[t.x,t.z]=_.pin,t.y=_.tip[1],t.reaction=.03+.22*_.s,r.u=c.u,r.v=c.v,t.down?a(.045,26):a(-.13*T2(0,.25,_.s),18),u.widen(c,t.down?ev.radius(_.s):Math.max(ev.radius(_.s),.75*c.max));let d=_.s*n[1];d>c.depth&&(o.trauma=Math.min(1,o.trauma+(d-c.depth)*.06)),c.depth=Math.max(c.depth,d),c.lesion&&d>=vb&&!o.open&&(o.open=!0),!t.down&&_.s===0&&(t.y=te[1]-c.sunk,oe(c))}(e):t.type===`scalpel`?function(e){let t=s,n=i.height(t.x,t.z),r=.15+.45*t.force;t.load=0;let a=p?p.under(t.x,t.z):null,o=p?p.under(t.x,t.z,.12,!0):null;t.down&&!X&&(be=o!==null||(p?.under(t.x,t.z,.45,!0)??null)!==null,xe=!1),X=t.down;let l=o!==null||t.down&&be,d=t.down?l?n+.02:n-r*Math.min(1,t.press*1.4):Math.max(n,0,a??0)+.9;t.y+=bb(d-t.y,e*9);let f=t.x-Y,h=t.z-he,g=Math.hypot(f,h);if(t.down&&m?.slice(Y,he,t.x,t.z,t.y),t.down&&a!==null&&!xe&&c.speed<1&&t.y<=a){let e=Math.cos(c.angle)*.45,n=Math.sin(c.angle)*.45;xe=p.slice(t.x-e,t.z-n,t.x+e,t.z+n,t.y)>0}Y=t.x,he=t.z;let _=t.x-ge,v=t.z-_e,y=Math.hypot(_,v);y>.09&&(ve=Math.atan2(v,_),ge=t.x-_/y*.09,_e=t.z-v/y*.09);let b=ve-c.angle;c.angle+=Math.atan2(Math.sin(b),Math.cos(b))*Math.min(1,e*24),c.speed+=(g/e-c.speed)*Math.min(1,e*12);let x=n-t.y;if(t.reaction=t.down&&x>0?.04+.25*x:0,!t.down){me();return}if(l){me(),t.reaction=0;return}if(x<.04)return;let S=i.material(t.x,t.z,H),C=S[0],w=S[2];if(!c.cut){let e=Math.cos(c.angle)*.13,n=Math.sin(c.angle)*.13;c.cut=u.incise(C-e,w-n,x,ne),u.slice(c.cut,C+e,w+n,x,ne),ye=[C,w];let r=Math.cos(c.angle)*.13,i=Math.sin(c.angle)*.13;m?.slice(t.x-r,t.z-i,t.x+r,t.z+i,t.y),le(c.cut,[...c.cut.points.keys()],x);return}if(ye){if(Math.hypot(C-ye[0],w-ye[1])<.15){u.deepen(c.cut,x);let e=Math.cos(c.angle)*.13,n=Math.sin(c.angle)*.13;m?.slice(t.x-e,t.z-n,t.x+e,t.z+n,t.y),x>=ce&&!c.cut.deep.includes(!0)&&le(c.cut,[...c.cut.points.keys()],x);return}u.restart(c.cut,...ye),le(c.cut,[0],x),ye=null}let T=u.slice(c.cut,C,w,x,ne);le(c.cut,T,x),x>=ce&&c.cut.points.length<4&&le(c.cut,[...c.cut.points.keys()],x)}(e):(t.down?re=!1:t.press>.05&&a.free&&t.type!==`gauze`?re=!0:re&&t.y>1.65&&!a.threads.length&&!a.carrying&&(re=!1),l.move(e,re))}let wt=a.track(new Float32Array(a.x.length)),Tt=a.track(new Float32Array(a.x.length)),Et=0,en=null,tn=0;function nn(){if(!h?.socket||u.radius()>.01&&K()<.5)return u.exit(K());let e=h.girth,t=0,n=e;for(let r=0;r<8&&n<=e+.02;r++)t=K()*2*Math.PI,n=Tv(h,t);return n=e+Math.max(0,n-e)*(.15+.6*K()),[h.u+Math.cos(t)*n,h.v+Math.sin(t)*n,.08]}function Z(e){Et=e;for(let t of[0,2]){let i=t===0?`debt`:`bloodDebt`,s=t===0?!o.left&&!o.leaked:!o.bleed;if(t===2&&o.left<=.03&&o.bloodDebt>0){en??=nn(),lt(1e3,en[0],en[1],o.bloodDebt,0)&&(o.bloodDebt=0),++tn>90&&(tn=0,en=null);continue}let c=o.torn||h?.socket?r2:.0042;for(;o[i]>=c||s&&o[i]>1e-10;){let s=U++*2.39996,l=Math.sqrt(K())*n.channel*.76,d=Math.cos(s)*l,f=Math.sin(s)*l,p=-n.sac.y-n.sac.ry*.68,[m,h,g]=o.torn&&e<.35&&u.sweep(U>>2)||nn(),_=t===0&&v?v.take(m,h,Math.min(o[i],c)):-1,y=_>=0,b=p,x=d,S=f;if(y){let[e,t,n]=v.where(_);x=e,S=n,b=Math.min(.6,t)}if(r.map(x,-b,S,H),y)a.x.set(H,3*_),a.wake(_);else{if((_=a.add(H[0],H[1],H[2],t))<0)return;a.volume[_]=Math.min(o[i],c)}let C=Math.min(g,.1);Tt[3*_]=m+(K()-.5)*C,Tt[3*_+2]=h+(K()-.5)*C,a.held[_]=2,a.depth[_]=b,wt[3*_]=x,wt[3*_+2]=S,o[i]-=a.volume[_],t===2&&(a.body[_]=o.left>.03?.6:0)}}}function rn(e){if(!o.open||!n.volume||!a.count)return;let t=Math.max(.75,Et/(Math.PI*n.channel**2));r.map(0,0,0,te);let s=2*Math.PI*o.emitted/n.volume,c=o.torn?.96:.1,l=c*(-.8-.96*Math.sin(s*1.6+.32)),u=c*(.42*Math.cos(s*1.3)+.23);for(let s=0;s<a.count;s++){let c=s*3;if(a.held[s]===2){let i=a.depth[s]-=e*t,d=T2(-n.sac.y-n.sac.ry*.68,.04,i),f=wt[c]+(Tt[c]-wt[c])*d,p=wt[c+2]+(Tt[c+2]-wt[c+2])*d;if(a.kind[s]===2){let e=1.05+wt[c]*7,t=Math.min(n.channel*.84,o.orifice*.6);f+=d*Math.cos(e)*t,p+=d*Math.sin(e)*t}r.map(f,Math.min(0,-i),p,H),a.x[c]=H[0],a.x[c+1]=H[1]+Math.max(0,-i),a.x[c+2]=H[2],a.v[c+1]=t,a.kind[s]===0&&i<0&&(a.v[c]=t*l,a.v[c+2]=t*u);let m=-w(f,p);m>.12&&i<=m-.09?(a.held[s]=0,a.v[c]=a.v[c+1]=a.v[c+2]=0):i<=-.16&&(a.held[s]=0)}else if(Et>.02&&!a.held[s]&&!a.attached[s]){let r=a.x[c]-te[0],d=a.x[c+2]-te[2],f=a.x[c+1]-te[1],p=Math.max(0,f),m=((r-.42*p*l)**2+(d-.42*p*u)**2)/(4.5*n.channel**2)+p*p/.45;if(a.kind[s]===2&&o.bleed>0&&r*r+d*d<n.sac.rx**2){let e=a.x[c+1]-i.height(a.x[c],a.x[c+2]),t=Math.sqrt(r*r+d*d)||1e-6,l=Math.min(5,o.bleed/(.08*t))*T2(.48,.12,e)*T2(n.sac.rx,.74*n.sac.rx,t)*(1-a.clot[s]);if(l>.25){a.wake(s),a.v[c]=r/t*l,a.v[c+2]=d/t*l;continue}}if(a.kind[s]===0&&Et>.16&&p>.07){let t=T2(.07,.43,p)*T2(1.85,.85,Math.sqrt(r*r+d*d)),i=Math.min(2.1,p*1.9),o=Et*e*t/(Math.PI*(.61*n.scale)**2);a.x[c]+=o*(l*.64-.38*i),a.x[c+1]-=o*.3*i,a.x[c+2]+=o*u*.75,a.wake(s)}if(m<1){a.wake(s);let e=(1-m)*t/Math.sqrt(1+l**2+u**2);a.v[c+1]=Math.max(a.v[c+1],e);let n=e*T2(.03,.28,p);a.v[c]+=(n*l-a.v[c])*.78,a.v[c+2]+=(n*u-a.v[c+2])*.78}}}}let Q=a.track(new Float32Array(a.kind.length)),an=a.track(new Float32Array(a.kind.length)),on=a.track(new Uint8Array(a.kind.length)),sn=0;function cn(e){if(d.step(e),(sn+=e)<.05)return;let t=sn;sn=0;let n=!1;for(let e=0;e<a.count;e++){let r=3*e,o=a.kind[e];if(o===1||a.held[e]){on[e]=0;continue}let s=a.x[r+1]-i.height(a.x[r],a.x[r+2]);if(!(a.contact[e]&1||s<(a.attached[e]?.11:.14))){on[e]=0;continue}if(i.material(a.x[r],a.x[r+2],H),w(H[0],H[2])<-.03){if(on[e]=0,a.volume[e]>.0085*.1){let t=d.coat(H[0],H[2],a.volume[e]*.25,a.pigment[e],.12,a.clot[e]*.8,a.grime[e]);t&&a.drain(e,t)}continue}let c=H[0],l=H[2],u=o===2,f=(1-a.clot[e])*(u?1:.12+a.pigment[e]*.3),p=on[e]?Math.hypot(c-Q[e],l-an[e]):0;p>1.6&&(p=0);let m=p>.015?Math.min(.4,p*(u?.8:.35+.3*a.pigment[e]))*(1-.7*a.clot[e]):0,h=Math.min(.5,.07*t*f+m);if(h>5e-4&&a.volume[e]>0){let t=a.clot[e]*.8,r=m?Math.max(1,Math.ceil(p/.07)):1,i=a.volume[e]*h/r,o=0;for(let n=1;n<=r;n++){let u=r>1?Q[e]+(c-Q[e])*n/r:c,f=r>1?an[e]+(l-an[e])*n/r:l;s>.1&&bv(u*9,f*9)<.5||(o+=d.add(u,f,i,a.pigment[e],.095,t,a.grime[e]))}a.drain(e,Math.min(a.volume[e],o)),a.volume[e]<.0085*.05&&(n=!0)}Q[e]=c,an[e]=l,on[e]=1}n&&a.remove((e,t,n,r)=>{if(a.volume[r]>=.0085*.05||a.kind[r]===1||a.held[r])return!1;i.material(e,n,H);let o=a.volume[r]-d.add(H[0],H[2],a.volume[r],a.pigment[r],.2,a.clot[r],a.grime[r]);return o>1e-9?(a.volume[r]=o,!1):!0})}let ln=s.x,un=s.z;function dn(e){let t=s,n=bb(t.x-ln,.3),r=bb(t.z-un,.3);ln=t.x,un=t.z;let a=t.type===`loop`;if(!t.down||!(t.reaction>.02)||!a&&t.type!==`fingers`||Math.hypot(n,r)<1e-4)return;i.material(t.x,t.z,H);let o=H[0],c=H[2],l=t.gap/2+cy*.8,u=t.yaw||0;d.wipe(o,c,a?sy.R+.3:l+1,n,r,e,!1,a?(e,t)=>Math.abs(Math.hypot(e-o,t-c)-sy.R)<.28:(e,t)=>{let[n,r]=ly(u,e-o,t-c);return Math.hypot(Math.abs(n)-l,r)<.95})}let fn=a.track(new Float32Array(a.kind.length)),pn=s.x,mn=s.z;function hn(e){let t=s,n=bb((t.x-pn)/e,24),r=bb((t.z-mn)/e,24);if(pn=t.x,mn=t.z,t.type!==`gauze`||!t.down)return;i.material(t.x,t.z,H);let o=H[0],c=H[2],[l,u]=d.wipe(o,c,2,n*e,r*e,e*(.4+.6*t.press),t.press>.3,(e,t)=>Math.abs(e-o)<2&&Math.abs(t-c)<2,(e,t,n,r)=>f.deposit(e-o,t-c,n,r));if(t.absorbed+=l,t.absorbedBlood+=u,!a.count)return;let p=!1;for(let i=0;i<a.count;i++){let o=i*3,s=a.x[o],c=a.x[o+1],l=a.x[o+2];if(a.held[i]||Math.abs(s-t.x)>2||Math.abs(l-t.z)>2||c<t.y-.6)continue;let u=a.kind[i]===2;fn[i]+=e*(u?3.7:1.9)*(.62+.65*t.press),fn[i]>.34+.65*(i*.618%1)?(fn[i]=2,p=!0):Math.abs(n)+Math.abs(r)>.01&&(a.wake(i),a.v[o]=n*.72,a.v[o+2]=r*.72)}p&&a.remove((e,n,r,i)=>{if(fn[i]<2)return!1;t.absorbed+=a.volume[i],a.kind[i]===2&&(t.absorbedBlood+=a.volume[i]);let o=a.kind[i]===2?1:Math.max(0,Math.min(1,a.pigment[i]));return f.deposit(e-t.x,r-t.z,a.volume[i],o,0),!0})}let gn=0;function _n(e){if(!p||(gn+=e)<1/30)return;let t=Math.min(gn,.05);gn=0;let n=!1;for(let e=0;e<a.count;e++){if(a.kind[e]===1||a.held[e]||a.attached[e]||a.age[e]<.5||a.volume[e]<.00255)continue;let r=p.touched(a.x[3*e],a.x[3*e+1],a.x[3*e+2]);if(!r)continue;let i=Math.min(r.room,a.volume[e]*Math.min(1,2.5*t)),o=r.m.coat[r.k];if(!(i>1e-7))continue;let s=a.kind[e]===2?1:Math.max(0,Math.min(1,a.pigment[e]));r.m.red[r.k]=(r.m.red[r.k]*o+s*i)/(o+i),r.m.coat[r.k]=o+i,a.drain(e,i),a.volume[e]<.00255&&(n=!0)}n&&a.remove((e,t,n,r)=>{if(a.kind[r]===1||a.held[r]||a.attached[r]||a.volume[r]>=.00255)return!1;let i=p.touched(e,t,n);return i?(i.m.coat[i.k]+=a.volume[r],!0):!1})}function vn(){let e=K();return e<.75?{runny:.85+.15*K(),tone:.55+.45*K(),grime:-.1+.2*K()}:e<.9?{runny:.85,tone:.3,grime:.05*K()}:{runny:.9,tone:.8,grime:.45+.3*K()}}let yn=[],bn=[],xn=!1,Sn=0,Cn=[[0,.14,36,.36],[.3,.12,29,.22],[.6,.1,21,.13]];function wn(){xn=!0;let[e,t]=nn(),n=s.yaw||0,r=s.type===`fingers`?Math.atan2(Math.cos(n),Math.sin(n))+(K()<.5?Math.PI:0):K()*2*Math.PI,i=h?.22:1,a=h?.6:1;for(let[n,o,s,c]of Cn)bn.push({u:e,v:t,wait:n+.04*K(),time:o,age:0,owed:0,volume:c*i,speed:s*a*(.85+.3*K()),aim:r+(K()-.5)*.7,rise:.9+.25*K(),id:++Sn})}function Tn(e){for(let t=bn.length-1;t>=0;t--){let n=bn[t];if(n.wait>0){n.wait-=e;continue}let r=Math.min(e,n.time-n.age)/n.time;n.age+=e,n.owed+=n.volume*r;let s=0,c=0,l=0,u=0,d=[];for(;v&&n.owed>.0085*.4&&o.left>.0085;){let e=v.take(n.u,n.v,Math.min(n.owed,r2));if(e<0)break;let t=a.volume[e];s+=t,c+=t*a.runny[e],l+=t*a.tone[e],u+=t*a.grime[e],n.owed-=t,a.held[e]=9,d.push(e),o.left=Math.max(0,o.left-t),o.emitted+=t}if(d.length&&a.remove((e,t,n,r)=>a.held[r]===9),s>0){let e=Math.min(1,n.age/n.time),t=n.speed*(1-.45*e),r=n.aim+.16*Math.sin(e*7+n.id),a=Math.cos(n.rise)*t,o=i.sample(n.u,n.v,[0,0,0]);yn.push({x:o[0],y:o[1]+.08,z:o[2],volume:s,runny:c/s,tone:l/s,grime:u/s,jet:n.id,vx:Math.cos(r)*a,vy:Math.sin(n.rise)*t,vz:Math.sin(r)*a})}n.age>=n.time&&bn.splice(t,1)}}function En(e){for(let t=yn.length-1;t>=0;t--){let n=yn[t],r=n.y;n.vy-=260*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e;let i=l.solidAt(n.x,n.z);r<=i&&n.y>i&&(n.y=i-.02,n.vy=Math.min(0,n.vy),n.vx*=.4,n.vz*=.4);let s=L(n.x,n.z)+.09;if(n.vy<0&&n.y<=s){let e=Math.max(1,Math.round(n.volume/r2)),r=Math.hypot(n.vx,n.vz)||1;for(let t=0;t<e;t++){let i=(t-(e-1)/2)*.09,s=n.x+n.vx/r*i,c=n.z+n.vz/r*i,l=a.add(s,L(s,c)+.09,c,0);l<0?o.left+=n.volume/e:(a.volume[l]=n.volume/e,a.runny[l]=n.runny,a.tone[l]=n.tone,a.grime[l]=n.grime,a.tint(l))}yn.splice(t,1)}}}let er=0;function tr(){er=ne;let e=a.x,t=[];for(let n=0;n<a.count;n++){if(a.kind[n]!==0||a.held[n]||a.attached[n]||a.age[n]<1.2)continue;let r=0;for(let t=0;t<a.count&&r<3;t++)t!==n&&Math.abs(e[3*t]-e[3*n])<.34&&Math.abs(e[3*t+2]-e[3*n+2])<.34&&r++;i.material(e[3*n],e[3*n+2],H);let o=a.volume[n]<4e-4&&p.walled(H[0],H[2]);r>=3&&!o||e[3*n+1]-i.height(e[3*n],e[3*n+2])>.2||a.volume[n]>8e-4&&p.juicy(H[0],H[2])||s.down&&Math.hypot(e[3*n]-s.x,e[3*n+2]-s.z)<2||t.push(n)}if(!t.length)return;let n=new Set;for(let r of t){let t=i.material(e[3*r],e[3*r+2],H),o=a.volume[r];for(let e of[.35,.55,.8])o>1e-9&&(o-=d.add(t[0],t[2],o,.04,e,0,a.grime[r]));o<=1e-9?n.add(r):a.volume[r]=o}n.size&&a.remove((e,t,r,i)=>n.has(i))}let nr=0,rr=0,ir=new Float32Array(r.pos.length),ar=[],or=0,sr=0,cr=0,lr=()=>{let e=[s.type,s.down,s.x,s.z,Math.round(s.y*400),Math.round(s.gap*400),s.force,s.yaw],t=e.every((e,t)=>e===ar[t]);return e.forEach((e,t)=>{ar[t]=e}),t},ur=()=>or>30&&cr>30&&!p&&!_.inside&&!_.press&&(s.down||s.reaction<1e-4),dr=()=>{let e=r.pos,t=s.down?.0015:6e-4;for(let n=0;n<e.length;n++)if(Math.abs(e[n]-ir[n])>t)return!0;return!1},fr={immersed:ot,field:P,floorAt:L,syncField:ee,cavity:v,sunk:D,steep:function(e,t){return p?O(e,t):h?.socket?(i.material(e,t,E),Math.hypot(E[0]-h.u,E[2]-h.v)<1.3*h.socket):!1},opening:T,bedAt:w,filled:S,spec:n,tissue:r,grid:i,goo:a,les:o,tool:s,flying:yn,wounds:u,cutSwelling:de,sacSwelling:fe,smear:d,pad:f,coat:g,comedones:m,needle:_,blade:c,strings:A,tethers:Ee,bead:j,step:function(e){if(!(e>0))return;let t=Math.max(1,Math.min(3,Math.round(e*180))),c=e/t;cr=lr()?cr+1:0;let d=ur();sr=d?sr+1:0;let y=!d||sr>=4;y&&ir.set(r.pos);for(let f=0;f<t;f++){ne+=c,Ct(c);let b=n.volume?o.left/n.volume:1;if(r.setFill(n.volume?Math.min(1,b+.85*o.leaked/n.volume):b),d?y&&f===0&&(r.step(b,l.project,e*sr),i.update(),l.trim(),sr=0):(r.step(b,l.project,c),f===t-1&&(i.update(),l.trim())),h){if(h.hidden&&(o.open||o.torn)&&!_.inside){let e=o.lanced&&!o.burst&&!o.torn,t=!o.lanced&&!o.burst&&!o.torn;t&&m.prick(h),(t||e&&!h.nick)&&m.pressed(h)&&(o.burst=!0),e&&h.nick&&!o.burst?m.nicked(h):(!e&&!t||o.burst)&&(m.reveal(h,!!o.burst),o.burst?o.torn=!0:u.seal(h.u,h.v,1.8*h.r))}if(o.plugged=!h.free,h.socket){let e=1-Math.max(0,Math.min(1,o.left/n.volume));h.settle+=(e-h.settle)*Math.min(1,c*3),(Math.abs(h.tear-rr)>.02||Math.abs(h.settle-nr)>.04)&&(rr=h.tear,nr=h.settle,a.stir())}}e4(c,ne,n,r,o,s,Z),St(c),yt(c),V.loose=o.open?T2(.05,.6,Et):0,o.torn&&!xn&&wn(),Tn(c),ut(c),we(c),J(c),Te(c),En(c),rn(c),v?.step(c),k(),p?m.step(c):f===t-1&&m?.step(e),g?.step(c),_n(c),hn(c),dn(c),cn(c),a.count&&a.step(c,V),p?.capture(a),p&&a.count&&ne-er>.25&&tr(),l.settled(),st(c)}f.settle(),ee(),y&&(or=dr()?0:or+1)},balance:function(){let e=p?.guts,t={inside:o.left+o.debt+o.bloodDebt+o.leaked+(e?.left??0),outside:0,tools:0,absorbed:s.absorbed,initial:n.volume+a.addedVolume+(e?.total??0),suppliedBlood:o.blood+M};for(let e of A)t.tools+=e.volume;for(let e of Ee)t.tools+=e.volume;t.tools+=j.volume;for(let e of u.holes)t.inside+=e.debt;for(let e of u.cuts)for(let n of e.owe)t.inside+=n||0;t.inside+=bt;for(let e of yn)t.outside+=e.volume;t.outside+=d.volume+(g?.volume??0)+(p?.coatVolume??0)+(p?.pooled??0)+(p?.welled??0);for(let e=0;e<a.count;e++)a.held[e]!==3&&(t[a.held[e]===2?`inside`:a.attached[e]?`tools`:`outside`]+=a.volume[e]);return t},ceiling:l.ceiling,solid:l.solidAt,gravity:V.gravity,get time(){return ne},HALF:$,get dozing(){return ur()}};return fr}var Sb=e=>Math.min(1,Math.max(0,e)),Cb=(e,t,n)=>e+(t-e)*n;function wb(e=_0?1536:2e3){let t=u4(),n=f4(t),r=n.noise,i=new Uint8ClampedArray(e*e*4),a=new Uint8ClampedArray(e*e*4),o=new Float32Array(e*e),s=2*$/e;for(let c=0;c<e;c++)for(let l=0;l<e;l++){let u=l*s-($-7),d=c*s-($-7),f=c*e+l,p=4*f,{hue:m,blush:h,patches:g,fine:_,furrow:v,net:y,d1:b,edge:x}=n.at(u,d),S=t()-.5,C=r(u*.86-1,d*.86+41)+.65*g+.35*_,w=n.creases(u,d),T=Sb(.6+1.5*r(u*2.6+5,d*2.6)),E=Sb(x/.55),D=E*(2-E),O=y*T,k=_*9+S*7+5*g-3*v-1.5*O-1.5*w+5*D-3+3*Sb(.45-b),A=15*m+10*h+6*r(u*7,d*7),j=.55*r(u*1.1+31,d*1.1)+.3*r(u*2.7,d*2.7+13)+.18*r(u*8,d*8+29),M=Sb((r(u*10.5+3,d*10.5+7)-.17)*5)*Sb(.6+1.6*h),N=Sb((r(u*4.1+50,d*4.1)-.3)*7);i[p]=207+k+A*.44+2*M-3*j-6*N-O,i[p+1]=148+k+A+16*g-17*j-12*M-9*N-3*O,i[p+2]=129+k+A*.88+13*g-12*j-8*M-14*N-2*O,i[p+3]=255*(.53+.66*C-.29*v-.14*O),o[f]=.015*D*(.55+.45*T)-.0034*v-.0028*O-.0041*w+.0024*Sb(.6-b)+.003*_+.0012*S+.0022*r(u*32,d*32)+.0011*r(u*63,d*63),a[p+3]=127+135*h+100*g+46*_}(function(e,t,n){let r=e/(2*$);function i(a,o,s,c,l,u){for(let d=0;d<c;d++){s+=(n()-.5)*.85,a+=.022*Math.cos(s),o+=.022*Math.sin(s);let f=(.038+.035*l)*r,p=r*a,m=r*o,h=.095*l*Math.sin((d+.5)/c*Math.PI);for(let n=Math.max(0,Math.floor(m-f));n<=Math.min(m+f,e-1);n++)for(let r=Math.max(0,Math.floor(p-f));r<=Math.min(p+f,e-1);r++){let i=((r-p)**2+(n-m)**2)/(f*f);if(i>=1)continue;let a=(1-i)**3*h,o=(n*e+r)*4;t[o]+=a*3,t[o+1]-=a*52,t[o+2]-=a*37}u&&n()<.025&&i(a,o,s+(n()<.5?-1:1),25+n()*28,l*.56,!1)}}for(let e=0;e<(_0?75:117);e++){let t=n()*6.2832,r=e<18?.55+1.7*n():1.9+($-1.2)*n();i($+r*Math.cos(t),$+r*Math.sin(t),t+n()*2-1,50+n()*90,.42+.58*n(),!0)}})(e,i,t);let l=[],u=[];for(let n=0;n<(_0?1020:1724);n++){let n=(t()*2-1)*$,c=(t()*2-1)*$,d=.032+.09*t()**2.3;if(n*n+c*c<.75||l.some(e=>(e.x-n)**2+(e.z-c)**2<(e.r+d+.12)**2))continue;l.push({x:n,z:c,r:d});let f=t()*6.2832,p=Math.cos(f),m=Math.sin(f),h=.66+.38*t(),g=t()>.73,_=.32+.61*t();!g&&t()<.29&&u.push({x:n,z:c,length:.26+t()**2*1.13,angle:.46+.6*r(n,c)+(t()-.5)*1.65,seed:t()});let v=d/s,y=(n+$)/s,b=(c+$)/s;for(let t=Math.max(0,Math.floor(b-2.3*v));t<=Math.min(e-1,b+2.3*v);t++)for(let n=Math.max(0,Math.floor(y-2.3*v));n<=Math.min(e-1,y+2.3*v);n++){let s=(n-y)/v,c=(t-b)/v,l=s*p+c*m,u=(c*p-s*m)/h,f=Math.sqrt(l*l+u*u)+.1*r(n*.16,t*.16);if(f>2.2)continue;let x=t*e+n,S=4*x,C=Sb(1.18-f)**1.4,w=Sb(1-((f-1.19)*1.32)**2)**2,T=g?Sb(1.55-3.6*((l-.11)**2+(u+.08)**2)):0,E=d*(C*.68-T*.34);o[x]+=d*.064*w-E,a[S+2]=Sb(E/.085)*255;let D=Sb((.55-f)*3.2),O=w*(6-2*u),k=_*(d>.085?.8:.5)*(.3*C+.55*D);i[S]=Cb(i[S]-92*k+O,196+22*_,T*.62),i[S+1]=Cb(i[S+1]-104*k+O,158+24*_,T*.62),i[S+2]=Cb(i[S+2]-92*k+O,118+26*_,T*.62),i[S+3]+=70*w-165*C+190*T}}for(let n=0;n<(_0?260:360);n++){let a=t()*6.2832,c=(n<120?1+t()*1.6:1+t()*(_0?7:9.4))/s,l=e/2+c*Math.cos(a),u=e/2+c*Math.sin(a),d=(.025+.079*t()**2)/s,f=t()*6.2832,p=Math.cos(f),m=Math.sin(f),h=.29+.68*t();for(let t=Math.max(0,Math.floor(u-d));t<=Math.min(e-1,u+d);t++)for(let n=Math.max(0,Math.floor(l-d));n<=Math.min(e-1,l+d);n++){let a=((n-l)*p+(t-u)*m)/d,s=((n-l)*m-(t-u)*p)/d,c=a*a+3.1*s*s+r(n*.41,t*.41)*.62,f=.38*h*Sb((1-c)*4)*(.51+.46*a),g=t*e+n,_=4*g;o[g]+=.016*f,i[_]+=30*f,i[_+1]+=40*f,i[_+2]+=20*f,i[_+3]*=1-f}}let d=u4(9931);for(let e=0;e<(_0?330:558);e++){let e=(d()*2-1)*$,t=(d()*2-1)*$;e*e+t*t<.9||u.push({x:e,z:t,length:.14+d()**2*.34,angle:.5+.7*r(e,t)+(d()-.5)*1.3,seed:d(),fine:!0})}for(let t=0;t<o.length;t++){let n=127/(2*s);a[4*t]=128-n*((o[t+1]??0)-(o[t-1]??0)),a[4*t+1]=128-n*((o[t+e]??0)-(o[t-e]??0))}function f(t){let n=new is(new Uint8Array(t.buffer),e,e);return n.magFilter=c,n.minFilter=1008,n.generateMipmaps=!0,n.anisotropy=2,n.needsUpdate=!0,n}let p=f(i),m=f(a);return p.colorSpace=et,{map:p,normalMap:m,roots:u}}var Tb=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7],Eb=Array.from({length:256},(e,t)=>{let n=[];for(let e=0;e<Tb.length;e+=2)(t>>Tb[e]&1)!=(t>>Tb[e+1]&1)&&n.push(Tb[e],Tb[e+1]);return n}),e8=32,t8=[1,.95,.8,.55,.28,0],n8=94+8*t8.length,r8=n8*33+24e3,i8=_0?256:336,a8=Float64Array.from({length:33},(e,t)=>t%e8/e8*2*Math.PI),o8=a8.map(Math.cos),s8=a8.map(Math.sin),c8=a8.map(e=>Math.max(0,Math.cos(e-(Math.sin(e)>0?.8:-.8)))**24),l8=a8.map(e=>Math.max(0,Math.cos(4*e+.4))**6),u8=(e,t,n)=>Math.max(t,Math.min(n,e)),d8=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function f8(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return(d8(n,r)*(1-o)+d8(n+1,r)*o)*(1-s)+(d8(n,r+1)*(1-o)+d8(n+1,r+1)*o)*s}var p8=[1.8,1.58,1.4,1.25,1.13,1.05,1],m8=2+p8.length,h8=m8+Sv.length-2,g8=m8+4,_8=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),v8=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function y8(e,t){let n=e-1,r=oy(e,t),i=new Set(r),a=new Map;for(let t of r){let r=t%n,o=t/n|0,s=o*e+r,c=s+1,l=s+e,u=l+1;o!==0&&i.has(t-n)||a.set(s,c),r!==n-1&&i.has(t+1)||a.set(c,u),o!==n-1&&i.has(t+n)||a.set(u,l),r!==0&&i.has(t-1)||a.set(l,s)}let o=[],s=a.keys().next().value;for(let e=s;o.length<2*a.size;e=a.get(e))o.push([e,e],[e,a.get(e)]);return{cells:r,loop:o}}function b8(e,t){let n={value:new ci(.6,.5,.3)},r=new hu({vertexColors:!0,roughness:.62,specularIntensity:.55,envMapIntensity:.2,side:2}),i=`
      // Хеш без синуса: от синуса на больших числах идут муаровые полосы.
      float fleck(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
      float grit(vec3 p) {
        vec3 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.0-15.0)+10.0);
        return mix(mix(mix(fleck(i), fleck(i+vec3(1,0,0)), f.x), mix(fleck(i+vec3(0,1,0)), fleck(i+vec3(1,1,0)), f.x), f.y),
          mix(mix(fleck(i+vec3(0,0,1)), fleck(i+vec3(1,0,1)), f.x), mix(fleck(i+vec3(0,1,1)), fleck(i+vec3(1,1,1)), f.x), f.y), f.z);
      }
      // Светлое сало — восковое, тёмный роговой слой — сухой.
      float waxOf(vec3 c) { return smoothstep(0.03, 0.2, dot(c, vec3(0.3, 0.6, 0.1))); }
      // Координаты на боку пробки: по кругу (k) и вдоль (along). Берётся только
      // направление от оси: само место в веществе внутри частиц неровное, и
      // волокна по нему рассыпаются в пятна.
      vec3 flank(vec3 g, float seed, float k, float along) { return vec3(g.xz / (length(g.xz) + 0.0001) * k + seed, g.y * along).xzy; }`,a=e=>`#include <begin_vertex>
        float groove = grit(flank(grain.xyz, gash.w, 4.0, 2.5)) - 0.5;
        float layer = grit(flank(grain.xyz, gash.w, 1.2, 13.0) + 9.0) - 0.5;
        float crust = grit(grain.xyz * 17.0 + 27.0) - 0.5;
        transformed += ${e} * mix(crust * 0.034, groove * 0.028 + layer * 0.014, waxOf(color.rgb)) * (1.0 - smoothstep(0.0, 0.1, sebum));`,o=new gu({side:2});o.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 grain; attribute vec4 gash; attribute vec3 color; attribute float sebum;
      ${i}`).replace(`#include <begin_vertex>`,a(`normal`))},r.onBeforeCompile=e=>{e.uniforms.uSebum=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 grain; attribute vec4 gash; attribute float sebum; attribute float under; varying vec3 vGrain; varying float vTorn; varying vec4 vGash; varying float vSebum; varying float vUnder;
      ${i}`).replace(`#include <begin_vertex>`,a(`objectNormal`)+`
vGrain = grain.xyz; vTorn = grain.w; vGash = gash; vSebum = sebum; vUnder = under;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vGrain; varying float vTorn; varying vec4 vGash; varying float vSebum; varying float vUnder;
      uniform vec3 uSebum;
      ${i}
      const mat3 TILT = mat3(0.00, 0.80, 0.60, -0.80, 0.36, -0.48, -0.60, -0.48, 0.64);`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 at = TILT * vGrain;
        // Мелкий слой гаснет, когда его зерно становится меньше пикселя.
        float near = clamp(1.6 - 34.0 * length(fwidth(vGrain)), 0.0, 1.0);
        float patchy = grit(at * 11.0 + 3.0), rough = mix(0.5, grit(TILT * at * 27.0 + 7.0), near);
        float wax = waxOf(vColor.rgb) * (1.0 - vTorn);
        diffuseColor.rgb *= mix(0.82 + 0.2 * patchy + 0.18 * rough, 0.93 + 0.1 * patchy + 0.04 * rough, wax);
        // Волокна вдоль пробки и тонкие кольца наслоений поперёк.
        vec3 alongAt = flank(vGrain, vGash.w, 9.0, 4.0), ringAt = flank(vGrain, vGash.w, 1.5, 30.0) + 29.0;
        float fibre = mix(0.5, grit(alongAt), clamp(1.6 - 1.1 * length(fwidth(alongAt)), 0.0, 1.0));
        float rings = mix(0.5, grit(ringAt), clamp(1.6 - 1.1 * length(fwidth(ringAt)), 0.0, 1.0));
        // У самой оси (торцы и смятое до сердцевины) направление от неё крутится
        // в узор: там волокон нет.
        fibre = mix(0.5, fibre, smoothstep(0.015, 0.06, length(vGrain.xz)));
        diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(0.89, 0.83, 0.7), vec3(1.08, 1.07, 1.05), smoothstep(0.2, 0.8, fibre)) * (0.93 + 0.14 * rings), wax);
        // Вблизи шляпка сложена из ороговевших чешуек: тёмные пластинки,
        // янтарные швы между ними и редкие крупинки сала.
        float horny = near * (1.0 - vGash.z) * (1.0 - vTorn) * (1.0 - wax);
        float seam = (1.0 - smoothstep(0.0, 0.17, abs(grit(at * 12.0 + 61.0) + 0.45 * (grit(TILT * at * 25.0 + 67.0) - 0.5) - 0.5))) * horny;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.35 + vec3(0.012, 0.006, 0.0015), seam * 0.6);
        diffuseColor.rgb += vec3(0.034, 0.022, 0.008) * smoothstep(0.72, 0.9, grit(at * 22.0 + 2.0)) * horny;
        // Крупинки корки: сухие светлые и совсем чёрные.
        float speck = grit(TILT * at * 55.0 + 71.0), fine = horny * clamp(1.6 - 60.0 * length(fwidth(vGrain)), 0.0, 1.0);
        diffuseColor.rgb *= 1.0 - 0.45 * fine * smoothstep(0.6, 0.8, 1.0 - speck);
        diffuseColor.rgb += vec3(0.028, 0.019, 0.01) * fine * smoothstep(0.68, 0.84, speck);
        // Обрыв: сырое сало крупинками — светлые творожистые зёрна и тёмные
        // щербинки между ними.
        float curd = grit(at * 23.0 + 5.0), grain = mix(0.5, grit(TILT * at * 47.0 + 13.0), near);
        vec3 torn = diffuseColor.rgb * (0.45 + 0.75 * smoothstep(0.25, 0.75, curd) + 0.45 * grain);
        torn += vec3(0.2, 0.15, 0.06) * smoothstep(0.6, 0.82, grit(at * 31.0 + 11.0)) * grain;
        diffuseColor.rgb = mix(diffuseColor.rgb, torn, vTorn);
        // Восковые пятна ороговевшего сала.
        diffuseColor.rgb += vec3(0.022, 0.012, 0.003) * smoothstep(0.5, 0.85, grit(at * 19.0 + 19.0)) * (0.4 + 1.2 * rough);
        // Жёлтое сало под холодным небом уходит в болотный: ему теплее.
        diffuseColor.rgb *= mix(mix(vec3(1.0), vec3(1.06, 0.98, 0.92), wax), vec3(1.14, 0.94, 0.86), vGash.z);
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
roughnessFactor = mix(mix(0.66 + 0.3 * patchy + 0.1 * seam, 0.3 + 0.2 * fibre, wax), 0.3 + 0.4 * curd, vTorn) * mix(1.0, 0.8, vGash.z);
roughnessFactor = mix(roughnessFactor, 0.16, gloss);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3(0.11, 0.07, 0.035) * wax * (1.0 - wetted);`).replace(`#include <opaque_fragment>`,`outgoingLight *= 1.0 - vUnder * vUnder * vec3(0.34, 0.52, 0.56);
#include <opaque_fragment>`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        // На воске неровность вытянута вдоль пробки, на роге — крупинками.
        // Смешиваются сами неровности: смесь их координат давала муар.
        vec3 hornAt = TILT * vGrain * 30.0, waxAt = flank(vGrain, vGash.w, 8.0, 7.0);
        vec3 horn = vec3(grit(hornAt), grit(hornAt + 31.7), grit(hornAt + 57.3)) - 0.5;
        vec3 oily = vec3(grit(waxAt), grit(waxAt + 31.7), grit(waxAt + 57.3)) - 0.5;
        vec3 crumb = mix(horn * 1.5, oily * 0.55, wax);
        float crumbNear = clamp(1.6 - 26.0 * length(fwidth(vGrain)), 0.0, 1.0);
        vec3 lumpAt = TILT * vGrain * 17.0;
        vec3 lumps = vec3(grit(lumpAt + 3.1), grit(lumpAt + 71.9), grit(lumpAt + 13.3)) - 0.5;
        normal = normalize(normal + mat3(viewMatrix) * (crumb * mix(0.42, 0.7, vTorn) + lumps * 0.8 * vTorn) * crumbNear * (1.0 - 0.85 * wetted));`)};let s=t=>(t.frustumCulled=!1,t.visible=!1,t.receiveShadow=!0,e.add(t),t),l=new io,u=new io,d=new io,f=null,p=null,m=null,h=[],g=null,_=null,v=function(){let e=new Float32Array(1),t=new Float32Array(1),n=new Int32Array(1),r=new Int32Array(1),i=new Float32Array(9),a=new Float32Array(6),o=0,s={vertices:0,indices:0},c=e=>{o=e,s.position=new Float32Array(3*e),s.normal=new Float32Array(3*e),s.color=new Float32Array(3*e),s.grain=new Float32Array(4*e),s.gash=new Float32Array(4*e),s.along=new Float32Array(e),s.group=new Uint16Array(e),s.index=new Uint32Array(18*e)};c(4096);function l(c,l,u,d){let f=c.d,p=1.4*f,m=p*p,h=c.x,g=1e9,_=1e9,v=1e9,y=-1e9,b=-1e9,x=-1e9;for(let e of l)g=Math.min(g,h[3*e]),_=Math.min(_,h[3*e+1]),v=Math.min(v,h[3*e+2]),y=Math.max(y,h[3*e]),b=Math.max(b,h[3*e+1]),x=Math.max(x,h[3*e+2]);let S=.6*f,C,w,T;for(;C=Math.ceil((y-g+2*p)/S)+3,w=Math.ceil((b-_+2*p)/S)+3,T=Math.ceil((x-v+2*p)/S)+3,!(C*w*T<=6e5);)S*=1.25;g-=p+S,_-=p+S,v-=p+S;let E=C*w*T,D=C*w;if(e.length<E){let i=Math.ceil(E*1.4);e=new Float32Array(i),t=new Float32Array(i),n=new Int32Array(i),r=new Int32Array(i),a=new Float32Array(6*i)}e.fill(0,0,E),t.fill(0,0,E),a.fill(0,0,6*E);let O=l.weight||1;i.length<9*l.length&&(i=new Float32Array(18*l.length));for(let r=0;r<l.length;r++){let o=l[r],s=Math.min(1,c.torn[o]),u=d(o),f=r*9;for(let e=0;e<3;e++)i[f+e]=c.color[3*o+e]+(u[e]-c.color[3*o+e])*s*.7;i[f+3]=c.a[o],i[f+4]=c.s[o],i[f+5]=c.b[o],i[f+6]=s,i[f+7]=+!!c.open[o],i[f+8]=c.open[o]?c.across[o]:0;let y=h[3*o]-g,b=h[3*o+1]-_,x=h[3*o+2]-v;for(let r=Math.ceil((x-p)/S);r<=(x+p)/S;r++){let o=r*S-x;for(let s=Math.ceil((b-p)/S);s<=(b+p)/S;s++){let c=s*S-b,l=o*o+c*c;if(l>=m)continue;let u=Math.ceil((y-p)/S),d=r*D+s*C+u;for(;u<=(y+p)/S;u++,d++){let r=u*S-y,o=1-(l+r*r)/m;if(o<=0)continue;let s=o*o*o*O;e[d]+=s;let c=6*d;a[c]+=s*i[f+3],a[c+1]+=s*i[f+4],a[c+2]+=s*i[f+5],a[c+3]+=s*i[f],a[c+4]+=s*i[f+1],a[c+5]+=s*i[f+2],s>t[d]&&(t[d]=s,n[d]=f)}}}}r.fill(-1,0,E);let k=[0,1,C,C+1,D,D+1,D+C,D+C+1],A=(e,t,n,r,i)=>{if(e<0||t<0||n<0||r<0)return;let a=s.index,o=s.indices;i?(a[o++]=e,a[o++]=n,a[o++]=t,a[o++]=t,a[o++]=n,a[o++]=r):(a[o++]=e,a[o++]=t,a[o++]=n,a[o++]=t,a[o++]=r,a[o++]=n),s.indices=o},j=new Float64Array(8),M=new Float64Array(9);for(let t=0;t<T-1;t++)for(let c=0;c<w-1;c++)for(let l=0;l<C-1;l++){let d=t*D+c*C+l,f=0;for(let t=0;t<8;t++)j[t]=e[d+k[t]],j[t]>.42&&(f|=1<<t);if(f===0||f===255||s.vertices>=o)continue;let p=0,m=0,h=0,y=0,b=Eb[f];for(let e=0;e<b.length;e+=2){let t=b[e],n=b[e+1],r=(.42-j[t])/(j[n]-j[t]);p+=(t&1)+r*((n&1)-(t&1)),m+=(t>>1&1)+r*((n>>1&1)-(t>>1&1)),h+=(t>>2)+r*((n>>2)-(t>>2)),y++}let x=0,w=0,T=0,E=0,O=0,N=0,P=0,F=0,I=0,L=0;M.fill(0);for(let e=0;e<8;e++){let t=d+k[e],r=j[e];if(w+=(e&1?1:-1)*r,T+=(e&2?1:-1)*r,E+=(e&4?1:-1)*r,!r)continue;x+=r;let o=6*t;O+=a[o],N+=a[o+1],P+=a[o+2],F+=a[o+3],I+=a[o+4],L+=a[o+5];let s=n[t];for(let e=0;e<9;e++)M[e]+=r*i[s+e]}let R=s.vertices,z=Math.hypot(w,T,E)||1;if(s.position[3*R]=g+(l+p/y)*S,s.position[3*R+1]=_+(c+m/y)*S,s.position[3*R+2]=v+(t+h/y)*S,s.normal[3*R]=-w/z,s.normal[3*R+1]=-T/z,s.normal[3*R+2]=-E/z,s.color[3*R]=F/x,s.color[3*R+1]=I/x,s.color[3*R+2]=L/x,s.grain[4*R]=O/x,s.grain[4*R+1]=N/x,s.grain[4*R+2]=P/x,s.grain[4*R+3]=M[6]/x,s.gash[4*R]=M[7]>0?M[8]/M[7]:1,s.gash[4*R+1]=Math.min(1,1.8*M[7]/x),s.along[R]=N/x,s.group[R]=u,r[d]=s.vertices++,!l||!c||!t)continue;let B=f&1,ee=!B;B!==(f>>1&1)&&A(r[d-C-D],r[d-D],r[d-C],r[d],ee),B!==(f>>2&1)&&A(r[d-1-D],r[d-1],r[d-D],r[d],ee),B!==(f>>4&1)&&A(r[d-1-C],r[d-C],r[d-1],r[d],ee)}}let u=new Float32Array(3),d=new Uint16Array(1);function f(e){let t=s.vertices,n=s.index;u.fill(0,0,3*t),d.fill(0,0,t);for(let t=0;t<s.indices;t+=3)for(let r=0;r<3;r++){let i=n[t+r],a=3*n[t+(r+1)%3];u[3*i]+=e[a],u[3*i+1]+=e[a+1],u[3*i+2]+=e[a+2],d[i]++}}return s.build=function(e,t,n){for(;;){s.vertices=0,s.indices=0;for(let r=0;r<t.length;r++)t[r].length&&l(e,t[r],r,n);if(s.vertices<o)break;c(2*o)}return function(){let e=s.vertices,t=s.position,n=s.normal;d.length<e&&(u=new Float32Array(3*o),d=new Uint16Array(o));for(let n of[.55,-.57,.55,-.57,.5]){f(t);for(let r=0;r<e;r++)if(d[r])for(let e=0;e<3;e++)t[3*r+e]+=n*(u[3*r+e]/d[r]-t[3*r+e])}for(let t=0;t<1;t++){f(n),f(n);for(let t=0;t<e;t++)if(d[t]){let e=3*t,r=n[e]+u[e]/d[t],i=n[e+1]+u[e+1]/d[t],a=n[e+2]+u[e+2]/d[t],o=Math.hypot(r,i,a)||1;n[e]=r/o,n[e+1]=i/o,n[e+2]=a/o}}}(),s},s.groups=function(e){let t=e.plug,n=e.pieces.filter(e=>!e.gone).map(e=>e.list),r=[];for(let e=0;e<t.n;e++)t.state[e]!==2&&t.owner[e]<0&&r.push(e);return r.length&&(r.weight=.7,n.push(r)),n},s}(),y=[[`position`,3],[`normal`,3],[`color`,3],[`grain`,4],[`gash`,4],[`sebum`,1],[`under`,1]];function b(e,t,n){if(e.userData.vertices>=t&&e.userData.indices>=n)return;let r=Math.ceil(t*1.6)+64,i=Math.ceil(n*1.6)+192;e.dispose();for(let[t,n]of y)e.setAttribute(t,new ga(new Float32Array(r*n),n).setUsage(ot));e.setIndex(new ga(new Uint32Array(i),1).setUsage(ot)),e.userData.vertices=r,e.userData.indices=i}let x=Array.from({length:14},()=>{let e=new io;e.userData={vertices:0,indices:0},b(e,1,3);let t=s(new ns(e,r));return t.castShadow=!0,t.customDepthMaterial=o,{mesh:t,stamp:-1}}),S=new Uint8Array(i8*i8),C=new is(S,i8,i8,k);C.magFilter=C.minFilter=c,C.needsUpdate=!0;function w(e,t,n,r,i){let a=.86*Math.min(1,1.9-(n-e.height(t,r))/i);if(a<=.02)return;e.material(t,r,D);let o=2*$/i8,s=D[0]+.2*i,c=D[2]-.1*i,l=.4*i,u=1.3*i+o,d=Math.min(i8-1,Math.ceil((s+u+$)/o)),f=Math.min(i8-1,Math.ceil((c+u+$)/o));for(let e=Math.max(0,Math.floor((c-u+$)/o));e<=f;e++)for(let t=Math.max(0,Math.floor((s-u+$)/o));t<=d;t++){let n=(t+.5)*o-$-s,r=(e+.5)*o-$-c,i=n*n+r*r;if(i>=u*u)continue;let d=Math.max(0,(Math.sqrt(i)-l)/(u-l)),f=255*a*(1-d)*(1-d);f>S[e*i8+t]&&(S[e*i8+t]=f)}}function T(e,t,n,r){let i=e.plug,a=e.pale?[.7,.55,.26]:e.old?[.1,.048,.014]:[.32,.2,.065],o=v.build(i,v.groups(e),t=>_8(e6(e.old,Math.min(1,i.s[t]/e.length+.2),e.pale),a,e.pale?.3:.75)),s=t.mesh.geometry,c=o.vertices,l=o.indices;b(s,c,l);let u=s.attributes.sebum.array;n?function(e,t,n,r){let i=e.pieces.filter(e=>!e.gone).map(e=>({s:e,f:b6(e,new Float32Array(e.x.length*3))})),a=(e,t,r)=>(2*n.thickness(e,t,r)+n.thickness(e,t,(r+1)%16)+n.thickness(e,t,(r+16-1)%16)+n.thickness(e,Math.max(0,t-1),r)+n.thickness(e,Math.min(e.n-1,t+1),r))/6;for(let n=0;n<t.vertices;n++){let o=i[t.group[n]];if(!o){r[n]=0;continue}let{s,f:c}=o,l=Math.max(0,Math.min(s.n-1,Math.round(t.along[n]/e.step)-s.from)),u=9*l,d=t.position[3*n]-s.x[3*l],f=t.position[3*n+1]-s.x[3*l+1],p=t.position[3*n+2]-s.x[3*l+2],m=(Math.atan2(d*c[u+6]+f*c[u+7]+p*c[u+8],d*c[u+3]+f*c[u+4]+p*c[u+5])/(2*Math.PI)+1)*16,h=Math.floor(m),g=m-h,_=a(s,l,h%16)*(1-g)+a(s,l,(h+1)%16)*g,v=.8*Math.max(0,_-.015);for(let e=0;e<3;e++)t.position[3*n+e]+=t.normal[3*n+e]*v;r[n]=Math.min(1,Math.max(0,(_-.002)/.045))}}(e,o,n,u):u.fill(0,0,c);for(let t=0;t<c;t++)o.gash[4*t+2]=+!!e.pale,o.gash[4*t+3]=e.seed;let d=s.attributes.under.array,f=o.position;if(!e.free&&A(e)<.7*e.r0)d.fill(0,0,c);else for(let t=0;t<c;t++)d[t]=Math.min(1,Math.max(0,1.1-(f[3*t+1]-r.height(f[3*t],f[3*t+2]))/e.r0));for(let[e,t]of y){let n=s.attributes[e];e!==`sebum`&&e!==`under`&&n.array.set(o[e].subarray(0,c*t)),n.clearUpdateRanges(),n.addUpdateRange(0,c*t),n.needsUpdate=!0}s.index.array.set(o.index.subarray(0,l)),s.index.clearUpdateRanges(),s.index.addUpdateRange(0,l),s.index.needsUpdate=!0,s.setDrawRange(0,l),t.mesh.visible=l>0}let E=[0,0,0],D=[0,0,0],O=[0,0,0],A=e=>e.free?0:Math.max(0,e.out-e.body.from*e.step),j=e=>e.lifted??v8(0,.18,A(e));function M(e,t,n){let r=e.r0+.12;for(let i=0;i<5;i++){let a=e.u+(i===1?r:i===2?-r:0),o=e.v+(i===3?r:i===4?-r:0);t.sample(a,o,D),n.set(D,3*i)}n[15]=ny(e),n[16]=e.depth,n[17]=j(e),n[20]=e.lip*.1;let i=e.free?0:3*Math.max(0,Math.min(e.body.n-1,Math.round((e.out+e.lift)/e.step-e.body.from)));return n[18]=e.free?0:e.body.x[i],n[19]=e.free?0:e.body.x[i+2],n}function N(e,t,n,r){let{position:i,normal:a,uv:o,raw:s}=g,c=i.array,l=e.loop.length,u=n.out,d=ny(t),f=j(t),p=.3*d*f,m=1-.05*f,h=t.free&&t.lifted?e.held:null,_=t.free?t.lifted||0:1;if(!t.free){let n=t.body,r=Math.max(0,Math.min(n.n-1,(t.out+t.lift)/t.step-n.from)),i=r|0,a=Math.min(n.n-1,i+1),o=r-i;h=e.held=[n.x[3*i]*(1-o)+n.x[3*a]*o,n.x[3*i+2]*(1-o)+n.x[3*a+2]*o]}for(let r=0;r<h8;r++)for(let i=0;i<l;i++){let a=e.first+r*l+i,f=3*a,[g,v]=e.loop[i];if(r===0){for(let e=0;e<3;e++)c[f+e]=(u[3*g+e]+u[3*v+e])/2;continue}let y=e.angle[i]-e.skew[i]*Math.max(0,1-(r-1)/4),b=Math.cos(y),x=Math.sin(y),S=e.edge[2*i],C=e.edge[2*i+1],w=Math.min(.8*d,.7*(Math.hypot(S-t.u,C-t.v)-d)),T,D,O=0,k=1,A=1;if(r<m8){k=p8[Math.max(0,r-2)];let e=d*m+w*(k-1)/.8;A=e,T=t.u+b*e,D=t.v+x*e,r===1&&(T=(T+S)/2,D=(D+C)/2,k=3),O=k<ry.reach?.006*(k===1)+iy(k)*d*t.lip:0}else{let[e,n]=(t.profile??Sv)[r-m8+1],i=1+.3*n*(bv(b*2.3+t.seed+r,x*2.3+t.seed)-.5),a=d*e*m*i;A=a,T=t.u+b*a,D=t.v+x*a;let o=ry.depth*d*t.lip;O=.006+o+n*Math.max(.02,t.depth-o)}n.sample(T,D,E);let j=k<2.2?Math.exp(-(((k-1.16)/.3)**2)):0,M=h&&r>1?_*(1-v8(1.04,1.6,k)):0;M>0&&(E[0]+=(h[0]+b*A-E[0])*M,E[2]+=(h[1]+x*A-E[2])*M),c[f]=E[0],c[f+1]=E[1]-O+p*j,c[f+2]=E[2],o.array[2*a]=T/(2*$)+.5,o.array[2*a+1]=D/(2*$)+.5,s.array[2*a+1]=Math.max(0,O-.006),s.array[2*a]=e.mark}let v=e.first+h8*l;n.sample(t.u,t.v,E),c[3*v]=E[0],c[3*v+1]=E[1]-.006-t.depth,c[3*v+2]=E[2],s.array[2*v+1]=t.depth,s.array[2*v]=e.mark;let y=v+1,b=a.array;b.fill(0,3*e.first,3*y);for(let t of[e.skin,e.wall])for(let e=0;e<t.length;e+=3){let n=3*t[e],r=3*t[e+1],i=3*t[e+2],a=c[r]-c[n],o=c[r+1]-c[n+1],s=c[r+2]-c[n+2],l=c[i]-c[n],u=c[i+1]-c[n+1],d=c[i+2]-c[n+2],f=o*d-s*u,p=s*l-a*d,m=a*u-o*l;for(let e of[n,r,i])b[e]+=f,b[e+1]+=p,b[e+2]+=m}for(let t=e.first;t<y;t++){let n=3*t;if(t<e.first+l){let[i,a]=e.loop[t-e.first];for(let e=0;e<3;e++)b[n+e]=r[3*i+e]+r[3*a+e]}let i=1/(Math.hypot(b[n],b[n+1],b[n+2])||1);b[n]*=i,b[n+1]*=i,b[n+2]*=i}for(let t of[i,a,o,s])t.addUpdateRange(e.first*t.itemSize,(y-e.first)*t.itemSize)}let P=new Float32Array(21),F=null,I=e=>e.hidden||e.socket>0,L=()=>F?.list.map(e=>e.hidden?1:e.socket?2:0).join(``)??``;return{load:function(e,n){for(let e of x)e.mesh.visible=!1,e.stamp=-1;S.fill(0),C.needsUpdate=!0,t.uPoreReach.value=0;for(let e of t.uPore.value)e.set(0,0,0,0);h=[],f&&(f.visible=p.visible=m.visible=!1),F=e.comedones,e.comedones&&function(e,t){let n=e.grid.M,r=n-1,i=2*$/r;h=[];let a=0;for(let t of e.comedones.list){let{cells:r,loop:o}=y8(n,t),s=o.length,c=new Float32Array(2*s),l=new Float32Array(s),u=new Float32Array(s+1);o.forEach(([e,t],r)=>{c[2*r]=(e%n+t%n)/2*i-$,c[2*r+1]=((e/n|0)+(t/n|0))/2*i-$});for(let e=1;e<=s;e++)u[e]=u[e-1]+Math.hypot(c[e%s*2]-c[2*e-2],c[e%s*2+1]-c[2*e-1]);let d=0,f=0;for(let e=0;e<s;e++){let n=Math.atan2(c[2*e+1]-t.v,c[2*e]-t.u)-2*Math.PI*u[e]/u[s];d+=Math.sin(n),f+=Math.cos(n)}let p=Math.atan2(d,f),m=new Float32Array(s);for(let e=0;e<s;e++){l[e]=p+2*Math.PI*u[e]/u[s];let n=l[e]-Math.atan2(c[2*e+1]-t.v,c[2*e]-t.u);m[e]=Math.atan2(Math.sin(n),Math.cos(n))}let g=[],_=[],v=[],y=a;for(let e=0;e<s;e+=2){let t=y+e,n=y+(e+2)%s,r=y+s+e,i=y+s+e+1,a=y+s+(e+2)%s;g.push(t,r,i,t,i,n,n,i,a)}for(let n=1;n+1<h8;n++)for(let r=0;r<s;r++){let i=y+n*s+r,a=y+n*s+(r+1)%s,o=t.span||e.spec.maggots,c=[i,i+s,a,a,i+s,a+s];(n+1<(t.span?m8:e.spec.maggots?m8+1:g8)?g:_).push(...c),!o&&n>=m8&&n+1<g8&&v.push(...c)}let b=y+h8*s;for(let e=0;e<s;e++)_.push(y+(h8-1)*s+e,b,y+(h8-1)*s+(e+1)%s);h.push({cells:r,loop:o,edge:c,angle:l,skew:m,first:y,skin:g,wall:_,fade:v,mark:e.spec.maggots?3:2,at:new Float32Array(21),stamp:!1}),a=b+1}let o=(e,t=Float32Array)=>new ga(new t(a*e),e).setUsage(ot);g={position:o(3),normal:o(3),uv:o(2),raw:o(2),blend:o(1)};for(let[t,n]of h.entries()){let r=e.comedones.list[t],i=n.loop.length,a=g.uv.array,o=g.raw.array;for(let e=0;e<i;e++)a[2*(n.first+e)]=n.edge[2*e]/(2*$)+.5,a[2*(n.first+e)+1]=n.edge[2*e+1]/(2*$)+.5;let s=n.first+h8*i;a[2*s]=r.u/(2*$)+.5,a[2*s+1]=r.v/(2*$)+.5;for(let e=0;e<h8;e++)for(let t=0;t<i;t++)g.blend.array[n.first+e*i+t]=Math.max(0,(e-m8)/(g8-1-m8));for(let e=n.first;e<=s;e++)o[2*e]=n.mark}for(let[e,t]of[[l,{uv:`uv`,raw:`raw`}],[u,{uv:`raw`,skin:`uv`}],[d,{uv:`raw`,skin:`uv`,blend:`blend`}]]){e.dispose();for(let t of[`position`,`normal`])e.setAttribute(t,g[t]);for(let[n,r]of Object.entries(t))e.setAttribute(n,g[r])}f||(f=s(new ns(l,t.skin)),p=s(new ns(u,t.wall)),m=s(new ns(d,t.fade)),m.renderOrder=-1),_=null}(e,n)},update:function(e,r,i){let a=e.comedones;if(!a)return;let o=0,s=i.join()+`|`+L();if(s!==_){_=s;for(let[e,t]of[[l,`skin`],[u,`wall`],[d,`fade`]]){let n=h.flatMap((e,n)=>i.includes(n)||I(a.list[n])?[]:e[t]);e.setIndex(n.length?new _a(n,1):[])}f.visible=p.visible=m.visible=a.list.some((e,t)=>!I(e)&&!i.includes(t));for(let e of h)e.stamp=!1}for(let e of Object.values(g))e.clearUpdateRanges();let c=!1;for(let n=0;n<a.list.length;n++){let s=a.list[n],l=h[n];if(t.uPore.value[n].set(s.u,s.v,s.hidden||s.nicked||s.socket?0:ny(s),s.free?.5:1),o=Math.max(o,Math.hypot(s.u,s.v)+s.r*2.5+(e.spec.maggots?1.6:0)),I(s)||i.includes(n))continue;M(s,e.grid,P);let u=!l.stamp;for(let e=0;e<P.length&&!u;e++)u=Math.abs(P[e]-l.at[e])>.003;let d=e.grid.out,f=g.position.array;for(let e=0;e<l.loop.length&&!u;e+=2){let t=3*l.loop[e][0],n=3*(l.first+e);u=Math.abs(d[t]-f[n])+Math.abs(d[t+1]-f[n+1])+Math.abs(d[t+2]-f[n+2])>2e-4}u&&(l.at.set(P),l.stamp=!0,c=!0,N(l,s,e.grid,r))}if(c)for(let e of[`position`,`normal`,`uv`,`raw`])g[e].needsUpdate=!0;let v=!1;for(let t=0;t<x.length;t++){let r=x[t],i=a.list[t];if(!i?.plug||i.hidden){v||=r.stamp>=0,r.mesh.visible=!1,r.stamp=-1;continue}let o=e.coat&&i.pale?e.coat:null;(r.stamp!==i.plug.stamp||o&&r.wet!==o.version)&&(r.stamp>=0&&r.rest>0?r.rest--:(r.rest=1,r.stamp=i.plug.stamp,r.wet=o?.version,o&&(e.goo.pusColor(.35,O),n.value.setRGB(O[0],O[1]*.96,O[2]*.86)),T(i,r,o,e.grid),v=!0))}v&&function(e,t){S.fill(0);for(let n of e.list){let e=n.plug;if(e&&!n.hidden)for(let r=0;r<e.n;r+=2)e.state[r]===2||!n.free&&a3(e,n,r)>-.7*n.r0||w(t,e.x[3*r],e.x[3*r+1],e.x[3*r+2],n.r0)}C.needsUpdate=!0}(a,e.grid),t.uPoreReach.value=o},shade:C,materials:[r],get key(){return L()},get cells(){return h.flatMap((e,t)=>I(F.list[t])?[]:e.cells)}}}var x8=2*$,S8=4*x8/3,C8=_0?1792:2336,w8=(e,t=0,n=1)=>e<t?t:e>n?n:e,T8=(e,t,n)=>{let r=w8((n-e)/(t-e));return r*r*(3-2*r)},E8=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296};function ex(e,t,n,r,i){let a=Math.round(S8*n),o=e*a/S8,s=t*r,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=u*u*(3-2*u),p=d*d*(3-2*d),m=(c%a+a)%a,h=(m+1)%a,g=l+i*131;return(E8(m,g)*(1-f)+E8(h,g)*f)*(1-p)+(E8(m,g+1)*(1-f)+E8(h,g+1)*f)*p}var tx={near:0,next:0,id:0};function nx(){let e=[];for(let t=0;t<(_0?120:156);t++){let n=E8(t,11);e.push({x:E8(t,1)*S8,y:.14+1.9*n*n,r:.01+.035*E8(t,3)**2,run:E8(t,5)<.2?.08+.4*E8(t,7)**2:0,sway:E8(t,9)*6.28})}return e}var rx={wide:.46},ix=(e,t,n)=>Math.max(t,Math.min(n,e)),ax=.012,ox=.034,sx=_0?448:576,cx=`
  vec3 lensLamp(vec3 n, vec3 eye, float gloss) {
    vec3 r = reflect(-eye, n);
    vec2 q = r.xy - vec2(-0.38,0.39);
    vec2 b = r.xy - vec2(0.30,0.53);
    float k = 0.64 + gloss*1.9;
    float a = exp(-dot(q,q*vec2(23.0,145.0))*k);
    float e = exp(-dot(b,b*vec2(95.0,21.0))*k);
    return vec3(1.0,0.98,0.94) * max(0.0,r.z) * (a+e*0.72) * gloss * gloss;
  }`,lx=e=>{let t=(v0-1).toFixed(1);return`float dimpleNode(vec2 i) { return textureLod(${e}, i / ${t}, 0.0).b; }
    float dimple(vec2 at) {
      vec2 g = at * ${t}, i = floor(g), f = g - i;
      // Выход из функции один: на ранний return компилятор Direct3D ругается.
      bool upper = f.x + f.y >= 1.0;
      vec2 o = i + (upper ? vec2(1.0) : vec2(0.0)), w = upper ? 1.0 - f : f;
      float s = upper ? -1.0 : 1.0, a = dimpleNode(o);
      return a + (dimpleNode(o + vec2(s, 0.0)) - a) * w.x + (dimpleNode(o + vec2(0.0, s)) - a) * w.y;
    }`};function ux(e,t,n=!1){let r=new hu({roughness:.42,specularIntensity:.42,envMapIntensity:.16,side:2});return n&&(Object.assign(r,{transparent:!0,depthWrite:!1,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),r.defines.FADE=``,n===`ring`&&(r.defines.FADE_RING=``)),r.onBeforeCompile=n=>{Object.assign(n.uniforms,{uSkin:{value:e},uNeedle:t.uNeedle,uPore:t.uPore,uPoreReach:t.uPoreReach,uInner:t.uInner,uLid:t.uLid}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec2 skin; uniform sampler2D uSkin; uniform vec4 uNeedle;
      varying vec2 vCut, vSkin; varying vec3 vSpot;
      #ifdef FADE_RING
        attribute float blend; varying float vBlend;
      #endif
      ${lx(`uSkin`)}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        #ifdef FADE_RING
          vBlend = blend;
        #endif
        vCut = uv; vSpot = position; vSkin = (skin - 0.5) * ${(2*$).toFixed(1)};
        // У лунки комедона стенка начинается у самой кромки: там без подъёма.
        transformed.y += (uv.x < -1.5 ? 0.0 : 0.004) - 0.046 * dimple(skin);
        float near = max(0.0, 1.0 - length((skin - 0.5) * ${(2*$).toFixed(1)} - uNeedle.xy) / max(uNeedle.w, 0.01));
        transformed.y -= uNeedle.z * near * near;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec2 vCut, vSkin; varying vec3 vSpot;
      #ifdef FADE_RING
        varying float vBlend;
      #endif
      uniform sampler2D uInner; uniform vec3 uLid;
      float cell(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      float grain(vec3 p) {
        vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(mix(cell(i), cell(i+vec3(1,0,0)), f.x), mix(cell(i+vec3(0,1,0)), cell(i+vec3(1,1,0)), f.x), f.y),
          mix(mix(cell(i+vec3(0,0,1)), cell(i+vec3(1,0,1)), f.x), mix(cell(i+vec3(0,1,1)), cell(i+vec3(1,1,1)), f.x), f.y), f.z);
      }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        // Дно лунки в тени стенок всё равно видно: свет рассеивается в ткани.
        totalEmissiveRadiance += diffuseColor.rgb * mix(0.3 * step(1.5, vCut.x), 0.2, step(2.5, vCut.x));`).replace(`#include <color_fragment>`,`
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
        section = mix(section, vec3(0.8, 0.42, 0.34), bundle * 0.4);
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
        vec3 lining = mix(vec3(0.4, 0.035, 0.032), vec3(0.62, 0.13, 0.1), bumps);
        lining = mix(lining, vec3(0.84, 0.6, 0.36), smoothstep(0.58, 0.74, grain(bent * 6.0 + 31.0)) * 0.55);
        diffuseColor.rgb = mix(diffuseColor.rgb, lining * (1.0 - 0.3 * smoothstep(0.4, 1.2, depth)), sacWall);
        // У устья стенка цвета кожи и темнеет постепенно.
        vec3 wall = mix(vec3(0.55, 0.26, 0.2), vec3(0.34, 0.13, 0.095), smoothstep(0.05, 0.24, depth));
        wall = mix(wall, vec3(0.2, 0.072, 0.052), smoothstep(0.2, 0.6, depth)) * (0.82 + 0.36 * bumps);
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
          + blade * (0.01 * smoothstep(0.46, 0.7, lobe) * deepFat + 0.0015 * bundle + 0.002 * fine);
        // Налёт крови и гноя на стенках и дне: лежит пятнами и потёками, гуще в
        // глубине, у самой кромки тоньше.
        // Край налёта неровный: по плоской карте на стенке он вышел бы прямой чертой.
        vec2 stray = vec2(grain(vSpot * 8.0 + 3.0), grain(vSpot * 8.0 + 19.0)) - 0.5;
        vec4 stain = texture2D(uInner, (vSkin + 0.22 * stray) / ${(2*$).toFixed(1)} + 0.5);
        float blot = smoothstep(0.2, 0.75, grain(bent * vec3(9.0, 4.0, 9.0) + 27.0) + 0.3 * grain(vSpot * 31.0));
        float coated = stain.a * clamp(0.72 + 0.3 * blot + 0.15 * smoothstep(0.04, 0.3, depth), 0.0, 0.96) * smoothstep(0.004, 0.03, depth);
        // В опустевшей лунке комедона он лежит пятнами, между ними видна живая ткань.
        // Только в самой лунке: мазки в обычных порезах остаются как были.
        float socket = step(0.001, uLid.z) * (1.0 - smoothstep(uLid.z * 1.2, uLid.z * 1.6, length(vSkin - uLid.xy)));
        coated *= 1.0 - socket * (0.94 - 0.6 * smoothstep(0.58, 0.76, grain(bent * 11.0 + 5.0)));
        // Гной на стенках кремовый, как сам гной, кровь красная. Бурая муть и
        // прозелень мазка с кожи в ране читаются грязью: между двумя тонами —
        // розовато-рыжая смесь.
        vec3 gore = vec3(0.42, 0.022, 0.016) * mix(0.45, 1.0, smoothstep(0.05, 0.3, stain.r));
        float pussy = smoothstep(0.06, 0.5, stain.g);
        vec3 tone = mix(gore, vec3(0.88, 0.74, 0.46), pussy);
        // Гной держится на стенке сгустками, между ними красная ткань: сплошной
        // слой в тени раны выглядит бурой грязью.
        coated *= mix(1.0, 0.1 + 0.82 * smoothstep(0.45, 0.68, grain(bent * 7.0 + 91.0)), pussy);
        // Свежий срез лезвием показывает ткань: гной на нём почти не держится.
        coated *= 1.0 - 0.75 * blade * pussy;
        // Тонкий остаток просвечивает красным, и на дне щели он в полутени.
        tone *= mix(vec3(0.95, 0.7, 0.62), vec3(1.0), smoothstep(0.45, 0.95, coated)) * (1.0 - 0.24 * smoothstep(0.015, 0.08, depth));
        diffuseColor.rgb = mix(diffuseColor.rgb, tone * (0.85 + 0.3 * fine), coated);
        #ifdef FADE
          // Проступает из-под кожи с глубиной, неровно: у пореза сразу под
          // кромкой, у поры ниже её скруглённой губы.
          float from = mix(0.004, 0.05, step(1.5, vCut.x)), to = mix(0.08, 0.175, step(1.5, vCut.x));
          #ifdef FADE_RING
            diffuseColor.a = smoothstep(0.0, 1.0, vBlend + 0.3 * (grain(vSpot * 19.0) - 0.5) * (1.0 - step(1.0, vBlend)));
          #else
            diffuseColor.a = smoothstep(from, to, vCut.y + 0.03 * (grain(vSpot * 19.0) - 0.5));
          #endif
        #endif`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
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
        reflectedLight.directSpecular *= shaft * (1.0 - matte); reflectedLight.indirectSpecular *= shaft * (1.0 - matte);`)},r}function dx(e={value:0},t={value:new Z(.86,.74)}){let n=new hu({vertexColors:!0,roughness:.12,ior:1.42,transparent:!0,depthWrite:!0});return n.onBeforeCompile=n=>{n.uniforms.uMatte=e,n.uniforms.uHue=t,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 media; attribute vec4 rim; varying vec4 vMedia; varying vec2 vRim; varying vec3 vTilt; varying vec3 vLab;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMedia=media; vRim=rim.xy; vTilt=normalMatrix*vec3(rim.z,0.0,rim.w); vLab=position;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec4 vMedia; varying vec2 vRim; varying vec3 vTilt; varying vec3 vLab;
        uniform float uMatte;
        uniform vec2 uHue;
        ${cx}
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
        #endif`)},n}var fx={key:`nitrile`,patch(e){e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        vec3 cell = vSmear * 5.6 + 0.5 * vec3(folds, swell, grain);
        float stipple = smoothstep(0.46, 0.2, length(fract(cell) - 0.5)) * padArea * clamp(1.6 - 9.0 * length(fwidth(cell)), 0.0, 1.0);
        float rubber = 0.036 * swell + 0.006 * folds + 0.0018 * grain * (1.0 - padArea) + 0.0036 * dense * padArea - 0.02 * crease + 0.011 * stipple;
        // Растянутый на подушечке нитрил чуть светлее, в складке темнее.
        diffuseColor.rgb *= 1.0 + 0.13 * swell + 0.035 * grain + 0.07 * padArea - 0.1 * crease + 0.09 * stipple;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor + 0.04 + 0.16 * folds + 0.1 * grain + 0.1 * dense * padArea, 0.22, 0.8);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
          vec3 qx = cross(py, normal), qy = cross(normal, px);
          float area = dot(px, qx);
          normal = normalize(max(abs(area), 1e-10) * normal - sign(area) * (qx * dFdx(rubber) + qy * dFdy(rubber)));
        }`)}},px=new Q;function mx(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;px.copy(t),px[r]=0,px.normalize();let l=.5*o/(o+s),u=1-px.angleTo(e)/c;return Math.sign(px[n])===1?u*l:s/(o+s)+l+l*(1-u)}var hx=class e extends Ts{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new Q,c=new Q,l=new Q(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new Q,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=mx(m,c,`z`,`y`,i,n),f[a+1]=1-mx(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-mx(m,c,`z`,`y`,i,n),f[a+1]=1-mx(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-mx(m,c,`x`,`z`,i,e),f[a+1]=mx(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-mx(m,c,`x`,`z`,i,e),f[a+1]=1-mx(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-mx(m,c,`x`,`y`,i,e),f[a+1]=1-mx(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=mx(m,c,`x`,`y`,i,e),f[a+1]=1-mx(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},gx=(e,t,n)=>new Q(e,t,n),_x=gx(0,1,0);function vx(e){let t={uKnurl:{value:new Sn(...e??[0,1,0,0])}};return{key:`steel`,patch(e){Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSteel;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSteel = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vSteel; uniform vec4 uKnurl;
  float steelHash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float steelNoise(vec3 p) {
    vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(steelHash(i), steelHash(i + vec3(1,0,0)), f.x), mix(steelHash(i + vec3(0,1,0)), steelHash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(steelHash(i + vec3(0,0,1)), steelHash(i + vec3(1,0,1)), f.x), mix(steelHash(i + vec3(0,1,1)), steelHash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }`).replace(`#include <color_fragment>`,`#include <color_fragment>
          vec3 lines = vec3(vSteel.x * 38.0, vSteel.y * 0.9, vSteel.z * 38.0);
          float lineFade = clamp(1.6 - 0.9 * length(fwidth(lines.xz)), 0.0, 1.0);
          float brush = (steelNoise(lines) - 0.5) * lineFade, smudge = steelNoise(vSteel * vec3(2.6, 1.1, 2.6) + 4.0) - 0.5;
          // Насечка: ромбы по кругу или поперечные риски, высота 0…1.
          float inGrip = smoothstep(uKnurl.z - 0.08, uKnurl.z + 0.08, vSteel.y) * (1.0 - smoothstep(uKnurl.w - 0.08, uKnurl.w + 0.08, vSteel.y));
          float turn = atan(vSteel.z, vSteel.x) * uKnurl.x / 6.2831853, rise = vSteel.y / uKnurl.y;
          float ridge = uKnurl.x > 0.5
            ? 2.0 * min(abs(fract(turn + rise) - 0.5), abs(fract(turn - rise) - 0.5))
            : smoothstep(0.02, 0.45, abs(fract(rise) - 0.5));
          float gripFade = clamp(1.8 - 2.2 * fwidth(rise), 0.0, 1.0);
          float groove = inGrip * mix(0.45, 1.0 - ridge, gripFade);
          diffuseColor.rgb *= 1.0 + 0.04 * brush + 0.05 * smudge - 0.3 * groove;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
          roughnessFactor = clamp(roughnessFactor + 0.08 * brush + 0.1 * smudge + 0.22 * groove, 0.06, 0.85);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
          {
            float height = (uKnurl.x > 0.5 ? 0.035 : 0.014) * inGrip * ridge * gripFade + 0.0005 * brush;
            vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
            vec3 qx = cross(py, normal), qy = cross(normal, px);
            float area = dot(px, qx);
            normal = normalize(max(abs(area), 1e-10) * normal - sign(area) * (qx * dFdx(height) + qy * dFdy(height)));
          }`)}}}var yx=(e,t,n=40)=>new ns(new tu(e.map(([e,t])=>new Z(e,t)),n),t);function bx(e,t,n){return e.position.copy(t),e.quaternion.setFromUnitVectors(_x,n.clone().sub(t).normalize()),e}function xx(e,t,n,r){let i=new El(new Sc(e.map(([e,t])=>new Z(e,t))),{depth:t-2*n,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:4,curveSegments:16});return i.translate(0,0,-(t-2*n)/2),new ns(i,r)}function Sx(e,t,n=!1){let r=[],i=[],a=new Map;for(let t of e)for(let e of t){let o=n?e.map(e=>e.toFixed(6)).join()+(t[0][2]+t[1][2]+t[2][2]>0):r.length,s=a.get(o);s===void 0&&(s=r.length/3,r.push(...e),a.set(o,s)),i.push(s)}let o=new io;return o.setAttribute(`position`,new ya(r,3)),o.setIndex(i),o.computeVertexNormals(),new ns(o,t)}var Cx=(e,t,n)=>{let r=((e,t,n)=>Math.max(t,Math.min(n,e)))((n-e)/(t-e),0,1);return r*r*(3-2*r)};function wx(e=v0){let t=e-1,n={position:new Float32Array(6e5),normal:new Float32Array(6e5),uv:new Float32Array(4e5),raw:new Float32Array(4e5),index:new Uint32Array(w6),fade:new Uint32Array(w6),vertices:0,indices:0,rawStart:w6,rawIndices:0,fades:0},r=function(e,t){let n=e-1,r=n*2+1,i=2*$/(r-1),a=Math.ceil(2.4/i)+2,o=e=>(.5-e)*i,s=new Uint8Array(n*n),c=new Map,l=new Map,u=[],d=[],f=[],p=new Int32Array(r*r).fill(-1),m=0,h,g,_,v,y,b;function x(e){if(e<=m)return;m=Math.min(r*r,Math.ceil(e*1.5));let t=new Int32Array(m);h&&t.set(h),h=t,g=new Float32Array(m*a),_=new Int32Array(m*a),v=new Int8Array(m),y=new Uint8Array(m),b=new Int32Array(m*6)}x(4096);let S=new Float32Array(6e5),C=new Float32Array(6e5),w=new Float32Array(2e5),T=new Int32Array(2e5),E=new Float32Array(8e5),D=new Float32Array(2e5),O=new Float32Array(6e5),k=0,A=[],j=(e,t,n)=>{let r=1-T6(-n/(.6*e[t+3]||1e-6),0,1);return e[t+2]*(.66+.34*r*r)};function M(e,t,n,r,i){let a=e[t+3],o=e[t]+nv*T6(-r,0,a);return Math.max(Math.hypot(n-o,i-e[t+1])-j(e,t,r),-r-a)}function N(e,t,n){if(t)for(let r of t){if(e[r+10]!==4||n[1]<-e[r+3])continue;let t=n[1]>-.6*i,a=t?0:n[1],o=e[r]+nv*T6(-a,0,e[r+3]),s=n[0]-o,c=n[2]-e[r+1],l=Math.hypot(s,c),u=j(e,r,a);if(l<1e-6||Math.abs(l-u)>.8*i)continue;let d=s/l,f=c/l;n[0]=o+d*u,n[2]=e[r+1]+f*u,t&&(n[1]=-.0015);let p=.6*e[r+3]||1e-6,m=1-T6(-a/p,0,1),h=t?-.5*d:-d,g=t?.87:.68*e[r+2]*m/p,_=t?-.5*f:-f,v=1/Math.hypot(h,g,_);return F[0]=h*v,F[1]=g*v,F[2]=_*v,!0}return!1}function P(e,t){let n=t[1];if(n<-.75*e.depth)return;let r=t[0]-e.u,a=t[2]-e.v,o=Math.hypot(r,a),s=ny(e)*wv(T6(-n/e.depth,0,1),e.profile??Sv);o<1e-6||Math.abs(o-s)>.8*i||(t[0]=e.u+r*s/o,t[2]=e.v+a*s/o,n>-.6*i&&(t[1]=-.0015))}let F=[0,0,0];function I(e,t,n){if(!t)return!1;let r=n[0],a=n[1],o=n[2],s=a>-.6*i,c=1e9,l=0,u=0,d=0,f=0;for(let n of t){if(e[n+10]>0)continue;let t=e[n],i=e[n+1],p=e[n+5]-t,m=e[n+6]-i,h=T6(((r-t)*p+(o-i)*m)/(p*p+m*m||1e-9),0,1),g=r-t-p*h,_=o-i-m*h,v=Math.hypot(g,_),y=Math.max(e[n+2]+(e[n+7]-e[n+2])*h,fv),b=e[n+3]+(e[n+8]-e[n+3])*h,x=s?0:-a/(b||1e-6);if(x>.85)continue;let S=Math.sqrt(1-x*x*x*x),C=v-y*S;C<c&&(c=C,l=g,u=_,d=v,f=2*y*x*x*x/(b*S||1e-6))}if(Math.abs(c)>.8*i||d<1e-6)return!1;let p=l/d,m=u/d;n[0]=r-p*c,n[2]=o-m*c,s&&(n[1]=-.0015);let h=s?-.5*p:-p,g=s?.87:f,_=s?-.5*m:-m,v=1/Math.hypot(h,g,_);return F[0]=h*v,F[1]=g*v,F[2]=_*v,!0}let L=[0,0,0],R=new Float64Array(512),z=[0,0],B=new Float64Array(24);function ee(e,t,n,r,a){z[0]=e,z[1]=t;let o=.11,s=0;for(let c=r*6,l=c+6;c<l&&b[c];c++){let r=b[c]-1,l=a[r],u=a[r+1],d=a[r+5]-l,f=a[r+6]-u,p=((e-l)*d+(t-u)*f)/(d*d+f*f||1e-9);p=p<0?0:p>1?1:p;let m=e-l-d*p,h=t-u-f*p,g=Math.sqrt(m*m+h*h);if(g>=.11)continue;g<o&&(o=g);let _=a[r+2]+(a[r+7]-a[r+2])*p,v=a[r+3]+(a[r+8]-a[r+3])*p,y=_>.045?_:fv,x=pv(_),S=g<=y?g*x/y:x+(g-y)*(.11-x)/(.11-y);B[s]=g,B[s+1]=g>1e-6?(S/g-1)*T6((v+2*i+n)/i,0,1):0,B[s+2]=m,B[s+3]=h,s+=4}let c=0,l=0,u=0;for(let e=0;e<s;e+=4){let t=B[e]-o;if(t>.06)continue;let n=t<1e-4?1:Math.exp(-t/.015);c+=n*B[e+1]*B[e+2],l+=n*B[e+1]*B[e+3],u+=n}return u&&(z[0]+=c/u,z[1]+=l/u),z}let V=new Float32Array(8),te=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7];function H(e,t,n,r,i){if(D[e]=O[3*e]=O[3*e+1]=O[3*e+2]=0,!t)return;if(t.socket){let a=n-t.u,o=i-t.v,s=Math.hypot(a,o)||1e-6,c=T6((r+.5)/.25,0,1);D[e]=ty(t,s)*c;let l=function(e,t){let n=ey(e,t);return n>0&&n<1?-2*n*Ev(e)/(1.35*e.socket):0}(t,s)*c;O[3*e]=-l*a/s,O[3*e+2]=-l*o/s;return}let a=ny(t),o=n-t.u,s=i-t.v,c=Math.hypot(o,s)||1e-6,l=c/a,u=T6(1+r/(t.depth||1e-6),0,1),d=(t.lip??1)*u,f=iy(l);if(!(f*d>0))return;D[e]=f*a*d;let p=ay(l)*d;O[3*e]=-p*o/c,O[3*e+2]=-p*s/c,u<1&&(O[3*e+1]=-f*a*(t.lip??1)/(t.depth||1e-6))}let ne=0,U=w6,W=0;function re(e,n,r){if(ne+3>U-3)return;let a=3*e,o=3*n,s=3*r,c=S[o]-S[a],l=S[o+1]-S[a+1],u=S[o+2]-S[a+2],d=S[s]-S[a],f=S[s+1]-S[a+1],p=S[s+2]-S[a+2];if((l*p-u*f)*(C[a]+C[o]+C[s])+(u*d-c*p)*(C[a+1]+C[o+1]+C[s+1])+(c*f-l*d)*(C[a+2]+C[o+2]+C[s+2])<0){let e=n;n=r,r=e}let m=e=>t.raw[2*e]<-.5?1.6*i:t.raw[2*e]>1.5?.22:.12,h=Math.min(m(e),m(n),m(r)),g=e=>S[3*e+1]>-h;g(e)&&g(n)&&g(r)?(t.index[ne++]=e,t.index[ne++]=n,t.index[ne++]=r,h>2*i&&Math.min(S[3*e+1],S[3*n+1],S[3*r+1])<-.01&&(t.fade[W++]=e,t.fade[W++]=n,t.fade[W++]=r)):(U-=3,t.index[U]=e,t.index[U+1]=n,t.index[U+2]=r)}let G=(e,t,n,r)=>{e<0||t<0||n<0||r<0||(re(e,t,n),re(e,n,r))};return{rebuild:function(j){j.comedones||(u.length=0);let{list:B,count:re,SEG:K}=j.field.segments,ie=function(t,r,a,o){s.fill(0),c.clear();let p=2*$/n,m=(e,t,n,r,i,a)=>{let o=i-n,s=a-r,c=T6(((e-n)*o+(t-r)*s)/(o*o+s*s||1e-9),0,1);return Math.hypot(e-n-o*c,t-r-s*c)},{spec:h,wounds:g,les:_}=t,v=h.volume?h.sac:null,y=!!(v&&g.torn);for(let e=0;e<a;e+=o){let t=r[e],a=r[e+1],o=r[e+5],l=r[e+6],u=r[e+10],d=Math.max(r[e+2],r[e+7]),f=u<=0?Math.max(d+i,.11):u===4?d+3*i:d*1.55+.2+2*i,h=Math.max(0,Math.floor((Math.min(t,o)-f+$)/p)),g=Math.min(n-1,Math.floor((Math.max(t,o)+f+$)/p)),_=Math.max(0,Math.floor((Math.min(a,l)-f+$)/p)),b=Math.min(n-1,Math.floor((Math.max(a,l)+f+$)/p));for(let r=_;r<=b;r++)for(let i=h;i<=g;i++){if(m((i+.5)*p-$,(r+.5)*p-$,t,a,o,l)>f+.71*p)continue;let u=r*n+i;s[u]=1;let d=c.get(u);d||c.set(u,d=[]),d.push(e)}v&&Math.max(r[e+3],r[e+8])>-(v.y+v.ry)&&Math.hypot(t,a)<v.rx*1.2&&(y=!0)}let b=t.comedones?.list??[];if(v&&b.some(e=>e.socket&&!e.hidden)&&(y=!0),y&&_.cavity>.02){let e=v.rx*1.15;for(let t=0;t<n;t++)for(let r=0;r<n;r++)Math.hypot((r+.5)*p-$,(t+.5)*p-$)<e&&(s[t*n+r]=1)}l.clear(),f=[];for(let t=0;t<b.length;t++){let n=u[t]??=oy(e,b[t]);if(!b[t].hidden&&(b[t].socket||n.some(e=>s[e]))){for(let e of n)s[e]=1,l.set(e,b[t]);f.push(t)}}d=[];for(let e=0;e<s.length;e++)s[e]&&d.push(e);return y?v:null}(j,B,re,K);(function(){for(let e=0;e<k;e++)p[h[e]]=-1;k=0;for(let e of d){let t=e%n,i=e/n|0;for(let e=Math.max(0,i*2-1);e<=Math.min(r-1,i*2+2+1);e++)for(let n=Math.max(0,t*2-1);n<=Math.min(r-1,t*2+2+1);n++){let t=e*r+n;p[t]>=0||(k>=m&&x(k+1),p[t]=k,h[k++]=t)}}})(),function(e,t,s){let{spec:u,les:d}=e;for(let e=0;e<k;e++){let f=h[e]%r,p=h[e]/r|0,m=f*i-$,_=p*i-$,x=Math.min(n-1,p/2|0)*n+Math.min(n-1,f/2|0),S=c.get(x),C=l.get(x),w=((S?.length??0)+2)*4;R.length<w&&(R=new Float64Array(2*w));let T=0,E=0,D=1e9,O=0,k=0;if(A.length=0,S)for(let t of S){let n=s[t],r=s[t+1],a=s[t+5]-n,o=s[t+6]-r,c=s[t+10];if(c===4){A.push(t),E=Math.max(E,s[t+3]);let e=Math.hypot(m-n,_-r)-s[t+2];e<D&&(D=e,O=0);continue}let l=T6(((m-n)*a+(_-r)*o)/(a*a+o*o||1e-9),0,1),u=Math.hypot(m-n-a*l,_-r-o*l),d=s[t+2]+(s[t+7]-s[t+2])*l,f=s[t+3]+(s[t+8]-s[t+3])*l,p=c>=2,h=c<=0;if(h&&(d=Math.max(d,fv),u<.11+i&&k<6&&(b[e*6+k++]=t+1)),p?u*=.8+.4*bv(m*17+3,_*17):h||(d*=.65+.9*bv(m*14+2,_*14+7)),u>d*1.6+2*i)continue;let g=T++*4;R[g]=u,R[g+1]=d,R[g+2]=f,R[g+3]=h?4:2,E=Math.max(E,f),u-d<D&&(D=u-d,O=+!!h)}if(C?.socket){let e=Math.hypot(m-C.u,_-C.v),t=Tv(C,Math.atan2(_-C.v,m-C.u)),n=.07-(u.sac.y+u.sac.ry),r=T++*4;R[r]=e,R[r+1]=t,R[r+2]=n,R[r+3]=6,r=T++*4,R[r]=e,R[r+1]=C.r0,R[r+2]=C.depth,R[r+3]=5,E=Math.max(E,n,C.depth),e-t<D&&(D=e-t,O=0)}else if(C){let e=Math.hypot(m-C.u,_-C.v),t=ny(C),n=T++*4;R[n]=e,R[n+1]=t,R[n+2]=C.depth,R[n+3]=C.profile?7:3,E=Math.max(E,C.depth),e-t<D&&(D=e-t,O=C.profile?3:2)}k<6&&(b[e*6+k]=0),v[e]=O;let j=0,N=0,P=-1;if(t){let e=E6(u,m,_,d.cavity);P=(e.q-1)*e.rim,j=eb(e),N=e.floor,P<2*i&&(E=Math.max(E,-N))}let F=Math.min(a-1,Math.ceil(E/i)+3),I=e*a,L=0;for(let e=0;e<=F;e++){let n=o(e),r=n;if(T){let e=1e9;for(let t=0;t<T*4;t+=4){let r=R[t+2],i=T6(-n/(r||1e-6),0,1),a=R[t+3],o=a===7?wv(i,Cv):a===3||a===5?wv(i):a===6?1-.3*i*i:Math.sqrt(a===4?1-i*i*i*i:1-i*i);e=Math.min(e,Math.max(R[t]-R[t+1]*o,-n-r,a===5?n+u.epi:-1e9))}r=Math.max(r,-e)}for(let e of A)r=Math.max(r,-M(s,e,m,n,_));t&&(r=Math.max(r,-Math.max(P,n-j,N-n))),e>=a-2&&r>0&&(r=-1e-5),r>0&&(L=e),g[I+e]=r===0?-1e-5:r}y[e]=L;for(let e=F+1;e<a;e++)g[I+e]=-1}}(j,ie,B),function(s,u,d,f){let m=0,{spec:b,les:x}=s,D=2*$;for(let s=0;s<k;s++){let O=h[s],k=O%r,A=O/r|0;if(_.fill(-1,s*a,s*a+a),k>=r-1||A>=r-1)continue;let j=p[O+1],M=p[O+r],R=p[O+r+1];if(!(j<0||M<0||R<0))for(let r=0,p=Math.min(a-1,Math.max(y[s],y[j],y[M],y[R])+1);r<p;r++){V[0]=g[s*a+r],V[1]=g[j*a+r],V[2]=g[s*a+r+1],V[3]=g[j*a+r+1],V[4]=g[M*a+r],V[5]=g[R*a+r],V[6]=g[M*a+r+1],V[7]=g[R*a+r+1];let p=0;for(let e=0;e<8;e++)V[e]>0&&(p|=1<<e);if(p===0||p===255||m>=2e5)continue;let h=0,y=0,O=0,B=0;for(let e=0;e<24;e+=2){let t=te[e],n=te[e+1];if(V[t]>0==V[n]>0)continue;let r=V[t]/(V[t]-V[n]);h+=(t&1)+((n&1)-(t&1))*r,y+=(t>>1&1)+((n>>1&1)-(t>>1&1))*r,O+=(t>>2)+((n>>2)-(t>>2))*r,B++}L[0]=(k+h/B)*i-$,L[1]=o(r)-y/B*i,L[2]=(A+O/B)*i-$;let ne=Math.min(n-1,A/2|0)*n+Math.min(n-1,k/2|0),U=l.get(ne),W=N(f,c.get(ne),L);U&&!U.socket&&P(U,L);let re=W||!U&&v[s]===1&&I(f,c.get(ne),L);if(re&&u&&L[1]<-.6*i){let e=E6(b,L[0],L[2],x.cavity),t=eb(e);e.q<.97&&Math.abs(L[1]-t)<1.7*i&&(L[1]=t)}let G=L[0],K=L[1],ie=L[2],q=re?F[0]:V[1]+V[3]+V[5]+V[7]-V[0]-V[2]-V[4]-V[6],ae=re?F[1]:V[0]+V[1]+V[4]+V[5]-V[2]-V[3]-V[6]-V[7],oe=re?F[2]:V[4]+V[5]+V[6]+V[7]-V[0]-V[1]-V[2]-V[3],se=1/(Math.hypot(q,ae,oe)||1),ce=3*m,le=K>-.004&&ae*se>.9;S[ce]=G,S[ce+1]=le?-.0015:K,S[ce+2]=ie,C[ce]=q*se,C[ce+1]=ae*se,C[ce+2]=oe*se,w[m]=K>-.06?d.rimAt(G,ie):0,ee(G,ie,K,s,f);let ue=z[0],de=z[1],fe=T6((ue+$)/D*n,0,n-1e-4),pe=T6((de+$)/D*n,0,n-1e-4),J=fe|0,me=pe|0,Y=fe-J,he=pe-me,ge=4*m;T[m]=me*e+J,Y+he<=1?(E[ge]=1-Y-he,E[ge+1]=Y,E[ge+2]=he,E[ge+3]=0):(E[ge]=0,E[ge+1]=1-he,E[ge+2]=1-Y,E[ge+3]=Y+he-1);let _e=v[s];if(u&&K<-.05&&!re){let e=E6(b,G,ie,x.cavity);Math.abs(Math.max((e.q-1)*e.rim,K-eb(e),e.floor-K))<1.2*i&&(_e=-1)}H(m,l.size?l.get(Math.min(n-1,A/2|0)*n+Math.min(n-1,k/2|0)):void 0,G,K,ie),t.uv[2*m]=G/D+.5,t.uv[2*m+1]=ie/D+.5,t.raw[2*m]=_e,t.raw[2*m+1]=Math.max(0,-K),_[s*a+r]=m++}}t.vertices=m}(j,ie,j.field,B),function(){ne=0,U=w6,W=0;let e=(e,t)=>{let n=e<0?-1:p[e];return n<0?-1:_[n*a+t]};for(let t=0;t<k;t++){let n=h[t],i=n%r,o=n/r|0,s=t*a,c=i<r-1?p[n+1]:-1,l=o<r-1?p[n+r]:-1,u=Math.min(a-1,Math.max(y[t],c<0?0:y[c],l<0?0:y[l])+1);for(let t=0;t<u;t++){let u=g[s+t]>0;t&&c>=0&&o&&u!==g[c*a+t]>0&&G(e(n-r,t-1),e(n-r,t),e(n,t),e(n,t-1)),i&&o&&u!==g[s+t+1]>0&&G(e(n-r-1,t),e(n-r,t),e(n,t),e(n-1,t)),t&&l>=0&&i&&u!==g[l*a+t]>0&&G(e(n-1,t-1),e(n,t-1),e(n,t),e(n-1,t))}}t.indices=ne,t.rawStart=U,t.rawIndices=w6-U,t.fades=W}(),function(){for(let e=0;e<t.vertices;e++){if(!D[e])continue;let t=3*e,n=C[t+1]/Math.max(.3,1+O[t+1]),r=C[t]-O[t]*n,i=C[t+2]-O[t+2]*n,a=1/(Math.hypot(r,n,i)||1);C[t]=r*a,C[t+1]=n*a,C[t+2]=i*a}}()},lay:function(n,r){let i=n.grid.out,a=e*3;for(let e=0;e<t.vertices;e++){let n=T[e]*3,o=4*e,s=3*e,c=E[o],l=E[o+1],u=E[o+2],d=E[o+3],f=n+3,p=n+a,m=p+3;t.position[s]=i[n]*c+i[f]*l+i[p]*u+i[m]*d,t.position[s+1]=i[n+1]*c+i[f+1]*l+i[p+1]*u+i[m+1]*d+S[s+1]-D[e]+.05*w[e],t.position[s+2]=i[n+2]*c+i[f+2]*l+i[p+2]*u+i[m+2]*d;let h=r[n]*c+r[f]*l+r[p]*u+r[m]*d,g=r[n+1]*c+r[f+1]*l+r[p+1]*u+r[m+1]*d||1,_=r[n+2]*c+r[f+2]*l+r[p+2]*u+r[m+2]*d,v=C[s+1],y=1/(Math.hypot(h,g,_)||1),b=C[s]+h*y*v,x=v*g*y,O=C[s+2]+_*y*v,k=1/(Math.hypot(b,x,O)||1);t.normal[s]=b*k,t.normal[s+1]=x*k,t.normal[s+2]=O*k}},forget:()=>{u.length=0},get cells(){return d},get pores(){return f}}}(e,n),i=1936,a={position:new Float32Array(i*3),normal:new Float32Array(i*3),color:new Float32Array(i*3),media:new Float32Array(i*4),index:new Uint16Array(11094),indices:0},o=new Float32Array(i),s={floor:0,depth:0,runny:0,tone:0},c=[0,0,0],l=new Float32Array(i),u=[0,0,0],d=new Set,f=-1,p=!1,m=1,h=-1,g=[],_=e=>[ny(e),e.depth,e.tear,e.girth,.25*e.settle],v=[.006,.02,.025,.012,.02],y=0,b=e=>e.comedones?.list.filter(e=>e.socket&&!e.hidden).length??0,x=null,S=[],C=[0,0,0],w=new Float32Array(i),T=new Float32Array(i),E=new Float32Array(i),D=new Float32Array(i),O=null;return{patch:n,pus:a,update:function(n,i,{open:k,level:A}){n.syncField();let j=f!==n.field.version||d.size>0&&Math.abs(m-k)>.08||(e=>b(e)!==y||r.pores.some((t,n)=>_(e.comedones.list[t]).some((e,t)=>Math.abs(e-g[5*n+t])>v[t])))(n);j&&(f=n.field.version,m=k,y=b(n),r.rebuild(n),d=new Set(r.cells),g=r.pores.flatMap(e=>_(n.comedones.list[e]))),(p=function(n,r){let i=n.out;x??=new Float32Array(e*e*3);let a=r.length!==S.length||r.some((e,t)=>Math.abs(e-S[t])>.002);for(let n of d){if(a)break;let r=((n/t|0)*e+n%t)*3;for(let t of[r,r+3,r+3*e,r+3*e+3])if(Math.abs(i[t]-x[t])>.002||Math.abs(i[t+1]-x[t+1])>.002||Math.abs(i[t+2]-x[t+2])>.002){a=!0;break}}if(!a)return!1;S=r;for(let n of d){let r=((n/t|0)*e+n%t)*3;for(let t of[r,r+3,r+3*e,r+3*e+3])x[t]=i[t],x[t+1]=i[t+1],x[t+2]=i[t+2]}return!0}(n.grid,[k,A])||j)&&r.lay(n,i);let M=n.cavity?.revision??-1;return n.cavity&&(p||M!==h)&&(function(e){let{grid:t,tissue:n,spec:r,cavity:i}=e,d=r.sac.rx*1.22,f=2*d/43;O!==r&&function(e,t,n){O=e;for(let r=0,i=0;r<44;r++)for(let a=0;a<44;a++,i++){let o=a*n-t,s=r*n-t;w[i]=.2*(bv(o*4+9,s*4)-.5)+.1*(bv(o*11,s*11+3)-.5);let c=o+.45*(bv(o*3.3+5,s*3.3)-.5),l=s+.45*(bv(o*3.3,s*3.3+5)-.5),u=1-Math.abs(2*bv(c*3.1+2,l*3.1+8)-1),d=Cx(.62,1,Math.hypot(o,s)/e.sac.rx);T[i]=Math.max(.6*Cx(.84,.99,u)*Cx(.35,.75,bv(c*2+11,l*2+3)),.33*d),E[i]=.5*(bv(c*5+1,l*5+4)-.5),D[i]=.5+bv(c*7,l*7)}}(r,d,f),l.fill(0);let{goo:p}=e;for(let n=0;n<p.count;n++){let r=3*n;if(p.kind[n]!==2||p.held[n]||!e.sunk(p.x[r],p.x[r+1],p.x[r+2]))continue;t.material(p.x[r],p.x[r+2],u);let i=Math.round((u[0]+d)/f),a=Math.round((u[2]+d)/f);for(let e=Math.max(0,a-3);e<=Math.min(43,a+3);e++)for(let t=Math.max(0,i-3);t<=Math.min(43,i+3);t++)l[e*44+t]+=p.volume[n]*Math.max(0,1-Math.hypot(t-i,e-a)/4)*14}let m=r.sac.y+r.sac.ry-.025,h=a.position,g=a.normal,_=a.color,v=a.media;for(let r=0,a=0;r<44;r++)for(let u=0;u<44;u++,a++){let p=u*f-d,g=r*f-d,y=i.sample(p,g,s),{floor:b,runny:x,tone:S}=y,O=e.filled(p,g,1.3)?Math.max(y.depth,.06):0;if(o[a]=O,O<=0){n.map(p,b,g,C),h[3*a]=C[0],h[3*a+2]=C[2],h[3*a+1]=Math.min(C[1],t.height(C[0],C[2])-.105,e.solid(C[0],C[2])-.012),v[4*a]=0;continue}let k=(w[a]-.08)*.6*(1-.85*x);n.map(p,m+Math.min(0,k),g,C);let A=t.height(C[0],C[2])-.09;h[3*a]=C[0],h[3*a+1]=Math.min(A-.015,C[1],e.solid(C[0],C[2])-.012),h[3*a+2]=C[2];let j=Math.max(T[a],Math.min(.9,l[a]*D[a])),M=Cx(.3,.75,1-x+E[a]),N=-e.field.edgeAt(p,g),P=Math.max(Cx(.02,.55,A+.09-h[3*a+1]),.32+.5*(1-Cx(0,.3,N)));e.goo.pusColor(1-M,c,S),_[3*a]=(1.02*c[0]*(1-j)+.26*j)*(1-.4*P),_[3*a+1]=(1.02*c[1]*(1-j)+.03*j)*(1-.46*P),_[3*a+2]=(1.02*c[2]*(1-j)+.018*j)*(1-.5*P),v[4*a]=O*3.5,v[4*a+1]=-.75*P,v[4*a+2]=.16*j,v[4*a+3]=-e.goo.pusClarity(S,x)}let y=0;for(let e=0;e<43;e++)for(let t=0;t<43;t++){let n=e*44+t,r=n+44;if(!(Math.max(o[n],o[n+1],o[r],o[r+1])<.006))for(let e of[n,r,n+1,n+1,r,r+1])a.index[y++]=e}a.indices=y;for(let e=0,t=0;e<44;e++)for(let n=0;n<44;n++,t++){let r=3*(n?t-1:t),i=3*(n<43?t+1:t),a=3*(e?t-44:t),o=3*(e<43?t+44:t),s=h[i]-h[r],c=h[i+1]-h[r+1],l=h[i+2]-h[r+2],u=h[o]-h[a],d=h[o+1]-h[a+1],f=h[o+2]-h[a+2],p=d*l-f*c,m=f*s-u*l,_=u*c-d*s,v=1/(Math.sqrt(p*p+m*m+_*_)||1);g[3*t]=p*v,g[3*t+1]=m*v,g[3*t+2]=_*v}}(n),h=M,a.changed=!0),j},reset:function(){f=-1,S=[],d=new Set,g=[],y=0,r.forget(),h=-1,a.indices=0,O=null,n.vertices=n.indices=n.rawIndices=n.fades=0,n.rawStart=w6},get cells(){return d},get pores(){return r.pores},get moved(){return p}}}var Tx=4608,Ex=.012,e5=(e,t,n)=>t.type===`loop`&&e.attached[n]&&Math.hypot(Math.hypot(e.x[3*n]-t.x,e.x[3*n+2]-t.z)-sy.R,e.x[3*n+1]-t.y)<=sy.r+.35,t5=e=>new Promise(t=>setTimeout(t,e)),n5=function(){let e=null,t,n,r,i,a=!1,o=null,s={},c=0,l=0,u=0;try{a=localStorage.getItem(`pore-mute`)===`1`}catch{}function d(t=!1){let r=e.createBufferSource();return r.buffer=n,r.loop=t,r}function f(n,r,i,a,o=.4,s=0){let c=e.currentTime+s,l=d(),u=e.createBiquadFilter(),f=e.createGain();u.type=`bandpass`,u.Q.value=r,u.frequency.setValueAtTime(n,c),u.frequency.exponentialRampToValueAtTime(n*o,c+a),f.gain.setValueAtTime(i,c),f.gain.exponentialRampToValueAtTime(.001,c+a),l.connect(u),u.connect(f),f.connect(t),l.start(c,Math.random()),l.stop(c+a+.02)}function p(n,r,i){let a=e.currentTime,o=e.createOscillator(),s=e.createGain();o.frequency.setValueAtTime(n,a),o.frequency.exponentialRampToValueAtTime(n*.35,a+i),s.gain.setValueAtTime(r,a),s.gain.exponentialRampToValueAtTime(.001,a+i),o.connect(s),s.connect(t),o.start(a),o.stop(a+i+.02)}return{unlock:function(){if(!e){e=new AudioContext,t=e.createGain(),t.gain.value=a?0:.7,t.connect(e.destination),n=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let o=n.getChannelData(0);for(let e=0;e<o.length;e++)o[e]=Math.random()*2-1;r=e.createBiquadFilter(),r.type=`bandpass`,r.Q.value=3.5,r.frequency.value=700,i=e.createGain(),i.gain.value=0;let s=d(!0);s.connect(r),r.connect(i),i.connect(t),s.start()}e.state===`suspended`&&e.resume()},update:function(t){let n=t.les,a={open:n.open,torn:n.torn,internal:n.internal,plug:t.comedones?.extracted??0,stab:t.needle.inside,popped:t.comedones?.popped??0},d=n.emitted+n.blood;t!==o&&(o=t,s=a,c=d,l=t.time,u=0);let m=t.time-l;if(m>0&&(u+=(Math.max(0,d-c)/m-u)*Math.min(1,m*14),c=d,l=t.time),e&&e.state===`running`){a.torn&&!s.torn?(f(2600,1.1,1.1,.07,.25),f(900,4,.8,.16,.45,.012),p(150,.8,.18)):a.open&&!s.open&&f(4200,3,.45,.035,.6),a.stab&&!s.stab&&f(5200,2,.2,.025,.5),a.internal&&!s.internal&&p(90,.9,.3),a.plug>s.plug&&(f(700,6,.9,.11,2.4),p(220,.35,.09)),a.popped>s.popped&&(f(1500,1.4,.9,.09,.2),f(430,5,.9,.24,2.2,.03),p(120,.6,.14));let n=e.currentTime,o=Math.min(1,u*1.1);i.gain.setTargetAtTime(o*(.08+.3*Math.random()),n,.025),r.frequency.setTargetAtTime(380+1100*Math.random()*Math.random(),n,.018),m>0&&t.blade.cut&&t.blade.speed>.4&&Math.random()<.35&&f(2600+1800*Math.random(),1.6,.05+.05*Math.min(1,t.blade.speed/8),.05,.8),m>0&&Math.random()<o*.22&&f(500+1900*Math.random(),9,.2+.4*o,.022,.55)}s=a},toggle:function(){a=!a,t&&(t.gain.value=a?0:.7);try{localStorage.setItem(`pore-mute`,a?`1`:`0`)}catch{}},get muted(){return a}}}(),r5=function(e){let t=new p1({antialias:!0,powerPreference:`high-performance`});t.setPixelRatio(Math.min(devicePixelRatio,1.5)),t.toneMapping=4,t.toneMappingExposure=.99,t.shadowMap.enabled=!0,t.shadowMap.type=1,e.prepend(t.domElement);let n=new ui;n.background=new ci(1188137);let r=function(e,t){let n=new ui;function r(e,t,r,i,a,o,s){let c=new ns(new nu(i,a),new _o({color:new ci(s).multiplyScalar(o)}));c.position.set(e,t,r),c.lookAt(0,0,0),n.add(c)}n.background=new ci(.26,.29,.34),r(-4,6,-4,8,2.4,6.8,0xfff7ef),r(-4,6,-1.5,7,.5,4,0xfff7ef),r(5,2,-4,1.5,8,4.5,0xd6eeff),r(-5,2,3,4,4,1.6,0xffebda),r(0,-3,0,22,17,.4,0x9f634c);let i=new gp(e);t.environment=i.fromScene(n,.02,.1,30).texture,i.dispose();for(let e of n.children)e.geometry.dispose(),e.material.dispose();t.environmentIntensity=.6;let a=new Ed(0xfff1e5,1.95);a.position.set(-10,9.2,5),a.castShadow=!0,a.shadow.mapSize.setScalar(_0?1024:1280),Object.assign(a.shadow.camera,{left:-($+2.7),right:$+2.7,top:$+2.7,bottom:-($+2.7),near:2,far:45}),a.shadow.bias=-45e-5,a.shadow.normalBias=.025,a.shadow.radius=3.5,a.shadow.intensity=.76,t.add(a);let o=new Ed(0xe1f1ff,.76);return o.position.set(7,5,-8),t.add(o),a}(t,n),i=new Cd(32,1,.2,300);i.position.set(0,11,11);let a=wb(),o=new Uint8Array(p4*p4*4),s=new Uint8Array(p4*p4),l=new is(o,p4,p4),d=new is(s,p4,p4,k);for(let e of[l,d])e.magFilter=e.minFilter=c,e.needsUpdate=!0;let f=null,p=-1,m=function(e,t,n,r){let i=_0?128:168,a=new Uint8Array(i*i*4),o=new is(a,i,i);o.generateMipmaps=!0,o.magFilter=c,o.minFilter=1008;let s={uNoise:{value:function(e){let t=new wn(512,512,{format:k,depthBuffer:!1,wrapS:tc,wrapT:tc}),n=new fu({vertexShader:`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`void main() {
      vec2 i = floor(gl_FragCoord.xy) - ${256 .toFixed(1)};
      gl_FragColor = vec4(fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453), 0.0, 0.0, 1.0);
    }`}),r=new ns(new nu(2,2),n),i=new ui;return r.frustumCulled=!1,i.add(r),e.setRenderTarget(t),e.render(i,new yd),e.setRenderTarget(null),r.geometry.dispose(),n.dispose(),t.texture}(r)},uWet:{value:t},uOrifice:{value:0},uRedness:{value:1},uCap:{value:0},uSac:{value:1},uSore:{value:0},uTool:{value:new Sn},uAxis:{value:new Z(1,0)},uPress:{value:0},uFlux:{value:o},uState:{value:new Sn},uPale:{value:0},uNose:{value:0},uContents:{value:new Q(.92,.81,.41)},uUnder:{value:null},uLid:{value:new Q},uWound:{value:null},uNeedle:{value:new Sn},uSwellCut:{value:null},uSwellSac:{value:null},uDry:{value:null},uInner:{value:null},uSpread:{value:0},uPore:{value:Array.from({length:16},()=>new Sn)},uPoreReach:{value:0}},l=new hu({map:e.map,normalMap:e.normalMap,roughness:.5,ior:1.43,specularIntensity:.76});l.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      uniform sampler2D uWet, uSwellCut, uSwellSac; uniform float uPress; uniform vec4 uNeedle;
      varying vec2 vRest; varying float vSwell;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vRest = (uv - 0.5) * ${(2*$).toFixed(1)};
        vec2 swellAt = uv * ${(47/48).toFixed(6)} + ${(.5/48).toFixed(6)};
        vSwell = max(texture2D(uSwellCut, swellAt).r, texture2D(uSwellSac, swellAt).r);
        transformed.y -= 0.046 * dimple(uv);
        // Под остриём кожа прогибается воронкой, за выходящей иглой тянется.
        float near = max(0.0, 1.0 - length(vRest - uNeedle.xy) / max(uNeedle.w, 0.01));
        transformed.y -= uNeedle.z * near * near;`).replace(`#include <common>`,`#include <common>
uniform sampler2D normalMap;
${lx(`normalMap`)}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vRest; varying float vSwell;
        ${cx}
        uniform sampler2D uWet, uFlux, uWound, uDry, uUnder;
        uniform float uOrifice, uRedness, uCap, uSac, uPress, uPale, uNose, uSpread, uSore;
        uniform vec3 uContents;
        uniform sampler2D uNoise;
        // Плавный шум по решётке: четыре соседних узла смешивает сама выборка.
        float cloudNoise(vec2 p){
          vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return textureLod(uNoise, (i + f + ${256.5.toFixed(1)}) / ${512 .toFixed(1)}, 0.0).r;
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
        // Стойкий отёк: кожа налита кровью пятнами, чем выше бугор, тем сильнее.
        float puffed = smoothstep(0.04, 0.85, vSwell * (1.0 + 0.6 * (blotch - 0.5) + 0.3 * (speckle - 0.5)));
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.97, 0.6, 0.58), puffed * 0.85);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.66, 0.38, 0.70), uState.z * halo);
        float head = 0.0, pusGloss = 0.0;
        vec2 pusBulge = vec2(0.0);
        // Насколько взгляд уходит в сторону на миллиметр глубины под кожей.
        vec3 spanX = dFdx(-vViewPosition), spanY = dFdy(-vViewPosition), toEye = normalize(vViewPosition);
        vec3 face = normalize(cross(spanX, spanY));
        float steep = dot(toEye, face);
        vec3 aside = toEye - face * steep;
        float g11 = dot(spanX, spanX), g12 = dot(spanX, spanY), g22 = dot(spanY, spanY);
        vec2 solve = vec2(g22 * dot(aside, spanX) - g12 * dot(aside, spanY), g11 * dot(aside, spanY) - g12 * dot(aside, spanX))
          / max(g11 * g22 - g12 * g12, 1e-14);
        vec2 under = (dFdx(vRest) * solve.x + dFdy(vRest) * solve.y) / max(abs(steep), 0.4);
        if (uCap > 0.001 && rr < uSac * 1.7) {
          // Край головки рваный, по комкам под кожей.
          float warp = cloudNoise(vRest * 4.7 + 5.0) - 0.5, ragged = cloudNoise(vRest * 13.0 + 1.7) - 0.5;
          float reach = (rr + 0.27*jitter + 0.042*sin(vRest.x*9.0 + vRest.y*3.0) + (0.22 * warp + 0.11 * ragged) * (1.0 - uPale))
            / (uSac * mix(1.0, 0.74, uPale));
          if (uPale > 0.5) {
            // Белый комедон: под крышкой лежит комковатое зерно сала, оно чуть
            // в стороне от середины и просвечивает неровно, сквозь рисунок кожи.
            head = (1.0 - smoothstep(0.21, 0.74 + 0.13 * uState.x, reach)) * uCap;
            float curds = cloudNoise(vRest * 11.0 + 2.0), flecks = cloudNoise(vRest * 27.0 + 9.0);
            float grain = 1.0 - smoothstep(0.13, 0.34, length(vRest - vec2(0.03, -0.02)) + 0.22 * (curds - 0.5) + 0.06 * (flecks - 0.5));
            vec3 contents = mix(vec3(0.82,0.62,0.46), vec3(0.82,0.62,0.27), grain) * (0.86 + 0.3 * curds);
            contents *= mix(vec3(1.0), diffuseColor.rgb / vec3(0.56, 0.31, 0.25), 0.3);
            float cover = saturate(head * 0.42 + grain * uCap * 0.95);
            diffuseColor.rgb = mix(diffuseColor.rgb, contents * (0.95 + jitter * 0.36), cover);
          } else {
            // Гной лежит под тонкой покрышкой: линза, посередине толстая и плотная,
            // к краю сходит на нет. Верх и толща сдвигаются при взгляде по-разному.
            float full = min(uCap, 1.0), span = uSac * 0.66 * (0.6 + 0.4 * full) * (1.0 + 0.06 * uState.x);
            vec2 lie = vec2(0.03, -0.02), top = vRest - under * 0.11 - lie, low = vRest - under * 0.34 - lie;
            float big = cloudNoise(vRest * 3.3 + 5.0) - 0.5, small = cloudNoise(vRest * 9.0 + 1.7) - 0.5;
            float r = length(top) / span + 0.3 * big + 0.09 * small;
            float thick = sqrt(saturate(1.0 - r * r));
            head = smoothstep(1.16, 0.7, r) * full;
            float deep = saturate(1.0 - dot(low, low) / (span * span * 0.62));
            float curd = cloudNoise(low * 6.5 + 21.0), fine = cloudNoise(top * 17.0 + 8.0);
            vec3 pus = mix(uContents * vec3(0.64, 0.33, 0.17), uContents * vec3(0.82, 0.66, 0.27), smoothstep(0.15, 0.9, thick));
            // Плотная белёсая сердцевина в глубине, комками.
            float core = smoothstep(0.1, 1.15, deep + 0.7 * (curd - 0.5) + 0.3 * (fine - 0.5));
            pus = mix(pus, vec3(0.8, 0.68, 0.4), core * 0.6);
            pus *= 0.9 + 0.16 * curd + 0.08 * fine;
            // Покрышка: посередине тонкая, к краю толще и красит гной цветом кожи.
            float roof = mix(0.92, 0.1, smoothstep(0.02, 0.92, thick));
            vec3 seen = mix(pus, pus * diffuseColor.rgb / vec3(0.55, 0.3, 0.23), roof * 0.7);
            diffuseColor.rgb = mix(diffuseColor.rgb, seen, head * (1.0 - 0.4 * roof));
            // Устье фолликула на вершине.
            float mouth = length(vRest - vec2(0.05, -0.03) - 0.05 * vec2(big, small));
            diffuseColor.rgb *= mix(vec3(1.0), vec3(0.8, 0.6, 0.45), (1.0 - smoothstep(0.012, 0.065, mouth + 0.04 * small)) * 0.85 * head);
            diffuseColor.rgb *= 1.0 - 0.22 * relief.b * head;
            // Вокруг гноя кожа натянута и налита кровью.
            float collar = smoothstep(0.8, 1.15, r) * (1.0 - smoothstep(1.2, 1.95, r));
            diffuseColor.rgb *= mix(vec3(1.0), vec3(0.88, 0.6, 0.6), collar * full);
            float foot = exp(-(r - 1.12) * (r - 1.12) / 0.018);
            diffuseColor.rgb *= 1.0 - 0.2 * foot * full;
            // Над гноем свой бугорок: натянутый и блестящий.
            float cone = smoothstep(1.3, 0.55, length(vRest - lie) / span + 0.3 * big);
            pusBulge = (vRest - lie) / (span * span) * 0.55 * cone * full;
            pusGloss = smoothstep(1.2, 0.65, r) * full;
            vec2 slant = (vRest - lie) / span;
            float side = dot(slant, vec2(-0.89, 0.45)) * smoothstep(1.55, 0.7, length(slant));
            diffuseColor.rgb *= 1.0 + (side > 0.0 ? 0.16 : 0.34) * side * full;
          }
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
          float sore = 1.0 - smoothstep(0.0, mix(0.12, 0.14, clean), edge + 0.09 * grain);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.42, 0.05, 0.045), sore * mix(0.55, 0.38, clean));
          float patchy = 0.3 + 0.6 * cloudNoise(vRest * 7.0 + 17.0);
          float flap = smoothstep(0.006, 0.016, edge + 0.012 * fibre) * (1.0 - smoothstep(0.018, 0.034, edge - 0.04 * grain))
            * smoothstep(0.58, 0.8, patchy + 0.3 * fibre) * (1.0 - clean);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.66, 0.38, 0.31) * (1.0 + 0.5 * grain), flap * 0.25);
          gore = 1.0 - smoothstep(mix(0.004, 0.0, clean), mix(0.02, 0.035, clean), edge + 0.008 * fibre);
          // У пореза это та же кровь, что стоит в щели (woundMaterial).
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.24, 0.014, 0.012) * (1.0 + 0.8 * fibre), vec3(0.3, 0.02, 0.016), clean), gore * (1.0 - 0.4 * clean));
        }
        diffuseColor.rgb *= mix(vec3(1.0), vec3(1.06, 0.97, 0.95), poreLip);
        diffuseColor.rgb *= mix(vec3(0.74, 0.55, 0.5), vec3(1.0), poreShade) * mix(vec3(0.6, 0.62, 0.66), vec3(1.0), poreDeep);
        // Под остриём кожа бледнеет, на дне воронки тень.
        float prod = clamp(uNeedle.z * 5.0, 0.0, 1.0), from = length(vRest - uNeedle.xy);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.76, 0.5, 0.41), 0.6 * prod * exp(-from * from / 0.07));
        diffuseColor.rgb *= 1.0 - 0.5 * prod * exp(-from * from / 0.006);
        // Мазок блестит, даже когда сквозь него видно кожу.
        float wet = smoothstep(0.1,0.6,film.a);
        float tight = max(max(head, 0.6 * bleedOut), max(0.42 * uState.y * halo, 0.32 * puffed));
        float oil = saturate(sampledDiffuseColor.a + 0.16 * uNose + 0.14 * halo);
        diffuseColor.a = 1.0;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        // Жир лежит пятнами: сухие матовые островки вперемежку с лоснящимися.
        roughnessFactor = mix(mix(0.68, 0.27, oil) + 0.2 * (cloudNoise(vRest * 4.3 + 2.0) - 0.5), 0.24 + 0.07 * cloudNoise(vRest * 9.0), max(tight, rim * 0.7));
        // На скруглённой кромке поры блик не рассыпается искрами.
        roughnessFactor = max(roughnessFactor, 0.66 * max(poreLip, 1.0 - poreShade));
        // Сухая кромка разрыва не бликует сплошной нитью.
        roughnessFactor = mix(roughnessFactor, 0.55, (1.0 - smoothstep(0.02, 0.11, edge)) * (1.0 - gore) * (1.0 - 0.85 * (1.0 - cut.g)));
        roughnessFactor = mix(roughnessFactor, mix(0.2, 0.09, 1.0 - cut.g), gore);
        roughnessFactor = mix(roughnessFactor, 0.17, pusGloss);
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
        slope += pusBulge * (1.0 - wet);
        // В воронке поры борозды кожи сжимались бы в полоски.
        slope *= 1.0 - 0.85 * max(poreLip, 1.0 - poreShade);
        // Мениск и блестящий валик по границе следа. Высота в миллиметрах.
        vec2 delta = 1.0 / vec2(textureSize(uWet, 0));
        vec2 nextWet = vec2(texture2D(uWet,vMapUv+vec2(delta.x,0.0)).a, texture2D(uWet,vMapUv+vec2(0.0,delta.y)).a);
        slope -= 0.009 * (nextWet - vec2(film.a)) / (delta * ${($*2).toFixed(1)});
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
          // Свет заходит за край тени внутри кожи и выходит красноватым.
          float facing = dot(nonPerturbedNormal, directionalLights[0].direction);
          float wrap = saturate((facing + 0.45) / 1.45) - saturate(facing);
          reflectedLight.directDiffuse += wrap * vec3(0.5, 0.12, 0.06) * directionalLights[0].color * RECIPROCAL_PI * diffuseColor.rgb * (1.0 - wet);
        #endif
        // Пушок и чешуйки светятся по скользящему взгляду: кожа перестаёт быть пластиком.
        float grazing = 1.0 - saturate(dot(nonPerturbedNormal, normalize(vViewPosition)));
        reflectedLight.indirectDiffuse += vec3(0.17, 0.12, 0.1) * grazing * grazing * grazing * (1.0 - wet);`).replace(`#include <opaque_fragment>`,`outgoingLight *= 1.0 - texture2D(uUnder, vRest / ${(2*$).toFixed(1)} + 0.5).r * vec3(0.76, 0.86, 0.89);
        #include <opaque_fragment>`)};let u=n.position.clone().normalize(),d,f,p=[0,0,0],m=new Float32Array(i*i),h=new Float32Array(i*i),g=new Int32Array(i*i);for(let e=0,t=0;e<i;e++)for(let n=0;n<i;n++,t++){let r=(bv(n*.11,e*.11)-.5)*9+(bv(n*.31+7,e*.31)-.5)*4,a=(bv(n*.11+19,e*.11+5)-.5)*9+(bv(n*.31,e*.31+11)-.5)*4;g[t]=Math.max(0,Math.min(i-1,Math.round(e+a)))*i+Math.max(0,Math.min(i-1,Math.round(n+r)))}function _(e,t,n,r){for(let a=0;a<i;a++){let o=a*r,s=0;for(let t=-5;t<=5;t++)s+=e[o+Math.max(0,t)*n];for(let r=0;r<i;r++)t[o+r*n]=s/11,s+=e[o+Math.min(i-1,r+5+1)*n]-e[o+Math.max(0,r-5)*n]}}return{skin:l,uniforms:s,update:function(e,t){let{M:n}=e.grid,{N:r,X:s,marks:c}=e.tissue;if(!d||d.M!==n){d=new Float32Array(i),d.M=n,f=new Float32Array(i);for(let e=0;e<i;e++){let t=(e+.5)/i,a=(2*t-1)*$;d[e]=Math.min(n-1.001,t*(n-1));let o=0;for(;o<r-2&&s[o+1]<a;)o++;f[e]=o+(a-s[o])/(s[o+1]-s[o])}}let l=!1;for(let e=0,t=0;e<i;e++){let n=f[e]|0,a=f[e]-n;for(let e=0;e<i;e++,t++){let i=f[e]|0,o=f[e]-i,s=n*r+i,u=c[s]+(c[s+1]-c[s])*o,d=c[s+r]+(c[s+r+1]-c[s+r])*o;m[t]=u+(d-u)*a,m[t]>.002&&(l=!0)}}if(l)for(let e=0;e<2;e++)_(m,h,1,i),_(h,m,i,1);for(let e=0,r=0,o=0;e<i;e++){let s=d[e]|0,c=d[e]-s;for(let e=0;e<i;e++,r+=4,o++){let i=d[e]|0,f=d[e]-i,p=(s*n+i)*3,h=p+3*n,_=(1-f)*(1-c),v=f*(1-c),y=(1-f)*c,b=f*c;a[r]=255*Math.max(0,u.x*(t[p]*_+t[p+3]*v+t[h]*y+t[h+3]*b)+u.y*(t[p+1]*_+t[p+4]*v+t[h+1]*y+t[h+4]*b)+u.z*(t[p+2]*_+t[p+5]*v+t[h+2]*y+t[h+5]*b)),a[r+1]=l?Math.min(255,255*m[g[o]]):0,a[r+2]=0,a[r+3]=0}}let{goo:v}=e;for(let t=0;t<v.count;t++){if(v.held[t])continue;let n=3*t;e.grid.material(v.x[n],v.x[n+2],p);let r=Math.max(0,v.x[n+1]-p[1]);if(r>.85)continue;let o=(.5+p[0]/(2*$))*i,s=(.5+p[2]/(2*$))*i,c=(.29+r*.24)*i/(2*$),l=.5*Math.exp(-r*4);for(let e=Math.max(0,Math.floor(s-c));e<Math.min(i,s+c);e++)for(let t=Math.max(0,Math.floor(o-c));t<Math.min(i,o+c);t++){let n=4*(e*i+t)+3,r=((t+.5-o)**2+(e+.5-s)**2)/(c*c);r<1&&(a[n]+=(255-a[n])*l*(1-r)**2)}}o.needsUpdate=!0}}}(a,l,r,t),{skin:h,uniforms:g}=m;g.uDry.value=d;let _=new Uint8Array(p4*p4*4),v=new is(_,p4,p4);v.magFilter=v.minFilter=c,v.needsUpdate=!0,g.uInner.value=v;let y=function(e,t){let n=function(e,t,n,r){let i=new io,a=e*7*n,o=new Float32Array(a*3),s=new Float32Array(a*3),c=[],l=[],u=[];for(let e=0;e<n;e++){let t=e*Math.PI*2/n;l.push(Math.cos(t)),u.push(Math.sin(t))}for(let r=0;r<e;r++)for(let e=0;e<t;e++)for(let t=0;t<n;t++){let i=(r*7+e)*n,a=i+t,o=i+(t+1)%n;c.push(a,o,a+n,o,o+n,a+n)}i.setIndex(c),i.setAttribute(`position`,new ga(o,3).setUsage(ot)),i.setAttribute(`normal`,new ga(s,3).setUsage(ot));let d=new ns(i,r);d.frustumCulled=!1;let f=new Q,p=new Q,m=new Q,h=new Float32Array(21),g=new Float32Array(7);return{mesh:d,write:function(e){let r=e*7*n*3;for(let e=0;e<=t;e++){let i=Math.max(0,e-1)*3,a=Math.min(t,e+1)*3;f.set(h[a]-h[i],h[a+1]-h[i+1],h[a+2]-h[i+2]),f.lengthSq()<1e-12&&f.set(0,1,0),f.normalize(),(!e||Math.abs(f.dot(p))>.99)&&(Math.abs(f.x)<.85?p.set(1,0,0):p.set(0,0,1)),m.crossVectors(f,p).normalize(),p.crossVectors(m,f);let c=g[e];for(let t=0;t<n;t++,r+=3)s[r]=p.x*l[t]+m.x*u[t],s[r+1]=p.y*l[t]+m.y*u[t],s[r+2]=p.z*l[t]+m.z*u[t],o[r]=h[e*3]+s[r]*c,o[r+1]=h[e*3+1]+s[r+1]*c,o[r+2]=h[e*3+2]+s[r+2]*c}},upload:function(e){d.visible=e>0,e&&(i.setDrawRange(0,e*t*n*6),i.attributes.position.needsUpdate=i.attributes.normal.needsUpdate=!0)},points:h,radius:g,steps:t}}(t.length,6,4,new mu({color:0xead9c4,emissive:4008990,roughness:.32,transparent:!0,opacity:.42,depthWrite:!1})),r=new hu({color:0xe6d27a,emissive:2761736,roughness:.1,ior:1.36}),i={mesh:new ns(new ru(1,16,12),r)},a=new Q(0,1,0),o=new Q,s=[n,i].map(e=>e.mesh);for(let t of s)t.receiveShadow=!0,e.add(t);n.mesh.renderOrder=3,n.mesh.name=`hairs`,i.mesh.castShadow=!0;let c=[0,0,0];return{update:function(e,r=()=>-9){let{grid:s,field:l,comedones:u,needle:{tip:d}}=e;for(let i=0;i<t.length;i++){let{x:a,z:o,angle:d,length:f,seed:p,fine:m}=t[i];s.sample(a,o,c);let h=l.depthAt(a,o)>.02||u?.list.some(e=>Math.hypot(e.u-a,e.v-o)<e.r*1.3);for(let t=0;t<=n.steps;t++){let i=Math.max(0,t-1)/(n.steps-1),a=.62*f*i,o=d+(p-.5)*i*2.6,s=c[0]+Math.sin(o)*a,l=c[2]+Math.cos(o)*a,u=c[1]-.04+(.5+p*.45-.5*i)*a;n.points[3*t]=t?s:c[0]-Math.sin(d)*.07;let g=r(s,l);n.points[3*t+1]=t?Math.min(e.ceiling(s,l),g>-8?g-.014:u,u):c[1]-.22,n.points[3*t+2]=t?l:c[2]-Math.cos(d)*.07,n.radius[t]=h?0:(m?.0029+.0019*p:.0046+.003*p)*(1-.89*i*i)}n.write(i)}if(n.upload(t.length),i.mesh.visible=e.bead.volume>0&&e.tool.type===`needle`,i.mesh.visible){let t=Math.cbrt(e.bead.volume*.239);i.mesh.scale.set(t*.72,t*1.35,t*.72),i.mesh.quaternion.setFromUnitVectors(a,o.fromArray(ev.axis)),i.mesh.position.set(d[0]+ev.axis[0]*t,d[1]+ev.axis[1]*t,d[2])}},materials:s.map(e=>e.material),color:e=>r.color.setRGB(e[0],e[1],e[2])}}(n,a.roots),b=null,x=null,S=-1,C=wx(),w=(e,t)=>new ga(e,t).setUsage(ot),T=new io,E=new io,D=new io,O={position:w(C.patch.position,3),normal:w(C.patch.normal,3),uv:w(C.patch.uv,2),raw:w(C.patch.raw,2),index:w(C.patch.index,1),fade:w(C.patch.fade,1)};for(let e of[`position`,`normal`,`uv`])T.setAttribute(e,O[e]);T.setIndex(O.index);for(let[e,t]of[[`position`,`position`],[`normal`,`normal`],[`uv`,`raw`],[`skin`,`uv`]])E.setAttribute(e,O[t]);E.setIndex(O.index);for(let e of[`position`,`normal`,`uv`,`skin`])D.setAttribute(e,E.getAttribute(e));D.setIndex(O.fade);let A=(e,t,n)=>{n&&(e.addUpdateRange(t,n),e.needsUpdate=!0)},j=new io;j.setAttribute(`position`,w(C.pus.position,3)),j.setAttribute(`normal`,w(C.pus.normal,3)),j.setAttribute(`color`,w(C.pus.color,3)),j.setAttribute(`media`,w(C.pus.media,4)),j.setIndex(w(C.pus.index,1));let M=ux(a.normalMap,g),N=new ns(T,h),P=new ns(E,M),F=new ns(D,ux(a.normalMap,g,!0)),I=ux(a.normalMap,g,`ring`);F.renderOrder=-1;let L={value:new Z(.86,.74)},R=dx(void 0,L),z=[.8,.66,.28],B=[.84,.74,.46],ee=[.42,.16,.07],V=function(e,t){let n=28224,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Float32Array(n*4),s=[];for(let e=0;e<32;e++)for(let t=0;t<48;t++)for(let n=0;n<18;n++){let r=(e*49+t)*18,i=r+n,a=r+(n+1)%18;s.push(i,a,i+18,a,a+18,i+18)}let c=new io;c.setIndex(s);let l=(e,t,n)=>c.setAttribute(e,new ga(t,n).setUsage(ot));l(`position`,r,3),l(`normal`,i,3),l(`color`,a,3),l(`media`,o,4);let u=new ns(c,t);u.frustumCulled=!1,u.receiveShadow=!0,e.add(u);let d=new Float32Array(147),f=new Float32Array(49),p=new Float32Array(49),m=new Q,h=new Q,g=new Q,_=new Q,v=new Map,y=[],b=[0,0,0],x=null,S=0;function C(e,t,n,r){let{goo:i}=e,a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0;for(let e=0;e<i.count;e++){if(i.held[e]||i.attached[e]||i.kind[e]===2!==t.blood)continue;let p=i.x[3*e]-n,m=i.x[3*e+2]-r,h=1-(p*p+m*m)/.45;if(h<=0)continue;let g=i.volume[e]*h*h;a+=g,o+=g*i.x[3*e],s+=g*i.x[3*e+2],c+=g*i.col[3*e],l+=g*i.col[3*e+1],u+=g*i.col[3*e+2],d+=g*(i.clarity?.[e]??0),f+=g*(i.clot[e]+i.dried[e])}return a>0&&(t.tx=o/a,t.tz=s/a,t.col[0]=c/a,t.col[1]=l/a,t.col[2]=u/a,t.clear=d/a,t.clot=f/a,!0)}function w(e,t,n,r,i,a,o,s=.13){let c=v.get(t);c||(v.set(t,c={blood:n,x:r[0],z:r[2],tx:r[0],tz:r[2],col:[...n2[n?2:0]],clear:0,clot:0,to:[0,0,0],reach:[0,0,0],neck:a,lift:0,full:0,length:0,there:!1,snap:-1,base:null,near:0,seen:0}),C(e,c,r[0],r[2]),c.x=c.tx,c.z=c.tz),c.seen=S,c.snap=-1;let l=C(e,c,r[0],r[2]);l||(c.tx=r[0],c.tz=r[2]);let u=1-Math.exp(-o*8);c.x+=(c.tx-c.x)*u,c.z+=(c.tz-c.z)*u;let{tool:d}=e;e2(d,i,-.02,c.to),c.reach[0]=i[0]-d.x,c.reach[1]=i[1]-d.y,c.reach[2]=i[2]-d.z,c.neck=a,c.wide=s,c.length=Math.hypot(i[0]-c.x,i[1]-(c.base??r[1]),i[2]-c.z),c.there=l,c.full=l?Math.min(.26,.22*Math.max(0,c.length-.1)):0,c.lift+=(c.full-c.lift)*(1-Math.exp(-o*12))}function T(e){let{goo:t,needle:n}=e;x!==t&&(x=t,v.clear());let r=Math.min(.1,Math.max(0,e.time-(T.time??e.time)));T.time=e.time,S++;for(let n of t.threads){let i=3*n.a,a=3*n.b;e.immersed([t.x[i],t.x[i+1],t.x[i+2]],t.kind[n.a])?v.delete(n):w(e,n,t.kind[n.a]===2,[t.x[a],t.x[a+1],t.x[a+2]],[t.x[i],t.x[i+1],t.x[i+2]],ix(n.radius*.5,.028,.085),r)}for(let t of e.tethers)t.merged?v.delete(t):t.snap!==void 0||t.length<.12||t.volume<4e-4||w(e,t,t.kind===2,t.from,t.to,ix(.8*Math.sqrt(t.volume/(Math.PI*Math.max(.35,t.length))),.028,.085),r);for(let t of e.strings)w(e,t,!1,t.from,n.tip,.014+.022*Math.max(.3,1-t.length/1.9),r,.06);y.length=0;let i=0;for(let[e,t]of v){if(t.seen!==S){if(t.snap=t.snap<0?0:t.snap+r/.45,t.snap>=1){v.delete(e);continue}t.lift=t.full*(1-t.snap)**2}t.lift>.004&&(y.push(t),i=Math.imul(i,31)+Math.round(t.x*150)*7+Math.round(t.z*150)*13+Math.round(t.lift*200)|0)}return i*31+y.length}function E(e,t,n){let s=n.grid.height,c=+!!t.blood,l=t.blood?t.clot:-t.clear,u=e*49*18;for(let e=0;e<=48;e++){let v=Math.max(0,e-1),y=Math.min(48,e+1);m.set(d[3*y]-d[3*v],d[3*y+1]-d[3*v+1],d[3*y+2]-d[3*v+2]);let b=m.length();b<1e-9?m.set(0,1,0):m.divideScalar(b),(!e||Math.abs(m.dot(h))>.95)&&h.set(+(Math.abs(m.x)<.85),0,Math.abs(m.x)<.85?0:1),g.crossVectors(m,h).normalize(),h.crossVectors(g,m);let x=f[e],S=b>1e-9?ix((f[y]-f[v])/b,-3,3):0,C=d[3*e],w=d[3*e+1],T=d[3*e+2],E=Math.max(0,s.call(n.grid,C,T)-w),D=Math.min(1,Math.max(0,(E-.02)/.6));for(let n=0;n<18;n++,u++){let s=Math.cos(n*Math.PI*2/18),d=Math.sin(n*Math.PI*2/18),f=h.x*s+g.x*d,v=h.y*s+g.y*d,y=h.z*s+g.z*d;r[3*u]=C+f*x,r[3*u+2]=T+y*x,_.set(f-S*m.x,v-S*m.y,y-S*m.z).normalize(),r[3*u+1]=w+v*x*(1-.6*p[e]),_.setY(_.y+1.2*p[e]).normalize(),i[3*u]=_.x,i[3*u+1]=_.y,i[3*u+2]=_.z,a[3*u]=t.col[0],a[3*u+1]=t.col[1],a[3*u+2]=t.col[2],o[4*u]=Math.max(.35,6*x),o[4*u+1]=-D*(2-D),o[4*u+2]=c,o[4*u+3]=l}}}let D=(e,t)=>e<=t?1:Math.sqrt(Math.max(0,1-((e-t)/(48-t))**2)),O=[],k={blood:!1,col:[0,0,0],clear:0,clot:0},A=[],j=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z);function M(e,t,n){let r=n.length-1,i=0,a=0,o=0;for(let e=0;e<=r;e++){let t=n[e],s=((e?j(t,n[e-1]):0)+(e<r?j(t,n[e+1]):0))/(e&&e<r?2:1);A[e]=ix(.7*Math.sqrt(t.volume/(Math.PI*Math.max(.1,s))),.025,.115),i+=t.runny,a+=t.tone,o+=t.grime??0}t.goo.pusColor(i/n.length,k.col,a/n.length,o/n.length),k.clear=t.goo.pusClarity(a/n.length,i/n.length);for(let e=0;e<=48;e++){let t=e/48*r,i=Math.min(r-1,t|0),a=t-i,o=n[Math.max(0,i-1)],s=n[i],c=n[i+1],l=n[Math.min(r,i+2)],u=a*a,m=u*a,h=-.5*m+u-.5*a,g=1.5*m-2.5*u+1,_=-1.5*m+2*u+.5*a,v=.5*m-.5*u;d[3*e]=o.x*h+s.x*g+c.x*_+l.x*v,d[3*e+1]=o.y*h+s.y*g+c.y*_+l.y*v,d[3*e+2]=o.z*h+s.z*g+c.z*_+l.z*v;let y=Math.min(e,48-e)/5,b=1.3-.65*e/48;f[e]=(A[i]+(A[i+1]-A[i])*a)*b*(1+.1*Math.sin(t*1.6+n[0].jet))*(y<1?Math.sqrt(y*(2-y)):1),p[e]=0}E(e,k,t)}return{plan:T,draw:function(e,t){let n=0,r=(t,n)=>e.grid.height(t,n)+e.field.floor(t,n);for(let i of v.values()){if(n>=32)break;let a=Math.min(1,i.length/1.2),o=i.neck+(Math.min(.11,1.7*i.neck+.02)-i.neck)*a*a;if(i.snap>=0){let{tool:t}=e,a=(1-i.snap)**2,o=Math.min(.45,.3*i.length)*a;e2(t,[t.x+i.reach[0],t.y+i.reach[1],t.z+i.reach[2]],-.03,b);let s=i.x-b[0],c=i.z-b[2],l=Math.hypot(s,c)||1;for(let e=0;e<=48;e++){let t=e/48,n=b[0]+s/l*o*t*.7,u=b[2]+c/l*o*t*.7;f[e]=i.neck*(1.9-1.3*t)*(.35+.65*a)*D(e,40),d[3*e]=n,d[3*e+2]=u,d[3*e+1]=Math.max(r(n,u)+.6*f[e],b[1]-o*t*t),p[e]=0}E(n++,i,e);continue}let s=r(i.x,i.z),c=Math.max(t(i.x,i.z)-.02,s+.04),l=i.there?ix(.04+.45*(c-s),i.neck,Math.max(i.neck,Math.min(i.wide,i.neck+.08*(i.length-.25)))):1.4*i.neck,u=i.to[0]-i.x,m=i.to[2]-i.z,h=c-.3,g=c+Math.min(.24+.06*i.length,.05+.5*Math.max(0,i.to[1]-c)),_=i.x+.4*u,y=i.z+.4*m,x=c+.45*(i.to[1]-c),S=.05*i.length+.05*Math.max(0,i.length-.9),C=0,w=0,T=0;for(let e of v.values()){if(e===i||e.snap>=0||e.blood!==i.blood)continue;let t=(e.x+e.to[0])/2-(i.x+i.to[0])/2,n=(e.z+e.to[2])/2-(i.z+i.to[2])/2,r=1-Math.hypot(t,n)/1.1;r>0&&(C+=t*r,w+=n*r,T+=r)}let O=T?.5/(1+T)*Math.min(1,i.length/1.5):0,k=-1;for(let e=0;e<=48;e++){let n=.5-.5*Math.cos(Math.PI*e/48),a=1-n,o=4*n*a,s=a*a*a,c=3*a*a*n,l=3*a*n*n,u=n*n*n,f=(s+c)*i.x+l*_+u*i.to[0]+C*O*o,p=(s+c)*i.z+l*y+u*i.to[2]+w*O*o,m=s*h+c*g+l*x+u*i.to[1]-o*S,v=t(f,p);k<0&&n>.06&&m>v+.12&&(k=e),d[3*e]=f,d[3*e+2]=p,d[3*e+1]=n<.06?m:Math.max(r(f,p)+.6*i.neck,v-.06,m)}for(let e=0;e<8;e++)for(let e=1,t=d[1];e<48;e++){let n=d[3*e+1];d[3*e+1]=.25*t+.5*n+.25*d[3*e+4],t=n}let A=0,j=0;for(let e=0;e<=48;e++)e&&(j+=Math.hypot(d[3*e]-d[3*e-3],d[3*e+1]-d[3*e-2],d[3*e+2]-d[3*e-1])),e===Math.max(0,k)&&(A=j),f[e]=j;for(let e=0;e<=48;e++){let t=Math.max(0,f[e]-A),n=j-f[e],r=(l-i.neck)*Math.max(0,1-t/Math.min(.55,.6*i.length+.05))**2,a=(o-i.neck)*Math.max(0,1-n/.4)**2,s=Math.max(0,(.1-n)/.1),c=Math.min(1,f[e]/(A+.08)),u=(i.neck*(1+.16*Math.sin(t*7+i.x*13))+r+a)*Math.sqrt(Math.max(0,1-s*s))*c*c*(3-2*c);p[e]=Math.max(0,1-t/.55)*Math.min(1,n/.3),f[e]=e===0||e===48?0:u}E(n++,i,e)}if(n=function(e,t){O.length=0;let n=new Map;for(let e of t.flying){let t=n.get(e.jet);t||n.set(e.jet,t=[]),t.push(e)}for(let r of n.values())for(let n=1,i=0;n<=r.length;n++)if(!(n<r.length&&j(r[n-1],r[n])<.9)){if(n-i>1&&e<32)M(e++,t,r.slice(i,n));else for(let e=i;e<n;e++)O.push(r[e]);i=n}return e}(n,e),u.visible=n>0,n){c.setDrawRange(0,n*48*18*6);for(let e of Object.values(c.attributes))e.clearUpdateRanges(),e.addUpdateRange(0,n*49*18*e.itemSize),e.needsUpdate=!0}},cones:y,mesh:u,loose:O}}(n,R),te=0,H=new ns(j,dx(g.uPale,L));for(let e of[N,P,F,H])e.frustumCulled=!1,e.receiveShadow=!0,e.visible=!1,n.add(e);let ne=new ti;n.add(ne);let U=new io,W=function(){let e=new Float32Array(1),t=new Float32Array(1),n=new Float32Array(1),r=new Float32Array(1),i=new Int32Array(1),a=new Float32Array(1),o=new Float32Array(1),s=new Float32Array(1),c=new Float32Array(1),l=new Int32Array(1),u=new Int32Array(1),d=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7],f=Array.from({length:256},(e,t)=>{let n=[];for(let e=0;e<d.length;e+=2){let r=d[e],i=d[e+1];(t>>r&1)!=(t>>i&1)&&n.push(r,i)}return n}),p=new Float32Array(18e4),m=new Float32Array(18e4),h=new Float32Array(18e4),g=new Float32Array(24e4),_=new Uint32Array(108e4),v={position:p,normal:m,color:h,media:g,index:_,vertices:0,indices:0},y=.7000000000000001,b=new Int32Array(1),x=new Int32Array(1),S=0,C=0,w=new Map,T=e=>{for(;b[e]!==e;)e=b[e]=b[b[e]];return e},E=(e,t,n)=>((e+64)*128+t+64)*128+n+64;function D(e,t){b.length<t&&(b=new Int32Array(Math.ceil(t*1.4)),x=new Int32Array(b.length)),w.clear();for(let n=0;n<t;n++){b[n]=n;let t=e[6*n],r=e[6*n+1],i=e[6*n+2],a=Math.floor(t/y),o=Math.floor(r/y),s=Math.floor(i/y);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++)for(let d=w.get(E(a+c,o+l,s+u))??-1;d>=0;d=x[d])(t-e[6*d])**2+(r-e[6*d+1])**2+(i-e[6*d+2])**2<y*y&&(b[T(d)]=T(n));let c=E(a,o,s);x[n]=w.get(c)??-1,w.set(c,n)}let n=new Map;for(let e=0;e<t;e++){let t=T(e),r=n.get(t);r?r.push(e):n.set(t,[e])}return n.values()}v.build=function(e,t,n,r,i,a){if(v.vertices=0,v.indices=0,!t)return v;S=0,C=0;for(let o of D(e,t))O(o,e,n,r,i,a);return v.vertices=S,v.indices=C,function(e,t){for(let n of[.55,-.57,.55,-.57,.4]){j(p,e,t);for(let t=0,r=0;t<e;t++,r+=3){let e=A[t];if(!e)continue;let i=n/e,a=1-n;p[r]=p[r]*a+k[r]*i,p[r+1]=p[r+1]*a+k[r+1]*i,p[r+2]=p[r+2]*a+k[r+2]*i}}for(let n=0;n<3;n++){j(m,e,t);for(let t=0;t<e;t++)if(A[t]){let e=t*3,n=m[e]+k[e]/A[t],r=m[e+1]+k[e+1]/A[t],i=m[e+2]+k[e+2]/A[t],a=Math.sqrt(n*n+r*r+i*i)||1;m[e]=n/a,m[e+1]=r/a,m[e+2]=i/a}}}(S,C),v};function O(d,v,y,b,x,w){let T=1e9,E=1e9,D=1e9,O=-1e9,k=-1e9,A=-1e9;for(let e of d){let t=6*e;T=Math.min(T,v[t]),E=Math.min(E,v[t+1]),D=Math.min(D,v[t+2]),O=Math.max(O,v[t]),k=Math.max(k,v[t+1]),A=Math.max(A,v[t+2])}let j=d.length>260?.072:.055,M,N,P;for(T=Math.floor((T-.34)/j-1)*j,E=Math.floor((E-.34)/j-1)*j,D=Math.floor((D-.34)/j-1)*j;M=Math.ceil((O+.34+j-T)/j)+1,N=Math.ceil((k+.34+j-E)/j)+1,P=Math.ceil((A+.34+j-D)/j)+1,!(M*N*P<=9e5);)j*=1.2;let F=M*N*P;if(e.length<F){let l=Math.min(9e5,Math.ceil(F*1.45));e=new Float32Array(l),t=new Float32Array(l),n=new Float32Array(l),r=new Float32Array(l),i=new Int32Array(l),a=new Float32Array(l),o=new Float32Array(l),s=new Float32Array(l),c=new Float32Array(l)}e.fill(0,0,F),t.fill(0,0,F),n.fill(0,0,F),r.fill(0,0,F),a.fill(0,0,F),o.fill(0,0,F),s.fill(0,0,F),c.fill(0,0,F),l.length<N*P&&(l=new Int32Array(Math.ceil(N*P*1.4)),u=new Int32Array(l.length)),l.fill(M,0,N*P),u.fill(-1,0,N*P);let I=M*N;for(let i of d){let d=6*i,f=y?.[i]||0,p=b?.[i]||0,m=w?.[i]||0,h=f===0?.318+Math.min(.034,Math.max(-.03,(v[d+5]-.31)*.32)):f===1?.306:.292,g=x?x[i]:1,_=Math.abs(g),S=g<0?.65:_<.75?1.6:1;h*=_;let C=h*h,O=v[d]-T,k=v[d+1]-E,A=v[d+2]-D,P=Math.ceil((O-h)/j),F=Math.floor((O+h)/j);for(let i=Math.ceil((A-.34)/j);i<=(A+.34)/j;i++){let h=i*j-A;for(let g=Math.ceil((k-.34)/j);g<=(k+.34)/j;g++){let _=(g*j-k)*S,y=h*h+_*_;if(y>=C)continue;let b=i*N+g;l[b]>P&&(l[b]=P),u[b]<F&&(u[b]=F);let x=b*M+P;for(let i=P;i<=F;i++,x++){let l=i*j-O,u=1-(y+l*l)/C;if(u<=0)continue;let h=u*u*u;e[x]+=h,t[x]+=h*v[d+3],n[x]+=h*v[d+4],r[x]+=h*v[d+5],f===1&&(a[x]+=h),m&&(c[x]+=h*m),f===2?(o[x]+=h,s[x]+=h*p):f===0&&(s[x]+=h*p)}}}}i.fill(-1,0,F);let L=[0,1,M,M+1,I,I+1,I+M,I+M+1],R=(e,t,n,r,i)=>{e<0||t<0||n<0||r<0||C+6>_.length||(i?(_[C++]=e,_[C++]=n,_[C++]=t,_[C++]=t,_[C++]=n,_[C++]=r):(_[C++]=e,_[C++]=t,_[C++]=n,_[C++]=t,_[C++]=r,_[C++]=n))},z=new Float32Array(8);for(let d=0;d<P-1;d++)for(let _=0;_<N-1;_++){let v=d*N+_,y=Math.max(0,Math.min(l[v],l[v+1],l[v+N],l[v+N+1])-1),b=Math.min(M-2,Math.max(u[v],u[v+1],u[v+N],u[v+N+1])),x=v*M+y;for(let l=y;l<=b;l++,x++){let u=0;for(let t=0;t<8;t++)z[t]=e[x+L[t]],z[t]>.46&&(u|=1<<t);if(u===0||u===255||S>=6e4)continue;let v=0,y=0,b=0,C=0,w=0,O=0,k=0,A=0,F=0,B=0,ee=0,V=0,te=0,H=0,ne=0,U=f[u];for(let e=0;e<U.length;e+=2){let t=U[e],n=U[e+1],r=(.46-z[t])/(z[n]-z[t]);v+=(t&1)+r*((n&1)-(t&1)),y+=(t>>1&1)+r*((n>>1&1)-(t>>1&1)),b+=(t>>2)+r*((n>>2)-(t>>2)),C++}for(let i=0;i<8;i++){let l=x+L[i];w+=t[l],O+=n[l],k+=r[l],A+=e[l],V+=a[l],te+=o[l],H+=s[l],ne+=c[l],F+=(i&1?1:-1)*z[i],B+=(i&2?1:-1)*z[i],ee+=(i&4?1:-1)*z[i]}let W=S*3,re=Math.sqrt(F*F+B*B+ee*ee)||1,G=l+v/C,K=_+y/C,ie=d+b/C;F/=re,B/=re,ee/=re,p[W]=T+G*j,p[W+1]=E+K*j,p[W+2]=D+ie*j,m[W]=-F,m[W+1]=-B,m[W+2]=-ee,h[W]=w/A,h[W+1]=O/A,h[W+2]=k/A;let q=0;for(let t=1;t<=10;t++){let n=Math.round(G+F*t),r=Math.round(K+B*t),i=Math.round(ie+ee*t);if(n<0||n>=M||r<0||r>=N||i<0||i>=P)break;let a=e[n+r*M+i*I];if(q+=j*Math.min(1,Math.max(0,(a-.12)/.68)),a<.46)break}if(g[4*S]=q,g[4*S+1]=V>0?V/A:-ne/A,g[4*S+2]=te/A,g[4*S+3]=H/A,i[x]=S++,!l||!_||!d)continue;let ae=u&1,oe=!ae;ae!==(u>>1&1)&&R(i[x-M-I],i[x-I],i[x-M],i[x],oe),ae!==(u>>2&1)&&R(i[x-1-I],i[x-1],i[x-I],i[x],oe),ae!==(u>>4&1)&&R(i[x-1-M],i[x-M],i[x-1],i[x],oe)}}}let k=new Float32Array(18e4),A=new Uint16Array(6e4);function j(e,t,n){k.fill(0,0,t*3),A.fill(0,0,t);for(let t=0;t<n;t+=3){let n=_[t],r=_[t+1],i=_[t+2],a=n*3,o=r*3,s=i*3;k[a]+=e[o],k[a+1]+=e[o+1],k[a+2]+=e[o+2],A[n]++,k[o]+=e[s],k[o+1]+=e[s+1],k[o+2]+=e[s+2],A[r]++,k[s]+=e[a],k[s+1]+=e[a+1],k[s+2]+=e[a+2],A[i]++}}return v}();U.setAttribute(`position`,new ga(W.position,3).setUsage(ot)),U.setAttribute(`normal`,new ga(W.normal,3).setUsage(ot)),U.setAttribute(`color`,new ga(W.color,3).setUsage(ot)),U.setIndex(new ga(W.index,1).setUsage(ot)),U.setAttribute(`media`,new ga(W.media,4).setUsage(ot));let re=new ns(U,R);re.frustumCulled=!1,re.castShadow=!0,re.receiveShadow=!0,n.add(re);let G=new Float32Array(9720),K=new Uint8Array(1620),ie=new Float32Array(1620),q=new Float32Array(1620),ae=new Float32Array(1620),oe=-1,se=-1,ce=b8(n,g),le=function(e){let t=function(){let e=new hu({color:0xffffff,roughness:.4,clearcoat:.55,clearcoatRoughness:.24,envMapIntensity:.4,specularIntensity:.6});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
    vec2 p = vec2(t * 150.0 + 1.6 * mn(vec2(th * 2.0, seed)), th * 13.0);
    p.y += 0.5 * mod(floor(p.x), 2.0);
    vec2 cell = floor(p), at = fract(p) - 0.5 - 0.3 * (vec2(mh(cell + seed), mh(cell.yx + 3.1)) - 0.5);
    float edge = clamp(fwidth(p.x) + fwidth(t) * 40.0, 0.04, 0.3);
    float dots = (1.0 - smoothstep(0.27 - edge, 0.27 + edge, length(at * vec2(1.0, 1.25)))) * step(0.22, mh(cell * 1.7 + seed));
    float belly = smoothstep(0.2, -0.6, cos(th));
    c = mix(c, vec3(0.24, 0.12, 0.04), band * mix(0.14, dots * 0.8, near) * (0.45 + 0.55 * belly));
    // Тонкая кольчатость кутикулы и тёплый отлив там, где она тоньше.
    float rings = sin(t * 520.0 + 3.0 * mn(vec2(t * 30.0, th * 3.0 + seed)));
    c *= 1.0 + 0.016 * rings * near;
    c = mix(c, vec3(0.72, 0.42, 0.3), 0.16 * (1.0 - age) * smoothstep(0.45, 0.8, mn(vec2(t * 9.0 + seed, th * 1.7))));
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
    c = mix(c, vec3(0.5, 0.3, 0.1), (1.0 - smoothstep(0.35, 0.85 + 0.22 * sin(atan(fan.y, fan.x) * 9.0), length(fan))) * 0.7);
    mgBump = near * (0.0022 * n2 + 0.0026 * band * dots - 0.0062 * fold + 0.0016 * mn(vec2(t * 110.0, th * 9.0)) + 0.0006 * rings);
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
    float jag = mn(vec2(vTear.y * 26.0, seed)) - 0.5, frill = mn(vec2(vTear.y * 95.0, seed + 7.0)) - 0.5;
    float d = length(vec2((vTear.x + 0.09 * jag + 0.04 * frill) / max(0.007, 0.024 + 0.034 * jag + 0.02 * frill), vTear.y / (vTear.z * (1.0 + 0.3 * frill))));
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
        #include <opaque_fragment>`)},e}(),n=new hu({color:1313285,roughness:.24,clearcoat:.6}),r=new hu({vertexColors:!0,roughness:.24,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:.45,emissive:1837317}),i=function(){let e=[],t=[];for(let t=0;t<9;t++){let n=t/8,r=.025*(1-n)**.8+.0015;for(let t=0;t<8;t++){let i=t/8*2*Math.PI;e.push(Math.cos(i)*r,-.09*n*n*n-.012*n+Math.sin(i)*r,.12*n)}}for(let e=0;e+1<9;e++)for(let n=0;n<8;n++){let r=e*8+n,i=e*8+(n+1)%8;t.push(r,i,r+8,i,i+8,r+8)}let n=new io;return n.setAttribute(`position`,new ya(e,3)),n.setIndex(t),n.computeVertexNormals(),n}(),a=new Uint8Array(i8*i8),o=new is(a,i8,i8,k);o.magFilter=o.minFilter=c,o.needsUpdate=!0;let s=[],l=t=>(t.frustumCulled=!1,t.castShadow=t.receiveShadow=!0,t.visible=!1,e.add(t),t);function u(){let e=new io,a=r8,o=(t,n)=>e.setAttribute(t,new ga(new Float32Array(a*n),n).setUsage(ot));o(`position`,3),o(`normal`,3),o(`skin`,4),o(`tear`,4),o(`extra`,4),o(`age`,1),o(`wet`,2),e.setIndex(new ga(new Uint16Array((n8-1)*e8*6+144e3),1).setUsage(ot));let c=new io,u=[];for(let e=0;e+1<28;e++)for(let t=0;t<9;t++){let n=e*10+t,r=n+9+1;u.push(n,n+1,r,n+1,r+1,r)}for(let e of[`position`,`normal`,`color`])c.setAttribute(e,new ga(new Float32Array(840),3).setUsage(ot));c.setIndex(u);let d=c.attributes.color.array;for(let e=0;e<28;e++)for(let t=0;t<=9;t++){let n=u8((f8(e*.42,t%9*.35)-.42)*3.2,0,1),r=3*(e*10+t);d[r]=.66-.42*n,d[r+1]=.36-.19*n,d[r+2]=.24-.19*n}let f={mesh:l(new ns(e,t)),gut:l(new ns(c,r)),hooks:[l(new ns(i,n)),l(new ns(i,n))],at:new Float32Array(60),gutAt:new Float32Array(30),key:``,layout:``};return s.push(f),f}u();let d=null,f=new Float64Array(231),p=new Float32Array(77),m=new Float32Array(77),h=new Float32Array(20),g=new Float32Array(462),_=new Float32Array(3*r8),v=new Float32Array(3*r8),y=Array.from({length:3},()=>({d:new Float32Array(r8),open:new Float32Array(r8),side:new Int8Array(r8),n:new Float32Array(3*r8)})),b=new Uint16Array((n8-1)*e8*6),x=new Float32Array(77),S=new Q,C=new Q,w=new Q,T=new Q,E=new Q,D=new er,O=new Q,A=new Q,j=new Q,M=new Q;function N(e,t,n,r,i){let a=e.x;for(let t=n;t<=r;t++){let i=Math.max(n,t-1),o=Math.min(r,t+1),s=0;for(let e=i;e<o;e++)s+=Math.hypot(a[3*e+3]-a[3*e],a[3*e+4]-a[3*e+1],a[3*e+5]-a[3*e+2]);h[t]=u8(Math.sqrt(Math.max(1e-6,e.arc[o]-e.arc[i])/(s||1e-6)),.86,1.17)}let o=e.free&&e.alive?e.arousal*e.life:0;for(let s=n*4;s<=i*4;s++){let i=s/4,c=Math.min(r-1,i|0),l=i-c,u=3*Math.max(n,c-1),d=3*c,g=3*(c+1),_=3*Math.min(r,c+2),v=l*l,y=v*l,b=-.5*y+v-.5*l,S=1.5*y-2.5*v+1,C=-1.5*y+2*v+.5*l,w=.5*y-.5*v;for(let e=0;e<3;e++)f[3*s+e]=a[u+e]*b+a[d+e]*S+a[g+e]*C+a[_+e]*w;let T=x[s]=(e.arc[c]*(1-l)+e.arc[c+1]*l)/e.length;if(o>.02){let n=o*.17*Math.sin(t.time*14-T*10+e.seed)*Math.sin(Math.PI*Math.min(1,T*1.15))*(.4+.6*e.size);f[3*s]-=Math.sin(e.heading)*n,f[3*s+2]+=Math.cos(e.heading)*n}let E=u8(e.fill[c],0,1.5)*(1-l)+u8(e.fill[c+1],0,1.5)*l,D=e.free&&e.alive?.075*e.life*Math.max(0,Math.sin(e.phase-i*.42)):0,O=.8+.2*Math.sqrt(Math.min(1,T/.07));p[s]=e.R*u6(T)*(h[c]*(1-l)+h[c+1]*l)*(.5+.5*Math.sqrt(E))*(1+D)*O,m[s]=1-Math.min(1,E)}}function P(e,t,n,r,i,a,o){let s=e.attributes.position.array,c=e.attributes.normal.array;for(let e=t;e<=n;e++)for(let r=0;r<=e8;r++){let i=e*99+3*r,a=e*99+3*((r+e8-1)%e8),o=e*99+3*((r+1)%e8),l=Math.min(n,e+1)*99+3*r,u=Math.max(t,e-1)*99+3*r,d=s[o]-s[a],f=s[o+1]-s[a+1],p=s[o+2]-s[a+2],m=s[l]-s[u],h=s[l+1]-s[u+1],g=s[l+2]-s[u+2],_=f*g-p*h,v=p*m-d*g,y=d*h-f*m,b=1/(Math.hypot(_,v,y)||1);c[i]=_*b,c[i+1]=v*b,c[i+2]=y*b}for(let e=0;e<=e8;e++){if(r){let n=t*99+3*e;c[n]=-a.x,c[n+1]=-a.y,c[n+2]=-a.z}if(i){let t=n*99+3*e;c[t]=o.x,c[t+1]=o.y,c[t+2]=o.z}}}let F=(e,t,n)=>{let r=3*Math.max(t,e-2),i=3*Math.min(n,e+2);return S.set(f[i]-f[r],f[i+1]-f[r+1],f[i+2]-f[r+2]).normalize()},I=new Q;function L(e,t){let n=Math.abs(S.y)<.7?e.slant[t]:0,r=Math.cos(n),i=Math.sin(n);return I.set(S.x*r-S.z*i,S.y,S.x*i+S.z*r).normalize()}function R(e,t,n,r,i,a){return-((i[a]-t)*e.x+(i[a+1]-n)*e.y+(i[a+2]-r)*e.z)/Math.max(.4,S.dot(e))}let z=(e,t,n,r)=>{let i=Math.cos(n),a=Math.sin(n),o=e.seed+3.7*t,s=o%6.2832,c=Math.atan2(Math.sin(n-s),Math.cos(n-s));return{out:r*(.34*Math.max(0,f8(i*2.1+o,a*2.1)-.42)+.22*(f8(i*5.5+o,a*5.5)-.45)+.13*Math.exp(-((c/.6)**2))),pinch:.34*Math.max(0,f8(i*2.8,a*2.8+o)-.3)+.06*(f8(i*8+o,a*8)-.5)}};function B(e,t,n,r,i,a,o){let s=e[t]-n,c=e[t+1]-r,l=e[t+2]-i,u=s*S.x+c*S.y+l*S.z;e[t]+=S.x*a-(s-S.x*u)*o,e[t+1]+=S.y*a-(c-S.y*u)*o,e[t+2]+=S.z*a-(l-S.z*u)*o}function ee(e,t,n,r,i,a,o,s){F(r,i,a);let c=L(e,o),l=3*r,u=0;for(let e=0;u<2.4*p[r]+.05;e++){let o=r-s*e;if(o<i||o>a)break;e&&(u+=Math.hypot(f[3*o]-f[3*(o+s)],f[3*o+1]-f[3*(o+s)+1],f[3*o+2]-f[3*(o+s)+2]));for(let r=0,i=(n-s*e)*3*33;r<=e8;r++,i+=3){let n=R(c,f[l],f[l+1],f[l+2],t,i);e&&n*s>=0||(t[i]+=S.x*n,t[i+1]+=S.y*n,t[i+2]+=S.z*n)}}for(let i=0;i<3;i++){let a=[1,.5,.18][i];for(let c=0,u=(n-s*i)*3*33;c<=e8;c++,u+=3){let n=z(e,o,a8[c],p[r]);B(t,u,f[l],f[l+1],f[l+2],s*n.out*a,n.pinch*a)}}}let V=new Q,te=new Q,H=new Q,ne=new Q,U=new Q,W=new hu({vertexColors:!0,roughness:.1,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:.35,color:0xc8bfb6}),re=[];function G(){let e=new io,t=[];for(let t of[`position`,`normal`,`color`])e.setAttribute(t,new ga(new Float32Array(339),3).setUsage(ot));for(let e=0;e<28;e++)t.push(0,1+(e+1)%28,1+e);for(let e=0;e+1<4;e++)for(let n=0;n<28;n++){let r=1+e*28+n,i=1+e*28+(n+1)%28;t.push(r,i,r+28,i,i+28,r+28)}e.setIndex(t);let n=l(new ns(e,W));return n.castShadow=n.receiveShadow=!1,re.push(n),n}G();let K=e=>{for(let t=1;t<Cv.length;t++)if(e<=Cv[t][1]){let[n,r]=Cv[t-1],[i,a]=Cv[t];return n+(i-n)*(e-r)/(a-r||1)}return 0},ie=[0,0,0];function q(e,t,n,r,i){let o=.74*u8(1.9-(n-e.height(t,r))/i,0,1);if(o<=.02)return;e.material(t,r,ie);let s=2*$/i8,c=ie[0]+.1*i,l=ie[2]-.06*i,u=2.1*i,d=.95*i,f=Math.max(0,Math.floor((c-u+$)/s)),p=Math.min(i8-1,Math.ceil((c+u+$)/s)),m=Math.max(0,Math.floor((l-u+$)/s)),h=Math.min(i8-1,Math.ceil((l+u+$)/s));for(let e=m;e<=h;e++)for(let t=f;t<=p;t++){let n=Math.hypot((t+.5)*s-$-c,(e+.5)*s-$-l);if(n>=u)continue;let r=u8((n-d)/(u-d),0,1),i=255*o*(1-r)*(1-r);i>a[e*i8+t]&&(a[e*i8+t]=i)}}let ae=null,oe=!1;return{load:function(e){ae=e.spec.maggots?Object.assign(Object.create(e.comedones),{sim:e}):null;for(let e of s)e.mesh.visible=e.gut.visible=e.hooks[0].visible=e.hooks[1].visible=!1,e.well&&(e.well.visible=!1),e.key=e.layout=``,e.at.fill(0),e.gutAt.fill(0);a.fill(0),o.needsUpdate=!0,oe=!0;for(let e of re)e.visible=!1;if(ae)for(;s.length<ae.list.length;)u();if(ae)for(;re.length<ae.list.length;)G()},update:function(){if(!ae)return;let e=oe;oe=!1,ae.list.forEach((t,n)=>{let r=s[n],i=!t.body.gone;r.mesh.visible=i,!i&&r.well&&(r.well.visible=!1),i?(function(e,t,n){let r=n.sim.grid,i=e.free?19:Math.min(19,e.base+Math.max(4,Math.ceil((e.out+e.lift+.75)/e.step))),a=!1;for(let n=0;n<60&&!a;n++)a=Math.abs(e.x[n]-t.at[n])>.004;let o=0;for(let t=0;t<20;t++)o+=Math.round(e.body.press[t]*12)*(t+1)+Math.round(e.fill[t]*30)*(t+7)+Math.round(e.coat[t]*3e3)*(t+3)*101;o+=Math.round(e.life*10)*7919;for(let t of e.cuts)t.split&&(o+=Math.min(10,(n.time-t.split.at)*20|0)*15013+Math.round(t.split.len*40)+Math.round(e.well.volume*6e3)*131071);let s=i+`:`+e.version+`:`+e.alive+`:`+Math.round(e.seed*1e3)+`:`+o+`:`+(e.alive?0:Math.min(9,(n.time-e.died)*2|0));if(!a&&s===t.key)return!1;t.key=s,t.at.set(e.x);let c=t.mesh.geometry,u=c.attributes.position.array,h=c.attributes.normal.array,k=c.attributes.skin.array,I=c.attributes.tear.array,V=c.attributes.extra.array,te=c.attributes.age.array,H=c.attributes.wet.array,ne=.5*(1-e.life),U=e.alive?ne:Math.min(1,Math.max(ne,(n.time-e.died)/4)),W=0,re=0,G=!1,K=``,ie=c.index.array,q=e.cuts.filter(e=>e.split).slice(0,3).map(e=>e.split);t.well&&(t.well.visible=!1);let ae=q.map(t=>.26*e.R*u8((n.time-t.at)/.45,.15,1)),oe=(e,t,n)=>{ie[re++]=e,ie[re++]=t,ie[re++]=n},se=(e,t)=>{for(let n=e;n<t;n++)for(let e=0;e<e8;e++){let t=n*33+e,r=t+e8+1;oe(t,t+1,r),oe(t+1,r+1,r)}},ce=(e,t)=>{let n=q[e];return t>n.from-.05&&t<n.from+n.len?ae[e]*(1-u8((t-n.from)/n.len,0,1))**.6:0},le=[0,0,0],ue=[0,0,0],de=[0,0,0],fe=(e,t)=>{for(let n=0;n<4;n++)for(let n=0;n<q.length;n++){if(n===e||q[n].phi===null)continue;let r=((t-q[n].phi)%Math.PI+1.5*Math.PI)%Math.PI-.5*Math.PI;Math.abs(r)<.7&&(t+=(r<0?-1:1)*(.72-Math.abs(r)))}return t},pe=(e,t)=>{let n=e*11-Math.floor(e*11),r=Math.min(n,1-n);return t===1||t===-1?1:1-.085*Math.exp(-((r/.095)**2))+.018*Math.sin(Math.PI*n)-.022*Math.exp(-(((r-.16)/.035)**2))},J=(t,n,i,a,o,s,c,l)=>{Math.abs(S.y)>.75?T.set(Math.cos(e.lean+e.roll),0,Math.sin(e.lean+e.roll)):T.set(0,1,0),G&&T.multiplyScalar(.45).addScaledVector(E,.55),C.copy(T).addScaledVector(S,-T.dot(S)).normalize(),E.copy(C),G=!0,w.crossVectors(S,C);let d=o*19,f=Math.min(18,d|0),p=e.body.press[f]+(e.body.press[f+1]-e.body.press[f])*(d-f),m=t=>e.coat[t]/(.02*e.radius[t]*e.step/.03),h=u8(m(f)+(m(f+1)-m(f))*(d-f),0,1),g=e.red[f],b=!e.free&&f>=e.base?1.4*e.R:0,x=r.height(t,i)-b,D=1.15*e.R,O=o*11-Math.floor(o*11),A=pe(o,s);for(let t=0;t<q.length;t++){let n=q[t];le[t]=s===0||s===-1?ce(t,o*e.length):0,le[t]&&n.phi===null&&(n.phi=fe(t,Math.atan2(n.nx*w.x+n.nz*w.z,n.nx*C.x+n.nz*C.z))),ue[t]=n.phi===null?0:Math.cos(n.phi),de[t]=n.phi===null?0:Math.sin(n.phi)}let j=s===0||s===2?.065*Math.exp(-(((O-.16)/.11)**2)):0,M=s===1?.5*Math.exp(-(((c-.5)/.14)**2)):0,N=s===-1?Math.exp(-(((c-.86)/.13)**2))*(1-l):0;for(let d=0;d<=e8;d++){let m=a8[d],b=o8[d],T=s8[d],E=W*33+d,O=A;b<-.55&&(O+=j*(-b-.55)/.45),s===1&&(O*=1+.2*(T*T-.35)*(1-c)+M*c8[d]);let P=0,F=0,L=0,R=1,z=0;if(s!==2)for(let t of e.cuts){if(t.kind===`stump`||t.split)continue;let n=o*e.length-t.arc,r=(t.half??0)+.45;if(Math.abs(n)>r)continue;let i=Math.atan2(t.dx*w.x+t.dy*w.y+t.dz*w.z,t.dx*C.x+t.dy*C.y+t.dz*C.z),s=Math.atan2(Math.sin(m-i),Math.cos(m-i))*a,c=t.half??Math.max(.055,t.long*e.R*1.1),l=Math.cos(t.tilt),u=Math.sin(t.tilt),d=n*l-s*u,f=n*u+s*l;(!L||Math.abs(d)<Math.abs(P))&&(P=d,F=f,R=c,L=1),z+=(t.long>.5?.34:.16)*Math.exp(-((d/.09)**2))*Math.exp(-((f/(1.3*c))**2))}let B=l>.02?l*(.34*(f8(o*34+e.seed,m*2.4)-.5)+.18*(f8(o*90,m*6+e.seed)-.5)):0,ee=N*l8[d],ne=a*O*(1+B-z)*(1+.09*ee),re=b*ne*(1-.6*l)*(1-.55*p),G=T*ne*(1+.14*l)*(1+.35*p),K=ee*e.R*.11,ie=t+C.x*re+w.x*G-S.x*K,ae=n+C.y*re+w.y*G-S.y*K,oe=i+C.z*re+w.z*G-S.z*K;q.length&&(_[3*E]=t,_[3*E+1]=n,_[3*E+2]=i,v[3*E]=S.x,v[3*E+1]=S.y,v[3*E+2]=S.z);for(let e=0;e<q.length;e++){let t=y[e],n=ue[e],r=de[e],i=re*n+G*r-q[e].off;t.d[E]=i,t.side[E]=i<0?-1:1,t.open[E]=le[e],t.n[3*E]=C.x*n+w.x*r,t.n[3*E+1]=C.y*n+w.y*r,t.n[3*E+2]=C.z*n+w.z*r}if(b<-.2&&s!==2&&(e.free||f<e.base)){let t=r.height(ie,oe),n=ae-t;if(n<.42*e.R&&n>-.3*e.R){let r=u8((-.2-b)/.45,0,1),i=u8((.42*e.R-n)/(.24*e.R),0,1);ae+=(t-.012-ae)*r*r*(3-2*r)*i}}u[3*E]=ie,u[3*E+1]=ae,u[3*E+2]=oe,k[4*E]=o,k[4*E+1]=d/e8*2*Math.PI,k[4*E+2]=s,k[4*E+3]=e.seed%17,I[4*E]=P,I[4*E+1]=F,I[4*E+2]=R,I[4*E+3]=L,V[4*E]=T*c,V[4*E+1]=b*c,V[4*E+2]=U,V[4*E+3]=u8((ae-x+.1*e.R)/D,0,1),te[E]=e.size,H[2*E]=h,H[2*E+1]=g}return W++},me=(t,r,i,a,o,s)=>{F(t,r,i);let c=p[t],l=x[t],d=W,m=L(e,s),g=1+.9*u8((n.time-(e.cuts.find(e=>e.kind===`stump`&&e.k===s)?.at??n.time))/2.5,0,1),_=(e.seed+1.9*s)%6.2832;for(let n=0;n<t8.length;n++){let r=t8[a>0?n:t8.length-1-n],i=a*(-.12*c*(1-r*r)*Math.min(1,r*3)+.34*c*g*Math.max(0,1-r/.75)),d=J(f[3*t]+S.x*i,f[3*t+1]+S.y*i,f[3*t+2]+S.z*i,c*r,l,2,r,o);for(let n=0;n<=e8;n++){let i=d*33+n,o=n%e8/e8*2*Math.PI,l=Math.cos(o),p=Math.sin(o),v=r<.9?(f8(l*r*4+e.seed+t,p*r*4)-.5)*.46*c+(f8(l*r*11,p*r*11+s)-.5)*.2*c+.2*c*g*Math.max(0,Math.cos(o-_))*Math.sin(Math.PI*r):0,y=R(m,f[3*t],f[3*t+1],f[3*t+2],u,3*i);for(let e=0;e<3;e++)u[3*i+e]+=S.getComponent(e)*(v*a+y);let b=z(e,s,a8[n],c);B(u,3*i,f[3*t],f[3*t+1],f[3*t+2],a*b.out*r*r,b.pinch*r*r);let x=C.x*l+w.x*p,T=C.y*l+w.y*p,E=C.z*l+w.z*p,D=.55*r,O=m.x*a+x*D,k=m.y*a+T*D,A=m.z*a+E*D,j=1/Math.hypot(O,k,A);h[3*i]=O*j,h[3*i+1]=k*j,h[3*i+2]=A*j}}se(d,W-1)},Y=0,he=[[u,3],[h,3],[k,4],[I,4],[V,4],[te,1],[H,2],[_,3],[v,3]],ge=(e,t,n)=>{let r=Y++;for(let[i,a]of he)for(let o=0;o<a;o++)i[a*r+o]=i[a*e+o]+(i[a*t+o]-i[a*e+o])*n;for(let i=0;i<q.length;i++){let a=y[i];a.d[r]=a.d[e]+(a.d[t]-a.d[e])*n,a.open[r]=a.open[e]+(a.open[t]-a.open[e])*n,a.side[r]=a.side[e]===a.side[t]?a.side[e]:a.d[r]<0?-1:1;for(let i=0;i<3;i++)a.n[3*r+i]=a.n[3*e+i]+(a.n[3*t+i]-a.n[3*e+i])*n}return r},_e=(e,t,n)=>{if(t===q.length){for(let t=1;t+1<e.length;t++)oe(e[0],e[t],e[t+1]);return}let r=y[t];if(t===n||!e.some(e=>r.open[e]>0)||Y+4*e.length+16>r8){_e(e,t+1,n);return}let i=[],a=[],o=[];for(let t=0;t<e.length;t++){let n=e[t],s=e[(t+1)%e.length],c=r.d[n],l=r.d[s];if((c>=0?i:a).push(n),r.side[n]=c>=0?1:-1,c>=0==l>=0)continue;let u=c/(c-l),d=ge(n,s,u),f=ge(n,s,u);r.d[d]=r.d[f]=0,r.side[d]=1,r.side[f]=-1,i.push(d),a.push(f),o.push(d)}n<0&&o.length===2&&ve(t,o[0],o[1]),i.length>2&&_e(i,t+1,n),a.length>2&&_e(a,t+1,n)},ve=(t,n,r)=>{if(Y+80>r8)return;let i=q[t],a=y[t];for(let o of[1,-1]){let[[s,c,l],[d,f,p]]=[n,r].map(n=>{let r=[a.n[3*n],a.n[3*n+1],a.n[3*n+2]],s=1/(Math.hypot(...r)||1);for(let e=0;e<3;e++)r[e]*=s;let c=k[4*n]*e.length,l=u8((c-i.from)/i.len,0,1),d=u[3*n]-_[3*n],f=u[3*n+1]-_[3*n+1],p=u[3*n+2]-_[3*n+2],m=v[3*n],g=v[3*n+1],b=v[3*n+2],x=d*(g*r[2]-b*r[1])+f*(b*r[0]-m*r[2])+p*(m*r[1]-g*r[0])>0;return[0,.5,1].map(a=>{let s=ge(n,n,0),d=x?.5*a:1-.5*a,f=a===.5?(f8(c*14+e.seed,d*26)-.5)*.09*e.R*o:0;for(let e=0;e<3;e++){let t=_[3*n+e]+r[e]*i.off;u[3*s+e]=u[3*n+e]+(t-u[3*n+e])*a+r[e]*f,h[3*s+e]=-o*r[e]-.3*v[3*n+e]}k[4*s+1]=d*6.283,k[4*s+2]=2,k[4*s+3]=e.seed%17,I[4*s]=I[4*s+1]=I[4*s+3]=0,I[4*s+2]=1,V[4*s]=2*d-1,V[4*s+1]=-.17+.5*(f8(c*7,d*9+e.seed)-.5),V[4*s+2]=U,V[4*s+3]=u8(.85-.6*l-.2*Math.sin(Math.PI*d),.15,1),H[2*s]=.3,H[2*s+1]=.1;for(let e=0;e<q.length;e++){let n=y[e];if(e===t){n.d[s]=0,n.side[s]=o;continue}let r=-q[e].off;for(let e=0;e<3;e++)r+=(u[3*s+e]-_[3*s+e])*n.n[3*s+e];n.d[s]=r,n.side[s]=r<0?-1:1}return s})}),m=[0,1,2].map(e=>u[3*d+e]-u[3*s+e]),g=[0,1,2].map(e=>u[3*l+e]-u[3*s+e]),b=(m[1]*g[2]-m[2]*g[1])*h[3*s]+(m[2]*g[0]-m[0]*g[2])*h[3*s+1]+(m[0]*g[1]-m[1]*g[0])*h[3*s+2];for(let[e,n,r]of[[s,d,f],[s,f,c],[c,f,p],[c,p,l]])_e(b>=0?[e,n,r]:[e,r,n],0,t)}},ye=()=>{Y=W*33;let e=re;b.set(ie.subarray(0,e)),re=0;for(let t=0;t<e;t+=3)_e([b[t],b[t+1],b[t+2]],0,-1);for(let e=0;e<q.length;e++){let t=y[e];for(let e=0;e<Y;e++){if(!(t.open[e]>0))continue;let n=t.side[e]*t.open[e]/(Math.hypot(t.n[3*e],t.n[3*e+1],t.n[3*e+2])||1);for(let r=0;r<3;r++)u[3*e+r]+=t.n[3*e+r]*n}}},be=(t,n)=>{let r=q[0],i=[];for(let a=t;a<=n;a++){let t=a/76,n=t*e.length;if(n>r.from+r.len)break;i.push([a,t,n,1])}i.length&&r.phi!==null&&xe(i,t,n,Math.cos(r.phi),Math.sin(r.phi))},xe=(n,r,i,a,o)=>{let s=u8(e.well.volume/n6,0,1);if(s<.04||n.length<2)return;let c=q[0],u=c.from+c.len*.6*(1-s),[h,_,v,y]=n.find(e=>e[2]>=u)??n[n.length-1],b=function(e){if(e.well)return e.well;let t=new io,n=[];for(let e of[`position`,`normal`])t.setAttribute(e,new ga(new Float32Array(1881),3).setUsage(ot));for(let e=0;e<3;e++)for(let t=0;t<10;t++)for(let r=0;r<18;r++){let i=e*209+t*19+r,a=i+18+1;n.push(i,a,i+1,i+1,a,a+1)}return t.setIndex(n),e.well=l(new ns(t,d??=new hu({color:0xd8a63c,roughness:.09,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.8,specularIntensity:1,emissive:1839106,transparent:!0,opacity:.93}))),e.well.castShadow=!1,e.well}(t),x=b.geometry,C=x.attributes.position.array,w=x.attributes.normal.array;F(h,r,i);let T=m[h],E=Math.min(18,_*19|0),D=e.body.press[E],O=p[h]*pe(_,0)*y,k=O*(1-.6*T)*(1-.55*D),A=O*(1+.14*T)*(1+.35*D),j=o*o/(k*k)+a*a/(A*A),M=c.off*a*o*(1/(A*A)-1/(k*k)),N=c.off*c.off*(a*a/(k*k)+o*o/(A*A))-1,P=Math.sqrt(Math.max(0,M*M-j*N)),I=(-M-P)/j,L=(-M+P)/j,R=6*h,z=g.subarray(R,R+3),B=g.subarray(R+3,R+6),ee=[0,1,2].map(e=>-z[e]*o+B[e]*a),V=[0,1,2].map(e=>z[e]*a+B[e]*o),te=[-S.x,-S.y,-S.z],H=[0,0,0],ne=e=>[0,1,2].map(t=>f[3*h+t]+z[t]*(c.off*a-e*o)+B[t]*(c.off*o+e*a)+H[t]),U=ne((I+L)/2);for(let e=1;e<q.length;e++){let t=q[e];if(t.phi===null)continue;let n=[0,1,2].map(e=>z[e]*Math.cos(t.phi)+B[e]*Math.sin(t.phi)),r=n.reduce((e,t,n)=>e+t*(U[n]-f[3*h+n]),0)<t.off?-1:1;for(let t=0;t<3;t++)H[t]+=n[t]*r*ce(e,v)}let W=Math.max(.03,ce(0,v)),re=(L-I)/2,G=(e,t,n,r,i)=>{for(let a=0;a<=10;a++)for(let o=0;o<=18;o++){let s=a/10*Math.PI,c=o%18/18*2*Math.PI,l=e*209+a*19+o,u=[Math.sin(s)*Math.cos(c),Math.sin(s)*Math.sin(c),Math.cos(s)],d=1+.34*(f8(u[0]*2.2+i,u[1]*2.2+u[2]*1.7)-.5),f=0,p=0,m=0;for(let e=0;e<3;e++)C[3*l+e]=t[e];for(let e=0;e<3;e++){for(let t=0;t<3;t++)C[3*l+t]+=n[e][t]*u[e]*r[e]*d;let t=u[e]/r[e];f+=n[e][0]*t,p+=n[e][1]*t,m+=n[e][2]*t}let h=1/(Math.hypot(f,p,m)||1);w[3*l]=f*h,w[3*l+1]=p*h,w[3*l+2]=m*h}},K=(e,t,n)=>(e[1]*t[2]-e[2]*t[1])*n[0]+(e[2]*t[0]-e[0]*t[2])*n[1]+(e[0]*t[1]-e[1]*t[0])*n[2],ie=K(ee,V,te)<0?V.map(e=>-e):V;G(0,ne((I+L)/2),[ee,ie,te],[re*(.6+.32*s),W*(.75+.55*s),.018+.055*s*s+.015*s],e.seed),[I,L].forEach((t,n)=>{let r=u8(s*1.6-.45-.2*n,0,1),i=n?1:-1,a=ne(t*.98),o=.04+.16*r,c=a.map((e,t)=>e-te[t]*o*.8),l=ee.map(e=>e*i),u=K(te,ie,l)<0?ie.map(e=>-e):ie,d=r>0?1:.001;G(1+n,c,[te,u,l],[o*d,W*.8*(.5+.5*r)*d,(.022+.02*r)*d],e.seed+7*(n+1))}),x.attributes.position.needsUpdate=x.attributes.normal.needsUpdate=!0,b.visible=!0},X=!1;for(let[t,r]of e.runs){let a=!e.free&&r>=e.base?Math.min(r,i):r;if(a<=t)continue;N(e,n,t,r,a);let o=t*4,s=a*4,l=t===0,d=a===19;K+=t+`-`+a+`;`,G=!1,l||(me(o,o,s,-1,m[o],t),G=!1);let h=W,_=new Q,v=new Q;if(l){_.copy(F(o,o,s));let e=p[o],t=m[o];for(let n=0;n<10;n++){let r=n/10,i=e*(.34*Math.sqrt(1-r**4)-.27*(1-r*r)**2)*(1-.6*t);J(f[0]-S.x*i,f[1]-S.y*i,f[2]-S.z*i,e*r,0,-1,r,t)}}for(let e=o;e<=s;e++)F(e,o,s),J(f[3*e],f[3*e+1],f[3*e+2],p[e],e/76,0,1,m[e]),q.length&&g.set([C.x,C.y,C.z,w.x,w.y,w.z],6*e);if(d){v.copy(F(s,o,s));let e=p[s],t=3*s;X=!0;for(let n=1;n<=7;n++){let r=n/7*Math.PI/2,i=e*1.5*Math.sin(r);J(f[t]+S.x*i,f[t+1]+S.y*i,f[t+2]+S.z*i,e*Math.cos(r),1,1,Math.cos(r),m[s])}A.copy(C),j.copy(w),M.copy(S)}let y=W-1;se(h,y),P(c,h,y,l,d,_,v),l||ee(e,u,h,o,o,s,t,-1),!d&&a===r&&(ee(e,u,y,s,o,s,r,1),G=!1,me(s,o,s,1,m[s],r)),q.length&&e.arc[t]<q[0].from+q[0].len&&e.arc[a]>q[0].from&&be(o,s)}q.length&&ye(),c.setDrawRange(0,re);let Se=(e,t)=>{e.clearUpdateRanges(),e.addUpdateRange(0,t),e.needsUpdate=!0},Ce=q.length?Y:W*33;Se(c.attributes.position,3*Ce),Se(c.attributes.normal,3*Ce),Se(c.attributes.extra,4*Ce),Se(c.attributes.wet,2*Ce);let we=K+e.version+`:`+q.length+`:`+Math.round(e.seed*1e3);if(we!==t.layout||q.length?(t.layout=we,Se(c.attributes.skin,4*Ce),Se(c.attributes.tear,4*Ce),Se(c.attributes.age,Ce),Se(c.index,re)):e.cuts.length&&Se(c.attributes.tear,4*Ce),t.hooks[0].visible=t.hooks[1].visible=X,X){let n=p[76];D.makeBasis(j,A,M);let r=n*.95+(e.alive?.045*Math.max(0,Math.sin(e.phase)):0),i=e.R/.3*(1-.3*m[76]);for(let e=0;e<2;e++){let a=(e?1:-1)*n*.36;O.set(f[228],f[229],f[230]).addScaledVector(M,r).addScaledVector(j,a).addScaledVector(A,-.24*n),t.hooks[e].position.copy(O),t.hooks[e].quaternion.setFromRotationMatrix(D),t.hooks[e].scale.setScalar(i)}}return!0}(t,r,ae)&&(e=!0),function(e,t){let n=e.gut,r=n.len>.03&&!e.off[n.root];if(t.gut.visible=r,!r)return!1;let i=!1;for(let e=0;e<30&&!i;e++)i=Math.abs(n.x[e]-t.gutAt[e])>.004;if(!i)return!1;t.gutAt.set(n.x);let a=t.gut.geometry,o=a.attributes.position.array,s=a.attributes.normal.array,c=(e,t)=>{let r=Math.min(8,e|0),i=e-r,a=3*Math.max(0,r-1),o=3*r,s=3*(r+1),c=3*Math.min(9,r+2),l=i*i,u=l*i,d=-.5*u+l-.5*i,f=1.5*u-2.5*l+1,p=-1.5*u+2*l+.5*i,m=.5*u-.5*l;return t.set(n.x[a]*d+n.x[o]*f+n.x[s]*p+n.x[c]*m,n.x[a+1]*d+n.x[o+1]*f+n.x[s+1]*p+n.x[c+1]*m,n.x[a+2]*d+n.x[o+2]*f+n.x[s+2]*p+n.x[c+2]*m)};te.set(0,1,0);for(let t=0;t<28;t++){let n=t/27*9;c(n,ne),c(Math.min(9,n+.15),U),c(Math.max(0,n-.15),V),V.subVectors(U,V).normalize(),te.addScaledVector(V,-te.dot(V)),te.lengthSq()<1e-4&&te.set(1,0,0).addScaledVector(V,-V.x),te.normalize(),H.crossVectors(V,te);let r=t/27,i=1+.55*Math.max(0,1-r*6),a=((t/8.5+1.2*f8(t*.11,e.seed))%1-.5)/.14,s=1-.24*Math.exp(-a*a)*Math.min(1,r*5),l=e.R*.38*i*s*(1-.25*r)*(.74+.52*f8(t*.27+e.seed,3.1))*Math.sqrt(Math.max(0,1-r**10)),u=e.R*.75*(f8(t*.3+e.seed,7.7)-.5)*Math.min(1,r*4);ne.addScaledVector(H,u);for(let n=0;n<=9;n++){let r=n%9/9*2*Math.PI,i=Math.cos(r),a=Math.sin(r),s=3*(t*10+n),c=te.x*i+H.x*a,u=te.y*i+H.y*a,d=te.z*i+H.z*a,f=l*(.9+.2*f8(t*.45+e.seed,i*1.6+a*2.3));o[s]=ne.x+c*f,o[s+1]=ne.y+u*f,o[s+2]=ne.z+d*f}}a.computeVertexNormals();for(let e=0;e<28;e++){let t=3*e*10,n=t+27;for(let e=0;e<3;e++)s[t+e]=s[n+e]=(s[t+e]+s[n+e])/2}return a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0,!0}(t,r)&&(e=!0)):((r.hooks[0].visible||r.gut.visible)&&(e=!0),r.gut.visible=r.hooks[0].visible=r.hooks[1].visible=!1)}),e&&function(e){let t=e.sim.grid;a.fill(0);for(let n of e.list){for(let r=0;r<20;r++)n.off[r]||!n.free&&r>=n.base&&(r-n.base)*n.step-n.out-n.lift>=-.05||q(t,n.x[3*r],n.x[3*r+1],n.x[3*r+2],e.thick(n,r));if(n.gut.len>.03&&!n.off[n.gut.root])for(let e=1;e<10;e++)q(t,n.gut.x[3*e],n.gut.x[3*e+1],n.gut.x[3*e+2],.3*n.R)}o.needsUpdate=!0}(ae),ae.list.forEach((e,t)=>{let n=re[t];if(!n)return;n.visible=!1;let r=e.pool;if(!e.free||!e.hole||r.volume<.004)return;let[i,a,o]=e.hole,s=ny(e),c=r.blood/r.volume,l=r.tone.map((e,t)=>e/((t<3?r.volume-r.blood:r.blood)||1)),u=ry.depth*s*e.lip,d=Math.max(.02,e.depth-u),f=s*K(r.deep)*1.12,p=a-.006-u-r.deep*d,m=n.geometry,h=m.attributes.position.array,g=m.attributes.normal.array,_=m.attributes.color.array,v=Math.min(.06,.3*f),y=(t,n,r,a,u,d,f)=>{h[3*t]=n,h[3*t+1]=r,h[3*t+2]=a;let p=1/Math.hypot(u,d,f);g[3*t]=u*p,g[3*t+1]=d*p,g[3*t+2]=f*p;let m=c;if(c>0&&c<1){let t=(n-i)/s,r=(a-o)/s,l=f8(2.4*t+1.7*f8(3*r,e.seed)+e.seed,2.4*r+t);m=u8(c+(l-.5)*1.1,0,1)}for(let e=0;e<3;e++)_[3*t+e]=l[e]*(1-m)+l[3+e]*m};y(0,i,p,o,0,1,0);for(let e=1;e<=4;e++)for(let t=0;t<28;t++){let n=t/28*2*Math.PI,r=e/4,a=Math.cos(n),s=Math.sin(n),c=v*r**6,l=6*v*r**5/f;y(1+(e-1)*28+t,i+a*f*r,p+c,o+s*f*r,-a*l,1,-s*l)}m.attributes.position.needsUpdate=m.attributes.normal.needsUpdate=m.attributes.color.needsUpdate=!0,n.visible=!0})},shade:o,materials:[t,n,r,W]}}(n),ue=function(){let{textures:[e,t,n],height:r}=function(){let e=()=>{let e=document.createElement(`canvas`);return e.width=C8,e.height=224,e},t=e(),n=e(),r=e(),i=[t,n,r].map(e=>e.getContext(`2d`).createImageData(C8,224)),a=new Float32Array(C8*224),o=new Float32Array(C8*224),s=new Float32Array(C8*224),c=C8/S8,l=224/2.1;for(let e of nx()){let t=e.r+.05;for(let n=Math.max(0,(e.y-t)*l|0);n<Math.min(224,(e.y+e.run+t)*l);n++){let r=n/l,i=w8((r-e.y)/(e.run||.001)),a=e.x+.05*Math.sin(r*11+e.sway)*i,u=e.r*(r<e.y||!e.run?1:1.1-.5*i),d=r<e.y?1:1-.7*i;for(let i=Math.floor((a-t)*c);i<(a+t)*c;i++){let t=i/c,l=r<e.y?r-e.y:r>e.y+e.run?r-e.y-e.run:0,f=Math.hypot(t-a,l)/u+.5*(ex((t+S8)%S8,r,24,24,17)-.5),p=n*C8+(i%C8+C8)%C8;o[p]=Math.max(o[p],(1-T8(.45,1.5,f))*d);let m=Math.hypot(t-e.x,r-e.y)/(1.5*e.r);m<1&&(s[p]=Math.max(s[p],Math.sqrt(1-m*m)))}}}let u=(e,t,n,r,i)=>{e[0]+=(t-e[0])*i,e[1]+=(n-e[1])*i,e[2]+=(r-e[2])*i},d=Float32Array.from({length:C8},(e,t)=>.058+.018*(ex(t/c,0,4,1,5)-.5)+.03*(T8(.3,.7,ex(t/c,0,8,1,23))-.5)),f={h:0,tone:0,flow:0},p=(e,t,n,r)=>{r.flow=t+.42*(ex(e,t,1.4,1.6,n)-.5)+.07*(ex(e,t,6,6,n+1)-.5);let i=function(e,t,n,r,i){let a=Math.round(S8/n),o=e*a/S8,s=t/r,c=Math.floor(o),l=Math.floor(s),u=9,d=9,f=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=((c+t)%a+a)%a,r=l+e+i*977,p=c+t+.5+.8*(E8(n,r)-.5)-o,m=l+e+.5+.8*(E8(r,n+7)-.5)-s,h=p*p+m*m;h<u?(d=u,u=h,f=E8(n+3,r+5)):h<d&&(d=h)}return tx.near=Math.sqrt(u),tx.next=Math.sqrt(d),tx.id=f,tx}(e+.14*(ex(e,t,5,5,n+2)-.5),r.flow,.7,.12,n);r.h=Math.sqrt(T8(0,.5,i.next-i.near))*(.62+.38*i.id),r.tone=i.id},m={h:0,tone:0,flow:0},h=[0,0,0];for(let e=0;e<224;e++)for(let t=0;t<C8;t++){let n=e*C8+t,r=t/c,g=e/l,_=r+.12*(ex(r,g,3,3,1)-.5)+.04*(ex(r,g,11,11,2)-.5),v=g+.1*(ex(r,g,3,3,3)-.5)+.035*(ex(r,g,11,11,4)-.5),y=d[t],b=ex(r,g,38,38,9),x=ex(r,g,70,70,10);p(_,v,41,f),p(_+.37,v+.05,47,m);let S=f.h>=m.h?f:m,C=S.h,w=T8(.15,1.35,v);h[0]=204+26*w,h[1]=86+66*w,h[2]=88+56*w,u(h,242,194,184,T8(.35,.95,C)*(.25+.5*w)*(.5+S.tone)),u(h,146,34,44,T8(.5,.06,C)*(.65-.2*w));let T=ex(r,S.flow+.03*(b-.5),4,62,52);u(h,250,220,212,T8(.55,.9,T)*C*(.18+.34*w)),u(h,178,50,58,T8(.56,.86,ex(_,v,1.4,1.8,14))*.32);let E=T8(y+.3,y+.03,g);u(h,214,104,104,E*.72),u(h,172,34,42,E*T8(.7,.92,ex(_+.5*v,v-.02*x,13,13,29))*.55),u(h,238,176,164,T8(y+.055,y,g)*.65);let D=.44+.34*(C-.55)*(1-.7*E)+.07*(T-.5)*(1-E),O=.17+.14*b,k=T8(.68,.9,ex(_+.34*(ex(r,g,4,4,55)-.5),v+.3*(ex(r,g,4,4,56)-.5),1.6,2.2,19)*.66+ex(_+.5*v,v,7,7,20)*.34+.1*Math.exp(-(((g-2.1)/.25)**2)));u(h,138,8,18,k*.6),O+=(.07-O)*k;let A=o[n],j=s[n];(A>0||j>0)&&(u(h,132,4,12,A*.82),u(h,182,16,22,j*j*.85),D+=.04*A+.12*j,O+=(.04-O)*Math.max(A,j));let M=1-T8(y-.016,y+.016,g+.008*(b-.5));if(M>0){let e=[220,160,142];u(e,208,142,126,T8(.55,.85,ex(r,g,6,30,58))*.4),u(e,196,108,102,T8(y-.03,y,g)*.75),u(h,e[0],e[1],e[2],M),D+=(.5+.12*(ex(r,g,14,30,59)-.5)-D)*M,O+=(.46-O)*M}let N=(1+(.09*(b-.5)+.06*(x-.5))*(1-.6*M))*(1-.14*T8(1.6,2.1,g));D=w8(D+(.04*(b-.5)+.03*(x-.5))*(1-M)),a[n]=D;let P=4*n;for(let e=0;e<3;e++)i[0].data[P+e]=h[e]*N,i[1].data[P+e]=255*D;i[2].data[P+1]=255*w8(O),i[2].data[P+2]=255*M,i[0].data[P+3]=i[1].data[P+3]=i[2].data[P+3]=255}return{textures:[t,n,r].map((e,t)=>{e.getContext(`2d`).putImageData(i[t],0,0);let n=new xs(e);return t||(n.colorSpace=et),n.wrapS=tc,n.anisotropy=8,n}),height:a}}(),i=new hu({map:e,bumpMap:t,bumpScale:3,roughnessMap:n,roughness:1,clearcoat:.85,clearcoatRoughness:.1,envMapIntensity:.45,side:2});{let e=i,t=function(){let e=new Uint8Array(1048576),t=(e,t,n,r,i)=>{let a=e*n,o=t*r,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=l*l*(3-2*l),f=u*u*(3-2*u),p=(e,t)=>E8((e%n+n)%n+i*71,(t%r+r)%r+i*131);return(p(s,c)*(1-d)+p(s+1,c)*d)*(1-f)+(p(s,c+1)*(1-d)+p(s+1,c+1)*d)*f};for(let n=0;n<512;n++)for(let r=0;r<512;r++){let i=r/512,a=n/512,o=.15*(t(i,a,5,5,1)-.5)+.045*(t(i,a,16,16,10)-.5),s=1-Math.abs(2*t(i+a+o,a+o,11,30,2)-1),c=1-Math.abs(2*t(i-a+o,a-o,10,26,3)-1),l=T8(.38,.62,t(i,a,4,4,4)),u=.4*T8(.55,1,s+(c-s)*l)+.34*t(i,a,90,90,5)+.14,d=.5*t(i,a,110,110,8)+.3*t(i,a,48,96,9)+.1,f=4*(n*512+r);e[f]=255*w8(u),e[f+2]=255*w8(d),e[f+3]=255}let n=new is(e,512,512);return n.wrapS=n.wrapT=tc,n.magFilter=c,n.minFilter=u,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}();e.onBeforeCompile=e=>{e.uniforms.grainMap={value:t};let n=Cf.bumpmap_pars_fragment.replace(/texture2D\( bumpMap, ([^)]+) \)\.x/g,`wallHeight( $1 )`).replace(`vec2 dHdxy_fwd()`,`
        uniform sampler2D grainMap;
        float grainSkin;
        float fineAt(vec2 uv) {
          vec3 t = texture2D(grainMap, uv * vec2(${(S8/1.6).toFixed(4)}, ${1.3125.toFixed(4)})).rgb;
          return mix(t.r, t.b, grainSkin) - 0.5;
        }
        float wallHeight(vec2 uv) { return texture2D(bumpMap, uv).x + 0.035 * fineAt(uv); }
        vec2 dHdxy_fwd()`);e.fragmentShader=e.fragmentShader.replace(`#include <bumpmap_pars_fragment>`,n).replace(`#include <map_fragment>`,`#include <map_fragment>
        grainSkin = texture2D(roughnessMap, vMapUv).b;
        diffuseColor.rgb *= 1.0 + mix(0.42, 0.12, grainSkin) * fineAt(vMapUv);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
        material.clearcoat *= 1.0 - 0.9 * grainSkin;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * 0.05;`)}}let a=new ns(new io,i);a.receiveShadow=!0;let o=null,s=null,l=null,d=null,f=null,p=e=>(e/40)**1.5;function m(e){let t=e.out,n=a.geometry.attributes.position,r=n.array,i=0;o.forEach(([e,n,a],o)=>{let c=3*e,u=t[c+1],m=s[o],h=u-m;l[o]=u;for(let e=0;e<41;e++){let s=p(e),l=(1-s)*(1-s),u=1-Math.min(1,s*2.1/.035),g=-.35*h*Math.sin(Math.PI*Math.min(1,s*1.6))+d[o*41+e]+.035*Math.sqrt(1-u*u);r[i]=t[c]+n*g,r[i+1]=m+(f[o]-m)*s+h*l,r[i+2]=t[c+2]+a*g,i+=3}}),n.needsUpdate=!0,a.geometry.computeVertexNormals()}return{mesh:a,material:i,load:function(e){let t=e.M,n=[],i=[],c=[],u=[];o=[];let h=[[e=>e,0,-1],[e=>e*t+t-1,1,0],[e=>(t-1)*t+t-1-e,0,1],[e=>(t-1-e)*t,-1,0]];h.forEach(([e,a,s],l)=>{let d=o.length*41;for(let i=0;i<t;i++){let d=i===0?h[(l+3)%4]:i===t-1?h[(l+1)%4]:null;o.push([e(i),a+(d?.[1]??0),s+(d?.[2]??0)]);let f=(l+i/(t-1))*x8/S8,m=T8(0,6,Math.min(i,t-1-i)),g=(Math.round(f*C8)%C8+C8)%C8;u.push(-2.1-.22*m*(ex(f*S8%S8,0,1.5,1,31)-.3));for(let e=0;e<41;e++){let t=p(e),i=r[Math.min(223,Math.round(t*223))*C8+g];n.push(f,1-t),c.push(m*T8(.04,.18,t)*.2*(i-.45))}}for(let e=0;e+1<t;e++)for(let t=0;t+1<41;t++){let n=d+e*41+t,r=n+41;i.push(n,r,n+1,r,r+1,n+1)}}),s=Float32Array.from(o,([t])=>e.out[3*t+1]),l=s.slice(),d=Float32Array.from(c),f=Float32Array.from(u),a.geometry.dispose();let g=a.geometry=new io;g.setAttribute(`position`,new ga(new Float32Array(3*o.length*41),3).setUsage(ot)),g.setAttribute(`uv`,new ya(n,2)),g.setIndex(i),m(e),g.computeBoundingSphere()},update:function(e){if(o){for(let t=0;t<o.length;t++)if(Math.abs(e.out[3*o[t][0]+1]-l[t])>.003){m(e);return}}}}}();ue.mesh.name=`rim`;let de=null;n.add(ue.mesh);let fe=null,pe=-1,J=new WeakMap,me=new ps(new ru(1,20,12),new hu({roughness:.08,ior:1.42}),80);me.frustumCulled=!1,me.receiveShadow=!0,me.count=0,me.setColorAt(0,new ci),n.add(me);let Y=new ei,he=new ci,ge=new Uint8Array(1620),_e=[0,0,0],ve=Math.round($*20),ye=new Float32Array(ve*ve).fill(-9),be=e=>Math.max(0,Math.min(ve-1,Math.floor((e+$)*10))),xe=(e,t)=>ye[be(t)*ve+be(e)],X=function(){let e=new Float32Array(27e4),t=new Float32Array(27e4),n=new Float32Array(27e4),r=new Float32Array(36e4),i=new Uint32Array(54e4),a=new Float32Array(36e4),o=new Float32Array(9e4),s=new Float32Array(27e4),c=new Float32Array(9e4),l={position:e,normal:t,color:n,media:r,rim:a,index:i,vertices:0,indices:0},u=new Float32Array(9e4),d=new Float32Array(9e4),f=new Float32Array(9e4),p=new Uint8Array(9e4),m=new Float32Array(9e4),h=new Float32Array(9e4),g=new Float32Array(9e4),_=new Float32Array(54e4),v=new Int32Array(9e4),y=new Uint8Array(9e4),b=new Int32Array(9e4),x=[ox,.044].map(()=>({rise:new Float32Array(sx*sx),stamp:new Int32Array(sx*sx)})),S=new Map,C=0,w=new Float32Array(9e4),T=new Float32Array(9e4),E=new Uint8Array(9e4),D=new Int32Array(9e4),O=new Float32Array(9e4),k=new Int32Array(9e4),A=new Int32Array(9e4),j=new Uint8Array(9e4),M=new Float32Array(9e4),N=new Float32Array(9e4),P=new Float32Array(9e4),F=new Float32Array(9e4),I=new Float32Array(9e4),L=new Float32Array(9e4),R=new Float32Array(9e4),z=new Float32Array(9e4),B=new Float32Array(9e4),ee=new Float32Array(9e4),V=new Uint8Array(9e4);function te(e,t,n,r,i){let a=2*i+1;for(let t=0;t<r;t+=n){let r=0;for(let a=0;a<=i&&a<n;a++)r+=e[t+a];for(let o=0;o<n;o++)F[t+o]=r/a,o+i+1<n&&(r+=e[t+o+i+1]),o>=i&&(r-=e[t+o-i])}for(let e=0;e<n;e++){let o=0;for(let t=e,a=0;a<=i&&t<r;a++,t+=n)o+=F[t];for(let s=e;s<r;s+=n)t[s]=o/a,s+(i+1)*n<r&&(o+=F[s+(i+1)*n]),s>=i*n&&(o-=F[s-i*n])}}let H=_0?128:136,ne=new Float32Array(H*H).fill(-9),U=e=>Math.max(0,Math.min(H-1,Math.round(e/.14)+H/2));l.top=(e,t)=>ne[U(t)*H+U(e)];function W(F,W,re,G){let K=1e9,q=1e9,ae=-1e9,oe=-1e9,se=0,ce=0,le=0;for(let e of re){let t=F.x[3*e],n=F.x[3*e+2];K=Math.min(K,t),q=Math.min(q,n),ae=Math.max(ae,t),oe=Math.max(oe,n),se+=F.volume[e],F.kind[e]===2&&(ce+=F.volume[e]),le+=(F.clot[e]+F.dried[e])*F.volume[e]}if(!(se>0))return;le=Math.min(1,le/se),ce/se*(1-le);let ue=.55+Math.min(.5,.2*Math.max(0,se-.3));K-=ue,q-=ue,ae+=ue,oe+=ue;let de=(ae-K)*(oe-q)/(ox*ox),fe=S.get(re[0])??!1;de>12e3?fe=!0:de<8500&&(fe=!1),S.set(re[0],fe);let pe=de>7e3&&fe?.044:ox;for(;((ae-K)/pe+3)*((oe-q)/pe+3)>36e3;)pe*=1.2;K=Math.floor(K/pe)*pe,q=Math.floor(q/pe)*pe;let J=Math.ceil((ae-K)/pe)+1,me=Math.ceil((oe-q)/pe)+1;if(l.vertices+J*me>9e4)return;let Y=J*me;u.fill(0,0,Y),g.fill(0,0,Y),_.fill(0,0,Y*6),p.fill(0,0,Y);let he=e=>(p[e]||(p[e]=1,d[e]=W.height(K+e%J*pe,q+(e/J|0)*pe),f[e]=d[e]+W.depth,I[e]=W.furrow?.()??.0045),d[e]),ge=e=>(he(e),f[e]-d[e]),_e=!1,ve=!1;for(let e of re){let t=F.kind[e]===2,n=F.clot[e],r=F.pace[e]*7.31%1,i=F.pace[e]*91,a=F.x[3*e]+n*.1*Math.sin(i),o=F.x[3*e+2]+n*.1*Math.cos(i*1.7),s=F.kind[e]===0?F.runny?.[e]??.35:.35,c=t?0:Math.max(0,1-2.2*s),l=t?0:Math.max(0,s-.5)*2,d=(t?.3:.27)*(1+.35*G(a,o)*(1-n))*(1+n*(.3-.55*(r*3%1)))*(1-.2*c+.24*l),f=3*F.volume[e]*(1+n*(r-.45)*.6+c*(r-.45)*.5)/(Math.PI*d*d),p=F.col[3*e],m=F.col[3*e+1],h=F.col[3*e+2],v=1/(d*d),y=F.kind[e]===0?-(F.clarity?.[e]??0):F.clot[e]+F.dried[e],b=F.pigment[e];b>.005&&(_e=!0),b<.995&&(ve=!0);let x=.35+Math.max(0,Math.min(1,ie[e]/.16)),S=(F.pace[e]-.8)*2,C=F.hollow?.[e]?F.x[3*e+1]+.05+50*Math.max(0,se-.009):9,w=F.pace[e]*17.3,T=Math.cos(w),E=Math.sin(w),D=1+.7*(r*5%1),O=d*Math.sqrt(D);for(let e=Math.max(0,Math.ceil((o-O-q)/pe));e<=Math.min(me-1,(o+O-q)/pe);e++){let t=q+e*pe-o,n=O*O-t*t;if(n<=0)continue;let r=Math.sqrt(n);for(let n=Math.max(0,Math.ceil((a-r-K)/pe)),i=Math.min(J-1,(a+r-K)/pe);n<=i;n++){let r=K+n*pe-a,i=r*T+t*E,o=t*T-r*E,s=(i*i/D+o*o*D)*v;if(s>=1)continue;let c=e*J+n,l=(1-s)*(1-s),d=l*l*x,w=6*c;C<9&&he(c)>C||(u[c]+=f*l,g[c]+=d,_[w]+=p*d,_[w+1]+=m*d,_[w+2]+=h*d,_[w+3]+=b*d,_[w+4]+=y*d,_[w+5]+=S*d)}}}let ye=8e-4+.0045*(1-ce/se)+.03*le,be=0,xe=!0;y.fill(0,0,Y);let X=e=>ge(e)>=.025,Se=e=>{let t=e%J;y[e]=1,b[be++]=e,t&&he(e-1),t<J-1&&he(e+1),e>=J&&he(e-J),e+J<Y&&he(e+J)};for(let e=0;e<Y;e++){if(!(u[e]>2e-4))continue;let t=e%J;(X(e)||t&&X(e-1)||t<J-1&&X(e+1)||e>=J&&X(e-J)||e+J<Y&&X(e+J))&&Se(e)}let Ce=(e,t)=>{let n=d[e]+u[e],r=d[t]+u[t];if(r>n){let i=e;e=t,t=i;let a=n;n=r,r=a}let i=n-r-ye;if(i<=0||f[t]-d[t]<.025)return;let a=Math.min(i*.24,u[e]*.25);if(a>2e-5){if(xe=!0,u[e]-=a,u[t]+=a,!g[t]){let n=g[e]||1;for(let r=0;r<6;r++)_[6*t+r]=_[6*e+r]/n*1e-4;g[t]=1e-4}y[t]||Se(t)}};for(let e=0;e<10&&xe;e++){let t=be,n=e&1;xe=!1;for(let e=0;e<t;e++){let r=b[n?t-1-e:e],i=r%J;i<J-1&&Ce(r,r+1),r+J<Y&&Ce(r,r+J),i&&!y[r-1]&&Ce(r,r-1),r>=J&&!y[r-J]&&Ce(r,r-J)}}let we=(.28-.08*ce/se)*pe,Te=0;for(let e=0;e<Y;e++)if(u[e]>.18){let t=e%J;t>1&&t<J-2&&e>=2*J&&e<Y-2*J&&(A[Te++]=e)}if(Te){j.fill(0,0,Y);let e=Te;for(let t=0;t<e;t++)j[A[t]]=1;let t=(t,n,r)=>{he(n);let i=d[t]+u[t]-d[n]-u[n]-we*r;if(!(i>.004))return!1;let a=Math.min(i*.45,(u[t]-.108)*.4);if(!(a>1e-4))return!1;if(u[t]-=a,u[n]+=a,!g[n]){let e=g[t]||1;for(let r=0;r<6;r++)_[6*n+r]=_[6*t+r]/e*1e-4;g[n]=1e-4}let o=n%J;return!j[n]&&u[n]>.18&&o>1&&o<J-2&&n>=2*J&&n<Y-2*J&&e<A.length&&(j[n]=1,A[e++]=n),!0};for(let n=0,r=!0;n<28&&r;n++){r=!1;let i=e;for(let e=0;e<i;e++){let a=A[n&2?i-1-e:e];he(a),u[a]<=.18||(n&1?(t(a,a-J-1,Math.SQRT2)&&(r=!0),t(a,a-J+1,Math.SQRT2)&&(r=!0),t(a,a+J-1,Math.SQRT2)&&(r=!0),t(a,a+J+1,Math.SQRT2)&&(r=!0)):(t(a,a-1,1)&&(r=!0),t(a,a+1,1)&&(r=!0),t(a,a-J,1)&&(r=!0),t(a,a+J,1)&&(r=!0)))}}}let Ee=w.fill(0,0,Y),et=T;for(let[e,t,n,r,i,a,o]of W.bodies??[]){let s=o+.3,c=r-e,l=a-n,u=c*c+l*l||1,d=Math.max(1,Math.ceil((Math.min(e,r)-s-K)/pe)),f=Math.min(J-2,Math.floor((Math.max(e,r)+s-K)/pe)),p=Math.max(1,Math.ceil((Math.min(n,a)-s-q)/pe)),m=Math.min(me-2,Math.floor((Math.max(n,a)+s-q)/pe));for(let r=p;r<=m;r++)for(let a=d;a<=f;a++){let s=K+a*pe,d=q+r*pe,f=Math.max(0,Math.min(1,((s-e)*c+(d-n)*l)/u)),p=Math.hypot(s-e-c*f,d-n-l*f)-o;if(p>=.3)continue;let m=r*J+a,h=p<=0?1:(1-p/.3)**2,g=t+(i-t)*f+o*(1.44-1);h>Ee[m]&&(Ee[m]=h,et[m]=g)}}W.bodies?.length&&E.fill(0,0,Y);let tt=e=>e<0||e>=Y?!1:(E[e]||(E[e]=ge(e)<.025&&!W.open?.(K+e%J*pe,q+(e/J|0)*pe)?1:2),E[e]===1),nt=e=>tt(e)&&tt(e-2)&&tt(e+2)&&tt(e-2*J)&&tt(e+2*J)&&tt(e-J-1)&&tt(e-J+1)&&tt(e+J-1)&&tt(e+J+1),rt=0;if(W.bodies?.length)for(let e=J+1;e<Y-J-1;e++)Ee[e]>=.5&&nt(e)&&(D[rt++]=e);for(let e=0;e<8&&rt;e++)for(let t=0;t<rt;t++){let n=D[e&1?rt-1-t:t],r=0,i=0,a=n;for(let e of[n-1,n+1,n-J,n+J])u[e]>ax&&nt(e)&&(r+=d[e]+u[e],i++,g[e]>g[a]&&(a=e));if(!i)continue;let o=r/i-d[n];if(!(o<=u[n])&&(u[n]=o,!g[n]&&a!==n)){for(let e=0;e<6;e++)_[6*n+e]=_[6*a+e]/g[a]*1e-4;g[n]=1e-4}}let it=0;for(let e=0;e<Y;e++)it+=u[e];for(let e=0;e<3;e++){for(let e=0;e<Y;e+=J){let t=e+J-1;m[e]=m[t]=0;for(let n=e+1;n<t;n++)m[n]=(u[n]*2+u[n-1]+u[n+1])*.25}for(let e=J;e<Y-J;e++)u[e]=(m[e]*2+m[e-J]+m[e+J])*.25}let at=ce/se,ot=1-.65*at,st=Math.max(1,Math.round((.03+.05*ot)/pe)),ct=ax+.03*ot;te(u,M,J,Y,st),te(M,M,J,Y,st);for(let e=0;e<Y;e++){let t=M[e]-ct;if(P[e]=0,(u[e]>ax*.5||t>-ct*.5)&&ge(e)>=.025)t=u[e]-ax;else if(u[e]>ax*.6&&t>-ct&&t<.09){he(e);let t=K+e%J*pe,n=q+(e/J|0)*pe;P[e]=(I[e]-.0045)*2.2+.03*(bv(t*2.7,n*2.7)-.5)+.01*(bv(t*6.5,n*6.5)-.5)}M[e]=t}te(P,P,J,Y,2);for(let e=0;e<Y;e++)M[e]+=Math.max(-.007,P[e]);let lt=pe*Math.SQRT2,ut=(e,t)=>t>0==e>0?9:e/(e-t);for(let e=0;e<Y;e++){let t=e%J,n=e/J|0,r=M[e];if(m[e]=9,!t||t===J-1||!n||n===me-1)continue;let i=ut(r,M[e-1]),a=ut(r,M[e+1]),o=ut(r,M[e-J]),s=ut(r,M[e+J]),c=Math.min(i,a),l=Math.min(o,s);if(c===9&&l===9)continue;let u=c===9?0:i<a?-c:c,d=l===9?0:o<s?-l:l,f=u,p=d;if(c!==9&&l!==9){let e=u*u+d*d;f=e?u*d*d/e:0,p=e?d*u*u/e:0}L[e]=t+f,R[e]=n+p,m[e]=Math.sqrt(f*f+p*p)*pe}let dt=(e,t,n,r)=>{for(let i=e;i!==t;i+=n){let e=i%J,t=i/J|0;for(let n of r){let r=i+n;if(m[r]>=m[i]+lt||m[r]===9)continue;let a=e-L[r],o=t-R[r],s=Math.sqrt(a*a+o*o)*pe;s<m[i]&&(m[i]=s,L[i]=L[r],R[i]=R[r])}}};dt(J+1,Y-J-1,1,[-1,-J,-J-1,-J+1]),dt(Y-J-2,J,-1,[1,J,J+1,J-1]);let ft=(e,t)=>{if(!(M[e]>0)||g[e])return;let n=e;for(let r of t)g[e+r]>g[n]&&(n=e+r);if(n!==e){for(let t=0;t<6;t++)_[6*e+t]=_[6*n+t]/g[n]*1e-4;g[e]=1e-4}},pt=[-1,-J,-J-1,-J+1,1,J],mt=[1,J,J+1,J-1,-1,-J];for(let e=J+1;e<Y-J-1;e++)ft(e,pt);for(let e=Y-J-2;e>J;e--)ft(e,mt);for(let e=0;e<Y;e++)h[e]=M[e]>0?0:Math.max(-.09,-.6*m[e]);for(let e=0;e<Y;e++)P[e]=+(M[e]>0),N[e]=M[e]>0?u[e]:0;let ht=Math.max(2,Math.round(.2/pe));te(N,N,J,Y,ht),te(P,P,J,Y,ht);let gt=.56-.38*at,_t=.15*ot,vt=e=>Math.max(3*pe,Math.min(.3,e*(1+1.4*at))),yt=(e,t)=>{let n=K+e%J*pe,r=q+(e/J|0)*pe,i=Math.min(1,m[e]/(vt(t)*(.85+.75*bv(n*2.2+7,r*2.2)))),a=i*(2-i);return a+.3*(Math.sqrt(a)-a)},bt=0;for(let e=0;e<Y;e++){let t=e%J;if(!(M[e]>0)||!t||t===J-1||e<J||e>=Y-J)continue;let n=he(e),r=f[e]-n<.025,i=u[e];r&&(i=Math.max(i,_t,P[e]>0?1.15*N[e]/P[e]:0));let a=n+i-f[e];a>0&&(i-=a-gt*Math.tanh(a/gt)),h[e]=i,bt+=r?i*yt(e,i):i}let xt=bt?Math.max(.85,Math.min(1.2,it/bt)):1,St=Math.max(.05,Math.min(1,(se/.032)**1.1));for(let e=0;e<2;e++){u.set(h.subarray(0,Y));for(let e=1;e<me-1;e++)for(let t=1;t<J-1;t++){let n=e*J+t,r=u[n];if(r<=0)continue;let i=4*(he(n)+r),a=4;u[n-1]>0&&(i+=he(n-1)+u[n-1],a++),u[n+1]>0&&(i+=he(n+1)+u[n+1],a++),u[n-J]>0&&(i+=he(n-J)+u[n-J],a++),u[n+J]>0&&(i+=he(n+J)+u[n+J],a++);let o=f[n]-d[n]>=.025?1:Math.max(0,Math.min(1,m[n]/(4*pe)-.25));h[n]=r+(Math.max(2e-4,Math.min(r*1.4+.01,i/a-d[n]))-r)*o}}if(be){let e=xt*St;for(let t=0;t<Y;t++)O[t]=h[t]>0?he(t)+h[t]*e:0;let t=0;for(let e=1;e<me-1;e++)for(let n=1;n<J-1;n++){let r=e*J+n;y[r]&&h[r]>0&&h[r-1]>0&&h[r+1]>0&&h[r-J]>0&&h[r+J]>0&&(k[t++]=r)}for(let e=0,n=!0;e<20&&n;e++){n=!1;for(let r=0;r<t;r++){let i=k[e&1?t-1-r:r],a=(O[i-1]+O[i+1]+O[i-J]+O[i+J])*.25-O[i];a>.0015&&(O[i]+=a*1.5,n=!0)}}for(let n=0;n<t;n++){let t=k[n];h[t]=(O[t]-he(t))/e}}if(W.bodies?.length)for(let e=J+1;e<Y-J-1;e++){if(!Ee[e]||!(h[e]>.015)||!nt(e))continue;let t=he(e)+h[e],n=g[e]?_[6*e+3]/g[e]:0,r=Math.min(.17*Math.max(0,1-2*n)*Ee[e]*Math.min(1,h[e]/.08),Math.max(0,et[e]-t));h[e]+=r}let Ct=pe===ox?x[0]:pe===.044?x[1]:null;if(Ct&&W.dt!==void 0){let e=1-Math.exp(-W.dt*(20+25*ce/se)),t=Math.round(K/pe)+sx/2,n=Math.round(q/pe)+sx/2;for(let r=1;r<me-1;r++){let i=(n+r)*sx+t,a=n+r>=0&&n+r<sx;for(let n=1;n<J-1;n++){let o=r*J+n,s=i+n;if(!(!(h[o]>0)||!a||t+n<0||t+n>=sx)){if(Ct.stamp[s]===C-1){let t=h[o]-Ct.rise[s];t<.3&&t>-.3&&(h[o]=Ct.rise[s]+t*e)}Ct.rise[s]=h[o],Ct.stamp[s]=C}}}}let wt=l.vertices,Tt=wt,Et=!1;for(let t=0;t<Y;t++){v[t]=-1,W.lid&&(c[t]=9);let i=t%J,s=t/J|0;if(!i||!s||i===J-1||s===me-1)continue;let l=9,u=!1;if(h[t]<=0){let e=0,n=0;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=t+r*J+i;h[a]>0&&(n+=he(a)+h[a]*xt*St,e++)}if(e)l=n/e;else if(h[t]<=-.075||ge(t)>=.025)continue;u=e>0&&!(M[t]>0)&&ge(t)<.025}let d=K+i*pe,p=q+s*pe;if(Math.abs(d)>$||Math.abs(p)>$)continue;if(u){let e=e=>M[t-e]>0&&M[t+e]>0;(e(1)||e(J)||e(J+1)||e(J-1))&&!(e(1)&&e(J))&&(u=!1)}if(u){let e=0,n=0,r=0;for(let i=0;i<2&&!r;i++)for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){if((i?o&&a:!(o&&a)&&(o||a))===!1||!(M[t+a*J+o]>0))continue;let s=Math.max(0,Math.min(.96,M[t]/(M[t]-M[t+a*J+o])));e+=o*s,n+=a*s,r++}r?(d+=e/r*pe,p+=n/r*pe):u=!1}v[t]=Tt;let y=he(t),b=f[t]-y>.08?W.void?.(d,p)??0:0,x=h[t]>0?h[t]*xt*St:0;if(x>.03&&g[t]){let e=6*t,n=g[t],r=-_[e+4]/n,i=_[e+3]/n,a=_[e+5]/n,o=Math.max(0,1-2.4*Math.max(0,r))*Math.max(0,1-2*i)*Math.min(1,(x-.03)/.12);o>0&&(x*=1+o*(.62*(bv(d*4.4+a*2.7,p*4.4)-.5)+.34*(bv(d*10.5,p*10.5+a*4.1)-.5)))}let S=f[t]-y>=.025;x>0&&!S&&(x*=yt(t,x));let C=x>0?0:Math.min(y+Math.min(0,h[t]),l-.005),w=x>0?y+Math.min(.011,.6*m[t])+x:u?y-.004:l===9?C:S?l-.004:y>l?l-.005:y+.004;if(x>0&&W.cones){let e=0;for(let t of W.cones){let n=Math.hypot(d-t.x,p-t.z);n>=rx.wide||(n<t.near&&(t.near=n,t.base=w),e=Math.max(e,t.lift*(1-(n/rx.wide)**2)**3))}w+=e*Math.min(1,m[t]/.12)}if(W.lid){let e=W.lid(d,p)-.012,n=W.ring,r=n?Math.max(0,Math.min(1,(x-.13)/.2)):0;if((r*=r*(3-2*r))&&(r*=Math.max(0,Math.min(1,(y+x+.22-n.y)/.14))),w>e&&(w+=(e-w)*(1-r),r<.5&&(c[t]=w,Et=!0)),r){let e=Math.abs(Math.hypot(d-n.x,p-n.z)-n.R);if(e<.34){let t=n.y+Math.sqrt(.34*.34-e*e)-.06+.2*Math.max(0,x-.33);t>w&&(w+=(t-w)*r)}}}if(e[3*Tt]=d,e[3*Tt+1]=w,e[3*Tt+2]=p,o[Tt]=u?y:w,x>.02){let e=U(p)*H+U(d);w>ne[e]&&(ne[e]=w)}let T=t;if(!g[T])for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++)g[t+e*J+n]>g[T]&&(T=t+e*J+n);let E=g[T]||1;for(let e=0;e<3;e++)n[3*Tt+e]=_[6*T+e]/E;a[4*Tt]=Math.max(0,Math.min(.12,u?.048:.06-(x>0?m[t]+(S?0:.008):-m[t]))),a[4*Tt+1]=g[T]?_[6*T+5]/E:.5;{let e=0,n=0;m[t]<9&&(e=L[t]-i,n=R[t]-s,M[t]>0||(e=-e,n=-n));let r=Math.hypot(e,n);e=r>1e-4?e/r:0,n=r>1e-4?n/r:0,a[4*Tt+2]=e,a[4*Tt+3]=n,B[t]=e,ee[t]=n,V[t]=+!S,z[t]=0;let o=u?l-y:S||!(h[t]>0)?0:h[t]*xt*St;if(o>0&&!S){let e=vt(o),n=u?.08:Math.max(.08,m[t]/e);n<1&&(z[t]=Math.min(2.4,o*(1-n)/(e*Math.sqrt(n*(2-n)))))}}b&&(b*=1-Math.max(0,Math.min(1,(x-.03)/.08))),r[4*Tt]=x*3.5*(1-b)-.05*b;let D=Math.max(0,Math.min(1,(f[t]-y-.05)/.2))*Math.max(0,Math.min(1,(f[t]+.05-w)/.1));r[4*Tt+1]=W.occlusion?-Math.max(W.occlusion(f[t]-w),.75*D):0,r[4*Tt+2]=g[T]?_[6*T+3]/E:ce/se,r[4*Tt+3]=_[6*T+4]/E,Tt++}if(l.vertices=Tt,Et){let t=pe*1.1,n=t*Math.SQRT2;for(let e=J+1;e<Y-J-1;e++)c[e]=Math.min(c[e],c[e-1]+t,c[e-J]+t,c[e-J-1]+n,c[e-J+1]+n);for(let e=Y-J-2;e>J;e--)c[e]=Math.min(c[e],c[e+1]+t,c[e+J]+t,c[e+J+1]+n,c[e+J-1]+n);for(let t=J+1;t<Y-J-1;t++){let n=v[t];if(n<0||!(h[t]>0))continue;let r=e[3*n+1],i=Math.max(c[t],Math.min(r,d[t]+.012));i<r&&(e[3*n+1]=o[n]=i)}}for(let t=0;t<2;t++){for(let t=J+1;t<Y-J-1;t++){let n=v[t];if(n<0||!(h[t]>0))continue;let r=o[n],i=0,a=0;v[t-1]>=0&&(i+=o[v[t-1]],a++),v[t+1]>=0&&(i+=o[v[t+1]],a++),v[t-J]>=0&&(i+=o[v[t-J]],a++),v[t+J]>=0&&(i+=o[v[t+J]],a++);let c=(r*4+i)/(4+a);c<r?c=Math.max(c,Math.min(r,d[t]+.008)):W.lid&&c>W.lid(e[3*n],e[3*n+2])-.012&&(c=r),s[n-wt]=c}for(let t=J+1;t<Y-J-1;t++){let n=v[t];n>=0&&h[t]>0&&(o[n]=e[3*n+1]=s[n-wt])}}let en=(e,t)=>h[e]>0?he(e)+h[e]*xt*St:t;for(let n=0;n<Y;n++){let r=v[n];if(r<0)continue;if(z[n]>0){let e=en(n,he(n)),i=(en(n+1,e)-en(n-1,e))/(2*pe)-z[n]*B[n],a=(en(n+J,e)-en(n-J,e))/(2*pe)-z[n]*ee[n],o=Math.sqrt(i*i+1+a*a);t[3*r]=-i/o,t[3*r+1]=1/o,t[3*r+2]=-a/o;continue}let i=e[3*r],a=o[r],s=e[3*r+2],c=v[n+1],l=v[n-1],u=v[n+J],d=v[n-J],f=(c>=0?e[3*c]:i+pe)-(l>=0?e[3*l]:i-pe),p=(c>=0?o[c]:a)-(l>=0?o[l]:a),m=(c>=0?e[3*c+2]:s)-(l>=0?e[3*l+2]:s),h=(u>=0?e[3*u]:i)-(d>=0?e[3*d]:i),g=(u>=0?o[u]:a)-(d>=0?o[d]:a),_=(u>=0?e[3*u+2]:s+pe)-(d>=0?e[3*d+2]:s-pe),y=g*m-_*p,b=_*f-h*m,x=h*p-g*f;b<0&&(y=-y,b=-b,x=-x);let S=Math.sqrt(y*y+b*b+x*x)||1;t[3*r]=y/S,t[3*r+1]=b/S,t[3*r+2]=x/S}for(let e=J+1;e<Y-J-1;e++){let n=v[e];if(n<0)continue;let r=2*t[3*n],i=2*t[3*n+1],a=2*t[3*n+2],o;(o=v[e-1])>=0&&(r+=t[3*o],i+=t[3*o+1],a+=t[3*o+2]),(o=v[e+1])>=0&&(r+=t[3*o],i+=t[3*o+1],a+=t[3*o+2]),(o=v[e-J])>=0&&(r+=t[3*o],i+=t[3*o+1],a+=t[3*o+2]),(o=v[e+J])>=0&&(r+=t[3*o],i+=t[3*o+1],a+=t[3*o+2]);let c=1/Math.sqrt(r*r+i*i+a*a),l=3*(n-wt);s[l]=r*c,s[l+1]=i*c,s[l+2]=a*c}for(let e=J+1;e<Y-J-1;e++){let n=v[e];if(n<0)continue;let r=3*(n-wt);t[3*n]=s[r],t[3*n+1]=s[r+1],t[3*n+2]=s[r+2]}let tn=(e,t)=>v[e]>=0?a[4*v[e]]:t;for(let e=J+1;e<Y-J-1;e++){let t=v[e];if(t<0)continue;let n=a[4*t];s[t-wt]=!V[e]&&n>0&&n<.12?(4*n+2*(tn(e-1,n)+tn(e+1,n)+tn(e-J,n)+tn(e+J,n))+tn(e-J-1,n)+tn(e-J+1,n)+tn(e+J-1,n)+tn(e+J+1,n))/16:n}for(let e=J+1;e<Y-J-1;e++)v[e]>=0&&(a[4*v[e]]=s[v[e]-wt]);if(_e&&ve)for(let e of[1,2,3,2]){let t=e*J;for(let n=J+1;n<Y-J-1;n++){let r=v[n];if(r<0)continue;let i=n%J,o=2*a[4*r+1],c=2,l;i>=e&&(l=v[n-e])>=0&&(o+=a[4*l+1],c++),i+e<J&&(l=v[n+e])>=0&&(o+=a[4*l+1],c++),n>=t&&(l=v[n-t])>=0&&(o+=a[4*l+1],c++),n+t<Y&&(l=v[n+t])>=0&&(o+=a[4*l+1],c++),s[r-wt]=o/c}for(let e=J+1;e<Y-J-1;e++)v[e]>=0&&(a[4*v[e]+1]=s[v[e]-wt])}for(let e=0;e<2;e++){for(let e=J+1;e<Y-J-1;e++){let t=v[e];if(t<0||a[4*t]>0||!(r[4*t]>0))continue;let n=2*r[4*t],i=2*r[4*t+1],o=2;for(let t=0;t<4;t++){let a=v[t<2?e+(t?1:-1):e+(t>2?J:-J)];a>=0&&r[4*a]>0&&(n+=r[4*a],i+=r[4*a+1],o++)}s[2*(t-wt)]=n/o,s[2*(t-wt)+1]=i/o}for(let e=J+1;e<Y-J-1;e++){let t=v[e];t<0||a[4*t]>0||!(r[4*t]>0)||(r[4*t]=s[2*(t-wt)],r[4*t+1]=s[2*(t-wt)+1])}}for(let e=0;e<me-1;e++)for(let t=0;t<J-1;t++){let n=e*J+t,r=v[n],a=v[n+1],o=v[n+J],s=v[n+J+1];if(!(r<0||a<0||o<0||s<0||l.indices+6>i.length)&&!(Math.max(h[n],h[n+1],h[n+J],h[n+J+1])<=0))for(let e of[r,o,a,a,o,s])i[l.indices++]=e}}let re=new Map,G=new Int32Array(1620),K=new Uint8Array(1620),ie=new Float32Array(1620),q=e=>{for(;G[e]!==e;)e=G[e]=G[G[e]];return e},ae=(e,t)=>e+512<<11|t+512;return l.build=(e,t,n,r=()=>0)=>{l.vertices=l.indices=0,C++,ne.fill(-9);for(let e of t.cones??[])e.base=null,e.near=.25;re.clear();let i=e.x;for(let r=0;r<e.count;r++){if(G[r]=r,n[r]=0,K[r]=0,ie[r]=0,e.held[r]||e.attached[r]||e.kind[r]===1||e.volume[r]<1e-6){K[r]=1;continue}if(t.steep?.(i[3*r],i[3*r+2])&&i[3*r+1]<(t.skin?.(i[3*r],i[3*r+2])??1e9)-.02){K[r]=1,t.pooled&&(n[r]=1);continue}if(t.sunk?.(i[3*r],i[3*r+1],i[3*r+2])){K[r]=n[r]=1;continue}if(ie[r]=i[3*r+1]-(t.skin??t.height)(i[3*r],i[3*r+2]),ie[r]>.45&&e.aloft?.(r)){K[r]=1;continue}let a=Math.floor(i[3*r]/.6),o=Math.floor(i[3*r+2]/.6);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n of re.get(ae(a+e,o+t))??[])Math.abs(ie[r]-ie[n])<.42&&(i[3*r]-i[3*n])**2+(i[3*r+2]-i[3*n+2])**2<.36&&(G[q(n)]=q(r));let s=ae(a,o),c=re.get(s);c?c.push(r):re.set(s,[r])}let a=new Map;for(let t=0;t<e.count;t++)if(!K[t]){let e=q(t);a.set(e,Math.min(a.get(e)??9,ie[t]))}for(let t=0;t<e.count;t++){if(K[t]||a.get(q(t))>.2)continue;let e=Math.floor(i[3*t]/.6),n=Math.floor(i[3*t+2]/.6);for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++)for(let s of re.get(ae(e+r,n+o))??[]){let e=q(s),n=q(t);e===n||a.get(e)>.2||(i[3*t]-i[3*s])**2+(i[3*t+2]-i[3*s+2])**2>.25||(G[e]=n,a.set(n,Math.min(a.get(n),a.get(e))))}}let o=new Map;for(let t=0;t<e.count;t++){if(K[t])continue;let n=q(t),r=o.get(n);r||o.set(n,r={members:[],height:0,low:9,bulk:0}),r.members.push(t);let i=ie[t];r.height=Math.max(r.height,i),r.low=Math.min(r.low,i),e.bulk?.[t]&&r.bulk++}for(let i of o.values()){let a=i.bulk*2>i.members.length,o=i.height>1.5||i.low>(a?.16:.25);if(e.bulk)for(let t of i.members)e.bulk[t]=+!!o;if(!o){for(let e of i.members)n[e]=1;W(e,t,i.members,r)}}return l},l}(),Se=new io;for(let[e,t]of[[`position`,3],[`normal`,3],[`color`,3],[`media`,4],[`rim`,4]])Se.setAttribute(e,new ga(X[e],t).setUsage(ot));Se.setIndex(new ga(X.index,1).setUsage(ot));let Ce=new ns(Se,R);Ce.frustumCulled=!1,Ce.castShadow=!0,Ce.receiveShadow=!0,n.add(Ce);let we=function(){let e=new Float32Array(Tx*3),t=new Float32Array(Tx*3),n=new Float32Array(Tx*3),r=new Float32Array(Tx*4),i=new Float32Array(Tx*4),a=new Uint32Array(Tx*6),o=new Float32Array(Tx),s=new Float32Array(Tx),c=new Float32Array(Tx*5),l={position:e,normal:t,color:n,media:r,rim:i,index:a,vertices:Tx,indices:0},u=2*Math.PI,d=sy.r-.004;return l.build=(f,p)=>{if(l.indices=0,p.type!==`loop`)return l;o.fill(0),s.fill(0),c.fill(0);let m=!1;for(let e=0;e<f.count;e++){if(f.volume[e]<1e-6||!e5(f,p,e))continue;let t=f.x[3*e]-p.x,n=f.x[3*e+1]-p.y,r=f.x[3*e+2]-p.z,i=Math.hypot(t,r)-sy.R;m=!0;let a=(Math.atan2(r,t)/u+1)%1*192,l=(Math.atan2(n,i)/u+1)%1*24,d=.2/(u*sy.R/192),h=.17/(u*sy.r/24),g=f.volume[e]/(u*.2*.17),_=f.kind[e]===0?-(f.clarity?.[e]??0):f.clot[e]+f.dried[e];for(let t=Math.ceil(l-2.6*h);t<=l+2.6*h;t++)for(let n=Math.ceil(a-2.6*d);n<=a+2.6*d;n++){let r=(t+48)%24*192+(n+192)%192,i=Math.exp(-.5*(((n-a)/d)**2+((t-l)/h)**2)),u=5*r;o[r]+=g*i,s[r]+=i,c[u]+=f.col[3*e]*i,c[u+1]+=f.col[3*e+1]*i,c[u+2]+=f.col[3*e+2]*i,c[u+3]+=f.pigment[e]*i,c[u+4]+=_*i}}if(!m)return l;for(let t=0;t<24;t++){let a=t/24*u,l=Math.cos(a),f=Math.sin(a);for(let a=0;a<192;a++){let m=t*192+a,h=a/192*u,g=Math.cos(h),_=Math.sin(h),v=o[m],y=v>Ex?.17*Math.tanh(Math.sqrt(v*.09)/.17):Math.sqrt(Ex*.09)*v/Ex,b=f<0?y*.45*f*f:0,x=v>Ex*.4?d+y:d-.01;e[3*m]=p.x+g*(sy.R+l*x),e[3*m+1]=p.y+f*x-b,e[3*m+2]=p.z+_*(sy.R+l*x);let S=s[m]||1,C=5*m;n[3*m]=c[C]/S,n[3*m+1]=c[C+1]/S,n[3*m+2]=c[C+2]/S,r[4*m]=y*3.5,r[4*m+1]=0,r[4*m+2]=c[C+3]/S,r[4*m+3]=c[C+4]/S,i[4*m]=Math.max(0,Math.min(.12,.052+(Ex-v)*1.4)),i[4*m+1]=.5,i[4*m+2]=0,i[4*m+3]=0}}let h=e;for(let e=0;e<24;e++)for(let n=0;n<192;n++){let r=e*192+n,i=e*192+(n+1)%192,s=e*192+(n+192-1)%192,c=(e+1)%24*192+n,u=(e+24-1)%24*192+n,d=h[3*i]-h[3*s],f=h[3*i+1]-h[3*s+1],p=h[3*i+2]-h[3*s+2],m=h[3*c]-h[3*u],g=h[3*c+1]-h[3*u+1],_=h[3*c+2]-h[3*u+2],v=g*p-_*f,y=_*d-m*p,b=m*f-g*d,x=1/(Math.hypot(v,y,b)||1);t[3*r]=v*x,t[3*r+1]=y*x,t[3*r+2]=b*x;let S=(e+1)%24*192,C=S+n,w=S+(n+1)%192;if(!(Math.max(o[r],o[i],o[C],o[w])<=Ex*.5))for(let e of[r,C,i,i,C,w])a[l.indices++]=e}return l},l}(),Te=new io;for(let[e,t]of[[`position`,3],[`normal`,3],[`color`,3],[`media`,4],[`rim`,4]])Te.setAttribute(e,new ga(we[e],t).setUsage(ot));Te.setIndex(new ga(we.index,1).setUsage(ot)),Te.setDrawRange(0,0);let Ee=new ns(Te,R);Ee.frustumCulled=!1,Ee.castShadow=!0,Ee.receiveShadow=!0,n.add(Ee);let tt=function(){let e=new is(new Uint8Array(9216),48,48);e.magFilter=e.minFilter=c,e.needsUpdate=!0;let t=new mu({color:0xe8e3d8,roughness:.92}),n={value:new Q(.74,.58,.15)};return t.userData.pus=n,t.onBeforeCompile=t=>{t.uniforms.uSoak={value:e},t.uniforms.uPus=n,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vPad, vPadN;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vPad=position; vPadN=normal;
        transformed += normal * (0.014*sin(position.x*11.3 + position.z*18.4)*sin(position.z*12.7+position.x*7.1)) * max(0.0, normal.y);
        // Ткань лежит неровно: пологие складки по верху.
        transformed.y += max(0.0, normal.y) * (0.045*sin(position.x*2.3 + 1.7*sin(position.z*1.6)) * sin(position.z*2.0 + 0.6) - 0.02);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vPad, vPadN; uniform sampler2D uSoak; uniform vec3 uPus;
      float lint(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        vec4 h = fract(sin(vec4(dot(i, vec2(127.1,311.7)), dot(i+vec2(1,0), vec2(127.1,311.7)),
          dot(i+vec2(0,1), vec2(127.1,311.7)), dot(i+vec2(1,1), vec2(127.1,311.7)))) * 43758.5453);
        return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y);
      }`).replace(`#include <map_fragment>`,`
        // Ткань обтягивает салфетку целиком: развёртка одна, и нити переходят с
        // верха на бок через ребро без шва.
        float fold = length(vPadN.xz);
        vec2 uv = vPad.xz + max(0.0, 0.45 - vPad.y) * vPadN.xz / max(fold, 1e-4) * (vPadN.y > 0.0 ? smoothstep(0.0, 0.3, fold) : 1.0);
        float side = 1.0 - smoothstep(0.1, 0.95, abs(vPadN.y));
        // Марля: нити гуляют, у каждой своя толщина, в клетках просвечивает
        // нижний слой, по верху пушок.
        vec2 p = uv * 6.5 + 0.75 * vec2(lint(uv * 1.7), lint(uv * 1.7 + 7.1)) + 0.16 * vec2(lint(uv * 6.0 + 3.0), lint(uv * 6.0 + 9.0));
        vec2 nearest = floor(p + 0.5), off = abs(p - nearest);
        vec2 gauge = 0.2 + 0.14 * fract(sin(nearest * vec2(91.7, 47.3)) * 437.5);
        vec2 thread = 1.0 - smoothstep(gauge - 0.12, gauge + 0.14, off);
        // Нити по очереди перекинуты друг через друга: высота идёт волной.
        float raised = max(thread.x * (0.82 + 0.18 * cos(3.14159 * (p.y - nearest.x))),
          thread.y * (0.82 - 0.18 * cos(3.14159 * (p.x - nearest.y))));
        vec2 low = uv * 8.0 + 0.5 + 0.6 * vec2(lint(uv * 2.3 + 11.0), lint(uv * 2.3 + 19.0));
        vec2 lowOff = abs(low - floor(low + 0.5));
        float deep = 1.0 - smoothstep(0.14, 0.34, min(lowOff.x, lowOff.y));
        // На уголках развёртка сжата веером: там переплетение приглушено.
        float corner = smoothstep(0.3, 0.62, min(abs(vPadN.x), abs(vPadN.z)));
        float sharp = clamp(1.7 - 9.0 * length(fwidth(p)), 0.0, 1.0) * (1.0 - 0.5 * corner);
        float fuzz = (lint(uv * 23.0) - 0.5) * sharp;
        float weft = mix(0.72, max(raised, 0.42 * deep), sharp);
        float h = weft * 2.0 - 1.0 + 0.5 * fuzz;
        float fibre = 0.012 * weft + 0.005 * fuzz;
        float border = mix(1.0, 0.95, side);
        // Жидкость тянется по нитям, поэтому край пятна идёт зубцами по переплетению.
        vec2 along = vPad.xz + 0.028*vec2(sin(6.2832*p.y) + 0.6*sin(vPad.z*21.0), sin(6.2832*p.x) + 0.6*sin(vPad.x*23.0));
        vec4 stain = texture2D(uSoak, along / ${4 .toFixed(1)} + 0.5);
        float wet = stain.a * (1.0 - 0.15 * side);
        vec3 pus = mix(uPus, uPus * vec3(0.61,0.47,0.17), smoothstep(0.45,1.0,wet));
        vec3 blood = mix(vec3(0.5,0.045,0.025), vec3(0.17,0.004,0.003), smoothstep(0.35,1.0,wet));
        vec3 colour = mix(pus, blood, smoothstep(0.02,0.55,stain.r));
        colour = mix(colour, vec3(0.2,0.11,0.035), stain.g);
        diffuseColor.rgb = mix(diffuseColor.rgb, colour, smoothstep(0.0,0.75,wet)) * (0.83 + 0.18*h) * border;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
          vec3 qx = cross(py, normal), qy = cross(normal, px);
          float area = dot(px, qx);
          normal = normalize(max(abs(area), 1e-10) * normal - sign(area) * sharp * (qx * dFdx(fibre) + qy * dFdy(fibre)));
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.45, wet);`)},t.userData.soak=e,t}(),nt=[],rt=function(e,t,n){let r=function(e){let t=new ui;t.background=new ci(.2,.225,.265);let n=(e,n,r,i,a,o,s)=>{let c=new ns(new nu(i,a),new _o({color:new ci(s).multiplyScalar(o),side:2}));c.position.set(e,n,r),c.lookAt(0,0,0),t.add(c)};n(0,9,1,14,3.2,3.4,0xfff9f2),n(-8,3,4,1.1,13,5,0xfff6ec),n(8,4,-2,1.7,13,3,0xdcecff),n(2,3,9,12,3.4,1.6,0xffffff),n(9,1.5,5,1.2,9,3.2,0xffffff),n(-3,5,-9,9,1.3,3.6,0xffffff),n(-1,-5,5.2,13,2.8,2.8,0xf2f6ff),n(5,-3,7,3,5,1.2,0xffffff),n(0,-6,0,26,26,.6,8551803);let r=new gp(e),i=r.fromScene(t,.015,.1,40).texture;r.dispose();for(let e of t.children)e.geometry.dispose(),e.material.dispose();return i}(e),i=(e,t,n={})=>new mu({color:e,metalness:1,roughness:t,envMap:r,envMapIntensity:1.1,...n}),a=(e,t)=>{let n=vx(t);return e.onBeforeCompile=e=>n.patch(e),e.customProgramCacheKey=()=>`steel`,e},o=a(i(0xdbe0e7,.12)),s=a(i(0xc6cbd2,.28)),c=(e,t,n,r)=>a(i(0xc0c5cc,.3),[e,t,n,r]),l={};{let e=new ti,t=n(i(0xdadfe6,.13),.24);t.mesh=new ns(new iu(sy.R,sy.r,28,128),t.material),t.mesh.rotation.x=Math.PI/2;let r=gx(-sy.R,0,0),a=gx(-3.2,.9,0),s=gx(-6,2.8,.2),u=gx(-13,7.6,.6),d=r.distanceTo(a),f=a.distanceTo(s),p=s.distanceTo(u);e.add(t.mesh,bx(yx([[0,-.06],[.17,-.02],[.185,.1],[.135,.34],[.135,d*.55],[.2,d-.06],[.2,d+.1],[0,d+.1]],o),r,a),bx(yx([[0,0],[.27,0],[.31,.05],[.31,.3],[.25,.38],[.26,.5],[.52,f-.25],[.56,f-.12],[.56,f],[0,f]],c(18,.24,.6,f-.4)),a,s),bx(yx([[0,-.02],[.72,0],[.78,.07],[.78,.5],[.68,.58],[.73,.7],[.73,5.2],[.64,5.3],[.73,5.42],[.64,5.56],[.75,5.7],[.75,p-.75],[.7,p-.35],[.5,p-.08],[.25,p],[0,p]],c(30,.3,1,4.8)),s,u)),l.loop=e}{let e=new ti,t=new hu({color:4485288,roughness:.4,sheen:.6,sheenRoughness:.5,sheenColor:0x9fc4e8,clearcoat:.22,clearcoatRoughness:.4});for(let r of[-1,1]){let i=new ti,a=gx(r*5.2,5,-3.6).normalize(),o=[];for(let e=0;e<=18;e++){let t=e/18*Math.PI/2;o.push(new Z(cy*Math.sin(t),-cy*Math.cos(t)))}for(let e=1;e<=90;e++){let t=e/90*11,n=.09*Math.sin(Math.PI*Math.min(1,t/4.4)),r=.1*Math.exp(-(((t-5.3)/.8)**2)),i=.022*Math.exp(-(((t-4.6)/.11)**2))+.018*Math.exp(-(((t-5)/.1)**2))+.014*Math.exp(-(((t-5.7)/.1)**2));o.push(new Z(cy*(1-n+r-i),t))}let s=new tu(o,72);s.setAttribute(`along`,new ya(Array.from({length:s.attributes.position.count},(e,t)=>s.attributes.position.getY(t)),1)),s.applyQuaternion(new rn().setFromUnitVectors(_x,a)),s.scale(1,1,1.25);let c=n(t,.46,fx);c.mesh=new ns(s,c.material),i.add(c.mesh),i.userData.side=r,e.add(i)}l.fingers=e}{let e=new ti,t=gx(...ev.axis),n=new ti;n.add(yx([[0,0],[ev.radius(0),.015],[ev.radius(ev.tip),ev.tip],[ev.radius(ev.tip),7.5],[0,7.5]],o,32),yx([[0,7.35],[.15,7.36],[.17,7.45],[.33,7.98],[.34,8.05],[.3,8.1],[.3,8.14],[.38,8.18],[.38,8.42],[.3,8.46],[0,8.46]],s),yx([[0,8.4],[.42,8.44],[.47,8.52],[.47,10.7],[.42,10.78],[.38,10.82],[.44,10.92],[.44,11.15],[.32,11.34],[.14,11.42],[0,11.43]],c(20,.22,8.65,10.55))),n.quaternion.setFromUnitVectors(_x,t.normalize()),e.add(n),l.needle=e}{let e=new ti,t=new ti,{flank:r,edge:a}=function(){let e=(e,t,n,r)=>new fc(new Z(...e),new Z(...t),new Z(...n),new Z(...r)).getPoints(28),t=e([0,0],[.09,.2],[.21,.5],[.25,.76]),n=e([0,0],[.01,.22],[.08,.5],[.12,.76]),r=e=>.022*Math.min(1,e/6),i=[[.11,1],[-.2,1.98],[-.44,1.92],[-.14,.98],[-.13,.74],[-.085,.44]],a=t[t.length-1],o=[],s=[],c=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])<1e-9,l=(e,t,n,r)=>{c(t,n)||c(n,r)||c(r,t)||e.push([t,n,r])},u=[...n,a,...i.map(e=>new Z(...e))],d=e=>e<n.length?r(e):e===n.length?0:.022,f=Cl.triangulateShape(u.slice(),[]);for(let e of[1,-1]){let i=(t,n,r,i)=>e>0?l(t,n,r,i):l(t,n,i,r);for(let a=0;a<t.length-1;a++){let o=[t[a].x,t[a].y,0],c=[t[a+1].x,t[a+1].y,0],l=[n[a].x,n[a].y,e*r(a)],u=[n[a+1].x,n[a+1].y,e*r(a+1)];i(s,l,o,c),i(s,l,c,u)}let a=t=>[u[t].x,u[t].y,e*d(t)];for(let[e,t,n]of f)(u[t].x-u[e].x)*(u[n].y-u[e].y)-(u[t].y-u[e].y)*(u[n].x-u[e].x)<0&&([t,n]=[n,t]),i(o,a(e),a(t),a(n))}let p=[[a.x,a.y,0],...i.map(([e,t])=>[e,t,.022]),[0,0,0]];for(let e=0;e<p.length-1;e++){let[t,n,r]=p[e],[i,a,s]=p[e+1];l(o,[t,n,-r],[i,a,s],[t,n,r]),l(o,[t,n,-r],[i,a,-s],[i,a,s])}return{flank:o,edge:s}}(),u=n(i(0xd3d8df,.22),.17,vx()),d=n(i(0xf8fafd,.09,{emissive:2501425}),.13);u.mesh=Sx(r,u.material),d.mesh=Sx(a,d.material,!0);let f=gx(-.19,1.2,0),p=gx(-2.9,10.2,0),m=f.distanceTo(p),h=xx([[-.085,0],[.075,0],[.095,.95],[.19,1.35],[-.19,1.35],[-.095,.95]],.1,.022,s),g=xx([[-.03,.06],[.03,.06],[.03,.8],[-.03,.8]],.135,.02,o),_=xx([[-.19,1.22],[.19,1.22],[.27,1.9],[.28,2.3],[.28,5],[.21,5.5],[.185,6],[.185,m-.45],[.15,m-.12],[.07,m],[-.07,m],[-.15,m-.12],[-.185,m-.45],[-.185,6],[-.21,5.5],[-.28,5],[-.28,2.3],[-.27,1.9]],.2,.065,c(0,.19,2.05,4.9));for(let e of[h,g,_])bx(e,f,p);t.add(u.mesh,d.mesh,h,g,_),t.rotation.x=.12,t.rotation.z=.33,t.position.z=-.048,e.add(t),l.scalpel=e}{let e=new ti,n=new ns(new hx(4,.9,4,12,.3),t);n.position.y=.45,e.add(n),l.gauze=e}for(let e of Object.values(l))e.traverse(e=>{e.castShadow=!0,e.receiveShadow=!0});return l}(t,tt,(e,t,n)=>{let r=function(e,t){let n=e.clone(),r={uSmear:{value:Array.from({length:24},()=>new Sn(0,0,0,1))},uSmearTint:{value:Array.from({length:24},()=>new Q)},uSmears:{value:0}};return n.userData.smear=r,n.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`),t?.patch(e)},n.customProgramCacheKey=()=>`smear`+(t?.key||``),n}(e,n);return nt.push({material:r,cap:t,spots:[],mesh:null}),nt.at(-1)});for(let e of Object.values(rt))n.add(e);let it=0,at=``,st=[{uniform:`uSwellCut`,texture:null,shown:-1},{uniform:`uSwellSac`,texture:null,shown:-1}];function ct(e){[e.cutSwelling,e.sacSwelling].forEach((e,t)=>{let n=st[t];if(n.texture?.image.data!==e.map)n.texture?.dispose(),n.texture=new is(e.map,48,48,k),n.texture.magFilter=n.texture.minFilter=c,g[n.uniform].value=n.texture;else if(n.shown===e.revision)return;n.shown=e.revision,n.texture.needsUpdate=!0})}function lt(e,t=!1){if(p===e.revision||!t&&f&&++it<3)return;it=0,p=e.revision;let n=e.paint();f?.image.data!==n&&(f?.dispose(),f=new is(n,tv,tv),f.magFilter=f.minFilter=c,g.uWound.value=f),f.needsUpdate=!0}let ut=!1,dt=(e,t,n)=>e+(t-e)*n,ft=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},pt=-1,mt=null,ht=0,gt=-1,_t=null,vt=(e,t)=>e&&t?[Math.min(e[0],t[0]),Math.min(e[1],t[1]),Math.max(e[2],t[2]),Math.max(e[3],t[3])]:e||t,yt=[0,0,0];function bt({amount:e,blood:t,set:n,dirt:r},i,a,o){for(let s=Math.max(1,i[1]-1);s<=Math.min(p4-2,i[3]+1);s++)for(let c=Math.max(1,i[0]-1);c<=Math.min(p4-2,i[2]+1);c++){let i=s*p4+c,l=4*i,u=0,d=0,f=0,p=0;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let s=i+a*p4+o,c=(2-Math.abs(o))*(2-Math.abs(a))*e[s];u+=c,d+=c*t[s],f+=c*n[s],p+=c*r[s]}if(u<=16e-5){a[l+3]=0,o&&(o[i]=0);continue}d/=u,f/=u,p/=u,u/=16;let m=ft(.02,.6,d),h=ft(.003,.016,u),g=ft(.25,.7,f),_=ft(.65,1,f),v=dt(dt(dt(.5,.17,h),dt(.2,.08,h),g),dt(.085,.038,h),_),y=dt(dt(dt(.04,.003,h),.002,g),.004,_),b=dt(dt(dt(.025,.002,h),.007,g),.011,_),x=ft(.004,.024,u),S=(c+.5)*2*$/p4-$,C=(s+.5)*2*$/p4-$,w=bv(S*1.7+17,C*1.7+5),T=bv(S*5.9+3,C*5.9+41),E=bv(S*19+9,C*19+13),D=ft(.016,.052,u);for(let e=0;e<3;e++)yt[e]=dt(z[e],B[e],x)*(.76+.34*T+.2*D);yt[1]*=.9+.1*D,yt[2]*=.82+.18*D,h0(yt,.85*Math.max(-1,Math.min(1,p+(w-.5)*1.6))),E>.74&&w>.42&&h0(yt,(E-.74)*4);let O=4*d*(1-d)*Math.min(1,.35+T);for(let e=0;e<3;e++)yt[e]=dt(yt[e],ee[e],.45*O);let k=.82+.4*w;a[l]=235*dt(yt[0],v*k,m),a[l+1]=235*dt(yt[1],y*k,m),a[l+2]=235*dt(yt[2],b*k,m);let A=x<1?dt(.35+1.3*T,1,x):1;a[l+3]=250*Math.min(1,A*(o?1-Math.exp(-u/(dt(.022,.0042,m)+.004*_)):Math.min(1,u/.0125)))*dt(.82,1,m),o&&(o[i]=255*f)}}let xt=null,St=0,Ct=e=>{if(!xt)return;let t=performance.now();xt[e]=(xt[e]||0)+t-St,St=t},wt=[0,0,0],Tt=e=>{let t=Math.min(1,Math.max(0,(e-.02)/.6));return t*(2-t)},Et=e=>({depth:0,occlusion:Tt,furrow(){let t=e=>Math.max(0,Math.min(p4-1,Math.floor((e+$)*p4/(2*$))));return e.smear.depth[t(wt[2])*p4+t(wt[0])]},height(t,n){e.grid.material(t,n,wt);let r=Math.min(0,e.bedAt(wt[0],wt[2])),i=e.coat&&e.comedones.list[0];i?.socket&&Math.hypot(wt[0]-i.u,wt[2]-i.v)<i.socket+.2&&(r=Math.max(r,-.02)),this.depth=-r;let a=e.spec.maggots?Math.min(r,e.comedones.dimple(wt[0],wt[2])):r;return wt[1]+a+(r?0:.05*e.field.rimAt(wt[0],wt[2]))},skin:(t,n)=>e.grid.height(t,n),lid:(t,n)=>e.solid(t,n),ring:e.tool.type===`loop`?{x:e.tool.x,y:e.tool.y,z:e.tool.z,R:sy.R}:null,sunk:e.sunk,steep:e.steep,pooled:!!e.spec.maggots,bodies:e.coat?.bodies()??(e.spec.maggots?e.comedones.bodies():[]),open:(t,n)=>{let r=e.coat&&e.comedones.list[0];return!!r?.socket&&Math.hypot(t-r.u,n-r.v)<r.socket+.08||e.field.edgeAt(t,n)<.05},void:(t,n)=>{if(e.spec.maggots)return+!!e.steep(t,n);if(!e.cavity||e.les.cavity<=.02||(e.grid.material(t,n,wt),e.filled(wt[0],wt[2])))return 0;let r=-e.field.edgeAt(wt[0],wt[2])-.02;return r>0&&E6(e.spec,wt[0],wt[2],1).q<1?Math.min(1,r/.035):0}}),en=0,tn=!1,nn=0,an=16,on=0,sn=0,cn=0,ln=0,un=new Q,dn=null;function fn(e){let{tool:r}=e,a=performance.now();an+=(Math.min(100,a-nn)-an)*.1,nn=a,tn=tn?an>19:an>25;for(let[e,t]of Object.entries(rt))t.visible=e===r.type;let o=rt[r.type];if(r.type===`needle`?o.position.fromArray(e.needle.tip):o.position.set(r.x,r.y,r.z),r.type===`scalpel`&&(o.rotation.y=-e.blade.angle),r.type===`gauze`&&(o.scale.y=1-Math.min(.36,r.reaction*.32)),r.type===`fingers`){o.rotation.y=r.yaw||0;for(let e of o.children)e.position.set(e.userData.side*(r.gap/2+cy*.8),cy,0)}(function(e,t){if(dn!==e){dn=e;for(let e of nt)e.spots.length=0,e.material.userData.smear.uSmears.value=0}let{goo:n,tool:r}=e,i=nt.filter(e=>{for(let n=e.mesh;n;n=n.parent)if(n===t)return!0;return!1});if(!i.length)return;t.updateMatrixWorld(!0);let a=(e,t,n,a,o,s,c)=>{if(!(c<.003))for(let l of i){if(r.type===`fingers`&&(e-r.x)*Math.cos(r.yaw||0)-(n-r.z)*Math.sin(r.yaw||0)<0!=l.mesh.parent.userData.side<0)continue;l.mesh.worldToLocal(un.set(e,t,n));let i=Math.min(l.cap,l.cap*.55+c*14*l.cap),u=l.spots.find(e=>e.p.distanceTo(un)<e.r*.6);if(u)u.r=Math.min(l.cap,u.r+(i-u.r)*.02+4e-4);else{let e=l.mesh.geometry.attributes.position,t=i*i,n=-1;for(let r=0;r<e.count;r++){let i=(e.getX(r)-un.x)**2+(e.getY(r)-un.y)**2+(e.getZ(r)-un.z)**2;i<t&&(t=i,n=r)}n>=0&&un.fromBufferAttribute(e,n),l.spots.length>=24&&l.spots.shift(),l.spots.push(u={p:un.clone(),r:i*.8,color:[a,o,s]})}for(let e=0;e<3;e++)u.color[e]+=([a,o,s][e]-u.color[e])*.1;let d=l.material.userData.smear;d.uSmears.value=l.spots.length,l.spots.forEach((e,t)=>{d.uSmear.value[t].set(e.p.x,e.p.y,e.p.z,e.r),d.uSmearTint.value[t].fromArray(e.color)})}};for(let e=0;e<n.count;e++)n.attached[e]&&a(n.x[3*e],n.x[3*e+1],n.x[3*e+2],n.col[3*e],n.col[3*e+1],n.col[3*e+2],n.volume[e]);for(let t of e.tethers)if(t.snap===void 0&&t.tool===r.type&&t.length<.6){let e=t.kind===2;a(t.to[0],t.to[1],t.to[2],e?.14:.78,e?.003:.66,e?.002:.27,t.volume)}})(e,o),Ct(`other`),t.render(n,i),Ct(`submit`)}function pn(){t.setSize(innerWidth,innerHeight),i.aspect=innerWidth/innerHeight,i.zoom=Math.min(1,Math.max(.62,i.aspect)),i.updateProjectionMatrix()}return pn(),addEventListener(`resize`,pn),{renderer:t,scene:n,camera:i,load:function(e){p=-1,lt(e.wounds,!0),ct(e),b&&(ne.remove(b),b.geometry.dispose()),C.reset(),ce.load(e,{skin:h,wall:M,fade:I,pus:H.material}),le.load(e),ue.load(e.grid),de=e.grid,function(e){let[t,n]=e.goo.shades,r=e=>(t.thin[e]+n.thin[e]+n.thick[e])/3;for(let e=0;e<3;e++)z[e]=r(e),B[e]=(t.thick[e]+n.thick[e])/2;let i=[t.thick,t.thin,n.thick,n.thin];L.value.set(1.02*Math.max(...i.map(e=>e[1]/e[0])),1.02*Math.max(...i.map(e=>e[2]/e[1])));let a=e=>Math.min(.93,1.1*(.4*t.thick[e]+.6*n.thick[e]));g.uContents.value.set(a(0),a(1),.86*a(2)),tt.userData.pus.value.set(.95*z[0],.9*z[1],.5*z[2]),y.color(t.thick)}(e),se=-1;for(let e of[N,P,F,H])e.visible=!1;oe=-1,pe=-1,e.spec;let r=e.grid.M,a=new io,c=new Float32Array(r*r*2),u=[];for(let e=0;e<r;e++)for(let t=0;t<r;t++)c[(e*r+t)*2]=t/(r-1),c[(e*r+t)*2+1]=e/(r-1);for(let e=0;e<r-1;e++)for(let t=0;t<r-1;t++){let n=e*r+t;u.push(n,n+r,n+1,n+1,n+r,n+r+1)}a.setAttribute(`position`,new ga(e.grid.out,3).setUsage(ot)),a.setAttribute(`normal`,new ga(new Float32Array(r*r*3),3).setUsage(ot)),a.setAttribute(`uv`,new ga(c,2)),S=-1,x=Uint32Array.from(u),a.setIndex(new ga(Uint32Array.from(u),1).setUsage(ot)),b=new ns(a,h),b.receiveShadow=!0,b.frustumCulled=!1,ne.add(b),o.fill(0),s.fill(0),_.fill(0),l.needsUpdate=d.needsUpdate=v.needsUpdate=!0,pt=gt=-1,mt=_t=null,ut||function(){ut=!0;let e=[];n.traverse(t=>{let n=t.geometry?.drawRange;e.push([t,t.visible,t.frustumCulled,t.count,n?.count]),t.visible=!0,t.isMesh&&(t.frustumCulled=!1,t.isInstancedMesh&&!t.count&&(t.count=1),n.count===0&&(n.count=3))}),t.render(n,i);for(let[t,n,r,i,a]of e)t.visible=n,t.frustumCulled=r,t.isInstancedMesh&&(t.count=i),a!==void 0&&(t.geometry.drawRange.count=a)}()},render:function(e){let{spec:t,les:n,tool:r,goo:i}=e;xt&&(St=performance.now());let a=t.volume?n.left/t.volume:1;de===e.grid&&ue.update(e.grid);let c=b.geometry.attributes.normal.array;S!==e.grid.revision&&(S=e.grid.revision,b.geometry.attributes.position.needsUpdate=!0,c=function(e,t){let n=e.attributes.position.array,r=e.attributes.normal.array;for(let e=0,i=0;e<t;e++)for(let a=0;a<t;a++,i+=3){let o=a?i-3:i,s=a<t-1?i+3:i,c=e?i-3*t:i,l=e<t-1?i+3*t:i,u=n[s]-n[o],d=n[s+1]-n[o+1],f=n[s+2]-n[o+2],p=n[l]-n[c],m=n[l+1]-n[c+1],h=n[l+2]-n[c+2],g=m*f-h*d,_=h*u-p*f,v=p*d-m*u,y=1/(Math.sqrt(g*g+_*_+v*v)||1);r[i]=g*y,r[i+1]=_*y,r[i+2]=v*y}return e.attributes.normal.needsUpdate=!0,r}(b.geometry,e.grid.M)),Ct(`surface`),m.update(e,c),Ct(`light`),function(e,t){let{spec:n,les:r,wounds:i,grid:a}=e,o=n.volume?Math.max(0,r.left/n.volume):0,s=o>.005?Math.min(.96,.12+.84*o**.7):0,c=C.update(e,t,{open:r.cavity,level:o>.005?s:0}),{patch:l}=C;if(c||ce.key!==at){at=ce.key;let e=b.geometry.index,t=new Set([...C.cells,...ce.cells]),n=0;for(let r=0,i=x.length/6;r<i;r++)if(!t.has(r))for(let t=0;t<6;t++)e.array[n++]=x[r*6+t];b.geometry.setDrawRange(0,n),e.needsUpdate=!0,T.setDrawRange(0,l.indices),E.setDrawRange(l.rawStart,l.rawIndices),O.index.clearUpdateRanges(),A(O.index,0,l.indices),A(O.index,l.rawStart,l.rawIndices),D.setDrawRange(0,l.fades),O.fade.clearUpdateRanges(),A(O.fade,0,l.fades),O.uv.clearUpdateRanges(),A(O.uv,0,l.vertices*O.uv.itemSize)}if(N.visible=l.indices>0,P.visible=l.rawIndices>0,F.visible=l.fades>0,C.moved)for(let e of[`position`,`normal`,`raw`])O[e].clearUpdateRanges(),A(O[e],0,l.vertices*O[e].itemSize);let u=n.volume>0&&(i.torn||i.lanced||i.holes.some(e=>e.lesion&&e.r>0));if(H.visible=u&&C.pus.indices>0,C.pus.changed){C.pus.changed=!1;for(let e of[`position`,`normal`,`color`,`media`])j.attributes[e].needsUpdate=!0;j.index.needsUpdate=!0,j.setDrawRange(0,C.pus.indices)}}(e,c),Ct(`wound`),y.update(e,xe),function(e){if(e.inner.revision!==gt){gt=e.inner.revision;let t=vt(e.inner.box,_t);_t=e.inner.box&&[...e.inner.box],t&&(bt(e.inner,t,_,null),v.needsUpdate=!0)}if(e.revision===pt||pt>=0&&(ht^=1))return;pt=e.revision;let t=vt(e.box,mt);mt=e.box&&[...e.box],t&&(bt(e,t,o,s),l.needsUpdate=d.needsUpdate=!0)}(e.smear),Ct(`smear`),lt(e.wounds),ct(e),g.uOrifice.value=t.open?n.orifice:0;let u=e.needle.dent;g.uNeedle.value.set(u.u,u.v,u.z,u.z>0?.56:.42),g.uRedness.value=t.redness*(.8+.2*a);let f=t.volume?Math.min(1,a+n.leaked/t.volume):a,p=t.comedo?e.comedones.list[0].hidden||e.comedones.list[0].nicked?.66:.16:1;g.uCap.value=t.volume?p*(.24+.84*t.maturity)*(n.open?Math.min(1,f*1.15):1)*(n.torn?.4:1)*(1-.85*n.spread):0,g.uSpread.value=n.spread*(t.volume?1:.6),g.uPale.value=+!!t.comedo,g.uSore.value=+!!t.maggots,g.uUnder.value=t.maggots?le.shade:ce.shade;let h=e.comedones?.list.find(e=>e.socket&&!e.hidden);g.uLid.value.set(h?.u??0,h?.v??0,h?.socket??0),g.uNose.value=+(t.name===`blackhead`),g.uState.value.set(n.stretch,Math.max(n.edema,e.tissue.swelling),+!!n.internal,0),e.pad.revision!==se&&r.type===`gauze`&&(se=e.pad.revision,function(e,t){let n=e.userData.soak,r=n.image.data;for(let e=0,n=0;e<48;e++)for(let i=0;i<48;i++,n++){let a=0,o=0,s=0;for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let c=Math.max(0,Math.min(47,e+n))*48+Math.max(0,Math.min(47,i+r)),l=(2-Math.abs(r))*(2-Math.abs(n))/16;a+=l*t.pus[c],o+=l*t.blood[c],s+=l*t.sebum[c]}let c=a+o+s;r[4*n]=c?255*o/c:0,r[4*n+1]=c?255*s/c:0,r[4*n+2]=0,r[4*n+3]=255*Math.min(1,Math.sqrt(c/S6/1.9))}n.needsUpdate=!0}(tt,e.pad)),Ct(`other`),ce.update(e,c,C.pores),Ct(`plugs`),le.update(),g.uSac.value=t.sac.rx;let w=r.type===`loop`?r.y-sy.r:r.y;g.uPress.value=r.down&&r.type!==`needle`&&r.type!==`scalpel`?Math.min(1,Math.max(0,.3+C0(r.x,r.z)-w)):0,g.uAxis.value.set(Math.cos(r.yaw||0),-Math.sin(r.yaw||0)),g.uTool.value.set(r.x,r.z,r.type===`fingers`?r.gap/2+cy*.8:r.type===`loop`?sy.R:0,r.type===`fingers`?2:1);let k=e.flying.length,M=i.count+k;re.visible=Ce.visible=i.count>0,i.count||ye.fill(-9);let I=Math.abs(r.x-on)+Math.abs(r.y-sn)+Math.abs(r.z-cn)>.004;if(on=r.x,sn=r.y,cn=r.z,en=i.free>350&&tn&&(!I||an>32)&&!k&&!function(e){for(let t=0,n=Math.max(1,pe/48|0);t<pe;t+=n){let n=t*9;if(Math.abs(e.height(fe[n],fe[n+2])-fe[n+3])>.006)return!0}return!1}(e.grid)?en^1:0)return fn(e);Ct(`other`);let L=function(e){let{goo:t,time:n,grid:r}=e,i=J.get(t);if(!i){let e=t.kind.length;J.set(t,i={x:t.track(new Float32Array(e*3)),volume:t.track(new Float64Array(e)),lift:t.track(new Float32Array(e)),seen:t.track(new Uint8Array(e)),bulk:t.track(new Uint8Array(e)),time:n,moving:!1,kind:t.kind,held:t.held,runny:t.runny,clarity:t.clarity,attached:t.attached,clot:t.clot,dried:t.dried,pace:t.pace,col:t.col,pigment:t.pigment,hollow:t.hollow,aloft:t.aloft,get count(){return t.count}})}let a=Math.min(1,Math.max(0,n-i.time));i.time=n;let o=1-Math.exp(-a*14),s=1-Math.exp(-a*5),c=1-Math.exp(-a*20);i.moving=!1;for(let e=0;e<t.count;e++){let n=3*e,a=t.volume[e];if(t.held[e]===3){i.seen[e]=0,i.volume[e]=a;continue}let l=r.height(t.x[n],t.x[n+2]),u=t.x[n+1]-l;i.seen[e]||(i.seen[e]=1,i.x[n]=t.x[n],i.lift[e]=u-(t.attached[e]?0:.16),i.x[n+2]=t.x[n+2]);let d=t.attached[e]||t.held[e]===1,f=t.x[n]-i.x[n],p=u-i.lift[e],m=t.x[n+2]-i.x[n+2],h=Math.hypot(f,p,m);if(d)i.x[n]=t.x[n],i.lift[e]=u,i.x[n+2]=t.x[n+2];else if(h>.006){let t=o*(h-.006)/h;i.x[n]+=f*t,i.lift[e]+=p*t,i.x[n+2]+=m*t,h>.0072&&(i.moving=!0)}i.x[n+1]=l+i.lift[e];let g=a-i.volume[e];d||Math.abs(g)<2e-5?i.volume[e]=a:(i.volume[e]+=g*(g>0?s:c),i.moving=!0)}return i}(e),R=V.plan(e),z=R!==te;if(te=R,M&&(z||(L.moving||oe!==i.revision)&&function(e,t){fe??=new Float32Array(e.kind.length*9);let n=e.count!==pe;for(let r=0,i=0;r<e.count&&!n;r++,i+=9){let a=3*r,o=e.x[a],s=e.x[a+1],c=e.x[a+2],l=e.volume[r];n=Math.abs(o-fe[i])>.0025||Math.abs(s-fe[i+1])>.0025||Math.abs(c-fe[i+2])>.0025||Math.abs(l-fe[i+4])>1e-4||Math.abs(e.clot[r]+e.dried[r]-fe[i+5])>.015||Math.abs(e.pigment[r]-fe[i+6])>.02||e.kind[r]+4*e.held[r]+16*e.attached[r]!==fe[i+7]||Math.abs(e.col[a]+e.col[a+1]-fe[i+8])>.012||Math.abs(t.height(o,c)-fe[i+3])>.0025}if(!n)return!1;pe=e.count;for(let n=0,r=0;n<e.count;n++,r+=9){let i=3*n,a=e.x[i],o=e.x[i+2];fe[r]=a,fe[r+1]=e.x[i+1],fe[r+2]=o,fe[r+3]=t.height(a,o),fe[r+4]=e.volume[n],fe[r+5]=e.clot[n]+e.dried[n],fe[r+6]=e.pigment[n],fe[r+7]=e.kind[n]+4*e.held[n]+16*e.attached[n],fe[r+8]=e.col[i]+e.col[i+1]}return!0}(L,e.grid))){let t=e.time-ln;ln=e.time,X.build(L,{...Et(e),cones:V.cones,dt:t>0&&t<.25?t:void 0},ge,e.smear.wetness),function(){ye.fill(-9);for(let e=0;e<X.vertices;e++){if(X.rim[4*e]>.052)continue;let t=be(X.position[3*e+2])*ve+be(X.position[3*e]);ye[t]=Math.max(ye[t],X.position[3*e+1])}}();for(let e of Object.values(Se.attributes))e.clearUpdateRanges(),e.addUpdateRange(0,X.vertices*e.itemSize),e.needsUpdate=!0;Se.index.clearUpdateRanges(),Se.index.addUpdateRange(0,X.indices),Se.index.needsUpdate=!0,Se.setDrawRange(0,X.indices);let n=0,a=[0,0,0],o=[0,0,0];for(let t=0;t<i.count;t++){let s=t*3;if(ge[t]||i.held[t]===3)continue;let c=n*6;if(L.volume[t]<34e-5||e.coat&&i.held[t]===2||e5(i,r,t)||!i.attached[t]&&i.x[s+1]<X.top(i.x[s],i.x[s+2])-.005)continue;G[c]=L.x[s],G[c+1]=L.x[s+1],G[c+2]=L.x[s+2],G[c+3]=i.col[s],G[c+4]=i.col[s+1],G[c+5]=i.col[s+2],K[n]=i.kind[t],ie[n]=i.kind[t]===0?-i.clarity[t]:i.clot[t]+i.dried[t],ae[n]=Tt(e.grid.height(i.x[s],i.x[s+2])-i.x[s+1]),q[n++]=Math.max(.56,Math.min(i.attached[t]?.72:1,Math.cbrt(L.volume[t]/r2)))*Math.min(1,.4+.6*L.volume[t]/Math.max(1e-6,i.volume[t]));let l=i.x[s+1]-e.grid.height(i.x[s],i.x[s+2]);if(!i.attached[t]&&l>.45&&i.aloft(t)&&n<K.length-2){let e=(i.pace[t]-.8)*2,r=q[n-1];q[n-1]=r*(.82+.36*e);for(let[t,i]of[[.17,.7],[.31,.5]]){let a=n*6;G.copyWithin(a,c,c+6),G[a]+=.07*Math.sin(e*17+t*20),G[a+1]+=t*(.7+.7*e),G[a+2]+=.07*Math.cos(e*23+t*17),K[n]=K[n-1],ie[n]=ie[n-1],ae[n]=0,q[n++]=-i*r}}if(!i.attached[t]&&e.steep(i.x[s],i.x[s+2])&&i.x[s+1]<e.grid.height(i.x[s],i.x[s+2])&&(G[c+1]-=.07),i.attached[t]){e2(r,[i.x[s],i.x[s+1],i.x[s+2]],-.045,a,o),G[c]=a[0],G[c+1]=a[1],G[c+2]=a[2],q[n-1]=Math.max(.76,q[n-1]);for(let e of[-1,1]){if(!(o[0]||o[2])||n>=K.length-1)continue;let t=n*6;e2(r,[a[0]+o[0]*.14*e,a[1],a[2]+o[2]*.14*e],-.07,G.subarray(t,t+3)),G.copyWithin(t+3,c+3,c+6),K[n]=K[n-(e>0?2:1)],ie[n]=ie[n-(e>0?2:1)],ae[n]=0,q[n++]=.76}}}W.build(G,n,K,ie,q,ae);for(let e of Object.values(U.attributes))e.clearUpdateRanges(),e.addUpdateRange(0,W.vertices*e.itemSize),e.needsUpdate=!0;U.index.clearUpdateRanges(),U.index.addUpdateRange(0,W.indices),U.index.needsUpdate=!0,U.setDrawRange(0,W.indices)}if(oe=i.revision,we.build(i,r),we.indices){for(let e of Object.values(Te.attributes))e.needsUpdate=!0;Te.index.clearUpdateRanges(),Te.index.addUpdateRange(0,we.indices),Te.index.needsUpdate=!0}Te.setDrawRange(0,we.indices),Ee.visible=we.indices>0,V.draw(e,X.top),Ct(`liquid`);let B=V.loose;me.count=Math.min(80,B.length),me.visible=me.count>0;for(let e=0;e<me.count;e++){let t=B[e],n=Math.cbrt(t.volume*.2387),r=i.pusColor(t.runny,_e,t.tone,t.grime);Y.position.set(t.x,t.y,t.z),Y.scale.setScalar(n),Y.updateMatrix(),me.setMatrixAt(e,Y.matrix),me.setColorAt(e,he.setRGB(r[0],r[1],r[2]))}me.count&&(me.instanceMatrix.needsUpdate=me.instanceColor.needsUpdate=!0),fn(e)},uniforms:g,get surface(){return b},SPECIMENS:S0,set prof(e){xt=e}}}(document.body),i5=r5.renderer.domElement,a5=new w1(r5.camera,i5);a5.target.set(0,-.3,0),a5.mouseButtons={LEFT:null,MIDDLE:nn.PAN,RIGHT:nn.ROTATE},a5.screenSpacePanning=!1,a5.minDistance=6,a5.maxDistance=40,a5.maxPolarAngle=1.45,a5.update(),r5.camera.position.clone(),a5.target.clone();var o5=e=>document.getElementById(e),s5=(e,t)=>{o5(e).textContent!==t&&(o5(e).textContent=t)},c5=(e,t=0)=>e.toFixed(t),l5,u5,d5,f5=.55,p5=`loop`,m5=!1,h5={};function g5(){for(let[e,t]of Object.entries(h5)){let n=e===p5;t.classList.toggle(`on`,n),t.setAttribute(`aria-pressed`,String(n))}}function _5(e,t={}){u5=xb(e,t),l5=e,d5=t,u5.tool.type=p5,u5.tool.force=f5,r5.load(u5),function(e){S5.querySelector(`span`).textContent=S0[e].title,S5.querySelector(`.thumb`)?.remove(),S5.insertAdjacentHTML(`afterbegin`,x5(e));for(let t of w5)t.setAttribute(`aria-selected`,String(t.dataset.name===e))}(e),s5(`pressureLabel`,u5.spec.volume?`Pressure`:`Tension`),g5(),a9()}function v5(e){if(!Object.hasOwn(yb,e))throw RangeError(`Unknown tool `+e);p5=e,u5.tool.type=e,u5.tool.down=!1,t7(),g5()}var y5={loop:`<ellipse cx="22" cy="9.5" rx="6.2" ry="5.1" transform="rotate(-45 22 9.5)"/><path d="M18 14 13.5 18.5M14 17l1 1-10 11-2-2zM8 23l2 2"/>`,fingers:`<path d="M4 27v-9a6 6 0 0 1 1.5-4L12 6a3 3 0 0 1 4.6 3.8l-5 7.8c2.5 3.2 1.9 6.2.3 9.4M27 27v-9l-3-8.7a3 3 0 0 0-5.8 1.7l1.8 8.2c-2.7 1.6-3.5 5.1-2.8 7.8M5 18l3 1M24 19l2-.6"/>`,needle:`<path d="m3 29 11-11m0 0-1-2 3-3 3 3-3 3zM16 13l9-10 4 4-10 9M22 7l3 3M19 10l3 3"/>`,scalpel:`<path d="M3 29c3-6 7-10 11-12l3 3c-3 4-8 7-14 9zM15 18l5-6M17 21l5-6M20 12l6-8 3 3-7 8z"/>`,gauze:`<path d="M4 8 22 4l6 18-18 6zM6 14l18-4M8 20l18-4M10 7l6 19m0-21 6 18M3 12l-1 1 5 14"/>`},b5={pustule:`<circle cx="16" cy="16" r="10.5" fill="#c4544a"/><circle cx="16" cy="16" r="6" fill="#ecd99a"/><circle cx="14" cy="14" r="1.9" fill="#fff8df"/>`,blackhead:`<g fill="#3b251d" stroke="#e2ab97" stroke-width="1.3"><circle cx="10" cy="11" r="3.4"/><circle cx="21.5" cy="9.5" r="2.6"/><circle cx="17" cy="18" r="3.8"/><circle cx="8.5" cy="22" r="2.5"/><circle cx="24" cy="22.5" r="3"/></g>`,maggots:`<g fill="#efe3bd" stroke="#8a6a3a" stroke-width=".8"><path d="M7 22c2-7 8-12 14-12 3 0 4 3 1 4-5 1-8 4-10 9-1 3-6 2-5-1z"/></g><g stroke="#b59660" stroke-width=".7" fill="none"><path d="M9.5 19l4 2.4M12.5 15.5l3.6 3.4M16.5 12.5l2.4 4.2"/></g><circle cx="22.6" cy="12" r="1" fill="#3a2010"/>`,closed:`<circle cx="16" cy="16" r="10" fill="#dfa391"/><circle cx="16" cy="15" r="4.6" fill="#f1e2c6"/><circle cx="14.6" cy="13.4" r="1.5" fill="#fffaf0"/>`},x5=e=>`<svg class="thumb" aria-hidden="true" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#c98b78"/>`+b5[e]+`</svg>`,S5=o5(`specimen`),C5=o5(`menu`),w5=Object.entries(S0).map(([e,t])=>{let n=document.createElement(`button`);return n.role=`option`,n.dataset.name=e,n.innerHTML=x5(e)+t.title,n.onclick=t=>{T5(!1),_5(e),t.detail?n.blur():S5.focus()},C5.append(n),n});function T5(e){C5.hidden=!e,S5.setAttribute(`aria-expanded`,String(e))}function E5(){n5.toggle(),o5(`sound`).classList.toggle(`off`,n5.muted),o5(`sound`).setAttribute(`aria-pressed`,String(!n5.muted))}function e7(e){f5=Math.min(1,Math.max(.1,e)),u5.tool.force=f5,o5(`force`).value=f5,t7()}function t7(){let e=p5===`needle`;s5(`forceName`,e?`Depth`:`Strength`),s5(`forceValue`,e?_b(f5).toFixed(1)+` mm`:c5(f5*100)+` %`)}S5.onclick=e=>{T5(C5.hidden),!e.detail&&!C5.hidden?w5.find(e=>e.dataset.name===l5).focus():S5.blur()},addEventListener(`pointerdown`,e=>{C5.hidden||o5(`sample`).contains(e.target)||(T5(!1),e.target===i5&&e.stopPropagation())},!0),o5(`sample`).addEventListener(`keydown`,e=>{e.key===`Escape`&&(T5(!1),S5.focus());let t=e.key===`ArrowDown`?1:e.key===`ArrowUp`?-1:0;if(!t)return;e.preventDefault(),T5(!0);let n=w5.indexOf(document.activeElement);w5[n<0?w5.findIndex(e=>e.dataset.name===l5):(n+t+w5.length)%w5.length].focus()}),o5(`sound`).classList.toggle(`off`,n5.muted),o5(`sound`).onclick=()=>{n5.unlock(),E5()},o5(`reset`).onclick=()=>_5(l5,d5),o5(`next`).onclick=()=>_5(l5,{seed:1+Math.floor(Math.random()*0x7ffffffe)}),Object.entries(yb).forEach(([e,t],n)=>{let r=document.createElement(`button`);r.title=t+` (`+(n+1)+`)`,r.innerHTML=`<kbd>`+(n+1)+`</kbd><svg aria-hidden="true" viewBox="0 0 32 32">`+y5[e]+`</svg>`+t,r.onclick=()=>v5(e),h5[e]=r,o5(`tools`).append(r)}),o5(`force`).oninput=e=>e7(+e.target.value);var n7=new hf,r7=new Z,i7=new Q,a7=0,o7=null,s7=$-.5;function c7(e){if(e.buttons&6)return;o7={clientX:e.clientX,clientY:e.clientY,buttons:0},r7.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),n7.setFromCamera(r7,r5.camera);let{origin:t,direction:n}=n7.ray;if(!(n.y>-.03)){if(!u5.tool.down){let e=0,r=(-1-t.y)/n.y;for(let t=0;t<14;t++){let t=(e+r)*.5;n7.ray.at(t,i7),i7.y>u5.grid.height(i7.x,i7.z)?e=t:r=t}a7=t.y+r*n.y}n7.ray.at((a7-t.y)/n.y,i7),u5.tool.x=Math.max(-s7,Math.min(s7,i7.x)),u5.tool.z=Math.max(-s7,Math.min(s7,i7.z))}}a5.touches={ONE:-1,TWO:-1};var l7=64,u7=new Map,d7=new Q,f7=new vf,p7=null,m7=null,h7=0,g7=0,_7=!1,v7=!1,y7=()=>{document.body.classList.add(`touch`)};matchMedia(`(pointer: coarse)`).matches&&y7();var b7=e=>c7({clientX:e.clientX,clientY:e.clientY-l7,buttons:0});function x7(e,t,n){d7.subVectors(r5.camera.position,a5.target),f7.setFromVector3(d7),f7.theta+=e,f7.phi=Math.max(.05,Math.min(a5.maxPolarAngle,f7.phi+t)),f7.radius=Math.max(a5.minDistance,Math.min(a5.maxDistance,f7.radius*n)),r5.camera.position.setFromSpherical(f7).add(a5.target),a5.update()}function S7(){let[e,t]=u7.values();return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,span:Math.hypot(t.x-e.x,t.y-e.y)||1,angle:Math.atan2(t.y-e.y,t.x-e.x)}}function C7(e,t){u7.delete(e.pointerId)&&(m7=u7.size<2?null:S7(),e.pointerId===p7&&(p7=null,h7?(clearTimeout(h7),h7=0,t&&(u5.tool.down=!0,g7=setTimeout(i9,220))):i9()))}function w7(e,t){e===`aim`?_7=t:v7=t,o5(e).classList.toggle(`on`,t),o5(e).setAttribute(`aria-pressed`,String(t)),document.body.classList.toggle(`aiming`,_7),i9(),o5(`press`).classList.remove(`on`)}o5(`aim`).onclick=()=>w7(`aim`,!_7),o5(`turn`).onclick=()=>w7(`turn`,!v7);var T7=e=>{u5.tool.down=e,o5(`press`).classList.toggle(`on`,e)};o5(`press`).addEventListener(`pointerdown`,e=>{e.preventDefault(),n5.unlock(),o5(`press`).setPointerCapture(e.pointerId),T7(!0)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])o5(`press`).addEventListener(e,()=>T7(!1));o5(`press`).addEventListener(`contextmenu`,e=>e.preventDefault()),o5(`state`).onclick=e=>{e.target.closest(`button`)||o5(`state`).classList.toggle(`open`)};var E7=new Set,e9={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},t9=new Q,n9=new Q;function r9(e){let t=0,n=0;for(let e of E7)t+=e9[e][0],n+=e9[e][1];if(t||n){r5.camera.getWorldDirection(t9).setY(0).normalize(),n9.set(-t9.z,0,t9.x);let r=r5.camera.position.distanceTo(a5.target)*.55*Math.min(.05,e)/Math.hypot(t,n);t9.multiplyScalar(n*r).addScaledVector(n9,t*r),a5.target.add(t9),r5.camera.position.add(t9)}let r=a5.target,i=$-1;t9.set(Math.max(-i,Math.min(i,r.x))-r.x,0,Math.max(-i,Math.min(i,r.z))-r.z),t9.lengthSq()&&(r.add(t9),r5.camera.position.add(t9)),a5.update(),(t||n)&&o7&&c7(o7)}function i9(){u5.tool.down=!1}addEventListener(`keyup`,e=>E7.delete(e.code)),addEventListener(`blur`,()=>E7.clear()),i5.addEventListener(`pointermove`,e=>{e.pointerType===`touch`?function(e){let t=u7.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,u7.size>1){if(!m7)return;let e=S7(),t=e.angle-m7.angle;t=Math.atan2(Math.sin(t),Math.cos(t)),x7(t,0,m7.span/e.span);let n=r5.camera.position.distanceTo(a5.target)*2/r5.camera.projectionMatrix.elements[5]/innerHeight;r5.camera.getWorldDirection(t9).setY(0).normalize(),n9.set(-t9.z,0,t9.x),t9.multiplyScalar((e.y-m7.y)*n).addScaledVector(n9,-(e.x-m7.x)*n),a5.target.add(t9),r5.camera.position.add(t9),m7=e,r9(0)}else v7?x7(-n*.008,-r*.008,1):e.pointerId===p7&&b7(e)}(e):c7(e)}),i5.addEventListener(`pointerdown`,e=>{n5.unlock(),e.pointerType===`touch`?function(e){y7(),i5.setPointerCapture(e.pointerId),u7.set(e.pointerId,{x:e.clientX,y:e.clientY}),clearTimeout(h7),h7=0,u7.size>1?(i9(),p7=null,m7=S7()):v7||(p7=e.pointerId,clearTimeout(g7),i9(),b7(e),_7||(h7=setTimeout(()=>{h7=0,u5.tool.down=!0},90)))}(e):e.button===0&&(c7(e),u5.tool.down=!0,i5.setPointerCapture(e.pointerId))}),i5.addEventListener(`pointerup`,e=>{n5.unlock(),e.pointerType===`touch`&&C7(e,!0)}),i5.addEventListener(`pointercancel`,e=>{e.pointerType===`touch`&&C7(e,!1)}),addEventListener(`pointerup`,e=>{e.button===0&&e.pointerType!==`touch`&&i9()}),addEventListener(`pointercancel`,e=>{e.pointerType!==`touch`&&i9()}),addEventListener(`blur`,i9),i5.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`keydown`,e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;Object.hasOwn(e9,e.code)&&E7.add(e.code);let t=Object.keys(yb)[e.key-1];t&&v5(t),n5.unlock(),e.code===`KeyM`&&E5()});function a9(){let{les:e,spec:t,tool:n}=u5;s5(`pressure`,c5(e.P)+` kPa`);let r=!n.down&&u5.goo.carrying?u5.balance().tools:0;if(n.type===`gauze`)s5(`amountLabel`,`On the gauze`),s5(`amount`,c5(u5.pad.volume,2)+` mm³`);else if(r>0)s5(`amountLabel`,n.type===`loop`?`On the loop`:`On the gloves`),s5(`amount`,c5(r,3)+` mm³`);else if(t.comedo&&!u5.comedones.list[0].free){let e=u5.comedones.list[0];s5(`amountLabel`,`Plug out`),s5(`amount`,c5(Math.min(1,e.out/e.length)*100)+` %`)}else if(t.maggots){let{extracted:e,dead:t,list:n}=u5.comedones;s5(`amountLabel`,t?`Out`:`Larvae out`),s5(`amount`,e+` of `+n.length+(t?` · `+t+` dead`:``))}else t.comedones?(s5(`amountLabel`,`Extracted`),s5(`amount`,u5.comedones.extracted+` of `+u5.comedones.list.length)):(s5(`amountLabel`,e.internal?`Pus under skin`:t.comedo?`Sebum inside`:`Pus inside`),s5(`amount`,c5(e.left+e.leaked,2)+` mm³`));s5(`reaction`,c5(n.reaction,2)+` N`),s5(`pain`,c5(e.pain*100)+` %`),o5(`painBar`).firstElementChild.style.transform=`scaleX(`+e.pain.toFixed(3)+`)`;let i=innerHeight*.5*r5.camera.projectionMatrix.elements[5]/r5.camera.position.distanceTo(a5.target);o5(`scale`).lastElementChild.style.width=i.toFixed(1)+`px`}var o9=window.__shaderReport={ok:!0,errors:[],warnings:[]},s9=new WeakSet;function c9(){r5.render(u5);let e=r5.renderer.getContext();for(let t of r5.renderer.info.programs){if(s9.has(t))continue;s9.add(t);let n=(e.getProgramInfoLog(t.program)||``).trim();e.getProgramParameter(t.program,e.LINK_STATUS)?n&&o9.warnings.push(n):(o9.errors.push(n||`Link error `+t.name),o9.ok=!1),o9.errors.length&&(o5(`errors`).hidden=!1,s5(`errors`,o9.errors.join(`
`)))}}_5(`pustule`);var l9=performance.now(),u9={sim:0,draw:0,frame:0,fps:0},d9=``,f9=0,p9=0,m9=0,h9=!1,g9=r5.renderer.getPixelRatio(),_9=function(e){let t=Math.min(1,e),n=Math.min(.75,e),r=[e,1.25,t,n].filter((t,r,i)=>t<=e&&t>=n&&i.indexOf(t)===r),i=e=>e>45?r.length-1:r.indexOf(t),a=0,o=0,s=0,c=0,l=2e3,u=0,d=0,f=0,p=3e4,m=0,h=4,g=1e9;return{frame(e,t,n){return!(e>0)||e>250||(f-=e,g+=e,l>0?l-=e:n&&(o+=e,s+=t,c++,o>=1e3&&(function(e,t){if(u){if(e<=u*.92)u=0;else if(a<i(u)){a++,l=300;return}else{a=d,u=0,f=p,p=Math.min(3e5,p*2),l=300;return}}e>26&&t<e*.75&&a<i(e)&&f<=0?(g<1e4&&(h=Math.min(60,h*2)),d=a,u=e,a++,m=0,l=300):e<19&&a>0?++m>=h&&(a--,m=0,g=0,l=300):m=0}(o/c,s/c),o=s=c=0))),r[a]}}}(g9);function v9(e){if(h9){l9=e,requestAnimationFrame(v9);return}let t=e-l9;l9=e,r9(t/1e3),u5.tool.yaw=a5.getAzimuthalAngle();let n=performance.now();!m5&&t>0&&u5.step(Math.min(.025,t/1e3));let r=performance.now(),i=function(){let{tool:e,comedones:t,goo:n}=u5,r=r5.camera,i=[r.position.x,r.position.y,r.position.z,r.quaternion.x,r.quaternion.y,r.quaternion.z,r.quaternion.w,e.type,e.down,e.x,e.y.toFixed(3),e.z,e.gap.toFixed(3),e.yaw,e.force,innerWidth,innerHeight,devicePixelRatio].join();for(let e of t?.list??[])i+=`,`+e.stamp+`,`+e.plug?.stamp;let a=i===d9;return d9=i,a&&u5.dozing&&!n.count&&!u5.flying.length}(),a=_9.frame(t,m9,!i);a!==r5.renderer.getPixelRatio()&&(r5.renderer.setPixelRatio(a),f9=4),(!i||++f9>=4)&&(c9(),f9=0),m9=performance.now()-n,u9.sim+=(r-n-u9.sim)*.05,u9.draw+=(performance.now()-r-u9.draw)*.05,t>0&&t<250&&(u9.frame+=(t-u9.frame)*(u9.frame?.05:1),u9.fps=1e3/u9.frame),a9(),e-p9>500&&u9.fps&&(p9=e,s5(`fps`,Math.round(u9.fps)+` fps`+(a<g9?` · res ${Math.round(100*a/g9)}%`:``))),n5.update(u5),requestAnimationFrame(v9)}requestAnimationFrame(v9),window.__lab={get sim(){return u5},view:r5,controls:a5,pan:r9,held:E7,load:_5,setTool:v5,times:u9,setForce:e7,at(e,t){u5.tool.x=e,u5.tool.z=t},press(e=!0){u5.tool.down=e},pause(e=!0){m5=e,l9=performance.now()},wait:e=>new Promise(t=>setTimeout(t,e)),run(e){let t=Math.round(e*60);for(let e=0;e<t;e++)u5.step(1/60);c9(),a9(),l9=performance.now()},async shot(e){c9();let t=await new Promise(e=>i5.toBlob(e,`image/png`));return(await fetch(`/__save?name=`+encodeURIComponent(e),{method:`POST`,body:t})).text()}},new URLSearchParams(location.search).has(`bench`)&&async function(e,t){let{view:n}=e,{renderer:r,scene:i,camera:a}=n,o=r.getContext(),s=document.createElement(`pre`);s.style.cssText=`position:fixed;z-index:9;left:8px;right:8px;top:8px;margin:0;padding:12px;background:#0b1418f0;color:#e8f1f2;font:12px/1.5 monospace;white-space:pre-wrap;border-radius:8px;user-select:text`,document.body.append(s);let c=[],l=e=>{c.push(e),s.textContent=c.join(`
`)+`
…`},u=o.getExtension(`WEBGL_debug_renderer_info`);l(`GPU: `+o.getParameter(u?u.UNMASKED_RENDERER_WEBGL:o.RENDERER)),l(`screen ${innerWidth}x${innerHeight} @${+devicePixelRatio.toFixed(2)}, cores ${navigator.hardwareConcurrency||`?`}`);for(let t=0;t<40&&!e.sim.dozing;t++)await t5(500);await t5(1e3);let d=0,f=performance.now();await new Promise(e=>{let t=n=>{d++,n-f<3e3?requestAnimationFrame(t):e()};requestAnimationFrame(t)}),l(`idle: ${Math.round(1e3*d/(performance.now()-f))} fps, skin dozing ${e.sim.dozing?`yes`:`no`}`),t(!0);try{let t=new Uint8Array(4),s=()=>o.readPixels(0,0,1,1,o.RGBA,o.UNSIGNED_BYTE,t),c=r.getPixelRatio(),u=async()=>{await t5(50),r.render(i,a),s();let e=performance.now(),t=0;for(;t<20&&(t<4||performance.now()-e<600);)r.render(i,a),s(),t++;return((performance.now()-e)/t).toFixed(1)+` ms`},d=n.surface;l(`draw, canvas ${o.drawingBufferWidth}x${o.drawingBufferHeight}: ${await u()}`);for(let e of[1,.75])r.setPixelRatio(e),l(`draw, canvas ${o.drawingBufferWidth}x${o.drawingBufferHeight}: ${await u()}`);r.setPixelRatio(c),d.visible=!1,l(`draw without skin: ${await u()}`),d.visible=!0,d.receiveShadow=!1,l(`draw, skin without shadows: ${await u()}`),d.receiveShadow=!0;let f=d.material,p=new mu({color:0xd9957f});d.material=p,l(`draw, plain skin: ${await u()}`),d.material=f,p.dispose();for(let[e,t]of[[`rim`,`side cut`],[`hairs`,`hairs`]]){let n=i.getObjectByName(e);n.visible=!1,l(`draw without ${t}: ${await u()}`),n.visible=!0}let m=i.children.filter(e=>e.visible);m.forEach(e=>{e.visible=!1}),l(`draw nothing: ${await u()}`),m.forEach(e=>{e.visible=!0}),r.setScissorTest(!0),r.setScissor(0,0,1,1),l(`draw, geometry only: ${await u()}`),r.setScissorTest(!1);let h=async t=>{await t5(50);let r=0,i=0,a=0,o={};n.prof=o;let c=performance.now();for(;a<60&&(a<10||performance.now()-c<2500);){let t=performance.now();e.sim.step(1/60);let o=performance.now();n.render(e.sim);let c=performance.now();s(),r+=o-t,i+=c-o,a++}n.prof=null;let u=Object.entries(o).map(([e,t])=>[e,t/a]).filter(e=>e[1]>=1).sort((e,t)=>t[1]-e[1]);l(`${t}: physics ${(r/a).toFixed(1)} ms, frame ${(i/a).toFixed(1)} ms`+(u.length?` (`+u.map(([e,t])=>e+` `+t.toFixed(0)).join(`, `)+`)`:``))};for(let[t,n]of[[`pustule`,`press pustule`],[`blackhead`,`press blackhead`]]){e.load(t),e.setTool(`loop`),e.setForce(.8),e.at(.8,0),e.press(!1),t===`pustule`&&await h(`rest`);for(let t=0;t<18;t++)e.sim.step(1/60);e.press(!0);for(let t=0;t<24;t++)e.sim.step(1/60);await h(n),e.press(!1)}e.setForce(.55),e.load(`pustule`)}catch(e){l(`error: `+e.message)}t(!1),s.textContent=c.join(`
`)+`

Done. Take a screenshot.`}(window.__lab,e=>{h9=e});