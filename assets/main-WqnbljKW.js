var te=1001,me=1003,ma=1006,ha=1008,i=1009,a=1014,o=1015,s=1016,c=1023,l=1026,u=1027,d=1028,f=1030,p=2300,m=`srgb`,h=`srgb-linear`,g=`linear`,_=`srgb`,v=35048;function y(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var b={};function x(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function S(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function C(...e){e=S(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function w(...e){e=S(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function T(...e){let t=e.join(` `);t in b||(b[t]=!0,C(...e))}var E={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},D=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},O=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),k=1234567,A=Math.PI/180,j=180/Math.PI;function M(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(O[e&255]+O[e>>8&255]+O[e>>16&255]+O[e>>24&255]+`-`+O[t&255]+O[t>>8&255]+`-`+O[t>>16&15|64]+O[t>>24&255]+`-`+O[n&63|128]+O[n>>8&255]+`-`+O[n>>16&255]+O[n>>24&255]+O[r&255]+O[r>>8&255]+O[r>>16&255]+O[r>>24&255]).toLowerCase()}function N(e,t,n){return Math.max(t,Math.min(n,e))}function P(e,t){return(e%t+t)%t}function F(e,t,n){return(1-n)*e+n*t}function I(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function L(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function R(e,t){if(t.constructor===Float32Array)return e;let n=L(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ee(e,t){if(t.constructor===Float32Array)return e;let n=L(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var e={DEG2RAD:A,RAD2DEG:j,generateUUID:M,clamp:N,euclideanModulo:P,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:F,damp:function(e,t,n,r){return F(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(P(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(k=e);let t=k+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*A},radToDeg:function(e){return e*j},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:I,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:C(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ee,denormalize:R},z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},B=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:C(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(N(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(U.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(U.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this.z=N(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this.z=N(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return H.copy(this).projectOnVector(e),this.sub(H)}reflect(e){return this.sub(H.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(N(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},H=new V,U=new B,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return T(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ne.makeScale(e,t)),this}rotate(e){return T(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ne.makeRotation(-e)),this}translate(e,t){return T(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ne.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ne=new W,re=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),G=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),K=function(){let e={enabled:!0,workingColorSpace:h,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=q(e.r),e.g=q(e.g),e.b=q(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ie(e.r),e.g=ie(e.g),e.b=ie(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?g:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[h]:{primaries:t,whitePoint:r,transfer:g,toXYZ:re,fromXYZ:G,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:m},outputColorSpaceConfig:{drawingBufferColorSpace:m}},[m]:{primaries:t,whitePoint:r,transfer:_,toXYZ:re,fromXYZ:G,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:m}}}),e}();function q(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ie(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ae,J=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ae===void 0&&(ae=y(`canvas`)),ae.width=e.width,ae.height=e.height;let t=ae.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ae}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=y(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=q(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(q(t[e]/255)*255):t[e]=q(t[e]);return{data:t,width:e.width,height:e.height}}return C(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},oe=0,se=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oe++}),this.uuid=M(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ce(r[t].image)):e.push(ce(r[t]))}else e=ce(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?J.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(C(`Texture: Unable to serialize Texture.`),{})}var le=0,ue=new V,de=class e extends D{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=te,a=te,o=ma,s=ha,l=c,u=i,d=e.DEFAULT_ANISOTROPY,f=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:le++}),this.uuid=M(),this.name=``,this.source=new se(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=u,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ue).x}get height(){return this.source.getSize(ue).y}get depth(){return this.source.getSize(ue).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){C(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?C(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x-=Math.floor(e.x);break;case te:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y-=Math.floor(e.y);break;case te:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};de.DEFAULT_IMAGE=null,de.DEFAULT_MAPPING=300,de.DEFAULT_ANISOTROPY=1;var fe=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=N(this.x,e.x,t.x),this.y=N(this.y,e.y,t.y),this.z=N(this.z,e.z,t.z),this.w=N(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=N(this.x,e,t),this.y=N(this.y,e,t),this.z=N(this.z,e,t),this.w=N(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(N(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pe=class extends D{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ma,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fe(0,0,e,t),this.scissorTest=!1,this.viewport=new fe(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new de({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ma,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new se(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Y=class extends pe{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},X=class extends de{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=me,this.minFilter=me,this.wrapR=te,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends de{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=me,this.minFilter=me,this.wrapR=te,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Z=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/he.setFromMatrixColumn(e,0).length(),i=1/he.setFromMatrixColumn(e,1).length(),a=1/he.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_e,e,ve)}lookAt(e,t,n){let r=this.elements;return xe.subVectors(e,t),xe.lengthSq()===0&&(xe.z=1),xe.normalize(),ye.crossVectors(n,xe),ye.lengthSq()===0&&(Math.abs(n.z)===1?xe.x+=1e-4:xe.z+=1e-4,xe.normalize(),ye.crossVectors(n,xe)),ye.normalize(),be.crossVectors(xe,ye),r[0]=ye.x,r[4]=be.x,r[8]=xe.x,r[1]=ye.y,r[5]=be.y,r[9]=xe.y,r[2]=ye.z,r[6]=be.z,r[10]=xe.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=he.set(r[0],r[1],r[2]).length(),o=he.set(r[4],r[5],r[6]).length(),s=he.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ge.copy(this);let c=1/a,l=1/o,u=1/s;return ge.elements[0]*=c,ge.elements[1]*=c,ge.elements[2]*=c,ge.elements[4]*=l,ge.elements[5]*=l,ge.elements[6]*=l,ge.elements[8]*=u,ge.elements[9]*=u,ge.elements[10]*=u,t.setFromRotationMatrix(ge),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},he=new V,ge=new Z,_e=new V(0,0,0),ve=new V(1,1,1),ye=new V,be=new V,xe=new V,Q=new Z,Se=new B,Ce=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(N(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-N(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(N(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-N(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(N(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-N(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:C(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Q.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Q,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Se.setFromEuler(this),this.setFromQuaternion(Se,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ce.DEFAULT_ORDER=`XYZ`;var we=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Te=0,Ee=new V,et=new B,tt=new Z,nt=new V,rt=new V,it=new V,at=new B,ot=new V(1,0,0),st=new V(0,1,0),ct=new V(0,0,1),lt={type:`added`},ut={type:`removed`},dt={type:`childadded`,child:null},ft={type:`childremoved`,child:null},pt=class e extends D{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Te++}),this.uuid=M(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Ce,r=new B,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Z},normalMatrix:{value:new W}}),this.matrix=new Z,this.matrixWorld=new Z,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new we,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return et.setFromAxisAngle(e,t),this.quaternion.multiply(et),this}rotateOnWorldAxis(e,t){return et.setFromAxisAngle(e,t),this.quaternion.premultiply(et),this}rotateX(e){return this.rotateOnAxis(ot,e)}rotateY(e){return this.rotateOnAxis(st,e)}rotateZ(e){return this.rotateOnAxis(ct,e)}translateOnAxis(e,t){return Ee.copy(e).applyQuaternion(this.quaternion),this.position.add(Ee.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ot,e)}translateY(e){return this.translateOnAxis(st,e)}translateZ(e){return this.translateOnAxis(ct,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nt.copy(e):nt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),rt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tt.lookAt(rt,nt,this.up):tt.lookAt(nt,rt,this.up),this.quaternion.setFromRotationMatrix(tt),r&&(tt.extractRotation(r.matrixWorld),et.setFromRotationMatrix(tt),this.quaternion.premultiply(et.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?w(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lt),dt.child=e,this.dispatchEvent(dt),dt.child=null):w(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ut),ft.child=e,this.dispatchEvent(ft),ft.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tt.multiply(e.parent.matrixWorld)),e.applyMatrix4(tt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lt),dt.child=e,this.dispatchEvent(dt),dt.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rt,e,it),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rt,at,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};pt.DEFAULT_UP=new V(0,1,0),pt.DEFAULT_MATRIX_AUTO_UPDATE=!0,pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mt=class extends pt{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ht={type:`move`},gt=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ht)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_t={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vt={h:0,s:0,l:0},yt={h:0,s:0,l:0};function bt(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var xt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=m){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=P(e,1),t=N(t,0,1),n=N(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bt(i,r,e+1/3),this.g=bt(i,r,e),this.b=bt(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=m){function n(t){t!==void 0&&parseFloat(t)<1&&C(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:C(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);C(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=m){let n=_t[e.toLowerCase()];return n===void 0?C(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=q(e.r),this.g=q(e.g),this.b=q(e.b),this}copyLinearToSRGB(e){return this.r=ie(e.r),this.g=ie(e.g),this.b=ie(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=m){return K.workingToColorSpace(St.copy(this),e),Math.round(N(St.r*255,0,255))*65536+Math.round(N(St.g*255,0,255))*256+Math.round(N(St.b*255,0,255))}getHexString(e=m){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace(St.copy(this),t);let n=St.r,r=St.g,i=St.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace(St.copy(this),t),e.r=St.r,e.g=St.g,e.b=St.b,e}getStyle(e=m){K.workingToColorSpace(St.copy(this),e);let t=St.r,n=St.g,r=St.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vt),this.setHSL(vt.h+e,vt.s+t,vt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vt),e.getHSL(yt);let n=F(vt.h,yt.h,t),r=F(vt.s,yt.s,t),i=F(vt.l,yt.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},St=new xt;xt.NAMES=_t;var Ct=class extends pt{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ce,this.environmentIntensity=1,this.environmentRotation=new Ce,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wt=new V,Tt=new V,Et=new V,en=new V,tn=new V,nn=new V,rn=new V,an=new V,on=new V,sn=new V,cn=new fe,ln=new fe,un=new fe,dn=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wt.subVectors(e,t),r.cross(wt);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wt.subVectors(r,t),Tt.subVectors(n,t),Et.subVectors(e,t);let a=wt.dot(wt),o=wt.dot(Tt),s=wt.dot(Et),c=Tt.dot(Tt),l=Tt.dot(Et),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,en)!==null&&en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,en)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,en.x),s.addScaledVector(a,en.y),s.addScaledVector(o,en.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return cn.setScalar(0),ln.setScalar(0),un.setScalar(0),cn.fromBufferAttribute(e,t),ln.fromBufferAttribute(e,n),un.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(cn,i.x),a.addScaledVector(ln,i.y),a.addScaledVector(un,i.z),a}static isFrontFacing(e,t,n,r){return wt.subVectors(n,t),Tt.subVectors(e,t),wt.cross(Tt).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wt.subVectors(this.c,this.b),Tt.subVectors(this.a,this.b),wt.cross(Tt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;tn.subVectors(r,n),nn.subVectors(i,n),an.subVectors(e,n);let s=tn.dot(an),c=nn.dot(an);if(s<=0&&c<=0)return t.copy(n);on.subVectors(e,r);let l=tn.dot(on),u=nn.dot(on);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(tn,a);sn.subVectors(e,i);let f=tn.dot(sn),p=nn.dot(sn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(nn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return rn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(rn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(tn,a).addScaledVector(nn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,mn):mn.fromBufferAttribute(r,t),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),hn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),hn.copy(e.boundingBox)),hn.applyMatrix4(e.matrixWorld),this.union(hn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sn),Cn.subVectors(this.max,Sn),gn.subVectors(e.a,Sn),_n.subVectors(e.b,Sn),vn.subVectors(e.c,Sn),yn.subVectors(_n,gn),bn.subVectors(vn,_n),xn.subVectors(gn,vn);let t=[0,-yn.z,yn.y,0,-bn.z,bn.y,0,-xn.z,xn.y,yn.z,0,-yn.x,bn.z,0,-bn.x,xn.z,0,-xn.x,-yn.y,yn.x,0,-bn.y,bn.x,0,-xn.y,xn.x,0];return!En(t,gn,_n,vn,Cn)||(t=[1,0,0,0,1,0,0,0,1],!En(t,gn,_n,vn,Cn))?!1:(wn.crossVectors(yn,bn),t=[wn.x,wn.y,wn.z],En(t,gn,_n,vn,Cn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pn=[new V,new V,new V,new V,new V,new V,new V,new V],mn=new V,hn=new fn,gn=new V,_n=new V,vn=new V,yn=new V,bn=new V,xn=new V,Sn=new V,Cn=new V,wn=new V,Tn=new V;function En(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Tn.fromArray(e,a);let o=i.x*Math.abs(Tn.x)+i.y*Math.abs(Tn.y)+i.z*Math.abs(Tn.z),s=t.dot(Tn),c=n.dot(Tn),l=r.dot(Tn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var er=new V,tr=new z,nr=0,rr=class extends D{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=o,this.version=0,this._normalizationScale=e===void 0?void 0:L(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix3(e),this.setXY(t,tr.x,tr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyMatrix3(e),this.setXYZ(t,er.x,er.y,er.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyMatrix4(e),this.setXYZ(t,er.x,er.y,er.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyNormalMatrix(e),this.setXYZ(t,er.x,er.y,er.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.transformDirection(e),this.setXYZ(t,er.x,er.y,er.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?R(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ee(e,this.array):Math.round(e*t)}},ir=class extends rr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ar=class extends rr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},or=class extends rr{constructor(e,t,n){super(new Float32Array(e),t,n)}},sr=new fn,cr=new V,lr=new V,ur=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?sr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);let t=cr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(cr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(lr)),this.expandByPoint(cr.copy(e.center).sub(lr)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dr=0,fr=new Z,pr=new pt,mr=new V,hr=new fn,gr=new fn,_r=new V,vr=class e extends D{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=M(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ar:ir)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fr.makeRotationFromQuaternion(e),this.applyMatrix4(fr),this}rotateX(e){return fr.makeRotationX(e),this.applyMatrix4(fr),this}rotateY(e){return fr.makeRotationY(e),this.applyMatrix4(fr),this}rotateZ(e){return fr.makeRotationZ(e),this.applyMatrix4(fr),this}translate(e,t,n){return fr.makeTranslation(e,t,n),this.applyMatrix4(fr),this}scale(e,t,n){return fr.makeScale(e,t,n),this.applyMatrix4(fr),this}lookAt(e){return pr.lookAt(e),pr.updateMatrix(),this.applyMatrix4(pr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new or(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&C(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)w(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hr.setFromBufferAttribute(n),this.morphTargetsRelative?(_r.addVectors(this.boundingBox.min,hr.min),this.boundingBox.expandByPoint(_r),_r.addVectors(this.boundingBox.max,hr.max),this.boundingBox.expandByPoint(_r)):(this.boundingBox.expandByPoint(hr.min),this.boundingBox.expandByPoint(hr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&w(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)w(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(hr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gr.setFromBufferAttribute(n),this.morphTargetsRelative?(_r.addVectors(hr.min,gr.min),hr.expandByPoint(_r),_r.addVectors(hr.max,gr.max),hr.expandByPoint(_r)):(hr.expandByPoint(gr.min),hr.expandByPoint(gr.max))}hr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_r.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_r));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_r.fromBufferAttribute(a,t),o&&(mr.fromBufferAttribute(e,t),_r.add(mr)),r=Math.max(r,n.distanceToSquared(_r))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&w(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){w(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new rr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new z,p=new z,m=new z,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new rr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_r.fromBufferAttribute(e,t),_r.normalize(),e.setXYZ(t,_r.x,_r.y,_r.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new rr(a,r,i)}if(this.index===null)return C(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yr=new V,br=new V,xr=new W,Sr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yr.subVectors(n,t).cross(br.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xr.getNormalMatrix(e),r=this.coplanarPoint(yr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cr=0,wr=class extends D{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=M(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){C(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?C(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Sr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Tr=new V,Er=new V,ei=new V,ti=new V,ni=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tr.copy(this.origin).addScaledVector(this.direction,t),Tr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Er.copy(e).add(t).multiplyScalar(.5),ei.copy(t).sub(e).normalize(),ti.copy(this.origin).sub(Er);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ei),o=ti.dot(this.direction),s=-ti.dot(ei),c=ti.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Er).addScaledVector(ei,d),f}intersectSphere(e,t){if(e.radius<0)return null;Tr.subVectors(e.center,this.origin);let n=Tr.dot(this.direction),r=Tr.dot(Tr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Tr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,z=j-P*N,B=M-F*N,V=z*te-B*ee,H=L*B-R*z,U=ee*R-te*L;if(r){if(V<0||H<0||U<0)return null}else if((V<0||H<0||U<0)&&(V>0||H>0||U>0))return null;let W=V+H+U;if(W===0)return null;let ne=I*(V*D+H*A+U*N);return(W>0?ne<0:ne>0)?null:this.at(ne/W,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ri=class extends wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new xt(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ce,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ii=new Z,ai=new ni,oi=new ur,si=new V,ci=new V,li=new V,ui=new V,di=new V,fi=new V,pi=new V,mi=new V,hi=class extends pt{constructor(e=new vr,t=new ri){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){fi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(di.fromBufferAttribute(s,e),a?fi.addScaledVector(di,r):fi.addScaledVector(di.sub(t),r))}t.add(fi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oi.copy(n.boundingSphere),oi.applyMatrix4(i),ai.copy(e.ray).recast(e.near),oi.containsPoint(ai.origin)===!1&&(ai.intersectSphere(oi,si)===null||ai.origin.distanceToSquared(si)>(e.far-e.near)**2)||(ii.copy(i).invert(),ai.copy(e.ray).applyMatrix4(ii),(n.boundingBox===null||ai.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ai)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=gi(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=gi(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=gi(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=gi(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function gi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ci),e.getVertexPosition(c,li),e.getVertexPosition(l,ui);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;mi.copy(s),mi.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(mi);return c<n.near||c>n.far?null:{distance:c,point:mi.clone(),object:e}}(e,t,n,r,ci,li,ui,pi);if(u){let e=new V;dn.getBarycoord(pi,ci,li,ui,e),i&&(u.uv=dn.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=dn.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=dn.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};dn.getNormal(ci,li,ui,t.normal),u.face=t,u.barycoord=e}return u}var _i=class extends de{constructor(e=null,t=1,n=1,r,i,a,o,s,c=me,l=me,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vi=class extends rr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yi=new Z,bi=new Z,xi=[],Si=new fn,Ci=new Z,wi=new hi,Ti=new ur,Ei=class extends hi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ci)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yi),Si.copy(e.boundingBox).applyMatrix4(yi),this.boundingBox.union(Si)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ur),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yi),Ti.copy(e.boundingSphere).applyMatrix4(yi),this.boundingSphere.union(Ti)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wi.geometry=this.geometry,wi.material=this.material,wi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ti.copy(this.boundingSphere),Ti.applyMatrix4(n),e.ray.intersectsSphere(Ti)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,yi),bi.multiplyMatrices(n,yi),wi.matrixWorld=bi,wi.raycast(e,xi);for(let e=0,n=xi.length;e<n;e++){let n=xi[e];n.instanceId=i,n.object=this,t.push(n)}xi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _i(new Float32Array(r*this.count),r,this.count,d,o));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let s=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return i[c]=s,i.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ea=new ur,ta=new z(.5,.5),na=new V,ra=class{constructor(e=new Sr,t=new Sr,n=new Sr,r=new Sr,i=new Sr,a=new Sr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ea.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ea.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ea)}intersectsSprite(e){return ea.center.set(0,0,0),ea.radius=.7071067811865476+ta.distanceTo(e.center),ea.applyMatrix4(e.matrixWorld),this.intersectsSphere(ea)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(na.x=r.normal.x>0?e.max.x:e.min.x,na.y=r.normal.y>0?e.max.y:e.min.y,na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ia=new Z,aa=class e{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ia.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ra),n[e].setFromProjectionMatrix(ia,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ra),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},oa=class extends de{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sa=class extends de{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ca=class extends de{constructor(e,t,n=a,r,i,o,s=me,c=me,u,d=l,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},r,i,o,s,c,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new se(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},la=class extends ca{constructor(e,t=a,n=301,r,i,o=me,s=me,c,u=l){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,r,i,o,s,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ua=class extends de{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},da=class e extends vr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new or(c,3)),this.setAttribute(`normal`,new or(l,3)),this.setAttribute(`uv`,new or(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fa=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){C(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new z:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new Z;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(N(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(N(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},pa=class extends fa{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends pa{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ga=new V,_a=new V,va=new r,ya=new r,ba=new r,xa=class extends fa{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(_a.subVectors(n[0],n[1]).add(n[0]),s=_a);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ga.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ga),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),va.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),ya.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),ba.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(va.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),ya.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),ba.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(va.calc(o),ya.calc(o),ba.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Ca(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function wa(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Ta=class extends fa{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(wa(e,n.x,r.x,i.x,a.x),wa(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends fa{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(wa(e,n.x,r.x,i.x,a.x),wa(e,n.y,r.y,i.y,a.y),wa(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends fa{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends fa{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends fa{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2;return t.set(Ca(e,n.x,r.x,i.x),Ca(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends fa{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(Ca(e,n.x,r.x,i.x),Ca(e,n.y,r.y,i.y),Ca(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends fa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Sa(a,o.x,s.x,c.x,l.x),Sa(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},ao=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:xa,CubicBezierCurve:Ta,CubicBezierCurve3:Ea,EllipseCurve:pa,LineCurve:eo,LineCurve3:to,QuadraticBezierCurve:no,QuadraticBezierCurve3:ro,SplineCurve:io}),oo=class extends fa{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ao[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ao[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},so=class extends oo{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new eo(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new no(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ta(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new io([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new pa(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},co=class extends so{constructor(e){super(e),this.uuid=M(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new so().fromJSON(n))}return this}};function lo(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=uo(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=uo(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(So(o))}i.sort(vo);for(let e=0;e<i.length;e++)n=yo(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return po(a,o,n,s,c,l,0),o}function uo(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=os(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=os(i/r|0,e[i],e[i+1],a);return a&&es(a,a.next)&&(ss(a),a=a.next),a}function fo(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(es(n,n.next)||Eo(n.prev,n,n.next)===0)){if(ss(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function po(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=xo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ho(e,r,i,a):mo(e))t.push(c.i,e.i,l.i),ss(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=go(fo(e),t),po(e,t,n,r,i,a,2)):o===2&&_o(e,t,n,r,i,a):po(fo(e),t,n,r,i,a,1);break}}}function mo(e){let t=e.prev,n=e.next;if(Eo(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&wo(r,o,i,s,a,c,p.x,p.y)&&Eo(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ho(e,t,n,r){let i=e.prev,a=e.next;if(Eo(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=xo(f,p,t,n,r),_=xo(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&wo(o,l,s,u,c,d,v.x,v.y)&&Eo(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&wo(o,l,s,u,c,d,y.x,y.y)&&Eo(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&wo(o,l,s,u,c,d,v.x,v.y)&&Eo(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&wo(o,l,s,u,c,d,y.x,y.y)&&Eo(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function go(e,t){let n=e;do{let r=n.prev,i=n.next.next;!es(r,i)&&ts(r,n,n.next,i)&&is(r,i)&&is(i,r)&&(t.push(r.i,n.i,i.i),ss(n),ss(n.next),n=e=i),n=n.next}while(n!==e);return fo(n)}function _o(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&To(o,e)){let s=as(o,e);o=fo(o,o.next),s=fo(s,s.next),po(o,t,n,r,i,a,0),po(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function vo(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function yo(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(es(e,n))return n;do{if(es(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Co(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);is(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&bo(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=as(n,e);return fo(r,r.next),fo(n,n.next)}function bo(e,t){return Eo(e.prev,e,t.prev)<0&&Eo(t.next,e,e.next)<0}function xo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function So(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Co(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function wo(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Co(e,t,n,r,i,a,o,s)}function To(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ts(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(is(e,t)&&is(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Eo(e.prev,e,t.prev)||Eo(e,t.prev,t))||es(e,t)&&Eo(e.prev,e,e.next)>0&&Eo(t.prev,t,t.next)>0)}function Eo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function es(e,t){return e.x===t.x&&e.y===t.y}function ts(e,t,n,r){let i=rs(Eo(e,t,n)),a=rs(Eo(e,t,r)),o=rs(Eo(n,r,e)),s=rs(Eo(n,r,t));return!!(i!==a&&o!==s||i===0&&ns(e,n,t)||a===0&&ns(e,r,t)||o===0&&ns(n,e,r)||s===0&&ns(n,t,r))}function ns(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function rs(e){return e>0?1:e<0?-1:0}function is(e,t){return Eo(e.prev,e,e.next)<0?Eo(e,t,e.next)>=0&&Eo(e,e.prev,t)>=0:Eo(e,t,e.prev)<0||Eo(e,e.next,t)<0}function as(e,t){let n=cs(e.i,e.x,e.y),r=cs(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function os(e,t,n,r){let i=cs(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ss(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function cs(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ls=class{static triangulate(e,t,n=2){return lo(e,t,n)}},us=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ds(e),fs(n,e);let a=e.length;t.forEach(ds);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,fs(n,t[e]);let o=ls.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ds(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function fs(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ps=class e extends vr{constructor(e=new co([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new or(r,3)),this.setAttribute(`uv`,new or(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ms:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,T=S.holes;if(!us.isClockWise(C)){C=C.reverse();for(let e=0,t=T.length;e<t;e++){let t=T[e];us.isClockWise(t)&&(T[e]=t.reverse())}}function E(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}E(C),T.forEach(E);let D=T.length,O=C;for(let e=0;e<D;e++){let t=T[e];C=C.concat(t)}function k(e,t,n){return t||w(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let A=C.length;function j(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let M=[];for(let e=0,t=O.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),M[e]=j(O[e],O[n],O[r]);let N=[],P,F=M.concat();for(let e=0,t=D;e<t;e++){let t=T[e];P=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),P[e]=j(t[e],t[r],t[i]);N.push(P),F=F.concat(P)}let I;if(p===0)I=us.triangulateShape(O,T);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=O.length;t<n;t++){let n=k(O[t],M[t],a);te(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=D;e<n;e++){let n=T[e];P=N[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=k(n[e],P[e],a);te(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}I=us.triangulateShape(e,t)}let L=I.length,R=d+f;for(let e=0;e<A;e++){let t=l?k(C[e],F[e],R):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),te(x.x,x.y,x.z)):te(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<A;t++){let n=l?k(C[t],F[t],R):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),te(x.x,x.y,x.z)):te(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=O.length;e<t;e++){let t=k(O[e],M[e],r);te(t.x,t.y,c+n)}for(let e=0,t=T.length;e<t;e++){let t=T[e];P=N[e];for(let e=0,i=t.length;e<i;e++){let i=k(t[e],P[e],r);_?te(i.x,i.y+g[s-1].y,g[s-1].x+n):te(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=A*e;for(let e=0;e<L;e++){let n=I[e];B(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=A*e;for(let e=0;e<L;e++){let n=I[e];B(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<L;e++){let t=I[e];B(t[2],t[1],t[0])}for(let e=0;e<L;e++){let t=I[e];B(t[0]+A*s,t[1]+A*s,t[2]+A*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ee(O,t),t+=O.length;for(let e=0,n=T.length;e<n;e++){let n=T[e];ee(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ee(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=A*e,a=A*(e+1);H(t+r+n,t+i+n,t+i+a,t+r+a)}}}function te(e,t,n){a.push(e),a.push(t),a.push(n)}function B(e,t,i){U(e),U(t),U(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);W(o[0]),W(o[1]),W(o[2])}function H(e,t,i,a){U(e),U(t),U(a),U(t),U(i),U(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);W(s[0]),W(s[1]),W(s[3]),W(s[1]),W(s[2]),W(s[3])}function U(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function W(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ao[i.type]().fromJSON(i)),new e(r,t.options)}},ms={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}},hs=class e extends vr{constructor(e=[new z(0,-.5),new z(.5,0),new z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=N(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new z,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new or(a,3)),this.setAttribute(`uv`,new or(o,2)),this.setAttribute(`normal`,new or(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},gs=class e extends vr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new or(p,3)),this.setAttribute(`normal`,new or(m,3)),this.setAttribute(`uv`,new or(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_s=class e extends vr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new or(p,3)),this.setAttribute(`normal`,new or(m,3)),this.setAttribute(`uv`,new or(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},vs=class e extends vr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new or(c,3)),this.setAttribute(`normal`,new or(l,3)),this.setAttribute(`uv`,new or(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ys(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(xs(i))i.isRenderTargetTexture?(C(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(xs(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function bs(e){let t={};for(let n=0;n<e.length;n++){let r=ys(e[n]);for(let e in r)t[e]=r[e]}return t}function xs(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ss(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}var Cs={clone:ys,merge:bs},ws=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ts=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Es=class extends wr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ws,this.fragmentShader=Ts,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new xt().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fe().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Z().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ec=class extends Es{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},tc=class extends wr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new xt(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ce,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nc=class extends tc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new z(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return N(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return T(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){T(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},rc=class extends wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ic=class extends wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ac(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function oc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sc=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cc=class extends sc{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,o=2*t-n;break;case 2402:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,s=2*n-t;break;case 2402:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},lc=class extends sc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},uc=class extends sc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dc=class extends sc{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=mc(n,t,g,y,r);i[p]=fc(x,o,_,b,m)}return i}};function fc(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pc(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function mc(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fc(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pc(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hc=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ac(t,this.TimeBufferType),this.values=ac(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ac(e.times,Array),values:ac(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),oc(e.settings)&&(n.settings={inTangents:ac(e.settings.inTangents,Array),outTangents:ac(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case p:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return C(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return p;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;oc(this.settings)&&(gc(this.settings.inTangents,e),gc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;oc(this.settings)&&(_c(this.settings.inTangents,e),_c(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(w(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(w(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){w(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){w(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){w(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,oc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gc(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _c(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hc.prototype.ValueTypeName=``,hc.prototype.TimeBufferType=Float32Array,hc.prototype.ValueBufferType=Float32Array,hc.prototype.DefaultInterpolation=2301;var vc=class extends hc{constructor(e,t,n){super(e,t,n)}};vc.prototype.ValueTypeName=`bool`,vc.prototype.ValueBufferType=Array,vc.prototype.DefaultInterpolation=p,vc.prototype.InterpolantFactoryMethodLinear=void 0,vc.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends hc{constructor(e,t,n,r){super(e,t,n,r)}};yc.prototype.ValueTypeName=`color`;var bc=class extends hc{constructor(e,t,n,r){super(e,t,n,r)}};bc.prototype.ValueTypeName=`number`;var xc=class extends sc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)B.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sc=class extends hc{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};Sc.prototype.ValueTypeName=`quaternion`,Sc.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends hc{constructor(e,t,n){super(e,t,n)}};Cc.prototype.ValueTypeName=`string`,Cc.prototype.ValueBufferType=Array,Cc.prototype.DefaultInterpolation=p,Cc.prototype.InterpolantFactoryMethodLinear=void 0,Cc.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends hc{constructor(e,t,n,r){super(e,t,n,r)}};wc.prototype.ValueTypeName=`vector`;var Tc=class extends pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new xt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ec=new Z,el=new V,tl=new V,nl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=i,this.map=null,this.mapPass=null,this.matrix=new Z,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;el.setFromMatrixPosition(e.matrixWorld),t.position.copy(el),tl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ec,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rl=new V,il=new B,al=new V,ol=class extends pt{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Z,this.projectionMatrix=new Z,this.projectionMatrixInverse=new Z,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rl,il,al),al.x===1&&al.y===1&&al.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,il,al.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(rl,il,al),al.x===1&&al.y===1&&al.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,il,al.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},sl=new V,cl=new z,ll=new z,ul=class extends ol{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=j*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(A*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return j*2*Math.atan(Math.tan(A*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sl.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sl.x,sl.y).multiplyScalar(-e/sl.z),sl.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sl.x,sl.y).multiplyScalar(-e/sl.z)}getViewSize(e,t){return this.getViewBounds(e,cl,ll),t.subVectors(ll,cl)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(A*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dl=class extends ol{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fl=class extends nl{constructor(){super(new dl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pl=class extends Tc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new fl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ml=-90,hl=1,gl=class extends pt{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ul(ml,hl,e,t);r.layers=this.layers,this.add(r);let i=new ul(ml,hl,e,t);i.layers=this.layers,this.add(i);let a=new ul(ml,hl,e,t);a.layers=this.layers,this.add(a);let o=new ul(ml,hl,e,t);o.layers=this.layers,this.add(o);let s=new ul(ml,hl,e,t);s.layers=this.layers,this.add(s);let c=new ul(ml,hl,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_l=class extends ul{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vl=RegExp(`[\\[\\]\\.:\\/]`,`g`),yl=`[^\\[\\]\\.:\\/]`,bl=`((?:WC+[\\/:])*)`.replace(`WC`,yl),xl=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,yl),Sl=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,yl),Cl=RegExp(`^`+bl+`([^\\[\\]:\\/]+)?`+xl+Sl+`$`),wl=[`material`,`materials`,`bones`,`map`],Tl=class{constructor(e,t,n){let r=n||El.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},El=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vl,``)}static parseTrackName(e){let t=Cl.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wl.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){C(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){w(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){w(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){w(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){w(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){w(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){w(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){w(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){w(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){w(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){w(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};El.Composite=Tl,El.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},El.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},El.prototype.GetterByBindingType=[El.prototype._getValue_direct,El.prototype._getValue_array,El.prototype._getValue_arrayElement,El.prototype._getValue_toArray],El.prototype.SetterByBindingTypeAndVersioning=[[El.prototype._setValue_direct,El.prototype._setValue_direct_setNeedsUpdate,El.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[El.prototype._setValue_array,El.prototype._setValue_array_setNeedsUpdate,El.prototype._setValue_array_setMatrixWorldNeedsUpdate],[El.prototype._setValue_arrayElement,El.prototype._setValue_arrayElement_setNeedsUpdate,El.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[El.prototype._setValue_fromArray,El.prototype._setValue_fromArray_setNeedsUpdate,El.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eu=new Z,tu=class{constructor(e,t,n=0,r=1/0){this.ray=new ni(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new we,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):w(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return eu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(eu),this}intersectObject(e,t=!0,n=[]){return ru(e,this,n,t),n.sort(nu),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ru(e[r],this,n,t);return n.sort(nu),n}};function nu(e,t){return e.distance-t.distance}function ru(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ru(r[e],t,n,!0)}}var iu=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=N(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(N(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var au=class extends D{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ou(e,t,n,r){let l=function(e){switch(e){case i:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case s:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case a:case 1013:case o:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case 1021:return e*t;case d:case 1029:return e*t/l.components*l.byteLength;case f:case 1031:return e*t*2/l.components*l.byteLength;case 1022:return e*t*3/l.components*l.byteLength;case c:case 1033:return e*t*4/l.components*l.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?C(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function su(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cu(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var lu={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},uu={common:{diffuse:{value:new xt(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xt(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new xt(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},du={basic:{uniforms:bs([uu.common,uu.specularmap,uu.envmap,uu.aomap,uu.lightmap,uu.fog]),vertexShader:lu.meshbasic_vert,fragmentShader:lu.meshbasic_frag},lambert:{uniforms:bs([uu.common,uu.specularmap,uu.envmap,uu.aomap,uu.lightmap,uu.emissivemap,uu.bumpmap,uu.normalmap,uu.displacementmap,uu.fog,uu.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:lu.meshlambert_vert,fragmentShader:lu.meshlambert_frag},phong:{uniforms:bs([uu.common,uu.specularmap,uu.envmap,uu.aomap,uu.lightmap,uu.emissivemap,uu.bumpmap,uu.normalmap,uu.displacementmap,uu.fog,uu.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lu.meshphong_vert,fragmentShader:lu.meshphong_frag},standard:{uniforms:bs([uu.common,uu.envmap,uu.aomap,uu.lightmap,uu.emissivemap,uu.bumpmap,uu.normalmap,uu.displacementmap,uu.roughnessmap,uu.metalnessmap,uu.fog,uu.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lu.meshphysical_vert,fragmentShader:lu.meshphysical_frag},toon:{uniforms:bs([uu.common,uu.aomap,uu.lightmap,uu.emissivemap,uu.bumpmap,uu.normalmap,uu.displacementmap,uu.gradientmap,uu.fog,uu.lights,{emissive:{value:new xt(0)}}]),vertexShader:lu.meshtoon_vert,fragmentShader:lu.meshtoon_frag},matcap:{uniforms:bs([uu.common,uu.bumpmap,uu.normalmap,uu.displacementmap,uu.fog,{matcap:{value:null}}]),vertexShader:lu.meshmatcap_vert,fragmentShader:lu.meshmatcap_frag},points:{uniforms:bs([uu.points,uu.fog]),vertexShader:lu.points_vert,fragmentShader:lu.points_frag},dashed:{uniforms:bs([uu.common,uu.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lu.linedashed_vert,fragmentShader:lu.linedashed_frag},depth:{uniforms:bs([uu.common,uu.displacementmap]),vertexShader:lu.depth_vert,fragmentShader:lu.depth_frag},normal:{uniforms:bs([uu.common,uu.bumpmap,uu.normalmap,uu.displacementmap,{opacity:{value:1}}]),vertexShader:lu.meshnormal_vert,fragmentShader:lu.meshnormal_frag},sprite:{uniforms:bs([uu.sprite,uu.fog]),vertexShader:lu.sprite_vert,fragmentShader:lu.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lu.background_vert,fragmentShader:lu.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:lu.backgroundCube_vert,fragmentShader:lu.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lu.cube_vert,fragmentShader:lu.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lu.equirect_vert,fragmentShader:lu.equirect_frag},distance:{uniforms:bs([uu.common,uu.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lu.distance_vert,fragmentShader:lu.distance_frag},shadow:{uniforms:bs([uu.lights,uu.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:lu.shadow_vert,fragmentShader:lu.shadow_frag}};du.physical={uniforms:bs([du.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:lu.meshphysical_vert,fragmentShader:lu.meshphysical_frag};var fu={r:0,b:0,g:0},pu=new Z,mu=new W;mu.set(-1,0,0,0,1,0,0,0,1);function hu(e,t,n,r,i,a){let o=new xt(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(fu,Ss(e)),n.buffers.color.setClear(fu.r,fu.g,fu.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new hi(new da(1,1,1),new Es({name:`BackgroundCubeMaterial`,uniforms:ys(du.backgroundCube.uniforms),vertexShader:du.backgroundCube.vertexShader,fragmentShader:du.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pu.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mu),l.material.toneMapped=K.getTransfer(i.colorSpace)!==_,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new hi(new gs(2,2),new Es({name:`BackgroundMaterial`,uniforms:ys(du.background.uniforms),vertexShader:du.background.vertexShader,fragmentShader:du.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=K.getTransfer(i.colorSpace)!==_,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function gu(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function _u(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function vu(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(C(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&C(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&C(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function yu(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Sr,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bu=class extends Y{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new oa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new da(5,5,5),i=new Es({name:`CubemapFromEquirect`,uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new hi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ma),new gl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xu=256,Su=3,Cu=20,wu=256,Tu=16,Eu=3,ed=new V,td=new xt,nd=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gl(1,10,null),this._boxMesh=new hi(new da(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ed}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(td));let h=new gl(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xu,I(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?xu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rd(e,!1,!1),n=Math.log2(e)-Su;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=od()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ad()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=id(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wu}u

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
	`),this._integrationMaterial=id(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tu}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Tu);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Eu)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(wu*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=id(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cu}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function rd(e,t,n){return new bu(e,{minFilter:ha,generateMipmaps:t,type:s,colorSpace:h,depthBuffer:n})}function id(e,t,n){return new Es({name:e,uniforms:t,vertexShader:lu.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ad(){return id(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function od(){return id(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sd(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new nd(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new nd(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new bu(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function cd(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&T(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ld(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ar:ir)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ud(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function dd(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:w(`WebGLInfo: Unknown draw mode:`,r)}}}}function fd(e,t,n){let r=new WeakMap,i=new fe;return{update:function(a,s,c){let l=a.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=s.morphAttributes.position!==void 0,n=s.morphAttributes.normal!==void 0,a=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=s.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new X(g,m,h,d);_.type=o,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=c[t],o=l[t],s=u[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let c=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+c+0]=i.x,g[d+c+1]=i.y,g[d+c+2]=i.z,g[d+c+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+c+4]=i.x,g[d+c+5]=i.y,g[d+c+6]=i.z,g[d+c+7]=0),a===!0&&(i.fromBufferAttribute(s,t),g[d+c+8]=i.x,g[d+c+9]=i.y,g[d+c+10]=i.z,g[d+c+11]=s.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(s),s.removeEventListener(`dispose`,y)}f={count:d,texture:_,size:new z(m,h)},r.set(s,f),s.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=s.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function pd(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var md={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function hd(e,t,n,r,i,a){let o=new Y(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,d=null,f=new vr;f.setAttribute(`position`,new or([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new or([0,2,0,0,2,0],2));let p=new ec({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new hi(f,p),h=new dl(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&c===null&&(c=new Y(t,n,{type:s,depthBuffer:!1,stencilBuffer:!1}),l=new Y(t,n,{type:s,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&d===null&&(d=new ca(t,n),a===!0&&(d.format=u,d.type=1020)),o.dispose(),o.depthTexture=r?d:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(d)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=y,v=!0;let n=o,r=c;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===c?l:c))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},K.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=md[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(m,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}var gd=new de,_d=new ca(1,1),vd=new la(1),yd=new X,bd=new t,xd=new oa,Sd=[],Cd=[],wd=new Float32Array(16),Td=new Float32Array(9),Ed=new Float32Array(4);function ef(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Sd[i];if(a===void 0&&(a=new Float32Array(i),Sd[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function tf(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function nf(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function rf(e,t){let n=Cd[t];n===void 0&&(n=new Int32Array(t),Cd[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function af(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function of(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(tf(n,t))return;e.uniform2fv(this.addr,t),nf(n,t)}}function sf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(tf(n,t))return;e.uniform3fv(this.addr,t),nf(n,t)}}function cf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(tf(n,t))return;e.uniform4fv(this.addr,t),nf(n,t)}}function lf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(tf(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),nf(n,t)}else{if(tf(n,r))return;Ed.set(r),e.uniformMatrix2fv(this.addr,!1,Ed),nf(n,r)}}function uf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(tf(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),nf(n,t)}else{if(tf(n,r))return;Td.set(r),e.uniformMatrix3fv(this.addr,!1,Td),nf(n,r)}}function df(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(tf(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),nf(n,t)}else{if(tf(n,r))return;wd.set(r),e.uniformMatrix4fv(this.addr,!1,wd),nf(n,r)}}function ff(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function pf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(tf(n,t))return;e.uniform2iv(this.addr,t),nf(n,t)}}function mf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(tf(n,t))return;e.uniform3iv(this.addr,t),nf(n,t)}}function hf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(tf(n,t))return;e.uniform4iv(this.addr,t),nf(n,t)}}function gf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function _f(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(tf(n,t))return;e.uniform2uiv(this.addr,t),nf(n,t)}}function vf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(tf(n,t))return;e.uniform3uiv(this.addr,t),nf(n,t)}}function yf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(tf(n,t))return;e.uniform4uiv(this.addr,t),nf(n,t)}}function bf(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function xf(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?bf(_d):gd,n.setTexture2D(t||a,i)}function Sf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||bd,i)}function Cf(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?bf(vd):xd,n.setTextureCube(t||a,i)}function wf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||yd,i)}function Tf(e,t){e.uniform1fv(this.addr,t)}function Ef(e,t){let n=ef(t,this.size,2);e.uniform2fv(this.addr,n)}function ep(e,t){let n=ef(t,this.size,3);e.uniform3fv(this.addr,n)}function tp(e,t){let n=ef(t,this.size,4);e.uniform4fv(this.addr,n)}function np(e,t){let n=ef(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function rp(e,t){let n=ef(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ip(e,t){let n=ef(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ap(e,t){e.uniform1iv(this.addr,t)}function op(e,t){e.uniform2iv(this.addr,t)}function sp(e,t){e.uniform3iv(this.addr,t)}function cp(e,t){e.uniform4iv(this.addr,t)}function lp(e,t){e.uniform1uiv(this.addr,t)}function up(e,t){e.uniform2uiv(this.addr,t)}function dp(e,t){e.uniform3uiv(this.addr,t)}function fp(e,t){e.uniform4uiv(this.addr,t)}function pp(e,t,n){let r=this.cache,i=t.length,a=rf(n,i),o;tf(r,a)||(e.uniform1iv(this.addr,a),nf(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?bf(_d):gd;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function mp(e,t,n){let r=this.cache,i=t.length,a=rf(n,i);tf(r,a)||(e.uniform1iv(this.addr,a),nf(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||bd,a[e])}function hp(e,t,n){let r=this.cache,i=t.length,a=rf(n,i),o;tf(r,a)||(e.uniform1iv(this.addr,a),nf(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?bf(vd):xd;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function gp(e,t,n){let r=this.cache,i=t.length,a=rf(n,i);tf(r,a)||(e.uniform1iv(this.addr,a),nf(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||yd,a[e])}var _p=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return af;case 35664:return of;case 35665:return sf;case 35666:return cf;case 35674:return lf;case 35675:return uf;case 35676:return df;case 5124:case 35670:return ff;case 35667:case 35671:return pf;case 35668:case 35672:return mf;case 35669:case 35673:return hf;case 5125:return gf;case 36294:return _f;case 36295:return vf;case 36296:return yf;case 35678:case 36198:case 36298:case 36306:case 35682:return xf;case 35679:case 36299:case 36307:return Sf;case 35680:case 36300:case 36308:case 36293:return Cf;case 36289:case 36303:case 36311:case 36292:return wf}}(t.type)}},vp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Tf;case 35664:return Ef;case 35665:return ep;case 35666:return tp;case 35674:return np;case 35675:return rp;case 35676:return ip;case 5124:case 35670:return ap;case 35667:case 35671:return op;case 35668:case 35672:return sp;case 35669:case 35673:return cp;case 5125:return lp;case 36294:return up;case 36295:return dp;case 36296:return fp;case 35678:case 36198:case 36298:case 36306:case 35682:return pp;case 35679:case 36299:case 36307:return mp;case 35680:case 36300:case 36308:case 36293:return hp;case 36289:case 36303:case 36311:case 36292:return gp}}(t.type)}},yp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},bp=/(\w+)(\])?(\[|\.)?/g;function xp(e,t){e.seq.push(t),e.map[t.id]=t}function Sp(e,t,n){let r=e.name,i=r.length;for(bp.lastIndex=0;;){let a=bp.exec(r),o=bp.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){xp(n,l===void 0?new _p(s,e,t):new vp(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new yp(s),xp(n,e)),n=e}}}var Cp=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Sp(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function wp(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Tp=37297,Ep=0,em=new W;function tm(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var nm={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},rm=new V;function im(e){return e!==``}function am(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function om(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function cm(e){return e.replace(sm,lm)}function lm(e,t){let n=lu[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return cm(n)}var um=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dm(e){return e.replace(um,fm)}function fm(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function pm(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var mm={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},hm={302:`ENVMAP_MODE_REFRACTION`},gm={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _m(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return mm[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:hm[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:gm[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(im).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(im).join(`
`)).length>0&&(h+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(im).join(`
`)).length>0&&(v+=`
`)):(h=[pm(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(im).join(`
`),v=[pm(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:lu.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=nm[t];return n===void 0?(C(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,lu.colorspace_pars_fragment,function(e,t){let n=function(e){K._getMatrix(em,K.workingColorSpace,e);let t=`mat3( ${em.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case g:return[t,`LinearTransferOETF`];case _:return[t,`sRGBTransferOETF`];default:return C(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(K.getLuminanceCoefficients(rm),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${rm.x.toFixed(4)}, ${rm.y.toFixed(4)}, ${rm.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(im).join(`
`)),o=cm(o),o=am(o,n),o=om(o,n),s=cm(s),s=am(s,n),s=om(s,n),o=dm(o),s=dm(s),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+h+o,x=y+v+s,S=wp(i,i.VERTEX_SHADER,b),T=wp(i,i.FRAGMENT_SHADER,x);i.attachShader(m,S),i.attachShader(m,T),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function E(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(S)||``,a=i.getShaderInfoLog(T)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,S,T);else{let e=tm(i,S,`vertex`),n=tm(i,T,`fragment`);w(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):C(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:v}})}i.deleteShader(S),i.deleteShader(T),D=new Cp(i,m),O=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let O;this.getAttributes=function(){return O===void 0&&E(this),O};let k=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=i.getProgramParameter(m,Tp)),k},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ep++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=T,this}var vm=0,ym=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bm(e),t.set(e,n)),n}},bm=class{constructor(e){this.id=vm++,this.code=e,this.usedTimes=0}};function xm(e,t,n,r,i,a){let o=new we,s=new ym,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision))!==i.precision&&C(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`);let T=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(v.morphAttributes.position!==void 0&&(D=1),v.morphAttributes.normal!==void 0&&(D=2),v.morphAttributes.color!==void 0&&(D=3),S){let e=du[S];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),P=m.isInstancedMesh===!0,F=m.isBatchedMesh===!0,I=!!i.map,L=!!i.matcap,R=!!x,ee=R&&x.isPMREMTexture===!0,te=!!i.aoMap,z=!!i.lightMap,B=!!i.bumpMap&&i.wireframe===!1,V=!!i.normalMap,H=!!i.displacementMap,U=!!i.emissiveMap,W=!!i.metalnessMap,ne=!!i.roughnessMap,re=i.anisotropy>0,G=i.clearcoat>0,q=i.diffuseRoughness>0,ie=i.dispersion>0,ae=i.retroreflectivity>0,J=i.iridescence>0,oe=i.sheen>0,se=i.transmission>0,ce=re&&!!i.anisotropyMap,le=G&&!!i.clearcoatMap,ue=G&&!!i.clearcoatNormalMap,de=G&&!!i.clearcoatRoughnessMap,fe=q&&!!i.diffuseRoughnessMap,pe=J&&!!i.iridescenceMap,Y=J&&!!i.iridescenceThicknessMap,X=oe&&!!i.sheenColorMap,me=oe&&!!i.sheenRoughnessMap,Z=!!i.specularMap,he=!!i.specularColorMap,ge=!!i.specularIntensityMap,_e=se&&!!i.transmissionMap,ve=se&&!!i.thicknessMap,ye=!!i.gradientMap,be=!!i.alphaMap,xe=i.alphaTest>0,Q=!!i.alphaHash,Se=!!i.extensions,Ce=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Ce=e.toneMapping);let we=ee?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,Te={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:w,batching:F,batchingColor:F&&m._colorsTexture!==null,instancing:P,instancingColor:P&&m.instanceColor!==null,instancingMorph:P&&m.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:K.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:I,matcap:L,envMap:R,envMapMode:R&&x.mapping,envMapPMREM:ee,envMapMaxLod:ee?we.length-1:null,envMapSize:ee?we[0].width:null,aoMap:te,lightMap:z,bumpMap:B,normalMap:V,displacementMap:H,emissiveMap:U,normalMapObjectSpace:V&&i.normalMapType===1,normalMapTangentSpace:V&&i.normalMapType===0,packedNormalMap:V&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:W,roughnessMap:ne,anisotropy:re,anisotropyMap:ce,clearcoat:G,clearcoatMap:le,clearcoatNormalMap:ue,clearcoatRoughnessMap:de,diffuseRoughness:q,diffuseRoughnessMap:fe,dispersion:ie,retroreflection:ae,iridescence:J,iridescenceMap:pe,iridescenceThicknessMap:Y,sheen:oe,sheenColorMap:X,sheenRoughnessMap:me,specularMap:Z,specularColorMap:he,specularIntensityMap:ge,transmission:se,transmissionMap:_e,thicknessMap:ve,gradientMap:ye,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:be,alphaTest:xe,alphaHash:Q,combine:i.combine,mapUv:I&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:z&&p(i.lightMap.channel),bumpMapUv:B&&p(i.bumpMap.channel),normalMapUv:V&&p(i.normalMap.channel),displacementMapUv:H&&p(i.displacementMap.channel),emissiveMapUv:U&&p(i.emissiveMap.channel),metalnessMapUv:W&&p(i.metalnessMap.channel),roughnessMapUv:ne&&p(i.roughnessMap.channel),anisotropyMapUv:ce&&p(i.anisotropyMap.channel),clearcoatMapUv:le&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ue&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:X&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:me&&p(i.sheenRoughnessMap.channel),specularMapUv:Z&&p(i.specularMap.channel),specularColorMapUv:he&&p(i.specularColorMap.channel),specularIntensityMapUv:ge&&p(i.specularIntensityMap.channel),transmissionMapUv:_e&&p(i.transmissionMap.channel),thicknessMapUv:ve&&p(i.thicknessMap.channel),alphaMapUv:be&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(V||re),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(I||be),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&V===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ce,decodeVideoTexture:I&&i.map.isVideoTexture===!0&&K.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:U&&i.emissiveMap.isVideoTexture===!0&&K.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Se&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Se&&i.extensions.multiDraw===!0||F)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapPMREM),n.push(t.envMapMaxLod),n.push(t.envMapSize),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.diffuseRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.numLightProbeGrids),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=du[t];n=Cs.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new _m(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Sm(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Cm(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wm(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tm(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Cm),r.length>1&&r.sort(t||wm),i.length>1&&i.sort(t||wm)}}}function Em(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Tm,e.set(t,[i])):n>=r.length?(i=new Tm,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function eh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new xt};break;case`SpotLight`:n={position:new V,direction:new V,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new xt,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new xt,groundColor:new xt};break;case`RectAreaLight`:n={color:new xt,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var th=0;function nh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function rh(e){let t=new eh,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new Z,o=new Z;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(nh);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=uu.LTC_FLOAT_1,r.rectAreaLTC2=uu.LTC_FLOAT_2):(r.rectAreaLTC1=uu.LTC_HALF_1,r.rectAreaLTC2=uu.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=th++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ih(e){let t=new rh(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ah(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ih(e),t.set(n,[a])):r>=i.length?(a=new ih(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var oh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sh=`uniform sampler2D shadow_pass;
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
}`,ch=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],lh=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],uh=new Z,dh=new V,fh=new V;function ph(e,t,n){let r=new ra,i=new z,c=new z,u=new fe,d=new rc,p=new ic,m={},h=n.maxTextureSize,g={0:1,1:0,2:2},_=new Es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:oh,fragmentShader:sh}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new vr;y.setAttribute(`position`,new rr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new hi(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,d){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(C(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],g=m.shadow;if(g===void 0){C(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;i.copy(g.mapSize);let y=g.getFrameExtents();i.multiply(y),c.copy(g.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(c.x=Math.floor(h/y.x),i.x=c.x*y.x,g.mapSize.x=c.x),i.y>h&&(c.y=Math.floor(h/y.y),i.y=c.y*y.y,g.mapSize.y=c.y));let b=e.state.buffers.depth.getReversed();if(g.camera._reversedDepth=b,g.map===null||v===!0){if(g.map!==null&&(g.map.depthTexture!==null&&(g.map.depthTexture.dispose(),g.map.depthTexture=null),g.map.dispose()),this.type===3){if(m.isPointLight){C(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}g.map=new Y(i.x,i.y,{format:f,type:s,minFilter:ma,magFilter:ma,generateMipmaps:!1}),g.map.texture.name=m.name+`.shadowMap`,g.map.depthTexture=new ca(i.x,i.y,o),g.map.depthTexture.name=m.name+`.shadowMapDepth`,g.map.depthTexture.format=l,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=me,g.map.depthTexture.magFilter=me}else m.isPointLight?(g.map=new bu(i.x),g.map.depthTexture=new la(i.x,a)):(g.map=new Y(i.x,i.y),g.map.depthTexture=new ca(i.x,i.y,a)),g.map.depthTexture.name=m.name+`.shadowMap`,g.map.depthTexture.format=l,this.type===1?(g.map.depthTexture.compareFunction=b?518:515,g.map.depthTexture.minFilter=ma,g.map.depthTexture.magFilter=ma):(g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=me,g.map.depthTexture.magFilter=me);g.camera.updateProjectionMatrix()}g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==i.x||g.map.height!==i.y)&&g.map.setSize(i.x,i.y);let x=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();m.isPointLight!==!0&&g.updateMatrices(m,d);let S=g.camera.layers.mask&0xfffffffe?g.camera.layers:d.layers;for(let t=0;t<x;t++){let i=g.getCamera(t);if(m.isPointLight){let e=g.camera,n=g.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),dh.setFromMatrixPosition(m.matrixWorld),e.position.copy(dh),fh.copy(e.position),fh.add(ch[t]),e.up.copy(lh[t]),e.lookAt(fh),e.updateMatrixWorld(),n.makeTranslation(-dh.x,-dh.y,-dh.z),uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g._frustum.setFromProjectionMatrix(uh,e.coordinateSystem,e.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)e.setRenderTarget(g.map,t),e.clear();else{t===0&&(e.setRenderTarget(g.map),e.clear());let n=g.getViewport(t);u.set(c.x*n.x,c.y*n.y,c.x*n.z,c.y*n.w),_.viewport(u)}r=g.getFrustum(t),E(n,d,i,m,S,this.type)}g.isPointLightShadow!==!0&&this.type===3&&w(g,d),g.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(p,m,g)};function w(n,r){let a=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Y(i.x,i.y,{format:f,type:s}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,v,b,null)}function T(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:d,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?g[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=T(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=T(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function mh(e,t){let n=new function(){let t=!1,n=new fe,r=null,i=new fe(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?V(e.DEPTH_TEST):H(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=E[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?V(e.STENCIL_TEST):H(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new xt(0,0,0),S=0,C=!1,T=null,D=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),M=N>=1);let F=null,I={},L=e.getParameter(e.SCISSOR_BOX),R=e.getParameter(e.VIEWPORT),ee=new fe().fromArray(L),te=new fe().fromArray(R);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),V(e.DEPTH_TEST),r.setFunc(3),re(!1),G(1),V(e.CULL_FACE),ne(0);function V(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function H(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let U={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};U[103]=e.MIN,U[104]=e.MAX;let W={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ne(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(H(e.BLEND),p=!1);else if(p===!1&&(V(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:w(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:w(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:w(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:w(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(U[n],U[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(W[r],W[i],W[o],W[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function re(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function G(t){t===0?H(e.CULL_FACE):(V(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function K(t,n,i){t?(V(e.POLYGON_OFFSET_FILL),(k!==n||A!==i)&&(k=n,A=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):H(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:V,disable:H,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ne,setMaterial:function(t,a){t.side===2?H(e.CULL_FACE):V(e.CULL_FACE);let o=t.side===1;a&&(o=!o),re(o),t.blending===1&&t.transparent===!1?ne(0):ne(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),K(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?V(e.SAMPLE_ALPHA_TO_COVERAGE):H(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:re,setCullFace:G,setLineWidth:function(t){t!==O&&(M&&e.lineWidth(t),O=t)},setPolygonOffset:K,setScissorTest:function(t){t?V(e.SCISSOR_TEST):H(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+j-1),F!==t&&(e.activeTexture(t),F=t)},bindTexture:function(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+j-1:F);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=I[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){w(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){w(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}},scissor:function(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},F=null,I={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new xt(0,0,0),S=0,C=!1,T=null,D=null,O=null,k=null,A=null,ee.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function hh(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new z,d=new WeakMap,f=new Set,p,m=new WeakMap,h=new Set,_=new FinalizationRegistry(e=>h.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return v?new OffscreenCanvas(e,t):y(`canvas`)}function x(e,t,n){let r=1,i=le(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=b(n,a));let o=t?b(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),C(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&C(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.generateMipmaps}function T(t){e.generateMipmap(t)}function E(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];C(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||C(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?g:K.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function O(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,C(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=new WeakRef(e);r.get(e).__ref=t,h.add(t),_.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(h.delete(t),_.unregister(t))}function M(e){P(e.target)}function N(e){F(e.target)}function P(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&I(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function F(t){t.removeEventListener(`dispose`,N),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&P(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function I(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}let L=0;function R(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)C(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)C(`WebGLRenderer: Texture marked for update but image is incomplete`);else{re(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=W(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let d=r.get(l);if(l.version!==d.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=x(o.image[e],!0,i.maxCubemapSize):h[e]=m?o.image[e].image:o.image[e],h[e]=ce(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=D(o.internalFormat,_,v,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,w=d.__version===void 0||c===!0,E=l.dataReady,A=k(o,g),j;if(U(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(y=O(o.format===u,o.type),w){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,A,y,g.width,g.height);for(let t=0;t<6;t++){j=h[t].mipmaps;for(let r=0;r<j.length;r++){let i=j[r];o.format===1023?b?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?C(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(j=o.mipmaps,b&&w){j.length>0&&A++;let t=le(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,A,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<j.length;r++){let i=j[r].image[t].image;b?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<j.length;r++){let i=j[r];b?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}S(o)&&o.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),d.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let B={1e3:e.REPEAT,[te]:e.CLAMP_TO_EDGE,1002:e.MIRRORED_REPEAT},V={[me]:e.NEAREST,1004:e.NEAREST_MIPMAP_NEAREST,1005:e.NEAREST_MIPMAP_LINEAR,[ma]:e.LINEAR,1007:e.LINEAR_MIPMAP_NEAREST,[ha]:e.LINEAR_MIPMAP_LINEAR},H={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function U(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&C(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,B[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,B[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,B[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,V[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,V[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,H[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function W(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),A(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ne(e,t,n){return Math.floor(Math.floor(e/n)/t)}function re(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=W(t,o),d=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let p=r.get(d);if(d.version!==p.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=x(o.image,!1,i.maxTextureSize);t=ce(o,t);let r=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=D(o.internalFormat,r,m,o.normalized,o.colorSpace,o.isVideoTexture);U(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=p.__version===void 0||l===!0,b=d.dataReady,w=k(o,t);if(o.isDepthTexture)h=O(o.format===u,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ne(n.start,r.width,4),c=ne(t.start,r.width,4);n.start<=i+1&&a===c&&ne(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,_[0].width,_[0].height,t.depth);for(let i=0,a=_.length;i<a;i++)if(g=_[i],o.format!==1023){if(r!==null){if(v){if(b){if(o.layerUpdates.size>0){let t=ou(g.width,g.height,o.format,o.type);for(let a of o.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else C(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],o.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data):r===null?C(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,t.width,t.height,t.depth),b){if(o.layerUpdates.size>0){let i=ou(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,m,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,m,t.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,w,h,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,m,t.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<w;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=le(_[0]);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,g):n.texImage2D(e.TEXTURE_2D,t,h,r,m,g);o.generateMipmaps=!1}else if(v){if(y){let r=le(t);n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,m,t);S(o)&&o.mipmapsAutoUpdate===!0&&T(c),p.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function G(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=D(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,oe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function q(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=O(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=D(o.internalFormat,c,l,o.normalized,o.colorSpace);se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ie(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):R(i.depthTexture,0);let u=c.__webglTexture,d=oe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ae(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ie(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ie(i.__webglFramebuffer[0],t,0):ie(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),q(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),q(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let J=[];function oe(e){return Math.min(i.maxSamples,e.samples)}function se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&C(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):w(`WebGLTextures: Unsupported texture color space:`,n)),t}function le(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=L;return e>=i.maxTextures&&C(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=R,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&G(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ae(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,N),A(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=D(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),q(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),U(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)G(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else G(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),U(c,a),G(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),S(a)&&T(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),U(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)G(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else G(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ae(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=E(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(J.length=0,J.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&J.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,J))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=G,this.useMultisampledRTT=se,this.dispose=function(){for(let e of h){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?F(t):P(t))}h.clear(),f.clear()}}function gh(e,t){return{convert:function(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var _h=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vh=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Es({vertexShader:_h,fragmentShader:vh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new hi(new gs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends D{constructor(e,t){super();let n=this,r=null,o=1,s=null,d=`local-floor`,f=1,p=null,m=null,h=null,g=null,_=null,v=null,y=typeof XRWebGLBinding<`u`,b=new yh,x={},S=t.getContextAttributes(),w=null,T=null,E=[],D=[],O=new z,k=null,A=null,M=new ul;M.viewport=new fe;let N=new ul;N.viewport=new fe;let P=[M,N],F=new _l,I=null,L=null;function R(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,p||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,R),r.removeEventListener(`selectstart`,R),r.removeEventListener(`selectend`,R),r.removeEventListener(`squeeze`,R),r.removeEventListener(`squeezestart`,R),r.removeEventListener(`squeezeend`,R),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}I=null,L=null,b.reset();for(let e in x)delete x[e];if(e.setRenderTarget(w),_=null,g=null,h=null,r=null,T=null,H.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function B(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new gt,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new gt,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new gt,E[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){o=e,n.isPresenting===!0&&C(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){d=e,n.isPresenting===!0&&C(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return p||s},this.setReferenceSpace=function(e){p=e},this.getBaseLayer=function(){return g===null?_:g},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(m){if((r=m)!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,R),r.addEventListener(`selectstart`,R),r.addEventListener(`selectend`,R),r.addEventListener(`squeeze`,R),r.addEventListener(`squeezestart`,R),r.addEventListener(`squeezeend`,R),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),S.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),y&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,s=null,d=null;S.depth&&(d=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=S.stencil?u:l,s=S.stencil?1020:a);let f={colorFormat:t.RGBA8,depthFormat:d,scaleFactor:o};h=this.getBinding(),g=h.createProjectionLayer(f),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),T=new Y(g.textureWidth,g.textureHeight,{format:c,type:i,depthTexture:new ca(g.textureWidth,g.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let n={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:o};_=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),T=new Y(_.framebufferWidth,_.framebufferHeight,{format:c,type:i,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(f),p=null,s=await r.requestReferenceSpace(d),H.setContext(r),H.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;b.texture!==null&&(b.depthNear>0&&(t=b.depthNear),b.depthFar>0&&(n=b.depthFar)),F.near=N.near=M.near=t,F.far=N.far=M.far=n,(I!==F.near||L!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,L=F.far),F.layers.mask=e.layers.mask|6,M.layers.mask=F.layers.mask&-5,N.layers.mask=F.layers.mask&-3;let i=e.parent,a=F.cameras;B(F,i);for(let e=0;e<a.length;e++)B(a[e],i);F.projectionMatrix.copy(M.projectionMatrix),F.projectionMatrixInverse.copy(M.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=j*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,F,i)},this.getCamera=function(){return F},this.getFoveation=function(){if(g!==null||_!==null)return f},this.setFoveation=function(e){f=e,g!==null&&(g.fixedFoveation=e),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(F)},this.getCameraTexture=function(e){return x[e]};let V=null,H=new su;H.setAnimationLoop(function(t,i){if(m=i.getViewerPose(p||s),v=i,m!==null){let t=m.views;_!==null&&(e.setRenderTargetFramebuffer(T,_.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==F.cameras.length&&(F.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(_!==null)a=_.getViewport(r);else{let t=h.getViewSubImage(g,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=P[n];o===void 0&&(o=new ul,o.layers.enable(n),o.viewport=new fe,P[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(F.matrix.copy(o.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),i===!0&&F.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&y){h=n.getBinding();let e=h.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&b.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&y){e.state.unbindTexture(),h=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=x[n];e||(e=new ua,x[n]=e);let t=h.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,p||s)}V&&V(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),v=null}),this.setAnimationLoop=function(e){V=e},this.dispose=function(){}}},xh=new Z,Sh=new W;Sh.set(-1,0,0,0,1,0,0,0,1);function Ch(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(xh.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Sh),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Ss(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function wh(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?C(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):C(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Th=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Eh=null,eg=class{constructor(e={}){let{canvas:t=function(){let e=y(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:o=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1,outputBufferType:_=i}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=c;let b=_,S=new Set([1033,1031,1029]),T=new Set([i,a,1012,1020,1017,1018]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[]},k=null,A=null,j=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,I=null,L=null,R=null,ee=null;this._outputColorSpace=m;let z=0,B=0,H=null,U=-1,W=null,ne=new fe,re=new fe,G=null,q=new xt(0),ie=0,ae=t.width,J=t.height,oe=1,se=null,ce=null,le=new fe(0,0,ae,J),ue=new fe(0,0,ae,J),de=!1,pe=new ra,X=new aa,me=!1,he=!1,ge=new Z,_e=new V,ve=new fe,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return H===null?oe:1}let Q=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt;try{let e={alpha:!0,depth:r,stencil:o,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,St,!1),t.addEventListener(`webglcontextrestored`,Ct,!1),t.addEventListener(`webglcontextcreationerror`,wt,!1),Q===null){let t=`webgl2`;if((Q=Se(t,e))===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}yt()}catch(e){throw t.removeEventListener(`webglcontextlost`,St,!1),t.removeEventListener(`webglcontextrestored`,Ct,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),w(`WebGLRenderer: `+e.message),e}function yt(){Ce=new cd(Q),Ce.init(),gt=new gh(Q,Ce),we=new vu(Q,Ce,e,gt),Te=new mh(Q,Ce),we.reversedDepthBuffer&&g&&Te.buffers.depth.setReversed(!0),L=Q.createFramebuffer(),R=Q.createFramebuffer(),ee=Q.createFramebuffer(),Ee=new dd(Q),et=new Sm,tt=new hh(Q,Ce,Te,et,we,gt,Ee),nt=new sd(P),rt=new cu(Q),_t=new gu(Q,rt),it=new ld(Q,rt,Ee,_t),at=new pd(Q,it,rt,_t,Ee),pt=new fd(Q,we,tt),ut=new yu(et),ot=new xm(P,nt,Ce,we,_t,ut),st=new Ch(P,et),ct=new Em,lt=new ah(Ce),ft=new hu(P,nt,Te,at,v,u),dt=new ph(P,at,we),vt=new wh(Q,Ee,we,Te),mt=new _u(Q,Ce,Ee),ht=new ud(Q,Ce,Ee),Ee.programs=ot.programs,P.capabilities=we,P.extensions=Ce,P.properties=et,P.renderLists=ct,P.shadowMap=dt,P.state=Te,P.info=Ee}b!==1009&&(N=new hd(b,t.width,t.height,l,r,o));let bt=new bh(P,Q);function St(e){e.preventDefault(),x(`WebGLRenderer: Context Lost.`),F=!0}function Ct(){x(`WebGLRenderer: Context Restored.`),F=!1;let e=Ee.autoReset,t=dt.enabled,n=dt.autoUpdate,r=dt.needsUpdate,i=dt.type;yt(),Ee.autoReset=e,dt.enabled=t,dt.autoUpdate=n,dt.needsUpdate=r,dt.type=i}function wt(e){w(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Tt(e){let t=e.target;t.removeEventListener(`dispose`,Tt),function(e){(function(e){let t=et.get(e).programs;t!==void 0&&(t.forEach(function(e){ot.releaseProgram(e)}),e.isShaderMaterial&&ot.releaseShaderCache(e))})(e),et.remove(e)}(t)}function Et(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),me===!0&&ut.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,dn(e,t,r),e.side=0,e.needsUpdate=!0,dn(e,t,r),e.side=2):dn(e,t,r)}this.xr=bt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&(oe=e,this.setSize(ae,J,!1))},this.getSize=function(e){return e.set(ae,J)},this.setSize=function(e,n,r=!0){bt.isPresenting?C(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,J=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*oe,J*oe).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,J=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(b===1009)w(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){C(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),Te.viewport(ne.copy(le).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),Te.scissor(re.copy(ue).multiplyScalar(xe()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){Te.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(H!==null){let t=H.texture.format;e=S.has(t)}if(e){let e=H.texture.type,t=T.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,Q.clearBufferuiv(Q.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,Q.clearBufferiv(Q.COLOR,0,D))}else r|=Q.COLOR_BUFFER_BIT}t&&(r|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&Q.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,St,!1),t.removeEventListener(`webglcontextrestored`,Ct,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),ft.dispose(),ct.dispose(),lt.dispose(),tt.dispose(),et.dispose(),nt.dispose(),at.dispose(),it.dispose(),_t.dispose(),vt.dispose(),ot.dispose(),bt.dispose(),bt.removeEventListener(`sessionstart`,tn),bt.removeEventListener(`sessionend`,nn),rn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ye),tt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=H===null?P.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:K.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=nt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(_=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=et.get(r),x=A.state.lights;if(me===!0&&(he===!0||e!==W)){let t=e===W&&r.id===U;ut.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==ut.numPlanes||b.numIntersection!==ut.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===p&&b.morphTargets===m&&b.morphNormals===h&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===un(A.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=et.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=dn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):dn(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=b.uniforms;if(Te.useProgram(w.program)&&(D=E=T=!0),r.id!==U&&(U=r.id,E=!0),T||W!==e){Te.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(Q,`projectionMatrix`,e.projectionMatrix),k.setValue(Q,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(Q,_e.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&k.setValue(Q,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(Q,`isOrthographic`,e.isOrthographicCamera===!0),W!==e&&(W=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(Q,`sunShadowMap`,x.state.sunShadowMap,tt),x.state.directionalShadowMap.length>0&&k.setValue(Q,`directionalShadowMap`,x.state.directionalShadowMap,tt),x.state.spotShadowMap.length>0&&k.setValue(Q,`spotShadowMap`,x.state.spotShadowMap,tt),x.state.pointShadowMap.length>0&&k.setValue(Q,`pointShadowMap`,x.state.pointShadowMap,tt)),i.isSkinnedMesh){k.setOptional(Q,i,`bindMatrix`),k.setOptional(Q,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(Q,`boneTexture`,e.boneTexture,tt))}i.isBatchedMesh&&(k.setOptional(Q,i,`batchingTexture`),k.setValue(Q,`batchingTexture`,i._matricesTexture,tt),k.setOptional(Q,i,`batchingIdTexture`),k.setValue(Q,`batchingIdTexture`,i._indirectTexture,tt),k.setOptional(Q,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(Q,`batchingColorTexture`,i._colorsTexture,tt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&pt.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(Q,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(Eh===null&&(Eh=new _i(Th,16,16,f,s),Eh.name=`DFG_LUT`,Eh.minFilter=ma,Eh.magFilter=ma,Eh.wrapS=te,Eh.wrapT=te,Eh.generateMipmaps=!1,Eh.needsUpdate=!0),Eh)),E){if(k.setValue(Q,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,D),a&&r.fog===!0&&st.refreshFogUniforms(j,a),st.refreshMaterialUniforms(j,r,oe,J,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Cp.upload(Q,fn(b),j,tt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Cp.upload(Q,fn(b),j,tt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(Q,`center`,i.center),k.setValue(Q,`modelViewMatrix`,i.modelViewMatrix),k.setValue(Q,`normalMatrix`,i.normalMatrix),k.setValue(Q,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vt.update(n,w),vt.bind(n,w)}}return w}(e,t,n,r,i);Te.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=it.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,p=n.attributes.position,m=d.start*u,h=(d.start+d.count)*u;a!==null&&(m=Math.max(m,a.start*u),h=Math.min(h,(a.start+a.count)*u)),l===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,l.count));let g=h-m;if(g<0||g===1/0)return;_t.setup(i,r,c,n,l);let _,v=mt;if(l!==null&&(_=rt.get(l),(v=ht).setIndex(_)),i.isMesh)r.wireframe===!0?(Te.setLineWidth(r.wireframeLinewidth*xe()),v.setMode(Q.LINES)):v.setMode(Q.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),Te.setLineWidth(e*xe()),i.isLineSegments?v.setMode(Q.LINES):i.isLineLoop?v.setMode(Q.LINE_LOOP):v.setMode(Q.LINE_STRIP)}else i.isPoints?v.setMode(Q.POINTS):i.isSprite&&v.setMode(Q.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?rt.get(l).bytesPerElement:1,o=et.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(Q,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(m,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),A=lt.get(n),A.init(t),M.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),he=this.localClippingEnabled,(me=ut.init(this.clippingPlanes,he))===!0&&ut.setGlobalState(this.clippingPlanes,t),I!==null&&dt.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Et(o,n,t,e),r.add(o)}else Et(i,n,t,e),r.add(i)}}),A=M.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=et.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let en=null;function tn(){rn.stop()}function nn(){rn.start()}let rn=new su;function an(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?X:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=at.update(e),a=e.material;a.visible&&k.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?X:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,ve.z,s,t)}}else a.visible&&k.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)an(i[e],t,n,r)}function on(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),me===!0&&ut.setGlobalState(P.clippingPlanes,n),r&&Te.viewport(ne.copy(r)),i.length>0&&cn(i,t,n),a.length>0&&cn(a,t,n),o.length>0&&cn(o,t,n),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new Y(1,1,{generateMipmaps:!0,type:e?s:i,minFilter:ha,samples:Math.max(4,we.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],c=r.viewport||ne;a.setSize(c.z*P.transmissionResolutionScale,c.w*P.transmissionResolutionScale);let l=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(q),(ie=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),be&&ft.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),me===!0&&ut.setGlobalState(P.clippingPlanes,r),cn(e,n,r),tt.updateMultisampleRenderTarget(a),tt.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ln(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(tt.updateMultisampleRenderTarget(a),tt.updateRenderTargetMipmap(a))}P.setRenderTarget(l,u,d),P.setClearColor(q,ie),p!==void 0&&(r.viewport=p),P.toneMapping=f}function cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ln(o,t,n,s,l,c)}}function ln(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function un(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function dn(e,t,n){t.isScene!==!0&&(t=ye);let r=et.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=ot.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=ot.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Tt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return pn(e,s),d}else s.uniforms=ot.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,P),d=ot.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ut.uniform),pn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=un(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function fn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Cp.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function pn(e,t){let n=et.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function mn(e){let t=et.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}rn.setAnimationLoop(function(e){en&&en(e)}),typeof self<`u`&&rn.setContext(self),this.setAnimationLoop=function(e){en=e,bt.setAnimationLoop(e),e===null?rn.stop():rn.start()},bt.addEventListener(`sessionstart`,tn),bt.addEventListener(`sessionend`,nn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){w(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(F===!0)return;I!==null&&I.renderStart(e,t);let n=bt.enabled===!0&&bt.isPresenting===!0,r=N!==null&&(H===null||n)&&N.begin(P,H);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(t),t=bt.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,H),A=lt.get(e,M.length),A.init(t),A.state.textureUnits=tt.getTextureUnits(),M.push(A),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?X.setFromArrayCamera(t):pe.setFromProjectionMatrix(ge,2e3,t.reversedDepth),he=this.localClippingEnabled,me=ut.init(this.clippingPlanes,he),k=ct.get(e,j.length),k.init(),j.push(k),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&an(e,t,-1/0,P.sortObjects)}an(e,t,0,P.sortObjects),k.finish(),I!==null&&I.updateLights(A.state.lightsArray),P.sortObjects===!0&&k.sort(se,ce),(be=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1)&&ft.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&ut.beginShadows();let i=A.state.shadowsArray;if(dt.render(i,e,t),me===!0&&ut.endShadows(),(r&&N.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)sn(n,r,e,i[t]);be&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];on(k,e,n,n.viewport)}}else r.length>0&&sn(n,r,e,t),be&&ft.render(e),on(k,e,t)}H!==null&&B===0&&(tt.updateMultisampleRenderTarget(H),tt.updateRenderTargetMipmap(H)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),_t.resetDefaultState(),U=-1,W=null,M.pop(),M.length>0?(A=M[M.length-1],tt.setTextureUnits(A.state.textureUnits),me===!0&&ut.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,j.pop(),k=j.length>0?j[j.length-1]:null,I!==null&&I.renderEnd()},this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(e,t,n){let r=et.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),et.get(e.texture).__webglTexture=t,et.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=et.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){H=e,z=t,B=n;let r=null,i=!1,a=!1;if(e){let o=et.get(e);if(o.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(Q.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),G=e.scissorTest,Te.viewport(ne),Te.scissor(re),Te.setScissorTest(G),U=-1;return}if(o.__webglFramebuffer===void 0)tt.setupRenderTarget(e);else if(o.__hasExternalTextures)tt.rebindTextures(e,et.get(e.texture).__webglTexture,et.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&et.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);tt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=et.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&tt.useMultisampledRTT(e)===!1?et.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),G=e.scissorTest}else ne.copy(le).multiplyScalar(oe).floor(),re.copy(ue).multiplyScalar(oe).floor(),G=de;if(n!==0&&(r=L),Te.bindFramebuffer(Q.FRAMEBUFFER,r)&&Te.drawBuffers(e,r),Te.viewport(ne),Te.scissor(re),Te.setScissorTest(G),i){let r=et.get(e.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=et.get(e.textures[r]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=et.get(e.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,t.__webglTexture,n)}U=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){w(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=et.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){Te.bindFramebuffer(Q.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+s);let u=mn(o);if(u.__formatReadable===!1){w(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){w(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&Q.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{let e=H===null?null:et.get(H).__webglFramebuffer;Te.bindFramebuffer(Q.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=et.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){Te.bindFramebuffer(Q.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+s);let d=mn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,f),Q.bufferData(Q.PIXEL_PACK_BUFFER,a.byteLength,Q.STREAM_READ),Q.readPixels(t,n,r,i,gt.convert(l),gt.convert(u),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);let p=H===null?null:et.get(H).__webglFramebuffer;Te.bindFramebuffer(Q.FRAMEBUFFER,p);let m=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(Q,m,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,f),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,a),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(f),Q.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;tt.setTexture2D(e,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,n,0,0,o,s,i,a),Te.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(tt.setTexture3D(t,0),v=Q.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(tt.setTexture2DArray(t,0),v=Q.TEXTURE_2D_ARRAY):(tt.setTexture2D(t,0),v=Q.TEXTURE_2D),Te.activeTexture(Q.TEXTURE0),Te.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,t.flipY),Te.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),Te.pixelStorei(Q.UNPACK_ALIGNMENT,t.unpackAlignment);let y=Te.getParameter(Q.UNPACK_ROW_LENGTH),b=Te.getParameter(Q.UNPACK_IMAGE_HEIGHT),x=Te.getParameter(Q.UNPACK_SKIP_PIXELS),S=Te.getParameter(Q.UNPACK_SKIP_ROWS),C=Te.getParameter(Q.UNPACK_SKIP_IMAGES);Te.pixelStorei(Q.UNPACK_ROW_LENGTH,h.width),Te.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,h.height),Te.pixelStorei(Q.UNPACK_SKIP_PIXELS,l),Te.pixelStorei(Q.UNPACK_SKIP_ROWS,u),Te.pixelStorei(Q.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=et.get(e),r=et.get(t),h=et.get(n.__renderTarget),g=et.get(r.__renderTarget);Te.bindFramebuffer(Q.READ_FRAMEBUFFER,h.__webglFramebuffer),Te.bindFramebuffer(Q.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,et.get(e).__webglTexture,i,d+n),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,et.get(t).__webglTexture,a,m+n)),Q.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Te.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Te.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||et.has(e)){let n=et.get(e),r=et.get(t);Te.bindFramebuffer(Q.READ_FRAMEBUFFER,R),Te.bindFramebuffer(Q.DRAW_FRAMEBUFFER,ee);for(let e=0;e<c;e++)w?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,n.__webglTexture,i),T?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,r.__webglTexture,a),i===0?T?Q.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):Q.copyTexSubImage2D(v,a,f,p,l,u,o,s):Q.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,Q.COLOR_BUFFER_BIT,Q.NEAREST);Te.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Te.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?Q.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?Q.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):Q.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):Q.texSubImage2D(Q.TEXTURE_2D,a,f,p,o,s,g,_,h);Te.pixelStorei(Q.UNPACK_ROW_LENGTH,y),Te.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,b),Te.pixelStorei(Q.UNPACK_SKIP_PIXELS,x),Te.pixelStorei(Q.UNPACK_SKIP_ROWS,S),Te.pixelStorei(Q.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&Q.generateMipmap(v),Te.unbindTexture()},this.initRenderTarget=function(e){et.get(e).__webglFramebuffer===void 0&&tt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?tt.setTextureCube(e,0):e.isData3DTexture?tt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?tt.setTexture2DArray(e,0):tt.setTexture2D(e,0),Te.unbindTexture()},this.resetState=function(){z=0,B=0,H=null,Te.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}},tg={type:`change`},ng={type:`start`},rg={type:`end`},ig=new ni,ag=new Sr,og=Math.cos(70*e.DEG2RAD),sg=new V,cg=2*Math.PI,lg={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ug=1e-6,dg=class extends au{constructor(e,t=null){super(e,t),this.state=lg.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:0,MIDDLE:1,RIGHT:2},this.touches={ONE:0,TWO:2},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new B,this._lastTargetPosition=new V,this._quat=new B().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new iu,this._sphericalDelta=new iu,this._scale=1,this._panOffset=new V,this._rotateStart=new z,this._rotateEnd=new z,this._rotateDelta=new z,this._panStart=new z,this._panEnd=new z,this._panDelta=new z,this._dollyStart=new z,this._dollyEnd=new z,this._dollyDelta=new z,this._dollyDirection=new V,this._mouse=new z,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pg.bind(this),this._onPointerDown=fg.bind(this),this._onPointerUp=mg.bind(this),this._onContextMenu=xg.bind(this),this._onMouseWheel=_g.bind(this),this._onKeyDown=vg.bind(this),this._onTouchStart=yg.bind(this),this._onTouchMove=bg.bind(this),this._onMouseDown=hg.bind(this),this._onMouseMove=gg.bind(this),this._interceptControlDown=Sg.bind(this),this._interceptControlUp=Cg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=lg.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tg),this.update(),this.state=lg.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;sg.copy(t).sub(this.target),sg.applyQuaternion(this._quat),this._spherical.setFromVector3(sg),this.autoRotate&&this.state===lg.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=cg:n>Math.PI&&(n-=cg),r<-Math.PI?r+=cg:r>Math.PI&&(r-=cg),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(sg.setFromSpherical(this._spherical),sg.applyQuaternion(this._quatInverse),t.copy(this.target).add(sg),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=sg.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new V(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new V(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=sg.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(ig.origin.copy(this.object.position),ig.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ig.direction))<og?this.object.lookAt(this.target):(ag.setFromNormalAndCoplanarPoint(this.object.up,this.target),ig.intersectPlane(ag,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>ug||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ug||this._lastTargetPosition.distanceToSquared(this.target)>ug?(this.dispatchEvent(tg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?cg/60/60*this.autoRotateSpeed:cg/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sg.setFromMatrixColumn(t,0),sg.multiplyScalar(-e),this._panOffset.add(sg)}_panUp(e,t){this.screenSpacePanning===!0?sg.setFromMatrixColumn(t,1):(sg.setFromMatrixColumn(t,0),sg.crossVectors(this.object.up,sg)),sg.multiplyScalar(e),this._panOffset.add(sg)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;sg.copy(r).sub(this.target);let i=sg.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(cg*this._rotateDelta.x/t.clientHeight),this._rotateUp(cg*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(cg*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-cg*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(cg*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-cg*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(cg*this._rotateDelta.x/t.clientHeight),this._rotateUp(cg*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new z,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function fg(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function pg(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function mg(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(rg),this.state=lg.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function hg(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case 1:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=lg.DOLLY;break;case 0:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=lg.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=lg.ROTATE}break;case 2:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=lg.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=lg.PAN}break;default:this.state=lg.NONE}this.state!==lg.NONE&&this.dispatchEvent(ng)}function gg(e){switch(this.state){case lg.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case lg.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case lg.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function _g(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===lg.NONE&&(e.preventDefault(),this.dispatchEvent(ng),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(rg))}function vg(e){this.enabled!==!1&&this._handleKeyDown(e)}function yg(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case 0:if(this.enableRotate===!1){this.state=lg.NONE;break}this._handleTouchStartRotate(e),this.state=lg.TOUCH_ROTATE;break;case 1:if(this.enablePan===!1){this.state=lg.NONE;break}this._handleTouchStartPan(e),this.state=lg.TOUCH_PAN;break;default:this.state=lg.NONE}break;case 2:switch(this.touches.TWO){case 2:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=lg.TOUCH_DOLLY_PAN;break;case 3:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=lg.TOUCH_DOLLY_ROTATE;break;default:this.state=lg.NONE}break;default:this.state=lg.NONE}this.state!==lg.NONE&&this.dispatchEvent(ng)}function bg(e){switch(this._trackPointer(e),this.state){case lg.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case lg.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case lg.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case lg.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=lg.NONE}}function xg(e){this.enabled!==!1&&e.preventDefault()}function Sg(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Cg(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var wg={cream:{thick:[.86,.83,.66],thin:[.8,.72,.42],clear:.1},yellow:{thick:[.8,.69,.37],thin:[.74,.52,.15],clear:.35},green:{thick:[.63,.67,.25],thin:[.47,.5,.08],clear:.4},olive:{thick:[.56,.52,.33],thin:[.38,.33,.12],clear:.55},amber:{thick:[.79,.52,.16],thin:[.62,.3,.035],clear:.8},rosy:{thick:[.81,.51,.37],thin:[.62,.22,.12],clear:.7}},Tg=[[`cream`,`yellow`],[`yellow`,`green`],[`cream`,`olive`],[`yellow`,`amber`],[`cream`,`rosy`],[`green`,`amber`]];function Eg(e=0,t=null){let[n,r]=t??Tg[e?Math.floor(e*.6180339887%1*Tg.length):0];return[wg[n],wg[r]]}var e_=(e,t,n)=>e+(t-e)*n;function t_([e,t],n,r,i){for(let a=0;a<3;a++)i[a]=e_(e_(e.thick[a],t.thick[a],n),e_(e.thin[a],t.thin[a],n),r);return i}function n_(e,t=0){let n=Math.min(1,Math.max(0,-t)),r=Math.min(1,Math.max(0,t));return e[0]*=1-.34*n,e[1]*=1-.08*n,e[2]*=1-.55*n,e[0]+=(.46-e[0])*.7*r,e[1]+=(.23-e[1])*.7*r,e[2]+=(.06-e[2])*.7*r,e}var r_=([e,t],n,r)=>Math.min(1,.25*r+e_(e.clear,t.clear,n)*(.4+.6*r)),i_=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches&&Math.min(screen.width,screen.height)<600,$=i_?7:9.1,a_=i_?181:235,o_=i_?0:2,s_=27+2*o_,c_=[-4.6,-3.4,-2.5,-1.85,-1.3,-.8,-.4,-.13,0],l_={pustule:{title:`Pustule`,layers:c_,maturity:.88,epi:.13,dermis:1.9,sac:{y:-.72,rx:1.15,ry:.55},dome:{h:.75,r:1.45},orifice:.3,channel:.24,volume:3.2,open:!1,redness:1},blackhead:{title:`Blackheads`,layers:[-3.6,-3,-2.45,-1.95,-1.45,-.95,-.5,-.14,0],maturity:.95,epi:.14,dermis:2.5,sac:{y:-1.25,rx:.62,ry:.75},dome:{h:.06,r:2.2},orifice:0,channel:0,volume:0,open:!0,redness:.14,comedones:!0},closed:{title:`Closed comedone`,layers:c_,maturity:.75,epi:.13,dermis:1.9,sac:{y:-.84,rx:.56,ry:.66},dome:{h:.52,r:.95},orifice:.32,channel:.29,volume:.45,open:!1,redness:.23,comedo:!0,viscosity:3,hollow:.35,paste:{thick:[.93,.74,.49],thin:[.9,.6,.3]}},maggots:{title:`Maggots`,layers:c_,maturity:.9,epi:.13,dermis:1.9,sac:{y:-1.1,rx:.62,ry:.7},dome:{h:.06,r:2.2},orifice:0,channel:0,volume:0,open:!0,redness:.12,comedones:!0,maggots:!0,paste:{thick:[.86,.79,.52],thin:[.62,.55,.2]}}};function u_(e,t){let n=Math.max(0,Math.min(1,(Math.hypot(e,t)-1.2)/2.6));return n*n*(3-2*n)*(.1*Math.sin(.62*e+.31*t+1.9)+.07*Math.sin(-.38*e+.81*t+.2)+.035*Math.sin(1.33*e-.86*t+4.1))}var d_=e=>7*(.55*e+.45*e*e*e);function f_(e){let t=($-7)/o_;return e<o_?-$+e*t:e>=s_-o_?$-(s_-1-e)*t:d_((e-o_)/26*2-1)}function p_(e,t=a_){let{X:n,N:r,NY:i,id:a,pos:o}=e,s=new Int32Array(t*4),c=new Float32Array(t*4);for(let e=0;e<t;e++){let i=-$+2*$*e/(t-1),a=0;for(;a<r-2&&i>n[a+1];)a++;let o=Math.min(1,Math.max(0,(i-n[a])/(n[a+1]-n[a]))),l=o*o,u=l*o,d=[-.5*u+l-.5*o,1.5*u-2.5*l+1,-1.5*u+2*l+.5*o,.5*u-.5*l];for(let t=0;t<4;t++)s[e*4+t]=Math.min(r-1,Math.max(0,a-1+t)),c[e*4+t]=d[t]}let l=new Float32Array(t*t*3),u=new Float32Array(t*r*3),d=new Float32Array(t*t),f=2*$/(t-1),p=t-1,m=new Float64Array(3),h=new Float64Array(t);for(let e=0;e<t;e++)for(let t=0;t<4;t++)h[e]+=n[s[e*4+t]]*c[e*4+t];let g=new Int32Array(t*4);for(let e=0;e<t*4;e++)g[e]=a(s[e],i-1,0)*3;let _=new Float64Array(t);for(let e=0;e<t;e++)_[e]=e*f-$;function v(e,n,r){let i=(e+$)/f,a=(n+$)/f;for(let o=0;o<6;o++){i=Math.max(0,Math.min(p,i)),a=Math.max(0,Math.min(p,a));let s=Math.min(p-1,i|0),c=Math.min(p-1,a|0),u=i-s+a-c>1,d=u?-3:3,m=((c+u)*t+s+u)*3,h=m+d,g=m+d*t,_=u?s+1-i:i-s,v=u?c+1-a:a-c,y=l[h]-l[m],b=l[h+2]-l[m+2],x=l[g]-l[m],S=l[g+2]-l[m+2],C=e-l[m]-y*_-x*v,w=n-l[m+2]-b*_-S*v;if(C*C+w*w<1e-12||o===5)return r[0]=i*f-$,r[1]=l[m+1]*(1-_-v)+l[h+1]*_+l[g+1]*v,r[2]=a*f-$,r;let T=y*S-b*x;if(T>1e-5){let e=(u?-1:1)/T;i+=(S*C-x*w)*e,a+=(y*w-b*C)*e}else i+=C/f,a+=w/f}}return{M:t,out:l,puff:d,sample:function(e,n,r){let i=Math.max(0,Math.min(p,(e+$)/f)),a=Math.max(0,Math.min(p,(n+$)/f)),o=Math.min(p-1,i|0),s=Math.min(p-1,a|0),c=i-o+a-s>1,u=c?-3:3,d=((s+c)*t+o+c)*3,m=d+u,h=d+u*t,g=c?o+1-i:i-o,_=c?s+1-a:a-s;for(let e=0;e<3;e++)r[e]=l[d+e]*(1-g-_)+l[m+e]*g+l[h+e]*_;return r},material:v,revision:0,height(e,t){return v(e,t,m)[1]},update(){this.revision++;let e=r*i*3;for(let i=0;i<t;i++){let a=i*4,s=g[a],l=g[a+1],d=g[a+2],f=g[a+3],p=c[a],m=c[a+1],_=c[a+2],v=c[a+3],y=h[i];for(let a=0,c=i*3,h=0;a<r;a++,c+=t*3,h+=e){let e=h+s,t=h+l,r=h+d,i=h+f,g=n[a];u[c]=o[e]*p+o[t]*m+o[r]*_+o[i]*v-y,u[c+1]=o[e+1]*p+o[t+1]*m+o[r+1]*_+o[i+1]*v,u[c+2]=o[e+2]*p+o[t+2]*m+o[r+2]*_+o[i+2]*v-g*(p+m+_+v)}}for(let e=0,n=0;e<t;e++){let r=e*4,i=s[r]*t*3,a=s[r+1]*t*3,o=s[r+2]*t*3,f=s[r+3]*t*3,p=c[r],m=c[r+1],h=c[r+2],g=c[r+3],v=_[e];for(let r=0,s=0;r<t;r++,n+=3,s+=3)l[n]=_[r]+u[i+s]*p+u[a+s]*m+u[o+s]*h+u[f+s]*g,l[n+1]=u[i+s+1]*p+u[a+s+1]*m+u[o+s+1]*h+u[f+s+1]*g+d[e*t+r],l[n+2]=v+u[i+s+2]*p+u[a+s+2]*m+u[o+s+2]*h+u[f+s+2]*g}}}}var m_={tip:.87,max:1.3,axis:[-.4008,.9162,0],radius:e=>.018+.092*Math.min(1,e/.87)},h_=i_?768:1e3,g_=-m_.axis[0]/m_.axis[1],__=e=>e.held?e.r*1.08:.8*m_.radius(m_.tip),v_=.3,y_=.55,b_=.06,x_=.016;function S_(e,t){let n=Math.max(0,Math.min(1,Math.min(e.arc[t],e.length-e.arc[t])/Math.max(.12,Math.min(.75,e.length*.45))));return n*(2-n)}function C_(e,t){let n=r1(2*Math.min(e.arc[t],e.length-e.arc[t])/(e.length||1),0,1),r=n*(2-n),i=e.points.length-1,[a,o]=e.points[Math.max(0,t-5)],[s,c]=e.points[t],[l,u]=e.points[Math.min(i,t+5)];if(t>0&&t<i){let n=r1((Math.abs(a1(Math.atan2(u-c,l-s)-Math.atan2(c-o,s-a)))-.3)/.9,0,1);r+=(S_(e,t)-r)*n}return r}var w_=(e,t)=>(.027+.012*e.dig[t])*C_(e,t)*r1(e.length/4.5,.12,1)+(e.gaping?e.half[t]:0),T_=.027,E_=.045,e1=e=>Math.sqrt(Math.max(0,e*e-T_*T_)),t1=.08,n1=1600,r1=(e,t,n)=>Math.max(t,Math.min(n,e)),i1=e=>r1(128+e*420,0,255),a1=e=>Math.atan2(Math.sin(e),Math.cos(e)),o1=Float32Array.from({length:65536},(e,t)=>{let n=Math.sin((t&255)*127.1+(t>>8)*311.7)*43758.5453;return n-Math.floor(n)});function s1(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=n&255,l=n+1&255,u=(r&255)<<8,d=(r+1&255)<<8;return(o1[u|c]*(1-o)+o1[u|l]*o)*(1-s)+(o1[d|c]*(1-o)+o1[d|l]*o)*s}function c1(){let e=[],t=[],n=[],r=0,i=0,a=!1,o=9173,s=0,c=0,l=!1,u=1.2,d=!0,f=()=>{r++,i++,d=!0},p=()=>{r++,i++},m=[],h=[],g=!1,_=0,v=0,y=0,b=()=>(o=o*16807%0x7fffffff)/0x7fffffff;function x(e){!e.r||Math.abs(__(e)-e.cut)<.012&&e.depth-e.tone<.1||(e.cut=__(e),e.tone=e.depth,f())}function S(e,t,r,i={}){let a={points:[[e,t]],angle:r,heading:r,length:0,budget:0,live:!0,max:1.05,first:.42,goal:null,...i};a.goal||(a.max*=C,a.first*=C),n.push(a)}let C=1;function w(e,t,n,r,i){for(let a of m){let o=a===e?a.points.length-5:a.points.length;for(let e=1;e<o;e++){let[o,s]=a.points[e-1],[c,l]=a.points[e],u=r-t,d=i-n,p=c-o,m=l-s,g=u*m-d*p;if(Math.abs(g)<1e-9)continue;let _=((o-t)*m-(s-n)*p)/g,v=((o-t)*d-(s-n)*u)/g;if(_<0||_>1||v<0||v>1)continue;let y=t+u*_,b=n+d*_;h.some(e=>Math.hypot(e[0]-y,e[1]-b)<.3)||(h.push([y,b]),f())}}}function T(e,t){let n=0;for(let[r,i]of h)n=Math.max(n,1-Math.hypot(e-r,t-i)/.9);return r1(n*1.6,0,1)}function E(e){e.crossings!==h.length&&(e.crossings=h.length,e.close=[]);for(let t=e.close.length;t<e.points.length;t++)e.close.push(T(...e.points[t]));return e.close}function D(e,t,r){for(let i of n)if(i!==e){for(let e=2;e<i.points.length;e++)if(Math.hypot(i.points[e][0]-t,i.points[e][1]-r)<.05)return!0}return!1}function O(e,t){return(1-Math.min(1,t/(e.length+.04)))**.8*Math.min(1,.5+e.length)*(.022+.095*c+.055*y+(l?.022:0))*(.4+.6*C)}function k(){let r=[];for(let t of e)t.r>0&&!t.held&&(t.lesion||a||v)&&r.push([t.u,t.v,t.r,Math.PI*t.r*t.r]);for(let e of t)r.push([e.u,e.v,e.r,Math.PI*e.r*e.r]);for(let e of n){let t=0;for(let n=1;n<e.points.length;n++){let[i,a]=e.points[n-1],[o,s]=e.points[n],c=Math.hypot(o-i,s-a),l=O(e,t+c/2);r.push([(i+o)/2,(a+s)/2,l,2*l*c]),t+=c}}for(let e of m)for(let t=1;t<e.points.length;t++){if(!e.deep[t])continue;let[n,i]=e.points[t-1],[a,o]=e.points[t],s=Math.hypot(a-n,o-i),c=Math.max(.018,e.half[t]*.8);r.push([(n+a)/2,(i+o)/2,c,2*c*s])}return r}function A(){return n.map(e=>{let t=0;return e.points.map(([n,r],i)=>(i&&(t+=Math.hypot(n-e.points[i-1][0],r-e.points[i-1][1])),[n,r,O(e,t)]))}).filter(e=>e.length>1)}let j=null,M=null,N=2*$/h_,P=null;function F(e,t,n,r){for(let i=t;i<=r;i++)for(let t=(i*h_+e)*4,r=(i*h_+n)*4;t<=r;t+=4)j[t]=j[t+1]=255,j[t+2]=0,j[t+3]=255}function I(e,t,n,r,i,a,o,s=!1,c=!0){let l=r-e,u=i-t,d=1/(l*l+u*u||1e-9),f=Math.max(n,a),p=f+v_,m=r1(Math.floor((Math.min(e,r)-p+$)/N),0,h_-1),h=r1(Math.ceil((Math.max(e,r)+p+$)/N),0,h_-1),g=r1(Math.floor((Math.min(t,i)-p+$)/N),0,h_-1),_=r1(Math.ceil((Math.max(t,i)+p+$)/N),0,h_-1);M?(M[0]=Math.min(M[0],m),M[1]=Math.min(M[1],g),M[2]=Math.max(M[2],h),M[3]=Math.max(M[3],_)):M=[m,g,h,_];let v=(f+.45)**2,y=255*o;for(let r=g;r<=_;r++){let i=(r+.5)*N-$;for(let o=m,f=r*h_+m;o<=h;o++,f++){let r=(o+.5)*N-$,p=((r-e)*l+(i-t)*u)*d;p=p<0?0:p>1?1:p;let m=r-e-l*p,h=i-t-u*p,g=m*m+h*h;if(g>v)continue;let _=Math.sqrt(g)-(n+(a-n)*p),b=f*4,x=i1(_);c&&x<j[b]&&(j[b]=x,j[b+1]=s?0:255);let S=1-_/P[f];if(S>0){let e=y*(S<1?S*S:1);e>j[b+2]&&(j[b+2]=e)}}}}function L(e,t){let n=t=>Math.max(E_,w_(e,t))+.007;for(let r=t;r<e.points.length;r++)I(...e.points[r-1],n(r-1),...e.points[r],n(r),e.gaping?Math.min(.6,.26+3*e.half[r]):.26,!0);e.painted=e.points.length}return{holes:e,pores:t,cracks:n,cuts:m,crosses:h,puncture:function(t,n){let r=e.find(e=>Math.hypot(e.u-t,e.v-n)<.08);if(r)return r;let i={u:t,v:n,r:0,max:0,cut:0,tone:0,depth:0,sunk:0,lesion:!1,held:!1,age:0,bled:0,debt:0};return e.push(i),i},widen:function(e,t){e.r=t,e.max=Math.max(e.max,t),x(e)},seal:function(t,n,r){for(let i=e.length-1;i>=0;i--)Math.hypot(e[i].u-t,e[i].v-n)<r&&e.splice(i,1);f()},tear:function(e,n,r={}){a=!0,C=r1(n/.8,.6,1),u=n,f();let i=e.length?e:[{u:0,v:0}];l=e.length>=5;for(let e of i)t.push({u:e.u,v:e.v,r:.04,goal:(i.length>1?.07:.15)*(.8+.4*b())});if(i.length===1){let{u:e,v:t}=i[0];if(r.type===`fingers`){let n=Math.PI/2+(b()-.5)*.5;S(e,t,n),S(e,t,n+Math.PI+(b()-.5)*.4),S(e,t,n+(b()<.5?1:-1)*(1.3+.4*b()),{max:.5,first:.22})}else{let n=e-(r.x??e),i=t-(r.z??t),a=Math.hypot(n,i)>.12?Math.atan2(i,n)+(b()-.5)*.5:b()*6.28;S(e,t,a),S(e,t,a+2.1+(b()-.5)*.6),S(e,t,a-2.2+(b()-.5)*.6,{first:.34})}return}let o=[i[0]],s=i.slice(1);for(;s.length;){let e=1e9,t,n;for(let r of o)for(let i=0;i<s.length;i++){let a=Math.hypot(r.u-s[i].u,r.v-s[i].v);a<e&&(e=a,t=r,n=i)}let r=s.splice(n,1)[0];o.push(r),e<=1.3&&S(t.u,t.v,Math.atan2(r.v-t.v,r.u-t.u),{goal:r,max:e+.3,first:e})}let c=i.reduce((e,t)=>e+t.u,0)/i.length,d=i.reduce((e,t)=>e+t.v,0)/i.length;for(let e of i)if(S(e.u,e.v,Math.atan2(e.v-d,e.u-c)+(b()-.5)*1.2,{first:.2+.2*b(),max:.9}),l)for(let t=0;t<2;t++)S(e.u,e.v,b()*6.28,{first:.18+.2*b(),max:.4})},rip:function(e,t,r){let i=e=>e.points[e.points.length-1],a=n.find(n=>n.length>.1&&n.length<2.2&&Math.hypot(i(n)[0]-e,i(n)[1]-t)<.4);if(a)a.max=a.first=a.length+.22+.34*b(),a.heading=a.angle+a1(r-a.angle)*.6,a.goal=null,a.live=!0;else if(n.length<22){let n=.28+.42*b();S(e,t,r+(b()-.5)*.9,{first:n,max:n})}if(++v%3==0&&n.length<26){let e=n[Math.floor(b()*n.length)],[t,r]=e.points[Math.floor(e.points.length*(.2+.6*b()))],i=.16+.26*b();S(t,r,e.angle+(b()<.5?1.5:-1.5)+(b()-.5)*.6,{first:i,max:i})}v>=6&&(l=!0),y=Math.min(1,y+.09),f()},incise:function(e,t,n,r=0){let i={points:[[e,t]],arc:[0],half:[0],drawn:[0],loose:[0],over:[0],deep:[!1],dig:[n],owe:[],gave:[],born:[r],depth:n,length:0,held:!0,gaping:!1,painted:0};return m.push(i),p(),i},slice:function(e,t,n,r,i=0){let[a,o]=e.points[e.points.length-1],s=Math.hypot(t-a,n-o);e.depth=Math.max(e.depth,r);let c=Math.min(Math.floor(s/t1),n1-_),l=[];for(let u=1;u<=c;u++){let d=a+(t-a)*u/c,f=o+(n-o)*u/c,[p,m]=e.points[e.points.length-1];w(e,p,m,d,f),e.points.push([d,f]),e.length+=s/c,e.arc.push(e.length),e.half.push(0),e.drawn.push(0),e.loose.push(0),e.over.push(0),e.deep.push(!1),e.dig.push(r),e.born.push(i),l.push(e.points.length-1),_++}for(let t of l){let n=t-1;if(n<1)continue;let r=e.points[n-1],i=e.points[n],a=e.points[t];e.points[n]=[.25*r[0]+.5*i[0]+.25*a[0],.25*r[1]+.5*i[1]+.25*a[1]]}let u=e.points.length-1;return!l.length&&r>e.dig[u]+.02&&(e.dig[u]=r,p()),l.length&&p(),l},deepen:function(e,t){t<=e.depth+.015||(e.depth=t,e.dig.fill(t),p())},restart:function(e,t,n){_-=e.points.length-1,Object.assign(e,{points:[[t,n]],arc:[0],half:[0],drawn:[0],loose:[0],over:[0],deep:[!1],dig:[e.depth],born:[e.born[0]],length:0,painted:0,crossings:-1}),f()},raise:function(e){e.held=!1,f()},lance:function(e,t){e.deep[t]=!0,g=!0,f()},loosen:function(e,t,n,r=!1){let i=E(e)[t],a=i>.05?1:.85;r&&i<=.05||(e.loose[t]=Math.min(a,e.loose[t]+n*(i>.05?1:.22)))},crossed:T,part:function(e,t,n){let r=!1,i=!1;for(let a of m){let o=0,s=E(a),c=.024*r1((a.length-1.2)/2.3,0,1)*Math.min(1,a.depth/.35);for(let r=0;r<a.points.length;r++){let[i,l]=a.points[r],u=a.over[r]=t(i,l),d=s[r],f=C_(a,r)*(u*(.03+.16*a.depth+.04*n)+a.loose[r]*(.045+.045*d)+.008*d+c);a.half[r]+=(f-a.half[r])*Math.min(1,e*7),o=Math.max(o,a.half[r])}let l=o>x_,u=l!==a.gaping;if(l&&!u)for(let e=0;e<a.half.length&&!u;e++)u=Math.abs(a.half[e]-a.drawn[e])>.007;u&&(l&&a.half.every((e,t)=>e>a.drawn[t]-.01)?(a.painted=1,r=!0):i=!0,a.gaping=l,a.drawn=[...a.half])}i?f():r&&p()},points:function(){let r=[];for(let t of e)t.r&&r.push([t.u,t.v]);for(let e of t)r.push([e.u,e.v]);for(let e of n)for(let t=e.points.length-1;t>=0;t-=3)r.push(e.points[t]);return r},damage:function(){return e.reduce((e,t)=>e+(t.r?.15:0),0)+t.length*.2+n.reduce((e,t)=>e+t.length,0)+m.reduce((e,t)=>e+t.length*.2,0)},grow:function(t,r){for(let i of n)if(i.live)for(i.budget=Math.min(i.budget+t*12,.2);i.budget>=b_&&i.live;){let[t,n]=i.points[i.points.length-1],a=Math.hypot(t,n)/u,o=.9+1.25*i.length+.8*a*a+.6*(s1(t*6,n*6)-.5);if(i.length>=i.max||i.length>=i.first&&r<o)break;i.budget-=b_;let s=i.heading+(b()-.5)*2;if(i.goal){let e=Math.hypot(i.goal.u-t,i.goal.v-n);if(e<b_*1.3){i.points.push([i.goal.u,i.goal.v]),i.length+=e,i.live=!1,f();break}s=Math.atan2(i.goal.v-n,i.goal.u-t)+(b()-.5)*1.3}else for(let r of e){let e=r.u-t,a=r.v-n,o=Math.hypot(e,a);o>.1&&o<.6&&Math.abs(a1(Math.atan2(a,e)-i.angle))<1.1&&(i.heading+=a1(Math.atan2(a,e)-i.heading)*.4,s+=a1(Math.atan2(a,e)-s)*.6)}i.angle+=a1(s-i.angle)*.7;let c=i.goal?s:i.angle,l=t+Math.cos(c)*b_,d=n+Math.sin(c)*b_;i.points.push([l,d]),i.length+=b_,f(),i.length>.2&&!i.goal&&D(i,l,d)&&(i.live=!1)}},load:function(e,t){let n=r1(t,0,1);s+=(n-s)*Math.min(1,e*(n>s?14:.7)),(a||v)&&Math.abs(s-c)>.05&&(c=s,f())},step:function(n){for(let t of e)!t.held&&t.r>t.max*y_&&(t.r=Math.max(t.max*y_,t.r-n*t.max*.7)),x(t);for(let e of t)e.r<e.goal&&(e.r=Math.min(e.goal,e.r+n*e.goal*5),f())},openings:k,radius:function(){let e=0;for(let t of k())e+=t[3];return Math.sqrt(e/Math.PI)},exit:function(e){let t=k(),n=0;for(let e of t)n+=e[3];let r=e*n;for(let e of t)if((r-=e[3])<=0)return e;return t[t.length-1]??[0,0,.05,0]},sweep:function(e){let t=null;for(let e of n)(!t||e.length>t.length)&&(t=e);let r=t?.points;if(!r)for(let e of m){let t=e.points.filter((t,n)=>e.deep[n]);t.length>(r?.length??1)&&(r=t)}if(!r||r.length<2)return null;let i=r.length-1,a=e%(2*i),[o,s]=r[a>i?2*i-a:a];return[o,s,.03,0]},arms:A,paint:function(){if(!j){j=new Uint8Array(h_*h_*4),P=new Float32Array(h_*h_);for(let e=0,t=0;e<h_;e++)for(let n=0;n<h_;n++,t++)P[t]=.24+.2*s1(((n+.5)*N-$)*9,((e+.5)*N-$)*9);F(0,0,h_-1,h_-1),d=!0}if(!d){for(let e of m)e.painted<e.points.length&&L(e,Math.max(1,e.painted));return j}d=!1,M&&F(...M),M=null;for(let t of e)t.r&&I(t.u,t.v,t.max,t.u,t.v,t.max,r1(t.depth*1.6,.25,.85),!1,!1);for(let e of t)I(e.u,e.v,e.r*.9,e.u,e.v,e.r*.9,.7);for(let e of A())for(let t=1;t<e.length;t++)I(...e[t-1],...e[t],.85);for(let e of m)L(e,1);return j},get revision(){return r},get shape(){return i},get lanced(){return g},get torn(){return a},get mush(){return l},get ripped(){return v}}}var l1=[[1,0],[.93,.035],[.855,.12],[.8,.28],[.73,.52],[.6,.8],[.35,.97],[0,1]],u1=[[1,0],[.93,.04],[.88,.14],[.95,.3],[1.2,.52],[1.25,.74],[.95,.92],[0,1]];function d1(e,t=l1){for(let n=1;n<t.length;n++)if(e<=t[n][1]){let[r,i]=t[n-1],[a,o]=t[n];return r+(a-r)*(e-i)/(o-i)}return 0}function f1(e,t){let n=Math.cos(t),r=Math.sin(t),i=1+.34*(s1(n*3.3+e.seed,r*3.3)-.5)+.16*(s1(n*10+e.seed,r*10)-.5);return Math.max(1.04*e.girth,Math.max(e.r0*(.24+.3*e.tear),.8*e.widest)*i)}var p1=e=>.24*e.settle-.09*e.tear*(1-e.settle),m1=(e,t)=>Math.max(0,Math.min(1,(1.7*e.socket-t)/(1.35*e.socket))),h1=(e,t)=>m1(e,t)**2*p1(e),g1=e=>Math.max(e.socket||0,e.free?e.r:e.mouth),_1={reach:1.8,depth:.55},v1=e=>_1.depth*Math.max(0,Math.min(1,(_1.reach-e)/(_1.reach-1)))**2,y1=e=>e>1&&e<_1.reach?-2*_1.depth*(_1.reach-e)/(_1.reach-1)**2:0;function b1(e,t){let n=e-1,r=2*$/n,i=(t.span||t.r0)+.16,a=[],o=e=>Math.max(0,Math.floor((e-i+$)/r)),s=e=>Math.min(n-1,Math.floor((e+i+$)/r));for(let e=o(t.v);e<=s(t.v);e++)for(let c=o(t.u);c<=s(t.u);c++)Math.hypot((c+.5)*r-$-t.u,(e+.5)*r-$-t.v)<i&&a.push(e*n+c);return a}var x1={R:1.45,r:.2},S1=1.7,C1=(e,t,n)=>[t*Math.cos(e)-n*Math.sin(e),t*Math.sin(e)+n*Math.cos(e)],w1=(e,t,n)=>[t*Math.cos(e)+n*Math.sin(e),n*Math.cos(e)-t*Math.sin(e)],T1=x1.r+.05,E1=1.4,e0=T1/Math.sqrt(2.96),t0=1.05,n0=T1/Math.sqrt(2.1025),r0=S1*.7,i0=Math.sqrt(S1*S1-r0*r0),a0=r0/i0,o0=1.65,s0=.55,c0=.85,l0=(e,t)=>Math.hypot(Math.max(0,Math.abs(e)-o0),Math.max(0,Math.abs(t)-o0)),u0=e=>e<s0?e*e*c0/(2*s0):(e-s0/2)*c0,d0=e=>e*e,f0=(e,t,n)=>Math.max(t,Math.min(n,e)),p0=(e,t,n,r)=>e+f0(t-e,-n*r,n*r);function m0(e,t,n,r,i){r[0]=t[0],r[1]=t[1],r[2]=t[2],i&&(i[0]=i[1]=i[2]=0);let a=t[0]-e.x,o=t[2]-e.z;if(e.type===`loop`){let s=Math.hypot(a,o);if(s<.4)return r;let c=e.x+a/s*x1.R,l=e.z+o/s*x1.R,u=t[0]-c,d=t[1]-e.y,f=t[2]-l,p=Math.hypot(u,d,f)||1e-6,m=(x1.r+n)/p;r[0]=c+u*m,r[1]=e.y+d*m,r[2]=l+f*m,i&&(i[0]=-o/s,i[2]=a/s)}else if(e.type===`fingers`){let[i,s]=C1(e.yaw||0,a,o),c=(Math.sign(i)||1)*(e.gap*.5+S1*.8),l=i-c,u=t[1]-e.y-S1,d=s*.8,f=Math.hypot(l,u,d)||1e-6,p=(S1+n)/f,[m,h]=w1(e.yaw||0,c+l*p,d*p/.8);r[0]=e.x+m,r[1]=e.y+S1+u*p,r[2]=e.z+h}return r}var h0=Eg(0,[`yellow`,`yellow`]),g0=[[.85,.71,.31],[.8,.68,.36],[.17,.003,.002]],_0=.0085,v0=1600,y0=Math.cbrt(_0),b0=.09,x0=.398,S0=.03,C0=[0,-9810,0],w0=7.5,T0=.055,E0=9.6,ev=1.25,tv=.03,nv=.25,rv=1.2,iv=.28,av=3.2,ov=.075,sv=1.2,cv=e=>e*e,lv=(e,t)=>Math.max(-t,Math.min(t,e)),uv=.55;function dv(e=Eg()){let t=0,n=0,r=0,i=0,a=0,o=!0,s,c,l,u,d=[];function f(e){if(e.length!==v0&&e.length!==v0*3)throw Error(`Wrong particle array size`);return d.push(e),e}let p=()=>f(new Uint8Array(v0)),m=()=>f(new Float32Array(v0)),h=()=>f(new Float32Array(v0*3)),g=h(),_=h(),v=h(),y=p(),b=p(),x=p(),S=f(new Float64Array(v0)),C=m(),w=m(),T=m(),E=m(),D=p(),O=m(),k=m(),A=m(),j=m(),M=m(),N=m(),P=[0,0,0],F=m(),I=m(),L=m(),R=!1,ee=0,te=0,z=0,B=.6,V=0,H=0,U=0,W=0,ne=h(),re=p(),G=p(),K=h(),q=m(),ie=[],ae=[],J=[],oe=new Set,se=p(),ce=m(),le=m(),ue=new Float32Array(v0*2),de=new Float32Array(v0*3),fe=new Uint8Array(v0),pe=new Uint8Array(v0),Y=new Float32Array(v0*3),X=new Float32Array(v0*3),me=new Float32Array(v0),Z=new Float32Array(v0),he=new Float32Array(v0),ge=[],_e=new Float32Array(v0),ve=new Float32Array(v0),ye=new Float64Array(2704),be=new Uint8Array(v0),xe=Math.ceil(2*$/.3)+5,Q=e=>Math.max(1,Math.min(xe-2,Math.floor((e+$)/.3)+2)),Se=(e,t)=>Q(e)*xe+Q(t),Ce=new Int32Array(v0),we=new Int32Array(v0*80),Te=new Int32Array(v0*80),Ee=new Uint16Array(v0*80),et=new Int32Array(32**3),tt=new Int32Array(v0),nt=new Uint16Array(v0*40),rt=new Uint16Array(nt.length),it=new Float32Array(nt.length),at=[0,0,0],ot=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=Math.hypot(e,t,n)*y0;r>0&&r<x0&&(ot+=cv(1-r/x0))}function st(e,r,a,s,c=0,l=0,u=0){if(n>=v0)return-1;let f=n++,p=f*3;for(let e of d)e.length===v0?e[f]=0:e[p]=e[p+1]=e[p+2]=0;return g[p]=e,g[p+1]=r,g[p+2]=a,_[p]=c,_[p+1]=l,_[p+2]=u,S[f]=_0,y[f]=s,ce[f]=.8+.5*(t++*.6180339887%1),v.set(g0[s],p),O[f]=+(s===2),j[f]=s===0?.35:0,s===0&&(k[f]=Math.sin(f*2.41+a*5.2)*Math.cos(f*.73+r*4.1),ut(f)),o=!1,i++,f}let ct=(t,n,r=0,i=0)=>n_(t_(e,r,t,n),i),lt=(t,n)=>r_(e,t,n);function ut(t){let n=t*3,r=O[t],i=k[t]*(1-r),a=T[t],o=E[t],s=y[t]===2,c=s?0:M[t],[l,u,d]=t_(s?h0:e,c,j[t],P);N[t]=s?0:r_(e,c,j[t]),P[0]=l+.06*i,P[1]=u+.05*i,P[2]=d+.08*i,s||n_(P,F[t]*(1-r));let f=4*r*(1-r);v[n]=P[0]*Math.exp(-(1.536+.35*f)*r-.75*a-.8*o*r),v[n+1]=P[1]*Math.exp(-(5.48-.4*f)*r-.9*a*r),v[n+2]=P[2]*Math.exp(-(5.04+.2*f)*r)+r*(.004*a+.003*o)}function dt(e){x[e]=G[e]=re[e]=0,o=!1}function ft(e){let t=new Int32Array(n).fill(-1),r=0;for(let i=0;i<n;i++)if(!e(g[i*3],g[i*3+1],g[i*3+2],i)){if(r!==i)for(let e of d)e.length===v0?e[r]=e[i]:e.copyWithin(r*3,i*3,i*3+3);t[i]=r++}if(n===r)return 0;oe.clear(),se.fill(0);for(let e of[ie,ae,J]){let n=0;for(let r of e)r.a=t[r.a],r.b=t[r.b],r.a>=0&&r.b>=0&&(e[n++]=r);e.length=n}for(let e of J)oe.add(Math.min(e.a,e.b)*v0+Math.max(e.a,e.b)),se[e.a]++,se[e.b]++;let a=n-r;return n=r,o=!1,i++,a}let pt=(e,t,n,r)=>r.height(e-.3,t)>n-.14&&r.height(e+.3,t)>n-.14&&r.height(e,t-.3)>n-.14&&r.height(e,t+.3)>n-.14;function mt(e,t){return e*=3,t*=3,Math.sqrt(cv(g[t]-g[e])+cv(g[t+1]-g[e+1])+cv(g[t+2]-g[e+2]))}function ht(e,t){let n=e*3;t.grid?.material?(t.grid.material(g[n],g[n+2],at),ne[n]=at[0],ne[n+1]=g[n+1]-at[1],ne[n+2]=at[2]):(ne[n]=g[n],ne[n+1]=g[n+1]-t.height(g[n],g[n+2]),ne[n+2]=g[n+2]),re[e]=1}function gt(e,t){let n=e*3;t.grid?.sample?(t.grid.sample(ne[n],ne[n+2],at),g[n]=at[0],g[n+1]=at[1]+ne[n+1],g[n+2]=at[2]):g[n+1]=t.height(ne[n],ne[n+2])+ne[n+1]}let _t=e=>e?.type===`fingers`&&e.yaw||0;function vt(e,t){let r=e*3,[i,a]=C1(_t(t),g[r]-t.x,g[r+2]-t.z),o=t.type===`fingers`?Math.sign(i)*.5:0,s=S[e];for(let t=0;t<n;t++)if(G[t]&&q[t]===o){if(mt(e,t)<.13)return;s+=S[t]}s>ov||(q[e]=o,K[r]=i-o*(t.gap||0),K[r+1]=g[r+1]-t.y,K[r+2]=a,re[e]=0,G[e]=1,x[e]=2)}let yt=[0,0,0];function bt(e,t,n){let r=t.type===`loop`,i=_t(t),[a,o]=C1(i,g[e]-t.x,g[e+2]-t.z),s=Math.sign(a)||1,c=r?0:s*(t.gap*.5+S1*.8),l=t.y+(r?0:S1),u=r?1:.8,d=a-c,f=o*u,p=Math.sqrt(d*d+f*f),m=r?x1.R:0,h=p?d/p:s,_=p?f/(p*u):0,v=(r?x1.r:S1)+b0+1e-5,y=p<m?-1:1,b=Math.atan2(g[e+1]-l,Math.abs(p-m)),x=r?.23:.095,S=e=>{let r=m+y*v*Math.cos(e),a=l+v*Math.sin(e),[o,s]=w1(i,c+h*r,_*r),u=t.x+o,d=t.z+s;return a<n.height(u,d)+b0?!1:(yt[0]=u,yt[1]=a,yt[2]=d,!0)};for(let t=b,n=b;t<Math.PI/2+x;n=t,t+=x)if(S(t)){for(let e=0,r=n,i=t;e<5&&i>r;e++){let e=(r+i)/2;S(e)?i=e:r=e}return g[e]=yt[0],g[e+1]=yt[1],g[e+2]=yt[2],!0}return!1}let xt=new Uint8Array(v0),St=new Float32Array(v0),Ct=Math.ceil(2*$/.2)+16,wt=new Int16Array(Ct*Ct),Tt=new Int16Array(v0),Et=[];for(let e=-7;e<=7;e++)for(let t=-7;t<=7;t++)e*e+t*t<=49&&Et.push(e,t);let en=e=>{for(;Tt[e]!==e;)e=Tt[e]=Tt[Tt[e]];return e},tn=e=>(Math.round((g[3*e]+$)/.2)+8)*Ct+Math.round((g[3*e+2]+$)/.2)+8;return{x:g,v:_,col:v,kind:y,held:b,contact:x,volume:S,depth:C,anchor:ne,attached:G,snag:I,age:w,clot:T,dried:E,body:A,hollow:D,threads:ae,add:st,addDrop:function(e,t,r,i=1.5,o=0){let s=Math.min(v0-n,Math.ceil(i/_0));if(s<=0)return 0;let c=[],l=Math.ceil(Math.cbrt(s)),u=o===2?.7:.42,d=u*Math.cbrt(3*i/(Math.PI*(2+u)*cv(1-u)));for(let e=0;e<=l;e++)for(let t=-l;t<=l;t++)for(let n=-l;n<=l;n++)c.push([t*y0,b0+e*y0,n*y0,cv(t*y0)+cv(d+b0+e*y0)+cv(n*y0)]);c.sort((e,t)=>e[3]-t[3]);for(let n=0;n<s;n++){let i=c[n];st(e+i[0],t+i[1],r+i[2],o)}return a+=s*_0,s*_0},remove:ft,park:function(){let e=[];for(let t=0;t<n;t++)G[t]&&e.push({volume:S[t],values:d.map(e=>e.length===v0?e[t]:e.slice(3*t,3*t+3))});return e.length&&ft((e,t,n,r)=>G[r]),e},unpark:function(e,t){let r=0;for(;r<e.length&&n<v0;r++){let i=n++,a=3*i;d.forEach((t,n)=>{let o=e[r].values[n];t.length===v0?t[i]=o??0:o?t.set(o,a):t.fill(0,a,a+3)});let[o,s]=w1(_t(t),K[a]+q[i]*(t.gap||0),K[a+2]);g[a]=t.x+o,g[a+1]=t.y+K[a+1],g[a+2]=t.z+s,_[a]=_[a+1]=_[a+2]=se[i]=0}return o=!1,i++,e.slice(r)},bind:function(e){for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n],a=mt(r,i);a<.42&&ie.push({a:r,b:i,length:a})}},grow:function(e,t){w[e]*=S[e]/(S[e]+t),S[e]+=t,o=!1,i++},drain:function(e,t){S[e]-=t,i++},wake:dt,track:f,step:function(e,t){if(!n||e<=0)return;let a=t.tool,d=t.gravity||C0,f=a?.type!==s;s=a?.type;let p=!o||f||d[0]!==c||d[1]!==l||d[2]!==u;c=d[0],l=d[1],u=d[2];let m=!!a?.down&&(a.type===`loop`||a.type===`fingers`);if(m&&R){let e=Math.hypot(a.x-V,a.z-H);e>.002&&(z+=e,U=(a.x-V)/e,W=(a.z-H)/e)}else m&&(ee++,z=0);R=m,V=a?.x??0,H=a?.z??0;let h=!1,v=0;for(let r=0;r<n;r++){if(b[r]===3){le[r]=rv;continue}if(w[r]+=e,I[r]>0&&(I[r]-=e)<=0&&(I[r]=0,p=!0),y[r]===2&&T[r]===1&&E[r]<1){let e=Math.min(1,Math.max(0,(w[r]*ce[r]-30)/60)),t=Math.floor(e*32)!==Math.floor(E[r]*32);E[r]=e,t&&(ut(r),h=!0)}if(y[r]===2&&T[r]<1){let e=Math.min(1,Math.max(0,(w[r]*ce[r]-4)/16)),t=e*e*(3-2*e),n=Math.floor(t*32)!==Math.floor(T[r]*32);T[r]=t,n&&(ut(r),h=!0)}if(b[r]){le[r]=rv,p=h=!0;continue}let n=r*3,i=g[n],o=g[n+1],s=g[n+2];if(G[r]){let[t,c]=w1(_t(a),K[n]+q[r]*(a.gap||0),K[n+2]);if(g[n]=a.x+t,g[n+1]=a.y+K[n+1],g[n+2]=a.z+c,cv(g[n]-i)+cv(g[n+1]-o)+cv(g[n+2]-s)>cv(Math.max(e,1/60)*(y[r]===0?240:100))){g[n]=i,g[n+1]=o,g[n+2]=s,dt(r),p=!0;continue}v++}else re[r]?(gt(r,t),Math.abs(g[n+1]-o)>.0025&&(p=!0)):p=!0;let c=g[n]!==i||g[n+1]!==o||g[n+2]!==s;h||=c,G[r]&&c&&(p=!0),p||G[r]||I[r]>0||!t.collide?.(g,n,r)&&!t.body?.(g,n,r)||(g[n]=i,g[n+1]=o,g[n+2]=s,p=!0)}if(!p&&!ae.length)h&&i++;else{o=!0,Y.set(g.subarray(0,n*3));for(let e=0;e<n;e++)b[e]!==3&&(me[e]=t.height(g[e*3],g[e*3+2])+b0,D[e]=t.dip&&t.dip()<-.08?1:0);(function(){et.fill(-1),Z.fill(0,0,n),r=0;for(let e=0;e<n;e++){if(b[e]===1||b[e]===3)continue;let t=3*e,n=Math.floor(g[t]/x0),i=Math.floor(g[t+1]/x0),a=Math.floor(g[t+2]/x0);for(let o=n-1;o<=n+1;o++)for(let n=i-1;n<=i+1;n++){let i=(o&31)<<10|(n&31)<<5;for(let n=a-1;n<=a+1;n++)for(let a=et[i|n&31];a>=0;a=tt[a]){let n=3*a,i=cv(g[t]-g[n])+cv(g[t+1]-g[n+1])+cv(g[t+2]-g[n+2]);if(i>=x0*x0||r>=nt.length)continue;let o=Math.sqrt(i),s=cv(1-o/x0);Z[e]+=s,Z[a]+=s,nt[r]=e,rt[r]=a,it[r++]=o}}let o=(n&31)<<10|(i&31)<<5|a&31;tt[e]=et[o],et[o]=e}{let e=0;be.fill(0,0,n);for(let t of ge)t<n&&b[t]!==1&&b[t]!==3&&!be[t]&&(ge[e++]=t,be[t]=1);ge.length=e;for(let e=0;e<n;e++)_e[e]=g[e*3+1]-me[e],he[e]=9,b[e]!==1&&b[e]!==3&&((G[e]||b[e]||_e[e]<=.035)&&(he[e]=0),be[e]||ge.push(e));for(let e=1;e<ge.length;e++){let t=ge[e],n=_e[t],r=e-1;for(;r>=0&&_e[ge[r]]>n;r--)ge[r+1]=ge[r];ge[r+1]=t}Ce.fill(-1,0,n);let t=0,i=(e,n,r)=>{we[t]=Ce[e],Te[t]=r,Ee[t]=n,Ce[e]=t++};for(let e=0;e<r&&t+2<=we.length;e++)it[e]>=.34||(i(nt[e],rt[e],e),i(rt[e],nt[e],e));for(let e=0;e<2;e++)for(let e of ge)for(let t=Ce[e];t>=0;t=we[t]){let n=Ee[t],r=it[Te[t]],i=g[e*3+1]-g[n*3+1],a=D[e]?9:i>-.2*r?r:9,o=G[n]?r:i>.8*r?0:i>.3*r?.45*r:a;he[n]+o<he[e]&&(he[e]=he[n]+o)}ye.fill(0);for(let e of ge){if(G[e]||b[e]||he[e]>.24)continue;let t=Se(g[e*3],g[e*3+2]);_e[e]>ye[t]&&(ye[t]=_e[e])}for(let e=0;e<n;e++){let t=Se(g[e*3],g[e*3+2]),n=_e[e];for(let e=-xe;e<=xe;e+=xe)for(let r=-1;r<=1;r++)ye[t+e+r]>n&&(n=ye[t+e+r]);ve[e]=n}}})(),function(e){X.fill(0,0,3*n),xt.fill(0,0,n),St.fill(0,0,n);for(let t=0;t<r;t++){let n=nt[t],r=rt[t],i=n*3,a=r*3;if(y[n]===1&&y[r]===1)continue;let o=it[t],s=1-o/x0;if(o<.22&&y[n]!==1&&y[r]!==1){let e=me[r]-me[n];e>.1*o?xt[n]=1:e<-.1*o&&(xt[r]=1)}let c=(Z[n]+Z[r])*(.5/ot)-1,l=y[n]===2&&y[r]===2?.82*(1-Math.max(T[n],T[r])):0,u=Math.min(1,Math.max(0,-c*2.8))*(1-l),d=y[n]===0&&y[r]===0?ev:1,f=Math.max(0,y0-o)*.28+Math.max(0,c)*s*.019-u*s*d*Math.min(.009,Math.max(0,o-y0*.92)*.105),p=Math.min(.07,f)/Math.max(1e-4,o);St[n]+=Math.abs(p),St[r]+=Math.abs(p);let m=y[n]===2||y[r]===2,h=Math.max(y[n]===2?A[n]:1,y[r]===2?A[r]:1),v=s*(m?.032+.085*h+.05*(T[n]+T[r]):.17-.12*((j[n]+j[r])/2-.35));if(m&&y[n]!==y[r]&&y[n]!==1&&y[r]!==1){let t=.043*e*s*(1-Math.max(T[n],T[r])),i=(O[r]-O[n])*t*Math.min(S[n],S[r]);O[n]+=i/S[n],O[r]-=i/S[r]}if(y[n]===0&&y[r]===0&&(Math.abs(M[r]-M[n])>.02||Math.abs(F[r]-F[n])>.05)){let t=Math.hypot(_[a]-_[i],_[a+1]-_[i+1],_[a+2]-_[i+2]);if(t>.15){let i=Math.min(.2,.5*e*s*t)*Math.min(S[n],S[r]),a=(M[r]-M[n])*i,o=(F[r]-F[n])*.5*i;M[n]+=a/S[n],M[r]-=a/S[r],F[n]+=o/S[n],F[r]-=o/S[r],ut(n),ut(r)}}if(se[n]<3&&se[r]<3&&o<.27&&(y[n]===2&&y[r]===2&&T[n]>.45&&T[r]>.45||y[n]===0&&y[r]===0&&j[n]<.25&&j[r]<.25&&!b[n]&&!b[r]&&!G[n]&&!G[r])){let e=Math.min(n,r)*v0+Math.max(n,r);oe.has(e)||(oe.add(e),se[n]++,se[r]++,J.push({a:n,b:r,length:Math.max(.12,o)}))}for(let e=0;e<3;e++){let t=(g[a+e]-g[i+e])*p;X[i+e]-=t,X[a+e]+=t;let o=(_[a+e]-_[i+e])*v;!b[n]&&!G[n]&&(_[i+e]+=o),!b[r]&&!G[r]&&(_[a+e]-=o)}}for(let e=0;e<n;e++){if(St[e]>.5){let t=.5/St[e];X[3*e]*=t,X[3*e+1]*=t,X[3*e+2]*=t}O[e]>0&&ut(e)}}(e),(v||ae.length)&&function(e){if(ae.length<4)for(let e=0;e<r;e++){let t=nt[e],n=rt[e],r=y[t]===2&&y[n]===2&&T[t]>.45&&T[n]>.45;if(!(G[t]===G[n]||it[e]>.34||!r&&(y[t]!==0||y[n]!==0))){if(G[n]){let e=n;n=t,t=e}if(!(!re[n]||b[n]||S[t]+S[n]<1.5*.0085)&&!ae.some(e=>e.b===n||mt(t,e.a)<.7)&&(ae.push({a:t,b:n,length:it[e],radius:.14,age:0}),ae.length>=4))break}}for(let t=ae.length-1;t>=0;t--){let n=ae[t],{a:r,b:i}=n,a=mt(r,i);a>.4&&(n.age+=e*(a>1.2?1.5:.2));let o=(S[r]+S[i])*Math.exp(-1.5*n.age)/Math.max(.2,a);if(n.radius=Math.min(.16,Math.sqrt(o/Math.PI)),!G[r]||G[i]||n.radius<.029||a>(y[r]===2?1.1:2.1)){ae.splice(t,1);continue}let s=Math.min((.025*n.radius+Math.max(0,a-n.length)*.03)/Math.max(.4,a),.0035/Math.max(1e-6,a));n.length=a;for(let e=0;e<3;e++)X[i*3+e]+=(g[r*3+e]-g[i*3+e])*s}}(e),function(e){ue.fill(0,0,2*n);let t=()=>{de.fill(0,0,3*n);for(let e=0;e<r;e++){let t=nt[e],n=rt[e];if(!fe[t]||!fe[n])continue;let r=1-it[e]/x0,i=(g[3*n]-g[3*t])*r,a=(g[3*n+2]-g[3*t+2])*r;de[3*t]+=i,de[3*t+1]+=a,de[3*t+2]+=r,de[3*n]-=i,de[3*n+1]-=a,de[3*n+2]+=r}},i=0;for(let e=0;e<n;e++)fe[e]=+(y[e]===0&&!b[e]&&!G[e]&&!D[e]&&g[3*e+1]-me[e]<.5),i+=fe[e];if(i<8)return;let a=pe.fill(0);for(let e=0;e<n;e++)a[e]=fe[e];t();for(let e=0;e<n;e++)fe[e]&&(fe[e]=+(Math.hypot(de[3*e],de[3*e+1])>.06*de[3*e+2]));t();for(let t=0;t<n;t++){let n=de[3*t+2];if(!fe[t]||n<.7||!(le[t]>0))continue;let r=de[3*t]/n,i=de[3*t+1]/n,a=Math.hypot(r,i);if(a<=tv)continue;let o=Math.min(nv*e,(a-tv)*.08);ue[2*t]=r/a*o,ue[2*t+1]=i/a*o,le[t]-=o}for(let e=0;e<n;e++)Tt[e]=e;for(let e=0;e<r;e++)a[nt[e]]&&a[rt[e]]&&it[e]<.34&&(Tt[en(nt[e])]=en(rt[e]));wt.fill(0);for(let e=0;e<n;e++)if(a[e]){let t=tn(e),n=en(e)+1;wt[t]=wt[t-1]=wt[t+1]=wt[t-Ct]=wt[t+Ct]=n}for(let t=0;t<n;t++){if(!fe[t]||!(le[t]>0))continue;let n=tn(t),r=en(t)+1,i=0,a=0,o=0;for(let e=0;e<Et.length;e+=2)wt[n+Et[e]*Ct+Et[e+1]]===r&&(i++,a+=Et[e],o+=Et[e+1]);let s=i/(Et.length/2),c=Math.hypot(a,o);if(s>=.5||i<30||c<i)continue;let l=Math.min(le[t],nv*e*(1-s/.5)*(.4+1.6*j[t]));ue[2*t]+=a/c*l,ue[2*t+1]+=o/c*l,le[t]-=l}}(e),function(e,t,r){let i=Math.sqrt(cv(t[0])+cv(t[1])+cv(t[2]));for(let a=0;a<n;a++){if(b[a]||G[a]||I[a]>0)continue;let n=a*3,o=he[a]<=.24;if(G[a]){for(let e=0;e<3;e++)g[n+e]+=X[n+e];continue}let s=y[a]===2?(1-T[a])*(1-Math.max(A[a],1-O[a])):0,c=g[n+1]-me[a],l=.001*i*Math.max(y0,(y[a]===1?c:ve[a])+y0),u=r.loose||0,d=y[a]===0?j[a]-.35+.45*Math.min(.6,O[a]):0,f=d<0?1-4*d:1-.75*d,p=y[a]===0?E0:w0-6.8*s,m=y[a]===1?32:p*(1-.28*u)*f,h=y[a]!==1&&r.wet?r.wet(g[n],g[n+2])*(y[a]===2?1:.45):0,v=o?Math.max(0,1-m*(1-.6*h)/Math.max(.001,l)):1,S=1/(1+e*(o?165-90*s:215)),C=e*e*v*(o?T0*(1+6*s*s+2*u+7*v*v+(v>0?1.5:0))*(1+3*Math.max(0,d)):S),w=y[a]===1?1:Math.max(0,1-14*v);for(let r=0;r<3;r++)X[n+r]+=_[n+r]*e*S+t[r]*C;let E=0,k=1,M=0,N=!1;if(c<.12&&y[a]!==1){let e=me[a]-b0,t=D[a]?(r.height(g[n]-.05,g[n+2])-r.height(g[n]+.05,g[n+2]))*10:(e-r.height(g[n]+.05,g[n+2]))*20,i=D[a]?(r.height(g[n],g[n+2]-.05)-r.height(g[n],g[n+2]+.05))*10:(e-r.height(g[n],g[n+2]+.05))*20;k=1/Math.sqrt(1+t*t+i*i),E=t*k,M=i*k,N=!0}if(N&&o){let e=(t[0]*E+t[1]*k+t[2]*M)*C,r=Math.sqrt(E*E+M*M),i=D[a]?0:y[a]===2?.36:.55,o=r>i&&(xt[a]||D[a])?(r-i)/r:0,c=Math.min(1,Math.max(0,(ve[a]-.02)/.1))*(D[a]?.25:1),l=1-o*(y[a]===2?.08+(.34+.12*s)*c:.05+.25*c);X[n]-=l*(t[0]*C-e*E),X[n+1]-=l*(t[1]*C-e*k),X[n+2]-=l*(t[2]*C-e*M)}if(y[a]!==1&&c<.12&&c>0){let e=(x[a]&1?.67:.37)+s*.27+.25*h-(y[a]===0?.3:0),t=Math.min(c*k,.015*(1+e)*cv(1-c*k/.12));X[n]-=t*E,X[n+1]-=t*k,X[n+2]-=t*M}if(o){let e=c<.035,t=(e?.009:.0035)*(1-s*.8)*(1-.65*h)*(d<0?1-7*d:1-.9*d)*w,r=X[n]*E+X[n+1]*k+X[n+2]*M,i=Math.sqrt(Math.max(0,cv(X[n])+cv(X[n+1])+cv(X[n+2])-r*r)),a=i>t?1-t/i:0,o=(e&&r>0?.018:.0038*w)*(1-s*.76)*(1-.5*h)*(d<0?1-4*d:1),l=(r>0?Math.max(0,r-o):Math.max(r,-Math.max(0,c)*k))-a*r;X[n]=a*X[n]+E*l,X[n+1]=a*X[n+1]+k*l,X[n+2]=a*X[n+2]+M*l}if(o&&y[a]!==1&&c<.4&&!D[a]){if(!N){let e=me[a]-b0,t=(e-r.height(g[n]+.05,g[n+2]))*20,i=(e-r.height(g[n],g[n+2]+.05))*20;k=1/Math.sqrt(1+t*t+i*i),E=t*k,M=i*k}let t=Math.sqrt(E*E+M*M);if(t>iv){let r=y[a]===0?Math.max(.35,1+2.5*d):1-T[a],i=(t-iv)*av*r*e/t;X[n]+=E*i,X[n+2]+=M*i,X[n+1]-=(E*E+M*M)/Math.max(.3,k)*i}}for(let e=0;e<3;e++)g[n+e]+=lv(X[n+e],o?.07+.05*s:.17);g[n]+=ue[2*a],g[n+2]+=ue[2*a+1]}for(let t=J.length-1;t>=0;t--){let n=J[t],r=n.a*3,i=n.b*3,a=mt(n.a,n.b);if(a>Math.max(.5,n.length*2.6)||b[n.a]||b[n.b]||G[n.a]||G[n.b]||I[n.a]>0!=I[n.b]>0){J.splice(t,1),oe.delete(Math.min(n.a,n.b)*v0+Math.max(n.a,n.b)),se[n.a]--,se[n.b]--;continue}if(I[n.a]>0)continue;let o=.14*(a-n.length)/Math.max(a,1e-6);for(let e=0;e<3;e++){let t=lv((g[i+e]-g[r+e])*o,.02);g[r+e]+=t,g[i+e]-=t}n.length+=(a-n.length)*Math.min(1,e*.6)}for(let e=0;e<2;e++)for(let e of ie){if(b[e.a]||b[e.b])continue;let t=e.a*3,n=e.b*3,r=mt(e.a,e.b),i=.43*(r-e.length)/Math.max(r,1e-6);for(let e=0;e<3;e++){let r=(g[n+e]-g[t+e])*i;g[t+e]+=r,g[n+e]-=r}}}(e,d,t);for(let r=0;r<n;r++){if(b[r]===3)continue;if(b[r]){o=!1;continue}let n=r*3;for(let e=n;e<=n+2;e+=2){let t=g[e]<0?-1:1,n=Math.abs(g[e])-($-uv);n<=0||(g[e]-=t*Math.min(n,.006+.2*n),_[e]*t>0&&(_[e]=0),g[e]=lv(g[e],$-.62*uv))}let i=!(I[r]>0)&&t.collide?.(g,n,r);i&&(L[r]=0),G[r]||t.body?.(g,n,r,Y);let c=t.height(g[n],g[n+2])+b0,l=Math.max(Y[n+1],g[n+1],me[r])+S0;if(!G[r]&&c>l&&(t.gaping?.(Y[n],Y[n+2])||!pt(Y[n],Y[n+2],c,t))){let e=0,r=1,i=g[n]-Y[n],a=g[n+2]-Y[n+2];for(let o=0;o<4;o++){let o=(e+r)/2;t.height(Y[n]+i*o,Y[n+2]+a*o)+b0>l?r=o:e=o}g[n]=Y[n]+i*e,g[n+2]=Y[n+2]+a*e,c=t.height(g[n],g[n+2])+b0}if(y[r]===2&&!G[r]&&t.dip&&t.grid?.height){let e=t.grid.height(g[n],g[n+2])+b0;e-c>.1&&!t.gaping?.(g[n],g[n+2])&&pt(g[n],g[n+2],e,t)&&(c=Math.min(e-.08,Math.max(c,Y[n+1]+.012)))}let u=s===`loop`||s===`fingers`;g[n+1]<c&&(i||G[r]||I[r]>0||(g[n+1]=c,i=t.collide?.(g,n,r)),u&&(i||G[r])&&(bt(n,a,t)||(dt(r),i=!1),c=t.height(g[n],g[n+2])+b0),g[n+1]<c&&(g[n+1]=c));let d=g[n+1]<c+.035;if(x[r]=+!!d|(i||G[r]?2:0),i&&!G[r]&&y[r]!==1&&u&&vt(r,a),G[r]&&u){let[e,t]=C1(_t(a),g[n]-a.x,g[n+2]-a.z);K[n]=e-q[r]*(a.gap||0),K[n+1]=g[n+1]-a.y,K[n+2]=t}let f=g[n]-Y[n],p=g[n+1]-Y[n+1],m=g[n+2]-Y[n+2],h=Math.sqrt(f*f+p*p+m*m);(i||G[r])&&(le[r]=rv);let v=!G[r]&&(d||he[r]<=.24);v&&(!re[r]||h>1e-6)&&ht(r,t),v||(re[r]=0);let S=G[r]||h<15e-6?0:Math.min(1/e,26/h)*(i?.1:d?.36:.86);_[n]=f*S,_[n+1]=p*S,_[n+2]=m*S,(h>15e-6||!G[r]&&!v)&&(o=!1)}m&&z>B&&(function(e,t){for(let r of t.type===`fingers`?[-1,1]:[0]){let i=t.x,a=t.z;if(r){let[e,n]=w1(_t(t),r*(t.gap/2+S1*.8),0);i+=e,a+=n}let o=[],s=new Map;for(let t=0;t<n;t++){let n=3*t;if(y[t]!==0||b[t]||I[t]||S[t]<.0051||Math.hypot(g[n]-i,g[n+2]-a)>(G[t]?2.3:1.6))continue;let r=g[n+1]-e.height(g[n],g[n+2]);(G[t]||r<.45)&&(o.push(t),s.set(t,r))}if(o.length<3)continue;o.sort((e,t)=>G[t]-G[e]||s.get(e)-s.get(t));let c=e=>s1(ee*5.3+te*2.9+e,r*3.1+te*1.7),l=Math.min(o.length-1,2+Math.floor(c(.5)*2.5)),u=(c(1.5)-.5)*3.2,d=.3+c(2.5)*.6,f=i-U*d-W*u,p=a-W*d+U*u;if(!(Math.max(Math.abs(f),Math.abs(p))>$-uv)){for(let t=0;t<l;t++){let n=o[t],r=3*n,i=.13*t,a=(c(3.5+t)-.5)*.3;dt(n),g[r]=f-U*i-W*a,g[r+2]=p-W*i+U*a,g[r+1]=e.height(g[r],g[r+2])+b0,_[r]=_[r+1]=_[r+2]=0,I[n]=sv,L[n]=1,ht(n,e)}te++}}}(t,a),z=0,B=.25+.55*s1(ee*3.1,te*7.7+.5)),i++}},pigment:O,pace:ce,runny:j,tone:M,grime:F,clarity:N,shades:e,tint:ut,pusColor:ct,pusClarity:lt,crumb:L,aloft:e=>he[e]>.24,get count(){return n},get free(){let e=0;for(let t=0;t<n;t++)b[t]!==3&&e++;return e},get addedVolume(){return a},get carrying(){for(let e=0;e<n;e++)if(G[e])return!0;return!1},stir(){o=!1},get resting(){return o},get revision(){return i},clear(){n=a=t=0,ie.length=ae.length=J.length=0,oe.clear(),o=!0,i++},stats(){return{n,springs:ie.length,bridges:ae.length,pairs:r,resting:o}}}}var fv=(e,t=1)=>Math.max(0,Math.min(t,e)),pv=(e,t,n)=>{let r=fv((n-e)/(t-e));return r*r*(3-2*r)};function mv(e,t,n,r,i=1){let a=2*(1.2+.9*(1-r))*n/t;if(e<=a)return 0;let o=a/e,s=(.125+.16*(1-r))*i;return Math.PI*t**4*e/(8*s*n)*(1-4*o/3+o**4/3)}function hv(e,t,n,r,i,a,o){let s=n.volume>0?i.left/n.volume:1,c=n.volume===0,l=c?r.stress:function(e,t,n,r,i){let a=.76*t.stress,o=fv(t.strain,.6)+.068*i*i,s=n.open?0:.11*e.maturity,c=0,l=a+360;for(let e=0;e<14;e++){let e=(c+l)*.5;.77*Math.tanh((e-a)/145)+s*Math.tanh(Math.max(0,e-r)/57)>o?l=e:c=e}return .5*(c+l)}(n,r,i,a.cover,s);i.P+=(l-i.P)*(1-Math.exp(-e*32));let u=Math.max(0,i.P-a.cover);if(i.pain+=(fv((c?.022:.006)*(i.P+.3*a.cover)+.7*i.edema)-i.pain)*(1-Math.exp(-e*4)),!c&&!i.open&&!i.internal){let t=n.maturity,a=u/(n.comedo?70:115-63*t)+.6*fv(r.stretch);i.stretch+=(fv(a)-i.stretch)*(1-Math.exp(-e*9)),r.inflation=i.stretch**2;let o=i.P/(45+75*t),s=Math.max(a,o);i.damage=fv(i.damage+e*(s>.63?Math.min(9,3*s**6):-.16)),i.damage>=1&&(t<.48||o>a&&!n.comedo?i.internal=!0:n.comedo?i.open=i.burst=!0:(i.open=i.torn=!0,i.orifice=n.orifice*1.2))}else r.inflation=0,i.stretch*=Math.exp(-e*6);if(i.internal){let t=Math.min(i.left,e*(i.left*.1+i.P*.012));i.left-=t,i.leaked+=t,i.spread=Math.min(1,i.spread+e*(.07+.0035*i.P)*(1-.55*i.spread)),r.inflammation=1}if(i.edema=r.edema,c||!i.open)return;let d=Math.min(i.orifice,n.channel*(i.torn||i.lanced?1.1:1)),f=Math.max(.22,-n.sac.y-.62*n.sac.ry);if(i.internal){let t=i.left+i.leaked,n=Math.min(.6,mv(u,d,f,.2)*.4+(u>4?.003*u/20:.001)),r=Math.min(t,n*e),a=Math.min(i.left,r);i.left-=a,i.leaked-=r-a,i.emitted+=r,i.debt+=r;let s=Math.min(r*.7,Math.max(0,.6-i.blood));i.blood+=s,i.bloodDebt+=s,o((r+s)/e);return}let p=i.torn||n.comedo?0:(i.lanced?.03:.0045)*Math.min(1,s*1.5),m=Math.min(2.6,Math.max(p,mv(u,d,f,n.maturity,n.viscosity))),h=a.down&&(a.type===`loop`||a.type===`fingers`),g=fv(.85-.35*i.orifice,.83)+.001,_=Math.max(0,s-Math.max(.78,g))*1.4,v=Math.min(i.left,(i.lanced&&!i.torn&&!h?Math.max(_,Math.min(m,.02)):m)*e);i.left-=v,i.emitted+=v,i.debt+=v,i.bed=pv(.57,.93,1-i.left/n.volume),i.bed>.02&&i.tb===null&&(i.tb=t);let y=a.cover>10;y&&i.tb!==null&&(i.tb-=e*2.5);let b=i.tb===null||y?0:(n.comedo?.04:.12)*i.bed*Math.exp(-(t-i.tb)/7)*Math.max(0,1-i.blood/.55);i.bleed=b<.0015?0:b;let x=i.bleed*e;i.blood+=x,i.bloodDebt+=x,o((v+x)/e)}var gv=.2,_v=24,vv=11,yv=.3,bv=(e,t,n)=>Math.max(t,Math.min(n,e)),xv=(e,t,n)=>{let r=bv((n-e)/(t-e),0,1);return r*r*(3-2*r)};function Sv(e){let t=e-1,n=t*3+1,r=2*$/(n-1),i=new Float32Array(n*n),a=new Float32Array(n*n),o=new Float32Array(n*n),s=new Float32Array(n*n).fill(10),c=new Uint8Array(n*n),l=new Uint8Array(t*t),u=[],d=0,f=Math.ceil(n/_v),p=new Float64Array(f*f),m=new Float64Array(f*f),h=new Uint8Array(f*f),g=new Float64Array(vv*4096),_=0;function v(...e){if(_+vv>g.length){let e=new Float64Array(g.length*2);e.set(g),g=e}for(let t=0;t<vv;t++)g[_+t]=e[t];_+=vv}let y=[0,0,0,0];function b(e){let t=g[e],i=g[e+1],a=g[e+5],o=g[e+6],s=Math.max(g[e+2],g[e+7]),c=Math.max(s*1.5+gv,s+yv);return y[0]=Math.max(0,Math.ceil((Math.min(t,a)-c+$)/r)),y[1]=Math.max(0,Math.ceil((Math.min(i,o)-c+$)/r)),y[2]=Math.min(n-1,Math.floor((Math.max(t,a)+c+$)/r)),y[3]=Math.min(n-1,Math.floor((Math.max(i,o)+c+$)/r)),c}function x(e,t,l,u,d,f){let p=g[e],m=g[e+1],h=g[e+2],_=g[e+3],v=g[e+4],y=g[e+5],b=g[e+6],x=g[e+7],S=g[e+8],C=g[e+9],w=g[e+10],T=y-p,E=b-m,D=T*T+E*E||1e-9;if(w===4)return;let O=w<=0,k=-w,A=w>=2,j=_>.008||S>.008;for(let e=u;e<=f;e++){let u=e*r-$;for(let f=l;f<=d;f++){let l=f*r-$,d=bv(((l-p)*T+(u-m)*E)/D,0,1),g=l-p-T*d,y=u-m-E*d,b=Math.sqrt(g*g+y*y);if(b>t)continue;let M=h+(x-h)*d;A?b*=.75+.5*s1(l*17+3,u*17):w===1&&(M*=.65+.9*s1(l*14+2,u*14+7));let N=e*n+f;if(j&&b<M+yv&&b-M<s[N]&&(s[N]=b-M),b<M){let e=b/M,t=_+(S-_)*d,n=(1-e*e)*Math.sqrt(1-e*e),r=t*(w===3?1-e**6:O?n+(Math.sqrt(1-e**4)-n)*k:Math.sqrt(1-e*e));if(r<=.002)continue;r>i[N]&&(i[N]=r,c[N]=+!!O),w!==3&&r>a[N]&&(a[N]=r)}else if(!O&&b<M+gv){let e=(b-M-.04)/.055,t=(v+(C-v)*d)*Math.exp(-e*e)*xv(M,M+.03,b);t>.01&&t>o[N]&&(o[N]=t)}}}}function S(e){for(let t=0;t<2;t++){let t=[e[0]];for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n];for(let e of[.25,.75])t.push([r[0]+(i[0]-r[0])*e,r[1]+(i[1]-r[1])*e,r[2]+(i[2]-r[2])*e])}t.push(e[e.length-1]),e=t}return e}function C(e,t,n){let r=S_(e,t),i=e.dig[t],a=e.gaping?e.half[t]:0,o=Math.min(1,a/.07);return n[0]=Math.hypot(w_(e,t),T_),n[1]=i*(.1+.9*r)*(.7+.3*o),n[2]=o,n}let w=[0,0,0],T=[0,0,0],E=[1e3,1e3,500,100,10,1e3,1e3,500,100,10,20];function D(e,t,i){let a=bv((t+$)/r,0,n-1.001),o=bv((i+$)/r,0,n-1.001),s=a|0,c=o|0,l=a-s,u=o-c,d=c*n+s;return(e[d]*(1-l)+e[d+1]*l)*(1-u)+(e[d+n]*(1-l)+e[d+n+1]*l)*u}return{N:n,depth:i,rim:o,edge:s,clean:c,cells:u,build:function(e){let{wounds:D,spec:O,les:k}=e;_=0;for(let e of D.arms()){let t=S(e);for(let e=1;e<t.length;e++){let n=t[e-1],r=t[e];v(n[0],n[1],.022+n[2],Math.min(.46,.03+2.3*n[2]),Math.min(1,n[2]/.03),r[0],r[1],.022+r[2],Math.min(.46,.03+2.3*r[2]),Math.min(1,r[2]/.03),1)}}for(let e of D.cuts){C(e,0,w);for(let t=+(e.points.length>1);t<e.points.length;t++){C(e,t,T);let[n,r]=e.points[Math.max(0,t-1)],[i,a]=e.points[t];(w[1]>.008||T[1]>.008)&&v(n,r,w[0],w[1],0,i,a,T[0],T[1],0,-Math.round((w[2]+T[2])*10)/20),w[0]=T[0],w[1]=T[1],w[2]=T[2]}}let A=(e,t,n,r,i,a)=>v(e,t,n,r,i,e,t,n,r,i,a);for(let e of D.holes)e.cut&&v(e.u,e.v,e.cut,e.tone,0,e.u+g_*e.tone,e.v,e.cut,e.tone,0,4);for(let e of D.pores)A(e.u,e.v,e.r*1.2,.24,.6,2);O.open&&k.orifice>0&&A(0,0,k.orifice*1.1,.6,.6,3),function(){m.fill(0);for(let e=0;e<_;e+=vv){let t=17;for(let n=0;n<vv;n++)t=Math.imul(t,31)+Math.round(g[e+n]*E[n])|0;b(e);for(let e=y[1]/_v|0;e<=(y[3]/_v|0);e++)for(let n=y[0]/_v|0;n<=(y[2]/_v|0);n++)m[e*f+n]+=t>>>0}let e=!1;for(let t=0;t<m.length;t++){if(h[t]=m[t]===p[t]?0:1,!h[t])continue;e=!0,p[t]=m[t];let r=t%f*_v,l=Math.min(n,r+_v);for(let e=(t/f|0)*_v,u=Math.min(n,e+_v);e<u;e++)i.fill(0,e*n+r,e*n+l),a.fill(0,e*n+r,e*n+l),o.fill(0,e*n+r,e*n+l),s.fill(10,e*n+r,e*n+l),c.fill(0,e*n+r,e*n+l)}if(!e)return;for(let e=0;e<_;e+=vv){let t=b(e),n=y[0],r=y[1],i=y[2],a=y[3];for(let o=r/_v|0;o<=(a/_v|0);o++)for(let s=n/_v|0;s<=(i/_v|0);s++)h[o*f+s]&&x(e,t,Math.max(n,s*_v),Math.max(r,o*_v),Math.min(i,s*_v+_v-1),Math.min(a,o*_v+_v-1))}let v=1.5*r;for(let e=0;e<h.length;e++){if(!h[e])continue;let r=Math.max(0,Math.floor(e%f*_v/3)-1),a=Math.min(t-1,Math.ceil((e%f+1)*_v/3)),c=Math.max(0,Math.floor((e/f|0)*_v/3)-1),u=Math.min(t-1,Math.ceil(((e/f|0)+1)*_v/3));for(let e=c;e<=u;e++)for(let c=r;c<=a;c++){let r=0;for(let t=e*3;!r&&t<=e*3+3;t++)for(let e=t*n+c*3,a=e+3;e<=a;e++)if(i[e]>0||o[e]>0||s[e]<v){r=1;break}l[e*t+c]=r}}u.length=0;for(let e=0;e<l.length;e++)l[e]&&u.push(e);d++}()},floor:function(e,t){if(!u.length)return 0;let i=bv((e+$)/r,0,n-1.001),o=(bv((t+$)/r,0,n-1.001)+.5|0)*n+(i+.5|0);return a[o]?Math.min(0,-D(a,e,t)):0},depthAt:(e,t)=>u.length?D(i,e,t):0,rimAt:(e,t)=>u.length?D(o,e,t):0,edgeAt:(e,t)=>u.length?D(s,e,t):10,get segments(){return{list:g,count:_,SEG:vv}},get version(){return d}}}var Cv=e=>Math.min(1,Math.max(0,e)),wv=(e,t,n)=>e+(t-e)*n;function Tv(e=47217){return()=>(e=e*16807%0x7fffffff)/0x7fffffff}function Ev(e,t){let n=(e-Math.round(e))*t;return Math.max(0,1-n*n)**2}function ey(e){let t=function(e,t){let n=Float32Array.from({length:e*e},()=>t()-.5);return(t,r)=>{let i=Math.floor(t),a=Math.floor(r),o=t-i,s=r-a;o*=o*(3-2*o),s*=s*(3-2*s);let c=(a&511)*e,l=(a+1&511)*e,u=i+1&511;return wv(wv(n[c+(i&511)],n[c+u],o),wv(n[l+(i&511)],n[l+u],o),s)}}(512,e),n=Float32Array.from({length:8192},()=>.1+.8*e()),r={hue:0,blush:0,patches:0,fine:0,furrow:0,net:0,d1:0,edge:0};return{noise:t,at:function(e,i){let a=t(e*.59,i*.59),o=t(e*2.1,i*2.1),s=t(e*4.3+9,i*4.3),c=t(e*14,i*14),l=e*2.75+i*1.52+.87*t(e*1.7,i*1.7)+.42*s+.07*c,u=e*2.12-i*2.92+.62*t(i*1.8+4,e*1.8)-.33*s+.055*c,d=Ev(l,6+2*o)*(.63+.82*s+.35*a)+Ev(u,7-2*a)*(.47+.7*o-.48*s)+Ev(2.3*u+c,6)*.12+Ev(1.9*l-c*.5,8)*.18,f=e*3.1+.9*t(e*2.3+17,i*2.3),p=i*3.1+.9*t(e*2.3,i*2.3+31),m=Math.floor(f),h=Math.floor(p),g=9,_=9;for(let e=h-1;e<=h+1;e++)for(let t=m-1;t<=m+1;t++){let r=((e&63)*64+(t&63))*2,i=t+n[r]-f,a=e+n[r+1]-p,o=i*i+a*a;o<g?(_=g,g=o):o<_&&(_=o)}return r.hue=a,r.blush=o,r.patches=s,r.fine=c,r.edge=Math.sqrt(_)-Math.sqrt(g),r.furrow=d,r.net=Cv(1-r.edge*7.5),r.d1=g,r},creases:function(e,r){let i=e*8.7+1.1*t(e*6.1+3,r*6.1),a=r*8.7+1.1*t(e*6.1,r*6.1+11),o=Math.floor(i),s=Math.floor(a),c=9,l=9;for(let e=s-1;e<=s+1;e++)for(let t=o-1;t<=o+1;t++){let r=((e+23&63)*64+(t+41&63))*2,o=t+n[r]-i,s=e+n[r+1]-a,u=o*o+s*s;u<c?(l=c,c=u):u<l&&(l=u)}return Cv(1-(Math.sqrt(l)-Math.sqrt(c))*4.2)}}}var ty=i_?384:500,ny=ty,ry=2*$/ny,iy=ry*ry,ay=1/30,oy=.011,sy=.0012,cy=10,ly=null,uy=22,dy=3,fy=.16,py=3.5,my=2.6,hy=.4,gy=.05,_y=.2,vy=.74,yy=.45,by=(e,t,n)=>Math.max(t,Math.min(n,e)),xy=(e,t,n)=>e.s[n]-t.out-t.lift;function Sy(e,t,n){let{p:r,n:i,e1:a,e2:o}=n;for(let n=0;n<e.n;n++){if(e.state[n]!==0)continue;let s=-xy(e,t,n),c=e.a[n],l=e.b[n],u=3*n;for(let t=0;t<3;t++)e.x[u+t]=e.prev[u+t]=r[t]+i[t]*s+a[t]*c+o[t]*l}}function Cy(e,t,n){e.state[t]===0&&(e.state[t]=1,e.inside[t]=+!!n,e.loose++,e.seated--,e.calm=0)}function wy(e,t){e.state[t]!==2&&(e.state[t]===0?e.seated--:e.loose--,e.state[t]=2,e.split=!0,e.stamp++,e.calm=0)}function Ty(e,t){if(e.live[t]){e.live[t]=0,e.broken++,e.split=!0,e.stamp++,e.calm=0;for(let n of[e.i[t],e.j[t]])e.lost[n]++,e.torn[n]=Math.min(1,2.6*e.lost[n]/Math.max(1,e.ties[n]))}}function Ey(e,t,n,r,i){for(let a=0;a<e.n;a++){if(e.state[a]!==1||!i(a))continue;let o=3*a;e.x[o]+=t,e.x[o+1]+=n,e.x[o+2]+=r,e.prev[o]+=t,e.prev[o+1]+=n,e.prev[o+2]+=r}}var e2=(e,t,n)=>{let{e1:r,e2:i}=t.frame;return(r[0]*e.a[n]+i[0]*e.b[n])*t.lay.x+(r[2]*e.a[n]+i[2]*e.b[n])*t.lay.z};function t2(e,t,n,r=0,i=0){let{contact:a,grid:o}=n,[s,,c]=t.frame.p,l=o.height(s,c)+1,u=(e,t)=>Math.min(a.solidAt(e,t),l),d=r,f=i;Math.hypot(d,f)<1e-4&&(d=u(s+.12,c)-u(s-.12,c),f=u(s,c+.12)-u(s,c-.12)),Math.hypot(d,f)<1e-4&&(d=Math.cos(t.lean),f=Math.sin(t.lean));let p=Math.hypot(d,f);t.lay={x:d/p,z:f/p,t:0},e.bent.fill(0)}var n2=[0,0,0];function r2(e,t,n,r,i,a){let{p:o}=t.frame,{x:s,z:c,t:l}=t.lay,u=l*Math.PI/2,d=Math.cos(u),f=Math.sin(u),p=e2(e,t,r),{e1:m,e2:h}=t.frame,g=m[0]*e.a[r]+h[0]*e.b[r]-s*p,_=m[2]*e.a[r]+h[2]*e.b[r]-c*p,v=i*f+p*d;a[0]=o[0]+s*v+g,a[2]=o[2]+c*v+_;let y=n.grid.height(a[0],a[2]);a[1]=(o[1]+i)*(1-l)+(y-e.sunk[r]+Math.max(.8*e.rp,t.r0-p))*l}var i2=.55;function a2(e,t){let n=t[0],r=n*8192+t.length,i=e.mark[n];if(i!==r){if(i){let t=4*Math.floor(i/8192);for(let r=0;r<4;r++)e.turn[4*n+r]=e.turn[t+r]}else e.turn.set([1,0,0,0],4*n);for(let n of t)if(e.mark[n]=r,!i)for(let t=0;t<3;t++)e.shape[3*n+t]=e.cast[3*n+t]=e.x[3*n+t]}}function o2(e,t,n){let r=3*t,i=e.x,a=i[r]-n.x,o=i[r+1]-n.y,s=i[r+2]-n.z,c=Math.max(0,a*n.ax+o*n.ay+s*n.az),l=a-n.ax*c,u=o-n.ay*c,d=s-n.az*c,f=Math.hypot(l,u,d),p=n.r+e.rp;if(f>=p||f<1e-5)return!1;let m=.7*(p-f)/f;return i[r]+=l*m,i[r+1]+=u*m,i[r+2]+=d*m,e.torn[t]=Math.max(e.torn[t],.35),!0}var s2=14,c2=.68,l2=.5,u2=.9,d2=4,f2=(e,t,n)=>Math.max(t,Math.min(n,e)),p2=(e,t,n)=>{let r=f2((n-e)/(t-e),0,1);return r*r*(3-2*r)},m2=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n);function h2(e,t){let n=1+.14*(s1(t*9+e.seed,e.seed*3)-.5);return e.pale?(.95-.34*t)*(1-.3*p2(.6,1,t))*(1+.3*(s1(t*6+e.seed,e.seed)-.5)):e.old?.94*(1-.18*t-.18*p2(.78,1,t))*n:(.94-.14*t)*(1-.36*p2(.55,1,t))*n}function g2(e,t,n){return n?m2([.87,.57,.22],[.93,.7,.38],p2(0,.3,t)):e?m2([.028,.014,.006],[.17,.08,.022],p2(.25,.95,t)):m2(m2(m2([.045,.021,.008],[.4,.2,.048],p2(.08,.27,t)),[.66,.47,.19],p2(.24,.42,t)),[.83,.74,.5],p2(.42,.7,t))}function _2(e,t,n,r,i=0,a=null){let o=i%0x7ffffffe+7919,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<4;e++)s();let c=0,l=e=>({id:c++,pore:e,from:0,n:s2,seated:!1,gone:!1,stamp:0,list:[],cx:0,cz:0,slit:null,holes:0,shown:new Float32Array(9),x:new Float32Array(s2*3),flat:new Float32Array(s2),radius:new Float32Array(s2)}),u=[`slow`,`pop`,`slow`,`stubborn`,`pop`,`slow`,`pop`,`stubborn`,`slow`,`pop`,`slow`,`stubborn`,`pop`,`slow`],d=[`level`,`round`,`flat`,`level`,`flat`,`round`,`round`,`flat`,`level`,`round`,`flat`,`level`,`round`,`flat`],f=[],p=[];function m(e,t,n,r){let i=u[f.length%u.length],a=d[f.length%d.length],o=i===`stubborn`?s()<.7:s()<.22,c=(o?.28+.32*s():.62+.75*s())*(.55+2.6*n),p={u:e,v:t,r0:n,r:n,kind:i,old:o,length:c,face:a,hold:i===`pop`?.17+.08*s():i===`slow`?.27+.12*s():.58+.08*s(),lift:((a===`round`?-.3:a===`flat`?-.65:-.34)-.06*s())*n,lean:s()*6.2832,curl:.5+1.3*s(),seed:s()*50,out:0,speed:0,broke:!1,loose:!1,free:!1,depth:.4,stamp:0,mouth:n,stretched:0,lifted:0,hollow:f2(.2+2.4*n,.36,.7),lip:1,step:c/(s2-1),hidden:!1,gape:1,pale:!1,socket:0,goal:0,torn:!1,span:0,tear:0,girth:0,widest:0,settle:0,nick:!1,nicked:!1,plug:null,body:null,pieces:[],placed:!1,cx:0,cz:0,reach:n,frame:{p:[0,0,0],n:[0,1,0],e1:[1,0,0],e2:[0,0,1]},get x(){return this.body.x},get flat(){return this.body.flat},get radius(){return this.body.radius},get gone(){return this.free&&this.body.gone}};r&&(Object.assign(p,r),p.step=p.length/(s2-1)),p.plug=function(e,t,n,r){let i=by(e.r0/3,.04,.062),a={round:.62,level:.3,flat:.1}[e.face]*e.r0,o=.7*e.r0*t(e,1),s=-a+.45*i,c=e.length+o-.45*i,l=Math.max(4,Math.round((c-s)/(.86*i))+1),u=[];for(let n=0;n<l;n++){let r=s+(c-s)*n/(l-1),d=by(r/e.length,0,1),f=e.r0*t(e,d);r<0&&e.face!==`flat`&&(f*=Math.sqrt(Math.max(.12,1-(r/a)**2*(e.face===`round`?.9:.5)))),r>e.length&&(f*=Math.sqrt(Math.max(.1,1-((r-e.length)/o)**2)));let p=Math.max(0,f-.62*i),m=Math.ceil(p/(.866*i))+1,h=u.length;for(let e=-m;e<=m;e++){let t=(e&1?.5:0)+(n&1?.25:-.25);for(let a=-m-1;a<=m+1;a++){let o=(a+t)*i,s=(e+(n&1?.17:-.17))*.866*i;Math.hypot(o,s)<=p+.12*i&&u.push([r,o,s,f])}}u.length===h&&u.push([r,0,0,f])}let d=u.length,f={n:d,d:i,rp:i/2,layers:a,s:new Float32Array(d),a:new Float32Array(d),b:new Float32Array(d),slice:new Uint8Array(d),x:new Float32Array(3*d),prev:new Float32Array(3*d),state:new Uint8Array(d),inside:new Uint8Array(d),color:new Float32Array(3*d),torn:new Float32Array(d),across:new Float32Array(d).fill(1),open:new Float32Array(d),bent:new Float32Array(3*d),held:new Uint8Array(d),shape:new Float32Array(3*d),cast:new Float32Array(3*d),turn:new Float32Array(4*d),mark:new Int32Array(d),bodies:[],sunk:new Float32Array(d),squash:new Float32Array(d),ties:new Uint8Array(d),lost:new Uint8Array(d),comp:new Int32Array(d),owner:new Int32Array(d).fill(-1),perSlice:new Uint16Array(14),broken:0,split:!0,stamp:0,calm:0,loose:0,seated:d},p=e.length/13;for(let t=0;t<d;t++){let[a,o,s,c]=u[t],l=.17*i;f.s[t]=a+(r()-.5)*l,f.a[t]=o+(r()-.5)*l,f.b[t]=s+(r()-.5)*l,f.slice[t]=by(Math.round(a/p),0,13),f.perSlice[f.slice[t]]++;let d=n(e,by(a/e.length,0,1)),m=by(Math.hypot(o,s)/(c||1),0,1),h=+(a<.6*i&&!e.pale),g=h?.68+.4*m*m:1,_=.86+.28*s1(f.a[t]*31+e.seed,(f.s[t]+f.b[t])*29);f.color[3*t]=d[0]*g*_+.04*h*m**4,f.color[3*t+1]=d[1]*g*_+.018*h*m**4,f.color[3*t+2]=d[2]*g*_+.004*h*m**4}let m=[],h=(1.68*i)**2;for(let e=0;e<d;e++)for(let t=e+1;t<d;t++){let n=(f.s[e]-f.s[t])**2+(f.a[e]-f.a[t])**2+(f.b[e]-f.b[t])**2;n<h&&m.push([e,t,Math.sqrt(n)])}m.sort((e,t)=>f.s[t[0]]+f.s[t[1]]-f.s[e[0]]-f.s[e[1]]);let g=m.length;f.m=g,f.i=new Int32Array(g),f.j=new Int32Array(g),f.rest=new Float32Array(g),f.born=new Float32Array(g),f.limit=new Float32Array(g),f.live=new Uint8Array(g).fill(1);let _=e.pale?1.9:e.old?1.2:e.kind===`slow`?1.7:1.45;for(let t=0;t<g;t++){let[n,r,i]=m[t];f.i[t]=n,f.j[t]=r,f.rest[t]=f.born[t]=i;let a=s1((f.a[n]+f.a[r])*9+e.seed,(f.s[n]+f.s[r])*8+(f.b[n]+f.b[r])*6);f.limit[t]=_*(.45+1.15*a)*(f.s[n]<.18*e.length?.8:1),f.ties[n]++,f.ties[r]++}return f}(p,h2,(e,t)=>g2(e.old,t,e.pale),s),p.anchored=new Uint8Array(p.plug.n),p.meshed=new Float32Array(3*p.plug.n),p.body=l(p),p.body.seated=!0,p.pieces=[p.body],f.push(p)}a?m(0,0,a.r,{kind:`slow`,old:!1,face:`round`,hold:.3,lift:-.62*a.r,length:a.length,hollow:.55,pale:!0,hidden:!0,gape:.35,span:2.4*a.r}):m(.02,0,.19+.03*s());for(let e=0;!a&&f.length<14&&e<900;e++){let e=s()*6.2832,t=.55+2.3*Math.sqrt(s()),n=t*Math.cos(e),r=t*Math.sin(e),i=.065+.15*s()**1.7;f.some(e=>Math.hypot(e.u-n,e.v-r)<e.r0+i+.34)||m(n,r,i)}let h=[0,0,0],g=[0,0,0],_=[0,0,0],v=[0,0,0];function y(t,n){let r=Math.max(.08,t.r);e.sample(t.u,t.v,n.p),e.sample(t.u+r,t.v,g),e.sample(t.u-r,t.v,_);let i=g[0]-_[0],a=g[1]-_[1],o=g[2]-_[2];e.sample(t.u,t.v+r,g),e.sample(t.u,t.v-r,_);let s=g[0]-_[0],c=g[1]-_[1],l=g[2]-_[2],u=c*o-l*a,d=l*i-s*o,f=s*a-c*i,p=1/(Math.hypot(u,d,f)||1);return n.n[0]=u*p,n.n[1]=d*p,n.n[2]=f*p,n}function b(e){let t=y(e,e.frame),[n,r,i]=t.n,a=1-n*n,o=-n*r,s=-n*i,c=1/(Math.hypot(a,o,s)||1);return a*=c,o*=c,s*=c,t.e1[0]=a,t.e1[1]=o,t.e1[2]=s,t.e2[0]=o*i-s*r,t.e2[1]=s*n-a*i,t.e2[2]=a*r-o*n,t}function x(e,t,r){if(!n.down)return 0;let i=t-n.x,a=r-n.z;if(n.type===`loop`){let t=Math.hypot(i,a),r=f2(n.reaction/1.1,0,1),o=r*(1-p2(x1.R-.55,x1.R-.2,t))*(1-.1*(t/x1.R)**2),s=e.broke||e.loose?.85*r*(1-p2(.3,.6,Math.abs(t-x1.R))):0;return Math.max(o,s)}if(n.type===`fingers`){let[e,i]=C1(n.yaw||0,t-n.x,r-n.z),a=1-p2(n.gap/2+.25,n.gap/2+.75,Math.abs(e));return .76*f2(n.reaction/3.4,0,1)*a*(1-p2(.9,1.8,Math.abs(i)))*p2(4.6,2.8,n.gap)}return 0}let S=e=>n.down&&Math.hypot(n.x-e.cx,n.z-e.cz)<e.reach+2.4,C=e=>t=>e.anchored[t]===1,w=[0,0,0];function T(e){let t=e.plug,n=e.frame;w[0]=n.p[0],w[1]=n.p[1],w[2]=n.p[2],b(e),e.placed&&t.loose&&!e.free&&Ey(t,n.p[0]-w[0],n.p[1]-w[1],n.p[2]-w[2],C(e)),e.placed=!0}function E(r,i){let a=r.plug;if(T(r),r.hidden){Sy(a,r,r.frame);return}r.gape<1&&!r.nicked&&(r.gape=Math.min(1,r.gape+i*3),r.stamp++),e.sample(r.u,r.v,h);let o=x(r,h[0],h[2]);r.socket&&r.tear<1&&o>.15&&D(r,Math.min(1,r.tear+i*(o-.15)*1.25)),r.nicked&&o>r.hold&&(r.nicked=!1,r.torn=!0,r.goal=r.socket=r.r0*1.6,D(r,.45));let s=r.broke&&r.kind===`pop`?r.hold*.3:r.hold,c=0,l=n.down&&n.type===`fingers`&&function(e){let n=e.frame.p,r=e.r0,i=n[1]+e.out+e.lift+.12;return[[0,0],[r,0],[-r,0],[0,r],[0,-r]].some(([e,r])=>t.solidAt(n[0]+e,n[2]+r)<i)}(r);o>s&&!l&&(r.broke=!0,c=r.kind===`pop`?3.2:(o-s*.8)*(r.pale?.75:r.kind===`slow`?.9:.7)),r.speed+=(c-r.speed)*(1-Math.exp(-i*14));let u=r.socket?(.1+r.tear)*r.length:1/0;if(r.speed>.002){let e=Math.max(r.out,Math.min(r.length-r.lift,u,r.out+i*r.speed)),t=e-r.out,n=r.frame.n;r.out=e,t>0&&(Ey(a,n[0]*t,n[1]*t,n[2]*t,C(r)),a.calm=0)}if(r.out+r.lift>=r.length*(r.old?.93:.82)){r.girth=0,Sy(a,r,r.frame),function(e){let t=e.plug;e.free=!0,e.r=Math.max(e.r0*c2,Math.min(e.r0,e.mouth));let n=(e.kind===`pop`?6:1)/180,r=e.frame.n;for(let i=0;i<t.n;i++){if(t.state[i]===2||!(t.state[i]===0||e.anchored[i]))continue;let a=xy(t,e,i)>-t.rp;t.state[i]===0?Cy(t,i,a):t.inside[i]=+!!a;let o=3*i;t.prev[o]=t.x[o]-(r[0]+Math.cos(e.lean)*.35)*n,t.prev[o+1]=t.x[o+1]-r[1]*n,t.prev[o+2]=t.x[o+2]-(r[2]+Math.sin(e.lean)*.35)*n}e.anchored.fill(0),e.body.seated=!1,t.split=!0,t.calm=0,e.stamp++}(r);return}Sy(a,r,r.frame),function(e){let t=e.plug;if(!e.hidden&&(S(e)||e.out>.02))for(let n=0;n<t.n;n++)t.state[n]===0&&xy(t,e,n)<-t.rp&&Cy(t,n,!1)}(r);let d=r.out+r.lift,f=f2(d/r.length,0,1),p=r.r0*h2(r,f),m=Math.min(r.r,.96*p);r.stretched=Math.max(r.stretched,m),r.mouth=Math.max(m,u2*r.stretched)*r.gape,r.lifted=p2(0,.18,r.out-r.body.from*r.step),r.socket&&(r.girth=p*p2(-.06,.1,d),r.widest=Math.max(r.widest,r.girth))}function D(e,t){e.tear=t,e.stamp++,e.body.stamp++,e.plug.stamp++}let O=null,k=e=>!e.hidden&&!e.free&&Math.hypot(e.u-v[0],e.v-v[2])<e.r+.1;function A(e,t,n,r,i,a,o){let s=e.body,c=s.x[0],l=s.x[2],u=f2(((c-t)*r+(l-n)*i)/a,0,1);if(Math.hypot(t+r*u-c,n+i*u-l)>.8*s.radius[0])return!1;let d=Math.min(s.x[1]+.3*s.radius[0]-o,.6*(s2-1)*e.step);if(d<.06)return!1;let f=Math.sqrt(a);return s.slit||(s.slit={x:r/f,z:i/f,deep:0},e.hidden&&(e.nick=!0),e.loose=!0,e.hold*=.6),d>s.slit.deep+.01&&(s.slit.deep=d,s.stamp++,e.stamp++),!0}function j(e,t,n,r,i,a,o){let s=e.plug,c=Math.sqrt(a),l=s.x,u=e.body.seated?e.body.slit?.deep??0:0,d=e=>((l[3*e]-t)*i-(l[3*e+2]-n)*r)/c,f=0;for(let p=0;p<s.m;p++){if(!s.live[p])continue;let m=s.i[p],h=s.j[p];if(s.state[m]===2||s.state[h]===2)continue;if(s.state[m]===0||s.state[h]===0||e.anchored[m]||e.anchored[h]){if(Math.max(s.s[m],s.s[h])>u)continue}else if(Math.max(l[3*m+1],l[3*h+1])<o-s.rp)continue;let g=d(m),_=d(h);if(g*_>=0)continue;let v=g/(g-_),y=((l[3*m]+(l[3*h]-l[3*m])*v-t)*r+(l[3*m+2]+(l[3*h+2]-l[3*m+2])*v-n)*i)/a;if(!(y*c<-.18||y*c>c+.03)){Ty(s,p),f++;for(let[t,n]of[[m,g],[h,_]]){if(s.open[t])continue;s.open[t]=1,s.across[t]=n/e.r0,s.torn[t]=Math.max(s.torn[t],.45);let a=Math.sign(n)*.22*s.d,o=i/c*a,l=-r/c*a;if(s.state[t]===0){let{e1:n,e2:r}=e.frame;s.a[t]+=o*n[0]+l*n[2],s.b[t]+=o*r[0]+l*r[2]}else s.x[3*t]+=o,s.x[3*t+2]+=l,s.prev[3*t]+=o,s.prev[3*t+2]+=l}}}return f}function M(i){if(n.type!==`gauze`||!n.down||i.hidden||!S(i))return;let a=i.plug,o=new Set;for(let n=0;n<a.n;n++){if(a.state[n]===2||a.state[n]===0&&i.out<=.1)continue;let r=a.x[3*n],s=a.x[3*n+1],c=a.x[3*n+2];t.solidAt(r,c)>s+a.rp+.03||s<e.height(r,c)-.4*a.rp||o.add(n)}if(!o.size)return;for(let e of i.pieces)if(!e.seated&&e.list.some(e=>o.has(e)))for(let t of e.list)o.add(t);let s=(.006+.3*i.r0**2)*7/a.n,c=0,l=0,u=0,d=0,f=()=>{c&&r.deposit(l/c-n.x,u/c-n.z,s*c,0,d>c/2?1:.45),c=l=u=d=0};for(let e of o)c++,l+=a.x[3*e],u+=a.x[3*e+2],!i.pale&&(a.slice[e]<3||i.old)&&d++,wy(a,e),c===24&&f();f()}let N=new Float64Array(s2*4),P=new Uint16Array(s2);function F(e,t){let n=e.plug;N.fill(0),P.fill(0);let r=0,i=0;for(let e of t.list){let t=n.slice[e];P[t]++;for(let r=0;r<3;r++)N[4*t+r]+=n.x[3*e+r];N[4*t+3]+=n.squash[e],r+=n.x[3*e],i+=n.x[3*e+2]}t.cx=r/t.list.length,t.cz=i/t.list.length;let a=0,o=s2-1;for(;a<o&&!P[a];)a++;for(;o>a&&!P[o];)o--;t.from=a,t.n=o-a+1;for(let r=a,i=a;r<=o;r++){let o=3*(r-a);if(P[r]){for(let e=0;e<3;e++)t.x[o+e]=N[4*r+e]/P[r];t.flat[r-a]=Math.min(.85,N[4*r+3]/P[r]),i=r}else{let e=r;for(;!P[e];)e++;let n=(r-i)/(e-i);for(let r=0;r<3;r++)t.x[o+r]=t.x[3*(i-a)+r]*(1-n)+N[4*e+r]/P[e]*n;t.flat[r-a]=0}t.radius[r-a]=e.r0*h2(e,r/(s2-1))*(P[r]?f2(Math.sqrt(P[r]/(n.perSlice[r]||1)),.45,1):.45)}}let I=!1;function L(e){let t=e.plug,n=t.split;if(n&&function(e){let t=e.plug,n=function(e){let t=e.comp;for(let n=0;n<e.n;n++)t[n]=n;let n=e=>{for(;t[e]!==e;)e=t[e]=t[t[e]];return e};for(let r=0;r<e.m;r++){if(!e.live[r]||e.state[e.i[r]]===2||e.state[e.j[r]]===2)continue;let i=n(e.i[r]),a=n(e.j[r]);i!==a&&(t[i]=a)}let r=new Map;for(let i=0;i<e.n;i++){if(e.state[i]===2)continue;let a=n(i),o=r.get(a);t[i]=a,o?o.push(i):r.set(a,[i])}return[...r.values()]}(t);t.split=!1;let r=null,i=-1/0;if(!e.free)for(let e of n)for(let n of e)t.state[n]===0&&t.s[n]>i&&(i=t.s[n],r=e);let a=new Map(e.pieces.map(e=>[e.id,e])),o=e=>{let n=new Map;for(let r of e)a.has(t.owner[r])&&n.set(t.owner[r],(n.get(t.owner[r])??0)+1);return[...n].sort((e,t)=>t[1]-e[1])};n.sort((e,t)=>(t===r)-(e===r)||t.length-e.length);let s=new Set,c=[];e.anchored.fill(0),t.bodies.length=0;for(let i of n){if(i!==r)a2(t,i),t.bodies.push(i);else for(let e of i)t.mark[e]=0;let n=c.length===0;if(i!==r)for(let n of i)Cy(t,n,!e.free&&xy(t,e,n)>-t.rp);else for(let t of i)e.anchored[t]=1;if(!n&&i.length<d2){for(let e of i)t.owner[e]=-1;continue}let u=n?e.body:null;if(!u){for(let[t]of o(i))if(!s.has(t)&&a.get(t)!==e.body){u=a.get(t);break}}u??=l(e),s.add(u.id),u.list=i,u.seated=i===r,u.gone=!1,u.stamp++;for(let e of i)t.owner[e]=u.id;F(e,u),c.push(u)}let u=e.pieces.filter(n=>n!==e.body&&!s.has(n.id)&&!n.gone&&n.list.some(e=>t.state[e]===2));for(let e of u)e.gone=!0,e.stamp++;c.length||(e.body.gone=!0,e.body.list=[],e.body.stamp++,c.push(e.body)),e.pieces=[...c,...u],e.stamp++,I=!0}(e),!function(e){let t=e.plug.x,n=e.meshed,r=!1;for(let e=0;e<t.length&&!r;e++)r=Math.abs(t[e]-n[e])>.002;return r&&n.set(t),r}(e)&&!n)return;for(let t of e.pieces){if(t.gone||!t.list.length)continue;F(e,t),t.stamp++;let n=[0,t.n>>1,t.n-1];for(let e=0;e<3;e++)for(let r=0;r<3;r++)t.shown[3*e+r]=t.x[3*n[e]+r]}t.stamp++,e.stamp++;let r=0,i=0,a=0,o=0;for(let e=0;e<t.n;e++)t.state[e]!==2&&(r+=t.x[3*e],i+=t.x[3*e+2],a++);if(!a)e.reach=0;else{e.cx=r/a,e.cz=i/a;for(let n=0;n<t.n;n++)t.state[n]!==2&&(o=Math.max(o,Math.hypot(t.x[3*n]-e.cx,t.x[3*n+2]-e.cz)));e.reach=o}}let R={grid:e,contact:t,tool:n,before:new Float32Array(3),head:new Int32Array(1),next:new Int32Array(1),col:new Float32Array(8)},ee=m_.axis,te=0;function z(t,r,i,a){let o=t.plug;if(!o.loose)return;let s=O?.body===o;if(o.calm>20&&!function(e){if(!n.down)return!1;let t=Math.hypot(n.x-e.cx,n.z-e.cz);return n.type===`loop`?Math.abs(t-x1.R)<e.reach+.5:t<e.reach+(n.type===`fingers`?n.gap/2+2:1)}(t)&&!s){if(te%2)return;let n=e.height(t.cx,t.cz);Math.abs(n-t.ground)>.015&&(o.calm=0),t.ground=n;for(let t=0;t<o.n;t++)if(!(o.state[t]!==1||o.inside[t])&&o.x[3*t+1]<e.height(o.x[3*t],o.x[3*t+2])-o.sunk[t]-.02){o.calm=0;break}}else t.free&&te%3==0&&b(t),R.c=t,R.f=t.frame,R.vx=i,R.vz=a,R.pins=O?.list?O:null,R.attached=C(t),R.rise=t.kind===`pop`?3:1.4,R.needle=n.type===`needle`&&n.down?{x:n.x,y:n.y,z:n.z,ax:ee[0],ay:ee[1],az:ee[2],r:.045}:null,o.calm=function(e,t,n){if(!e.loose)return 0;let{c:r,f:i,grid:a,contact:o,tool:s,vx:c,vz:l,pins:u,attached:d}=t,{x:f,prev:p,state:m,rp:h,held:g,bent:_}=e,{p:v,n:y,e1:b,e2:x}=i,S=e.n,C=uy*n*n;t.before.length<3*S&&(t.before=new Float32Array(3*S));let w=t.before;w.set(f);for(let r=0;r<S;r++){if(m[r]!==1)continue;let i=3*r,a=(f[i]-p[i])*.83,o=(f[i+1]-p[i+1])*.83,s=(f[i+2]-p[i+2])*.83;if(p[i]=f[i],p[i+1]=f[i+1],p[i+2]=f[i+2],f[i]+=a,f[i+1]+=o-(d(r)?0:C),f[i+2]+=s,e.inside[r])for(let e=0;e<3;e++)f[i+e]+=y[e]*t.rise*n}let T=u&&u.body===e?u:null,E=()=>{if(T)for(let e=0;e<T.list.length;e++){let t=T.list[e];if(m[t]===1)for(let n=0;n<3;n++)f[3*t+n]=T.to[3*e+n]}},D=new Uint8Array(S);for(let e=0;e<S;e++)D[e]=m[e]===1?0:1;if(T)for(let e of T.list)D[e]=1;E();let{i:O,j:k,rest:A,born:j,limit:M,live:N,m:P,squash:F}=e;for(let e=0;e<dy;e++)for(let e=0;e<P;e++){if(!N[e])continue;let t=O[e],n=k[e],r=+!D[t],i=+!D[n];if(!(r+i)||m[t]===2||m[n]===2)continue;let a=3*t,o=3*n,s=f[o]-f[a],c=f[o+1]-f[a+1],l=f[o+2]-f[a+2],u=Math.sqrt(s*s+c*c+l*l)||1e-6,d=.85*(u-A[e])/u/(r+i);f[a]+=s*d*r,f[a+1]+=c*d*r,f[a+2]+=l*d*r,f[o]-=s*d*i,f[o+1]-=c*d*i,f[o+2]-=l*d*i}let I=n=>!r.free&&xy(e,r,n)>-r.r0&&!(xy(e,r,n)<0&&t.contact.solidAt(f[3*n],f[3*n+2])<f[3*n+1]+e.d&&Math.hypot(t.vx,t.vz)>.5);for(let n=0;n<P;n++){if(!N[n])continue;let r=O[n],i=k[n];if(m[r]===2||m[i]===2||m[r]!==1&&m[i]!==1||!t.needle&&I(r)&&I(i))continue;let a=3*r,o=3*i,s=Math.sqrt((f[o]-f[a])**2+(f[o+1]-f[a+1])**2+(f[o+2]-f[a+2])**2),c=g[r]||g[i],l=c?.09:fy,u=c?M[n]*by(1.65-t.tool.force,.65,1.2):M[n];s>j[n]*(1+u)+.35*e.d||c&&M[n]<my*(Math.min(.62*t.tool.force,Math.max(F[r],F[i]))-.2)*t.tool.force?Ty(e,n):s>A[n]*(1+l)?(A[n]+=(s/(1+l)-A[n])*.5,A[n]>j[n]*(1+u)&&Ty(e,n)):s<A[n]*(1-l)&&(A[n]=Math.max(.72*j[n],Math.min(j[n],vy*e.d),A[n]+(s/(1-l)-A[n])*.5))}e.broken&&function(e,t,n){let{x:r,prev:i,state:a,comp:o,d:s}=e,c=.7*s,l=[1e9,1e9,1e9],u=[-1e9,-1e9,-1e9];for(let t=0;t<e.n;t++)if(!(a[t]===2||n[t]))for(let e=0;e<3;e++){let n=r[3*t+e];n<l[e]&&(l[e]=n),n>u[e]&&(u[e]=n)}if(l[0]>u[0])return;let d=c,f,p,m;for(;f=Math.floor((u[0]-l[0])/d)+3,p=Math.floor((u[1]-l[1])/d)+3,m=Math.floor((u[2]-l[2])/d)+3,!(f*p*m<=15e4);)d*=1.3;let h=f*p*m,g=f*p;t.head.length<h&&(t.head=new Int32Array(Math.ceil(1.5*h))),t.next.length<e.n&&(t.next=new Int32Array(e.n));let _=t.head,v=t.next;_.fill(-1,0,h);let y=e=>{let t=Math.floor((r[3*e]-l[0])/d)+1,n=Math.floor((r[3*e+1]-l[1])/d)+1,i=Math.floor((r[3*e+2]-l[2])/d)+1;return t<0||n<0||i<0||t>=f||n>=p||i>=m?-1:i*g+n*f+t},b=(e,t)=>{v[e]=_[t],_[t]=e};for(let t=0;t<e.n;t++)if(a[t]!==2&&n[t]){let e=y(t);e>=0&&b(t,e)}let x=[];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)x.push(e*g+t*f+n);for(let t=0;t<e.n;t++){if(a[t]===2||n[t])continue;let e=y(t);if(e<0)continue;let s=3*t;for(let a=0;a<27;a++){let l=e+x[a];if(!(l<0||l>=h))for(let e=_[l];e>=0;e=v[e]){if(o[e]===o[t])continue;let a=3*e,l=r[s]-r[a],u=r[s+1]-r[a+1],d=r[s+2]-r[a+2],f=l*l+u*u+d*d;if(f>=c*c||f<1e-10)continue;let p=Math.sqrt(f),m=.5*(c-p)/p,h=+!n[e];r[s]+=l*m,r[s+1]+=u*m,r[s+2]+=d*m,i[s]+=l*m,i[s+1]+=u*m,i[s+2]+=d*m,h&&(r[a]-=l*m,r[a+1]-=u*m,r[a+2]-=d*m,i[a]-=l*m,i[a+1]-=u*m,i[a+2]-=d*m)}}b(t,e)}}(e,t,D),function(e,t,n){let{x:r,state:i,shape:a,cast:o,turn:s,held:c}=e;for(let e of t){let t=0,l=0,u=0,d=0,f=0,p=0,m=0;for(let n of e)i[n]===1&&(t+=r[3*n],l+=r[3*n+1],u+=r[3*n+2],d+=a[3*n],f+=a[3*n+1],p+=a[3*n+2],m++);if(m<4)continue;t/=m,l/=m,u/=m,d/=m,f/=m,p/=m;let h=0,g=0,_=0,v=0,y=0,b=0,x=0,S=0,C=0;for(let n of e){if(i[n]!==1)continue;let e=r[3*n]-t,o=r[3*n+1]-l,s=r[3*n+2]-u,c=a[3*n]-d,m=a[3*n+1]-f,w=a[3*n+2]-p;h+=e*c,g+=e*m,_+=e*w,v+=o*c,y+=o*m,b+=o*w,x+=s*c,S+=s*m,C+=s*w}let w=4*e[0],T=s[w],E=s[w+1],D=s[w+2],O=s[w+3],k,A,j,M,N,P,F,I,L,R=()=>{k=1-2*(D*D+O*O),A=2*(E*D-T*O),j=2*(E*O+T*D),M=2*(E*D+T*O),N=1-2*(E*E+O*O),P=2*(D*O-T*E),F=2*(E*O-T*D),I=2*(D*O+T*E),L=1-2*(E*E+D*D)};for(let e=0;e<4;e++){R();let e=1/(Math.abs(k*h+M*v+F*x+A*g+N*y+I*S+j*_+P*b+L*C)+1e-12),t=(M*x-F*v+N*S-I*y+P*C-L*b)*e,n=(F*h-k*x+I*g-A*S+L*_-j*C)*e,r=(k*v-M*h+A*y-N*g+j*b-P*_)*e,i=Math.hypot(t,n,r);if(i<1e-6)break;let a=Math.sin(i/2)/i,o=Math.cos(i/2),s=t*a,c=n*a,l=r*a,u=o*T-s*E-c*D-l*O,d=o*E+s*T+c*O-l*D,f=o*D-s*O+c*T+l*E,p=o*O+s*D-c*E+l*T,m=Math.hypot(u,d,f,p);T=u/m,E=d/m,D=f/m,O=p/m}s[w]=T,s[w+1]=E,s[w+2]=D,s[w+3]=O,R();for(let s of e){if(i[s]!==1)continue;let e=a[3*s]-d,m=a[3*s+1]-f,h=a[3*s+2]-p,g=t+k*e+A*m+j*h-r[3*s],_=l+M*e+N*m+P*h-r[3*s+1],v=u+F*e+I*m+L*h-r[3*s+2];if(c[s]){a[3*s]-=.6*(k*g+M*_+F*v),a[3*s+1]-=.6*(A*g+N*_+I*v),a[3*s+2]-=.6*(j*g+P*_+L*v);let e=a[3*s]-o[3*s],t=a[3*s+1]-o[3*s+1],r=a[3*s+2]-o[3*s+2],i=Math.hypot(e,t,r);if(i>n)for(let e=0;e<3;e++)a[3*s+e]=o[3*s+e]+(a[3*s+e]-o[3*s+e])*n/i}else r[3*s]+=g*i2,r[3*s+1]+=_*i2,r[3*s+2]+=v*i2}}}(e,e.bodies,_y*r.r0);let L=s.down&&(s.type===`loop`||s.type===`fingers`),R=r.r0*1.02;g.fill(0),!r.free&&r.lay&&(r.lay.t=Math.min(1,r.lay.t+n*5));let ee=!r.free&&!r.lay&&r.out+r.lift>1.3*r.r0,te=!r.free&&r.lay?.t>=1;(function(e,t,n,r,i){let{grid:a,contact:o,tool:s,vx:c,vz:l}=t,{x:u,prev:d,state:f,inside:p,rp:m,held:h,squash:g,sunk:_}=e,v=e.n,y=5*m,b=e=>f[e]!==1||p[e]||i?.(e),x=e=>{_[e]=Math.max(0,_[e]-2.5*n)};if(!r){for(let e=0;e<v;e++)f[e]===1&&_[e]>0&&x(e);return}let S=1e9,C=1e9,w=-1e9,T=-1e9;for(let e=0;e<v;e++){if(b(e))continue;let t=u[3*e],n=u[3*e+2];t<S&&(S=t),t>w&&(w=t),n<C&&(C=n),n>T&&(T=n)}if(S>w)return;let E=Math.min(256,Math.floor((w-S)/y)+1),D=Math.min(256,Math.floor((T-C)/y)+1),O=E*D;t.col.length<8*O&&(t.col=new Float32Array(16*O));let k=t.col;for(let e=0;e<O;e++)k[8*e]=1e9,k[8*e+1]=-1e9,k[8*e+2]=0,k[8*e+3]=0,k[8*e+4]=0;let A=e=>Math.min(D-1,Math.floor((u[3*e+2]-C)/y))*E+Math.min(E-1,Math.floor((u[3*e]-S)/y));for(let e=0;e<v;e++){if(b(e))continue;let t=8*A(e),n=u[3*e+1];n-m<k[t]&&(k[t]=n-m),n+m>k[t+1]&&(k[t+1]=n+m),k[t+2]+=g[e],k[t+3]++,k[t+4]+=_[e]}let j=.03+.22*by(1-s.force,0,1),M=by(.62*s.force,.1,.62),N=s.y+(s.type===`fingers`?S1:0),P=s.type===`loop`;for(let e=0;e<D;e++)for(let t=0;t<E;t++){let r=8*(e*E+t),i=k[r+3];if(!i)continue;let a=S+(t+.5)*y,c=C+(e+.5)*y,l=k[r],u=k[r+1],d=Math.abs(a-s.x)<4.5&&Math.abs(c-s.z)<4.5&&l<N?o.solidAt(a,c):1/0;if(k[r+5]=k[r+6]=0,!(u>d)){k[r+3]=0;continue}let f=k[r+4]/i,p=Math.min(u-d,Math.max(0,j-f),7*n),m=hy*Math.max(0,M-k[r+2]/i),h=Math.max(1e-4,u-l),g=by((d-l+p)/h,Math.max(1-m,1-6*n),1),_=l-p+h*g-d;if(_>0){let e=Math.min(_,7*n,Math.max(0,gy-f-p));if(p+=e,P&&_>e){let t=a-s.x,i=c-s.z,o=Math.hypot(t,i)||1e-6,l=Math.min(_-e,6*n)*(o<x1.R?-1:1);k[r+5]=t/o*l,k[r+6]=i/o*l}}k[r+2]=g,k[r+4]=p}for(let t=0;t<v;t++){if(f[t]!==1)continue;let r=p[t]||i?.(t)?-1:8*A(t);if(r<0||!k[r+3]){_[t]>0&&x(t);continue}let a=3*t,s=k[r],m=k[r+2],v=k[r+4];u[a+1]=d[a+1]=s-v+(u[a+1]-s)*m,_[t]=Math.min(gy,_[t]+v);let y=k[r+5],b=k[r+6];if(u[a]+=y,u[a+2]+=b,d[a]+=y,d[a+2]+=b,(m<1||v>0)&&(h[t]=1),g[t]=Math.min(.85,g[t]+(1-m)/hy),m<1){let t=e=>Math.min(e,s+1),n=t(o.solidAt(u[a]+.06,u[a+2]))-t(o.solidAt(u[a]-.06,u[a+2])),r=t(o.solidAt(u[a],u[a+2]+.06))-t(o.solidAt(u[a],u[a+2]-.06)),i=Math.hypot(n,r),c=2.6*(1-m)*e.d;i>1e-4&&(u[a]+=n/i*c,u[a+2]+=r/i*c)}u[a]+=c*n*.4,u[a+2]+=l*n*.4,d[a]+=(u[a]-d[a])*.95,d[a+2]+=(u[a+2]-d[a+2])*.95}})(e,t,n,L,r.free?null:te?e=>d(e)&&I(e):d);for(let i=0;i<S;i++){if(m[i]!==1)continue;let u=3*i,_=!!g[i],b=0,x=Math.abs(f[u]-s.x)<4.5&&Math.abs(f[u+2]-s.z)<4.5,S=!1;if(!_&&x&&L&&!r.free&&!te&&d(i)&&!I(i)){let d=f[u+1]<s.y+(s.type===`fingers`?1.7:0)?o.solidAt(f[u],f[u+2]):1/0;if(f[u+1]+h>d){b=a.height(f[u],f[u+2]),ee&&!r.lay&&f[u+1]>b+r.r0&&t2(e,r,t);let s=d-b,m=Math.max(0,-xy(e,r,i)),v=r.lay?Math.max(.5*h,.75*(r.r0-e2(e,r,i))):Math.max(.5*h,.7*Math.min(m,r.r0));if(f[u+1]=Math.max(b+v,d-h,f[u+1]-7*n),!r.lay&&s<2.6*h){let t=e=>Math.min(e,b+1),r=t(o.solidAt(f[u]+.06,f[u+2]))-t(o.solidAt(f[u]-.06,f[u+2])),a=t(o.solidAt(f[u],f[u+2]+.06))-t(o.solidAt(f[u],f[u+2]-.06)),c=Math.hypot(r,a),l=n*2.2*by(1.3-s/(2*h),0,1);c>1e-4&&(f[u]+=r/c*l,f[u+2]+=a/c*l),e.squash[i]=Math.min(.85,Math.max(e.squash[i],1-Math.max(0,s)/(2.6*h)))}f[u]+=c*n*.55,f[u+2]+=l*n*.55,p[u]+=(f[u]-p[u])*.7,p[u+2]+=(f[u+2]-p[u+2])*.7,g[i]=1,_=S=!0}}if(!S&&x&&(s.type===`loop`||s.type===`fingers`&&!_)){let n=f[u],c=f[u+1],l=f[u+2],p=s.type===`fingers`,m=e.inside[i]?-1/0:a.height(n,l)-e.sunk[i]+h*.8;if(!(p&&r.lay&&!r.free&&d(i))&&o.rest(f,u,m)){L&&ee&&!r.lay&&d(i)&&t2(e,r,t,f[u]-n,f[u+2]-l);let a=!r.free&&d(i)?by(-xy(e,r,i)/.35,0,1):1;a<1&&(f[u]=n+(f[u]-n)*a,f[u+1]=c+(f[u+1]-c)*a,f[u+2]=l+(f[u+2]-l)*a),I(i)||!p&&r.free||(g[i]=1),_=!0}}t.needle&&o2(e,i,t.needle)&&(g[i]=1);let C=f[u]-v[0],w=f[u+1]-v[1],T=f[u+2]-v[2],E=C*y[0]+w*y[1]+T*y[2];if(e.inside[i]){let t=C-y[0]*E,n=w-y[1]*E,a=T-y[2]*E,o=Math.hypot(t,n,a);if(r.free&&o>2*R&&(e.inside[i]=0),e.inside[i]&&E<h&&o>R){let e=1-R/o;f[u]-=t*e,f[u+1]-=n*e,f[u+2]-=a*e}E>h&&(e.inside[i]=0)}else if(f[u+1]<(b=a.height(f[u],f[u+2])-e.sunk[i])+h*.8){f[u+1]=b+h*.8;let e=_?.65:.92;p[u]+=(f[u]-p[u])*e,p[u+2]+=(f[u+2]-p[u+2])*e,p[u+1]=f[u+1]}for(let e=0;e<3;e+=2)Math.abs(f[u+e])>$-.3&&(f[u+e]=p[u+e]=Math.sign(f[u+e])*($-.3))}if(E(),!r.free)for(let n=0;n<S;n++){if(m[n]!==1||D[n]||!d(n))continue;let i=3*n,o=-xy(e,r,n),s=o>0?Math.min(.6*o,.24*r.curl*o*o):0,c=Math.cos(r.lean)*s,l=Math.sin(r.lean)*s,u=e.a[n],S=e.b[n];for(let e=0;e<3;e++)n2[e]=v[e]+y[e]*o+b[e]*u+x[e]*S+(e===0?c:e===2?l:0);r.lay&&o>0&&r2(e,r,t,n,o,n2);let C=o>h?a.height(f[i],f[i+2])-e.sunk[n]+.8*h:-1/0;for(let e=0;e<3;e++){let t=n2[e];if(g[n]&&!(e===1&&r.lay))_[i+e]+=(f[i+e]-t-_[i+e])*.45;else if(!g[n]){let n=((e===1?Math.max(t+_[i+e],C):t+_[i+e])-f[i+e])*yy;f[i+e]+=n,p[i+e]+=n}}}let z=0,B=py*n;for(let e=0;e<S;e++){if(m[e]!==1||D[e])continue;let t=3*e,n=f[t]-w[t],r=f[t+2]-w[t+2],i=Math.hypot(n,r);if(i>B){let e=B/i;f[t]=w[t]+n*e,f[t+2]=w[t+2]+r*e,p[t]=f[t]-n*e,p[t+2]=f[t+2]-r*e}let a=Math.abs(f[t]-w[t])+Math.abs(f[t+1]-w[t+1])+Math.abs(f[t+2]-w[t+2]);a<.006&&(p[t]=f[t],p[t+1]=f[t+1],p[t+2]=f[t+2]),a>.009&&z++}return z}(o,R,r)<=2+.01*o.loose&&!s?o.calm+1:0}let B=n.x,V=n.z;function H(){if(I){I=!1,p.length=0;for(let e of f)p.push(...e.pieces)}}for(let e of f)T(e),Sy(e.plug,e,e.frame),e.cx=e.frame.p[0],e.cz=e.frame.p[2],L(e);return I=!0,H(),{list:f,pieces:p,step:function(t){let r=f2((n.x-B)/t,-24,24),i=f2((n.z-V)/t,-24,24);B=n.x,V=n.z,te++,function(){if(n.type!==`needle`||!n.down){O=null;return}if(!O&&n.y<=e.height(n.x,n.z)+.25&&(O=function(){e.material(n.x,n.z,v);let t=null,r=-1/0;for(let e of f){if(e.hidden)continue;let i=e.plug;for(let a=0;a<i.n;a++)i.state[a]===2||Math.hypot(i.x[3*a]-n.x,i.x[3*a+2]-n.z)>.11||i.x[3*a+1]>r&&(r=i.x[3*a+1],t=e)}if(!t){let e=f.find(k);return e?{pore:e,hit:!0,x:n.x,z:n.z}:{hit:!1}}let i=t,a=i.plug,o=[],s=[];for(let e=0;e<a.n;e++)if(!(a.state[e]===2||Math.hypot(a.x[3*e]-n.x,a.x[3*e+2]-n.z)>.11||a.x[3*e+1]<r-.12)){Cy(a,e,!i.free&&xy(a,i,e)>-a.rp),o.push(e),s.push(a.x[3*e]-n.x,a.x[3*e+1],a.x[3*e+2]-n.z),a.torn[e]=Math.max(a.torn[e],.5);for(let t=0;t<3;t++)a.color[3*e+t]*=.6}let c=i.pieces.find(e=>e.list.includes(o[0]))??i.body;return c.holes++,a.stamp++,a.calm=0,!i.loose&&!i.free&&(i.loose=!0,i.hold*=.55),i.stamp++,{pore:i.free?null:i,body:a,list:o,from:s,to:new Float32Array(3*o.length),x:n.x,z:n.z,hit:!0,moved:0}}()),!O?.list)return;O.moved=Math.max(O.moved,Math.hypot(n.x-O.x,n.z-O.z));let t=f2((O.moved-.1)*.8,0,.22),{from:r,to:i}=O;for(let a=0;a<O.list.length;a++){let o=n.x+r[3*a],s=n.z+r[3*a+2];i[3*a]=o,i[3*a+2]=s,i[3*a+1]=t>0?Math.max(r[3*a+1],e.height(o,s)+O.body.rp)+t:r[3*a+1]}O.body.calm=0}();for(let e of f){if(e.pieces.some(t=>t.gone&&t!==e.body)&&(e.pieces=e.pieces.filter(t=>!t.gone||t===e.body),I=!0),!e.free)E(e,t);else{let n=e.r0*c2,r=e.hollow-e.depth;e.lifted&&(e.lifted=e.lifted>.02?e.lifted*Math.exp(-t*4):0,e.stamp++),Math.abs(r)>.005&&(e.depth+=r*Math.min(1,t*4),e.stamp++),(Math.abs(e.r-n)>.002||e.lip>.51)&&(e.r+=(n-e.r)*Math.min(1,t*.5),e.lip+=(l2-e.lip)*Math.min(1,t*.8),e.stamp++)}z(e,t,r,i),M(e),L(e)}H()},slice:function(e,t,n,r,i){let a=n-e,o=r-t,s=a*a+o*o;if(s<1e-8)return 0;let c=0;for(let l of f)Math.hypot(l.cx-(e+n)/2,l.cz-(t+r)/2)>l.reach+Math.sqrt(s)/2+.3||(!l.free&&A(l,e,t,a,o,s,i)&&c++,j(l,e,t,a,o,s,i)&&(l.free&&c++,L(l)));return c},surface:y,reveal(e,t=!1){e.hidden=!1,e.torn=t,e.goal=e.socket=e.r0*(t?1.75:1.35),e.depth=.45,t&&(e.broke=!0,e.hold=.1),D(e,t?.05:.25)},prick(e){e.loose||(e.loose=!0,e.hold*=.55)},nicked(e){e.hidden=!1,e.nicked=!0,e.depth=.45,e.stamp++,e.body.stamp++,e.plug.stamp++},pressed(t){return e.sample(t.u,t.v,h),x(t,h[0],h[2])>t.hold},covers(e,t){return O?O.hit:!!(function(e,t){return f.find(n=>!n.free&&!n.hidden&&Math.hypot(n.u-e,n.v-t)<n.r+.1)}(e,t)||function(e,t){for(let n of p){if(n.seated||n.gone)continue;let r=n.pore.plug;for(let i of n.list)if(Math.hypot(r.x[3*i]-e,r.x[3*i+2]-t)-r.rp<.08)return n}return null}(n.x,n.z))},get skewered(){return!(!O?.pore||O.pore.free)},get extracted(){return f.filter(e=>e.free).length}}}var v2=.009,y2=19,b2=19,x2=[.55,1,.03,.78,.24,.88],S2=(e,t,n)=>Math.max(t,Math.min(n,e)),C2=(e,t,n)=>{let r=S2((n-e)/(t-e),0,1);return r*r*(3-2*r)},w2=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),T2=[[0,.68],[.06,.88],[.2,1],[.45,.97],[.68,.8],[.84,.57],[.94,.39],[1,.21]];function E2(e){for(let t=1;t<T2.length;t++)if(e<=T2[t][0]){let[n,r]=T2[t-1],[i,a]=T2[t];return r+(a-r)*(e-n)/(i-n)}return T2[T2.length-1][1]}function e4(e,t,n,r,i,a,o,s){let c=(e,t,n,r,i,a)=>(n-e)*(a-t)-(r-t)*(i-e);return c(e,t,n,r,i,a)*c(e,t,n,r,o,s)<=0&&c(i,a,o,s,e,t)*c(i,a,o,s,n,r)<=0}var t4=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function n4(e,t,n,r,i=0,a={}){let o=i%0x7ffffffe+104729,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<4;e++)s();let c=0,l=0,u=[];function d(e,t,n){let r=1.6+2.7*n,i=(.155+.285*n)*(.94+.12*s()),a=r/y2,o=Float32Array.from({length:20},(e,t)=>i*E2(t/y2)),c=1.2*i*i*r+.03,l=0;for(let e of o)l+=e*e;let d=Float64Array.from(o,e=>c*e*e/l),f=new Float64Array(60),p=new Float32Array(20),m={u:e,v:t,size:n,R:i,length:r,step:a,radius:o,cell:d,x:f,press:p,seed:s()*50,arc:Float64Array.from({length:20},(e,t)=>t*a),rest:new Float64Array(y2).fill(a),slant:new Float32Array(20),body:{x:f,prev:new Float64Array(60),n:20,from:0,gone:!1,press:p},fill:new Float64Array(20).fill(1),links:new Uint8Array(y2).fill(1),off:new Uint8Array(20),runs:[[0,b2]],version:0,r0:i,r:i,mouth:.92*i,depth:Math.min(2,.3+.55*r),profile:u1,lip:1,span:0,hidden:!1,nicked:!1,socket:0,tear:0,girth:0,widest:0,settle:0,stamp:0,face:`round`,old:!1,pale:!1,lean:s()*6.2832,curl:.9+.8*s(),roll:0,lift:-.15,out:0,speed:0,free:!1,base:0,hold:.17+.24*n+.06*s(),alive:!0,life:1,bleed:0,arousal:0,stress:0,strength:.3+.4*n+.2*s(),died:-9,ruptured:-9,throes:!1,recoil:0,touched:!1,jerk:new Float32Array(20).fill(-99),coat:new Float64Array(20),red:new Float32Array(20),at:new Float32Array(40),born:-1,fall:null,landed:-9,guts:c,total:c,cuts:[],stroke:-1,cutAt:0,graze:null,slit:null,wag:0,sway:0,writhe:0,axis:new Float64Array(3),well:{volume:0,over:0},pool:{volume:0,blood:0,tone:[0,0,0,0,0,0],deep:1,full:!1},gut:{x:new Float64Array(30),prev:new Float64Array(30),len:0,want:0,volume:0,mark:new Float64Array(20),root:0,next:1},heading:0,phase:s()*6.2832,cast:0,since:0,push:new Float32Array(60),get gone(){return this.body.gone}};u.push(m)}{let e=x2.slice(1);for(let t=e.length-1;t>0;t--){let n=Math.floor(s()*(t+1));[e[t],e[n]]=[e[n],e[t]]}d(.05+.3*(s()-.5),.3*(s()-.5),x2[0]);for(let t=0;u.length<6&&t<6e3;t++){let n=e[u.length-1],r=s()*6.2832,i=1.7+3*Math.sqrt(s()),a=i*Math.cos(r),o=i*Math.sin(r),c=t<3e3?1:.85;u.some(e=>Math.hypot(e.u-a,e.v-o)<c*(1.15+.17*(e.length+1.6+2.7*n)))||d(a,o,n)}}let f=[0,0,0],p=[0,0,0],m=[0,0,0],h={p:[0,0,0],n:[0,1,0]};function g(t,n){let r=Math.max(.25,t.r);e.sample(t.u,t.v,n.p),e.sample(t.u+r,t.v,p),e.sample(t.u-r,t.v,m);let i=p[0]-m[0],a=p[1]-m[1],o=p[2]-m[2];e.sample(t.u,t.v+r,p),e.sample(t.u,t.v-r,m);let s=p[0]-m[0],c=p[1]-m[1],l=p[2]-m[2],u=c*o-l*a,d=l*i-s*o,f=s*a-c*i,h=1/(Math.hypot(u,d,f)||1);return n.n[0]=u*h,n.n[1]=d*h,n.n[2]=f*h,n}let _=(e,t)=>e.radius[t]*(.5+.5*Math.sqrt(S2(e.fill[t],0,1.5))),v=e=>e.alive?e.arousal*(.25+.75*e.life):e.throes?Math.max(0,1-(c-e.died)/1.6)*.7:0;function y(e,t,n){let r=-99;for(let i=t;i<=n;i++)e.jerk[i]>r&&(r=e.jerk[i]);return Math.max(0,1-(c-r)/7)}let b=(e,t)=>{e.bleed=Math.max(e.bleed,1/t)};function x(e){let t=e.gut.volume;for(let n=0;n<20;n++)t+=e.fill[n]*e.cell[n];for(let n of e.cuts)t+=n.owed;return t}function S(e,t){let n=t,r=t;for(;n>0&&e.links[n-1];)n--;for(;r<y2&&e.links[r];)r++;return[n,r]}function C(e){let t=[];for(let n=0;n<20;){let r=S(e,n)[1];e.off[n]||t.push([n,r]),n=r+1}e.runs=t}let w=e=>{e.version++,e.stamp++},T=(e,t)=>e.arc[t]-e.arc[e.base]-e.out-e.lift,E=(e,t)=>T(e,t)<-.05;function D(e,t){let n=0;for(;n<18&&e.arc[n+1]<=t;)n++;let r=e.arc[n+1]-e.arc[n];return S2(n+(r>1e-6?(t-e.arc[n])/r:0),0,b2)}let O=(e,t)=>!e.off[t]&&(e.free||t<e.base);function k(e,t){if(!n.down)return 0;let r=e-n.x,i=t-n.z;if(n.type===`loop`){let e=Math.hypot(r,i);return S2(n.reaction/1.1,0,1)*(1-C2(x1.R-.55,x1.R-.2,e))*(1-.1*(e/x1.R)**2)}if(n.type===`fingers`){let[e,t]=C1(n.yaw||0,r,i),a=1-C2(n.gap/2+.25,n.gap/2+.75,Math.abs(e));return .85*S2(n.reaction/3.4,0,1)*a*(1-C2(.9,1.8,Math.abs(t)))*C2(4.6,2.8,n.gap)}return 0}let A=()=>n.type===`loop`?x1.R+.45:n.type===`fingers`?n.gap/2+1.1:n.type===`gauze`?2.1:.7;function j(e,t,r,i,a){let o=r>.06?.5+r:0;n.down&&n.press>.3&&Math.hypot(n.x-i,n.z-a)<A()&&(o=Math.max(o,.7)),o&&!e.touched&&e.alive&&(e.recoil=.45),e.touched=o>0,e.arousal=o?Math.min(1,e.arousal+t*o*3):Math.max(0,e.arousal-t*.2)}function M(t,n,r,i,o,s,c){if(!(r>0))return;let l=t.x,u=3*n,d=_(t,n),p=l[u]+o*d,m=l[u+1]+s*d,h=l[u+2]+c*d,g=3*Math.min(b2,n+1),v=3*Math.max(0,n-1),y=l[g]-l[v],b=l[g+2]-l[v+2],x=Math.hypot(y,b)||1,S=-b*o+y*c<0?-1:1,C=i<1.5;C&&(p=l[u]+o*d*.3,m=l[u+1]-d*.35,h=l[u+2]+c*d*.3);let w=!t.free&&n>=t.base;w&&(e.sample(t.u,t.v,f),m<f[1]+.05&&(p=f[0],m=f[1]+.08,h=f[2],o*=.3,c*=.3,s=1)),a.spill?.(p,m,h,o*i,s*i,c*i,r,-b/x*S,y/x*S,w?.22:C?.03:d+.04)}function N(e,t,n){let[r,i]=S(e,t),a=n=>e.fill[n]>.04?Math.exp(-Math.abs(n-t)/2.5)*(e.fill[n]-.04)*e.cell[n]:0,o=0;for(let e=r;e<=i;e++)o+=a(e);if(!(o>0)||!(n>0))return 0;let s=Math.min(1,n/o),c=0;for(let t=r;t<=i;t++){let n=a(t)*s;e.fill[t]-=n/e.cell[t],c+=n}return c}function P(e,t,n,r,i,a,o,s,u){if(e.off[t])return!1;let d=1/(Math.hypot(a,o,s)||1);a*=d,o*=d,s*=d;let f=n===`stump`||u?.split?null:e.cuts.find(e=>e.kind!==`stump`&&!e.split&&Math.abs(e.k-t)<2);if(f)f.long=Math.max(f.long,r),f.open=1,n===`slit`&&(f.kind=n);else{if(n!==`stump`&&!u?.split&&e.cuts.filter(e=>e.kind!==`stump`&&!e.split).length>=4)return!1;e.cuts.push(f={k:t,kind:n,long:r,dx:a,dy:o,dz:s,at:c,open:1,owed:0,arc:e.arc[t],tilt:0})}u&&Object.assign(f,u);let p=N(e,t,e.total*(f.split?.015:n===`hole`?.03:n===`stump`?.035:.05+.07*r));return i<1.5?f.owed+=p:M(e,t,p,i,a,o,s),l++,e.alive&&(e.arousal=1),w(e),!0}function F(e,t,n=0,r=1,i=.45){let a=e.gut;if(a.len&&a.root!==n)return!1;let o=N(e,n,t);if(!(o>0))return!1;if(!a.len){a.root=n,a.next=r;for(let t=0;t<10;t++)for(let r=0;r<3;r++)a.x[3*t+r]=a.prev[3*t+r]=e.x[3*n+r];a.len=.05}return a.volume+=o,a.want=Math.min(i*e.length,a.want+o/(Math.PI*(.3*e.R)**2)),l++,e.alive&&(e.arousal=1),w(e),!0}let I=()=>S2((n.force-.35)/.2,0,1);function L(e,t,r){if(e.stress+=t,e.stress<e.strength||c-e.ruptured<.5||e.off[r])return;if(S(e,r)[0]===0&&r<=7&&e.gut.volume<.1*e.total&&x(e)-e.gut.volume>.5*e.total&&(e.free||s()<.5)&&F(e,.13*e.total)){e.stress=.4*e.strength,e.ruptured=c;return}let i=e.x,a=3*r,o=3*Math.min(b2,r+1),l=3*Math.max(0,r-1),u=i[o]-i[l],d=i[o+2]-i[l+2],f=s()<.5?1:-1,p=Math.hypot(i[a]-n.x,i[a+2]-n.z)||1;P(e,r,`slit`,.45,20+14*s(),-d*f+.3*(i[a]-n.x)/p,.75*Math.hypot(u,d)+.2,u*f+.3*(i[a+2]-n.z)/p)&&(e.stress=.55*e.strength,e.ruptured=c,r>=17&&b(e,3))}function R(e,t,n,r){let i=Math.floor(t),a=t-i;Number.isInteger(t)&&(a=.5);let[o,l]=S(e,S2(i,0,b2)),u=.55*e.step;if(l-o<3||e.arc[l]-e.arc[o]<2.4*u||e.links.filter(e=>!e).length>=3)return!1;i=S2(i,o,l-1);let d=S2(e.arc[i]+(e.arc[i+1]-e.arc[i])*a,e.arc[o]+u,e.arc[l]-u),f=S2(i,o+1,l-2),p=e.x,m=S2(D(e,d),o,l),h=Math.min(l-1,m|0),g=m-h,_=p[3*h]+(p[3*h+3]-p[3*h])*g,v=p[3*h+1]+(p[3*h+4]-p[3*h+1])*g,b=p[3*h+2]+(p[3*h+5]-p[3*h+2])*g,x=p[3*h+3]-p[3*h],T=p[3*h+5]-p[3*h+2],E=Math.hypot(x,T)||1;x/=E,T/=E,(e.alive&&l===b2||y(e,f,f)>0)&&e.jerk.fill(c,o,l+1);let O=x,k=T,A=0;if(n!==void 0&&n*n+r*r>0){let e=-r*x+n*T<0?-1:1,t=Math.hypot(n,r);O=-r/t*e,k=n/t*e,A=S2(Math.atan2(x*k-T*O,x*O+T*k),-.7,.7),O=x*Math.cos(A)-T*Math.sin(A),k=x*Math.sin(A)+T*Math.cos(A)}for(let t of[f,f+1])e.arc[t]=d,e.radius[t]=e.R*E2(d/e.length),p[3*t]=_,p[3*t+1]=v,p[3*t+2]=b,e.slant[t]=A;for(let t=o;t<l;t++)e.rest[t]=e.arc[t+1]-e.arc[t];e.links[f]=0,C(e);for(let t=o;t<=l;t++){let n=(t<=f?-1:1)*.06*Math.exp(-Math.abs(t-f-.5)/3);p[3*t]+=O*n,p[3*t+2]+=k*n;for(let n=0;n<3;n++)e.body.prev[3*t+n]=p[3*t+n]}for(let t of e.cuts)t.kind!==`stump`&&(t.k=Math.round(S2(D(e,t.arc),0,b2)));return P(e,f,`stump`,1,.6,O,.1,k,{way:1}),P(e,f+1,`stump`,1,.6,-O,.1,-k,{way:-1}),!e.gut.len&&l-f>3&&s()<.4&&F(e,.06*e.total,f+1,f+2,.28),!e.free&&f+1>e.base&&(e.out=Math.max(0,e.out-(d-e.arc[e.base])),e.base=f+1,e.body.x=p.subarray(3*e.base),e.body.n=20-e.base),e.stress=0,w(e),!0}function ee(t){let n=t.x,r=g(t,h),i=r.p,a=t.axis,o=v(t),s=a[0]||a[1]||a[2]?.12:1;for(let e=0;e<3;e++)a[e]+=(r.n[e]-a[e])*s;let l=t.lean+o*.7*Math.sin(c*1.6+t.seed),u=Math.cos(l),d=Math.sin(l),f=t.alive?t.life*(1-.7*o)*Math.sin(c*1.7+2*t.seed+1.5*Math.sin(c*.53+t.seed)):0;t.roll=t.alive?.8*Math.sin(c*.47+t.seed):0;let p=0,m=0,y=0;for(let r=b2;r>=t.base;r--){let s=r-t.base,l=T(t,r),h=3*r,g,v,b;if(l>=0)g=-l,v=.12*l,b=.1*o*Math.sin(t.wag-r*.65+t.seed)*Math.min(1,s/4),t.push[h]=t.push[h+1]=t.push[h+2]=0;else{let e=-l-p,n=p+e/2,i=S2(t.curl*n*(.25+.45*n)+o*.5*Math.sin(c*4.6-r*.45+t.seed),-1.3,1.9);p=-l,m+=Math.cos(i)*e,y+=Math.sin(i)*e,g=m,v=y,b=o*.18*Math.sin(c*3.7+r*.36+2*t.seed)*Math.min(1,n)}b+=.46*t.R*f*Math.max(0,1-s/6)**2,n[h]=i[0]+a[0]*g+u*v-d*b+t.push[h],n[h+1]=i[1]+a[1]*g+t.push[h+1],n[h+2]=i[2]+a[2]*g+d*v+u*b+t.push[h+2],l<-.1&&(n[h+1]=Math.max(n[h+1],e.height(n[h],n[h+2])+.6*_(t,r)))}}function te(r,i){let a=r.x,o=3*i,s=_(r,i),c=t.solidAt(a[o],a[o+2]),l=c<a[o+1]+s?S2(1-(c-e.height(a[o],a[o+2]))/(2*s),0,1.5):0;if(n.type===`fingers`){let[e,t]=C1(n.yaw||0,a[o]-n.x,a[o+2]-n.z),r=a[o+1]-n.y,i=S1*S1-(S1-r)**2-(.8*t)**2;if(r>0&&i>0){let t=n.gap/2+.8*S1-Math.sqrt(i);Math.abs(e)<t+s&&(l=Math.max(l,S2(1-t/s,0,1.2)))}}return l}function z(r,i){e.sample(r.u,r.v,f);let o=f[0],l=f[1],u=f[2],d=k(o,u);j(r,i,d,o,u);let p=0;d>r.hold?p=(d-.7*r.hold)*3*(r.alive?.62+.38*Math.sin(c*5.5+r.seed):1):r.alive&&r.out>0&&d<.5*r.hold&&(p=-.24),r.speed+=(p-r.speed)*(1-Math.exp(-i*10));let m=r.arc[b2]-r.arc[r.base];if(r.out=S2(r.out+i*r.speed,0,m),r.lift=r.alive?-.1+.025*r.arousal*Math.sin(c*5+r.seed):-.14,r.out+r.lift>=.68*m){ee(r),r.free=!0,r.since=0,r.r=r.mouth,r.born=le,r.heading=r.lean+Math.PI,r.arousal=+!!r.alive,r.body.prev.set(r.x),r.push.fill(0),w(r),function(t){e.sample(t.u,t.v,f);let r=new Float64Array(60),i=t.lean;for(let e=0;e<4;e++,i+=1.5708){let e=t.length+.3*t.R;if(Math.abs(f[0]+Math.cos(i)*e)<$-.6&&Math.abs(f[2]+Math.sin(i)*e)<$-.6)break}if(n.type===`loop`&&n.down&&Math.hypot(n.x-f[0],n.z-f[2])<x1.R){let e=x1.R-x1.r-1.05*t.R,a=t.seed%2<1?1:-1,o=Math.hypot(f[0]-n.x,f[2]-n.z)>.15?Math.atan2(f[2]-n.z,f[0]-n.x):i;i=o-a*1.5708;for(let i=b2;i>=0;i--)i<b2&&(o+=a*t.rest[i]/e),r[3*i]=n.x+e*Math.cos(o),r[3*i+2]=n.z+e*Math.sin(o)}else{r[57]=f[0]+.3*t.R*Math.cos(i),r[59]=f[2]+.3*t.R*Math.sin(i);for(let e=18;e>=0;e--){let n=3*e,a=i+.55*Math.sin((b2-e)*.19+t.seed);r[n]=r[n+3]+Math.cos(a)*t.rest[e],r[n+2]=r[n+5]+Math.sin(a)*t.rest[e]}}for(let n=0;n<20;n++)r[3*n+1]=e.height(r[3*n],r[3*n+2])+.76*_(t,n);t.heading=i+Math.PI,t.fall={t:0,time:1.1+.5*t.size,from:t.x.slice(),end:r,runs:t.runs,hole:[f[0],f[2]],push:new Float64Array(60)}}(r),a.ooze?.(r.u,r.v,.0025+.003*s()),a.stir?.();return}ee(r);let h=S2(D(r,r.arc[r.base]+r.out+r.lift),r.base,b2),g=h|0,v=Math.min(b2,g+1),y=_(r,g)*(1-(h-g))+_(r,v)*(h-g),b=Math.max(.92*r.R*(.75+.25*S2(r.fill[g],0,1)),1.04*y);if(Math.abs(b-r.mouth)>.003&&(r.mouth=b,r.stamp++),!n.down||n.type===`needle`||n.type===`scalpel`)return;let x=Math.exp(-i*3);for(let e=0;e<r.push.length;e++)r.push[e]=S2(r.push[e]*x,-.45,.45);let S=r.x;for(let n=r.base;n<=b2&&E(r,n);n++){let i=3*n,a=S[i],o=S[i+1],s=S[i+2];t.collide(S,i),S[i+1]=Math.max(S[i+1],e.height(S[i],S[i+2])+.5*_(r,n)),r.push[i]+=S[i]-a,r.push[i+1]+=S[i+1]-o,r.push[i+2]+=S[i+2]-s}let C=Math.min(17,r.base+2);d>.9&&n.force>.86&&L(r,i*(d-.84)*3,C),n.force>.8&&(n.type===`loop`||n.type===`fingers`)&&t.solidAt(o,u)<l+.02&&L(r,i*.8,C)}function B(e,t,r){if(n.type!==`loop`||!n.down)return!1;let i=e[t]-n.x,a=e[t+2]-n.z,o=Math.hypot(i,a)||1e-6,s=o-x1.R,c=e[t+1]-n.y,l=Math.hypot(s,c),u=x1.r+r;if(l>=u||l<1e-6)return!1;let d=u/l-1;return e[t]+=i/o*s*d,e[t+2]+=a/o*s*d,e[t+1]+=c*d,!0}function V(t,r){let i=t.fall;if(i.runs!==t.runs||n.pinch?.m===t)return t.fall=null,!1;i.t+=r;let a=t.x,o=i.from,s=i.end,l=Math.min(1,i.t/i.time),u=t4(l*1.3);for(let e=0;e<3;e++)a[57+e]=o[57+e]+(s[57+e]-o[57+e])*u;for(let e=18;e>=0;e--){let n=3*e,r=o[n]-o[n+3],i=o[n+1]-o[n+4],c=o[n+2]-o[n+5],u=Math.hypot(r,i,c)||1,d=s[n]-s[n+3],f=s[n+1]-s[n+4],p=s[n+2]-s[n+5],m=Math.hypot(d,f,p)||1;r/=u,i/=u,c/=u,d/=m,f/=m,p/=m;let h=S2((l-.22*(1-e/b2))/.78,0,1),g=h<.82?(h/.82)**1.8:1-.07*Math.sin(Math.PI*(h-.82)/.18),_=S2(r*d+i*f+c*p,-1,1),v=Math.acos(_)*g,y=d-r*_,b=f-i*_,x=p-c*_,S=Math.hypot(y,b,x);S<1e-4&&(y=-i*r,b=1-i*i,x=-i*c,S=Math.hypot(y,b,x)||1);let C=Math.cos(v),w=Math.sin(v)/S;a[n]=a[n+3]+(r*C+y*w)*t.rest[e],a[n+1]=a[n+4]+(i*C+b*w)*t.rest[e],a[n+2]=a[n+5]+(c*C+x*w)*t.rest[e]}let d=v(t)*.12*Math.sin(Math.PI*l);for(let n=0;n<20;n++){let r=3*n,o=d*t.R*Math.sin(c*9-n*.55+t.seed);a[r]+=Math.cos(t.heading+1.5708)*o,a[r+2]+=Math.sin(t.heading+1.5708)*o;let s=t4((Math.hypot(a[r]-i.hole[0],a[r+2]-i.hole[1])-.6*t.r)/(1.2*t.r));a[r+1]+=Math.max(0,e.height(a[r],a[r+2])+.6*_(t,n)-a[r+1])*Math.max(s,t4(l*2-1));for(let e=0;e<3;e++)a[r+e]+=i.push[r+e];let u=a[r],f=a[r+1],p=a[r+2];B(a,r,.8*_(t,n))&&(i.push[r]+=a[r]-u,i.push[r+1]+=a[r+1]-f,i.push[r+2]+=a[r+2]-p);for(let e=0;e<3;e++)t.body.prev[r+e]=a[r+e]}return l>=1&&(t.fall=null,t.landed=t.since),!0}function H(t,r,i){let a=t.x,o=1-t.arousal,l=3*(i+b2>>1);j(t,r,k(a[l],a[l+2]),a[l],a[l+2]);let u=0;for(let e=i;e<=b2;e++)u+=Math.min(1,t.fill[e]);u/=20-i;let d=Math.min(1,1.1*t.life)*(.5+.5*u)*(.6+.4*(t.arc[b2]-t.arc[i])/t.length);t.recoil>0&&(t.recoil-=r);let f=t.recoil>0;t.cast>0?t.cast-=r:o>.7&&s()<r*.22&&(t.cast=.8+1.4*s()),t.heading+=(s1(c*.8+t.seed,t.seed)-.5)*r*1.3;let p=$-1.4;(Math.abs(a[57])>p||Math.abs(a[59])>p)&&(t.heading+=w2(t.heading,Math.atan2(-a[59],-a[57]))*Math.min(1,r*2.5)),n.down&&Math.hypot(a[57]-n.x,a[59]-n.z)<A()+.3&&(t.heading+=w2(t.heading,Math.atan2(a[59]-n.z,a[57]-n.x))*Math.min(1,r*3));for(let e=i;e<13;e++){if(Math.hypot(a[57]-a[3*e],a[59]-a[3*e+2])>2.6*t.R)continue;let n=0,o=0;for(let e=i;e<=b2;e++)n+=a[3*e],o+=a[3*e+2];n/=20-i,o/=20-i,t.heading+=w2(t.heading,Math.atan2(a[59]-o,a[57]-n))*Math.min(1,r*4);break}t.phase+=r*(1.25+1.5*t.arousal)*(.25+.75*t.life)*6.2832;let m=Math.max(0,Math.sin(t.phase)),h=t.cast>0&&o>.6,g=t4((t.since-t.landed)/.9),v=h||f?0:g*(.85+1.2*t.arousal)*(.3+2.2*m)*d*(.6+.5*t.size),y=t.heading+(.32*Math.sin(t.phase*.5+t.seed)+.9*t.arousal*Math.sin(c*9+t.seed))*t.life;if(a[57]+=Math.cos(y)*v*r,a[59]+=Math.sin(y)*v*r,h){let e=1.3*Math.cos(c*3.4+t.seed)*r;a[57]-=Math.sin(t.heading)*e,a[59]+=Math.cos(t.heading)*e}let b=Math.min(1,.35+t.since/.7),x=g*r*2.2*(1-.6*t.arousal);for(let e=18;e>=i;e--){let n=3*e,r=n+3,i=t.rest[e]*(1+g*(.05-.3*Math.max(0,Math.sin(t.phase-e*.42))))*b*(f?.8:1),o=a[n]-a[r],s=a[n+2]-a[r+2],c=Math.hypot(o,s),l=S2(c,.8*i,i);if(c<1e-4&&(o=-Math.cos(t.heading),s=-Math.sin(t.heading),c=1),e<18){let e=a[r]-a[r+3],t=a[r+2]-a[r+5],n=Math.hypot(e,t)||1;o=o/c+x*e/n,s=s/c+x*t/n,c=Math.hypot(o,s)||1}let u=a[n+1]-a[r+1],d=Math.sqrt(Math.max(l*l-u*u,.2*l*l));a[n]=a[r]+o/c*d,a[n+2]=a[r+2]+s/c*d}for(let[e,n]of[[2,.9],[4,.78]])for(let r=b2-e;r>=i;r--){let i=3*r,o=i+3*e,s=a[i]-a[o],c=a[i+2]-a[o+2],l=Math.hypot(s,c),u=n*(t.arc[r+e]-t.arc[r])*b;if(l>1e-4&&l<u){let e=(u-l)/l*.5;a[i]+=s*e,a[i+2]+=c*e}}n.down&&n.type!==`needle`&&n.type!==`scalpel`&&n.type!==`gauze`&&U(t,r,i,b2);for(let n=i;n<=b2;n++){let i=3*n;a[i]=S2(a[i],-$+.35,$-.35),a[i+2]=S2(a[i+2],-$+.35,$-.35);let o=h&&n>13?.05*(n-13)*Math.min(1,t.cast*2):n>15?.035*(n-15)*Math.max(0,Math.cos(t.phase))*t.life:0,s=e.height(a[i],a[i+2])+.76*_(t,n)+o,c=e.height(a[i],a[i+2])+.6*_(t,n)*(1-.5*t.press[n]);a[i+1]=Math.max(c,a[i+1]+S2(s-a[i+1],-r*3,r*3));for(let e=0;e<3;e++)t.body.prev[i+e]=a[i+e]}}function U(r,i,a,o){if(n.pinch?.m===r)return;let s=r.x;for(let c=a;c<=o;c++){let a=r.born===le?0:te(r,c);a>.03&&(r.press[c]=Math.max(r.press[c],Math.min(1,a)));let o=(r.radius[c]/r.R)**2;a>.45&&L(r,i*(a-.45)*11*o*I(),c),a>.92&&n.force>.6&&L(r,i*7*o,c),r.fill[c]>1.32&&r.born!==le&&L(r,i*(r.fill[c]-1.32)*5*I(),c);let l=3*c,u=s[l+1],d=_(r,c),f=n.type===`loop`&&u>n.y;if(t.collide(s,l)&&!f&&s[l+1]>u&&(s[l+1]=u),f||r.born===le)continue;let p=t.solidAt(s[l],s[l+2]);p>=s[l+1]+d||(s[l+1]=Math.max(e.height(s[l],s[l+2])+.4*d,Math.min(s[l+1],p-.45*d)),r.press[c]=Math.max(r.press[c],S2((s[l+1]+d-p)/d,0,1)))}}function W(t,r,i,a){let o=t.x,s=t.body.prev,c=y(t,i,a),l=Math.max(a===b2?v(t):0,c*(a-i>2?.8:.4)),u=l>0?.8:.45;for(let e=3*i;e<3*a+3;e+=3){let t=S2((o[e]-s[e])*u,-.03,.03),n=(o[e+1]-s[e+1])*.9,i=S2((o[e+2]-s[e+2])*u,-.03,.03);s[e]=o[e],s[e+1]=o[e+1],s[e+2]=o[e+2],o[e]+=t,o[e+1]+=n-300*r*r,o[e+2]+=i}if(n.down&&(n.type===`loop`||n.type===`fingers`)&&U(t,r,i,a),l>0){let e=o[3*a]-o[3*i],n=o[3*a+2]-o[3*i+2],s=Math.hypot(e,n)||1;for(let c=i;c<=a;c++){let i=3*c,a=l*.8*r*Math.sin(t.writhe-c*.75+t.seed);o[i]-=n/s*a,o[i+2]+=e/s*a}}for(let e=0;e<5;e++)for(let e=1;e<=2;e++)for(let n=i;n+e<=a;n++){let r=3*n,i=r+3*e,a=o[i]-o[r],s=o[i+1]-o[r+1],c=o[i+2]-o[r+2],l=Math.hypot(a,s,c)||1e-6,u=e===1?t.rest[n]:.9*(t.rest[n]+t.rest[n+1]);if(e===2&&l>u)continue;let d=(l-u)/l*(e===1?.5:.15);o[r]+=a*d,o[r+1]+=s*d,o[r+2]+=c*d,o[i]-=a*d,o[i+1]-=s*d,o[i+2]-=c*d}for(let n=i;n<=a;n++){let r=3*n;o[r]=S2(o[r],-$+.35,$-.35),o[r+2]=S2(o[r+2],-$+.35,$-.35);let i=e.height(o[r],o[r+2])+_(t,n)*(.42+.34*S2(t.fill[n],0,1))*(1-.5*t.press[n]);o[r+1]<i&&(o[r+1]=i,s[r+1]=i,s[r]+=(o[r]-s[r])*.7,s[r+2]+=(o[r+2]-s[r+2])*.7)}}function ne(e){if(n.type!==`gauze`||!n.down||n.press<.3)return;let i=e.x,a=e.well,o=3*Math.min(18,e.base+1);if(a.volume+a.over>0&&t.solidAt(i[o],i[o+2])<=i[o+1]+.5){let e=a.volume+a.over;r.deposit(i[o]-n.x,i[o+2]-n.z,e,0,0),n.absorbed+=e,a.volume=a.over=0}let s=!1;for(let[a,o]of e.runs){if(!e.free&&o>=e.base)continue;let c=0;for(let n=a;n<=o;n++)t.solidAt(i[3*n],i[3*n+2])<=i[3*n+1]+_(e,n)+.05&&c++;if(!(c<(o-a+1)/4)){for(let t=a;t<=o;t++)e.off[t]=1,e.coat[t]>0&&(r.deposit(i[3*t]-n.x,i[3*t+2]-n.z,e.coat[t],e.red[t],0),n.absorbed+=e.coat[t],e.coat[t]=0),t%2&&r.deposit(i[3*t]-n.x,i[3*t+2]-n.z,.02+.3*e.radius[t]**2,0,.6);s=!0}}s&&(e.off[e.gut.root]&&(e.gut.len=e.gut.want=0),C(e),e.body.gone=e.free&&!e.runs.length,w(e))}function re(e,t){for(let n=0;n<20;n++){if(e.press[n]<.05||e.off[n])continue;let r=1-.82*Math.min(1,e.press[n]),i=(e.fill[n]-r)*e.cell[n]*Math.min(1,t*14);if(i<=0)continue;let[a,o]=S(e,n);for(let t=1;t<20&&i>1e-7;t++)for(let r=-1;r<=1;r+=2){let s=n+r*t;if(s<a||s>o||e.press[s]>.1)continue;let c=(1.45-e.fill[s])*e.cell[s];if(c<=0)continue;let l=Math.min(i*.4,c);e.fill[s]+=l/e.cell[s],e.fill[n]-=l/e.cell[n],i-=l}i>.004*e.total&&e.born!==le&&L(e,t*2*I(),n)}}function G(e,t){let n=Math.min(.45,(e.alive?16:8)*t);for(let t=0;t<y2;t++){if(!e.links[t])continue;let r=(e.fill[t]-e.fill[t+1])*n;if(r>0?e.press[t+1]>.1:e.press[t]>.1)continue;let i=r*Math.min(e.cell[t],e.cell[t+1]);e.fill[t]-=i/e.cell[t],e.fill[t+1]+=i/e.cell[t+1]}}function K(e,t){for(let n of e.cuts){if(e.off[n.k])continue;if(e.alive||y(e,n.k,n.k)>0){let e=n.kind===`stump`?.12:0;n.open=Math.max(e,n.open*Math.exp(-t/(n.kind===`stump`?3:1.6)))}let r=Math.max(0,e.fill[n.k]-.3)+1.3*e.press[n.k],i=n.kind===`stump`?1+.7*Math.sin(c*5+n.k):1,o=n.open*i*(n.split?.012:n.kind===`hole`?.04:n.kind===`stump`?.075:.05+.1*n.long)*e.total*r;c-n.at>.12&&(n.owed+=N(e,n.k,o*t));let s=3*n.k,l=Math.hypot(e.x[s]-(n.px??e.x[s]),e.x[s+2]-(n.pz??e.x[s+2]));if(n.px=e.x[s],n.pz=e.x[s+2],n.split)q(e,n,t);else if(n.owed>8e-4&&l>.0015&&O(e,n.k)&&a.trail&&(n.owed-=a.trail(e.x[s],e.x[s+2],n.owed,.25,.1)),n.owed>.0028){let t=Math.min(n.owed,.0032);M(e,n.k,t,.6,n.dx,n.dy,n.dz),n.owed-=t}}}function q(t,n,r){let i=Math.min(n.owed,.0045*r),o=t.well;if(!(i>0))return;n.owed-=i;let s=Math.min(i,v2-o.volume);if(o.volume+=s,o.over+=i-s,o.over<.0016&&n.owed>1e-6||!(o.over>0))return;let c=Math.min(18,t.base+1),l=3*c,u=_(t,c)+.07,d=t.seed%2<1?1:-1,p=t.x[l],m=t.x[l+2];t.free||(e.sample(t.u,t.v,f),p=f[0],m=f[2]),a.drip?.(p+n.split.nz*d*u,m-n.split.nx*d*u,o.over)&&(o.over=0)}function ie(e){for(let t=0;t<20;t++){let n=3*t,r=e.x[n]-e.at[2*t],i=e.x[n+2]-e.at[2*t+1],o=Math.hypot(r,i);o<.07||(e.at[2*t]=e.x[n],e.at[2*t+1]=e.x[n+2],e.coat[t]<2e-4||!O(e,t)||!a.trail||o>1||(e.coat[t]-=a.trail(e.x[n],e.x[n+2],Math.min(e.coat[t],.08*e.coat[t]+1e-4),.2,e.red[t])))}}function ae(e,t){if(e.guts=x(e),!e.alive)return;let[n]=S(e,b2),r=e.gut.root>=n?e.gut.volume:0,i=0;for(let t=n;t<=b2;t++)r+=e.fill[t]*e.cell[t],i+=e.cell[t];for(let t of e.cuts)t.k>=n&&(r+=t.owed);e.arc[b2]-e.arc[n]<.33*e.length||r<.35*i?b(e,3):(n>0||e.gut.len>0||r<.68*i)&&b(e,30),e.life=Math.max(0,e.life-e.bleed*t),e.life||(e.alive=!1,e.died=c,e.throes=e.bleed>.2,w(e))}function J(t,n){let r=t.gut,i=3*r.root,o=3*r.next;if(!r.len||t.off[r.root])return;r.len+=(r.want-r.len)*(1-Math.exp(-n*1.3));let s=r.x,l=r.prev,u=r.len/9,d=t.x[i]-t.x[o],p=t.x[i+1]-t.x[o+1],m=t.x[i+2]-t.x[o+2],h=Math.hypot(d,p,m)||1,g=_(t,r.root);d/=h,p/=h,m/=h,s[0]=t.x[i]-d*g*.5,s[1]=t.x[i+1]-p*g*.5,s[2]=t.x[i+2]-m*g*.5;for(let e=1;e<10;e++){let t=3*e;for(let e=0;e<3;e++){let n=s[t+e];s[t+e]+=(s[t+e]-l[t+e])*.82,l[t+e]=n}s[t+1]-=220*n*n;let r=.5*u*Math.max(0,1-e/3)*n*20;s[t]+=d*r,s[t+1]+=(p+.4)*r,s[t+2]+=m*r}for(let e=0;e<3;e++)for(let e=1;e<10;e++){let t=3*e,n=t-3,r=s[t]-s[n],i=s[t+1]-s[n+1],a=s[t+2]-s[n+2],o=Math.hypot(r,i,a),c=o>u?u:o<.7*u?.7*u:o;if(c===o)continue;if(o<1e-6){s[t]+=d*c,s[t+2]+=m*c;continue}let l=c/o;s[t]=s[n]+r*l,s[t+1]=s[n+1]+i*l,s[t+2]=s[n+2]+a*l}e.sample(t.u,t.v,f);for(let n=1;n<10;n++){let i=3*n;if(!t.free&&Math.hypot(s[i]-f[0],s[i+2]-f[2])<t.mouth*.7)continue;let o=e.height(s[i],s[i+2])+.22*t.R;if(s[i+1]<o&&(s[i+1]=o,l[i+1]=o,l[i]+=(s[i]-l[i])*.6,l[i+2]+=(s[i+2]-l[i+2])*.6),n%2==0||s[i+1]>o+.05||!a.trail)continue;let u=Math.hypot(s[i]-r.mark[2*n],s[i+2]-r.mark[2*n+1]);u<.09||(r.mark[2*n]=s[i],r.mark[2*n+1]=s[i+2],u<1&&r.volume>.002&&(r.volume-=a.trail(s[i],s[i+2],Math.min(9e-4,.2*r.volume),-.35+.8*s1(n+t.seed,c),.22)))}t.alive&&r.volume<.07*t.total&&t.guts>.6*t.total&&(r.volume+=N(t,r.root,.006*t.total*n))}function oe(e){let t=e.x;for(let n=0;n<18;n++){if(!O(e,n))continue;let r=S(e,n)[1],i=_(e,n);for(let a=n+2;a<20;a++){if(!O(e,a))continue;let o=_(e,a),s=e.arc[a]-e.arc[n];if(a<=r&&s<1.35*(i+o))continue;let c=3*n,l=3*a,u=t[l]-t[c],d=t[l+1]-t[c+1],f=t[l+2]-t[c+2],p=a<=r?.92*(i+o):Math.min(.92*(i+o),s+.08),m=Math.hypot(u,d,f);if(m>=p)continue;let h=Math.hypot(u,f);if(h<1e-5)continue;let g=Math.min(.5*p,(p-m)*.3)/h;t[c]-=u*g,t[c+2]-=f*g,t[l]+=u*g,t[l+2]+=f*g}}}function se(e,t,n,r,i){let a=e.x,o=e.body.prev,[s,c]=S(e,t),l=(t,n)=>{let r=3*t,i=3*n,o=a[r]-a[i],l=a[r+2]-a[i+2],u=e.rest[Math.min(t,n)],d=Math.hypot(o,l)||1e-6,f=u/d;(d>u*1.05||d<u*.6)&&(a[r]=a[i]+o*f,a[r+2]=a[i+2]+l*f);let p=2*n-t;if(p<s||p>c)return;let m=a[r]-a[3*p],h=a[r+2]-a[3*p+2],g=Math.hypot(m,h),_=.875*Math.abs(e.arc[p]-e.arc[t]);g>1e-5&&g<_&&(a[r]+=m/g*(_-g)*.7,a[r+2]+=h/g*(_-g)*.7)};a[3*t]=n,a[3*t+1]=r,a[3*t+2]=i,o[3*t]=n,o[3*t+1]=r,o[3*t+2]=i;for(let e=t-1;e>=s;e--)l(e,e+1);for(let e=t+1;e<=c;e++)l(e,e-1)}let ce=null,le=0;function ue(e,t,n=.05){let r=null,i=n;for(let n of u)for(let a=0;a<20;a++){if(!O(n,a))continue;let o=Math.hypot(n.x[3*a]-e,n.x[3*a+2]-t)-_(n,a);o<i&&(i=o,r={m:n,k:a})}return r}let de=(e,t)=>u.some(n=>Math.hypot(n.u-e,n.v-t)<n.r0+.55);function fe(t,n,r,i,a,o,s,l,u){e.sample(t.u,t.v,f);let d=3*t.base,p=t.x,m=(e,t,s)=>{let c=S2(((e-n)*i+(t-r)*a)/o,0,1);return Math.hypot(n+i*c-e,r+a*c-t)<s};if(u>=Math.max(f[1],p[d+1])+.05||!m(f[0],f[2],t.mouth)&&!m(p[d],p[d+2],_(t,t.base)))return!1;let h=S2(Math.max(0,t.out+t.lift)+Math.max(0,f[1]-u)+.25,.5,.6*t.length),g=t.cuts.filter(e=>e.split);if(t.stroke===le){let e=g.find(e=>e.stroke===le);return e&&h>e.split.len+.02&&(e.split.len=h,w(t)),!1}let v=Math.min(18,t.base+1),y=_(t,t.base),b=-l,x=s,S=S2((n-p[d])*b+(r-p[d+2])*x,-.45*y,.45*y),C=(n-t.u)*b+(r-t.v)*x,T=g.find(e=>Math.abs(e.split.nx*x-e.split.nz*b)<.3&&Math.abs(C-e.split.line*(e.split.nx*b+e.split.nz*x<0?-1:1))<.2);if(T){let e=Math.min(.6*t.length,Math.max(h,T.split.len+.15));return e<=T.split.len+.02?!1:(T.split.len=e,T.stroke=le,T.open=1,T.owed+=N(t,T.k,t.total*.008),t.stroke=le,w(t),!0)}return g.length>=3||!P(t,v,`slit`,.2,.6,b*.5,1,x*.5,{stroke:le,split:{nx:b,nz:x,off:S,line:C,from:t.arc[t.base],len:h,at:c,phi:null}})?!1:(t.stroke=le,t.cutAt=t.arc[v],t.hold*=g.length?.9:.75,!0)}function pe(e){let t=e.graze;if(!t)return;let r=3*t.k;n.down&&t.stroke===le&&Math.hypot(n.x-e.x[r],n.z-e.x[r+2])<2*e.R+.4||(e.graze=null,e.stroke!==t.stroke&&(e.stroke=t.stroke,e.cutAt=t.arc,P(e,t.k,`slit`,.55,.6,t.dx,1,t.dz,{arc:t.arc,tilt:t.tilt,half:t.half})))}let Y={m:null,k:0,room:0},X=e=>{for(let t=1;t<u1.length;t++)if(e<=u1[t][1]){let[n,r]=u1[t-1],[i,a]=u1[t];return n+(i-n)*(e-r)/(a-r||1)}return 0},me=e=>_1.depth*e.r*e.lip;function Z(e,t){let n=Math.max(.02,e.depth-me(e)),r=1,i=0;for(;r>.12;){let a=e.r*X(r-.5/24),o=Math.PI*a*a*n/24;if(i+o>=t)return{deep:Math.max(.12,r-(t-i)/o/24),full:!1};i+=o,r-=1/24}return{deep:.12,full:!0}}function he(e,i){let a=e.pool;if(n.type!==`gauze`||!n.down||n.press<.3||!(a.volume>0)||!e.hole||t.solidAt(e.hole[0],e.hole[2])>e.hole[1]+.12)return;let o=a.volume<.012?a.volume:a.volume*Math.min(1,i*1.5),s=o/a.volume;r.deposit(e.hole[0]-n.x,e.hole[2]-n.z,o,a.blood/a.volume,0),n.absorbed+=o,n.absorbedBlood+=o*a.blood/a.volume,a.volume-=o,a.blood*=1-s;for(let e=0;e<6;e++)a.tone[e]*=1-s;Object.assign(a,Z(e,a.volume))}let ge=(e,t)=>u.some(n=>!n.free&&n.well.volume>0&&Math.hypot(n.u-e,n.v-t)<n.r0+.55),_e=!1;for(let e of u)ee(e);return{list:u,pieces:[],step:function(t){c+=t;let r=n.down&&!_e;r&&le++,_e=n.down,function(t){if(n.type!==`fingers`||!n.down){n.pinch=null;return}if(t){let e=ue(n.x,n.z,.45);n.pinch=e?{m:e.m,k:e.k,gap:6,y:0}:null}let r=n.pinch;r&&(O(r.m,r.k)?(r.gap=2*(r.m.radius[r.k]*(1-.95*n.force)-.07),r.y=e.height(n.x,n.z)-.35):n.pinch=null)}(r);for(let e of u){e.since+=t;let r=v(e);if(e.wag+=t*(2+4.5*r),e.sway+=t*(1.8+2.4*r),e.writhe+=t*(7+3*r),!e.free&&!n.down&&(e.arousal=Math.max(0,e.arousal-t*.3)),e.body.gone)continue;let i=Math.exp(-t*(e.alive?9:1.2));for(let t=0;t<20;t++)e.press[t]*=i;if(!e.free){z(e,t);for(let[n,r]of e.runs)r<e.base&&W(e,t,n,r)}else if(!e.fall||!V(e,t)){for(let[n,r]of e.runs)r===b2&&e.alive&&r-n>=3&&e.arc[r]-e.arc[n]>=.25*e.length?H(e,t,n):W(e,t,n,r);for(let t=0;t<20;t++){let n=3*t,r=e.x[n+1];!e.off[t]&&B(e.x,n,.8*_(e,t))&&(e.body.prev[n+1]+=e.x[n+1]-r)}}ne(e)}(function(){if(n.type!==`needle`||!n.down){ce=null;return}if(!ce){let t=ue(n.x,n.z);if(t){if(n.y>t.m.x[3*t.k+1]+.4*_(t.m,t.k))return;P(t.m,t.k,`hole`,.2,.6,.4*(s()-.5),1,.4*(s()-.5)),ce=t;return}for(let t of u){if(t.free||(e.sample(t.u,t.v,f),Math.hypot(n.x-f[0],n.z-f[2])>t.mouth+.04||n.y>f[1]+.03))continue;let r=Math.min(18,t.base+1);P(t,r,`hole`,.2,.6,.2*(s()-.5),1,.2*(s()-.5)),ce={m:t,k:r}}return}let{m:t,k:r}=ce;O(t,r)&&(t.alive&&(t.arousal=1),se(t,r,n.x,Math.max(e.height(n.x,n.z)+.5*_(t,r),n.y),n.z))})(),function(t){let r=n.pinch;if(!r||n.gap>r.gap+.5)return;let{m:i,k:a}=r;i.alive&&(i.arousal=1),se(i,a,n.x,e.height(n.x,n.z)+.85*_(i,a),n.z);for(let e=Math.max(0,a-1);e<=Math.min(b2,a+1);e++)O(i,e)&&(i.press[e]=Math.max(i.press[e],(e===a?.9:.5)*C2(.1,.8,n.force)));n.force>.57&&L(i,t*(n.force-.57)*12,a)}(t);for(let e of u)e.body.gone||oe(e);for(let e=0;e<u.length;e++){let t=u[e];for(let n=e+1;n<u.length;n++){let e=u[n];if(Math.hypot(t.x[30]-e.x[30],t.x[32]-e.x[32])>t.length+e.length+.7)continue;let r=t.x,i=e.x;for(let n=0;n<20;n++)if(O(t,n))for(let a=0;a<20;a++){let o=3*n,s=3*a,c=i[s]-r[o],l=i[s+2]-r[o+2],u=.85*(t.radius[n]+e.radius[a]),d=Math.hypot(c,l);if(d>=u||d<1e-5||!O(e,a))continue;let f=(u-d)/d*.2;r[o]-=c*f,r[o+2]-=l*f,i[s]+=c*f,i[s+2]+=l*f}}}for(let e of u)e.body.gone||(pe(e),re(e,t),G(e,t),K(e,t),ae(e,t),J(e,t),ie(e),e.alive||(e.arousal=Math.max(0,e.arousal-t*.7)));for(let n of u){if(!n.free)continue;e.sample(n.u,n.v,n.hole??=[0,0,0]),he(n,t);let r=.7*n.r0;if(Math.abs(n.r-r)<.002)continue;let i=Math.min(1,t*.9);n.r+=(r-n.r)*i,n.lip+=(.55-n.lip)*i,n.stamp++,Math.abs(n.r-(n.stirred??n.r0))>.02&&(n.stirred=n.r,a.stir?.())}},slice:function(e,t,n,r,i){let a=n-e,o=r-t,s=a*a+o*o;if(s<1e-8)return 0;let c=0,l=Math.sqrt(s),d=a/l,f=o/l;for(let l of u){let u=l.x,p=e=>!l.off[e]&&(l.free||e<l.base||E(l,e)),m=e=>!l.free&&e>=l.base&&Math.abs(u[3*e+4]-u[3*e+1])>.45*(l.arc[e+1]-l.arc[e]),h=!1,g=null;for(let e=0;e<y2;e++){if(!l.links[e]||!p(e)||!p(e+1)||m(e)||l.arc[e+1]-l.arc[e]<1e-6)continue;let t=3*e,a=t+3,o=u[a]-u[t],s=u[a+2]-u[t+2],c=o*o+s*s||1e-9,h=S2(((n-u[t])*o+(r-u[t+2])*s)/c,0,1),v=Math.hypot(u[t]+o*h-n,u[t+2]+s*h-r),y=_(l,e);v>.8*y||i>u[t+1]+.5*y||g&&v>=g.off||(g={i:e,off:v,r:y,arc:l.arc[e]+(l.arc[e+1]-l.arc[e])*h,along:(d*o+f*s)/Math.sqrt(c),tx:o/Math.sqrt(c),tz:s/Math.sqrt(c)})}if(g&&Math.abs(g.along)>.87){let e=l.slit;if(e?.stroke===le){e.from=Math.min(e.from,g.arc),e.to=Math.max(e.to,g.arc);let t=e.cut,n=(e.to-e.from)/2+.05;Math.abs(n-t.half)>.02&&(t.half=n,t.arc=(e.from+e.to)/2,t.k=Math.round(D(l,t.arc)),t.open=1,M(l,t.k,N(l,t.k,l.total*.012),.6,t.dx,t.dy,t.dz),w(l))}else l.stroke!==le&&P(l,Math.round(D(l,g.arc)),`slit`,1,.6,-g.tz*.4,1,g.tx*.4,{arc:g.arc,tilt:Math.PI/2,half:.08})&&(l.stroke=le,l.cutAt=g.arc,c++,l.slit={stroke:le,from:g.arc,to:g.arc,cut:l.cuts.find(e=>e.arc===g.arc)});continue}let v=-1,y=1/0;for(let s=0;s<y2;s++){if(!l.links[s]||!p(s)||!p(s+1)||m(s))continue;let c=3*s,d=c+3;if(i>Math.max(u[c+1],u[d+1])+.3*_(l,s)||!e4(e,t,n,r,u[c],u[c+2],u[d],u[d+2]))continue;let f=Math.hypot((u[c]+u[d]-e-n)/2,(u[c+2]+u[d+2]-t-r)/2),h=u[d]-u[c],g=u[d+2]-u[c+2],b=h*o-g*a,x=Math.abs(b)>1e-9?S2(((e-u[c])*o-(t-u[c+2])*a)/b,.001,.999):.5;f<y&&(y=f,v=s+x)}if(v>=0){let e=v|0,t=l.arc[e]+(l.arc[e+1]-l.arc[e])*(v-e);!(l.stroke===le&&Math.abs(t-l.cutAt)<4*l.step)&&R(l,v,d,f)&&(l.stroke=le,l.cutAt=t,c++),h=!0}if(!h){if(g&&l.stroke!==le){let e=S2(1-g.off/(.8*g.r),.2,1),t=-f*g.tx+d*g.tz;l.graze={k:Math.round(D(l,g.arc)),arc:g.arc,stroke:le,dx:-f*.5,dz:d*.5,tilt:Math.atan2(g.along*Math.sign(t||1),Math.abs(t)),half:l.R*(.35+.8*e)}}!l.free&&fe(l,e,t,a,o,s,d,f,i)&&c++}}return c},surface:g,collide:function(e,t,n,r){for(let n of u){let i=n.hole;if(!i)continue;let a=e[t]-i[0],o=e[t+2]-i[2],s=Math.hypot(a,o);if(s>n.r*_1.reach+.2||s<.3*n.r||e[t+1]>i[1]+.3||e[t+1]<i[1]-.25)continue;let c=Math.min(.004,s-.3*n.r)/s;return e[t]-=a*c,e[t+2]-=o*c,r&&(r[t]-=a*c,r[t+2]-=o*c),!0}for(let i of u){let a=i.x;for(let[o,s]of i.runs){let c=3*(o+s>>1),l=(i.arc[s]-i.arc[o])*.75+i.R+.2;if(!(Math.abs(e[t]-a[c])>l||Math.abs(e[t+2]-a[c+2])>l))for(let c=o;c<=s;c++){if(!i.free&&c>=i.base&&!E(i,c))continue;let l=3*c,u=e[t]-a[l],d=e[t+1]-a[l+1],f=e[t+2]-a[l+2],p=_(i,c)*(.6+.4*S2(i.fill[c],0,1))+.04,m=Math.hypot(u,d,f),h,g;if(!(m>=p+.18||m<1e-5)){if(m<p){let e=u,t=f,r=Math.hypot(e,t);if(r<.04){let i=3*Math.max(o,c-1),l=3*Math.min(s,c+1),u=a[l]-a[i],d=a[l+2]-a[i+2],f=n&1?1:-1;e=-d*f,t=u*f,r=Math.hypot(e,t)||1}let i=Math.min(.06,(p-m)*.7)/r;h=e*i,g=t*i}else{let e=Math.hypot(u,f);if(m-p<.02||e<1e-4)continue;let t=Math.min(.0022,(m-p)*.09)/e;h=-u*t,g=-f*t}return e[t]+=h,e[t+1]+=0,e[t+2]+=g,r&&(r[t]+=h,r[t+1]+=0,r[t+2]+=g),!0}}}}return!1},swell:function(e,t){let n=2*$/(t-1),r=(r,i,a,o)=>{let s=2.2*o,c=Math.max(1,Math.ceil((r-s+$)/n)),l=Math.min(t-2,Math.floor((r+s+$)/n)),u=Math.max(1,Math.ceil((i-s+$)/n)),d=Math.min(t-2,Math.floor((i+s+$)/n));for(let s=u;s<=d;s++){let u=s*n-$-i;for(let i=c;i<=l;i++){let c=i*n-$-r,l=a*Math.exp(-(c*c+u*u)/(o*o)),d=s*t+i;l>e[d]&&(e[d]=l)}}};for(let e of u){let t=e.free?.3+.7*Math.exp(-e.since/5):1-.4*e.out/e.length;r(e.u,e.v,(.09+.1*e.size)*t,.38+.34*e.size);let n=e.free?0:v(e);if(n>.05){let i=.2+.2*e.size,a=i*Math.sin(e.sway+e.seed);r(e.u+Math.cos(e.lean+1.8)*a+.8*i*Math.cos(e.lean+3.1),e.v+Math.sin(e.lean+1.8)*a+.8*i*Math.sin(e.lean+3.1),(.055+.06*e.size)*n*t,.26+.22*e.size)}}},under:function(t,n,r=.12,i=!1){let a=null;for(let o of u){for(let e=0;e<20;e++){if(o.off[e]||!o.free&&e>=o.base&&(i||!E(o,e)))continue;let s=3*e,c=_(o,e);Math.hypot(o.x[s]-t,o.x[s+2]-n)>c+r||(a===null||o.x[s+1]+c>a)&&(a=o.x[s+1]+c)}o.free||i||(e.sample(o.u,o.v,f),Math.hypot(f[0]-t,f[2]-n)<o.mouth&&(a===null||f[1]>a)&&(a=f[1]))}return a},touched:function(e,t,n){for(let r of u){let i=r.x;if(!(r.body.gone||Math.abs(e-i[30])>r.length+.4||Math.abs(n-i[32])>r.length+.4))for(let a=0;a<20;a++){if(r.off[a]||!r.free&&a>=r.base&&!E(r,a))continue;let o=3*a;if(!(Math.hypot(e-i[o],t-i[o+1],n-i[o+2])>_(r,a)+.11)&&(Y.m=r,Y.k=a,Y.room=.02*r.radius[a]*r.step/.03-r.coat[a],Y.room>1e-6))return Y}}return null},hollow:function(e,t){let n=0;for(let r of u){if(!r.free)continue;let i=Math.hypot(e-r.u,t-r.v)/r.r;if(i>=_1.reach)continue;let a=-v1(i)*r.r*r.lip;i<1&&!r.pool.full&&(a-=(r.depth-me(r))*Math.min(1,9*(1-i))),n=Math.min(n,a)}return n},capture:function(e){let t=u.filter(e=>e.hole&&!e.pool.full);if(!t.length)return;let n=(e,n,r)=>{for(let i of t){let[t,a,o]=i.hole;if(Math.abs(e-t)>1.15*i.r||Math.abs(r-o)>1.15*i.r)continue;let s=Math.hypot(e-t,r-o);if(s<1.15*i.r&&n<a-.1||s<.55*i.r&&n<a+.1)return i}return null},r=!1;for(let t=0;t<e.count&&!r;t++)r=!e.held[t]&&!e.attached[t]&&!!n(e.x[3*t],e.x[3*t+1],e.x[3*t+2]);if(r){e.remove((t,r,i,a)=>{if(e.held[a]||e.attached[a])return!1;let o=n(t,r,i);if(!o)return!1;let s=o.pool,c=e.volume[a],l=e.pigment[a]>.5?3:0;s.volume+=c,l&&(s.blood+=c);for(let t=0;t<3;t++)s.tone[l+t]+=e.col[3*a+t]*c;return!0});for(let e of t)Object.assign(e.pool,Z(e,e.pool.volume))}},walled:de,dimple:function(e,t){let n=0;for(let r of u){if(r.free)continue;let i=Math.hypot(e-r.u,t-r.v)/r.mouth;i<_1.reach&&(n=Math.min(n,-v1(i)*r.mouth*r.lip))}return n},bodies:function(){let e=[];for(let t of u){if(t.body.gone||t.fall)continue;let n=t.x;for(let[r,i]of t.runs)for(let a=r;a<i;a++){if(!t.free&&a>=t.base&&!(E(t,a)&&E(t,a+1)))continue;let r=3*a;e.push([n[r],n[r+1],n[r+2],n[r+3],n[r+4],n[r+5],(_(t,a)+_(t,a+1))/2])}}return e},juicy:ge,get welled(){return u.reduce((e,t)=>e+t.well.volume+t.well.over,0)},get pooled(){return u.reduce((e,t)=>e+t.pool.volume,0)},get coatVolume(){let e=0;for(let t of u)for(let n=0;n<20;n++)e+=t.coat[n];return e},reveal(){},prick(){},nicked(){},pressed(){return!1},covers(e,t){return!!(ce||((e,t)=>u.find(n=>!n.free&&Math.hypot(n.u-e,n.v-t)<n.mouth+.06))(e,t)||ue(n.x,n.z))},get skewered(){return!!ce&&!ce.m.free},get extracted(){return u.filter(e=>e.free).length},get popped(){return l},get dead(){return u.filter(e=>!e.alive).length},get guts(){let e=0,t=0;for(let n of u)e+=x(n),t+=n.total;return{left:e,total:t}},get time(){return c},spasm:v,thick:_,sever:R}}var r4=.007,i4=.035,a4=.2,o4=.0025,s4=320,c4=(e,t,n)=>Math.max(t,Math.min(n,e));function l4(e,t){let n=1,r=0,i=0;for(let a=0;a<e.n;a++){let o=3*Math.max(0,a-1),s=3*Math.min(e.n-1,a+1),c=e.x[s]-e.x[o],l=e.x[s+1]-e.x[o+1],u=e.x[s+2]-e.x[o+2],d=Math.hypot(c,l,u);d<1e-5&&(c=0,l=-1,u=0,d=1),c/=d,l/=d,u/=d;let f=n*c+r*l+i*u,p=n-c*f,m=r-l*f,h=i-u*f,g=Math.hypot(p,m,h);g<.001&&(p=-c*u,m=-l*u,h=1-u*u,g=Math.hypot(p,m,h)||1),n=p/g,r=m/g,i=h/g;let _=9*a;t[_]=c,t[_+1]=l,t[_+2]=u,t[_+3]=n,t[_+4]=r,t[_+5]=i,t[_+6]=r*u-i*l,t[_+7]=i*c-n*u,t[_+8]=n*l-r*c}return t}var u4=4/48,d4=u4*u4*.22,f4=2,p4=12e5,m4=(e,t,n)=>Math.max(t,Math.min(n,e));function h4(e,t,n,r){let i=Math.atan2(n,t),a=e.sac.rx*(.82+.3*s1(Math.cos(i)*2.3+7,Math.sin(i)*2.3+2)),o=Math.hypot(t,n)/a,s=e.sac.y+e.sac.ry,c=1+.45*(s1(t*3.4+1,n*3.4+5)-.5)+.2*(s1(t*9,n*9)-.5);return{rim:a,q:o,ceil:s,floor:s-(o<1?2*e.sac.ry*r*Math.sqrt(1-o*o)*c:0)}}function g4(e){let t=m4((1-e.q)/.35,0,1);return e.ceil-.45*(1-t*t*(3-2*t))}var _4=30,v4=(e,t,n)=>Math.max(t,Math.min(n,e)),y4=(e,t,n)=>{let r=v4((n-e)/(t-e),0,1);return r*r*(3-2*r)},b4=1,x4=48,S4=2*$/47,C4=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function w4(){let e=new Float32Array(2304),t=new Float32Array(2304),n=new Uint8Array(2304),r=!1,i=0;function a(){for(let e=0;e<2304;e++)n[e]=Math.min(255,Math.round(255*t[e]/b4));i++}return a(),{map:n,get revision(){return i},raise(t,n){n>e[t]&&(e[t]=n,r=!0)},pour(n){if(!r)return!1;let i=1-Math.exp(-n/2.5);r=!1;for(let n=0;n<2304;n++){let a=e[n]-t[n];a>.002?(t[n]+=a*i,r=!0):t[n]=e[n]}return a(),!0},at(e,n){let r=Math.max(0,Math.min(46.999,(e+$)/S4)),i=Math.max(0,Math.min(46.999,(n+$)/S4)),a=r|0,o=i|0,s=r-a,c=i-o,l=o*x4+a;return(t[l]*(1-s)+t[l+1]*s)*(1-c)+(t[l+x4]*(1-s)+t[l+x4+1]*s)*c}}}var T4=.65,E4=1.8,e3=3,t3=4,n3=1.8,r3=.3,i3=2.8,a3=.24,o3=e=>Math.max(a3,e*m_.max),s3=.18,c3={loop:`Unna loop`,fingers:`Fingers`,needle:`Needle`,scalpel:`Scalpel`,gauze:`Gauze`},l3=(e,t)=>Math.max(-t,Math.min(t,e));function u3(e=`pustule`,t={}){let n=function(e,t){let n=l_[e];if(!n)throw RangeError(`Unknown specimen `+e);let r=t.seed??0,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,a=Math.max(.8,Math.min(1.14,t.scale??(r?.82+.32*i():1))),o=fv(t.maturity??(r?.16+.84*i():n.maturity)),s=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t*a])),c=n.paste?[{...n.paste,clear:.2},wg.yellow]:Eg(t.seed??0,t.pus);return{...n,name:e,scale:a,maturity:o,pus:c,sac:s(n.sac),dome:s(n.dome),channel:n.channel*a,orifice:n.orifice*a,volume:n.volume*a**3}}(e,t),r=function(e){let t=e.layers,n=t.length,r=s_*n*s_,i=new Float64Array(s_);for(let e=0;e<s_;e++)i[e]=f_(e);let a=(e,t,r)=>(r*n+t)*s_+e,o=new Float64Array(r*3),s=new Float64Array(r*3),c=new Float64Array(r*3),l=new Float32Array(r),u=new Float32Array(r),d=new Float32Array(r),f=new Float32Array(r),p=new Float32Array(r),m=new Float32Array(r),h=new Float32Array(r),g=new Float32Array(r),_=new Float32Array(s_*s_),v=new Float64Array(s_*s_),y=t.map((e,n)=>n?(e-t[n-1])*.24:0),b=t.map(e=>t[0]+.24*(e-t[0])),{sac:x}=e,S=1,C=(e,t,n,r=1)=>(e*e+n*n)/(x.rx*x.rx)+(t-x.y)**2/(x.ry*x.ry)<r*r;for(let r=0;r<s_;r++)for(let o=0;o<s_;o++){let s=i[o]*i[o]+i[r]*i[r],p=s/e.dome.r**2;for(let m=0;m<n;m++){let n=a(o,m,r),g=n*3,_=Math.max(0,1+t[m]/Math.max(1.6,-x.y));u[n]=e.dome.h*Math.exp(-p*p)*_,f[n]=.28*Math.exp(-2.2*p)*_**2,d[n]=.42*Math.exp(-.5*p)*Math.max(0,1+t[m]/3),h[n]=.62*Math.exp(-((s/5.3)**1.6))*Math.max(0,1+t[m]/3),c[g]=i[o],c[g+1]=t[m]+u[n]+u_(i[o],i[r])*(1-t[m]/t[0]),c[g+2]=i[r],l[n]=m===0||o===0||o===s_-1||r===0||r===s_-1?0:1}}o.set(c),s.set(c);let w=[],T=[],E=[],D=[],O=(e,t,n)=>{(l[e]||l[t])&&(w.push(e*3),T.push(t*3),D.push(n),E.push(Math.hypot(c[e*3]-c[t*3],c[e*3+1]-c[t*3+1],c[e*3+2]-c[t*3+2])))},k=[],A=[],j=[],M=[],N=[],P=0;for(let r=0;r<s_;r++)for(let o=0;o<n;o++)for(let s=0;s<s_;s++){let l=t[o]>-e.epi-.01,u=t[o]>-e.dermis,d=l?.55:u?.36:.13,f=l?.3:u?.2:.07,p=C(i[s],t[o],i[r])?.35:1,m=a(s,o,r);s<s_-1&&O(m,m+1,d*p),o<n-1&&O(m,m+s_,d*p),r<s_-1&&O(m,m+s_*n,d*p);let h=Math.hypot(i[s],i[r]);if(o<n-1&&o>0&&s>0&&r>0&&s<s_-1&&r<s_-1){let e=(t[o]+t[o+1])/2,n=(h-x.rx)/(.52+.4*x.ry),a=(e-x.y*.55)/(.47+x.ry),d=Math.exp(-n*n-a*a);if(d>.08){let e=d*(i[s+1]-i[s-1])*(i[r+1]-i[r-1])*(t[o+1]-t[o]),n=c[(m+s_)*3+1]-c[m*3+1];M.push({n:m,weight:e,inv:1/n,modulus:l?220:u?155:35}),P+=e}}if(o===n-1&&h<e.dome.r*.85)for(let e of[1,s_*n]){let t=m*3,n=(m+e)*3;N.push({a:t,b:n,inv:1/Math.hypot(c[n]-c[t],c[n+1]-c[t+1],c[n+2]-c[t+2])})}if(s<s_-1&&o<n-1&&r<s_-1){let n=[];for(let e=0;e<8;e++)n.push(a(s+(e&1),o+(e>>1&1),r+(e>>2))*3);for(let e=0;e<4;e++)O(n[e]/3,n[7-e]/3,f*p);let c=(i[s]+i[s+1])/2,l=(t[o]+t[o+1])/2;C(c,l,(i[r]+i[r+1])/2,1.12)&&A.push(j.length),k.push(...n),j.push(l>-e.dermis?.55:.3)}}let F=Int32Array.from(w),I=Int32Array.from(T),L=Float32Array.from(E),R=Float32Array.from(D),ee=Int32Array.from(k),te=Int32Array.from(A),z=Float32Array.from(j),B=Float64Array.from(F,e=>l[e/3]),V=Float64Array.from(I,e=>l[e/3]),H=B.map((e,t)=>1/(e+V[t])),U=Float64Array.from(L,e=>1/e),W=z.length,ne=new Float32Array(W),re=new Float32Array(W),G=new Float64Array(12);function K(e,t){let n=e*8,r=ee[n],i=ee[n+1],a=ee[n+2],s=ee[n+3],c=ee[n+4],u=ee[n+5],d=ee[n+6],f=ee[n+7],p=o[f]-o[r],m=o[d]-o[i],h=o[u]-o[a],g=o[c]-o[s],_=o[f+1]-o[r+1],v=o[d+1]-o[i+1],y=o[u+1]-o[a+1],b=o[c+1]-o[s+1],x=o[f+2]-o[r+2],S=o[d+2]-o[i+2],C=o[u+2]-o[a+2],w=o[c+2]-o[s+2],T=(p-m+h-g)*.25,E=(_-v+y-b)*.25,D=(x-S+C-w)*.25,O=(p+m-h-g)*.25,k=(_+v-y-b)*.25,A=(x+S-C-w)*.25,j=(p+m+h+g)*.25,M=(_+v+y+b)*.25,N=(x+S+C+w)*.25,P=k*N-A*M,F=A*j-O*N,I=O*M-k*j,L=T*P+E*F+D*I;if(!t||Math.abs(L-re[e])<2e-4*ne[e])return L;let R=M*D-N*E,te=N*T-j*D,B=j*E-M*T,V=E*A-D*k,H=D*O-T*A,U=T*k-E*O,W=0;for(let e=0;e<4;e++){let t=ee[n+e],r=ee[n+7-e],i=e&1?-1:1,a=e&2?-1:1,o=i*P+a*R+V,s=i*F+a*te+H,c=i*I+a*B+U;G[e*3]=o,G[e*3+1]=s,G[e*3+2]=c,W+=(l[t/3]+l[r/3])*(o*o+s*s+c*c)}if(W<1e-9)return L;let K=4*z[e]*(L-re[e])/W;for(let e=0;e<4;e++){let t=ee[n+e],r=ee[n+7-e],i=K*l[t/3],a=K*l[r/3],s=G[e*3],c=G[e*3+1],u=G[e*3+2];o[t]+=i*s,o[t+1]+=i*c,o[t+2]+=i*u,o[r]-=a*s,o[r+1]-=a*c,o[r+2]-=a*u}return L}for(let e=0;e<W;e++)re[e]=ne[e]=K(e,!1);let q=0;for(let e of te)q+=ne[e],z[e]=.12;function ie(e,t){let n=c[t]-c[e],r=c[t+2]-c[e+2],i=o[t]-o[e]-n,a=o[t+2]-o[e+2]-r,s=i*i+a*a,u=(n*n+r*r)*.14;if(s<=u)return;let d=l[e/3],f=l[t/3],p=(1-Math.sqrt(u/s))/(d+f);o[e]+=i*p*d,o[e+2]+=a*p*d,o[t]-=i*p*f,o[t+2]-=a*p*f}let ae=[];for(let e=0;e<s_;e++)for(let t=0;t<s_;t++){if(t>0&&t<s_-1&&e>0&&e<s_-1)continue;let r=Math.max(1,Math.min(s_-2,t)),i=Math.max(1,Math.min(s_-2,e));for(let o=1;o<n;o++)ae.push(a(t,o,e)*3+1,a(r,o,i)*3+1)}function J(e){for(let t=0;t<ae.length;t+=2){let n=ae[t],r=ae[t+1];o[n]=s[n]=c[n]+e*(o[r]-c[r])}}let oe={spec:e,N:s_,NY:n,X:i,Y:t,pos:o,rest:c,w:l,id:a,count:r,marks:_,strain:0,volumeRatio:1,stress:0,stretch:0,edema:0,inflation:0,inflammation:0,swelling:0,slack:0,setFill(e){S=.08+.92*e},step(e,t,i=1/180){let x=.3+.7*e,C=1-Math.exp(-i/1.7),w=Math.exp(-i*36),T=26*i;J(0);for(let e=0,t=0;t<r;t++,e+=3){if(!l[t])continue;let n=u[t]*(S-1)+oe.edema*d[t]+oe.inflation*f[t]+oe.swelling*h[t]*(1-.72*oe.slack)+g[t];p[t]+=C*((o[e+1]-c[e+1]-n)*.35-p[t]);let r=m[t]=n+p[t];for(let t=0;t<3;t++){let n=Math.max(-T,Math.min(T,(o[e+t]-s[e+t])*w));s[e+t]=o[e+t],o[e+t]+=n+(c[e+t]-o[e+t])*.012}o[e+1]-=r*.988}for(let e=0,t=F.length;e<t;e++){let t=F[e],n=I[e],r=o[n]-o[t],i=o[n+1]-o[t+1],a=o[n+2]-o[t+2],s=Math.sqrt(r*r+i*i+a*a)||1e-6,c=s-L[e],l=c*U[e],u=R[e]*(1+4*l*l);u>.92&&(u=.92);let d=u*c*H[e]/s,f=d*B[e],p=d*V[e];o[t]+=r*f,o[t+1]+=i*f,o[t+2]+=a*f,o[n]-=r*p,o[n+1]-=i*p,o[n+2]-=a*p}for(let e=0;e<r;e++)o[e*3+1]+=m[e];for(let e of te)re[e]=ne[e]*x;for(let e=0;e<W;e++)K(e,!0);for(let e=1;e<s_-1;e++)for(let t=1;t<s_-1;t++){let r=a(t,n-1,e)*3;ie(r,r+3),ie(r,r+3*s_*n),t===1&&ie(r,r-3),e===1&&ie(r,r-3*s_*n),v[e*s_+t]=o[r+1]}for(let e=s_-2;e>0;e--)for(let t=s_-2;t>0;t--){let r=a(t,n-1,e)*3;ie(r,r-3),ie(r,r-3*s_*n)}t&&t(o,l);let E=Math.exp(-i/22),D=0;for(let e=1;e<s_-1;e++)for(let t=1;t<s_-1;t++){let r=e*s_+t,s=a(t,n-1,e),c=Math.max(0,v[r]-o[s*3+1]);for(let e=n-1,t=s*3+1;e>1;e--,t-=3*s_){let n=o[t]-y[e];o[t-3*s_]=Math.max(b[e-1],Math.min(n,o[t-3*s_]))}let l=Math.min(1,c*18);_[r]=Math.min(1,_[r]*E+i*l*.72),D+=l*d[s]}oe.edema+=i*(Math.min(1,D/7)*.085+oe.inflammation*.55)*(1-oe.edema),oe.edema*=Math.exp(-i/17),function(e){let t=0,n=0,r=0;for(let e of te)t+=K(e,!1);for(let e=0;e<M.length;e++){let{n:t,weight:r,inv:i,modulus:a}=M[e],s=o[(t+s_)*3+1]-o[t*3+1]-(m[t+s_]-m[t]),c=Math.min(.85,Math.max(0,1-s*i));n+=r*a*c*(1+4*c*c)}for(let e=0;e<N.length;e++){let{a:t,b:n,inv:i}=N[e],a=o[n]-o[t],s=o[n+1]-o[t+1],c=o[n+2]-o[t+2],l=Math.max(0,Math.sqrt(a*a+s*s+c*c)*i-1);r+=l*l}oe.volumeRatio=t/q,oe.strain=e-oe.volumeRatio,oe.stress=n/P,oe.stretch=Math.sqrt(r/N.length)}(x),J(.72)},swellBy(e){for(let r=0;r<s_;r++)for(let o=0;o<s_;o++){let s=e(i[o],i[r]);for(let e=0;e<n;e++)g[a(o,e,r)]=s*Math.max(0,1+t[e]/3)}},weights(e,n,r){let o=(e,t)=>{let n=0;for(;n<e.length-2&&t>e[n+1];)n++;return[n,Math.min(1,Math.max(0,(t-e[n])/(e[n+1]-e[n])))]},[s,c]=o(i,e),[l,u]=o(t,n),[d,f]=o(i,r),p=[],m=[];for(let e=0;e<8;e++)p.push(a(s+(e&1),l+(e>>1&1),d+(e>>2))*3),m.push((e&1?c:1-c)*(e&2?u:1-u)*(e&4?f:1-f));return{n:p,f:m}},map(e,r,s,c){let l=0,u=0,d=0;for(;l<s_-2&&e>i[l+1];)l++;for(;u<n-2&&r>t[u+1];)u++;for(;d<s_-2&&s>i[d+1];)d++;let f=Math.min(1,Math.max(0,(e-i[l])/(i[l+1]-i[l]))),p=Math.min(1,Math.max(0,(r-t[u])/(t[u+1]-t[u]))),m=Math.min(1,Math.max(0,(s-i[d])/(i[d+1]-i[d]))),h=a(l,u,d)*3,g=h+s_*3,_=h+s_*n*3,v=g+s_*n*3;for(let e=0;e<3;e++){let t=(o[h+e]*(1-f)+o[h+e+3]*f)*(1-p)+(o[g+e]*(1-f)+o[g+e+3]*f)*p,n=(o[_+e]*(1-f)+o[_+e+3]*f)*(1-p)+(o[v+e]*(1-f)+o[v+e+3]*f)*p;c[e]=t*(1-m)+n*m}return c},insideSac:C};return oe}(n),i=p_(r),a=dv(n.maggots?Eg(0,[`yellow`,`yellow`]):n.pus);r.step(1,null),i.update();let o={open:n.open,orifice:n.open?n.orifice:0,torn:!1,internal:!1,spread:0,stretch:0,damage:0,pain:0,edema:0,leaked:0,left:n.volume,P:0,emitted:0,debt:0,plugged:!!n.comedo,bed:0,tb:null,bleed:0,blood:0,bloodDebt:0,cavity:1,trauma:0,lanced:!1},s={type:`loop`,x:2.5,z:0,force:.55,down:!1,y:2,gap:6,press:0,reaction:0,load:0,cover:0,absorbed:0,absorbedBlood:0,pinch:null},c={angle:0,cut:null,speed:0},l=function(e,t,n){let{N:r,NY:i,X:a,id:o,rest:s,spec:c}=e,l=a.map((e,t)=>t&&t<r-1?(a[t+1]-a[t-1])*.5:0),u=n,d=u.gap,f=u.x,p=u.z;function m(e,t){let n=e-u.x,r=t-u.z;if(u.type===`loop`){if(Math.abs(r)>x1.R+2||n>x1.R+2||n<-6.5)return 1/0;let e=Math.sqrt(n*n+r*r)-x1.R,t=Math.abs(e),i=e>0?t0:E1,a=e>0?n0:e0,o=t<i*a?u.y-Math.sqrt(T1*T1-t*t):u.y-a+i*(t-i*a);if(n>=-x1.R||Math.abs(r)>1.6)return o;let s=Math.min(1,(-n-x1.R)/(3.2-x1.R)),c=Math.max(0,(-n-3.2)/2.8),l=f0((-n-2.9)/.6,0,1),d=.9*s+1.9*c,f=T1+(.36-T1)*l+.25*c,p=Math.abs(r-.2*c),m=f*.74,h=p<m?-Math.sqrt(f*f-p*p):(p-m)*1.1-f*.673;return Math.min(o,u.y+d+h*(1.13+.09*l))}if(u.type===`fingers`){let[e,t]=C1(u.yaw||0,n,r),i=d0(Math.abs(e)-(u.gap/2+S1*.8))+d0(t*.8);return i<r0*r0?u.y+S1-Math.sqrt(S1*S1-i):i<16?u.y+S1-i0+a0*(Math.sqrt(i)-r0):1/0}if(u.type!==`gauze`)return 1/0;let i=l0(n,r);return i<3?u.y+u0(i):1/0}let h=u.x,g=u.y,_=u.z,v=u.gap,y=u.type;function b(e,t,n,r,i,a,o){let s=e[t]-n,c=e[t+2]-i,l=e[t+1]-r;if(u.type===`loop`){let n=x1.r+.09;if(Math.abs(l)>n)return!1;let i=Math.sqrt(s*s+c*c)||1e-6,a=i-x1.R,u=Math.sqrt(a*a+l*l);if(u>=n)return!1;let d=n/(u||1e-6)-1,f=e[t+1]+(u<1e-6?n:l*d)<o,p=Math.max(e[t+1],o)-r;if(f&&Math.abs(p)<n){let o=(a<0?-1:1)*Math.sqrt(n*n-p*p)-a;e[t]+=s/i*o,e[t+2]+=c/i*o,e[t+1]=r+p}else u<1e-6?e[t+1]+=n:(e[t]+=s/i*a*d,e[t+2]+=c/i*a*d,e[t+1]+=l*d);return!0}let d=u.yaw||0,[f,p]=C1(d,s,c),m=f-(Math.sign(f)||1)*(a*.5+S1*.8),h=l-S1,g=Math.sqrt(m*m+h*h+d0(p*.8));if(g>=1.79)return!1;let _=1.79/(g||1e-6)-1,[v,y]=w1(d,m*_,p*_);return e[t]+=v,e[t+1]=Math.max(e[t+1]+h*_,Math.min(e[t+1],o)),e[t+2]+=y,!0}function x(e,t,n){if(u.type!==`loop`&&u.type!==`fingers`)return!1;let r=u.type===`fingers`,i=u.x-h,a=u.y-g,o=u.z-_,s=r?u.gap-v:0,c=Math.abs(i)+Math.abs(a)+Math.abs(o)+Math.abs(s)*.5,l=r?.6:.18;if(c<=l||c>6||y!==u.type||!u.down&&u.press<.3)return b(e,t,u.x,u.y,u.z,u.gap,n);let d=(r?6.5:x1.R+.4)+c;if(Math.abs(e[t]-u.x)>d||Math.abs(e[t+2]-u.z)>d)return!1;let f=!1,p=e[t],m=e[t+2];for(let r=1,u=Math.ceil(c/l);r<=u;r++){let c=r/u;b(e,t,h+i*c,g+a*c,_+o*c,v+s*c,n)&&(f=!0)}let x=f?Math.hypot(e[t]-p,e[t+2]-m):0;return x>.45&&(e[t]=p+(e[t]-p)*.45/x,e[t+2]=m+(e[t+2]-m)*.45/x),f}return{move:function(e,t){let n=u.type===`loop`,r=u.type===`fingers`;if(r&&u.pinch&&u.down){u.load=0,u.y=p0(u.y,u.pinch.y,6,e),u.gap=p0(u.gap,u.pinch.gap,14,e);return}let i=n?1.1:r?5.4:1.4;if(u.load=u.down?i*u.force*u.press:0,u.down){let t=n?3.8:5,a=(u.load-u.reaction)/i,o=u.reaction<1e-5?-t:f0(-a*15,-t,t),s=n?x1.R:r?u.gap/2+1:1.5,l=f0(($-Math.max(Math.abs(u.x),Math.abs(u.z))-.5*s)/2,0,1),d=Math.min(1.6,-c.layers[0]*.39)*(.28+.72*l);u.y=Math.max(u_(u.x,u.z)-d+(n?x1.r:0),u.y+e*o)}else u.y=p0(u.y,t?5.7:1.65,8,e);if(r){let t=Math.max(0,(u.load-.35*u.reaction)/i);u.grip=u.down?Math.min(1,(u.grip??0)+(u.reaction>.05?e/3.5:0)):0;let n=3.6-2.7*t,r=Math.max(Math.min(n,1.95),n-1.8*u.force*u.grip);u.gap=p0(u.gap,u.down?r:6,u.down?3.8:12,e)}},ceiling:m,solidAt:function(e,t){let n=e-u.x,r=t-u.z;if(u.type===`loop`){let e=Math.abs(Math.sqrt(n*n+r*r)-x1.R);return e<T1?u.y-Math.sqrt(T1*T1-e*e):1/0}if(u.type===`fingers`){let[e,t]=C1(u.yaw||0,n,r),i=d0(Math.abs(e)-(u.gap/2+S1*.8))+d0(t*.8);return i<r0*r0?u.y+S1-Math.sqrt(S1*S1-i):1/0}return u.type===`gauze`&&l0(n,r)<s0*.5?u.y:1/0},project:function(e){let t=f0((u.gap-d)*.5,-.05,.05),n=f0(u.x-f,-.04,.04),h=f0(u.z-p,-.04,.04);d=u.gap,f=u.x,p=u.z;let g=0,_=0;if(u.type!==`needle`&&u.type!==`scalpel`)for(let d=1;d<r-1;d++)for(let f=1;f<r-1;f++){let p=o(f,i-1,d)*3,v=m(e[p],e[p+2]);if(e[p+1]<v-.003)continue;let y=Math.max(0,s[p+1]-v),b=315/-c.layers[0],x=1+3*f0(1-($-Math.max(Math.abs(a[f]),Math.abs(a[d])))/2.2,0,1),S=b*y*(1+.38*y*y)*x,C=u.type===`loop`?Math.abs(Math.sqrt(d0(e[p]-u.x)+d0(e[p+2]-u.z))-x1.R):0,w=u.type===`loop`?f0((.32-C)/.14,0,1):u.type===`gauze`?f0(1-l0(e[p]-u.x,e[p+2]-u.z)/s0,0,1):1,T=S*l[f]*l[d]*w;g+=T;let E=d0(a[f])+d0(a[d]),D=Math.max(.42,c.sac.rx*.54);if(u.type!==`fingers`&&E<D*D&&(_+=T/(Math.PI*D*D)),u.type===`fingers`&&!u.pinch){let n=u.yaw||0,r=Math.sign(C1(n,e[p]-u.x,e[p+2]-u.z)[0])*t*.86;e[p]+=r*Math.cos(n),e[p+2]-=r*Math.sin(n)}u.pinch||(e[p]+=n*.52,e[p+2]+=h*.52);let O=Math.min(v,m(e[p],e[p+2]));for(let t=0;t<3;t++){let n=p-t*r*3;e[n+1]=Math.min(e[n+1],O-t*.08)}}u.reaction+=(g*.001-u.reaction)*.32,u.cover=_},trim:function(){if(u.type===`needle`||u.type===`scalpel`)return;let e=t.out,n=u.y-(u.type===`loop`?T1*1.13:0);for(let r=0;r<e.length;r+=3)if(e[r+1]>n){let n=m(e[r],e[r+2]);n<e[r+1]&&(e[r+1]=n,t.revision++)}},collide:(e,t)=>x(e,t,-1/0),rest:x,settled:()=>{h=u.x,g=u.y,_=u.z,v=u.gap,y=u.type}}}(r,i,s),u=c1(),d=function(){let e=function(){if(ly)return ly;let e=ey(Tv());ly=new Float32Array(ny*ny);for(let t=0;t<ny;t++)for(let n=0;n<ny;n++){let r=e.at((n+.5)*ry-($-7),(t+.5)*ry-($-7));ly[t*ny+n]=.007*r.furrow+.0065*r.net}return ly}(),t=new Float32Array(ny*ny),n=new Float32Array(ny*ny),r=new Float32Array(ny*ny),i=new Float32Array(ny*ny),a=new Float32Array(ny*ny),o=new Float32Array(ny*ny),s=new Float32Array(ny*ny),c=new Float32Array(ny*ny),l=Math.ceil(ny/2),u=new Uint32Array(l*l),d=100,f=null,p=0,m=0,h=0,g={amount:new Float32Array(ny*ny),blood:new Float32Array(ny*ny),set:new Float32Array(ny*ny),dirt:new Float32Array(ny*ny)},_=new Float32Array(ny*ny),v=null,y=0,b=0,x=e=>Math.max(1,Math.min(ny-2,e)),S=e=>Math.floor((e+$)/ry);function C(e,t,n,r){f?(f[0]=Math.min(f[0],e),f[1]=Math.min(f[1],t),f[2]=Math.max(f[2],n),f[3]=Math.max(f[3],r)):f=[e,t,n,r]}function w(e,a,o,s,l=0){let u=t[e]+a;u<=0||(n[e]+=(o-n[e])*a/u,r[e]+=(s-r[e])*a/u,i[e]+=(l-i[e])*a/u,c[e]*=t[e]/u,t[e]=u)}let T=()=>{d++},E=e=>u[(Math.floor(e/ny)>>1)*l+(e%ny>>1)]+cy>=d,D=(e,t)=>x(S(t))*ny+x(S(e));return{amount:t,blood:n,set:r,dirt:i,depth:e,lane:s,raked:c,add:function(n,r,i,a,o=.1,s=0,c=0){let l=x(S(n-o)),u=x(S(n+o)),d=x(S(r-o)),f=x(S(r+o)),p=0,g=(e,t)=>Math.max(0,1-(((e+.5)*ry-$-n)**2+((t+.5)*ry-$-r)**2)/(o*o));for(let n=d;n<=f;n++)for(let r=l;r<=u;r++)p+=g(r,n)*+(t[n*ny+r]<.014+e[n*ny+r]);if(!p)return 0;let _=i/(p*iy),v=0;for(let n=d;n<=f;n++)for(let r=l;r<=u;r++){let i=n*ny+r,o=.014+e[i]-t[i];if(o<=0)continue;let l=Math.min(o,g(r,n)*_);w(i,l,a,s,c),v+=l*iy}return h+=v,v&&(C(l,d,u,f),m++),v},coat:function(e,t,n,r,i=.12,a=0,o=0){let s=x(S(e-i)),c=x(S(e+i)),l=x(S(t-i)),u=x(S(t+i)),{amount:d,blood:f,set:p,dirt:m}=g,y=(n,r)=>Math.max(0,1-(((n+.5)*ry-$-e)**2+((r+.5)*ry-$-t)**2)/(i*i)),C=0,w=0;for(let e=l;e<=u;e++)for(let t=s;t<=c;t++)d[e*ny+t]<.014&&(C+=y(t,e));if(!C)return 0;let T=n/(C*iy);for(let e=l;e<=u;e++)for(let t=s;t<=c;t++){let n=e*ny+t,i=Math.min(.014-d[n],y(t,e)*T);if(i<=0)continue;let s=d[n]+i;f[n]+=(r-f[n])*i/s,p[n]+=(a-p[n])*i/s,m[n]+=(o-m[n])*i/s,d[n]=s,_[n]=Math.max(_[n],s),w+=i*iy}return h+=w,w&&(v?(v[0]=Math.min(v[0],s),v[1]=Math.min(v[1],l),v[2]=Math.max(v[2],c),v[3]=Math.max(v[3],u)):v=[s,l,c,u],b++),w},step:function(s){(y+=s)>=.5&&(v&&function(e){let{amount:t,blood:n,set:r}=g,[i,a,o,s]=v;for(let c=a;c<=s;c++)for(let a=i;a<=o;a++){let i=c*ny+a;t[i]>1e-6&&(r[i]=Math.min(1,r[i]+e/(n[i]>.4?90:200)))}b++}(y),y=0),(p+=s)<ay||(f&&function(s){let[c,l,u,d]=f;c=x(c-1),l=x(l-1),u=x(u+1),d=x(d+1);let p=ny,h=ny,g=-1,_=-1;for(let e=l;e<=d;e++)for(let t=c;t<=u;t++)o[e*ny+t]=0;let v=[-1,1,-ny,ny,-ny-1,-ny+1,ny-1,ny+1];for(let f=l;f<=d;f++)for(let l=c;l<=u;l++){let c=f*ny+l,u=t[c];if(u<=sy)continue;let d=(1-r[c])*(.03+.97*n[c]*n[c]);if(d<.02)continue;let p=u-e[c]*1.6,m=u-sy;for(let l=0;l<8;l++){let u=c+v[l],f=t[u],h=f>sy||a[u]>.4?0:E(u)?Math.max(.001,oy-e[u]*.85):1,g=p-(f-e[u]*1.6)-h;if(g<=0)continue;let _=Math.min(m,g*(l<4?.13:.08)*d*Math.min(1,s/ay));if(_<=0)continue;m-=_,o[c]-=_;let y=_/(f+o[u]+_||1);n[u]+=(n[c]-n[u])*Math.min(1,y),r[u]+=(r[c]-r[u])*Math.min(1,y),i[u]+=(i[c]-i[u])*Math.min(1,y),o[u]+=_}}for(let e=Math.max(1,l-1);e<=Math.min(ny-2,d+1);e++)for(let i=Math.max(1,c-1);i<=Math.min(ny-2,u+1);i++){let f=e*ny+i;i>=c&&i<=u&&e>=l&&e<=d?t[f]+=o[f]:o[f]&&(t[f]+=o[f],o[f]=0),t[f]<=1e-6&&a[f]<=.02||(t[f]>.0015?a[f]+=(1-a[f])*Math.min(1,s/2.5):a[f]*=Math.exp(-s/40),t[f]>1e-6&&(r[f]=Math.min(1,r[f]+s/(n[f]>.4?38:120)*(t[f]<.006?2:1))),i<p&&(p=i),i>g&&(g=i),e<h&&(h=e),e>_&&(_=e))}f=g<0?null:[p,h,g,_],m++}(p),p=0)},wipe:function(o,l,u,d,f,p,y,T,E){let D=x(S(o-u)),O=x(S(o+u)),k=x(S(l-u)),A=x(S(l+u)),j=0,M=0,N=Math.hypot(d,f),P=Math.min(.85,N/ry*.5),F=Math.max(1,Math.min(8,Math.round(N/ry*2.5))),I=N?Math.round(d/N*F):0,L=N?Math.round(f/N*F):0,R=I>0?-1:1,ee=L>0?-1:1,te=N>.002,z=te?-f/N:0,B=te?d/N:0;for(let u=ee>0?k:A;u>=k&&u<=A;u+=ee)for(let d=R>0?D:O;d>=D&&d<=O;d+=R){let f=u*ny+d;if(t[f]<=0||!T((d+.5)*ry-$,(u+.5)*ry-$))continue;let m=Math.max(0,t[f]-e[f]*(y?.2:.45)-3e-4)*(1-(y?.45:.7)*r[f]);if(y){let e=m*Math.min(1,p*9);t[f]-=e,j+=e*iy,M+=e*iy*n[f],E?.((d+.5)*ry-$,(u+.5)*ry-$,e*iy,n[f])}let h=((d+.5)*ry-$-o)*z+((u+.5)*ry-$-l)*B;if(te&&(s[f]=h,c[f]=1),I||L){let o=x(u+L)*ny+x(d+I),l=Math.min(.03+e[o]-t[o],Math.max(0,t[f]-e[f]*.45)*P*(1-.8*r[f]));l>0&&o!==f&&(w(o,l,n[f],r[f],i[f]),t[f]-=l,a[o]=Math.max(a[o],.6),te&&(s[o]=h,c[o]=1))}}if(y&&v&&N>0){let{amount:e,blood:t}=g,n=N/(2*u)/3;for(let r=k;r<=A;r++)for(let i=D;i<=O;i++){let a=r*ny+i;if(e[a]<=1e-6||!T((i+.5)*ry-$,(r+.5)*ry-$))continue;let o=Math.min(e[a],_[a]*n);e[a]-=o,j+=o*iy,M+=o*iy*t[a],e[a]<_[a]*.04&&(j+=e[a]*iy,M+=e[a]*iy*t[a],e[a]=_[a]=0),E?.((i+.5)*ry-$,(r+.5)*ry-$,o*iy,t[a]),b++}}return h-=j,C(x(D+Math.min(0,I)),x(k+Math.min(0,L)),x(O+Math.max(0,I)),x(A+Math.max(0,L))),m++,[j,M]},tether:function(e,t,n){let r=(e+$)/(2*ry),i=(t+$)/(2*ry),a=n/(2*ry);for(let e=Math.max(0,Math.floor(i-a));e<=Math.min(l-1,Math.floor(i+a));e++)for(let t=Math.max(0,Math.floor(r-a));t<=Math.min(l-1,Math.floor(r+a));t++)(t+.5-r)**2+(e+.5-i)**2<=a*a&&(u[e*l+t]=d)},beat:T,inner:{...g,get box(){return v},get revision(){return b}},wetness:(e,t)=>a[D(e,t)],thickness:(e,n)=>t[D(e,n)],get box(){return f},get revision(){return m},get volume(){return h}}}(),f=function(){let e=2304,t=new Float32Array(e),n=new Float32Array(e),r=new Float32Array(e),i=new Float32Array(e);for(let e=0,t=0;e<48;e++)for(let n=0;n<48;n++,t++)i[t]=d4*(.45+1.1*s1(n*.37+3,e*.37+8));let a=0,o=0,s=0;for(let t=0;t<e;t++)s+=i[t];let c=e=>t[e]+n[e]+r[e],l=48,u=48,d=-1,f=-1;function p(e,t){e<l&&(l=e),e>d&&(d=e),t<u&&(u=t),t>f&&(f=t)}let m=()=>{l=u=48,d=f=-1};return{pus:t,blood:n,sebum:r,deposit:function(e,i,s,c=0,l=0){if(!(s>0))return;let u=Math.max(1,Math.min(46,Math.floor((e+2)/u4))),d=Math.max(1,Math.min(46,Math.floor((i+2)/u4))),f=d*48+u;a+=s,o++,n[f]+=s*c,r[f]+=s*l,t[f]+=s*Math.max(0,1-c-l),p(u,d)},settle:function(){if(d<0)return;if(a>s)return m();let e=!1;for(let a=0;a<f4;a++){let o=l,s=u,h=d,g=f,_=a&1;m(),e=!1;for(let a=s;a<=g;a++)for(let l=o;l<=h;l++){let u=_?o+h-l:l,d=_?s+g-a:a,f=d*48+u,m=c(f),v=m-i[f];if(v<=30555555555555554e-21)continue;let y=v/m/4*(m>i[f]*3?1:.75),b=t[f]*y,x=n[f]*y,S=r[f]*y,C=0;u>0&&(t[f-1]+=b,n[f-1]+=x,r[f-1]+=S,p(u-1,d),C++),u<47&&(t[f+1]+=b,n[f+1]+=x,r[f+1]+=S,p(u+1,d),C++),d>0&&(t[f-48]+=b,n[f-48]+=x,r[f-48]+=S,p(u,d-1),C++),d<47&&(t[f+48]+=b,n[f+48]+=x,r[f+48]+=S,p(u,d+1),C++),t[f]-=b*C,n[f]-=x*C,r[f]-=S*C,p(u,d),e=!0}if(!e)break}e&&o++},reset:function(){a&&(t.fill(0),n.fill(0),r.fill(0),a=0,o++,m())},get volume(){return a},get revision(){return o}}}(),p=n.maggots?n4(i,l,s,f,t.seed??0,{spill:(...e)=>function(e,t,n,r,o,s,c,l,u,f){let m=Math.hypot(r,o,s);if(m>6)for(let t=0;t<11;t++){let t=f+.15+1.6*q(),r=(q()-.5)*2.2,a=e+(l*Math.cos(r)-u*Math.sin(r))*t,o=n+(u*Math.cos(r)+l*Math.sin(r))*t;i.material(a,o,U),c-=d.add(U[0],U[2],Math.min(c,.13*c),.04,.05+.14*q(),0,yn().grime)}let h=m<1.5;if(m<=6)for(let t=0;t<(h?2:5);t++){let t=f*.8+.45*q(),r=e+l*t+.4*(q()-.5),a=n+u*t+.4*(q()-.5);i.material(r,a,U),p.hollow(U[0],U[2])<-.1||(c-=d.add(U[0],U[2],(h?.2:.34)*c,.04,.11+.1*q(),0,yn().grime))}let g=Math.max(1,Math.round(c/_0)),_=c/g,v=yn();for(let i=0;i<g;i++){i%3==0&&(v=yn());let{runny:c,tone:d,grime:p}=v;if(m>6){i%5==0&&Cn++;let a=.55+i%5*.75/4+.3*q(),l=.34*m;bn.push({x:e,y:t,z:n,volume:_,runny:Math.max(.25,c),tone:d,grime:p,jet:Cn,vx:r*a+l*(q()-.5),vy:o*a+l*q(),vz:s*a+l*(q()-.5)});continue}let g=f+(h?.06:.5)*q(),y=h?.08:.3,b=e+l*g+y*(q()-.5),x=n+u*g+y*(q()-.5),S=a.add(b,R(b,x)+(h?.05:.09+.04*q()),x,0);if(S<0)return;a.volume[S]=_,a.runny[S]=h?Math.max(.9,c):c,a.tone[S]=d,a.grime[S]=p,a.tint(S)}}(...e),ooze:(e,t,n)=>bt([e,t],n),drip:(e,t,n)=>function(e,t,n){let r=a.add(e,R(e,t)+.04,t,0);if(r<0)return!1;let i=yn();return a.volume[r]=n,a.runny[r]=Math.max(.7,i.runny),a.tone[r]=i.tone,a.grime[r]=i.grime,a.tint(r),!0}(e,t,n),trail:(e,t,n,r,a=.04)=>{let o=i.material(e,t,[0,0,0]);return d.add(o[0],o[2],n,a,.09,0,r)},stir:()=>a.stir()}):null,m=p??(n.comedones||n.comedo?_2(i,l,s,f,t.seed??0,n.comedo?{r:.82*n.channel,length:1.15*n.scale}:null):null),h=n.comedo?m.list[0]:null,g=h?function(e,t,n,r,i,a,o,s){let c=new Float64Array(s2*16),l=new Float64Array(s2*16),u=new Uint8Array(s2),d=new Float32Array(s2*9),f=0,p=null,m=0,h=0,g=(t,n)=>2*Math.PI*Math.max(.03,t.radius[n])/16*e.step,_=(t,n)=>!t.seated||(t.from+n)*e.step-e.out-e.lift<.02,v=t=>t.pore===e&&!t.gone&&!(t.seated&&e.hidden);function y(t){if(t.seated&&e.socket)for(let n=0;n<t.n;n++){let r=t.from+n;if(!u[r]&&_(t,n)){u[r]=1;for(let i=0;i<16;i++){let a=i/16*2*Math.PI,o=.012+.2*Math.max(0,s1(Math.cos(a)*2.3+e.seed,Math.sin(a)*2.3+r*.16)-.33)+(r<3?.05:0),l=Math.min(s.left,Math.max(0,o*g(t,n)-c[r*16+i]));c[r*16+i]+=l,s.left-=l,s.emitted+=l}m++}}}function b(e,t,n,r,i){if(n<=0)return;f+=n;let a=t/16*2*Math.PI,o=9*i,s=r.radius[i]+.08;p=[r.x[3*i]+(d[o+3]*Math.cos(a)+d[o+6]*Math.sin(a))*s,r.x[3*i+2]+(d[o+5]*Math.cos(a)+d[o+8]*Math.sin(a))*s]}function x(t,r){l4(t,d),l.fill(0);let i=0;for(let a=0;a<t.n;a++){let o=t.from+a,s=9*a,u=g(t,a),f=2*Math.PI*t.radius[a]/16,p=_(t,a),m=!t.seated&&t.x[3*a+1]-n.height(t.x[3*a],t.x[3*a+2])<t.radius[a]+.08;for(let n=0;n<16;n++){let h=o*16+n,g=c[h];if(g<=0||!p)continue;let v=n/16*2*Math.PI,y=Math.cos(v),x=Math.sin(v);if(m&&d[s+4]*y+d[s+7]*x<-.55){let e=g*Math.min(1,r*1.2);l[h]-=e,b(o,n,e,t,a);continue}let S=g/u,C=(S-r4)*u;for(let e of[o*16+(n+1)%16,a+1<t.n&&_(t,a+1)?h+16:-1]){if(e<0)continue;let t=(g-c[e])*Math.min(.2,r*2.2);l[h]-=t,l[e]+=t}if(C<=0)continue;let w=-d[s+1],T=x*d[s+4]-y*d[s+7],E=s4*S*S,D=.25+1.6*s1(n*1.3+e.seed,2.2),O=Math.min(.4,E*Math.abs(w)*D*r/e.step),k=Math.min(.25,E*Math.abs(T)*r/Math.max(.02,f));if(O>0){let e=a+Math.sign(w),r=C*O;e>=0&&e<t.n&&_(t,e)?(l[h]-=r,l[(t.from+e)*16+n]+=r):w>0&&(l[h]-=r*.5,b(o,n,r*.5,t,a)),i+=r}if(k>0){let e=C*k;l[h]-=e,l[o*16+(n+(T>0?1:15))%16]+=e,i+=e}}}for(let e=t.from*16;e<(t.from+t.n)*16;e++)l[e]&&(c[e]+=l[e]);i>2e-7&&m++}let S={s:null,k:0,x:0,y:0,z:0,d:0,r:0};function C(n,r,i,a){let o=a;S.s=null;for(let a of t.pieces){if(!v(a))continue;let t=3*(a.n>>1);if(!(Math.abs(n-a.x[t])>e.length+.5||Math.abs(i-a.x[t+2])>e.length+.5))for(let e=0;e<Math.max(1,a.n-1);e++){let t=3*e,s=3*Math.min(a.n-1,e+1),c=a.x[s]-a.x[t],l=a.x[s+1]-a.x[t+1],u=a.x[s+2]-a.x[t+2],d=c4(((n-a.x[t])*c+(r-a.x[t+1])*l+(i-a.x[t+2])*u)/(c*c+l*l+u*u||1),0,1),f=d<.5?e:Math.min(a.n-1,e+1);if(!_(a,f))continue;let p=a.x[t]+c*d,m=a.x[t+1]+l*d,h=a.x[t+2]+u*d,g=a.radius[f]*(1-.5*a.flat[f]),v=Math.hypot(n-p,r-m,i-h);v-g>=o||(o=v-g,S.s=a,S.k=f,S.x=p,S.y=m,S.z=h,S.d=v,S.r=g)}}return S.s?S:null}function w(e,t){for(let n=0;n<e.n;n++){let r=3*n;if(e.gone||i.type===`gauze`&&i.down&&a.solidAt(e.x[r],e.x[r+2])<=e.x[r+1]+e.radius[n]+.08)for(let a=0;a<16;a++){let s=(e.from+n)*16+a;if(c[s]<=0)continue;let l=e.gone||c[s]<1e-5?c[s]:c[s]*Math.min(1,t*8);c[s]-=l,i.absorbed+=l,m++,o.deposit(e.x[r]-i.x,e.x[r+2]-i.z,l,0,0)}}}return{step:function(i){for(let n of t.pieces)n.pore===e&&(v(n)||n.gone)&&(n.gone||y(n),w(n,i));if((h+=i)<1/45)return;let a=Math.min(h,.05);h=0;for(let e of t.pieces)v(e)&&x(e,a);if(function(e){let t=!1;for(let i=0;i<r.count;i++){if(r.kind[i]!==0||r.held[i]||r.attached[i]||r.age[i]<.6)continue;let a=C(r.x[3*i],r.x[3*i+1],r.x[3*i+2],.13);if(!a)continue;let{s:o,k:s}=a,l=9*s;l4(o,d);let u=r.x[3*i+1]-n.height(r.x[3*i],r.x[3*i+2])>.2,f=u?2*i4:i4,p=u?6:1.5,h=r.x[3*i]-a.x,_=r.x[3*i+1]-a.y,v=r.x[3*i+2]-a.z,y=Math.atan2(h*d[l+6]+_*d[l+7]+v*d[l+8],h*d[l+3]+_*d[l+4]+v*d[l+5]),b=Math.round((y/(2*Math.PI)+1)*16)%16,x=g(o,s);for(let n of[b,(b+1)%16,(b+16-1)%16]){let a=(o.from+s)*16+n,l=f*x-c[a],d=Math.min(l,r.volume[i]*Math.min(1,e*p),r.volume[i]-_0*(u?0:.6));d<=1e-7||(c[a]+=d,r.drain(i,d),m++,r.volume[i]<68e-5&&(t=!0))}}t&&r.remove((e,t,n,i)=>r.kind[i]!==0||r.held[i]||r.attached[i]||r.volume[i]>=68e-5?!1:(f+=r.volume[i],!0))}(a),f>=.0085&&p){let[e,t]=p,i=r.add(e,n.height(e,t)+.09,t,0);i>=0&&(f-=r.volume[i])}},collide:function(e,t,n,i){let a=C(e[t],e[t+1],e[t+2],a4);if(!a||a.d<1e-5)return!1;let o=a.r+.03,s=a.d-o,c=0,l=0,u=0;if(s<0){let n=-s/a.d;c=(e[t]-a.x)*n,l=(e[t+1]-a.y)*n,u=(e[t+2]-a.z)*n}else{let i=Math.hypot(e[t]-a.x,e[t+2]-a.z);if(s<.015||i<1e-4||r.kind[n]!==0)return!1;let o=Math.min(o4,s*.1)/i;c=(a.x-e[t])*o,u=(a.z-e[t+2])*o}return e[t]+=c,e[t+1]+=l,e[t+2]+=u,i&&(i[t]+=c,i[t+1]+=l,i[t+2]+=u),!0},thickness:function(e,t,n){return c[(e.from+t)*16+n]/g(e,t)},cells:c,bodies:function(){let e=[];for(let n of t.pieces)if(v(n))for(let t=0;t<n.n-1;t++){if(!_(n,t)||!_(n,t+1))continue;let r=3*t,i=(n.radius[t]+n.radius[t+1])/2*(1-.5*n.flat[t]);e.push([n.x[r],n.x[r+1],n.x[r+2],n.x[r+3],n.x[r+4],n.x[r+5],i])}return e},get version(){return m},get volume(){let e=f;for(let t=0;t<c.length;t++)e+=c[t];return e}}}(h,m,i,a,s,l,f,o):null,_={tip:[s.x,s.y,s.z],inside:!1,hole:null,s:0,press:null,jab:0,pin:null,wanted:null,dent:{u:0,v:0,z:0}},v=n.volume?function(e,t,n){let r=t.kind.length,i=t.track(new Float32Array(r)),a=t.track(new Float32Array(r)),o=t.track(new Float32Array(r)),s=e.sac.rx*1.25,c=2*s/29,l=c*c,u=e.sac.y+e.sac.ry,d=new Float32Array(900),f=new Uint8Array(900),p=new Float32Array(900),m=new Float32Array(900),h=new Float32Array(900),g=new Float32Array(900),_=new Float32Array(900),v=-1,y=0,b=1,x=!0,S=e=>v4((e+s)/c,0,28.999),C=()=>{if(!(Math.abs(n.cavity-v)<.02)){v=n.cavity;for(let t=0;t<_4;t++)for(let n=0;n<_4;n++){let r=h4(e,n*c-s,t*c-s,v),i=t*_4+n;f[i]=+(r.q<1),d[i]=r.floor}b=Math.max(b,.6),x=!0}};function w(){p.fill(0),m.fill(0),_.fill(0);for(let e=0;e<t.count;e++){if(t.held[e]!==3)continue;let n=S(i[e]),r=S(a[e]),o=n|0,s=r|0,c=n-o,l=r-s,u=s*_4+o,d=t.volume[e],f=t.runny[e]*d;p[u]+=d*(1-c)*(1-l),p[u+1]+=d*c*(1-l),p[u+_4]+=d*(1-c)*l,p[u+_4+1]+=d*c*l,m[u]+=f*(1-c)*(1-l),m[u+1]+=f*c*(1-l),m[u+_4]+=f*(1-c)*l,m[u+_4+1]+=f*c*l;let h=t.tone[e]*d;_[u]+=h*(1-c)*(1-l),_[u+1]+=h*c*(1-l),_[u+_4]+=h*(1-c)*l,_[u+_4+1]+=h*c*l}for(let e of[p,m,_])for(let t=0;t<2;t++){for(let t=0;t<900;t+=_4){g[t]=e[t],g[t+_4-1]=e[t+_4-1];for(let n=t+1;n<t+_4-1;n++)g[n]=(e[n-1]+2*e[n]+e[n+1])/4}for(let t=_4;t<870;t++)e[t]=(g[t-_4]+2*g[t]+g[t+_4])/4}for(let e=0;e<900;e++)h[e]=d[e]+p[e]/l;x=!1}let T=(e,t,n)=>{let r=S(t),i=S(n),a=r|0,o=i|0,s=r-a,c=i-o,l=o*_4+a;return(e[l]*(1-s)+e[l+1]*s)*(1-c)+(e[l+_4]*(1-s)+e[l+_4+1]*s)*c},E=()=>{y++,x=!0};return{fill:function(){C();let n=Math.ceil(e.volume/_0),r=e.volume/n,c=2*e.sac.ry*1.35,l=0,u=e=>{let t=1,n=0;for(let r=l;r>0;r=r/e|0)t/=e,n+=r%e*t;return n};for(let d=0;d<n&&l<n*20;){l++;let n=(u(2)-.5)*2*s,f=(u(3)-.5)*2*s,p=h4(e,n,f,1);if(p.q>=.97||u(5)*c>p.ceil-p.floor)continue;let m=u(7),h=t.add(n,p.floor+(p.ceil-p.floor)*m,f,0);if(h<0)break;t.volume[h]=r,t.held[h]=3,i[h]=n,a[h]=f,o[h]=m;let g=s1(n*2.1+31,f*2.1+17+2*m);t.runny[h]=e.paste?y4(.66,.96,.5*s1(n*2.7+3,f*2.7+9)+.2*s1(n*6+11,f*6)+.25*p.q+.3*m):v4(y4(.6,.92,.5*s1(n*2.7+3,f*2.7+9)+.2*s1(n*6+11,f*6)+.25*p.q+.3*m)+.8*y4(.56,.72,g)-.4*y4(.44,.28,g),0,1),t.grime[h]=v4(3.6*(.62*s1(n*1.8+53,f*1.8+29+3*m)+.38*s1(n*4.3+13,f*4.3+61)-.5)+(d%19==7?.9:0),-1,1),t.tone[h]=y4(.4,.75,.55*s1(n*2.2+7,f*2.2+1)+.25*s1(n*5+2,f*5+4)+.35*(1-m)+.2*p.q-.1),t.tint(h),d++}b=1.5,E()},step:function(e){if(C(),function(){let e=0;for(let n=0;n<t.count;n++)t.held[n]===3&&(e+=t.volume[n]);let r=e-n.left-n.debt;if(!(r<2e-4)){for(;r>1e-7;){let e=-1,n=-1e9;for(let r=0;r<t.count;r++){if(t.held[r]!==3||t.volume[r]<=1e-7)continue;let s=o[r]+.4*t.runny[r]-.3*Math.hypot(i[r],a[r]);s>n&&(n=s,e=r)}if(e<0)break;let s=Math.min(r,t.volume[e]);t.volume[e]-=s,r-=s}t.remove((e,n,r,i)=>t.held[i]===3&&t.volume[i]<=1e-7),b=1.5,E()}}(),b<=0)return;b-=e,w();let r=0;for(let n=0;n<t.count;n++){if(t.held[n]!==3)continue;let o=i[n],s=a[n],l=(Math.min(u,T(h,o+c,s))-Math.min(u,T(h,o-c,s)))/(2*c),f=(Math.min(u,T(h,o,s+c))-Math.min(u,T(h,o,s-c)))/(2*c),p=t.runny[n],m=Math.hypot(l,f),g=m-.04-.5*(1-p)*(1-p);if(g<=0)continue;let _=Math.min(c*.4,(.25+2.8*p*p)*g*e),v=o-l/m*_,y=s-f/m*_;T(d,v,y)>u-.03&&(v=o,y=s),i[n]=v,a[n]=y,r=Math.max(r,_)}r>4e-4&&(E(),b<.2&&(b=.2))},take:function(e,n,r){let s=-1,c=1e9;for(let r=0;r<t.count;r++){if(t.held[r]!==3)continue;let l=Math.hypot(i[r]-e,a[r]-n)-.55*t.runny[r]-.3*o[r];l<c&&(c=l,s=r)}if(s<0)return-1;if(b=1.5,E(),t.volume[s]<=r*1.25)return s;let l=t.add(t.x[3*s],t.x[3*s+1],t.x[3*s+2],0);return l<0?s:(t.volume[l]=r,t.volume[s]-=r,t.runny[l]=t.runny[s],t.tone[l]=t.tone[s],t.grime[l]=t.grime[s],t.held[l]=3,i[l]=i[s],a[l]=a[s],o[l]=o[s],t.tint(l),l)},where:function(e){x&&w();let t=i[e],n=a[e],r=T(d,t,n);return[t,-(r+(Math.min(u,T(h,t,n))-r)*o[e]),n]},receive:function(e,r,s){t.held[e]=3,i[e]=r,a[e]=s,o[e]=1,n.left+=t.volume[e],b=1.5,E()},sample(e,t,n){x&&w();let r=T(d,e,t),i=T(p,e,t);return n.floor=r,n.depth=Math.max(0,Math.min(u,r+i/l)-r),n.runny=i>1e-7?T(m,e,t)/i:0,n.tone=i>1e-7?T(_,e,t)/i:0,n},get revision(){return y}}}(n,a,o):null,y=v?function(e){let t=e.sac.rx*1.25,n=2*t/64,r=0;for(let i=0;i<64;i++)for(let a=0;a<64;a++){let o=h4(e,(i+.5)*n-t,(a+.5)*n-t,1);r+=(o.ceil-o.floor)*n*n}return r}(n):0,b=()=>Math.max(n.hollow??.04,Math.min(1,(o.left+o.debt)/y));v&&(o.cavity=b()),v?.fill();let x=n.sac?n.sac.y+n.sac.ry-.025:0,S=(e,t,r=1)=>!!v&&o.left>.08*n.volume&&h4(n,e,t,1).q<r,C=(e,t)=>!!h?.socket&&Math.hypot(e-h.u,t-h.v)<f1(h,Math.atan2(t-h.v,e-h.u)),w=(e,t)=>{let r=F.floor(e,t);return C(e,t)?r=Math.min(r,h4(n,e,t,o.cavity).floor,-h.depth):h?.socket&&(r-=h1(h,Math.hypot(e-h.u,t-h.v))),p&&(r=Math.min(r,p.hollow(e,t))),r<x&&S(e,t)?x:r},T=(e,t)=>!!v&&o.cavity>.02&&(F.edgeAt(e,t)<-.07||C(e,t))&&h4(n,e,t,1).q<1,E=[0,0,0];function D(e,t,n){return!v||o.cavity<=.02||t>=i.height(e,n)-.15?!1:(i.material(e,n,E),T(E[0],E[2]))}function O(e,t){return i.material(e,t,E),p.hollow(E[0],E[2])<-.12}function k(){if(!(!v||s.down||o.debt>1e-4||o.cavity<=.02))for(let e=0;e<a.count;e++)a.kind[e]!==0||a.held[e]||a.attached[e]||D(a.x[3*e],a.x[3*e+1],a.x[3*e+2])&&v.receive(e,E[0],E[2])}let A=[],j={volume:0},M={},N=0,P=0,F=Sv(i.M),I=[0,0,0],L=0;function R(e,t){let n=i.material(e,t,I);return L=w(n[0],n[2]),p&&(L=Math.min(L,p.dimple(n[0],n[2]))),n[1]+L}let ee=0,te=o.orifice,z=0;function B(){ee===u.shape&&Math.abs(te-o.orifice)<=.006||F.version&&++z<3||(z=0,ee=u.shape,te=o.orifice,F.build(pr))}let V={grid:i,height:R,dip:()=>L,collide:l.collide,body:g?.collide??p?.collide,gaping:p?O:null,tool:s,wet:d.wetness,gravity:t.gravity??[0,-9810,0]},H=[0,0,0],U=[0,0,0],W=0,ne=0,re=s.type,G=!1,K=12345,q=()=>(K=K*16807%0x7fffffff)/0x7fffffff;function ie(e,t,n,r,i=0){if(!(r>0))return!0;let o=a.add(e,t,n,i);return o<0?!1:(a.volume[o]=r,!0)}function ae(e,t,n){j.volume&&ie(e,t,n,j.volume)&&(j.volume=0)}function J(e,t){let r=u.puncture(e,t);r.r||(r.sunk=-F.floor(e,t));let i=n.sac.rx*(.85+.6*o.spread);r.lesion=n.volume>0&&Math.hypot(r.u,r.v)<i,r.held=!0,_.inside=!0,_.hole=r,_.press=null,_.pin=null,_.dent.u=r.u,_.dent.v=r.v}function oe(e){if(_.inside=!1,e.held=!1,_.pin&&s.x===_.pin[0]&&s.z===_.pin[1]&&([s.x,s.z]=_.wanted),_.pin=null,e.lesion&&e.depth>=s3&&n.volume&&!h&&o.left>.02){let t=Math.min(.008,o.left);o.left-=t,o.emitted+=t,A.push({hole:e,volume:t,age:0,length:0,from:[0,0,0]})}}function se(e,t){if(n.comedones)return 0;let r=Math.min(1,n.dome.h/.5),i=Math.hypot(e,t)/(n.sac.rx*1.15),a=n.volume?Math.min(1,(o.left+o.leaked)/n.volume):1;return r*Math.exp(-(i**4))*(.15+.85*a)}let ce=Math.max(n.epi,-(n.sac.y+n.sac.ry));function le(e,t,r){for(let i of t){let[t,a]=e.points[i],s=Math.hypot(t,a);r<ce||n.volume>0&&s<n.sac.rx*.85&&(u.lance(e,i),o.lanced=!0,o.open=!0)}}let ue=0,de=function(e){let t=Math.ceil(2.4*E4/S4),n=new Float32Array(2*t+1);for(let e=-t;e<=t;e++)n[e+t]=Math.exp(-((e*S4/E4)**2));let r=Math.ceil(2*n3/S4),i=new Float32Array(2*r+1);for(let e=-r;e<=r;e++)i[e+r]=Math.exp(-((e*S4/n3)**2));let a=new Float32Array(2304),o=new Float32Array(2304),s=new Float32Array(2304).fill(1);if(e.volume>0&&!e.comedo)for(let t=0;t<x4;t++)for(let n=0;n<x4;n++)s[t*x4+n]=C4(1.5*e.sac.rx,3.6*e.sac.rx,Math.hypot(n*S4-$,t*S4-$));let c=w4(),l=0;return{map:c.map,get revision(){return c.revision},at:c.at,step(e,u){let d=0;for(let t of e)d+=t.points.length;return d!==l&&(l=d,function(e){a.fill(0);for(let t of e)for(let e=1;e<t.points.length;e++){let[n,r]=t.points[e-1],[i,o]=t.points[e],s=Math.hypot(i-n,o-r)*Math.min(1,t.dig[e]/.25),c=Math.max(0,Math.min(46.999,((n+i)/2+$)/S4)),l=Math.max(0,Math.min(46.999,((r+o)/2+$)/S4)),u=c|0,d=l|0,f=c-u,p=l-d,m=d*x4+u;a[m]+=s*(1-f)*(1-p),a[m+1]+=s*f*(1-p),a[m+x4]+=s*(1-f)*p,a[m+x4+1]+=s*f*p}for(let e=0;e<x4;e++)for(let r=0;r<x4;r++){let i=0;for(let o=Math.max(-t,-r),s=Math.min(t,47-r);o<=s;o++)i+=a[e*x4+r+o]*n[o+t];o[e*x4+r]=i}for(let e=0;e<x4;e++)for(let r=0;r<x4;r++){let i=0;for(let a=Math.max(-t,-e),s=Math.min(t,47-e);a<=s;a++)i+=o[(e+a)*x4+r]*n[a+t];a[e*x4+r]=T4*(1-Math.exp(-Math.max(0,i-e3)/t3))}for(let e=0;e<x4;e++)for(let t=0;t<x4;t++){let n=0;for(let o=Math.max(-r,-t),s=Math.min(r,47-t);o<=s;o++)n=Math.max(n,a[e*x4+t+o]*i[o+r]);o[e*x4+t]=n}for(let e=0;e<x4;e++)for(let t=0;t<x4;t++){let n=0;for(let a=Math.max(-r,-e),s=Math.min(r,47-e);a<=s;a++)n=Math.max(n,o[(e+a)*x4+t]*i[a+r]);c.raise(e*x4+t,n*s[e*x4+t])}}(e)),c.pour(u)}}}(n),fe=function(e){let t=e.volume>0&&!e.comedo,n=(e,t,n)=>Math.exp(-(((e*e+t*t)/(n*n))**1.5)),r=w4(),i=0;return{map:r.map,get revision(){return r.revision},at:r.at,step(e,a){if(t&&e>i+.01){i=e;for(let e=0;e<x4;e++)for(let t=0;t<x4;t++)r.raise(e*x4+t,r3*i*n(t*S4-$,e*S4-$,i3))}return r.pour(a)}}}(n),pe=(e,t)=>de.at(e,t)+fe.at(e,t);function Y(e){if((ue+=e)<(p?1/30:.1))return;let t=de.step(u.cuts,ue),a=fe.step(o.trauma,ue);(t||a)&&r.swellBy(pe),ue=0;let{puff:s,M:c}=i,l=2*$/(c-1);if(u.cuts.length||p){s.fill(0),p?.swell(s,c);for(let e of u.cuts)for(let t=0;t<e.points.length;t+=2){let r=(.07+.08*Math.min(1,e.half[t]/.12))*Math.min(1,e.dig[t]/.35)*(.45+.55*S_(e,t))*pv(0,4,W-e.born[t]);if(!(r>.002))continue;let[i,a]=e.points[t];if(v&&(r*=pv(.7*n.sac.rx,1.8*n.sac.rx,Math.hypot(i,a))),!(r>.002))continue;let o=Math.max(1,Math.ceil((i-1.3+$)/l)),u=Math.min(c-2,Math.floor((i+1.3+$)/l)),d=Math.max(1,Math.ceil((a-1.3+$)/l)),f=Math.min(c-2,Math.floor((a+1.3+$)/l));for(let e=d;e<=f;e++){let t=e*l-$-a;for(let n=o;n<=u;n++){let a=n*l-$-i,o=r*Math.exp(-(a*a+t*t)/(.55*.55)),u=e*c+n;o>s[u]&&(s[u]=o)}}}}}function X(){c.cut&&u.raise(c.cut),c.cut=null,c.speed=0}let me=s.x,Z=s.z,he=s.x,ge=s.z,_e=0,ve=null,ye=!1,be=!1,xe=!1,Q=(e,t)=>t1*(.032+.09*e.dig[t])*e.dig[t]*.6;function Se(e,t){return .12+4.4*pv(.4,.72,.65*s1(e*1.9+11.3,t*1.9+4.1)+.35*s1(e*5.3+2.7,t*5.3+8.6))}function Ce(e){for(let t=0;t<u.cuts.length;t++){let n=u.cuts[t],r=1+.2/Math.max(.2,n.length);for(let i=0;i<n.points.length;i++){let[s,c]=n.points[i],l=Se(s,c),u=(t1*(.03+.35*n.dig[i]**2)*r+Q(n,i))*l*(n.deep[i]&&o.left>.05?.3:1)*(p?.walled(s,c)?.12:1),d=n.gave[i]||0,f=u-d;if(f>1e-7&&a.free<=1100){let r=.2+.8*pv(0,1.6,W-n.born[i]),a=(1+.3*Math.sin(W*7.4+t*2.1+l*5))*r*(.12+.16*l),o=f<2e-4?f:f*(1-Math.exp(-e*a));n.gave[i]=d+o,n.owe[i]=(n.owe[i]||0)+o,N+=o}let m=n.owe[i];(m>=.0012||m>0&&u-(n.gave[i]||0)<=1e-7)&&ct(3e3+t*64+(i>>2)%64,s,c,m,0)&&(n.owe[i]=0)}}}function we(e){for(let t=A.length-1;t>=0;t--){let n=A[t];n.age+=e,i.sample(n.hole.u,n.hole.v,n.from),n.length=Math.hypot(_.tip[0]-n.from[0],_.tip[1]-n.from[1],_.tip[2]-n.from[2]);let r=s.type!==`needle`;if(!r&&n.length<.8&&n.age<.8)continue;let a=r?n.volume:n.volume/2;ie(n.from[0],n.from[1]+.05,n.from[2],a)||(o.left+=a),j.volume+=n.volume-a,A.splice(t,1)}j.volume&&s.type!==`needle`&&ae(_.tip[0],i.height(_.tip[0],_.tip[2])+.06,_.tip[2])}let Te=[],Ee=[0,0,0];function et(e){let t=s,n=3*e;return t.type===`scalpel`?Math.hypot(a.x[n]-t.x,a.x[n+2]-t.z)<.32&&a.x[n+1]-t.y>-.25&&a.x[n+1]-t.y<.55:(a.contact[e]&2)>0}function tt(e,t){let[n,r]=w1(e.tool===`fingers`&&s.yaw||0,e.at[0]+e.side*s.gap,e.at[2]);return t[0]=s.x+n,t[1]=s.y+e.at[1],t[2]=s.z+r,t}let nt=[],rt=[];function it(e,t){nt.length=rt.length=0;for(let t=0;t<a.count;t++){if(a.kind[t]!==e.kind||a.held[t]||a.attached[t])continue;let n=Math.hypot(a.x[3*t]-e.from[0],a.x[3*t+2]-e.from[2]);if(n>=1.6||nt.length===6&&n>=rt[5])continue;let r=Math.min(nt.length,5);for(;r>0&&rt[r-1]>n;r--)nt[r]=nt[r-1],rt[r]=rt[r-1];nt[r]=t,rt[r]=n}if(nt.length)for(let e of nt)a.grow(e,t/nt.length);else ie(e.from[0],e.from[1]+.09,e.from[2],t,e.kind)||(o.left+=t)}function at(e,t){for(let n=0;n<a.count;n++){if(a.held[n]||a.attached[n]||a.kind[n]!==t)continue;let r=3*n;if(Math.abs(a.x[r]-e[0])<.34&&Math.abs(a.x[r+2]-e[2])<.34&&Math.hypot(a.x[r]-e[0],a.x[r+2]-e[2])<.34&&a.x[r+1]+.16>e[1])return!0}return!1}function ot(e){let t=s;if((t.type===`loop`||t.type===`fingers`||t.type===`scalpel`)&&t.y<1.2)for(let n=0;n<a.count;n++){let r=a.kind[n],o=3*n;if(r===1||a.held[n]||a.attached[n]||a.volume[n]<.002975||r===2&&a.clot[n]<.5&&a.pigment[n]>.75||!et(n))continue;let[s,c]=C1(t.type===`fingers`&&t.yaw||0,a.x[o]-t.x,a.x[o+2]-t.z),l=t.type===`fingers`?Math.sign(s)*.5:0,u=a.x[o+1]-t.y,d=[s-l*t.gap,u,c],f=Te.find(e=>e.snap===void 0&&e.tool===t.type&&e.side===l&&e.kind===r&&Math.hypot(e.at[0]-d[0],e.at[2]-d[2])<.5);if(!f){if(Te.filter(e=>e.snap===void 0).length>=3||Te.length>=6)continue;let e=i.material(a.x[o],a.x[o+2],Ee);f={tool:t.type,side:l,kind:r,at:d,u:e[0],v:e[2],high:Math.max(0,a.x[o+1]-e[1]-F.floor(e[0],e[2])),volume:0,length:0,age:0,from:[a.x[o],a.x[o+1],a.x[o+2]],to:[0,0,0]},Te.push(f)}if(f.length>.45)continue;let p=Math.min(.03-f.volume,a.volume[n]*Math.min(.5,e*2.5));p>1e-6&&(a.drain(n,p),f.volume+=p)}for(let n=Te.length-1;n>=0;n--){let r=Te[n];if(r.snap!==void 0){r.snap+=e;let t=r.snap<.45?Math.min(r.volume,r.whole*e/.45):r.volume;t>0&&(it(r,t),r.volume-=t),r.snap>=.45&&Te.splice(n,1);continue}let a=r.tool!==t.type;if(a||tt(r,r.to),r.merged=!a&&at(r.to,r.kind),r.merged){let e=i.material(r.to[0],r.to[2],Ee);r.u=e[0],r.v=e[2],r.age=0,r.high=Math.max(.05,r.to[1]-e[1]-F.floor(e[0],e[2]))}i.sample(r.u,r.v,r.from),r.from[1]+=F.floor(r.u,r.v)+Math.max(.05,r.high),r.length=Math.hypot(r.to[0]-r.from[0],r.to[1]-r.from[1],r.to[2]-r.from[2]),r.length>.45&&(r.age+=e),!a&&r.length<.25+70*r.volume&&r.age<.6+120*r.volume||(r.snap=0,r.whole=r.volume)}}let st=a.track(new Uint16Array(a.kind.length));function ct(e,t,n,r,o){i.sample(t,n,U),U[1]+=F.floor(t,n);for(let t=a.count-1;t>=0&&r>1e-10;t--){if(st[t]!==e)continue;if(a.volume[t]>=.0085-1e-9||a.held[t]||a.attached[t]||Math.hypot(a.x[3*t]-U[0],a.x[3*t+2]-U[2])>.3){st[t]=0;continue}let n=Math.min(r,_0-a.volume[t]);a.grow(t,n),r-=n}for(;r>1e-10;){let t=a.add(U[0]+(q()-.5)*.06,U[1]+.09,U[2]+(q()-.5)*.06,2);if(t<0)return!1;a.volume[t]=Math.min(r,_0),r-=a.volume[t],a.body[t]=o,st[t]=e}return!0}function lt(e){for(let t=0;t<u.holes.length;t++){let r=u.holes[t];if(_.inside&&_.hole===r)continue;let i=r.lesion&&n.volume>0,a=(h?.12:1)*(r.sunk>.08?.5:1)*(i?r.depth>.45?.008+.09*Math.min(1,(r.depth-.45)/.7)**2:0:r.depth>.07?.005+.07*Math.min(1,r.depth/1.15)**2:0);if(r.bled>=a||(r.age+=e,r.age<.12))continue;let s=(a-r.bled)*(1-Math.exp(-e/1.7))*(r.held?.35:1);a-r.bled-s<a*.02&&(s=a-r.bled),r.bled+=s,N+=s,ct(t+1,r.u,r.v,s,i&&o.left>.1?.55:0)||(r.debt+=s)}}let ut=s.x,dt=s.z,ft=0,pt=0,mt=null,ht=0,gt=1,_t=0;function vt(e){let t=s,r=l3(t.x-ut,.25),a=l3(t.z-dt,.25);ut=t.x,dt=t.z;let c=u.damage();pt=Math.min(.05+.3*Math.min(2.5,c),pt+e*.02*Math.min(2,c)),ht+=e;let l=t.type===`loop`,d=t.type===`fingers`,f=t.down?l?t.reaction/1.1:d?t.reaction/5.4:t.type===`gauze`?t.press*t.force*.8:0:0;if(f<.08||!c){ft=0;return}i.material(t.x,t.z,U);let p=U[0],m=U[2],h=t.gap/2+S1*.8,g=(e,n)=>l?Math.hypot(e-p,n-m)<x1.R+.55:d?Math.abs(C1(t.yaw||0,e-p,n-m)[0])<h+.6&&Math.abs(C1(t.yaw||0,e-p,n-m)[1])<1.4:Math.hypot(e-p,n-m)<1.7,_=Math.hypot(r,a),v=[];for(let n of u.cuts)for(let r=0;r<n.points.length;r++){let[i,a]=n.points[r];g(i,a)&&(u.loosen(n,r,f*(Math.min(.3,_)*.45+e*.06),t.type===`gauze`),v.push(n.points[r]))}if(t.type===`gauze`)return;let y=u.points().filter(([e,t])=>g(e,t));for(let e of v)se(e[0],e[1])>.2&&y.push(e);if(!y.length){ft=0,v.length&&bt(v[Math.floor(q()*v.length)],Math.min(pt,f*f*.012*e));return}if((!mt||ht>.7||!y.some(e=>e[0]===mt[0]&&e[1]===mt[1]))&&(mt=y[Math.floor(q()*y.length)],ht=0),_>.004&&(gt+=(r/_-gt)*.3,_t+=(a/_-_t)*.3),f>.4&&(ft+=_*f),ft>2.6){ft=0;let e=([e,t])=>Math.abs(l?Math.hypot(e-p,t-m)-x1.R:Math.abs(e-p)-h),t=y.reduce((t,n)=>e(n)+.5*q()<e(t)+.25?n:t,y[0]);u.rip(t[0],t[1],Math.atan2(_t,gt)),mt=t,ht=0,o.trauma=Math.min(1,o.trauma+.07),pt+=.05,bt(t,Math.min(pt,.016)),n.volume&&Math.hypot(t[0],t[1])<n.sac.rx&&!o.torn&&(o.open=o.torn=!0)}let b=n.volume&&Math.hypot(mt[0],mt[1])<n.sac.rx?pv(.55,.15,o.left/n.volume):1,x=f*f*(.014+.03*Math.min(1,c/2.5)+.05*Math.min(1,_/e/6))*b;bt(mt,Math.min(pt,x*e))}let yt=0;function bt([e,t],n){n>0&&(yt+=n,pt-=n,N+=n,yt<.0012||ct(1500,e,t,yt,0)&&(yt=0))}function xt(e){let t=s.down&&(s.type===`loop`||s.type===`fingers`);if(!o.torn&&o.open&&!o.lanced&&!h&&n.volume&&t&&(P=o.P>34?P+e:Math.max(0,P-e))>.12&&(o.torn=!0),o.torn&&!u.torn){let e=u.holes.filter(e=>e.lesion);u.tear(e.length||!h?e:[{u:h.u,v:h.v}],n.sac.rx*.9,s),o.trauma=Math.min(1,o.trauma+.3)}u.step(e),(u.torn||u.ripped)&&t&&u.grow(e,o.P/34),u.load(e,(t?o.P/60:0)+.6*Tt),u.cuts.length&&u.part(e,se,t?Math.min(1,o.P/60):0),function(e,t){t&&(o.trauma=Math.min(1,o.trauma+e*.16*Math.min(1,o.P/50))),o.trauma*=Math.exp(-e/320),o.internal&&(o.trauma=Math.max(o.trauma,(n.volume?.75:.45)*o.spread)),r.swelling+=(o.trauma-r.swelling)*Math.min(1,e/2.2);let i=n.volume?o.left/n.volume:1;o.cavity+=((v?b():i>.04?.35+.65*i:.08)-o.cavity)*Math.min(1,e/.35),r.slack=v&&o.open?1-i:0}(e,t),h?o.orifice=o.open?Math.max(u.radius(),h.socket?function(e){let t=0,n=0;for(let r=0;r<24;r++){let i=f1(e,r*Math.PI/12);t+=Math.max(0,i*i-e.girth*e.girth),n+=i+e.girth}return t/=24,(n/=24)>0?Math.sqrt(Math.sqrt(t)*t/n):0}(h):0):0:n.open||(o.orifice=o.open?u.radius():0),h&&!h.free&&(o.orifice=Math.min(o.orifice,.09))}function St(e){let t=s;if(t.type!==re){_.inside&&oe(_.hole),_.press=null,X(),me=t.x,Z=t.z,t.type===`gauze`&&f.reset();let e=a.park();e.length&&(M[re]=(M[re]||[]).concat(e)),re=t.type,t.y=1.65,t.reaction=t.press=0,G=!1,M[t.type]&&(M[t.type]=a.unpark(M[t.type],t))}t.type!==`needle`&&(_.dent.z*=Math.exp(-e*14)),t.press+=(+!!t.down-t.press)*(1-Math.exp(-e*(t.down?6:14))),t.type===`needle`?function(e){let t=s,n=m_.axis,r=_.dent,a=(t,n)=>{r.z+=(t-r.z)*(1-Math.exp(-e*n))};if(t.load=0,_.press){{let t=s,n=_.press,r=m_.axis;if(n.d=t.down?n.d+e*1.15*Math.min(1,t.press*1.6):n.d-e*2.5,!t.down&&n.d<=0||Math.hypot(t.x-n.x,t.z-n.z)>.25)_.press=null,_.s=0;else{_.s=Math.max(0,n.d),i.sample(n.u,n.v,H);for(let e=0;e<3;e++)_.tip[e]=H[e]-r[e]*_.s;_.tip[1]-=n.sunk,t.y=_.tip[1],t.reaction=.03+.6*_.s,_.dent.u=n.u-r[0]*_.s,_.dent.v=n.v,_.dent.z=r[1]*_.s,n.d>=a3&&(J(n.u,n.v),_.jab=.05)}}return}if(!_.inside){a(0,14);let n=R(t.x,t.z),r=m?.skewered?.4*t.force:0,o=t.down?n-r:Math.max(i.height(t.x,t.z),0)+1.15;t.y+=l3(o-t.y,e*(r&&t.y<=n?1.2:9)),_.tip[0]=t.x,_.tip[1]=t.y,_.tip[2]=t.z,t.reaction=0,t.down&&t.y<n+.01&&function(){let e=i.material(s.x,s.z,U),t=e[0],n=e[2];if(m?.covers(t,n))return;ae(s.x,s.y+.06,s.z);let r=F.floor(t,n);_.s=0,r<-.12||u.holes.some(e=>Math.hypot(e.u-t,e.v-n)<.08)?J(t,n):_.press={u:t,v:n,x:s.x,z:s.z,sunk:-r,d:0}}();return}let c=_.hole;_.pin&&t.x===_.pin[0]&&t.z===_.pin[1]||(_.wanted=[t.x,t.z]),_.jab-=e;let l=_.jab>0?4:1.1*Math.min(1,t.press*1.6);_.s=t.down?_.s+l3(o3(t.force)-_.s,e*l):Math.max(0,_.s-e*2.2),i.sample(c.u,c.v,H);for(let e=0;e<3;e++)_.tip[e]=H[e]-n[e]*_.s;_.tip[1]-=c.sunk,_.pin=[_.tip[0],_.tip[2]],[t.x,t.z]=_.pin,t.y=_.tip[1],t.reaction=.03+.22*_.s,r.u=c.u,r.v=c.v,t.down?a(.045,26):a(-.13*pv(0,.25,_.s),18),u.widen(c,t.down?m_.radius(_.s):Math.max(m_.radius(_.s),.75*c.max));let d=_.s*n[1];d>c.depth&&(o.trauma=Math.min(1,o.trauma+(d-c.depth)*.06)),c.depth=Math.max(c.depth,d),c.lesion&&d>=s3&&!o.open&&(o.open=!0),!t.down&&_.s===0&&(t.y=H[1]-c.sunk,oe(c))}(e):t.type===`scalpel`?function(e){let t=s,n=i.height(t.x,t.z),r=.15+.45*t.force;t.load=0;let a=p?p.under(t.x,t.z):null,o=p?p.under(t.x,t.z,.12,!0):null;t.down&&!xe&&(ye=o!==null||(p?.under(t.x,t.z,.45,!0)??null)!==null,be=!1),xe=t.down;let l=o!==null||t.down&&ye,d=t.down?l?n+.02:n-r*Math.min(1,t.press*1.4):Math.max(n,0,a??0)+.9;t.y+=l3(d-t.y,e*9);let f=t.x-me,h=t.z-Z,g=Math.hypot(f,h);if(t.down&&m?.slice(me,Z,t.x,t.z,t.y),t.down&&a!==null&&!be&&c.speed<1&&t.y<=a){let e=Math.cos(c.angle)*.45,n=Math.sin(c.angle)*.45;be=p.slice(t.x-e,t.z-n,t.x+e,t.z+n,t.y)>0}me=t.x,Z=t.z;let _=t.x-he,v=t.z-ge,y=Math.hypot(_,v);y>.09&&(_e=Math.atan2(v,_),he=t.x-_/y*.09,ge=t.z-v/y*.09);let b=_e-c.angle;c.angle+=Math.atan2(Math.sin(b),Math.cos(b))*Math.min(1,e*24),c.speed+=(g/e-c.speed)*Math.min(1,e*12);let x=n-t.y;if(t.reaction=t.down&&x>0?.04+.25*x:0,!t.down){X();return}if(l){X(),t.reaction=0;return}if(x<.04)return;let S=i.material(t.x,t.z,U),C=S[0],w=S[2];if(!c.cut){let e=Math.cos(c.angle)*.13,n=Math.sin(c.angle)*.13;c.cut=u.incise(C-e,w-n,x,W),u.slice(c.cut,C+e,w+n,x,W),ve=[C,w];let r=Math.cos(c.angle)*.13,i=Math.sin(c.angle)*.13;m?.slice(t.x-r,t.z-i,t.x+r,t.z+i,t.y),le(c.cut,[...c.cut.points.keys()],x);return}if(ve){if(Math.hypot(C-ve[0],w-ve[1])<.15){u.deepen(c.cut,x);let e=Math.cos(c.angle)*.13,n=Math.sin(c.angle)*.13;m?.slice(t.x-e,t.z-n,t.x+e,t.z+n,t.y),x>=ce&&!c.cut.deep.includes(!0)&&le(c.cut,[...c.cut.points.keys()],x);return}u.restart(c.cut,...ve),le(c.cut,[0],x),ve=null}let T=u.slice(c.cut,C,w,x,W);le(c.cut,T,x),x>=ce&&c.cut.points.length<4&&le(c.cut,[...c.cut.points.keys()],x)}(e):(t.down?G=!1:t.press>.05&&a.free&&t.type!==`gauze`?G=!0:G&&t.y>1.65&&!a.threads.length&&!a.carrying&&(G=!1),l.move(e,G))}let Ct=a.track(new Float32Array(a.x.length)),wt=a.track(new Float32Array(a.x.length)),Tt=0,Et=null,en=0;function tn(){if(!h?.socket||u.radius()>.01&&q()<.5)return u.exit(q());let e=h.girth,t=0,n=e;for(let r=0;r<8&&n<=e+.02;r++)t=q()*2*Math.PI,n=f1(h,t);return n=e+Math.max(0,n-e)*(.15+.6*q()),[h.u+Math.cos(t)*n,h.v+Math.sin(t)*n,.08]}function nn(e){Tt=e;for(let t of[0,2]){let i=t===0?`debt`:`bloodDebt`,s=t===0?!o.left&&!o.leaked:!o.bleed;if(t===2&&o.left<=.03&&o.bloodDebt>0){Et??=tn(),ct(1e3,Et[0],Et[1],o.bloodDebt,0)&&(o.bloodDebt=0),++en>90&&(en=0,Et=null);continue}let c=o.torn||h?.socket?_0:.0042;for(;o[i]>=c||s&&o[i]>1e-10;){let s=ne++*2.39996,l=Math.sqrt(q())*n.channel*.76,d=Math.cos(s)*l,f=Math.sin(s)*l,p=-n.sac.y-n.sac.ry*.68,[m,h,g]=o.torn&&e<.35&&u.sweep(ne>>2)||tn(),_=t===0&&v?v.take(m,h,Math.min(o[i],c)):-1,y=_>=0,b=p,x=d,S=f;if(y){let[e,t,n]=v.where(_);x=e,S=n,b=Math.min(.6,t)}if(r.map(x,-b,S,U),y)a.x.set(U,3*_),a.wake(_);else{if((_=a.add(U[0],U[1],U[2],t))<0)return;a.volume[_]=Math.min(o[i],c)}let C=Math.min(g,.1);wt[3*_]=m+(q()-.5)*C,wt[3*_+2]=h+(q()-.5)*C,a.held[_]=2,a.depth[_]=b,Ct[3*_]=x,Ct[3*_+2]=S,o[i]-=a.volume[_],t===2&&(a.body[_]=o.left>.03?.6:0)}}}function rn(e){if(!o.open||!n.volume||!a.count)return;let t=Math.max(.75,Tt/(Math.PI*n.channel**2));r.map(0,0,0,H);let s=2*Math.PI*o.emitted/n.volume,c=o.torn?.96:.1,l=c*(-.8-.96*Math.sin(s*1.6+.32)),u=c*(.42*Math.cos(s*1.3)+.23);for(let s=0;s<a.count;s++){let c=s*3;if(a.held[s]===2){let i=a.depth[s]-=e*t,d=pv(-n.sac.y-n.sac.ry*.68,.04,i),f=Ct[c]+(wt[c]-Ct[c])*d,p=Ct[c+2]+(wt[c+2]-Ct[c+2])*d;if(a.kind[s]===2){let e=1.05+Ct[c]*7,t=Math.min(n.channel*.84,o.orifice*.6);f+=d*Math.cos(e)*t,p+=d*Math.sin(e)*t}r.map(f,Math.min(0,-i),p,U),a.x[c]=U[0],a.x[c+1]=U[1]+Math.max(0,-i),a.x[c+2]=U[2],a.v[c+1]=t,a.kind[s]===0&&i<0&&(a.v[c]=t*l,a.v[c+2]=t*u);let m=-w(f,p);m>.12&&i<=m-.09?(a.held[s]=0,a.v[c]=a.v[c+1]=a.v[c+2]=0):i<=-.16&&(a.held[s]=0)}else if(Tt>.02&&!a.held[s]&&!a.attached[s]){let r=a.x[c]-H[0],d=a.x[c+2]-H[2],f=a.x[c+1]-H[1],p=Math.max(0,f),m=((r-.42*p*l)**2+(d-.42*p*u)**2)/(4.5*n.channel**2)+p*p/.45;if(a.kind[s]===2&&o.bleed>0&&r*r+d*d<n.sac.rx**2){let e=a.x[c+1]-i.height(a.x[c],a.x[c+2]),t=Math.sqrt(r*r+d*d)||1e-6,l=Math.min(5,o.bleed/(.08*t))*pv(.48,.12,e)*pv(n.sac.rx,.74*n.sac.rx,t)*(1-a.clot[s]);if(l>.25){a.wake(s),a.v[c]=r/t*l,a.v[c+2]=d/t*l;continue}}if(a.kind[s]===0&&Tt>.16&&p>.07){let t=pv(.07,.43,p)*pv(1.85,.85,Math.sqrt(r*r+d*d)),i=Math.min(2.1,p*1.9),o=Tt*e*t/(Math.PI*(.61*n.scale)**2);a.x[c]+=o*(l*.64-.38*i),a.x[c+1]-=o*.3*i,a.x[c+2]+=o*u*.75,a.wake(s)}if(m<1){a.wake(s);let e=(1-m)*t/Math.sqrt(1+l**2+u**2);a.v[c+1]=Math.max(a.v[c+1],e);let n=e*pv(.03,.28,p);a.v[c]+=(n*l-a.v[c])*.78,a.v[c+2]+=(n*u-a.v[c+2])*.78}}}}let an=a.track(new Float32Array(a.kind.length)),on=a.track(new Float32Array(a.kind.length)),sn=a.track(new Uint8Array(a.kind.length)),cn=0;function ln(e){if(d.step(e),(cn+=e)<.05)return;let t=cn;cn=0;let n=!1;d.beat();for(let e=0;e<a.count;e++){let r=3*e,o=a.kind[e];if(o===1||a.held[e]){sn[e]=0;continue}let s=a.x[r+1]-i.height(a.x[r],a.x[r+2]);if(!(a.contact[e]&1||s<(a.attached[e]?.11:.14))){sn[e]=0;continue}if(i.material(a.x[r],a.x[r+2],U),d.tether(U[0],U[2],.3),w(U[0],U[2])<-.03){if(sn[e]=0,a.volume[e]>.0085*.1){let t=d.coat(U[0],U[2],a.volume[e]*.25,a.pigment[e],.12,a.clot[e]*.8,a.grime[e]);t&&a.drain(e,t)}continue}let c=U[0],l=U[2],u=o===2,f=(1-a.clot[e])*(u?1:.12+a.pigment[e]*.3),p=sn[e]?Math.hypot(c-an[e],l-on[e]):0;(p>1.6||a.snag[e]>0)&&(p=0);let m=p>.015?Math.min(.4,p*(u?.8:.35+.3*a.pigment[e]))*(1-.7*a.clot[e]):0,h=Math.min(.5,.07*t*f+m);if(h>5e-4&&a.volume[e]>0){let t=a.clot[e]*.8,r=m?Math.max(1,Math.ceil(p/.07)):1,i=a.volume[e]*h/r,o=0;for(let n=1;n<=r;n++){let u=r>1?an[e]+(c-an[e])*n/r:c,f=r>1?on[e]+(l-on[e])*n/r:l;s>.1&&s1(u*9,f*9)<.5||(o+=d.add(u,f,i,a.pigment[e],.095,t,a.grime[e]))}a.drain(e,Math.min(a.volume[e],o)),a.volume[e]<.0085*.05&&(n=!0)}an[e]=c,on[e]=l,sn[e]=1}n&&a.remove((e,t,n,r)=>{if(a.volume[r]>=.0085*.05||a.kind[r]===1||a.held[r])return!1;i.material(e,n,U);let o=a.volume[r]-d.add(U[0],U[2],a.volume[r],a.pigment[r],.2,a.clot[r],a.grime[r]);return o>1e-9?(a.volume[r]=o,!1):!0})}let un=s.x,dn=s.z;function fn(e){let t=s,n=l3(t.x-un,.3),r=l3(t.z-dn,.3);un=t.x,dn=t.z;let a=t.type===`loop`;if(!t.down||!(t.reaction>.02)||!a&&t.type!==`fingers`||Math.hypot(n,r)<1e-4)return;i.material(t.x,t.z,U);let o=U[0],c=U[2],l=t.gap/2+S1*.8,u=t.yaw||0;d.wipe(o,c,a?x1.R+.3:l+1,n,r,e,!1,a?(e,t)=>Math.abs(Math.hypot(e-o,t-c)-x1.R)<.28:(e,t)=>{let[n,r]=C1(u,e-o,t-c);return Math.hypot(Math.abs(n)-l,r)<.95})}let pn=a.track(new Float32Array(a.kind.length)),mn=s.x,hn=s.z;function gn(e){let t=s,n=l3((t.x-mn)/e,24),r=l3((t.z-hn)/e,24);if(mn=t.x,hn=t.z,t.type!==`gauze`||!t.down)return;i.material(t.x,t.z,U);let o=U[0],c=U[2],[l,u]=d.wipe(o,c,2,n*e,r*e,e*(.4+.6*t.press),t.press>.3,(e,t)=>Math.abs(e-o)<2&&Math.abs(t-c)<2,(e,t,n,r)=>f.deposit(e-o,t-c,n,r));if(t.absorbed+=l,t.absorbedBlood+=u,!a.count)return;let p=!1;for(let i=0;i<a.count;i++){let o=i*3,s=a.x[o],c=a.x[o+1],l=a.x[o+2];if(a.held[i]||Math.abs(s-t.x)>2||Math.abs(l-t.z)>2||c<t.y-.6)continue;let u=a.kind[i]===2;pn[i]+=e*(u?3.7:1.9)*(.62+.65*t.press),pn[i]>.34+.65*(i*.618%1)?(pn[i]=2,p=!0):Math.abs(n)+Math.abs(r)>.01&&(a.wake(i),a.v[o]=n*.72,a.v[o+2]=r*.72)}p&&a.remove((e,n,r,i)=>{if(pn[i]<2)return!1;t.absorbed+=a.volume[i],a.kind[i]===2&&(t.absorbedBlood+=a.volume[i]);let o=a.kind[i]===2?1:Math.max(0,Math.min(1,a.pigment[i]));return f.deposit(e-t.x,r-t.z,a.volume[i],o,0),!0})}let _n=0;function vn(e){if(!p||(_n+=e)<1/30)return;let t=Math.min(_n,.05);_n=0;let n=!1;for(let e=0;e<a.count;e++){if(a.kind[e]===1||a.held[e]||a.attached[e]||a.age[e]<.5||a.volume[e]<.00255)continue;let r=p.touched(a.x[3*e],a.x[3*e+1],a.x[3*e+2]);if(!r)continue;let i=Math.min(r.room,a.volume[e]*Math.min(1,2.5*t)),o=r.m.coat[r.k];if(!(i>1e-7))continue;let s=a.kind[e]===2?1:Math.max(0,Math.min(1,a.pigment[e]));r.m.red[r.k]=(r.m.red[r.k]*o+s*i)/(o+i),r.m.coat[r.k]=o+i,a.drain(e,i),a.volume[e]<.00255&&(n=!0)}n&&a.remove((e,t,n,r)=>{if(a.kind[r]===1||a.held[r]||a.attached[r]||a.volume[r]>=.00255)return!1;let i=p.touched(e,t,n);return i?(i.m.coat[i.k]+=a.volume[r],!0):!1})}function yn(){let e=q();return e<.75?{runny:.85+.15*q(),tone:.55+.45*q(),grime:-.1+.2*q()}:e<.9?{runny:.85,tone:.3,grime:.05*q()}:{runny:.9,tone:.8,grime:.45+.3*q()}}let bn=[],xn=[],Sn=!1,Cn=0,wn=[[0,.14,36,.36],[.3,.12,29,.22],[.6,.1,21,.13]];function Tn(){Sn=!0;let[e,t]=tn(),n=s.yaw||0,r=s.type===`fingers`?Math.atan2(Math.cos(n),Math.sin(n))+(q()<.5?Math.PI:0):q()*2*Math.PI,i=h?.22:1,a=h?.6:1;for(let[n,o,s,c]of wn)xn.push({u:e,v:t,wait:n+.04*q(),time:o,age:0,owed:0,volume:c*i,speed:s*a*(.85+.3*q()),aim:r+(q()-.5)*.7,rise:.9+.25*q(),id:++Cn})}function En(e){for(let t=xn.length-1;t>=0;t--){let n=xn[t];if(n.wait>0){n.wait-=e;continue}let r=Math.min(e,n.time-n.age)/n.time;n.age+=e,n.owed+=n.volume*r*(1+.85*Math.sin(6*Math.PI*Math.min(1,n.age/n.time)+n.id));let s=0,c=0,l=0,u=0,d=[];for(;v&&n.owed>.0085*.4&&o.left>.0085;){let e=v.take(n.u,n.v,Math.min(n.owed,_0));if(e<0)break;let t=a.volume[e];s+=t,c+=t*a.runny[e],l+=t*a.tone[e],u+=t*a.grime[e],n.owed-=t,a.held[e]=9,d.push(e),o.left=Math.max(0,o.left-t),o.emitted+=t}if(d.length&&a.remove((e,t,n,r)=>a.held[r]===9),s>0){let e=Math.min(1,n.age/n.time),t=n.speed*(1-.45*e)*(1+.09*Math.sin(6*Math.PI*e+n.id+1.6)),r=n.aim+.16*Math.sin(e*7+n.id)+.07*Math.sin(e*23+2*n.id),a=Math.cos(n.rise)*t,o=i.sample(n.u,n.v,[0,0,0]);bn.push({x:o[0],y:o[1]+.08,z:o[2],volume:s,runny:c/s,tone:l/s,grime:u/s,jet:n.id,vx:Math.cos(r)*a,vy:Math.sin(n.rise)*t,vz:Math.sin(r)*a})}n.age>=n.time&&xn.splice(t,1)}}function er(e){for(let t=bn.length-1;t>=0;t--){let n=bn[t],r=n.y;n.vy-=260*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e;let i=l.solidAt(n.x,n.z);r<=i&&n.y>i&&(n.y=i-.02,n.vy=Math.min(0,n.vy),n.vx*=.4,n.vz*=.4);let s=R(n.x,n.z)+.09;if(n.vy<0&&n.y<=s){let e=Math.max(1,Math.round(n.volume/_0)),r=Math.hypot(n.vx,n.vz)||1,i=n.vx/r,s=n.vz/r,c=e=>{let t=Math.sin(e*127.1+n.x*311.7+n.z*74.7)*43758.5453;return t-Math.floor(t)};for(let t=0;t<e;t++){let r=(t-(e-1)/2)*.09+.08*(c(t)-.5)+(c(t+19)<.09?.3+.4*c(t+37):0),l=(c(t+7)-.5)*.3,u=n.x+i*r-s*l,d=n.z+s*r+i*l,f=a.add(u,R(u,d)+.09,d,0);f<0?o.left+=n.volume/e:(a.volume[f]=n.volume/e,a.runny[f]=n.runny,a.tone[f]=n.tone,a.grime[f]=n.grime,a.tint(f))}bn.splice(t,1)}}}let tr=0;function nr(){tr=W;let e=a.x,t=[];for(let n=0;n<a.count;n++){if(a.kind[n]!==0||a.held[n]||a.attached[n]||a.age[n]<1.2)continue;let r=0;for(let t=0;t<a.count&&r<3;t++)t!==n&&Math.abs(e[3*t]-e[3*n])<.34&&Math.abs(e[3*t+2]-e[3*n+2])<.34&&r++;i.material(e[3*n],e[3*n+2],U);let o=a.volume[n]<4e-4&&p.walled(U[0],U[2]);r>=3&&!o||e[3*n+1]-i.height(e[3*n],e[3*n+2])>.2||a.volume[n]>8e-4&&p.juicy(U[0],U[2])||s.down&&Math.hypot(e[3*n]-s.x,e[3*n+2]-s.z)<2||t.push(n)}if(!t.length)return;let n=new Set;for(let r of t){let t=i.material(e[3*r],e[3*r+2],U),o=a.volume[r];for(let e of[.35,.55,.8])o>1e-9&&(o-=d.add(t[0],t[2],o,.04,e,0,a.grime[r]));o<=1e-9?n.add(r):a.volume[r]=o}n.size&&a.remove((e,t,r,i)=>n.has(i))}let rr=0,ir=0,ar=new Float32Array(r.pos.length),or=[],sr=0,cr=0,lr=0,ur=()=>{let e=[s.type,s.down,s.x,s.z,Math.round(s.y*400),Math.round(s.gap*400),s.force,s.yaw],t=e.every((e,t)=>e===or[t]);return e.forEach((e,t)=>{or[t]=e}),t},dr=()=>sr>30&&lr>30&&!p&&!_.inside&&!_.press&&(s.down||s.reaction<1e-4),fr=()=>{let e=r.pos,t=s.down?.0015:6e-4;for(let n=0;n<e.length;n++)if(Math.abs(e[n]-ar[n])>t)return!0;return!1},pr={immersed:at,field:F,floorAt:R,syncField:B,cavity:v,sunk:D,steep:function(e,t){return p?O(e,t):h?.socket?(i.material(e,t,E),Math.hypot(E[0]-h.u,E[2]-h.v)<1.3*h.socket):!1},opening:T,bedAt:w,filled:S,spec:n,tissue:r,grid:i,goo:a,les:o,tool:s,flying:bn,wounds:u,cutSwelling:de,sacSwelling:fe,smear:d,pad:f,coat:g,comedones:m,needle:_,blade:c,strings:A,tethers:Te,bead:j,step:function(e){if(!(e>0))return;let t=Math.max(1,Math.min(3,Math.round(e*180))),c=e/t;lr=ur()?lr+1:0;let d=dr();cr=d?cr+1:0;let y=!d||cr>=4;y&&ar.set(r.pos);for(let f=0;f<t;f++){W+=c,St(c);let b=n.volume?o.left/n.volume:1;if(r.setFill(n.volume?Math.min(1,b+.85*o.leaked/n.volume):b),d?y&&f===0&&(r.step(b,l.project,e*cr),i.update(),l.trim(),cr=0):(r.step(b,l.project,c),f===t-1&&(i.update(),l.trim())),h){if(h.hidden&&(o.open||o.torn)&&!_.inside){let e=o.lanced&&!o.burst&&!o.torn,t=!o.lanced&&!o.burst&&!o.torn;t&&m.prick(h),(t||e&&!h.nick)&&m.pressed(h)&&(o.burst=!0),e&&h.nick&&!o.burst?m.nicked(h):(!e&&!t||o.burst)&&(m.reveal(h,!!o.burst),o.burst?o.torn=!0:u.seal(h.u,h.v,1.8*h.r))}if(o.plugged=!h.free,h.socket){let e=1-Math.max(0,Math.min(1,o.left/n.volume));h.settle+=(e-h.settle)*Math.min(1,c*3),(Math.abs(h.tear-ir)>.02||Math.abs(h.settle-rr)>.04)&&(ir=h.tear,rr=h.settle,a.stir())}}hv(c,W,n,r,o,s,nn),xt(c),vt(c),V.loose=o.open?pv(.05,.6,Tt):0,o.torn&&!Sn&&Tn(),En(c),lt(c),Ce(c),Y(c),we(c),er(c),rn(c),v?.step(c),k(),p?m.step(c):f===t-1&&m?.step(e),g?.step(c),vn(c),gn(c),fn(c),ln(c),a.count&&a.step(c,V),p?.capture(a),p&&a.count&&W-tr>.25&&nr(),l.settled(),ot(c)}f.settle(),B(),y&&(sr=fr()?0:sr+1)},balance:function(){let e=p?.guts,t={inside:o.left+o.debt+o.bloodDebt+o.leaked+(e?.left??0),outside:0,tools:0,absorbed:s.absorbed,initial:n.volume+a.addedVolume+(e?.total??0),suppliedBlood:o.blood+N};for(let e of A)t.tools+=e.volume;for(let e of Te)t.tools+=e.volume;t.tools+=j.volume,t.parked=0;for(let e of Object.values(M))for(let n of e)t.parked+=n.volume;t.tools+=t.parked;for(let e of u.holes)t.inside+=e.debt;for(let e of u.cuts)for(let n of e.owe)t.inside+=n||0;t.inside+=yt;for(let e of bn)t.outside+=e.volume;t.outside+=d.volume+(g?.volume??0)+(p?.coatVolume??0)+(p?.pooled??0)+(p?.welled??0);for(let e=0;e<a.count;e++)a.held[e]!==3&&(t[a.held[e]===2?`inside`:a.attached[e]?`tools`:`outside`]+=a.volume[e]);return t},ceiling:l.ceiling,solid:l.solidAt,gravity:V.gravity,get time(){return W},HALF:$,get dozing(){return dr()}};return pr}var d3=e=>Math.min(1,Math.max(0,e)),f3=(e,t,n)=>e+(t-e)*n;function p3(e=i_?1536:2e3){let t=Tv(),n=ey(t),r=n.noise,i=new Uint8ClampedArray(e*e*4),a=new Uint8ClampedArray(e*e*4),o=new Float32Array(e*e),s=2*$/e;for(let c=0;c<e;c++)for(let l=0;l<e;l++){let u=l*s-($-7),d=c*s-($-7),f=c*e+l,p=4*f,{hue:m,blush:h,patches:g,fine:_,furrow:v,net:y,d1:b,edge:x}=n.at(u,d),S=t()-.5,C=r(u*.86-1,d*.86+41)+.65*g+.35*_,w=n.creases(u,d),T=d3(.6+1.5*r(u*2.6+5,d*2.6)),E=d3(x/.55),D=E*(2-E),O=y*T,k=_*9+S*7+5*g-3*v-1.5*O-1.5*w+5*D-3+3*d3(.45-b),A=15*m+10*h+6*r(u*7,d*7),j=.55*r(u*1.1+31,d*1.1)+.3*r(u*2.7,d*2.7+13)+.18*r(u*8,d*8+29),M=d3((r(u*10.5+3,d*10.5+7)-.17)*5)*d3(.6+1.6*h),N=d3((r(u*4.1+50,d*4.1)-.3)*7);i[p]=207+k+A*.44+2*M-3*j-6*N-O,i[p+1]=148+k+A+16*g-17*j-12*M-9*N-3*O,i[p+2]=129+k+A*.88+13*g-12*j-8*M-14*N-2*O,i[p+3]=255*(.53+.66*C-.29*v-.14*O),o[f]=.015*D*(.55+.45*T)-.0034*v-.0028*O-.0041*w+.0024*d3(.6-b)+.003*_+.0012*S+.0022*r(u*32,d*32)+.0011*r(u*63,d*63),a[p+3]=127+135*h+100*g+46*_}(function(e,t,n){let r=e/(2*$);function i(a,o,s,c,l,u){for(let d=0;d<c;d++){s+=(n()-.5)*.85,a+=.022*Math.cos(s),o+=.022*Math.sin(s);let f=(.038+.035*l)*r,p=r*a,m=r*o,h=.095*l*Math.sin((d+.5)/c*Math.PI);for(let n=Math.max(0,Math.floor(m-f));n<=Math.min(m+f,e-1);n++)for(let r=Math.max(0,Math.floor(p-f));r<=Math.min(p+f,e-1);r++){let i=((r-p)**2+(n-m)**2)/(f*f);if(i>=1)continue;let a=(1-i)**3*h,o=(n*e+r)*4;t[o]+=a*3,t[o+1]-=a*52,t[o+2]-=a*37}u&&n()<.025&&i(a,o,s+(n()<.5?-1:1),25+n()*28,l*.56,!1)}}for(let e=0;e<(i_?75:117);e++){let t=n()*6.2832,r=e<18?.55+1.7*n():1.9+($-1.2)*n();i($+r*Math.cos(t),$+r*Math.sin(t),t+n()*2-1,50+n()*90,.42+.58*n(),!0)}})(e,i,t);let c=[],l=[];for(let n=0;n<(i_?1020:1724);n++){let n=(t()*2-1)*$,u=(t()*2-1)*$,d=.032+.09*t()**2.3;if(n*n+u*u<.75||c.some(e=>(e.x-n)**2+(e.z-u)**2<(e.r+d+.12)**2))continue;c.push({x:n,z:u,r:d});let f=t()*6.2832,p=Math.cos(f),m=Math.sin(f),h=.66+.38*t(),g=t()>.73,_=.32+.61*t();!g&&t()<.29&&l.push({x:n,z:u,length:.26+t()**2*1.13,angle:.46+.6*r(n,u)+(t()-.5)*1.65,seed:t()});let v=d/s,y=(n+$)/s,b=(u+$)/s;for(let t=Math.max(0,Math.floor(b-2.3*v));t<=Math.min(e-1,b+2.3*v);t++)for(let n=Math.max(0,Math.floor(y-2.3*v));n<=Math.min(e-1,y+2.3*v);n++){let s=(n-y)/v,c=(t-b)/v,l=s*p+c*m,u=(c*p-s*m)/h,f=Math.sqrt(l*l+u*u)+.1*r(n*.16,t*.16);if(f>2.2)continue;let x=t*e+n,S=4*x,C=d3(1.18-f)**1.4,w=d3(1-((f-1.19)*1.32)**2)**2,T=g?d3(1.55-3.6*((l-.11)**2+(u+.08)**2)):0,E=d*(C*.68-T*.34);o[x]+=d*.064*w-E,a[S+2]=d3(E/.085)*255;let D=d3((.55-f)*3.2),O=w*(6-2*u),k=_*(d>.085?.8:.5)*(.3*C+.55*D);i[S]=f3(i[S]-92*k+O,196+22*_,T*.62),i[S+1]=f3(i[S+1]-104*k+O,158+24*_,T*.62),i[S+2]=f3(i[S+2]-92*k+O,118+26*_,T*.62),i[S+3]+=70*w-165*C+190*T}}for(let n=0;n<(i_?260:360);n++){let a=t()*6.2832,c=(n<120?1+t()*1.6:1+t()*(i_?7:9.4))/s,l=e/2+c*Math.cos(a),u=e/2+c*Math.sin(a),d=(.025+.079*t()**2)/s,f=t()*6.2832,p=Math.cos(f),m=Math.sin(f),h=.29+.68*t();for(let t=Math.max(0,Math.floor(u-d));t<=Math.min(e-1,u+d);t++)for(let n=Math.max(0,Math.floor(l-d));n<=Math.min(e-1,l+d);n++){let a=((n-l)*p+(t-u)*m)/d,s=((n-l)*m-(t-u)*p)/d,c=a*a+3.1*s*s+r(n*.41,t*.41)*.62,f=.38*h*d3((1-c)*4)*(.51+.46*a),g=t*e+n,_=4*g;o[g]+=.016*f,i[_]+=30*f,i[_+1]+=40*f,i[_+2]+=20*f,i[_+3]*=1-f}}let u=Tv(9931);for(let e=0;e<(i_?330:558);e++){let e=(u()*2-1)*$,t=(u()*2-1)*$;e*e+t*t<.9||l.push({x:e,z:t,length:.14+u()**2*.34,angle:.5+.7*r(e,t)+(u()-.5)*1.3,seed:u(),fine:!0})}for(let t=0;t<o.length;t++){let n=127/(2*s);a[4*t]=128-n*((o[t+1]??0)-(o[t-1]??0)),a[4*t+1]=128-n*((o[t+e]??0)-(o[t-e]??0))}function d(t){let n=new _i(new Uint8Array(t.buffer),e,e);return n.magFilter=ma,n.minFilter=1008,n.generateMipmaps=!0,n.anisotropy=2,n.needsUpdate=!0,n}let f=d(i),p=d(a);return f.colorSpace=m,{map:f,normalMap:p,roots:l}}var m3=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7],h3=Array.from({length:256},(e,t)=>{let n=[];for(let e=0;e<m3.length;e+=2)(t>>m3[e]&1)!=(t>>m3[e+1]&1)&&n.push(m3[e],m3[e+1]);return n}),g3=32,_3=[1,.95,.8,.55,.28,0],v3=94+8*_3.length,y3=v3*33+24e3,b3=i_?256:336,x3=Float64Array.from({length:33},(e,t)=>t%g3/g3*2*Math.PI),S3=x3.map(Math.cos),C3=x3.map(Math.sin),w3=x3.map(e=>Math.max(0,Math.cos(e-(Math.sin(e)>0?.8:-.8)))**24),T3=x3.map(e=>Math.max(0,Math.cos(4*e+.4))**6),E3=(e,t,n)=>Math.max(t,Math.min(n,e)),e6=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function t6(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return(e6(n,r)*(1-o)+e6(n+1,r)*o)*(1-s)+(e6(n,r+1)*(1-o)+e6(n+1,r+1)*o)*s}var n6=[1.8,1.58,1.4,1.25,1.13,1.05,1],r6=2+n6.length,i6=r6+l1.length-2,a6=r6+4,o6=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),s6=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function c6(e,t){let n=e-1,r=b1(e,t),i=new Set(r),a=new Map;for(let t of r){let r=t%n,o=t/n|0,s=o*e+r,c=s+1,l=s+e,u=l+1;o!==0&&i.has(t-n)||a.set(s,c),r!==n-1&&i.has(t+1)||a.set(c,u),o!==n-1&&i.has(t+n)||a.set(u,l),r!==0&&i.has(t-1)||a.set(l,s)}let o=[],s=a.keys().next().value;for(let e=s;o.length<2*a.size;e=a.get(e))o.push([e,e],[e,a.get(e)]);return{cells:r,loop:o}}function l6(e,t){let n={value:new xt(.6,.5,.3)},r=new nc({vertexColors:!0,roughness:.62,specularIntensity:.55,envMapIntensity:.2,side:2}),i=`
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
        transformed += ${e} * mix(crust * 0.034, groove * 0.028 + layer * 0.014, waxOf(color.rgb)) * (1.0 - smoothstep(0.0, 0.1, sebum));`,o=new rc({side:2});o.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        normal = normalize(normal + mat3(viewMatrix) * (crumb * mix(0.42, 0.7, vTorn) + lumps * 0.8 * vTorn) * crumbNear * (1.0 - 0.85 * wetted));`)};let s=t=>(t.frustumCulled=!1,t.visible=!1,t.receiveShadow=!0,e.add(t),t),c=new vr,l=new vr,u=new vr,f=null,p=null,m=null,h=[],g=null,_=null,y=function(){let e=new Float32Array(1),t=new Float32Array(1),n=new Int32Array(1),r=new Int32Array(1),i=new Float32Array(9),a=new Float32Array(6),o=0,s={vertices:0,indices:0},c=e=>{o=e,s.position=new Float32Array(3*e),s.normal=new Float32Array(3*e),s.color=new Float32Array(3*e),s.grain=new Float32Array(4*e),s.gash=new Float32Array(4*e),s.along=new Float32Array(e),s.group=new Uint16Array(e),s.index=new Uint32Array(18*e)};c(4096);function l(c,l,u,d){let f=c.d,p=1.4*f,m=p*p,h=c.x,g=1e9,_=1e9,v=1e9,y=-1e9,b=-1e9,x=-1e9;for(let e of l)g=Math.min(g,h[3*e]),_=Math.min(_,h[3*e+1]),v=Math.min(v,h[3*e+2]),y=Math.max(y,h[3*e]),b=Math.max(b,h[3*e+1]),x=Math.max(x,h[3*e+2]);let S=.6*f,C,w,T;for(;C=Math.ceil((y-g+2*p)/S)+3,w=Math.ceil((b-_+2*p)/S)+3,T=Math.ceil((x-v+2*p)/S)+3,!(C*w*T<=6e5);)S*=1.25;g-=p+S,_-=p+S,v-=p+S;let E=C*w*T,D=C*w;if(e.length<E){let i=Math.ceil(E*1.4);e=new Float32Array(i),t=new Float32Array(i),n=new Int32Array(i),r=new Int32Array(i),a=new Float32Array(6*i)}e.fill(0,0,E),t.fill(0,0,E),a.fill(0,0,6*E);let O=l.weight||1;i.length<9*l.length&&(i=new Float32Array(18*l.length));for(let r=0;r<l.length;r++){let o=l[r],s=Math.min(1,c.torn[o]),u=d(o),f=r*9;for(let e=0;e<3;e++)i[f+e]=c.color[3*o+e]+(u[e]-c.color[3*o+e])*s*.7;i[f+3]=c.a[o],i[f+4]=c.s[o],i[f+5]=c.b[o],i[f+6]=s,i[f+7]=+!!c.open[o],i[f+8]=c.open[o]?c.across[o]:0;let y=h[3*o]-g,b=h[3*o+1]-_,x=h[3*o+2]-v;for(let r=Math.ceil((x-p)/S);r<=(x+p)/S;r++){let o=r*S-x;for(let s=Math.ceil((b-p)/S);s<=(b+p)/S;s++){let c=s*S-b,l=o*o+c*c;if(l>=m)continue;let u=Math.ceil((y-p)/S),d=r*D+s*C+u;for(;u<=(y+p)/S;u++,d++){let r=u*S-y,o=1-(l+r*r)/m;if(o<=0)continue;let s=o*o*o*O;e[d]+=s;let c=6*d;a[c]+=s*i[f+3],a[c+1]+=s*i[f+4],a[c+2]+=s*i[f+5],a[c+3]+=s*i[f],a[c+4]+=s*i[f+1],a[c+5]+=s*i[f+2],s>t[d]&&(t[d]=s,n[d]=f)}}}}r.fill(-1,0,E);let k=[0,1,C,C+1,D,D+1,D+C,D+C+1],A=(e,t,n,r,i)=>{if(e<0||t<0||n<0||r<0)return;let a=s.index,o=s.indices;i?(a[o++]=e,a[o++]=n,a[o++]=t,a[o++]=t,a[o++]=n,a[o++]=r):(a[o++]=e,a[o++]=t,a[o++]=n,a[o++]=t,a[o++]=r,a[o++]=n),s.indices=o},j=new Float64Array(8),M=new Float64Array(9);for(let t=0;t<T-1;t++)for(let c=0;c<w-1;c++)for(let l=0;l<C-1;l++){let d=t*D+c*C+l,f=0;for(let t=0;t<8;t++)j[t]=e[d+k[t]],j[t]>.42&&(f|=1<<t);if(f===0||f===255||s.vertices>=o)continue;let p=0,m=0,h=0,y=0,b=h3[f];for(let e=0;e<b.length;e+=2){let t=b[e],n=b[e+1],r=(.42-j[t])/(j[n]-j[t]);p+=(t&1)+r*((n&1)-(t&1)),m+=(t>>1&1)+r*((n>>1&1)-(t>>1&1)),h+=(t>>2)+r*((n>>2)-(t>>2)),y++}let x=0,w=0,T=0,E=0,O=0,N=0,P=0,F=0,I=0,L=0;M.fill(0);for(let e=0;e<8;e++){let t=d+k[e],r=j[e];if(w+=(e&1?1:-1)*r,T+=(e&2?1:-1)*r,E+=(e&4?1:-1)*r,!r)continue;x+=r;let o=6*t;O+=a[o],N+=a[o+1],P+=a[o+2],F+=a[o+3],I+=a[o+4],L+=a[o+5];let s=n[t];for(let e=0;e<9;e++)M[e]+=r*i[s+e]}let R=s.vertices,ee=Math.hypot(w,T,E)||1;if(s.position[3*R]=g+(l+p/y)*S,s.position[3*R+1]=_+(c+m/y)*S,s.position[3*R+2]=v+(t+h/y)*S,s.normal[3*R]=-w/ee,s.normal[3*R+1]=-T/ee,s.normal[3*R+2]=-E/ee,s.color[3*R]=F/x,s.color[3*R+1]=I/x,s.color[3*R+2]=L/x,s.grain[4*R]=O/x,s.grain[4*R+1]=N/x,s.grain[4*R+2]=P/x,s.grain[4*R+3]=M[6]/x,s.gash[4*R]=M[7]>0?M[8]/M[7]:1,s.gash[4*R+1]=Math.min(1,1.8*M[7]/x),s.along[R]=N/x,s.group[R]=u,r[d]=s.vertices++,!l||!c||!t)continue;let te=f&1,z=!te;te!==(f>>1&1)&&A(r[d-C-D],r[d-D],r[d-C],r[d],z),te!==(f>>2&1)&&A(r[d-1-D],r[d-1],r[d-D],r[d],z),te!==(f>>4&1)&&A(r[d-1-C],r[d-C],r[d-1],r[d],z)}}let u=new Float32Array(3),d=new Uint16Array(1);function f(e){let t=s.vertices,n=s.index;u.fill(0,0,3*t),d.fill(0,0,t);for(let t=0;t<s.indices;t+=3)for(let r=0;r<3;r++){let i=n[t+r],a=3*n[t+(r+1)%3];u[3*i]+=e[a],u[3*i+1]+=e[a+1],u[3*i+2]+=e[a+2],d[i]++}}return s.build=function(e,t,n){for(;;){s.vertices=0,s.indices=0;for(let r=0;r<t.length;r++)t[r].length&&l(e,t[r],r,n);if(s.vertices<o)break;c(2*o)}return function(){let e=s.vertices,t=s.position,n=s.normal;d.length<e&&(u=new Float32Array(3*o),d=new Uint16Array(o));for(let n of[.55,-.57,.55,-.57,.5]){f(t);for(let r=0;r<e;r++)if(d[r])for(let e=0;e<3;e++)t[3*r+e]+=n*(u[3*r+e]/d[r]-t[3*r+e])}for(let t=0;t<1;t++){f(n),f(n);for(let t=0;t<e;t++)if(d[t]){let e=3*t,r=n[e]+u[e]/d[t],i=n[e+1]+u[e+1]/d[t],a=n[e+2]+u[e+2]/d[t],o=Math.hypot(r,i,a)||1;n[e]=r/o,n[e+1]=i/o,n[e+2]=a/o}}}(),s},s.groups=function(e){let t=e.plug,n=e.pieces.filter(e=>!e.gone).map(e=>e.list),r=[];for(let e=0;e<t.n;e++)t.state[e]!==2&&t.owner[e]<0&&r.push(e);return r.length&&(r.weight=.7,n.push(r)),n},s}(),b=[[`position`,3],[`normal`,3],[`color`,3],[`grain`,4],[`gash`,4],[`sebum`,1],[`under`,1]];function x(e,t,n){if(e.userData.vertices>=t&&e.userData.indices>=n)return;let r=Math.ceil(t*1.6)+64,i=Math.ceil(n*1.6)+192;e.dispose();for(let[t,n]of b)e.setAttribute(t,new rr(new Float32Array(r*n),n).setUsage(v));e.setIndex(new rr(new Uint32Array(i),1).setUsage(v)),e.userData.vertices=r,e.userData.indices=i}let S=Array.from({length:14},()=>{let e=new vr;e.userData={vertices:0,indices:0},x(e,1,3);let t=s(new hi(e,r));return t.castShadow=!0,t.customDepthMaterial=o,{mesh:t,stamp:-1}}),C=new Uint8Array(b3*b3),w=new _i(C,b3,b3,d);w.magFilter=w.minFilter=ma,w.needsUpdate=!0;function T(e,t,n,r,i){let a=.86*Math.min(1,1.9-(n-e.height(t,r))/i);if(a<=.02)return;e.material(t,r,O);let o=2*$/b3,s=O[0]+.2*i,c=O[2]-.1*i,l=.4*i,u=1.3*i+o,d=Math.min(b3-1,Math.ceil((s+u+$)/o)),f=Math.min(b3-1,Math.ceil((c+u+$)/o));for(let e=Math.max(0,Math.floor((c-u+$)/o));e<=f;e++)for(let t=Math.max(0,Math.floor((s-u+$)/o));t<=d;t++){let n=(t+.5)*o-$-s,r=(e+.5)*o-$-c,i=n*n+r*r;if(i>=u*u)continue;let d=Math.max(0,(Math.sqrt(i)-l)/(u-l)),f=255*a*(1-d)*(1-d);f>C[e*b3+t]&&(C[e*b3+t]=f)}}function E(e,t,n,r){let i=e.plug,a=e.pale?[.7,.55,.26]:e.old?[.1,.048,.014]:[.32,.2,.065],o=y.build(i,y.groups(e),t=>o6(g2(e.old,Math.min(1,i.s[t]/e.length+.2),e.pale),a,e.pale?.3:.75)),s=t.mesh.geometry,c=o.vertices,l=o.indices;x(s,c,l);let u=s.attributes.sebum.array;n?function(e,t,n,r){let i=e.pieces.filter(e=>!e.gone).map(e=>({s:e,f:l4(e,new Float32Array(e.x.length*3))})),a=(e,t,r)=>(2*n.thickness(e,t,r)+n.thickness(e,t,(r+1)%16)+n.thickness(e,t,(r+16-1)%16)+n.thickness(e,Math.max(0,t-1),r)+n.thickness(e,Math.min(e.n-1,t+1),r))/6;for(let n=0;n<t.vertices;n++){let o=i[t.group[n]];if(!o){r[n]=0;continue}let{s,f:c}=o,l=Math.max(0,Math.min(s.n-1,Math.round(t.along[n]/e.step)-s.from)),u=9*l,d=t.position[3*n]-s.x[3*l],f=t.position[3*n+1]-s.x[3*l+1],p=t.position[3*n+2]-s.x[3*l+2],m=(Math.atan2(d*c[u+6]+f*c[u+7]+p*c[u+8],d*c[u+3]+f*c[u+4]+p*c[u+5])/(2*Math.PI)+1)*16,h=Math.floor(m),g=m-h,_=a(s,l,h%16)*(1-g)+a(s,l,(h+1)%16)*g,v=.8*Math.max(0,_-.015);for(let e=0;e<3;e++)t.position[3*n+e]+=t.normal[3*n+e]*v;r[n]=Math.min(1,Math.max(0,(_-.002)/.045))}}(e,o,n,u):u.fill(0,0,c);for(let t=0;t<c;t++)o.gash[4*t+2]=+!!e.pale,o.gash[4*t+3]=e.seed;let d=s.attributes.under.array,f=o.position;if(!e.free&&A(e)<.7*e.r0)d.fill(0,0,c);else for(let t=0;t<c;t++)d[t]=Math.min(1,Math.max(0,1.1-(f[3*t+1]-r.height(f[3*t],f[3*t+2]))/e.r0));for(let[e,t]of b){let n=s.attributes[e];e!==`sebum`&&e!==`under`&&n.array.set(o[e].subarray(0,c*t)),n.clearUpdateRanges(),n.addUpdateRange(0,c*t),n.needsUpdate=!0}s.index.array.set(o.index.subarray(0,l)),s.index.clearUpdateRanges(),s.index.addUpdateRange(0,l),s.index.needsUpdate=!0,s.setDrawRange(0,l),t.mesh.visible=l>0}let D=[0,0,0],O=[0,0,0],k=[0,0,0],A=e=>e.free?0:Math.max(0,e.out-e.body.from*e.step),j=e=>e.lifted??s6(0,.18,A(e));function M(e,t,n){let r=e.r0+.12;for(let i=0;i<5;i++){let a=e.u+(i===1?r:i===2?-r:0),o=e.v+(i===3?r:i===4?-r:0);t.sample(a,o,O),n.set(O,3*i)}n[15]=g1(e),n[16]=e.depth,n[17]=j(e),n[20]=e.lip*.1;let i=e.free?0:3*Math.max(0,Math.min(e.body.n-1,Math.round((e.out+e.lift)/e.step-e.body.from)));return n[18]=e.free?0:e.body.x[i],n[19]=e.free?0:e.body.x[i+2],n}function N(e,t,n,r){let{position:i,normal:a,uv:o,raw:s}=g,c=i.array,l=e.loop.length,u=n.out,d=g1(t),f=j(t),p=.3*d*f,m=1-.05*f,h=t.free&&t.lifted?e.held:null,_=t.free?t.lifted||0:1;if(!t.free){let n=t.body,r=Math.max(0,Math.min(n.n-1,(t.out+t.lift)/t.step-n.from)),i=r|0,a=Math.min(n.n-1,i+1),o=r-i;h=e.held=[n.x[3*i]*(1-o)+n.x[3*a]*o,n.x[3*i+2]*(1-o)+n.x[3*a+2]*o]}for(let r=0;r<i6;r++)for(let i=0;i<l;i++){let a=e.first+r*l+i,f=3*a,[g,v]=e.loop[i];if(r===0){for(let e=0;e<3;e++)c[f+e]=(u[3*g+e]+u[3*v+e])/2;continue}let y=e.angle[i]-e.skew[i]*Math.max(0,1-(r-1)/4),b=Math.cos(y),x=Math.sin(y),S=e.edge[2*i],C=e.edge[2*i+1],w=Math.min(.8*d,.7*(Math.hypot(S-t.u,C-t.v)-d)),T,E,O=0,k=1,A=1;if(r<r6){k=n6[Math.max(0,r-2)];let e=d*m+w*(k-1)/.8;A=e,T=t.u+b*e,E=t.v+x*e,r===1&&(T=(T+S)/2,E=(E+C)/2,k=3),O=k<_1.reach?.006*(k===1)+v1(k)*d*t.lip:0}else{let[e,n]=(t.profile??l1)[r-r6+1],i=1+.3*n*(s1(b*2.3+t.seed+r,x*2.3+t.seed)-.5),a=d*e*m*i;A=a,T=t.u+b*a,E=t.v+x*a;let o=_1.depth*d*t.lip;O=.006+o+n*Math.max(.02,t.depth-o)}n.sample(T,E,D);let j=k<2.2?Math.exp(-(((k-1.16)/.3)**2)):0,M=h&&r>1?_*(1-s6(1.04,1.6,k)):0;M>0&&(D[0]+=(h[0]+b*A-D[0])*M,D[2]+=(h[1]+x*A-D[2])*M),c[f]=D[0],c[f+1]=D[1]-O+p*j,c[f+2]=D[2],o.array[2*a]=T/(2*$)+.5,o.array[2*a+1]=E/(2*$)+.5,s.array[2*a+1]=Math.max(0,O-.006),s.array[2*a]=e.mark}let v=e.first+i6*l;n.sample(t.u,t.v,D),c[3*v]=D[0],c[3*v+1]=D[1]-.006-t.depth,c[3*v+2]=D[2],s.array[2*v+1]=t.depth,s.array[2*v]=e.mark;let y=v+1,b=a.array;b.fill(0,3*e.first,3*y);for(let t of[e.skin,e.wall])for(let e=0;e<t.length;e+=3){let n=3*t[e],r=3*t[e+1],i=3*t[e+2],a=c[r]-c[n],o=c[r+1]-c[n+1],s=c[r+2]-c[n+2],l=c[i]-c[n],u=c[i+1]-c[n+1],d=c[i+2]-c[n+2],f=o*d-s*u,p=s*l-a*d,m=a*u-o*l;for(let e of[n,r,i])b[e]+=f,b[e+1]+=p,b[e+2]+=m}for(let t=e.first;t<y;t++){let n=3*t;if(t<e.first+l){let[i,a]=e.loop[t-e.first];for(let e=0;e<3;e++)b[n+e]=r[3*i+e]+r[3*a+e]}let i=1/(Math.hypot(b[n],b[n+1],b[n+2])||1);b[n]*=i,b[n+1]*=i,b[n+2]*=i}for(let t of[i,a,o,s])t.addUpdateRange(e.first*t.itemSize,(y-e.first)*t.itemSize)}let P=new Float32Array(21),F=null,I=e=>e.hidden||e.socket>0,L=()=>F?.list.map(e=>e.hidden?1:e.socket?2:0).join(``)??``;return{load:function(e,n){for(let e of S)e.mesh.visible=!1,e.stamp=-1;C.fill(0),w.needsUpdate=!0,t.uPoreReach.value=0;for(let e of t.uPore.value)e.set(0,0,0,0);h=[],f&&(f.visible=p.visible=m.visible=!1),F=e.comedones,e.comedones&&function(e,t){let n=e.grid.M,r=n-1,i=2*$/r;h=[];let a=0;for(let t of e.comedones.list){let{cells:r,loop:o}=c6(n,t),s=o.length,c=new Float32Array(2*s),l=new Float32Array(s),u=new Float32Array(s+1);o.forEach(([e,t],r)=>{c[2*r]=(e%n+t%n)/2*i-$,c[2*r+1]=((e/n|0)+(t/n|0))/2*i-$});for(let e=1;e<=s;e++)u[e]=u[e-1]+Math.hypot(c[e%s*2]-c[2*e-2],c[e%s*2+1]-c[2*e-1]);let d=0,f=0;for(let e=0;e<s;e++){let n=Math.atan2(c[2*e+1]-t.v,c[2*e]-t.u)-2*Math.PI*u[e]/u[s];d+=Math.sin(n),f+=Math.cos(n)}let p=Math.atan2(d,f),m=new Float32Array(s);for(let e=0;e<s;e++){l[e]=p+2*Math.PI*u[e]/u[s];let n=l[e]-Math.atan2(c[2*e+1]-t.v,c[2*e]-t.u);m[e]=Math.atan2(Math.sin(n),Math.cos(n))}let g=[],_=[],v=[],y=a;for(let e=0;e<s;e+=2){let t=y+e,n=y+(e+2)%s,r=y+s+e,i=y+s+e+1,a=y+s+(e+2)%s;g.push(t,r,i,t,i,n,n,i,a)}for(let n=1;n+1<i6;n++)for(let r=0;r<s;r++){let i=y+n*s+r,a=y+n*s+(r+1)%s,o=t.span||e.spec.maggots,c=[i,i+s,a,a,i+s,a+s];(n+1<(t.span?r6:e.spec.maggots?r6+1:a6)?g:_).push(...c),!o&&n>=r6&&n+1<a6&&v.push(...c)}let b=y+i6*s;for(let e=0;e<s;e++)_.push(y+(i6-1)*s+e,b,y+(i6-1)*s+(e+1)%s);h.push({cells:r,loop:o,edge:c,angle:l,skew:m,first:y,skin:g,wall:_,fade:v,mark:e.spec.maggots?3:2,at:new Float32Array(21),stamp:!1}),a=b+1}let o=(e,t=Float32Array)=>new rr(new t(a*e),e).setUsage(v);g={position:o(3),normal:o(3),uv:o(2),raw:o(2),blend:o(1)};for(let[t,n]of h.entries()){let r=e.comedones.list[t],i=n.loop.length,a=g.uv.array,o=g.raw.array;for(let e=0;e<i;e++)a[2*(n.first+e)]=n.edge[2*e]/(2*$)+.5,a[2*(n.first+e)+1]=n.edge[2*e+1]/(2*$)+.5;let s=n.first+i6*i;a[2*s]=r.u/(2*$)+.5,a[2*s+1]=r.v/(2*$)+.5;for(let e=0;e<i6;e++)for(let t=0;t<i;t++)g.blend.array[n.first+e*i+t]=Math.max(0,(e-r6)/(a6-1-r6));for(let e=n.first;e<=s;e++)o[2*e]=n.mark}for(let[e,t]of[[c,{uv:`uv`,raw:`raw`}],[l,{uv:`raw`,skin:`uv`}],[u,{uv:`raw`,skin:`uv`,blend:`blend`}]]){e.dispose();for(let t of[`position`,`normal`])e.setAttribute(t,g[t]);for(let[n,r]of Object.entries(t))e.setAttribute(n,g[r])}f||(f=s(new hi(c,t.skin)),p=s(new hi(l,t.wall)),m=s(new hi(u,t.fade)),m.renderOrder=-1),_=null}(e,n)},update:function(e,r,i){let a=e.comedones;if(!a)return;let o=0,s=i.join()+`|`+L();if(s!==_){_=s;for(let[e,t]of[[c,`skin`],[l,`wall`],[u,`fade`]]){let n=h.flatMap((e,n)=>i.includes(n)||I(a.list[n])?[]:e[t]);e.setIndex(n.length?new ir(n,1):[])}f.visible=p.visible=m.visible=a.list.some((e,t)=>!I(e)&&!i.includes(t));for(let e of h)e.stamp=!1}for(let e of Object.values(g))e.clearUpdateRanges();let d=!1;for(let n=0;n<a.list.length;n++){let s=a.list[n],c=h[n];if(t.uPore.value[n].set(s.u,s.v,s.hidden||s.nicked||s.socket?0:g1(s),s.free?.5:1),o=Math.max(o,Math.hypot(s.u,s.v)+s.r*2.5+(e.spec.maggots?1.6:0)),I(s)||i.includes(n))continue;M(s,e.grid,P);let l=!c.stamp;for(let e=0;e<P.length&&!l;e++)l=Math.abs(P[e]-c.at[e])>.003;let u=e.grid.out,f=g.position.array;for(let e=0;e<c.loop.length&&!l;e+=2){let t=3*c.loop[e][0],n=3*(c.first+e);l=Math.abs(u[t]-f[n])+Math.abs(u[t+1]-f[n+1])+Math.abs(u[t+2]-f[n+2])>2e-4}l&&(c.at.set(P),c.stamp=!0,d=!0,N(c,s,e.grid,r))}if(d)for(let e of[`position`,`normal`,`uv`,`raw`])g[e].needsUpdate=!0;let v=!1;for(let t=0;t<S.length;t++){let r=S[t],i=a.list[t];if(!i?.plug||i.hidden){v||=r.stamp>=0,r.mesh.visible=!1,r.stamp=-1;continue}let o=e.coat&&i.pale?e.coat:null;(r.stamp!==i.plug.stamp||o&&r.wet!==o.version)&&(r.stamp>=0&&r.rest>0?r.rest--:(r.rest=1,r.stamp=i.plug.stamp,r.wet=o?.version,o&&(e.goo.pusColor(.35,k),n.value.setRGB(k[0],k[1]*.96,k[2]*.86)),E(i,r,o,e.grid),v=!0))}v&&function(e,t){C.fill(0);for(let n of e.list){let e=n.plug;if(e&&!n.hidden)for(let r=0;r<e.n;r+=2)e.state[r]===2||!n.free&&xy(e,n,r)>-.7*n.r0||T(t,e.x[3*r],e.x[3*r+1],e.x[3*r+2],n.r0)}w.needsUpdate=!0}(a,e.grid),t.uPoreReach.value=o},shade:w,materials:[r],get key(){return L()},get cells(){return h.flatMap((e,t)=>I(F.list[t])?[]:e.cells)}}}var u6=2*$,d6=4*u6/3,f6=i_?1792:2336,p6=(e,t=0,n=1)=>e<t?t:e>n?n:e,m6=(e,t,n)=>{let r=p6((n-e)/(t-e));return r*r*(3-2*r)},h6=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263)|0;return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296};function g6(e,t,n,r,i){let a=Math.round(d6*n),o=e*a/d6,s=t*r,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=u*u*(3-2*u),p=d*d*(3-2*d),m=(c%a+a)%a,h=(m+1)%a,g=l+i*131;return(h6(m,g)*(1-f)+h6(h,g)*f)*(1-p)+(h6(m,g+1)*(1-f)+h6(h,g+1)*f)*p}var _6={near:0,next:0,id:0};function v6(){let e=[];for(let t=0;t<(i_?120:156);t++){let n=h6(t,11);e.push({x:h6(t,1)*d6,y:.14+1.9*n*n,r:.01+.035*h6(t,3)**2,run:h6(t,5)<.2?.08+.4*h6(t,7)**2:0,sway:h6(t,9)*6.28})}return e}var y6={wide:.46},b6=(e,t,n)=>Math.max(t,Math.min(n,e)),x6=.012,S6=.034,C6=i_?448:576,w6=.008,T6=`
  vec3 lensLamp(vec3 n, vec3 eye, float gloss) {
    vec3 r = reflect(-eye, n);
    vec2 q = r.xy - vec2(-0.38,0.39);
    vec2 b = r.xy - vec2(0.30,0.53);
    float k = 0.64 + gloss*1.9;
    float a = exp(-dot(q,q*vec2(23.0,145.0))*k);
    float e = exp(-dot(b,b*vec2(95.0,21.0))*k);
    return vec3(1.0,0.98,0.94) * max(0.0,r.z) * (a+e*0.72) * gloss * gloss;
  }`,E6=e=>{let t=(a_-1).toFixed(1);return`float dimpleNode(vec2 i) { return textureLod(${e}, i / ${t}, 0.0).b; }
    float dimple(vec2 at) {
      vec2 g = at * ${t}, i = floor(g), f = g - i;
      // Выход из функции один: на ранний return компилятор Direct3D ругается.
      bool upper = f.x + f.y >= 1.0;
      vec2 o = i + (upper ? vec2(1.0) : vec2(0.0)), w = upper ? 1.0 - f : f;
      float s = upper ? -1.0 : 1.0, a = dimpleNode(o);
      return a + (dimpleNode(o + vec2(s, 0.0)) - a) * w.x + (dimpleNode(o + vec2(0.0, s)) - a) * w.y;
    }`};function eb(e,t,n=!1){let r=new nc({roughness:.42,specularIntensity:.42,envMapIntensity:.16,side:2});return n&&(Object.assign(r,{transparent:!0,depthWrite:!1,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),r.defines.FADE=``,n===`ring`&&(r.defines.FADE_RING=``)),r.onBeforeCompile=n=>{Object.assign(n.uniforms,{uSkin:{value:e},uNeedle:t.uNeedle,uPore:t.uPore,uPoreReach:t.uPoreReach,uInner:t.uInner,uLid:t.uLid}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec2 skin; uniform sampler2D uSkin; uniform vec4 uNeedle;
      varying vec2 vCut, vSkin; varying vec3 vSpot;
      #ifdef FADE_RING
        attribute float blend; varying float vBlend;
      #endif
      ${E6(`uSkin`)}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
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
        reflectedLight.directSpecular *= shaft * (1.0 - matte); reflectedLight.indirectSpecular *= shaft * (1.0 - matte);`)},r}function tb(e={value:0},t={value:new z(.86,.74)},n=0){let r=new nc({vertexColors:!0,roughness:.12,ior:1.42,transparent:!0,depthWrite:!0});return r.onBeforeCompile=r=>{r.uniforms.uMatte=e,r.uniforms.uHue=t,r.uniforms.uOnSkin={value:n},r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 media; attribute vec4 rim; varying vec4 vMedia; varying vec2 vRim; varying vec3 vTilt; varying vec3 vLab;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMedia=media; vRim=rim.xy; vTilt=normalMatrix*vec3(rim.z,0.0,rim.w); vLab=position;`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec4 vMedia; varying vec2 vRim; varying vec3 vTilt; varying vec3 vLab;
        uniform float uMatte, uOnSkin;
        uniform vec2 uHue;
        ${T6}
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
        // Кровь и гной непрозрачны: сквозь них не видно ни кожи, ни того, что
        // под ними. Тонкий край крови алый, дальше слой тёмный.
        float sheet = smoothstep(0.6, 0.92, blood) * (1.0 - clot) * smoothstep(${.015.toFixed(4)}, ${.052.toFixed(4)}, vRim.x);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.34, 0.018, 0.01), 0.6 * sheet);
        // Глубина видна: толстый слой крови почти чёрно-бордовый.
        diffuseColor.rgb *= mix(1.0, mix(1.12, 0.62, smoothstep(0.12, 0.85, vMedia.x)), smoothstep(0.7, 0.95, blood) * (1.0 - crust));
        // Самый край лежит на коже тонким валиком и берёт её тон: без этого капля
        // выглядит наклейкой.
        float brink = uOnSkin * smoothstep(${(.06-.05).toFixed(4)}, ${(.06-w6).toFixed(4)}, vRim.x);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.9, 0.67, 0.56), 0.8 * brink * (1.0 - blood) * (1.0 - horn));
        // Прозрачной остаётся только сходящая на нет кромка тоньше 0,01 мм.
        diffuseColor.a = smoothstep(0.0, mix(0.035, 0.025, blood), vMedia.x);
        // Кромка плёнки: гладкая линия в пиксель шириной.
        float soften = 0.75 * fwidth(vRim.x) + 1e-5;
        diffuseColor.a *= 1.0 - smoothstep(-soften, soften, vRim.x - ${(.06-w6).toFixed(4)});
        if (diffuseColor.a < 0.004) discard;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        // Кровь глянцевая, гной жирный и матовее, с крупинками.
        roughnessFactor = clamp(mix(0.12 + 0.018*fib + 0.05*curd + 0.06*clot + 0.24*horn + (1.0 - blood) * (0.19 + 0.13*abs(curd) - 0.12*sheer), 0.6 + 0.04*fib, crust), 0.065, 0.66);
        // Блестит не вся поверхность разом: где мокрее, где комья и плёнка.
        roughnessFactor = clamp(roughnessFactor * (1.0 + 0.4 * fib * (1.0 - horn)) + 0.5 * blood * (1.0 - blood) * (1.0 - horn) + 0.035 * blood * (1.0 - clot), 0.07, 0.66);
        roughnessFactor = mix(roughnessFactor, 0.6, paste);`).replace(`#include <normal_fragment_maps>`,`
        // Свернувшееся идёт мелкими комками.
        float knot = labNoise(vLab * 9.0), grain = 0.7 * labNoise(vLab * 7.0 + 19.0) + 0.3 * labNoise(vLab * 17.0 + 5.0);
        // Тонкую жидкость натяжение разглаживает: комки видны только в толще.
        float lumpy = mix(0.3, 1.0, smoothstep(0.35, 1.1, vMedia.x));
        float relief = 0.0006 * fib + (0.006*curd + 0.007 * grain * (1.0 - blood) * (1.0 - horn)) * lumpy + 0.01 * clot * knot * (1.0 - 0.7*crust) - 0.006 * crack
          + 0.014 * flock * lumpy
          + 0.05 * smoothstep(0.0, 0.5, clod) * max(curd, 0.2 * (1.0 - blood)) * (1.0 - horn) * lumpy + 0.006 * grit * (1.0 - blood) * (1.0 - horn) * lumpy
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
        normal = normalize(normal + vTilt * (0.55 * round * round));
        // Блик не рассыпается в белые точки: где наклон меняется внутри пикселя,
        // он становится шире и тусклее.
        vec3 sx = dFdx(normal), sy = dFdy(normal);
        roughnessFactor = sqrt(min(roughnessFactor * roughnessFactor + min(dot(sx, sx) + dot(sy, sy), 0.2), 0.44));`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
        // Низ боков у кожи: небо им заслонено, снизу в них смотрит сама кожа —
        // тёплый отсвет вместо холодного, а у самой кромки тень.
        vec3 skyUp = (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz;
        float low = uOnSkin * clamp(1.4 * (1.0 - dot(normal, skyUp)), 0.0, 1.0) * (1.0 - smoothstep(0.5, 2.0, vMedia.x));
        reflectedLight.indirectDiffuse *= mix(vec3(1.0), vec3(1.08, 0.7, 0.56), low) * (1.0 - 0.3 * brink);
        reflectedLight.indirectSpecular *= mix(vec3(1.0), vec3(0.62, 0.4, 0.34), low);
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
        #endif
        reflectedLight.directDiffuse *= mix(vec3(1.0), vec3(1.02, 0.8, 0.7), low) * (1.0 - 0.25 * brink);`)},r}var nb={key:`nitrile`,patch(e){e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`)}},rb=new V;function ib(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;rb.copy(t),rb[r]=0,rb.normalize();let l=.5*o/(o+s),u=1-rb.angleTo(e)/c;return Math.sign(rb[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ab=class e extends da{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new V,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ib(m,c,`z`,`y`,i,n),f[a+1]=1-ib(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ib(m,c,`z`,`y`,i,n),f[a+1]=1-ib(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ib(m,c,`x`,`z`,i,e),f[a+1]=ib(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ib(m,c,`x`,`z`,i,e),f[a+1]=1-ib(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ib(m,c,`x`,`y`,i,e),f[a+1]=1-ib(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ib(m,c,`x`,`y`,i,e),f[a+1]=1-ib(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},ob=(e,t,n)=>new V(e,t,n),sb=ob(0,1,0);function cb(e){let t={uKnurl:{value:new fe(...e??[0,1,0,0])}};return{key:`steel`,patch(e){Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
          }`)}}}var lb=(e,t,n=40)=>new hi(new hs(e.map(([e,t])=>new z(e,t)),n),t);function ub(e,t,n){return e.position.copy(t),e.quaternion.setFromUnitVectors(sb,n.clone().sub(t).normalize()),e}function db(e,t,n,r){let i=new ps(new co(e.map(([e,t])=>new z(e,t))),{depth:t-2*n,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:4,curveSegments:16});return i.translate(0,0,-(t-2*n)/2),new hi(i,r)}function fb(e,t,n=!1){let r=[],i=[],a=new Map;for(let t of e)for(let e of t){let o=n?e.map(e=>e.toFixed(6)).join()+(t[0][2]+t[1][2]+t[2][2]>0):r.length,s=a.get(o);s===void 0&&(s=r.length/3,r.push(...e),a.set(o,s)),i.push(s)}let o=new vr;return o.setAttribute(`position`,new or(r,3)),o.setIndex(i),o.computeVertexNormals(),new hi(o,t)}var pb=(e,t,n)=>{let r=((e,t,n)=>Math.max(t,Math.min(n,e)))((n-e)/(t-e),0,1);return r*r*(3-2*r)};function mb(e=a_){let t=e-1,n={position:new Float32Array(6e5),normal:new Float32Array(6e5),uv:new Float32Array(4e5),raw:new Float32Array(4e5),index:new Uint32Array(p4),fade:new Uint32Array(p4),vertices:0,indices:0,rawStart:p4,rawIndices:0,fades:0},r=function(e,t){let n=e-1,r=n*2+1,i=2*$/(r-1),a=Math.ceil(2.4/i)+2,o=e=>(.5-e)*i,s=new Uint8Array(n*n),c=new Map,l=new Map,u=[],d=[],f=[],p=new Int32Array(r*r).fill(-1),m=0,h,g,_,v,y,b;function x(e){if(e<=m)return;m=Math.min(r*r,Math.ceil(e*1.5));let t=new Int32Array(m);h&&t.set(h),h=t,g=new Float32Array(m*a),_=new Int32Array(m*a),v=new Int8Array(m),y=new Uint8Array(m),b=new Int32Array(m*6)}x(4096);let S=new Float32Array(6e5),C=new Float32Array(6e5),w=new Float32Array(2e5),T=new Int32Array(2e5),E=new Float32Array(8e5),D=new Float32Array(2e5),O=new Float32Array(6e5),k=0,A=[],j=(e,t,n)=>{let r=1-m4(-n/(.6*e[t+3]||1e-6),0,1);return e[t+2]*(.66+.34*r*r)};function M(e,t,n,r,i){let a=e[t+3],o=e[t]+g_*m4(-r,0,a);return Math.max(Math.hypot(n-o,i-e[t+1])-j(e,t,r),-r-a)}function N(e,t,n){if(t)for(let r of t){if(e[r+10]!==4||n[1]<-e[r+3])continue;let t=n[1]>-.6*i,a=t?0:n[1],o=e[r]+g_*m4(-a,0,e[r+3]),s=n[0]-o,c=n[2]-e[r+1],l=Math.hypot(s,c),u=j(e,r,a);if(l<1e-6||Math.abs(l-u)>.8*i)continue;let d=s/l,f=c/l;n[0]=o+d*u,n[2]=e[r+1]+f*u,t&&(n[1]=-.0015);let p=.6*e[r+3]||1e-6,m=1-m4(-a/p,0,1),h=t?-.5*d:-d,g=t?.87:.68*e[r+2]*m/p,_=t?-.5*f:-f,v=1/Math.hypot(h,g,_);return F[0]=h*v,F[1]=g*v,F[2]=_*v,!0}return!1}function P(e,t){let n=t[1];if(n<-.75*e.depth)return;let r=t[0]-e.u,a=t[2]-e.v,o=Math.hypot(r,a),s=g1(e)*d1(m4(-n/e.depth,0,1),e.profile??l1);o<1e-6||Math.abs(o-s)>.8*i||(t[0]=e.u+r*s/o,t[2]=e.v+a*s/o,n>-.6*i&&(t[1]=-.0015))}let F=[0,0,0];function I(e,t,n){if(!t)return!1;let r=n[0],a=n[1],o=n[2],s=a>-.6*i,c=1e9,l=0,u=0,d=0,f=0;for(let n of t){if(e[n+10]>0)continue;let t=e[n],i=e[n+1],p=e[n+5]-t,m=e[n+6]-i,h=m4(((r-t)*p+(o-i)*m)/(p*p+m*m||1e-9),0,1),g=r-t-p*h,_=o-i-m*h,v=Math.hypot(g,_),y=Math.max(e[n+2]+(e[n+7]-e[n+2])*h,E_),b=e[n+3]+(e[n+8]-e[n+3])*h,x=s?0:-a/(b||1e-6);if(x>.85)continue;let S=Math.sqrt(1-x*x*x*x),C=v-y*S;C<c&&(c=C,l=g,u=_,d=v,f=2*y*x*x*x/(b*S||1e-6))}if(Math.abs(c)>.8*i||d<1e-6)return!1;let p=l/d,m=u/d;n[0]=r-p*c,n[2]=o-m*c,s&&(n[1]=-.0015);let h=s?-.5*p:-p,g=s?.87:f,_=s?-.5*m:-m,v=1/Math.hypot(h,g,_);return F[0]=h*v,F[1]=g*v,F[2]=_*v,!0}let L=[0,0,0],R=new Float64Array(512),ee=[0,0],te=new Float64Array(24);function z(e,t,n,r,a){ee[0]=e,ee[1]=t;let o=.11,s=0;for(let c=r*6,l=c+6;c<l&&b[c];c++){let r=b[c]-1,l=a[r],u=a[r+1],d=a[r+5]-l,f=a[r+6]-u,p=((e-l)*d+(t-u)*f)/(d*d+f*f||1e-9);p=p<0?0:p>1?1:p;let m=e-l-d*p,h=t-u-f*p,g=Math.sqrt(m*m+h*h);if(g>=.11)continue;g<o&&(o=g);let _=a[r+2]+(a[r+7]-a[r+2])*p,v=a[r+3]+(a[r+8]-a[r+3])*p,y=_>.045?_:E_,x=e1(_),S=g<=y?g*x/y:x+(g-y)*(.11-x)/(.11-y);te[s]=g,te[s+1]=g>1e-6?(S/g-1)*m4((v+2*i+n)/i,0,1):0,te[s+2]=m,te[s+3]=h,s+=4}let c=0,l=0,u=0;for(let e=0;e<s;e+=4){let t=te[e]-o;if(t>.06)continue;let n=t<1e-4?1:Math.exp(-t/.015);c+=n*te[e+1]*te[e+2],l+=n*te[e+1]*te[e+3],u+=n}return u&&(ee[0]+=c/u,ee[1]+=l/u),ee}let B=new Float32Array(8),V=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7];function H(e,t,n,r,i){if(D[e]=O[3*e]=O[3*e+1]=O[3*e+2]=0,!t)return;if(t.socket){let a=n-t.u,o=i-t.v,s=Math.hypot(a,o)||1e-6,c=m4((r+.5)/.25,0,1);D[e]=h1(t,s)*c;let l=function(e,t){let n=m1(e,t);return n>0&&n<1?-2*n*p1(e)/(1.35*e.socket):0}(t,s)*c;O[3*e]=-l*a/s,O[3*e+2]=-l*o/s;return}let a=g1(t),o=n-t.u,s=i-t.v,c=Math.hypot(o,s)||1e-6,l=c/a,u=m4(1+r/(t.depth||1e-6),0,1),d=(t.lip??1)*u,f=v1(l);if(!(f*d>0))return;D[e]=f*a*d;let p=y1(l)*d;O[3*e]=-p*o/c,O[3*e+2]=-p*s/c,u<1&&(O[3*e+1]=-f*a*(t.lip??1)/(t.depth||1e-6))}let U=0,W=p4,ne=0;function re(e,n,r){if(U+3>W-3)return;let a=3*e,o=3*n,s=3*r,c=S[o]-S[a],l=S[o+1]-S[a+1],u=S[o+2]-S[a+2],d=S[s]-S[a],f=S[s+1]-S[a+1],p=S[s+2]-S[a+2];if((l*p-u*f)*(C[a]+C[o]+C[s])+(u*d-c*p)*(C[a+1]+C[o+1]+C[s+1])+(c*f-l*d)*(C[a+2]+C[o+2]+C[s+2])<0){let e=n;n=r,r=e}let m=e=>t.raw[2*e]<-.5?1.6*i:t.raw[2*e]>1.5?.22:.12,h=Math.min(m(e),m(n),m(r)),g=e=>S[3*e+1]>-h;g(e)&&g(n)&&g(r)?(t.index[U++]=e,t.index[U++]=n,t.index[U++]=r,h>2*i&&Math.min(S[3*e+1],S[3*n+1],S[3*r+1])<-.01&&(t.fade[ne++]=e,t.fade[ne++]=n,t.fade[ne++]=r)):(W-=3,t.index[W]=e,t.index[W+1]=n,t.index[W+2]=r)}let G=(e,t,n,r)=>{e<0||t<0||n<0||r<0||(re(e,t,n),re(e,n,r))};return{rebuild:function(j){j.comedones||(u.length=0);let{list:te,count:re,SEG:K}=j.field.segments,q=function(t,r,a,o){s.fill(0),c.clear();let p=2*$/n,m=(e,t,n,r,i,a)=>{let o=i-n,s=a-r,c=m4(((e-n)*o+(t-r)*s)/(o*o+s*s||1e-9),0,1);return Math.hypot(e-n-o*c,t-r-s*c)},{spec:h,wounds:g,les:_}=t,v=h.volume?h.sac:null,y=!!(v&&g.torn);for(let e=0;e<a;e+=o){let t=r[e],a=r[e+1],o=r[e+5],l=r[e+6],u=r[e+10],d=Math.max(r[e+2],r[e+7]),f=u<=0?Math.max(d+i,.11):u===4?d+3*i:d*1.55+.2+2*i,h=Math.max(0,Math.floor((Math.min(t,o)-f+$)/p)),g=Math.min(n-1,Math.floor((Math.max(t,o)+f+$)/p)),_=Math.max(0,Math.floor((Math.min(a,l)-f+$)/p)),b=Math.min(n-1,Math.floor((Math.max(a,l)+f+$)/p));for(let r=_;r<=b;r++)for(let i=h;i<=g;i++){if(m((i+.5)*p-$,(r+.5)*p-$,t,a,o,l)>f+.71*p)continue;let u=r*n+i;s[u]=1;let d=c.get(u);d||c.set(u,d=[]),d.push(e)}v&&Math.max(r[e+3],r[e+8])>-(v.y+v.ry)&&Math.hypot(t,a)<v.rx*1.2&&(y=!0)}let b=t.comedones?.list??[];if(v&&b.some(e=>e.socket&&!e.hidden)&&(y=!0),y&&_.cavity>.02){let e=v.rx*1.15;for(let t=0;t<n;t++)for(let r=0;r<n;r++)Math.hypot((r+.5)*p-$,(t+.5)*p-$)<e&&(s[t*n+r]=1)}l.clear(),f=[];for(let t=0;t<b.length;t++){let n=u[t]??=b1(e,b[t]);if(!b[t].hidden&&(b[t].socket||n.some(e=>s[e]))){for(let e of n)s[e]=1,l.set(e,b[t]);f.push(t)}}d=[];for(let e=0;e<s.length;e++)s[e]&&d.push(e);return y?v:null}(j,te,re,K);(function(){for(let e=0;e<k;e++)p[h[e]]=-1;k=0;for(let e of d){let t=e%n,i=e/n|0;for(let e=Math.max(0,i*2-1);e<=Math.min(r-1,i*2+2+1);e++)for(let n=Math.max(0,t*2-1);n<=Math.min(r-1,t*2+2+1);n++){let t=e*r+n;p[t]>=0||(k>=m&&x(k+1),p[t]=k,h[k++]=t)}}})(),function(e,t,s){let{spec:u,les:d}=e;for(let e=0;e<k;e++){let f=h[e]%r,p=h[e]/r|0,m=f*i-$,_=p*i-$,x=Math.min(n-1,p/2|0)*n+Math.min(n-1,f/2|0),S=c.get(x),C=l.get(x),w=((S?.length??0)+2)*4;R.length<w&&(R=new Float64Array(2*w));let T=0,E=0,D=1e9,O=0,k=0;if(A.length=0,S)for(let t of S){let n=s[t],r=s[t+1],a=s[t+5]-n,o=s[t+6]-r,c=s[t+10];if(c===4){A.push(t),E=Math.max(E,s[t+3]);let e=Math.hypot(m-n,_-r)-s[t+2];e<D&&(D=e,O=0);continue}let l=m4(((m-n)*a+(_-r)*o)/(a*a+o*o||1e-9),0,1),u=Math.hypot(m-n-a*l,_-r-o*l),d=s[t+2]+(s[t+7]-s[t+2])*l,f=s[t+3]+(s[t+8]-s[t+3])*l,p=c>=2,h=c<=0;if(h&&(d=Math.max(d,E_),u<.11+i&&k<6&&(b[e*6+k++]=t+1)),p?u*=.8+.4*s1(m*17+3,_*17):h||(d*=.65+.9*s1(m*14+2,_*14+7)),u>d*1.6+2*i)continue;let g=T++*4;R[g]=u,R[g+1]=d,R[g+2]=f,R[g+3]=h?4:2,E=Math.max(E,f),u-d<D&&(D=u-d,O=+!!h)}if(C?.socket){let e=Math.hypot(m-C.u,_-C.v),t=f1(C,Math.atan2(_-C.v,m-C.u)),n=.07-(u.sac.y+u.sac.ry),r=T++*4;R[r]=e,R[r+1]=t,R[r+2]=n,R[r+3]=6,r=T++*4,R[r]=e,R[r+1]=C.r0,R[r+2]=C.depth,R[r+3]=5,E=Math.max(E,n,C.depth),e-t<D&&(D=e-t,O=0)}else if(C){let e=Math.hypot(m-C.u,_-C.v),t=g1(C),n=T++*4;R[n]=e,R[n+1]=t,R[n+2]=C.depth,R[n+3]=C.profile?7:3,E=Math.max(E,C.depth),e-t<D&&(D=e-t,O=C.profile?3:2)}k<6&&(b[e*6+k]=0),v[e]=O;let j=0,N=0,P=-1;if(t){let e=h4(u,m,_,d.cavity);P=(e.q-1)*e.rim,j=g4(e),N=e.floor,P<2*i&&(E=Math.max(E,-N))}let F=Math.min(a-1,Math.ceil(E/i)+3),I=e*a,L=0;for(let e=0;e<=F;e++){let n=o(e),r=n;if(T){let e=1e9;for(let t=0;t<T*4;t+=4){let r=R[t+2],i=m4(-n/(r||1e-6),0,1),a=R[t+3],o=a===7?d1(i,u1):a===3||a===5?d1(i):a===6?1-.3*i*i:Math.sqrt(a===4?1-i*i*i*i:1-i*i);e=Math.min(e,Math.max(R[t]-R[t+1]*o,-n-r,a===5?n+u.epi:-1e9))}r=Math.max(r,-e)}for(let e of A)r=Math.max(r,-M(s,e,m,n,_));t&&(r=Math.max(r,-Math.max(P,n-j,N-n))),e>=a-2&&r>0&&(r=-1e-5),r>0&&(L=e),g[I+e]=r===0?-1e-5:r}y[e]=L;for(let e=F+1;e<a;e++)g[I+e]=-1}}(j,q,te),function(s,u,d,f){let m=0,{spec:b,les:x}=s,D=2*$;for(let s=0;s<k;s++){let O=h[s],k=O%r,A=O/r|0;if(_.fill(-1,s*a,s*a+a),k>=r-1||A>=r-1)continue;let j=p[O+1],M=p[O+r],R=p[O+r+1];if(!(j<0||M<0||R<0))for(let r=0,p=Math.min(a-1,Math.max(y[s],y[j],y[M],y[R])+1);r<p;r++){B[0]=g[s*a+r],B[1]=g[j*a+r],B[2]=g[s*a+r+1],B[3]=g[j*a+r+1],B[4]=g[M*a+r],B[5]=g[R*a+r],B[6]=g[M*a+r+1],B[7]=g[R*a+r+1];let p=0;for(let e=0;e<8;e++)B[e]>0&&(p|=1<<e);if(p===0||p===255||m>=2e5)continue;let h=0,y=0,O=0,te=0;for(let e=0;e<24;e+=2){let t=V[e],n=V[e+1];if(B[t]>0==B[n]>0)continue;let r=B[t]/(B[t]-B[n]);h+=(t&1)+((n&1)-(t&1))*r,y+=(t>>1&1)+((n>>1&1)-(t>>1&1))*r,O+=(t>>2)+((n>>2)-(t>>2))*r,te++}L[0]=(k+h/te)*i-$,L[1]=o(r)-y/te*i,L[2]=(A+O/te)*i-$;let U=Math.min(n-1,A/2|0)*n+Math.min(n-1,k/2|0),W=l.get(U),ne=N(f,c.get(U),L);W&&!W.socket&&P(W,L);let re=ne||!W&&v[s]===1&&I(f,c.get(U),L);if(re&&u&&L[1]<-.6*i){let e=h4(b,L[0],L[2],x.cavity),t=g4(e);e.q<.97&&Math.abs(L[1]-t)<1.7*i&&(L[1]=t)}let G=L[0],K=L[1],q=L[2],ie=re?F[0]:B[1]+B[3]+B[5]+B[7]-B[0]-B[2]-B[4]-B[6],ae=re?F[1]:B[0]+B[1]+B[4]+B[5]-B[2]-B[3]-B[6]-B[7],J=re?F[2]:B[4]+B[5]+B[6]+B[7]-B[0]-B[1]-B[2]-B[3],oe=1/(Math.hypot(ie,ae,J)||1),se=3*m,ce=K>-.004&&ae*oe>.9;S[se]=G,S[se+1]=ce?-.0015:K,S[se+2]=q,C[se]=ie*oe,C[se+1]=ae*oe,C[se+2]=J*oe,w[m]=K>-.06?d.rimAt(G,q):0,z(G,q,K,s,f);let le=ee[0],ue=ee[1],de=m4((le+$)/D*n,0,n-1e-4),fe=m4((ue+$)/D*n,0,n-1e-4),pe=de|0,Y=fe|0,X=de-pe,me=fe-Y,Z=4*m;T[m]=Y*e+pe,X+me<=1?(E[Z]=1-X-me,E[Z+1]=X,E[Z+2]=me,E[Z+3]=0):(E[Z]=0,E[Z+1]=1-me,E[Z+2]=1-X,E[Z+3]=X+me-1);let he=v[s];if(u&&K<-.05&&!re){let e=h4(b,G,q,x.cavity);Math.abs(Math.max((e.q-1)*e.rim,K-g4(e),e.floor-K))<1.2*i&&(he=-1)}H(m,l.size?l.get(Math.min(n-1,A/2|0)*n+Math.min(n-1,k/2|0)):void 0,G,K,q),t.uv[2*m]=G/D+.5,t.uv[2*m+1]=q/D+.5,t.raw[2*m]=he,t.raw[2*m+1]=Math.max(0,-K),_[s*a+r]=m++}}t.vertices=m}(j,q,j.field,te),function(){U=0,W=p4,ne=0;let e=(e,t)=>{let n=e<0?-1:p[e];return n<0?-1:_[n*a+t]};for(let t=0;t<k;t++){let n=h[t],i=n%r,o=n/r|0,s=t*a,c=i<r-1?p[n+1]:-1,l=o<r-1?p[n+r]:-1,u=Math.min(a-1,Math.max(y[t],c<0?0:y[c],l<0?0:y[l])+1);for(let t=0;t<u;t++){let u=g[s+t]>0;t&&c>=0&&o&&u!==g[c*a+t]>0&&G(e(n-r,t-1),e(n-r,t),e(n,t),e(n,t-1)),i&&o&&u!==g[s+t+1]>0&&G(e(n-r-1,t),e(n-r,t),e(n,t),e(n-1,t)),t&&l>=0&&i&&u!==g[l*a+t]>0&&G(e(n-1,t-1),e(n,t-1),e(n,t),e(n-1,t))}}t.indices=U,t.rawStart=W,t.rawIndices=p4-W,t.fades=ne}(),function(){for(let e=0;e<t.vertices;e++){if(!D[e])continue;let t=3*e,n=C[t+1]/Math.max(.3,1+O[t+1]),r=C[t]-O[t]*n,i=C[t+2]-O[t+2]*n,a=1/(Math.hypot(r,n,i)||1);C[t]=r*a,C[t+1]=n*a,C[t+2]=i*a}}()},lay:function(n,r){let i=n.grid.out,a=e*3;for(let e=0;e<t.vertices;e++){let n=T[e]*3,o=4*e,s=3*e,c=E[o],l=E[o+1],u=E[o+2],d=E[o+3],f=n+3,p=n+a,m=p+3;t.position[s]=i[n]*c+i[f]*l+i[p]*u+i[m]*d,t.position[s+1]=i[n+1]*c+i[f+1]*l+i[p+1]*u+i[m+1]*d+S[s+1]-D[e]+.05*w[e],t.position[s+2]=i[n+2]*c+i[f+2]*l+i[p+2]*u+i[m+2]*d;let h=r[n]*c+r[f]*l+r[p]*u+r[m]*d,g=r[n+1]*c+r[f+1]*l+r[p+1]*u+r[m+1]*d||1,_=r[n+2]*c+r[f+2]*l+r[p+2]*u+r[m+2]*d,v=C[s+1],y=1/(Math.hypot(h,g,_)||1),b=C[s]+h*y*v,x=v*g*y,O=C[s+2]+_*y*v,k=1/(Math.hypot(b,x,O)||1);t.normal[s]=b*k,t.normal[s+1]=x*k,t.normal[s+2]=O*k}},forget:()=>{u.length=0},get cells(){return d},get pores(){return f}}}(e,n),i=1936,a={position:new Float32Array(i*3),normal:new Float32Array(i*3),color:new Float32Array(i*3),media:new Float32Array(i*4),index:new Uint16Array(11094),indices:0},o=new Float32Array(i),s={floor:0,depth:0,runny:0,tone:0},c=[0,0,0],l=new Float32Array(i),u=[0,0,0],d=new Set,f=-1,p=!1,m=1,h=-1,g=[],_=e=>[g1(e),e.depth,e.tear,e.girth,.25*e.settle],v=[.006,.02,.025,.012,.02],y=0,b=e=>e.comedones?.list.filter(e=>e.socket&&!e.hidden).length??0,x=null,S=[],C=[0,0,0],w=new Float32Array(i),T=new Float32Array(i),E=new Float32Array(i),D=new Float32Array(i),O=null;return{patch:n,pus:a,update:function(n,i,{open:k,level:A}){n.syncField();let j=f!==n.field.version||d.size>0&&Math.abs(m-k)>.08||(e=>b(e)!==y||r.pores.some((t,n)=>_(e.comedones.list[t]).some((e,t)=>Math.abs(e-g[5*n+t])>v[t])))(n);j&&(f=n.field.version,m=k,y=b(n),r.rebuild(n),d=new Set(r.cells),g=r.pores.flatMap(e=>_(n.comedones.list[e]))),(p=function(n,r){let i=n.out;x??=new Float32Array(e*e*3);let a=r.length!==S.length||r.some((e,t)=>Math.abs(e-S[t])>.002);for(let n of d){if(a)break;let r=((n/t|0)*e+n%t)*3;for(let t of[r,r+3,r+3*e,r+3*e+3])if(Math.abs(i[t]-x[t])>.002||Math.abs(i[t+1]-x[t+1])>.002||Math.abs(i[t+2]-x[t+2])>.002){a=!0;break}}if(!a)return!1;S=r;for(let n of d){let r=((n/t|0)*e+n%t)*3;for(let t of[r,r+3,r+3*e,r+3*e+3])x[t]=i[t],x[t+1]=i[t+1],x[t+2]=i[t+2]}return!0}(n.grid,[k,A])||j)&&r.lay(n,i);let M=n.cavity?.revision??-1;return n.cavity&&(p||M!==h)&&(function(e){let{grid:t,tissue:n,spec:r,cavity:i}=e,d=r.sac.rx*1.22,f=2*d/43;O!==r&&function(e,t,n){O=e;for(let r=0,i=0;r<44;r++)for(let a=0;a<44;a++,i++){let o=a*n-t,s=r*n-t;w[i]=.2*(s1(o*4+9,s*4)-.5)+.1*(s1(o*11,s*11+3)-.5);let c=o+.45*(s1(o*3.3+5,s*3.3)-.5),l=s+.45*(s1(o*3.3,s*3.3+5)-.5),u=1-Math.abs(2*s1(c*3.1+2,l*3.1+8)-1),d=pb(.62,1,Math.hypot(o,s)/e.sac.rx);T[i]=Math.max(.6*pb(.84,.99,u)*pb(.35,.75,s1(c*2+11,l*2+3)),.33*d),E[i]=.5*(s1(c*5+1,l*5+4)-.5),D[i]=.5+s1(c*7,l*7)}}(r,d,f),l.fill(0);let{goo:p}=e;for(let n=0;n<p.count;n++){let r=3*n;if(p.kind[n]!==2||p.held[n]||!e.sunk(p.x[r],p.x[r+1],p.x[r+2]))continue;t.material(p.x[r],p.x[r+2],u);let i=Math.round((u[0]+d)/f),a=Math.round((u[2]+d)/f);for(let e=Math.max(0,a-3);e<=Math.min(43,a+3);e++)for(let t=Math.max(0,i-3);t<=Math.min(43,i+3);t++)l[e*44+t]+=p.volume[n]*Math.max(0,1-Math.hypot(t-i,e-a)/4)*14}let m=r.sac.y+r.sac.ry-.025,h=a.position,g=a.normal,_=a.color,v=a.media;for(let r=0,a=0;r<44;r++)for(let u=0;u<44;u++,a++){let p=u*f-d,g=r*f-d,y=i.sample(p,g,s),{floor:b,runny:x,tone:S}=y,O=e.filled(p,g,1.3)?Math.max(y.depth,.06):0;if(o[a]=O,O<=0){n.map(p,b,g,C),h[3*a]=C[0],h[3*a+2]=C[2],h[3*a+1]=Math.min(C[1],t.height(C[0],C[2])-.105,e.solid(C[0],C[2])-.012),v[4*a]=0;continue}let k=(w[a]-.08)*.6*(1-.85*x);n.map(p,m+Math.min(0,k),g,C);let A=t.height(C[0],C[2])-.09;h[3*a]=C[0],h[3*a+1]=Math.min(A-.015,C[1],e.solid(C[0],C[2])-.012),h[3*a+2]=C[2];let j=Math.max(T[a],Math.min(.9,l[a]*D[a])),M=pb(.3,.75,1-x+E[a]),N=-e.field.edgeAt(p,g),P=Math.max(pb(.02,.55,A+.09-h[3*a+1]),.32+.5*(1-pb(0,.3,N)));e.goo.pusColor(1-M,c,S),_[3*a]=(1.02*c[0]*(1-j)+.26*j)*(1-.4*P),_[3*a+1]=(1.02*c[1]*(1-j)+.03*j)*(1-.46*P),_[3*a+2]=(1.02*c[2]*(1-j)+.018*j)*(1-.5*P),v[4*a]=O*3.5,v[4*a+1]=-.75*P,v[4*a+2]=.16*j,v[4*a+3]=-e.goo.pusClarity(S,x)}let y=0;for(let e=0;e<43;e++)for(let t=0;t<43;t++){let n=e*44+t,r=n+44;if(!(Math.max(o[n],o[n+1],o[r],o[r+1])<.006))for(let e of[n,r,n+1,n+1,r,r+1])a.index[y++]=e}a.indices=y;for(let e=0,t=0;e<44;e++)for(let n=0;n<44;n++,t++){let r=3*(n?t-1:t),i=3*(n<43?t+1:t),a=3*(e?t-44:t),o=3*(e<43?t+44:t),s=h[i]-h[r],c=h[i+1]-h[r+1],l=h[i+2]-h[r+2],u=h[o]-h[a],d=h[o+1]-h[a+1],f=h[o+2]-h[a+2],p=d*l-f*c,m=f*s-u*l,_=u*c-d*s,v=1/(Math.sqrt(p*p+m*m+_*_)||1);g[3*t]=p*v,g[3*t+1]=m*v,g[3*t+2]=_*v}}(n),h=M,a.changed=!0),j},reset:function(){f=-1,S=[],d=new Set,g=[],y=0,r.forget(),h=-1,a.indices=0,O=null,n.vertices=n.indices=n.rawIndices=n.fades=0,n.rawStart=p4},get cells(){return d},get pores(){return r.pores},get moved(){return p}}}var hb=6144,gb=2*Math.PI,_b=-Math.PI/2,vb=e=>e-gb*Math.round(e/gb);function yb(e,t,n,r){let i=t-e.x,a=r-e.z,o=Math.hypot(i,a)||1,s=Math.atan2(n-e.y,o-x1.R),c=s+.75*vb(_b-s),l=x1.R+x1.r*Math.cos(c);return[e.x+i/o*l,e.y+x1.r*Math.sin(c),e.z+a/o*l]}var bb=(e,t,n)=>t.type===`loop`&&e.attached[n]&&Math.hypot(Math.hypot(e.x[3*n]-t.x,e.x[3*n+2]-t.z)-x1.R,e.x[3*n+1]-t.y)<=x1.r+.35,xb=e=>new Promise(t=>setTimeout(t,e)),Sb=function(){let e=null,t,n,r,i,a=!1,o=null,s={},c=0,l=0,u=0;try{a=localStorage.getItem(`pore-mute`)===`1`}catch{}function d(t=!1){let r=e.createBufferSource();return r.buffer=n,r.loop=t,r}function f(n,r,i,a,o=.4,s=0){let c=e.currentTime+s,l=d(),u=e.createBiquadFilter(),f=e.createGain();u.type=`bandpass`,u.Q.value=r,u.frequency.setValueAtTime(n,c),u.frequency.exponentialRampToValueAtTime(n*o,c+a),f.gain.setValueAtTime(i,c),f.gain.exponentialRampToValueAtTime(.001,c+a),l.connect(u),u.connect(f),f.connect(t),l.start(c,Math.random()),l.stop(c+a+.02)}function p(n,r,i){let a=e.currentTime,o=e.createOscillator(),s=e.createGain();o.frequency.setValueAtTime(n,a),o.frequency.exponentialRampToValueAtTime(n*.35,a+i),s.gain.setValueAtTime(r,a),s.gain.exponentialRampToValueAtTime(.001,a+i),o.connect(s),s.connect(t),o.start(a),o.stop(a+i+.02)}return{unlock:function(){if(!e){e=new AudioContext,t=e.createGain(),t.gain.value=a?0:.7,t.connect(e.destination),n=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let o=n.getChannelData(0);for(let e=0;e<o.length;e++)o[e]=Math.random()*2-1;r=e.createBiquadFilter(),r.type=`bandpass`,r.Q.value=3.5,r.frequency.value=700,i=e.createGain(),i.gain.value=0;let s=d(!0);s.connect(r),r.connect(i),i.connect(t),s.start()}e.state===`suspended`&&e.resume()},update:function(t){let n=t.les,a={open:n.open,torn:n.torn,internal:n.internal,plug:t.comedones?.extracted??0,stab:t.needle.inside,popped:t.comedones?.popped??0},d=n.emitted+n.blood;t!==o&&(o=t,s=a,c=d,l=t.time,u=0);let m=t.time-l;if(m>0&&(u+=(Math.max(0,d-c)/m-u)*Math.min(1,m*14),c=d,l=t.time),e&&e.state===`running`){a.torn&&!s.torn?(f(2600,1.1,1.1,.07,.25),f(900,4,.8,.16,.45,.012),p(150,.8,.18)):a.open&&!s.open&&f(4200,3,.45,.035,.6),a.stab&&!s.stab&&f(5200,2,.2,.025,.5),a.internal&&!s.internal&&p(90,.9,.3),a.plug>s.plug&&(f(700,6,.9,.11,2.4),p(220,.35,.09)),a.popped>s.popped&&(f(1500,1.4,.9,.09,.2),f(430,5,.9,.24,2.2,.03),p(120,.6,.14));let n=e.currentTime,o=Math.min(1,u*1.1);i.gain.setTargetAtTime(o*(.08+.3*Math.random()),n,.025),r.frequency.setTargetAtTime(380+1100*Math.random()*Math.random(),n,.018),m>0&&t.blade.cut&&t.blade.speed>.4&&Math.random()<.35&&f(2600+1800*Math.random(),1.6,.05+.05*Math.min(1,t.blade.speed/8),.05,.8),m>0&&Math.random()<o*.22&&f(500+1900*Math.random(),9,.2+.4*o,.022,.55)}s=a},toggle:function(){a=!a,t&&(t.gain.value=a?0:.7);try{localStorage.setItem(`pore-mute`,a?`1`:`0`)}catch{}},get muted(){return a}}}(),Cb=function(e){let t=new eg({antialias:!0,powerPreference:`high-performance`});t.setPixelRatio(Math.min(devicePixelRatio,1.5)),t.toneMapping=4,t.toneMappingExposure=.99,t.shadowMap.enabled=!0,t.shadowMap.type=1,e.prepend(t.domElement);let n=new Ct;n.background=new xt(1188137);let r=function(e,t){let n=new Ct;function r(e,t,r,i,a,o,s){let c=new hi(new gs(i,a),new ri({color:new xt(s).multiplyScalar(o)}));c.position.set(e,t,r),c.lookAt(0,0,0),n.add(c)}n.background=new xt(.26,.29,.34),r(-4,6,-4,8,2.4,6.8,0xfff7ef),r(-4,6,-1.5,7,.5,4,0xfff7ef),r(5,2,-4,1.5,8,4.5,0xd6eeff),r(-5,2,3,4,4,1.6,0xffebda),r(0,-3,0,22,17,.4,0x9f634c);let i=new nd(e);t.environment=i.fromScene(n,.02,.1,30).texture,i.dispose();for(let e of n.children)e.geometry.dispose(),e.material.dispose();t.environmentIntensity=.6;let a=new pl(0xfff1e5,1.95);a.position.set(-10,9.2,5),a.castShadow=!0,a.shadow.mapSize.setScalar(i_?1024:1280),Object.assign(a.shadow.camera,{left:-($+2.7),right:$+2.7,top:$+2.7,bottom:-($+2.7),near:2,far:45}),a.shadow.bias=-45e-5,a.shadow.normalBias=.025,a.shadow.radius=3.5,a.shadow.intensity=.76,t.add(a);let o=new pl(0xe1f1ff,.76);return o.position.set(7,5,-8),t.add(o),a}(t,n),i=new ul(32,1,.2,300);i.position.set(0,11,11);let a=p3(),o=new Uint8Array(ty*ty*4),s=new Uint8Array(ty*ty*2),c=new _i(o,ty,ty),l=new _i(s,ty,ty,f);for(let e of[c,l])e.magFilter=e.minFilter=ma,e.needsUpdate=!0;let u=null,p=-1,h=function(e,t,n,r){let i=i_?128:168,a=new Uint8Array(i*i*4),o=new _i(a,i,i);o.generateMipmaps=!0,o.magFilter=ma,o.minFilter=1008;let s={uNoise:{value:function(e){let t=new Y(512,512,{format:d,depthBuffer:!1,wrapS:1e3,wrapT:1e3}),n=new Es({vertexShader:`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`void main() {
      vec2 i = floor(gl_FragCoord.xy) - ${256 .toFixed(1)};
      gl_FragColor = vec4(fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453), 0.0, 0.0, 1.0);
    }`}),r=new hi(new gs(2,2),n),i=new Ct;return r.frustumCulled=!1,i.add(r),e.setRenderTarget(t),e.render(i,new ol),e.setRenderTarget(null),r.geometry.dispose(),n.dispose(),t.texture}(r)},uWet:{value:t},uOrifice:{value:0},uRedness:{value:1},uCap:{value:0},uSac:{value:1},uSore:{value:0},uTool:{value:new fe},uAxis:{value:new z(1,0)},uPress:{value:0},uFlux:{value:o},uState:{value:new fe},uPale:{value:0},uNose:{value:0},uContents:{value:new V(.92,.81,.41)},uUnder:{value:null},uFoot:{value:null},uLid:{value:new V},uWound:{value:null},uNeedle:{value:new fe},uSwellCut:{value:null},uSwellSac:{value:null},uDry:{value:null},uInner:{value:null},uSpread:{value:0},uPore:{value:Array.from({length:16},()=>new fe)},uPoreReach:{value:0}},c=new nc({map:e.map,normalMap:e.normalMap,roughness:.5,ior:1.43,specularIntensity:.76});c.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      uniform sampler2D uWet, uSwellCut, uSwellSac; uniform float uPress; uniform vec4 uNeedle;
      varying vec2 vRest, vFootXZ; varying float vSwell;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vRest = (uv - 0.5) * ${(2*$).toFixed(1)};
        vec2 swellAt = uv * ${(47/48).toFixed(6)} + ${(.5/48).toFixed(6)};
        vSwell = max(texture2D(uSwellCut, swellAt).r, texture2D(uSwellSac, swellAt).r);
        transformed.y -= 0.046 * dimple(uv);
        // Под остриём кожа прогибается воронкой, за выходящей иглой тянется.
        float near = max(0.0, 1.0 - length(vRest - uNeedle.xy) / max(uNeedle.w, 0.01));
        transformed.y -= uNeedle.z * near * near;
        vFootXZ = (modelMatrix * vec4(transformed, 1.0)).xz;`).replace(`#include <common>`,`#include <common>
uniform sampler2D normalMap;
${E6(`normalMap`)}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vRest, vFootXZ; varying float vSwell;
        uniform sampler2D uFoot;
        ${T6}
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
        float dry = texture2D(uDry, vMapUv).r, knob = texture2D(uDry, vMapUv).g;
        diffuseColor.rgb = mix(diffuseColor.rgb, film.rgb, film.a * 0.92);
        // Комочки в мазке бросают тень в сторону от лампы.
        float shadowed = texture2D(uDry, vMapUv + vec2(-0.894, 0.447) * ${(.11/(2*$)).toFixed(5)}).g;
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.84, 0.72, 0.68), clamp((shadowed - knob) * 1.4, 0.0, 1.0));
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
        // Лежащая сверху жидкость: вокруг неё контактная тень, со стороны от лампы
        // падающая, а гной смачивает кожу тонкой плёнкой.
        float footAO = 0.0, footShade = 0.0, footWet = 0.0;
        vec2 footAt = vFootXZ / ${(2*$).toFixed(1)} + 0.5;
        if (textureLod(uFoot, footAt, 4.0).r > 0.001) {
          vec4 close = textureLod(uFoot, footAt, 1.2), wide = textureLod(uFoot, footAt, 2.8);
          // Щель у самой кромки темнее всего, дальше заслон спадает. Высота рядом
          // решает, насколько он густ: у плоского следа его почти нет. Под самой
          // жидкостью заслон не снимается: там край просвечивает и кожа видна
          // из-под нависающего бока — без тени выходит светлая полоска.
          footAO = clamp(wide.g * 9.0, 0.0, 1.0) * clamp(0.85 * smoothstep(0.02, 0.5, close.r) + 3.0 * wide.g, 0.0, 1.0);
          // Идём по карте к солнцу: кто выше луча, тот и затеняет.
          vec2 sunward = vec2(-0.894, 0.447) / ${(2*$).toFixed(1)};
          for (int i = 1; i <= 6; i++) {
            float reach = 0.06 * float(i);
            float over = textureLod(uFoot, footAt + sunward * reach, 0.8).g * ${.5.toFixed(2)};
            footShade = max(footShade, smoothstep(-0.02, 0.06, over - reach * 0.7) * (1.07 - 0.07 * float(i)));
          }
          // Ободок неровный и только у гноя: у крови свои затёки по бороздам.
          float ragged = 0.45 + 1.1 * cloudNoise(vRest * 8.0 + 5.0);
          float bloody = wide.b / max(wide.r, 0.001);
          footWet = smoothstep(0.06, 0.34, wide.r * ragged) * (1.0 - smoothstep(0.2, 0.7, bloody));
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.93, 0.83, 0.73), 0.8 * footWet);
        }
        diffuseColor.a = 1.0;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        // Жир лежит пятнами: сухие матовые островки вперемежку с лоснящимися.
        roughnessFactor = mix(mix(0.68, 0.27, oil) + 0.2 * (cloudNoise(vRest * 4.3 + 2.0) - 0.5), 0.24 + 0.07 * cloudNoise(vRest * 9.0), max(tight, rim * 0.7));
        // На скруглённой кромке поры блик не рассыпается искрами.
        roughnessFactor = max(roughnessFactor, 0.66 * max(poreLip, 1.0 - poreShade));
        // Сухая кромка разрыва не бликует сплошной нитью.
        roughnessFactor = mix(roughnessFactor, 0.55, (1.0 - smoothstep(0.02, 0.11, edge)) * (1.0 - gore) * (1.0 - 0.85 * (1.0 - cut.g)));
        roughnessFactor = mix(roughnessFactor, mix(0.2, 0.09, 1.0 - cut.g), gore);
        roughnessFactor = mix(roughnessFactor, 0.17, pusGloss);
        roughnessFactor = mix(roughnessFactor, 0.19 + 0.1 * cloudNoise(vRest * 19.0), footWet);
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
        slope *= (1.0 - 0.55 * tight) * (1.0 - 0.75 * wet * (1.0 - dry)) * (1.0 - 0.4 * footWet);
        slope += pusBulge * (1.0 - wet);
        // В воронке поры борозды кожи сжимались бы в полоски.
        slope *= 1.0 - 0.85 * max(poreLip, 1.0 - poreShade);
        // Мениск и блестящий валик по границе следа. Высота в миллиметрах.
        vec2 delta = 1.0 / vec2(textureSize(uWet, 0));
        vec2 nextWet = vec2(texture2D(uWet,vMapUv+vec2(delta.x,0.0)).a, texture2D(uWet,vMapUv+vec2(0.0,delta.y)).a);
        slope -= 0.009 * (nextWet - vec2(film.a)) / (delta * ${($*2).toFixed(1)});
        // Скат берётся по паре клеток в обе стороны: по одной бугорок гранёный.
        vec2 span = 1.6 * delta;
        vec2 knobRise = vec2(texture2D(uDry, vMapUv + vec2(span.x, 0.0)).g - texture2D(uDry, vMapUv - vec2(span.x, 0.0)).g,
          texture2D(uDry, vMapUv + vec2(0.0, span.y)).g - texture2D(uDry, vMapUv - vec2(0.0, span.y)).g);
        slope -= 0.07 * knobRise / (2.0 * span * ${($*2).toFixed(1)});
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
        reflectedLight.indirectDiffuse += vec3(0.17, 0.12, 0.1) * grazing * grazing * grazing * (1.0 - wet);
        // Жидкость сверху заслоняет небо и лампу. Тень на коже тёплая: свет
        // доходит сбоку сквозь неё.
        reflectedLight.directDiffuse *= (1.0 - footShade * vec3(0.66, 0.82, 0.86)) * (1.0 - footAO * vec3(0.18, 0.26, 0.28));
        reflectedLight.indirectDiffuse *= (1.0 - footAO * vec3(0.5, 0.68, 0.73)) * (1.0 - footShade * vec3(0.24, 0.33, 0.36));
        reflectedLight.directSpecular *= 1.0 - 0.85 * max(footShade, 0.5 * footAO);
        reflectedLight.indirectSpecular *= 1.0 - 0.7 * footAO;`).replace(`#include <opaque_fragment>`,`outgoingLight *= 1.0 - texture2D(uUnder, vRest / ${(2*$).toFixed(1)} + 0.5).r * vec3(0.76, 0.86, 0.89);
        #include <opaque_fragment>`)};let l=n.position.clone().normalize(),u,f,p=[0,0,0],m=new Float32Array(i*i),h=new Float32Array(i*i),g=new Int32Array(i*i);for(let e=0,t=0;e<i;e++)for(let n=0;n<i;n++,t++){let r=(s1(n*.11,e*.11)-.5)*9+(s1(n*.31+7,e*.31)-.5)*4,a=(s1(n*.11+19,e*.11+5)-.5)*9+(s1(n*.31,e*.31+11)-.5)*4;g[t]=Math.max(0,Math.min(i-1,Math.round(e+a)))*i+Math.max(0,Math.min(i-1,Math.round(n+r)))}function _(e,t,n,r){for(let a=0;a<i;a++){let o=a*r,s=0;for(let t=-5;t<=5;t++)s+=e[o+Math.max(0,t)*n];for(let r=0;r<i;r++)t[o+r*n]=s/11,s+=e[o+Math.min(i-1,r+5+1)*n]-e[o+Math.max(0,r-5)*n]}}return{skin:c,uniforms:s,update:function(e,t){let{M:n}=e.grid,{N:r,X:s,marks:c}=e.tissue;if(!u||u.M!==n){u=new Float32Array(i),u.M=n,f=new Float32Array(i);for(let e=0;e<i;e++){let t=(e+.5)/i,a=(2*t-1)*$;u[e]=Math.min(n-1.001,t*(n-1));let o=0;for(;o<r-2&&s[o+1]<a;)o++;f[e]=o+(a-s[o])/(s[o+1]-s[o])}}let d=!1;for(let e=0,t=0;e<i;e++){let n=f[e]|0,a=f[e]-n;for(let e=0;e<i;e++,t++){let i=f[e]|0,o=f[e]-i,s=n*r+i,l=c[s]+(c[s+1]-c[s])*o,u=c[s+r]+(c[s+r+1]-c[s+r])*o;m[t]=l+(u-l)*a,m[t]>.002&&(d=!0)}}if(d)for(let e=0;e<2;e++)_(m,h,1,i),_(h,m,i,1);for(let e=0,r=0,o=0;e<i;e++){let s=u[e]|0,c=u[e]-s;for(let e=0;e<i;e++,r+=4,o++){let i=u[e]|0,f=u[e]-i,p=(s*n+i)*3,h=p+3*n,_=(1-f)*(1-c),v=f*(1-c),y=(1-f)*c,b=f*c;a[r]=255*Math.max(0,l.x*(t[p]*_+t[p+3]*v+t[h]*y+t[h+3]*b)+l.y*(t[p+1]*_+t[p+4]*v+t[h+1]*y+t[h+4]*b)+l.z*(t[p+2]*_+t[p+5]*v+t[h+2]*y+t[h+5]*b)),a[r+1]=d?Math.min(255,255*m[g[o]]):0,a[r+2]=0,a[r+3]=0}}let{goo:v}=e;for(let t=0;t<v.count;t++){if(v.held[t])continue;let n=3*t;e.grid.material(v.x[n],v.x[n+2],p);let r=Math.max(0,v.x[n+1]-p[1]);if(r>.85)continue;let o=(.5+p[0]/(2*$))*i,s=(.5+p[2]/(2*$))*i,c=(.29+r*.24)*i/(2*$),l=.5*Math.exp(-r*4);for(let e=Math.max(0,Math.floor(s-c));e<Math.min(i,s+c);e++)for(let t=Math.max(0,Math.floor(o-c));t<Math.min(i,o+c);t++){let n=4*(e*i+t)+3,r=((t+.5-o)**2+(e+.5-s)**2)/(c*c);r<1&&(a[n]+=(255-a[n])*l*(1-r)**2)}}o.needsUpdate=!0}}}(a,c,r,t),{skin:g,uniforms:_}=h;_.uDry.value=l;let y=new Uint8Array(ty*ty*4),b=new _i(y,ty,ty);b.magFilter=b.minFilter=ma,b.needsUpdate=!0,_.uInner.value=b;let x=function(e,t){let n=function(e,t,n,r){let i=new vr,a=e*7*n,o=new Float32Array(a*3),s=new Float32Array(a*3),c=[],l=[],u=[];for(let e=0;e<n;e++){let t=e*Math.PI*2/n;l.push(Math.cos(t)),u.push(Math.sin(t))}for(let r=0;r<e;r++)for(let e=0;e<t;e++)for(let t=0;t<n;t++){let i=(r*7+e)*n,a=i+t,o=i+(t+1)%n;c.push(a,o,a+n,o,o+n,a+n)}i.setIndex(c),i.setAttribute(`position`,new rr(o,3).setUsage(v)),i.setAttribute(`normal`,new rr(s,3).setUsage(v));let d=new hi(i,r);d.frustumCulled=!1;let f=new V,p=new V,m=new V,h=new Float32Array(21),g=new Float32Array(7);return{mesh:d,write:function(e){let r=e*7*n*3;for(let e=0;e<=t;e++){let i=Math.max(0,e-1)*3,a=Math.min(t,e+1)*3;f.set(h[a]-h[i],h[a+1]-h[i+1],h[a+2]-h[i+2]),f.lengthSq()<1e-12&&f.set(0,1,0),f.normalize(),(!e||Math.abs(f.dot(p))>.99)&&(Math.abs(f.x)<.85?p.set(1,0,0):p.set(0,0,1)),m.crossVectors(f,p).normalize(),p.crossVectors(m,f);let c=g[e];for(let t=0;t<n;t++,r+=3)s[r]=p.x*l[t]+m.x*u[t],s[r+1]=p.y*l[t]+m.y*u[t],s[r+2]=p.z*l[t]+m.z*u[t],o[r]=h[e*3]+s[r]*c,o[r+1]=h[e*3+1]+s[r+1]*c,o[r+2]=h[e*3+2]+s[r+2]*c}},upload:function(e){d.visible=e>0,e&&(i.setDrawRange(0,e*t*n*6),i.attributes.position.needsUpdate=i.attributes.normal.needsUpdate=!0)},points:h,radius:g,steps:t}}(t.length,6,4,new tc({color:0xead9c4,emissive:4008990,roughness:.32,transparent:!0,opacity:.42,depthWrite:!1})),r=new nc({color:0xe6d27a,emissive:2761736,roughness:.1,ior:1.36}),i={mesh:new hi(new _s(1,16,12),r)},a=new V(0,1,0),o=new V,s=[n,i].map(e=>e.mesh);for(let t of s)t.receiveShadow=!0,e.add(t);n.mesh.renderOrder=3,n.mesh.name=`hairs`,i.mesh.castShadow=!0;let c=[0,0,0],l=new Float32Array(n.steps+1),u=new Float32Array(n.steps+1),d=new Float32Array(n.steps+1);return{update:function(e,r=()=>-9){let{grid:s,field:f,comedones:p,needle:{tip:m}}=e;for(let i=0;i<t.length;i++){let{x:a,z:o,angle:m,length:h,seed:g,fine:_}=t[i];s.sample(a,o,c);let v=f.depthAt(a,o)>.02||p?.list.some(e=>Math.hypot(e.u-a,e.v-o)<e.r*1.3),y=!1;for(let t=0;t<=n.steps;t++){let i=Math.max(0,t-1)/(n.steps-1),a=.62*h*i,o=m+(g-.5)*i*2.6,f=c[0]+Math.sin(o)*a,p=c[2]+Math.cos(o)*a;l[t]=t?s.height(f,p):c[1],d[t]=t?Math.min(e.ceiling(f,p),l[t]-.04+(.5+g*.45-.5*i)*a):c[1]-.22,u[t]=t?r(f,p):-9,y||=u[t]>-8,n.points[3*t]=t?f:c[0]-Math.sin(m)*.07,n.points[3*t+2]=t?p:c[2]-Math.cos(m)*.07,n.radius[t]=v?0:(_?.0029+.0019*g:.0046+.003*g)*(1-.89*i*i)}for(let e=0;e<=n.steps;e++)n.points[3*e+1]=y&&e>1?Math.min(d[e],Math.max(l[e]+.006,u[e]-.014)):d[e];n.write(i)}if(n.upload(t.length),i.mesh.visible=e.bead.volume>0&&e.tool.type===`needle`,i.mesh.visible){let t=Math.cbrt(e.bead.volume*.239);i.mesh.scale.set(t*.72,t*1.35,t*.72),i.mesh.quaternion.setFromUnitVectors(a,o.fromArray(m_.axis)),i.mesh.position.set(m[0]+m_.axis[0]*t,m[1]+m_.axis[1]*t,m[2])}},materials:s.map(e=>e.material),color:e=>r.color.setRGB(e[0],e[1],e[2])}}(n,a.roots),S=null,C=null,w=-1,T=mb(),E=(e,t)=>new rr(e,t).setUsage(v),D=new vr,O=new vr,k=new vr,A={position:E(T.patch.position,3),normal:E(T.patch.normal,3),uv:E(T.patch.uv,2),raw:E(T.patch.raw,2),index:E(T.patch.index,1),fade:E(T.patch.fade,1)};for(let e of[`position`,`normal`,`uv`])D.setAttribute(e,A[e]);D.setIndex(A.index);for(let[e,t]of[[`position`,`position`],[`normal`,`normal`],[`uv`,`raw`],[`skin`,`uv`]])O.setAttribute(e,A[t]);O.setIndex(A.index);for(let e of[`position`,`normal`,`uv`,`skin`])k.setAttribute(e,O.getAttribute(e));k.setIndex(A.fade);let j=(e,t,n)=>{n&&(e.addUpdateRange(t,n),e.needsUpdate=!0)},M=new vr;M.setAttribute(`position`,E(T.pus.position,3)),M.setAttribute(`normal`,E(T.pus.normal,3)),M.setAttribute(`color`,E(T.pus.color,3)),M.setAttribute(`media`,E(T.pus.media,4)),M.setIndex(E(T.pus.index,1));let N=eb(a.normalMap,_),P=new hi(D,g),F=new hi(O,N),I=new hi(k,eb(a.normalMap,_,!0)),L=eb(a.normalMap,_,`ring`);I.renderOrder=-1;let R={value:new z(.86,.74)},ee=tb(void 0,R),te=[.8,.66,.28],H=[.84,.74,.46],U=[.42,.16,.07],W=function(e,t){let n=28224,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Float32Array(n*4),s=[];for(let e=0;e<32;e++)for(let t=0;t<48;t++)for(let n=0;n<18;n++){let r=(e*49+t)*18,i=r+n,a=r+(n+1)%18;s.push(i,a,i+18,a,a+18,i+18)}let c=new vr;c.setIndex(s);let l=(e,t,n)=>c.setAttribute(e,new rr(t,n).setUsage(v));l(`position`,r,3),l(`normal`,i,3),l(`color`,a,3),l(`media`,o,4);let u=new hi(c,t);u.frustumCulled=!1,u.receiveShadow=!0,e.add(u);let d=new Float32Array(147),f=new Float32Array(49),p=new Float32Array(49),m=new V,h=new V,g=new V,_=new V,y=new Map,b=[],x=[0,0,0],S=null,C=0;function w(e,t,n,r){let{goo:i}=e,a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0;for(let e=0;e<i.count;e++){if(i.held[e]||i.attached[e]||i.kind[e]===2!==t.blood)continue;let p=i.x[3*e]-n,m=i.x[3*e+2]-r,h=1-(p*p+m*m)/.45;if(h<=0)continue;let g=i.volume[e]*h*h;a+=g,o+=g*i.x[3*e],s+=g*i.x[3*e+2],c+=g*i.col[3*e],l+=g*i.col[3*e+1],u+=g*i.col[3*e+2],d+=g*(i.clarity?.[e]??0),f+=g*(i.clot[e]+i.dried[e])}return a>0&&(t.tx=o/a,t.tz=s/a,t.col[0]=c/a,t.col[1]=l/a,t.col[2]=u/a,t.clear=d/a,t.clot=f/a,!0)}function T(e,t,n,r,i,a,o,s=.13){let c=y.get(t);c||(y.set(t,c={blood:n,x:r[0],z:r[2],tx:r[0],tz:r[2],col:[...g0[n?2:0]],clear:0,clot:0,to:[0,0,0],reach:[0,0,0],neck:a,lift:0,full:0,length:0,there:!1,snap:-1,base:null,near:0,seen:0}),w(e,c,r[0],r[2]),c.x=c.tx,c.z=c.tz),c.seen=C,c.snap=-1;let l=w(e,c,r[0],r[2]);l||(c.tx=r[0],c.tz=r[2]);let u=1-Math.exp(-o*8);c.x+=(c.tx-c.x)*u,c.z+=(c.tz-c.z)*u;let{tool:d}=e;m0(d,i,-.02,c.to),c.reach[0]=i[0]-d.x,c.reach[1]=i[1]-d.y,c.reach[2]=i[2]-d.z,c.neck=a,c.wide=s,c.length=Math.hypot(i[0]-c.x,i[1]-(c.base??r[1]),i[2]-c.z),c.there=l,c.full=l?Math.min(.26,.22*Math.max(0,c.length-.1)):0,c.lift+=(c.full-c.lift)*(1-Math.exp(-o*12))}function E(e){let{goo:t,needle:n}=e;S!==t&&(S=t,y.clear());let r=Math.min(.1,Math.max(0,e.time-(E.time??e.time)));E.time=e.time,C++;for(let n of t.threads){let i=3*n.a,a=3*n.b;e.immersed([t.x[i],t.x[i+1],t.x[i+2]],t.kind[n.a])?y.delete(n):T(e,n,t.kind[n.a]===2,[t.x[a],t.x[a+1],t.x[a+2]],[t.x[i],t.x[i+1],t.x[i+2]],b6(n.radius*.5,.028,.085),r)}for(let t of e.tethers)t.merged?y.delete(t):t.snap!==void 0||t.length<.12||t.volume<4e-4||T(e,t,t.kind===2,t.from,t.to,b6(.8*Math.sqrt(t.volume/(Math.PI*Math.max(.35,t.length))),.028,.085),r);for(let t of e.strings)T(e,t,!1,t.from,n.tip,.014+.022*Math.max(.3,1-t.length/1.9),r,.06);b.length=0;let i=0;for(let[e,t]of y){if(t.seen!==C){if(t.snap=t.snap<0?0:t.snap+r/.45,t.snap>=1){y.delete(e);continue}t.lift=t.full*(1-t.snap)**2}t.lift>.004&&(b.push(t),i=Math.imul(i,31)+Math.round(t.x*150)*7+Math.round(t.z*150)*13+Math.round(t.lift*200)|0)}return i*31+b.length}function D(e,t,n){let s=n.grid.height,c=+!!t.blood,l=t.blood?t.clot:-t.clear,u=e*49*18;for(let e=0;e<=48;e++){let v=Math.max(0,e-1),y=Math.min(48,e+1);m.set(d[3*y]-d[3*v],d[3*y+1]-d[3*v+1],d[3*y+2]-d[3*v+2]);let b=m.length();b<1e-9?m.set(0,1,0):m.divideScalar(b),(!e||Math.abs(m.dot(h))>.95)&&h.set(+(Math.abs(m.x)<.85),0,Math.abs(m.x)<.85?0:1),g.crossVectors(m,h).normalize(),h.crossVectors(g,m);let x=f[e],S=b>1e-9?b6((f[y]-f[v])/b,-3,3):0,C=d[3*e],w=d[3*e+1],T=d[3*e+2],E=Math.max(0,s.call(n.grid,C,T)-w),D=Math.min(1,Math.max(0,(E-.02)/.6));for(let n=0;n<18;n++,u++){let s=Math.cos(n*Math.PI*2/18),d=Math.sin(n*Math.PI*2/18),f=h.x*s+g.x*d,v=h.y*s+g.y*d,y=h.z*s+g.z*d;r[3*u]=C+f*x,r[3*u+2]=T+y*x,_.set(f-S*m.x,v-S*m.y,y-S*m.z).normalize(),r[3*u+1]=w+v*x*(1-.6*p[e]),_.setY(_.y+1.2*p[e]).normalize(),i[3*u]=_.x,i[3*u+1]=_.y,i[3*u+2]=_.z,a[3*u]=t.col[0],a[3*u+1]=t.col[1],a[3*u+2]=t.col[2],o[4*u]=Math.max(.35,6*x),o[4*u+1]=-D*(2-D),o[4*u+2]=c,o[4*u+3]=l}}}let O=(e,t)=>e<=t?1:Math.sqrt(Math.max(0,1-((e-t)/(48-t))**2)),k=[],A={blood:!1,col:[0,0,0],clear:0,clot:0},j=[],M=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z);function N(e,t,n){let r=n.length-1,i=0,a=0,o=0;for(let e=0;e<=r;e++){let t=n[e],s=((e?M(t,n[e-1]):0)+(e<r?M(t,n[e+1]):0))/(e&&e<r?2:1);j[e]=b6(.7*Math.sqrt(t.volume/(Math.PI*Math.max(.1,s))),.025,.115),i+=t.runny,a+=t.tone,o+=t.grime??0}t.goo.pusColor(i/n.length,A.col,a/n.length,o/n.length),A.clear=t.goo.pusClarity(a/n.length,i/n.length);for(let e=0;e<=48;e++){let t=e/48*r,i=Math.min(r-1,t|0),a=t-i,o=n[Math.max(0,i-1)],s=n[i],c=n[i+1],l=n[Math.min(r,i+2)],u=a*a,m=u*a,h=-.5*m+u-.5*a,g=1.5*m-2.5*u+1,_=-1.5*m+2*u+.5*a,v=.5*m-.5*u;d[3*e]=o.x*h+s.x*g+c.x*_+l.x*v,d[3*e+1]=o.y*h+s.y*g+c.y*_+l.y*v,d[3*e+2]=o.z*h+s.z*g+c.z*_+l.z*v;let y=Math.min(e,48-e)/5,b=1.3-.65*e/48;f[e]=(j[i]+(j[i+1]-j[i])*a)*b*(1+.1*Math.sin(t*1.6+n[0].jet))*(y<1?Math.sqrt(y*(2-y)):1),p[e]=0}D(e,A,t)}return{plan:E,draw:function(e,t){let n=0,r=(t,n)=>e.grid.height(t,n)+e.field.floor(t,n);for(let i of y.values()){if(n>=32)break;let a=Math.min(1,i.length/1.2),o=i.neck+(Math.min(.11,1.7*i.neck+.02)-i.neck)*a*a;if(i.snap>=0){let{tool:t}=e,a=(1-i.snap)**2,o=Math.min(.45,.3*i.length)*a;m0(t,[t.x+i.reach[0],t.y+i.reach[1],t.z+i.reach[2]],-.03,x);let s=i.x-x[0],c=i.z-x[2],l=Math.hypot(s,c)||1;for(let e=0;e<=48;e++){let t=e/48,n=x[0]+s/l*o*t*.7,u=x[2]+c/l*o*t*.7;f[e]=i.neck*(1.9-1.3*t)*(.35+.65*a)*O(e,40),d[3*e]=n,d[3*e+2]=u,d[3*e+1]=Math.max(r(n,u)+.6*f[e],x[1]-o*t*t),p[e]=0}D(n++,i,e);continue}let s=r(i.x,i.z),c=Math.max(t(i.x,i.z)-.02,s+.04),l=i.there?b6(.04+.45*(c-s),i.neck,Math.max(i.neck,Math.min(i.wide,i.neck+.08*(i.length-.25)))):1.4*i.neck,u=i.to[0]-i.x,m=i.to[2]-i.z,h=c-.3,g=c+Math.min(.24+.06*i.length,.05+.5*Math.max(0,i.to[1]-c)),_=i.x+.4*u,v=i.z+.4*m,b=c+.45*(i.to[1]-c),S=.05*i.length+.05*Math.max(0,i.length-.9),C=0,w=0,T=0;for(let e of y.values()){if(e===i||e.snap>=0||e.blood!==i.blood)continue;let t=(e.x+e.to[0])/2-(i.x+i.to[0])/2,n=(e.z+e.to[2])/2-(i.z+i.to[2])/2,r=1-Math.hypot(t,n)/1.1;r>0&&(C+=t*r,w+=n*r,T+=r)}let E=T?.5/(1+T)*Math.min(1,i.length/1.5):0,k=-1;for(let e=0;e<=48;e++){let n=.5-.5*Math.cos(Math.PI*e/48),a=1-n,o=4*n*a,s=a*a*a,c=3*a*a*n,l=3*a*n*n,u=n*n*n,f=(s+c)*i.x+l*_+u*i.to[0]+C*E*o,p=(s+c)*i.z+l*v+u*i.to[2]+w*E*o,m=s*h+c*g+l*b+u*i.to[1]-o*S,y=t(f,p);k<0&&n>.06&&m>y+.12&&(k=e),d[3*e]=f,d[3*e+2]=p,d[3*e+1]=n<.06?m:Math.max(r(f,p)+.6*i.neck,y-.06,m)}for(let e=0;e<8;e++)for(let e=1,t=d[1];e<48;e++){let n=d[3*e+1];d[3*e+1]=.25*t+.5*n+.25*d[3*e+4],t=n}let A=0,j=0;for(let e=0;e<=48;e++)e&&(j+=Math.hypot(d[3*e]-d[3*e-3],d[3*e+1]-d[3*e-2],d[3*e+2]-d[3*e-1])),e===Math.max(0,k)&&(A=j),f[e]=j;for(let e=0;e<=48;e++){let t=Math.max(0,f[e]-A),n=j-f[e],r=(l-i.neck)*Math.max(0,1-t/Math.min(.55,.6*i.length+.05))**2,a=(o-i.neck)*Math.max(0,1-n/.4)**2,s=Math.max(0,(.1-n)/.1),c=Math.min(1,f[e]/(A+.08)),u=(i.neck*(1+.16*Math.sin(t*7+i.x*13))+r+a)*Math.sqrt(Math.max(0,1-s*s))*c*c*(3-2*c);p[e]=Math.max(0,1-t/.55)*Math.min(1,n/.3),f[e]=e===0||e===48?0:u}D(n++,i,e)}if(n=function(e,t){k.length=0;let n=new Map;for(let e of t.flying){let t=n.get(e.jet);t||n.set(e.jet,t=[]),t.push(e)}for(let r of n.values())for(let n=1,i=0;n<=r.length;n++)if(!(n<r.length&&M(r[n-1],r[n])<.9)){if(n-i>1&&e<32)N(e++,t,r.slice(i,n));else for(let e=i;e<n;e++)k.push(r[e]);i=n}return e}(n,e),u.visible=n>0,n){c.setDrawRange(0,n*48*18*6);for(let e of Object.values(c.attributes))e.clearUpdateRanges(),e.addUpdateRange(0,n*49*18*e.itemSize),e.needsUpdate=!0}},cones:b,mesh:u,loose:k}}(n,ee),ne=0,re=new hi(M,tb(_.uPale,R));for(let e of[P,F,I,re])e.frustumCulled=!1,e.receiveShadow=!0,e.visible=!1,n.add(e);let G=new mt;n.add(G);let K=new vr,q=function(){let e=new Float32Array(1),t=new Float32Array(1),n=new Float32Array(1),r=new Float32Array(1),i=new Int32Array(1),a=new Float32Array(1),o=new Float32Array(1),s=new Float32Array(1),c=new Float32Array(1),l=new Int32Array(1),u=new Int32Array(1),d=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7],f=Array.from({length:256},(e,t)=>{let n=[];for(let e=0;e<d.length;e+=2){let r=d[e],i=d[e+1];(t>>r&1)!=(t>>i&1)&&n.push(r,i)}return n}),p=new Float32Array(18e4),m=new Float32Array(18e4),h=new Float32Array(18e4),g=new Float32Array(24e4),_=new Uint32Array(108e4),v={position:p,normal:m,color:h,media:g,index:_,vertices:0,indices:0},y=.7000000000000001,b=new Int32Array(1),x=new Int32Array(1),S=0,C=0,w=new Map,T=e=>{for(;b[e]!==e;)e=b[e]=b[b[e]];return e},E=(e,t,n)=>((e+64)*128+t+64)*128+n+64;function D(e,t){b.length<t&&(b=new Int32Array(Math.ceil(t*1.4)),x=new Int32Array(b.length)),w.clear();for(let n=0;n<t;n++){b[n]=n;let t=e[6*n],r=e[6*n+1],i=e[6*n+2],a=Math.floor(t/y),o=Math.floor(r/y),s=Math.floor(i/y);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++)for(let d=w.get(E(a+c,o+l,s+u))??-1;d>=0;d=x[d])(t-e[6*d])**2+(r-e[6*d+1])**2+(i-e[6*d+2])**2<y*y&&(b[T(d)]=T(n));let c=E(a,o,s);x[n]=w.get(c)??-1,w.set(c,n)}let n=new Map;for(let e=0;e<t;e++){let t=T(e),r=n.get(t);r?r.push(e):n.set(t,[e])}return n.values()}v.build=function(e,t,n,r,i,a){if(v.vertices=0,v.indices=0,!t)return v;S=0,C=0;for(let o of D(e,t))O(o,e,n,r,i,a);return v.vertices=S,v.indices=C,function(e,t){for(let n of[.55,-.57,.55,-.57,.4]){j(p,e,t);for(let t=0,r=0;t<e;t++,r+=3){let e=A[t];if(!e)continue;let i=n/e,a=1-n;p[r]=p[r]*a+k[r]*i,p[r+1]=p[r+1]*a+k[r+1]*i,p[r+2]=p[r+2]*a+k[r+2]*i}}for(let n=0;n<3;n++){j(m,e,t);for(let t=0;t<e;t++)if(A[t]){let e=t*3,n=m[e]+k[e]/A[t],r=m[e+1]+k[e+1]/A[t],i=m[e+2]+k[e+2]/A[t],a=Math.sqrt(n*n+r*r+i*i)||1;m[e]=n/a,m[e+1]=r/a,m[e+2]=i/a}}}(S,C),v};function O(d,v,y,b,x,w){let T=1e9,E=1e9,D=1e9,O=-1e9,k=-1e9,A=-1e9;for(let e of d){let t=6*e;T=Math.min(T,v[t]),E=Math.min(E,v[t+1]),D=Math.min(D,v[t+2]),O=Math.max(O,v[t]),k=Math.max(k,v[t+1]),A=Math.max(A,v[t+2])}let j=d.length>260?.072:.055,M,N,P;for(T=Math.floor((T-.34)/j-1)*j,E=Math.floor((E-.34)/j-1)*j,D=Math.floor((D-.34)/j-1)*j;M=Math.ceil((O+.34+j-T)/j)+1,N=Math.ceil((k+.34+j-E)/j)+1,P=Math.ceil((A+.34+j-D)/j)+1,!(M*N*P<=9e5);)j*=1.2;let F=M*N*P;if(e.length<F){let l=Math.min(9e5,Math.ceil(F*1.45));e=new Float32Array(l),t=new Float32Array(l),n=new Float32Array(l),r=new Float32Array(l),i=new Int32Array(l),a=new Float32Array(l),o=new Float32Array(l),s=new Float32Array(l),c=new Float32Array(l)}e.fill(0,0,F),t.fill(0,0,F),n.fill(0,0,F),r.fill(0,0,F),a.fill(0,0,F),o.fill(0,0,F),s.fill(0,0,F),c.fill(0,0,F),l.length<N*P&&(l=new Int32Array(Math.ceil(N*P*1.4)),u=new Int32Array(l.length)),l.fill(M,0,N*P),u.fill(-1,0,N*P);let I=M*N;for(let i of d){let d=6*i,f=y?.[i]||0,p=b?.[i]||0,m=w?.[i]||0,h=f===0?.318+Math.min(.034,Math.max(-.03,(v[d+5]-.31)*.32)):f===1?.306:.292,g=x?x[i]:1,_=Math.abs(g),S=g<0?.65:_<.75?1.6:1;h*=_;let C=h*h,O=v[d]-T,k=v[d+1]-E,A=v[d+2]-D,P=Math.ceil((O-h)/j),F=Math.floor((O+h)/j);for(let i=Math.ceil((A-.34)/j);i<=(A+.34)/j;i++){let h=i*j-A;for(let g=Math.ceil((k-.34)/j);g<=(k+.34)/j;g++){let _=(g*j-k)*S,y=h*h+_*_;if(y>=C)continue;let b=i*N+g;l[b]>P&&(l[b]=P),u[b]<F&&(u[b]=F);let x=b*M+P;for(let i=P;i<=F;i++,x++){let l=i*j-O,u=1-(y+l*l)/C;if(u<=0)continue;let h=u*u*u;e[x]+=h,t[x]+=h*v[d+3],n[x]+=h*v[d+4],r[x]+=h*v[d+5],f===1&&(a[x]+=h),m&&(c[x]+=h*m),f===2?(o[x]+=h,s[x]+=h*p):f===0&&(s[x]+=h*p)}}}}i.fill(-1,0,F);let L=[0,1,M,M+1,I,I+1,I+M,I+M+1],R=(e,t,n,r,i)=>{e<0||t<0||n<0||r<0||C+6>_.length||(i?(_[C++]=e,_[C++]=n,_[C++]=t,_[C++]=t,_[C++]=n,_[C++]=r):(_[C++]=e,_[C++]=t,_[C++]=n,_[C++]=t,_[C++]=r,_[C++]=n))},ee=new Float32Array(8);for(let d=0;d<P-1;d++)for(let _=0;_<N-1;_++){let v=d*N+_,y=Math.max(0,Math.min(l[v],l[v+1],l[v+N],l[v+N+1])-1),b=Math.min(M-2,Math.max(u[v],u[v+1],u[v+N],u[v+N+1])),x=v*M+y;for(let l=y;l<=b;l++,x++){let u=0;for(let t=0;t<8;t++)ee[t]=e[x+L[t]],ee[t]>.46&&(u|=1<<t);if(u===0||u===255||S>=6e4)continue;let v=0,y=0,b=0,C=0,w=0,O=0,k=0,A=0,F=0,te=0,z=0,B=0,V=0,H=0,U=0,W=f[u];for(let e=0;e<W.length;e+=2){let t=W[e],n=W[e+1],r=(.46-ee[t])/(ee[n]-ee[t]);v+=(t&1)+r*((n&1)-(t&1)),y+=(t>>1&1)+r*((n>>1&1)-(t>>1&1)),b+=(t>>2)+r*((n>>2)-(t>>2)),C++}for(let i=0;i<8;i++){let l=x+L[i];w+=t[l],O+=n[l],k+=r[l],A+=e[l],B+=a[l],V+=o[l],H+=s[l],U+=c[l],F+=(i&1?1:-1)*ee[i],te+=(i&2?1:-1)*ee[i],z+=(i&4?1:-1)*ee[i]}let ne=S*3,re=Math.sqrt(F*F+te*te+z*z)||1,G=l+v/C,K=_+y/C,q=d+b/C;F/=re,te/=re,z/=re,p[ne]=T+G*j,p[ne+1]=E+K*j,p[ne+2]=D+q*j,m[ne]=-F,m[ne+1]=-te,m[ne+2]=-z,h[ne]=w/A,h[ne+1]=O/A,h[ne+2]=k/A;let ie=0;for(let t=1;t<=10;t++){let n=Math.round(G+F*t),r=Math.round(K+te*t),i=Math.round(q+z*t);if(n<0||n>=M||r<0||r>=N||i<0||i>=P)break;let a=e[n+r*M+i*I];if(ie+=j*Math.min(1,Math.max(0,(a-.12)/.68)),a<.46)break}if(g[4*S]=ie,g[4*S+1]=B>0?B/A:-U/A,g[4*S+2]=V/A,g[4*S+3]=H/A,i[x]=S++,!l||!_||!d)continue;let ae=u&1,J=!ae;ae!==(u>>1&1)&&R(i[x-M-I],i[x-I],i[x-M],i[x],J),ae!==(u>>2&1)&&R(i[x-1-I],i[x-1],i[x-I],i[x],J),ae!==(u>>4&1)&&R(i[x-1-M],i[x-M],i[x-1],i[x],J)}}}let k=new Float32Array(18e4),A=new Uint16Array(6e4);function j(e,t,n){k.fill(0,0,t*3),A.fill(0,0,t);for(let t=0;t<n;t+=3){let n=_[t],r=_[t+1],i=_[t+2],a=n*3,o=r*3,s=i*3;k[a]+=e[o],k[a+1]+=e[o+1],k[a+2]+=e[o+2],A[n]++,k[o]+=e[s],k[o+1]+=e[s+1],k[o+2]+=e[s+2],A[r]++,k[s]+=e[a],k[s+1]+=e[a+1],k[s+2]+=e[a+2],A[i]++}}return v}();K.setAttribute(`position`,new rr(q.position,3).setUsage(v)),K.setAttribute(`normal`,new rr(q.normal,3).setUsage(v)),K.setAttribute(`color`,new rr(q.color,3).setUsage(v)),K.setIndex(new rr(q.index,1).setUsage(v)),K.setAttribute(`media`,new rr(q.media,4).setUsage(v));let ie=new hi(K,ee);ie.frustumCulled=!1,ie.castShadow=!0,ie.receiveShadow=!0,n.add(ie);let ae=new Float32Array(9720),J=new Uint8Array(1620),oe=new Float32Array(1620),se=new Float32Array(1620),ce=new Float32Array(1620),le=-1,ue=-1,de=l6(n,_),pe=function(e){let t=function(){let e=new nc({color:0xffffff,roughness:.4,clearcoat:.55,clearcoatRoughness:.24,envMapIntensity:.4,specularIntensity:.6});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        #include <opaque_fragment>`)},e}(),n=new nc({color:1313285,roughness:.24,clearcoat:.6}),r=new nc({vertexColors:!0,roughness:.24,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:.45,emissive:1837317}),i=function(){let e=[],t=[];for(let t=0;t<9;t++){let n=t/8,r=.025*(1-n)**.8+.0015;for(let t=0;t<8;t++){let i=t/8*2*Math.PI;e.push(Math.cos(i)*r,-.09*n*n*n-.012*n+Math.sin(i)*r,.12*n)}}for(let e=0;e+1<9;e++)for(let n=0;n<8;n++){let r=e*8+n,i=e*8+(n+1)%8;t.push(r,i,r+8,i,i+8,r+8)}let n=new vr;return n.setAttribute(`position`,new or(e,3)),n.setIndex(t),n.computeVertexNormals(),n}(),a=new Uint8Array(b3*b3),o=new _i(a,b3,b3,d);o.magFilter=o.minFilter=ma,o.needsUpdate=!0;let s=[],c=t=>(t.frustumCulled=!1,t.castShadow=t.receiveShadow=!0,t.visible=!1,e.add(t),t);function l(){let e=new vr,a=y3,o=(t,n)=>e.setAttribute(t,new rr(new Float32Array(a*n),n).setUsage(v));o(`position`,3),o(`normal`,3),o(`skin`,4),o(`tear`,4),o(`extra`,4),o(`age`,1),o(`wet`,2),e.setIndex(new rr(new Uint16Array((v3-1)*g3*6+144e3),1).setUsage(v));let l=new vr,u=[];for(let e=0;e+1<28;e++)for(let t=0;t<9;t++){let n=e*10+t,r=n+9+1;u.push(n,n+1,r,n+1,r+1,r)}for(let e of[`position`,`normal`,`color`])l.setAttribute(e,new rr(new Float32Array(840),3).setUsage(v));l.setIndex(u);let d=l.attributes.color.array;for(let e=0;e<28;e++)for(let t=0;t<=9;t++){let n=E3((t6(e*.42,t%9*.35)-.42)*3.2,0,1),r=3*(e*10+t);d[r]=.66-.42*n,d[r+1]=.36-.19*n,d[r+2]=.24-.19*n}let f={mesh:c(new hi(e,t)),gut:c(new hi(l,r)),hooks:[c(new hi(i,n)),c(new hi(i,n))],at:new Float32Array(60),gutAt:new Float32Array(30),key:``,layout:``};return s.push(f),f}l();let u=null,f=new Float64Array(231),p=new Float32Array(77),m=new Float32Array(77),h=new Float32Array(20),g=new Float32Array(462),_=new Float32Array(3*y3),y=new Float32Array(3*y3),b=Array.from({length:3},()=>({d:new Float32Array(y3),open:new Float32Array(y3),side:new Int8Array(y3),n:new Float32Array(3*y3)})),x=new Uint16Array((v3-1)*g3*6),S=new Float32Array(77),C=new V,w=new V,T=new V,E=new V,D=new V,O=new Z,k=new V,A=new V,j=new V,M=new V;function N(e,t,n,r,i){let a=e.x;for(let t=n;t<=r;t++){let i=Math.max(n,t-1),o=Math.min(r,t+1),s=0;for(let e=i;e<o;e++)s+=Math.hypot(a[3*e+3]-a[3*e],a[3*e+4]-a[3*e+1],a[3*e+5]-a[3*e+2]);h[t]=E3(Math.sqrt(Math.max(1e-6,e.arc[o]-e.arc[i])/(s||1e-6)),.86,1.17)}let o=e.free&&e.alive?e.arousal*e.life:0;for(let s=n*4;s<=i*4;s++){let i=s/4,c=Math.min(r-1,i|0),l=i-c,u=3*Math.max(n,c-1),d=3*c,g=3*(c+1),_=3*Math.min(r,c+2),v=l*l,y=v*l,b=-.5*y+v-.5*l,x=1.5*y-2.5*v+1,C=-1.5*y+2*v+.5*l,w=.5*y-.5*v;for(let e=0;e<3;e++)f[3*s+e]=a[u+e]*b+a[d+e]*x+a[g+e]*C+a[_+e]*w;let T=S[s]=(e.arc[c]*(1-l)+e.arc[c+1]*l)/e.length;if(o>.02){let n=o*.17*Math.sin(t.time*14-T*10+e.seed)*Math.sin(Math.PI*Math.min(1,T*1.15))*(.4+.6*e.size);f[3*s]-=Math.sin(e.heading)*n,f[3*s+2]+=Math.cos(e.heading)*n}let E=E3(e.fill[c],0,1.5)*(1-l)+E3(e.fill[c+1],0,1.5)*l,D=e.free&&e.alive?.075*e.life*Math.max(0,Math.sin(e.phase-i*.42)):0,O=.8+.2*Math.sqrt(Math.min(1,T/.07));p[s]=e.R*E2(T)*(h[c]*(1-l)+h[c+1]*l)*(.5+.5*Math.sqrt(E))*(1+D)*O,m[s]=1-Math.min(1,E)}}function P(e,t,n,r,i,a,o){let s=e.attributes.position.array,c=e.attributes.normal.array;for(let e=t;e<=n;e++)for(let r=0;r<=g3;r++){let i=e*99+3*r,a=e*99+3*((r+g3-1)%g3),o=e*99+3*((r+1)%g3),l=Math.min(n,e+1)*99+3*r,u=Math.max(t,e-1)*99+3*r,d=s[o]-s[a],f=s[o+1]-s[a+1],p=s[o+2]-s[a+2],m=s[l]-s[u],h=s[l+1]-s[u+1],g=s[l+2]-s[u+2],_=f*g-p*h,v=p*m-d*g,y=d*h-f*m,b=1/(Math.hypot(_,v,y)||1);c[i]=_*b,c[i+1]=v*b,c[i+2]=y*b}for(let e=0;e<=g3;e++){if(r){let n=t*99+3*e;c[n]=-a.x,c[n+1]=-a.y,c[n+2]=-a.z}if(i){let t=n*99+3*e;c[t]=o.x,c[t+1]=o.y,c[t+2]=o.z}}}let F=(e,t,n)=>{let r=3*Math.max(t,e-2),i=3*Math.min(n,e+2);return C.set(f[i]-f[r],f[i+1]-f[r+1],f[i+2]-f[r+2]).normalize()},I=new V;function L(e,t){let n=Math.abs(C.y)<.7?e.slant[t]:0,r=Math.cos(n),i=Math.sin(n);return I.set(C.x*r-C.z*i,C.y,C.x*i+C.z*r).normalize()}function R(e,t,n,r,i,a){return-((i[a]-t)*e.x+(i[a+1]-n)*e.y+(i[a+2]-r)*e.z)/Math.max(.4,C.dot(e))}let ee=(e,t,n,r)=>{let i=Math.cos(n),a=Math.sin(n),o=e.seed+3.7*t,s=o%6.2832,c=Math.atan2(Math.sin(n-s),Math.cos(n-s));return{out:r*(.34*Math.max(0,t6(i*2.1+o,a*2.1)-.42)+.22*(t6(i*5.5+o,a*5.5)-.45)+.13*Math.exp(-((c/.6)**2))),pinch:.34*Math.max(0,t6(i*2.8,a*2.8+o)-.3)+.06*(t6(i*8+o,a*8)-.5)}};function te(e,t,n,r,i,a,o){let s=e[t]-n,c=e[t+1]-r,l=e[t+2]-i,u=s*C.x+c*C.y+l*C.z;e[t]+=C.x*a-(s-C.x*u)*o,e[t+1]+=C.y*a-(c-C.y*u)*o,e[t+2]+=C.z*a-(l-C.z*u)*o}function z(e,t,n,r,i,a,o,s){F(r,i,a);let c=L(e,o),l=3*r,u=0;for(let e=0;u<2.4*p[r]+.05;e++){let o=r-s*e;if(o<i||o>a)break;e&&(u+=Math.hypot(f[3*o]-f[3*(o+s)],f[3*o+1]-f[3*(o+s)+1],f[3*o+2]-f[3*(o+s)+2]));for(let r=0,i=(n-s*e)*3*33;r<=g3;r++,i+=3){let n=R(c,f[l],f[l+1],f[l+2],t,i);e&&n*s>=0||(t[i]+=C.x*n,t[i+1]+=C.y*n,t[i+2]+=C.z*n)}}for(let i=0;i<3;i++){let a=[1,.5,.18][i];for(let c=0,u=(n-s*i)*3*33;c<=g3;c++,u+=3){let n=ee(e,o,x3[c],p[r]);te(t,u,f[l],f[l+1],f[l+2],s*n.out*a,n.pinch*a)}}}let B=new V,H=new V,U=new V,W=new V,ne=new V,re=new nc({vertexColors:!0,roughness:.1,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:.35,color:0xc8bfb6}),G=[];function K(){let e=new vr,t=[];for(let t of[`position`,`normal`,`color`])e.setAttribute(t,new rr(new Float32Array(339),3).setUsage(v));for(let e=0;e<28;e++)t.push(0,1+(e+1)%28,1+e);for(let e=0;e+1<4;e++)for(let n=0;n<28;n++){let r=1+e*28+n,i=1+e*28+(n+1)%28;t.push(r,i,r+28,i,i+28,r+28)}e.setIndex(t);let n=c(new hi(e,re));return n.castShadow=n.receiveShadow=!1,G.push(n),n}K();let q=e=>{for(let t=1;t<u1.length;t++)if(e<=u1[t][1]){let[n,r]=u1[t-1],[i,a]=u1[t];return n+(i-n)*(e-r)/(a-r||1)}return 0},ie=[0,0,0];function ae(e,t,n,r,i){let o=.74*E3(1.9-(n-e.height(t,r))/i,0,1);if(o<=.02)return;e.material(t,r,ie);let s=2*$/b3,c=ie[0]+.1*i,l=ie[2]-.06*i,u=2.1*i,d=.95*i,f=Math.max(0,Math.floor((c-u+$)/s)),p=Math.min(b3-1,Math.ceil((c+u+$)/s)),m=Math.max(0,Math.floor((l-u+$)/s)),h=Math.min(b3-1,Math.ceil((l+u+$)/s));for(let e=m;e<=h;e++)for(let t=f;t<=p;t++){let n=Math.hypot((t+.5)*s-$-c,(e+.5)*s-$-l);if(n>=u)continue;let r=E3((n-d)/(u-d),0,1),i=255*o*(1-r)*(1-r);i>a[e*b3+t]&&(a[e*b3+t]=i)}}let J=null,oe=!1;return{load:function(e){J=e.spec.maggots?Object.assign(Object.create(e.comedones),{sim:e}):null;for(let e of s)e.mesh.visible=e.gut.visible=e.hooks[0].visible=e.hooks[1].visible=!1,e.well&&(e.well.visible=!1),e.key=e.layout=``,e.at.fill(0),e.gutAt.fill(0);a.fill(0),o.needsUpdate=!0,oe=!0;for(let e of G)e.visible=!1;if(J)for(;s.length<J.list.length;)l();if(J)for(;G.length<J.list.length;)K()},update:function(){if(!J)return;let e=oe;oe=!1,J.list.forEach((t,n)=>{let r=s[n],i=!t.body.gone;r.mesh.visible=i,!i&&r.well&&(r.well.visible=!1),i?(function(e,t,n){let r=n.sim.grid,i=e.free?19:Math.min(19,e.base+Math.max(4,Math.ceil((e.out+e.lift+.75)/e.step))),a=!1;for(let n=0;n<60&&!a;n++)a=Math.abs(e.x[n]-t.at[n])>.004;let o=0;for(let t=0;t<20;t++)o+=Math.round(e.body.press[t]*12)*(t+1)+Math.round(e.fill[t]*30)*(t+7)+Math.round(e.coat[t]*3e3)*(t+3)*101;o+=Math.round(e.life*10)*7919;for(let t of e.cuts)t.split&&(o+=Math.min(10,(n.time-t.split.at)*20|0)*15013+Math.round(t.split.len*40)+Math.round(e.well.volume*6e3)*131071);let s=i+`:`+e.version+`:`+e.alive+`:`+Math.round(e.seed*1e3)+`:`+o+`:`+(e.alive?0:Math.min(9,(n.time-e.died)*2|0));if(!a&&s===t.key)return!1;t.key=s,t.at.set(e.x);let l=t.mesh.geometry,d=l.attributes.position.array,h=l.attributes.normal.array,I=l.attributes.skin.array,B=l.attributes.tear.array,H=l.attributes.extra.array,U=l.attributes.age.array,W=l.attributes.wet.array,ne=.5*(1-e.life),re=e.alive?ne:Math.min(1,Math.max(ne,(n.time-e.died)/4)),G=0,K=0,q=!1,ie=``,ae=l.index.array,J=e.cuts.filter(e=>e.split).slice(0,3).map(e=>e.split);t.well&&(t.well.visible=!1);let oe=J.map(t=>.26*e.R*E3((n.time-t.at)/.45,.15,1)),se=(e,t,n)=>{ae[K++]=e,ae[K++]=t,ae[K++]=n},ce=(e,t)=>{for(let n=e;n<t;n++)for(let e=0;e<g3;e++){let t=n*33+e,r=t+g3+1;se(t,t+1,r),se(t+1,r+1,r)}},le=(e,t)=>{let n=J[e];return t>n.from-.05&&t<n.from+n.len?oe[e]*(1-E3((t-n.from)/n.len,0,1))**.6:0},ue=[0,0,0],de=[0,0,0],fe=[0,0,0],pe=(e,t)=>{for(let n=0;n<4;n++)for(let n=0;n<J.length;n++){if(n===e||J[n].phi===null)continue;let r=((t-J[n].phi)%Math.PI+1.5*Math.PI)%Math.PI-.5*Math.PI;Math.abs(r)<.7&&(t+=(r<0?-1:1)*(.72-Math.abs(r)))}return t},Y=(e,t)=>{let n=e*11-Math.floor(e*11),r=Math.min(n,1-n);return t===1||t===-1?1:1-.085*Math.exp(-((r/.095)**2))+.018*Math.sin(Math.PI*n)-.022*Math.exp(-(((r-.16)/.035)**2))},X=(t,n,i,a,o,s,c,l)=>{Math.abs(C.y)>.75?E.set(Math.cos(e.lean+e.roll),0,Math.sin(e.lean+e.roll)):E.set(0,1,0),q&&E.multiplyScalar(.45).addScaledVector(D,.55),w.copy(E).addScaledVector(C,-E.dot(C)).normalize(),D.copy(w),q=!0,T.crossVectors(C,w);let u=o*19,f=Math.min(18,u|0),p=e.body.press[f]+(e.body.press[f+1]-e.body.press[f])*(u-f),m=t=>e.coat[t]/(.02*e.radius[t]*e.step/.03),h=E3(m(f)+(m(f+1)-m(f))*(u-f),0,1),g=e.red[f],v=!e.free&&f>=e.base?1.4*e.R:0,x=r.height(t,i)-v,S=1.15*e.R,O=o*11-Math.floor(o*11),k=Y(o,s);for(let t=0;t<J.length;t++){let n=J[t];ue[t]=s===0||s===-1?le(t,o*e.length):0,ue[t]&&n.phi===null&&(n.phi=pe(t,Math.atan2(n.nx*T.x+n.nz*T.z,n.nx*w.x+n.nz*w.z))),de[t]=n.phi===null?0:Math.cos(n.phi),fe[t]=n.phi===null?0:Math.sin(n.phi)}let A=s===0||s===2?.065*Math.exp(-(((O-.16)/.11)**2)):0,j=s===1?.5*Math.exp(-(((c-.5)/.14)**2)):0,M=s===-1?Math.exp(-(((c-.86)/.13)**2))*(1-l):0;for(let u=0;u<=g3;u++){let m=x3[u],v=S3[u],E=C3[u],D=G*33+u,O=k;v<-.55&&(O+=A*(-v-.55)/.45),s===1&&(O*=1+.2*(E*E-.35)*(1-c)+j*w3[u]);let N=0,P=0,F=0,L=1,R=0;if(s!==2)for(let t of e.cuts){if(t.kind===`stump`||t.split)continue;let n=o*e.length-t.arc,r=(t.half??0)+.45;if(Math.abs(n)>r)continue;let i=Math.atan2(t.dx*T.x+t.dy*T.y+t.dz*T.z,t.dx*w.x+t.dy*w.y+t.dz*w.z),s=Math.atan2(Math.sin(m-i),Math.cos(m-i))*a,c=t.half??Math.max(.055,t.long*e.R*1.1),l=Math.cos(t.tilt),u=Math.sin(t.tilt),d=n*l-s*u,f=n*u+s*l;(!F||Math.abs(d)<Math.abs(N))&&(N=d,P=f,L=c,F=1),R+=(t.long>.5?.34:.16)*Math.exp(-((d/.09)**2))*Math.exp(-((f/(1.3*c))**2))}let ee=l>.02?l*(.34*(t6(o*34+e.seed,m*2.4)-.5)+.18*(t6(o*90,m*6+e.seed)-.5)):0,te=M*T3[u],z=a*O*(1+ee-R)*(1+.09*te),V=v*z*(1-.6*l)*(1-.55*p),ne=E*z*(1+.14*l)*(1+.35*p),K=te*e.R*.11,q=t+w.x*V+T.x*ne-C.x*K,ie=n+w.y*V+T.y*ne-C.y*K,ae=i+w.z*V+T.z*ne-C.z*K;J.length&&(_[3*D]=t,_[3*D+1]=n,_[3*D+2]=i,y[3*D]=C.x,y[3*D+1]=C.y,y[3*D+2]=C.z);for(let e=0;e<J.length;e++){let t=b[e],n=de[e],r=fe[e],i=V*n+ne*r-J[e].off;t.d[D]=i,t.side[D]=i<0?-1:1,t.open[D]=ue[e],t.n[3*D]=w.x*n+T.x*r,t.n[3*D+1]=w.y*n+T.y*r,t.n[3*D+2]=w.z*n+T.z*r}if(v<-.2&&s!==2&&(e.free||f<e.base)){let t=r.height(q,ae),n=ie-t;if(n<.42*e.R&&n>-.3*e.R){let r=E3((-.2-v)/.45,0,1),i=E3((.42*e.R-n)/(.24*e.R),0,1);ie+=(t-.012-ie)*r*r*(3-2*r)*i}}d[3*D]=q,d[3*D+1]=ie,d[3*D+2]=ae,I[4*D]=o,I[4*D+1]=u/g3*2*Math.PI,I[4*D+2]=s,I[4*D+3]=e.seed%17,B[4*D]=N,B[4*D+1]=P,B[4*D+2]=L,B[4*D+3]=F,H[4*D]=E*c,H[4*D+1]=v*c,H[4*D+2]=re,H[4*D+3]=E3((ie-x+.1*e.R)/S,0,1),U[D]=e.size,W[2*D]=h,W[2*D+1]=g}return G++},me=(t,r,i,a,o,s)=>{F(t,r,i);let c=p[t],l=S[t],u=G,m=L(e,s),g=1+.9*E3((n.time-(e.cuts.find(e=>e.kind===`stump`&&e.k===s)?.at??n.time))/2.5,0,1),_=(e.seed+1.9*s)%6.2832;for(let n=0;n<_3.length;n++){let r=_3[a>0?n:_3.length-1-n],i=a*(-.12*c*(1-r*r)*Math.min(1,r*3)+.34*c*g*Math.max(0,1-r/.75)),u=X(f[3*t]+C.x*i,f[3*t+1]+C.y*i,f[3*t+2]+C.z*i,c*r,l,2,r,o);for(let n=0;n<=g3;n++){let i=u*33+n,o=n%g3/g3*2*Math.PI,l=Math.cos(o),p=Math.sin(o),v=r<.9?(t6(l*r*4+e.seed+t,p*r*4)-.5)*.46*c+(t6(l*r*11,p*r*11+s)-.5)*.2*c+.2*c*g*Math.max(0,Math.cos(o-_))*Math.sin(Math.PI*r):0,y=R(m,f[3*t],f[3*t+1],f[3*t+2],d,3*i);for(let e=0;e<3;e++)d[3*i+e]+=C.getComponent(e)*(v*a+y);let b=ee(e,s,x3[n],c);te(d,3*i,f[3*t],f[3*t+1],f[3*t+2],a*b.out*r*r,b.pinch*r*r);let x=w.x*l+T.x*p,S=w.y*l+T.y*p,E=w.z*l+T.z*p,D=.55*r,O=m.x*a+x*D,k=m.y*a+S*D,A=m.z*a+E*D,j=1/Math.hypot(O,k,A);h[3*i]=O*j,h[3*i+1]=k*j,h[3*i+2]=A*j}}ce(u,G-1)},Z=0,he=[[d,3],[h,3],[I,4],[B,4],[H,4],[U,1],[W,2],[_,3],[y,3]],ge=(e,t,n)=>{let r=Z++;for(let[i,a]of he)for(let o=0;o<a;o++)i[a*r+o]=i[a*e+o]+(i[a*t+o]-i[a*e+o])*n;for(let i=0;i<J.length;i++){let a=b[i];a.d[r]=a.d[e]+(a.d[t]-a.d[e])*n,a.open[r]=a.open[e]+(a.open[t]-a.open[e])*n,a.side[r]=a.side[e]===a.side[t]?a.side[e]:a.d[r]<0?-1:1;for(let i=0;i<3;i++)a.n[3*r+i]=a.n[3*e+i]+(a.n[3*t+i]-a.n[3*e+i])*n}return r},_e=(e,t,n)=>{if(t===J.length){for(let t=1;t+1<e.length;t++)se(e[0],e[t],e[t+1]);return}let r=b[t];if(t===n||!e.some(e=>r.open[e]>0)||Z+4*e.length+16>y3){_e(e,t+1,n);return}let i=[],a=[],o=[];for(let t=0;t<e.length;t++){let n=e[t],s=e[(t+1)%e.length],c=r.d[n],l=r.d[s];if((c>=0?i:a).push(n),r.side[n]=c>=0?1:-1,c>=0==l>=0)continue;let u=c/(c-l),d=ge(n,s,u),f=ge(n,s,u);r.d[d]=r.d[f]=0,r.side[d]=1,r.side[f]=-1,i.push(d),a.push(f),o.push(d)}n<0&&o.length===2&&ve(t,o[0],o[1]),i.length>2&&_e(i,t+1,n),a.length>2&&_e(a,t+1,n)},ve=(t,n,r)=>{if(Z+80>y3)return;let i=J[t],a=b[t];for(let o of[1,-1]){let[[s,c,l],[u,f,p]]=[n,r].map(n=>{let r=[a.n[3*n],a.n[3*n+1],a.n[3*n+2]],s=1/(Math.hypot(...r)||1);for(let e=0;e<3;e++)r[e]*=s;let c=I[4*n]*e.length,l=E3((c-i.from)/i.len,0,1),u=d[3*n]-_[3*n],f=d[3*n+1]-_[3*n+1],p=d[3*n+2]-_[3*n+2],m=y[3*n],g=y[3*n+1],v=y[3*n+2],x=u*(g*r[2]-v*r[1])+f*(v*r[0]-m*r[2])+p*(m*r[1]-g*r[0])>0;return[0,.5,1].map(a=>{let s=ge(n,n,0),u=x?.5*a:1-.5*a,f=a===.5?(t6(c*14+e.seed,u*26)-.5)*.09*e.R*o:0;for(let e=0;e<3;e++){let t=_[3*n+e]+r[e]*i.off;d[3*s+e]=d[3*n+e]+(t-d[3*n+e])*a+r[e]*f,h[3*s+e]=-o*r[e]-.3*y[3*n+e]}I[4*s+1]=u*6.283,I[4*s+2]=2,I[4*s+3]=e.seed%17,B[4*s]=B[4*s+1]=B[4*s+3]=0,B[4*s+2]=1,H[4*s]=2*u-1,H[4*s+1]=-.17+.5*(t6(c*7,u*9+e.seed)-.5),H[4*s+2]=re,H[4*s+3]=E3(.85-.6*l-.2*Math.sin(Math.PI*u),.15,1),W[2*s]=.3,W[2*s+1]=.1;for(let e=0;e<J.length;e++){let n=b[e];if(e===t){n.d[s]=0,n.side[s]=o;continue}let r=-J[e].off;for(let e=0;e<3;e++)r+=(d[3*s+e]-_[3*s+e])*n.n[3*s+e];n.d[s]=r,n.side[s]=r<0?-1:1}return s})}),m=[0,1,2].map(e=>d[3*u+e]-d[3*s+e]),g=[0,1,2].map(e=>d[3*l+e]-d[3*s+e]),v=(m[1]*g[2]-m[2]*g[1])*h[3*s]+(m[2]*g[0]-m[0]*g[2])*h[3*s+1]+(m[0]*g[1]-m[1]*g[0])*h[3*s+2];for(let[e,n,r]of[[s,u,f],[s,f,c],[c,f,p],[c,p,l]])_e(v>=0?[e,n,r]:[e,r,n],0,t)}},ye=()=>{Z=G*33;let e=K;x.set(ae.subarray(0,e)),K=0;for(let t=0;t<e;t+=3)_e([x[t],x[t+1],x[t+2]],0,-1);for(let e=0;e<J.length;e++){let t=b[e];for(let e=0;e<Z;e++){if(!(t.open[e]>0))continue;let n=t.side[e]*t.open[e]/(Math.hypot(t.n[3*e],t.n[3*e+1],t.n[3*e+2])||1);for(let r=0;r<3;r++)d[3*e+r]+=t.n[3*e+r]*n}}},be=(t,n)=>{let r=J[0],i=[];for(let a=t;a<=n;a++){let t=a/76,n=t*e.length;if(n>r.from+r.len)break;i.push([a,t,n,1])}i.length&&r.phi!==null&&xe(i,t,n,Math.cos(r.phi),Math.sin(r.phi))},xe=(n,r,i,a,o)=>{let s=E3(e.well.volume/v2,0,1);if(s<.04||n.length<2)return;let l=J[0],d=l.from+l.len*.6*(1-s),[h,_,y,b]=n.find(e=>e[2]>=d)??n[n.length-1],x=function(e){if(e.well)return e.well;let t=new vr,n=[];for(let e of[`position`,`normal`])t.setAttribute(e,new rr(new Float32Array(1881),3).setUsage(v));for(let e=0;e<3;e++)for(let t=0;t<10;t++)for(let r=0;r<18;r++){let i=e*209+t*19+r,a=i+18+1;n.push(i,a,i+1,i+1,a,a+1)}return t.setIndex(n),e.well=c(new hi(t,u??=new nc({color:0xd8a63c,roughness:.09,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.8,specularIntensity:1,emissive:1839106,transparent:!0,opacity:.93}))),e.well.castShadow=!1,e.well}(t),S=x.geometry,w=S.attributes.position.array,T=S.attributes.normal.array;F(h,r,i);let E=m[h],D=Math.min(18,_*19|0),O=e.body.press[D],k=p[h]*Y(_,0)*b,A=k*(1-.6*E)*(1-.55*O),j=k*(1+.14*E)*(1+.35*O),M=o*o/(A*A)+a*a/(j*j),N=l.off*a*o*(1/(j*j)-1/(A*A)),P=l.off*l.off*(a*a/(A*A)+o*o/(j*j))-1,I=Math.sqrt(Math.max(0,N*N-M*P)),L=(-N-I)/M,R=(-N+I)/M,ee=6*h,te=g.subarray(ee,ee+3),z=g.subarray(ee+3,ee+6),B=[0,1,2].map(e=>-te[e]*o+z[e]*a),V=[0,1,2].map(e=>te[e]*a+z[e]*o),H=[-C.x,-C.y,-C.z],U=[0,0,0],W=e=>[0,1,2].map(t=>f[3*h+t]+te[t]*(l.off*a-e*o)+z[t]*(l.off*o+e*a)+U[t]),ne=W((L+R)/2);for(let e=1;e<J.length;e++){let t=J[e];if(t.phi===null)continue;let n=[0,1,2].map(e=>te[e]*Math.cos(t.phi)+z[e]*Math.sin(t.phi)),r=n.reduce((e,t,n)=>e+t*(ne[n]-f[3*h+n]),0)<t.off?-1:1;for(let t=0;t<3;t++)U[t]+=n[t]*r*le(e,y)}let re=Math.max(.03,le(0,y)),G=(R-L)/2,K=(e,t,n,r,i)=>{for(let a=0;a<=10;a++)for(let o=0;o<=18;o++){let s=a/10*Math.PI,c=o%18/18*2*Math.PI,l=e*209+a*19+o,u=[Math.sin(s)*Math.cos(c),Math.sin(s)*Math.sin(c),Math.cos(s)],d=1+.34*(t6(u[0]*2.2+i,u[1]*2.2+u[2]*1.7)-.5),f=0,p=0,m=0;for(let e=0;e<3;e++)w[3*l+e]=t[e];for(let e=0;e<3;e++){for(let t=0;t<3;t++)w[3*l+t]+=n[e][t]*u[e]*r[e]*d;let t=u[e]/r[e];f+=n[e][0]*t,p+=n[e][1]*t,m+=n[e][2]*t}let h=1/(Math.hypot(f,p,m)||1);T[3*l]=f*h,T[3*l+1]=p*h,T[3*l+2]=m*h}},q=(e,t,n)=>(e[1]*t[2]-e[2]*t[1])*n[0]+(e[2]*t[0]-e[0]*t[2])*n[1]+(e[0]*t[1]-e[1]*t[0])*n[2],ie=q(B,V,H)<0?V.map(e=>-e):V;K(0,W((L+R)/2),[B,ie,H],[G*(.6+.32*s),re*(.75+.55*s),.018+.055*s*s+.015*s],e.seed),[L,R].forEach((t,n)=>{let r=E3(s*1.6-.45-.2*n,0,1),i=n?1:-1,a=W(t*.98),o=.04+.16*r,c=a.map((e,t)=>e-H[t]*o*.8),l=B.map(e=>e*i),u=q(H,ie,l)<0?ie.map(e=>-e):ie,d=r>0?1:.001;K(1+n,c,[H,u,l],[o*d,re*.8*(.5+.5*r)*d,(.022+.02*r)*d],e.seed+7*(n+1))}),S.attributes.position.needsUpdate=S.attributes.normal.needsUpdate=!0,x.visible=!0},Q=!1;for(let[t,r]of e.runs){let a=!e.free&&r>=e.base?Math.min(r,i):r;if(a<=t)continue;N(e,n,t,r,a);let o=t*4,s=a*4,c=t===0,u=a===19;ie+=t+`-`+a+`;`,q=!1,c||(me(o,o,s,-1,m[o],t),q=!1);let h=G,_=new V,v=new V;if(c){_.copy(F(o,o,s));let e=p[o],t=m[o];for(let n=0;n<10;n++){let r=n/10,i=e*(.34*Math.sqrt(1-r**4)-.27*(1-r*r)**2)*(1-.6*t);X(f[0]-C.x*i,f[1]-C.y*i,f[2]-C.z*i,e*r,0,-1,r,t)}}for(let e=o;e<=s;e++)F(e,o,s),X(f[3*e],f[3*e+1],f[3*e+2],p[e],e/76,0,1,m[e]),J.length&&g.set([w.x,w.y,w.z,T.x,T.y,T.z],6*e);if(u){v.copy(F(s,o,s));let e=p[s],t=3*s;Q=!0;for(let n=1;n<=7;n++){let r=n/7*Math.PI/2,i=e*1.5*Math.sin(r);X(f[t]+C.x*i,f[t+1]+C.y*i,f[t+2]+C.z*i,e*Math.cos(r),1,1,Math.cos(r),m[s])}A.copy(w),j.copy(T),M.copy(C)}let y=G-1;ce(h,y),P(l,h,y,c,u,_,v),c||z(e,d,h,o,o,s,t,-1),!u&&a===r&&(z(e,d,y,s,o,s,r,1),q=!1,me(s,o,s,1,m[s],r)),J.length&&e.arc[t]<J[0].from+J[0].len&&e.arc[a]>J[0].from&&be(o,s)}J.length&&ye(),l.setDrawRange(0,K);let Se=(e,t)=>{e.clearUpdateRanges(),e.addUpdateRange(0,t),e.needsUpdate=!0},Ce=J.length?Z:G*33;Se(l.attributes.position,3*Ce),Se(l.attributes.normal,3*Ce),Se(l.attributes.extra,4*Ce),Se(l.attributes.wet,2*Ce);let we=ie+e.version+`:`+J.length+`:`+Math.round(e.seed*1e3);if(we!==t.layout||J.length?(t.layout=we,Se(l.attributes.skin,4*Ce),Se(l.attributes.tear,4*Ce),Se(l.attributes.age,Ce),Se(l.index,K)):e.cuts.length&&Se(l.attributes.tear,4*Ce),t.hooks[0].visible=t.hooks[1].visible=Q,Q){let n=p[76];O.makeBasis(j,A,M);let r=n*.95+(e.alive?.045*Math.max(0,Math.sin(e.phase)):0),i=e.R/.3*(1-.3*m[76]);for(let e=0;e<2;e++){let a=(e?1:-1)*n*.36;k.set(f[228],f[229],f[230]).addScaledVector(M,r).addScaledVector(j,a).addScaledVector(A,-.24*n),t.hooks[e].position.copy(k),t.hooks[e].quaternion.setFromRotationMatrix(O),t.hooks[e].scale.setScalar(i)}}return!0}(t,r,J)&&(e=!0),function(e,t){let n=e.gut,r=n.len>.03&&!e.off[n.root];if(t.gut.visible=r,!r)return!1;let i=!1;for(let e=0;e<30&&!i;e++)i=Math.abs(n.x[e]-t.gutAt[e])>.004;if(!i)return!1;t.gutAt.set(n.x);let a=t.gut.geometry,o=a.attributes.position.array,s=a.attributes.normal.array,c=(e,t)=>{let r=Math.min(8,e|0),i=e-r,a=3*Math.max(0,r-1),o=3*r,s=3*(r+1),c=3*Math.min(9,r+2),l=i*i,u=l*i,d=-.5*u+l-.5*i,f=1.5*u-2.5*l+1,p=-1.5*u+2*l+.5*i,m=.5*u-.5*l;return t.set(n.x[a]*d+n.x[o]*f+n.x[s]*p+n.x[c]*m,n.x[a+1]*d+n.x[o+1]*f+n.x[s+1]*p+n.x[c+1]*m,n.x[a+2]*d+n.x[o+2]*f+n.x[s+2]*p+n.x[c+2]*m)};H.set(0,1,0);for(let t=0;t<28;t++){let n=t/27*9;c(n,W),c(Math.min(9,n+.15),ne),c(Math.max(0,n-.15),B),B.subVectors(ne,B).normalize(),H.addScaledVector(B,-H.dot(B)),H.lengthSq()<1e-4&&H.set(1,0,0).addScaledVector(B,-B.x),H.normalize(),U.crossVectors(B,H);let r=t/27,i=1+.55*Math.max(0,1-r*6),a=((t/8.5+1.2*t6(t*.11,e.seed))%1-.5)/.14,s=1-.24*Math.exp(-a*a)*Math.min(1,r*5),l=e.R*.38*i*s*(1-.25*r)*(.74+.52*t6(t*.27+e.seed,3.1))*Math.sqrt(Math.max(0,1-r**10)),u=e.R*.75*(t6(t*.3+e.seed,7.7)-.5)*Math.min(1,r*4);W.addScaledVector(U,u);for(let n=0;n<=9;n++){let r=n%9/9*2*Math.PI,i=Math.cos(r),a=Math.sin(r),s=3*(t*10+n),c=H.x*i+U.x*a,u=H.y*i+U.y*a,d=H.z*i+U.z*a,f=l*(.9+.2*t6(t*.45+e.seed,i*1.6+a*2.3));o[s]=W.x+c*f,o[s+1]=W.y+u*f,o[s+2]=W.z+d*f}}a.computeVertexNormals();for(let e=0;e<28;e++){let t=3*e*10,n=t+27;for(let e=0;e<3;e++)s[t+e]=s[n+e]=(s[t+e]+s[n+e])/2}return a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0,!0}(t,r)&&(e=!0)):((r.hooks[0].visible||r.gut.visible)&&(e=!0),r.gut.visible=r.hooks[0].visible=r.hooks[1].visible=!1)}),e&&function(e){let t=e.sim.grid;a.fill(0);for(let n of e.list){for(let r=0;r<20;r++)n.off[r]||!n.free&&r>=n.base&&(r-n.base)*n.step-n.out-n.lift>=-.05||ae(t,n.x[3*r],n.x[3*r+1],n.x[3*r+2],e.thick(n,r));if(n.gut.len>.03&&!n.off[n.gut.root])for(let e=1;e<10;e++)ae(t,n.gut.x[3*e],n.gut.x[3*e+1],n.gut.x[3*e+2],.3*n.R)}o.needsUpdate=!0}(J),J.list.forEach((e,t)=>{let n=G[t];if(!n)return;n.visible=!1;let r=e.pool;if(!e.free||!e.hole||r.volume<.004)return;let[i,a,o]=e.hole,s=g1(e),c=r.blood/r.volume,l=r.tone.map((e,t)=>e/((t<3?r.volume-r.blood:r.blood)||1)),u=_1.depth*s*e.lip,d=Math.max(.02,e.depth-u),f=s*q(r.deep)*1.12,p=a-.006-u-r.deep*d,m=n.geometry,h=m.attributes.position.array,g=m.attributes.normal.array,_=m.attributes.color.array,v=Math.min(.06,.3*f),y=(t,n,r,a,u,d,f)=>{h[3*t]=n,h[3*t+1]=r,h[3*t+2]=a;let p=1/Math.hypot(u,d,f);g[3*t]=u*p,g[3*t+1]=d*p,g[3*t+2]=f*p;let m=c;if(c>0&&c<1){let t=(n-i)/s,r=(a-o)/s,l=t6(2.4*t+1.7*t6(3*r,e.seed)+e.seed,2.4*r+t);m=E3(c+(l-.5)*1.1,0,1)}for(let e=0;e<3;e++)_[3*t+e]=l[e]*(1-m)+l[3+e]*m};y(0,i,p,o,0,1,0);for(let e=1;e<=4;e++)for(let t=0;t<28;t++){let n=t/28*2*Math.PI,r=e/4,a=Math.cos(n),s=Math.sin(n),c=v*r**6,l=6*v*r**5/f;y(1+(e-1)*28+t,i+a*f*r,p+c,o+s*f*r,-a*l,1,-s*l)}m.attributes.position.needsUpdate=m.attributes.normal.needsUpdate=m.attributes.color.needsUpdate=!0,n.visible=!0})},shade:o,materials:[t,n,r,re]}}(n),X=function(){let{textures:[e,t,n],height:r}=function(){let e=()=>{let e=document.createElement(`canvas`);return e.width=f6,e.height=224,e},t=e(),n=e(),r=e(),i=[t,n,r].map(e=>e.getContext(`2d`).createImageData(f6,224)),a=new Float32Array(f6*224),o=new Float32Array(f6*224),s=new Float32Array(f6*224),c=f6/d6,l=224/2.1;for(let e of v6()){let t=e.r+.05;for(let n=Math.max(0,(e.y-t)*l|0);n<Math.min(224,(e.y+e.run+t)*l);n++){let r=n/l,i=p6((r-e.y)/(e.run||.001)),a=e.x+.05*Math.sin(r*11+e.sway)*i,u=e.r*(r<e.y||!e.run?1:1.1-.5*i),d=r<e.y?1:1-.7*i;for(let i=Math.floor((a-t)*c);i<(a+t)*c;i++){let t=i/c,l=r<e.y?r-e.y:r>e.y+e.run?r-e.y-e.run:0,f=Math.hypot(t-a,l)/u+.5*(g6((t+d6)%d6,r,24,24,17)-.5),p=n*f6+(i%f6+f6)%f6;o[p]=Math.max(o[p],(1-m6(.45,1.5,f))*d);let m=Math.hypot(t-e.x,r-e.y)/(1.5*e.r);m<1&&(s[p]=Math.max(s[p],Math.sqrt(1-m*m)))}}}let u=(e,t,n,r,i)=>{e[0]+=(t-e[0])*i,e[1]+=(n-e[1])*i,e[2]+=(r-e[2])*i},d=Float32Array.from({length:f6},(e,t)=>.058+.018*(g6(t/c,0,4,1,5)-.5)+.03*(m6(.3,.7,g6(t/c,0,8,1,23))-.5)),f={h:0,tone:0,flow:0},p=(e,t,n,r)=>{r.flow=t+.42*(g6(e,t,1.4,1.6,n)-.5)+.07*(g6(e,t,6,6,n+1)-.5);let i=function(e,t,n,r,i){let a=Math.round(d6/n),o=e*a/d6,s=t/r,c=Math.floor(o),l=Math.floor(s),u=9,d=9,f=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=((c+t)%a+a)%a,r=l+e+i*977,p=c+t+.5+.8*(h6(n,r)-.5)-o,m=l+e+.5+.8*(h6(r,n+7)-.5)-s,h=p*p+m*m;h<u?(d=u,u=h,f=h6(n+3,r+5)):h<d&&(d=h)}return _6.near=Math.sqrt(u),_6.next=Math.sqrt(d),_6.id=f,_6}(e+.14*(g6(e,t,5,5,n+2)-.5),r.flow,.7,.12,n);r.h=Math.sqrt(m6(0,.5,i.next-i.near))*(.62+.38*i.id),r.tone=i.id},h={h:0,tone:0,flow:0},g=[0,0,0];for(let e=0;e<224;e++)for(let t=0;t<f6;t++){let n=e*f6+t,r=t/c,m=e/l,_=r+.12*(g6(r,m,3,3,1)-.5)+.04*(g6(r,m,11,11,2)-.5),v=m+.1*(g6(r,m,3,3,3)-.5)+.035*(g6(r,m,11,11,4)-.5),y=d[t],b=g6(r,m,38,38,9),x=g6(r,m,70,70,10);p(_,v,41,f),p(_+.37,v+.05,47,h);let S=f.h>=h.h?f:h,C=S.h,w=m6(.15,1.35,v);g[0]=204+26*w,g[1]=86+66*w,g[2]=88+56*w,u(g,242,194,184,m6(.35,.95,C)*(.25+.5*w)*(.5+S.tone)),u(g,146,34,44,m6(.5,.06,C)*(.65-.2*w));let T=g6(r,S.flow+.03*(b-.5),4,62,52);u(g,250,220,212,m6(.55,.9,T)*C*(.18+.34*w)),u(g,178,50,58,m6(.56,.86,g6(_,v,1.4,1.8,14))*.32);let E=m6(y+.3,y+.03,m);u(g,214,104,104,E*.72),u(g,172,34,42,E*m6(.7,.92,g6(_+.5*v,v-.02*x,13,13,29))*.55),u(g,238,176,164,m6(y+.055,y,m)*.65);let D=.44+.34*(C-.55)*(1-.7*E)+.07*(T-.5)*(1-E),O=.17+.14*b,k=m6(.68,.9,g6(_+.34*(g6(r,m,4,4,55)-.5),v+.3*(g6(r,m,4,4,56)-.5),1.6,2.2,19)*.66+g6(_+.5*v,v,7,7,20)*.34+.1*Math.exp(-(((m-2.1)/.25)**2)));u(g,138,8,18,k*.6),O+=(.07-O)*k;let A=o[n],j=s[n];(A>0||j>0)&&(u(g,132,4,12,A*.82),u(g,182,16,22,j*j*.85),D+=.04*A+.12*j,O+=(.04-O)*Math.max(A,j));let M=1-m6(y-.016,y+.016,m+.008*(b-.5));if(M>0){let e=[220,160,142];u(e,208,142,126,m6(.55,.85,g6(r,m,6,30,58))*.4),u(e,196,108,102,m6(y-.03,y,m)*.75),u(g,e[0],e[1],e[2],M),D+=(.5+.12*(g6(r,m,14,30,59)-.5)-D)*M,O+=(.46-O)*M}let N=(1+(.09*(b-.5)+.06*(x-.5))*(1-.6*M))*(1-.14*m6(1.6,2.1,m));D=p6(D+(.04*(b-.5)+.03*(x-.5))*(1-M)),a[n]=D;let P=4*n;for(let e=0;e<3;e++)i[0].data[P+e]=g[e]*N,i[1].data[P+e]=255*D;i[2].data[P+1]=255*p6(O),i[2].data[P+2]=255*M,i[0].data[P+3]=i[1].data[P+3]=i[2].data[P+3]=255}return{textures:[t,n,r].map((e,t)=>{e.getContext(`2d`).putImageData(i[t],0,0);let n=new sa(e);return t||(n.colorSpace=m),n.wrapS=1e3,n.anisotropy=8,n}),height:a}}(),i=new nc({map:e,bumpMap:t,bumpScale:3,roughnessMap:n,roughness:1,clearcoat:.85,clearcoatRoughness:.1,envMapIntensity:.45,side:2});{let e=i,t=function(){let e=new Uint8Array(1048576),t=(e,t,n,r,i)=>{let a=e*n,o=t*r,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=l*l*(3-2*l),f=u*u*(3-2*u),p=(e,t)=>h6((e%n+n)%n+i*71,(t%r+r)%r+i*131);return(p(s,c)*(1-d)+p(s+1,c)*d)*(1-f)+(p(s,c+1)*(1-d)+p(s+1,c+1)*d)*f};for(let n=0;n<512;n++)for(let r=0;r<512;r++){let i=r/512,a=n/512,o=.15*(t(i,a,5,5,1)-.5)+.045*(t(i,a,16,16,10)-.5),s=1-Math.abs(2*t(i+a+o,a+o,11,30,2)-1),c=1-Math.abs(2*t(i-a+o,a-o,10,26,3)-1),l=m6(.38,.62,t(i,a,4,4,4)),u=.4*m6(.55,1,s+(c-s)*l)+.34*t(i,a,90,90,5)+.14,d=.5*t(i,a,110,110,8)+.3*t(i,a,48,96,9)+.1,f=4*(n*512+r);e[f]=255*p6(u),e[f+2]=255*p6(d),e[f+3]=255}let n=new _i(e,512,512);return n.wrapS=n.wrapT=1e3,n.magFilter=ma,n.minFilter=ha,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}();e.onBeforeCompile=e=>{e.uniforms.grainMap={value:t};let n=lu.bumpmap_pars_fragment.replace(/texture2D\( bumpMap, ([^)]+) \)\.x/g,`wallHeight( $1 )`).replace(`vec2 dHdxy_fwd()`,`
        uniform sampler2D grainMap;
        float grainSkin;
        float fineAt(vec2 uv) {
          vec3 t = texture2D(grainMap, uv * vec2(${(d6/1.6).toFixed(4)}, ${1.3125.toFixed(4)})).rgb;
          return mix(t.r, t.b, grainSkin) - 0.5;
        }
        float wallHeight(vec2 uv) { return texture2D(bumpMap, uv).x + 0.035 * fineAt(uv); }
        vec2 dHdxy_fwd()`);e.fragmentShader=e.fragmentShader.replace(`#include <bumpmap_pars_fragment>`,n).replace(`#include <map_fragment>`,`#include <map_fragment>
        grainSkin = texture2D(roughnessMap, vMapUv).b;
        diffuseColor.rgb *= 1.0 + mix(0.42, 0.12, grainSkin) * fineAt(vMapUv);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
        material.clearcoat *= 1.0 - 0.9 * grainSkin;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * 0.05;`)}}let a=new hi(new vr,i);a.receiveShadow=!0;let o=null,s=null,c=null,l=null,u=null,d=e=>(e/40)**1.5;function f(e){let t=e.out,n=a.geometry.attributes.position,r=n.array,i=0;o.forEach(([e,n,a],o)=>{let f=3*e,p=t[f+1],m=s[o],h=p-m;c[o]=p;for(let e=0;e<41;e++){let s=d(e),c=(1-s)*(1-s),p=1-Math.min(1,s*2.1/.035),g=-.35*h*Math.sin(Math.PI*Math.min(1,s*1.6))+l[o*41+e]+.035*Math.sqrt(1-p*p);r[i]=t[f]+n*g,r[i+1]=m+(u[o]-m)*s+h*c,r[i+2]=t[f+2]+a*g,i+=3}}),n.needsUpdate=!0,a.geometry.computeVertexNormals()}return{mesh:a,material:i,load:function(e){let t=e.M,n=[],i=[],p=[],m=[];o=[];let h=[[e=>e,0,-1],[e=>e*t+t-1,1,0],[e=>(t-1)*t+t-1-e,0,1],[e=>(t-1-e)*t,-1,0]];h.forEach(([e,a,s],c)=>{let l=o.length*41;for(let i=0;i<t;i++){let l=i===0?h[(c+3)%4]:i===t-1?h[(c+1)%4]:null;o.push([e(i),a+(l?.[1]??0),s+(l?.[2]??0)]);let u=(c+i/(t-1))*u6/d6,f=m6(0,6,Math.min(i,t-1-i)),g=(Math.round(u*f6)%f6+f6)%f6;m.push(-2.1-.22*f*(g6(u*d6%d6,0,1.5,1,31)-.3));for(let e=0;e<41;e++){let t=d(e),i=r[Math.min(223,Math.round(t*223))*f6+g];n.push(u,1-t),p.push(f*m6(.04,.18,t)*.2*(i-.45))}}for(let e=0;e+1<t;e++)for(let t=0;t+1<41;t++){let n=l+e*41+t,r=n+41;i.push(n,r,n+1,r,r+1,n+1)}}),s=Float32Array.from(o,([t])=>e.out[3*t+1]),c=s.slice(),l=Float32Array.from(p),u=Float32Array.from(m),a.geometry.dispose();let g=a.geometry=new vr;g.setAttribute(`position`,new rr(new Float32Array(3*o.length*41),3).setUsage(v)),g.setAttribute(`uv`,new or(n,2)),g.setIndex(i),f(e),g.computeBoundingSphere()},update:function(e){if(o){for(let t=0;t<o.length;t++)if(Math.abs(e.out[3*o[t][0]+1]-c[t])>.003){f(e);return}}}}}();X.mesh.name=`rim`;let me=null;n.add(X.mesh);let he=null,ge=-1,_e=new WeakMap,ve=new Ei(new _s(1,20,12),new nc({roughness:.08,ior:1.42}),80);ve.frustumCulled=!1,ve.receiveShadow=!0,ve.count=0,ve.setColorAt(0,new xt),n.add(ve);let ye=new pt,be=new xt,xe=new Uint8Array(1620),Q=[0,0,0],Se=Math.round($*20),Ce=new Float32Array(Se*Se).fill(-9),we=e=>Math.max(0,Math.min(Se-1,Math.floor((e+$)*10))),Te=(e,t)=>Ce[we(t)*Se+we(e)],Ee=function(){let e=new Float32Array(27e4),t=new Float32Array(27e4),n=new Float32Array(27e4),r=new Float32Array(36e4),i=new Uint32Array(54e4),a=new Float32Array(36e4),o=new Float32Array(9e4),s=new Float32Array(27e4),c=new Float32Array(9e4),l=new Float32Array(9e4),u={position:e,normal:t,color:n,media:r,rim:a,lift:l,index:i,vertices:0,indices:0},d=new Float32Array(9e4),f=new Float32Array(9e4),p=new Float32Array(9e4),m=new Uint8Array(9e4),h=new Float32Array(9e4),g=new Float32Array(9e4),_=new Float32Array(9e4),v=new Float32Array(54e4),y=new Int32Array(9e4),b=new Uint8Array(9e4),x=new Int32Array(9e4),S=[S6,.044].map(()=>({rise:new Float32Array(C6*C6),stamp:new Int32Array(C6*C6)})),C=new Map,w=0,T=new Float32Array(9e4),E=new Float32Array(9e4),D=new Uint8Array(9e4),O=new Int32Array(9e4),k=new Float32Array(9e4),A=new Int32Array(9e4),j=new Int32Array(9e4),M=new Uint8Array(9e4),N=new Float32Array(9e4),P=new Float32Array(9e4),F=new Float32Array(9e4),I=new Float32Array(9e4),L=new Float32Array(9e4),R=new Float32Array(9e4),ee=new Float32Array(9e4),te=new Float32Array(9e4),z=new Float32Array(9e4),B=new Float32Array(9e4),V=new Uint8Array(9e4),H=new Uint8Array(9e4);function U(e,t,n,r,i){let a=2*i+1;for(let t=0;t<r;t+=n){let r=0;for(let a=0;a<=i&&a<n;a++)r+=e[t+a];for(let o=0;o<n;o++)I[t+o]=r/a,o+i+1<n&&(r+=e[t+o+i+1]),o>=i&&(r-=e[t+o-i])}for(let e=0;e<n;e++){let o=0;for(let t=e,a=0;a<=i&&t<r;a++,t+=n)o+=I[t];for(let s=e;s<r;s+=n)t[s]=o/a,s+(i+1)*n<r&&(o+=I[s+(i+1)*n]),s>=i*n&&(o-=I[s-i*n])}}let W=i_?128:136,ne=new Float32Array(W*W).fill(-9),re=e=>Math.max(0,Math.min(W-1,Math.round(e/.14)+W/2));u.top=(e,t)=>ne[re(t)*W+re(e)];function G(I,G,K,q){let ie=1e9,J=1e9,oe=-1e9,se=-1e9,ce=0,le=0,ue=0;for(let e of K){let t=I.x[3*e],n=I.x[3*e+2];ie=Math.min(ie,t),J=Math.min(J,n),oe=Math.max(oe,t),se=Math.max(se,n),ce+=I.volume[e],I.kind[e]===2&&(le+=I.volume[e]),ue+=(I.clot[e]+I.dried[e])*I.volume[e]}if(!(ce>0))return;ue=Math.min(1,ue/ce),le/ce*(1-ue);let de=.55+Math.min(.5,.2*Math.max(0,ce-.3));ie-=de,J-=de,oe+=de,se+=de;let fe=(oe-ie)*(se-J)/(S6*S6),pe=C.get(K[0])??!1;fe>12e3?pe=!0:fe<8500&&(pe=!1),C.set(K[0],pe);let Y=fe>7e3&&pe?.044:S6;for(;((oe-ie)/Y+3)*((se-J)/Y+3)>36e3;)Y*=1.2;ie=Math.floor(ie/Y)*Y,J=Math.floor(J/Y)*Y;let X=Math.ceil((oe-ie)/Y)+1,me=Math.ceil((se-J)/Y)+1;if(u.vertices+X*me>9e4)return;let Z=X*me;d.fill(0,0,Z),_.fill(0,0,Z),v.fill(0,0,Z*6),m.fill(0,0,Z),V.fill(0,0,Z);let he=e=>(m[e]||(m[e]=1,f[e]=G.height(ie+e%X*Y,J+(e/X|0)*Y),p[e]=f[e]+G.depth,L[e]=G.furrow?.()??.0045),f[e]),ge=e=>(he(e),p[e]-f[e]),_e=!1,ve=!1;for(let e of K){let t=I.kind[e]===2,n=I.clot[e],r=I.pace[e]*7.31%1,i=I.pace[e]*91,a=I.x[3*e]+n*.1*Math.sin(i),o=I.x[3*e+2]+n*.1*Math.cos(i*1.7),s=I.kind[e]===0?I.runny?.[e]??.35:.35,c=t?0:Math.max(0,1-2.2*s),l=t?0:Math.max(0,s-.5)*2,u=I.crumb?.[e]>0,f=u?.16:(t?.3:.27)*(1+.35*q(a,o)*(1-n))*(1+n*(.3-.55*(r*3%1)))*(1-.2*c+.24*l),p=3*I.volume[e]*(1+n*(r-.45)*.6+c*(r-.45)*.5)/(Math.PI*f*f),m=I.col[3*e],h=I.col[3*e+1],g=I.col[3*e+2],y=1/(f*f),b=I.kind[e]===0?-(I.clarity?.[e]??0):I.clot[e]+I.dried[e],x=I.pigment[e];x>.005&&(_e=!0),x<.995&&(ve=!0);let S=.35+Math.max(0,Math.min(1,ae[e]/.16)),C=(I.pace[e]-.8)*2,w=I.hollow?.[e]?I.x[3*e+1]+.05+50*Math.max(0,ce-.009):9,T=I.pace[e]*17.3,E=Math.cos(T),D=Math.sin(T),O=1+.7*(r*5%1),k=f*Math.sqrt(O);for(let e=Math.max(0,Math.ceil((o-k-J)/Y));e<=Math.min(me-1,(o+k-J)/Y);e++){let t=J+e*Y-o,n=k*k-t*t;if(n<=0)continue;let r=Math.sqrt(n);for(let n=Math.max(0,Math.ceil((a-r-ie)/Y)),i=Math.min(X-1,(a+r-ie)/Y);n<=i;n++){let r=ie+n*Y-a,i=r*E+t*D,o=t*E-r*D,s=(i*i/O+o*o*O)*y;if(s>=1)continue;let c=e*X+n,l=(1-s)*(1-s),f=l*l*S,T=6*c;w<9&&he(c)>w||(d[c]+=p*l,u&&(V[c]=1),_[c]+=f,v[T]+=m*f,v[T+1]+=h*f,v[T+2]+=g*f,v[T+3]+=x*f,v[T+4]+=b*f,v[T+5]+=C*f)}}}let ye=8e-4+.0045*(1-le/ce)+.03*ue,be=0,xe=!0;b.fill(0,0,Z);let Q=e=>ge(e)>=.025,Se=e=>{let t=e%X;b[e]=1,x[be++]=e,t&&he(e-1),t<X-1&&he(e+1),e>=X&&he(e-X),e+X<Z&&he(e+X)};for(let e=0;e<Z;e++){if(!(d[e]>2e-4))continue;let t=e%X;(Q(e)||t&&Q(e-1)||t<X-1&&Q(e+1)||e>=X&&Q(e-X)||e+X<Z&&Q(e+X))&&Se(e)}let Ce=(e,t)=>{let n=f[e]+d[e],r=f[t]+d[t];if(r>n){let i=e;e=t,t=i;let a=n;n=r,r=a}let i=n-r-ye;if(i<=0||p[t]-f[t]<.025)return;let a=Math.min(i*.24,d[e]*.25);if(a>2e-5){if(xe=!0,d[e]-=a,d[t]+=a,!_[t]){let n=_[e]||1;for(let r=0;r<6;r++)v[6*t+r]=v[6*e+r]/n*1e-4;_[t]=1e-4}b[t]||Se(t)}};for(let e=0;e<10&&xe;e++){let t=be,n=e&1;xe=!1;for(let e=0;e<t;e++){let r=x[n?t-1-e:e],i=r%X;i<X-1&&Ce(r,r+1),r+X<Z&&Ce(r,r+X),i&&!b[r-1]&&Ce(r,r-1),r>=X&&!b[r-X]&&Ce(r,r-X)}}let we=(.28-.08*le/ce)*Y,Te=0;for(let e=0;e<Z;e++)if(d[e]>.18&&!V[e]){let t=e%X;t>1&&t<X-2&&e>=2*X&&e<Z-2*X&&(j[Te++]=e)}if(Te){M.fill(0,0,Z);let e=Te;for(let t=0;t<e;t++)M[j[t]]=1;let t=(t,n,r)=>{he(n);let i=f[t]+d[t]-f[n]-d[n]-we*r;if(!(i>.004))return!1;let a=Math.min(i*.45,(d[t]-.108)*.4);if(!(a>1e-4))return!1;if(d[t]-=a,d[n]+=a,!_[n]){let e=_[t]||1;for(let r=0;r<6;r++)v[6*n+r]=v[6*t+r]/e*1e-4;_[n]=1e-4}let o=n%X;return!M[n]&&!V[n]&&d[n]>.18&&o>1&&o<X-2&&n>=2*X&&n<Z-2*X&&e<j.length&&(M[n]=1,j[e++]=n),!0};for(let n=0,r=!0;n<28&&r;n++){r=!1;let i=e;for(let e=0;e<i;e++){let a=j[n&2?i-1-e:e];he(a),d[a]<=.18||V[a]||(n&1?(t(a,a-X-1,Math.SQRT2)&&(r=!0),t(a,a-X+1,Math.SQRT2)&&(r=!0),t(a,a+X-1,Math.SQRT2)&&(r=!0),t(a,a+X+1,Math.SQRT2)&&(r=!0)):(t(a,a-1,1)&&(r=!0),t(a,a+1,1)&&(r=!0),t(a,a-X,1)&&(r=!0),t(a,a+X,1)&&(r=!0)))}}}let Ee=T.fill(0,0,Z),et=E;for(let[e,t,n,r,i,a,o]of G.bodies??[]){let s=o+.3,c=r-e,l=a-n,u=c*c+l*l||1,d=Math.max(1,Math.ceil((Math.min(e,r)-s-ie)/Y)),f=Math.min(X-2,Math.floor((Math.max(e,r)+s-ie)/Y)),p=Math.max(1,Math.ceil((Math.min(n,a)-s-J)/Y)),m=Math.min(me-2,Math.floor((Math.max(n,a)+s-J)/Y));for(let r=p;r<=m;r++)for(let a=d;a<=f;a++){let s=ie+a*Y,d=J+r*Y,f=Math.max(0,Math.min(1,((s-e)*c+(d-n)*l)/u)),p=Math.hypot(s-e-c*f,d-n-l*f)-o;if(p>=.3)continue;let m=r*X+a,h=p<=0?1:(1-p/.3)**2,g=t+(i-t)*f+o*(1.44-1);h>Ee[m]&&(Ee[m]=h,et[m]=g)}}G.bodies?.length&&D.fill(0,0,Z);let tt=e=>e<0||e>=Z?!1:(D[e]||(D[e]=ge(e)<.025&&!G.open?.(ie+e%X*Y,J+(e/X|0)*Y)?1:2),D[e]===1),nt=e=>tt(e)&&tt(e-2)&&tt(e+2)&&tt(e-2*X)&&tt(e+2*X)&&tt(e-X-1)&&tt(e-X+1)&&tt(e+X-1)&&tt(e+X+1),rt=0;if(G.bodies?.length)for(let e=X+1;e<Z-X-1;e++)Ee[e]>=.5&&nt(e)&&(O[rt++]=e);for(let e=0;e<8&&rt;e++)for(let t=0;t<rt;t++){let n=O[e&1?rt-1-t:t],r=0,i=0,a=n;for(let e of[n-1,n+1,n-X,n+X])d[e]>x6&&nt(e)&&(r+=f[e]+d[e],i++,_[e]>_[a]&&(a=e));if(!i)continue;let o=r/i-f[n];if(!(o<=d[n])&&(d[n]=o,!_[n]&&a!==n)){for(let e=0;e<6;e++)v[6*n+e]=v[6*a+e]/_[a]*1e-4;_[n]=1e-4}}let it=0;for(let e=0;e<Z;e++)it+=d[e];for(let e=0;e<3;e++){for(let e=0;e<Z;e+=X){let t=e+X-1;h[e]=h[t]=0;for(let n=e+1;n<t;n++)h[n]=(d[n]*2+d[n-1]+d[n+1])*.25}for(let e=X;e<Z-X;e++)d[e]=(h[e]*2+h[e-X]+h[e+X])*.25}for(let e=0;e<Z;e++)V[e]&&(d[e]*=1+.8*(s1((ie+e%X*Y)*8.5,(J+(e/X|0)*Y)*8.5)-.5));let at=le/ce,ot=1-.65*at,st=Math.max(1,Math.round((.03+.05*ot)/Y)),ct=x6+.03*ot;U(d,N,X,Z,st),U(N,N,X,Z,st);for(let e=0;e<Z;e++){let t=N[e]-ct;if(F[e]=0,(d[e]>x6*.5||t>-ct*.5)&&ge(e)>=.025)t=d[e]-x6;else if(d[e]>x6*.6&&t>-ct&&t<.09){he(e);let t=ie+e%X*Y,n=J+(e/X|0)*Y;F[e]=(L[e]-.0045)*2.2+.03*(s1(t*2.7,n*2.7)-.5)+.01*(s1(t*6.5,n*6.5)-.5)+(V[e]?.09*(s1(t*7+3.7,n*7)-.6):0)}N[e]=t}U(F,F,X,Z,2);for(let e=0;e<Z;e++)N[e]+=Math.max(-.007,F[e]);let lt=Y*Math.SQRT2,ut=(e,t)=>t>0==e>0?9:e/(e-t);for(let e=0;e<Z;e++){let t=e%X,n=e/X|0,r=N[e];if(h[e]=9,!t||t===X-1||!n||n===me-1)continue;let i=ut(r,N[e-1]),a=ut(r,N[e+1]),o=ut(r,N[e-X]),s=ut(r,N[e+X]),c=Math.min(i,a),l=Math.min(o,s);if(c===9&&l===9)continue;let u=c===9?0:i<a?-c:c,d=l===9?0:o<s?-l:l,f=u,p=d;if(c!==9&&l!==9){let e=u*u+d*d;f=e?u*d*d/e:0,p=e?d*u*u/e:0}R[e]=t+f,ee[e]=n+p,h[e]=Math.sqrt(f*f+p*p)*Y}let dt=(e,t,n,r)=>{for(let i=e;i!==t;i+=n){let e=i%X,t=i/X|0;for(let n of r){let r=i+n;if(h[r]>=h[i]+lt||h[r]===9)continue;let a=e-R[r],o=t-ee[r],s=Math.sqrt(a*a+o*o)*Y;s<h[i]&&(h[i]=s,R[i]=R[r],ee[i]=ee[r])}}};dt(X+1,Z-X-1,1,[-1,-X,-X-1,-X+1]),dt(Z-X-2,X,-1,[1,X,X+1,X-1]);let ft=(e,t)=>{if(!(N[e]>0)||_[e])return;let n=e;for(let r of t)_[e+r]>_[n]&&(n=e+r);if(n!==e){for(let t=0;t<6;t++)v[6*e+t]=v[6*n+t]/_[n]*1e-4;_[e]=1e-4}},pt=[-1,-X,-X-1,-X+1,1,X],mt=[1,X,X+1,X-1,-1,-X];for(let e=X+1;e<Z-X-1;e++)ft(e,pt);for(let e=Z-X-2;e>X;e--)ft(e,mt);for(let e=0;e<Z;e++)g[e]=N[e]>0?0:Math.max(-.09,-.6*h[e]);for(let e=0;e<Z;e++)F[e]=+(N[e]>0),P[e]=N[e]>0?d[e]:0;let ht=Math.max(2,Math.round(.2/Y));U(P,P,X,Z,ht),U(F,F,X,Z,ht);let gt=.56-.38*at,_t=.15*ot,vt=e=>Math.max(3*Y,Math.min(.3,e*(1+1.4*at))),yt=(e,t)=>{let n=ie+e%X*Y,r=J+(e/X|0)*Y,i=Math.min(1,h[e]/(vt(t)*(.85+.75*s1(n*2.2+7,r*2.2)))),a=i*(2-i);return a+.3*(Math.sqrt(a)-a)},bt=0;for(let e=0;e<Z;e++){let t=e%X;if(!(N[e]>0)||!t||t===X-1||e<X||e>=Z-X)continue;let n=he(e),r=p[e]-n<.025,i=d[e];r&&(i=Math.max(i,_t,F[e]>0?1.15*P[e]/F[e]:0));let a=n+i-p[e];a>0&&(i-=a-gt*Math.tanh(a/gt)),g[e]=i,bt+=r?i*yt(e,i):i}let xt=bt?Math.max(.85,Math.min(1.2,it/bt)):1,St=Math.max(.05,Math.min(1,(ce/.032)**1.1));for(let e=0;e<2;e++){d.set(g.subarray(0,Z));for(let e=1;e<me-1;e++)for(let t=1;t<X-1;t++){let n=e*X+t,r=d[n];if(r<=0)continue;let i=4*(he(n)+r),a=4;d[n-1]>0&&(i+=he(n-1)+d[n-1],a++),d[n+1]>0&&(i+=he(n+1)+d[n+1],a++),d[n-X]>0&&(i+=he(n-X)+d[n-X],a++),d[n+X]>0&&(i+=he(n+X)+d[n+X],a++);let o=p[n]-f[n]>=.025?1:Math.max(0,Math.min(1,h[n]/(4*Y)-.25));g[n]=r+(Math.max(2e-4,Math.min(r*1.4+.01,i/a-f[n]))-r)*o}}if(be){let e=xt*St;for(let t=0;t<Z;t++)k[t]=g[t]>0?he(t)+g[t]*e:0;let t=0;for(let e=1;e<me-1;e++)for(let n=1;n<X-1;n++){let r=e*X+n;b[r]&&g[r]>0&&g[r-1]>0&&g[r+1]>0&&g[r-X]>0&&g[r+X]>0&&(A[t++]=r)}for(let e=0,n=!0;e<20&&n;e++){n=!1;for(let r=0;r<t;r++){let i=A[e&1?t-1-r:r],a=(k[i-1]+k[i+1]+k[i-X]+k[i+X])*.25-k[i];a>.0015&&(k[i]+=a*1.5,n=!0)}}for(let n=0;n<t;n++){let t=A[n];g[t]=(k[t]-he(t))/e}}if(G.bodies?.length)for(let e=X+1;e<Z-X-1;e++){if(!Ee[e]||!(g[e]>.015)||!nt(e))continue;let t=he(e)+g[e],n=_[e]?v[6*e+3]/_[e]:0,r=Math.min(.17*Math.max(0,1-2*n)*Ee[e]*Math.min(1,g[e]/.08),Math.max(0,et[e]-t));g[e]+=r}let Ct=Y===S6?S[0]:Y===.044?S[1]:null;if(Ct&&G.dt!==void 0){let e=1-Math.exp(-G.dt*(20+25*le/ce)),t=Math.round(ie/Y)+C6/2,n=Math.round(J/Y)+C6/2;for(let r=1;r<me-1;r++){let i=(n+r)*C6+t,a=n+r>=0&&n+r<C6;for(let n=1;n<X-1;n++){let o=r*X+n,s=i+n;if(!(!(g[o]>0)||!a||t+n<0||t+n>=C6)){if(Ct.stamp[s]===w-1){let t=g[o]-Ct.rise[s];t<.3&&t>-.3&&(g[o]=Ct.rise[s]+t*e)}Ct.rise[s]=g[o],Ct.stamp[s]=w}}}}let wt=u.vertices,Tt=wt,Et=!1;for(let t=0;t<Z;t++){y[t]=-1,G.lid&&(c[t]=9);let i=t%X,s=t/X|0;if(!i||!s||i===X-1||s===me-1)continue;let l=9,u=!1;if(g[t]<=0){let e=0,n=0;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=t+r*X+i;g[a]>0&&(n+=he(a)+g[a]*xt*St,e++)}if(e)l=n/e;else if(g[t]<=-.075||ge(t)>=.025)continue;u=e>0&&!(N[t]>0)&&ge(t)<.025}let d=ie+i*Y,f=J+s*Y;if(Math.abs(d)>$||Math.abs(f)>$)continue;if(u){let e=e=>N[t-e]>0&&N[t+e]>0;(e(1)||e(X)||e(X+1)||e(X-1))&&!(e(1)&&e(X))&&(u=!1)}if(u){let e=0,n=0,r=0;for(let i=0;i<2&&!r;i++)for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){if((i?o&&a:!(o&&a)&&(o||a))===!1||!(N[t+a*X+o]>0))continue;let s=Math.max(0,Math.min(.96,N[t]/(N[t]-N[t+a*X+o])));e+=o*s,n+=a*s,r++}r?(d+=e/r*Y,f+=n/r*Y):u=!1}y[t]=Tt;let m=he(t),b=p[t]-m>.08?G.void?.(d,f)??0:0,x=g[t]>0?g[t]*xt*St:0;if(x>.03&&_[t]){let e=6*t,n=_[t],r=-v[e+4]/n,i=v[e+3]/n,a=v[e+5]/n,o=Math.max(0,1-2.4*Math.max(0,r))*Math.max(0,1-2*i)*Math.min(1,(x-.03)/.12);o>0&&(x*=1+o*(.62*(s1(d*4.4+a*2.7,f*4.4)-.5)+.34*(s1(d*10.5,f*10.5+a*4.1)-.5)))}let S=p[t]-m>=.025;x>0&&!S&&(x*=yt(t,x));let C=x>0?0:Math.min(m+Math.min(0,g[t]),l-.005),w=x>0?m+Math.min(.011,.6*h[t])+x:u?m-.004:l===9?C:S?l-.004:m>l?l-.005:m+.004;if(x>0&&G.cones){let e=0;for(let t of G.cones){let n=Math.hypot(d-t.x,f-t.z);n>=y6.wide||(n<t.near&&(t.near=n,t.base=w),e=Math.max(e,t.lift*(1-(n/y6.wide)**2)**3))}w+=e*Math.min(1,h[t]/.12)}if(G.lid){let e=G.lid(d,f)-.012,n=G.ring,r=n?Math.max(0,Math.min(1,(x-.13)/.2)):0;if((r*=r*(3-2*r))&&(r*=Math.max(0,Math.min(1,(m+x+.22-n.y)/.14))),w>e&&(w+=(e-w)*(1-r),r<.5&&(c[t]=w,Et=!0)),r){let e=Math.abs(Math.hypot(d-n.x,f-n.z)-n.R);if(e<.34){let t=n.y+Math.sqrt(.34*.34-e*e)-.06+.2*Math.max(0,x-.33);t>w&&(w+=(t-w)*r)}}}if(e[3*Tt]=d,e[3*Tt+1]=w,e[3*Tt+2]=f,o[Tt]=u?m:w,x>.02){let e=re(f)*W+re(d);w>ne[e]&&(ne[e]=w)}let T=t;if(!_[T])for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++)_[t+e*X+n]>_[T]&&(T=t+e*X+n);let E=_[T]||1;for(let e=0;e<3;e++)n[3*Tt+e]=v[6*T+e]/E;a[4*Tt]=Math.max(0,Math.min(.12,u?.048:.06-(x>0?h[t]+(S?0:w6):-h[t]))),a[4*Tt+1]=_[T]?v[6*T+5]/E:.5;{let e=0,n=0;h[t]<9&&(e=R[t]-i,n=ee[t]-s,N[t]>0||(e=-e,n=-n));let r=Math.hypot(e,n);e=r>1e-4?e/r:0,n=r>1e-4?n/r:0,a[4*Tt+2]=e,a[4*Tt+3]=n,z[t]=e,B[t]=n,H[t]=+!S,te[t]=0;let o=u?l-m:S||!(g[t]>0)?0:g[t]*xt*St;if(o>0&&!S){let e=vt(o),n=u?.08:Math.max(.08,h[t]/e);n<1&&(te[t]=Math.min(2.4,o*(1-n)/(e*Math.sqrt(n*(2-n)))))}}b&&(b*=1-Math.max(0,Math.min(1,(x-.03)/.08))),r[4*Tt]=x*3.5*(1-b)-.05*b;let D=Math.max(0,Math.min(1,(p[t]-m-.05)/.2))*Math.max(0,Math.min(1,(p[t]+.05-w)/.1));r[4*Tt+1]=G.occlusion?-Math.max(G.occlusion(p[t]-w),.75*D):0,r[4*Tt+2]=_[T]?v[6*T+3]/E:le/ce,r[4*Tt+3]=v[6*T+4]/E,Tt++}if(u.vertices=Tt,Et){let t=Y*1.1,n=t*Math.SQRT2;for(let e=X+1;e<Z-X-1;e++)c[e]=Math.min(c[e],c[e-1]+t,c[e-X]+t,c[e-X-1]+n,c[e-X+1]+n);for(let e=Z-X-2;e>X;e--)c[e]=Math.min(c[e],c[e+1]+t,c[e+X]+t,c[e+X+1]+n,c[e+X-1]+n);for(let t=X+1;t<Z-X-1;t++){let n=y[t];if(n<0||!(g[t]>0))continue;let r=e[3*n+1],i=Math.max(c[t],Math.min(r,f[t]+.012));i<r&&(e[3*n+1]=o[n]=i)}}for(let t=0;t<2;t++){for(let t=X+1;t<Z-X-1;t++){let n=y[t];if(n<0||!(g[t]>0))continue;let r=o[n],i=0,a=0;y[t-1]>=0&&(i+=o[y[t-1]],a++),y[t+1]>=0&&(i+=o[y[t+1]],a++),y[t-X]>=0&&(i+=o[y[t-X]],a++),y[t+X]>=0&&(i+=o[y[t+X]],a++);let c=(r*4+i)/(4+a);c<r?c=Math.max(c,Math.min(r,f[t]+.008)):G.lid&&c>G.lid(e[3*n],e[3*n+2])-.012&&(c=r),s[n-wt]=c}for(let t=X+1;t<Z-X-1;t++){let n=y[t];n>=0&&g[t]>0&&(o[n]=e[3*n+1]=s[n-wt])}}for(let t=X+1;t<Z-X-1;t++){let n=y[t];n>=0&&(l[n]=g[t]>0?Math.max(0,e[3*n+1]-p[t]):0)}let en=(e,t)=>g[e]>0?he(e)+g[e]*xt*St:t;for(let n=0;n<Z;n++){let r=y[n];if(r<0)continue;if(te[n]>0){let e=en(n,he(n)),i=(en(n+1,e)-en(n-1,e))/(2*Y)-te[n]*z[n],a=(en(n+X,e)-en(n-X,e))/(2*Y)-te[n]*B[n],o=Math.sqrt(i*i+1+a*a);t[3*r]=-i/o,t[3*r+1]=1/o,t[3*r+2]=-a/o;continue}let i=e[3*r],a=o[r],s=e[3*r+2],c=y[n+1],l=y[n-1],u=y[n+X],d=y[n-X],f=(c>=0?e[3*c]:i+Y)-(l>=0?e[3*l]:i-Y),p=(c>=0?o[c]:a)-(l>=0?o[l]:a),m=(c>=0?e[3*c+2]:s)-(l>=0?e[3*l+2]:s),h=(u>=0?e[3*u]:i)-(d>=0?e[3*d]:i),g=(u>=0?o[u]:a)-(d>=0?o[d]:a),_=(u>=0?e[3*u+2]:s+Y)-(d>=0?e[3*d+2]:s-Y),v=g*m-_*p,b=_*f-h*m,x=h*p-g*f;b<0&&(v=-v,b=-b,x=-x);let S=Math.sqrt(v*v+b*b+x*x)||1;t[3*r]=v/S,t[3*r+1]=b/S,t[3*r+2]=x/S}for(let e=X+1;e<Z-X-1;e++){let n=y[e];if(n<0)continue;let r=2*t[3*n],i=2*t[3*n+1],a=2*t[3*n+2],o;(o=y[e-1])>=0&&(r+=t[3*o],i+=t[3*o+1],a+=t[3*o+2]),(o=y[e+1])>=0&&(r+=t[3*o],i+=t[3*o+1],a+=t[3*o+2]),(o=y[e-X])>=0&&(r+=t[3*o],i+=t[3*o+1],a+=t[3*o+2]),(o=y[e+X])>=0&&(r+=t[3*o],i+=t[3*o+1],a+=t[3*o+2]);let c=1/Math.sqrt(r*r+i*i+a*a),l=3*(n-wt);s[l]=r*c,s[l+1]=i*c,s[l+2]=a*c}for(let e=X+1;e<Z-X-1;e++){let n=y[e];if(n<0)continue;let r=3*(n-wt);t[3*n]=s[r],t[3*n+1]=s[r+1],t[3*n+2]=s[r+2]}let tn=(e,t)=>y[e]>=0?a[4*y[e]]:t;for(let e=X+1;e<Z-X-1;e++){let t=y[e];if(t<0)continue;let n=a[4*t];s[t-wt]=!H[e]&&n>0&&n<.12?(4*n+2*(tn(e-1,n)+tn(e+1,n)+tn(e-X,n)+tn(e+X,n))+tn(e-X-1,n)+tn(e-X+1,n)+tn(e+X-1,n)+tn(e+X+1,n))/16:n}for(let e=X+1;e<Z-X-1;e++)y[e]>=0&&(a[4*y[e]]=s[y[e]-wt]);if(_e&&ve)for(let e of[1,2,3,2]){let t=e*X;for(let n=X+1;n<Z-X-1;n++){let r=y[n];if(r<0)continue;let i=n%X,o=2*a[4*r+1],c=2,l;i>=e&&(l=y[n-e])>=0&&(o+=a[4*l+1],c++),i+e<X&&(l=y[n+e])>=0&&(o+=a[4*l+1],c++),n>=t&&(l=y[n-t])>=0&&(o+=a[4*l+1],c++),n+t<Z&&(l=y[n+t])>=0&&(o+=a[4*l+1],c++),s[r-wt]=o/c}for(let e=X+1;e<Z-X-1;e++)y[e]>=0&&(a[4*y[e]+1]=s[y[e]-wt])}for(let e=0;e<2;e++){for(let e=X+1;e<Z-X-1;e++){let t=y[e];if(t<0||a[4*t]>0||!(r[4*t]>0))continue;let n=2*r[4*t],i=2*r[4*t+1],o=2;for(let t=0;t<4;t++){let a=y[t<2?e+(t?1:-1):e+(t>2?X:-X)];a>=0&&r[4*a]>0&&(n+=r[4*a],i+=r[4*a+1],o++)}s[2*(t-wt)]=n/o,s[2*(t-wt)+1]=i/o}for(let e=X+1;e<Z-X-1;e++){let t=y[e];t<0||a[4*t]>0||!(r[4*t]>0)||(r[4*t]=s[2*(t-wt)],r[4*t+1]=s[2*(t-wt)+1])}}for(let e=0;e<me-1;e++)for(let t=0;t<X-1;t++){let n=e*X+t,r=y[n],a=y[n+1],o=y[n+X],s=y[n+X+1];if(!(r<0||a<0||o<0||s<0||u.indices+6>i.length)&&!(Math.max(g[n],g[n+1],g[n+X],g[n+X+1])<=0))for(let e of[r,o,a,a,o,s])i[u.indices++]=e}}let K=new Map,q=new Int32Array(1620),ie=new Uint8Array(1620),ae=new Float32Array(1620),J=e=>{for(;q[e]!==e;)e=q[e]=q[q[e]];return e},oe=(e,t)=>e+512<<11|t+512;return u.build=(e,t,n,r=()=>0)=>{u.vertices=u.indices=0,w++,ne.fill(-9);for(let e of t.cones??[])e.base=null,e.near=.25;K.clear();let i=e.x;for(let r=0;r<e.count;r++){if(q[r]=r,n[r]=0,ie[r]=0,ae[r]=0,e.held[r]||e.attached[r]||e.kind[r]===1||e.volume[r]<1e-6){ie[r]=1;continue}if(t.steep?.(i[3*r],i[3*r+2])&&i[3*r+1]<(t.skin?.(i[3*r],i[3*r+2])??1e9)-.02){ie[r]=1,t.pooled&&(n[r]=1);continue}if(t.sunk?.(i[3*r],i[3*r+1],i[3*r+2])){ie[r]=n[r]=1;continue}if(ae[r]=i[3*r+1]-(t.skin??t.height)(i[3*r],i[3*r+2]),ae[r]>.45&&e.aloft?.(r)){ie[r]=1;continue}let a=Math.floor(i[3*r]/.6),o=Math.floor(i[3*r+2]/.6);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n of K.get(oe(a+e,o+t))??[])Math.abs(ae[r]-ae[n])<.42&&(i[3*r]-i[3*n])**2+(i[3*r+2]-i[3*n+2])**2<.36&&(q[J(n)]=J(r));let s=oe(a,o),c=K.get(s);c?c.push(r):K.set(s,[r])}let a=new Map;for(let t=0;t<e.count;t++)if(!ie[t]){let e=J(t);a.set(e,Math.min(a.get(e)??9,ae[t]))}for(let t=0;t<e.count;t++){if(ie[t]||a.get(J(t))>.2)continue;let e=Math.floor(i[3*t]/.6),n=Math.floor(i[3*t+2]/.6);for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++)for(let s of K.get(oe(e+r,n+o))??[]){let e=J(s),n=J(t);e===n||a.get(e)>.2||(i[3*t]-i[3*s])**2+(i[3*t+2]-i[3*s+2])**2>.25||(q[e]=n,a.set(n,Math.min(a.get(n),a.get(e))))}}let o=new Map;for(let t=0;t<e.count;t++){if(ie[t])continue;let n=J(t),r=o.get(n);r||o.set(n,r={members:[],height:0,low:9,bulk:0}),r.members.push(t);let i=ae[t];r.height=Math.max(r.height,i),r.low=Math.min(r.low,i),e.bulk?.[t]&&r.bulk++}for(let i of o.values()){let a=i.bulk*2>i.members.length,o=i.height>1.5||i.low>(a?.16:.25);if(e.bulk)for(let t of i.members)e.bulk[t]=+!!o;if(!o){for(let e of i.members)n[e]=1;G(e,t,i.members,r)}}return u},u}(),et=new vr;for(let[e,t]of[[`position`,3],[`normal`,3],[`color`,3],[`media`,4],[`rim`,4],[`lift`,1]])et.setAttribute(e,new rr(Ee[e],t).setUsage(v));et.setIndex(new rr(Ee.index,1).setUsage(v));let tt=new hi(et,tb(void 0,R,1));tt.frustumCulled=!1,tt.castShadow=!0,tt.receiveShadow=!0,n.add(tt);let nt=function(e,t){let n=i_?256:512,r=new Y(n,n,{depthBuffer:!1,generateMipmaps:!0,minFilter:ha,magFilter:ma}),i=new hi(t,new Es({side:2,depthTest:!1,depthWrite:!1,blending:5,blendEquation:104,blendSrc:201,blendDst:201,vertexShader:`attribute vec4 media, rim; attribute float lift; varying vec3 vFoot; varying float vEdge;
      void main() {
        vFoot = vec3(media.x, lift, media.z); vEdge = rim.x;
        gl_Position = vec4(position.x / ${$.toFixed(1)}, position.z / ${$.toFixed(1)}, 0.0, 1.0);
      }`,fragmentShader:`varying vec3 vFoot; varying float vEdge;
      void main() {
        if (vEdge > ${(.06-w6).toFixed(4)}) discard;
        float cover = smoothstep(0.0, 0.035, vFoot.x);
        gl_FragColor = vec4(cover, cover * clamp(vFoot.y / ${.5.toFixed(2)}, 0.0, 1.0), cover * clamp(vFoot.z, 0.0, 1.0), 1.0);
      }`}));i.frustumCulled=!1;let a=new Ct,o=new dl,s=new xt,c=!1;return{texture:r.texture,draw:function(t){if(!t&&!c)return;c=t;let n=e.getRenderTarget(),l=e.getClearAlpha();e.getClearColor(s),e.setRenderTarget(r),e.setClearColor(0,0),e.render(t?i:a,o),e.setRenderTarget(n),e.setClearColor(s,l)}}}(t,et);_.uFoot.value=nt.texture;let rt=function(){let e=new Float32Array(hb*3),t=new Float32Array(hb*3),n=new Float32Array(hb*3),r=new Float32Array(hb*4),i=new Float32Array(hb*4),a=new Uint32Array(hb*6),o=new Float32Array(hb),s=new Float32Array(hb),c=new Float32Array(hb*5),l=new Float32Array(hb),u={position:e,normal:t,color:n,media:r,rim:i,index:a,vertices:hb,indices:0},d=new Float32Array(hb);for(let e=0;e<32;e++)for(let t=0;t<192;t++){let n=t/192*gb,r=e/32*gb;d[e*192+t]=1+.11*Math.sin(n*14+1.8*Math.sin(r*2+n*5))+.05*Math.sin(n*27-r*3)}return u.build=(f,p)=>{if(u.indices=0,p.type!==`loop`)return u;o.fill(0),s.fill(0),c.fill(0);let m=!1;for(let e=0;e<f.count;e++){if(f.volume[e]<1e-6||!bb(f,p,e))continue;let t=f.x[3*e]-p.x,n=f.x[3*e+1]-p.y,r=f.x[3*e+2]-p.z;m=!0;let i=Math.atan2(n,Math.hypot(t,r)-x1.R),a=i+.75*vb(_b-i),l=(Math.atan2(r,t)/gb+1)%1*192,u=(a/gb+2)%1*32,d=.24/(gb*x1.R/192),h=.14/(gb*x1.r/32),g=f.volume[e]/(gb*.24*.14),_=f.kind[e]===0?-(f.clarity?.[e]??0):f.clot[e]+f.dried[e];for(let t=Math.ceil(u-2.6*h);t<=u+2.6*h;t++)for(let n=Math.ceil(l-2.6*d);n<=l+2.6*d;n++){let r=(t+64)%32*192+(n+192)%192,i=Math.exp(-.5*(((n-l)/d)**2+((t-u)/h)**2)),a=5*r;o[r]+=g*i,s[r]+=i,c[a]+=f.col[3*e]*i,c[a+1]+=f.col[3*e+1]*i,c[a+2]+=f.col[3*e+2]*i,c[a+3]+=f.pigment[e]*i,c[a+4]+=_*i}}if(!m)return u;for(let t=0;t<32;t++){let a=t/32*gb,u=Math.cos(a),f=Math.sin(a);for(let a=0;a<192;a++){let m=t*192+a,h=a/192*gb,g=Math.cos(h),_=Math.sin(h),v=o[m]-.006,y=v>0?.18*(1-Math.exp(-Math.sqrt(v)/.34))*d[m]*(1-Math.max(0,f)):0,b=f<0?y*1.15*f*f*d[m]*d[m]:0;l[m]=y;let x=x1.r-.008+y;e[3*m]=p.x+g*(x1.R+u*x),e[3*m+1]=p.y+f*x-b,e[3*m+2]=p.z+_*(x1.R+u*x);let S=s[m]||1,C=5*m,w=1+.9*(d[m]-1);n[3*m]=c[C]/S*w,n[3*m+1]=c[C+1]/S*w,n[3*m+2]=c[C+2]/S*w*w,r[4*m]=y*3.5,r[4*m+1]=0,r[4*m+2]=c[C+3]/S,r[4*m+3]=c[C+4]/S,i[4*m]=0,i[4*m+1]=.5,i[4*m+2]=0,i[4*m+3]=0}}let h=e;for(let e=0;e<32;e++)for(let n=0;n<192;n++){let r=e*192+n,i=e*192+(n+1)%192,o=e*192+(n+192-1)%192,s=(e+1)%32*192+n,c=(e+32-1)%32*192+n,d=h[3*i]-h[3*o],f=h[3*i+1]-h[3*o+1],p=h[3*i+2]-h[3*o+2],m=h[3*s]-h[3*c],g=h[3*s+1]-h[3*c+1],_=h[3*s+2]-h[3*c+2],v=g*p-_*f,y=_*d-m*p,b=m*f-g*d,x=1/(Math.hypot(v,y,b)||1);t[3*r]=v*x,t[3*r+1]=y*x,t[3*r+2]=b*x;let S=(e+1)%32*192,C=S+n,w=S+(n+1)%192;if(!(Math.max(l[r],l[i],l[C],l[w])<=.012))for(let e of[r,C,i,i,C,w])a[u.indices++]=e}return u},u}(),it=new vr;for(let[e,t]of[[`position`,3],[`normal`,3],[`color`,3],[`media`,4],[`rim`,4]])it.setAttribute(e,new rr(rt[e],t).setUsage(v));it.setIndex(new rr(rt.index,1).setUsage(v)),it.setDrawRange(0,0);let at=new hi(it,ee);at.frustumCulled=!1,at.castShadow=!0,at.receiveShadow=!0,n.add(at);let ot=function(){let e=new _i(new Uint8Array(9216),48,48);e.magFilter=e.minFilter=ma,e.needsUpdate=!0;let t=new tc({color:0xe8e3d8,roughness:.92}),n={value:new V(.74,.58,.15)};return t.userData.pus=n,t.onBeforeCompile=t=>{t.uniforms.uSoak={value:e},t.uniforms.uPus=n,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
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
roughnessFactor = mix(roughnessFactor, 0.45, wet);`)},t.userData.soak=e,t}(),st=[],ct=function(e,t,n){let r=function(e){let t=new Ct;t.background=new xt(.2,.225,.265);let n=(e,n,r,i,a,o,s)=>{let c=new hi(new gs(i,a),new ri({color:new xt(s).multiplyScalar(o),side:2}));c.position.set(e,n,r),c.lookAt(0,0,0),t.add(c)};n(0,9,1,14,3.2,3.4,0xfff9f2),n(-8,3,4,1.1,13,5,0xfff6ec),n(8,4,-2,1.7,13,3,0xdcecff),n(2,3,9,12,3.4,1.6,0xffffff),n(9,1.5,5,1.2,9,3.2,0xffffff),n(-3,5,-9,9,1.3,3.6,0xffffff),n(-1,-5,5.2,13,2.8,2.8,0xf2f6ff),n(5,-3,7,3,5,1.2,0xffffff),n(0,-6,0,26,26,.6,8551803);let r=new nd(e),i=r.fromScene(t,.015,.1,40).texture;r.dispose();for(let e of t.children)e.geometry.dispose(),e.material.dispose();return i}(e),i=(e,t,n={})=>new tc({color:e,metalness:1,roughness:t,envMap:r,envMapIntensity:1.1,...n}),a=(e,t)=>{let n=cb(t);return e.onBeforeCompile=e=>n.patch(e),e.customProgramCacheKey=()=>`steel`,e},o=a(i(0xdbe0e7,.12)),s=a(i(0xc6cbd2,.28)),c=(e,t,n,r)=>a(i(0xc0c5cc,.3),[e,t,n,r]),l={};{let e=new mt,t=n(i(0xdadfe6,.13),.24);t.mesh=new hi(new vs(x1.R,x1.r,28,128),t.material),t.mesh.rotation.x=Math.PI/2;let r=ob(-x1.R,0,0),a=ob(-3.2,.9,0),s=ob(-6,2.8,.2),u=ob(-13,7.6,.6),d=r.distanceTo(a),f=a.distanceTo(s),p=s.distanceTo(u);e.add(t.mesh,ub(lb([[0,-.06],[.17,-.02],[.185,.1],[.135,.34],[.135,d*.55],[.2,d-.06],[.2,d+.1],[0,d+.1]],o),r,a),ub(lb([[0,0],[.27,0],[.31,.05],[.31,.3],[.25,.38],[.26,.5],[.52,f-.25],[.56,f-.12],[.56,f],[0,f]],c(18,.24,.6,f-.4)),a,s),ub(lb([[0,-.02],[.72,0],[.78,.07],[.78,.5],[.68,.58],[.73,.7],[.73,5.2],[.64,5.3],[.73,5.42],[.64,5.56],[.75,5.7],[.75,p-.75],[.7,p-.35],[.5,p-.08],[.25,p],[0,p]],c(30,.3,1,4.8)),s,u)),l.loop=e}{let e=new mt,t=new nc({color:4485288,roughness:.4,sheen:.6,sheenRoughness:.5,sheenColor:0x9fc4e8,clearcoat:.22,clearcoatRoughness:.4});for(let r of[-1,1]){let i=new mt,a=ob(r*5.2,5,-3.6).normalize(),o=[];for(let e=0;e<=18;e++){let t=e/18*Math.PI/2;o.push(new z(S1*Math.sin(t),-S1*Math.cos(t)))}for(let e=1;e<=90;e++){let t=e/90*11,n=.09*Math.sin(Math.PI*Math.min(1,t/4.4)),r=.1*Math.exp(-(((t-5.3)/.8)**2)),i=.022*Math.exp(-(((t-4.6)/.11)**2))+.018*Math.exp(-(((t-5)/.1)**2))+.014*Math.exp(-(((t-5.7)/.1)**2));o.push(new z(S1*(1-n+r-i),t))}let s=new hs(o,72);s.setAttribute(`along`,new or(Array.from({length:s.attributes.position.count},(e,t)=>s.attributes.position.getY(t)),1)),s.applyQuaternion(new B().setFromUnitVectors(sb,a)),s.scale(1,1,1.25);let c=n(t,.46,nb);c.mesh=new hi(s,c.material),i.add(c.mesh),i.userData.side=r,e.add(i)}l.fingers=e}{let e=new mt,t=ob(...m_.axis),n=new mt;n.add(lb([[0,0],[m_.radius(0),.015],[m_.radius(m_.tip),m_.tip],[m_.radius(m_.tip),7.5],[0,7.5]],o,32),lb([[0,7.35],[.15,7.36],[.17,7.45],[.33,7.98],[.34,8.05],[.3,8.1],[.3,8.14],[.38,8.18],[.38,8.42],[.3,8.46],[0,8.46]],s),lb([[0,8.4],[.42,8.44],[.47,8.52],[.47,10.7],[.42,10.78],[.38,10.82],[.44,10.92],[.44,11.15],[.32,11.34],[.14,11.42],[0,11.43]],c(20,.22,8.65,10.55))),n.quaternion.setFromUnitVectors(sb,t.normalize()),e.add(n),l.needle=e}{let e=new mt,t=new mt,{flank:r,edge:a}=function(){let e=(e,t,n,r)=>new Ta(new z(...e),new z(...t),new z(...n),new z(...r)).getPoints(28),t=e([0,0],[.09,.2],[.21,.5],[.25,.76]),n=e([0,0],[.01,.22],[.08,.5],[.12,.76]),r=e=>.022*Math.min(1,e/6),i=[[.11,1],[-.2,1.98],[-.44,1.92],[-.14,.98],[-.13,.74],[-.085,.44]],a=t[t.length-1],o=[],s=[],c=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])<1e-9,l=(e,t,n,r)=>{c(t,n)||c(n,r)||c(r,t)||e.push([t,n,r])},u=[...n,a,...i.map(e=>new z(...e))],d=e=>e<n.length?r(e):e===n.length?0:.022,f=us.triangulateShape(u.slice(),[]);for(let e of[1,-1]){let i=(t,n,r,i)=>e>0?l(t,n,r,i):l(t,n,i,r);for(let a=0;a<t.length-1;a++){let o=[t[a].x,t[a].y,0],c=[t[a+1].x,t[a+1].y,0],l=[n[a].x,n[a].y,e*r(a)],u=[n[a+1].x,n[a+1].y,e*r(a+1)];i(s,l,o,c),i(s,l,c,u)}let a=t=>[u[t].x,u[t].y,e*d(t)];for(let[e,t,n]of f)(u[t].x-u[e].x)*(u[n].y-u[e].y)-(u[t].y-u[e].y)*(u[n].x-u[e].x)<0&&([t,n]=[n,t]),i(o,a(e),a(t),a(n))}let p=[[a.x,a.y,0],...i.map(([e,t])=>[e,t,.022]),[0,0,0]];for(let e=0;e<p.length-1;e++){let[t,n,r]=p[e],[i,a,s]=p[e+1];l(o,[t,n,-r],[i,a,s],[t,n,r]),l(o,[t,n,-r],[i,a,-s],[i,a,s])}return{flank:o,edge:s}}(),u=n(i(0xd3d8df,.22),.17,cb()),d=n(i(0xf8fafd,.09,{emissive:2501425}),.13);u.mesh=fb(r,u.material),d.mesh=fb(a,d.material,!0);let f=ob(-.19,1.2,0),p=ob(-2.9,10.2,0),m=f.distanceTo(p),h=db([[-.085,0],[.075,0],[.095,.95],[.19,1.35],[-.19,1.35],[-.095,.95]],.1,.022,s),g=db([[-.03,.06],[.03,.06],[.03,.8],[-.03,.8]],.135,.02,o),_=db([[-.19,1.22],[.19,1.22],[.27,1.9],[.28,2.3],[.28,5],[.21,5.5],[.185,6],[.185,m-.45],[.15,m-.12],[.07,m],[-.07,m],[-.15,m-.12],[-.185,m-.45],[-.185,6],[-.21,5.5],[-.28,5],[-.28,2.3],[-.27,1.9]],.2,.065,c(0,.19,2.05,4.9));for(let e of[h,g,_])ub(e,f,p);t.add(u.mesh,d.mesh,h,g,_),t.rotation.x=.12,t.rotation.z=.33,t.position.z=-.048,e.add(t),l.scalpel=e}{let e=new mt,n=new hi(new ab(4,.9,4,12,.3),t);n.position.y=.45,e.add(n),l.gauze=e}for(let e of Object.values(l))e.traverse(e=>{e.castShadow=!0,e.receiveShadow=!0});return l}(t,ot,(e,t,n)=>{let r=function(e,t){let n=e.clone(),r={uSmear:{value:Array.from({length:24},()=>new fe(0,0,0,1))},uSmearTint:{value:Array.from({length:24},()=>new V)},uSmears:{value:0}};return n.userData.smear=r,n.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        if (coat > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, tint / max(cover, 1e-4) * (0.95 + 0.1 * ragged), coat * (0.45 + 0.52 * smoothstep(0.15, 0.8, body)));`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.14, coat);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor *= 1.0 - coat;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        if (coat > 0.0) {
          float relief = 0.024 * smoothstep(0.0, 0.9, cover);
          vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
          vec3 rx = cross(dy, normal), ry = cross(normal, dx);
          float det = dot(dx, rx);
          normal = normalize(max(abs(det), 1e-10) * normal - sign(det) * (rx * dFdx(relief) + ry * dFdy(relief)));
        }`),t?.patch(e)},n.customProgramCacheKey=()=>`smear`+(t?.key||``),n}(e,n);return st.push({material:r,cap:t,spots:[],mesh:null}),st.at(-1)});for(let e of Object.values(ct))n.add(e);let lt=0,ut=``,dt=[{uniform:`uSwellCut`,texture:null,shown:-1},{uniform:`uSwellSac`,texture:null,shown:-1}];function ft(e){[e.cutSwelling,e.sacSwelling].forEach((e,t)=>{let n=dt[t];if(n.texture?.image.data!==e.map)n.texture?.dispose(),n.texture=new _i(e.map,48,48,d),n.texture.magFilter=n.texture.minFilter=ma,_[n.uniform].value=n.texture;else if(n.shown===e.revision)return;n.shown=e.revision,n.texture.needsUpdate=!0})}function ht(e,t=!1){if(p===e.revision||!t&&u&&++lt<3)return;lt=0,p=e.revision;let n=e.paint();u?.image.data!==n&&(u?.dispose(),u=new _i(n,h_,h_),u.magFilter=u.minFilter=ma,_.uWound.value=u),u.needsUpdate=!0}let gt=!1,_t=(e,t,n)=>e+(t-e)*n,vt=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},yt=-1,bt=null,St=0,wt=-1,Tt=null,Et=(e,t)=>e&&t?[Math.min(e[0],t[0]),Math.min(e[1],t[1]),Math.max(e[2],t[2]),Math.max(e[3],t[3])]:e||t,en=[0,0,0],tn=new Float32Array(7*ty*ty),nn=new Uint8Array(ty*ty),rn=new Float32Array(ty*ty).fill(99),an=new Float32Array(ty*ty),on=new Float32Array(ty*ty);function sn(e,t,n){let r=(t+.5)*2*$/ty-$,i=(n+.5)*2*$/ty-$,a=7*e;tn[a]=s1(r*1.7+17,i*1.7+5),tn[a+1]=s1(r*5.9+3,i*5.9+41),tn[a+2]=s1(r*19+9,i*19+13),tn[a+3]=s1(r*1.6+31,i*1.6+7),tn[a+4]=s1(r*7+13,i*7+19),tn[a+5]=s1(r*2.6+5,i*2.6+11),tn[a+6]=s1(r*3+23,i*3+29)+.3*(s1(r*8+5,i*8+47)-.5),nn[e]=1}function cn({amount:e,blood:t,set:n,dirt:r,depth:i,lane:a,raked:o},s,c,l){for(let u=Math.max(1,s[1]-1);u<=Math.min(ty-2,s[3]+1);u++)for(let d=Math.max(1,s[0]-1);d<=Math.min(ty-2,s[2]+1);d++){let s=u*ty+d,f=4*s,p=0,m=0,h=0,g=0,_=0,v=0;for(let i=-1;i<=1;i++)for(let c=-1;c<=1;c++){let l=s+i*ty+c,u=(2-Math.abs(c))*(2-Math.abs(i))*e[l];p+=u,m+=u*t[l],h+=u*n[l],g+=u*r[l],o&&(_+=u*o[l],v+=u*o[l]*a[l])}if(p<=16e-5){c[f+3]=0,l&&(l[2*s]=l[2*s+1]=0);continue}m/=p,h/=p,g/=p;let y=_/p;p/=16,nn[s]||sn(s,d,u);let b=7*s,x=y*(1-vt(.45,.75,m)),S=0,C=p;if(x>.02){let e=v/_+.08*(tn[b+4]-.5);if(Math.abs(rn[s]-e)>.003){let t=tn[b+3];rn[s]=e;let n=.66*s1(e*10+1.6*t,3.3)+.34*s1(e*14+3*t,9.1);an[s]=vt(.34,.66,n+.55*(tn[b+5]-.5)),on[s]=vt(.42,.68,s1(e*6.3+2.4*t+17,5.7))}S=an[s],C=p*Math.max(.08,1+x*(1.7*S-.85+1.3*(vt(.002,.01,i[s])-.35))),m=Math.min(1,m*(1+x*vt(.01,.08,m)*(2.6*on[s]-.85)))}let w=vt(.02,.6,m),T=vt(.003,.016,p),E=vt(.25,.7,h),D=vt(.65,1,h),O=_t(_t(_t(.5,.17,T),_t(.2,.08,T),E),_t(.085,.038,T),D),k=_t(_t(_t(.04,.003,T),.002,E),.004,D),A=_t(_t(_t(.025,.002,T),.007,E),.011,D),j=vt(.004,.024,C),M=tn[b],N=tn[b+1],P=tn[b+2],F=vt(.016,.052,C);for(let e=0;e<3;e++)en[e]=_t(te[e],H[e],j)*(.76+.34*N+.2*F);en[1]*=.9+.1*F,en[2]*=.82+.18*F;let I=x*(1-S);en[1]*=1-.07*x-.08*I,en[2]*=1-.3*x-.2*I,n_(en,.85*Math.max(-1,Math.min(1,g+(M-.5)*1.6))),P>.74&&M>.42&&n_(en,(P-.74)*4);let L=4*m*(1-m)*Math.min(1,.35+N);for(let e=0;e<3;e++)en[e]=_t(en[e],U[e],.45*L);let R=l?vt(.57,.8,tn[b+6])*vt(.005,.015,C)*vt(.2,.8,y)*(1-vt(.2,.5,m)):0;for(let e=0;e<3;e++)en[e]=_t(en[e],H[e]*1.08,.75*R);let ee=.82+.4*M;c[f]=235*_t(en[0],O*ee,w),c[f+1]=235*_t(en[1],k*ee,w),c[f+2]=235*_t(en[2],A*ee,w);let z=j<1?_t(_t(.35+1.3*N,1,j),1,x):1;c[f+3]=250*_t(Math.min(1,z*(l?1-Math.exp(-C/(_t(.019,.0042,w)+.004*D)):Math.min(1,p/.0125)))*_t(.9,1,w),.96,R),l&&(l[2*s]=255*h,l[2*s+1]=255*R)}}let ln=null,un=0,dn=e=>{if(!ln)return;let t=performance.now();ln[e]=(ln[e]||0)+t-un,un=t},fn=[0,0,0],pn=e=>{let t=Math.min(1,Math.max(0,(e-.02)/.6));return t*(2-t)},mn=e=>({depth:0,occlusion:pn,furrow(){let t=e=>Math.max(0,Math.min(ty-1,Math.floor((e+$)*ty/(2*$))));return e.smear.depth[t(fn[2])*ty+t(fn[0])]},height(t,n){e.grid.material(t,n,fn);let r=Math.min(0,e.bedAt(fn[0],fn[2])),i=e.coat&&e.comedones.list[0];i?.socket&&Math.hypot(fn[0]-i.u,fn[2]-i.v)<i.socket+.2&&(r=Math.max(r,-.02)),this.depth=-r;let a=e.spec.maggots?Math.min(r,e.comedones.dimple(fn[0],fn[2])):r;return fn[1]+a+(r?0:.05*e.field.rimAt(fn[0],fn[2]))},skin:(t,n)=>e.grid.height(t,n),lid:(t,n)=>e.solid(t,n),ring:e.tool.type===`loop`?{x:e.tool.x,y:e.tool.y,z:e.tool.z,R:x1.R}:null,sunk:e.sunk,steep:e.steep,pooled:!!e.spec.maggots,bodies:e.coat?.bodies()??(e.spec.maggots?e.comedones.bodies():[]),open:(t,n)=>{let r=e.coat&&e.comedones.list[0];return!!r?.socket&&Math.hypot(t-r.u,n-r.v)<r.socket+.08||e.field.edgeAt(t,n)<.05},void:(t,n)=>{if(e.spec.maggots)return+!!e.steep(t,n);if(!e.cavity||e.les.cavity<=.02||(e.grid.material(t,n,fn),e.filled(fn[0],fn[2])))return 0;let r=-e.field.edgeAt(fn[0],fn[2])-.02;return r>0&&h4(e.spec,fn[0],fn[2],1).q<1?Math.min(1,r/.035):0}}),hn=0,gn=!1,_n=0,vn=16,yn=0,bn=0,xn=0,Sn=0,Cn=new V,wn=null;function Tn(e){let{tool:r}=e,a=performance.now();vn+=(Math.min(100,a-_n)-vn)*.1,_n=a,gn=gn?vn>19:vn>25;for(let[e,t]of Object.entries(ct))t.visible=e===r.type;let o=ct[r.type];if(r.type===`needle`?o.position.fromArray(e.needle.tip):o.position.set(r.x,r.y,r.z),r.type===`scalpel`&&(o.rotation.y=-e.blade.angle),r.type===`gauze`&&(o.scale.y=1-Math.min(.36,r.reaction*.32)),r.type===`fingers`){o.rotation.y=r.yaw||0;for(let e of o.children)e.position.set(e.userData.side*(r.gap/2+S1*.8),S1,0)}(function(e,t){if(wn!==e){wn=e;for(let e of st)e.spots.length=0,e.material.userData.smear.uSmears.value=0}let{goo:n,tool:r}=e,i=st.filter(e=>{for(let n=e.mesh;n;n=n.parent)if(n===t)return!0;return!1});if(!i.length)return;t.updateMatrixWorld(!0);let a=(e,t,n,a,o,s,c)=>{if(!(c<.003))for(let l of i){if(r.type===`fingers`&&(e-r.x)*Math.cos(r.yaw||0)-(n-r.z)*Math.sin(r.yaw||0)<0!=l.mesh.parent.userData.side<0)continue;l.mesh.worldToLocal(Cn.set(e,t,n));let i=Math.min(l.cap,l.cap*.55+c*14*l.cap),u=l.spots.find(e=>e.p.distanceTo(Cn)<e.r*.6);if(u)u.r=Math.min(l.cap,u.r+(i-u.r)*.02+4e-4);else{let e=l.mesh.geometry.attributes.position,t=i*i,n=-1;for(let r=0;r<e.count;r++){let i=(e.getX(r)-Cn.x)**2+(e.getY(r)-Cn.y)**2+(e.getZ(r)-Cn.z)**2;i<t&&(t=i,n=r)}n>=0&&Cn.fromBufferAttribute(e,n),l.spots.length>=24&&l.spots.shift(),l.spots.push(u={p:Cn.clone(),r:i*.8,color:[a,o,s]})}for(let e=0;e<3;e++)u.color[e]+=([a,o,s][e]-u.color[e])*.1;let d=l.material.userData.smear;d.uSmears.value=l.spots.length,l.spots.forEach((e,t)=>{d.uSmear.value[t].set(e.p.x,e.p.y,e.p.z,e.r),d.uSmearTint.value[t].fromArray(e.color)})}};for(let e=0;e<n.count;e++)if(n.attached[e]){let[t,i,o]=bb(n,r,e)?yb(r,n.x[3*e],n.x[3*e+1],n.x[3*e+2]):n.x.subarray(3*e,3*e+3);a(t,i,o,n.col[3*e],n.col[3*e+1],n.col[3*e+2],n.volume[e])}for(let t of e.tethers)if(t.snap===void 0&&t.tool===r.type&&t.length<.6){let e=t.kind===2;a(t.to[0],t.to[1],t.to[2],e?.14:.78,e?.003:.66,e?.002:.27,t.volume)}})(e,o),dn(`other`),t.render(n,i),dn(`submit`)}function En(){t.setSize(innerWidth,innerHeight),i.aspect=innerWidth/innerHeight,i.zoom=Math.min(1,Math.max(.62,i.aspect)),i.updateProjectionMatrix()}return En(),addEventListener(`resize`,En),{renderer:t,scene:n,camera:i,load:function(e){p=-1,ht(e.wounds,!0),ft(e),S&&(G.remove(S),S.geometry.dispose()),T.reset(),de.load(e,{skin:g,wall:N,fade:L,pus:re.material}),pe.load(e),X.load(e.grid),me=e.grid,function(e){let[t,n]=e.goo.shades,r=e=>(t.thin[e]+n.thin[e]+n.thick[e])/3;for(let e=0;e<3;e++)te[e]=r(e),H[e]=(t.thick[e]+n.thick[e])/2;let i=[t.thick,t.thin,n.thick,n.thin];R.value.set(1.02*Math.max(...i.map(e=>e[1]/e[0])),1.02*Math.max(...i.map(e=>e[2]/e[1])));let a=e=>Math.min(.93,1.1*(.4*t.thick[e]+.6*n.thick[e]));_.uContents.value.set(a(0),a(1),.86*a(2)),ot.userData.pus.value.set(.95*te[0],.9*te[1],.5*te[2]),x.color(t.thick)}(e),ue=-1;for(let e of[P,F,I,re])e.visible=!1;le=-1,ge=-1,e.spec;let r=e.grid.M,a=new vr,u=new Float32Array(r*r*2),d=[];for(let e=0;e<r;e++)for(let t=0;t<r;t++)u[(e*r+t)*2]=t/(r-1),u[(e*r+t)*2+1]=e/(r-1);for(let e=0;e<r-1;e++)for(let t=0;t<r-1;t++){let n=e*r+t;d.push(n,n+r,n+1,n+1,n+r,n+r+1)}a.setAttribute(`position`,new rr(e.grid.out,3).setUsage(v)),a.setAttribute(`normal`,new rr(new Float32Array(r*r*3),3).setUsage(v)),a.setAttribute(`uv`,new rr(u,2)),w=-1,C=Uint32Array.from(d),a.setIndex(new rr(Uint32Array.from(d),1).setUsage(v)),S=new hi(a,g),S.receiveShadow=!0,S.frustumCulled=!1,G.add(S),o.fill(0),s.fill(0),y.fill(0),c.needsUpdate=l.needsUpdate=b.needsUpdate=!0,yt=wt=-1,bt=Tt=null,gt||function(){gt=!0;let e=[];n.traverse(t=>{let n=t.geometry?.drawRange;e.push([t,t.visible,t.frustumCulled,t.count,n?.count]),t.visible=!0,t.isMesh&&(t.frustumCulled=!1,t.isInstancedMesh&&!t.count&&(t.count=1),n.count===0&&(n.count=3))}),t.render(n,i),nt.draw(!0),nt.draw(!1);for(let[t,n,r,i,a]of e)t.visible=n,t.frustumCulled=r,t.isInstancedMesh&&(t.count=i),a!==void 0&&(t.geometry.drawRange.count=a)}()},render:function(e){let{spec:t,les:n,tool:r,goo:i}=e;ln&&(un=performance.now());let a=t.volume?n.left/t.volume:1;me===e.grid&&X.update(e.grid);let u=S.geometry.attributes.normal.array;w!==e.grid.revision&&(w=e.grid.revision,S.geometry.attributes.position.needsUpdate=!0,u=function(e,t){let n=e.attributes.position.array,r=e.attributes.normal.array;for(let e=0,i=0;e<t;e++)for(let a=0;a<t;a++,i+=3){let o=a?i-3:i,s=a<t-1?i+3:i,c=e?i-3*t:i,l=e<t-1?i+3*t:i,u=n[s]-n[o],d=n[s+1]-n[o+1],f=n[s+2]-n[o+2],p=n[l]-n[c],m=n[l+1]-n[c+1],h=n[l+2]-n[c+2],g=m*f-h*d,_=h*u-p*f,v=p*d-m*u,y=1/(Math.sqrt(g*g+_*_+v*v)||1);r[i]=g*y,r[i+1]=_*y,r[i+2]=v*y}return e.attributes.normal.needsUpdate=!0,r}(S.geometry,e.grid.M)),dn(`surface`),h.update(e,u),dn(`light`),function(e,t){let{spec:n,les:r,wounds:i,grid:a}=e,o=n.volume?Math.max(0,r.left/n.volume):0,s=o>.005?Math.min(.96,.12+.84*o**.7):0,c=T.update(e,t,{open:r.cavity,level:o>.005?s:0}),{patch:l}=T;if(c||de.key!==ut){ut=de.key;let e=S.geometry.index,t=new Set([...T.cells,...de.cells]),n=0;for(let r=0,i=C.length/6;r<i;r++)if(!t.has(r))for(let t=0;t<6;t++)e.array[n++]=C[r*6+t];S.geometry.setDrawRange(0,n),e.needsUpdate=!0,D.setDrawRange(0,l.indices),O.setDrawRange(l.rawStart,l.rawIndices),A.index.clearUpdateRanges(),j(A.index,0,l.indices),j(A.index,l.rawStart,l.rawIndices),k.setDrawRange(0,l.fades),A.fade.clearUpdateRanges(),j(A.fade,0,l.fades),A.uv.clearUpdateRanges(),j(A.uv,0,l.vertices*A.uv.itemSize)}if(P.visible=l.indices>0,F.visible=l.rawIndices>0,I.visible=l.fades>0,T.moved)for(let e of[`position`,`normal`,`raw`])A[e].clearUpdateRanges(),j(A[e],0,l.vertices*A[e].itemSize);let u=n.volume>0&&(i.torn||i.lanced||i.holes.some(e=>e.lesion&&e.r>0));if(re.visible=u&&T.pus.indices>0,T.pus.changed){T.pus.changed=!1;for(let e of[`position`,`normal`,`color`,`media`])M.attributes[e].needsUpdate=!0;M.index.needsUpdate=!0,M.setDrawRange(0,T.pus.indices)}}(e,u),dn(`wound`),x.update(e,Te),function(e){if(e.inner.revision!==wt){wt=e.inner.revision;let t=Et(e.inner.box,Tt);Tt=e.inner.box&&[...e.inner.box],t&&(cn(e.inner,t,y,null),b.needsUpdate=!0)}if(e.revision===yt||yt>=0&&(St^=1))return;yt=e.revision;let t=Et(e.box,bt);bt=e.box&&[...e.box],t&&(cn(e,t,o,s),c.needsUpdate=l.needsUpdate=!0)}(e.smear),dn(`smear`),ht(e.wounds),ft(e),_.uOrifice.value=t.open?n.orifice:0;let d=e.needle.dent;_.uNeedle.value.set(d.u,d.v,d.z,d.z>0?.56:.42),_.uRedness.value=t.redness*(.8+.2*a);let f=t.volume?Math.min(1,a+n.leaked/t.volume):a,p=t.comedo?e.comedones.list[0].hidden||e.comedones.list[0].nicked?.66:.16:1;_.uCap.value=t.volume?p*(.24+.84*t.maturity)*(n.open?Math.min(1,f*1.15):1)*(n.torn?.4:1)*(1-.85*n.spread):0,_.uSpread.value=n.spread*(t.volume?1:.6),_.uPale.value=+!!t.comedo,_.uSore.value=+!!t.maggots,_.uUnder.value=t.maggots?pe.shade:de.shade;let m=e.comedones?.list.find(e=>e.socket&&!e.hidden);_.uLid.value.set(m?.u??0,m?.v??0,m?.socket??0),_.uNose.value=+(t.name===`blackhead`),_.uState.value.set(n.stretch,Math.max(n.edema,e.tissue.swelling),+!!n.internal,0),e.pad.revision!==ue&&r.type===`gauze`&&(ue=e.pad.revision,function(e,t){let n=e.userData.soak,r=n.image.data;for(let e=0,n=0;e<48;e++)for(let i=0;i<48;i++,n++){let a=0,o=0,s=0;for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let c=Math.max(0,Math.min(47,e+n))*48+Math.max(0,Math.min(47,i+r)),l=(2-Math.abs(r))*(2-Math.abs(n))/16;a+=l*t.pus[c],o+=l*t.blood[c],s+=l*t.sebum[c]}let c=a+o+s;r[4*n]=c?255*o/c:0,r[4*n+1]=c?255*s/c:0,r[4*n+2]=0,r[4*n+3]=255*Math.min(1,Math.sqrt(c/d4/1.9))}n.needsUpdate=!0}(ot,e.pad)),dn(`other`),de.update(e,u,T.pores),dn(`plugs`),pe.update(),_.uSac.value=t.sac.rx;let g=r.type===`loop`?r.y-x1.r:r.y;_.uPress.value=r.down&&r.type!==`needle`&&r.type!==`scalpel`?Math.min(1,Math.max(0,.3+u_(r.x,r.z)-g)):0,_.uAxis.value.set(Math.cos(r.yaw||0),-Math.sin(r.yaw||0)),_.uTool.value.set(r.x,r.z,r.type===`fingers`?r.gap/2+S1*.8:r.type===`loop`?x1.R:0,r.type===`fingers`?2:1);let v=e.flying.length,E=i.count+v;ie.visible=tt.visible=i.count>0,i.count||(Ce.fill(-9),nt.draw(!1));let N=Math.abs(r.x-yn)+Math.abs(r.y-bn)+Math.abs(r.z-xn)>.004;if(yn=r.x,bn=r.y,xn=r.z,hn=i.free>350&&gn&&(!N||vn>32)&&!v&&!function(e){for(let t=0,n=Math.max(1,ge/48|0);t<ge;t+=n){let n=t*9;if(Math.abs(e.height(he[n],he[n+2])-he[n+3])>.006)return!0}return!1}(e.grid)?hn^1:0)return Tn(e);dn(`other`);let L=function(e){let{goo:t,time:n,grid:r}=e,i=_e.get(t);if(!i){let e=t.kind.length;_e.set(t,i={x:t.track(new Float32Array(e*3)),volume:t.track(new Float64Array(e)),lift:t.track(new Float32Array(e)),seen:t.track(new Uint8Array(e)),bulk:t.track(new Uint8Array(e)),time:n,moving:!1,kind:t.kind,held:t.held,runny:t.runny,clarity:t.clarity,attached:t.attached,clot:t.clot,dried:t.dried,pace:t.pace,col:t.col,pigment:t.pigment,hollow:t.hollow,aloft:t.aloft,get count(){return t.count}})}let a=Math.min(1,Math.max(0,n-i.time));i.time=n;let o=1-Math.exp(-a*14),s=1-Math.exp(-a*5),c=1-Math.exp(-a*20);i.moving=!1;for(let e=0;e<t.count;e++){let n=3*e,a=t.volume[e];if(t.held[e]===3){i.seen[e]=0,i.volume[e]=a;continue}let l=r.height(t.x[n],t.x[n+2]),u=t.x[n+1]-l;i.seen[e]||(i.seen[e]=1,i.x[n]=t.x[n],i.lift[e]=u-(t.attached[e]?0:.16),i.x[n+2]=t.x[n+2]);let d=t.attached[e]||t.held[e]===1,f=t.x[n]-i.x[n],p=u-i.lift[e],m=t.x[n+2]-i.x[n+2],h=Math.hypot(f,p,m);if(d)i.x[n]=t.x[n],i.lift[e]=u,i.x[n+2]=t.x[n+2];else if(h>.006){let t=o*(h-.006)/h;i.x[n]+=f*t,i.lift[e]+=p*t,i.x[n+2]+=m*t,h>.0072&&(i.moving=!0)}i.x[n+1]=l+i.lift[e];let g=a-i.volume[e];d||Math.abs(g)<2e-5?i.volume[e]=a:(i.volume[e]+=g*(g>0?s:c),i.moving=!0)}return i}(e),R=W.plan(e),ee=R!==ne;if(ne=R,E&&(ee||(L.moving||le!==i.revision)&&function(e,t){he??=new Float32Array(e.kind.length*9);let n=e.count!==ge;for(let r=0,i=0;r<e.count&&!n;r++,i+=9){let a=3*r,o=e.x[a],s=e.x[a+1],c=e.x[a+2],l=e.volume[r];n=Math.abs(o-he[i])>.0025||Math.abs(s-he[i+1])>.0025||Math.abs(c-he[i+2])>.0025||Math.abs(l-he[i+4])>1e-4||Math.abs(e.clot[r]+e.dried[r]-he[i+5])>.015||Math.abs(e.pigment[r]-he[i+6])>.02||e.kind[r]+4*e.held[r]+16*e.attached[r]!==he[i+7]||Math.abs(e.col[a]+e.col[a+1]-he[i+8])>.012||Math.abs(t.height(o,c)-he[i+3])>.0025}if(!n)return!1;ge=e.count;for(let n=0,r=0;n<e.count;n++,r+=9){let i=3*n,a=e.x[i],o=e.x[i+2];he[r]=a,he[r+1]=e.x[i+1],he[r+2]=o,he[r+3]=t.height(a,o),he[r+4]=e.volume[n],he[r+5]=e.clot[n]+e.dried[n],he[r+6]=e.pigment[n],he[r+7]=e.kind[n]+4*e.held[n]+16*e.attached[n],he[r+8]=e.col[i]+e.col[i+1]}return!0}(L,e.grid))){let t=e.time-Sn;Sn=e.time,Ee.build(L,{...mn(e),cones:W.cones,dt:t>0&&t<.25?t:void 0},xe,e.smear.wetness),function(){Ce.fill(-9);for(let e=0;e<Ee.vertices;e++){if(Ee.rim[4*e]>.052)continue;let t=we(Ee.position[3*e+2])*Se+we(Ee.position[3*e]);Ce[t]=Math.max(Ce[t],Ee.position[3*e+1])}}();for(let e of Object.values(et.attributes))e.clearUpdateRanges(),e.addUpdateRange(0,Ee.vertices*e.itemSize),e.needsUpdate=!0;et.index.clearUpdateRanges(),et.index.addUpdateRange(0,Ee.indices),et.index.needsUpdate=!0,et.setDrawRange(0,Ee.indices),nt.draw(Ee.indices>0);let n=0,a=[0,0,0],o=[0,0,0];for(let t=0;t<i.count;t++){let s=t*3;if(xe[t]||i.held[t]===3)continue;let c=n*6;if(L.volume[t]<34e-5||e.coat&&i.held[t]===2||bb(i,r,t)||!i.attached[t]&&i.x[s+1]<Ee.top(i.x[s],i.x[s+2])-.005)continue;ae[c]=L.x[s],ae[c+1]=L.x[s+1],ae[c+2]=L.x[s+2],ae[c+3]=i.col[s],ae[c+4]=i.col[s+1],ae[c+5]=i.col[s+2],J[n]=i.kind[t],oe[n]=i.kind[t]===0?-i.clarity[t]:i.clot[t]+i.dried[t],ce[n]=pn(e.grid.height(i.x[s],i.x[s+2])-i.x[s+1]),se[n++]=Math.max(.56,Math.min(i.attached[t]?.72:1,Math.cbrt(L.volume[t]/_0)))*Math.min(1,.4+.6*L.volume[t]/Math.max(1e-6,i.volume[t]));let l=i.x[s+1]-e.grid.height(i.x[s],i.x[s+2]);if(!i.attached[t]&&l>.45&&i.aloft(t)&&n<J.length-2){let e=(i.pace[t]-.8)*2,r=se[n-1];se[n-1]=r*(.82+.36*e);for(let[t,i]of[[.17,.7],[.31,.5]]){let a=n*6;ae.copyWithin(a,c,c+6),ae[a]+=.07*Math.sin(e*17+t*20),ae[a+1]+=t*(.7+.7*e),ae[a+2]+=.07*Math.cos(e*23+t*17),J[n]=J[n-1],oe[n]=oe[n-1],ce[n]=0,se[n++]=-i*r}}if(!i.attached[t]&&e.steep(i.x[s],i.x[s+2])&&i.x[s+1]<e.grid.height(i.x[s],i.x[s+2])&&(ae[c+1]-=.07),i.attached[t]){m0(r,[i.x[s],i.x[s+1],i.x[s+2]],-.045,a,o),ae[c]=a[0],ae[c+1]=a[1],ae[c+2]=a[2],se[n-1]=Math.max(.76,se[n-1]);for(let e of[-1,1]){if(!(o[0]||o[2])||n>=J.length-1)continue;let t=n*6;m0(r,[a[0]+o[0]*.14*e,a[1],a[2]+o[2]*.14*e],-.07,ae.subarray(t,t+3)),ae.copyWithin(t+3,c+3,c+6),J[n]=J[n-(e>0?2:1)],oe[n]=oe[n-(e>0?2:1)],ce[n]=0,se[n++]=.76}}}q.build(ae,n,J,oe,se,ce);for(let e of Object.values(K.attributes))e.clearUpdateRanges(),e.addUpdateRange(0,q.vertices*e.itemSize),e.needsUpdate=!0;K.index.clearUpdateRanges(),K.index.addUpdateRange(0,q.indices),K.index.needsUpdate=!0,K.setDrawRange(0,q.indices)}if(le=i.revision,rt.build(i,r),rt.indices){for(let e of Object.values(it.attributes))e.needsUpdate=!0;it.index.clearUpdateRanges(),it.index.addUpdateRange(0,rt.indices),it.index.needsUpdate=!0}it.setDrawRange(0,rt.indices),at.visible=rt.indices>0,W.draw(e,Ee.top),dn(`liquid`);let te=W.loose;ve.count=Math.min(80,te.length),ve.visible=ve.count>0;for(let e=0;e<ve.count;e++){let t=te[e],n=Math.cbrt(t.volume*.2387),r=i.pusColor(t.runny,Q,t.tone,t.grime);ye.position.set(t.x,t.y,t.z),ye.scale.setScalar(n),ye.updateMatrix(),ve.setMatrixAt(e,ye.matrix),ve.setColorAt(e,be.setRGB(r[0],r[1],r[2]))}ve.count&&(ve.instanceMatrix.needsUpdate=ve.instanceColor.needsUpdate=!0),Tn(e)},uniforms:_,get surface(){return S},SPECIMENS:l_,set prof(e){ln=e}}}(document.body),wb=Cb.renderer.domElement,Tb=new dg(Cb.camera,wb);Tb.target.set(0,-.3,0),Tb.mouseButtons={LEFT:null,MIDDLE:2,RIGHT:0},Tb.screenSpacePanning=!1,Tb.minDistance=6,Tb.maxDistance=40,Tb.maxPolarAngle=1.45,Tb.update(),Cb.camera.position.clone(),Tb.target.clone();var Eb=e=>document.getElementById(e),e8=(e,t)=>{Eb(e).textContent!==t&&(Eb(e).textContent=t)},t8=(e,t=0)=>e.toFixed(t),n8,r8,i8,a8=.55,o8=`loop`,s8=!1,c8={specimen:`pustule`};try{let e=JSON.parse(localStorage.getItem(`pore-setup`));Object.hasOwn(l_,e.specimen)&&(c8.specimen=e.specimen),Object.hasOwn(c3,e.tool)&&(o8=e.tool),e.force>=.1&&e.force<=1&&(a8=e.force)}catch{}function l8(){try{localStorage.setItem(`pore-setup`,JSON.stringify({specimen:n8,tool:o8,force:a8}))}catch{}}var u8={};function d8(){for(let[e,t]of Object.entries(u8)){let n=e===o8;t.classList.toggle(`on`,n),t.setAttribute(`aria-pressed`,String(n))}}function f8(e,t={}){r8=u3(e,t),n8=e,i8=t,r8.tool.type=o8,r8.tool.force=a8,Cb.load(r8),function(e){_8.querySelector(`span`).textContent=l_[e].title,_8.querySelector(`.thumb`)?.remove(),_8.insertAdjacentHTML(`afterbegin`,g8(e));for(let t of y8)t.setAttribute(`aria-selected`,String(t.dataset.name===e))}(e),e8(`pressureLabel`,r8.spec.volume?`Pressure`:`Tension`),d8(),e5()}function p8(e){if(!Object.hasOwn(c3,e))throw RangeError(`Unknown tool `+e);o8=e,r8.tool.type=e,r8.tool.down=!1,C8(),d8()}var m8={loop:`<ellipse cx="22" cy="9.5" rx="6.2" ry="5.1" transform="rotate(-45 22 9.5)"/><path d="M18 14 13.5 18.5M14 17l1 1-10 11-2-2zM8 23l2 2"/>`,fingers:`<path d="M4 27v-9a6 6 0 0 1 1.5-4L12 6a3 3 0 0 1 4.6 3.8l-5 7.8c2.5 3.2 1.9 6.2.3 9.4M27 27v-9l-3-8.7a3 3 0 0 0-5.8 1.7l1.8 8.2c-2.7 1.6-3.5 5.1-2.8 7.8M5 18l3 1M24 19l2-.6"/>`,needle:`<path d="m3 29 11-11m0 0-1-2 3-3 3 3-3 3zM16 13l9-10 4 4-10 9M22 7l3 3M19 10l3 3"/>`,scalpel:`<path d="M3 29c3-6 7-10 11-12l3 3c-3 4-8 7-14 9zM15 18l5-6M17 21l5-6M20 12l6-8 3 3-7 8z"/>`,gauze:`<path d="M4 8 22 4l6 18-18 6zM6 14l18-4M8 20l18-4M10 7l6 19m0-21 6 18M3 12l-1 1 5 14"/>`},h8={pustule:`<circle cx="16" cy="16" r="10.5" fill="#c4544a"/><circle cx="16" cy="16" r="6" fill="#ecd99a"/><circle cx="14" cy="14" r="1.9" fill="#fff8df"/>`,blackhead:`<g fill="#3b251d" stroke="#e2ab97" stroke-width="1.3"><circle cx="10" cy="11" r="3.4"/><circle cx="21.5" cy="9.5" r="2.6"/><circle cx="17" cy="18" r="3.8"/><circle cx="8.5" cy="22" r="2.5"/><circle cx="24" cy="22.5" r="3"/></g>`,maggots:`<g fill="#efe3bd" stroke="#8a6a3a" stroke-width=".8"><path d="M7 22c2-7 8-12 14-12 3 0 4 3 1 4-5 1-8 4-10 9-1 3-6 2-5-1z"/></g><g stroke="#b59660" stroke-width=".7" fill="none"><path d="M9.5 19l4 2.4M12.5 15.5l3.6 3.4M16.5 12.5l2.4 4.2"/></g><circle cx="22.6" cy="12" r="1" fill="#3a2010"/>`,closed:`<circle cx="16" cy="16" r="10" fill="#dfa391"/><circle cx="16" cy="15" r="4.6" fill="#f1e2c6"/><circle cx="14.6" cy="13.4" r="1.5" fill="#fffaf0"/>`},g8=e=>`<svg class="thumb" aria-hidden="true" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#c98b78"/>`+h8[e]+`</svg>`,_8=Eb(`specimen`),v8=Eb(`menu`),y8=Object.entries(l_).map(([e,t])=>{let n=document.createElement(`button`);return n.role=`option`,n.dataset.name=e,n.innerHTML=g8(e)+t.title,n.onclick=t=>{b8(!1),f8(e),l8(),t.detail?n.blur():_8.focus()},v8.append(n),n});function b8(e){v8.hidden=!e,_8.setAttribute(`aria-expanded`,String(e))}function x8(){Sb.toggle(),Eb(`sound`).classList.toggle(`off`,Sb.muted),Eb(`sound`).setAttribute(`aria-pressed`,String(!Sb.muted))}function S8(e){a8=Math.min(1,Math.max(.1,e)),r8.tool.force=a8,Eb(`force`).value=a8,C8()}function C8(){let e=o8===`needle`;e8(`forceName`,e?`Depth`:`Strength`),e8(`forceValue`,e?o3(a8).toFixed(1)+` mm`:t8(a8*100)+` %`)}_8.onclick=e=>{b8(v8.hidden),!e.detail&&!v8.hidden?y8.find(e=>e.dataset.name===n8).focus():_8.blur()},addEventListener(`pointerdown`,e=>{v8.hidden||Eb(`sample`).contains(e.target)||(b8(!1),e.target===wb&&e.stopPropagation())},!0),Eb(`sample`).addEventListener(`keydown`,e=>{e.key===`Escape`&&(b8(!1),_8.focus());let t=e.key===`ArrowDown`?1:e.key===`ArrowUp`?-1:0;if(!t)return;e.preventDefault(),b8(!0);let n=y8.indexOf(document.activeElement);y8[n<0?y8.findIndex(e=>e.dataset.name===n8):(n+t+y8.length)%y8.length].focus()}),Eb(`sound`).classList.toggle(`off`,Sb.muted),Eb(`sound`).onclick=()=>{Sb.unlock(),x8()},Eb(`reset`).onclick=()=>f8(n8,i8),Eb(`next`).onclick=()=>f8(n8,{seed:1+Math.floor(Math.random()*0x7ffffffe)}),Object.entries(c3).forEach(([e,t],n)=>{let r=document.createElement(`button`);r.title=t+` (`+(n+1)+`)`,r.innerHTML=`<kbd>`+(n+1)+`</kbd><svg aria-hidden="true" viewBox="0 0 32 32">`+m8[e]+`</svg>`+t,r.onclick=()=>{p8(e),l8()},u8[e]=r,Eb(`tools`).append(r)}),Eb(`force`).oninput=e=>{S8(+e.target.value),l8()};var w8=new tu,T8=new z,E8=new V,ex=0,tx=null,nx=$-.5;function rx(e){if(e.buttons&6)return;tx={clientX:e.clientX,clientY:e.clientY,buttons:0},T8.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),w8.setFromCamera(T8,Cb.camera);let{origin:t,direction:n}=w8.ray;if(!(n.y>-.03)){if(!r8.tool.down){let e=0,r=(-1-t.y)/n.y;for(let t=0;t<14;t++){let t=(e+r)*.5;w8.ray.at(t,E8),E8.y>r8.grid.height(E8.x,E8.z)?e=t:r=t}ex=t.y+r*n.y}w8.ray.at((ex-t.y)/n.y,E8),r8.tool.x=Math.max(-nx,Math.min(nx,E8.x)),r8.tool.z=Math.max(-nx,Math.min(nx,E8.z))}}Tb.touches={ONE:-1,TWO:-1};var ix=64,ax=new Map,ox=new V,sx=new iu,cx=null,lx=null,ux=0,dx=0,fx=!1,px=!1,mx=()=>{document.body.classList.add(`touch`)};matchMedia(`(pointer: coarse)`).matches&&mx();var hx=e=>rx({clientX:e.clientX,clientY:e.clientY-ix,buttons:0});function gx(e,t,n){ox.subVectors(Cb.camera.position,Tb.target),sx.setFromVector3(ox),sx.theta+=e,sx.phi=Math.max(.05,Math.min(Tb.maxPolarAngle,sx.phi+t)),sx.radius=Math.max(Tb.minDistance,Math.min(Tb.maxDistance,sx.radius*n)),Cb.camera.position.setFromSpherical(sx).add(Tb.target),Tb.update()}function _x(){let[e,t]=ax.values();return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,span:Math.hypot(t.x-e.x,t.y-e.y)||1,angle:Math.atan2(t.y-e.y,t.x-e.x)}}function vx(e,t){ax.delete(e.pointerId)&&(lx=ax.size<2?null:_x(),e.pointerId===cx&&(cx=null,ux?(clearTimeout(ux),ux=0,t&&(r8.tool.down=!0,dx=setTimeout(Ex,220))):Ex()))}function yx(e,t){e===`aim`?fx=t:px=t,Eb(e).classList.toggle(`on`,t),Eb(e).setAttribute(`aria-pressed`,String(t)),document.body.classList.toggle(`aiming`,fx),Ex(),Eb(`press`).classList.remove(`on`)}Eb(`aim`).onclick=()=>yx(`aim`,!fx),Eb(`turn`).onclick=()=>yx(`turn`,!px);var bx=e=>{r8.tool.down=e,Eb(`press`).classList.toggle(`on`,e)};Eb(`press`).addEventListener(`pointerdown`,e=>{e.preventDefault(),Sb.unlock(),Eb(`press`).setPointerCapture(e.pointerId),bx(!0)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])Eb(`press`).addEventListener(e,()=>bx(!1));Eb(`press`).addEventListener(`contextmenu`,e=>e.preventDefault()),Eb(`state`).onclick=e=>{e.target.closest(`button`)||Eb(`state`).classList.toggle(`open`)};var xx=new Set,Sx={KeyW:[0,1],KeyS:[0,-1],KeyA:[-1,0],KeyD:[1,0]},Cx=new V,wx=new V;function Tx(e){let t=0,n=0;for(let e of xx)t+=Sx[e][0],n+=Sx[e][1];if(t||n){Cb.camera.getWorldDirection(Cx).setY(0).normalize(),wx.set(-Cx.z,0,Cx.x);let r=Cb.camera.position.distanceTo(Tb.target)*.55*Math.min(.05,e)/Math.hypot(t,n);Cx.multiplyScalar(n*r).addScaledVector(wx,t*r),Tb.target.add(Cx),Cb.camera.position.add(Cx)}let r=Tb.target,i=$-1;Cx.set(Math.max(-i,Math.min(i,r.x))-r.x,0,Math.max(-i,Math.min(i,r.z))-r.z),Cx.lengthSq()&&(r.add(Cx),Cb.camera.position.add(Cx)),Tb.update(),(t||n)&&tx&&rx(tx)}function Ex(){r8.tool.down=!1}addEventListener(`keyup`,e=>xx.delete(e.code)),addEventListener(`blur`,()=>xx.clear()),wb.addEventListener(`pointermove`,e=>{e.pointerType===`touch`?function(e){let t=ax.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,ax.size>1){if(!lx)return;let e=_x(),t=e.angle-lx.angle;t=Math.atan2(Math.sin(t),Math.cos(t)),gx(t,0,lx.span/e.span);let n=Cb.camera.position.distanceTo(Tb.target)*2/Cb.camera.projectionMatrix.elements[5]/innerHeight;Cb.camera.getWorldDirection(Cx).setY(0).normalize(),wx.set(-Cx.z,0,Cx.x),Cx.multiplyScalar((e.y-lx.y)*n).addScaledVector(wx,-(e.x-lx.x)*n),Tb.target.add(Cx),Cb.camera.position.add(Cx),lx=e,Tx(0)}else px?gx(-n*.008,-r*.008,1):e.pointerId===cx&&hx(e)}(e):rx(e)}),wb.addEventListener(`pointerdown`,e=>{Sb.unlock(),e.pointerType===`touch`?function(e){mx(),wb.setPointerCapture(e.pointerId),ax.set(e.pointerId,{x:e.clientX,y:e.clientY}),clearTimeout(ux),ux=0,ax.size>1?(Ex(),cx=null,lx=_x()):px||(cx=e.pointerId,clearTimeout(dx),Ex(),hx(e),fx||(ux=setTimeout(()=>{ux=0,r8.tool.down=!0},90)))}(e):e.button===0&&(rx(e),r8.tool.down=!0,wb.setPointerCapture(e.pointerId))}),wb.addEventListener(`pointerup`,e=>{Sb.unlock(),e.pointerType===`touch`&&vx(e,!0)}),wb.addEventListener(`pointercancel`,e=>{e.pointerType===`touch`&&vx(e,!1)}),addEventListener(`pointerup`,e=>{e.button===0&&e.pointerType!==`touch`&&Ex()}),addEventListener(`pointercancel`,e=>{e.pointerType!==`touch`&&Ex()}),addEventListener(`blur`,Ex),wb.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`keydown`,e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;Object.hasOwn(Sx,e.code)&&xx.add(e.code);let t=Object.keys(c3)[e.key-1];t&&(p8(t),l8()),Sb.unlock(),e.code===`KeyM`&&x8()});function e5(){let{les:e,spec:t,tool:n}=r8;e8(`pressure`,t8(e.P)+` kPa`);let r=!n.down&&r8.goo.carrying?r8.balance():null,i=r?r.tools-r.parked:0;if(n.type===`gauze`)e8(`amountLabel`,`On the gauze`),e8(`amount`,t8(r8.pad.volume,2)+` mm³`);else if(i>0)e8(`amountLabel`,n.type===`loop`?`On the loop`:`On the gloves`),e8(`amount`,t8(i,3)+` mm³`);else if(t.comedo&&!r8.comedones.list[0].free){let e=r8.comedones.list[0];e8(`amountLabel`,`Plug out`),e8(`amount`,t8(Math.min(1,e.out/e.length)*100)+` %`)}else if(t.maggots){let{extracted:e,dead:t,list:n}=r8.comedones;e8(`amountLabel`,t?`Out`:`Larvae out`),e8(`amount`,e+` of `+n.length+(t?` · `+t+` dead`:``))}else t.comedones?(e8(`amountLabel`,`Extracted`),e8(`amount`,r8.comedones.extracted+` of `+r8.comedones.list.length)):(e8(`amountLabel`,e.internal?`Pus under skin`:t.comedo?`Sebum inside`:`Pus inside`),e8(`amount`,t8(e.left+e.leaked,2)+` mm³`));e8(`reaction`,t8(n.reaction,2)+` N`),e8(`pain`,t8(e.pain*100)+` %`),Eb(`painBar`).firstElementChild.style.transform=`scaleX(`+e.pain.toFixed(3)+`)`;let a=innerHeight*.5*Cb.camera.projectionMatrix.elements[5]/Cb.camera.position.distanceTo(Tb.target);Eb(`scale`).lastElementChild.style.width=a.toFixed(1)+`px`}var t5=window.__shaderReport={ok:!0,errors:[],warnings:[]},n5=new WeakSet;function r5(){Cb.render(r8);let e=Cb.renderer.getContext();for(let t of Cb.renderer.info.programs){if(n5.has(t))continue;n5.add(t);let n=(e.getProgramInfoLog(t.program)||``).trim();e.getProgramParameter(t.program,e.LINK_STATUS)?n&&t5.warnings.push(n):(t5.errors.push(n||`Link error `+t.name),t5.ok=!1),t5.errors.length&&(Eb(`errors`).hidden=!1,e8(`errors`,t5.errors.join(`
`)))}}f8(c8.specimen),S8(a8);var i5=performance.now(),a5={sim:0,draw:0,frame:0,fps:0},o5=``,s5=0,c5=0,l5=0,u5=!1,d5=Cb.renderer.getPixelRatio(),f5=function(e){let t=Math.min(1,e),n=Math.min(.75,e),r=[e,1.25,t,n].filter((t,r,i)=>t<=e&&t>=n&&i.indexOf(t)===r),i=e=>e>45?r.length-1:r.indexOf(t),a=0,o=0,s=0,c=0,l=2e3,u=0,d=0,f=0,p=3e4,m=0,h=4,g=1e9;return{frame(e,t,n){return!(e>0)||e>250||(f-=e,g+=e,l>0?l-=e:n&&(o+=e,s+=t,c++,o>=1e3&&(function(e,t){if(u){if(e<=u*.92)u=0;else if(a<i(u)){a++,l=300;return}else{a=d,u=0,f=p,p=Math.min(3e5,p*2),l=300;return}}e>26&&t<e*.75&&a<i(e)&&f<=0?(g<1e4&&(h=Math.min(60,h*2)),d=a,u=e,a++,m=0,l=300):e<19&&a>0?++m>=h&&(a--,m=0,g=0,l=300):m=0}(o/c,s/c),o=s=c=0))),r[a]}}}(d5);function p5(e){if(u5){i5=e,requestAnimationFrame(p5);return}let t=e-i5;i5=e,Tx(t/1e3),r8.tool.yaw=Tb.getAzimuthalAngle();let n=performance.now();!s8&&t>0&&r8.step(Math.min(.025,t/1e3));let r=performance.now(),i=function(){let{tool:e,comedones:t,goo:n}=r8,r=Cb.camera,i=[r.position.x,r.position.y,r.position.z,r.quaternion.x,r.quaternion.y,r.quaternion.z,r.quaternion.w,e.type,e.down,e.x,e.y.toFixed(3),e.z,e.gap.toFixed(3),e.yaw,e.force,innerWidth,innerHeight,devicePixelRatio].join();for(let e of t?.list??[])i+=`,`+e.stamp+`,`+e.plug?.stamp;let a=i===o5;return o5=i,a&&r8.dozing&&!n.count&&!r8.flying.length}(),a=f5.frame(t,l5,!i);a!==Cb.renderer.getPixelRatio()&&(Cb.renderer.setPixelRatio(a),s5=4),(!i||++s5>=4)&&(r5(),s5=0),l5=performance.now()-n,a5.sim+=(r-n-a5.sim)*.05,a5.draw+=(performance.now()-r-a5.draw)*.05,t>0&&t<250&&(a5.frame+=(t-a5.frame)*(a5.frame?.05:1),a5.fps=1e3/a5.frame),e5(),e-c5>500&&a5.fps&&(c5=e,e8(`fps`,Math.round(a5.fps)+` fps`+(a<d5?` · res ${Math.round(100*a/d5)}%`:``))),Sb.update(r8),requestAnimationFrame(p5)}requestAnimationFrame(p5),window.__lab={get sim(){return r8},view:Cb,controls:Tb,pan:Tx,held:xx,load:f8,setTool:p8,times:a5,setForce:S8,at(e,t){r8.tool.x=e,r8.tool.z=t},press(e=!0){r8.tool.down=e},pause(e=!0){s8=e,i5=performance.now()},wait:e=>new Promise(t=>setTimeout(t,e)),run(e){let t=Math.round(e*60);for(let e=0;e<t;e++)r8.step(1/60);r5(),e5(),i5=performance.now()},async shot(e){r5();let t=await new Promise(e=>wb.toBlob(e,`image/png`));return(await fetch(`/__save?name=`+encodeURIComponent(e),{method:`POST`,body:t})).text()}},new URLSearchParams(location.search).has(`bench`)&&async function(e,t){let{view:n}=e,{renderer:r,scene:i,camera:a}=n,o=r.getContext(),s=document.createElement(`pre`);s.style.cssText=`position:fixed;z-index:9;left:8px;right:8px;top:8px;margin:0;padding:12px;background:#0b1418f0;color:#e8f1f2;font:12px/1.5 monospace;white-space:pre-wrap;border-radius:8px;user-select:text`,document.body.append(s);let c=[],l=e=>{c.push(e),s.textContent=c.join(`
`)+`
…`},u=o.getExtension(`WEBGL_debug_renderer_info`);l(`GPU: `+o.getParameter(u?u.UNMASKED_RENDERER_WEBGL:o.RENDERER)),l(`screen ${innerWidth}x${innerHeight} @${+devicePixelRatio.toFixed(2)}, cores ${navigator.hardwareConcurrency||`?`}`);for(let t=0;t<40&&!e.sim.dozing;t++)await xb(500);await xb(1e3);let d=0,f=performance.now();await new Promise(e=>{let t=n=>{d++,n-f<3e3?requestAnimationFrame(t):e()};requestAnimationFrame(t)}),l(`idle: ${Math.round(1e3*d/(performance.now()-f))} fps, skin dozing ${e.sim.dozing?`yes`:`no`}`),t(!0);try{let t=new Uint8Array(4),s=()=>o.readPixels(0,0,1,1,o.RGBA,o.UNSIGNED_BYTE,t),c=r.getPixelRatio(),u=async()=>{await xb(50),r.render(i,a),s();let e=performance.now(),t=0;for(;t<20&&(t<4||performance.now()-e<600);)r.render(i,a),s(),t++;return((performance.now()-e)/t).toFixed(1)+` ms`},d=n.surface;l(`draw, canvas ${o.drawingBufferWidth}x${o.drawingBufferHeight}: ${await u()}`);for(let e of[1,.75])r.setPixelRatio(e),l(`draw, canvas ${o.drawingBufferWidth}x${o.drawingBufferHeight}: ${await u()}`);r.setPixelRatio(c),d.visible=!1,l(`draw without skin: ${await u()}`),d.visible=!0,d.receiveShadow=!1,l(`draw, skin without shadows: ${await u()}`),d.receiveShadow=!0;let f=d.material,p=new tc({color:0xd9957f});d.material=p,l(`draw, plain skin: ${await u()}`),d.material=f,p.dispose();for(let[e,t]of[[`rim`,`side cut`],[`hairs`,`hairs`]]){let n=i.getObjectByName(e);n.visible=!1,l(`draw without ${t}: ${await u()}`),n.visible=!0}let m=i.children.filter(e=>e.visible);m.forEach(e=>{e.visible=!1}),l(`draw nothing: ${await u()}`),m.forEach(e=>{e.visible=!0}),r.setScissorTest(!0),r.setScissor(0,0,1,1),l(`draw, geometry only: ${await u()}`),r.setScissorTest(!1);let h=async t=>{await xb(50);let r=0,i=0,a=0,o={};n.prof=o;let c=performance.now();for(;a<60&&(a<10||performance.now()-c<2500);){let t=performance.now();e.sim.step(1/60);let o=performance.now();n.render(e.sim);let c=performance.now();s(),r+=o-t,i+=c-o,a++}n.prof=null;let u=Object.entries(o).map(([e,t])=>[e,t/a]).filter(e=>e[1]>=1).sort((e,t)=>t[1]-e[1]);l(`${t}: physics ${(r/a).toFixed(1)} ms, frame ${(i/a).toFixed(1)} ms`+(u.length?` (`+u.map(([e,t])=>e+` `+t.toFixed(0)).join(`, `)+`)`:``))};for(let[t,n]of[[`pustule`,`press pustule`],[`blackhead`,`press blackhead`]]){e.load(t),e.setTool(`loop`),e.setForce(.8),e.at(.8,0),e.press(!1),t===`pustule`&&await h(`rest`);for(let t=0;t<18;t++)e.sim.step(1/60);e.press(!0);for(let t=0;t<24;t++)e.sim.step(1/60);await h(n),e.press(!1)}e.setForce(.55),e.load(`pustule`)}catch(e){l(`error: `+e.message)}t(!1),s.textContent=c.join(`
`)+`

Done. Take a screenshot.`}(window.__lab,e=>{u5=e});